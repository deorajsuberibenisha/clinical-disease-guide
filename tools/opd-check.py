#!/usr/bin/env python3
"""Check the OPD content files in js/opd-data/ before they go live.

Usage (from the repository root):  python -I tools/opd-check.py [root]
Prints each problem, then "opd-check: OK" or "opd-check: <n> problem(s)". Exit 0 when clean.

Every content file is exactly one statement:  OPD_DATA.add("<category>", <strict JSON>);
(double quotes, no comments, no trailing commas). Checks:
 1. every file parses, with a known category and no duplicate ids;
 2. every medicine is in NEML 2025 (js/formulary.js, or js/opd-data/medicines.js for what that list lacks), with its
    formulation spelled exactly as listed;
 3. every chapter link ("page") is a registered page in js/pages/;
 4. every exam line, test, differential and allergy class referred to exists;
 5. every clinical item has sources, and every source id is in sources.js;
 6. roles, test levels and drug links have the allowed shapes;
 7. index.html (between <!-- OPD start --> and <!-- OPD end -->) and tools/opd-tests.html load exactly
    the content files that exist;
 8. the OPD code makes no network calls (patient data stays on the device);
 9. the short wording of the screen (docs/opd-tools/gen_brief.py) is there and points at things that exist;
10. a differential is a diagnosis in medical words: no lay name (heart attack, thrush) and no action (vaccine, refer).
"""
import json
import pathlib
import re
import sys

# what the name of a differential never says; the common name may follow in brackets, as in "Varicella (chickenpox)"
LAY = re.compile(r"\b(?:heart attack|flesh-eating|hives|thrush|boils?|womb|belly|tummy|fits?|piles|worms|clots?|slipped (?:disc|hip)|lumps?|waters|torn aorta|blocked|collapsed lung|low sugar|kidney stones?"
                 r"|chickenpox|shingles|ringworm|lice|dry skin|bad smell|period pain|faint(?:ing)?|food pipe|broken|twisted|water infection|glandular fever|sores?|itch(?:ing)?)\b", re.I)
ACTION = re.compile(r"\b(?:vaccines?|RIG|today|now|refer(?:ral)?|admit|give|start|stop|treat(?:ment)?|inject(?:ion)?s?|watch|observe|wash|day \d+)\b", re.I)
CATEGORIES = ["sources", "tests", "exam", "findings", "allergyClasses", "alerts", "medicines", "ddx", "presentations", "childDdx", "childPresentations", "infantDdx", "infantPresentations"]
# what a child's entry never takes from the adult one: the same lists as in js/opd-core.js (dataFor)
NOT_FOR_CHILD = ["treatment", "noFirstLineVerdict", "unsuitedVerdict", "weights", "act", "avoid", "avoidOnly", "first", "fromAge", "toAge", "ageUp", "against"]
NOT_FOR_CHILD_P = ["ddx", "danger", "course", "do", "avoid", "approach", "alsoConsider", "pinned", "likelyFrom", "testsFrom", "redFlags", "extraExam", "dropExam", "dropExamWhen"]


def banded(data, band):
    """the differentials and the written complaints of one age group, put together as OPD.dataFor does"""
    keep = lambda o, no: {k: v for k, v in (o or {}).items() if k not in no}
    elder = data["childDdx"] if band == "infant" else {}
    ddx = {i: {**keep({**data["ddx"].get(i, {}), **elder.get(i, {})}, NOT_FOR_CHILD), **x} for i, x in data[band + "Ddx"].items()}
    out = {}
    for pid, x in data[band + "Presentations"].items():
        p = {**keep(data["presentations"].get(pid), NOT_FOR_CHILD_P), **keep(x, ["siteDdx", "moreWords", "moreAlone", "siteLabels", "noButton"])}
        if x.get("moreAlone") is not None:      # words that open this age group's screen only when they stand alone
            p["alone"] = [*(p.get("alone") or []), *x["moreAlone"]]
        if p.get("sites"):
            p["sites"] = [{**s, "ddx": (x.get("siteDdx") or {}).get(s["id"], [])} for s in p["sites"]]
        out[pid] = p
    return ddx, out
