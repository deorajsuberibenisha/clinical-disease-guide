#!/usr/bin/env python3
"""Run the OPD JavaScript tests, or check that a page renders, in a headless
Edge or Chrome browser. No Node or other installs are needed.

Usage (from the repository root):
  python -I tools/opd-run-tests.py                       run tools/opd-tests.html
  python -I tools/opd-run-tests.py "tools/opd-tests.html#1of3"
                                                         run every third test (run 1of3, 2of3 and 3of3 together)
  python -I tools/opd-run-tests.py index.html#/opd data-opd-root
                                                         pass if the rendered page contains the text

Set OPD_BROWSER to a browser executable to override the search below.
Exit code 0 when everything passed, 1 otherwise.
"""
import html
import os
import pathlib
import re
import shutil
import subprocess
import sys
import tempfile

ROOT = pathlib.Path(__file__).resolve().parent.parent
CANDIDATES = [
    r"C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe",
    r"C:\Program Files\Microsoft\Edge\Application\msedge.exe",
    r"C:\Program Files\Google\Chrome\Application\chrome.exe",
    "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
    "/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge",
    "google-chrome",
    "chromium",
    "chromium-browser",
    "microsoft-edge",
]


def find_browser():
    env = os.environ.get("OPD_BROWSER")
    if env:
        return env
    for c in CANDIDATES:
        if os.path.isabs(c):
            if os.path.exists(c):
                return c
        elif shutil.which(c):
            return shutil.which(c)
    sys.exit("opd-run-tests: no Edge or Chrome found; set OPD_BROWSER")


def dump_dom(url):
    with tempfile.TemporaryDirectory(ignore_cleanup_errors=True) as profile:
        cmd = [find_browser(), "--headless=new", "--disable-gpu", "--no-first-run",
               "--no-default-browser-check", f"--user-data-dir={profile}",
               "--virtual-time-budget=20000", "--dump-dom", url]
        try:
            done = subprocess.run(cmd, capture_output=True, text=True, encoding="utf-8",
                                  errors="replace", timeout=90)
        except subprocess.TimeoutExpired:
            return None
        return done.stdout


def main(argv):
    page = argv[1] if len(argv) > 1 else "tools/opd-tests.html"
    expect = argv[2] if len(argv) > 2 else "OPD-TESTS"
    path, _, frag = page.partition("#")
    url = (ROOT / path).resolve().as_uri() + ("#" + frag if frag else "")
    dom = dump_dom(url)
    if dom is None:
        print("opd-run-tests: the browser timed out")
        return 1
    if expect != "OPD-TESTS":
        if expect in dom:
            print(f"PASS: {page} contains {expect}")
            return 0
        print(f"FAIL: {page} does not contain {expect}")
        return 1
    m = re.search(r'<pre id="opd-results">(.*?)</pre>', dom, re.S)
    text = html.unescape(m.group(1)) if m else ""
    print(text.strip() or "opd-run-tests: no results (the test page did not finish)")
    s = re.search(r"OPD-TESTS passed=(\d+) failed=(\d+)", text)
    return 0 if s and s.group(2) == "0" else 1


if __name__ == "__main__":
    sys.exit(main(sys.argv))
