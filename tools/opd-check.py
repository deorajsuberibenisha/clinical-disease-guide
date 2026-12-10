#!/usr/bin/env python3
"""Check the OPD content files in js/opd-data/ before they go live.

Usage (from the repository root):  python -I tools/opd-check.py [root]
Prints each problem, then "opd-check: OK" or "opd-check: <n> problem(s)". Exit 0 when clean.

Every content file is exactly one statement:  OPD_DATA.add("<category>", <strict JSON>);
(double quotes, no comments, no trailing commas). Checks:
 1. every file parses, with a known category and no duplicate ids;
 2. every medicine is in NEML 2025 (js/formulary.js), with its formulation spelled exactly as listed;
 3. every chapter link ("page") is a registered page in js/pages/;
 4. every exam line, test, differential and allergy class referred to exists;
 5. every clinical item has sources, and every source id is in sources.js;
 6. roles, test levels and drug links have the allowed shapes;
 7. index.html (between <!-- OPD start --> and <!-- OPD end -->) and tools/opd-tests.html load exactly
    the content files that exist;
 8. the OPD code makes no network calls (patient data stays on the device).
"""
import json
import pathlib
import re
import sys

CATEGORIES = ["sources", "tests", "exam", "allergyClasses", "alerts", "ddx", "presentations"]
ROLES = ["first-line", "alternative", "severe", "avoid"]
HSS_LEVELS = ["PHC", "THC", "H3", "H2", "H1", "RRH", "NRH"]
# Drug classes that need no allergy class of their own (nobody is "allergic to ORS").
OPD_FREE_CLASSES = ["tetracycline", "antimalarial", "analgesic", "ors", "fluoroquinolone", "macrolide"]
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

    # tests
    for tid, t in data["tests"].items():
        lv = t.get("levels")
        ok_shape = lv is None or (isinstance(lv, dict) and sorted(lv) == sorted(HSS_LEVELS)
                                  and all(v in (True, False, "selected", None) for v in lv.values()))
        if not ok_shape:
            err(f'tests/{tid}: levels must be null or have exactly {", ".join(HSS_LEVELS)} with true/false/"selected"/null')
        sources(f"tests/{tid}", t)

    for cid, c in data["allergyClasses"].items():
        sources(f"allergyClasses/{cid}", c)
    for aid, a in data["alerts"].items():
        sources(f"alerts/{aid}", a)

    # differentials
    for did, d in data["ddx"].items():
        w = f"ddx/{did}"
        page(w, d.get("page"))
        sources(w, d)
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
    for pid, p in data["presentations"].items():
        w = f"presentations/{pid}"
        sources(w, p)
        for f in p.get("redFlags") or []:
            page(f"{w} red flag {f.get('id')}", f.get("page"))
            sources(f"{w} red flag {f.get('id')}", f)
        for x in p.get("ddx") or []:
            if x.get("id") not in data["ddx"]:
                err(f"{w}: unknown ddx {x.get('id')}")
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
    for rel in ["js/opd-core.js", "js/opd-ui.js"]:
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