ROLES = ["first-line", "alternative", "severe", "avoid"]
MED_LEVELS = ["PHC", "DH", "RRH", "NRH"]
PATIENTS = [None, "f", "fertile", "m"]          # who a differential, danger or exam line is for
HSS_LEVELS = ["PHC", "THC", "H3", "H2", "H1", "RRH", "NRH"]
# Drug classes that need no allergy class of their own (nobody is "allergic to ORS").
OPD_FREE_CLASSES = ["tetracycline", "antimalarial", "analgesic", "ors", "fluoroquinolone", "macrolide"]
EXAM_SYSTEMS = ["general", "cvs", "resp", "cns", "abdomen", "repro", "msk", "skin", "nodes", "ent", "eyes", "head"]
NETWORK = ["fetch(", "XMLHttpRequest", "sendBeacon", "navigator.share"]
LINK = re.compile(r"^#/(drug|fdb)/[a-z0-9_-]+$")
WRAPPER = re.compile(r'\s*OPD_DATA\.add\("([A-Za-z]+)",\s*(.*)\);\s*', re.S)


def load_formulary(root):
    src = (root / "js/formulary.js").read_text(encoding="utf-8")
    mark = "window.FORMULARY = "
    data, _ = json.JSONDecoder().raw_decode(src[src.index(mark) + len(mark):])
    return {d["k"]: d for d in data}


def load_pages(root):
    ids = set()
    for p in (root / "js/pages").glob("*.js"):
        ids.update(re.findall(r'registerPage\(\{\s*id:\s*"([^"]+)"', p.read_text(encoding="utf-8")))
    return ids


def load_drug_cards(root):
    """Ids of the app's clinical drug cards (GUIDE.drugs), opened from OPD links "#/drug/<id>"."""
    ids = set()
    for p in (root / "js").glob("*.js"):
        text = p.read_text(encoding="utf-8")
        if "GUIDE.drugs" not in text:
            continue
        ids.update(re.findall(r'(?m)^\s*"?([a-z][a-z0-9_]*)"?\s*:\s*\{', text))
        ids.update(re.findall(r'GUIDE\.drugs\.([a-z0-9_]+)\s*=', text))
        ids.update(re.findall(r'GUIDE\.drugs\["([^"]+)"\]\s*=', text))
    return ids


def script_list(html, start=None, end=None, prefix=""):
    if start:
        i, j = html.find(start), html.find(end)
        if i < 0 or j < 0:
            return None
        html = html[i:j]
    srcs = re.findall(r'<script[^>]+src="([^"?]+)', html)
    srcs = [s[len(prefix):] if prefix and s.startswith(prefix) else s for s in srcs]
    return {s for s in srcs if s.startswith("js/opd-data/")}


