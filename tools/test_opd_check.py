"""Tests for tools/opd-check.py. Run: python -I -m unittest discover -s tools -p "test_*.py" """
import copy
import importlib.util
import json
import pathlib
import tempfile
import unittest

_spec = importlib.util.spec_from_file_location("opd_check", pathlib.Path(__file__).with_name("opd-check.py"))
opd_check = importlib.util.module_from_spec(_spec)
_spec.loader.exec_module(opd_check)

LEVELS = {"PHC": False, "THC": False, "H3": False, "H2": True, "H1": True, "RRH": True, "NRH": True}

BASE = {
    "js/opd-data/sources.js": ("sources", {"s1": {"cite": "Source one."}}),
    "js/opd-data/tests.js": ("tests", {"scrub-igm": {"name": "Scrub typhus IgM", "short": "Scrub IgM", "levels": LEVELS, "where": "HSS 2019, p. 1", "note": "", "sources": ["s1"]}}),
    "js/opd-data/exam.js": ("exam", {"skin": {"label": "Skin", "order": 30, "system": "skin", "normal": "No rash", "placeholder": ""}}),
    "js/opd-data/allergy-classes.js": ("allergyClasses", {"tetracycline": {"label": "Tetracycline", "words": ["tetracycline"], "hides": ["tetracycline"], "warns": [], "warnText": "", "sources": ["s1"]}}),
    "js/opd-data/alerts.js": ("alerts", {"metformin": {"words": ["metformin"], "fields": ["drug"], "text": "Sick-day rule", "sources": ["s1"]}}),
    "js/opd-data/ddx/scrub.js": ("ddx", {"scrub": {
        "name": "Scrub typhus", "short": "Scrub typhus", "weights": {"fever": 2}, "look": [{"sys": "skin", "text": "Eschar"}],
        "first": [{"test": "scrub-igm", "when": None}], "avoid": None, "page": "scrub-adult", "ask": ["Field work?"], "exam": ["skin"],
        "tests": [{"test": "scrub-igm", "supports": "Positive", "against": "Negative after day 7"}],
        "treatment": [{"formulary": "DOXYCYCLINE", "formulation": "Doxycycline 100mg capsule", "classes": ["tetracycline"],
                       "role": "first-line", "dose": {"text": "100 mg twice daily", "calc": None}, "note": "", "link": None,
                       "avoidIn": {"pregnancy": None, "breastfeeding": None, "minAgeY": None}, "renal": [], "sources": ["s1"]}],
        "noFirstLineVerdict": None, "sources": ["s1"]}}),
    "js/opd-data/presentations/fever.js": ("presentations", {"fever": {
        "title": "Fever", "synonyms": ["pyrexia"], "alsoCovers": [], "ages": ["adult"],
        "redFlags": [{"id": "shock", "text": "Shock", "detail": "", "action": "Resuscitate", "page": "scrub-adult", "sources": ["s1"]}],
        "danger": [{"id": "sepsis", "text": "Sepsis: low BP", "ddx": "scrub"}], "course": [{"from": 0, "to": 3, "text": "usually viral"}],
        "do": [{"text": "Urine test"}], "avoid": None, "abbr": ["fvr"],
        "ddx": [{"id": "scrub", "tag": "Most likely", "clues": [], "days": [{"from": 5, "add": 1}]}], "extraExam": ["skin"], "alsoConsider": "",
        "sources": ["s1"], "updated": "2026-12-10", "review": "2027-12-10"}}),
}
FORMULARY = 'window.FORMULARY = [{"k":"DOXYCYCLINE","n":"DOXYCYCLINE","f25":[{"i":"Doxycycline 100mg capsule","l":"NRH/RRH/DH/PHC"}]}];\n'


