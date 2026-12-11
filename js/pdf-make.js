/* Clinical Disease Guide — builds a real PDF file of a chapter inside the app (10 Dec 2026).
   Used on iPad / iPhone, where the print window does not open from a home-screen app, and as a fallback anywhere.
   Libraries (MIT, in js/vendor/): pdfmake 0.3.16 + Roboto fonts, html-to-pdfmake 2.6.2. Loaded only when asked.
   CDG_PDF.build(articleEl, { title, sub, meta, skip: { images, flows, qbank, refs, qc } }, progress) → Promise<Blob> */
window.CDG_PDF = (function () {
  const C = { head: "#0F2C59", ink: "#1F2328", muted: "#5B6470", line: "#D5D9DE", red: "#B42318", amber: "#9A6700", green: "#2F6656", blue: "#2D5B9A", bt: "#7A3E9D" };
  // Roboto lacks these glyphs: write them as text
  const fixText = t => t.replace(/→/g, "->").replace(/←/g, "<-").replace(/↑/g, "(up)").replace(/↓/g, "(down)").replace(/⅓/g, "1/3").replace(/⅔/g, "2/3");

  const toDataUrl = (url, maxW) => fetch(url, { mode: "cors" }).then(r => { if (!r.ok) throw 0; return r.blob(); }).then(b => new Promise((ok, no) => {
    if (/svg/.test(b.type)) return no(0);   // pdfmake images: PNG / JPEG only
    const u = URL.createObjectURL(b), im = new Image();
    im.onload = () => {   // re-encode through a canvas: small JPEG, any format the browser can read
      const w = Math.min(maxW, im.naturalWidth), h = Math.round(im.naturalHeight * w / im.naturalWidth);
      const cv = document.createElement("canvas"); cv.width = w; cv.height = h;
      const g = cv.getContext("2d"); g.fillStyle = "#fff"; g.fillRect(0, 0, w, h); g.drawImage(im, 0, 0, w, h);
      URL.revokeObjectURL(u); ok(cv.toDataURL("image/jpeg", 0.85));
    };
    im.onerror = () => { URL.revokeObjectURL(u); no(0); };
    im.src = u;
  }));

  // walk the pdfmake tree: fit images, spread table columns over the page width, keep headings with their text
  function tidy(node) {
    if (Array.isArray(node)) { node.forEach(tidy); return; }
    if (!node || typeof node !== "object") return;
    if (node.image) { node.fit = [460, 300]; delete node.width; delete node.height; node.alignment = "center"; node.margin = [0, 4, 0, 4]; }
    if (node.table) {
      const n = Math.max(...node.table.body.map(r => r.length));
      node.table.widths = Array(n).fill(n > 3 ? "*" : "auto");
      if (n <= 3) node.table.widths[n - 1] = "*";
      node.table.headerRows = node.table.body.length > 1 && node.table.body[0].some(c => c && c.nodeName === "TH") ? 1 : 0;
      node.layout = { hLineColor: () => C.line, vLineColor: () => C.line, hLineWidth: () => 0.5, vLineWidth: () => 0.5, paddingLeft: () => 4, paddingRight: () => 4, paddingTop: () => 2.5, paddingBottom: () => 2.5 };
      node.fontSize = n > 4 ? 7.5 : 8.5;
      node.table.body.forEach(r => r.forEach(tidy));
    }
    ["stack", "text", "ul", "ol", "columns"].forEach(k => Array.isArray(node[k]) && node[k].forEach(tidy));
    if (node.nodeName === "H2" || node.nodeName === "H3" || node.nodeName === "H4") node.headlineLevel = 1;
  }

  async function build(article, o, progress) {
    progress = progress || (() => {});
    progress(5, "Preparing the chapter…");
    const art = article.cloneNode(true);
    art.querySelectorAll("details").forEach(d => d.open = true);
    const kill = [".no-print", ".calc", ".sec-nav", ".art-actions", ".mobile-toc", ".crumb", ".back-chip", ".vtabs", ".related", "button", "script", "style", ".pic::after", ".hero-fig", "header.art-head", "p.foot"];
    const sk = o.skip || {};
    if (sk.images) kill.push("#images", "figure.img");
    if (sk.flows) kill.push("#flows");
    if (sk.qbank) kill.push("#qbank");
    if (sk.refs) kill.push("#refs");
    if (sk.qc) kill.push("#qc");
    kill.forEach(s => { try { art.querySelectorAll(s).forEach(x => x.remove()); } catch (e) {} });
    // definition lists (image details, key facts): one "Term: value" line each, so words never run together
    art.querySelectorAll("dl").forEach(dl => { const out = document.createElement("div");
      [...dl.querySelectorAll("dt")].forEach(dt => { const dd = dt.nextElementSibling; const q = document.createElement("p"); q.innerHTML = "<b>" + dt.innerHTML + ":</b> " + (dd && dd.tagName === "DD" ? dd.innerHTML : ""); out.appendChild(q); });
      dl.replaceWith(out); });
    art.querySelectorAll("summary").forEach(s => { const b = document.createElement("p"); b.innerHTML = "<b>" + s.innerHTML + "</b>"; s.replaceWith(b); });
    art.querySelectorAll("section > h2 .n").forEach(n => n.textContent = n.textContent + ". ");
    // images → small JPEG data URLs (the original images were already shown on screen, so they come from the cache)
    const imgs = [...art.querySelectorAll("img")];
    // match each copied image to its on-screen original by its src attribute (never by position: the hero copy at the top shifts positions)
    const orig = [...article.querySelectorAll("img")], bySrc = new Map(orig.map(o => [o.getAttribute("src"), o]));
    let done = 0;
    await Promise.all(imgs.map((im, i) => {
      const o = bySrc.get(im.getAttribute("src")), src = (o && (o.currentSrc || o.src)) || im.src;
      im.removeAttribute("srcset"); im.removeAttribute("sizes"); im.removeAttribute("style"); im.removeAttribute("width"); im.removeAttribute("height");
      return toDataUrl(src, 1100).then(d => { im.setAttribute("src", d); }, () => { const f = im.closest(".pic") || im; f.remove(); })
        .then(() => progress(10 + Math.round(40 * ++done / imgs.length), "Adding images…"));
    }));
    progress(55, "Laying out pages…");
    await new Promise(r => setTimeout(r, 30));
    let content = htmlToPdfmake(art.innerHTML, {
      tableAutoSize: false, removeExtraBlanks: true, collapseMargins: true, replaceText: fixText,
      defaultStyles: {
        h2: { fontSize: 14, bold: true, color: C.head, margin: [0, 14, 0, 5] }, h3: { fontSize: 11.5, bold: true, color: C.head, margin: [0, 9, 0, 3] },
        h4: { fontSize: 10.5, bold: true, color: C.head, margin: [0, 7, 0, 2] }, p: { margin: [0, 2, 0, 5] }, a: { color: C.blue, decoration: "" },
        li: { margin: [0, 1, 0, 1] }, th: { bold: true, fillColor: "#EEF1F4" }, table: { margin: [0, 3, 0, 8] }, figcaption: { fontSize: 8.5, color: C.muted, margin: [0, 2, 0, 8] }
      }
    });
    tidy(content);
    const st = { fontSize: 9.5, lineHeight: 1.22, color: C.ink };
    const doc = {
      pageSize: "A4", pageMargins: [42, 54, 42, 50], info: { title: o.title, creator: "Clinical Disease Guide" },
      defaultStyle: st,
      styles: {
        box: { margin: [0, 4, 0, 8] }, danger: { color: C.red }, warn: { color: C.amber }, good: { color: C.green }, info: { color: C.blue }, bt: { color: C.bt },
        lbl: { fontSize: 7, bold: true, color: C.muted }, ref: { fontSize: 7, color: C.blue }, "sec-lead": { italics: true, color: C.muted }, n: { color: C.muted }
      },
      header: (page, pages) => page === 1 ? null : { text: o.title, fontSize: 7.5, color: C.muted, margin: [42, 24, 42, 0] },
      footer: (page, pages) => ({ columns: [{ text: "Clinical Disease Guide · check doses against your local formulary", fontSize: 7, color: C.muted }, { text: `Page ${page} of ${pages}`, alignment: "right", fontSize: 7.5, color: C.muted }], margin: [42, 16, 42, 0] }),
      // keep a heading with its text: move it to the next page when it starts in the last ~15% of the page
      pageBreakBefore: (cur, next) => cur.headlineLevel === 1 && cur.nodeName && /H[234]/.test(cur.nodeName) && (next.length === 0 || (cur.startPosition && cur.startPosition.top > 690)),
      content: [
        { text: fixText(o.title), fontSize: 20, bold: true, color: C.head, margin: [0, 0, 0, 4] },
        o.sub ? { text: fixText(o.sub), fontSize: 10.5, color: C.muted, margin: [0, 0, 0, 6] } : "",
        o.meta ? { text: fixText(o.meta), fontSize: 8, color: C.muted, margin: [0, 0, 0, 10] } : "",
        { canvas: [{ type: "line", x1: 0, y1: 0, x2: 511, y2: 0, lineWidth: 0.8, lineColor: C.line }], margin: [0, 0, 0, 8] },
        ...[].concat(content)
      ]
    };
    progress(70, "Writing the PDF…");
    await new Promise(r => setTimeout(r, 30));
    const blob = await pdfMake.createPdf(doc).getBlob();
    progress(100, "Ready");
    return blob;
  }
  return { build };
})();