def check(root):
    root = pathlib.Path(root)
    errors = []
    err = errors.append
    data = {c: {} for c in CATEGORIES}
    files = sorted(p.relative_to(root).as_posix() for p in (root / "js/opd-data").glob("**/*.js"))

    # 1. parse
    for rel in files:
        m = WRAPPER.fullmatch((root / rel).read_text(encoding="utf-8"))
        if not m:
            err(f'{rel}: expected exactly one OPD_DATA.add("<category>", {{...}}); statement')
            continue
        cat, body = m.group(1), m.group(2)
        if cat not in CATEGORIES:
            err(f"{rel}: unknown category {cat}")
            continue
        try:
            obj = json.loads(body)
        except json.JSONDecodeError as e:
            err(f"{rel}: not strict JSON ({e.msg}, line {e.lineno})")
            continue
        if not isinstance(obj, dict):
            err(f"{rel}: the second argument must be an object of id: entry")
            continue
        for k, v in obj.items():
            if k in data[cat]:
                err(f"duplicate {cat}/{k} ({rel})")
            data[cat][k] = v

    formulary = load_formulary(root)
    pages = load_pages(root)
    cards = load_drug_cards(root)
    classes = set(OPD_FREE_CLASSES)
    for a in data["allergyClasses"].values():
        classes.update(a.get("hides") or [])
        classes.update(a.get("warns") or [])

    def sources(where, item):
        s = item.get("sources") if isinstance(item, dict) else None
        if not s:
            err(f"{where}: no sources")
            return
        for sid in s:
            if sid not in data["sources"]:
                err(f"{where}: unknown source {sid}")

    def page(where, p):
        if p is not None and p not in pages:
            err(f"{where}: unknown page {p}")

    def number(v):
        return isinstance(v, (int, float)) and not isinstance(v, bool)

    def day_range(x):
        """from/to in days, either may be missing, in the right order"""
        a, b = x.get("from"), x.get("to")
        return (a is not None or b is not None) and all(v is None or number(v) for v in (a, b)) and (a is None or b is None or a <= b)

    def who(where, x):
        if x.get("who") not in PATIENTS:
            err(f"{where}: who is {x['who']}, not one of f, fertile, m")

    def words(v):
        return isinstance(v, list) and bool(v) and all(isinstance(x, str) and x.strip() for x in v)

    # medicines this tab adds to the drug list: the same shape as a row of js/formulary.js
    for mid, m in data["medicines"].items():
        w = f"medicines/{mid}"
        sources(w, m)
        if m.get("k") != mid or not m.get("n"):
            err(f"{w}: k must repeat the id, and n must be the name")
        for f in m.get("f25") or [{}]:
            if not f.get("i") or not f.get("l") or not all(x in MED_LEVELS for x in f["l"].split("/")):
                err(f"{w}: each formulation needs i, and l made of {'/'.join(MED_LEVELS)}")
        if mid in formulary:
            err(f"{w}: now in js/formulary.js, so delete it here")
        formulary.setdefault(mid, m)

    # tests
    for tid, t in data["tests"].items():
        if not t.get("short"):
            err(f"tests/{tid}: no short name")
        who(f"tests/{tid}", t)
        if t.get("known") is not None and not words(t["known"]):
            err(f"tests/{tid}: known must be a list of words")
        lv = t.get("levels")
        ok_shape = lv is None or (isinstance(lv, dict) and sorted(lv) == sorted(HSS_LEVELS)
                                  and all(v in (True, False, "selected", None) for v in lv.values()))
        if not ok_shape:
            err(f'tests/{tid}: levels must be null or have exactly {", ".join(HSS_LEVELS)} with true/false/"selected"/null')
        sources(f"tests/{tid}", t)

    for eid, e in data["exam"].items():
        if e.get("system") not in EXAM_SYSTEMS:
            err(f"exam/{eid}: unknown system {e.get('system')}")
        who(f"exam/{eid}", e)
        if ";" in "".join([e.get("normal") or ""] + [(e.get(b) or {}).get("normal") or "" for b in ("child", "infant")]):
            err(f"exam/{eid}: the normal phrases are parted by commas")
    for fid, f in data["findings"].items():
        w = f"findings/{fid}"
        line = data["exam"].get(f.get("line"))
        if not line:
            err(f"{w}: unknown examination line {f.get('line')}")
            continue
        if not f.get("text") or re.search(r"[,;\n]", f["text"]):
            err(f"{w}: needs a text without comma or semicolon")
        if f.get("plain") is not None and (not f["plain"] or f["plain"] == f.get("text")):
            err(f"{w}: plain is the everyday wording of the text, or left out")
        who(w, f)
        phrases = {x.strip().lower() for n in [line.get("normal")] + [(line.get(b) or {}).get("normal") for b in ("child", "infant")] for x in (n or "").split(",")}
        for o in f.get("off") or []:
            if o.lower() not in phrases:
                err(f"{w}: takes out \"{o}\", which is not in the normal text of {f['line']}")
        for other, off in (f.get("also") or {}).items():      # the same fact under another heading
            there = data["exam"].get(other)
            if not there or other == f["line"] or not off:
                err(f"{w}: also: {other} must be another examination line, with its phrases")
                continue
            theirs = {x.strip().lower() for n in [there.get("normal")] + [(there.get(b) or {}).get("normal") for b in ("child", "infant")] for x in (n or "").split(",")}
            for o in off:
                if o.lower() not in theirs:
                    err(f"{w}: takes out \"{o}\", which is not in the normal text of {other}")

    for cid, c in data["allergyClasses"].items():
        sources(f"allergyClasses/{cid}", c)
    for aid, a in data["alerts"].items():
        sources(f"alerts/{aid}", a)
        if a.get("always") and not (a["always"] is True and a.get("text") and words(a.get("words")) and (a.get("unless") is None or words(a["unless"])) and not a.get("fields")):
            err(f"alerts/{aid}: a line that is always looked for needs text and words, and no fields")

    views = [("", data["ddx"], data["presentations"])] + [(b + " ", *banded(data, b)) for b in ("child", "infant")]
    for band, D, P in views:
        # differentials
        for did, d in D.items():
            w = f"{band}ddx/{did}"
            page(w, d.get("page"))
            sources(w, d)
            if not d.get("short"):
                err(f"{w}: no short name")
            for k in ("name", "short"):
                said = re.sub(r"\([^)]*\)", "", d.get(k) or "")
                for what, rx in (("a lay word", LAY), ("an action, not a diagnosis", ACTION)):
                    if rx.search(said):
                        err(f"{w}: {k} \"{d[k]}\" has {what}: {rx.search(said)[0]}")
            for x in d.get("finds") or []:
                if not (isinstance(x, list) and len(x) == 2 and x[0] in data["findings"] and x[1] in (1, 2, 3)):
                    err(f"{w}: finds: {x} is not a known finding with 1, 2 or 3 points")
            if band and "page" not in data[band[:-1] + "Ddx"][did]:
                err(f"{w}: name the page for children (or null)")
            if not d.get("weights"):
                err(f"{w}: no weights")
            for pid, n in (d.get("weights") or {}).items():
                if pid not in data["presentations"]:
                    err(f"{w}: weight for unknown complaint {pid}")
                if not number(n):
                    err(f"{w}: weight for {pid} is not a number")
            for x in d.get("look") or []:
                if x.get("sys") not in EXAM_SYSTEMS:
                    err(f"{w}: look for: unknown system {x.get('sys')}")
                if not x.get("text"):
                    err(f"{w}: look for: empty text")
            for x in d.get("first") or []:
                if x.get("test") not in data["tests"]:
                    err(f"{w}: first tests: unknown test {x.get('test')}")
                if x.get("needs") is not None and not words(x["needs"]):
                    err(f"{w}: first tests: needs must be the words that call for {x.get('test')}")
            if d.get("act") is not None and not isinstance(d["act"].get("more") or [], list):
                err(f"{w}: act.more must be a list of urgent lines")
            for act in [x for x in [d.get("act"), *((d.get("act") or {}).get("more") or [])] if x is not None]:
                if not (act.get("text") and (act.get("words") or act.get("all") or act.get("accident") or (act.get("all") == [] and act.get("sites")))):
                    err(f"{w}: act needs text, and words or all")
                if act.get("all") is not None and not (isinstance(act["all"], list) and (len(act["all"]) > 1 or act.get("sites")) and all(words(x) for x in act["all"])):
                    err(f"{w}: act.all needs two or more lists of words, or the sites it is for")
                only = act.get("only")
                if act.get("needs") is not None and not (act["needs"] and set(act["needs"]) <= set(data["presentations"]) and all(words(x) for x in act["needs"].values())):
                    err(f"{w}: act.needs is words for each complaint")
                if only is not None and not (set(only) <= {"complaints", "words", "pregnant"} and set(only.get("complaints") or []) <= set(data["presentations"])
                                             and (only.get("complaints") or words(only.get("words")))):
                    err(f"{w}: act.only needs known complaints or words")
                if act.get("sex") not in (None, "f", "m"):
                    err(f"{w}: act.sex must be f or m")
                for k in ("fromAge", "toAge", "toAgeM"):
                    if act.get(k) is not None and not number(act[k]):
                        err(f"{w}: act.{k} is not a number")
                for k in ("settled", "unless"):
                    if act.get(k) is not None and not words(act[k]):
                        err(f"{w}: act.{k} must be a list of words")
                if act.get("under") is not None and not (act["under"] and set(act["under"]) <= set(data["presentations"]) and all(number(x) for x in act["under"].values())):
                    err(f"{w}: act.under is days for each complaint")
                if act.get("aged") is not None and not (act["aged"] and set(act["aged"]) <= set(data["presentations"]) and all(number(x) for x in act["aged"].values())):
                    err(f"{w}: act.aged is days for each complaint")
                if act.get("notIn") is not None and not (act["notIn"] and set(act["notIn"]) <= set(data["presentations"])):
                    err(f"{w}: act.notIn names complaints")
                if act.get("ticked", True) is not True:
                    err(f"{w}: act.ticked is true or left out")
                if act.get("accident", True) not in (True, "any"):
                    err(f"{w}: act.accident is true, any or left out")
                for other in [act["sameAs"]] if isinstance(act.get("sameAs"), str) else act.get("sameAs") or []:
                    if other not in D:
                        err(f"{w}: act.sameAs: unknown ddx {other}")
            who(w, d)
            if d.get("ageUp") is not None and not (number(d["ageUp"].get("from")) and number(d["ageUp"].get("add"))):
                err(f"{w}: ageUp needs from and add")
            if d.get("avoidOnly") is not None and not (d.get("avoid") and set(d["avoidOnly"].get("complaints") or []) <= set(data["presentations"]) and (d["avoidOnly"].get("complaints") or words(d["avoidOnly"].get("sites")))):
                err(f"{w}: avoidOnly needs an avoid line, and known complaints or sites")
            if d.get("against") is not None and not words(d["against"]):
                err(f"{w}: against needs the words that speak against it")
            if d.get("test") is not None and not words(d["test"]):
                err(f"{w}: test needs the names a result is written under")
            for k in ("fromAge", "toAge"):
                if d.get(k) is not None and not number(d[k]):
                    err(f"{w}: {k} is not a number")
            for e in d.get("exam") or []:
                if e not in data["exam"]:
                    err(f"{w}: unknown exam {e}")
            for t in d.get("tests") or []:
                if t.get("test") not in data["tests"]:
                    err(f"{w}: unknown test {t.get('test')}")
            for n, o in enumerate(d.get("treatment") or []):
                wo = f"{w} option {n}"
                drug = formulary.get(o.get("formulary"))
                if not drug:
                    err(f"{wo}: formulary key {o.get('formulary')} not in NEML")
                elif o.get("formulation") not in [f.get("i") for f in drug.get("f25") or []]:
                    err(f'{wo}: formulation not in NEML: "{o.get("formulation")}"')
                if bool(band) != bool(o.get("child")):
                    err(f"{wo}: child is true for a child's dose, and only there")
                c = (o.get("dose") or {}).get("calc")
                if band and c and c.get("mgPerKg") and not (c.get("maxMg") or c.get("maxFromKg")):
                    err(f"{wo}: a dose by weight needs a top dose")
                u = (c or {}).get("under")
                if u is not None and not (number(u.get("kg")) and number(u.get("mgPerKg"))):
                    err(f"{wo}: under needs kg and mgPerKg")
                for r in (c or {}).get("parts") or []:
                    if not r.get("say") or not number(r.get("mgPerKg")) or not number(r.get("maxMg")):
                        err(f"{wo}: a part of a dose needs say, mgPerKg and maxMg")
                for r in (c or {}).get("byAge") or []:
                    if not (r.get("text") or number(r.get("mgPerKg"))) or not (number(r.get("from")) or number(r.get("to"))):
                        err(f"{wo}: byAge needs from and/or to in months, and mgPerKg or a text")
                for r in (c or {}).get("noWeight") or []:
                    if not r.get("text") or not (number(r.get("from")) or number(r.get("to"))):
                        err(f"{wo}: noWeight needs from and/or to in months, and a text")
                m = (o.get("avoidIn") or {}).get("minAgeM")
                if m is not None and not (band and number(m)):
                    err(f"{wo}: minAgeM is an age in months, for a child's dose")
                for r in (c or {}).get("bands") or (c or {}).get("ageBands") or []:
                    if not r.get("text") or not (number(r.get("from")) or number(r.get("to"))):
                        err(f"{wo}: a band needs from and/or to, and a text")
                if o.get("role") not in ROLES:
                    err(f"{wo}: role {o.get('role')} is not one of {', '.join(ROLES)}")
                for c in o.get("classes") or []:
                    if c not in classes:
                        err(f"{wo}: unknown class {c}")
                if o.get("link") is not None and not LINK.match(str(o.get("link"))):
                    err(f"{wo}: link must look like #/drug/<id> or #/fdb/<id>")
                elif str(o.get("link") or "").startswith("#/drug/") and o["link"][7:] not in cards:
                    err(f"{wo}: {o['link']} is not a drug card (no GUIDE.drugs entry with that id)")
                sources(wo, o)

        # presentations
        for pid, p in P.items():
            w = f"{band}presentations/{pid}"
            sources(w, p)
            for f in p.get("redFlags") or []:
                page(f"{w} red flag {f.get('id')}", f.get("page"))
                sources(f"{w} red flag {f.get('id')}", f)
            for k in ("extraExam", "dropExam"):
                if not set(p.get(k) or []) <= set(data["exam"]):
                    err(f"{w}: {k} names an unknown examination line")
            for x in p.get("ddx") or []:
                if x.get("id") not in D:
                    err(f"{w}: unknown ddx {x.get('id')}")
                elif (D[x["id"]].get("weights") or {}).get(pid, 2) <= 0:
                    err(f"{w} lists {x['id']}, whose weight for it is 0 or less")
                for k in ("onlyHere", "onlySaid", "noSigns"):
                    if x.get(k, True) is not True:
                        err(f"{w} {x.get('id')}: {k} is true or left out")
                if any(o not in data["presentations"] or o == pid for o in x.get("notBeside") or []):
                    err(f"{w} {x.get('id')}: notBeside names other complaints")
                for r in x.get("beside") or []:
                    if not (r.get("with") and pid not in r["with"] and set(r["with"]) <= set(data["presentations"]) and number(r.get("add")) and set(r.get("sites") or []) <= {s.get("id") for s in p.get("sites") or []} and r.get("behind", True) is True and (not r.get("behind") or all(pid in (data["presentations"][o].get("behind") or []) for o in r["with"]))):
                        err(f"{w} {x.get('id')}: a beside rule needs with (other complaints), add, and known sites; behind: true, for one that stands behind this complaint")
                if x.get("pregnant", True) is not True or any(r.get("pregnant", True) is not True for r in x.get("people") or []):
                    err(f"{w} {x.get('id')}: pregnant is true or left out")
                who(f"{w}: {x.get('id')}", x)
                for r in [x, *(x.get("people") or [])]:
                    if any(r.get(k) is not None and not number(r[k]) for k in ("fromM", "toM")):
                        err(f"{w}: {x.get('id')}: fromM and toM are ages in months")
                for r in x.get("people") or []:
                    who(f"{w}: {x.get('id')}", r)
                    ages = r.get("from") is not None or r.get("to") is not None
                    if not number(r.get("add")) or not (ages or r.get("fromM") is not None or r.get("toM") is not None or r.get("who") or r.get("pregnant")) or (ages and not day_range(r)):
                        err(f"{w}: people rule of {x.get('id')} needs who, pregnant and/or from and to (years), and add")
                for r in x.get("said") or []:
                    if not words(r.get("words")) or not number(r.get("add")) or (r.get("unless") is not None and not words(r["unless"])) or set(r) - {"words", "unless", "add", "sites"} or not set(r.get("sites") or []) <= {s.get("id") for s in p.get("sites") or []}:
                        err(f"{w}: said rule of {x.get('id')} needs words and add; unless must be words")
                for r in x.get("days") or []:
                    if not day_range(r) or not number(r.get("add")):
                        err(f"{w}: day rule of {x.get('id')} needs from and/or to (days), and add")
            listed = {x.get("id") for x in p.get("ddx") or []}
            site_ids = [s.get("id") for s in p.get("sites") or []]
            if len(set(site_ids)) != len(site_ids):
                err(f"{w}: two sites with one id")
            for s in p.get("sites") or []:
                ws = f"{w} site {s.get('id')}"
                if not s.get("label") or not (words(s.get("words")) or s.get("all")):
                    err(f"{ws}: needs a label and words")
                if s.get("all") is not None and not (words(s["all"]) and len(set(s["all"])) > 1 and set(s["all"]) <= {x.get("id") for x in p["sites"] if not x.get("all")}):
                    err(f"{ws}: all needs two or more other sites of {pid}")
                if s.get("ccWords") is not None and not words(s["ccWords"]):
                    err(f"{ws}: ccWords must be words")
                if not all(b.get("label") and b.get("text") for b in s.get("buttons") or []):
                    err(f"{ws}: needs buttons with a label and a text")
                ids = [x.get("id") for x in s.get("ddx") or []]
                for x in s.get("ddx") or []:
                    if x.get("id") not in listed:
                        err(f"{ws}: {x.get('id')} is not a differential of {pid}")
                    if not number(x.get("weight")) or x["weight"] <= 0:
                        err(f"{ws}: {x.get('id')} needs a weight above 0")
                if not ids or len(set(ids)) != len(ids):
                    err(f"{ws}: needs differentials, each once")
            if p.get("sites"):
                for i in sorted(listed - {x.get("id") for s in p["sites"] for x in s.get("ddx") or []}):
                    err(f"{w}: {i} is at none of the sites")
            if p.get("sites") and band != "infant " and not any(s.get("buttons") for s in p["sites"]):
                err(f"{w}: none of its sites has a button")
            ask = p.get("sitesAsk")
            if ask is not None and not (p.get("sites") and ask.get("label") and ask.get("aria")):
                err(f"{w}: sitesAsk needs sites, a label and an aria text")
            for x in p.get("patterns") or []:
                if not (words(x.get("before")) and words(x.get("at")) and words(x.get("after"))) or set(x) - {"before", "at", "after", "as", "site", "told"} or x.get("as", "alone") != "alone" or x.get("told", True) is not True or x.get("site") not in [None, *[s["id"] for s in p.get("sites") or []]]:
                    err(f"{w}: patterns need before, at and after words; as is alone, site is one of its sites, told is true, or they are left out")
            if p.get("alone") is not None and not words(p["alone"]):
                err(f"{w}: alone must be words")
            for k in ("notBefore", "takes", "takesNew", "aloneUnless"):
                if p.get(k) is not None and not words(p[k]):
                    err(f"{w}: {k} must be words")
            ac = p.get("accident")
            if ac is not None and not (set(ac) - {"also"} == {"site", "own", "strong", "falls", "weak", "faint", "after", "sick", "soft", "giddy", "body", "high", "notAfter"} and ac["site"] in [s["id"] for s in p.get("sites") or []] and set(ac["own"]) <= {*data["ddx"], *(data.get("childDdx") or {})} and all(words(x) for k, x in ac.items() if k != "site") and set(ac.get("also") or []) <= set(P)):
                err(f"{w}: accident needs its eleven word lists and a site")
            if p.get("who", "f") != "f":
                err(f"{w}: who is f or left out")
            b = p.get("bare")
            if b is not None and not (set(b) == {"words", "said", "unless"} and all(words(x) for x in b.values())):
                err(f"{w}: bare needs words, said and unless")
            tg = p.get("together")
            if tg is not None and not (tg and all(set(x) <= {"all", "unless", "site", "toAgeM"} and type(x.get("toAgeM", 0)) is int and x.get("toAgeM", 0) >= 0 and len(x.get("all") or []) > 1 and all(words(y) for y in x["all"]) and (x.get("unless") == [] or words(x.get("unless"))) and x.get("site") in [None, *[s["id"] for s in p.get("sites") or []]] for x in tg)):
                err(f"{w}: together needs two word lists or more, unless (may be empty), a known site, and toAgeM in months if given")
            if p.get("ownDays") is not None and not words(p["ownDays"]):
                err(f"{w}: ownDays must be words")
            dw = p.get("dropExamWhen")
            if dw is not None and not (set(dw) == {"lines", "sites", "words"} and dw["lines"] and set(dw["lines"]) <= set(data["exam"]) and set(dw["sites"]) <= set(site_ids) and words(dw["words"])):
                err(f"{w}: dropExamWhen needs known examination lines, known sites, and words")
            for s in p.get("sites") or []:
                if s.get("quiet", True) is not True or (s.get("quiet") and (s.get("buttons") or not any(s.get("id") in (o.get("all") or []) for o in p["sites"]))):
                    err(f"{w} site {s.get('id')}: a quiet site has no button and is part of an all")
            if p.get("takesFrom") is not None and not (words(p["takesFrom"]) and pid not in p["takesFrom"] and set(p["takesFrom"]) <= set(data["presentations"])):
                err(f"{w}: takesFrom names other complaints")
            st = p.get("stays")
            if st is not None and not (isinstance(st, dict) and st and set(st) <= set(p.get("behind") or []) and all(words(x) and set(x) <= {s.get("id") for s in p.get("sites") or []} for x in st.values())):
                err(f"{w}: stays names complaints of behind, each with sites of this one")
            if p.get("behind") is not None and not (words(p["behind"]) and p.get("alone") and pid not in p["behind"] and set(p["behind"]) <= set(data["presentations"])):
                err(f"{w}: behind names other complaints, and needs alone")
            f = p.get("firm")
            if f is not None and not ({"words", "behind"} <= set(f) <= {"words", "behind", "free"} and (words(f["words"]) or (f["words"] == [] and p.get("told"))) and ("free" not in f or words(f["free"])) and set(f["words"]) <= set(p.get("alone") or []) and pid not in f["behind"] and set(f["behind"]) <= set(data["presentations"])):
                err(f"{w}: firm needs words, all of them in alone, and behind: other complaints; free is a list of words")
            if p.get("notSitesWith") is not None and not (isinstance(p["notSitesWith"], dict) and set(p["notSitesWith"]) <= {s.get("id") for s in p.get("sites") or []} and all(words(x) for x in p["notSitesWith"].values())):
                err(f"{w}: notSitesWith: a site, and the words that name no other site beside it")
            n = p.get("likelyFrom")
            if n is not None and not (isinstance(n, list) and len(n) == 2 and all(isinstance(x, (int, float)) and 0 < x <= 1 for x in n) and n[0] <= n[1]):
                err(f"{w}: likelyFrom: two shares of the first score, the smaller one first")
            a = p.get("afterAge")
            if a is not None and not (set(a) == {"from", "said", "words", "site"} and number(a["from"]) and words(a["said"]) and words(a["words"]) and a["site"] in site_ids):
                err(f"{w}: afterAge needs from (an age), said and words, and a known site")
            if p.get("men") is not None and not (p["men"].get("to") in data["presentations"] and p["men"]["to"] != pid and p["men"].get("has") and set(p["men"]) == {"to", "has"}):
                err(f"{w}: men needs to (another complaint) and has (a word)")
            if p.get("notSites") is not None and not words(p["notSites"]):
                err(f"{w}: notSites must be words")
            for x in p.get("pinned") or []:
                if x.get("id") not in listed or not number(x.get("top")) or not set(x.get("sites") or [""]) <= set(site_ids):
                    err(f"{w}: pinned needs a listed differential, top and known sites")
            if not p.get("danger"):
                err(f"{w}: no danger list (Don't miss)")
            for x in p.get("danger") or []:
                wd = f"{w} danger {x.get('id')}"
                if x.get("ddx") is not None and x["ddx"] not in D:
                    err(f"{wd}: unknown ddx {x['ddx']}")
                if x.get("ddx") is not None and x["ddx"] in D and x["ddx"] not in listed:
                    err(f"{wd}: {x['ddx']} is not a differential of {pid}, so it would never show")
                if not set(x.get("sites") or []) <= set(site_ids):
                    err(f"{wd}: unknown site")
                if x.get("atSite") and not x.get("sites"):
                    err(f"{wd}: atSite needs sites")
                who(wd, x)
                if not re.match(r"[^:]+: \S", x.get("text") or ""):
                    err(f'{wd}: text must read "Name: signs"')
            for r in p.get("course") or []:
                if not day_range(r) or not r.get("text"):
                    err(f"{w}: course lines need from and/or to (days), and text")
                if not set(r.get("sites") or []) <= set(site_ids):
                    err(f"{w}: course line: unknown site")
                who(f"{w} course line", r)
            for r in p.get("do") or []:
                if not r.get("text"):
                    err(f"{w}: do lines need text")
                if r.get("test") is not None and (r["test"] not in data["tests"] or not r.get("away")):
                    err(f"{w}: do line with a test needs a known test, and away (what to do where it is not done)")
                if not set(r.get("sites") or []) <= set(site_ids):
                    err(f"{w}: do line: unknown site")
                if r.get("words") is not None and not words(r["words"]):
                    err(f"{w}: do line: words must be words")
                who(f"{w} do line", r)
                if r.get("named") and not r.get("sites"):
                    err(f"{w}: do line: named needs sites")
            for r in [x for part in ("course", "do", "avoid") if isinstance(p.get(part), list) for x in p[part] if isinstance(x, dict)]:
                if not set(r.get("notSites") or []) <= set(site_ids):
                    err(f"{w}: notSites: unknown site")
                if r.get("unless") is not None and not words(r["unless"]):
                    err(f"{w}: unless must be words")
                if r.get("calm") not in (None, True):
                    err(f"{w}: calm is true or left out")
            for r in p.get("testsFrom") or []:
                if not day_range(r) or not number(r.get("score")):
                    err(f"{w}: testsFrom lines need from and/or to (days), and a score")
            for r in p["avoid"] if isinstance(p.get("avoid"), list) else []:
                if not isinstance(r, dict) or not r.get("text") or not set(r.get("sites") or []) <= set(site_ids):
                    err(f"{w}: avoid lines need text and known sites")
                for other in r.get("notBeside") or []:
                    if other not in data["presentations"]:
                        err(f"{w}: do line: unknown complaint {other}")
                if not set(r.get("onlyWith") or []) <= set(D):
                    err(f"{w}: do line: unknown ddx in onlyWith")
                nw = r.get("notWith") or []
                for x in [nw] if isinstance(nw, str) else nw:
                    if x not in D:
                        err(f"{w}: do line: unknown ddx {x}")
            for e in p.get("extraExam") or []:
                if e not in data["exam"]:
                    err(f"{w}: unknown exam {e}")
            for n, b in enumerate(p.get("approach") or [], 1):
                sources(f"{w} approach block {n}", b)

    # 7. script lists
    have = set(files)
    index = root / "index.html"
    if index.exists():
        listed = script_list(index.read_text(encoding="utf-8"), "<!-- OPD start -->", "<!-- OPD end -->")
        if listed is not None:
            for f in sorted(have - listed):
                err(f"{f} not listed in index.html")
            for f in sorted(listed - have):
                err(f"index.html lists {f}, which does not exist")
    tests_page = root / "tools/opd-tests.html"
    if tests_page.exists():
        listed = script_list(tests_page.read_text(encoding="utf-8"), prefix="../")
        for f in sorted(have - listed):
            err(f"{f} not listed in tools/opd-tests.html")
        for f in sorted(listed - have):
            err(f"tools/opd-tests.html lists {f}, which does not exist")

    # 8. no network calls
    for rel in ["js/opd-core.js", "js/opd-note.js", "js/opd-ui.js"]:
        p = root / rel
        if p.exists():
            text = p.read_text(encoding="utf-8")
            for token in NETWORK:
                if token in text:
                    err(f"{rel}: network call ({token}) not allowed: patient data must stay on the device")
    return errors


def main(argv):
    root = pathlib.Path(argv[1]) if len(argv) > 1 else pathlib.Path(__file__).resolve().parent.parent
    errors = check(root)
    for e in errors:
        print(e)
    print("opd-check: OK" if not errors else f"opd-check: {len(errors)} problem(s)")
    return 1 if errors else 0


if __name__ == "__main__":
    sys.exit(main(sys.argv))
