"""Make the in-app copy of a Bhutan guideline PDF: adds an outline (bookmarks) that is open on start, and saves it for fast web view.
   Page content is not changed.  python3 tools/bt-pdf.py original.pdf pdf/bt/name.pdf outline.txt
   outline.txt: one entry a line, "PDFpage<space>Title"; two leading spaces make it a sub-entry."""
import sys, pikepdf
src, out, ol = sys.argv[1:4]   # optional 4th: pages printed sideways, e.g. 10-66,74,75 (turned upright)
turn = {p for r in (sys.argv[4].split(",") if len(sys.argv) > 4 else []) for p in range(int(r.split("-")[0]), int(r.split("-")[-1]) + 1)}
with pikepdf.open(src) as pdf:
    n = len(pdf.pages)
    for p in turn: pdf.pages[p - 1].Rotate = 270
    for r in sys.argv[5:]: pdf.pages[int(r) - 1].Rotate = 90   # further arguments: pages turned the other way
    with pdf.open_outline() as o:
        o.root.clear(); top = None
        for line in open(ol, encoding="utf-8"):
            if not line.strip(): continue
            pg, title = line.strip().split(" ", 1); pg = int(pg); assert 1 <= pg <= n, line
            it = pikepdf.OutlineItem(title, pg - 1)
            if line.startswith("  ") and top is not None: top.children.append(it)
            else: top = it; it.is_closed = False; o.root.append(it)
    pdf.Root.PageMode = pikepdf.Name.UseOutlines
    pdf.save(out, linearize=True, object_stream_mode=pikepdf.ObjectStreamMode.generate)
print(out, n, "pages")
# the same outlines for the app: js/bt-outlines.js
import glob, json, os
o = {}
for f in sorted(glob.glob("tools/bt-outlines/*.txt")):
    o[os.path.basename(f)[:-4]] = [[int(l.strip().split(" ", 1)[0]), l.strip().split(" ", 1)[1], 1 if l.startswith("  ") else 0] for l in open(f, encoding="utf-8") if l.strip()]
open("js/bt-outlines.js", "w", encoding="utf-8").write("/* made by tools/bt-pdf.py: outline of each original PDF [page, title, level] */\nwindow.CDG_BTO = " + json.dumps(o, ensure_ascii=False, separators=(",", ":")) + ";\n")