class OpdCheckTest(unittest.TestCase):
    def setUp(self):
        self._tmp = tempfile.TemporaryDirectory()
        self.root = pathlib.Path(self._tmp.name)
        self.data = copy.deepcopy(BASE)
        self.raw = {}           # relpath -> exact file text, overriding self.data
        self.unlisted = set()   # data files left out of index.html
        self.core = "(() => {})();\n"

    def tearDown(self):
        self._tmp.cleanup()

    def write(self):
        def put(rel, text):
            p = self.root / rel
            p.parent.mkdir(parents=True, exist_ok=True)
            p.write_text(text, encoding="utf-8")
        put("js/formulary.js", FORMULARY)
        put("js/pages/scrub-adult.js", 'registerPage({\nid: "scrub-adult", sections: []});\n')
        put("js/opd-core.js", self.core)
        put("js/opd-ui.js", "(() => {})();\n")
        put("js/drugs-test.js", 'Object.assign(GUIDE.drugs, {\ndoxycycline: { name: "Doxycycline" },\nartemether_lumefantrine: { name: "AL" }\n});\n')
        for rel, (cat, obj) in self.data.items():
            put(rel, f'OPD_DATA.add("{cat}", {json.dumps(obj, ensure_ascii=False, indent=1)});\n')
        for rel, text in self.raw.items():
            put(rel, text)
        files = sorted(self.data)
        idx = "".join(f'<script src="{f}?v=20261210a"></script>\n' for f in files if f not in self.unlisted)
        put("index.html", f'<html><body>\n<script src="js/formulary.js"></script>\n<!-- OPD start -->\n<script src="js/opd-core.js?v=20261210a"></script>\n{idx}<script src="js/opd-ui.js?v=20261210a"></script>\n<!-- OPD end -->\n<script src="js/app.js"></script>\n</body></html>\n')
        tst = "".join(f'<script src="../{f}"></script>\n' for f in files)
        put("tools/opd-tests.html", f'<html><body>\n<script src="../js/opd-core.js"></script>\n{tst}<script src="opd-tests.js"></script>\n</body></html>\n')
        return opd_check.check(self.root)

    def assertOneError(self, errors, text):
        self.assertTrue(any(text in e for e in errors), f"no error containing {text!r} in {errors}")

    def test_clean_tree_passes(self):
        self.assertEqual(self.write(), [])

    def test_unknown_formulation(self):
        self.data["js/opd-data/ddx/scrub.js"][1]["scrub"]["treatment"][0]["formulation"] = "Doxycycline 100 mg capsule"
        errors = self.write()
        self.assertEqual(len(errors), 1, errors)
        self.assertOneError(errors, "formulation not in NEML")

    def test_unknown_page(self):
        self.data["js/opd-data/ddx/scrub.js"][1]["scrub"]["page"] = "scrub-kid"
        self.assertOneError(self.write(), "unknown page scrub-kid")

    def test_missing_sources(self):
        self.data["js/opd-data/ddx/scrub.js"][1]["scrub"]["sources"] = []
        self.assertOneError(self.write(), "no sources")

    def test_unknown_source_id(self):
        self.data["js/opd-data/alerts.js"][1]["metformin"]["sources"] = ["nope"]
        self.assertOneError(self.write(), "unknown source nope")

    def test_bad_json_wrapper(self):
        self.raw["js/opd-data/exam.js"] = 'OPD_DATA.add("exam", {"skin": {"label": "Skin", "order": 30,}});\n'
        self.assertOneError(self.write(), "not strict JSON")

    def test_approach_block_needs_known_sources(self):
        fever = self.data["js/opd-data/presentations/fever.js"][1]["fever"]
        fever["approach"] = [{"title": "Pitfalls", "points": ["Drug fever"], "sources": ["nope"]},
                             {"title": "Duration", "points": ["Under 3 days"], "sources": []}]
        errors = self.write()
        self.assertOneError(errors, "approach block 1: unknown source nope")
        self.assertOneError(errors, "approach block 2: no sources")

    def test_drug_link_with_underscore_accepted(self):
        self.data["js/opd-data/ddx/scrub.js"][1]["scrub"]["treatment"][0]["link"] = "#/drug/artemether_lumefantrine"
        self.assertEqual(self.write(), [])

    def test_drug_link_must_name_a_drug_card(self):
        self.data["js/opd-data/ddx/scrub.js"][1]["scrub"]["treatment"][0]["link"] = "#/drug/nosuchcard"
        self.assertOneError(self.write(), "not a drug card")

    def test_hss_levels_shape(self):
        del self.data["js/opd-data/tests.js"][1]["scrub-igm"]["levels"]["H2"]
        self.assertOneError(self.write(), "levels")

    def test_unknown_exam_reference(self):
        self.data["js/opd-data/ddx/scrub.js"][1]["scrub"]["exam"] = ["skin", "calves"]
        self.assertOneError(self.write(), "unknown exam calves")

    def test_unknown_class(self):
        self.data["js/opd-data/ddx/scrub.js"][1]["scrub"]["treatment"][0]["classes"] = ["glycopeptide"]
        self.assertOneError(self.write(), "unknown class glycopeptide")

    def test_bad_role(self):
        self.data["js/opd-data/ddx/scrub.js"][1]["scrub"]["treatment"][0]["role"] = "second-line"
        self.assertOneError(self.write(), "role")

    def test_script_list_mismatch(self):
        self.unlisted.add("js/opd-data/alerts.js")
        self.assertOneError(self.write(), "not listed in index.html")

    def test_network_call_flagged(self):
        self.core = "(() => { fetch('/x'); })();\n"
        self.assertOneError(self.write(), "network")

    # the short wording of the redesigned screen (docs/opd-tools/gen_brief.py)
    def scrub(self):
        return self.data["js/opd-data/ddx/scrub.js"][1]["scrub"]

    def fever(self):
        return self.data["js/opd-data/presentations/fever.js"][1]["fever"]

    def test_differential_needs_short_name_and_weights(self):
        del self.scrub()["short"], self.scrub()["weights"]
        errors = self.write()
        self.assertOneError(errors, "ddx/scrub: no short name")
        self.assertOneError(errors, "ddx/scrub: no weights")

    def test_weights_name_known_complaints(self):
        self.scrub()["weights"]["fevr"] = 1
        self.assertOneError(self.write(), "unknown complaint fevr")

    def test_listed_differential_must_explain_its_complaint(self):
        self.scrub()["weights"]["fever"] = 0
        self.assertOneError(self.write(), "presentations/fever lists scrub")

    def test_look_uses_known_systems(self):
        self.scrub()["look"] = [{"sys": "lungs", "text": "Crackles"}]
        self.assertOneError(self.write(), "unknown system lungs")

    def test_first_tests_exist(self):
        self.scrub()["first"] = [{"test": "nope", "when": None}]
        self.assertOneError(self.write(), "unknown test nope")

    def test_exam_line_needs_a_system_and_test_a_short_name(self):
        del self.data["js/opd-data/exam.js"][1]["skin"]["system"]
        del self.data["js/opd-data/tests.js"][1]["scrub-igm"]["short"]
        errors = self.write()
        self.assertOneError(errors, "exam/skin: unknown system None")
        self.assertOneError(errors, "tests/scrub-igm: no short name")

    def test_a_differential_has_a_medical_name(self):
        self.scrub()["short"] = "Heart attack"
        self.assertOneError(self.write(), "a lay word: Heart attack")

    def test_a_differential_is_not_an_action(self):
        self.scrub()["short"] = "Category III: vaccine and RIG today"
        self.assertOneError(self.write(), "an action, not a diagnosis: vaccine")

    def test_the_common_name_may_follow_in_brackets(self):
        self.scrub()["short"] = "Varicella (chickenpox)"
        self.assertEqual(self.write(), [])

    def test_complaint_needs_dangers(self):
        self.fever()["danger"] = []
        self.assertOneError(self.write(), "presentations/fever: no danger")

    def test_danger_shape(self):
        self.fever()["danger"] = [{"id": "x", "text": "Sepsis", "ddx": "ghost"}]
        errors = self.write()
        self.assertOneError(errors, "danger x: unknown ddx ghost")
        self.assertOneError(errors, 'danger x: text must read "Name: signs"')

    def test_day_rules_shape(self):
        self.fever()["ddx"][0]["days"] = [{"from": 5}]
        self.fever()["course"] = [{"from": 9, "to": 3, "text": "x"}]
        errors = self.write()
        self.assertOneError(errors, "day rule")
        self.assertOneError(errors, "course")



    # ---- where it hurts, who it is for, medicines added by this tab
    def fever(self):
        return self.data["js/opd-data/presentations/fever.js"][1]["fever"]

    def scrub(self):
        return self.data["js/opd-data/ddx/scrub.js"][1]["scrub"]

    def site(self, **more):
        return dict({"id": "a", "label": "A", "words": ["left arm"], "buttons": [{"label": "A", "text": "left arm"}], "ddx": [{"id": "scrub", "weight": 1}]}, **more)

    def test_sites_accepted(self):
        self.fever().update(sites=[self.site()], notSites=["left armpit"], pinned=[{"id": "scrub", "top": 4, "sites": ["a"]}])
        self.assertEqual(self.write(), [])

    def test_site_differential_must_be_listed(self):
        self.fever()["sites"] = [self.site(ddx=[{"id": "scrub", "weight": 1}, {"id": "other", "weight": 1}])]
        self.assertOneError(self.write(), "other is not a differential of fever")

    def test_site_weight_above_zero(self):
        self.fever()["sites"] = [self.site(ddx=[{"id": "scrub", "weight": 0}])]
        self.assertOneError(self.write(), "needs a weight above 0")

    def test_site_needs_words_and_buttons(self):
        self.fever()["sites"] = [self.site(words=[])]
        self.assertOneError(self.write(), "needs a label and words")
        self.fever()["sites"] = [self.site(buttons=[{"label": "A"}])]
        self.assertOneError(self.write(), "needs buttons")
        self.fever()["sites"] = [self.site(buttons=[])]
        self.assertOneError(self.write(), "none of its sites has a button")

    def test_combined_site(self):
        ab = {"id": "ab", "label": "Both", "all": ["a", "b"], "ddx": [{"id": "scrub", "weight": 1}]}
        self.fever().update(sites=[self.site(), self.site(id="b", words=["right arm"], buttons=[]), ab], sitesAsk={"label": "Which?", "aria": "Which arm?"})
        self.assertEqual(self.write(), [])
        ab["all"] = ["a", "c"]
        self.assertOneError(self.write(), "all needs two or more other sites")

    def test_sites_question_needs_both_texts(self):
        self.fever().update(sites=[self.site()], sitesAsk={"label": "Which?"})
        self.assertOneError(self.write(), "sitesAsk needs")

    def test_lines_for_one_site(self):
        self.fever().update(sites=[self.site()], course=[{"from": 0, "to": 3, "text": "x", "sites": ["z"]}])
        self.assertOneError(self.write(), "course line: unknown site")

    def test_do_line_words(self):
        self.fever()["do"] = [{"text": "Pause the tablet", "words": []}]
        self.assertOneError(self.write(), "words must be words")

    def test_lines_that_wait_for_a_site_tests_and_avoid_lines(self):
        self.fever().update(sites=[self.site()], do=[{"text": "x", "sites": ["a"], "named": True}], testsFrom=[{"to": 6, "score": 2}], avoid=[{"text": "y", "sites": ["a"]}])
        self.scrub().update(avoid="z", avoidOnly={"complaints": ["fever"]})
        self.assertEqual(self.write(), [])
        self.fever().update(do=[{"text": "x", "named": True}], testsFrom=[{"to": 6}], avoid=[{"text": "y", "sites": ["q"]}])
        self.scrub()["avoidOnly"] = {"complaints": ["ghost"]}
        errors = self.write()
        for part in ("named needs sites", "testsFrom lines need", "avoid lines need text", "avoidOnly needs"):
            self.assertTrue(any(part in e for e in errors), part)

    def test_act_only(self):
        act = self.scrub()["act"] = {"text": "Refer", "words": ["eschar"], "only": {"complaints": ["fever"], "words": ["fever"]}}
        self.assertEqual(self.write(), [])
        act["only"] = {"complaints": ["ghost"]}
        self.assertOneError(self.write(), "act.only needs")

    def test_words_against(self):
        self.scrub()["against"] = ["jaundice"]
        self.assertEqual(self.write(), [])
        self.scrub()["against"] = []
        self.assertOneError(self.write(), "against needs the words")

    def test_two_sites_with_one_id(self):
        self.fever()["sites"] = [self.site(), self.site()]
        self.assertOneError(self.write(), "two sites with one id")

    def test_pinned_needs_a_known_site(self):
        self.fever().update(sites=[self.site()], pinned=[{"id": "scrub", "top": 4, "sites": ["b"]}])
        self.assertOneError(self.write(), "pinned needs")

    def test_who_is_known(self):
        self.scrub()["who"] = "women"
        self.assertOneError(self.write(), "who is women")

    def test_act_all_needs_two_lists(self):
        self.scrub()["act"] = {"text": "Refer", "words": ["eschar"], "all": [["fever"]]}
        self.assertOneError(self.write(), "act.all needs two or more")

    def test_age_rule_shape(self):
        self.scrub()["ageUp"] = {"from": 40}
        self.assertOneError(self.write(), "ageUp needs from and add")

    def test_do_line_with_a_test_says_what_to_do_without_it(self):
        self.fever()["do"] = [{"text": "Scrub IgM", "test": "scrub-igm"}]
        self.assertOneError(self.write(), "and away")

    def test_danger_must_belong_to_the_complaint(self):
        self.data["js/opd-data/ddx/other.js"] = ("ddx", {"other": dict(copy.deepcopy(self.scrub()), name="Other", weights={"fever": 1})})
        self.fever()["danger"] = [{"id": "x", "text": "Other: signs", "ddx": "other"}]
        self.assertOneError(self.write(), "other is not a differential of fever")

    def test_added_medicine_counts_as_listed_and_needs_levels(self):
        med = {"NEWDRUG": {"k": "NEWDRUG", "n": "NEWDRUG", "f25": [{"i": "Newdrug 5mg tablet", "l": "NRH/RRH/DH/PHC"}], "sources": ["s1"]}}
        self.data["js/opd-data/medicines.js"] = ("medicines", med)
        o = copy.deepcopy(self.scrub()["treatment"][0])
        o.update(formulary="NEWDRUG", formulation="Newdrug 5mg tablet")
        self.scrub()["treatment"].append(o)
        self.assertEqual(self.write(), [])
        med["NEWDRUG"]["f25"][0]["l"] = "BHU"
        self.assertOneError(self.write(), "each formulation needs i")

    def test_sex_and_age_rule_of_a_differential(self):
        x = self.fever()["ddx"][0]
        x["people"] = [{"who": "m", "to": 44, "add": 1.4}, {"from": 70, "add": -1}]
        self.assertEqual(self.write(), [])
        for bad in ({"who": "m"}, {"add": 1}, {"who": "m", "from": 50, "to": 40, "add": 1}):
            x["people"] = [bad]
            self.assertOneError(self.write(), "people")
        x["people"] = [{"who": "men", "add": 1}]
        self.assertOneError(self.write(), "who is men")

    def test_who_of_a_listed_differential_and_of_a_do_line(self):
        self.fever()["ddx"][0]["who"] = "women"
        self.assertOneError(self.write(), "who is women")
        self.fever()["ddx"][0]["who"] = "f"
        self.fever()["do"] = [{"text": "Look", "who": "women"}]
        self.assertOneError(self.write(), "who is women")

    def test_who_a_test_is_for(self):
        self.data["js/opd-data/tests.js"][1]["scrub-igm"]["who"] = "women"
        self.assertOneError(self.write(), "who is women")

    def test_danger_line_for_some_sites(self):
        self.fever()["danger"][0]["sites"] = ["nowhere"]
        self.assertOneError(self.write(), "unknown site")

    def test_words_that_open_a_complaint_alone(self):
        self.fever()["alone"] = []
        self.assertOneError(self.write(), "alone must be words")

    def test_bare_words_need_the_words_that_go_with_them(self):
        self.fever()["bare"] = {"words": ["hot"], "said": []}
        self.assertOneError(self.write(), "bare needs words, said and unless")

    def test_a_complaint_for_women_only(self):
        self.fever()["who"] = "women"
        self.assertOneError(self.write(), "who is f or left out")

    def test_examination_lines_left_out(self):
        self.fever()["dropExamWhen"] = {"lines": ["nowhere"], "sites": [], "words": ["pregnant"]}
        self.assertOneError(self.write(), "dropExamWhen")

    def test_patterns(self):
        self.fever()["patterns"] = [{"before": ["pain in"], "at": [], "after": ["pain"]}]
        self.assertOneError(self.write(), "patterns need before, at and after")

    def test_ages_are_numbers(self):
        self.scrub()["toAge"] = "18"
        self.assertOneError(self.write(), "toAge")

    def test_only_here_is_yes_or_left_out(self):
        self.fever()["ddx"][0]["onlyHere"] = "yes"
        self.assertOneError(self.write(), "onlyHere")

    def test_doses_that_go_by_age(self):
        dose = self.scrub()["treatment"][0]["dose"]
        dose["calc"] = {"mgPerKg": 0.1, "maxMg": 6, "per": "dose", "byAge": [{"to": 12, "mgPerKg": 0.15}, {"from": 144, "text": "3 mg"}], "noWeight": [{"to": 6, "text": "0.1 mL"}]}
        self.assertEqual(self.write(), [])
        dose["calc"]["byAge"][0] = {"to": 12}
        self.assertOneError(self.write(), "byAge")
        dose["calc"]["byAge"] = []
        dose["calc"]["noWeight"] = [{"text": "0.1 mL"}]
        self.assertOneError(self.write(), "noWeight")

    def test_first_test_words(self):
        self.scrub()["first"] = [{"test": "scrub-igm", "when": None, "needs": []}]
        self.assertOneError(self.write(), "needs")


if __name__ == "__main__":
    unittest.main()
