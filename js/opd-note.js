/* The EMR note, laid out (the text itself is made in js/opd-core.js and may have been edited by hand).
   OPD.noteLayout reads the text into sections; the other functions write the same sections as
     notePlain   plain text with headings and spacing, for an EMR box that takes text only
     noteHtml    the sheet on the screen (classes, css/opd.css)
     noteRich    tables with their own styling, for an EMR or a document that takes them
   Nothing of the text is left out, except the hint that a dose waits for the weight: the screen shows it, a copy does not. */
(() => {
  const OPD = window.OPD, norm = OPD.normalise;
  const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
  const upper1 = t => t.charAt(0).toUpperCase() + t.slice(1);
  const has = (o, k) => k != null && Object.prototype.hasOwnProperty.call(o, k);      // a line may begin with any word, "constructor" too
  const once = make => { const had = new WeakMap(); return data => { if (!had.has(data)) had.set(data, make(data)); return had.get(data); }; };

  const TITLES = { cc: "Presenting complaints", hx: "History", oe: "Examination", dx: "Differential diagnosis", ix: "Investigations", rx: "Treatment" };
  const HISTORY = { HPI: "Present illness", PMH: "Past medical", PSH: "Past surgical", "Drug Hx": "Drugs", Allergy: "Allergies", "Menstrual/Obs Hx": "Menstrual and obstetric", FHx: "Family", "Social Hx": "Social" };
  // anything more than a plain "none" is shown as an allergy: "no allergy to penicillin, but a rash with sulfa"
  const NO_ALLERGY = /^(?:nkda|nka|nil|no|none|not known|(?:no|none|nil)(?: known)?(?: drug| food)?(?: allerg(?:y|ies))?(?: known)?)[.\s]*$/i;

  /* ---------- investigations: what the patient gives or goes to ---------- */
  const GROUPS = {
    Blood: "cbc malaria-rdt malaria-smear dengue-rapid scrub-igm lepto-serology blood-culture lft rft rbs hiv-rapid crp amylase-lipase troponin hbsag inr tsh coeliac-serology syphilis psa hba1c ck aso calcium brucella-serology hla-b27 protein-electrophoresis uric-acid rheumatoid-factor anti-ccp ana chikungunya-test aptt d-dimer lipids hb ferritin blood-film bnp measles-igm vitamin-b12 clotting-20 blood-group cross-match fsh-prolactin hcg-blood",
    Urine: "urine-re urine-ketones urine-culture urine-afb pregnancy-test",
    Stool: "stool-re stool-occult-blood stool-culture h-pylori-stool c-difficile afp-stool",
    "Swabs and fluids": "csf sputum-afb xpert throat-swab vaginal-swab urethral-swab cervical-swab pus-swab joint-fluid pleural-fluid skin-scraping slit-skin-smear corneal-scraping cervical-screening",
    Imaging: "cxr ct-head ultrasound-abdomen xray-abdomen ct-abdomen xray-spine xray-pelvis mri-spine ct-aorta dxa xray-joint echo mri-joint ct-lungs ct-chest leg-ultrasound limb-doppler ultrasound-chest ultrasound-breast mri-brain ct-sinuses eye-ultrasound xray-orbit xray-limb xray-jaw",
    "Other tests": "ecg holter eeg nerve-conduction audiogram iop slit-lamp fluorescein refraction endoscopy colonoscopy cystoscopy nasal-endoscopy fnac skin-biopsy cervix-biopsy patch-test"
  };
  const OTHER = "Other";
  OPD.testGroups = () => Object.fromEntries(Object.entries(GROUPS).flatMap(([g, ids]) => ids.split(" ").map(id => [id, g])));
  const testNames = once(data => {
    const g = OPD.testGroups();
    return Object.entries(data.tests).flatMap(([id, t]) => [t.short, t.name].filter(Boolean).map(n => ({ n, low: n.toLowerCase(), g: g[id] || OTHER }))).sort((a, b) => b.n.length - a.n.length);
  });
  // cut at the commas, except in brackets and in a test's own name ("FSH, LH and prolactin")
  const testItems = (text, data) => {
    const names = testNames(data), out = [];
    let rest = text.trim();
    while (rest) {
      const low = rest.toLowerCase(), hit = names.find(x => low.startsWith(x.low) && !/^[\p{L}\p{N}]/u.test(rest.slice(x.n.length)));
      let i = hit ? hit.n.length : 0, deep = 0;
      for (; i < rest.length && !(deep <= 0 && /[,;]/.test(rest[i])); i++) deep += rest[i] === "(" ? 1 : rest[i] === ")" ? -1 : 0;
      const t = rest.slice(0, i).trim();
      if (t) out.push({ t, g: hit ? hit.g : OTHER });
      rest = rest.slice(i + 1).trim();
    }
    return out;
  };

  /* ---------- the examination: each label belongs to one system ---------- */
  const SYSTEM_WORDS = { cardiovascular: "cvs", cardiac: "cvs", heart: "cvs", rs: "resp", "respiratory system": "resp", chest: "resp", lungs: "resp", neuro: "cns", neurological: "cns", "p/a": "abdomen", pa: "abdomen", "per abdomen": "abdomen", abd: "abdomen", "general examination": "general", ge: "general", msk: "msk", ent: "ent" };
  const examIndex = once(data => {
    const rows = {}, systems = Object.fromEntries(OPD.EXAM_SYSTEMS), ready = {};
    Object.entries(data.exam).forEach(([id, x]) => {
      ready[id] = new Set();
      [x, { ...x, ...x.child }, { ...x, ...x.infant }].forEach(y => {
        const note = y.note || y.label, sys = systems[x.system];
        // "Chest, percussion" stands under Respiratory as "Percussion"; "Skin" under Skin as "Inspection"
        const part = /^(?:Precordium|Chest|Abdomen|Joints and limbs|Skin), (.+)$/.exec(note);
        rows[note] = (has(rows, note) && rows[note]) || { id, sys: x.system, label: part ? upper1(part[1]) : note === sys ? (y.label.length > 24 ? "" : upper1(y.label.replace(/^General /, ""))) : note };
        String(y.normal || "").split(/[,;]/).forEach(t => ready[id].add(norm(t)));
      });
    });
    const names = { ...SYSTEM_WORDS };
    OPD.EXAM_SYSTEMS.forEach(([id, label]) => { names[label.toLowerCase()] = id; });
    return { rows, systems, ready, names };
  });
  const TAIL = / (?:today|now|seen|heard|felt|noted|both sides|on both sides|bilaterally)$/;
  const PLAIN_NORMAL = /^(?:(?:abdomen|chest|lungs?|neck|calves|calf|muscles?|skin|both sides)(?: is| are)? )?(?:soft|clear|supple|non tender|not tender|soft and non tender|soft and not tender)$/;
  const SAYS_NORMAL = /^(?:[\p{L}\p{N}]+ ){0,3}(?:normal|nad|unremarkable|wnl|within normal limits)(?: for (?:the )?age)?$/u;
  // a part of a line that is not the ready-made normal and does not plainly say normal: a finding, or words of the doctor (in doubt it stands out)
  const stands = (part, id, data) => {
    const n = norm(part), X = examIndex(data);
    if (!n || X.ready[id].has(n) || X.ready[id].has(n.replace(TAIL, ""))) return false;
    if (OPD.pickedIn(part, id, data).length) return true;
    return !(PLAIN_NORMAL.test(n) || (SAYS_NORMAL.test(n) && !/\b(?:not|never|no|except|but|apart|until|nearly|almost|and|or|with|than|left|right|one|less|more|below|above|near)\b/.test(n)));
  };
  const partsOf = (line, id, data) => line.split(/([,;]\s*(?!\d{3}\b))/).map((t, i) => ({ t, on: i % 2 === 0 && !!id && stands(t, id, data) }));

  /* ---------- medicines ---------- */
  const WAITS = / \((?:set the patient's weight|enter the (?:weight|age)) to calculate\)/;
  const spaced = t => t.replace(/(\d)(mg|mcg|µg|μg|g|kg|mL|ml|L|IU)\b/g, "$1 $2").replace(/(\S)\s*\+\s*(?=\S)/g, "$1 + ");
  const causes = once(data => new Set(["ddx", "childDdx", "infantDdx"].flatMap(k => Object.values(data[k] || {}).map(d => d.short)).filter(Boolean)));
  // two doses for two causes, "A (Pneumonia); B (Scrub typhus)": one line for each
  const doseLines = (dose, data) => {
    const cut = dose.split("; ").map(x => /^(.+) \(([^()]+)\)$/.exec(x)), known = causes(data);
    return cut.length > 1 && cut.every(m => m && m[2].split(", ").every(n => known.has(n))) ? cut.map(m => `${m[2]}: ${m[1]}`) : [dose];
  };

  /* ---------- the text, line by line ----------
     Under a line of the history only another history heading begins something new: "Ix: done at BHU" there is history.
     l: the line of the text, so that the screen can go to what has just changed. */
  OPD.noteLayout = (text, data) => {
    const { ALIAS, HEADS } = OPD.NOTE_WORDS, X = examIndex(data), out = [];
    let sec = null, row = null, gap = true;
    const open = (id, title, l, extra) => {
      if (!sec || sec.id !== id || (title && sec.title !== title)) out.push((sec = { id, title, l, ...extra }));
      return sec;
    };
    const exam = l => open("oe", TITLES.oe, l, { vitals: [], systems: [] });
    const addRow = (rows, l, label, t, more) => { rows.push((row = { l, label, lines: [t], ...more })); };
    const system = (name, l) => {
      const s = exam(l).systems;
      let g = s.find(x => x.name === name);
      if (!g) s.push((g = { name, l, rows: [] }));
      return g.rows;
    };
    const heading = (k, t) => { const m = ALIAS[k].exec(t); return m && (m[0].includes(":") || (k === "cc" && m[0].trim())) ? { title: m[0].replace(/[\s:]+$/, ""), rest: t.slice(m[0].length).trim() } : null; };
    const own = (k, label, mine) => (mine.includes(label.toLowerCase()) ? TITLES[k] : upper1(label));

    String(text || "").split("\n").forEach((raw, l) => {
      const t = raw.trim();
      if (!t) { gap = true; row = null; return; }
      const fresh = gap, at = sec && sec.id, past = !sec || at === "pt" || at === "cc" || at === "hx" || at === "free", inHx = !fresh && (at === "cc" || at === "hx");
      gap = false;
      const label = (/^([^:]{1,60}):(?=\s|$)/.exec(t) || [])[1], rest = label != null ? t.slice(label.length + 1).trim() : "";

      if (HEADS["O/E:"].test(t)) { exam(l); row = null; return; }
      if (HEADS["Rx:"].test(t)) { open("rx", own("rx", t.replace(/\s*:$/, ""), ["rx", "treatment"]), l, { items: [] }); row = null; return; }
      if (label === "Vitals" || (!inHx && label && heading("vitals", t))) {
        exam(l).vitals.push(...rest.split(/,\s*/).filter(Boolean).map(v => { const m = /^(T|P|BP|RR|SpO₂|CRT)\s+(.+)$/.exec(v); return { l, k: m ? m[1] : "", v: m ? m[2] : v }; }));
        row = null;
        return;
      }
      const cc = past && at !== "hx" && !out.some(s => s.id === "cc") && heading("cc", t);
      if (cc) { open("cc", TITLES.cc, l, { items: [] }); if (cc.rest) sec.items.push({ l, t: cc.rest }); row = null; return; }
      if (at === "cc" && !fresh && /^- \S/.test(t)) { sec.items.push({ l, t: t.slice(2) }); return; }
      if (past && has(HISTORY, label) && rest) { open("hx", TITLES.hx, l, { rows: [] }); return addRow(sec.rows, l, HISTORY[label], rest, label === "Allergy" && !NO_ALLERGY.test(rest) ? { alert: true } : {}); }
      if (inHx) {
        open("hx", TITLES.hx, l, { rows: [] });
        if (label && rest) return addRow(sec.rows, l, label, rest);
        return row ? void row.lines.push(t) : addRow(sec.rows, l, "", t);
      }

      const plan = k => {
        const h = label && heading(k, t);
        if (!h) return false;
        open(k, own(k, h.title, k === "dx" ? ["ddx"] : ["ix", "investigations"]), l, { items: [], notes: [] });
        sec.items.push(...(k === "dx" ? h.rest.split(/,\s*(?![^(]*\))/).filter(Boolean).map(x => ({ l, t: x })) : testItems(h.rest, data).map(x => ({ l, ...x }))));
        row = null;
        return true;
      };
      if (plan("dx") || plan("ix")) return;

      const known = has(X.rows, label) && X.rows[label];
      if (known && rest && (at === "oe" || fresh)) return addRow(system(X.systems[known.sys], l), l, known.label, rest, { id: known.id });
      if (at === "oe" && label && rest) {
        const sys = has(X.names, label.toLowerCase()) && X.names[label.toLowerCase()];
        return sys ? addRow(system(X.systems[sys], l), l, "", rest) : addRow(system("", l), l, label, rest);
      }
      if (at === "rx" && !fresh) {
        const m = /^- (.+?):\s+(.+)$/.exec(t), bare = t.replace(/^- /, "");
        if (m) return void sec.items.push({ l, name: spaced(m[1]), dose: doseLines(m[2].replace(WAITS, ""), data), waits: WAITS.test(m[2]) });
        return void sec.items.push(bare !== t || OPD.NOTE_WORDS.MEDICINE_LINE.test(t) ? { l, name: bare, dose: [] } : { l, note: t });
      }
      if (!fresh && row) return void row.lines.push(t);
      if (!fresh && (at === "dx" || at === "ix")) return void sec.notes.push({ l, t });
      if (at === "oe" && !fresh) return addRow(system("", l), l, "", t);
      if (!sec && /^(?:\d+ (?:y|mo)\b|Child\b|[MF]\b|\d+(?:\.\d+)? kg\b)/.test(t)) { open("pt", "", l, { t }); return; }
      if (fresh || at !== "free") out.push((sec = { id: "free", title: "", l, rows: [] }));
      addRow(sec.rows, l, label && rest ? label : "", label && rest ? rest : t);
      row = null;                                                        // a line of its own, not the end of the one before
    });
    return out.filter(s => s.id === "pt" || [s.items, s.rows, s.systems, s.vitals, s.notes].some(x => x && x.length));
  };

  const groupsOf = s => { const by = new Map(); s.items.forEach(x => by.set(x.g, [...(by.get(x.g) || []), x])); return [...Object.keys(GROUPS), OTHER].filter(g => by.has(g)).map(g => ({ g, l: by.get(g)[0].l, t: by.get(g).map(x => x.t).join(", ") })); };
  const marked = (s, data) => s.systems.map(g => ({ ...g, rows: g.rows.map(r => { const lines = r.lines.map(t => partsOf(t, r.id, data)); return { ...r, lines, on: lines.some(p => p.some(x => x.on)) }; }) }));

  /* ---------- plain text ---------- */
  OPD.notePlain = (layout, data = window.OPD_DATA) => {
    const row = (r, pad = "") => `${r.label ? r.label + ": " : ""}${r.lines.join("\n" + pad)}`;
    return layout.map(s => {
      const head = s.title && s.title.toUpperCase();
      if (s.id === "pt") return s.t;
      if (s.id === "cc") return [head, ...s.items.map(x => "- " + x.t)].join("\n");
      if (s.id === "hx") return [head, ...s.rows.map(r => row(r, "  "))].join("\n");
      if (s.id === "dx") return [head, ...s.items.map((x, i) => `${i + 1}. ${x.t}`), ...s.notes.map(x => x.t)].join("\n");
      if (s.id === "ix") return [head, ...groupsOf(s).map(x => `${x.g}: ${x.t}`), ...s.notes.map(x => x.t)].join("\n");
      if (s.id === "rx") { let n = 0; return [head, ...s.items.flatMap(x => (x.note ? [x.note] : [`${++n}. ${x.name}`, ...x.dose.map(d => "   " + d)]))].join("\n"); }
      if (s.id === "free") return s.rows.map(r => row(r)).join("\n");
      const systems = marked(s, data), any = systems.some(g => g.rows.some(r => r.on));
      const first = [head + (any ? " (* = finding of note)" : ""), ...(s.vitals.length ? [s.vitals.map(v => (v.k ? v.k + " " : "") + v.v).join(" | ")] : [])];
      const rest = systems.map(g => [...(g.name ? [g.name] : []), ...g.rows.map(r => (!g.name ? "" : r.on ? "* " : "  ") + row({ ...r, lines: r.lines.map(p => p.map(x => x.t).join("")) }, g.name ? "  " : ""))].join("\n"));
      return first.length === 1 && rest.length ? [first[0] + "\n" + rest[0], ...rest.slice(1)].join("\n\n") : [first.join("\n"), ...rest].join("\n\n");
    }).join("\n\n");
  };

  /* ---------- tables: the same ones for the screen and for a copy ---------- */
  const write = (layout, data, rich) => {
    const c = name => `class="${name}"`, at = l => (rich ? "" : ` data-l="${l}"`), lines = a => a.join("<br>"), colon = rich ? ":" : "";
    const tr = (l, label, html, cls = "sh-d") => (label ? `<tr${at(l)}><th scope="row" ${c("sh-k")}>${esc(label)}${colon}</th><td ${c(cls)}>${html}</td></tr>` : `<tr${at(l)}><td colspan="2" ${c(cls)}>${html}</td></tr>`);
    const cols = rich ? "" : `<colgroup><col ${c("sh-c")}><col></colgroup>`;
    const table = rows => `<table ${c("sh-t")}>${cols}<tbody>${rows}</tbody></table>`;
    const list = items => `<table ${c("sh-t sh-list")}><tbody>${items}</tbody></table>`;
    const num = (l, n, html) => `<tr${at(l)}><td ${c("sh-no")}>${n}</td><td ${c("sh-d")}>${html}</td></tr>`;
    const notes = a => (a || []).map(x => `<p ${c("sh-p")}${at(x.l)}>${esc(x.t)}</p>`).join("");
    const body = {
      pt: s => `<p ${c("sh-pt")}${at(s.l)}>${esc(s.t)}</p>`,
      cc: s => `<ul ${c("sh-ul")}>${s.items.map(x => `<li ${c("sh-li")}${at(x.l)}>${esc(x.t)}</li>`).join("")}</ul>`,
      hx: s => table(s.rows.map(r => tr(r.l, r.label, r.alert ? `<b ${c("sh-al")}>${lines(r.lines.map(esc))}</b>` : lines(r.lines.map(esc)))).join("")),
      dx: s => list(s.items.map((x, i) => num(x.l, i + 1 + ".", esc(x.t))).join("")) + notes(s.notes),
      ix: s => table(groupsOf(s).map(x => tr(x.l, x.g, esc(x.t))).join("")) + notes(s.notes),
      rx: s => { let n = 0; return list(s.items.map(x => (x.note ? `<tr${at(x.l)}><td colspan="2" ${c("sh-d")}>${esc(x.note)}</td></tr>` : num(x.l, ++n + ".", `<b ${c("sh-rx")}>${esc(x.name)}</b>${x.dose.map(d => "<br>" + esc(d)).join("")}${!rich && x.waits ? `<span ${c("sh-warn")}>Weight not entered: dose not calculated</span>` : ""}`))).join("")); },
      free: s => s.rows.map(r => `<p ${c("sh-p")}${at(r.l)}>${r.label ? `<b ${c("sh-rx")}>${esc(r.label)}:</b> ` : ""}${lines(r.lines.map(esc))}</p>`).join(""),
      oe: s => {
        const cell = (v, tag) => `<${tag} ${c("sh-vd")}>${v.k ? `<span ${c("sh-vk")}>${esc(v.k)}</span> ` : ""}${esc(v.v)}</${tag}>`;
        const vit = !s.vitals.length ? "" : rich ? `<table ${c("sh-t sh-v")}><tbody><tr>${s.vitals.map(v => cell(v, "td")).join("")}</tr></tbody></table>` : `<div ${c("sh-vit")}${at(s.vitals[0].l)}>${s.vitals.map(v => cell(v, "span")).join("")}</div>`;
        const sys = marked(s, data).map(g => `<tbody>${g.name ? `<tr${at(g.l)}><th colspan="2" scope="rowgroup" ${c("sh-sys")}>${esc(g.name)}</th></tr>` : ""}${g.rows.map(r => tr(r.l, r.label, lines(r.lines.map(p => p.map(x => (x.on ? `<b ${c("sh-n")}>${esc(x.t)}</b>` : esc(x.t))).join(""))))).join("")}</tbody>`).join("");
        return vit + (sys ? `<table ${c("sh-t")}>${cols}${sys}</table>` : "");
      }
    };
    return layout.map(s => `<div ${c("sh-sec")} data-sec="${s.id}">${s.title ? `<h3 ${c("sh-h")}>${esc(s.title)}</h3>` : ""}${body[s.id](s)}</div>`).join("");
  };
  OPD.noteHtml = (layout, data = window.OPD_DATA) => write(layout, data, false);

  // a document keeps no style sheet: each class is written out. Widths in per cent, so the table fits the page it is put in
  const INK = "#17393D", LINE = "#C3D5D5", CELL = `padding:3pt 6pt;border:0.75pt solid ${LINE};vertical-align:top;`;
  const STYLE = {
    "sh-pt": "margin:0 0 6pt;font-weight:bold;", "sh-h": `margin:12pt 0 4pt;padding:0 0 2pt;border-bottom:1pt solid ${INK};font-size:12pt;font-weight:bold;color:${INK};`,
    "sh-t": "width:100%;border-collapse:collapse;margin:0 0 4pt;", "sh-k": `${CELL}width:24%;text-align:left;font-weight:normal;color:#546F74;`, "sh-d": CELL,
    "sh-no": `${CELL}width:5%;text-align:right;color:#546F74;`, "sh-sys": `${CELL}text-align:left;font-weight:bold;background:#E8F0F0;color:${INK};`,
    "sh-vd": CELL, "sh-vk": "color:#546F74;", "sh-ul": "margin:0 0 4pt;padding-left:18pt;", "sh-li": "margin:0;", "sh-p": "margin:4pt 0;", "sh-n": "font-weight:bold;", "sh-rx": "font-weight:bold;", "sh-al": "font-weight:bold;color:#B3203F;"
  };
  OPD.noteRich = (layout, data = window.OPD_DATA) => `<div style="font-family:Calibri,Arial,sans-serif;font-size:11pt;line-height:1.35;color:#111;">${write(layout, data, true).replace(/ class="([^"]*)"/g, (_, names) => { const s = names.split(" ").map(n => STYLE[n] || "").join(""); return s ? ` style="${s}"` : ""; })}</div>`;

  /* Both forms go on the clipboard together: what takes tables gets them, a plain box gets the text. */
  OPD.copyNote = async (note, env) => {
    const nav = (env && env.nav) || window.navigator, Item = (env && env.Item) || window.ClipboardItem;
    try {
      if (nav.clipboard && nav.clipboard.write && Item) {
        const as = (type, t) => new Blob([t], { type });
        await nav.clipboard.write([new Item({ "text/plain": as("text/plain", note.plain), "text/html": as("text/html", note.rich) })]);
        return true;
      }
    } catch (e) { /* plain text alone */ }
    return OPD.copyText(note.plain, env);
  };
})();
