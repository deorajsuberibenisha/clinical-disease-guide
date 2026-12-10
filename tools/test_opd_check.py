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
    "js/opd-data/tests.js": ("tests", {"scrub-igm": {"name": "Scrub typhus IgM", "levels": LEVELS, "where": "HSS 2019, p. 1", "note": "", "sources": ["s1"]}}),
    "js/opd-data/exam.js": ("exam", {"skin": {"label": "Skin", "order": 30, "normal": "No rash", "placeholder": ""}}),
    "js/opd-data/allergy-classes.js": ("allergyClasses", {"tetracycline": {"label": "Tetracycline", "words": ["tetracycline"], "hides": ["tetracycline"], "warns": [], "warnText": "", "sources": ["s1"]}}),
    "js/opd-data/alerts.js": ("alerts", {"metformin": {"words": ["metformin"], "fields": ["drug"], "text": "Sick-day rule", "sources": ["s1"]}}),
    "js/opd-data/ddx/scrub.js": ("ddx", {"scrub": {
        "name": "Scrub typhus", "page": "scrub-adult", "ask": ["Field work?"], "exam": ["skin"],
        "tests": [{"test": "scrub-igm", "supports": "Positive", "against": "Negative after day 7"}],
        "treatment": [{"formulary": "DOXYCYCLINE", "formulation": "Doxycycline 100mg capsule", "classes": ["tetracycline"],
                       "role": "first-line", "dose": {"text": "100 mg twice daily", "calc": None}, "note": "", "link": None,
                       "avoidIn": {"pregnancy": None, "breastfeeding": None, "minAgeY": None}, "renal": [], "sources": ["s1"]}],
        "noFirstLineVerdict": None, "sources": ["s1"]}}),
    "js/opd-data/presentations/fever.js": ("presentations", {"fever": {
        "title": "Fever", "synonyms": ["pyrexia"], "alsoCovers": [], "ages": ["adult"],
        "redFlags": [{"id": "shock", "text": "Shock", "detail": "", "action": "Resuscitate", "page": "scrub-adult", "sources": ["s1"]}],
        "ddx": [{"id": "scrub", "tag": "Most likely", "clues": []}], "extraExam": ["skin"], "alsoConsider": "",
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


if __name__ == "__main__":
    unittest.main()
