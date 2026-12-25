/* Clinical Disease Guide — builds a real PDF file of a chapter inside the app (10 Dec 2026).
   Used on iPad / iPhone, where the print window does not open from a home-screen app, and as a fallback anywhere.
   Libraries (MIT, in js/vendor/): pdfmake 0.3.16 + Roboto fonts, html-to-pdfmake 2.6.2. Loaded only when asked.
   CDG_PDF.build(articleEl, { title, sub, meta, skip: { images, flows, qbank, refs, qc } }, progress) → Promise<Blob> */
window.CDG_PDF = (function () {
  const C = { head: "#0F2C59", ink: "#1F2328", muted: "#5B6470", line: "#D5D9DE", red: "#B42318", amber: "#9A6700", green: "#2F6656", blue: "#2D5B9A", bt: "#7A3E9D" };
  // Roboto lacks these glyphs: write them as text
  const fixText = t => t.replace(/→/g, "->").replace(/←/g, "<-").replace(/↑/g, "(up)").replace(/↓/g, "(down)").replace(/⅓/g, "1/3").replace(/⅔/g, "2/3");

  // ---- the reader's chosen font (25 Dec 2026) ----
  // Fonts (SIL OFL) come from Fontsource as plain WOFF, per weight; Google's WOFF2 crashes pdfmake's font parser.
  // Handwriting and book fonts lack symbols such as >= <= K+ HCO3- SpO2 Greek letters and µ, so every
  // character outside a safe Latin set is written in Roboto: nothing is ever dropped from a dose or a value.
  const FS = "https://cdn.jsdelivr.net/fontsource/fonts/";
  const WF = { Literata: ["literata", 1], Garamond: ["eb-garamond", 1], Atkinson: ["atkinson-hyperlegible-next", 1], Shantell: ["shantell-sans", 1],
    Kalam: ["kalam", 1], Patrick: ["patrick-hand", 0], Caveat: ["caveat", 1], Dancing: ["dancing-script", 1], Courier: ["courier-prime", 1] };
  // reader font → [body family, heading family, body size factor, heading size factor]
  const PICK = { literata: ["Literata", "Literata", 1, 1], garamond: ["Garamond", "Garamond", 1.1, 1.06], palatino: ["Literata", "Literata", 1, 1], hyper: ["Atkinson", "Atkinson", 1, 1],
    shantell: ["Shantell", "Caveat", 0.98, 1.3], kalam: ["Kalam", "Caveat", 1.02, 1.3], patrick: ["Patrick", "Caveat", 1.1, 1.3], caveat: ["Caveat", "Caveat", 1.32, 1.3],
    cursive: ["Dancing", "Dancing", 1.22, 1.15], typewriter: ["Courier", "Courier", 0.98, 1] };
  const THEME_FONT = { journal: "shantell", notebook: "kalam", ivory: "literata" };
  const loaded = new Set();
  const b64 = ab => { let s = ""; const a = new Uint8Array(ab); for (let i = 0; i < a.length; i += 8192) s += String.fromCharCode.apply(null, a.subarray(i, i + 8192)); return btoa(s); };
  const getFont = u => fetch(u, { mode: "cors" }).then(r => { if (!r.ok) throw 0; return r.arrayBuffer(); }).then(b64);
  async function readingFont() {
    const R = (window.CDG_READER && CDG_READER.prefs && CDG_READER.prefs()) || {};
    const p = PICK[R.rf || THEME_FONT[R.rt]];
    if (!p || typeof pdfMake.addVirtualFileSystem !== "function") return null;
    try {
      for (const fam of new Set([p[0], p[1]])) {
        if (loaded.has(fam)) continue;
        const [id, bold] = WF[fam], v = {};
        const [n, b] = await Promise.all([getFont(FS + id + "@latest/latin-400-normal.woff"), getFont(FS + id + "@latest/latin-" + (bold ? 700 : 400) + "-normal.woff")]);
        v["cdg-" + fam + "-n.woff"] = n; v["cdg-" + fam + "-b.woff"] = b;
        pdfMake.addVirtualFileSystem(v);
        pdfMake.addFonts({ [fam]: { normal: "cdg-" + fam + "-n.woff", bold: "cdg-" + fam + "-b.woff", italics: "cdg-" + fam + "-n.woff", bolditalics: "cdg-" + fam + "-b.woff" } });
        loaded.add(fam);
      }
      return { body: p[0], head: p[1], bb: p[2], hb: p[3] };
    } catch (e) { return null; }   // offline or blocked: the plain Roboto PDF, still complete
  }
  const SAFE = /[\u0020-\u007E\u00A0-\u00B4\u00B6-\u00FF\u2013\u2014\u2018\u2019\u201C\u201D\u2022\u2026\s]/;
  const UNSAFE = /[^\u0020-\u007E\u00A0-\u00B4\u00B6-\u00FF\u2013\u2014\u2018\u2019\u201C\u201D\u2022\u2026\s]/;
  function runs(str) {
    if (!UNSAFE.test(str)) return str;
    const out = []; let cur = "", bad = false;
    for (const ch of str) { const b = !SAFE.test(ch); if (b !== bad && cur) { out.push(bad ? { text: cur, font: "Roboto" } : cur); cur = ""; } bad = b; cur += ch; }
    if (cur) out.push(bad ? { text: cur, font: "Roboto" } : cur);
    return { text: out };
  }
  function glyphs(n) {   // returns the node (strings may come back as { text: [...] })
    if (typeof n === "string") return runs(n);
    if (Array.isArray(n)) return n.map(glyphs);
    if (!n || typeof n !== "object" || n.image || n.canvas || n.svg || n.font === "Roboto") return n;
    if (typeof n.text === "string") { const r = runs(n.text); if (r !== n.text) n.text = r.text; }
    else if (Array.isArray(n.text)) n.text = n.text.map(glyphs);
    else if (n.text && typeof n.text === "object") n.text = glyphs(n.text);
    ["stack", "ul", "ol", "columns"].forEach(k => { if (Array.isArray(n[k])) n[k] = n[k].map(glyphs); });
    if (n.table && Array.isArray(n.table.body)) n.table.body = n.table.body.map(r => r.map(glyphs));
    return n;
  }
  let RF = null;   // the font in use for this build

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
      node.fontSize = (n > 4 ? 7.5 : 8.5) * (RF ? RF.bb : 1);
      node.table.body.forEach(r => r.forEach(tidy));
    }
    ["stack", "text", "ul", "ol", "columns"].forEach(k => Array.isArray(node[k]) && node[k].forEach(tidy));
    if (node.nodeName === "H2" || node.nodeName === "H3" || node.nodeName === "H4") node.headlineLevel = 1;
    // html-to-pdfmake puts a div's classes on its children, so a box is a DIV whose every child carries "box"
    const kids = Array.isArray(node.stack) ? node.stack.filter(x => x && typeof x === "object") : [];
    const all = c => kids.length > 0 && kids.every(k => [].concat(k.style || []).includes(c));
    const cls = kids.length ? [].concat(kids[0].style || []) : [];
    if (node.nodeName === "DIV" && all("box")) {
      const kind = ["red", "amber", "green", "blue", "bt"].find(k => cls.includes(k)) || "blue";
      const col = { red: C.red, amber: C.amber, green: C.green, blue: C.blue, bt: C.bt }[kind];
      const fill = { red: "#FBEFEE", amber: "#FBF4E6", green: "#EEF5F1", blue: "#EEF2F8", bt: "#F3EFF8" }[kind];
      const inner = Object.assign({}, node); ["style", "nodeName", "margin"].forEach(k => delete inner[k]);
      Object.keys(node).forEach(k => delete node[k]);
      node.table = { widths: ["*"], body: [[Object.assign({ fillColor: fill }, inner.stack ? { stack: inner.stack } : inner.text ? { text: inner.text } : { stack: [inner] })]] };
      node.layout = { hLineWidth: () => 0, vLineWidth: i => i === 0 ? 2.2 : 0, vLineColor: () => col, paddingLeft: () => 9, paddingRight: () => 8, paddingTop: () => 6, paddingBottom: () => 5 };
      node.margin = [0, 4, 0, 8];
      return;
    }
    if (node.nodeName === "DIV" && kids.length > 1 && kids.every(k => k.nodeName === "DIV" && Array.isArray(k.stack) && k.stack.length && k.stack.every(g => !g || typeof g !== "object" || [].concat(g.style || []).includes("glance")))) {
      const cells = kids;
      cells.forEach(c => { const h = c.stack.find(g => g && g.nodeName === "H4"); if (h) Object.assign(h, RF && /Caveat|Dancing/.test(RF.head) ? { color: C.hot, fontSize: 9.5 * RF.hb, bold: true, font: RF.head, margin: [0, 0, 0, 2] } : { color: C.hot, fontSize: 7.5, bold: true, characterSpacing: 0.7, margin: [0, 0, 0, 3], text: typeof h.text === "string" ? h.text.toUpperCase() : h.text }); });
      const rows = []; for (let i = 0; i < cells.length; i += 3) rows.push([0, 1, 2].map(j => cells[i + j] ? Object.assign({ fillColor: C.soft }, { stack: [cells[i + j]] }) : { text: "" }));
      Object.keys(node).forEach(k => delete node[k]);
      node.table = { widths: ["*", "*", "*"], body: rows };
      node.layout = { hLineWidth: () => 3, vLineWidth: () => 3, hLineColor: () => "#FFFFFF", vLineColor: () => "#FFFFFF", paddingLeft: () => 7, paddingRight: () => 7, paddingTop: () => 6, paddingBottom: () => 6 };
      node.margin = [0, 4, 0, 8];
      return;
    }
  }

  async function build(article, o, progress) {
    progress = progress || (() => {});
    // reading theme ink (js/reader.js); falls back to the guide's navy
    const ink = (window.CDG_READER && CDG_READER.pdfInk()) || { head: C.head, accent: C.green, hot: C.green, soft: "#F6F5F1" };
    C.head = ink.head; C.acc = ink.accent; C.hot = ink.hot; C.soft = ink.soft;
    progress(5, "Preparing the chapter…");
    const art = article.cloneNode(true);
    art.querySelectorAll("details").forEach(d => d.open = true);
    const kill = [".no-print", ".calc", ".sec-nav", ".art-actions", ".mobile-toc", ".crumb", ".back-chip", ".vtabs", ".related", "button", "script", "style", ".pic::after", ".hero-fig", "header.art-head", "p.foot"];
    // section titles sit inside fold buttons (13 Dec 2026): keep their words before buttons are removed
    art.querySelectorAll("section > h2 > button.sec-tg").forEach(b => { b.querySelectorAll(".sec-chev,svg").forEach(x => x.remove()); b.replaceWith(...b.childNodes); });
    art.querySelectorAll(".fold-sec.shut").forEach(x => x.classList.remove("shut"));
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
    progress(52, "Loading your reading font…");
    RF = await readingFont();
    const hb = RF ? RF.hb : 1, HF = RF ? { font: RF.head } : {};
    progress(55, "Laying out pages…");
    await new Promise(r => setTimeout(r, 30));
    let content = htmlToPdfmake(art.innerHTML, {
      tableAutoSize: false, removeExtraBlanks: true, collapseMargins: true, replaceText: fixText,
      defaultStyles: {
        h2: Object.assign({ fontSize: 15 * hb, bold: true, color: C.head, margin: [0, 16, 0, 6] }, HF), h3: Object.assign({ fontSize: 11.5 * hb, bold: true, color: C.acc, margin: [0, 9, 0, 3] }, HF),
        h4: Object.assign({ fontSize: 10.5 * hb, bold: true, color: C.head, margin: [0, 7, 0, 2] }, HF), p: { margin: [0, 2, 0, 5] }, a: { color: C.blue, decoration: "" },
        li: { margin: [0, 1, 0, 1] }, th: { bold: true, color: C.acc, fillColor: C.soft }, table: { margin: [0, 3, 0, 8] }, figcaption: { fontSize: 8.5, color: C.muted, margin: [0, 2, 0, 8] }
      }
    });
    tidy(content);
    const st = { fontSize: 9.5 * (RF ? RF.bb : 1), lineHeight: 1.22, color: C.ink };
    if (RF) st.font = RF.body;
    const doc = {
      pageSize: "A4", pageMargins: [42, 54, 42, 50], info: { title: o.title, creator: "Clinical Disease Guide" },
      defaultStyle: st,
      styles: {
        box: { margin: [0, 4, 0, 8] }, danger: { color: C.red }, warn: { color: C.amber }, good: { color: C.green }, info: { color: C.blue }, bt: { color: C.bt },
        lbl: { fontSize: 7, bold: true, color: C.muted }, ref: { fontSize: 7, color: C.blue }, "sec-lead": { italics: true, color: C.muted }, n: { color: C.hot }
      },
      header: (page, pages) => page === 1 ? null : { columns: [{ text: fixText(o.title), fontSize: 7.5, color: C.muted }, { text: "Clinical Disease Guide", alignment: "right", fontSize: 7.5, color: C.muted }], margin: [42, 24, 42, 0] },
      footer: (page, pages) => ({ columns: [{ text: "Clinical Disease Guide · check doses against your local formulary", fontSize: 7, color: C.muted }, { text: `${page} / ${pages}`, alignment: "right", fontSize: 7.5, color: C.muted }], margin: [42, 16, 42, 0] }),
      // keep a heading with its text: move it to the next page when it starts in the last ~15% of the page
      pageBreakBefore: (cur, next) => cur.headlineLevel === 1 && cur.nodeName && /H[234]/.test(cur.nodeName) && (next.length === 0 || (cur.startPosition && cur.startPosition.top > 690)),
      content: [
        { text: "DISEASE CHAPTER", fontSize: 7.5, bold: true, color: C.acc, characterSpacing: 1.2, margin: [0, 0, 0, 4] },
        Object.assign({ text: fixText(o.title), fontSize: 24 * hb, bold: true, color: C.head, margin: [0, 0, 0, 5] }, HF),
        o.sub ? { text: fixText(o.sub), fontSize: 10.5, color: C.muted, margin: [0, 0, 0, 6] } : "",
        o.meta ? { text: fixText(o.meta), fontSize: 8, color: C.muted, margin: [0, 0, 0, 10] } : "",
        { canvas: [{ type: "rect", x: 0, y: 0, w: 46, h: 2.4, r: 1.2, color: C.hot }], margin: [0, 2, 0, 12] },
        ...[].concat(content)
      ]
    };
    if (RF) { doc.content = glyphs(doc.content); const h = doc.header, f = doc.footer; doc.header = (a, b) => glyphs(h(a, b)); doc.footer = (a, b) => glyphs(f(a, b)); }
    progress(70, "Writing the PDF…");
    await new Promise(r => setTimeout(r, 30));
    const blob = await pdfMake.createPdf(doc).getBlob();
    progress(100, "Ready");
    return blob;
  }
  return { build };
})();
