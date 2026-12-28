/* Clinical Disease Guide — app shell: routing, search, contents, drug cards, calculators, PDF */
(() => {
  const $ = (s, el = document) => el.querySelector(s);
  const jump = y => window.scrollTo({ top: y, left: 0, behavior: "instant" });   // page changes never animate (the CSS has smooth scrolling for in-page links)
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const view = $("#view");
  /* ---------- fast start (10 Dec 2026) ----------
     index.html keeps chapter, drug-card, calculator and monograph scripts inside <template id="lazyjs">, so the browser
     does not download or run them at start-up. js/catalog.js lists every chapter (title, sections) and monograph (name,
     file); the app shows those at once and loads a file only when it is needed. Files the catalog does not know yet
     (added after it was built) still load: chapters with the core files, monographs with every monograph request. */
  window.FDB = window.FDB || {};
  const CAT = window.CDG_CAT || null, TPL = document.getElementById("lazyjs");
  const LZ = TPL ? [...TPL.content.querySelectorAll("script[src]")].map(x => x.getAttribute("src")) : [];
  const bare = x => x.split("?")[0];
  // OPD consult: its files sit in <template id="lazyopd"> and load when OPD is opened (or quietly after the first screen)
  const OTPL = document.getElementById("lazyopd"), OPDL = OTPL ? [...OTPL.content.querySelectorAll("script[src]")].map(x => x.getAttribute("src")) : [];
  let opdP = null;
  const ensureOpd = () => opdP || (opdP = loadPack("opd", OPDL).catch(e => { opdP = null; throw e; }));
  // Interactive learning: its files sit in <template id="lazylearn"> and load when the section is opened
  // Bhutan guidelines (js/bt*.js), listed in <template id="lazybt">, loaded when #/bt is opened
  const BTPL = document.getElementById("lazybt"), BTL = BTPL ? [...BTPL.content.querySelectorAll("script[src]")].map(x => x.getAttribute("src")) : [], BTC = BTPL ? [...BTPL.content.querySelectorAll("link[href]")].map(x => x.getAttribute("href")) : [];
  let btP = null;
  const ensureBt = () => btP || (btP = Promise.all(BTC.map(u => new Promise((ok, no) => { const k = document.createElement("link"); k.rel = "stylesheet"; k.href = u; k.onload = ok; k.onerror = no; document.head.appendChild(k); })))
    .then(() => loadAll(BTL.filter(x => !/bt-map/.test(x)))).catch(e => { btP = null; throw e; }));
  const NTPL = document.getElementById("lazylearn"), LRNL = NTPL ? [...NTPL.content.querySelectorAll("script[src]")].map(x => x.getAttribute("src")) : [];
  let lrnP = null;
  const ensureLearn = () => lrnP || (lrnP = new Promise(ok => { const c = NTPL.content.querySelector("link[href]"); if (!c) return ok(); const el = document.createElement("link"); el.rel = "stylesheet"; el.href = c.getAttribute("href"); el.onload = el.onerror = ok; document.head.appendChild(el); })
    .then(() => loadAll(LRNL.filter(x => !/learn-map|learn-tests-\d/.test(x) && !(window.CDG_MON && /game-monitor/.test(x))))).catch(e => { lrnP = null; throw e; }));
  const V = ((document.querySelector('script[src*="js/app.js"]') || {}).src || "").split("?v=")[1] || "";
  const withV = f => f + (V && PACKS.app === V && PACKS.v && PACKS.v[f] ? "?v=" + PACKS.v[f] : V ? "?v=" + V : "");   // big shared files keep their own mark, so a change in this file does not fetch them again
  const jsLoads = new Map();
  const loadJs = (src, ownLine = false) => {   // ownLine: a file nothing else depends on, so it must not wait behind (or hold up) the ordered files
    if (!jsLoads.has(src)) jsLoads.set(src, new Promise((ok, no) => {
      const el = document.createElement("script"); el.src = src; el.async = ownLine;   // async=false keeps the original order
      el.onload = ok; el.onerror = () => { jsLoads.delete(src); el.remove(); no(new Error("Could not load " + bare(src))); };
      document.head.appendChild(el);
    }));
    return jsLoads.get(src);
  };
  const loadAll = list => Promise.all(list.map(x => loadJs(x)));
  // Packs: hundreds of small files in one download (js/pack-*.json, live site only). A pack is used only when every file name and mark
  // in index.html is the same as when it was made and inside it; otherwise the single files are loaded, so a newer file always wins.
  const PACKS = (() => { try { return /^http/.test(location.protocol) ? JSON.parse(document.getElementById("packs").textContent) : {}; } catch (e) { return {}; } })();
  const sigOf = l => { let h = 2166136261; const s = l.join("\n"); for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619) >>> 0; } return h.toString(36); };
  const packUrl = (n, list) => PACKS[n] && list.length && PACKS[n].s === sigOf(list) ? PACKS[n].u : "";
  const breathe = () => new Promise(r => { const c = new MessageChannel(); c.port1.onmessage = r; c.port2.postMessage(0); });
  const loadPack = (n, list) => { const u = packUrl(n, list); if (!u) return loadAll(list);
    return fetch(u).then(r => { if (!r.ok) throw new Error("pack " + r.status); return r.json(); }).then(async files => {
      if (files.length !== list.length || files.some((f, i) => f[0] !== list[i])) throw new Error("pack is not current");
      let t = performance.now();
      for (const [src, code] of files) { if (jsLoads.has(src)) continue;
        const el = document.createElement("script"); el.textContent = code + "\n//# sourceURL=" + bare(src); document.head.appendChild(el); el.remove(); jsLoads.set(src, Promise.resolve());
        if (performance.now() - t > 30) { await breathe(); t = performance.now(); } }
    }).catch(e => { console.warn(e); return loadAll(list); }); };
  const lzFile = f => LZ.find(x => bare(x) === f) || withV(f);
  if (CAT && TPL) {
    GUIDE.byId = Object.fromEntries(GUIDE.pages.map(p => [p.id, p]));
    CAT.pages.forEach(c => { if (GUIDE.byId[c.id]) return;
      const p = { ...c, stub: true, sections: c.s.map(([id, t]) => ({ id, title: CAT.T[t] })) }; delete p.s;
      GUIDE.pages.push(p); GUIDE.byId[p.id] = p; });
  }
  const knownPages = new Set(CAT ? CAT.pageFiles : []), knownFdb = new Set(CAT ? CAT.fdbFiles : []);
  const CORE = LZ.filter(x => !/js\/(pages\/|fdb-)/.test(x));
  const NEWPAGES = LZ.filter(x => /js\/pages\//.test(x) && (!CAT || !knownPages.has(bare(x))));
  const NEWFDB = LZ.filter(x => /js\/fdb-/.test(x) && (!CAT || !knownFdb.has(bare(x))));
  let coreP = null;
  const ensureCore = () => coreP || (coreP = loadPack("core", CORE).then(() => loadAll(NEWPAGES)).then(() => afterCore()));
  // OPD uses one of the core files, the Bhutan formulary, so it waits for that file alone and not for every calculator and drug card
  // (the rest arrives after the first screen). If the file cannot be had, the core files bring it.
  const MEDS = CORE.filter(x => bare(x) === "js/formulary.js");
  const ensureMeds = () => window.FORMULARY ? Promise.resolve() : loadAll(MEDS).catch(() => {}).then(() => window.FORMULARY || ensureCore());
  const ensurePage = id => ensureCore().then(() => { const p = GUIDE.pages.find(x => x.id === id); return p && p.stub && p.f ? loadJs(lzFile(p.f), true) : null; });
  const fdbFilesFor = id => {
    if (!LZ.length) return [];
    const ix = id == null ? [] : CAT && CAT.ff[id], base = CAT ? CAT.base.map(i => CAT.fdbFiles[i]) : [];
    if (id == null && !NEWFDB.length) return [];
    const list = ix ? [...base, ...ix.map(i => CAT.fdbFiles[i])].map(lzFile) : LZ.filter(x => /js\/fdb-/.test(x));
    return [...new Set([...list, ...NEWFDB])].sort((a, b) => LZ.indexOf(a) - LZ.indexOf(b));
  };
  const ensureFdb = id => loadAll(fdbFilesFor(id)).then(() => { if (syncFL()) resetFdbCache(); });
  let useP = null;
  const ensureUses = () => useP || (useP = Promise.all([ensureCore(), CAT && TPL ? loadJs(withV("js/catalog-uses.js"), true) : null]));
  const PAGES = GUIDE.pages, BY = GUIDE.byId || Object.fromEntries(PAGES.map(p => [p.id, p]));
  // chapters / drug cards a page uses: from its full HTML once loaded, otherwise from js/catalog-uses.js
  const usesOf = p => { if (!p.stub) { const c = {}, d = []; p.sections.forEach(s => { for (const m of s.html.matchAll(/data-calc="([\w-]+)"/g)) if (!(m[1] in c)) c[m[1]] = s.id; for (const m of s.html.matchAll(/data-drug="([^"]+)"/g)) d.includes(m[1]) || d.push(m[1]); }); return { c, d }; }
    return (window.CDG_USE || {})[p.id] || { c: {}, d: [] }; };
  const SPEC_BY = Object.fromEntries(SPECS.map(s => [s[0], s]));
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const tile = (id, ic) => `<span class="ic-tile" style="--h:${SPEC_HUE[id] ?? 200}">${IC2[ic] || ""}</span>`;
  const strip = h => h.replace(/<[^>]+>/g, " ").replace(/&nbsp;/g, " ").replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/\s+/g, " ").trim();

  const root = document.documentElement;

  /* ---------- search index: pages, sections, drugs ---------- */
  const INDEX = [];
  const LINKS = new Map(); PAGES.forEach(p => (p.related || []).forEach(r => LINKS.set(r, (LINKS.get(r) || 0) + 1)));   // the main chapter on a subject is the one most chapters link to
  const ADULT = new Map(PAGES.filter(p => / — Adults/.test(p.title)).map(p => [p.title.split(" — ")[0], p.id])), pop1 = id => Math.min(40, 4 * Math.sqrt(LINKS.get(id) || 0));
  const popOf = p => { const a = ADULT.get(p.title.split(" — ")[0]); return a && a !== p.id ? Math.min(pop1(p.id), pop1(a) - 7) : pop1(p.id); };   // the adult chapter stands before the child chapter of the same name
  const addPageIdx = p => {
    INDEX.push({ kind: "Disease", title: p.title, sub: p.subtitle, text: (p.keywords || []).join(" ") + " " + p.title, href: `#/d/${p.id}`, w: 3, pop: popOf(p) });
    p.sections.forEach(s => {
      INDEX.push({ kind: "Section", title: `${s.title}`, sub: p.title, text: s.html != null ? strip(s.html) : s.title, href: `#/d/${p.id}/${s.id}`, w: 1, pid: p.id, sid: s.id });
    });
  };
  PAGES.forEach(addPageIdx);
  GUIDE.onNewPage = p => { if (!GUIDE.byId) BY[p.id] = p; addPageIdx(p); };
  // names of the interactive lessons (js/learn-map.js): for search, and for the "See it live" row on a disease page
  let lmP = null;
  const LSECN = { ecg: "ECG", echo: "Echo", usg: "Ultrasound", xray: "X-ray", ct: "CT", mri: "MRI", gas: "Blood gas", lab: "Lab test" }, LMAP = LRNL.find(x => /learn-map/.test(x));
  const ensureLmap = () => lmP || (lmP = !LMAP ? Promise.resolve([]) : loadJs(LMAP, true).then(() => { const m = window.CDG_LMAP || []; m.forEach(l => INDEX.push({ kind: "Lesson", title: l[2], sub: "Interactive learning, " + LSECN[l[0]], text: l[2] + " " + (l[4] || "") + " " + LSECN[l[0]] + " live interactive learning", href: `#/learn/${l[0]}/${l[1]}`, w: 1 })); return m; }).catch(() => { lmP = null; return []; }));
  // names of the Bhutan guideline topics (js/bt-map.js): for search, and for the row on a disease page
  let bmP = null;
  const BMAP = BTL.find(x => /bt-map/.test(x));
  const ensureBmap = () => bmP || (bmP = !BMAP ? Promise.resolve([]) : loadJs(BMAP, true).then(() => { const m = window.CDG_BTMAP || { b: [], t: [] };
    m.t.forEach(t => INDEX.push({ kind: "Guideline", title: t[2], sub: "Bhutan guideline" + (t[4] ? ", " + t[4] : ""), text: t[2] + " Bhutan guideline " + t[4], href: `#/bt/${t[0]}/${t[1]}`, w: 1 }));
    m.b.forEach(b => INDEX.push({ kind: "Guideline", title: b[1], sub: "Bhutan guideline: " + b[2], text: b.slice(1).join(" ") + " Bhutan guideline", href: "#/bt/" + b[0], w: 1 })); return m.t; }).catch(() => { bmP = null; return []; }));
  // full section text for search arrives with js/search-text.js, fetched the first time someone uses the search box
  let txtP = null;
  const ensureText = () => txtP || (txtP = !(CAT && TPL) ? Promise.resolve() : loadJs(withV("js/search-text.js"), true).then(() => {
    const T = window.CDG_TXT || {}; INDEX.forEach(it => { if (it.kind === "Section" && T[it.pid] && T[it.pid][it.sid]) it.text = T[it.pid][it.sid]; });
  }).catch(() => { txtP = null; }));
  // monographs: names from the catalog until the record itself is loaded
  const FL = {};
  let flV = 0;   // goes up whenever the medicine list changes
  // well-known trade names that are not in the monographs' own lists, so that they lead to the right medicine
  const BRANDS = { "Paracetamol (acetaminophen)": "Panadol, Tylenol, Calpol, Crocin", Ibuprofen: "Advil, Nurofen", Pantoprazole: "Pantocid, Protonix", Metformin: "Glucophage", Amlodipine: "Amlong, Norvasc", Montelukast: "Montair, Singulair", "Salbutamol (albuterol)": "Ventolin, Proventil", "Hyoscine butylbromide (butylscopolamine)": "Buscopan", Fluoxetine: "Prozac", "Co-trimoxazole (sulfamethoxazole + trimethoprim)": "Cotrimoxazole, Septran, Bactrim, Septra", "Furosemide (frusemide)": "Lasix", Diclofenac: "Voltaren, Voltarol", Ondansetron: "Zofran", Atorvastatin: "Lipitor", Rosuvastatin: "Crestor", Simvastatin: "Zocor", Clopidogrel: "Plavix", Enoxaparin: "Lovenox", Diazepam: "Valium", Alprazolam: "Xanax", Ranitidine: "Zantac, Zinetac", Esomeprazole: "Nexium", Omeprazole: "Losec, Prilosec, Omez", Azithromycin: "Zithromax, Azee", Cefalexin: "Cephalexin, Keflex", Ceftriaxone: "Rocephin", Fluconazole: "Diflucan", "Methylprednisolone (sodium succinate, injection)": "Solu-Medrol", Dexamethasone: "Decadron", Loratadine: "Claritin", Cetirizine: "Zyrtec", Aciclovir: "Acyclovir", "Ibuprofen + paracetamol (acetaminophen) (oral, OTC)": "Combiflam", Warfarin: "Coumadin", Losartan: "Cozaar", Atenolol: "Tenormin", "Levothyroxine sodium": "Synthroid, Eltroxin, Thyronorm", Gabapentin: "Neurontin", Pregabalin: "Lyrica", Carbamazepine: "Tegretol", Phenytoin: "Dilantin", Levetiracetam: "Keppra", Haloperidol: "Haldol", Sertraline: "Zoloft", Escitalopram: "Lexapro, Cipralex", Sildenafil: "Viagra", Loperamide: "Imodium", Bisacodyl: "Dulcolax", Tramadol: "Ultram", Naloxone: "Narcan", "Epinephrine (adrenaline)": "EpiPen", Semaglutide: "Ozempic", Dapagliflozin: "Farxiga, Forxiga", Hydroxychloroquine: "Plaquenil", Azathioprine: "Imuran", Domperidone: "Motilium", Metoclopramide: "Reglan, Maxolon", Prochlorperazine: "Stemetil", Metoprolol: "Lopressor", Telmisartan: "Telma, Micardis", Nifedipine: "Adalat", Oxytocin: "Syntocinon", Misoprostol: "Cytotec" };
  const addFL = (id, inn, atc, cls, names) => { const fresh = !FL[id]; flV++; FL[id] = { inn, atc, cls, names };
    if (fresh) INDEX.push({ kind: "Drug", title: inn, sub: cls + (names || BRANDS[inn] ? " · " + [names, BRANDS[inn]].filter(Boolean).join(", ") : ""), text: [inn, cls, atc, names, BRANDS[inn] || ""].join(" "), names: [names, BRANDS[inn]].filter(Boolean).join(" "), href: `#/fdb/${id}`, w: 4 }); return fresh; };
  if (CAT) Object.entries(CAT.fdb).forEach(([id, a]) => addFL(id, ...a));
  const syncFL = () => { let n = 0; Object.entries(window.FDB || {}).forEach(([id, d]) => { if (FL[id]) return; const br = d.brands || {};
    const names = [...(Array.isArray(br.IN) ? br.IN : []), ...(Array.isArray(br.BD) ? br.BD : [])].map(x => x[0]).join(", ");
    if (addFL(id, String(d.inn || id), String(d.atc || ""), String(d.cls || ""), names)) n++; }); return n; };
  syncFL();
  let formIdx = false;
  function afterCore() {   // drug cards and the Bhutan formulary join the search once loaded
    if (formIdx) return; formIdx = true;
    (window.FORMULARY || []).forEach(d => INDEX.push({ kind: "Formulary", title: d.n.charAt(0) + d.n.slice(1).toLowerCase(), sub: d.g, text: d.n + " " + d.g + " " + (d.f25 || []).map(x => x.i).join(" "), href: `#/drug/${encodeURIComponent(d.k)}`, w: 1.5 }));
    Object.entries(GUIDE.drugs).forEach(([id, d]) => INDEX.push({ kind: "Drug", title: d.name, sub: d.cls, text: strip(Object.values(d).join(" ")), href: `drug:${id}`, w: 2 }));
    if (!qEl.hidden && document.activeElement === qEl) showResults();
  }

  const qEl = $("#q"), resEl = $("#results");
  let active = -1;
  /* Search (25 Dec 2026): best match first (whole word, then start of a word, then anywhere), short forms (TB, MI, HTN),
     British or American spelling, and a nearest-word fix for typing mistakes. Section text is read only when titles are not enough. */
  const nrm = s => String(s).toLowerCase().replace(/[\u2122\u00ae]/g, "").normalize("NFKD").replace(/[\u0300-\u036f]/g, "").replace(/[\u2019'`]/g, "").replace(/ae|oe/g, "e").replace(/goiter/g, "goitre").replace(/iz(e|ation|ing)/g, "is$1").replace(/our\b/g, "or").replace(/sulph/g, "sulf").replace(/[^a-z0-9+%.]+/g, " ").trim();
  const ukForm = w => w.replace(/^hem/, "haem").replace(/^edem/, "oedem").replace(/^esoph/, "oesoph").replace(/emia$/, "aemia").replace(/rrhea/, "rrhoea").replace(/^(tum|hum)or/, "$1our").replace(/^pedia/, "paedia").replace(/anesth/, "anaesth").replace(/^gynec/, "gynaec").replace(/^orthoped/, "orthopaed").replace(/^sulf/, "sulph");
  const SHORT = { tb: "tuberculosis", mi: "acute coronary", "heart attack": "acute coronary", stemi: "acute coronary", acs: "acute coronary", htn: "hypertension", "high bp": "hypertension", bp: "hypertension", "high blood pressure": "hypertension", dm: "diabetes mellitus", sugar: "diabetes mellitus", hf: "heart failure", chf: "heart failure", af: "atrial fibrillation", ckd: "chronic kidney disease", aki: "acute kidney injury", uti: "urinary tract infection", urti: "sore throat", cva: "stroke", tia: "transient ischaemic", pe: "pulmonary embolism", dvt: "deep vein thrombosis", dka: "diabetic ketoacidosis", ra: "rheumatoid arthritis", sle: "lupus", oa: "osteoarthritis", pph: "postpartum haemorrhage", gdm: "diabetes in pregnancy", ibs: "irritable bowel", ibd: "inflammatory bowel", gord: "reflux", gerd: "reflux", bph: "prostat", pcos: "polycystic ovary", nec: "necrotising enterocolitis", rds: "respiratory distress", hiv: "hiv", itp: "immune thrombocytopen", ich: "intracerebral haemorrhage", sah: "subarachnoid haemorrhage", ards: "acute respiratory distress", cap: "pneumonia", fits: "epilepsy", piles: "haemorrhoid", jaundice: "jaundice", "kidney stone": "kidney stones", "renal stone": "kidney stones", worms: "worm",
    alzheimer: "dementia", alzheimers: "dementia", "alzheimers disease": "dementia", "memory loss": "dementia", downs: "down syndrome", "trisomy 21": "down syndrome", "high potassium": "hyperkal", "low potassium": "hypokal", "high sodium": "hypernat", "low sodium": "hyponat", "high calcium": "hypercalc", "low calcium": "hypocalc", "low magnesium": "hypomagn", "low bp": "hypotension", "low blood pressure": "hypotension", "low sugar": "hypoglyc", "high sugar": "diabetes mellitus", "iron deficiency": "anaemia", "iron deficiency anaemia": "anaemia", "iron deficiency anemia": "anaemia", hives: "urticaria", cholesterol: "dyslipid", "high cholesterol": "dyslipid",
    itching: "generalised itch", itch: "generalised itch", pruritus: "generalised itch", "hepatitis b": "viral hepatitis", "hep b": "viral hepatitis", hbv: "viral hepatitis", "hepatitis c": "viral hepatitis", "hep c": "viral hepatitis", hcv: "viral hepatitis", vaccine: "immunisation schedule", vaccines: "immunisation schedule", vaccination: "immunisation schedule", immunization: "immunisation schedule", pregnancy: "antenatal care", pregnant: "antenatal care",
    "loose motion": "diarrhoea", "loose motions": "diarrhoea", "loose stool": "diarrhoea", "burning urine": "urinary tract infection", dysuria: "urinary tract infection", "hair fall": "hair loss", "period pain": "painful periods", "heavy periods": "abnormal uterine", "missed period": "amenorr", "white discharge": "vaginal discharge", heartburn: "reflux", "heart burn": "reflux", acidity: "reflux", "kidney failure": "chronic kidney disease", "renal failure": "chronic kidney disease", "pink eye": "red eye", lockjaw: "tetanus", paralysis: "stroke", ams: "altitude", hace: "altitude", hape: "altitude", "altitude sickness": "altitude", overdose: "poisoning", sti: "sexually transmitted", std: "sexually transmitted",
    gbs: "guillain", ms: "multiple sclerosis", mg: "myasthenia", als: "motor neuro", mnd: "motor neuro", pd: "parkinson", nafld: "fatty liver", masld: "fatty liver", pud: "peptic ulcer", ugib: "upper gi bleeding", lgib: "lower gi bleeding", pid: "pelvic inflammatory", aph: "antepartum haemorrhage", hg: "hyperemesis", ihd: "coronary", cad: "coronary", svt: "supraventricular", vt: "ventricular tachycardia", pad: "peripheral arter", aaa: "aortic aneurysm", ie: "infective endocarditis", rhd: "rheumatic", ild: "interstitial lung", osa: "obstructive sleep", sam: "malnutrition", mam: "malnutrition", dmd: "duchenne", cp: "cerebral palsy", asd: "autis", adhd: "attention", ocd: "obsessive", ptsd: "ptsd", mdd: "depression", hcc: "hepatocellular", dic: "disseminated intravascular", ttp: "ttp", hus: "ttp", sjs: "stevens", cah: "congenital adrenal", pcod: "polycystic ovary", pews: "early warning", sofa: "sepsis", ranson: "acute pancreatitis", cellulitis: "skin and soft tissue", "vomiting blood": "upper gi bleeding", hematemesis: "upper gi bleeding", melena: "upper gi bleeding" };
  // short names of scores and tools, by the words in the tool's own title
  const TOOL = { gcs: "glasgow coma", chads: "cha2ds2 vasc", chads2: "cha2ds2 vasc", "chads vasc": "cha2ds2 vasc", chadsvasc: "cha2ds2 vasc", chadvasc: "cha2ds2 vasc", gfr: "egfr", crcl: "creatinine clearance", "cr cl": "creatinine clearance", parkland: "burns area", tbsa: "burns area", "burns fluid": "burns area", "due date": "edd", edd: "edd", lmp: "edd", epds: "edinburgh postnatal", cows: "cows", ciwa: "ciwa", framingham: "cvd risk", qrisk: "cvd risk", "corrected calcium": "calcium correct", "adjusted calcium": "calcium correct", "sodium correction": "corrected sodium", "light criteria": "lights criteria", "maintenance fluid": "iv fluids", "maintenance fluids": "iv fluids", "plan c": "dehydration classify", "plan b": "dehydration classify", "opioid conversion": "opioid conver", "morphine conversion": "opioid conver", news: "news2", sofa: "phoenix sepsis" };
  const KW = { Open: 40, Disease: 45, Drug: 14, Formulary: 8, Calculator: 20, Section: 0 };
  const prep = it => { if (it._t !== it.title) { it._t = it.title; it._n = " " + nrm(it.title); it._bt = /child|neonat|infant|pregnan/i.test(it.title) && !/adult/i.test(it.title) ? "" : nrm(String(it.title).replace(/\([^)]*\)/g, "").split(/ [+—]/)[0].split(":")[0].replace(/^(an )?approach to (the )?/i, "").replace(/ in adults? *$/i, ""));
    it._alt = (it.kind === "Drug" || it.kind === "Formulary") && !/[+]| and /.test(it.title) ? new Set([it._bt, ...(String(it.title).match(/\([^)]*\)/g) || []).join(",").replace(/[()]/g, "").split(/[,;\/]| or /).map(nrm)]) : null; } if (it.kind !== "Section" && it._ks !== it.text) { it._ks = it.text; it._k = " " + nrm(it.text) + " "; } return it; };
  const LIM = 14;
  function rank(q, deep) {
    const raw = q.toLowerCase().split(/\s+/).filter(Boolean), words = nrm(q).split(" ").filter(Boolean), whole = nrm(q), out = []; let titled = 0, soft = 0;
    if (!words.length) return { out, titled, soft };
    const scan = pass => INDEX.forEach(it => {
      const sec = it.kind === "Section"; if (sec !== pass) return;
      prep(it); let score = KW[it.kind] || 0, hit = 0, body = null, low = 99; const n = it._n + " ";
      for (let i = 0; i < words.length; i++) { const w = words[i]; let p = 0;
        if (n.includes(" " + w + " ")) p = 90; else if (n.startsWith(" " + w)) p = 75; else if (n.includes(" " + w + "s ")) p = 86; else if (n.includes(" " + w)) p = 48; else if (w.length > 4 && w.endsWith("s") && n.includes(" " + w.slice(0, -1) + " ")) p = 70; else if (w.length > 2 && n.includes(w)) p = 14;
        if (sec) p *= .3; if (p) hit++;
        if (!sec && p < 72 && it._k.includes(" " + w + " ")) p = it.kind === "Disease" ? 72 : Math.max(p, 30);
        else if (!sec && !p && it._k.includes(" " + w)) p = 26;
        if (!p && w.length > (sec ? 2 : 4)) { if (sec) { if (it._bsrc !== it.text) { it._bsrc = it.text; it._b = String(it.text).toLowerCase(); } body = it._b; } else body = it._k;
          const r = sec ? raw[i] || w : w; if (body.includes(r) || (sec && (body.includes(w) || body.includes(ukForm(w))))) p = 4; }
        if (!p) return; score += p; if (p < low) low = p; }
      if (!sec) { if (it._bt && (it._bt === whole || it._bt === whole + "s") || it._alt && it._alt.has(whole)) score += (it.kind === "Disease" ? 60 : it.kind === "Calculator" ? 20 : 80) + (/ adults? /.test(n) ? 6 : 0);
        else if (it.names != null && low === 30 && (it._nm || (it._nm = " " + nrm(it.title + " " + it.names) + " ")).includes(" " + whole + " ")) score += 110;
        else if (n.startsWith(" " + whole)) score += it.kind === "Drug" && it.pop ? 47 : words.length > 1 ? 36 : 12; else if (words.length > 1 && n.includes(" " + whole)) score += 30; else if (it.kind === "Drug" && low === 90) score += 25;
        score += (it.pop || 0) * (hit ? 1 : .4); }
      if (!sec) { if (low > (it.href.startsWith("drug:") ? 47 : it.kind === "Drug" ? 26 : 25)) titled++; else if (it.kind === "Drug" && low === 26 && it.href[0] === "#") soft++; }   // a real match: every word is in the name or the keywords
      out.push({ it, score: score - Math.min(12, n.length / 9) });
    });
    scan(false); if (deep && whole.length > 2 && titled < LIM) scan(true);
    return { out, titled, soft };
  }
  // vocabulary of title words, for typing mistakes
  let vocab = null, vocabN = 0;
  const words1 = () => { if (vocab && vocabN === INDEX.length) return vocab; vocabN = INDEX.length; const m = new Map();
    INDEX.forEach(it => { if (it.kind === "Section" || it.kind === "Formulary") return; const g = it.kind === "Disease" ? 3 : 1; prep(it)._n.split(" ").forEach(w => { if (w.length > 3 && !/\d/.test(w)) m.set(w, (m.get(w) || 0) + g); }); }); return (vocab = m); };
  const dist = (a, b, max) => { let p2 = [], p = Array.from({ length: b.length + 1 }, (_, i) => i);
    for (let i = 1; i <= a.length; i++) { const c = [i]; let lo = i;
      for (let j = 1; j <= b.length; j++) { let v = Math.min(p[j] + 1, c[j - 1] + 1, p[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)); if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) v = Math.min(v, p2[j - 2] + 1); c[j] = v; if (v < lo) lo = v; }
      if (lo > max) return 99; p2 = p; p = c; } return p[b.length]; };
  // a four-letter word is only corrected for swapped, missing or extra letters (never to another word one letter away: "sofa" is not "soft")
  const canFix = (w, v) => w.length > 4 || v.length !== w.length || [...w].sort().join("") === [...v].sort().join("");
  // spelling: up to three likely words for each word typed, then the likeliest set that really occurs together in a name or its keywords.
  // A word known only from medicine names is not offered when two letters and the first letter differ (one medicine must not turn into another)
  const nearWords = w => { if (w.length < 4 || /\d/.test(w)) return [[w, 0]]; const V1 = words1(), max = w.length > 6 ? 2 : 1, L = []; let pre = false;
    V1.forEach((f, v) => { if (v.startsWith(w)) { pre = true; return; } if (Math.abs(v.length - w.length) > max || !canFix(w, v)) return; const d = dist(w, v, max); if (d > max || (d > 1 && v[0] !== w[0] && f < 3)) return; L.push([v, d * 10 + (v[0] === w[0] ? 0 : 6) - Math.min(4, Math.log2(1 + f))]); });
    L.sort((a, b) => a[1] - b[1]); L.length = Math.min(L.length, 3); return pre || !L.length ? [[w, 0], ...L] : L; };
  const respell = (n, most) => { let C = [[[], 0]]; const ws = n.split(" "); if (ws.length > 6) return ""; ws.forEach(w => { const c = nearWords(w); C = C.flatMap(([a, s]) => c.map(([v, z]) => [[...a, v], s + z])).sort((a, b) => a[1] - b[1]).slice(0, 16); });
    const has = l => INDEX.some(it => it.kind !== "Section" && l.every(v => prep(it)._n.includes(" " + v) || it._k.includes(" " + v)));
    const g = C.find(([l, s]) => l.join(" ") !== n && s <= most && has(l)); return g ? g[0].join(" ") : ""; };
  // nearest spelling taken from the names of one list (used by the A–Z, Drugs and Drug library boxes)
  const nearName = (q, names) => { const m = new Set(); names.forEach(s => nrm(s).split(" ").forEach(w => { if (w.length > 3 && !/\d/.test(w)) m.add(w); }));
    const f = nrm(q).split(" ").map(w => { if (w.length < 4) return w; const max = w.length > 6 ? 2 : 1; let best = w, bs = 99;
      for (const v of m) { if (v.startsWith(w)) return w; if (Math.abs(v.length - w.length) > max || !canFix(w, v)) continue; const d = dist(w, v, max); if (d > max) continue; const s = d * 10 + (v[0] === w[0] ? 0 : 6); if (s < bs) { bs = s; best = v; } }
      return best; }).join(" "); return f === nrm(q) ? "" : f; };
  const nameRank = (name, q) => { const n = " " + nrm(name), w = nrm(q); return n.startsWith(" " + w) ? 0 : n.includes(" " + w) ? 1 : 2; };
  const fixNote = f => f ? `<div class="res-fix">Showing results for <b>${esc(f)}</b></div>` : "";
  let fixedTo = "";
  // names typed joined or split: "curb65" finds CURB-65, "childpugh" finds Child-Pugh
  const joined = n => { const s = n.replace(/ /g, ""); if (s.length < 4) return []; const re = new RegExp(" " + [...s].map(c => c.replace(/[.+]/, "\\$&")).join(" ?"));
    const out = []; INDEX.forEach(it => { if (it.kind === "Section") return; const m = re.exec(prep(it)._n), k = !m && it.kind === "Disease" && re.test(it._k); if (m || k) out.push({ it, score: (m ? 90 : 60) + (KW[it.kind] || 0) + (m && !m.index ? 40 : 0) + (it.pop || 0) - Math.min(12, it._n.length / 9) }); }); return out; };
  const byScore = (a, b) => b.score - a.score;
  let drugPop = false;
  function popDrugs() { if (drugPop || !window.FORMULARY) return; drugPop = true; const F = new Set(FORMULARY.map(d => nrm(d.n)));
    INDEX.forEach(it => { if (it.kind === "Drug" && it.href[0] === "#" && prep(it)._alt && [...it._alt].some(a => F.has(a))) it.pop = 16; }); }
  const named = (al, kind, k) => al ? rank(al, false).out.filter(x => x.it.kind === kind && x.it._n.includes(" " + nrm(al))).sort(byScore).slice(0, k) : [];
  function search(q, deep = true) {
    popDrugs(); fixedTo = ""; let { out, titled, soft } = rank(q, deep), n = nrm(q);
    if (!titled && n.length > 2 && !SHORT[n] && !TOOL[n]) { const j = joined(n);
      if (j.length) { const seen = new Set(j.map(x => x.it)); out = [...j, ...out.filter(x => !seen.has(x.it))]; }
      else if (n.length > 3) { const f = respell(n, soft ? 10 : 99); if (f) { const old = soft ? out.filter(x => x.it.kind === "Drug" && x.it.href[0] === "#").map(x => ({ it: x.it, score: 0 })) : []; fixedTo = n = f; out = rank(f, deep).out; const seen = new Set(out.map(x => x.it)); out.push(...old.filter(x => !seen.has(x.it))); } } }
    // a score or tool whose name is not also the name of a disease comes first
    const ws = n.split(" "), whole = x => { const s = x.it._n + " "; return ws.every(w => s.includes(" " + w + " ") || s.includes(" " + w + "s ")); };
    if (!out.some(x => x.it.kind === "Disease" && whole(x))) out.forEach(x => { if (x.it.kind === "Calculator" && whole(x)) x.score += /^s? /.test((x.it._n + " ").slice(n.length + 1)) && x.it._n.startsWith(" " + n) ? 75 : 30; });
    out.sort(byScore);
    const top = [...named(TOOL[n], "Calculator", 3), ...named(SHORT[n], "Disease", 5)];
    if (top.length) { const seen = new Set(top.map(x => x.it)); out = [...top, ...out.filter(x => !seen.has(x.it))]; }
    // one row for one drug: the full page is shown, not the short card with the same name
    const full = new Set(); out.forEach(x => { if (x.it.kind === "Drug" && x.it.href[0] === "#") full.add(x.it._bt); });
    if (full.size) out = out.filter(x => !(x.it.href.startsWith("drug:") && full.has(x.it._bt)));
    const w0 = (fixedTo || q).toLowerCase().split(/\s+/)[0];
    return out.slice(0, 25).map(({ it, score }) => { let snip = ""; if (it.kind === "Section" && it._b) { let i = it._b.indexOf(w0); if (i < 0) i = it._b.indexOf(ukForm(w0)); if (i > -1) snip = it.text.slice(Math.max(0, i - 50), i + 90); } return { ...it, score, snip }; });
  }
  const hi = (s, q) => { const ws = [...new Set(q.split(/\s+/).filter(w => w.length > 1))].sort((a, b) => b.length - a.length); if (!ws.length) return esc(s);
    return String(s).split(new RegExp("(" + ws.map(w => w.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|") + ")", "i" + "g")).map((x, i) => i % 2 ? "<mark>" + esc(x) + "</mark>" : esc(x)).join(""); };
  let deepTimer = 0;
  function showResults(deep) {   // names at once; chapter text a moment later, when typing pauses
    clearTimeout(deepTimer); deep = deep === true;
    const q = qEl.value.trim();
    if (!q) { resEl.hidden = true; return; }
    const res = search(q, deep);
    if (!deep && q.length > 2 && res.length < LIM) deepTimer = setTimeout(() => { if (qEl.value.trim() === q && !resEl.hidden && active < 0) showResults(true); }, 160);
    active = -1;
    resEl.innerHTML = res.length ? (fixedTo ? `<div class="res-fix">Showing results for <b>${esc(fixedTo)}</b></div>` : "") + res.map((x, i) => `<a class="res" data-i="${i}" href="${x.href.startsWith("drug:") ? "#" : x.href}" ${x.href.startsWith("drug:") ? `data-drugopen="${x.href.slice(5)}"` : ""}><span class="kind">${x.kind}</span><b>${hi(x.title, fixedTo || q)}</b><small>${esc(x.sub || "")}${x.snip ? " — …" + hi(x.snip, fixedTo || q) + "…" : ""}</small></a>`).join("")
      : `<div class="res-empty">${!deep || (txtP && !window.CDG_TXT && CAT) ? "Searching chapter text…" : `Nothing found for “${esc(q)}”.`}</div>`;
    resEl.hidden = false; resEl.scrollTop = 0; shownFor = q;
  }
  let shownFor = "";
  if (!LZ.length) afterCore();
  // typing stays smooth: the typed letter paints first, then the search runs in its own task, only for the latest keystroke
  // (web.dev INP guidance; a plain timer, because requestAnimationFrame is slowed to ~1/s in background or low-power windows)
  let searchTimer = 0;
  const queueResults = () => { clearTimeout(searchTimer); searchTimer = setTimeout(showResults, 50); };
  qEl.addEventListener("input", queueResults);
  qEl.addEventListener("focus", showResults);
  const warmSearch = () => { ensureLmap(); ensureBmap(); ensureUses().then(warmCalcs).catch(() => {}); ensureCore().then(() => setTimeout(words1, 60)).catch(() => {}); ensureText().then(() => { if (qEl.value.trim() && document.activeElement === qEl) showResults(); }); };
  qEl.addEventListener("focus", warmSearch, { once: true });
  qEl.addEventListener("input", warmSearch, { once: true });
  qEl.addEventListener("keydown", e => {
    const items = $$(".res", resEl);
    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      e.preventDefault(); if (!items.length) return; active = (active + (e.key === "ArrowDown" ? 1 : -1) + items.length) % items.length;
      items.forEach((x, i) => x.classList.toggle("on", i === active)); items[active]?.scrollIntoView({ block: "nearest" });
    } else if (e.key === "Enter") { if (shownFor !== qEl.value.trim()) { clearTimeout(searchTimer); showResults(); } ($$(".res", resEl)[active] || $(".res", resEl))?.click(); }
    else if (e.key === "Escape") { resEl.hidden = true; qEl.blur(); }
  });
  resEl.addEventListener("click", e => {
    const a = e.target.closest(".res"); if (!a) return;
    if (a.dataset.drugopen) { e.preventDefault(); openDrug(a.dataset.drugopen); }
    resEl.hidden = true; qEl.blur();
  });
  document.addEventListener("click", e => { if (!e.target.closest(".top-search")) resEl.hidden = true; });

  /* ---------- drug sheet ---------- */
  const wrap = $("#sheetWrap"), body = $("#sheetBody");
  function openDrug(id) {
    const d = GUIDE.drugs[id];
    if (!d) return;
    const row = (k, v) => v ? `<h3>${k}</h3>${v}` : "";
    body.innerHTML = `<h2 id="sheetTitle">${d.name}</h2><div class="cls">${d.cls}${d.brands ? ` · <i>Brands seen in Bhutan/India: ${d.brands}</i>` : ""}</div>
      <span class="avail ${d.bt && d.bt.startsWith("Not") ? "no" : ""}">Bhutan NEML 2025: ${d.bt || "not checked"}</span>
      ${row("How it works", d.moa)}${row("Indications", d.ind)}${row("Do not use / caution", d.ci)}
      ${row("Adult dose", d.adult)}${row("Child dose", d.child)}${row("Neonatal dose", d.neo)}
      ${row("Pregnancy", d.preg)}${row("Breastfeeding", d.bf)}${row("Kidney impairment / dialysis", d.renal)}${row("Liver impairment", d.hep)}
      ${row("Older adults", d.elderly)}${row("Immunocompromised & other situations", d.other)}
      ${row("Important interactions", d.inter)}${row("Adverse effects", d.ae)}${row("Monitoring", d.mon)}
      ${row("Overdose and toxicity", d.tox)}${row("Sources checked", d.src)}
      ${(() => { const m = formFor(d.name), base = String(d.name).toLowerCase().replace(/\(.*?\)/g, "").trim(), w1 = base.split(/[\s,\/]+/)[0], fk = fdbKey(base) || (/^(sodium|potassium|calcium|magnesium|vitamin|iron|zinc|human|normal|oral|iv|low|high)$/.test(w1) ? undefined : fdbKey(w1));
        return m || fk ? `<p class="sheet-links">${fk ? `<a class="btn primary" href="#/fdb/${fk}">Full drug monograph · dose calculator →</a>` : ""}${m ? `<a class="btn" href="#/drug/${encodeURIComponent(m.k)}">Bhutan formulary monograph →</a>` : ""}</p>` : ""; })()}
      <p class="foot">Check every dose against your current local formulary before prescribing.</p>`;
    wrap.hidden = false; document.body.style.overflow = "hidden";
    $(".sheet", wrap).scrollTop = 0; $(".sheet-x", wrap).focus();
  }
  const closeDrug = () => { wrap.hidden = true; document.body.style.overflow = ""; };
  wrap.addEventListener("click", e => { if (e.target.hasAttribute("data-close")) closeDrug(); });
  document.addEventListener("keydown", e => { if (e.key === "Escape" && !wrap.hidden) closeDrug(); });
  document.addEventListener("click", e => {
    const b = e.target.closest("[data-drug]"); if (b) { e.preventDefault(); openDrug(b.dataset.drug); return; }
    const j = e.target.closest("[data-to]"); if (j) { e.preventDefault(); const t = document.getElementById(j.dataset.to); if (t) { revealEl(t).scrollIntoView({ behavior: "smooth", block: "start" }); if (t.tagName === "DETAILS") t.open = true; } }
  });

  /* ---------- floating contents button ---------- */
  const dock = $("#tocDock"), fab = $("#tocFab"), pop = $("#tocPop"), list = $("#tocList"), fabN = $("#tocFabN");
  let openedAt = 0;
  function openToc() {
    pop.hidden = false; fab.setAttribute("aria-expanded", "true"); fab.setAttribute("aria-label", "Close contents");
    openedAt = scrollY;
    const on = $("button.on", list);   // bring the current section into view inside the list only (never move the page)
    if (on) list.scrollTop = on.offsetTop - list.offsetTop - list.clientHeight / 2 + on.offsetHeight / 2;
  }
  function closeToc() {
    if (pop.hidden) return;
    pop.hidden = true; fab.setAttribute("aria-expanded", "false"); fab.setAttribute("aria-label", "Open contents");
  }
  let lastToggle = 0;   // ignore a duplicate tap (touch + mouse) arriving within 350 ms
  fab.addEventListener("click", e => {
    e.stopPropagation();
    const now = Date.now(); if (now - lastToggle < 350) return; lastToggle = now;
    pop.hidden ? openToc() : closeToc();
  });
  list.addEventListener("click", e => {
    const b = e.target.closest("button[data-sec]"); if (!b) return;
    closeToc();
    const t = document.getElementById(b.dataset.sec);
    if (t) revealEl(t).scrollIntoView({ behavior: "smooth", block: "start" });
  });
  $("#tocTop").addEventListener("click", () => { closeToc(); scrollTo({ top: 0, behavior: "smooth" }); });
  document.addEventListener("click", e => { if (!e.target.closest("#tocDock")) closeToc(); });
  document.addEventListener("keydown", e => { if (e.key === "Escape") closeToc(); });
  addEventListener("scroll", () => { if (!pop.hidden && Math.abs(scrollY - openedAt) > 40) closeToc(); }, { passive: true });
  function setupToc(p) {
    list.innerHTML = p.sections.map((s, i) => `<li><button type="button" data-sec="${s.id}">${s.title}</button></li>`).join("");
    fabN.textContent = "1"; dock.hidden = false; closeToc();
  }
  function markToc(id) {
    $$("button", list).forEach((b, i) => { const on = b.dataset.sec === id; b.classList.toggle("on", on); if (on) fabN.textContent = i + 1; });
  }

  /* ---------- views ---------- */
  const countFor = id => PAGES.filter(p => p.specs.includes(id)).length;
  const dcard = p => `<a class="dcard" href="#/d/${p.id}">${tile(p.specs[0], SPEC_BY[p.specs[0]][2])}<div><b>${p.title}</b><small>${p.subtitle}</small><span class="tag ${p.age === "Adults" ? "" : "child"}">${p.age}</span></div></a>`;

  /* ---------- Home & departments ----------
     A disease can have several pages (adults / children / pregnancy).
     Children's and newborn pages live ONLY under Paediatrics (and its NICU/PICU/neonatal areas). */
  const baseId = id => id.replace(/-(adult|child|pregnancy|preg)$/, "");
  const variant = p => /-child$/.test(p.id) ? "Children" : /-(pregnancy|preg)$/.test(p.id) ? "Pregnancy" : "Adults";
  const isChild = p => variant(p) === "Children";
  const vOrder = { Adults: 0, Children: 1, Pregnancy: 2 };
  const PAED = new Set(["paeds", "neo", "nicu", "picu"]);
  const chaptersIn = id => PAGES.filter(p => p.specs.includes(id) || (id === "paeds" && isChild(p))).filter(p => PAED.has(id) ? isChild(p) : !isChild(p));
  let byBase = null, byBaseN = 0;
  const pagesOf = k => { if (!byBase || byBaseN !== PAGES.length) { byBaseN = PAGES.length; byBase = new Map(); PAGES.forEach(p => { const b = baseId(p.id); if (!byBase.has(b)) byBase.set(b, []); byBase.get(b).push(p); }); } return byBase.get(k) || []; };
  function groupsFor(list) {
    const g = new Map();
    list.forEach(p => { const k = baseId(p.id); if (!g.has(k)) g.set(k, []); g.get(k).push(p); });
    return [...g.entries()].map(([k, ps]) => {
      ps.sort((x, y) => vOrder[variant(x)] - vOrder[variant(y)]);
      const all = pagesOf(k), lead = all.find(p => variant(p) === "Adults") || all[0];
      return { k, name: lead.title.split(" — ")[0].replace(/ in Pregnancy$/, ""), sub: ps[0].subtitle, pages: ps };
    });
  }
  const DEPTS = [
    ["medicine", "Adult internal medicine"], ["surg", "General & emergency surgery"], ["obg", "Pregnancy, birth & women's health"],
    ["paeds", "Newborns, children & adolescents"], ["psych", "Mental health"], ["ortho", "Bones, joints & trauma"],
    ["eye", "Eyes & vision"], ["ent", "Ear, nose & throat"], ["derm", "Skin & sexual health"], ["dental", "Teeth & mouth"]];
  const GROUPS = [
    ["Medical sub-specialties", "Adult pages, filed by organ system", ["cardio", "resp", "neph", "gi", "neuro", "endo", "rheum", "id", "onc"]],
    ["Paediatric areas", "Newborn and intensive care", ["neo", "nicu", "picu"]],
    ["Surgical sub-specialties", "", ["nsurg", "uro"]],
    ["Other services", "", ["emerg", "ph", "rehab", "pall"]]];
  const SYS = { neph: "Kidney", uro: "Kidney & urinary tract", cardio: "Heart & circulation", resp: "Lungs & breathing", endo: "Diabetes & endocrine", id: "Infections", gi: "Gut & liver", neuro: "Brain & nerves", onc: "Cancer & blood", rheum: "Joints & autoimmune" };
  const sq = (id, ic, cls = "") => `<span class="sq ${cls}" style="--h:${SPEC_HUE[id] ?? 200}">${IC2[ic] || ""}</span>`;
  const nDis = id => groupsFor(chaptersIn(id)).length;
  const names = id => groupsFor(chaptersIn(id)).map(x => x.name);

  const short = s => s[1].split(" · ")[0];
  // two app-only tile icons, so each home tile is distinct (icons.js is shared with the other app and left alone)
  if (typeof IC2 === "object") {
    const SV = p => '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + p + "</svg>";
    IC2.mono = IC2.mono || SV('<path d="M5 4.5A1.5 1.5 0 0 1 6.5 3H18v15H6.5A1.5 1.5 0 0 0 5 19.5z"/><path d="M5 19.5A1.5 1.5 0 0 0 6.5 21H18v-3"/><rect x="9" y="6.5" width="5" height="8.5" rx="2.5" transform="rotate(35 11.5 10.75)"/><path d="m10.2 11.9 2.6-1.8"/>');
    IC2.game = IC2.game || SV('<path d="M7 7.5h10a4.5 4.5 0 0 1 4.4 5.4l-.9 4.5a2.4 2.4 0 0 1-4.1 1.2L14 16h-4l-2.4 2.6a2.4 2.4 0 0 1-4.1-1.2l-.9-4.5A4.5 4.5 0 0 1 7 7.5z"/><path d="M8 10.5v3M6.5 12h3"/><circle cx="15.5" cy="11" r=".6" fill="currentColor"/><circle cx="17" cy="13" r=".6" fill="currentColor"/>');
    IC2.learn = IC2.learn || SV('<rect x="2.8" y="4" width="18.4" height="12.6" rx="2"/><path d="M5.5 10.8h3l1.4-3.4 2.4 6.2 1.6-2.8h4.6"/><path d="M9 20.4h6M12 16.6v3.8"/>');
    IC2.bt = IC2.bt || SV('<path d="M12 2.500l-5.500 4h11z"/><path d="M7.800 6.500v3.500h8.400V6.500"/><path d="M2.800 13.800 5.500 10h13l2.700 3.800z"/><path d="M4.800 13.800v7h14.400v-7"/><path d="M10 20.800v-3.600h4v3.600M7.500 17h.01M16.500 17h.01"/>');
    IC2.opd = IC2.opd || SV('<rect x="5" y="4" width="14" height="17" rx="2.2"/><path d="M9 4V3h6v1"/><path d="M9 2.8h6v2.4H9z"/><path d="M12 9.5v5M9.5 12h5"/><path d="M9 17.5h6"/>');
  }
  const QUICK = [["#/bt", "bt", 330, "Bhutan guidelines", () => "Each national guideline in detail, compared with international"],
    ["#/drugs", "drugs", 355, "Drug library", () => ((window.FORMULARY || []).length || 355) + " medicines · Bhutan levels"],
    ["#/fdb", "mono", 32, "Drugs", () => fdbShownCount().toLocaleString() + " medicines"],
    ["#/calcs", "calc", 150, "Calculators", () => (CIDX ? CIDX.length : CAT && CAT.nCalc ? CAT.nCalc : calcIndex().length) + " scores and dose tools"],
    ["#/az", "guide", 215, "Diseases", () => groupsFor(PAGES).length + " diseases"],
    ["#/learn", "learn", 190, "Interactive learning", () => "ECG, echo, X-ray, CT, MRI, gases, lab tests"],
    ["#/spec/emerg", "ambul", 8, "Emergency", () => "Resuscitation and acute care"],
    ["#/opd", "opd", 280, "OPD consult", () => "History, approach, tests, medicines"],
    ["#/game", "game", 250, "Clinical Quest", () => (window.CDG_GAME ? CDG_GAME.count : 0).toLocaleString() + " patients to treat"]];
  QUICK.forEach(x => INDEX.push({ kind: "Open", title: x[3], sub: x[0] === "#/opd" ? "Clinic screen" : "Main screen", text: x[3] + (x[0] === "#/calcs" ? " calculator score dose" : x[0] === "#/game" ? " game cases" : x[0] === "#/opd" ? " outpatient clinic" : x[0] === "#/learn" ? " ecg ekg echo echocardiogram xray x-ray radiograph usg ultrasound ct scan mri computed tomography magnetic resonance abg vbg blood gas live simulator lab laboratory blood test investigation cbc lft tft rft urine stool report normal range" : ""), href: x[0] }));
  SPECS.forEach(s => INDEX.push({ kind: "Open", title: s[1], sub: "Specialty", text: s[1], href: "#/spec/" + s[0] }));
  /* ----- home layout: tiles can be dragged into any order (saved on this device) ----- */
  const LAY_KEY = "cdg-layout-v1";
  const layGet = () => { try { return JSON.parse(localStorage.getItem(LAY_KEY) || "{}") || {}; } catch (e) { return {}; } };
  const laySet = o => { try { localStorage.setItem(LAY_KEY, JSON.stringify(o)); } catch (e) {} };
  const ordered = (list, key, idOf) => { const o = layGet()[key]; if (!Array.isArray(o)) return list; const pos = new Map(o.map((k, i) => [k, i]));
    return list.map((x, i) => [x, pos.has(idOf(x)) ? pos.get(idOf(x)) : 1e4 + i]).sort((a, b) => a[1] - b[1]).map(x => x[0]); };
  const IC_ARR = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3.5" y="3.5" width="7" height="7" rx="2"/><rect x="13.5" y="3.5" width="7" height="7" rx="2"/><rect x="3.5" y="13.5" width="7" height="7" rx="2"/><rect x="13.5" y="13.5" width="7" height="7" rx="2"/></svg>';
  function home() {
    document.title = "Clinical Disease Guide";
    const tileOf = s => { const n = nDis(s[0]); return `<a class="st${n ? "" : " empty"}" data-id="${s[0]}" href="#/spec/${s[0]}" style="--h:${SPEC_HUE[s[0]] ?? 200}" title="${esc(s[1])}${n ? " · " + n + (n === 1 ? " disease" : " diseases") : ""}">
      <span class="st-ic">${IC2[s[2]] || ""}</span><b>${esc(short(s))}</b>${n ? `<em>${n}</em>` : `<i>Soon</i>`}</a>`; };
    view.innerHTML = `<div class="wrap home2 home3">
      <section class="hero3">
        <div class="hero3-t"><span class="hero3-k">Evidence-based</span><h1>Clinical Disease Guide</h1>
        <p>Bhutan, South Asia and international guidelines</p></div>
        <button type="button" class="arr-btn" id="arrBtn" aria-pressed="false" title="Rearrange the tiles">${IC_ARR}<span>Arrange</span></button>
      </section>
      <div class="quick" data-lay="quick">${ordered(QUICK, "quick", q => q[0]).map(([h, ic, hue, t, sub]) => `<a class="qk" data-id="${h}" href="${h}" style="--h:${hue}"><span class="qk-ic">${IC2[ic]}</span><span><b>${t}</b><small>${sub()}</small></span></a>`).join("")}</div>
      <div class="sec-h"><h2>Specialties</h2></div>
      <div class="spec-grid" data-lay="spec">${ordered(SPECS, "spec", x => x[0]).map(tileOf).join("")}</div>
      <p class="foot">For health professionals. Supports clinical judgement — check doses against your local formulary.</p></div>
      <div class="arr-bar no-print" id="arrBar" hidden><span>Drag tiles to rearrange</span><button type="button" class="arr-reset" id="arrReset">Reset</button><button type="button" class="arr-done" id="arrDone">Done</button></div>`;
    arrangeInit();
  }
  let arranging = false, drag = null, lpTimer = 0, suppressClick = false;
  const setArrange = on => {
    arranging = on; document.documentElement.classList.toggle("arranging", on);
    const b = $("#arrBtn"), bar = $("#arrBar");
    if (b) { b.setAttribute("aria-pressed", String(on)); b.querySelector("span").textContent = on ? "Done" : "Arrange"; }
    if (bar) bar.hidden = !on;
    $$("[data-lay] [data-id]").forEach(t => t.setAttribute("draggable", "false"));
    pinState();
  };
  // a "Pinned" box shows when it holds something, and always while arranging (so items can be dropped into it)
  const pinState = () => $$(".pin-sec").forEach(x => x.classList.toggle("empty", !$("[data-id]", x)));
  const ARR_BTN = (t = "Arrange") => `<button type="button" class="arr-btn list-arr" id="arrBtn" aria-pressed="false" title="Pin and reorder">${IC_ARR}<span>${t}</span></button>`;
  const ARR_BAR = hint => `<div class="arr-bar no-print" id="arrBar" hidden><span>${hint}</span><button type="button" class="arr-reset" id="arrReset">Reset</button><button type="button" class="arr-done" id="arrDone">Done</button></div>`;
  const GRIP = '<span class="grip" aria-hidden="true"><svg viewBox="0 0 24 24" fill="currentColor"><circle cx="9" cy="6" r="1.6"/><circle cx="15" cy="6" r="1.6"/><circle cx="9" cy="12" r="1.6"/><circle cx="15" cy="12" r="1.6"/><circle cx="9" cy="18" r="1.6"/><circle cx="15" cy="18" r="1.6"/></svg></span>';
  // where a tile sits in the layout, ignoring the FLIP transform it may be animating with
  const layoutRect = el => { const r = el.getBoundingClientRect(), t = getComputedStyle(el).transform; let x = 0, y = 0;
    if (t && t !== "none") { const m = new DOMMatrixReadOnly(t); x = m.m41; y = m.m42; } return { left: r.left - x, top: r.top - y, right: r.right - x, bottom: r.bottom - y, width: r.width, height: r.height }; };
  const rectsOf = g => new Map($$("[data-id]", g).map(el => [el.dataset.id, layoutRect(el)]));
  function flip(g, before) {
    $$("[data-id]", g).forEach(el => { const b = before.get(el.dataset.id); if (!b) return; const a = layoutRect(el), cur = el.getBoundingClientRect();
      const dx = cur.left - a.left, dy = cur.top - a.top;        // start from where it is on screen now (mid-animation included)
      const fx = b.left - a.left, fy = b.top - a.top;
      const sx = Math.abs(dx) > .5 || Math.abs(dy) > .5 ? dx : fx, sy = Math.abs(dx) > .5 || Math.abs(dy) > .5 ? dy : fy;
      if (Math.abs(sx) < .5 && Math.abs(sy) < .5) return;
      el.style.transition = "none"; el.style.transform = `translate(${sx}px,${sy}px)`; void el.offsetWidth;
      el.style.transition = "transform .46s cubic-bezier(.2,.95,.25,1.12)"; el.style.transform = "";
      clearTimeout(el._ft); el._ft = setTimeout(() => { el.style.transition = ""; }, 480); });
  }
  const saveLayout = g => { const o = layGet(); o[g.dataset.lay] = $$("[data-id]", g).map(x => x.dataset.id); laySet(o); };
  function dragStart(x, y, g, el) {
    const r = el.getBoundingClientRect();
    const ghost = el.cloneNode(true); ghost.classList.add("arr-ghost"); ghost.removeAttribute("href"); ghost.removeAttribute("data-id"); ghost.setAttribute("aria-hidden", "true");
    Object.assign(ghost.style, { left: r.left + "px", top: r.top + "px", width: r.width + "px", height: r.height + "px" });
    (g.closest(".home3, .lay-list") || document.body).appendChild(ghost); el.classList.add("arr-hole");
    drag = { g, el, ghost, r0: r, ox: x - r.left, oy: y - r.top, x, y, last: 0, touched: new Set([g]) };
    requestAnimationFrame(() => ghost.classList.add("lift"));
    if (navigator.vibrate) try { navigator.vibrate(10); } catch (e) {}
    addEventListener("pointermove", dragMove, { passive: false }); addEventListener("pointerup", dragEnd); addEventListener("pointercancel", dragEnd);
    const tick = () => { if (!drag) return; const m = 70, v = drag.y < m ? -(m - drag.y) / 4 : drag.y > innerHeight - m ? (drag.y - innerHeight + m) / 4 : 0;
      if (v) { scrollBy(0, v); dragPlace(); } requestAnimationFrame(tick); };
    requestAnimationFrame(tick);
  }
  function dragMove(e) { if (!drag) return; if (e.cancelable) e.preventDefault(); drag.x = e.clientX; drag.y = e.clientY; dragPlace(); }
  function dragPlace() {
    const d = drag; d.ghost.style.translate = `${d.x - d.ox - d.r0.left}px ${d.y - d.oy - d.r0.top}px`;
    if (performance.now() - d.last < 90) return;
    // list items (data-home) may also move into the Pinned box and back to their own letter
    const pool = d.el.dataset.home ? $$("[data-lay]").filter(c => c === d.g || c.hasAttribute("data-pin") || c.dataset.lay === d.el.dataset.home) : [d.g];
    const tiles = pool.flatMap(c => $$("[data-id]", c));
    const t = tiles.find(el => { if (el === d.el) return false; const r = layoutRect(el), ix = r.width * .14, iy = r.height * .14;
      return d.x > r.left + ix && d.x < r.right - ix && d.y > r.top + iy && d.y < r.bottom - iy; });
    const to = t ? t.closest("[data-lay]") : pool.find(c => { if (c === d.g || $("[data-id]", c)) return false; const r = c.getBoundingClientRect();
      return d.x > r.left && d.x < r.right && d.y > r.top - 12 && d.y < r.bottom + 12; });   // an empty box: drop straight in
    if (!to) return;
    const gs = to === d.g ? [d.g] : [d.g, to], before = new Map(gs.flatMap(c => [...rectsOf(c)]));
    if (!t) to.appendChild(d.el);
    else if (to === d.g) { const from = tiles.indexOf(d.el), i = tiles.indexOf(t); d.g.insertBefore(d.el, from < i ? t.nextSibling : t); }
    else { const r = layoutRect(t); to.insertBefore(d.el, d.y > r.top + r.height / 2 ? t.nextSibling : t); }
    if (to !== d.g) { d.g = to; d.touched.add(to); to.closest(".pin-sec")?.classList.remove("empty"); }
    d.last = performance.now(); gs.forEach(c => flip(c, before));
  }
  function dragEnd() {
    removeEventListener("pointermove", dragMove); removeEventListener("pointerup", dragEnd); removeEventListener("pointercancel", dragEnd);
    const d = drag; drag = null; if (!d) return;
    const r = layoutRect(d.el);
    d.ghost.classList.remove("lift"); d.ghost.classList.add("drop");
    d.ghost.style.translate = `${r.left - d.r0.left}px ${r.top - d.r0.top}px`;
    setTimeout(() => { d.ghost.remove(); d.el.classList.remove("arr-hole"); }, 300);
    d.touched.forEach(saveLayout);
  }
  function arrangeInit(onReset) {
    setArrange(arranging);
    $("#arrBtn").onclick = () => setArrange(!arranging);
    $("#arrDone").onclick = () => setArrange(false);
    $("#arrReset").onclick = onReset ? () => onReset() : () => { const before = new Map($$("[data-lay]").map(g => [g.dataset.lay, rectsOf(g)])); const o = layGet(); delete o.quick; delete o.spec; laySet(o); const y = scrollY; home(); jump(y);
      $$("[data-lay]").forEach(g => flip(g, before.get(g.dataset.lay))); };
    $$("[data-lay]").forEach(g => {
      g.addEventListener("contextmenu", e => { if (e.target.closest("[data-id]")) e.preventDefault(); });
      g.addEventListener("pointerdown", e => {
        const el = e.target.closest("[data-id]"); if (!el || e.button > 0) return;
        if (arranging) { if (g.closest(".lay-list") && e.pointerType !== "mouse" && !e.target.closest(".grip")) return;   // lists: touch drags by the handle, so the page still scrolls
          e.preventDefault(); dragStart(e.clientX, e.clientY, g, el); return; }
        const sx = e.clientX, sy = e.clientY;   // press and hold a tile to start arranging
        const stop = () => { clearTimeout(lpTimer); removeEventListener("pointermove", mv); removeEventListener("pointerup", stop); removeEventListener("pointercancel", stop); };
        const mv = ev => { if (Math.hypot(ev.clientX - sx, ev.clientY - sy) > 8) stop(); };
        addEventListener("pointermove", mv); addEventListener("pointerup", stop); addEventListener("pointercancel", stop);
        lpTimer = setTimeout(() => { stop(); suppressClick = true; setArrange(true); dragStart(sx, sy, g, el); }, 450);
      });
      g.addEventListener("keydown", e => {   // keyboard: arrows move the focused tile while arranging
        if (!arranging) return; const el = e.target.closest("[data-id]"); if (!el) return;
        const k = e.key, back = k === "ArrowLeft" || k === "ArrowUp", fwd = k === "ArrowRight" || k === "ArrowDown"; if (!back && !fwd) return;
        e.preventDefault(); const before = rectsOf(g);
        if (back && el.previousElementSibling) g.insertBefore(el, el.previousElementSibling);
        else if (fwd && el.nextElementSibling) g.insertBefore(el.nextElementSibling, el);
        flip(g, before); el.focus(); saveLayout(g);
      });
    });
  }
  const listReset = (prefix, render) => () => { const o = layGet(); Object.keys(o).forEach(k => { if (k.startsWith(prefix)) delete o[k]; }); laySet(o); const y = scrollY; render(); jump(y); };
  document.addEventListener("click", e => { if ((arranging || suppressClick) && e.target.closest("[data-lay] [data-id]")) { e.preventDefault(); e.stopPropagation(); } suppressClick = false; }, true);
  document.addEventListener("touchmove", e => { if (drag && e.cancelable) e.preventDefault(); }, { passive: false });
  document.addEventListener("keydown", e => { if (e.key === "Escape" && arranging) setArrange(false); });

  /* every calculator used in any chapter, found by scanning the chapter HTML */
  let CIDX;
  const COLL = new Intl.Collator();   // much faster than localeCompare for long lists
  const calcT = new Map();
  const calcTitle = k => { if (calcT.has(k)) return calcT.get(k); const el = document.createElement("div");
    try { (CALCS[k] || (window.EXTRA_CALCS || {})[k])?.(el, CALC_UTIL); } catch (e) {}
    const t = (el.querySelector("h4")?.textContent || k).trim(); calcT.set(k, t); return t; };
  // names of the calculators, read a few at a time while nothing else is happening; kept on this device until a calculator file changes
  const CT_KEY = "cdg-calc-names", ctSig = () => (/^http/.test(location.protocol) && CORE.length && CORE.every(x => /\?v=h[0-9a-f]+$/.test(x)) ? sigOf(CORE) : "");
  let warming = false, calcsIn = false;
  function warmCalcs() {
    if (warming) return; warming = true;
    const sig = ctSig(); if (sig) try { const o = JSON.parse(localStorage.getItem(CT_KEY) || "null"); if (o && o.s === sig) Object.entries(o.t).forEach(([k, n]) => calcT.set(k, n)); } catch (e) {}
    const ks = Object.keys(CALCS).concat(Object.keys(window.EXTRA_CALCS || {})).filter(k => !calcT.has(k)), fresh = ks.length; let i = 0;
    const later = window.requestIdleCallback ? f => requestIdleCallback(f) : f => setTimeout(() => { const t = performance.now(); f({ timeRemaining: () => 14 - (performance.now() - t) }); }, 40);
    const step = d => { while (i < ks.length && d.timeRemaining() > 6) calcTitle(ks[i++]); if (i < ks.length) return later(step);
      if (sig && fresh) try { localStorage.setItem(CT_KEY, JSON.stringify({ s: sig, t: Object.fromEntries(calcT) })); } catch (e) {}
      later(() => calcsToSearch()); };
    later(step);
  }
  // every calculator can be found from the main search box and opens at once
  function calcsToSearch() { if (calcsIn) return; calcsIn = true;
    calcIndex().forEach(c => { const n = c.uses.map(([p]) => p.title.split(" — ")[0]); INDEX.push({ kind: "Calculator", title: c.title, sub: [...new Set(n)].slice(0, 3).join(" · "), text: c.title + " " + n.join(" "), href: "#/calcs/" + encodeURIComponent(c.k) }); });
    if (qEl.value.trim() && document.activeElement === qEl && !resEl.hidden && active < 0) showResults(); }
  function calcIndex() {
    if (CIDX) return CIDX;
    const m = new Map();
    PAGES.forEach(p => Object.entries(usesOf(p).c).forEach(([k, sid]) => { const sec = p.sections.find(x => x.id === sid) || p.sections[0]; if (!m.has(k)) m.set(k, []); if (!m.get(k).some(u => u[0] === p)) m.get(k).push([p, sec]); }));
    CIDX = [...m.entries()].map(([k, uses]) => {
      const title = calcTitle(k);
      return { k, title, uses, spec: uses[0][0].specs.find(x => SYS[x]) || uses[0][0].specs[0] };
    }).sort((a, b) => COLL.compare(a.title, b.title));
    return CIDX;
  }
  function calcsPage(openK, fresh) {
    document.title = "Calculators · Clinical Disease Guide";
    const by = new Map(), all = calcIndex(), BYK = new Map(all.map(c => [c.k, c]));
    all.forEach(c => { const g = SYS[c.spec] || SPEC_BY[c.spec]?.[1] || "Other"; if (!by.has(g)) by.set(g, { id: c.spec, list: [] }); by.get(g).list.push(c); });
    const nm = p => p.title.split(" — ")[0] + (p.age === "Adults" ? "" : " · " + p.age);
    view.innerHTML = `<div class="wrap calcs"><div class="crumb"><a href="#/">Home</a> › Calculators</div>
      <div class="spec-head" style="--h:150"><span class="sq xl" style="--h:150">${IC2.calc}</span><div><h1>Calculators and scores</h1><small>${all.length} working tools. Each opens here and links to the chapter that explains how to use the result.</small></div></div>
      <label class="azp-q calc-q"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7" fill="none" stroke="currentColor" stroke-width="2"/><path d="m20 20-3.5-3.5" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg><input id="calcQ" type="search" placeholder="Find a calculator or score…" aria-label="Find a calculator or score" autocomplete="off"></label>
      <div class="azp-fix"></div>
      ${[...by.entries()].map(([g, o]) => `<section class="sys"><h2 class="sys-h">${SPEC_BY[o.id] ? sq(o.id, SPEC_BY[o.id][2]) : ""}<span>${esc(g)}</span></h2>
        ${o.list.map(c => `<details class="cx" data-id="${esc(c.k)}"><summary><b>${esc(c.title)}</b><small>${c.uses.map(([p]) => esc(nm(p))).join(" · ")}</small></summary></details>`).join("")}</section>`).join("")}
      <p class="azp-none" hidden>No calculator matches that name.</p></div>`;
    // the tool itself is built when its row is opened (building all of them at once froze the page)
    const root = $(".calcs", view), rows = $$(".cx", root);
    const openTool = d => { const c = BYK.get(d.dataset.id); if (!c || d._built) return; d._built = 1;
      d.insertAdjacentHTML("beforeend", `<div class="calc" data-calc="${c.k}"></div><p class="cx-links">${c.uses.map(([p, s]) => `<a href="#/d/${p.id}/${s.id}">Read it in ${esc(nm(p))} →</a>`).join("")}</p>`);
      try { (CALCS[c.k] || (window.EXTRA_CALCS || {})[c.k])?.($(".calc", d), CALC_UTIL); } catch (e) { console.warn(c.k, e); } };
    root.addEventListener("toggle", e => { if (e.target.open && e.target.matches(".cx")) openTool(e.target); }, true);
    root.addEventListener("pointerdown", e => { const s = e.target.closest("summary"); if (s && s.parentElement.matches(".cx")) openTool(s.parentElement); }, { passive: true });
    const hay = new Map(all.map(c => [c.k, " " + nrm(c.title) + " " + nrm(c.uses.map(([p]) => p.title.split(" — ")[0]).join(" "))])), qi = $("#calcQ");
    let ct = 0; const filter = () => { const q = nrm(qi.value), al = SHORT[q]; let find = al ? [q, nrm(al)] : [q], fixed = "", any = false;
      const has = (n, s) => s.split(" ").every(w => n.includes(w.length < 3 ? " " + w : w)), hit = n => find.some(s => has(n, s));
      if (q.length > 3 && ![...hay.values()].some(hit)) { const f = nearName(q, all.map(c => c.title)); if (f && [...hay.values()].some(n => has(n, f))) { find = [f]; fixed = f; } }
      rows.forEach(d => { d.hidden = !!q && !hit(hay.get(d.dataset.id)); });
      $$(".sys", root).forEach(s => { s.hidden = !$(".cx:not([hidden])", s); if (!s.hidden) any = true; });
      $(".azp-fix", root).innerHTML = fixNote(fixed); $(".azp-none", root).hidden = any; };
    qi.addEventListener("input", () => { clearTimeout(ct); ct = setTimeout(filter, 40); });
    qi.addEventListener("keydown", e => { if (e.key === "Enter") { clearTimeout(ct); filter(); const d = $(".cx:not([hidden])", root); if (d && qi.value.trim()) { d.open = true; openTool(d); } } });
    // opened from the search: go to that tool
    const d = openK && rows.find(x => x.dataset.id === openK); if (d) { d.open = true; openTool(d); if (fresh) setTimeout(() => restoreScroll(scrollY, [openK, 100]), 0); }
  }
  function az() {
    document.title = "Diseases A–Z · Clinical Disease Guide";
    const gs = groupsFor(PAGES).sort((a, b) => COLL.compare(a.name, b.name));
    const by = new Map();
    gs.forEach(g => { const l = /[a-z]/i.test(g.name[0]) ? g.name[0].toUpperCase() : "#"; if (!by.has(l)) by.set(l, []); by.get(l).push(g); });
    const vl = { Adults: "Adult", Children: "Child", Pregnancy: "Pregnancy" };
    const letOf = g => /[a-z]/i.test(g.name[0]) ? g.name[0].toUpperCase() : "#";
    const pinIds = (layGet()["az-pin"] || []).filter(k => gs.some(g => g.k === k)), pinned = pinIds.map(k => gs.find(g => g.k === k));
    const card = g => { const all = pagesOf(g.k).slice().sort((x, y) => vOrder[variant(x)] - vOrder[variant(y)]);
      return `<div class="azc" data-id="${esc(g.k)}" data-home="az-${letOf(g)}" data-n="${esc(" " + nrm(g.name))}">${GRIP}<a class="azc-name" href="#/d/${all[0].id}">${esc(g.name)}</a>${all.length > 1 ? `<span class="azc-v">${all.map(p => `<a class="vtag v-${variant(p).toLowerCase()}" href="#/d/${p.id}">${vl[variant(p)]}</a>`).join("")}</span>` : ""}</div>`; };
    view.innerHTML = `<div class="wrap azp lay-list"><div class="crumb"><a href="#/">Home</a> › Diseases A–Z</div>
      <header class="azp-head"><div><h1>Diseases A–Z</h1><p>${gs.length} diseases</p></div>
        <label class="azp-q"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7" fill="none" stroke="currentColor" stroke-width="2"/><path d="m20 20-3.5-3.5" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg><input id="azQ" type="search" placeholder="Filter diseases" aria-label="Filter diseases" autocomplete="off"></label>${ARR_BTN()}</header>
      <div class="azp-fix"></div>
      <nav class="azp-jump" aria-label="Jump to letter">${[...by.keys()].map(l => `<button type="button" data-l="${l}">${l}</button>`).join("")}</nav>
      <section class="azp-sec pin-sec${pinned.length ? "" : " empty"}" data-pinsec><h2>Pinned<small>Drag a disease here to keep it at the top</small></h2><div class="azp-grid" data-lay="az-pin" data-pin>${pinned.map(card).join("")}</div></section>
      ${[...by.entries()].map(([l, list]) => `<section class="azp-sec" id="az-${l}"><h2>${l}</h2><div class="azp-grid" data-lay="az-${l}">${ordered(list.filter(g => !pinIds.includes(g.k)), "az-" + l, g => g.k).map(card).join("")}</div></section>`).join("")}
      <p class="azp-none" hidden>No disease matches that name.</p></div>
      ${ARR_BAR("Drag ⠿ to pin or reorder")}`;
    arrangeInit(listReset("az-", az));
    $$(".azp-jump button").forEach(b => b.onclick = () => { const t = document.getElementById("az-" + b.dataset.l); if (t) revealEl(t).scrollIntoView({ behavior: "smooth", block: "start" }); });
    const qi = $("#azQ");
    qi.addEventListener("input", () => { const q = nrm(qi.value); let any = false; const names = gs.map(g => " " + nrm(g.name));
      const has = (n, s) => s.split(" ").every(w => n.includes(w.length < 3 ? " " + w : w)); let find = [q], fixed = "";
      if (SHORT[q]) find.push(nrm(SHORT[q])); if (q.length > 3 && !names.some(n => find.some(s => has(n, s)))) { const f = nearName(q, gs.map(g => g.name)); if (f && names.some(n => has(n, f))) { find = [f]; fixed = f; } }
      $(".azp-fix").innerHTML = fixNote(fixed);
      $$(".azp-sec").forEach(sec => { let n = 0; $$(".azc", sec).forEach(c => { const ok = !q || find.some(s => has(c.dataset.n, s)); c.hidden = !ok; if (ok) n++; }); sec.hidden = sec.hasAttribute("data-pinsec") && !q ? false : !n; if (n) any = true; });
      $$(".azp-jump button").forEach(b => { const sec = document.getElementById("az-" + b.dataset.l); b.disabled = !!(sec && sec.hidden); });
      $(".azp-none").hidden = any; });
  }

  function spec(id) {
    const s = SPEC_BY[id]; if (!s) return home();
    const list = chaptersIn(id), groups = groupsFor(list);
    document.title = s[1] + " · Clinical Disease Guide";
    const nm = p => variant(p) === "Pregnancy" ? p.title : p.title.split(" — ")[0];
    const card = p => `<a class="dz" href="#/d/${p.id}"><div class="dz-t"><h3>${esc(nm(p))}</h3><p>${p.subtitle}</p></div><span class="dz-go" aria-hidden="true">›</span></a>`;
    let body;
    if (!list.length) body = `<div class="note">No chapters in ${esc(s[1])} yet. New diseases are added in order of how common they are in Bhutan; next come acute coronary syndromes, liver cirrhosis, stroke and COPD.</div>`;
    else if (id === "medicine" || id === "paeds") {
      const bySys = new Map();
      list.forEach(p => { const k = p.specs.find(x => SYS[x]) || "other"; if (!bySys.has(k)) bySys.set(k, []); bySys.get(k).push(p); });
      body = [...bySys.entries()].map(([k, ps]) => `<section class="sys"><h2 class="sys-h">${SPEC_BY[k] ? sq(k, SPEC_BY[k][2]) : ""}<span>${SYS[k] || "Other"}</span></h2><div class="dz-list">${ps.map(card).join("")}</div></section>`).join("");
    } else body = `<div class="dz-list">${list.map(card).join("")}</div>`;
    view.innerHTML = `<div class="wrap"><div class="crumb"><a href="#/">Home</a> › ${esc(s[1])}</div>
      <div class="spec-head" style="--h:${SPEC_HUE[id] ?? 200}">${sq(id, s[2], "xl")}<div><h1>${esc(s[1])}</h1><small>${list.length ? `${list.length} chapter${list.length === 1 ? "" : "s"}` : "Chapters in preparation"}</small></div></div>
      ${body}</div>`;
  }

  /* Adults / Children / Pregnancy tabs when the same disease has more than one page */
  const vtabs = p => {
    const sib = PAGES.filter(x => baseId(x.id) === baseId(p.id)).sort((x, y) => vOrder[variant(x)] - vOrder[variant(y)]);
    if (sib.length < 2) return "";
    return `<nav class="vtabs no-print" role="tablist" aria-label="Choose patient group">${sib.map(x => `<a role="tab" class="vtab ${variant(x).toLowerCase()}${x.id === p.id ? " on" : ""}" aria-selected="${x.id === p.id}" href="#/d/${x.id}">${variant(x)}</a>`).join("")}</nav>`;
  };
  let spy;
  /* ----- foldable chapter sections (13 Dec 2026): the first section starts open, the rest folded; the state is kept per chapter for this visit ----- */
  const CHEV = '<svg class="sec-chev" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>';
  const FOLD_KEY = id => "cdg-fold:" + id;
  const foldGet = id => { try { return JSON.parse(sessionStorage.getItem(FOLD_KEY(id)) || "null"); } catch (e) { return null; } };
  const foldOpen = (p, sid, i) => { const st = foldGet(p.id); return st ? st.includes(sid) : i === 0; };
  const foldSave = p => { try { sessionStorage.setItem(FOLD_KEY(p.id), JSON.stringify($$("article .fold-sec:not(.shut)").map(x => x.id))); } catch (e) {} };
  function setFold(sec, open, anim) {
    if (!sec || sec.classList.contains("shut") === !open) return;
    const b = sec.querySelector(".sec-tg");
    if (anim && open) { sec.classList.add("opening"); clearTimeout(sec._ot); sec._ot = setTimeout(() => sec.classList.remove("opening"), 420); }
    if (anim && !open) { sec.classList.add("closing"); clearTimeout(sec._ct); sec._ct = setTimeout(() => sec.classList.remove("closing"), 420); }
    if (!anim) { sec.classList.add("noanim"); requestAnimationFrame(() => requestAnimationFrame(() => sec.classList.remove("noanim"))); }
    sec.classList.toggle("shut", !open); if (b) b.setAttribute("aria-expanded", String(open));
  }
  // anything that jumps to an element inside a folded section opens that section first
  const revealEl = t => { const sec = t && t.closest && t.closest("article .fold-sec"); if (sec && sec.classList.contains("shut")) { setFold(sec, true, false); const p = BY[current]; if (p) foldSave(p); } return t; };
  function page(id, anchor, restoreY) {
    const p = BY[id]; if (!p) return home();
    document.title = p.title + " · Clinical Disease Guide";
    const secs = p.sections, leads = (window.LEADS && LEADS[p.id]) || {};
    const tocList = secs.map(s => `<li><a href="#/d/${p.id}/${s.id}" data-sec="${s.id}">${s.title}</a></li>`).join("") + (window.CDG_GAME ? `<li class="toc-quest"><a href="#/d/${p.id}/practise" data-sec="practise">Treat a patient</a></li>` : "");
    const rel = (p.related || []).filter(x => BY[x]).map(x => `<a href="#/d/${x}">${BY[x].title}</a>`).join("");
    const specLinks = p.specs.map(x => `<a href="#/spec/${x}">${esc(SPEC_BY[x][1])}</a>`).join(" · ");
    const nav = i => {
      const prev = secs[i - 1], next = secs[i + 1];
      return `<nav class="sec-nav" aria-label="Section navigation">${prev ? `<a href="#/d/${p.id}/${prev.id}"><small>← Previous</small>${prev.title}</a>` : ""}${next ? `<a class="next" href="#/d/${p.id}/${next.id}"><small>Next →</small>${next.title}</a>` : ""}</nav>`;
    };
    // the chapter's first licensed image goes to the top, so readers see it first (owner, 10 Dec 2026)
    const imgSec = secs.find(s => s.id === "images") || secs.find(s => /<figure class="img"/.test(s.html));
    const heroFig = imgSec ? (imgSec.html.match(/<figure class="img">[\s\S]*?<\/figure>/) || [])[0] : "";
    const nImg = imgSec ? (imgSec.html.match(/<figure class="img">/g) || []).length : 0;
    const mins = Math.max(5, Math.round(secs.reduce((n, s) => n + strip(s.html).split(" ").length, 0) / 230));
    view.innerHTML = `<div class="page">
      <nav class="toc" aria-label="Contents"><div class="toc-head"><h4>In this chapter</h4><button type="button" class="toc-x" id="tocHide" title="Hide contents" aria-label="Hide contents"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m15 6-6 6 6 6"/></svg></button></div><ol>${tocList}</ol><p class="toc-progress" id="tocProg"></p></nav>
      <button type="button" class="toc-tab" id="tocShow" title="Show contents" aria-label="Show contents"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 6h16M4 12h16M4 18h10"/></svg><span id="tocTabN">1/${secs.length}</span></button>
      <article>
        <div class="crumb no-print"><a href="#/">Home</a> › ${specLinks}</div>
        <header class="art-head">
          <div class="eyebrow">${esc(p.age)} · Disease chapter</div>
          <h1>${p.title}</h1>
          ${vtabs(p)}
          <p class="sub">${p.subtitle}</p>
          ${heroFig ? `<div class="hero-fig no-print">${heroFig}${nImg > 1 ? `<a class="hero-more" href="#/d/${p.id}/${imgSec.id}">See all ${nImg} images ›</a>` : ""}</div>` : ""}
          <div class="meta"><span class="chip ok">Reviewed ${p.updated}</span><span class="chip">Evidence to ${p.evidenceTo}</span><span class="chip">Next review ${p.review}</span><span class="chip no-print">≈ ${mins} min read</span></div>
          <div class="art-actions">
            <button class="btn primary" id="pdfBtn" type="button"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M12 3v12m0 0-4-4m4 4 4-4M5 21h14"/></svg>Save as PDF</button>
            <button class="btn" id="openAll" type="button">Expand all</button>
            <button class="btn" id="closeAll" type="button">Collapse all</button>
          </div>
          ${rel ? `<div class="related">Related chapters ${rel}</div>` : ""}
        </header>
        <section class="mobile-toc" aria-label="Contents"><h2>Contents</h2><ol>${tocList}</ol></section>
        ${secs.map((s, i) => { const o = foldOpen(p, s.id, i); return `<section id="${s.id}" class="fold-sec${o ? "" : " shut"}" data-title="${esc(s.title)}"><h2><button type="button" class="sec-tg" aria-expanded="${o}" aria-controls="sb-${s.id}"><span class="n">${i + 1}</span><span class="sec-tt">${s.title}</span>${CHEV}</button></h2><div class="sec-body" id="sb-${s.id}"><div class="sec-in">${leads[s.id] ? `<p class="sec-lead">${leads[s.id]}</p>` : ""}${s.html}${nav(i)}</div></div></section>`; }).join("")}
        ${(() => { const meds = [...new Set(usesOf(p).d.map(cardFk).filter(f => f && FL[f]))];
          return meds.length ? `<section class="conn chap-meds no-print" aria-label="Medicines in this chapter"><div class="conn-row"><h3>Medicines in this chapter</h3><div class="conn-pills">${moreCap(meds.map(f => `<a class="cpill" href="#/fdb/${f}">${esc(FL[f].inn || f)}</a>`), 16)}</div></div></section>` : ""; })()}
        <section class="conn no-print" id="seelive" aria-label="See it live" hidden></section>
        <section class="conn no-print" id="seebt" aria-label="Bhutan guideline" hidden></section>
        ${window.CDG_GAME ? `<section class="no-print" id="practise" aria-label="Clinical Quest"></section>` : ""}
        <p class="foot">${p.title} · Clinical Disease Guide · Reviewed ${p.updated}. For qualified health professionals. Verify doses against your current local formulary before prescribing.</p>
      </article></div>`;
    $("#tocHide").onclick = () => { prefs.toc = "closed"; applyPrefs(); };
    $("#tocShow").onclick = () => { prefs.toc = "open"; applyPrefs(); };
    $("#pdfBtn").onclick = () => openPdf(p);
    $("#openAll").onclick = () => { $$("article details").forEach(d => d.open = true); $$("article .fold-sec").forEach(x => setFold(x, true)); foldSave(p); };
    $("#closeAll").onclick = () => { $$("article details").forEach(d => d.open = false); $$("article .fold-sec").forEach(x => setFold(x, false)); foldSave(p); };
    $$("article .sec-tg").forEach(b => b.onclick = () => { const x = b.closest(".fold-sec"); setFold(x, x.classList.contains("shut"), true); foldSave(p); });
    initCalcs();
    { const el = $("#seelive"); ensureLmap().then(m => { const a = m.filter(l => l[3].includes(p.id)); if (!el || !el.isConnected || !a.length) return; el.innerHTML = `<div class="conn-row"><h3>See it live</h3><div class="conn-pills">${a.map(l => `<a class="cpill" href="#/learn/${l[0]}/${l[1]}">${LSECN[l[0]]}: ${esc(l[2])}</a>`).join("")}</div></div>`; el.hidden = false; }); }
    { const el = $("#seebt"); ensureBmap().then(m => { const a = m.filter(t => t[3].includes(p.id)); if (!el || !el.isConnected || !a.length) return; el.innerHTML = `<div class="conn-row"><h3>Bhutan guideline, compared</h3><div class="conn-pills">${a.map(t => `<a class="cpill" href="#/bt/${t[0]}/${t[1]}">${esc(t[2])}</a>`).join("")}</div></div>`; el.hidden = false; }); }
    if (window.CDG_GAME) CDG_GAME.chapterBlock($("#practise"), p);   // patients to treat with this disease
    setupToc(p);
    if (/[?&]pdf=1/.test(location.search)) $$("article details").forEach(d => d.open = true);   // used for automated PDF checks
    spy?.disconnect();
    const links = $$(".toc a"), prog = $("#tocProg");
    spy = new IntersectionObserver(es => {
      es.forEach(e => {
        if (!e.isIntersecting) return;
        links.forEach(a => a.classList.toggle("on", a.dataset.sec === e.target.id));
        markToc(e.target.id);
        const i = secs.findIndex(s => s.id === e.target.id); if (i < 0) return;
        $("#brandSub").textContent = `${i + 1} / ${secs.length} · ${secs[i].title}`;
        if (prog) prog.textContent = `Section ${i + 1} of ${secs.length}`;
        const tn = $("#tocTabN"); if (tn) tn.textContent = `${i + 1}/${secs.length}`;
        const on = $(".toc a.on"), ol = $(".toc ol"); if (on && ol && (on.offsetTop < ol.scrollTop || on.offsetTop > ol.scrollTop + ol.clientHeight - 30)) ol.scrollTop = on.offsetTop - ol.clientHeight / 2;
      });
    }, { rootMargin: "-90px 0px -65% 0px" });
    $$("article section[id]").forEach(s => spy.observe(s));
    if (restoreY != null) restoreScroll(restoreY);
    else if (anchor) setTimeout(() => { const t = document.getElementById(anchor); if (t) { revealEl(t).scrollIntoView({ block: "start" }); if (t.tagName === "DETAILS") t.open = true; } }, 30);
    else jump(0);
  }

  /* ---------- reading progress + focus-mode top bar ---------- */
  const bar = $("#topbar"), progEl = $("#progress");
  let lastY = 0;
  addEventListener("scroll", () => {
    const y = scrollY, h = document.documentElement.scrollHeight - innerHeight;
    progEl.style.width = location.hash.startsWith("#/d/") && h > 0 ? (y / h * 100).toFixed(1) + "%" : "0";
    if (root.dataset.style === "focus" && location.hash.startsWith("#/d/")) bar.classList.toggle("away", y > lastY && y > 200);
    else bar.classList.remove("away");
    lastY = y;
  }, { passive: true });

  /* ---------- reading settings ---------- */
  const DEF = { style: "classic", tint: "auto", font: "textbook", size: 100, width: "medium", spacing: "comfortable", hideBhutan: false, hideImages: false, toc: "open" };
  let prefs = { ...DEF }; try { prefs = { ...DEF, ...JSON.parse(localStorage.getItem("cdg-prefs") || "{}") }; } catch (e) {}
  // Light or dark, from the button in the top bar. It goes back to the light look and the dark look used last (tint + reading theme).
  const modeBtn = $("#modeBtn"), isDark = () => root.dataset.tint === "sepia";
  const PAIR = { classic: "classic", lavender: "midnight", midnight: "lavender", graphite: "classic" };   // the first time: the same look after dark, or before it
  function setDark(on) {
    const rt = CDG_THEME.get(), looks = prefs.looks = { ...prefs.looks, [on ? "light" : "dark"]: [prefs.tint, rt] };
    const [tint, theme] = looks[on ? "dark" : "light"] || ["auto", PAIR[rt] || "graphite"];
    prefs.tint = (CDG_TINT(tint, theme) === "sepia") === on ? tint : on ? "sepia" : "paper";   // "auto" stays "auto" while the device agrees
    CDG_THEME.set(theme);   // saves the theme and calls applyPrefs
  }
  modeBtn.addEventListener("click", () => setDark(!isDark()));
  document.addEventListener("cdg-theme", () => applyPrefs());
  function applyPrefs() {
    root.dataset.tint = CDG_TINT(prefs.tint, CDG_THEME.get());
    const go = "Switch to " + (isDark() ? "light" : "dark") + " mode"; modeBtn.title = go; modeBtn.setAttribute("aria-label", go);
    root.dataset.style = prefs.style; root.dataset.font = prefs.font; root.dataset.width = prefs.width; root.dataset.spacing = prefs.spacing;
    root.style.setProperty("--scale", prefs.size / 100); root.dataset.toc = prefs.toc;
    prefs.hideBhutan ? root.dataset.hideBhutan = "1" : delete root.dataset.hideBhutan;
    prefs.hideImages ? root.dataset.hideImages = "1" : delete root.dataset.hideImages;
    try { localStorage.setItem("cdg-prefs", JSON.stringify(prefs)); } catch (e) {}
  }
  const STYLES = [["classic", "Classic", "Paper cards, serif headings, floating contents"], ["minimal", "Minimal", "Flat and quiet, modern type, no boxes"], ["focus", "Focus", "One calm column, larger text, bar hides as you read"], ["compact", "Compact", "Dense tables and small type for the bedside"]];
  const TINTS = [["auto", "Auto", "linear-gradient(90deg,#F8F6F1 50%,#28231E 50%)"], ["paper", "Paper", "#F8F6F1"], ["white", "White", "#FFFFFF"], ["sage", "Sage", "#EDF2EC"], ["sepia", "Dark", "#28231E"]];
  const seg = (key, opts) => `<div class="seg">${opts.map(([v, l]) => `<button type="button" data-k="${key}" data-v="${v}" aria-pressed="${prefs[key] === v}">${l}</button>`).join("")}</div>`;
  function renderPrefs() {
    $("#prefsBody").innerHTML = `
      <div class="opt"><b>Reading style</b><div class="styles">${STYLES.map(([v, l, d]) => `<button type="button" data-k="style" data-v="${v}" aria-pressed="${prefs.style === v}"><b>${l}</b><small>${d}</small></button>`).join("")}</div></div>
      <div class="opt"><b>Page tint</b><div class="swatches" style="grid-template-columns:repeat(5,1fr)">${TINTS.map(([v, l, c]) => `<button type="button" data-k="tint" data-v="${v}" aria-pressed="${prefs.tint === v}" style="background:var(--panel);color:var(--ink)"><i style="background:${c}"></i>${l}</button>`).join("")}</div></div>
      <div class="opt"><b>Text size</b><div class="range"><span style="font-size:13px">A</span><input type="range" min="85" max="135" step="5" value="${prefs.size}" data-k="size" aria-label="Text size"><span style="font-size:20px">A</span><output>${prefs.size}%</output></div></div>
      <div class="opt"><b>Typeface</b>${seg("font", [["textbook", "Textbook"], ["serif", "All serif"], ["sans", "Modern sans"]])}</div>
      <div class="opt"><b>Contents panel</b>${seg("toc", [["open", "Show"], ["closed", "Hide"]])}</div>
      <div class="opt"><b>Line width</b>${seg("width", [["narrow", "Narrow"], ["medium", "Medium"], ["wide", "Wide"]])}</div>
      <div class="opt"><b>Spacing</b>${seg("spacing", [["compact", "Tight"], ["comfortable", "Comfortable"], ["airy", "Airy"]])}</div>
      <div class="opt"><b>Show</b>
        <label class="toggle">Bhutan notes and labels<input type="checkbox" data-k="hideBhutan" ${prefs.hideBhutan ? "" : "checked"}></label>
        <label class="toggle">Images<input type="checkbox" data-k="hideImages" ${prefs.hideImages ? "" : "checked"}></label></div>
      <button type="button" class="btn reset" data-reset>Reset to default</button>`;
  }
  const prefsWrap = $("#prefsWrap"), aa = $("#aaBtn");
  function openPrefs() { renderPrefs(); prefsWrap.hidden = false; aa.setAttribute("aria-expanded", "true"); }
  function closePrefs() { prefsWrap.hidden = true; aa.setAttribute("aria-expanded", "false"); }
  aa.addEventListener("click", () => prefsWrap.hidden ? openPrefs() : closePrefs());
  prefsWrap.addEventListener("click", e => {
    if (e.target.closest("[data-close-prefs]")) return closePrefs();
    if (e.target.closest("[data-reset]")) { prefs = { ...DEF }; CDG_THEME.reset(); return renderPrefs(); }   // the reading theme too; it calls applyPrefs
    const b = e.target.closest("button[data-k]"); if (!b) return;
    prefs[b.dataset.k] = b.dataset.v; applyPrefs(); renderPrefs();
  });
  prefsWrap.addEventListener("input", e => {
    const t = e.target; if (!t.dataset.k) return;
    if (t.type === "range") { prefs.size = +t.value; t.parentElement.querySelector("output").textContent = t.value + "%"; }
    if (t.type === "checkbox") prefs[t.dataset.k] = !t.checked;
    applyPrefs();
  });
  matchMedia("(prefers-color-scheme: dark)").addEventListener?.("change", () => prefs.tint === "auto" && applyPrefs());
  applyPrefs();

  /* ---------- PDF options ---------- */
  const pdfWrap = $("#pdfWrap");
  const PDFOPT = [["images", "Images", "noImages"], ["flows", "Flowcharts", "noFlows"], ["qbank", "Question bank", "noQ"], ["refs", "References", "noRefs"], ["qc", "Quality-check table", "noQc"]];
  // iPad / iPhone: the print window does not open from a home-screen app, so the app builds the PDF file itself
  const IOS = /iP(hone|ad|od)/.test(navigator.userAgent) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
  let pdfPage = null, pdfFile = null;
  function openPdf(p) {
    pdfPage = p; pdfFile = null;
    $("#pdfBody").innerHTML = `<p style="margin-top:12px">Choose what to include. Every section is opened and laid out on A4 pages.</p>
      ${PDFOPT.map(([id, l]) => `<label class="toggle">${l}<input type="checkbox" data-pdf="${id}" ${id === "qc" ? "" : "checked"}></label>`).join("")}
      ${IOS ? `<div class="tips"><b>On iPad and iPhone</b> the PDF is made here in the app (about 5–20 seconds), then you can save it to Files, AirDrop it or open it in Books.</div>
      <button type="button" class="btn primary reset" data-make-pdf>Make PDF</button>`
      : `<div class="tips"><b>In the print window</b><ol><li>Destination: <b>Save as PDF</b></li><li>More settings → <b>untick “Headers and footers”</b></li><li><b>Tick “Background graphics”</b> so coloured boxes keep their tint</li></ol></div>
      <button type="button" class="btn primary reset" data-go-pdf>Open print window</button>
      <button type="button" class="btn reset" data-make-pdf style="margin-top:8px">Or download a PDF file</button>`}
      <div class="pdfout" hidden><div class="pdfprog"><i></i></div><p class="pdfmsg" aria-live="polite"></p></div>`;
    pdfWrap.hidden = false;
  }
  const PDF_LIBS = ["js/vendor/pdfmake.min.js", "js/vendor/vfs_fonts.js", "js/vendor/html-to-pdfmake.js", "js/pdf-make.js"];
  async function makePdf() {
    const p = pdfPage, art = $("article", view); if (!p || !art) return;
    const out = $(".pdfout", pdfWrap), bar = $(".pdfprog i", pdfWrap), msg = $(".pdfmsg", pdfWrap);
    const prog = (n, t) => { bar.style.width = n + "%"; msg.textContent = t; };
    out.hidden = false; $$("[data-make-pdf],[data-go-pdf]", pdfWrap).forEach(b => b.disabled = true);
    const skip = {}; $$("[data-pdf]", pdfWrap).forEach(c => { skip[c.dataset.pdf === "qbank" ? "qbank" : c.dataset.pdf] = !c.checked; });
    try {
      prog(2, "Loading the PDF maker…");
      await loadAll(PDF_LIBS.map(withV));
      const blob = await CDG_PDF.build(art, { title: p.title, sub: p.subtitle, meta: `${p.age} · Reviewed ${p.updated} · Evidence to ${p.evidenceTo} · Next review ${p.review}`, skip }, prog);
      const name = p.title.replace(/[—–]/g, "-").replace(/[^\w\s()-]+/g, "").replace(/\s+/g, " ").trim().slice(0, 80) + ".pdf";
      pdfFile = new File([blob], name, { type: "application/pdf" });
      const url = URL.createObjectURL(pdfFile), kb = Math.round(blob.size / 1024);
      const canShare = navigator.canShare && navigator.canShare({ files: [pdfFile] });
      out.innerHTML = `<p class="pdfmsg"><b>PDF ready</b> · ${esc(name)} · ${kb > 1024 ? (kb / 1024).toFixed(1) + " MB" : kb + " KB"}</p>
        ${canShare ? `<button type="button" class="btn primary reset" data-share-pdf>Save or share PDF…</button>` : ""}
        <a class="btn ${canShare ? "" : "primary "}reset" href="${url}" download="${esc(name)}" target="_blank" rel="noopener" style="margin-top:8px;text-align:center">${canShare ? "Open PDF" : "Download PDF"}</a>`;
    } catch (err) {
      console.warn(err);
      msg.textContent = "The PDF could not be made (" + (err && err.message || "error") + "). Check your connection once so the PDF maker can be saved, then try again.";
      $$("[data-make-pdf],[data-go-pdf]", pdfWrap).forEach(b => b.disabled = false);
    }
  }
  pdfWrap.addEventListener("click", e => {
    if (e.target.closest("[data-close-pdf]")) { pdfWrap.hidden = true; return; }
    if (e.target.closest("[data-make-pdf]")) { makePdf(); return; }
    if (e.target.closest("[data-share-pdf]") && pdfFile) { navigator.share({ files: [pdfFile], title: pdfFile.name }).catch(() => {}); return; }
    if (!e.target.closest("[data-go-pdf]")) return;
    const map = { images: "printNoImages", flows: "printNoFlows", qbank: "printNoQ", refs: "printNoRefs", qc: "printNoQc" };
    $$("[data-pdf]", pdfWrap).forEach(c => { c.checked ? delete root.dataset[map[c.dataset.pdf]] : root.dataset[map[c.dataset.pdf]] = "1"; });
    pdfWrap.hidden = true;
    wasOpen = $$("article details").map(d => d.open);
    $$("article details").forEach(d => d.open = true);   // open everything first, in every browser
    setTimeout(() => window.print(), 150);
  });
  addEventListener("afterprint", () => Object.keys(root.dataset).filter(k => k.startsWith("print")).forEach(k => delete root.dataset[k]));

  /* ---------- image viewer ---------- */
  const lb = $("#lightbox"), lbImg = $("#lbImg"), lbCap = $("#lbCap");
  function openLb(pic) {
    lbImg.src = pic.dataset.full; lbImg.alt = pic.dataset.cap;
    lbCap.innerHTML = `${esc(pic.dataset.cap)}${pic.dataset.page ? ` · <a href="${pic.dataset.page}" target="_blank" rel="noopener">Original and licence</a>` : ""}`;
    lb.hidden = false; document.body.style.overflow = "hidden";
  }
  const closeLb = () => { lb.hidden = true; lbImg.removeAttribute("src"); document.body.style.overflow = ""; };
  document.addEventListener("click", e => { const pic = e.target.closest("figure.img .pic"); if (pic) openLb(pic); });
  document.addEventListener("keydown", e => { const pic = e.target.closest?.("figure.img .pic"); if (pic && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); openLb(pic); } });
  lb.addEventListener("click", e => { if (e.target === lb || e.target.closest("[data-close-lb]") || e.target === lbImg) closeLb(); });

  /* ---------- keyboard: / search · [ ] previous / next section · Esc closes ---------- */
  document.addEventListener("keydown", e => {
    if (e.key === "Escape") { closePrefs(); pdfWrap.hidden = true; if (!lb.hidden) closeLb(); }
    if (/input|select|textarea/i.test(e.target.tagName) || e.metaKey || e.ctrlKey || e.altKey) return;
    if (e.key === "/") { e.preventDefault(); qEl.focus(); }
    if ((e.key === "]" || e.key === "[") && location.hash.startsWith("#/d/")) {
      const on = $(".toc a.on") || $(".toc a"); if (!on) return;
      const li = on.parentElement[e.key === "]" ? "nextElementSibling" : "previousElementSibling"];
      li?.querySelector("a")?.click();
    }
  });

  /* expand everything for the PDF, then restore */
  let wasOpen = [];
  addEventListener("beforeprint", () => { if (!$$("article details").every(d => d.open)) wasOpen = $$("article details").map(d => d.open); $$("article details").forEach(d => d.open = true); });
  addEventListener("afterprint", () => { $$("article details").forEach((d, i) => d.open = wasOpen[i] ?? false); });

  /* ---------- Drug library (Bhutan formulary + NEML 2025) ---------- */
  let FORM = [], FORM_BY = {};   // js/formulary.js arrives with the core files
  const syncForm = () => { if (FORM.length || !window.FORMULARY) return; FORM = window.FORMULARY; FORM_BY = Object.fromEntries(FORM.map(d => [d.k, d])); };
  syncForm();
  const LEVELS = ["NRH", "RRH", "DH", "PHC"];
  const normName = s => String(s || "").toLowerCase().replace(/\(.*?\)/g, "").replace(/[^a-z ]/g, " ").trim().split(/\s+/)[0];
  function formFor(cardName) {   // match a chapter drug card to its formulary monograph
    syncForm();
    const n = normName(cardName); if (!n || n.length < 4) return null;
    return FORM.find(d => normName(d.n) === n) || FORM.find(d => d.n.toLowerCase().startsWith(n)) || null;
  }
  const title = s => String(s).toLowerCase().replace(/(^|[\s\-(/])([a-z])/g, (m, a, b) => a + b.toUpperCase());
  let libState = { q: "", lv: "" };
  function drugList(typing) {
    syncForm();
    document.title = "Drug library · Clinical Disease Guide";
    const q = libState.q.toLowerCase(), lv = libState.lv;
    const find = s => FORM.filter(d => (!s || (d._hay || (d._hay = (h => h + " " + nrm(h))((d.n + " " + d.g + " " + d.sub + " " + (d.f25 || []).map(x => x.i).join(" ")).toLowerCase()))).includes(s)) && (!lv || (d.lv || []).includes(lv)));
    let hits = find(q.trim()), fixed = ""; if (!hits.length && q.trim().length > 3) { const f = nearName(q, FORM.map(d => d.n + " " + d.sub)); if (f && (hits = find(f)).length) fixed = f; }
    const groups = {}; hits.forEach(d => (groups[d.sec || "Other"] = groups[d.sec || "Other"] || []).push(d));
    const secs = Object.keys(groups).sort((a, b) => (parseInt(a) || 99) - (parseInt(b) || 99));
    const out = () => `${fixNote(fixed)}<p class="lib-count">${hits.length} medicine${hits.length === 1 ? "" : "s"}</p>
      ${secs.map(s => `<section class="lib-sec"><h2>${esc(title(s.replace(/^\d+\.\s*/, "")))}</h2><div class="lib-grid">${groups[s].sort((a, b) => a.n.localeCompare(b.n)).map(d => `<a class="lib-item" href="#/drug/${encodeURIComponent(d.k)}"><b>${esc(title(d.n))}</b><small>${esc((d.g || "").replace(/\.$/, ""))}</small><span class="lvs">${LEVELS.map(l => `<i class="${(d.lv || []).includes(l) ? "on" : ""}">${l}</i>`).join("")}</span></a>`).join("")}</div></section>`).join("") || `<div class="note">No medicine matches “${esc(libState.q)}”.</div>`}`;
    if (typing && $("#libOut")) { $("#libOut").innerHTML = out(); return; }   // only the list changes while typing: the box and the keyboard stay as they are
    view.innerHTML = `<div class="wrap lib">
      <div class="crumb"><a href="#/">Home</a> › Drug library</div>
      <div class="hero lib-hero"><h1>Drug library</h1><p>${FORM.length} medicines from Bhutan's National Essential Medicines Formulary, with the facility levels from the NEML 2025. Tap a medicine for its full monograph.</p>
        <div class="lib-tools"><input id="libQ" type="search" placeholder="Search a medicine, class or use…" value="${esc(libState.q)}" aria-label="Search the drug library">
        <div class="seg lib-lv">${["", ...LEVELS].map(l => `<button type="button" data-lv="${l}" aria-pressed="${lv === l}">${l || "All levels"}</button>`).join("")}</div></div></div>
      <div id="libOut">${out()}</div>
      <p class="foot">Source: Bhutan National Essential Medicines Formulary 2022 and National Essential Medicines List 2025, as held in the Bhutan Clinical Reference app. Always check the current formulary.</p></div>`;
    const qi = $("#libQ");
    qi.addEventListener("input", () => { libState.q = qi.value; drugList(true); });
    $$(".lib-lv button").forEach(b => b.onclick = () => { libState.lv = b.dataset.lv; drugList(); });
  }
  function drugPage(k) {
    syncForm();
    const d = FORM_BY[decodeURIComponent(k)]; if (!d) return drugList();
    document.title = title(d.n) + " · Drug library";
    const card = Object.entries(GUIDE.drugs).find(([, c]) => formFor(c.name) === d);
    const chapters = card ? PAGES.filter(p => usesOf(p).d.includes(card[0])) : [];
    view.innerHTML = `<div class="wrap lib"><div class="crumb"><a href="#/">Home</a> › <a href="#/drugs">Drug library</a> › ${esc(title(d.n))}</div>
      <article class="mono">
        <header class="art-head"><div class="eyebrow">${esc(title((d.sub || d.sec || "").replace(/^[\d.]+\s*/, "")))}</div><h1>${esc(title(d.n))}</h1><p class="sub">${esc(d.g || "")}</p>
          <div class="meta">${LEVELS.map(l => `<span class="chip ${(d.lv || []).includes(l) ? "ok" : ""}">${l}${(d.lv || []).includes(l) ? " ✓" : " —"}</span>`).join("")}</div>
          ${card || chapters.length ? `<div class="art-actions">${card ? `<a class="btn primary" href="#" data-drug="${card[0]}">Open the clinical drug card</a>` : ""}${chapters.map(p => `<a class="btn" href="#/d/${p.id}">${esc(p.title)}</a>`).join("")}</div>` : ""}
        </header>
        ${d.moa ? `<section><h2>How it works</h2><p>${esc(d.moa)}</p></section>` : ""}
        ${(d.f25 || []).length ? `<section><h2>Products on the NEML 2025</h2>${tbl(["Product", "Class", "Supplied to"], d.f25.map(x => [esc(x.i), ({ V: "Vital", E: "Essential", N: "Non-essential" })[x.v] || esc(x.v || ""), esc(x.l || "") + (x.r ? `<br><small>${esc(x.r)}</small>` : "")]))}</section>` : ""}
        <section><h2>Formulary monograph</h2>${(d.f || []).map(([h, b]) => `<h3>${esc(h)}</h3><p>${esc(b)}</p>`).join("")}</section>
        ${(d.ch || []).length ? `<section><h2>NEML changes</h2>${d.ch.map(([h, b]) => `<p><b>${esc(h)}.</b> ${esc(b)}</p>`).join("")}</section>` : ""}
        <p class="foot">Bhutan National Essential Medicines Formulary 2022 and NEML 2025. Formulary pregnancy letters (A–X) are older FDA categories; read the chapter drug cards for current pregnancy advice.</p>
      </article></div>`;
  }

  /* ---------- Drug monograph database (A–Z, worldwide master list; monographs per Build Prompt v2) ---------- */
  const FDB = window.FDB, FIDX = window.FDB_INDEX || { letters: {}, total: 0 };
  const TAGS = { "CDC": "who", "FDA": "fda", "WHO-EML": "who", "WHO-GL": "who", "NLM": "nlm", "BT-STG": "bt", "BT-NEML": "bt", "NEP": "nep", "UNVERIFIED-KNOWLEDGE": "unv" };
  const tagged = s => esc(s).replace(/\[([A-Z-]+)\]/g, (m, t) => TAGS[t] ? `<span class="ftag ft-${TAGS[t]}">${t === "UNVERIFIED-KNOWLEDGE" ? "UNVERIFIED" : t}</span>` : m)
    .replace(/⚠ DISCREPANCY/g, `<mark class="fdisc">⚠ DISCREPANCY</mark>`);
  const fdbSlug = s => String(s || "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  // index row → written monograph: exact key or INN first, then the slug of the index name or of its US name (e.g. "thiamine (vit b1)" → thiamine, "acetylsalicylic acid" US "aspirin" → aspirin)
  const FDB_ALIAS = { "thyrotropin": "thyrotropin-alfa", "senna glycosides": "senna", "glucose": "dextrose", "vasopressin (argipressin)": "vasopressin", "tiotropium bromide": "tiotropium", "nitroprusside": "sodium-nitroprusside", "polystyrene sulfonate": "calcium-polystyrene-sulfonate", "4-aminosalicylic acid": "para-aminosalicylic-acid", "rocuronium bromide": "rocuronium", "thiamazole": "methimazole", "benzatropine": "benztropine", "etynodiol": "ethynodiol-ethinylestradiol", "sodium aminosalicylate": "para-aminosalicylic-acid", "potassium clorazepate": "clorazepate", "orphenadrine (chloride)": "orphenadrine", "retinol (vit a)": "retinol" };
  // name → the first medicine in the list whose key or INN is that name (made once, made again when the list changes)
  let FKM = null;
  const fkMap = () => { if (FKM && FKM.v === flV) return FKM.m; const m = new Map(); for (const k of Object.keys(FL)) { const i = (FL[k].inn || "").toLowerCase(); if (!m.has(k)) m.set(k, k); if (!m.has(i)) m.set(i, k); } FKM = { v: flV, m }; return m; };
  const fdbKey = (n, us) => (FDB_ALIAS[n] && FL[FDB_ALIAS[n]] ? FDB_ALIAS[n] : undefined) || fkMap().get(n) || (FL[fdbSlug(n)] ? fdbSlug(n) : (us && FL[fdbSlug(us)] ? fdbSlug(us) : undefined));
  let fdbLetter = "A", fdbQ = "";
  // Row → monograph key, cached (fdbKey scans every record). Rows added below carry their key in r.k.
  let FDB_KC = new WeakMap();
  const rk = r => { if (r.k) return r.k; if (!FDB_KC.has(r)) FDB_KC.set(r, fdbKey(r[0], r[3]) || ""); return FDB_KC.get(r) || undefined; };
  // Monographs with no row in the WHO/NLM master list (combinations, vaccines, fluids, eye/topical forms, ispaghula…):
  // added to their letter and to search, so every written monograph can be found from the A–Z.
  let FDB_EXTRA = null;
  const fdbExtra = () => { if (FDB_EXTRA) return FDB_EXTRA;
    const linked = new Set(Object.values(FIDX.letters).flat().map(rk).filter(Boolean));
    FDB_EXTRA = Object.keys(FL).filter(k => !linked.has(k)).map(k => { const r = [String(FL[k].inn || k), String(FL[k].atc || ""), "", ""]; r.k = k; const c = r[0].charAt(0).toUpperCase(); r.l = /[A-Z]/.test(c) ? c : "#"; return r; });
    return FDB_EXTRA; };
  function resetFdbCache() { FDB_EXTRA = null; FDB_KC = new WeakMap(); FDB_DONE = null; FDB_SHOWN = null; }
  // index rows (WHO ATC master list) that have a written monograph — the honest "written" count; extra pages (combinations, brands, forms) are counted apart
  let FDB_DONE = null;
  function fdbDoneCount() { const n = Object.keys(FL).length; if (FDB_DONE && FDB_DONE.n === n) return FDB_DONE.v; const v = Object.values(FIDX.letters).flat().filter(rk).length; FDB_DONE = { n, v }; return v; }
  // Owner decision 14 Dec 2026: master-list rows with no written monograph (rarely used, not used or available in Bhutan/South Asia) are excluded — the A–Z lists written drugs only
  let FDB_SHOWN = null;
  const fdbShown = () => { const n = Object.keys(FL).length; if (FDB_SHOWN && FDB_SHOWN.n === n) return FDB_SHOWN.letters; const letters = {}; for (const l of Object.keys(FIDX.letters)) letters[l] = FIDX.letters[l].filter(rk); FDB_SHOWN = { n, letters }; return letters; };
  const fdbShownCount = () => fdbDoneCount() + fdbExtra().length;
  // chapter drug card (GUIDE.drugs id) → drug monograph key, by the same rule as the drug sheet's "Full drug monograph" button
  const CFK = new Map();
  const cardFk = id => { if (CFK.has(id)) return CFK.get(id); const d = window.GUIDE && GUIDE.drugs && GUIDE.drugs[id]; if (!d) return undefined;
    const base = String(d.name).toLowerCase().replace(/\(.*?\)/g, "").trim(), w1 = base.split(/[\s,\/]+/)[0];
    const k = fdbKey(base) || (/^(sodium|potassium|calcium|magnesium|vitamin|iron|zinc|human|normal|oral|iv|low|high)$/.test(w1) ? undefined : fdbKey(w1));
    CFK.set(id, k); return k; };
  // monograph key → disease chapters whose drug cards point to it
  let FK2CH = null;
  const chaptersFor = k => { if (!FK2CH || FK2CH.n !== PAGES.length) { const m = new Map();
      PAGES.forEach(p => usesOf(p).d.forEach(id => { const f = cardFk(id); if (!f) return; if (!m.has(f)) m.set(f, []); const a = m.get(f); if (!a.includes(p)) a.push(p); }));
      FK2CH = { n: PAGES.length, m }; }
    return FK2CH.m.get(k) || []; };
  // related monographs: the ones a monograph names, then others in the same ATC chemical subgroup (first 5 characters)
  const relatedFor = (id, d) => { const out = (d.linked || []).filter(x => typeof x === "string" && FL[x] && x !== id);
    const a5 = String(d.atc || "").trim().slice(0, 5);
    if (a5.length === 5) Object.keys(FL).forEach(k => { if (out.length < 14 && k !== id && !out.includes(k) && String(FL[k].atc || "").split(/[\s;,]+/).some(c => c.startsWith(a5))) out.push(k); });
    return out.slice(0, 14); };
  // long pill lists show the first few, the rest behind a "+N more" button (wired once, below)
  const moreCap = (pills, n = 12) => pills.length <= n + 2 ? pills.join("") : pills.slice(0, n).join("") + `<span class="conn-rest" hidden>${pills.slice(n).join("")}</span><button type="button" class="cpill conn-more">+${pills.length - n} more</button>`;
  document.addEventListener("click", e => { const b = e.target.closest(".conn-more"); if (!b) return; const r = b.previousElementSibling; if (r) r.hidden = false; b.remove(); });
  const fdbLetterRows = l => (fdbShown()[l] || []).concat(fdbExtra().filter(r => r.l === l)).sort((a, b) => a[0].localeCompare(b[0]));
  // search text: master-list name, US name, ATC, plus the monograph's own name (e.g. "hyoscine butylbromide" finds butylscopolamine)
  const fdbHay = r => { const k = rk(r); return (r[0] + " " + (r[3] || "") + " " + r[1] + " " + (k ? FL[k].inn || "" : "")).toLowerCase(); };
  function fdbIndex(typing) {
    document.title = "Drugs A–Z · Clinical Disease Guide";
    const letters = Object.keys(fdbShown()).filter(l => l !== "#" && fdbLetterRows(l).length).sort();
    const doneAll = Object.keys(FL).length, q = fdbQ.toLowerCase().trim();
    const rid = r => (rk(r) || "") + "|" + r[0], all = Object.values(fdbShown()).flat().concat(fdbExtra());
    const pinIds = q ? [] : (layGet()["fdb-pin"] || []), pinned = pinIds.map(k => all.find(r => rid(r) === k)).filter(Boolean);
    const find = s => all.filter(r => fdbHay(r).includes(s) || (r._nr || (r._nr = nrm(r[0]))).includes(nrm(s) || s)).map((r, i) => [nameRank(r[0], s), i, r]).sort((a, b) => a[0] - b[0] || a[1] - b[1]).map(x => x[2]);
    let fixed = "", found = q ? find(q) : []; if (q.length > 3 && !found.length) { const f = nearName(q, all.map(r => r[0] + " " + (r[3] || ""))); if (f && (found = find(f)).length) fixed = f; }
    const rows = q ? found : ordered(fdbLetterRows(fdbLetter).filter(r => !pinIds.includes(rid(r))), "fdb-" + fdbLetter, rid);
    const homeOf = r => { const c = (r.l || r[0].charAt(0)).toUpperCase(); return "fdb-" + (/[A-Z]/.test(c) ? c : "#"); };
    const rowHtml = r => { const k = rk(r), at = `data-id="${esc(rid(r))}" data-home="${homeOf(r)}"`;
        return k ? `<a class="fdb-row done" ${at} href="#/fdb/${k}">${GRIP}<b>${esc(r.k ? r[0] : title(r[0]))}</b><small>${esc(r[1])}${r[3] ? " · US: " + esc(r[3]) : ""}</small><span class="fdb-ok" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg></span></a>`
          : `<div class="fdb-row" ${at}><b>${esc(title(r[0]))}</b><small>${esc(r[1])}</small></div>`; };
    const out = () => `${fixNote(fixed)}${q ? "" : `<section class="pin-sec${pinned.length ? "" : " empty"}"><h2>Pinned<small>Drag a medicine here to keep it at the top</small></h2><div class="fdb-list" data-lay="fdb-pin" data-pin>${pinned.map(rowHtml).join("")}</div></section>`}
      <p class="lib-count">${q ? `${rows.length} match${rows.length === 1 ? "" : "es"}` : `${fdbLetter} · ${rows.length} medicine${rows.length === 1 ? "" : "s"}`}</p>
      <div class="fdb-list"${q ? "" : ` data-lay="fdb-${fdbLetter}"`}>${rows.slice(0, 600).map(rowHtml).join("") || `<div class="note">No drug matches “${esc(fdbQ)}”.</div>`}</div>`;
    const settle = () => { $("#arrBtn").hidden = !!q; if (q) { if (arranging) setArrange(false); $("#arrBar").hidden = true; } else arrangeInit(listReset("fdb-", fdbIndex)); };
    if (typing && $("#fdbOut")) { $("#fdbOut").innerHTML = out(); $$(".fdb-az button").forEach(b => b.setAttribute("aria-pressed", String(!q && b.dataset.l === fdbLetter))); settle(); return; }
    view.innerHTML = `<div class="wrap lib fdb lay-list">
      <div class="crumb"><a href="#/">Home</a> › Drugs A–Z</div>
      <div class="hero lib-hero"><div class="lib-top"><h1>Drugs A–Z</h1>${ARR_BTN()}</div>
        <p><b>${fdbShownCount().toLocaleString()}</b> medicines</p>
        <div class="lib-tools"><input id="fdbQ" type="search" placeholder="Search any drug, US name or ATC code…" value="${esc(fdbQ)}" aria-label="Search the drug database"></div>
        <div class="fdb-az" role="tablist">${letters.map(l => { const n = fdbLetterRows(l).filter(rk).length;
          return `<button type="button" data-l="${l}" aria-pressed="${!q && l === fdbLetter}">${l}${n ? `<i>${n}</i>` : ""}</button>`; }).join("")}</div></div>
      <div id="fdbOut">${out()}</div>
      <p class="foot">Master list: WHO ATC classification via NLM RxClass${FIDX.built ? ", " + esc(FIDX.built) : ""}.</p></div>`;
    const qi = $("#fdbQ"); qi.addEventListener("input", () => { fdbQ = qi.value; fdbIndex(true); });
    $$(".fdb-az button").forEach(b => b.onclick = () => { fdbLetter = b.dataset.l; fdbQ = ""; fdbIndex(); });
    view.insertAdjacentHTML("beforeend", ARR_BAR("Drag ⠿ to pin or reorder"));
    settle();
  }
  const { fnum, compute: fdbCompute, volume: fdbVolume, infusion: fdbInfusion } = window.FDBCalc;   // engine: js/fdb-calc.js (tested by _work/tools/fdb-calc-test.js)
  /* ----- patient bar: one entry doses every drug in the app (stored on this device only) ----- */
  const PT_KEY = "cdg-patient";
  // numeric fields are coerced on load, so a stored string ("8") can never be concatenated into an age or weight ("8"*12+"0" = "960")
  const PT_NUM = ["ay", "am", "wt", "ht", "cr", "crclM"];
  const ptGet = () => { try { const p = JSON.parse(localStorage.getItem(PT_KEY) || "null"); if (!p) return null;
    PT_NUM.forEach(k => { if (k in p) { const n = parseFloat(p[k]); if (isFinite(n)) p[k] = n; else delete p[k]; } }); return p; } catch (e) { return null; } };
  const ptSet = p => { try { p ? localStorage.setItem(PT_KEY, JSON.stringify(p)) : localStorage.removeItem(PT_KEY); } catch (e) {} ptLabel(); };
  const ptAgeM = p => p && p.ay != null ? p.ay * 12 + (p.am || 0) : null;
  // Effective patient: adds the kidney value used for dosing (measured CrCl if entered, else the creatinine estimate).
  function ptFull(p) {
    if (!p) return null;
    const q = { ...p, ageM: ptAgeM(p) }, k = window.FDBCalc.kidney(q);
    q.kid = k;
    if (p.crclM != null) { q.crcl = p.crclM; q.crclSrc = "measured"; }
    else if (k && !k.err) { q.crcl = Math.round(k.value * 10) / 10; q.crclSrc = k.method; }
    else q.crcl = null;
    return q;
  }
  const ptText = p => { if (!p || p.wt == null) return ""; const m = ptAgeM(p); const age = m == null ? "" : m < 24 ? `${m} mo` : `${Math.floor(m / 12)} y`; const f = ptFull(p); return [age, p.wt + " kg", f && f.crcl != null ? "CrCl " + fnum(f.crcl) : ""].filter(Boolean).join(" · "); };
  function ptLabel() { const l = document.getElementById("ptLbl"), b = document.getElementById("ptBtn"); if (!l) return; const t = ptText(ptGet()); l.textContent = t || "Patient"; b.classList.toggle("on", !!t); }
  // Expected weight for age (APLS formulae) — used only to warn about a possible tenfold or unit error.
  const expWt = m => m == null ? null : m < 12 ? 3.5 + 0.5 * m : m < 72 ? 2 * (m / 12) + 8 : m < 156 ? 3 * (m / 12) + 7 : null;
  function ptCheck(p) { const m = ptAgeM(p), e = expWt(m); if (!e || !p.wt) return ""; const r = p.wt / e; return r > 2.2 || r < 0.45 ? `Weight ${p.wt} kg is unusual for age ${m < 24 ? m + " months" : Math.floor(m / 12) + " years"} (expected about ${fnum(e)} kg). Check for a decimal or unit error.` : ""; }
  function ptPanel() {
    let w = document.getElementById("ptWrap");
    if (!w) {
      w = document.createElement("div"); w.className = "panel-wrap"; w.id = "ptWrap"; w.hidden = true;
      const fld = (k, unit, ph, label, mode = "decimal") => `<label class="pfld"><span class="pfld-l">${label}</span><span class="pfld-box"><input type="number" inputmode="${mode}" min="0" step="any" data-p="${k}" placeholder="${ph}" aria-label="${label} (${unit})"><i>${unit}</i></span></label>`;
      w.innerHTML = `<div class="panel-backdrop" data-close-pt></div>
      <section class="panel pt2" role="dialog" aria-modal="true" aria-labelledby="ptTitle">
        <header class="pt2-head"><div><h2 id="ptTitle">Patient</h2><p>Every drug page doses for this patient. Saved on this device only.</p></div><button type="button" class="x" data-close-pt aria-label="Close">×</button></header>
        <div class="pt2-sum" aria-live="polite"></div>
        <div class="pt2-body">
          <fieldset class="pgrp"><legend>Age</legend><div class="prow">${fld("ay", "years", "0", "Years", "numeric")}${fld("am", "months", "0", "Months", "numeric")}</div></fieldset>
          <fieldset class="pgrp"><legend>Body</legend><div class="prow">${fld("wt", "kg", "e.g. 18.5", "Weight")}${fld("ht", "cm", "optional", "Height")}</div></fieldset>
          <fieldset class="pgrp"><legend>Sex</legend><div class="pseg" role="radiogroup" aria-label="Sex"><button type="button" role="radio" data-sex="m">Male</button><button type="button" role="radio" data-sex="f">Female</button></div></fieldset>
          <fieldset class="pgrp"><legend>Kidney function <small>optional</small></legend>
            <div class="prow prow-cr">${fld("cr", "", "e.g. 90", "Serum creatinine")}<div class="pseg pseg-u" role="radiogroup" aria-label="Creatinine unit"><button type="button" role="radio" data-cru="umol">µmol/L</button><button type="button" role="radio" data-cru="mg">mg/dL</button></div></div>
            <p class="pkid" aria-live="polite"></p>
            <div class="prow">${fld("crclM", "mL/min", "optional", "Or measured CrCl")}</div>
          </fieldset>
          <p class="pt-warn" hidden></p>
        </div>
        <footer class="pt2-foot"><button type="button" class="linkbtn" data-pt-clear>Clear patient</button><button type="button" class="btn primary" data-close-pt>Done</button></footer>
      </section>`;
      document.body.appendChild(w);
      const state = () => { const o = {}; w.querySelectorAll("input[data-p]").forEach(e => { const v = e.value.trim(); if (v !== "") o[e.dataset.p] = parseFloat(v); });
        const sx = w.querySelector("[data-sex][aria-checked='true']"); if (sx) o.sex = sx.dataset.sex;
        o.cru = (w.querySelector("[data-cru][aria-checked='true']") || {}).dataset?.cru || "umol"; return Object.keys(o).some(k => k !== "cru") ? o : null; };
      const paint = p => {
        const f = ptFull(p || {}), sum = w.querySelector(".pt2-sum"), m = f ? f.ageM : null;
        const chips = [];
        if (m != null) chips.push(["Age", m < 24 ? `${m} months` : `${Math.floor(m / 12)} y${m % 12 ? " " + (m % 12) + " mo" : ""}`]);
        if (p && p.wt != null) chips.push(["Weight", fnum(p.wt) + " kg"]);
        if (p && p.ht != null) chips.push(["Height", fnum(p.ht) + " cm"]);
        const B = window.FDBCalc.bsa(f || {}); if (B) chips.push(["BSA", fnum(B) + " m²"]);
        const I = window.FDBCalc.ibw(f || {}); if (I) chips.push(["Ideal wt", fnum(I) + " kg"]);
        if (f && f.crcl != null) chips.push([f.crclSrc === "measured" ? "CrCl (measured)" : "Kidney", fnum(f.crcl) + " " + (f.crclSrc === "measured" ? "mL/min" : f.kid.unit)]);
        sum.innerHTML = chips.length ? chips.map(([a, b]) => `<span><small>${a}</small><b>${esc(b)}</b></span>`).join("") : `<span class="empty">Enter age and weight to start.</span>`;
        const kid = w.querySelector(".pkid"), k = f && f.kid;
        kid.className = "pkid" + (k && k.err ? " bad" : "");
        kid.textContent = !k ? "Enter creatinine to estimate kidney function automatically." : k.err ? k.err : `Estimated ${fnum(k.value)} ${k.unit} (${k.method}).${p && p.crclM != null ? " Measured CrCl entered below is used instead." : ""}`;
        const wn = w.querySelector(".pt-warn"), t = p && p.wt ? ptCheck(p) : ""; wn.hidden = !t; wn.textContent = t;
      };
      const upd = () => { const p = state(); ptSet(p); paint(p); if (location.hash.startsWith("#/fdb/")) route(); };
      w.querySelectorAll("input[data-p]").forEach(e => e.addEventListener("input", upd));
      w.addEventListener("click", e => {
        const s = e.target.closest("[data-sex]"); if (s) { w.querySelectorAll("[data-sex]").forEach(x => x.setAttribute("aria-checked", x === s && x.getAttribute("aria-checked") !== "true")); upd(); }
        const u = e.target.closest("[data-cru]"); if (u) { w.querySelectorAll("[data-cru]").forEach(x => x.setAttribute("aria-checked", x === u)); upd(); }
        if (e.target.closest("[data-close-pt]")) { w.hidden = true; $("#ptBtn").setAttribute("aria-expanded", "false"); }
        if (e.target.closest("[data-pt-clear]")) { w.querySelectorAll("input[data-p]").forEach(x => x.value = ""); w.querySelectorAll("[data-sex]").forEach(x => x.setAttribute("aria-checked", "false")); upd(); }
      });
      w.addEventListener("keydown", e => { if (e.key === "Escape") { w.hidden = true; $("#ptBtn").setAttribute("aria-expanded", "false"); } });
      w._paint = paint;
    }
    const p = ptGet() || {};
    w.querySelectorAll("input[data-p]").forEach(e => e.value = p[e.dataset.p] ?? "");
    w.querySelectorAll("[data-sex]").forEach(x => x.setAttribute("aria-checked", p.sex === x.dataset.sex));
    w.querySelectorAll("[data-cru]").forEach(x => x.setAttribute("aria-checked", (p.cru || "umol") === x.dataset.cru));
    w._paint(ptGet());
    w.hidden = false; $("#ptBtn").setAttribute("aria-expanded", "true"); setTimeout(() => w.querySelector(p.wt == null ? '[data-p="ay"]' : '[data-p="wt"]').focus(), 30);
  }
  { const b = document.getElementById("ptBtn"); if (b) b.addEventListener("click", ptPanel); ptLabel(); }

  /* ----- clean text for reading: the database keeps every source tag; the page shows plain sentences ----- */
  const EDITOR = (() => { try { return /[?&]editor\b/.test(location.search) || localStorage.getItem("cdg-editor") === "1"; } catch (e) { return false; } })();
  const clean = s => esc(String(s || ""))
    .replace(/\s*\[UNVERIFIED-KNOWLEDGE\]/g, `<sup class="unv" title="Not yet checked against a primary source">†</sup>`)
    .replace(/\s*\[(FDA|WHO-EML|WHO-GL|NLM|CDC|ISMP|PubChem|NEP|UK-SmPC|EMA|IN-UIP|IN-NRCP|AAP|BT-[A-Z]+)\](\s*\[(FDA|WHO-EML|WHO-GL|NLM|CDC|ISMP|PubChem|NEP|UK-SmPC|EMA|IN-UIP|IN-NRCP|AAP|BT-[A-Z]+)\])*/g, "")
    .replace(/Not established in primary source\.?/g, "Not established.")
    .replace(/⚠ DISCREPANCY:?\s*/g, `<span class="diff">Note:</span> `);
  // interval in words: 8 → "every 8 h", 24 → "once daily", 168 → "once weekly", 672 → "every 4 weeks"
  const every = h => !h ? "" : h === 24 ? "once daily" : h === 56 ? "three times a week" : h === 84 ? "twice a week" : h === 168 ? "once weekly" : h % 168 === 0 ? `every ${h / 168} weeks` : h % 24 === 0 ? `every ${h / 24} days` : `every ${h} h`;
  const yourDose = (d, ids, p) => {
    if (!ids || !ids.length) return "";
    if (!p || p.wt == null) return `<div class="yd none"><button type="button" class="linkbtn" data-open-pt>Set patient</button> to see the dose for your patient.</div>`;
    // band rows (weight or age) that do not fit this patient are hidden once another row in the group fits
    const outBand = e => /^For (weight|age) /.test(e || "");
    const res = ids.map(id => { const b = d.calc.find(x => x.indication_id === id); return b ? [b, fdbCompute(b, { ageM: p.ageM, wt: p.wt, ht: p.ht, sex: p.sex, crcl: p.crcl })] : null; }).filter(Boolean);
    const anyFit = res.some(([, r]) => !r.err || !outBand(r.err));
    const shown = anyFit ? res.filter(([, r]) => !outBand(r.err)) : res, hidden = res.length - shown.length;
    const rows = shown.map(([b, r]) => {
      const lab = res.length > 1 ? `<span class="yd-lab">${esc((b.label || "").replace(/^.*?:\s*/, ""))}</span>` : "";
      if (r.err) return `<div class="yd-row muted">${lab}${clean(r.err)}</div>`;
      if (r.band) return `<div class="yd-row">${lab}<b>${esc(r.band)}</b></div>`;
      // a dose range shows the volume for both ends ("1.5 mL … to 3 mL …"), never just the low end
      // a range whose top end was capped down to the low end (e.g. 15–30 mg capped at 15) shows as one dose, not "15–15"
      const s2 = r.single2 != null && r.single2 > r.single + 1e-9 ? r.single2 : null;
      const vols = (b.formulations || []).map(f => { const a = fdbVolume(b, f, r.single, s2); if (!a || s2 == null) return a; const z = fdbVolume(b, f, s2, s2); return z ? `${a} to ${z}` : a; }).filter(Boolean);
      const I = b.infusion || {}, X = fdbInfusion(b, p, r.single); let inf = "";
      if (X) inf = ` · over ${X.duration} h${X.diluent != null ? ` in ${fnum(X.diluent)} mL` : X.minVol ? `, diluted to ≤${I.conc_max} mg/mL (≥${fnum(X.minVol)} mL)` : ""}${X.rate ? ` → ${fnum(X.rate)} mL/h` : ""}`;
      const many = s2 ? `${fnum(r.single)}–${fnum(s2)}` : fnum(r.single);
      return `<div class="yd-row">${lab}<b>${many} ${esc(r.unit || "mg")}</b>${r.interval ? " " + every(r.interval) : ""}${vols.length ? ` <span class="yd-vol">= ${esc(vols.join(" or "))}</span>` : ""}${esc(inf)}${(b.flags || []).includes("HIGH_ALERT") ? ` <span class="ha">High-alert</span>` : ""}
        ${r.warn.length ? `<div class="yd-warn">${r.warn.map(clean).join("<br>")}</div>` : ""}
        <details class="yd-how"><summary>How calculated</summary><p>${r.lines.map(clean).join("<br>")}<br>Rounding: ${clean(b.rounding)}</p></details></div>`; }).join("");
    const note = hidden ? `<div class="yd-row muted">${hidden} other weight or age band${hidden > 1 ? "s" : ""} not shown — ${hidden > 1 ? "they do" : "it does"} not fit this patient.</div>` : "";
    return `<div class="yd"><div class="yd-head">Your patient · ${esc(ptText(p))}</div>${rows}${note}</div>`;
  };
  let fdbTab = null;
  function fdbPage(id) {
    const d = FDB[id]; if (!d) return fdbIndex();
    document.title = d.inn + " · Drug reference";
    const p = ptFull(ptGet()), m = p ? p.ageM : null, D = d.dose || { adult: [], child: [] };
    const tab = fdbTab || (m != null && m < 216 ? "child" : "adult");
    const Br = d.brands || {}, brandList = [...(Array.isArray(Br.IN) ? Br.IN : []), ...(Array.isArray(Br.BD) ? Br.BD : [])]
      .filter((x, i, a) => a.findIndex(y => y[0].toLowerCase() === x[0].toLowerCase()) === i);   // one pill per brand name (same brand sold in India and Bangladesh)
    const brands = brandList.map(([b, c, pr]) => `<span class="pill" title="${esc([c && c !== "—" ? c : "", pr || ""].filter(Boolean).join(" · "))}">${esc(b)}${c && c !== "—" ? `<small>${esc(c)}</small>` : ""}</span>`).join("");
    const tuples = (d.linked || []).filter(Array.isArray);
    const used = tuples.map(([c, , pg]) => pg && BY[pg] ? `<a class="pill link" href="#/d/${pg}">${esc(c)}</a>` : `<span class="pill">${esc(c)}</span>`).join("");
    const highAlert = /high-alert|\bNTI\b/i.test(d.risk || "");
    const SRC_KIND = { "CDC": "CDC guideline", "FDA": "FDA label", "WHO-EML": "WHO", "WHO-GL": "WHO", "NLM": "NLM", "BT-STG": "Bhutan guideline", "BT-NEML": "Bhutan NEML", "UK-SmPC": "UK SmPC", "EMA": "EU (EMA)", "ISMP": "ISMP", "BT-EPI": "Bhutan guideline", "BT-NIS": "Bhutan strategy", "BT-RAB": "Bhutan guideline", "IN-UIP": "India programme", "IN-NRCP": "India guideline", "AAP": "US schedule (AAP)" };
    const host = u => { try { return new URL(u).hostname.replace(/^www./, ""); } catch (e) { return u; } };
    const refs = d.sources.map(([t, s, u]) => { const [title, ...rest] = String(s).split(" — "); return { kind: SRC_KIND[t] || t, title, meta: rest.join(" — "), u }; });
    if ((Br.src || []).length) refs.push({ kind: "Brand listings", title: "Common trade names (India, Bangladesh)", meta: "Pharmacy and drug-index listings — confirm on the pack", links: [...new Set(Br.src.map(host))].map(h => [h, Br.src.find(u => host(u) === h)]) });
    const doseRows = rows => rows.map(r => `<div class="dr"><div class="dr-ind">${esc(r.ind)}</div><div class="dr-txt">${clean(r.text)}</div>${r.bt ? `<div class="dr-bt"><span>Bhutan</span>${clean(r.bt)}</div>` : ""}${yourDose(d, r.calc, p)}</div>`).join("");
    const li = a => `<ul>${(a || []).map(x => `<li>${clean(x)}</li>`).join("")}</ul>`;
    const kv = rows => `<dl class="kv">${rows.filter(r => r[1]).map(([a, b]) => `<dt>${esc(a)}</dt><dd>${clean(b)}</dd>`).join("")}</dl>`;
    const A = d.adj || {}, T = d.tox || {};
    const fold = (k, h, body, open) => String(body).replace(/<[^>]+>/g, "").trim() ? `<details class="fold" id="f-${k}"${open ? " open" : ""}><summary><span>${h}</span></summary><div class="fold-b">${body}</div></details>` : "";   // empty sections are hidden
    const warn = ptCheck(p || {});
    view.innerHTML = `<div class="wrap dref">
      <div class="crumb"><a href="#/">Home</a> › <a href="#/fdb">Drugs A–Z</a> › ${esc(d.inn)}</div>
      <header class="dh">
        <div class="dh-eyebrow"><span>Drug reference</span>${String(d.atc || "").split(/[s;(]/)[0] ? `<span>ATC ${esc(String(d.atc).split(/[s;(]/)[0])}</span>` : ""}${highAlert ? `<span class="ha">High-alert medicine</span>` : ""}</div>
        <h1>${esc(d.inn)}</h1>
        ${D.tagline ? `<p class="dh-tag">${esc(D.tagline)}</p>` : ""}
        <details class="dh-more"><summary><span>Class, brands &amp; uses</span><small>${esc([brandList.slice(0, 3).map(x => x[0]).join(", "), tuples.length ? (tuples.length + " condition" + (tuples.length === 1 ? "" : "s")) : ""].filter(Boolean).join(" · "))}</small></summary>
        <dl class="dh-meta">
          <div><dt>Class</dt><dd>${esc(d.cls)}</dd></div>
          ${brands ? `<div><dt>Brands</dt><dd class="pills">${brands}</dd></div>` : ""}
          ${used ? `<div><dt>Used in</dt><dd class="pills">${used}</dd></div>` : ""}
        </dl></details>
      </header>
      ${D.boxed ? `<details class="warnfold boxed"><summary><b>Boxed warning</b><span>${esc(D.boxedTitle || "Read before prescribing")}</span></summary><p>${clean(D.boxed)}</p></details>` : ""}
      <section class="dose-card" aria-label="Dosing">
        <div class="dose-top"><h2>Dose</h2>
          <div class="seg dose-seg" role="tablist"><button type="button" role="tab" data-tab="adult" aria-pressed="${tab === "adult"}">Adult</button><button type="button" role="tab" data-tab="child" aria-pressed="${tab === "child"}">Child</button></div></div>
        ${warn ? `<p class="pt-warn">${esc(warn)}</p>` : ""}
        <div class="dose-body">${doseRows(tab === "child" ? D.child : D.adult) || `<p class="muted">No ${tab} dose in the primary source.</p>`}</div>
        ${tab === "child" && d.paed && d.paed.transition ? `<p class="dose-foot">Adult dose from: ${clean(d.paed.transition)}</p>` : ""}
      </section>
      ${(() => { const chs = chaptersFor(id).concat(tuples.map(t => BY[t[2]]).filter(Boolean)).filter((p, i, a) => a.indexOf(p) === i);
        const rel = relatedFor(id, d), lib = formFor(d.inn);
        if (!chs.length && !rel.length && !lib) return "";
        return `<section class="conn" aria-label="Connected pages">
          ${chs.length ? `<div class="conn-row"><h3>Disease chapters</h3><div class="conn-pills">${moreCap(chs.map(p => `<a class="cpill dz-pill" href="#/d/${p.id}">${esc(p.title)}</a>`))}</div></div>` : ""}
          ${rel.length ? `<div class="conn-row"><h3>Related medicines</h3><div class="conn-pills">${rel.map(k => `<a class="cpill" href="#/fdb/${k}">${esc(FL[k].inn || k)}</a>`).join("")}</div></div>` : ""}
          ${lib ? `<div class="conn-row"><h3>Bhutan drug library</h3><div class="conn-pills"><a class="cpill bt-pill" href="#/drug/${encodeURIComponent(lib.k)}">${esc(lib.n || d.inn)} · Bhutan formulary</a></div></div>` : ""}
        </section>`; })()}
      ${fold("adj", "Dose adjustments — kidney, liver, pregnancy", kv([["Kidney", A.renal], ["Liver", A.hepatic], ["Pregnancy & breastfeeding", A.preg || A.pregnancy], ["Elderly & other", A.other], ["Metabolic / diabetes", A.metabolic], ["Immunocompromised", A.immuno], ["ICU / sedation", A.icu]].filter(r => !/^Not applicable/.test(r[1] || ""))))}
      ${D.caution ? `<details class="warnfold caution"><summary><b>Caution</b><span>${esc(D.cautionTitle || "Read before giving")}</span></summary><p>${clean(D.caution)}</p></details>` : ""}
      ${fold("forms", "Formulations & administration", li(d.forms))}
      ${fold("moa", "How it works", `<p>${clean(d.moa)}</p>`)}
      ${fold("pk", "Pharmacokinetics & interactions", li(d.pk))}
      ${fold("ind", "Indications", `<h3>Adults</h3>${li(d.ind.adult)}<h3>Children</h3>${li(d.ind.paed)}`)}
      ${fold("contra", "Contraindications & warnings", li(d.contra.filter(x => !/^Boxed warning: none/.test(x)).map(x => x.replace(/^BOXED WARNING:\s*/, "Boxed warning: "))))}
      ${fold("ae", "Adverse effects", `<h3>Common</h3>${li(d.ae.common)}<h3>Serious</h3>${li(d.ae.serious)}`)}
      ${fold("mon", "Monitoring", li(d.monitor))}
      ${fold("tox", "Overdose & toxicity", kv([["In humans", T.human], ["Animal data (LD50)", /not established|^\s*$|\[NEP\]/i.test(String(T.animal || "")) ? "" : T.animal], ["Management", T.manage]]))}
      ${fold("local", "Availability in Bhutan", kv([["NEML 2025", d.local.neml], ["Strengths", d.local.strengths], ["Bhutan STG", d.local.stg]]))}
      ${d.compare && (d.compare.rows || []).length ? fold("cmp", d.compare.title || "Bhutan vs international schedules", `<div class="tbl-wrap">${tbl(d.compare.cols.map(esc), d.compare.rows.map(r => r.map(x => clean(x))))}</div>${d.compare.note ? `<p>${clean(d.compare.note)}</p>` : ""}`) : ""}
      <details class="fold refs2" id="f-refs"><summary><span>References (${refs.length})</span></summary><div class="fold-b">
        <ol>${refs.map(r => `<li><span class="rk">${esc(r.kind)}</span><div class="rt">${r.u ? `<a href="${esc(r.u)}" target="_blank" rel="noopener">${esc(r.title)}</a>` : esc(r.title)}${r.meta ? `<small>${esc(r.meta)}</small>` : ""}${r.links ? `<small>${r.links.map(([h, u]) => `<a href="${esc(u)}" target="_blank" rel="noopener">${esc(h)}</a>`).join(" · ")}</small>` : ""}</div></li>`).join("")}</ol>
      </div></details>
      <p class="dref-note">For health professionals. Confirm every dose against the product label and your local protocol.</p>
      ${EDITOR ? `<section class="dref-ed">
        <details class="audit"><summary>Editor view — source check and calculator data</summary>
          <h3>Old entry vs primary source</h3>${tbl(["Field", "Old entry", "Primary source", "Verdict", "Action"], d.verify.map(r => [esc(r[0]), esc(r[1]), esc(r[2]), esc(r[3]), esc(r[4])]))}
          <h3>Calculator blocks (JSON)</h3><pre class="fjson">${esc(JSON.stringify(d.calc, null, 2))}</pre></details></section>` : ""}
    </div>`;
    if ($(".unv", view)) { const n = $(".dref-note", view); if (n) n.insertAdjacentHTML("beforeend", ` <span class="unv-key">† Not yet checked against a primary source.</span>`); }
    $$(".dose-seg button").forEach(b => b.onclick = () => { fdbTab = b.dataset.tab; const y = scrollY; fdbPage(id); jump(y); });
    $$("[data-open-pt]").forEach(b => b.onclick = ptPanel);
  }

  /* ---------- router ----------
     Every screen is a history entry with a key (for its scroll position), a depth and the screen it came from, so
     Back (button, swipe, Android key, or the in-app ‹ button — the only one on an iPad home-screen app) returns to the
     exact place in the previous chapter. Pop-ups (drug card, image, settings, PDF, patient) are history entries too,
     so Back closes them first instead of leaving the chapter. */
  let current = "", navTok = 0, curKey = null, lastHash = null, lastTitle = "", lastDepth = 0;
  if ("scrollRestoration" in history) history.scrollRestoration = "manual";
  let SCR = {}; try { SCR = JSON.parse(sessionStorage.getItem("cdg-scroll") || "{}"); } catch (e) {}
  addEventListener("scroll", () => { if (curKey && !navBusy) SCR[curKey] = Math.round(scrollY); }, { passive: true });
  // Long lists lay out only the part on screen, so a scroll number alone is not exact: the item at the top of the screen and its height are kept too.
  const PLACE = "[data-id],.dz,.lib-item,.cx";
  const placeKey = e => e.dataset.id || e.getAttribute("href") || (e.querySelector("[data-calc]") || { dataset: {} }).dataset.calc || "";
  const placeNow = () => { if (scrollY < 40) return null; for (let py = 120; py < innerHeight; py += 30) { const e = document.elementFromPoint(innerWidth / 2, py), t = e && view.contains(e) && e.closest(PLACE), k = t && placeKey(t);
    if (k) return [k, Math.round(t.getBoundingClientRect().top)]; } return null; };
  let POS = {}; try { POS = JSON.parse(sessionStorage.getItem("cdg-place") || "{}"); } catch (e) {}
  const saveScr = () => { try { if (curKey && !navBusy && !current) POS[curKey] = placeNow(); Object.keys(POS).slice(0, -150).forEach(k => delete POS[k]); sessionStorage.setItem("cdg-place", JSON.stringify(POS)); } catch (e) {} try { const ks = Object.keys(SCR); ks.slice(0, Math.max(0, ks.length - 150)).forEach(k => delete SCR[k]); sessionStorage.setItem("cdg-scroll", JSON.stringify(SCR)); } catch (e) {} };
  addEventListener("pagehide", saveScr);
  document.addEventListener("visibilitychange", () => { if (document.visibilityState === "hidden") saveScr(); });
  let navBusy = false;
  function restoreScroll(y, place) {   // again after images above, or list parts that come into view, have taken their height
    navBusy = true; let moved = false; const stop = () => { moved = true; }, evs = ["wheel", "touchstart", "keydown", "pointerdown"]; evs.forEach(n => addEventListener(n, stop, { passive: true }));
    const item = place && [...view.querySelectorAll(PLACE)].find(e => placeKey(e) === place[0]);
    const go = far => { if (moved) return; if (item && item.isConnected) { for (let i = 0; i < 3; i++) { const d = item.getBoundingClientRect().top - place[1]; if (Math.abs(d) < 2) break; jump(scrollY + d); } }
      else if (Math.abs(scrollY - y) > far && document.documentElement.scrollHeight > y) jump(y); };
    jump(y); go(0);
    requestAnimationFrame(() => { go(0); requestAnimationFrame(() => go(4)); setTimeout(() => { go(4); evs.forEach(n => removeEventListener(n, stop)); navBusy = false; }, 250); });
  }
  const routeKey = hh => (hh || "").replace(/^#\/?/, "").split("/").slice(0, 2).join("/");
  function stampEntry() {
    const st = history.state;
    if (st && st.k) return st;
    const from = lastHash != null && routeKey(lastHash) !== routeKey(location.hash) ? { h: lastHash, t: lastTitle } : (st && st.from) || null;
    const ns = { k: Date.now().toString(36) + Math.random().toString(36).slice(2, 7), d: lastHash != null ? lastDepth + 1 : 0, from };
    try { history.replaceState(ns, ""); } catch (e) {}
    return Object.assign({ fresh: true }, ns);
  }
  const parentOf = hh => { const [a, b] = routeKey(hh).split("/");
    if (a === "d" && BY[b]) return "#/spec/" + (isChild(BY[b]) ? "paeds" : BY[b].specs[0]);
    return a === "fdb" && b ? "#/fdb" : a === "drug" && b ? "#/drugs" : "#/"; };
  const backBtn = $("#backBtn"), backTxt = $("#backTxt");
  const homeBtn = document.createElement("a");
  homeBtn.className = "homebtn"; homeBtn.href = "#/"; homeBtn.title = "Home"; homeBtn.setAttribute("aria-label", "Home"); homeBtn.hidden = true;
  homeBtn.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3.5 10.5 12 3.8l8.5 6.7"/><path d="M5.8 9v10.2h4.4v-5.6h3.6v5.6h4.4V9"/></svg><span>Home</span>';
  if (backBtn) backBtn.after(homeBtn);
  const ORI_KEY = "cdg-origin", ORI_KEEP = new Set(["fdb", "drug", "drugs", "calcs"]);
  let ORI = (() => { try { return JSON.parse(sessionStorage.getItem(ORI_KEY) || "null"); } catch (e) { return null; } })();
  const oriPill = document.createElement("a");
  oriPill.className = "ori-pill no-print"; oriPill.hidden = true; document.body.appendChild(oriPill);
  oriPill.addEventListener("click", e => { e.preventDefault(); const o = ORI; if (!o) return; const st = history.state;
    if (st && st.d > o.d) { history.go(o.d - st.d); setTimeout(() => { if (routeKey(location.hash) !== routeKey(o.h)) location.hash = o.h; }, 700); }
    else location.hash = o.h; });
  function setOrigin(a, b, st) {
    if (a === "d" && b) ORI = { h: "#/d/" + b, t: document.title.split(" · ")[0], d: (st && st.d) || 0 };
    else if (!ORI_KEEP.has(a)) ORI = null;
    try { ORI ? sessionStorage.setItem(ORI_KEY, JSON.stringify(ORI)) : sessionStorage.removeItem(ORI_KEY); } catch (e) {}
    const show = !!ORI && a !== "d";
    oriPill.hidden = !show;
    if (show) { oriPill.href = ORI.h; oriPill.title = "Back to " + ORI.t;
      oriPill.innerHTML = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m14.5 5.5-6.5 6.5 6.5 6.5"/></svg><span><small>Back to</small><b>${esc(ORI.t)}</b></span>`; }
  }
  function goBack(fallback) {
    const st = history.state;
    if (st && st.d > 0) history.back();
    else location.hash = fallback || parentOf(location.hash);
  }
  function updateBack(st) {
    if (!backBtn) return;
    const home = routeKey(location.hash) === "";
    backBtn.hidden = home; homeBtn.hidden = home;
    const par = parentOf(location.hash), ps = par.match(/^#\/spec\/(.+)/);
    const label = (st && st.from && st.from.t && st.from.t !== "Back" ? st.from.t : "") || ({ "#/": "Home", "#/fdb": "Drugs A–Z", "#/drugs": "Drug library" }[par]) || (ps && SPEC_BY[ps[1]] ? SPEC_BY[ps[1]][1].split(" · ")[0] : "Home");
    backBtn.hidden = home || label === "Home";   // the Home button already covers it
    backTxt.textContent = label; backBtn.title = "Back to " + label; backBtn.setAttribute("aria-label", "Back to " + label);
  }
  if (backBtn) backBtn.onclick = () => goBack();
  document.addEventListener("click", e => { const b = e.target.closest("[data-back]"); if (b) { e.preventDefault(); goBack(b.getAttribute("href")); } });
  const loadingView = () => { view.innerHTML = `<div class="wrap"><div class="loading" role="status"><span class="spin" aria-hidden="true"></span>Opening…</div><div class="skel"><i></i><i></i><i></i><i></i></div></div>`; };
  const failView = err => { view.innerHTML = `<div class="wrap"><div class="note"><b>This page could not be opened.</b> You may be offline and it has not been saved on this device yet. <button type="button" class="btn" id="retryBtn">Try again</button></div></div>`; $("#retryBtn").onclick = () => route(); console.warn(err); };
  function route() {
    const tok = ++navTok;
    if (arranging) setArrange(false);
    closeToc(); dock.hidden = !location.hash.startsWith("#/d/");
    if (!location.hash.startsWith("#/d/")) { $("#brandSub").textContent = "Evidence-based · Bhutan & South Asia"; $("#progress").style.width = "0"; }
    if (history.state && history.state.ov && !openOv()) { ovSkip = true; history.back(); return; }   // a stale pop-up entry: step over it
    if (curKey && !navBusy) { SCR[curKey] = Math.round(scrollY); if (!current) POS[curKey] = placeNow(); }   // where the reader was on the screen being left
    const st = stampEntry(), y = st.fresh ? null : SCR[st.k];
    curKey = st.k; lastDepth = st.d || 0;
    updateBack(st);
    const h = location.hash.replace(/^#\/?/, "");
    const [a, b, c] = h.split("/");
    const finish = () => {
      lastHash = location.hash; lastTitle = a ? document.title.split(" · ")[0] : "Home";
      setOrigin(a, b, st);   // "Back to <disease>" pill on drug pages opened from a chapter, kept across further drug pages
      firstDone();
    };
    const show = (need, render, top = true) => {
      const t = setTimeout(() => { if (tok === navTok) loadingView(); }, 160);
      Promise.resolve(need).then(() => {
        clearTimeout(t); if (tok !== navTok) return;
        render();
        if (top) { if (y != null) restoreScroll(y, POS[st.k]); else jump(0); }
        view.classList.remove("fade-in"); void view.offsetWidth; view.classList.add("fade-in");
        finish();
      }, err => { clearTimeout(t); if (tok === navTok) failView(err); });
    };
    if (a === "d" && b) {
      if (current === b && c && st.fresh) { const t = document.getElementById(c); if (t) { revealEl(t).scrollIntoView({ behavior: "smooth", block: "start" }); if (t.tagName === "DETAILS") t.open = true; finish(); return; } }
      show(ensurePage(b), () => { current = b; page(b, c, y); }, false);
    } else if (a === "drugs") { current = ""; show(ensureCore(), drugList); }
    else if (a === "drug" && b) { current = ""; show(ensureUses(), () => drugPage(b)); }   // ensureUses: the "chapters" buttons need catalog-uses.js
    else if (a === "spec" && b) { current = ""; show(null, () => spec(b)); }
    else if (a === "calcs") { current = ""; const k = b ? decodeURIComponent(b) : ""; show(ensureUses(), () => calcsPage(k, y == null)); }
    else if (a === "fdb") { current = ""; const id = b ? decodeURIComponent(b) : null; show(id ? Promise.all([ensureFdb(id), ensureUses()]) : (NEWFDB.length ? ensureFdb(null) : null), () => id ? fdbPage(id) : fdbIndex()); }
    else if (a === "az") { current = ""; show(null, az); }
    else if (a === "game" && window.CDG_GAME) { current = ""; const id = b ? decodeURIComponent(b) : null; show(id ? CDG_GAME.ensure(id) : CDG_GAME.ready(), () => CDG_GAME.render(view, id)); }   // Clinical Quest game
    else if (a === "opd" && (window.OPD || OPDL.length)) { current = ""; show(Promise.all([ensureMeds(), ensureOpd()]), () => { document.title = "OPD consult · Clinical Disease Guide"; OPD.render(view); }); }
    else if (a === "learn" && LRNL.length) { current = ""; show(ensureLearn(), () => CDG_LEARN.render(view, b, c)); }
    else if (a === "bt" && BTL.length) { current = ""; show(ensureBt(), () => CDG_BT.render(view, b, c)); }
    else { current = ""; show(null, home); }
  }
  // start fetching a page the moment a link is touched or pointed at, so it is ready when the tap ends
  const warmLink = e => { const l = e.target.closest && e.target.closest('a[href^="#/"]'); if (!l) return;
    const [k, id] = l.getAttribute("href").slice(2).split("/"), go = p => p && p.catch && p.catch(() => {});
    if (k === "d" && id) go(ensurePage(id)); else if (k === "fdb" && id) go(ensureFdb(decodeURIComponent(id))); else if (k === "opd") { go(ensureMeds()); go(ensureOpd()); } else if (k === "learn" && LRNL.length) go(ensureLearn()); else if (k === "bt" && BTL.length) go(ensureBt()); else if (k === "drugs" || k === "calcs") go(ensureCore()); };
  document.addEventListener("pointerdown", warmLink, { passive: true });
  document.addEventListener("pointerover", e => { if (e.pointerType === "mouse") warmLink(e); }, { passive: true });
  addEventListener("hashchange", () => { resEl.hidden = true; qEl.blur(); route(); });

  /* ---------- pop-ups as history entries ---------- */
  const OV_IDS = new Set(["sheetWrap", "lightbox", "prefsWrap", "pdfWrap", "ptWrap"]);
  let ovEl = null, ovSkip = false, pendingHash = null;
  const openOv = () => ovEl && !ovEl.hidden ? ovEl : null;
  const closeOvEl = t => { const x = t.querySelector("[data-close],[data-close-lb],[data-close-prefs],[data-close-pdf],[data-close-pt]"); if (x) x.click(); if (!t.hidden) t.hidden = true; document.body.style.overflow = ""; };
  new MutationObserver(recs => recs.forEach(r => {
    const t = r.target; if (!OV_IDS.has(t.id)) return;
    if (!t.hidden && ovEl !== t) {
      if (ovEl && !ovEl.hidden) return;   // one pop-up at a time in history
      ovEl = t; try { history.pushState(Object.assign({}, history.state, { ov: t.id }), ""); } catch (e) {}
    } else if (t.hidden && ovEl === t) {
      ovEl = null;
      if (history.state && history.state.ov === t.id) { ovSkip = true; history.back(); }
      else if (pendingHash) { const h = pendingHash; pendingHash = null; location.hash = h; }
    }
  })).observe(document.body, { attributes: true, subtree: true, attributeFilter: ["hidden"] });
  addEventListener("popstate", () => {
    if (ovSkip) { ovSkip = false; if (pendingHash) { const h = pendingHash; pendingHash = null; location.hash = h; } return; }
    if (ovEl && !ovEl.hidden && !(history.state && history.state.ov === ovEl.id)) { const t = ovEl; ovEl = null; closeOvEl(t); }
  });
  // a link inside a pop-up: close the pop-up's history entry first, then go
  document.addEventListener("click", e => {
    const a = e.target.closest('a[href^="#/"]'); const o = openOv();
    if (!a || !o || !o.contains(a) || e.defaultPrevented) return;
    e.preventDefault(); pendingHash = a.getAttribute("href");
    setTimeout(() => { if (openOv()) closeOvEl(openOv()); else if (pendingHash && !ovSkip) { const h = pendingHash; pendingHash = null; location.hash = h; } }, 0);
  }, true);

  if (navigator.serviceWorker && navigator.serviceWorker.controller) navigator.serviceWorker.addEventListener("controllerchange", () => {
    if ($("#updToast")) return;
    document.body.insertAdjacentHTML("beforeend", `<div class="upd-toast" id="updToast" role="status">A new version of the guide is ready. <button type="button" class="btn primary" onclick="location.reload()">Update</button></div>`);
  });
  /* ---------- after the first screen: warm up quietly ---------- */
  let warmed = false;
  function firstDone() {
    if (warmed) return; warmed = true;
    const idle = fn => ("requestIdleCallback" in window ? requestIdleCallback(fn, { timeout: 2500 }) : setTimeout(fn, 900));
    // OPD is made ready in small steps once the shared files are in (only from its pack, so it never holds up a page being opened)
    const c = navigator.connection || {}, small = c.saveData || /2g/.test(c.effectiveType || "") || (navigator.deviceMemory || 8) < 3;
    idle(() => ensureUses().then(() => { warmCalcs(); if (!small && packUrl("opd", OPDL)) setTimeout(() => idle(() => ensureOpd().catch(() => {})), 2500); }).catch(() => {}));
    // offline copy of every chapter and monograph, fetched by the service worker in the background (not run)
    setTimeout(() => { const sw = navigator.serviceWorker && navigator.serviceWorker.controller;
      const inPack = new Set(), packs = []; [["core", CORE], ["opd", OPDL]].forEach(([n, l]) => { const u = packUrl(n, l); if (u) { packs.push(u); l.forEach(x => inPack.add(x)); } });
      if (sw && LZ.length && !(navigator.connection && navigator.connection.saveData)) sw.postMessage({ type: "precache", urls: [...LZ, ...(window.CDG_GAME ? CDG_GAME.files() : []), withV("js/catalog-uses.js"), withV("js/search-text.js"), ...OPDL, ...BTL, ...BTC, ...LRNL, ...(NTPL ? [...NTPL.content.querySelectorAll("link[href]")].map(x => x.getAttribute("href")) : []), ...PDF_LIBS.map(withV)].filter(u => !inPack.has(u)).concat(packs, MEDS) }); }, 6000);
  }

  const tt = $("#toTop");
  addEventListener("scroll", () => { tt.hidden = scrollY < 600; }, { passive: true });
  tt.onclick = () => scrollTo({ top: 0, behavior: "smooth" });

  /* ---------- calculators (rendered by pages as <div class="calc" data-calc="…">) ---------- */
  const num = el => parseFloat(el?.value);
  const toMg = (v, u) => u === "umol" ? v / 88.4 : v;
  const CALCS = {
    ckdepi(el) {
      el.innerHTML = `<h4>eGFR — CKD-EPI 2021 (adults, race-free)</h4><div class="row">
        <label>Creatinine<input type="number" step="any" data-k="cr" placeholder="e.g. 110"></label>
        <label>Unit<select data-k="u"><option value="umol">µmol/L</option><option value="mg">mg/dL</option></select></label>
        <label>Age (years)<input type="number" data-k="age" placeholder="18+"></label>
        <label>Sex<select data-k="sex"><option value="m">Male</option><option value="f">Female</option></select></label></div><div class="out" aria-live="polite">Enter values.</div>`;
      const go = () => {
        const g = k => $(`[data-k=${k}]`, el), out = $(".out", el);
        const cr = toMg(num(g("cr")), g("u").value), age = num(g("age")), f = g("sex").value === "f";
        if (!(cr > 0) || !(age >= 18)) { out.innerHTML = age < 18 ? `<span class="warn">Under 18: use the paediatric bedside Schwartz equation instead.</span>` : "Enter creatinine and age (18 or older)."; return; }
        const k = f ? 0.7 : 0.9, a = f ? -0.241 : -0.302;
        const e = 142 * Math.pow(Math.min(cr / k, 1), a) * Math.pow(Math.max(cr / k, 1), -1.2) * Math.pow(0.9938, age) * (f ? 1.012 : 1);
        const G = e >= 90 ? "G1" : e >= 60 ? "G2" : e >= 45 ? "G3a" : e >= 30 ? "G3b" : e >= 15 ? "G4" : "G5";
        out.innerHTML = `eGFR <b>${Math.round(e)} mL/min/1.73 m²</b> → GFR category <b>${G}</b>. Only valid when creatinine is stable — not during AKI.`;
      };
      el.addEventListener("input", go);
    },
    schwartz(el) {
      el.innerHTML = `<h4>eGFR — bedside Schwartz (children 1–18 years, enzymatic creatinine)</h4><div class="row">
        <label>Height (cm)<input type="number" step="any" data-k="h"></label>
        <label>Creatinine<input type="number" step="any" data-k="cr"></label>
        <label>Unit<select data-k="u"><option value="umol">µmol/L</option><option value="mg">mg/dL</option></select></label></div><div class="out" aria-live="polite">Enter height and creatinine.</div>`;
      el.addEventListener("input", () => {
        const g = k => $(`[data-k=${k}]`, el), out = $(".out", el);
        const h = num(g("h")), cr = toMg(num(g("cr")), g("u").value);
        if (!(h > 0 && cr > 0)) { out.textContent = "Enter height and creatinine."; return; }
        const e = 0.413 * h / cr;
        out.innerHTML = `eGFR <b>${Math.round(e)} mL/min/1.73 m²</b> (= 36.5 × height ÷ creatinine in µmol/L). ${e < 90 ? "Below 90 is flagged as low in children over 2 years (KDIGO 2024)." : ""} Not valid in infants under 1 year or during AKI.`;
      });
    },
    akistage(el) {
      el.innerHTML = `<h4>KDIGO AKI stage from creatinine</h4><div class="row">
        <label>Baseline creatinine<input type="number" step="any" data-k="b"></label>
        <label>Current creatinine<input type="number" step="any" data-k="c"></label>
        <label>Unit<select data-k="u"><option value="umol">µmol/L</option><option value="mg">mg/dL</option></select></label>
        <label>Rise of ≥26.5 µmol/L in 48 h?<select data-k="r"><option value="n">No / unknown</option><option value="y">Yes</option></select></label>
        <label>On dialysis now?<select data-k="d"><option value="n">No</option><option value="y">Yes</option></select></label></div><div class="out" aria-live="polite">Enter values.</div>`;
      el.addEventListener("input", () => {
        const g = k => $(`[data-k=${k}]`, el), out = $(".out", el), u = g("u").value;
        const b = toMg(num(g("b")), u), c = toMg(num(g("c")), u);
        if (g("d").value === "y") { out.innerHTML = "Stage <b>3</b> (kidney replacement therapy started)."; return; }
        if (!(b > 0 && c > 0)) { out.textContent = "Enter baseline and current creatinine."; return; }
        const x = c / b; let s = 0;
        if (x >= 3 || c >= 4.0) s = 3; else if (x >= 2) s = 2; else if (x >= 1.5 || g("r").value === "y") s = 1;
        out.innerHTML = s ? `Ratio ${x.toFixed(2)}× baseline → KDIGO stage <b>${s}</b>. Urine output criteria may give a higher stage — use whichever is worse.` : `Ratio ${x.toFixed(2)}× baseline. Creatinine criteria for AKI are <b>not</b> met. Check urine output criteria.`;
      });
    },
    hyperkpaed(el) {
      el.innerHTML = `<h4>Emergency hyperkalaemia doses by weight (child) — RCH Melbourne, Aug 2024</h4><div class="row">
        <label>Weight (kg)<input type="number" step="any" data-k="w" placeholder="e.g. 14"></label></div><div class="out" aria-live="polite">Enter weight.</div>`;
      el.addEventListener("input", () => {
        const w = num($("[data-k=w]", el)), out = $(".out", el);
        if (!(w > 0 && w < 150)) { out.textContent = "Enter weight in kg."; return; }
        const f = (v, d = 1) => (Math.round(v * 10 ** d) / 10 ** d).toString();
        const ca = Math.min(0.68 * w, 30), ins = Math.min(0.1 * w, 10), glu = 5 * w, bic = [1 * w, 3 * w], res = [Math.min(0.5 * w, 30), Math.min(1 * w, 30)];
        out.innerHTML = `<ul style="margin:0;padding-left:18px">
          <li>Calcium gluconate 10%: <b>${f(ca)} mL</b> IV over 2–5 min if unstable (0.68 mL/kg, max 30 mL).</li>
          <li>Salbutamol nebulised: <b>${w <= 25 ? "2.5 mg" : "5 mg"}</b>, repeat 1–2-hourly.</li>
          <li>Glucose 10%: <b>${f(glu, 0)} mL</b> IV bolus, then soluble insulin <b>${f(ins)} units</b> IV (0.1 unit/kg, max 10), then glucose–insulin infusion.</li>
          <li>Sodium bicarbonate (only with metabolic acidosis), 1–3 mmol/kg = <b>${f(bic[0])}–${f(bic[1])} mmol</b>: 8.4% → ${f(bic[0])}–${f(bic[1])} mL; <b>Bhutan 7.5% → ${f(bic[0] * 1.12)}–${f(bic[1] * 1.12)} mL</b>. Separate line from calcium.</li>
          <li>Calcium polystyrene sulfonate: <b>${f(res[0])}–${f(res[1])} g</b> 6-hourly oral/rectal (0.5–1 g/kg, max 30 g).</li></ul>
          <p class="warn" style="margin:8px 0 0">Bhutan insulin is 40 units/mL. Dilute first: 0.25 mL (10 units) + 9.75 mL 0.9% saline = 1 unit/mL, then give <b>${f(ins)} mL</b> of the dilution.</p>`;
      });
    }
  };
  // topic files add calculators to window.EXTRA_CALCS; each gets (element, helpers)
  const CALC_UTIL = { $, $$, num, esc, toMg, round: (v, d = 1) => (Math.round(v * 10 ** d) / 10 ** d).toString() };
  function initCalcs() { $$("[data-calc]").forEach(el => (CALCS[el.dataset.calc] || (window.EXTRA_CALCS || {})[el.dataset.calc])?.(el, CALC_UTIL)); }

  route(); // first render, after everything above is defined
})();
