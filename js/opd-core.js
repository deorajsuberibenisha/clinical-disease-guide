/* Clinical Disease Guide — OPD consult: core logic (no page code, so it is unit-tested in tools/opd-tests.js).
   The screen is drawn by js/opd-ui.js; content lives in js/opd-data/*.js, one call per file:
     OPD_DATA.add("<category>", <strict JSON>);
   Categories: sources, tests, exam, findings, allergyClasses, alerts, medicines, ddx, presentations, and for children
   childDdx, childPresentations, infantDdx, infantPresentations (shapes: tools/opd-check.py).
   Everything stays on this device: OPD writes only localStorage "cdg-opd-consult" and "cdg-opd-facility". */
(() => {
  const OPD = (window.OPD = window.OPD || {});
  const CATS = ["sources", "tests", "exam", "findings", "allergyClasses", "alerts", "medicines", "ddx", "presentations", "childDdx", "childPresentations", "infantDdx", "infantPresentations"];

  OPD.newRegistry = () => {
    const r = {};
    CATS.forEach(c => { r[c] = {}; });
    Object.defineProperty(r, "add", {
      enumerable: false,
      value(cat, entries) {
        if (!CATS.includes(cat)) throw new Error("OPD_DATA: unknown category " + cat);
        for (const [id, v] of Object.entries(entries)) {
          if (Object.prototype.hasOwnProperty.call(r[cat], id)) throw new Error(`OPD_DATA: duplicate ${cat}/${id}`);
          r[cat][id] = v;
        }
      }
    });
    return r;
  };

  window.OPD_DATA = OPD.newRegistry();

  /* ---------- facility levels ----------
     Medicines follow NEML 2025 (PHC, DH, RRH, NRH); Thromde Health Centres use the PHC list.
     Tests follow the Health Service Standard 2019 columns; a district hospital is split by size. */
  OPD.FACILITIES = [["PHC", "PHC (BHU)"], ["THC", "Thromde Health Centre"], ["DH", "District hospital"],
    ["RRH", "Regional referral hospital"], ["NRH", "National referral hospital"]];
  OPD.DH_SIZES = ["10", "20", "40-60"];
  OPD.MED_LEVELS = ["PHC", "DH", "RRH", "NRH"];
  OPD.HSS_LEVELS = ["PHC", "THC", "H3", "H2", "H1", "RRH", "NRH"];
  const LABELS = { H3: "10-bed hospital", H2: "20-bed hospital", H1: "40–60 bed hospital", THC: "Thromde Health Centre" };

  OPD.medLevel = fac => (fac === "THC" ? "PHC" : OPD.MED_LEVELS.includes(fac) ? fac : "PHC");
  OPD.testLevel = (fac, size) => {
    if (fac === "DH") return size === "40-60" ? "H1" : size === "20" ? "H2" : "H3";
    return OPD.HSS_LEVELS.includes(fac) ? fac : "PHC";
  };
  OPD.levelLabel = code => LABELS[code] || code;

  OPD.findFormulation = (formulary, key, text) => {
    const drug = (formulary || []).find(d => d.k === key);
    const f = drug && (drug.f25 || []).find(x => x.i === text);
    return f ? { drug, f } : null;
  };

  /* the app's drug list, plus the medicines only this tab adds (js/opd-data/medicines.js) until the list has them */
  let joined = [];
  OPD.formularyOf = (formulary, data) => {
    const own = Object.values((data && data.medicines) || {}), base = formulary || [];
    if (joined[0] === base && joined[1] === data) return joined[2];
    const add = own.filter(m => !base.some(d => d.k === m.k));
    if (!add.length) return base;
    joined = [base, data, [...base, ...add]];
    return joined[2];
  };

  // A formulation's own levels (f25[].l, e.g. "NRH/RRH/DH") decide availability, not the medicine's.
  OPD.drugAvailability = (f, fac) => {
    const listed = String((f && f.l) || "").split("/").map(s => s.trim()).filter(Boolean);
    const from = OPD.MED_LEVELS.find(l => listed.includes(l)) || null;
    return { here: listed.includes(OPD.medLevel(fac)), from };
  };

  OPD.testAvailability = (test, fac, size) => {
    const lv = test && test.levels;
    if (!lv) return { status: "unknown", from: null };
    const from = OPD.HSS_LEVELS.find(l => lv[l] === true || lv[l] === "selected") || null;
    const v = lv[OPD.testLevel(fac, size)];
    const status = v === true ? "yes" : v === "selected" ? "selected" : v === false ? "no" : "unknown";
    return { status, from };
  };

  /* ---------- patient (read from the app's Patient panel; never written here) ---------- */
  const PT_NUM = ["ay", "am", "wt", "ht", "cr", "crclM"];
  const getJSON = (store, key) => { try { return JSON.parse(store.getItem(key) || "null"); } catch (e) { return null; } };

  OPD.readPatient = store => OPD.patientFrom(getJSON(store, "cdg-patient"));
  OPD.patientFrom = raw => {
    if (!raw || typeof raw !== "object") return null;
    const p = { ...raw };
    PT_NUM.forEach(k => { if (k in p) { const n = parseFloat(p[k]); if (isFinite(n)) p[k] = n; else delete p[k]; } });
    const ageM = p.ay != null ? p.ay * 12 + (p.am || 0) : p.am != null ? p.am : null;     // a baby: months only
    let crcl = null, crclSrc = null;
    if (p.crclM != null) { crcl = p.crclM; crclSrc = "measured"; }
    else if (window.FDBCalc) {
      const k = window.FDBCalc.kidney({ ...p, ageM });
      if (k && !k.err) { crcl = Math.round(k.value * 10) / 10; crclSrc = k.method; }
    }
    return { ageY: ageM == null ? null : Math.floor(ageM / 12), ageM, sex: p.sex || null, wt: p.wt ?? null, crcl, crclSrc };
  };

  /* After "New patient" the Patient panel still holds the last patient. A detail counts for the new patient once it has
     been changed (own); the others (stale) are left out until they are changed too, or confirmed. */
  const PT_PARTS = { age: ["ay", "am"], sex: ["sex"], weight: ["wt"], height: ["ht"], creatinine: ["cr"], "measured CrCl": ["crclM"] };
  OPD.splitPatient = (raw, prevRaw, own) => {
    const parse = x => { try { return JSON.parse(x || "null") || {}; } catch (e) { return {}; } };
    const cur = parse(raw), prev = parse(prevRaw), mine = new Set(own || []), stale = [], now = { ...cur }, old = { cru: cur.cru };
    Object.entries(PT_PARTS).forEach(([part, keys]) => {
      if (keys.some(k => cur[k] !== prev[k])) mine.add(part);
      if (mine.has(part) || keys.every(k => cur[k] == null)) return;
      stale.push(part);
      keys.forEach(k => { old[k] = cur[k]; delete now[k]; });
    });
    const any = Object.values(PT_PARTS).flat().some(k => now[k] != null);
    return { pt: any ? OPD.patientFrom(now) : null, old: stale.length ? OPD.patientFrom(old) : null, stale, own: [...mine] };
  };

  const ageYOf = pt => (pt.ageM != null ? Math.floor(pt.ageM / 12) : pt.ageY ?? null);
  // shown unless the patient is known to be male or outside 10-55 years: an unset sex must not switch the pregnancy check off
  OPD.showPregnancyToggles = pt => {
    if (!pt) return true;
    if (pt.sex === "m") return false;
    const y = ageYOf(pt);
    if (y == null && pt.band && pt.band !== "adult") return false;
    return y == null || (y >= 10 && y <= 55);
  };
  OPD.isChild = pt => !!pt && pt.ageM != null && pt.ageM < 156;

  /* ---------- adult, child (under 13) or young baby (under 2 months) ----------
     The age decides; without one, the Adult / Child switch. Children have their own content: dataFor lays the entries of
     childDdx and childPresentations over the adult ones and gives back the same shape, so the rest of the code need not
     know. What could harm a child is never taken from the adult entry: medicines, urgent lines, weights, day rules. */
  OPD.bandOf = (pt, mode) => (pt && pt.ageM != null ? (pt.ageM < 2 ? "infant" : pt.ageM < 156 ? "child" : "adult") : mode === "child" ? "child" : "adult");
  OPD.withBand = (pt, mode) => {
    const band = OPD.bandOf(pt, mode);
    return band === "adult" ? pt : { ageY: null, ageM: null, sex: null, wt: null, crcl: null, crclSrc: null, ...pt, band };
  };
  const NOT_FOR_CHILD = ["treatment", "noFirstLineVerdict", "unsuitedVerdict", "weights", "act", "avoid", "avoidOnly", "first", "fromAge", "toAge", "ageUp", "against"];
  const NOT_FOR_CHILD_P = ["ddx", "danger", "course", "do", "avoid", "approach", "alsoConsider", "pinned", "likelyFrom", "testsFrom", "redFlags", "extraExam", "dropExam", "dropExamWhen"];
  const without = (o, keys) => Object.fromEntries(Object.entries(o || {}).filter(([k]) => !keys.includes(k)));
  const banded = new WeakMap();
  OPD.dataFor = (data, band) => {
    if (band !== "child" && band !== "infant") return data;
    let had = banded.get(data);
    if (!had) banded.set(data, (had = {}));
    if (had[band]) return had[band];
    const ddx = {}, presentations = {}, mark = { child: "c", infant: "b" }[band];
    // one not written for this age keeps its name, so what the doctor ticked stays in the note; its adult doses stay hidden (safetyCheck)
    Object.entries(data.ddx).forEach(([id, d]) => { ddx[id] = { ...without(d, NOT_FOR_CHILD), weights: {}, first: [], avoid: null, treatment: d.treatment, unwritten: true }; });
    Object.entries(data[band + "Ddx"] || {}).forEach(([id, x]) => {
      const elder = band === "infant" ? (data.childDdx || {})[id] : null;      // a baby's entry takes names and findings from the child's, never its doses
      ddx[id] = { treatment: [], weights: {}, first: [], avoid: null, ...without({ ...data.ddx[id], ...elder }, NOT_FOR_CHILD), ...x };
      ddx[id].treatment = ddx[id].treatment.map(o => ({ ...o, mark }));      // a tick on an adult's medicine is never a tick on a child's
    });
    const exam = Object.fromEntries(Object.entries(data.exam).map(([id, x]) => [id, { ...x, ...x[band] }]));
    Object.entries(data.presentations).forEach(([id, p]) => {
      const x = (data[band + "Presentations"] || {})[id], base = without(p, NOT_FOR_CHILD_P);
      const none = { ddx: [], danger: [], course: [], do: [], avoid: [], approach: [], redFlags: [], extraExam: [] };
      presentations[id] = x ? { ...none, ...base, ...without(x, ["siteDdx", "moreWords", "moreAlone", "siteLabels", "noButton", "siteButtons"]), synonyms: [...(x.title && x.title !== p.title ? [p.title] : []), ...(p.synonyms || []), ...(x.moreWords || [])], ...(x.moreAlone && { alone: [...(p.alone || []), ...x.moreAlone], lent: x.moreAlone }) } : { ...none, ...base, unwritten: true };
      // a baby cannot point: the place is read when it is typed, but there are no buttons to ask for it
      // noButton: places a child is not asked about (on a contraceptive), still read when typed; siteLabels: a child's own words for a button ("button" or "button|words for the note")
      if (p.sites) presentations[id].sites = p.sites.map(s => {
        const mine = ((x && x.siteDdx) || {})[s.id] || [], hide = ((x && x.noButton) || []).includes(s.id), label = (((x && x.siteLabels) || {})[s.id] || "").split("|").filter(Boolean);
        const asked = band === "child" && ((x && x.siteButtons) || {})[s.id];      // siteButtons: a place only a child is asked about (after crying), with the words for the note
        return { ...s, ddx: mine, ...(asked && { buttons: [{ label: s.label, text: asked }] }), ...((band === "infant" || hide) && { buttons: [] }), ...(label.length && band === "child" && s.buttons && { label: label[0], buttons: s.buttons.map(b => ({ ...b, label: label[0], ...(label[1] && { text: label[1] }) })), ...(label[1] && { words: [...(s.words || []), label[1]] }) }) };
      });
    });
    // moreAlone: this age's own words for a screen; one that another screen has already stays there
    Object.entries(presentations).filter(([, p]) => p.lent).forEach(([id, p]) => {
      const theirs = new Set(Object.entries(presentations).filter(([i]) => i !== id).flatMap(([, o]) => [o.title, ...(o.synonyms || []), ...(o.alone || [])]).map(OPD.normalise)), lent = new Set(p.lent);
      p.alone = p.alone.filter(t => !lent.has(t) || !theirs.has(OPD.normalise(t)));
      delete p.lent;
    });
    return (had[band] = { ...data, exam, ddx, presentations });
  };

  // expected weight for age (APLS), only to catch a slip of the decimal point
  OPD.weightCheck = pt => {
    if (!pt || pt.wt == null || pt.ageM == null) return "";
    const m = pt.ageM, e = m < 12 ? 3.5 + 0.5 * m : m < 72 ? 2 * (m / 12) + 8 : m < 156 ? 3 * (m / 12) + 7 : null, r = e && pt.wt / e;
    return r && (r > 2.2 || r < 0.45) ? `${pt.wt} kg is unusual at ${m < 24 ? m + " months" : Math.floor(m / 12) + " years"} (expected about ${Math.round(e * 10) / 10} kg). Check the decimal point.` : "";
  };

  /* The patient is kept by the app's Patient panel (cdg-patient). For a child the OPD screen has boxes for age, weight and
     sex, which write to the same place. An empty value takes the detail away. */
  OPD.writePatient = (store, patch) => {
    const p = { ...(getJSON(store, "cdg-patient") || {}) };
    Object.entries(patch).forEach(([k, v]) => { if (v == null || v === "" || (typeof v === "number" && !isFinite(v))) delete p[k]; else p[k] = v; });
    try { if (Object.keys(p).some(k => k !== "cru")) store.setItem("cdg-patient", JSON.stringify(p)); else store.removeItem("cdg-patient"); return true; } catch (e) { return false; }
  };

  OPD.patientLine = (known, consult) => {
    const pt = known || {};
    const age = pt.ageM != null ? (pt.ageM < 24 ? pt.ageM + " mo" : Math.floor(pt.ageM / 12) + " y") : pt.ageY != null ? pt.ageY + " y" : "";
    const sex = pt.sex === "m" ? "M" : pt.sex === "f" ? "F" : "";
    const parts = [[age || (pt.band && pt.band !== "adult" && (pt.sex || pt.wt != null) ? "Child" : ""), sex].filter(Boolean).join(" "), pt.wt != null ? pt.wt + " kg" : ""];
    if (consult && OPD.showPregnancyToggles(pt)) {
      if (consult.pregnant) parts.push("pregnant");
      if (consult.breastfeeding) parts.push("breastfeeding");
    }
    return parts.filter(Boolean).join(", ");
  };

  /* ---------- the consult (saved on this device; cleared 12 hours after the last edit) ---------- */
  const CONSULT_KEY = "cdg-opd-consult", FAC_KEY = "cdg-opd-facility", KEEP_MS = 12 * 60 * 60 * 1000;

  OPD.emptyConsult = () => ({
    cc: "", hpi: "", pmh: "", psh: "", drug: "", allergy: "", obs: "", fhx: "", social: "",
    pregnant: false, breastfeeding: false, vitals: {}, exam: {}, dx: {}, ix: {}, rx: {}, note: { text: "", prev: [], kept: [] }
  });

  // a consult saved by the first version of this tab (rows of complaints, an impression menu, RBS among the vitals)
  const fromOld = c => {
    if (Array.isArray(c.cc)) c.cc = c.cc.filter(x => x && String(x.c || "").trim()).map(x => x.c + (x.d ? " × " + x.d : "")).join(", ");
    if (c.imp) { c.dx = {}; ["working", "considering"].forEach(v => Object.keys(c.imp).forEach(id => { if (c.imp[id] === v) c.dx[id] = true; })); }
    if (c.vitals && c.vitals.RBS) c.exam = { ...c.exam, general: [(c.exam || {}).general, "RBS " + c.vitals.RBS].filter(Boolean).join("; ") };
    if (c.vitals) delete c.vitals.RBS;
    ["imp", "flags", "keepBlanks"].forEach(k => delete c[k]);
    return c;
  };

  OPD.loadConsult = (store, nowMs) => {
    const rec = getJSON(store, CONSULT_KEY);
    if (!rec || rec.v !== 1 || typeof rec.t !== "number" || !rec.c || nowMs - rec.t > KEEP_MS) {
      try { store.removeItem(CONSULT_KEY); } catch (e) {}
      const fresh = OPD.emptyConsult();
      // an expired consult means a new patient: the details still in the Patient panel are the previous patient's until changed or confirmed
      if (rec && typeof rec.t === "number") { let raw = null; try { raw = store.getItem("cdg-patient"); } catch (e) {} if (raw) fresh.ptPrev = raw; }
      return fresh;
    }
    return Object.assign(OPD.emptyConsult(), fromOld(rec.c));
  };
  OPD.saveConsult = (store, consult, nowMs) => {
    try { store.setItem(CONSULT_KEY, JSON.stringify({ v: 1, t: nowMs, c: consult })); return true; } catch (e) { return false; }
  };

  OPD.loadFacility = store => {
    const f = getJSON(store, FAC_KEY);
    if (!f || !OPD.FACILITIES.some(([c]) => c === f.fac)) return { fac: "PHC", size: null };
    return { fac: f.fac, size: OPD.DH_SIZES.includes(f.size) ? f.size : null };
  };
  OPD.saveFacility = (store, f) => {
    try { store.setItem(FAC_KEY, JSON.stringify({ fac: f.fac, size: f.size ?? null })); } catch (e) {}
  };

  /* ---------- history: key, name on the screen, label in the note ---------- */
  OPD.HISTORY_FIELDS = [["hpi", "History of presenting illness", "HPI"], ["pmh", "Past medical history", "PMH"],
    ["psh", "Past surgical history", "PSH"], ["drug", "Drug history", "Drug Hx"], ["allergy", "Allergies", "Allergy"],
    ["obs", "Menstrual and obstetric history", "Menstrual/Obs Hx"], ["fhx", "Family history", "FHx"],
    ["social", "Social history", "Social Hx"]];

  /* ---------- reading what the doctor types ----------
     A sentence ends at . ; : ! ? a new line or "but"; commas cut it into parts. A word is denied when "no", "denies"...
     stands in the 3 words before it, when "absent", "nil", "not seen"... follows it, or when it belongs to a denied
     list ("no cough, rash or bleeding"). */
  OPD.normalise = s => String(s ?? "").toLowerCase().replace(/[^\p{L}\p{N}]+/gu, " ").trim();
  const wordsOf = s => OPD.normalise(s).split(" ").filter(Boolean);
  const NEG = new Set(["no", "not", "denies", "denied", "without", "nil", "never"]);
  const OR = new Set(["or", "nor"]), HAS = new Set(["has", "have", "having"]);
  // "no improvement in cough": the cough is still there
  const STILL = new Set(["improvement", "improving", "relief", "relieved", "change", "better", "response", "settling"]);
  // these say nothing themselves, so they do not use up a denial: "no history of contact with TB"
  const FILL = new Set(["history", "of", "any", "known", "significant", "obvious", "evidence", "sign", "signs"]);
  const SEEN = new Set(["present", "seen", "there", "found", "noted", "palpable", "felt", "elicited", "visible"]);
  // words that say a part of a list is there, whatever stood before it
  const PRESENT = new Set(["present", "positive", "severe", "marked", "worse", "since", "now", "started", "developed", "also", "complains", "feels", "once", "twice", "after", "for", "on"]);

  /* ---------- text that remembers where it came from ----------
     What was typed is rewritten many times before it is read ("5/7" is "5 days"). Each character keeps the stretch of
     the original it stands for, so the note can use the doctor's own words around what was understood. */
  const tracked = s => { const at = []; for (let i = 0; i < s.length; i++) at.push([i, i + 1]); return { s, at }; };
  const swap = (t, re, to) => {
    let s = "", at = [], last = 0;
    t.s.replace(re, (...m) => {
      const whole = m[0], i = m[m.length - 2], now = typeof to === "function" ? to(...m) : to.replace(/\$(\d)/g, (_, n) => m[n] ?? "");
      if (now === whole) return whole;
      const src = whole.length ? [t.at[i][0], t.at[i + whole.length - 1][1]] : [0, 0];
      s += t.s.slice(last, i) + now;
      for (let k = last; k < i; k++) at.push(t.at[k]);
      for (let k = 0; k < now.length; k++) at.push(src);
      last = i + whole.length;
      return whole;
    });
    if (!last && !s) return t;
    for (let k = last; k < t.s.length; k++) at.push(t.at[k]);
    return { s: s + t.s.slice(last), at };
  };
  // a space put into words that were run together; where() gives the places inside the word
  const cutWords = (t, re, where) => {
    const cuts = [...t.s.matchAll(re)].flatMap(m => (where(m[0], t.s.slice(0, m.index)) || []).map(k => m.index + k));
    if (!cuts.length) return t;
    let s = "", at = [], last = 0;
    cuts.forEach(k => { s += t.s.slice(last, k) + " "; for (let i = last; i < k; i++) at.push(t.at[i]); at.push([t.at[k][0], t.at[k][0]]); last = k; });
    for (let i = last; i < t.s.length; i++) at.push(t.at[i]);
    return { s: s + t.s.slice(last), at };
  };

  // the ways of writing no, with and history that the splitting into words would lose
  // "drank some pesticide", "rat poison eaten": poisontaken; "took 20 tablets", "a whole strip swallowed", "tablets, all at once": pillstaken. One word each, that a file can ask for.
  // Not "2 tablets", "10 tablets over 5 days", "500 mg tablets", "folic acid"
  const TOOK = "(?:drank|drunk|drinks?|drinking|swallow(?:ed|ing)|ate|eaten|eating|took|taken|taking|ingest(?:ed|ing|ion of)|consum(?:ed|ing|ption of)|licked|sipped|gulped)", TAKEN = "(?:drank|drunk|swallowed|ate|eaten|taken|intake|ingested|ingestion|consumed|consumption)",
    POISONS = "(?:poison(?:s|ous)?|pesticides?|insecticides?|weed ?(?:i?cides?|killers?)|herbicides?|fungicides?|rodenticides?|(?:rat|rats|mouse|ant|cockroach|bug) ?(?:poison|killer|kill|bait|medicine|cake)|organo ?phosph\\w*|op (?:compound|poison)|paraquat|gramoxone|glyphosate|round ?up|chlorpyri\\w+|cypermethrin|malathion|dimethoate|carbofuran|furadan|(?:zinc |alumini?um )?phosphide|celphos|keros[ei]ne?|petrol|diesel|thinner|turpentine|(?<!(?:folic|tranexamic|mefenamic|valproic|ascorbic|salicylic|nalidixic|fusidic|amino|citric|uric|clavulanic|nicotinic|stomach|gastric) )acid(?! (?:reflux|peptic|suppress|tablet|medicine|syrup))|alkali|caustic soda|bleach|harpic|(?:toilet|floor|drain|bathroom) (?:cleaner|cleaning)|phenyle?|phenol|lysol|detergent|dettol|saniti[sz]er|hand rub|methanol|(?:surgical|methylated|denatured|rectified|industrial) spirit|formalin|antifreeze|hair dye|chemicals?|(?:wild |unknown )?mushrooms?|aconite|tshendu|datura|mad honey|wild (?:honey|plants?|roots?|berry|berries|fruits?|leaves|vegetables?|tubers?|seeds?)|unknown (?:plants?|tablets?|medicines?|substances?|liquids?|roots?|seeds?|berries))",
    W = "(?!(?:no|not|after|for|while|when|from|near|since|because|before|with|without)\\b)(?:\\d+ ?(?:mg|ml|mcg)|[\\p{L}\\d'-]+)", MANY = "(?:(?:[89]|[1-9]\\d{1,2})(?!\\d|\\.|\\s*-?\\s*(?:mg|mcg|g|gm|gms|ml|iu|units?|%|hourly|hrs?|hours?|mins?|minutes?|am|pm|days?|weeks?|months?|years?|yrs?|times|x)\\b)|ten|twelve|fifteen|twenty|thirty|forty|fifty|hundred|(?:too )?many|handfuls?|fistfuls?|excess(?:ive)?|(?:whole|full|entire|complete) (?:strips?|packets?|bottles?)|(?:\\d+ |two |three |four )?strips)",
    PILLS = "(?:tablets?|tabs?|pills?|capsules?|caps|strips?|paracetamol|pcm|amitriptyline|glipizide|metformin|amlodipine|atenolol|propranolol|metoprolol|diltiazem|digoxin|diazepam|nitrazepam|alprazolam|lorazepam|clonazepam|tramadol|codeine|iron|aspirin|ibuprofen|diclofenac|phenytoin|phenobarb\\w*|carbamazepine|valpro\\w*|isoniazid|chlorpheniramine|promethazine|cetirizine|chloroquine|fluoxetine|sertraline|risperidone|olanzapine|haloperidol|glibenclamide|gliclazide|glimepiride|nifedipine|theophylline|warfarin|lithium|losartan|enalapril)",
    COURSE = "(?![^,.;\\n]{0,40}\\b(?:daily|a day|per day|every day|each day|course|(?:for|over|in|x) (?:the )?(?:last |past )?(?:\\d+|one|two|three|a) ?(?:days?|weeks?|months?|d|w)|(?:\\d+|one|two|three|a) ?(?:days?|weeks?|months?) course)\\b)", ONCE = "(?:at once|together(?! with)|at one (?:time|go)|at the same time|all at a time|to die|to end)";
  const GIVEN = "(?:given|gave|fed|administered)", KIN = "(?:(?:grand ?)?(?:mother|father|ma|pa)|mom|mum|dad|parent|wife|husband|brother|sister|uncle|aunt|aunty|neighbour|friend|someone(?: else)?|somebody)['’]?s?",
    DRUG = `(?:${PILLS}|medicines?|syrups?|drops|injections?)`, ERROR = "(?:by (?:mistake|accident)|mistakenly|accidentally|wrongly|in error)",
    NOT_MEANT = `(?:${TOOK}|${GIVEN})(?: ${W}){0,4}? ${DRUG}(?: ${W})?? (?:of|belonging to) (?:(?:his|her|the|their|my) )?${KIN}(?!['’]?s? (?:advice|suggestion|shop|clinic|pharmacy))|${GIVEN}(?: (?:his|her|the|a|one|some|half|\\d+))?? ${KIN}(?: (?!(?:gave|by)\\b)${W}){0,3}? ${DRUG}|(?:${TOOK}|${GIVEN})(?: ${W}){0,3}? adults?['’]?s? (?:dose|${DRUG})|(?:${TOOK}|${GIVEN})(?: ${W}){0,5}? ${DRUG} ${ERROR}|${ERROR} (?:${TOOK}|${GIVEN})(?: ${W}){0,5}? ${DRUG}`;
  const rx = t => new RegExp(t, "giu");
  const NEVER = "(?<!\\b(?:no|not|nil|denies|denied|without|never)(?: any| the| history of)? )", POISONED = [[rx(`\\b${NEVER}(${TOOK}(?: ${W}){0,6}? ${POISONS}|${POISONS}(?: ${W}){0,3}? ${TAKEN})\\b`), "$1 poisontaken "],
    [rx(`\\b${NEVER}(${TOOK}(?: ${W}){0,5}? ${MANY}(?: ${W}){0,4}? ${PILLS}|${MANY}(?: ${W}){0,4}? ${PILLS}(?: ${W}){0,4}? (?:${TAKEN}|${ONCE})|${TOOK}(?: ${W}){0,5}? ${PILLS},?(?: ${W}){0,3}? ${ONCE}|${TOOK}(?: ${W}){0,3}? ${PILLS},? (?:x|about|around|nearly|almost) ?${MANY}|(?:swallowed|chewed)(?: ${W}){0,4}? ${PILLS}|${TOOK}(?: ${W}){0,3}? (?:[89]|\\d{2}) ?(?:g|gm|gms|grams)|${TOOK}(?: ${W}){0,3}? (?:(?:grand ?)?(?:mother|father|ma|pa)|parent|wife|husband|brother|sister|uncle|aunt|aunty|neighbour|friend|someone(?: else)?|somebody)['’]?s?(?: ${W}){0,3}? (?:${PILLS}|medicines?)|${NOT_MEANT}|(?:suicide|suicidal|self ?-?harm|parasuicide|kill (?:him|her)self)(?: ${W}){0,3}? (?:with|by)(?: ${W}){0,2}? ${PILLS})\\b${COURSE}`), "$1 pillstaken "]];
  /* ---------- everyday speech about a weak, numb or cold limb, a crooked face, lost words ----------
     "right hand not working", "mouth gone to left side", "words not coming out": nobody types the words of the files. Here
     a body part and what is wrong with it, in any everyday verb, becomes the plain phrase that the files know ("weakness
     of right hand"), once, before anything is read. The note keeps what was typed (swap). Each rule looks at its own
     sentence first: pain, a blow or a dental plate explains the same words, and a slow course is left as it was typed.
     Four words stand for what no plain phrase says: acuteweak (legs that fail within days), briefspell (came and went
     within minutes or hours), bloodless (a cold or discoloured limb, or severe pain in one that feels nothing), newtoday
     (one side, the face or the speech, said to be new). The word lists in docs/opd-tools/limb_words.py know them. */
  const EVERYDAY = (() => {
    const re = t => new RegExp(`(?<![\\p{L}\\d'’])(?:${t.replace(/\[([-,]?) ([-,]?)\]/g, "[$1\\x20\\t$2]").replace(/ \?/g, "[^\\S\\n]*").replace(/ /g, "[^\\S\\n]+")})(?![\\p{L}\\d])`, "giu");
    const NT = "(?:(?:do|does|did|is|are|was|were|has|have|had|would|could|should|ca|wo) ?n ?['’]? ?t|(?:do|does|did|is|are|was|were|has|have|had|will|would|could|can) not|can ?not|cant|no longer|never|not|hardly)";
    const CANNOT = "(?:can ?not|ca ?n ?['’]? ?t|could not|could ?n ?['’]? ?t|(?:(?:is|was|are|were|being) )?(?:un ?able|not able|no longer able) to|fail(?:s|ed|ing)? to|(?:difficulty|difficult|trouble|problems?)(?: in| to| with| while)?|struggl(?:es|ed|ing) to|hard to|finds? it (?:hard|difficult) to|(?:do|does|did|will)(?: not|n ?['’]? ?t))";
    const WHEN = "(?:since|from|for) (?:the |this |last |past )*(?:morning|yesterday|today|night|evening|noon|waking(?: up)?|\\d{1,2} ?(?:min\\p{L}*|h\\p{L}*|days?|d|weeks?|wks?))|today|yesterday|this morning|last night";
    const HOW = `(?:(?:is|are|was|were|has|have|had|been|being|be|just|now|also|all|suddenly|sudden|abruptly|completely|totally|fully|almost|nearly|very|so|too|quite|slightly|really|a bit|a little|feels?|felt|feeling|looks?|seems?|became|become|becomes|becoming|getting|got|gets|gone|went|goes|going|turned|turning|turns|appears?|keeps?|kept|start(?:s|ed|ing)?|beg[au]n|${WHEN}),? )*`;
    const OWN = "(?:(?:the|his|her|my|their|your|patient['’]?s|upper|lower|outer) )*", SIDE = "(?:left|right|lt|rt|one)", PART = "(?:upper limb|lower limb|forearm|arm|hand|leg|foot|limb)";
    const LIMB = `(?:${SIDE}(?:[- ]?sided?)?[- ]${PART}|${PART},? (?:(?:of|on|at) )?(?:the )?(?:left|right)(?: side)?)`;
    const POWER = "(?:strength|power|control|grip|force|movements?)";
    const NO_POWER = `(?:${NT} (?:(?:been|be|being|at all|properly|really) )*(?:work|function|respond|obey|listen|mov|lift|grip|cooperat|rais|(?:com|go) ?(?:e|ing)? up)(?:e|es|ing|ed|s)?(?: (?:up|at all|properly|well|normally|as before|anymore|any more))*(?! to (?:treat|med|drug|anti|ors|inj|any|pain))|${CANNOT} (?:be )?(?:mov|lift|rais|us|hold|grip|grasp|work|function|carry|pick|writ|control|do)(?:e|ed|ing)?(?: (?:up|anything|things?|objects?|itself|well|properly|a|the|cup|glass|spoon|pen|phone|weight))*|refus(?:es?|ing|ed) to (?:move|work|obey|function)|stopp?(?:ed|ing) (?:working|functioning|responding|obeying|moving)|(?:(?:has|have|with|got|there is) )*(?:no|zero|nil|without|less|little|lost|loss of|losing|loses|reduced|decreased|poor)(?: (?:any|all|its|much|the|his|her|their|of))* ${POWER}|${POWER} (?:(?:is|has|was|been|all) )*(?:gone|lost|nil|finished|reduced|less|decreased|poor)|dead(?! (?:tired|skin|tissue|nails?|toes?|body|flesh|animal))|lifeless|useless|powerless|strengthless|paraly[sz]ed|limp|flaccid|floppy|loose(?! (?:skin|stools?|motions?))|soft(?! (?:skin|swelling|tissue|lump|mass|corn|stools?|spot|area))|(?:out of|${NT} (?:under|in)) (?:his |her |my )?control|clumsy|like (?:a )?(?:jelly|rubber|cotton|wood|log|dead)|hanging(?: down| loose)?|hangs(?: down| loose)?|dangling|flopp(?:ing|ed)|flops|(?:drops?|dropping|falls?|falling) (?:down )?(?:by (?:itself|themselves)|(?:when|while|if|on|after|as soon as) (?:(?:it|we|he|she|i|is|being) )*(?:lift|rais|held|hold|let|support)\\p{L}*)|gone(?=[^\\S\\n]*(?:$|[,;.\\n]|since|from|for|today|suddenly|yesterday)))`;
    const OTHERS = "(?! (?:voice|neck|back|bp|pulse|cough|urine|stream|legs?|arms?|limbs?|hands?|feet|foot|speech|pain|grade|mood|appetite|eyesight|vision|digestion|periods?))";     // "eyelids drooping since morning, weak voice": weak is said of the voice
    const WEAK = "(?:weak|weaker|weakness|paraly[sz]ed|paralysis|heavy|heaviness)", IS_WEAK = WEAK + OTHERS, NUMB = "(?:numb(?:ness)?|tingl(?:ing|es?)|pins and needles|without (?:any )?(?:feeling|sensation)|(?:no|less|loss of|lost|reduced|decreased|lack of) (?:any |all )?(?:feelings?|sensations?|sense|touch)|(?:cannot|can not|ca ?n ?['’]? ?t|does not|do not|not|unable to|not able to) feel(?:ing)?(?: anything| any thing)?|feels? nothing|feelingless|sensationless)";
    const numbIn = new RegExp(NUMB.replace(/ \?/g, "\\s*").replace(/ /g, "\\s+"), "i"), BOTH = "(?:(?:both|all|two|four|4|the|his|her|my|of) )*", LEGS = "(?:(?:hands|arms) (?:and|n|&) (?:feet|legs)|(?:feet|legs) (?:and|n|&) (?:hands|arms)|legs|lower limbs|limbs|feet|knees|arms|hands|upper limbs)";

    const AGE = /\b(?:aged? )?\d+(?:\.\d+)?[\s-]*(?:years?|yrs?|yr|y|months?|mths?)[\s-]*(?:old|aged?|male|female|man|woman|boy|girl|lady|gentleman|m|f)\b/gi;
    const NEW = /\b(?:sudden(?:ly)?|abrupt(?:ly)?|today|yesterday|yest|last night|tonight|just now|this (?:morning|evening|afternoon)|(?:since|from) (?:the )?(?:morning|evening|noon|night|afternoon|waking|sleep|breakfast|lunch|dinner)|wok(?:e|en)|waking|(?:an?|half an?|few|some) (?:minutes?|mins?|hours?|hrs?|weeks?)|(?:\d{1,2}(?:\.\d+)?|one|two|three|four|five|six|seven|few|couple of)(?:\s*(?:-|to)\s*\d+)?\s*(?:min(?:ute)?s?|h(?:ou)?rs?|h|days?|d)|\d+\s*\/\s*(?:7|24)|(?:[1-3]|one|two|three)\s*(?:weeks?|wks?)|[1-3]\s*\/\s*52)\b/i;
    const OLD = /\b(?:months?|mths?|years?|yrs?|(?:[5-9]|\d\d)\s*(?:weeks?|wks?)|(?:since|from) (?:birth|childhood)|long ?standing|long time|chronic|old|gradual(?:ly)?|slowly|on and off|off and on|usual(?:ly)?|always|every (?:day|night|morning|evening|winter|year|time)|sometimes|\d+\s*\/\s*12)\b/i;
    const HURTS = /\b(?:pain(?:ful|s|ing)?|ach(?:e|es|ing)|sore|hurts?|hurting|swollen|swelling|stiff(?:ness)?)\b/i, BLOW = /\b(?:fell|fallen|(?<!\b(?:things?|objects?|food|water|cup|it|everything) )falls?(?! from (?:his|her|my|the)? ?(?:left|right)? ?hand)|injur\w*|fractur\w*|accident|sprain\w*|dislocat\w*|plaster|cast|crush\w*|twisted|bite|bitten|frozen|arthritis|gout\w*)\b/i;
    const NOT_THERE = /\b(?:no|without|not) (?:any )?(?:pain|swelling|injury|fall|trauma)\b|\bpainless\b|\b(?:head|chest|abdominal|stomach|belly|tummy|ear|eye|throat|tooth|back|neck) (?:pain|ache)\b/gi;
    // the sentence and the part between commas in which a match stands
    const near = (s, i, n) => { const a = Math.max(...[...".;\n!?"].map(c => s.lastIndexOf(c, i - 1))) + 1, r = s.slice(i + n).search(/[.;\n!?]/), z = r < 0 ? s.length : i + n + r, c = Math.max(a, s.lastIndexOf(",", i - 1) + 1), k = s.slice(i + n, z).indexOf(","); return { all: s.slice(a, z).replace(AGE, " "), part: s.slice(c, k < 0 ? z : i + n + k).replace(AGE, " ") }; };
    const age = x => (NEW.test(x.part) ? "new" : OLD.test(x.part) ? "old" : NEW.test(x.all) ? "new" : OLD.test(x.all) ? "old" : "");
    const UPPER = /\b(?:arm|hand|shoulder|elbow|wrist|fingers?|thumb|forearm|upper limb)s?\b/i, LOWER = /\b(?:legs?|foot|feet|knees?|hips?|ankles?|thighs?|calf|calves|toes?|heels?|lower limbs?|joints?)\b/i;
    // pain or a blow in the same words, in a word of its own ("painful") or in the same limb: then it is not weakness first
    const hurt = (x, what) => { if (BLOW.test(x.all.replace(what, " "))) return true; if (HURTS.test(x.part.replace(NOT_THERE, " "))) return true; const same = UPPER.test(what) ? UPPER : LOWER;
      return x.all.split(",").some(c => { const t = c.replace(NOT_THERE, " ").trim(); return HURTS.test(t) && !OLD.test(t) && (same.test(t) || t.split(/\s+/).length <= 3); }); };
    const whenIn = re(WHEN), time = m => { const t = m.match(whenIn); return t ? " " + t[0] : ""; }, sideOf = t => (/\bl(?:ef)?t\b/i.test(t) ? "left" : /\br(?:igh)?t\b/i.test(t) ? "right" : "one"), partOf = t => (t.match(/upper limb|lower limb|forearm|arm|hand|leg|foot|limb/i) || ["limb"])[0].toLowerCase().replace(/^upper.*/, "arm").replace(/^lower.*/, "leg");
    const rule = (t, to) => [re(t), (...a) => { const s = a[a.length - 1], i = a[a.length - 2], m = a[0], out = to(m, near(s, i, m.length), a.slice(1, -2), s.slice(0, i)); return out == null ? m : out; }];
    const OF = /(?:\b(?:in|of|on|over|from|near|around|behind|under|to|into)\s+(?:(?:the|his|her|my|both|left|right|one|upper|lower)\s+)*)$/i;     // "pain in right leg gone", "ulcer on foot not responding": said of the pain or the ulcer
    const oneLimb = sure => (m, x, g, before) => { if (!sure && OF.test(before)) return null; if (/\b(?:feels?|felt|feeling|goes|going)\b.*\bdead\b/i.test(m) || (/\bdead\b/i.test(m) && /\b(?:at night|asleep)\b/i.test(x.all)) || hurt(x, m)) return null; const side = sideOf(m), known = side !== "one" || /\bone\b/i.test(m); if (!known && age(x) !== "new") return null; return `weakness of ${side} ${partOf(m)}${time(m)}`; };
    const DOES = "(?:hold|grip|grasp|carry|catch|pick|lift|button|unbutton|open|turn|writ|us|eat|feed|comb|brush|sign|typ|wear|drink|work|do|cook|cut|squeez|tak|giv|keep|ti|mov|rais|stir)(?:e|ing)?";
    const THING = "(?:things?|objects?|items|everything|anything|cups?|mugs?|glass(?:es)?|spoons?|plates?|pens?|pencils?|phones?|mobile|keys?|food|bowls?|tools?|patang|knife|stick|books?|bags?)";
    const DEVIATED = "(?:twist(?:ed|ing|s)?|crooked|bent|bending|tilt(?:ed|ing)?|slant(?:ed|ing)?|lopsided|deviat\\p{L}*|distort\\p{L}*|uneven|asymmetric\\p{L}*|askew|skewed|droop\\p{L}*|sagg(?:ed|ing)|sags?|one[- ]sided|not (?:straight|equal|even|symmetric\\p{L}*))", WENT = "(?:gone|went|goes|going|shift(?:ed|ing|s)?|mov(?:ed|ing|es)|turn(?:ed|ing|s)|pull(?:ed|ing|s)|drawn|drawing|slid|slipp(?:ed|ing)|slips|dropp(?:ed|ing)|drops|hanging|hangs|fall(?:en|ing|s)|fell|displaced|dragg(?:ed|ing)|com(?:es?|ing)|lean(?:s|ing|ed))", TO_SIDE = "(?:(?:down|over|up|out|more|slightly) )*(?:(?:to|towards?|on|onto|at|in) )?(?:(?:the|his|her) )?(?:one|left|right|opposite|other)(?:[- ]?(?:hand )?sided?)?|(?:to the side|sideways|to a side|on a side)";
    const FACE = "(?:(?:angle|corner|side|half) of (?:the |his |her )?(?:mouth|face|lips?)|mouth|face|lips?|smile|cheek)";
    const notFace = x => /\b(?:swollen|swelling|tooth\w*|teeth|dental|dentures?|abscess|jaw|ulcers?|boil|pimples?|dislocat\w*|injur\w*|fell|hit|punched|mask)\b|\bwhen (?:\w+ )?cr(?:y|ies|ying)\b/i.test(x.all);
    const NOT_TALK = /\b(?:deaf|hearing|hard of hearing|sore throat|throat pain|tonsil\w*|quinsy|hoarse\w*|dentures?|tooth\w*|mouth ulcers?|ulcers?|jaw|swollen (?:tongue|lips?|face)|tongue swollen|swelling of tongue|allergy|hives|bee sting|blocked nose|stammer\w*|autis\w*|language|dzongkha|english|reading|glasses|spectacles|letters|print)\b/i, OUT_OF_MIND = /\b(?:fever|febrile|alcohol|drunk|drinking|drank|ara|psych\w*|hears? voices|hallucinat\w*|schizo\w*|manic|dementia|forgetful|memory|delirium|withdrawal|sleep talking|in sleep|while sleeping)\b/i;
    const talk = (say, mad) => (m, x) => { if ((/^(?:mumbl|mutter)/i.test(m) && /\b(?:fever|febrile|hot|temperature|burning up)\b/i.test(x.all)) || NOT_TALK.test(x.all) || (mad && (OUT_OF_MIND.test(x.all) || age(x) !== "new"))) return null; const a = age(x); return say === "slurred speech" ? (a === "new" ? say : "unclear speech") + time(m) : a === "old" ? null : say + time(m); };
    const notCold = /\b(?:winter|cold weather|cold season|snow|frost\w*|ice(?![- ]?cold)|chilblains?|itch\w*|raynaud\w*|hammer|nail|stone|hit|stub\w*|door|bruis\w*|bite|bitten|sting|stung|snake|burn\w*|scald\w*|ink|dye|dyeing|paint\w*|varicose|veins?|cold water|washing|plaster|cast|slab|bandage|pop|tight|polish|henna)\b/i;
    const COLOUR = /\b(?:blue|bluish|blueish|black|blackish|blackened|white|whitish|pale|purple|purplish|violet|gr[ea]y|greyish|dusky|mottled|colou?rless|bloodless)\b/i, COLD = /\b(?:cold|cool|icy|ice|chilled|freezing)\b/i, BAD = /\b(?:pain(?:ful|ing)?|hurts?|hurting|aching|numb|no pulse|pulseless|pulse (?:not|absent)|without pulse|(?:cannot|can not|unable to|not able to) (?:feel|move))\b/i;
    const LOOK = "(?:blue|bluish|blueish|black|blackish|blackened|white|whitish|pale|purple|purplish|violet|gr[ea]y|greyish|dusky|mottled|colou?rless|ice[- ]cold|icy(?: cold)?|cold|cool|chilled|freezing|painful|painfully|pain|paining|hurts?|hurting|aching|numb|pulseless|no pulse|without pulse)", AND = "(?:(?:and|n|&|very|severely|extremely|also|so|then|with|severe|is|are|was|were|has|have|had|been|turned|turning|turns|became|become|becoming|becomes|gone|went|going|goes|getting|got|suddenly|now|all|looks?|looking|feels?|both|to|touch|toe|tips?|colou?r|skin|chang(?:e|es|ed|ing)|into) |, ?)*";
    const ENDS = "(?:big toe|toes?|finger ?tips?|fingers?|foot|feet|lower leg|legs?|calf|forearm|arms?|hands?|lower limb|upper limb|limb)";
    const bloodless = (m, x, g, before) => { const c = COLOUR.test(m), k = COLD.test(m), b = BAD.test(m), far = COLD.test(x.all) || BAD.test(x.all.replace(/\b(?:head|chest|abdominal|stomach|belly|ear|throat|tooth|back|neck|joint|knee) (?:pain|ache)\b/gi, " ")); if (/\bhands and feet\b|\bfeet and hands\b/i.test(x.all) || notCold.test(x.all) || BLOW.test(x.all) || age(x) === "old" || (/\b(?:swollen|swelling|fever)\b/i.test(x.all) && !k && !/pulse/i.test(x.all))) return null;
      if (!(c && (k || b || far)) && !(k && (/\b(?:pulse\w*|numb|(?:cannot|can not|unable to|not able to) (?:move|feel)|no (?:feeling|sensation))\b/i.test(x.all) || /\b(?:severe|sudden(?:ly)?|very|terrible|unbearable)\b[^.;\n]*\bpain/i.test(x.all) || (age(x) === "new" && (b || /\bsudden/i.test(x.all)) && !/\b(?:both|hands|feet|arms|legs|fever)\b/i.test(x.all))))) return null;
      if (/bloodless/.test(x.all) || (/^[^,]*,/.test(m) && /\b(?:turn\w*|goes|going|went|bec[ao]mes?|lips|face|tongue|body|baby|child|he|she)\s*$/i.test(before)) || /^[^,]*,\s*(?:(?:has|have|is|are|was|then|and|suddenly) )*(?:turn|bec[ao]m|went|go|got)/i.test(m) || (/,\s*cold\b/i.test(m) && /\b(?:cough\w*|runny|sneez\w*|sore throat|blocked nose|fever|headache|flu)\b/i.test(x.all))) return null;     // "leg pain, cold, cough"
      if (/^(?:(?:left|right|one|his|her|the|my) )*(?:cold|pale) (?:(?:left|right) )?(?:hand|foot|leg|arm)$/i.test(m)) return `${m} bloodless`;     // the injury screen knows these words
      const side = sideOf(m), low = /\b(?:toes?|foot|feet|legs?|calf|lower)\b/i.test(m); return `${side === "one" ? "" : side + " "}${/\b(?:legs?|calf|lower)\b/i.test(m) ? "leg" : low ? "foot" : /\b(?:arms?|forearm|upper)\b/i.test(m) ? "arm" : "hand"} cold and blue bloodless${time(m)}`; };
    const LIDS = "(?:upper )?(?:eye ?lids?|lids?|eyes?)", eyeSore = /\b(?:red|discharge|pus|sticky|swollen|swelling|itch\w*|watering|water|chemical|lime|cement|injur\w*|hit|light|photophobia|welding|dust|burn\w*|eye pain|pain in (?:the |left |right |both )*eyes?|painful|stye|conjunctivitis|sleepy|tired|sleep well|cannot sleep)\b/i;
    const lids = (m, x) => (eyeSore.test(x.all) || age(x) === "old" ? null : (/\b(?:left|right|one|eye|eyelid|lid)\b/i.test(m) && !/\b(?:both|eyes|eyelids|lids)\b/i.test(m) ? "drooping eyelid" : /\b(?:wak(?:ing|es?)|woke(?:n)?)\b/i.test(x.all) ? "woke with drooping eyelids" : "drooping eyelids") + time(m));
    const TRUNK = "(?:waist|navel|umbilicus|belly button|belly|tummy|abdomen|stomach|chest|nipples?|breasts?|ribs?|hips?|trunk)", AFTER_BLOCK = /\b(?:spinal an\w*|epidural|caesarean|cesarean|c section|lscs|anaesthesia|anesthesia)\b/i;
    const SEAT = "(?:anus|anal(?: region| area)?|back ?passage|rectum|private ?(?:parts?|area|region)|privates|genitals?|genital(?: area| region| parts)?|perine\\p{L}+(?: area| region)?|vagina|vulva|penis|scrotum|testic\\p{L}+|(?:in ?)?between (?:the |his |her |my |both |two )*(?:legs|thighs)|inner thighs|crotch|groins|buttocks?|bottom|saddle(?: area| region)?|sitting (?:area|place|part)|seat|where (?:he|she|i|we|you|they) sits?)", NO_NO = "(?:(?:in|on|of|at|over|around|near|about|inside|all|the|his|her|my|both|area|region|skin|sensation|feeling) )*";
    const PASS = "(?:wip(?:es?|ing)|clean(?:s|ing)|wash(?:es|ing)|(?:pass(?:es|ing)?|going|goes) (?:the |his |her |my )?(?:stools?|motions?|urine|water|toilet|to toilet|to the toilet)|(?:the )?(?:toilet paper|stools?|urine|motions?)(?: (?:passing|coming|coming out|going|going out))?|(?:the )?(?:need|urge) to (?:pass|urinate|go)[^,.;\\n]{0,20}|(?:that )?(?:his |her |my |the )?bladder(?: is)?(?: full)?)";
    const RISE = "(?:(?:is|are|was|has|have|now|numb|tingling|weak|slowly|then|it|that|which|started|also|and|going|gradually) )*(?:go(?:es|ing|ne)?|went|mov(?:es?|ing|ed)|climb(?:s|ing|ed)?|spread(?:s|ing)?|creep(?:s|ing)?|crept|ris(?:es?|ing|en)|rose|travel(?:s|ling|ing|led)?|ascend(?:s|ing|ed)?|progress(?:es|ing|ed)?|com(?:es?|ing)|came|reach(?:es|ing|ed)?|then|extend(?:s|ing|ed)?|advanc(?:es|ing|ed)|now|numb|weak)";
    const UPTO = "(?:(?:up|upwards?|higher|above|from (?:the |both )?(?:toes|feet|foot|soles|ankles|legs)) ?)*(?:(?:up ?)?(?:to|till|until|into|in|above|at|near|around|involving) )?(?:(?:the|his|her|my|both|also) )*(?:ankles?|calf|calves|shins?|knees?|thighs?|legs|hips?|waist|navel|abdomen|belly|trunk|chest|hands?|arms?|fingers|body)(?! (?:pain|ache|swelling|discomfort|cramps?|itch\\p{L}*|hurts?|burn\\p{L}*))|up(?:wards?)?|higher(?: up)?";
    const rises = (m, x, g, before) => { const a = `${before.slice(Math.max(before.lastIndexOf("."), before.lastIndexOf(";"), before.lastIndexOf("\n")) + 1)} ${m}`; if (age(x) === "old" || !/\b(?:feet|foot|toes|soles?|legs|lower limbs|ankles)\b/i.test(a) || /\b(?:pain|swelling|rash|redness|itch\w*)\s+(?:is |was |has )?(?:go|went|mov|climb|spread|ris|travel)/i.test(a)) return null; return `${/weak|power|strength/i.test(a) ? "ascending weakness" : "numbness of feet acuteweak"}${time(m)}`; };
    const giddy = /\b(?:dizz\w*|gidd\w*|vertigo|spinning|faint\w*|black ?outs?|loses? consciousness|fits?|seizures?|convuls\w*|drunk|alcohol|ara|fever|breathless on)\b/i;
    const legsFail = (m, x) => (age(x) !== "new" || giddy.test(x.all) || hurt(x, "leg") ? null : m);
    const BRIEF = "(?:(?:for|lasted|lasting|about|around|only|within|after|in) )+(?:(?:about|around|a|the|only|some|few|couple|of|half|an|nearly) )*(?:\\d{1,2}(?: ?(?:-|to) ?\\d{1,2})? ?)?(?:one |two |three |five |ten |fifteen |twenty |thirty )?(?:minutes?|mins?|min|hours?|hrs?|hr|seconds?|secs?)", WELL = "(?:recover\\p{L}*|(?:is |was |are |feels |became |completely |fully |all |back to |again |now |by itself )*(?:ok|okay|normal|better|fine|resolved|well|alright|all right|gone|settled|subsided|improved|disappeared)|went away|came back|passed|returned|went back to normal)";
    const SPELL = /\b(?:numb\w*|weak\w*|paraly\w*|limp|dead|heavy|tingl\w*|not mov\w*|could not (?:move|lift|speak|talk|hold)|cannot (?:move|lift|speak|talk)|speech|slurr\w*|words|facial|crooked|drooping|blind\w*|lost (?:vision|sight)|vision (?:lost|gone|went)|loss of (?:vision|sight)|could not see|cannot see|dark in (?:one|left|right) eye)\b/i, NOT_TIA = /\b(?:slept|sleeping|lying|lay|sat|sitting|cross(?:ed)?[- ]legged|squatting|at night|every|often|again and again|on and off|sometimes|anxi\w*|panic|fast breathing|hyperventil\w*|shak\w*|jerk\w*|fits?|seizures?|convuls\w*|zig ?zag|flashing|migraine|standing up|on standing|both (?:hands|arms)|lips|injection|dentist|months? (?:ago|back)|years? (?:ago|back)|last year)\b/i;

    return [
      // one limb: "right hand not working", "hand of left side has no strength", "could not lift her left arm"
      rule(`${SIDE}[- ](?:(?:arm|hand|upper limb)(?:,? and |,? n | ?& ?|, ?| ?\\+ ?| )(?:${SIDE}[- ])?(?:leg|foot|lower limb)|(?:leg|foot|lower limb)(?:,? and |,? n | ?& ?|, ?| ?\\+ ?| )(?:${SIDE}[- ])?(?:arm|hand|upper limb)),? ${HOW}(?:${NO_POWER}|${IS_WEAK})`, (m, x) => (hurt(x, m) ? null : `weakness of ${sideOf(m)} side${time(m)}`)),
      rule(`(?:hand|arm) ?(?:and|&|n|,)? ?leg,? ${HOW}${NO_POWER}`, (m, x) => (hurt(x, m) || age(x) !== "new" ? null : `weakness of one side${time(m)}`)),
      rule(`(?<!(?:left|right|one|both|each)[^\\S\\n]+|and[^\\S\\n]+)(?:${LIMB}|${PART})(?:['’]s)?(?: (?:fingers|muscles|side))?,? ${HOW}${NO_POWER}`, oneLimb(false)),
      rule(`${CANNOT} (?:(?:properly|even|up|to|also|now) )*(?:lift|rais|mov|us|control|hold(?: up)?|grip|open|clos|clench|work with|do anything with|mak(?:e|ing) a fist with)(?:e|ing)?(?: up)? ${OWN}(?:${LIMB}|(?:arm|hand|leg|foot))(?! (?:above|over|behind) )|${CANNOT} (?:clos|open|mak|mov|bend|straighten|us|control|feel)(?:e|ing)? (?:(?:the|his|her|my|a|any) )*(?:fist|fingers?|grip) (?:(?:of|in|on|with|the|his|her|my) )+${SIDE}[- ](?:hand|arm)`, (m, x, g, b) => (/\b(?:foot|leg)\b/i.test(m) && /\b(?:open|clos|hold)/i.test(m) || (/\bfeel/i.test(m)) ? null : oneLimb(true)(m, x, g, b))),
      rule(`${CANNOT} (?:even )?${DOES}[^.;\\n]{0,40}?[ ,](?:(?:in|with|by|using|from) )?${OWN}${SIDE}[- ](?:hand|arm)`, (m, x) => (age(x) === "old" || hurt(x, m) ? null : `weakness of ${sideOf(m)} hand${time(m)}`)),
      rule(`(?:${THING}(?:,? and ${THING})? (?:(?:is|are|keeps?|always|all|just|suddenly) )*(?:fall(?:s|ing)?|fell|drop(?:s|ped|ping)?|slip(?:s|ped|ping)?)(?: down| off)?|(?:dropp?(?:s|ed|ing)?|lets? fall|letting fall) (?:(?:a|the|his|her|all) )*${THING}) (?:from|off|out of|with|in) ${OWN}(?:${LIMB}|hands?)`, (m, x, g, b) => { if (age(x) === "old" || hurt(x, m) || /\b(?:on|onto) (?:the |his |her |my )?(?:left |right )?(?:foot|toe|leg|head)\b/i.test(x.all)) return null; const side = sideOf(m); return side !== "one" || /\bone\b/i.test(m) ? `weakness of ${side} hand${time(m)}` : age(x) === "new" ? `weakness of one hand${time(m)}` : null; }),
      rule(`(?:(?:has|have|had|with|got|sudden(?:ly)?|he|she) )*(?:no|zero|nil|lost|loss of|less|reduced|decreased|poor|losing|loses|without|lack of)(?: (?:any|all|its|much|the|his|her|their|my|of))* ${POWER} (?:(?:in|of|on|at|over|from) )+${OWN}${LIMB}`, oneLimb(true)),
      rule(`${OWN}(${PART}),? ${HOW}(?:drag(?:s|ged|ging)?|${NO_POWER}|${WEAK}|${NUMB}) (?:on|of|at) (?:the |his |her |my )?(left|right)(?: (?:hand )?side)?(?! (?:face|hand|arm|leg|foot|knee|hip|thigh|toe|finger|thumb|sole))`, (m, x, g, b) => (OF.test(b) || hurt(x, m) || giddy.test(x.all) || age(x) === "old" ? null : `${numbIn.test(m) ? "numbness" : "weakness"} of ${g[1].toLowerCase()} ${partOf(g[0])}${time(m)}`)),
      rule(`${OWN}${LIMB},? ${HOW}(?:giv(?:es|ing) (?:no (?:support|strength)|way|out)|gave (?:way|out)|buckl(?:es?|ed|ing)|drag(?:s|ged|ging)?|${NT} (?:hold|support|carry|bear|tak)(?:e|ing)?(?: (?:him|her|me|up|the|his|my|body|weight|own))*)|drag(?:s|ged|ging)? ${OWN}${SIDE}[- ](?:leg|foot)`, (m, x, g, b) => (age(x) === "new" && !giddy.test(x.all) ? oneLimb(true)(m, x, g, b) : null)),
      rule(`(?:below|lower) (?:(?:half|part|portion|side|of|the|his|her|my) )*body,? ${HOW}(?:${NUMB}|${NO_POWER}|${IS_WEAK})`, (m, x) => (AFTER_BLOCK.test(x.all) || age(x) === "old" ? null : numbIn.test(m) ? `numb below waist${time(m)}` : `both legs weak${time(m)}`)),
      rule(`(?:(?:whole|entire|full|all|his|her|my|the) )*body,? ${HOW}(?:paraly[sz]ed|dead|${NT} mov(?:e|es|ing)|${CANNOT} (?:be )?mov(?:e|ed|ing))(?: at all)?|${CANNOT} mov(?:e|ing) (?:(?:his|her|my|the) )*(?:whole |entire |full )?body`, (m, x) => (age(x) !== "new" || /\b(?:left|right|one|half|side)\b/i.test(x.part) || giddy.test(x.all) || HURTS.test(x.all.replace(NOT_THERE, " ")) ? null : `weakness of both legs and arms${time(m)}`)),
      // one side of the body
      rule(`(?:${NUMB}|${WEAK}) (?:(?:of|in|on|over|the|his|her|my) )*(left|right) (?:side (?:of )?(?:the |his |her |my )?)?(?:cheek|face|lips?|mouth)(?:,? and | ?& ?|, ?)(?:(?:the|his|her|my) )*(?:\\1 )?(?:hand|arm|leg|foot|fingers)|(left|right) (?:side (?:of )?(?:the |his |her |my )?)?(?:cheek|face|lips?|mouth)(?:,? and | ?& ?|, ?)(?:(?:the|his|her|my) )*(?:\\2 )?(?:hand|arm|leg|foot|fingers),? ${HOW}(?:${NUMB}|${IS_WEAK})`, (m, x, g) => (hurt(x, m) || age(x) === "old" ? null : `${numbIn.test(m) ? "numbness" : "weakness"} of ${(g[0] || g[1]).toLowerCase()} side${time(m)}`)),
      rule(`(?:(?:left|right|one|half)(?: (?:side|half))?(?: of)?(?: the| his| her| my)? body(?: side)?|(?:left|right|one) (?:side|half)(?! of)),? ${HOW}(?:${NO_POWER}|${IS_WEAK}|${NUMB})`, (m, x, g, b) => (OF.test(b) || /\bgone$/i.test(m) || (HURTS.test(x.part.replace(NOT_THERE, " "))) ? null : `${numbIn.test(m) ? "numbness" : "weakness"} of ${sideOf(m)} side${time(m)}`)),
      rule(`(?:sudden(?:ly)? )?(${WEAK}|numbness|numb|tingling|no ${POWER}|loss of ${POWER}|no (?:feeling|sensation)|loss of (?:feeling|sensation))(?: (?:on|in|of|over|at|all|down|along|the|his|her|my))* (left|right|one) (?:hand )?(?:sided?|half)(?! (?:of (?:the |his |her |my )?)?(?:face|head|neck|chest|abdomen|back|belly|mouth|tongue|jaw|lips?|cheeks?|nose|throat|buttocks?|thigh|foot|leg|arm|hand|scrotum|ear|eye|teeth|gums?))`, (m, x, g) => `${/numb|tingl|feeling|sensation/i.test(g[0]) ? "numbness" : "weakness"} of ${sideOf(g[1])} side${/sudden/i.test(m) ? " sudden onset" : ""}`),
      rule(`(?:left|right|lt|rt) (?:upper|lower) limb,? ${HOW}${IS_WEAK}`, (m, x) => (hurt(x, m) ? null : `weakness of ${sideOf(m)} ${partOf(m)}${time(m)}`)),
      rule(`(?:sudden(?:ly)? )?(?:weakness|weak|paralysis) (left|right|lt|rt) (${PART})`, (m, x, g) => `weakness of ${sideOf(g[0])} ${g[1]}${/sudden/i.test(m) ? " sudden onset" : ""}`),
      // both legs, or all four
      rule(`(?:(?:feels?|looks?|lies|hangs|is) )*(?:like |as )?(?:a )?rag ?doll`, () => "floppy"),
      rule(`(?<!(?:left|right|one)[^\\S\\n]+)${BOTH}${LEGS},? ${HOW}(?:${NO_POWER}|buckl(?:e|es|ed|ing)|giv(?:e|es|ing) (?:way|out|up)|gave (?:way|out|up)|fold(?:s|ed|ing)?(?: up)?|bend(?:s|ing)? (?:(?:by|on) (?:their|its|his|her|my)? ?(?:own|themselves|itself))|collaps(?:e|es|ed|ing)|${NT} (?:hold|support|carry|bear|tak)(?:e|ing)?(?: (?:him|her|me|up|the|his|my|body|weight|own))*)`, (m, x, g, b) => { if (OF.test(b) || (/\bgone$/i.test(m) && age(x) !== "new") || hurt(x, "leg") || /\b(?:feels?|felt|feeling|goes|going)\b.*\bdead\b/i.test(m)) return null; if (/\bknees\b|bend|give|giving|gave|buckl|fold|collaps/i.test(m) && (age(x) !== "new" || giddy.test(x.all))) return null; const low = /legs|feet|lower|knees|(?<!upper )limbs/i.test(m), up = /hands|arms|upper/i.test(m); return `${low && up ? "weakness of both legs and arms" : low ? "both legs weak" : "both arms weak"}${time(m)}`; }),
      rule(`${BOTH}(?:legs|lower limbs),? ${HOW}(?:weak|weaker|paraly[sz]ed)(?! (?:after|from|due|because))${OTHERS}`, (m, x, g, b) => (age(x) !== "new" || hurt(x, "leg") || /^(?:both )?legs (?:are )?weak$/i.test(m) || /(?:hands|arms) (?:and|n|&) $/i.test(b) ? null : `legs weak${time(m)}`)),
      rule(`${BOTH}(?:(?:hands|arms) (?:and|n|&) (?:feet|legs)|(?:feet|legs) (?:and|n|&) (?:hands|arms)) ${HOW}${WEAK}|${WEAK} (?:(?:of|in) )?${BOTH}(?:(?:hands|arms) (?:and|n|&) (?:feet|legs)|(?:feet|legs) (?:and|n|&) (?:hands|arms))`, (m, x) => (hurt(x, "leg") ? null : `weakness of both legs and arms${time(m)}`)),
      rule(`(?:(?:has|have|had|with|got|sudden(?:ly)?|he|she) )*(?:no|zero|nil|lost|loss of|less|reduced|decreased|poor|losing|loses|without|lack of)(?: (?:any|all|its|much|the|his|her|their|my|of))* ${POWER} (?:(?:in|of|on|at|over|from) )+${BOTH}(?:legs|lower limbs|limbs)`, (m, x) => (hurt(x, "leg") || age(x) === "old" ? null : `both legs weak${time(m)}`)),
      rule(`(?<=(?:legs|limbs|feet) (?:(?:are|feel|felt|were|very|so|both) )*)heavy(?= (?:after|from|due to|because of|on) (?:the |a |long |hard |farm |much |heavy )*(?:walk|work|farm|exerc|climb|trek|stand|duty|play|run|labou?r))`, () => "tired"),
      rule(`${CANNOT} (?:lift|rais|mov|us|control)(?:e|ing)?(?: up)? ${BOTH}(?:(?:hands|arms) (?:and|n|&|or) (?:his |her |my )?(?:feet|legs)|(?:feet|legs) (?:and|n|&|or) (?:his |her |my )?(?:hands|arms))`, (m, x) => (hurt(x, "leg") || age(x) === "old" ? null : `weakness of both legs and arms${time(m)}`)),
      rule(`${CANNOT} (?:lift|rais|mov|us|control)(?:e|ing)?(?: up)? ${BOTH}(?:legs|lower limbs|limbs|knees)`, (m, x) => (hurt(x, "leg") ? null : `both legs weak${time(m)}`)),
      rule(`(?:falls?|falling|fell|collaps(?:es?|ed|ing)|drops? down|sinks? down)(?: (?:down|again|and|often|repeatedly|(?:every|each) time|over|always|to (?:the )?(?:ground|floor)))* (?:(?:when|while|whenever|if|as soon as|after|on|he|she|trying|tries|made|we|make|him|her|to|is) )+(?:stand(?:s|ing)?|get(?:s|ting)? up|rising)(?: up)?`, (m, x) => (age(x) !== "new" || giddy.test(x.all) || HURTS.test(x.all.replace(NOT_THERE, " ")) ? null : `cannot stand${time(m)}`)),
      rule(`(?:(?:is |was )?not|does not|did not|does ?n['’]? ?t|no longer) walk(?:s|ing)?(?! (?:yet|properly|well|straight|long|far|much|fast))`, (m, x) => (legsFail(m, x) && !/\b(?:fever|stopped walking)\b/i.test(x.all) ? `stopped walking not walking${time(m)}` : null)),
      rule(`(?:can ?not|ca ?n ?['’]? ?t|could not|could ?n ?['’]? ?t|(?:is |was )?(?:not|no longer) able to|(?:is |was )?unable to) walk(?:ing)?(?! (?:yet|properly|well|straight|long|far|much|fast|alone|up|down|without|due|because|more|for))`, (m, x) => (legsFail(m, x) && !/\b(?:fever|stopped walking)\b/i.test(x.all) ? `stopped walking cannot walk${time(m)}` : null)),
      rule(`(?:(?:was|used to|could|had been) walk(?:ing)?(?: (?:well|before|normally|alone|nicely|earlier))*,? (?:(?:but|and|now|only|just|he|she|is) )*|(?:went|gone|going|has gone) back to |now (?:only|just) )(?:crawl(?:s|ing)?|creep(?:s|ing)?|sits|sitting|lies|lying)(?: only)?`, (m, x) => (legsFail(m, x) ? `stopped walking not walking${time(m)}` : null)),
      rule(`(?:stopped|no longer|${NT}) stand(?:ing|s)?(?: up)?(?! (?:for|long|yet|alone|on one))`, (m, x) => (legsFail(m, x) && !/^(?:can|could)/i.test(m) ? `cannot stand${time(m)}` : null)),
      rule(`${CANNOT} (?:get(?:ting)? (?:up|out) (?:of|from) (?:the )?bed|mov(?:e|ing) (?:from|out of|in) (?:the )?bed)`, (m, x) => (legsFail(m, x) ? `cannot stand${time(m)}` : null)),
      rule(`(?:climbing (?:up )?(?:the )?(?:stairs?|steps?)|going up ?stairs|(?:getting|standing|rising)(?: up)? (?:from|off) (?:the |a )?(?:squat(?:ting)?|sitting|floor|chair|ground|toilet|latrine|stool|seat|bed)(?: position)?),? ${HOW}(?:difficult|hard|impossible|${NT} possible|a (?:problem|struggle))|(?:${CANNOT}|${NT}) (?:(?:properly|even) )*(?:climb(?:ing)?(?: up)?(?: the)? (?:stairs?|steps?|staircase|hill|uphill|slope)|(?:go(?:ing)?|walk(?:ing)?) (?:up(?:stairs|hill)?|up the stairs|up the steps)|(?:get(?:ting)?|stand(?:ing)?|ris(?:e|ing)|com(?:e|ing))(?: up)? (?:from|after|off) (?:the |a |his |her )?(?:squat(?:ting)?|sitting|floor|chair|ground|toilet|latrine|low stool|stool|seat)(?: position)?|squat(?:ting)?(?: down)?)`, (m, x) => (legsFail(m, x) && !/acuteweak/.test(x.all) ? `cannot get up from squatting acuteweak${time(m)}` : null)),
      rule(`(?:walk(?:s|ing)?|gait) (?:(?:is|and|while|always|keeps?) )*(?:lean|tilt|veer|drift|sway|stagger|pull)(?:s|ing|ed)?(?: over| more)? (?:to|towards?|on) (?:the |his |her )?(?:left|right|one)(?: side)?|(?:lean|tilt|veer|drift|sway|stagger|pull)(?:s|ing|ed)?(?: over)? (?:to|towards?) (?:the |his |her )?(?:left|right|one)(?: side)? (?:(?:while|when|on|during) )*walking`, (m, x) => (age(x) !== "new" || HURTS.test(x.all.replace(NOT_THERE, " ")) || BLOW.test(x.all) ? null : `unsteady walking${time(m)}`)),
      // a face pulled to one side, a mouth that leaks
      rule(`(?:(?:left|right|one|half)(?: side| half)?(?: of)?(?: the| his| her| my)? )?${FACE},? ${HOW}(?:${DEVIATED}(?: (?:${TO_SIDE}))?|(?:${WENT} )(?:${TO_SIDE})|${NO_POWER})`, (m, x, g, b) => (notFace(x) || OF.test(b) || age(x) === "old" || /\b(?:dead|soft|loose|gone|hanging|hangs)$/i.test(m) && !/\b(?:left|right|one|half)\b/i.test(m) || /\b(?:cannot|unable|not able|difficult\w*|trouble)\b/i.test(m) || (/droop|sag/i.test(m) && !/\b(?:left|right|one|half|side|sideways)\b/i.test(m)) ? null : `facial deviation${time(m)}`)),
      rule(`(?:left|right|one|half)(?: side| half)?(?: of)?(?: the| his| her| my)? (?:mouth|face|lips?|cheek),? ${HOW}(?:${WENT}|sunk(?:en)?)(?: (?:down|off))?(?! (?:red|pale|blue|white|dark|yellow|hot|cold|numb|swollen|itchy|dry))`, (m, x, g, b) => (notFace(x) || OF.test(b) || age(x) === "old" ? null : `facial deviation${time(m)}`)),
      rule(`(?:mouth|face|lips?) ${HOW}(?:shifted|displaced|pulled|dragged|not in (?:its |the )?(?:place|position))`, (m, x, g, b) => (notFace(x) || OF.test(b) || age(x) !== "new" ? null : `facial deviation${time(m)}`)),
      rule(`${CANNOT} (?:smile|smiling|clos(?:e|ing) (?:the |his |her )?mouth|mov(?:e|ing) (?:the |his |her )?(?:face|lips?|mouth))(?: (?:properly|(?:on|of|to|with|from) (?:the |his |her )?(?:left|right|one|other)(?: side)?))+|(?:left|right|one) (?:side|half) (?:of )?(?:the |his |her )?smile ${HOW}(?:${NT} \\p{L}+|weak|lost|gone)`, (m, x) => (notFace(x) ? null : `facial deviation${time(m)}`)),
      rule(`(?:crooked|twisted|lopsided|slanted|tilted|bent|distorted|uneven) (?:mouth|face|smile|lips?)`, (m, x) => (notFace(x) || age(x) === "old" ? null : "facial deviation")),
      rule(`(?:(water|food|tea|soup|drinks?|liquids?|fluids?|rice|ara|saliva|milk|spit)(?: (?:is|are|keeps|also|and|food|water|always|just|it|stays?|remains?|collects?|sticks?))*|(drool(?:s|ing)?|dribbl(?:es?|ing))(?: (?:water|food|saliva|tea))?)(?: (?:fall(?:s|ing)?|leak(?:s|ing)?|drip(?:s|ping)?|dribbl(?:es?|ing)|spill(?:s|ing)?|com(?:es?|ing)|flow(?:s|ing)?|runs?|running|escap(?:es?|ing)|pour(?:s|ing)?|drool(?:s|ing)?)(?: out| down)*)?(?: (?:from|of|at|through|on|out|by|the|a|his|her|my))+ ((?:(?:one|left|right) )?(?:corner|side|angle))(?: of)?(?: the| his| her| my)? (?:mouth|lips?)`, (m, x, g) => (notFace(x) || age(x) === "old" || ((/saliva|milk|spit/i.test(g[0] || "") || g[1]) && !/one|left|right/i.test(g[2])) || /cut|wound|crack/i.test(x.all) ? null : `mouth drooping${time(m)}`)),
      rule(`${CANNOT} (?:hold|keep) (?:water|food|tea|air) in (?:the |his |her |my )?(?:mouth|cheeks?)|${CANNOT} (?:whistle|puff (?:the |his |her |my )?cheeks?)`, (m, x) => (notFace(x) || age(x) !== "new" ? null : `mouth drooping${time(m)}`)),
      // speech
      rule(`(?:speech|words?|talk(?:s|ing)?|speak(?:s|ing)?|pronunciation) ${HOW}(?:${NT} (?:(?:at all|very|so|that|coming|being) )*(?:clear(?:ly)?|proper(?:ly)?|understandable|understood|normal(?:ly)?|well)|un ?clear(?:ly)?|thick|jumbled(?: up)?|mixed(?: up)?|muddled|disturbed|affected|heavy|lost|gone|absent|broken|slurr(?:ing|y)|incoherent(?:ly)?|like (?:a )?drunk\\p{L}*(?: (?:man|person|people))?)|mumbl(?:es?|ing)(?: (?:words|speech))?|(?:un ?clear|thick|jumbled|incoherent|muddled|heavy|broken) (?:speech|words|talk(?:ing)?)|(?:${CANNOT}|${NT}) (?:being )?(?:speak|talk|pronounce|say)(?:ing)?(?: words| anything)? (?:clear(?:ly)?|proper(?:ly)?|normal(?:ly)?)`, talk("slurred speech")),
      rule(`(?:words?|speech|sentences?) ${HOW}(?:${NT} (?:being )?(?:com(?:e|ing)|form(?:ing)?|get(?:ting)?)|stuck|stopped coming|stopped)(?: (?:out|from|of|to|the|his|her|mouth|properly|easily|at all))*|${CANNOT} (?:bring|get|form|say|pronounce|utter|express|make|produce|find)(?:ing)? (?:(?:the|any|out|his|her|right|proper|a|single|even) )*(?:words?|sentences?|speech)(?: out)?|search(?:es|ing) for words|forgets? words`, talk("cannot find words")),
      rule(`${CANNOT} (?:even )?(?:say|tell|give|speak)(?:ing)? (?:(?:us|me) )?(?:(?:his|her|my|the|own) )+name`, (m, x) => (age(x) === "new" ? talk("cannot find words", true)(m, x) : null)),
      rule(`(?:talk|speak|say|utter)(?:s|ing)? (?:(?:some|only|all|in|wrong|with|sort|of) )*(?:nonsense|non sense|rubbish|gibberish|garbage|(?:wrong|meaningless|strange|mixed up|jumbled) (?:words|things)|wrong words|meaningless(?:ly)?|irrelevant(?:ly)? words)|(?:talk|speech|words?|speaking|talking) ${HOW}(?:${NT} mak(?:e|es|ing) (?:any )?sense|nonsense|meaningless)|${NT} mak(?:e|es|ing) (?:any )?sense|mak(?:es?|ing) no sense|(?:uses?|using|says?|saying) (?:the )?wrong words|${CANNOT} understand(?:ing)? (?:what (?:we|people|others|they|i|is)[^,.;\\n]{0,15}|words|speech|us|anyone|others)`, talk("garbled speech", true)),
      rule(`(?:tongue ${HOW}(?:heavy|twisted|deviat\\p{L}*|not moving(?: properly)?|stuck|(?:${WENT} )?(?:${TO_SIDE}))|heavy tongue|heaviness (?:of|in) (?:the |his |her )?tongue)`, talk("slurred speech")),
      // eyelids, neck, swallowing, voice
      rule(`(?:(?:drooping|droopy|drooped|falling|sagging|closing|half[- ]closed|half[- ]shut) (?:(?:of|both|the|his|her|my|two|left|right|one) )*${LIDS}|heavy (?:upper )?(?:eye ?)?lids?|(?:(?:both|left|right|one|his|her|my|the) )*${LIDS} ${HOW}(?:droop(?:y|s|ing|ed)?(?: down)?|clos(?:es?|ing|ed)?(?: down| off| up)? (?:by (?:themselves|themself|itself|its own)|on (?:their|its|his|her|my) own|automatically|without control|again and again)|(?:fall(?:s|ing)?|fell|com(?:es?|ing)) (?:down|shut|closed)|fall(?:s|ing)?|sag(?:s|ging)?|shutting|half[- ](?:closed|shut|open)|${NT} (?:stay(?:ing)? |keep(?:ing)? |remain(?:ing)? )?open(?:ing)?(?: (?:fully|properly|completely|well))?|(?:cannot|can not) (?:be (?:opened|lifted|kept open)|open|stay open|lift)))`, lids),
      rule(`(?:(?:both|left|right|one|his|her|my|the|upper) )*(?:lids?|eye ?lids?) ${HOW}(?:heavy|weak|dropped|dropping|down|low|lowered|paraly[sz]ed)${OTHERS}|${CANNOT} (?:(?:fully|properly|even) )*(?:lift|rais|keep|hold)(?:e|ing)? (?:(?:up|both|the|his|her|my|upper) )*(?:eye ?lids?|lids?)(?: up| open)?|${CANNOT} (?:keep|hold) (?:(?:both|the|his|her|my) )*eyes open|${CANNOT} (?:(?:fully|properly) )+open (?:(?:both|the|his|her|my) )*(?:eyes|eye ?lids?)|${CANNOT} open (?:(?:both|the|his|her|my) )*(?:eyes|eye ?lids?) (?:fully|properly|completely|wide)`, lids),
      rule(`(?:${CANNOT}|${NT}) (?:(?:properly|even|able to) )*(?:hold|keep|lift|rais|support|control|carry)(?:e|ing)? (?:(?:up|his|her|the|my|own) )*(?:head|neck)(?: (?:up|straight|steady|upright|properly|erect|high))*|(?:neck|head) ${HOW}(?:${NT} (?:hold(?:ing)?|stay(?:ing)?|support(?:ing)?)(?: (?:up|straight|steady|upright|head))*|(?:fall(?:s|ing)?|fell|dropp?(?:s|ed|ing)?|hang(?:s|ing)?|flopp?(?:s|ed|ing)?|droop(?:s|ing)?|lolling|lolls|bend(?:s|ing))(?: (?:down|forward|forwards|back|backwards?|to one side|to the side|over|by itself))+|flopp?(?:y|ing|s)|soft|loose|${NT} (?:steady|stable|straight|upright)|unsteady|${NO_POWER})|neck ${HOW}(?:fall(?:s|ing)?|dropp?(?:s|ed|ing)?|hang(?:s|ing)?|droop(?:s|ing)?)|no neck (?:control|holding|strength|power)|(?:lost|loss of) (?:neck|head) (?:control|holding)`, (m, x) => (age(x) === "old" || (/^neck (?:is |was )?soft$/i.test(m.trim()) && !/\b(?:ptosis|droop\w*|double vision|diplopia|swallow\w*|dysphagia|slur\w*|snake|krait|weak\w*|floppy)\b/i.test(x.all)) || /\b(?:neck pain|pain in (?:the )?neck|stiff(?:ness)?|neck ache|swelling|lump|wound|injur\w*|fell|accident|yet|not yet|developmental|delay\w*|hair|head ?ache|pillow)\b/i.test(x.all) || (/\b(?:control|steady|stable|straight|upright|unsteady)\b/i.test(m) && age(x) !== "new") || (/steady|stable/i.test(m) && giddy.test(x.all)) ? null : `cannot hold head up${time(m)}`)),
      rule(`neck ${HOW}(?:weak|weaker|powerless)${OTHERS}`, (m, x) => (age(x) === "old" || /\b(?:pain|stiff\w*|swelling|lump|injur\w*|fell|accident)\b/i.test(x.all) ? null : `cannot hold head up${time(m)}`)),
      rule(`(?:see(?:s|ing|n)?|saw) (?:(?:everything|things|objects|all|people|as|in) )*(?:double|two of (?:everything|every thing|things|a thing|one thing|them|each|every \\p{L}+|me|us)|two images|two['’]?s)|(?:things|objects|everything|one thing|one person|people) (?:(?:is|are|looks?|appears?|seen|seems?|as|like) )+(?:double|two)|one (?:thing|person|object) (?:(?:is|looks?|appears?|seen|seems?|as|like) )+two`, () => "double vision"),
      rule(`(?:water|food|liquids?|fluids?|tea|drinks?|soup|rice|whatever (?:he|she) (?:drinks|eats)) (?:(?:is|are|keeps?|also|just) )*(?:com(?:es?|ing)|go(?:es|ing)|leak(?:s|ing)?|regurgitat(?:es?|ing)|escap(?:es?|ing)|flow(?:s|ing)?|runs?|running)(?: (?:out|back|up|down))* (?:through|from|out of|of|by|via|into) (?:the |his |her |my )?(?:nose|nostrils?)`, (m, x) => (/\b(?:vomit\w*|runny|cold|sneez\w*|cough\w*|cleft|since birth)\b/i.test(x.all) ? null : `nasal regurgitation${time(m)}`)),
      rule(`(?:food|water|liquids?|tea|saliva|rice|it) (?:(?:is|keeps?|always) )*(?:go(?:es|ing)|went|enter(?:s|ing)?) (?:(?:in|into|to|down|inside|the|his|her|my) )*(?:wind ?pipe|air ?pipe|lungs?|wrong (?:way|pipe|hole|side))(?: (?:when|while|on) (?:eating|drinking|swallowing))?`, (m, x) => (age(x) === "old" ? null : `choking on water${time(m)}`)),
      rule(`(?:slept|sleeping|sleeps?)(?: (?:last|night|yesterday|in|on|at|the|a|an|his|her|their|my|open|near|under|over|bare|mud|muddy|paddy|rice|maize|cow|farm|bamboo|temporary))* (?:floor|ground|fields?|paddy|huts?|farm|forest|jungle|tent|shed|cowshed|mat|outside|outdoors|open|verandah?|veranda|barn|orchard|garden)`, () => "slept on the floor"),
      rule(`chok(?:es|ing|ed) (?:(?:on|with|while|when|whenever|even|his|her|own|the|he|she|trying|to) )+(?:water|food|drink(?:s|ing)?|eat(?:s|ing)?|swallow(?:s|ing)?|saliva|liquids?|fluids?|tea|milk|soup)`, (m, x) => (/\b(?:sore throat|throat pain|tonsil\w*|stuck|bone|coin|seed|nut|suddenly while eating|blue|cannot breathe)\b/i.test(x.all) || age(x) === "old" ? null : `choking on water${time(m)}`)),
      rule(`voice ${HOW}(?:weak|feeble|faint|low|soft|small|nasal|thin|coming (?:from|through) (?:the )?nose|not (?:strong|loud|coming(?: out)?)|going down)|(?:faint|feeble|low|soft|nasal|weak) voice`, (m, x) => (NOT_TALK.test(x.all) || /\b(?:cold|cough\w*|runny nose|shout\w*|singing|throat)\b/i.test(x.all) || age(x) === "old" ? null : `weak voice${time(m)}`)),
      // numb: the seat, a line on the trunk, going up
      rule(`${NUMB} ${NO_NO}${SEAT}|${SEAT} (?:(?:area|region|skin|is|are|feels?|became|gone|went|getting|has|have|all|completely) )*${NUMB}`, (m, x) => (AFTER_BLOCK.test(x.all) ? null : `numb between the legs${time(m)}`)),
      rule(`(?:${CANNOT}|${NT}) (?:feel|felt|sense|know|notice)(?:ing)? (?:(?:when|while|if|anything|it|the|that|any|he|she|i|is|are) )*${PASS}|no (?:feeling|sensation) (?:(?:when|while|of|on|during|in) )+${PASS}|(?:feeling|sensation) (?:of|when|while|on|during) ${PASS} (?:is |has )?(?:lost|gone|absent|reduced|less)|(?:not (?:even )?aware|unaware|no awareness) (?:(?:of|when|while|that|he|she|is|was|has) )*${PASS}`, (m, x) => (AFTER_BLOCK.test(x.all) || (/aware/i.test(m) && /\b(?:fits?|seizures?|convuls\w*|unconscious|fainted|sleep\w*|bed|night|dementia|drunk|alcohol)\b/i.test(x.all)) ? null : `numb between the legs${time(m)}`)),
      rule(`(?:pass(?:es|ing|ed)?|leak(?:s|ing|ed)?|los(?:es?|ing)|lost|soil(?:s|ing|ed)?)(?: (?:of|his|her|the|loose))* (?:stools?|motions?|f(?:a?e)?eces|latrine)(?: (?:in|on|his|her|my|the|pants|clothes|bed|trousers|gho|kira))*,? (?:without (?:(?:his|her|my|any|even) )*(?:knowing|feeling|noticing|control|awareness|reali[sz]ing|knowledge|sensation)|unknowingly|unaware|unconsciously)|(?:stools?|motions?) (?:(?:is|are|keeps?|comes?|coming|passes|passing|passed|leaks?|leaking|falls?|goes|going|out|down) )+(?:without (?:(?:his|her|my|any|even) )*(?:knowing|feeling|noticing|control|awareness|reali[sz]ing|knowledge|sensation)|unknowingly|by itself|on its own)|soil(?:s|ing|ed)? (?:(?:his|her|the|my|own) )*(?:clothes|clothing|pants|trousers|bed|underwear|himself|herself|myself|gho|kira) (?:without (?:(?:his|her|my|any|even) )*(?:knowing|feeling|noticing|reali[sz]ing)|unknowingly)|${CANNOT} (?:control|hold)(?:ling|ing)? (?:(?:his|her|the|my|back) )*(?:stools?|motions?)`, m => `stool incontinence${time(m)}`),
      rule(`(?:urine|pee) (?:(?:is|are|keeps?|comes?|coming|passes|passing|passed|leaks?|leaking|falls?|goes|going|out|down) )+(?:without (?:(?:his|her|my|any|even) )*(?:knowing|feeling|noticing|awareness|reali[sz]ing|knowledge|sensation)|unknowingly)`, m => `urinary incontinence${time(m)}`),
      rule(`(?:${NUMB}|dead)(?: (?:is|all|body|skin|legs|everything|in|of|area|completely|both|the))* (?:from |below |under |beneath |up ?to |till |until |down from )+(?:(?:the|his|her|my|level|of) )*${TRUNK}(?: (?:down(?:wards?)?|below|onwards?|level|to (?:the )?(?:feet|toes|legs)))*|(?:from |below |under |beneath )+(?:(?:the|his|her|my) )*${TRUNK}(?: (?:down(?:wards?)?|below|onwards?|to (?:the )?(?:feet|toes)))*,? (?:(?:is|are|all|everything|completely|both|legs|feels?|became|went|gone|it|body) )*(?:${NUMB}|dead)`, (m, x) => (AFTER_BLOCK.test(x.all) ? null : `numb below waist${time(m)}`)),
      rule(`(?:${NUMB}|${WEAK}|loss of ${POWER})(?: (?!(?:pain|hand|arm)[^\\S\\n])(?:[\\p{L}]+)){0,5}?,? ${RISE} (?:${UPTO})`, rises),
      rule(`(?:feet|toes|soles|legs) ${HOW}(?:${NUMB}|${WEAK}|tingly)(?: (?:${WHEN}))?,? (?:(?:and|then|now|but|which|that|is|it) )*${RISE} (?:${UPTO})`, rises),
      rule(`(?:both|two) (?:(?:the|his|her|my|of) )*(?:legs|lower limbs|thighs) ${HOW}(?:${NUMB})|(?:${NUMB})(?: (?:in|of|on|over|the|his|her|my|down))* (?:both|two) (?:(?:the|his|her|my|of) )*(?:legs|lower limbs|thighs)`, (m, x) => (/\bback ?(?:pain|ache)|pain (?:in )?(?:the )?(?:lower )?back\b/i.test(x.all) && age(x) !== "old" ? `both legs numb${time(m)}` : null)),
      rule(`(?:both|two) (?:(?:the|his|her|my|of) )*feet ${HOW}(?:${NUMB})|(?:${NUMB})(?: (?:in|of|on|over|the|his|her|my))* (?:both|two) (?:(?:the|his|her|my|of) )*feet`, (m, x) => (/\bback ?(?:pain|ache)|pain (?:in )?(?:the )?(?:lower )?back\b/i.test(x.all) && age(x) === "new" ? `both legs numb${time(m)}` : null)),
      rule(`(?:two|three|four|five|six|\\d{1,2}|several|many|other|all|both|whole|some)(?: (?:other|more|of|the|his|her|same|in|from))* (?:family members?|family|members|relatives|people|persons|monks|students|friends|workers|brothers|sisters|neighbours|guests|house\\p{L}*)|(?:family|friends|brother|sister|wife|husband|mother|father|others|relatives)(?: (?:members?|who|ate|the|same|food|it))* (?:also|too|ill|sick|has the same|have the same|have same|has same)`, (m, x) => (/\b(?:double vision|diplopia|droop\w*|eye ?lids?|swallow\w*|weak voice)\b/i.test(x.all) ? `${m} family also ill` : null)),
      // a limb without blood
      rule(`(?:(?:left|right|lt|rt|one|both|his|her|the|my|all) )*${ENDS}(?: (?:of|on) (?:the )?(?:left|right)(?: side| foot| hand| leg)?)?,? ${AND}${LOOK}(?:,? ${AND}${LOOK})*(?=\\s*(?:$|[^\\p{L}\\s]|(?:since|from|for|x|and|with|after|on|in|at|now|today|yesterday|this|last|suddenly|sudden|cannot|no|but|or|foot|feet|toes?|fingers?|hands?|legs?|arms?|limbs?)(?!\\p{L})))`, bloodless),
      rule(`(?!(?:pain|hurt|aching|numb))${LOOK}(?:,? ${AND}${LOOK})* (?:(?:of|in|the|his|her|my|left|right|lt|rt|one|both) )*${ENDS}`, bloodless),
      rule(`(?:severe|terrible|unbearable|excruciating|very bad|intense|sudden) (?:sudden |severe )?pain (?:in|of|over) ${OWN}(?:left |right |one |whole )*(?:leg|foot|calf|arm|hand|lower limb|upper limb|limb|toes|fingers)`, (m, x) => (!/bloodless/.test(x.all) && age(x) === "new" && /\b(?:severe|terrible|unbearable|excruciating|very bad|intense)\b/i.test(x.all) && /\b(?:(?:cannot|can not|can['’]?t|unable to|not able to|no) feel\w*|numb|no sensation|no pulse|pulse absent|cold)\b/i.test(x.all) && !/\b(?:back|sciatica|shooting|electric|current|swollen|swelling|fever|red)\b/i.test(x.all) && !BLOW.test(x.all) && !notCold.test(x.all) ? `${m} bloodless` : null)),
      // said to be new: the stroke line then stands, whatever is old in the story ("right side weak since morning", stroke 5 years ago)
      rule(`(?:weakness|numbness) of (?:left|right|one) (?:side|arm|leg|hand)|(?:left|right|one)[- ]sided? weakness|hemiplegia|hemiparesis|facial deviation|mouth drooping|slurred speech|cannot find words|garbled speech`, (m, x) => { const t = x.part.replace(/\bnewtoday\b/g, ""); return !/newtoday/.test(x.all) && (NEW.test(t) || (NEW.test(x.all) && !OLD.test(x.all))) && !OLD.test(t) && !hurt(x, m) ? `newtoday ${m}` : null; }),
      // gone within minutes or hours
      rule(`${BRIEF}(?:[ ,]+(?:${WHEN}|then|and|but|now|later|it|he|she|is|was|after that|again|all))*[ ,]+${WELL}|${WELL} (?:again )?(?:after|in|within) (?:(?:about|around|a|few|some|half|an) )*(?:\\d{1,2} ?)?(?:minutes?|mins?|min|hours?|hrs?|hr)`, (m, x) => (SPELL.test(x.all) && !NOT_TIA.test(x.all) && !/briefspell/.test(x.all) ? `${m} briefspell` : null)),
    ];
  })();
  /* ---------- everyday speech about a mind that is not clear, a sleep that is not sleep ----------
     "not himself since morning", "talking but not making sense", "family could not wake him", "too sleepy to suck": each
     becomes one of a few plain words that the files know: confused, abnormal behaviour, seeing things, drowsy,
     unconscious, not waking for feeds; forgetful when it has lasted for months. "Not responding to treatment", a tablet
     that makes drowsy and "confused about the dose" are taken out first. A faint that is over stays a faint. */
  const MINDFUL = (() => {
    const re = t => new RegExp(`(?<![\\p{L}\\d'’])(?:${t.replace(/\[([-,]?) ([-,]?)\]/g, "[$1\\x20\\t$2]").replace(/ \?/g, "[^\\S\\n]*").replace(/ /g, "[^\\S\\n]+")})(?![\\p{L}\\d])`, "giu");
    const AGE = /\b(?:aged? )?\d+(?:\.\d+)?[\s-]*(?:years?|yrs?|yr|y|months?|mths?)[\s-]*(?:old|aged?|male|female|man|woman|boy|girl|lady|gentleman|m|f)\b|\b(?:pregnant|pregnancy|amenorrh\w+|gestation)\s*(?:(?:for|since|of|x|about)\s*)?\d+\s*(?:months?|weeks?)\b|\b\d+\s*(?:months?|weeks?)\s*(?:pregnant|pregnancy|of pregnancy|gestation|amenorrh\w+)\b/gi;
    const near = (s, i, n) => { const a = Math.max(...[...".;\n!?"].map(c => s.lastIndexOf(c, i - 1))) + 1, r = s.slice(i + n).search(/[.;\n!?]/), z = r < 0 ? s.length : i + n + r, c = Math.max(a, s.lastIndexOf(",", i - 1) + 1), k = s.slice(i + n, z).indexOf(","); return { all: s.slice(a, z).replace(AGE, " "), part: s.slice(c, k < 0 ? z : i + n + k).replace(AGE, " "), story: s }; };
    const NEW = /\b(?:sudden(?:ly)?|abrupt(?:ly)?|acute(?:ly)?|today|yesterday|yest|last night|tonight|overnight|just now|right now|this (?:morning|evening|afternoon|week)|(?:since|from) (?:the )?(?:morning|evening|noon|night|afternoon|waking|sleep|breakfast|lunch|dinner|then|that)|since\s*(?=$|[,.;])|wok(?:e|en)|(?:an?|half an?|few|some) (?:minutes?|mins?|hours?|hrs?|days?|weeks?)|(?:\d{1,2}(?:\.\d+)?|one|two|three|four|five|six|seven|few|couple of)(?:\s*(?:-|to)\s*\d+)?\s*(?:min(?:ute)?s?|h(?:ou)?rs?|h|days?|d)|\d+\s*\/\s*(?:7|24)|(?:[1-4]|one|two|three|four)\s*(?:weeks?|wks?)|[1-4]\s*\/\s*52|never (?:\w+ ){0,3}before|normal (?:before|till|until|yesterday)|was (?:ok|fine|normal|well))\b/i;
    const LONG = /\b(?:months?|mths?|years?|yrs?|(?:[5-9]|\d\d)\s*(?:weeks?|wks?)|(?:since|from) (?:birth|childhood|long)|long ?standing|long time|for long|gradual(?:ly)?|slowly (?:over|getting|for)|\d+\s*\/\s*12)\b/i, ONLY_TIME = /^\s*(?:(?:it|this|has|is|been|going|on|started|came|getting|worse|also|and|now)\s+)*(?:since|for|from|x|over|about|last|past|gradual(?:ly)?|slowly|long)\b/i;
    const long = x => !NEW.test(x.part) && (LONG.test(x.part) || (!NEW.test(x.all) && x.all.split(",").some(p => LONG.test(p) && ONLY_TIME.test(p)))), fresh = x => !long(x) && (NEW.test(x.part) || NEW.test(x.all));
    const rule = (t, to) => [re(t), (...a) => { const s = a[a.length - 1], i = a[a.length - 2], m = a[0], out = typeof to === "string" ? to : to(m, near(s, i, m.length), a.slice(1, -2), s.slice(0, i)); return out == null ? m : out; }];
    const any = (...t) => `(?:${t.join("|")})`, some = t => `(?:${t} )*`;

    const NT = "(?:(?:do|does|did|is|are|was|were|has|have|had|would|could|should|ca|wo) ?n ?['’]? ?t|(?:do|does|did|is|are|was|were|has|have|had|will|would|could|can) not|can ?not|cant|dont|doesnt|didnt|isnt|wont|no longer|never|not|hardly|barely|stopp?(?:ed|ing|s)|refus(?:es|ed|ing) to)", CANNOT = `(?:${NT}|(?:(?:is|was|are|were|being) )?(?:un ?able|not able|no longer able) to|fail(?:s|ed|ing)? to|(?:difficulty|difficult|trouble|problems?)(?: in| to)?)`;
    const BIT = some("(?:even|now|yet|still|also|properly|fully|completely|really|at all|being|been|able to|always|much|very|so|easily|well|quite|anymore|any more)"), HIS = some("(?:the|his|her|their|our|my|own|small|elder|younger|old|any|all|even|family|close|other)");
    const KIN = "(?:family(?: members?)?|relatives?|wife|husband|sons?|daughters?|mother|father|parents?|brothers?|sisters?|children|child|baby|kids|grand ?(?:son|daughter|child|children|mother|father)s?|friends?|neighbours?|mom|mum|dad)", WAS = some("(?:is|was|are|has|have|had|been|became|become|becomes|becoming|got|gets|getting|gone|going|went|goes|feels?|feeling|looks?|looking|looked|seems?|appears?|turned|turning|acts?|acting|acted|behaves?|behaving|behaved|talks?|talking|speaks?|speaking|suddenly|very|so|too|a bit|a little|bit|quite|totally|completely|also|now|just|all|like|as|a|an|the|his|her|child|patient|he|she|baby)");
    const DRUG = "(?:tablets?|tabs?|medicines?|medications?|medicat\\p{L}*|drugs?|syrups?|injections?|capsules?|drops|pills?|cough syrup|cold medicine|anti ?histamines?|antihistaminics?|cetirizine|levocetirizine|chlorpheniramine|cpm|piriton|promethazine|phenergan|loratadine|amitriptyline|gabapentin|pregabalin|carbamazepine|valproate|phenytoin|levetiracetam|metoclopramide|propranolol|amlodipine|flunarizine|fluoxetine|olanzapine|risperidone|quetiapine|haloperidol|hydroxyzine|dramamine|cinnarizine|tizanidine|baclofen)";
    const TOO_MUCH = /\b(?:pillstaken|poisontaken|overdose|too many|whole (?:strip|bottle)|all (?:the|his|her) (?:tablets?|medicine)|insulin|glipizide|glibenclamide|gliclazide|glimepiride|morphine|tramadol|codeine|opioid|methadone|diazepam|alprazolam|lorazepam|clonazepam|nitrazepam|phenobarb\w*|unconscious|unresponsive|(?:cannot|could not|hard to|difficult to|unable to) (?:be )?w[ao]ke?n?|not waking|slow breathing|breath\w* slow\w*|blue|jaundice|yellow|liver|kidney|fell|fall|head injury|fits?|seizure|confused|not (?:eating|eaten|drinking|feeding)|very (?:sleepy|drowsy))\b/i;
    const FINE = /\b(?:(?<!\b(?:not|no|never|stopped|cannot|nor|less) )(?:play(?:ing|s|ful)|active|alert|feeding well|feeds well|feeding normally|sucks well|drinks well|drinking well|eating well|eats well|gaining weight)|no (?:other )?(?:complaints?|danger signs?))\b/i;
    // said of a body or a day that explains the sleep
    const TIRED = /\b(?:night (?:duty|shift)|duty|shift|over ?time|(?:after|from|long|hard|too much|heavy) (?:work|day|drive|journey|travel|trek|sports?|exercise|play|school|lunch|dinner|food|meals?|eating|vaccin\w*|class|party|festival|tshechu|puja)|travel\w*|jet ?lag|late night|exams?|studying|insomnia|poor sleep|less sleep|(?:did not|could not|cannot|can not|not able to|unable to|does not|not) sleep(?:ing)?(?: (?:well|properly|at night|last night))?|sleepless|sleeps? (?:well|late|early)|slept (?:well|late|badly)|bed ?time|naps?|napping|in class|at work|at the office|while (?:reading|driving|studying|watching)|watching tv|boring|depress\w*|after (?:(?:a|the|each|every|his|her|taking) )*(?:feeds?|feeding|milk|breast ?feed(?:ing)?)|cold (?:medicine|tablets?)|snores? (?:at night|x|since|for))\b/i;
    const ILL = /\b(?:fever|febrile|temperature|hot body|vomit\w*|loose|diarrh\w*|watery stools?|sunken|fell|fall|fallen|dropped|accident|injur\w*|hit|head ?ache|fits?|seizures?|convuls\w*|jerk\w*|urine|yellow|jaundice\w*|liver|kidney|dialysis|breath\w*|blue|pale|not (?:eating|eaten|drinking|feeding|sucking|taking|passing|crying|active|playing|smiling)|(?:will|does|did|do|is|has) not (?:eat|drink|feed|suck|take|taking|eaten|cry|pass|play)|refus\w* (?:feeds?|milk|food|to)|cannot (?:sit|stand|walk|drink|feed|eat|suck)|cr(?:y|ies|ied|ying)|moan\w*|limp|floppy|weak\w*|kerosene|swallowed|drank|syrup bottle|insulin|diabet\w*|sugar (?:patient|tablets?|high|low)|cold (?:body|river|to touch|baby|hands)|body cold|shiver\w*|snow|slurr\w*|speech|stiff|arched|hiccups?|ara|alcohol\w*|blood|bleeding|rash|bruis\w*|opium|brown sugar|morphine|tramadol|codeine|methadone|pillstaken|poisontaken|sprayed|spraying|pesticide|bukhari|charcoal|coal|smoke|altitude|trek\w*|postpartum|pregnant|copd|asthma|lungs?|bite|bitten|snake|bee|bees|wasps?|hornets?|stung|stings?|rolled off|slipped|bump\w*|knock\w*|beaten|did not cry at birth|moves? less|moving less|born|stroke|one side|thirsty|sweat\w*|stopped steroids?|prednisolone|cancer|tb|hiv|sepsis|infection|wound|mother (?:on|takes|taking|took)|hard to wake|wakes?(?: up)? (?:only|when|if)|shaken|bp low|low bp)\b/i;
    const bare = (m, x) => x.story.replace(m, " ").replace(/\b(?:baby|child|patient|he|she|is|very|too|so|my|the|a|boy|girl|son|daughter|father|mother|old|man|woman|looks?|feels?|feeling|and|weak)\b/gi, " ").trim() === "";     // nothing else is told
    const sleepy = (m, x) => { if (bare(m, x)) return true; if (long(x) || FINE.test(x.all) || (TIRED.test(x.all) && !ILL.test(x.all.replace(TIRED, " ")))) return false; return fresh(x) || ILL.test(x.all.replace(m, " ")) || ILL.test(x.story.replace(m, " ").replace(/\b(?:fever|cough)\b/gi, " ")); };
    const mind = m => (m2, x) => (long(x) ? "forgetful" : m);
    const DEAF = /\b(?:deaf\w*|(?:to|with) (?:a |the |any |loud )?(?:sounds?|noises?|music|clap\w*)|hearing (?:loss|aid|problem)|hard of hearing|cannot hear|does not hear|not hearing|less hearing|shy|stammer\w*|autis\w*|strangers?|phone|calls?(?! (?:him|her|his|name))|mobile|letter|exam|questions? (?:in|at) (?:school|class)|sulk\w*|angry with|speech delay|delayed speech|late to speak)\b/i;
    const FITS = /\b(?:fits?|seizures?|convuls\w*|epilep\w*|jerk\w*|attacks?|spells?|episodes?|during|each time|every time|whenever)\b/i, FAINTS = /\b(?:faint\w*|collaps\w*|black(?:ed|s)? ?outs?|pass(?:ed|es) out|lost consciousness|loss of consciousness|loc|fell down|unconscious\w*|fits?|seizures?|convuls\w*|fitting|syncope)\b/i;
    const STILL = /\b(?:still (?:not|un(?:conscious|responsive|aware)|asleep|sleep\w*|drows\w*|confused)|(?:not|never|has not|did not|yet to) (?:yet )?(?:regained?|recover\w*|come (?:round|around|to)|w[oa]ke\w*|open\w*|awake)|not (?:yet|fully|completely) (?:awake|conscious|alert)|since (?:then )?(?:unconscious|not))\b/i;
    const OVER_NOW = /\b(?:(?:for|about|around|within|after|lasted|lasting|only|in) (?:(?:about|around|a|an|few|some|one|two|couple of|half|less than|\d{1,2}(?: ?(?:-|to) ?\d{1,2})?) )*(?:seconds?|secs?|minutes?|mins?|min|moments?|while)|(?:few|some|\d{1,2}) ?(?:seconds?|secs?|minutes?|mins?|min)|brief(?:ly)?|momentar\w*|transient(?:ly)?|came (?:round|around|back)|recover\w*|regained|woke up|got up|then (?:ok|okay|fine|normal|well|better)|(?:now|again|later|afterwards) (?:is |he is |she is )?(?:ok|okay|fine|normal|well|better|awake|alert|conscious|talking|walking)|(?:ok|okay|fine|normal|awake|conscious|alert|well) (?:now|again|after|since|later)|(?:fully|completely) (?:awake|conscious|alert)|every|whenever|often|repeated\w*|recurrent\w*|sometimes|on and off|\d+ times?)\b/i, PAST = /\b(?:history of|h\/o|(?:\d+|few|one|two|last|a) ?(?:days?|weeks?|months?|years?) (?:ago|back)|last (?:week|month|year)|as a child)\b/i;
    const SINCE = /\b(?:since|from|x|(?:for )?(?:the )?(?:last|past)) ?(?:about |around |the |last |past )*(?:\d{1,2}|an?|one|two|few|half an) ?(?:minutes?|mins?|min|hours?|hrs?)(?! (?:ago|back))\b/gi, over = x => OVER_NOW.test(x.all.replace(SINCE, " ")) || PAST.test(x.part) || x.all.split(",").some(p => PAST.test(p) && !p.replace(PAST, " ").replace(/\b(?:about|around|this|it|that|was|is|happened|only|once|some)\b/gi, " ").trim());
    const EFFORT = /\b(?:while |on |after |during )?(?:standing(?: up)?|running|playing|football|exertion|exercise|climbing stairs|assembly|church|prayer|queue|sight of blood|seeing blood|blood test|injection|hot (?:bath|room|shower)|cough(?:ing)? (?:bout|fit)|passing urine|urinating|straining|toilet|palpitations?|chest pain|fasting|empty stomach)\b/i;
    const quietTime = /\b(?:at night to|to pass urine|to urinate|early|refreshed|fresh|in time|for school|for work|on time|at night for|during the night|before \d|until \d|till \d|alarm)\b/i;
    const DIABETES_DRUG = /\b(?:insulin|glipizide|glibenclamide|gliclazide|glimepiride|(?:diabetes|diabetic|sugar) (?:tablets?|medicines?|tabs?|injections?))\b/i, LOW_SIGNS = /\b(?:weak\w*|shak\w*|trembl\w*|tremors?|sweat\w*|palpitations?|giddy|giddiness|dizz\w*|confus\w*|drows\w*|odd\w*|faint\w*|pale|cold|unwell|blurred|hungry|hunger|irritable|sleepy)\b/i, LOW_KNOWN = /\b(?:low (?:blood )?(?:sugar|glucose)|hypoglyc\w*)\b/i;
    const BEAST = /\b(?:dog|dogs|cat|cow|monkey|animal|bear|horse|bull|ox|yak|pig|calf|goat|puppy|kitten|fox|jackal|leopard|boar) (?:(?:was|is|has|had|been|started|that|which|bit|it|looked|also|and|then|died|after|suddenly|became|him|her|me) )*$/i;     // the one that behaves strangely is the animal that bit
    const SORE = /\b(?:red|redness|discharge|pus|sticky|stuck|glued|gummy|swollen|swelling|itch\w*|water(?:ing|y)?|chemical|lime|cement|hit|light|photophobia|welding|dust|foreign body|burn\w*|painful|pain|stye|conjunctivitis|stung|sting|bee|lids?|eyelids?|operation|surgery)\b/i;
    const PLACE = "(?:where (?:he|she|they|i|we) (?:is|are|am|was|were|lives?|stays?)(?: now)?|where (?:(?:his|her|the|our|own) )+(?:house|home|room|toilet|village|bed|door|kitchen)(?: is)?|what (?:he|she|they) (?:is|are|was|were) (?:doing|saying|talking|eating)|(?:what|which) (?:day|date|month|year|time|place)(?: (?:it|this) is| is it| is this)?|(?:the |today['’]?s |his |her )*(?:day|date|month|year|time|place)(?: (?:or|and|,) (?:the )?(?:day|date|month|year|time|place|person|people))*(?! (?:of|when|it|he|she|they|i|for|on|in|to|limit)))";
    const NAME = "(?:(?:his|her|the|our|own|their|family|children['’]?s?|son['’]?s?|wife['’]?s?) )+(?:names?|age|address|house|village|way home|home)";

    return [
      // treatment that does not help, a tablet that makes sleepy, a question about the dose: no clouded mind
      rule(`(?:(?:${NT}|poor(?:ly)?|less|no|little|without|minimal|incomplete|partial(?:ly)?) ${BIT}(?:respon(?:d(?:s|ed|ing)?|ses?|sive))|un ?responsive|non ?responsive) ${BIT}(?:to|with|on|despite|in spite of|after|even (?:to|with|after|on))(?= )(?! (?:(?:the|his|her|our|my|any|loud|verbal|painful|deep|strong|touch|physical|even|family|own) )*(?:voices?|verbal|pain(?! ?-?(?:killers?|medic\\p{L}*|tablets?|relie\\p{L}*))|painful|touch\\p{L}*|call(?:s|ing|ed)?|stimul\\p{L}*|commands?|names?|shout\\p{L}*|us|me|him|her|them|mother|father|parents?|wife|husband|family|relatives?|anyone|anybody|anything|any one|light|questions?|sounds?|noise|shak\\p{L}*|speech|pinch\\p{L}*|talk\\p{L}*|speaking|people|surroundings?|environment|outside|waking|one (?:hour|minute)|fits?|seizures?|falls?|\\d+ (?:hours?|minutes?|mins?|hrs?)|taking|drinking|eating|injection of insulin|insulin|snake ?bite|accident|collaps\\p{L}*|faint\\p{L}*)(?![\\p{L}]))`, "not better with"),
      rule(`(?:fever|temperature|cough|pain|(?:head|back|tooth|stomach|ear) ?ache|ulcers?|wounds?|rash(?:es)?|infections?|lesions?|bp|blood pressure|hypertension|sugars?(?! patient)|diabetes|swelling|itch(?:ing)?|diseases?|conditions?|symptoms?|asthma|wheez(?:e|ing)|gastritis|tb|eczema|abscess|cellulitis|sore|warts?|acne|bleeding|vomiting|diarrhoea|loose (?:stools?|motions?)|uti|pneumonia|boils?|medicines?|treatment|antibiotics?|tablets?) ${some("(?:is|are|was|were|has|still|also|been|on|of|in|the|left|right|foot|leg|skin)")}(?:${NT} ${BIT}respon(?:d(?:s|ed|ing)?|sive)|un ?responsive|no response)(?! (?:when|to (?:voice|pain|call\\p{L}*|us|name)))`, (m, x) => m.replace(new RegExp("(?:not|n ?['’]?t|no|never|un).*$", "iu"), "not better")),
      // the usual slips of the pen, so that the red lines read them too
      rule(`un ?co(?:u?n)?[sc]{1,3}h?i?[eo]?u?[sc]{1,2}(?:e|ness|nes|nness)?`, m => (/^unconscious(?:ness)?$/i.test(m) ? null : /n+es+$/i.test(m) ? "unconsciousness" : "unconscious")),
      rule(`co(?:u?n)?[sc]{1,3}h?i?[eo]?u?[sc]{1,2}n{1,2}es{1,2}`, m => (/^consciousness$/i.test(m) ? null : "consciousness")),
      rule(`dr[oa](?:w[sz]+|us+|z+)(?:y|i|ie|ey)|dr[oa](?:w[sz]+|us+|z+)[iye]n+es{0,2}|drow[sz]+(?:yn|en)es{1,2}`, m => (/^drows(?:y|iness)$/i.test(m) ? null : /n+es*$/i.test(m) ? "drowsiness" : "drowsy")),
      rule(`conf+u(?:s+ed|esd|sd|ss)|conf(?:i|o|ui)s+ed|confuse(?= ?(?:$|[,.;\\n]|since|from|x|for|and|now|today|\\d))`, m => (/^confused$/i.test(m) ? null : "confused")),
      rule(`l[ea]t+h?[ae]r+g+h?ic(?:k|al)?`, m => (/^lethargic$/i.test(m) ? null : "lethargic")),
      rule(`un ?resp[oa]?n+s[ie]v?e?|un ?repons(?:iv|ib)e|un responsive`, m => (/^unresponsive$/i.test(m) ? null : "unresponsive")),
      rule(`hal+[uio](?:c|s|cc|ss)[iea]nat(ions?|ing|es?|ed)`, (m, x, g) => (/^hallucinat/i.test(m) ? null : `hallucinat${g[0]}`)),
      rule(`del[ei]r[iu]+m|dil[ei]r[iu]+m|d[ei]lerious|dilirious`, m => (/^deliri(?:um|ous)$/i.test(m) ? null : /s$/i.test(m) ? "delirious" : "delirium")),
      rule(`dis ?-?or[ie]{1,2}nt(?:at)?ed|dis orient(?:at)?ed|dis ?-?orented`, m => (/^disorient(?:at)?ed$/i.test(m) ? null : "disoriented")),
      rule(`${KIN} (?:(?:is|was|lying|still|now|became|admitted) )*(?:unconscious|confused|drowsy|comatose|unresponsive) (?:(?:and|admitted|lying) )*(?:in|at) (?:the )?(?:icu|ward|hospital|jdwnrh|ccu|hdu)|${KIN} (?:in|at) (?:the )?(?:icu|ward|hospital|jdwnrh|ccu|hdu),? (?:(?:and|is|still|lying) )*(?:unconscious|confused|drowsy|comatose|unresponsive)`, (m, x) => (/\b(?:he|she|patient|pt) (?:now |also |himself |herself )?(?:has|have|is having|feels?|came|gets?|wants?|complain\w*)\b/i.test(x.all.replace(m, " ")) ? "attends a relative in the ward" : null)),
      rule(`(?<!(?:his|her|their|whose|one|other|elder|younger) )(?:(?:my|our|the|small|little) )*(?:son|daughter|child|baby|kid|boy|girl) (?:is|was|looks?|seems?|became|has become) (unconscious|unresponsive|drowsy|confused|lethargic)(?= ?(?:$|[,.;\\n]|and|since|from|with|now|today))`, (m, x, g) => g[0]),
      rule(`(?:(?:feels?|feeling|gets?|getting|is|very|bit|little) )*(?:lethargic|lethargy|dull|drowsy) (?:after|due to|because of|following) (?:(?:the|a|long|hard|heavy|night|day|my|his|her|farm|office|field|whole) )*(?:work\\p{L}*|duty|duties|shifts?|exercise|office|harvest\\p{L}*|farming|travel\\p{L}*|journey|gym|class(?:es)?|drive|driving)`, (m, x) => (ILL.test(x.all.replace(m, " ")) || /\b(?:sun|heat|hot|spray\w*|confus\w*|sudden\w*|wak\w*)\b/i.test(x.all) ? null : "tired after work")),
      rule(`post ?-?ictal(?:ly)?(?: (?:state|confusion|confused|phase|drowsiness|drowsy|sleepy|now))*`, (m, x) => (long(x) || FINE.test(x.all) || over(x) || /\b(?:no|for \d+ min\w*|lasted|lasts|each time|every time|always)\b/i.test(x.part) ? null : "drowsy after a fit")),
      rule(`(?:sleepy|drowsy|lethargic|dull|limp) (?:since|from) (?:birth|delivery|he was born|she was born)`, m => (/^drowsy since birth$/i.test(m) ? null : "drowsy since birth")),
      rule(`(?:baby|newborn|infant|body|hands?|feet|skin)(?: (?:is|feels?|very|and|too|hands?|feet|looks?))* cold(?: to touch)?(?: and|,) (?:very |too |also )?(?:sleepy|drowsy|dull|lethargic|limp)`, "body cold, drowsy"),
      rule(`(?:hard|difficult|tough|not easy|takes long|took long|slow) to (?:be )?(?:arouse|rouse|aroused|roused|awaken|waken|awake)(?: (?:him|her|up|from sleep|the (?:child|baby|patient)))*`, (m, x) => (long(x) ? null : "hard to wake")),
      rule(`(?:very |too |so |quite |bit )*slow (?:to|in) (?:respon\\p{L}*|answer\\p{L}*|react\\p{L}*|reply\\p{L}*)`, (m, x) => (long(x) || DEAF.test(x.all) ? null : "drowsy")),
      rule(`conscious ?-?(?:ness)?(?: level)? (?:(?:is|was|very|getting|going|has|been|now) )*(?:low|reduced|poor|decreas\\p{L}*|alter\\p{L}*|down|fall\\p{L}*|drop\\p{L}*|impaired|clouded)`, "reduced consciousness"),
      rule(`v ?([1-5t]) ?,?e ?([1-4]) ?,?m ?([1-6])|e ?([1-4]) ?,?m ?([1-6]) ?,?v ?([1-5t])|m ?([1-6]) ?,?[ev] ?([1-5t]) ?,?[ev] ?([1-5t])`, (m, x, g) => { const n = m.replace(/t/gi, "1").match(/\d/g).reduce((a, b) => a + +b, 0); return n <= 8 ? `${m} unconscious` : n < 15 ? `${m} low gcs` : null; }),
      rule(`(?:(?:is|was|very|became|becoming|getting|and|verbally) )*abusive(?! (?:husband|partner|wife|father|relationship|marriage|home|family|parents?|boyfriend|in ?-?laws?))|(?:tr(?:y|ies|ying)|attempts?|attempting|keeps?) (?:to )?(?:get(?:ting)?|climb(?:ing)?|jump(?:ing)?|run(?:ning)?|leav(?:e|ing)) (?:(?:out|off|of|from|the|his|her|away) )*(?:bed|ward|window)`, (m, x) => (long(x) || !fresh(x) || /\b(?:husband|partner|in ?-?laws?|boyfriend|knee|leg|back|hip|weak|urin\w*|pee|toilet|stools?)\b/i.test(x.all) ? null : "agitated")),
      rule(`confus(?:ed|ion|ing) (?:about|between|by|regarding|over|as to|which|how (?:to|many|much|often)|what to|whether|when to|(?:with|on) (?:(?:the|his|her|which|what|so many|many|all) )*(?:tablets?|medicines?|doses?|names?|instructions?|timings?|dates?|appointments?))(?! (?:(?:the|his|her|what|which|our) )*(?:where|time|day|date|place|persons?|who|people|family|surroundings?|everything|own|names?|home|wife|son|daughter|exam\\p{L}*|off|for|waking|admission|arrival|he|she))`, "unsure about"),
      rule(`(?:feels? |feeling |gets? |getting |becomes? |is |was |little |bit |slightly |mild(?:ly)? |some |only |more )*(?:drows(?:y|iness)|sleep(?:y|iness)|lethargic|lethargy|dull)(?: (?:and|&) (?:tired|weak|dry mouth))? (?:(?:after|with|on|from|due to|because of|since starting|since taking|when taking|while on|by|caused by|side effects? of) )+(?:(?:the|a|an|his|her|my|this|new|old|same|taking|starting|one|each|every|dose|of|night|cold|cough|allergy|allergic|itching|pain|nerve|fits?|epilepsy|bp|pressure|migraine|mental|psychiatric|travel|last|increase\\p{L}*|in) )*${DRUG}`, (m, x) => (TOO_MUCH.test(x.all.replace(m, " ").concat(" ", /insulin|tramadol|codeine|very/i.test(m) ? m : "")) ? null : FINE.test(x.all) ? "tired by medicine" : "sleepy from a medicine")),
      rule(`(?:(?:the|this|his|her|my|new|old|same|allergy|cough|cold|pain|night|epilepsy|bp) )*${DRUG}(?:,? (?:that|which|it|also|is|are|always|too|the|new|was|has|dose) ?)* ?(?:mak(?:e|es|ing)|made|caus(?:e|es|ing|ed)|giv(?:e|es|ing)|gave|causing) (?:(?:him|her|me|the|patient|child|baby|feel|too|very|so|a|bit|little|some|more|get|become|excessive) )*(?:drows(?:y|iness)|sleep(?:y|iness)?|dull|lethargic|lethargy|tired)`, (m, x) => (TOO_MUCH.test(x.all.replace(m, " ")) ? null : "tired by medicine")),
      rule(`(?:drows(?:y|iness)|sleep(?:y|iness)) (?:(?:since|after|from|last|night|in|the|this|morning|yesterday|today) )*(?:as|is) (?:(?:a|the) )*side effects?|side effects? (?:(?:of|like|such as|the|is|are|tablet|medicine) )*(?:drows(?:y|iness)|sleep(?:y|iness))`, (m, x) => (TOO_MUCH.test(x.all.replace(m, " ")) ? null : "tired by medicine")),
      rule(`(?:unconscious|confused|drowsy|comatose|unresponsive) (?:(?:old|elderly|my|his|her) )*(?:relative|patient|husband|wife|father|mother|brother|sister|son|daughter|friend|uncle|aunt|attendant) (?:(?:is|was|who|lying|admitted|staying|now) )*(?:in|at|on) (?:the )?(?:ward|icu|hospital|jdwnrh|ccu|hdu)`, (m, x) => (/\b(?:came for (?:own|her own|his own|self)|own|self)\b/i.test(x.all) ? "attends a relative in the ward" : null)),
      rule(`(?:his|her|my|their) (?:(?:old|best|close|class|own) )*${KIN} (?:(?:was|is|became|had|has|been|found|got|went|suddenly|lying) )*(?:unconscious|confused|drowsy|comatose|unresponsive|mad|dementia)`, (m, x) => (/\bcame (?:worried|anxious|scared|for (?:his|her|own|self|check|a check))|\b(?:is|feels|very) (?:worried|anxious|scared) about (?:his|her|own)\b/i.test(x.all) ? "attends a relative in the ward" : null)),
      rule(`(?:(?:old|small|little|always|sometimes|often) )*forgets? (?:about )?where (?:he|she|they|i|we) (?:keeps?|kept|puts?|left|leaves?|stores?|parks?|parked)(?: (?:his|her|the|my|own|things?|keys?|money|phone|medicines?|tablets?|glasses|stuff))*`, (m, x) => (fresh(x) ? null : "forgetful")),
      rule(`stupor(?:ous|ose)?|(?:in )?(?:a )?(?:dazed|daze)|obtund\\p{L}*|moribund`, (m, x) => (/daze/i.test(m) ? "confused" : "hard to wake")),
      rule(`(?:found|seen|lying|brought)(?: (?:him|her|lying|down|on|in|by|at|the|a|his|her|road|floor|field|ground|bed|bathroom|toilet|forest|bush|side|house|room|kitchen|farm|orchard|snow|river|outside|near|alone))+,? (?:(?:and|but|was|is|he|she) )*(?:${NT}|no) (?:talk|speak|mov|answer|respon|reply|movement|voice)\\p{L}*`, (m, x) => `found unresponsive ${m}`.replace(/,? (?:(?:and|but|was|is|he|she) )*(?:not|no|cannot|unable to|does not|did not) \p{L}+$/iu, "")),
      rule(`(?:${CANNOT}) ${BIT}(?:keep|hold) (?:(?:his|her|the|both|my) )*eyes? open`, (m, x) => (long(x) || SORE.test(x.all.replace(m, " ")) || /\b(?:eyelids?|ptosis|droop\w*|sneez\w*|bright|sun|dust|weld\w*|night duty|exam\w*)\b/i.test(x.all) ? null : "drowsy")),
      rule(`(?:falls?|fell|falling|goes|go|going|drops?|dropped|dropping)? ?(?:to )?(?:asleep|sleeps?|sleeping|slept) (?:off )?(?:while|when|during|in (?:the )?middle of|in between|as|over) (?:(?:he|she|is|was|the|his|her|a|we) )*(?:eat|talk|speak|meal|food|sit|stand|conversation|walk|play)\\p{L}*`, (m, x) => (long(x) || /\b(?:breast\w*|milk|feeds? well|feeding well|suck\w* well|snor\w*|night duty|tired after)\b/i.test(x.all) ? null : "drowsy")),
      rule(`voices? (?:(?:is|are|keeps?|in (?:his|her) head|that) )*(?:tell|ask|order|command|say|talk|call|speak)\\p{L}* (?:(?:to|at) )?(?:him|her|them|me)?`, (m, x) => (/\b(?:hoarse|deaf|phone)\b/i.test(x.all) ? null : fresh(x) || /\b(?:die|kill|harm|jump|hang|hurt)\b/i.test(x.all) ? "hallucinations, hearing voices" : "hearing voices")),
      rule(`(?:sits?|stands?|stays?|lies|sitting|standing|lying|staying|became|become) (?:(?:still|there|all day|the whole day|just|like|as) )*(?:like )(?:(?:a|an) )?(?:statues?|stone|doll|log|wood|dead|corpse)(?: (?:body|person))?`, (m, x) => (long(x) ? null : "abnormal behaviour")),
      rule(`(?:(?:mumbl|mutter|babbl|rambl|gibber)(?:es|e|s|ing|ed|ish)?|murmuring(?! (?:heart|sound|noise|on|in the chest)))(?: (?:to (?:himself|herself|self)|nonsense|words|things|something))*`, (m, x) => (/babbl/i.test(m) ? null : long(x) ? "forgetful" : "confused")),
      rule(`(?:(?:very|too|so|extremely|more) )*restless(?:ness)?(?: (?:at night|in the night|all night|and|,|pulls?|pulling|tubes?|line))*`, (m, x) => (/\b(?:operation|surgery|operated|post ?op|admitted|old (?:man|woman|lady|person)|grand ?(?:mother|father|ma|pa)|pull\w* (?:out )?(?:his |her |the )?(?:tubes?|lines?|iv|catheter)|stopped (?:drinking|alcohol))\b/i.test(x.all) && !long(x) && !/agitated/i.test(x.all) ? `agitated ${m}` : null)),
      // a low sugar told without its name: on insulin or diabetes tablets, not eaten, and weak or sweating; or the number itself
      rule(`(?:not|did not|has not|have not|had not|hasnt|didnt|without|no|not yet) (?:yet |been |even |his |her |the |any |much |anything |properly )*(?:eat|eaten|ate|eating|food|meals?|breakfast|lunch|dinner)|(?:miss|skip)(?:ped|ed|ping|ing)? (?:(?:his|her|the|a|todays?) )*(?:meals?|breakfast|lunch|dinner|food)|empty stomach|fasting(?! (?:for|sugar|blood|sample|state|glucose|test))`, (m, x) => (DIABETES_DRUG.test(x.all) && LOW_SIGNS.test(x.all) && !LOW_KNOWN.test(x.all) && !long(x) ? `low sugar, ${m}` : null)),
      rule(`(?:cold |profuse |excessive )?sweat(?:ing|s|y)`, (m, x) => (/\bdiabet(?:ic|es)\b|\bsugar patient\b/i.test(x.all) || DIABETES_DRUG.test(x.all) ? (/\b(?:shak\w*|shiver\w*|trembl\w*|weak\w*|hungry|hunger|palpitations?)\b/i.test(x.all) && !/\b(?:fever|febrile|chills?|chest|sugar high|high sugar)\b/i.test(x.all) && !LOW_KNOWN.test(x.all) && !long(x) ? `${m}, low sugar` : null) : null)),
      rule(`(?:blood )?(?:sugar|glucose|rbs|grbs|cbg|fbs)(?: level)?(?: (?:is|was|of|only|now|today|came|at|just))* ?[:=-]? ?[1-6][0-9](?![0-9.%]| ?(?:mmol|years?|yrs?|days?|months?|weeks?|units?|tab|minutes|hours?|%|[.,]?[0-9]))`, m => `low sugar ${m}`),
      rule(`letharg(?:y|ic)`, (m, x) => (long(x) && !ILL.test(x.all.replace(m, " ").replace(/\bweak\w*/gi, " ")) ? "tired" : null)),

      // scores and short forms
      rule(`(gcs)(?: (?:is|of|score|only|now|was|:|=|-))* ?[:=-]? ?(\\d{1,2})(?:(?: ?\\/ ?| of | out of )15)?`, (m, x, g) => { const n = +g[1]; return n >= 3 && n <= 8 ? `${m} unconscious` : n > 8 && n < 15 ? `${m} low gcs` : null; }),
      rule(`(?:low|reduced|decreased|poor|falling|dropping|drop in|fall in) gcs|gcs (?:is |was )?(?:low|reduced|decreased|poor|falling|dropping|dropped|fell)|altered sens(?= ?(?:$|[,.;\\n]|since|x))`, m => (/sens/i.test(m) ? "altered sensorium" : "low gcs")),
      rule(`(?:gcs )?e ?([1-4]) ?,?v ?([1-5t]) ?,?m ?([1-6])`, (m, x, g) => { const n = +g[0] + (+g[1] || 1) + +g[2]; return n <= 8 ? `${m} unconscious` : n < 15 ? `${m} low gcs` : null; }),
      rule(`(?:at |above |over |to |from |near )*([2-8]\\d{3}) ?(?:m|mtrs?|mts?|meters?|metres?)(?: (?:altitude|height|elevation))?(?! (?:race|run|walk))`, (m, x, g) => { const n = +g[0]; return n < 2500 ? `at ${n} metres` : `high altitude, ${n} metres`; }),
      rule(`(?:acute |having |got |has )*(?:high[ -]?altitude|altitude|mountain) sickness`, (m, x) => (long(x) || /\b(?:past|previous\w*|last year|prevent\w*|prophyl\w*|history|before|tablets? for|advice|no)\b/i.test(x.all) ? null : "headache at high altitude")),
      rule(`ams`, (m, x) => (/\b(?:altitude|trek\w*|climb\w*|mountain|metres?|meters?|laya|lunana|lingzhi|chele|base camp|ascen\w*|came up|high pass|acetazolamide|diamox|\d{4} ?m)\b/i.test(x.story) ? (/\b(?:past|previous\w*|last year|prevent\w*|prophyl\w*|history|before)\b/i.test(x.all) ? "mountain sickness" : "headache at high altitude") : "altered mental status")),
      rule(`(?:avpu|responds?|responding|responsive|reacts?|reacting|moves?|moving|opens? (?:his |her |the )?eyes?|wakes?(?: up)?|stirs?|arous(?:es|able)) ${some("(?:is|at|now|only|just|slightly|a bit|a little|up|his|her|the|eyes|again)")}(?:only ${some("(?:to|when|if|on|after|with|by)")}|(?:to|when|if|on|after|with|by) only )(?:(?:we|i|he|she|his|her|the|is|deep|painful|hard|strong|loud|loudly|very|mother|family|physical|being|a) )*(p|pain|painful|pinch\\p{L}*|press\\p{L}*|rub\\p{L}*|sternal rub|v|voice|shout\\p{L}*|call\\p{L}*|shak\\p{L}*|shook|touch\\p{L}*|stimul\\p{L}*|slapp?\\p{L}*|tapp?\\p{L}*)|only (?:opens?|responds?|moves?|wakes?|moans?|reacts?)(?: (?:his|her|the|up|eyes))* (?:when|to|if|on|with|after) (?:(?:we|i|his|her|the|is|deep|hard|loud|very|family|being) )*(p|pain|painful|pinch\\p{L}*|press\\p{L}*|rub\\p{L}*|v|voice|shout\\p{L}*|call\\p{L}*|shak\\p{L}*|shook|touch\\p{L}*|stimul\\p{L}*|slapp?\\p{L}*|tapp?\\p{L}*)|(?:responds?|responding|responsive|response|reacts?|reacting|stirs?|moves?|moans?|wakes?(?: up)?|opens? (?:(?:his|her|the) )?eyes?) (?:(?:to|with|on|after|when) )(?:(?:the|a|his|her|deep|painful|hard|loud|very|being) )*(pain|painful stimul\\p{L}*|pinch\\p{L}*|press\\p{L}*|voice|shout\\p{L}*|call\\p{L}*|shak\\p{L}*|shook|touch\\p{L}*|stimul\\p{L}*|names?) (?:only|alone)`, (m, x, g) => (/\b(?:leg|arm|hand|pupils?|limb|foot)\b/i.test(x.part) ? null : /^(?:p|pain|pinch|press|rub|sternal)/i.test(g[0] || g[1] || g[2] || "") ? "unconscious" : "drowsy")),
      rule(`(?:loss|lack) of orientation|dis ?orient\\p{L}*|mis ?orient\\p{L}*|(?:${NT}) (?:well |fully )?orient(?:ed|ated)(?: (?:to|in|with|by|time|place|person|and|,))*`, "disoriented"),
      rule(`(?:altered|reduced|decreased|depressed|low|lowered|clouded|clouding of|fluctuating|impaired|poor|falling|drop in|less|fall in|disturbed|change in|changes in|loss of full) (?:level of |state of )?(?:consciousness|conscious level|sensorium|alertness|mentation|mental (?:status|state|function|condition)|awareness)|(?:conscious(?:ness)? level|sensorium|mental (?:status|state)) ${some("(?:is|was|has|been|now|level)")}(?:altered|reduced|decreased|low|changed|poor|clouded|falling|fluctuating|disturbed|dropped)`, "altered sensorium"),
      rule(`(?:increased|excessive|abnormal|unusual|too much|extreme) (?:day ?time )?(?:sleepiness|drowsiness|somnolence)|somnolent|somnolence|hypersomnol\\p{L}*`, (m, x) => (long(x) ? "sleepiness for long" : "drowsy")),

      // a faint that is over, a faint that is not
      rule(`(?:(?:became|went|fell|was|got|turned|found|been|has|had|is|then|suddenly|lying|brought) )*(?:unconscious(?:ness)?|un ?responsive|senseless|in(?:to)? (?:a )?coma)(?! (?:baby|child))`, (m, x) => { const still = STILL.test(x.all), gone = over(x); if (gone && !still && !/\bcoma\b/i.test(m)) return /\b(?:lost|loss of)\s*$/i.test(x.all.slice(0, x.all.indexOf(m))) ? null : "lost consciousness"; if (/\b(?:became|went|fell|got|turned)\b/i.test(m) && !still && EFFORT.test(x.all)) return null; return "unconscious"; }),
      rule(`(?:faint(?:ed|ing)?|collapsed|blacked out|black ?out|passed out|lost consciousness|loss of consciousness|loc)`, (m, x) => (STILL.test(x.all) && !/\b(?:no|not|without|nil|denies)\s+(?:any )?$/i.test(x.all.slice(0, Math.max(0, x.all.indexOf(m)))) ? "still unconscious" : null)),
      rule(`(?:still |till now |until now |yet |now |but |and |has |have |is |was |did |he |she )*(?:${NT}|no) (?:yet |still |fully |completely |properly |totally |been |being )*(?:awake|awaken\\p{L}*|conscious|alert|com(?:e|ing) (?:round|around|to (?:his |her )?sens\\p{L}*|back to (?:his |her )?sens\\p{L}*|to(?= ?(?:$|[,.;\\n])))|came (?:round|around)|regain(?:ed|ing)? (?:(?:his|her|full) )*(?:consciousness|sens\\p{L}*)|gain(?:ed)? consciousness|w[oa]ken? up|wak(?:e|ing) up|open(?:ed)? eyes) (?:yet|still|till now|until now|after (?:(?:the|a|this|his|her) )?(?:fits?|seizure|fall|convulsion|collapse|faint\\p{L}*|\\d{1,2} ?(?:min\\p{L}*|hours?|hrs?)|an hour|one hour|half an hour|that))`, m => { const why = (/after (?:(?:the|a|this|his|her) )?(?:fits?|seizure|fall|convulsion)$/i.exec(m) || [""])[0]; return (/\b(?:fully|completely|properly|totally)\b/i.test(m) ? "drowsy" : "still unconscious") + (why && ` ${why}`); }),
      rule(`(?:still |till now |until now |yet |now |but |and |has |have |is |was |did |he |she )*(?:${NT}) (?:yet |still |been )*(?:conscious|com(?:e|ing) (?:round|around|back to (?:his |her )?sens\\p{L}*|to (?:his |her )?sens\\p{L}*|to(?= ?(?:$|[,.;\\n])))|regain(?:ed|ing)? (?:(?:his|her|full) )*(?:consciousness|sens\\p{L}*)|gain(?:ed)? consciousness|awake(?! (?:at|in|during|all|the|whole|for)))`, "still unconscious"),
      rule(`(?:${NT}) (?:fully|completely|properly|quite|totally) (?:awake|conscious|alert|awaken\\p{L}*|awoke\\p{L}*|recovered)|(?:${NT}) alert|semi ?-?conscious|half[- ]conscious|half awake|half asleep|partially conscious`, (m, x) => (/recovered/i.test(m) && !FAINTS.test(x.all) ? null : "drowsy")),
      rule(`(?:${NT}) (?:yet |fully )?recover(?:ed|ing)|still (?:asleep|sleeping|sleeps|sleepy|drowsy|not (?:ok|okay|normal|well|answering|responding|talking))`, (m, x) => (FAINTS.test(x.all.replace(m, " ")) && !/\b(?:weeks?|months?)\b/i.test(x.part) ? "still unconscious" : null)),

      // will not wake
      rule(`(?:${CANNOT}|hard to|difficult to|impossible to|not possible to|tried to|struggl\\p{L}* to) ${BIT}(?:be )?(?:wak(?:e|en|ing)|woke(?:n)?|awak(?:e|en|ened|ening)|arous(?:e|ed|ing|able)|rous(?:e|ed|ing)) (?:(?:him|her|them|the|my|our|baby|child|patient|mother|father|husband|wife|son|daughter|grand ?\\p{L}+|old|man|woman|lady) ?)+(?:up)?|${NT} (?:be |being |easily )*(?:arousable|rousable|arousible|wak(?:e)?able)|un ?arousable|un ?rousable`, (m, x) => (quietTime.test(x.all) || long(x) ? null : /\b(?:hard|difficult|difficulty|trouble|struggl\w*|easily|problems?)\b/i.test(m) ? "hard to wake" : "unconscious")),
      rule(`(?:${CANNOT}) ${BIT}(?:keep|stay(?:ing)?|remain(?:ing)?|be kept) ${some("(?:him|her|them|the|baby|child|patient|my|son|daughter|father|mother|himself|herself)")}awake`, (m, x) => (long(x) || FINE.test(x.all) || (TIRED.test(x.all) && !ILL.test(x.all.replace(TIRED, " "))) ? null : "drowsy")),
      rule(`(?:(?:have|has|had|need|needs|must|keep|keeps) (?:to )?)(?:be )?(?:pinch|flick|tap|shak|slap|rub|stimulat|tickl|undress)(?:e|es|ed|ing|ped|ping)? ${some("(?:him|her|the|his|baby|feet|foot|soles?|cheeks?|ears?|child|up)")}(?:to (?:(?:make|get|let|keep) )?(?:(?:him|her|the baby|baby) )?(?:drink|feed|suck|wake|eat|stay awake|awake|cry|respond)(?: up)?|for (?:feeds?|feeding|milk|every feed))|suck(?:s|ing)? ${some("(?:only|for|a|an|just|one|two|three|few|\\d+|about)")}(?:times?|sucks?|sips?|minutes?|mins?|seconds?|while|once|twice|little),? (?:(?:and|then|he|she|falls?|goes|to) )*(?:sleeps?|asleep)`, (m, x) => (long(x) && !/birth/i.test(x.all) || FINE.test(x.all) ? null : "not waking for feeds")),
      rule(`(?:${CANNOT}) ${BIT}be (?:awaken(?:ed)?|woken|waked|aroused|roused|awoken)(?: up)?`, (m, x) => (long(x) ? null : "unconscious")),
      rule(`(?:sleeps?|sleeping|slept) (?:(?:through|during|throughout|in|over) )+(?:(?:all|most|every|the|his|her|of) )*feeds?(?: times?)?|(?:${NT}) ${BIT}(?:wak(?:e|es|ing|en)|get(?:s|ting)?|cr(?:y|ies|ying)|ask(?:s|ing)?|demand(?:s|ing)?)(?: up)? (?:for|to) (?:(?:the|his|her|any|every|breast|milk|a|take|have) )*(?:feed(?:s|ing)?|milk|breast ?feed(?:s|ing)?|suck(?:ing|le)?|nurs(?:e|ing)|drink)|(?:ha(?:s|ve|d)|need(?:s|ed)?|must) (?:to )?(?:be )?(?:w[oa]ke(?:n|d|ned)?|woken|awakened|wake)(?: (?:him|her|the|baby|it|up|my|child))* (?:for|to|at|before) (?:(?:the|his|her|each|every|all|any) )*(?:feed(?:s|ing)?|milk|suck|drink)|too (?:sleepy|drowsy|weak|lazy) (?:to|for) (?:(?:the|his|her) )*(?:feed(?:s|ing)?|suck(?:ing|le)?|drink|milk|nurse|breast ?feed(?:ing)?)|lazy (?:to|in|at|with|for|while) (?:(?:the|his|her) )*(?:feed(?:s|ing)?|suck(?:ing|le)?|drink(?:ing)?|milk|nurse|breast ?feed(?:ing)?)|(?:sleepy|drowsy|lazy) (?:at|with|during|while|in|on) (?:(?:the|his|her|every|each) )*(?:feed(?:s|ing)?|breast|sucking|nursing)`, (m, x) => (FINE.test(x.all) || long(x) && !/birth/i.test(x.all) ? null : "not waking for feeds")),
      rule(`(?:${NT}) ${BIT}(?:wak(?:e|es|ing|en)|woke|awake(?:s|n|ning|ned)?|get(?:s|ting)? up|got up|stirr?(?:s|ing)?)(?: up)?(?: (?:now|at all|even|this morning|today|properly|fully|well))*(?! (?:at night|to (?:pass|urinate|go)|for (?:school|work|urine|toilet)|early|refreshed|by (?:cough|pain)|with (?:pain|cough)|from (?:bed|chair|floor|sitting|squatting|the)|because|due|without (?:help|support)))`, (m, x) => { if (quietTime.test(x.all) || long(x)) return null; if (/\b(?:get|gets|getting|got)\b/i.test(m)) return /\b(?:snor\w*|sleep\w*|asleep|call\w*|shout\w*|shak\w*|eyes)\b/i.test(x.all) ? "unconscious" : null; return /\b(?:properly|fully|well)\b/i.test(m) ? "drowsy" : "unconscious"; }),
      rule(`cr(?:y|ies|ying|ied)(?: (?:and|a lot|for|a|few|some|while|time|little|minutes?|mins?|loudly|suddenly|hard|\\d+))*(?:,? (?=and|then|after|suddenly|becomes?|goes)| )(?:(?:and|then|then again|after that|and then|,) )*(?:(?:he|she|becomes?|goes|is|gets|falls|very|again|turns|suddenly|now|so) )*(?:sleepy|sleeps|asleep|sleeping|drowsy|quiet|dull|pale|limp)(?: (?:again|and again|on and off|,))*`, (m, x) => (long(x) || FINE.test(x.all) ? null : "crying on and off, drowsy")),
      rule(`(?:fall(?:s|ing)?|fell|go(?:es|ing)?|went|drift(?:s|ing)?|doz(?:es|ing)?|nodd?(?:s|ing)?) (?:(?:back|again|off|in|to|straight|immediately|right) )*(?:asleep|sleep|off)(?: (?:again|back|immediately|at once|as soon as|while (?:talking|speaking|eating|sitting|standing|being)|during (?:talk\\p{L}*|conversation|examination|the talk|meals?|eating|feeds?)|when (?:we|spoken|talking|left)|in the middle|mid|within|soon after)(?: (?:we|he|she|i|waking|woken|talking|speaking|eating|feeding|wake|him|her|stop|of))*|,? again)|(?:sleeps?|sleeping|slept)(?:,? (?:again|back))(?: (?:and again|immediately|at once|as soon as|if))+|(?:sleeps|sleeping) (?:and sleeps?|and sleeping)|(?:wakes?|woke)(?: up)?(?: (?:for|only|a|few|some|moment|minute|minutes|seconds))* (?:and|then|but) (?:then )?(?:sleeps?|falls? asleep|goes (?:back )?to sleep)`, (m, x) => (long(x) || (TIRED.test(x.all) && !ILL.test(x.all.replace(TIRED, " "))) || FINE.test(x.all) ? null : "drowsy")),
      rule(`(?:${some("(?:only|just|always|keeps?|kept|is|was|been|has|he|she|now|mostly|continuously|continues?|to|on|constantly|all the time|whole day|falls?|falling|fell)")})(?:sleeps?|sleeping|slept|asleep|in bed sleeping)(?: (?:for|almost|nearly|like|deeply|heavily|is|too|the|a|very))* (?:(?:the )?(?:whole|entire|full|all) (?:day|time|morning|afternoon|day and night|the time|the day)|all (?:the )?(?:day|time|morning|afternoon)|day and night|day ?time and night|throughout(?: the day)?|continuous(?:ly)?|non ?stop|constantly|always|most of the (?:day|time)|much(?: more)?(?: than (?:usual|before|normal))?|more(?: than (?:usual|before|normal|always))?|excessive(?:ly)?|abnormally|in (?:the )?day(?: ?time)?|(?:1[4-9]|2\\d) ?(?:hours?|hrs?|h)|(?:since|from) (?:yesterday|morning|this morning|last night|2 days|two days|3 days|\\d{1,2} (?:hours?|hrs?)))|(?:only|keeps?|kept|just|always|continuously|excessive(?:ly)?|abnormally) (?:on )?(?:sleeps?|sleeping)(?! (?:on|at|in|with|pill|tablet|late|poorly|badly|for \\d (?:hours|hrs)))`, (m, x) => (/\bday(?: ?time)?$/i.test(m) && !/\b(?:whole|entire|full|all)\b/i.test(m) && !fresh(x) && !/\b(?:night|liver|jaundice|yellow|confus\w*)\b/i.test(x.all.replace(m, " ")) ? null : sleepy(m, x) || (!long(x) && !TIRED.test(x.all) && !FINE.test(x.all) && !/\b(?:at night|side|pillow|hours? a day|snor\w* x)\b/i.test(x.all)) ? "drowsy" : null)),
      rule(`(?:(?:very|too|so|extremely|abnormally|unusually|more|really|much|quite|always|bit|little|a bit|feels?|feeling|became|becomes?|becoming|getting|got|looks?|looking|is|was|turned|went|now|slightly) )*(?:sleepy|sleepiness|drowsed|dozing|groggy|dopey)(?! from a medicine)`, (m, x) => (/^(?:not|no)$/i.test(m) ? null : sleepy(m, x) || (/\b(?:very|too|so|extremely|abnormally|unusually)\b/i.test(m) && !long(x) && !TIRED.test(x.all) && !FINE.test(x.all)) ? `drowsy ${m}` : null)),

      // no answer, eyes that do not open or do not see
      rule(`(?:${NT}|no|without|never|hardly|barely|slow|slowly|late|delayed|wrong|wrongly|incorrect(?:ly)?|irrelevant(?:ly)?|strange|confused|does not give|not giving|gives? no) ${BIT}(?:(?:any|proper|correct|clear|sensible|right|wrong|a|an|or|giving|give) )*(?:answer(?:s|ing|ed)?|repl(?:y|ies|ying|ied)|respon(?:d(?:s|ing|ed)?|ses?|sive))(?: (?:or|and|nor) (?:repl\\p{L}*|respon\\p{L}*|answer\\p{L}*|talk\\p{L}*|mov\\p{L}*|look\\p{L}*|eat\\p{L}*))?(?: (?:to|at|when|if|even|after|on|though|for|by|with|us|me|him|her|his|the|our|my|we|i|is|being|family|mother|anyone|anybody|anything|questions?|names?|voices?|verbal|call(?:s|ed|ing)?|shout\\p{L}*|shak\\p{L}*|talk\\p{L}*|spoken|speak\\p{L}*|ask\\p{L}*|touch\\p{L}*|stimul\\p{L}*|commands?|loud\\p{L}*|pain\\p{L}*|pinch\\p{L}*|properly|correctly|clearly|well|normally|sensibly|appropriately|at all|slowly|wrongly|late))*|(?:answers?|answering|replies|replying|responds?|responding|responses?) (?:(?:is|are|very|only|too|to|questions?|us|being|so|all|given|now|his|her|the) )*(?:slow(?:ly)?|wrong(?:ly)?|late|incorrect(?:ly)?|irrelevant(?:ly)?|with delay|delayed|inappropriate(?:ly)?|strange(?:ly)?|not (?:correct|proper|clear|right|sensible)(?:ly)?)`, (m, x) => {
        if (long(x) || DEAF.test(x.all) || /\b(?:pupils?|light|reflex\w*|plantar|hands?|arms?|legs?|limb|fever|pain|cough|treatment|medicin\w*)\b.{0,12}$/i.test(x.part.slice(0, Math.max(0, x.part.indexOf(m)))) || (FITS.test(x.all) && over(x) && !STILL.test(x.all))) return null;
        return /\b(?:proper|properly|correct\w*|clear|clearly|sensibl\w*|slow\w*|wrong\w*|late|delayed|incorrect\w*|irrelevant\w*|strange\w*|right|well|normally|appropriately|inappropriate\w*)\b/i.test(m) ? "confused" : "unresponsive"; }),
      rule(`(?:${NT}) ${BIT}open(?:s|ing|ed)? (?:(?:the|his|her|both|any|up) )*eyes?(?: (?:at all|properly|fully|when|even|since|to))?|(?:keeps?|kept|keeping|lying with|lies with|with) (?:(?:the|his|her|both) )*eyes? (?:closed|shut)|eyes (?:(?:are|is|remain|kept|always|all|the|time) )*(?:closed|shut) (?:since|all|whole|and)`, (m, x) => (long(x) || SORE.test(x.all.replace(m, " ")) || FINE.test(x.all) || /\b(?:when|while) (?:he |she )?(?:cr(?:y|ies|ying)|sleep\w*|smil\w*|pray\w*)\b/i.test(x.all) || (/^(?:cannot|can ?not|can|ca|could|unable|un|not able|difficult|fail)/i.test(m) && !/\b(?:speak\w*|talk\w*|answer\w*|respon\w*|repl\w*|sleep\w*|drows\w*|confus\w*|call\w*|shout\w*|wak\w*|unconscious|limp|breathing|fits?|vomit\w*|fever)\b/i.test(x.all)) ? null : "unconscious")),
      rule(`(?:only|just|simply) breathing|open(?:s|ed|ing)? ${some("(?:his|her|the|both)")}eyes? (?:and|then|but|for a moment|once|briefly|a little)(?: (?:and|then|but|he|she|for|a|moment|immediately|again))* (?:clos\\p{L}*|shut\\p{L}*|sleeps?)(?: (?:again|them|it|back))*`, (m, x) => (long(x) || SORE.test(x.all) || FINE.test(x.all) ? null : /breathing/i.test(m) ? "unconscious" : "drowsy")),
      rule(`(?:just|only|simply|always|keeps?) (?:lies|lying|lie|lay|sits?|sitting)(?: (?:there|down|in|on|bed|the|his|her|floor|and|all|day|time|whole|one|place|corner|quietly|silently|still))*|(?:look(?:s|ing)?|star(?:es|ing)) (?:up )?at (?:the )?(?:roof|ceiling|wall|nothing|sky|one (?:side|place|point|direction))`, (m, x) => (long(x) || !(fresh(x) || ILL.test(x.all.replace(m, " "))) || /\b(?:pain|ache|colic|vertigo|dizz\w*|giddi\w*|back|breath\w*|cannot walk|weak legs?|legs?|knee|hip|fracture|depress\w*|died)\b/i.test(x.all) || FINE.test(x.all) ? null : /roof|ceiling|wall|nothing|sky|one/i.test(m) ? "confused staring" : "drowsy")),
      rule(`(?:awake|eyes open|sitting|there|looks at us|hears)(?:,? (?:but|and))(?: (?:he|she|is))* (?:not|isn['’]?t)(?: (?:really|fully|mentally|quite))* (?:with us|there|here|present|aware|in this world)|(?:not|un)(?: ?really| ?fully)? ?aware of (?:(?:the|his|her|what|any|things|where) )*(?:surroundings?|around|environment|is happening|happening|he is|she is|anything|time|place|people)|(?:mentally|mind) (?:is )?not (?:present|there|here)`, (m, x) => (long(x) ? "forgetful" : "confused")),
      rule(`altered(?= ?(?:since|x \\d|for \\d|from|today|$|[,.;]))`, (m, x, g, b) => (/\b(?:taste|bowel\w*|gait|sensation|appetite|vision|voice|colou?r|habit|sleep|dose)\s*(?:is |are |was )?$/i.test(b) ? null : "altered sensorium")),
      rule(`(?:(?:is|was|looks?|looking|seems?|feels?|feeling|became|been|completely|totally|(?:he|she)['’]s) )+out of it(?= ?(?:$|[,.;\\n]|since|from|today|now|and|after|for))`, (m, x) => (long(x) || /\b(?:pus|blood|water|discharge|fluid|bath|bed)\b/i.test(x.part) ? null : "confused")),
      rule(`found(?: (?:lying|fallen|sitting|him|her|collapsed))* (?:on|in|at|outside|near|beside) (?:(?:the|his|her|a) )*(?:floor|ground|roads?|roadside|fields?|bed|toilet|bathroom|street|house|garden|forest|drain|kitchen|room)[^.;\\n]{0,30}?[ ,](?:and |but )?${NT} ${BIT}(?:talk|speak|answer|mov|respond|wak|react|open)(?:ing|e|s)?(?: (?:(?:his|her|the|up|eyes|to|us|anyone|anything|at all) ?)*)?`, (m, x) => (long(x) || over(x) ? null : "found on the floor unconscious ")),
      rule(`(?:mumbl|mutter)(?:es?|s|ing)(?: (?:to (?:him|her)self|words|things|something|in sleep))*`, (m, x) => (!long(x) && /\b(?:fever|febrile|hot|temperature|burning up)\b/i.test(x.all) ? "confused" : null)),
      rule(`(?:lying|lies|lay|sleeping|found|is|looks?|like|sitting)(?: (?:(?:down|there|in|on|bed|the|floor|ground|lap|just|very|only|his|her|mother|mother['’]?s|field|road|a) ?)*)? (?:(?:like|as if|as) (?:he is |she is )?(?:a )?(?:dead(?: (?:man|body|person))?|doll|log|stone|statue|corpse|lifeless)|lifeless|motionless|without (?:moving|movement|any movement)|${NT} moving(?: at all)?(?= ?(?:$|[,.;\\n]|since|from|after|and|but|for \\d|when|even)))|(?:lying|lies) (?:(?:down|in|on|bed|lap|the|very|just|his|her|mother['’]?s?) )*(?:still|quiet(?:ly)?)(?! (?:for|helps|better|relieves))`, (m, x) => (long(x) || /\b(?:pain|ache|colic|vertigo|dizz\w*|giddi\w*|spinning|back|examin\w*)\b/i.test(x.all) ? null : /quiet|still/i.test(m) ? "drowsy" : "unconscious")),
      rule(`(?:(?:has|have|had|with|a|looks?|looking|face|eyes|is|was|only|just|keeps?) )*(?:blank(?:ly)? (?:look|stare|face|expression)s?|(?:look(?:s|ing)?|face|eyes|mind|stares?|staring|star(?:es|ed)) (?:(?:is|are|went|goes|became|become|very|totally|completely) )*blank(?:ly)?)|(?:${some("(?:keeps?|kept|only|just|is|was|with|eyes|fixed|he|she|blankly)")})(?:stares|staring|starring|stared)(?: (?:at|into|in|blankly|the|one|a|point|wall|ceiling|space|roof|air|nothing|side|us|place|up|only))*|eyes (?:are )?(?:half )?open (?:but|and) (?:(?:he|she|is|does|did|can|cannot|${NT}|no|not) )*(?:see|seeing|look|looking|respon\\p{L}*|answer\\p{L}*|repl\\p{L}*|talk\\p{L}*|awake|recogni\\p{L}*)(?: (?:us|at|me|anything|anyone|mother|to))*`, (m, x) => (long(x) || /\b(?:spells?|episodes?|times|attacks?|on and off|sometimes|seconds?|school|teacher|day ?dream\w*|class|computer|phone|mobile|screen|laptop|tv|television|book|welding|sun)\b/i.test(x.all) || (FITS.test(x.all) && over(x) && !STILL.test(x.all)) ? null : "confused staring")),
      rule(`(?:${NT}) ${BIT}(?:look(?:s|ing)?(?: (?:at|towards?))?|follow(?:s|ing)?|see(?:s|ing)?|notic(?:e|es|ing)|car(?:e|es|ing) (?:about|for)|interested in|smil(?:e|es|ing)(?: at)?|react(?:s|ing)?(?: to)?) ?(?:(?:the|his|her|own|my|around|any|his mother or) )*(?:us|me|mother|mom|mum|father|parents|family|people|faces?|anyone|anybody|anything|toys?|surroundings?|around|commands?|instructions?|orders?)`, (m, x) => (long(x) || /\b(?:squint|blind\w*|vision|cataract|eye (?:pain|injury)|autis\w*|hit|depress\w*|sad|appetite|after (?:her|his) (?:husband|wife|son|daughter) died)\b/i.test(x.all) || (/\bse(?:e|es|eing)\b/i.test(m) && !/\b(?:us|mother|father|me)\b/i.test(m)) || FINE.test(x.all) ? null : /follow|command|instruct|order/i.test(m) ? "confused" : "drowsy")),
      rule(`(?:${NT}) ${BIT}(?:follow(?:s|ing)?|obey(?:s|ing)?|understand(?:s|ing)?|comprehend(?:s|ing)?)(?: (?:(?:any|simple|our|the|his|her|what|we|to) )*(?:commands?|instructions?|orders?|anything|us|say|said|saying|things?|words|questions?))?(?! (?:how|why|the (?:dose|reason|disease|instruction)|diet|english|dzongkha|language|advice|treatment|hindi|nepali|(?:the )?exercise))`, (m, x) => (long(x) || DEAF.test(x.all) || /\b(?:dose|diet|language|dzongkha|english|advice|follow[- ]?up)\b/i.test(x.all) ? null : "confused")),

      // does not know: people, place, day; lost, wandering, asking again and again
      rule(`(?:${CANNOT}) ${BIT}(?:recogni[sz]\\p{L}*|identif\\p{L}*) ${HIS}(?:${KIN}|people|persons?|faces?|anyone|anybody|any one|any body|everyone|everybody|us|me|them|home|house|place|village|things|objects|himself|herself|who \\p{L}+ (?:is|are))(?: (?:members?|faces?))?|(?:${CANNOT}) ${BIT}(?:recogni[sz]\\p{L}*)(?! (?:the )?(?:snake|plant|tablet|medicine|insect|drug|car|animal|voice|smell))`, mind("confused")),
      rule(`(?:(?:${CANNOT}) ${BIT}(?:know|knows|knowing|tell|say|remember|recall|give|find|make out|makes out|distinguish)|forg[eo]ts?|forgotten|forgetting|unaware of|not aware of|confused about|mix(?:es|ing)? up) (?:(?:us|me|even|correctly|about) )*(?:${PLACE}|${NAME}|(?:his|her|own|our|their)(?: (?:own|small|elder))* ${KIN}|us|(?:the |any |his |her )?(?:nurses?|doctors?|staff|neighbours?|relatives?|family|visitors?|grand ?children|children)|who (?:he|she|we|i|they) (?:is|are|am)|who (?:is who|his|her|the family)[^,.;\\n]{0,20}|how to (?:use|eat|dress|walk|go|find|wear|cook|open|come|speak|talk|put|button|do|bathe)[^,.;\\n]{0,24}|(?:anything|everything|things)(?: (?:he|she|we)[^,.;\\n]{0,14})?)(?! (?:about|of|when|medicine))`, (m, x) => (/\b(?:know|tell|say)\w* (?:anything|everything|things)/i.test(m) || /\b(?:lmp|last period|delivery|edd|dose|since when|onset|pain|accident happened|refuses)\b/i.test(x.part) || DEAF.test(x.all) ? null : long(x) ? "forgetful" : "confused")),
      rule(`(?:looks?|seems?|appears?|acting|acts|feels?) (?:completely |totally |like |a bit |as if )*lost(?= ?(?:$|[,.;\\n]|since|from|today|now|and))|(?:wants?|wanted|asks?|asking|insists?|trying|tries|keeps?)[^,.;\\n]{0,24}? (?:to )?go(?:ing)? (?:back )?(?:to )?(?:his |her )?home,? (?:but|though|although|while|when)[^,.;\\n]{0,16}? (?:at|in) (?:his |her |own )*home|(?:wants?|wanted|trying|tries|ready|dress(?:es|ed|ing)|insists?|goes|going)[^,.;\\n]{0,30}? (?:office|school|field|market|shop|temple) (?:at|in) (?:the )?(?:mid ?night|night|middle of (?:the )?night|[1-4] ?am)|(?:${CANNOT}) ${BIT}(?:count|calculat|add|sign|writ)(?:e|ing)? (?:(?:his|her|the|own) )*(?:money|change|coins|numbers?|fingers|notes)|confusional(?: (?:state|episode|behaviou?r))?`, (m, x) => (/confusional/i.test(m) ? "confused" : long(x) ? "forgetful" : fresh(x) || /\bhome\b.*\bhome\b/i.test(m) ? "confused" : null)),
      rule(`(?:hands?|fingers?|arms?) ${some("(?:is|are|keeps?|kept|always|both|his|her)")}(?:moving|working|going|move|moves) (?:in the air )?(?:as if|like|as though) (?:he is |she is )?\\p{L}+ing(?: \\p{L}+)?|wakes?(?: up)? (?:only )?(?:when|if|after) (?:(?:we|they|i|you|some ?one|he is|she is|being|is) )?(?:call|shak|shout|touch|pinch|spok|speak|wak)\\p{L}*(?: (?:him|her))?,? (?:(?:and|then|but|again|he|she|goes|back|to|falls) )*(?:sleeps?|asleep|sleeping|drowsy)`, (m, x) => (long(x) ? null : /wake/i.test(m) ? "drowsy" : "confused picking at clothes")),
      rule(`(?:poor|decreased|reduced|less|low|minimal|sluggish|delayed|diminished|no proper) (?:verbal |motor |general )?(?:responses?|responsiveness|responsive)(?! to (?:treat|med|drug|anti|tab|inj|ins|ther)\\p{L}*)|(?:${NT}) ${BIT}(?:very |much )responsive`, (m, x) => (long(x) || DEAF.test(x.all) ? null : "drowsy")),
      rule(`(?:irritable|irritated),?(?: and| &)? restless|restless,?(?: and| &)? irritable`, (m, x) => (long(x) || FINE.test(x.all) || /\b(?:loose|diarrh\w*|watery|stools?|teeth\w*|itch\w*|worms?)\b/i.test(x.story) ? null : `agitated ${m}`)),
      rule(`(?:tv|television|radio|phone) (?:is )?(?:talk|speak|send|tell|giv)\\p{L}* (?:(?:to|messages|orders|about|signals) )*(?:him|her|them|messages|signals)|hear(?:s|ing) (?:commands?|orders?|messages?|whispers?|whispering|god|spirits?)(?: [^,.;\\n]{0,16}?(?:tv|television|radio|head|air|god))?`, (m, x) => (fresh(x) ? "hallucinations, hearing voices" : "hearing voices")),
      rule(`(?:${CANNOT}) ${BIT}(?:remember|recall)(?:s|ing|ed)? (?:what|where|who|whom|that|if|whether|which|why) (?:(?:he|she|they|we|it|was|is|has|had|did|just|now|day|happened|to|him|her) )*[^,.;\\n]{0,24}|forg[eo]ts? (?:that|what|where) (?:he|she) (?:has |had |just |already )*\\p{L}+`, (m, x) => (/\b(?:tablets?|medicines?|drug|dose|name|doctor|accident|lmp|period)\b/i.test(x.part) ? null : long(x) ? "forgetful" : "confused")),
      rule(`memory (?:(?:is|was|has|have|been|went|goes|turned|became|suddenly|all|completely|totally|got) )*(?:gone|lost|loss|blank|absent|vanished|disturbed|not working|weak|poor|bad|failing|reduced|less)|(?:lost|loses|losing|loss of|sudden loss of|no) ${HIS}memory|forg[eo]ts? (?:everything|all|things|who|what)|forgetting(?: (?:everything|things|names|all))?|forgetful(?:ness)?`, (m, x) => (!long(x) && fresh(x) && !/\b(?:weeks?)\b/i.test(x.part) ? "confused" : "forgetful")),
      rule(`(?:thinks?|believes?|says?|saying|insists?|tells?|telling) (?:that )?(?:it is |it['’]?s |this is |he is |she is |he['’]?s |she['’]?s |we are |i am )(?:now |still |in |at |a |the |back |living |night |day |his |her )*(?:(?:19|20)\\d\\d|morning|night|evening|home|school|work|heaven|hell|village|king|god|another|different|dead|young|child|old (?:house|home|days)|wrong (?:day|year|time))(?! (?:sick|ill))|(?:call(?:s|ing|ed)?|address(?:es|ing)|mistak(?:es|ing|en)|mistook|tak(?:es|ing)) ${HIS}${KIN} (?:(?:by|for|as|with|a|an|the|wrong|another|different|his|her|dead|other|someone|somebody|else|brother['’]?s?|sister['’]?s?|old|person['’]?s?) )+(?:names?|person|else|stranger|brother|sister|mother|father|thief)|(?:says?|saying) (?:that )?(?:he|she) ${NT} know (?:us|me|${HIS}${KIN})`, mind("confused")),
      rule(`(?:los(?:t|es|ing)|${CANNOT} ${BIT}find|forg[eo]ts?|forgot) (?:(?:the|his|her|own) )*(?:way|road|path|house|door|room|toilet|bed|kitchen|bathroom)(?: (?:home|back|to|from|in|the|his|her|own|village|field|house|toilet|around|inside))*|got lost(?: (?:in|on|near|at|the|his|her|own|going|way|home|village|to|from|toilet))*|(?:goes|went|going|walks|walked) (?:in|to|into) (?:the )?wrong (?:house|room|direction|place)`, (m, x) => (/\b(?:trek\w*|forest|snow|jungle|weight|blood|tooth|fog|tourist|mushroom|clinic|hospital|opd|bhu|ward|lab)\b/i.test(x.all) && !/\b(?:home|own|old)\b/i.test(m) ? null : long(x) ? "forgetful" : "confused")),
      rule(`(?:found |keeps? |kept |started |was |is |been |goes |always |also |and )*(?:wandering|wanders|wandered|roaming|roams|roamed|loitering)(?! (?:eye|pain|rash|spleen|pacemaker))(?: (?:at|in|on|the|around|here|and|there|outside|night|naked|about|aimlessly|without|reason|purpose|road|village|away|from|home))*|runn?(?:ing|s)? (?:here and there|around|about|away|out|naked|outside|on the road)(?: (?:without|for|no|any|reason|purpose|the|house|from|home|naked|and|outside))*`, (m, x) => (/\b(?:pain|ache|swelling|dog|cattle|cow|runn?ing nose|nose|stray|tongue|play\w*)\b/i.test(x.part) || (/^run/i.test(m) && !/\b(?:without|no) (?:any )?(?:reason|purpose)|naked/i.test(m) && !fresh(x)) || (/^run/i.test(m) && /\b(?:fell|fall|hurt|injur\w*)\b/i.test(x.all)) ? null : /^run|naked/i.test(m) ? "abnormal behaviour" : long(x) ? "forgetful" : "confused")),
      rule(`(?:ask(?:s|ing|ed)?|repeat(?:s|ing|ed)?|say(?:s|ing)?|tell(?:s|ing)?|speak(?:s|ing)?|talk(?:s|ing)?)(?: (?:us|me|the|his|her|about|only|for|to))* (?:same (?:questions?|things?|words?|story|sentences?|talk)|(?:one|the) (?:word|thing|sentence|question) (?:again|repeatedly))(?: (?:again|and again|repeatedly|many times|over and over|all the time|every time|every few minutes|only|,))*|repeat(?:s|ing) (?:himself|herself|questions|words|sentences)`, (m, x) => (/\b(?:stammer\w*|autis\w*)\b/i.test(x.all) ? null : long(x) ? "forgetful" : "confused")),

      // the mind itself, the talk, the behaviour
      rule(`(?:${NT}) ${some("(?:feeling|acting|looking|behaving|quite|really|like|being|in|at|all|exactly|the|his|her|usual|normal|old|same)")}(?:himself|herself|themselves|him ?self|her ?self|itself|(?:his|her|the|their) (?:usual|normal|old|same|real|right) (?:self|mind|senses)|like (?:him|her|before)(?= ?(?:$|[,.;\\n]|since|from|for|today|now))|(?:the )?same (?:person|man|woman|child|boy|girl)(?: (?:as|like) before)?|right in (?:the |his |her )?(?:head|mind)|(?:in|of) (?:(?:his|her|sound|right|full|the) )*(?:mind|senses?))|(?:(?:like|became|become|is|now|as|totally) )+(?:a )?(?:different|another|changed) (?:person|man|woman|child)`, (m, x, g, b) => (/\b(?:hurt\w*|cut|injur\w*|kill\w*|harm\w*|feed|bath\w*|dress|care|wash\w*)\s*$/i.test(b) || /^(?:is |was |did |has )?not (?:him|her) ?self$/i.test(m) && /\b(?:patient|came|come|present|attend\w*|refill|sent|represent\w*)\b/i.test(x.all) && !fresh(x) || /\bfeel\w* (?:pain|any)\b/i.test(m) || (/like before/i.test(m) && /\b(?:pain|leg|arm|hand|eye|vision|voice|walk\w*|eat\w*|appetite|periods?|face)\b/i.test(x.part)) ? null : long(x) ? "abnormal behaviour" : "confused")),
      rule(`(?:out of|lost|los(?:es|ing)|loss of|without|gone out of|${NT} in|no) ${some("(?:his|her|the|all|own|any|right|full|control of)")}(?:mind|senses?|head|wits?|mental balance|sanity)(?! of| organ)|(?:mind|brain|head|mental(?:ly)?|senses?|thinking|thoughts?) ${some("(?:is|are|was|has|have|had|been|went|became|become|suddenly|now|all|completely|totally|very|got|getting|goes|going|his|her|feels)")}(?:${NT} ${BIT}(?:clear|work(?:ing)?|right|normal|sound|stable|proper|functioning|there|fine|ok|okay|balanced|correct)(?:ly)?|un ?clear|un ?balanced|un ?stable|confused|disturbed|upset|gone|lost|wandering|cloudy|clouded|foggy|slow(?:ed)?|blank|mixed up|off|affected|imbalanced?|problem since|changed|dull)|(?:${NT}) ${BIT}(?:think(?:ing)?|mentally|clear in|thinking) ?(?:clear(?:ly)?|straight|properly|normal(?:ly)?|(?:(?:the|his|her) )?(?:mind|head)|well|fit|sound|ok)|muddled|mixed up in (?:his|her|the) (?:head|mind)|mental(?= since| for| from| today| now)`, (m, x) => { if (/^(?:without|no|loss of|lost|loses|losing)\b.*\b(?:head|sense)$/i.test(m) && /\bhead$/i.test(m)) return null; if (/\bsense(?:s)?$/i.test(m) && over(x) && !STILL.test(x.all)) return "lost consciousness"; if (/^(?:without|no)\b.*\bsense\b/i.test(m) && /\b(?:taste|smell|touch|leg|arm|hand|foot|feet|limb)\b/i.test(x.part)) return null; if (/\b(?:injury|pain|ache|bleeding|heavy|cold)\b/i.test(x.part) && /^head/i.test(m)) return null; if (/foggy/i.test(m) && !ILL.test(x.all)) return null; return long(x) ? "forgetful" : "confused"; }),
      rule(`(?:${some("(?:keeps?|kept|only|always|just|is|was|and|he|she|started|also|all night|whole night)")})(?:talk(?:s|ing|ed)?|speak(?:s|ing)?|spoke|say(?:s|ing)?|said|utter(?:s|ing)?|mutter(?:s|ing)?|tell(?:s|ing)?|murmur(?:s|ing)?|mumbl(?:es?|ing)|convers\\p{L}*|argu(?:es|ing))(?: (?:some|only|all|in|sort|of|about|very|too|lot|a|lots|more|and|his|her|this|that|something|anything|loudly|randomly|things?|words|all sorts|kinds?|full))* (?:(?:some|with|out|of|to|from|the|a|an|like|in|very|lot|lots|are|is|that|which|do|does|who|his|her|no|only|all|but|these|those|what|kind) )*(?:non ?sense|nonsensical(?:ly)?|rubbish|gibberish|garbage|irrelevant(?:ly)?(?: (?:things?|words|talks?|matters?|answers?))?|irrational(?:ly)?|wrong(?:ly)?(?: things?| words)?|meaningless(?:ly)?(?: things?| words)?|incoherent(?:ly)?|random(?:ly)?(?: things?| words)?|un ?related(?: things?| words)?|un ?necessary(?: things?)?|strange(?:ly)?(?: things?| words)?|(?:things?|events?|people|persons?) (?:that|which|who)? ?(?:(?:did|do|does|are|is|were|was|have|has) )?(?:not|never) \\p{L}+(?: happened| exist)?|odd(?:ly)?(?: things?)?|fun+y things?|crazy things?|mad(?:ly)?(?: things?)?|abnormal(?:ly)?|un ?usual(?:ly)?(?: things?)?|sense(?:less)?(?:ly)?|things? (?:that|which) (?:are|is|do|does|make|have) (?:not|no) \\p{L}+(?: sense| true)?|himself|herself|themselves|dead (?:people|relatives|persons?|mother|father|brother|wife|husband)|people (?:who are )?not (?:there|present)|nobody|no one|wall|air|ghosts?|spirits?|(?:another|different|strange|changed) (?:voice|language)|small child|(?:a )?child|baby|mad (?:man|person)|drunk(?:ard)?)|(?:irrelevant|irrational|incoherent|nonsensical|meaningless|abnormal|confused|senseless|disorgani[sz]ed|rambling) (?:talk(?:ing|s)?|speech|words|answers?|speaking|replies)|rambling|(?:talk(?:ing|s)?|speech|words?|speak(?:ing|s)?|what (?:he|she) says|sentences|answers?|he|she)(?: (?:but|is|are|was|does|do|did|has|have|now|and|his|her|all|suddenly|now))* (?:${NT} ${BIT}(?:mak(?:e|es|ing)|made|hav(?:e|ing))(?: any| much| proper)? sense|mak(?:es?|ing) no sense|irrelevant(?:ly)?|incoherent(?:ly)?|nonsense|meaningless|disorgani[sz]ed|senseless|rubbish|wrong|off topic|out of (?:context|topic))|${NT} ${BIT}mak(?:e|es|ing) (?:any |much |proper )?sense|mak(?:es?|ing) no sense`, (m, x) => { const t = x.all;
        if (/\b(?:in (?:his |her |the )?sleep|while (?:sleeping|asleep)|sleep talk\w*|about (?:the )?(?:dose|price))\b/i.test(t) || /^(?:says?|said|tell\w*|saying)\b.*\bwrong$/i.test(m)) return null;
        if (/garbled speech|cannot find words|slurred speech/.test(t) && !/\b(?:himself|herself|dead|ghost|wall|air)\b/i.test(m)) return null;
        return /\b(?:himself|herself|nobody|no one|air|voice|language|ghosts?|spirits?)\b/i.test(m) && !fresh(x) ? "abnormal behaviour" : long(x) ? "abnormal behaviour" : "confused"; }),
      rule(`(?:see(?:s|ing|n)?|saw|watch(?:es|ing)) (?:(?:some|strange|many|his|her|the|a|lots of|small|black|big|dead|imaginary|unreal|crawling|all|sort of|like|that) )*(?:(?:things?|people|persons?|figures?|men|man|women|someone|somebody|animals?|objects|shapes)(?: (?:(?:that|which|who|are|is|were|do|does|others|we|cannot|not|really|no one|nobody|else) )+(?:there|exist|present|see|real|around|in the room)| (?:in the (?:room|corner|wall|dark)|on the (?:wall|bed|ceiling)|crawling|walking on))|insects?|snakes?|ants|worms|rats|spiders|cockroach(?:es)?|ghosts?|spirits?|demons?|devils?|dead (?:people|relatives?|mother|father|brother|sister|husband|wife|persons?|parents?)|strange (?:things|people)|faces? (?:on|in) the wall|visions|god|things(?= ?(?:$|[,.;\\n]|since|from|at night|and)))(?! (?:bite|bit|bitten|in (?:the )?(?:stool|garden|field|house|toilet)|under|near|on (?:the )?(?:road|way)|and (?:ran|fell)|then))|(?:visual|auditory|tactile) hallucinations?|hallucinat\\p{L}*`, (m, x) => (/\b(?:bite|bit|bitten|stool|stung|killed|photo|brought the snake|worms? (?:in|passed))\b/i.test(x.all) || (/^(?:saw|seen?) .*\b(?:snake|insect|insects|ants|worms?|rats?|spiders?|cockroach(?:es)?|snakes)$/i.test(m) && !/\b(?:no ?(?:one|body) else|not there|nothing there|on the wall|on (?:his|her) body|confus\w*|talk\w*|drows\w*|drink\w*|alcohol|ara|fever|behav\w*|imagin\w*)\b/i.test(x.all)) ? null : "seeing things")),
      rule(`(?:urinat|pee|defecat|pass(?:es|ing|ed)? (?:urine|stools?|motion))(?:es?|s|ing|ed)? (?:in|on|at) (?:the |his |her |our )?(?:kitchen|sitting room|living room|room|corner|floor|cupboard|altar|house|drawer|dustbin|wrong place|anywhere|front of \\p{L}+)|(?:put(?:s|ting)?|wear(?:s|ing)?|wore) (?:(?:on|his|her|the|two|both) )*(?:shoes?|slippers|clothes|shirt|gho|kira|pants|trousers|dress)[^,.;\\n]{0,12}? (?:wrong (?:feet|foot|way|side)|upside down|inside out|backwards?|over \\p{L}+ (?:clothes|gho|kira))|(?:went|goes|going|walks?|walked|walking|runs?|ran|getting|gets|got)(?: (?:up|and|going|went|goes|out|outside|away|from|of|the|house|home|to|work|field|cook\\p{L}*|wander\\p{L}*|walk\\p{L}*))* (?:at|in) (?:the )?(?:[1-4] ?a ?m|mid ?night|middle of (?:the )?night|(?:12|1|2|3) ?(?:o['’]? ?clock )?at night)`, (m, x) => (long(x) || !fresh(x) || /\b(?:toilet|pass urine|work|duty|pain|fell|fall|tripped|bus|farm|baby|child|toilet training|bed ?wet\w*|vomit\w*|diarrh\w*|loose|urgency|burning)\b/i.test(x.all) && !/\b(?:kitchen|cupboard|altar|drawer|wrong)\b/i.test(m) ? null : "confused")),
      rule(`(?:call(?:s|ing|ed)?|ask(?:s|ing|ed)?|look(?:s|ing|ed)?|search(?:es|ing)|wait(?:s|ing)?|shout(?:s|ing)?|talk(?:s|ing)?)(?: (?:for|to|out|with|loudly|about|again|always))+ ${HIS}(?:(?:dead|late|deceased|expired) (?:\\p{L}+)|${KIN} who (?:is|has|had|was)? ?(?:dead|died|passed away|expired|late))`, mind("confused")),
      rule(`(?:says?|sees?|saw|tells?|telling|talks?|points?|pointing|hears?|shouts?|seeing|talking|saying|hearing|feels?|thinks?)[^.;\\n]{2,60}? ?(?:but |and )?(?:(?:nobody|no one|no body|none|nothing)(?: (?:is|was|are|else|really))* (?:there|present|around|here|in the room|can see|sees?|hears?)|(?:who|that|which)? ?(?:(?:is|are|was|were) )?not (?:really |actually )?(?:there|present|real)|(?:that|which|who) (?:we|others|no one|nobody|i) (?:cannot|can not|do not|don['’]?t|can|does not)? ?(?:see|hear|know))`, (m, x) => (/\b(?:tooth|teeth|lump|swelling|pain|help|doctor|tests?|medicine)\b/i.test(m) ? null : "seeing things")),
      rule(`(?:(?:says?|saying|thinks?|thinking|believes?|believing|feels?|feeling|tells?|telling|afraid|scared|fears?|insists?|suspects?|claims?|sure)(?: (?:that|us|me|everyone|family))* )(?:the )?(?:people|someone|somebody|some one|everyone|everybody|neighbours?|police|they|others|family|wife|husband|enem(?:y|ies)|villagers|a man|men|spirits?|ghosts?|army|\\p{L}+ people) [^,.;\\n]{0,30}?(?:kill|harm|poison|attack|catch|arrest|follow|watch|spy|against|plot|hurt|steal|looking at|talking about|reading)(?:ing|s|ed)?(?: (?:him|her|his|them|me|us|food|mind|thoughts))*`, (m, x) => (/\b(?:beat\w*|threat\w*|violence|drunk husband|police case)\b/i.test(x.all) ? null : fresh(x) ? "abnormal behaviour" : "delusions")),
      rule(`(?:${CANNOT} )?hear(?:s|ing)? ${some("(?:some|strange|different|many|other|dead|unknown|the|of)")}(?:voices?(?! (?:well|clearly|properly))|sounds? of people|people (?:talking|calling|speaking|shouting)(?! (?:well|clearly|properly))|someone (?:talking|calling|speaking))`, (m, x) => (/^(?:can|unable|not|fail|diff|troub)/i.test(m) || DEAF.test(x.all) ? null : fresh(x) && !/hallucinations/.test(x.all) ? "hallucinations, hearing voices" : "hearing voices")),
      rule(`pick(?:s|ing)? (?:at|on) (?:(?:the|his|her|bed|in) )*(?:clothes|clothing|air|sheets?|bed ?(?:sheets?|clothes)|blankets?|things|skin in air|imaginary\\p{L}*)|(?:catch(?:es|ing)?|grab(?:s|bing)?|reach(?:es|ing)? for|pluck(?:s|ing)?|pick(?:s|ing)?|hold(?:s|ing)?) (?:(?:things|something|objects|at) )*(?:in|at|from) (?:the )?air|(?:pull(?:s|ing|ed)) (?:out )?(?:(?:his|her|the) )*(?:drips?|cannula|iv line|catheter|tubes?)(?: out)?`, m => `confused picking at clothes`),
      rule(`${WAS}(?:mad(?:ness)?|crazy|insane|lunatic|possessed|violent|aggressive|combative|uncontrollable|out of control|delirious)(?! (?:busy|hungry|itching|itchy|about|honey|dog|cow|animal|cat|vomiting|cough|pain|at|with (?:me|him|her|us)))(?: (?:like|person|man|woman|and|behaviou?r|nature|since))?`, (m, x) => (/\b(?:dog|cat|cow|monkey|bitten|husband (?:is|was)|drunk husband|partner|beaten by|assault\w*|tantrums?|vomiting|cough\w*)\b/i.test(x.all) || /\bmad (?:at|with)\b/i.test(x.all) ? null : /delirious/i.test(m) ? "delirious" : "abnormal behaviour")),
      rule(`(?:behav|act|talk)(?:es?|s|ing|ed)? (?:(?:very|so|too|quite|a bit|little|like|a|in|an|the|is|has|been|suddenly|as|if|all|some|more) )*(?:strange(?:ly)?|odd(?:ly)?|abnormal(?:ly)?|weird(?:ly)?|un ?usual(?:ly)?|different(?:ly)?|fun+y|fun+ily|mad(?:ly| man| person| woman)?|crazy|crazily|mental|childish(?:ly)?|(?:small )?child(?:ren)?|baby|violent(?:ly)?|aggressive(?:ly)?|bad(?:ly)?|wild(?:ly)?|drunk(?:ard| man| person)?|(?:not|${NT}) (?:normal|proper|right|usual)(?:ly)?|(?:other|another|different) person)(?: (?:way|manner))?|(?:${NT}) ${BIT}(?:behav|act)(?:es?|s|ing|ed)? ${some("(?:like|in|a|the|his|her|as)")}(?:normal(?:ly)?|proper(?:ly)?|usual(?:ly)?|right|himself|herself|before|well|usual self)|(?:strange|odd|abnormal|weird|un ?usual|changed?|bizarre|violent|aggressive|different|disturbed|altered|fun+y|inappropriate|mad|childish|disorgani[sz]ed|wild) (?:in )?(?:(?:his|her) )?(?:behaviou?rs?|acts?|actions?|manners?|personality|activity|activities)|(?:behaviou?rs?|personality|nature|character|attitude) ${some("(?:is|are|was|has|have|been|suddenly|now|of|the|patient|very|completely|totally|all|got)")}(?:changed?|changes|changing|strange|odd|abnormal|weird|un ?usual|different|${NT} (?:normal|usual|right|proper|like before)|altered|disturbed|violent|mad)|change (?:in|of) (?:(?:his|her|the) )*(?:behaviou?rs?|personality|character|nature)|(?:became|become|becomes|becoming|gone|turned|is|has gone|very) (?:very |so |too |like |a |small )*(?:childish|(?:like )?(?:a )?(?:small )?child(?= since| again))`, (m, x, g, before) => (/\b(?:bowel|bladder|skin|colou?r|weight|urine|stool|tantrums?|teenage\w*|school complaint)\b/i.test(x.part) || BEAST.test(before) || (/\btalk/i.test(m) && /fun+y/i.test(m) && !fresh(x)) ? null : /\b(?:childish\w*|child(?:ren)?|baby|drunk\w*)\b/i.test(m) && !long(x) ? "confused" : "abnormal behaviour")),
      rule(`(?:ghosts?|spirits?|evil spirits?|demons?|devils?|deit(?:y|ies)|black magic|witch\\p{L}*|naga|lu|dre|soul) (?:(?:has|have|had|is|was|been|a|the|of|an) )*(?:caught|catch(?:es|ing)?|entered|enters|possess\\p{L}*|attack\\p{L}*|got into|taken|took|inside|come (?:in|into|on|over)|came (?:in|into|on|over)|holding|disturb\\p{L}*|harm\\p{L}*|lost|left|gone)(?: (?:him|her|his|body|the|by|into|me|inside))*|(?:caught|possessed|attacked|entered|taken|disturbed|harmed) (?:by|with) (?:(?:a|an|the|some|evil|bad) )*(?:ghosts?|spirits?|demons?|devils?|deit(?:y|ies)|witch\\p{L}*|naga|god)|(?:in|into|goes into|went into|going into) (?:a )?trance`, (m, x) => (/^lu /i.test(m) && !/caught|possess|enter/i.test(m) ? null : "abnormal behaviour")),
      rule(`(?:(?:took|takes|taking|removes?|removed|removing|tears?|tore|tearing|throws?|threw|throwing) (?:off |out |away )?(?:(?:all|his|her|the|own) )*(?:clothes|clothing|dress|gho|kira)(?: off)?|naked|undress(?:es|ed|ing)?) ${some("(?:(?:and|in|on|the|front|of|people|others|public|road|outside|walking|running|goes|went|his|her|own)[ ,]?)")}(?:road|public|street|outside|people|others|guests?|visitors?|family|everyone|everybody|children|village|market|around|naked|for no reason|without reason)|(?:sings?|singing|laugh(?:s|ing)?|cr(?:ies|ying)|shout(?:s|ing)?|scream(?:s|ing)?|danc(?:es|ing)|smil(?:es|ing))(?: (?:and|,|&))? (?:sings?|singing|laugh(?:s|ing)?|cr(?:ies|ying)|shout(?:s|ing)?|danc(?:es|ing))(?! (?:due|because|with pain|from pain|at night|after))|(?:laugh(?:s|ing)?|shout(?:s|ing)?|sing(?:s|ing)?|danc(?:es|ing)|cr(?:ies|ying)|scream(?:s|ing)?) (?:(?:alone|by himself|by herself|to himself|to herself|at|his|her|the|all|night|day) )*(?:for no reason|without (?:any )?(?:reason|cause)|alone|by himself|by herself|to himself|to herself|at (?:family|people|everyone|everybody|nobody|his family|her family|his wife|us|others|relatives))|(?:beat(?:s|ing)?|hit(?:s|ting)?|attack(?:s|ing|ed)?|bit(?:es|ing)|fight(?:s|ing)?|throw(?:s|ing)?|break(?:s|ing)?) (?:(?:things|at|with|all|his|her|the|everything|and|own) )*(?:people|family|everyone|everybody|others|relatives|things(?= at| around)|his mother|his wife|her mother|household things)|(?:abus(?:es?|ing|ed)|scold(?:s|ing|ed)?|curs(?:es?|ing)|insult(?:s|ing|ed)?) (?:(?:at|all|the|his|her) )*(?:people|family|everyone|everybody|others|relatives|neighbours|us|villagers|all)`, (m, x) => (/\b(?:baby|infant|colic|teeth\w*|husband (?:beats?|hits?)|beaten|dog|tooth|hoarse\w*|voice|throat|chest pain|cough\w* after|tantrums?|school|class)\b/i.test(x.all) ? null : "abnormal behaviour")),
      rule(`(?:in|into) (?:his|her|their) own world|(?:${NT}) (?:in|with) (?:this|our|the real) world|(?:${NT}) (?:${BIT})(?:normal|right|proper|ok|okay|fine)(?= ?(?:since|from) (?:yesterday|this morning|morning|last night|today|the fall|accident))`, (m, x) => (/world/i.test(m) ? (long(x) ? null : "confused") : /\b(?:clothes|naked|shout\w*|family|mad|talk\w*|behav\w*|recogni\w*|sleep\w*)\b/i.test(x.all) ? "abnormal behaviour" : null)),

      // a child or an old person who has gone quiet
      rule(`(?:(?:very|too|so|looks?|looking|became|become|is|was|getting|got|feels?|bit|a bit|little|more|quite|child|baby|now|gone|turned|unusually|abnormally) )*(?:dull|lazy|listless|sluggish|inactive|very quiet|unusually quiet|not active|less active|apathetic)(?! (?:pain|ache|aching|headache|eyes?|colou?r|skin|vision|hearing|note|percussion|discomfort|tooth|back|sensation|abdom\\p{L}*|chest|tummy|in studies|at school))(?:(?: and|,)? (?:dull|lazy|quiet|weak|inactive|tired|sleepy|not active|not playing|listless))*`, (m, x) => { if (long(x) || FINE.test(x.all) || /\b(?:dull (?:pain|ache|aching|headache)|pain is dull|studies|hair)\b/i.test(x.all)) return null; const two = /\b(?:very|too|so|unusually|abnormally|listless|and|,)\b/i.test(m) || /\b(?:eyes? sunken|sunken|not (?:eating|drinking|feeding|taking|playing|sucking|smiling|crying|looking|passing)|does not|did not|only sleep\w*|loose|vomit\w*|fell|fits?|yellow|jaundice|blood|cold|breath\w*|floppy|limp|urine|diabet\w*|liver|kidney|drowsy|unconscious|confused|unresponsive)\b/i.test(x.all.replace(m, " ")); return two || (fresh(x) && !/\b(?:fever|cough|cold|runny)\b/i.test(x.all)) ? "drowsy dull" : null; }),
      rule(`(?:only |just |always )(?:moan(?:s|ing)?|groan(?:s|ing)?|whimper(?:s|ing)?|snor(?:es|ing))|(?:moan(?:s|ing)?|groan(?:s|ing)?|whimper(?:s|ing)?) only`, (m, x) => (long(x) || (/snor/i.test(m) && /\b(?:at night|when sleeping|in sleep)\b/i.test(x.all)) ? null : "drowsy")),
    ];
  })();
  const TIDY = [
    [/\bkerosine?\b/gi, "kerosene"], [/\bblood[- ]poisoning\b/gi, "septicaemia"],     // an infection, not a poison
    // "works with glyphosate": the job, not a poisoning, unless something was swallowed, breathed in or spilled
    [/\b(works? with|worked with|uses|sells|keeps|stores) (?:paraquat|gramoxone|glyphosate|round ?up|weedicides?|herbicides?|weed ?killers?|organophosph\w+|chlorpyri(?:f|ph)os|dimethoate|dichlorvos|profenofos|(?:zinc |alumini?um )?phosphide|celphos)\b(?![^]*\b(?:drank|drunk|swallowed|ate|eaten|took|taken|ingested|splashed|spilled|spilt|inhaled|breathed|sprayed|spraying|today|now)\b)/gi, "$1 farm chemicals"],
    // "Hb: 5", "SpO₂ is 82%", "BP = 80/50": the figure stays with its name
    [/₂/g, "2"], [/\b(hb|haemoglobin|hemoglobin|spo2|sats?|saturation|bp|rr|pr|hr|pulse|temp|rbs|grbs)\s*(?:[:=]|\b(?:is|of|at|only)\b)\s*(?=\d)/gi, "$1 "],
    // the area of a burn: "TBSA 18%", "16% burn", "scald of both legs, 16%" are all "n tbsa"; a SpO₂ or an HbA1c beside a burn is not
    [/\b(?:tbsa|bsa)[\s:=~]*(?:(?:is|of|about|around)\s+)?(\d{1,2})\b\s*(?:%|percent\b|per cent\b)?(?!\s*(?:h|hrs?|hours?|d|days?|mins?|minutes?)\b)/gi, "$1 tbsa "],
    [/\b(\d{1,2})\s*(?:%|percent\b|per cent\b)\s*(?=(?:of\s+)?(?:(?:the|his|her)\s+)?(?:total\s+)?(?:body|tbsa|bsa|burns?|scalds?|full thickness|partial thickness|superficial|deep)\b)/gi, "$1 tbsa "],
    [/\b((?:burn(?:s|t|ed)?|scald(?:s|ed)?|hot (?:water|tea|oil|milk|soup|rice|porridge|curry|ghee|metal|bitumen)|boiling [a-z]+|butter tea|flames?|fire)\b(?:(?!\b(?:spo2|sats?|saturation|room air|oxygen|o2|hba1c|ef|pcv|hct)\b)[^%]){0,80}?)\b(\d{1,2})\s*(?:%|percent\b|per cent\b)(?!\s*(?:on\s+|of\s+)?\b(?:spo2|sats?|saturation|room air|oxygen|o2|hba1c|ef|pcv|hct)\b)/gi, "$1$2 tbsa "],
    [/\bcerebro[\s-]?vascular accident\b/gi, "cva"], [/\bacute (?:kidney|renal) injury\b/gi, "aki"], [/\bby accident\b/gi, "accidentally"],     // no accident
    [/\?\s*(?=(?:snake|cobra|krait|viper|pit viper)\b)/gi, " "],                                             // "bite ?snake" is one thing
    [/\b(?:k\/c\/o|c\/o|h\/o|s\/o|p\/w)\b/gi, " "], [/\bw\/o(?:ut)?\b/gi, " without "], [/\bw\/(?=\s|\p{L})/giu, " with "],
    [/\(\s*[-–]\s*\)|[-–]\s*ve\b/gi, " absent "], [/\(\s*\+\s*\)|\+\s*ve\b/gi, " positive "],
    [/(?:\s|(?<=\p{L}))[-–]\s*(?=[,;.\n]|$)/gu, " absent "],                                         // "cough -", "LOC-, vomiting-"
    [/[:=]\s*(?=(?:absent|nil|no|none|negative|not\s+\p{L}+)\s*(?:[,;.\n]|$))/giu, " "], ...POISONED, ...EVERYDAY, ...MINDFUL];      // "Eschar: absent"
  // the same text is read for every complaint and every line: its last readings are kept
  const tidied = new Map(), tidy = x => { const s = String(x ?? ""); let t = tidied.get(s); if (t === undefined) { t = TIDY.reduce((t, [re, to]) => t.replace(re, to), s); if (tidied.size > 60) tidied.clear(); tidied.set(s, t); } return t; };
  const deniedAfter = (w, i) => {
    while (["is", "was", "are", "were"].includes(w[i])) i++;
    return w[i] === "absent" || w[i] === "negative" || (["nil", "no", "none"].includes(w[i]) && i === w.length - 1) || (w[i] === "not" && SEEN.has(w[i + 1]));
  };

  function deniedIn(words) {
    let cover = 0;
    return words.map((w, i) => {
      if (NEG.has(w)) { cover = STILL.has(words[i + 1]) ? 0 : 3; return false; }
      if (HAS.has(w)) { if (!NEG.has(words[i - 1])) cover = 0; return false; }      // "has cough", but "does not have cough"
      if (cover > 0 && FILL.has(w)) return true;
      const denied = cover > 0;
      cover = denied && OR.has(w) ? 3 : cover - 1;
      return denied;
    });
  }
  // parts: the word lists of one sentence. Returns the same shape, true where the word is denied.
  // loose: in a history "no vomiting, photophobia, neck stiffness" is probably a denied list, but "no fever, headache,
  // neck stiffness" is not: such parts are "maybe", which counts neither way, so the question stays open.
  function deniedMask(parts, loose) {
    const mask = parts.map(deniedIn), bare = w => w.length <= 3 && !w.some(x => PRESENT.has(x) || /...ed$/.test(x));
    const opensList = w => w.some((x, i) => NEG.has(x) && !STILL.has(w[i + 1]) && (x !== "not" || ["had", "have", "having", "any"].includes(w[i + 1])));
    parts.forEach((w, i) => {
      if (!opensList(w)) return;
      for (let j = i + 1; j < parts.length; j++) {
        if (parts[j].some(x => NEG.has(x) || HAS.has(x) || x === "with" || /^\d/.test(x))) return;
        const list = parts[j].some(x => OR.has(x)), maybe = !list && loose && j === parts.length - 1 && j > i + 1 && parts.slice(i + 1).every(bare);
        if (!list && !maybe) continue;
        for (let k = i + 1; k <= j; k++) mask[k] = mask[k].map(() => (list ? true : "maybe"));
        return;
      }
    });
    return mask;
  }

  // true when a and b differ by at most one insertion, deletion, substitution or swap of neighbouring letters
  function oneEdit(a, b) {
    if (a === b) return true;
    if (Math.abs(a.length - b.length) > 1) return false;
    if (a.length === b.length) {
      const diff = [];
      for (let i = 0; i < a.length; i++) if (a[i] !== b[i]) diff.push(i);
      if (diff.length === 1) return true;
      return diff.length === 2 && diff[1] === diff[0] + 1 && a[diff[0]] === b[diff[1]] && a[diff[1]] === b[diff[0]];
    }
    const [s, l] = a.length < b.length ? [a, b] : [b, a];
    let i = 0;
    while (i < s.length && s[i] === l[i]) i++;
    return s.slice(i) === l.slice(i + 1);
  }
  // a spelling slip keeps the first letter ("never" is not "fever"); these are real words one letter away
  const REAL_WORDS = new Set(["confusion", "contusion", "fewer", "fiver", "couch", "conch", "chilli", "chilly", "waist", "waists", "wrist", "wrists", "saying", "wheel", "wheels", "wheat", "wells", "wets", "scald", "scalds", "scalp", "scale", "loose", "lose", "louise", "hides", "bull", "bully", "vehicle", "tinel", "waking", "want", "wants", "wanted", "healing", "healed", "heals", "heads", "heading", "heard", "hearts", "drugs", "works", "words", "notes", "starting", "rinsing", "clearing", "flares", "median"]);
  const slip = (w, target) => target.length >= 5 && w.length >= 4 && !REAL_WORDS.has(w) && w[0] === target[0] && oneEdit(w, target);

  // the answer for each word is worked out once
  const once1 = make => { const seen = new Map(); return x => { if (!seen.has(x)) { if (seen.size > 3000) seen.clear(); seen.set(x, make(x)); } return seen.get(x); }; };

  /* ---------- complaints: free text in, complaints with their duration out ---------- */
  // named as "not written yet" instead of being ignored, until each gets its own presentation file
  OPD.PLANNED = {};     // { "Title": ["words", ...] }; empty since the periods got their own file

  // these hold the name of a complaint but are not one
  const OEDEMA = ["swelling of face", "swelling of the face", "swelling face", "facial swelling", "face swelling", "swollen face"].flatMap(a => ["legs", "both legs", "leg", "feet", "both feet", "limbs", "lower limbs", "hands", "body", "abdomen"].map(b => `${a} and ${b}`));     // water, not a tooth: no mouth complaint
  const NOT_COMPLAINTS = ["snake like", "snake shaped", "like a snake", "snake phobia", "snake gourd",
    ...["fear of", "afraid of", "scared of", "scared by", "frightened of", "frightened by", "chased by", "phobia of", "dreams of", "saw", "killed"].flatMap(a => ["", "a ", "the "].flatMap(b => ["snake", "snakes", "cobra", "krait", "viper"].map(c => `${a} ${b}${c}`))),     // a snake that did not bite
    ...["difficulty breathing", "difficulty in breathing", "breathing difficulty", "unable to breathe", "cannot breathe", "trouble breathing"].flatMap(a => [`${a} through nose`, `${a} through the nose`, `${a} from nose`]),
    ...["cold"].flatMap(c => [...["hand", "hands", "foot", "feet", "finger", "fingers", "toe", "toes", "leg", "legs", "arm", "arms", "limb", "limbs", "extremity", "extremities", "periphery", "peripheries", "skin", "body", "sweat", "sweats", "sweating", "clammy", "pale", "blue", "numb", "white", "pale leg", "and clammy", "and sweaty", "and pale", "and blue", "and numb", "to touch", "on touch", "to the touch", "intolerance", "sensation", "sensitivity", "exposure", "weather", "season", "climate", "place", "places", "wind", "air", "water", "bath", "drink", "drinks", "food", "foods", "milk", "ice", "compress", "sponging", "store", "chain", "nodule", "nodules", "abscess", "abscesses", "sore", "sores", "urticaria", "induced", "morning", "mornings", "night", "nights", "winter", "winters", "stone", "floor", "shivers", "war"].map(x => `${c} ${x}`),
      ...["feels", "feel", "feeling", "felt", "is", "very", "ice", "goes", "turns", "went", "turned", "becomes", "became", "gets", "in the", "in", "to the", "to", "on exposure to", "exposure to", "exposed to", "by", "from the", "hot and", "hot or", "hot", "body", "hands", "feet", "legs", "extremities", "peripheries", "skin", "hands are", "feet are", "limb", "leg", "foot", "hand"].map(x => `${x} ${c}`)]),     // cold, and not a cold
    "dont fit", "don t fit", "do not fit", "does not fit", "doesnt fit", "doesn t fit", "to be fit", "fits of anger", "fits of sneezing", "jaw jerk", "jaw jerks", ...["the screen", "screen", "tv", "the tv", "phone", "the phone", "mobile", "computer"].map(x => "staring at " + x), "knee jerk", "knee jerks", "ankle jerk", "ankle jerks", "fits in family", "fits in the family", "family history of fits", "family history of seizures", "family history of epilepsy", ...["eclampsia in previous pregnancy", "eclampsia in the previous pregnancy", "eclampsia in last pregnancy", "eclampsia in the last pregnancy", "previous eclampsia", "history of eclampsia", "h o eclampsia", "past eclampsia", "pre eclampsia", "preeclampsia"], "neck soft", "neck is soft", "soft neck", "neck supple", "supple neck", ...["duty", "work", "job", "school", "surgery", "operation", "anaesthesia", "travel", "flying", "driving", "sports", "sport", "training", "discharge", "service", "army", "police", "employment", "trek", "marriage", "certificate", "the job", "any work", "normal duty", "light duty"].map(x => "fit for " + x), "fit to", "fit and well", "medically fit", "physically fit", "feels fit", "looks fit", "fit and healthy", "not fit", "keep fit", "keeps fit", "rheumatic fever", "hay fever", "yellow fever", "burn scar", "old burn", "old burns", "old burn scar", "hair fall", "hair falling", "falling hair", "falling of hair", "rain fall", "rectal prolapse", "rectum prolapse", "prolapse rectum", "prolapse of rectum", "prolapse of the rectum", "prolapsed rectum", "prolapsed piles", "prolapse piles", "mitral valve prolapse", "collapsed lung", "collapse of lung", "lung collapse", "electrolyte imbalance", "hormonal imbalance",
    ...["throat", "eye", "eyes", "nose", "ear", "ears"].flatMap(a => [`itchy ${a}`, `itching ${a}`, `itch in the ${a}`, `itching in ${a}`, `itching in the ${a}`, `itching of ${a}`, `itching of the ${a}`, `${a} itching`, `${a} itchy`, `${a} itch`]),     // not of the skin
    "for long periods", "for longer periods", "for prolonged periods", "long periods of", "prolonged periods of", "for short periods",
    "no period pain", "no period pains", "no period problem", "no period problems", "no menstrual problem", "no menstrual problems", "no menstrual complaint", "no menstrual complaints",
    "nappy rash", "rash driving", "spots before the eyes", "spots in front of eyes", "spots in front of the eyes", "black spots in front of eyes", "dark spots in front of eyes", "black spots before the eyes",
    ...["peritonsillar", "tonsillar", "liver", "lung", "brain", "psoas"].map(a => `${a} abscess`),
    ...["old", "past", "previous", "past history of"].flatMap(a => ["discharge", "infection", "infections", "pain", "surgery", "disease"].map(b => `${a} ear ${b}`)),     // the ear in passing
    ...["penicillin", "amoxicillin", "sulfa", "sulpha", "nsaid", "aspirin", "diclofenac", "ibuprofen", "ceftriaxone"].flatMap(a => [`${a} allergy`, `allergy to ${a}`, `allergic to ${a}`]),     // the allergy box, not a rash
    ...["old", "past", "previous", "prior", "known", "known case of", "h o", "history of", "past history of", "family history of", "father had", "mother had", "risk of"].flatMap(a => ["stroke", "cva", "tia", "hemiplegia", "hemiparesis", "facial palsy", "bells palsy"].map(b => `${a} ${b}`)), "stroke before", "stroke last year", "stroke in the past", "stroke rehabilitation", "old polio", "polio in childhood",     // an illness of before
    ...["measles", "chickenpox", "scabies"].flatMap(a => [`${a} contact`, `contact with ${a}`, `${a} vaccine`]),
    ...["pain back of", "pain in back of", "pain in the back of", "pain over back of", "pain over the back of", "pain on the back of", "pain at the back of"]     // "pain in the back of the neck" is not back pain
      .flatMap(a => ["neck", "head", "throat", "knee", "thigh", "leg", "calf", "hand", "arm", "ear"].flatMap(b => [`${a} ${b}`, `${a} the ${b}`]))];

  const NUMBER = { half: 0.5, a: 1, an: 1, one: 1, two: 2, three: 3, four: 4, five: 5, six: 6, seven: 7, eight: 8, nine: 9, ten: 10, eleven: 11, twelve: 12, fifteen: 15, twenty: 20, thirty: 30, couple: 2, few: 3, several: 5, many: 7 };
  const UNIT = {}, HOUR = 1 / 24, MINUTE = 1 / 1440;
  // "x5t" is how a dictated "x5d" arrives
  [[MINUTE, "min mins mints minute minutes"], [HOUR, "h hr hrs hour hours"], [1, "d t day days dayz dy dys night nights"], [7, "w wk wks wek weks week weeks"], [14, "fortnight fortnights"],
    [30, "m mo mos mon mons mth mths mnt mnts mnth mnths month months"], [365, "y yr yrs year years"]].forEach(([n, ws]) => ws.split(" ").forEach(w => { UNIT[w] = n; }));
  const UNIT_WORDS = ["days", "week", "weeks", "month", "months", "year", "years", "hour", "hours", "minute", "minutes"], NOT_UNITS = new Set(["weak", "mouth", "mouths", "hourly"]);
  // a unit misspelt right after its number: "5 dasy", "2 weaks", "3 monhts"
  const unitOf = w => UNIT[w] ?? (w && w.length >= 4 && !NOT_UNITS.has(w) ? UNIT[UNIT_WORDS.find(u => u[0] === w[0] && oneEdit(w, u))] : undefined);
  const unitName = d => (d === MINUTE ? "minute" : d === HOUR ? "hour" : { 1: "day", 7: "week", 30: "month", 365: "year" }[d]);
  const VAGUE = { few: "a few", couple: "a couple of", several: "several", many: "many" };
  const OVER = new Set(["settled", "resolved", "subsided", "gone", "stopped"]);
  const RATE = new Set(["times", "twice", "once", "thrice", "per", "every", "each", "episodes"]);   // "3 times a day" is not a duration
  const EACH_TIME = new Set(["after", "every", "each", "within", "lasting", "lasts", "lasted"]);       // "chest pain lasting 10 minutes", "after 2 hours"
  const LASTING = new Set(["for", "since", "from", "of", "x"]);
  const numberOf = w => (/^\d/.test(w || "") ? parseFloat(w) : NUMBER[w] ?? null);
  const plural = (n, unit) => `${n} ${unit}${n === 1 ? "" : "s"}`;
  const sayUnit = (x, n, u, word) => { if (u === 14) { n *= 2; u = 7; }
    const name = /^night/.test(word) ? "night" : unitName(u);
    return VAGUE[x] ? `${VAGUE[x]} ${name}s` : n === 0.5 ? `half ${name === "hour" ? "an" : "a"} ${name}` : plural(n, name); };

  // {days, len, say} when a duration starts at word i; raw: said in words that are kept as they are ("since morning")
  function durationAt(w, i) {
    const x = w[i], prev = w[i - 1], n = numberOf(x);
    if (x === "sincedays") return { days: +w[i + 1], len: 2, raw: true };
    if (n != null && !(NUMBER[x] && RATE.has(prev))) {
      let j = i + 1;
      if ((w[j] === "of" && x === "couple") || ((w[j] === "a" || w[j] === "an") && x === "half")) j++;
      const u = unitOf(w[j]);
      if (u === 365 && n > 30) return null;                   // "cough, 65 y": an age
      if (u < 1 && EACH_TIME.has(prev)) return null;
      if (u) return { days: n * u, len: j - i + 1, unit: u, say: sayUnit(x, n, u, w[j]) };
    }
    if ((x === "day" || x === "d") && /^\d/.test(w[i + 1] || "") && !unitOf(w[i + 2])) return { days: parseFloat(w[i + 1]), len: 2, say: plural(parseFloat(w[i + 1]), "day") };
    if (x === "yesterday" || x === "yest" || x === "yday" || (x.length > 6 && x[0] === "y" && oneEdit(x, "yesterday"))) return { days: 1, len: 1, raw: true };
    if (["today", "morning", "afternoon", "evening", "night"].includes(x) && ["since", "this", "last", "from"].includes(prev)) return { days: 1, len: 1, raw: true };
    if ((prev === "last" || prev === "past") && UNIT[x] && x.length > 3) return { days: UNIT[x], len: 1, raw: true };
    if (LASTING.has(prev) && ["hours", "days", "weeks", "months", "years"].includes(x)) return { days: UNIT[x] * (x === "days" ? 3 : 2), len: 1, raw: true };     // "knee pain for years"
    if (x === "fortnight") return { days: 14, len: 1, say: "2 weeks" };
    return null;
  }

  // since a day, a date, a month or a year: counted from today
  OPD.today = () => new Date();
  const MONTHS = "jan feb mar apr may jun jul aug sep oct nov dec".split(" "), MON = "(jan(?:uary)?|feb(?:ruary)?|mar(?:ch)?|apr(?:il)?|may|june?|july?|aug(?:ust)?|sept?(?:ember)?|oct(?:ober)?|nov(?:ember)?|dec(?:ember)?)";
  const WEEKDAY = "(sun|mon|tue|wed|thu|fri|sat)", DATE_YEAR = "((?:19|20)\\d\\d)", FROM = "\\b(?:since|from|on)\\s+(?:the\\s+)?";
  const since = (whole, y, m, d) => {
    const now = OPD.today(), day0 = new Date(now.getFullYear(), now.getMonth(), now.getDate()), year = y == null ? now.getFullYear() : +y < 100 ? 2000 + +y : +y;
    let at = new Date(year, m, d);
    if (m > 11 || d > 31 || d < 1) return whole;
    if (y == null && at > day0) at = new Date(year - 1, m, d);
    const n = Math.round((day0 - at) / 864e5);
    return n < 0 || n > 36500 ? whole : ` sincedays ${Math.max(1, n)} `;
  };
  const weekday = (whole, name) => { const n = (OPD.today().getDay() - ["sun", "mon", "tue", "wed", "thu", "fri", "sat"].indexOf(name.slice(0, 3)) + 7) % 7 || 7; return ` sincedays ${n} `; };
  const SINCE = [
    [new RegExp(`\\b(?:since|from)\\s+(?:last\\s+|this\\s+)?${WEEKDAY}(?:day|s|sday|nesday|nes|r|rs|rsday|urday)?\\b`, "g"), weekday],
    [new RegExp(`\\b(?:on|last)\\s+(?:last\\s+)?${WEEKDAY}(?:day|sday|nesday|rsday|urday)\\b`, "g"), weekday],
    [new RegExp(`${FROM}(\\d{1,2})[/.-](\\d{1,2})[/.-](\\d{4}|\\d{2})\\b`, "g"), (m, d, mo, y) => since(m, y, mo - 1, +d)],
    [new RegExp(`${FROM}(\\d{1,2})/(\\d{1,2})\\b(?!\\s*/)`, "g"), (m, d, mo) => (+mo === 7 || +mo === 12 || +mo > 12 ? m : since(m, null, mo - 1, +d))],     // "since 5/7" is 5 days
    [new RegExp(`${FROM}(\\d{1,2})(?:st|nd|rd|th)?\\s*(?:of\\s+)?${MON}\\b(?:\\s*,?\\s*${DATE_YEAR})?`, "g"), (m, d, mo, y) => since(m, y, MONTHS.indexOf(mo.slice(0, 3)), +d)],
    [new RegExp(`${FROM}${MON}\\s+(\\d{1,2})(?:st|nd|rd|th)?\\b(?:\\s*,?\\s*${DATE_YEAR})?`, "g"), (m, mo, d, y) => since(m, y, MONTHS.indexOf(mo.slice(0, 3)), +d)],
    [new RegExp(`\\b(?:since|from)\\s+(?:last\\s+)?${MON}\\b(?:\\s+${DATE_YEAR})?`, "g"), (m, mo, y) => since(m, y, MONTHS.indexOf(mo.slice(0, 3)), 1)],
    [new RegExp(`\\b(?:since|from)\\s+${DATE_YEAR}\\b(?!\\s*[/-])`, "g"), (m, y) => since(m, y, 0, 1)]];

  // ages, weeks of pregnancy, dates and "3 days a week" are numbers with a unit too, but not how long it has lasted
  const WEEKS = "(?:w|wks?|weeks?|m|months?)", PREGNANT = "(?:pregnan\\w*|preg|gestation\\w*|gravid|pog|ga|lmp|post\\s*partum|post\\s*natal|post\\s*delivery)";
  const NOT_DURATIONS = [
    /\bh?ba1c\b|\bha1c\b/gi,
    /\bage[d:]?\s*\d{1,3}(?:\s*(?:y(?:ea)?rs?|y))?\b/gi,
    /\b\d{1,3}\s*-?\s*(?:y(?:ea)?rs?|y)[\s.\/-]*(?:o(?:ld)?|m|f|male|female|man|woman|boy|girl|lady)\b/gi,     // 45 y/o, 65 y F
    /\b\d{1,3}[\s\/-]*(?:male|female)\b/gi,
    new RegExp(`\\b\\d{1,2}(?:\\s*\\+\\s*\\d)?\\s*${WEEKS}\\s*(?:of\\s+)?${PREGNANT}\\b`, "gi"),
    new RegExp(`\\b(?:${PREGNANT}|g\\d\\s*p\\d\\w*)[\\s,:=-]*(?:at|of|for|x)?\\s*\\d{1,2}(?:\\s*\\+\\s*\\d)?\\s*${WEEKS}\\b`, "gi"),
    /\blmp\b[^,;.\n\d]{0,12}\d{1,3}\s*(?:d|days?|w|wks?|weeks?|m|months?)(?:\s+(?:ago|back|before))?\b/gi, /\bat\s+\d{1,2}(?:\s*\+\s*\d)?\s*(?:w|wks?|weeks?)\b/gi, /\b\d{1,2}\s*(?:d|days?|w|wks?|weeks?)\s+(?:after|before)\s+(?:her\s+|the\s+|my\s+|last\s+)*(?:periods?|menses)\b/gi,     // the last period; "bleeding at 30 weeks"
    /\b(?:va|vision|visual\s+acuity|acuity)\b[^,;.\n]{0,20}?\d+\s*\/\s*\d+/gi,     // 6/24
    /\b\d+\s*(?:d|days?|nights?|times)\s+(?:a|per|every|each|in\s+a)\s+(?:d|day|wk|week|month|year)\b/gi,
    /(?<=\b(?:stools?|motions?|episodes?|bouts?|vomits?|vomiting|diarrh?oea)\s+)(?:a|per|every|each|in\s+a)\s+(?:d|day|wk|week|month)\b/gi     // 5 loose stools a day
  ];
  const WORD_N = { one: 1, two: 2, three: 3, four: 4 };
  // "6 weeks amenorrhoea": the word stays with its own time, which is not how long the bleeding or the vomiting has lasted
  const AMEN = "(amenorrh?o?ea)", SPAN = "(\\d{1,3})\\s*(d|days?|w|wks?|weeks?|m|months?|y|yrs?|years?)";
  const NO_PERIODS = [[new RegExp(`\\b${SPAN}\\s*(?:of\\s+)?${AMEN}\\b`, "gi"), (m, n, u, a) => ` ${a} owndays ${n * UNIT[u.toLowerCase()]} `],
    [new RegExp(`\\b${AMEN}[\\s,:=-]*(?:of|for|x|since)?\\s*${SPAN}\\b`, "gi"), (m, a, n, u) => ` ${a} owndays ${n * UNIT[u.toLowerCase()]} `]];

  /* ---------- words run together or badly spelt ---------- */
  const JOINING = new Set(["since", "for", "from", "and", "with", "x"]), SHORT_NAMES = new Set(["sob", "lbp"]);
  const UNITS_LONG = Object.keys(UNIT).filter(u => u !== "t").sort((a, b) => b.length - a.length);
  // where to cut "fevercough", "coughsince": only into words that are known, the fewest that fill it
  const apart = (w, vocab) => {
    if (w.length < 6 || vocab.has(w) || w === "sincedays" || w === "owndays") return null;
    const best = [[]];
    for (let i = 3; i <= w.length; i++) for (let j = 0; j < i; j++) {
      const x = w.slice(j, i);
      if (best[j] && (JOINING.has(x) || (x.length >= 4 && vocab.has(x))) && (!best[i] || best[j].length + 1 < best[i].length)) best[i] = [...best[j], j];
    }
    const at = best[w.length];
    return at && at.length > 1 && at.some((j, k) => !JOINING.has(w.slice(j, at[k + 1]))) ? at.slice(1) : null;
  };
  // "5 dcough": the unit belongs to the number, the rest is the next complaint
  const afterNumber = (w, vocab) => {
    if (vocab.has(w) || unitOf(w) || REAL_WORDS.has(w)) return null;
    for (const near of [false, true]) for (const u of UNITS_LONG) {
      const rest = w.slice(u.length);
      if (!w.startsWith(u) || (rest.length < 4 && !SHORT_NAMES.has(rest))) continue;
      if (vocab.has(rest) || heard(rest) !== rest) return [u.length];
      const more = apart(rest, vocab);
      if (more) return [u.length, ...more.map(k => u.length + k)];
      if (near && rest.length >= 5 && [...vocab].some(v => slip(rest, v))) return [u.length];
    }
    return null;
  };
  // two letters may be wrong in these long names; the rest are the usual wrong spellings
  const LONG_NAMES = ["diarrhoea", "diarrhea", "headache", "vomiting", "breathlessness", "shortness", "dizziness", "giddiness", "abdominal", "menstruation", "micturition", "urination", "discharge"];
  const SLIPS = new Set(["pian"]);      // known in some names only: "back pian"
  const SOUNDS = [[/^d[iya]+h?[aeou]*r+h?[oeiu]*[ae]+h?$/, "diarrhoea"], [/^(?:cof+|couf+|kof+|kough|caf+)$/, "cough"], [/^(?:pian|paim|paon|paain|pein)$/, "pain"], [/^(?:thort|throt|thorat|throte|thoat|troat)$/, "throat"]];
  function edits(a, b, most) {
    if (Math.abs(a.length - b.length) > most) return most + 1;
    let row = Array.from({ length: b.length + 1 }, (_, j) => j), old = row;
    for (let i = 1; i <= a.length; i++) {
      const now = [i];
      for (let j = 1; j <= b.length; j++) {
        now[j] = Math.min(row[j] + 1, now[j - 1] + 1, row[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
        if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) now[j] = Math.min(now[j], old[j - 2] + 1);
      }
      old = row; row = now;
    }
    return row[b.length];
  }
  const heard = once1(w => {
    const s = SOUNDS.find(([re]) => re.test(w));
    return s ? s[1] : w.length >= 6 && !/ed$/.test(w) && LONG_NAMES.find(x => x[0] === w[0] && edits(w, x, 2) <= 2) || w;
  });

  /* the words of each sentence, in parts between commas; at: the stretch of the text each word came from.
     vocab: every word the complaints are known by */
  function sentencesOf(text, vocab = new Set(), pt = null) {
    let t = tracked(String(text ?? ""));
    const on = (re, to) => { t = swap(t, re, to); };
    TIDY.forEach(r => on(...r));
    NO_PERIODS.forEach(r => on(...r));
    NOT_DURATIONS.forEach(re => on(re, " "));
    on(/\b(\d{1,3})[\s\/-]*([mf])(?!\p{L})/giu, (m, n, x) => ((/[MF]/.test(x) ? n >= 13 : n > 24) ? " " : m));                    // 45M, 30/F
    const low = t.s.toLowerCase();
    t = { s: low.length === t.s.length ? low : [...Array(t.s.length).keys()].map(i => { const c = t.s[i].toLowerCase(); return c.length === 1 ? c : t.s[i]; }).join(""), at: t.at };
    SINCE.forEach(r => on(...r));
    on(/\bsince\s+(?:(?:his|her|my|early|very)\s+)*(?:childhood|birth|infancy|young)\b/g, () => ` sincedays ${pt && pt.ageM ? Math.round(pt.ageM * 30.4) : 3650} `);
    on(/\b(since|from|on)\s+\d{1,2}\s*\/\s*12\b(?!\s*\/)/g, "$1 ");                                             // since 18/12: a date
    on(/\b(\d+)(?:st|nd|rd|th)\s+day\b/g, "$1 days"); on(/\b\d+(?:st|nd|rd|th)\b/g, " ");                     // 5th day; 1st episode
    on(/\b1\s*\/\s*2\b(?!\s*\/)/g, " half ");
    on(/\b(\d+|one|two|three|four)\s+(?:and\s+)?(?:a\s+)?half\s+(?=(?:d|days?|w|wks?|weeks?|m|months?|y|years?|h|hrs?|hours?)\b)/g, (m, n) => ` ${(WORD_N[n] || +n) + 0.5} `);
    on(/\bh\/a\b/g, " ha "); on(/\bs\/t\b/g, " st "); on(/\blose\s+(?=(?:motions?|stools?|motoins?)\b)/g, "loose ");
    on(/\d+(?:\.\d+)?\s*(?:-|–|\bto\b|\bor\b)\s*(?=\d)/g, "");                                  // 3-4 days: 4
    on(/(\d+)\s*\/\s*(7|52|12|24)(?![\d/])/g, (m, n, u) => ` ${n} ${{ 7: "days", 52: "weeks", 12: "months", 24: "hours" }[u]} `);   // 5/7, 2/52, 3/12, 6/24
    on(/[?.;!]+(?=\s*(?:[x×*]|for\b|since\b)\s*\d)|\?+(?=\s*\d)/g, " ");                                     // "cough? x2d"
    on(/(?<!\bse)[x×*]\s*(?=\d)/g, " "); on(/(\d)(?=\p{L})/gu, "$1 "); on(/(\p{L})(?=\d)/gu, "$1 ");                 // x5d
    if (vocab.size) {
      t = cutWords(t, /\p{L}+/gu, (w, before) => (/\d\s*$/.test(before) && afterNumber(w, vocab)) || apart(w, vocab));
      on(/\p{L}{3,}/gu, w => (UNIT[w] || (vocab.has(w) && !SLIPS.has(w)) ? w : heard(w)));
    }
    on(/[+&]/g, " and "); on(/\//g, " or "); on(/:/g, " ");
    const out = [];
    let parts = [], w = [];
    w.at = [];
    const part = () => { if (w.length) parts.push(w); w = []; w.at = []; }, sentence = () => { part(); if (parts.length) out.push(parts); parts = []; };
    for (const m of t.s.matchAll(/\d+(?:\.\d+)?|\p{L}+|[,;!?\n\r.]/gu)) {
      const x = m[0], i = m.index;
      if (x === ",") part();
      else if (x === "but" || (/^[;!?\n\r.]$/.test(x) && !(x === "." && /\d/.test(t.s[i + 1] || "")))) sentence();
      else if (x !== ".") { w.push(x); w.at.push([t.at[i][0], t.at[i + x.length - 1][1]]); }
    }
    sentence();
    return out;
  }

  /* names put together from short lists, for a complaint that can be in many places: "pain in" + "the left" + "knee",
     or "knee" + "pain". patterns: [{ before, at, after }] in the presentation file; the longest reading wins.
     as: "alone": such a name gives way like the words in alone (see behind); site: the kind it stands for, also when only
     the history has it (sitesOf); told: it opens the screen from the history too */
  const longFirst = texts => (texts || []).map(wordsOf).filter(x => x.length).sort((a, b) => b.length - a.length);
  const builtOnce = new WeakMap(), builtOf = p => { if (!builtOnce.has(p)) builtOnce.set(p, (p.patterns || []).map(x => ({ ...x, ...Object.fromEntries(["before", "at", "after"].map(k => [k, longFirst(x[k])])) }))); return builtOnce.get(p); };
  const SIDE_WORDS = new Set(["the", "his", "her", "my", "left", "right", "both", "lt", "rt", "l", "r", "b", "or", "bilateral", "one"]);
  const fitsAt = (w, i, x) => x.every((y, j) => w[i + j] === y || slip(w[i + j] || "", y));
  function builtAt(w, i, patterns) {
    let best = null;
    const take = (p, end) => { if (end - i > (best ? best.words.length : 0)) best = { id: p.id, title: p.title, status: p.as || "match", words: w.slice(i, end), kind: p.site }; };
    (patterns || []).forEach(p => {
      p.before.filter(b => fitsAt(w, i, b)).forEach(b => {
        for (let j = i + b.length, k = 0; k < 5 && j < w.length; j++, k++) {
          const at = p.at.find(x => fitsAt(w, j, x));
          if (at) { take(p, j + at.length); break; }
          if (!SIDE_WORDS.has(w[j])) break;
        }
      });
      p.at.filter(x => fitsAt(w, i, x)).forEach(x => { const y = p.after.find(z => fitsAt(w, i + x.length, z)); if (y) take(p, i + x.length + y.length); });
    });
    return best;
  }

  function phraseList(presentations, planned, man) {
    const list = [];
    const push = (text, entry) => { const words = wordsOf(text); if (words.length) list.push({ words, ...entry }); };
    Object.entries(presentations || {}).forEach(([id, p]) => {
      if (man && p.who === "f") return;
      const own = new Set((p.ownDays || []).map(t => wordsOf(t).join(" "))), alone = new Set(p.alone || []);
      const his = man && p.men && presentations[p.men.to] ? p.men : null;
      const add = (t, entry) => { if (!his) push(t, entry); else if (wordsOf(t).includes(his.has)) push(t, { ...entry, id: his.to, title: presentations[his.to].title }); };
      [p.title, ...(p.synonyms || []), ...(p.abbr || [])].forEach(t => add(t, { id, title: p.title, status: "match" }));
      const title = wordsOf(p.title);   // "fever with headache" names two complaints: it must not swallow the second
      (p.alsoCovers || []).filter(t => { const w = wordsOf(t); return !title.every(x => w.includes(x)); })
        .forEach(t => add(t, { id, title: p.title, status: "covered" }));
      ((p.afterAge || {}).words || []).forEach(t => add(t, { id, title: p.title, status: "aged" }));
      ((p.bare || {}).words || []).forEach(t => add(t, { id, title: p.title, status: "bare", any: alone.has(t) }));
      (p.alone || []).forEach(t => add(t, { id, title: p.title, status: "alone" }));     // "dark urine": the complaint when nothing else is, a clue beside a fever
      if (own.size) list.forEach(e => { if (e.id === id && own.has(e.words.join(" "))) e.own = true; });
    });
    // the same words can be one complaint up to an age and another after it ("bleeding PV")
    const at = new Map(list.filter(e => e.status === "aged").map(e => [e.words.join(" "), e]));
    if (at.size) list.forEach(e => { const old = e.status !== "aged" && at.get(e.words.join(" ")); if (old && !e.old) { e.old = old; old.young = old.young || e; } });
    list.patterns = Object.entries(presentations || {}).flatMap(([id, p]) => builtOf(p).map(x => ({ id, title: p.title, ...x })));
    const written = new Set(Object.values(presentations || {}).map(p => p.title));
    Object.entries(planned || {}).filter(([t]) => !written.has(t)).forEach(([title, ps]) => ps.forEach(t => push(t, { title, status: "planned" })));
    NOT_COMPLAINTS.forEach(t => push(t, { status: "ignore" })); OEDEMA.forEach(t => push(t, { status: "ignore" }));
    list.rules = new Map(Object.entries(presentations || {}).filter(([, p]) => p.notBefore || p.accident || p.takes || p.takesNew || p.takesFrom || p.aloneUnless || p.behind || p.firm || p.bare || p.told || p.together).map(([id, p]) => [id,
      { told: p.told, toldBuilt: builtOf(p).filter(x => x.told), together: p.together, bare: p.bare && { said: p.bare.said, unless: new Set(p.bare.unless) }, notBefore: longFirst(p.notBefore), accident: p.accident, takes: new Set((p.takes || []).map(t => wordsOf(t).join(" "))), takesNew: new Set((p.takesNew || []).map(t => wordsOf(t).join(" "))), takesFrom: new Set(p.takesFrom || []), aloneUnless: p.aloneUnless && new Set(p.aloneUnless), behind: p.behind && new Set(p.behind),
        firm: p.firm && { said: p.firm.words, words: new Set(p.firm.words.map(t => wordsOf(t).join(" "))), behind: new Set(p.firm.behind), free: p.firm.free || [] } }]));
    list.vocab = new Set(list.flatMap(e => e.words).concat(list.patterns.flatMap(p => [...p.before, ...p.at, ...p.after].flat())));
    return list.sort((a, b) => b.words.length - a.words.length || (b.status === "aged") - (a.status === "aged"));
  }

  // built once for the same content: it is read on every keystroke, also on slow phones
  const phraseLists = new WeakMap();
  function phrasesOnce(presentations, planned, man) {
    if (!presentations) return phraseList(presentations, planned, man);
    const n = Object.keys(presentations).length, all = phraseLists.get(presentations) || {}, had = all[man ? "m" : "any"];
    if (had && had.planned === planned && had.n === n) return had.list;
    const list = phraseList(presentations, planned, man);
    phraseLists.set(presentations, { ...all, [man ? "m" : "any"]: { planned, n, list } });
    return list;
  }

  /* the phrases of a list that can begin with this word, in the list's order. Kept for the next keystroke: there are
     thousands of phrases, and the words before the cursor do not change */
  const starts = new WeakMap();
  const startingWith = (list, x, how, begins) => {
    if (!starts.has(list)) starts.set(list, new Map());
    const seen = starts.get(list), key = how + x;
    if (!seen.has(key)) { if (seen.size > 600) seen.clear(); seen.set(key, x == null ? [] : list.filter(begins)); }
    return seen.get(key);
  };

  function phraseAt(w, i, list) {
    const listed = listedAt(w, i, list), built = builtAt(w, i, list.patterns);
    return built && (!listed || built.words.length > listed.words.length || (listed.status === "ignore" && built.words.length === listed.words.length)) ? built : listed;
  }
  function listedAt(w, i, list) {
    const same = (x, y, last) => x === y || (last && y.length > 3 && (x === y + "s" || x === y + "es"));   // "has" is not two HAs
    const exact = startingWith(list, w[i], "=", p => same(w[i], p.words[0], p.words.length === 1)).find(p => p.words.every((y, j) => same(w[i + j], y, j === p.words.length - 1)));
    if (exact) return exact;
    return startingWith(list, w[i], "~", p => p.status === "match" && (w[i] === p.words[0] || slip(w[i], p.words[0]))).find(p => i + p.words.length <= w.length && p.words.every((y, j) => w[i + j] === y || slip(w[i + j], y))
      && (p.words.length === 1 || p.words.some((y, j) => w[i + j] === y))) || null;
  }

  /* {found: [{id, title, status, days}], planned: [title]} in the order written. A duration belongs to the complaints
     before it that have none yet ("fever and cough for 3 days"), or to those after it ("5 days fever, 2 days cough").
     Rules a complaint's file can hold, for words that belong to it only sometimes:
     notBefore: not this complaint when one of these follows ("yellow discharge" + "from the ear")
     aloneUnless: its "alone" words count beside another complaint too, but never when one of these is written ("ear pain, yellow discharge")
     behind: its "alone" words count beside another complaint too, but not beside one of these ("cold and cough" is the cough screen, "cold and loose stools" is two)
     stays: { complaint: kinds }: one of these kinds of it does not give way to that complaint ("wrist drop, toothache" is two)
     firm: those of its "alone" words that count beside any other complaint but firm.behind ("vomiting, seizure"), unless told of long ago; beside those too
       once one of firm.free is written ("headache, fits, pregnant": eclampsia);
       and when only the history has them, a word it takes opens it too ("tongue bite", then "had a seizure")
     men: in a man its words with men.has in them are the complaint men.to, and its other words are not read
     bare: words that open it beside another complaint only once one of its said words is written ("bleeding" + "pregnant");
       on their own they open it in a woman (those in alone: in anyone); never once one of its unless words is written ("gums")
     ownDays: words with a time of their own ("no periods for 3 months"): it is not that of another complaint, nor of the
       rest of this one ("bleeding PV 2 days") when that is written too
     who: "f": not read in a man
     told: words that open it beside the complaint typed, also when only the history has them, unless told of long ago; not beside its firm.behind
     together: [{ all: [words, words], unless, site, toAgeM }]: signs that open it only when one of each list is written, in the complaint or the history ("sprayed" + "sweating")
     afterAge: words that open it only from an age, or once one of its said words is written, and the site they stand for ("bleeding PV" at 60); before it they are the complaint that has the same words, if any
     takes: words of another complaint that are part of this one when both are written ("white discharge with itching")
     takesNew: the same, unless they have lasted longer than it has ("hot tea spilled 1 hour, blisters")
     takesFrom: whole complaints that are part of this one when both are written ("snake bite, vomiting"), unless they
       have lasted longer than it has, or longer than 2 weeks where it has no days ("knee pain for years, snake bite today")
     accident: an injury written with a sign of the head counts beside every other complaint, in any order, also when it is only
       in the history: "RTA with LOC and vomiting", "vomiting" and "fell from the roof this morning". See accidentIn */
  const PAST_END = new Set(["ago", "back", "before", "earlier"]), PAST_EVENT = new Set("had history operated operation surgery accident rta fell fall injury injured delivered delivery vaccinated vaccination vaccine injection admitted treated recovered hospitalised hospitalized bitten bite fracture plaster".split(" "));
  OPD.parseComplaints = (...a) => { const { found, planned } = readText(...a); return { found, planned }; };
  /* "danger": an accident with a danger sign, "mild": with a headache or dizziness only, "body": with a sign of the abdomen, the neck or the
     spine (any: with whatever is typed, once that opens nothing: "pain in left arm" and "slipped on the stairs"), or null. The lists of the file:
     strong: an accident whatever else is written; falls: one that a faint can have caused, so "fainted and fell" needs a sign that
     came after it; weak: a bare "injury", which needs more than vomiting; faint, after, sick, soft, giddy: the signs; notAfter: "hair" + "fall"; high: "fell off the" + "motorbike";
     site: the site of the head, named too; own: the causes that show a screen looks after the body itself */
  const LONG_AGO = /\b(?:\d+|one|two|three|four|five|six|several|many|few|a) (?:years?|yrs?) (?:ago|back|before|earlier)\b|\blast year\b|\bchildhood\b|\b(?:in|since|year) (?:19|20)\d\d\b|\b(?:[3-9]|1\d|three|four|five|six|several|many|few) months? (?:ago|back|before|earlier)\b/;
  const sentencesIn = s => tidy(s).split(/[.;:!?\n\r]+|\bbut\b/i);
  // without what was long ago; the commas stay, so "no vomiting, seizure or fever" is still denied
  const lately = text => sentencesIn(text).map(s => s.split(",").filter(c => !LONG_AGO.test(wordsOf(c).join(" "))).join(",")).join(". ");
  // the words that named a complaint ({ p: { words } }) are in the text, and only in a part of long ago
  const longAgo = (text, named) => { const said = named.map(e => e.p.words.join(" ")).filter(Boolean); return said.length > 0 && OPD.clueState(text, said) === "yes" && OPD.clueState(lately(text), said) !== "yes"; };
  // without an old illness, and without what a relative had ("father had black stool, vomited and died"), up to the words that come back to the patient
  const AN_OLD_ONE = /\b(?:past|previous|previously|prior|known case|k c o)\b|(?<!\b(?:years?|yrs?|y|months?|weeks?|days?) )\bold (?!man\b|woman\b|lady\b|male\b|female\b|boy\b|girl\b)/;
  const FAMILY = "(?:fathers?|mothers?|parents?|brothers?|sisters?|siblings?|husband|wife|sons?|daughters?|uncle|aunt|cousins?|grand(?:father|mother|parents?|son|daughter)|friends?|neighbou?rs?|relatives?|family|family members?)";
  const KIN_HAD = new RegExp(`(?<!\\bby (?:(?:the|his|her|my) )?)\\b${FAMILY} (?:also )?(?:had|has|have|having|died|diagnosed|suffers?|suffered|suffering|was|were|is|got|with)\\b|\\bfamily (?:history|hx|h o)\\b`);
  const THE_PATIENT = /\b(?:baby|infant|newborn|child|boy|girl|patient|pt|he|she|him|herself|himself|now|today|since|yesterday)\b/;
  const ownStory = text => sentencesIn(text).map(s => {
    let kin = false;
    return s.split(",").filter(c => { const w = wordsOf(c).join(" "); if (THE_PATIENT.test(w)) kin = false; else if (KIN_HAD.test(w)) kin = true; else if (AN_OLD_ONE.test(w)) return false; return !kin; }).join(",");
  }).join(". ");
  const DAYS_LONG = /\b(?:[2-9]|\d\d+|two|three|four|five|few|several) (?:d|days?|wks?|weeks?)\b/, TODAY = /\b(?:today|now|just|this (?:morning|afternoon|evening)|(?:\d+|one|two|few) (?:h|hrs?|hours?|mins?|minutes?))\b/;
  const CAME_FROM = new Set(["after", "since", "following", "post", "from", "due", "because", "when", "while", "during"]), OLD_ONE = new Set(["previous", "past", "prior"]);
  const oldOne = (w, i, fell) => w.slice(Math.max(0, i - 3), i).some(x => OLD_ONE.has(x)) || (!fell && w[i - 1] === "old" && !/^(?:years?|yrs?|y|months?|o)$/.test(w[i - 2] || ""));     // "old injury", not "72 year old fell"
  const accidentLists = new WeakMap();
  let lastAccident = null;
  function accidentIn(text, rule, any) {
    const a = rule.accident;
    if (lastAccident && lastAccident.text === text && lastAccident.a === a && lastAccident.any === any) return lastAccident.out;
    const say = out => { lastAccident = { text, a, any, out }; return out; }, has = k => OPD.clueState(text, a[k]) === "yes", faint = has("faint"), after = has("after"), sick = has("sick"), soft = has("soft") || has("giddy"), body = any || has("body");
    if (!faint && !after && !sick && !soft && !body) return say(null);
    if (!accidentLists.has(a)) accidentLists.set(a, { events: ["strong", "falls", "weak"].flatMap(kind => a[kind].map(t => ({ kind, words: wordsOf(t) }))).sort((x, y) => y.words.length - x.words.length), dizzy: longFirst([...a.faint, ...a.giddy]), notAfter: new Set(a.notAfter), high: new Set(a.high), sicks: longFirst(a.sick) });
    const { events, dizzy, notAfter, high, sicks } = accidentLists.get(a), at = (w, i, x) => x.every((y, j) => w[i + j] === y), cl = clausesOf(text);
    let best = null;
    // vomiting told after the fall, or that did not begin days before the fall of today
    const sickIn = ({ words: w, denied }, from = 0) => w.some((_, k) => k >= from && !denied[k] && sicks.some(x => at(w, k, x) && !deniedAfter(w, k + x.length)));
    cl.forEach(({ words: w, denied }, c) => {
      for (let i = 0; i < w.length && best !== "danger"; i++) {
        const e = startingWith(events, w[i], "=", x => x.words[0] === w[i]).find(x => at(w, i, x.words));
        if (!e) continue;
        const end = i + e.words.length, next = (cl[c + 1] || {}).words || [];
        if (denied[i] || deniedAfter(w, end) || notAfter.has(w[i - 1]) || oldOne(w, i, e.kind === "falls") || rule.notBefore.some(x => at(w, end, x)) || LONG_AGO.test([...w, ...(/^\d/.test(next[0] || "") ? next : [])].join(" "))) { i = end - 1; continue; }
        // "fainted and fell", "fell due to giddiness": the faint came first; not in "fainted after a fall"
        const before = [...(cl[c].after ? cl[c - 1].words : []), ...w.slice(0, i)], seen = before.reduce((m, _, k) => (dizzy.some(x => at(before, k, x)) ? k : m), -1), rest = w.slice(end, end + 8), why = rest.findIndex(x => CAME_FROM.has(x));
        const first = (seen >= 0 && !before.slice(seen).some(x => CAME_FROM.has(x))) || (why >= 0 && rest.some((_, k) => k > why && dizzy.some(x => at(rest, k, x))));
        // "fell off the motorbike": more than a fall
        const strong = e.kind === "strong" || (e.kind === "falls" && w.slice(i, end + 5).some((x, k, l) => high.has(x) && l.slice(0, k).some(p => p === "from" || p === "off" || p === "down" || p === "into")));
        const later = () => sickIn(cl[c], end) || cl.slice(c + 1).some(x => sickIn(x)), fresh = () => !TODAY.test(w.join(" ")) || cl.some(x => sickIn(x) && !DAYS_LONG.test(x.words.join(" ")));
        const danger = strong ? faint || after || sick : e.kind === "falls" ? after || (sick && (first ? later() : fresh())) || (faint && !first) : after || (faint && !first);
        if (danger) { best = "danger"; return; }
        if (soft && e.kind !== "weak" && !(e.kind === "falls" && first)) best = "mild";
        else if (body && !first) best = best || "body";
        i = end - 1;
      }
    });
    return say(best);
  }
  // named: every complaint written, with the time it was given (by); times: every time written
  function readText(text, presentations, planned = OPD.PLANNED, pt = null, more = "") {
    const list = phrasesOnce(presentations, planned, !!pt && pt.sex === "m"), found = [], later = [], named = [], all = new Set(wordsOf(text));
    const follows = (p, w, i) => ((list.rules.get(p.id) || {}).notBefore || []).some(x => x.every((y, j) => w[i + j] === y));
    const aged = once(p => { const a = presentations[p.id].afterAge; return (!!pt && pt.ageY != null && pt.ageY >= a.from) || OPD.clueState(text + "\n" + more, a.said) === "yes" ? { ...p, status: "match", site: a.site } : null; });
    const bare = p => { const r = list.rules.get(p.id).bare; if ([...r.unless].some(x => all.has(x))) return { ...p, status: "ignore" };
      return { ...p, status: OPD.clueState(text, r.said) === "yes" ? "match" : p.any || (!!pt && pt.sex === "f") ? "alone" : "ignore" }; };
    const meant = p => {
      const old = p.status === "aged" ? p : p.old, young = p.status === "aged" ? p.young : p, now = young ? settled(young) : null;
      const late = old && !(now && now.status === "ignore") && aged(old);
      return late ? { ...late, status: now && now.status === "alone" ? "alone" : "match" } : now;
    };
    const settled = p => { if (p.status === "bare") return bare(p); const r = p.status === "alone" && (list.rules.get(p.id) || {}).aloneUnless; return r ? { ...p, status: [...r].some(x => all.has(x)) ? "ignore" : "match" } : p; };
    const times = [], give = (c, d) => { c.days = d.days; c.by = d; };
    let carry = [];                                              // named in the sentence before, still without a time
    sentencesOf(text, list.vocab, pt).forEach(parts => {
      const mask = deniedMask(parts), ev = [];
      parts.forEach((w, pi) => {
        if (pi) ev.push({ t: "," });
        for (let i = 0; i < w.length;) {
          const p = phraseAt(w, i, list), q = p && meant(p);
          if (q) {
            const n = p.words.length;
            const over = OVER.has(w[["is", "was", "has", "now"].includes(w[i + n]) ? i + n + 1 : i + n]);
            const other = follows(p, w, i + n);     // then the last word is read again, for the complaint it does belong to: "bitten on [leg by a dog]"
            if (q.status !== "ignore" && !mask[pi][i] && !deniedAfter(w, i + n) && !other) ev.push({ t: "c", p: q, days: null, part: pi, over, tied: w[i - 1] === "with", a: w.at[i][0], b: w.at[i + n - 1][1] });
            i += other && n > 1 ? n - 1 : n;
            continue;
          }
          if (w[i] === "owndays") { const e = ev[ev.length - 1]; if (e && e.t === "c" && e.p.own) { e.days = +w[i + 1]; e.fixed = true; e.b = Math.max(e.b, w.at[i + 1][1]); } i += 2; continue; }
          const d = durationAt(w, i);
          if (d) { const e = { t: "d", ...d, part: pi, i, a: w.at[i][0], b: w.at[i + d.len - 1][1] }; ev.push(e); times.push(e); i += d.len; } else i++;
        }
      });
      const next = k => { while (ev[k] && ev[k].t === ",") k++; return k; };
      const run = (k, t) => { const r = []; for (k = next(k); ev[k] && ev[k].t === t; k = next(k + 1)) r.push(k); return r; };
      // "fever cough headache 5d 2w 3d", "5d 2w fever cough": as many times as complaints, in the same order
      for (let k = 0; k < ev.length; k++) {
        if (ev[k].t === ",") continue;
        const A = run(k, ev[k].t), Z = run(A[A.length - 1] + 1, ev[k].t === "c" ? "d" : "c"), after = next((Z.length ? Z[Z.length - 1] : A[A.length - 1]) + 1);
        const own = ev[after] && ev[after].t === ev[k].t && (ev[next(after + 1)] || {}).t !== (ev[k].t === "c" ? "d" : "c");     // "fever, cough 3 days, 2 days headache"
        if (A.length > 1 && A.length === Z.length && !own && ![...A, ...Z].some(j => ev[j].over || ev[j].fixed || (ev[j].p && ev[j].p.own))) {
          A.forEach((j, n) => { const [c, d] = ev[k].t === "c" ? [ev[j], ev[Z[n]]] : [ev[Z[n]], ev[j]]; give(c, d); c.paired = d.paired = true; });
          k = Z[Z.length - 1];
        } else k = A[A.length - 1];
      }
      // "1 year 2 months" is one time, unless a complaint follows it: "fever 2 weeks 5 days cough"
      for (let k = ev.length - 2; k >= 0; k--) {
        const x = ev[k], y = ev[k + 1];
        if (x.t !== "d" || y.t !== "d" || x.paired || y.paired || !(x.unit > y.unit) || x.part !== y.part || (ev[k + 2] || {}).t === "c") continue;
        if (y.i - x.i - x.len > (y.i > x.i + x.len && parts[x.part][x.i + x.len] === "and" ? 1 : 0)) continue;
        Object.assign(x, { days: x.days + y.days, say: `${x.say} ${y.say}`, b: y.b, len: y.i + y.len - x.i });
        ev.splice(k + 1, 1);
        times.splice(times.indexOf(y), 1);
      }
      if (carry.length && ev[0] && ev[0].t === "d" && ev[0].days < 365 && !ev.some(e => e.t === "c")) carry.forEach(c => give(c, ev[0]));     // "fever. 5 days."
      let open = [], ahead = null, last = null;
      ev.forEach((e, k) => {
        if (e.paired) { if (e.t === "c") last = e; return; }
        if (e.t === "c") {
          if (e.over || e.fixed) return;                          // "fever settled, cough persisting 2 weeks"
          if (ahead) { give(e, ahead); e.fromAhead = true; if (e.p.own) ahead = null; } else open.push(e);
          last = e;
        } else if (e.t === ",") {
          if (ev.slice(k).some(x => x.t === "d")) ahead = null;   // "5 days fever, 2 days cough"
          open = open.filter(c => !(c.tied && (ev[ev.indexOf(c) - 1] || {}).t === "d"));     // "headache 2 hours with vomiting, cough 5 weeks"
        } else if (last && last.p.own && ev[k - 1] === last && open.includes(last)) {
          give(last, e); open = open.filter(x => x !== last); ahead = null;     // "vomiting, no periods for 2 months"
        } else if (open.length) {
          // "left arm weak, had fever 2 months back", "..., accident 2 months ago": the time of that event alone
          const past = e.part != null && (PAST_END.has(parts[e.part][e.i + e.len]) || PAST_END.has(parts[e.part][e.i + e.len - 1])) && parts[e.part].slice(0, e.i).some(x => PAST_EVENT.has(x)), mine = past && open.filter(c => c.part === e.part);
          if (mine && mine.length < open.length) { mine.forEach(c => give(c, e)); open = open.filter(c => !mine.includes(c)); last = mine[mine.length - 1] || last; return; }
          const once = c => e.days > 14 && !!((list.rules.get(c.p.id) || {}).takesFrom || new Set()).size && open.some(o => o.p.id !== c.p.id);     // "snake bite, knee pain 2 years": not a bite of 2 years ago
          open.forEach(c => { if (!once(c)) give(c, e); });
          open = []; ahead = null;
        } else if (ev[k + 1] && ev[k + 1].t === "c") {
          if (e.days < 365) ahead = e;                       // "45 y male with fever": an age, not a duration
        } else if (last && (last.fromAhead || (last.by && last.by.unit === MINUTE && e.days >= 1 && last.by.part === e.part))) give(last, e);     // "chest pain 10 minutes on and off 2 days"
      });
      carry = open;
      named.push(...ev.filter(e => e.t === "c"));
    });
    const ruleOf = (e, k) => (list.rules.get(e.p.id) || {})[k] || new Set(), since = id => named.filter(e => e.p.id === id).reduce((a, e) => (e.days == null ? a : Math.max(a ?? 0, e.days)), null);
    const taken = [], takenBy = (p, days) => named.find(e => e.p.id !== p.id && (ruleOf(e, "takes").has(p.words.join(" ")) || ((ruleOf(e, "takesNew").has(p.words.join(" ")) || (e.p.status === "match" && ruleOf(e, "takesFrom").has(p.id))) && (days == null || days <= (since(e.p.id) ?? 14)))));
    list.rules.forEach((r, id) => {
      const clue = r.firm && more && !named.some(e => e.p.id === id) && named.find(e => r.takes.has(e.p.words.join(" ")));
      if (clue && OPD.clueState(more, r.firm.said) === "yes") named.push({ p: { id, title: presentations[id].title, status: "alone", words: [] }, days: clue.days });
    });
    // "sprayed the field, now sweating and drooling": nobody has named the poison
    list.rules.forEach((r, id) => {
      if (!r.together || !/\p{L}/u.test(text) || named.some(e => e.p.id === id && e.p.status !== "alone")) return;
      const now = lately(text + "\n" + more), all = t => OPD.clueState(now, t) === "yes", t = r.together.find(x => (x.toAgeM == null || (pt && pt.ageM != null && pt.ageM <= x.toAgeM)) && x.all.every(all) && !all(x.unless));
      if (t) named.push({ p: { id, title: presentations[id].title, status: "match", words: [], site: t.site }, days: null, late: !t.all.every(x => OPD.clueState(lately(text), x) === "yes") });
    });
    const ownTime = new Set();     // the complaints whose days are so far those of an ownDays word
    named.forEach(({ p, days }) => {
      if (p.status === "planned") { if (!later.includes(p.title)) later.push(p.title); return; }
      const by = takenBy(p, days);
      if (by) { if (ruleOf(by, "takesFrom").has(p.id) && !taken.some(x => x.id === p.id)) taken.push({ id: p.id, title: p.title, status: p.status, days }); if (by.days == null) by.days = days; const f = found.find(x => x.id === by.p.id); if (f && f.days == null) f.days = days; return; }
      const had = found.find(f => f.id === p.id);
      if (!had) { found.push({ id: p.id, title: p.title, status: p.status, days, ...(p.site ? { site: p.site } : {}) }); if (p.own) ownTime.add(p.id); }
      else { if (p.site) had.site = p.site; if (ownTime.has(p.id) && !p.own) { had.days = days; ownTime.delete(p.id); } else if (had.days == null && (!p.own || ownTime.has(p.id))) had.days = days; if (p.status === "match" || had.status === "alone") had.status = p.status; }
    });
    // late: only the history completes the signs; such a screen opens beside what was typed and never instead of it ("bite on leg", then "weakness of one side, slurred speech")
    const late = new Set(named.filter(e => e.late && !named.some(x => x.p.id === e.p.id && !x.late)).map(e => e.p.id));
    const added = new Set();     // the injury that such a sign brought in never hides what stands beside it ("seizure, fell from the stairs")
    list.rules.forEach((r, id) => {
      const how = r.accident && accidentIn(text + "\n" + more, r, !found.length && !later.length && /\p{L}/u.test(text)), had = found.find(f => f.id === id);
      if (!how || (!had && found.some(f => f.status === "match" && ruleOf({ p: f }, "takesFrom").has(id)))) return;
      if (!had || had.status === "alone") added.add(id);
      if (how === "body" && !had && found.some(f => !(r.accident.also || []).includes(f.id) && (presentations[f.id].ddx || []).some(d => r.accident.own.includes(d.id)))) return;     // that screen has the injury already
      const site = how === "body" ? null : r.accident.site;
      if (had) Object.assign(had, { status: "match", accident: how, site: had.site || site }); else found.push({ id, title: presentations[id].title, status: "match", days: null, accident: how, site });
    });
    // "vomiting", and only the history has "drank pesticide" or "seizure today"
    list.rules.forEach((r, id) => {
      if (!(r.told || r.toldBuilt.length) || !more || !/\p{L}/u.test(text) || found.some(f => f.id === id) || (OPD.clueState(ownStory(lately(more)), r.told || []) !== "yes" && !builtIn(ownStory(lately(more)), r.toldBuilt)) || (r.firm && found.some(f => { const k = (presentations[id].stays || {})[f.id]; return r.firm.behind.has(f.id) && !(k && OPD.sitesOf(presentations[id], ownStory(lately(more)), "").some(x => k.includes(x))); }))) return;
      added.add(id); found.push({ id, title: presentations[id].title, status: "match", days: null });
    });
    const sure = found.filter(f => f.status !== "alone" && !added.has(f.id) && !late.has(f.id)), beside = f => { const r = list.rules.get(f.id) || {}, b = r.behind || (r.firm && named.some(e => e.p.id === f.id && r.firm.words.has(e.p.words.join(" "))) && OPD.clueState(lately(text), r.firm.said) === "yes" && (OPD.clueState(text, r.firm.free) === "yes" ? new Set() : r.firm.behind)); const stays = (presentations[f.id] || {}).stays, kinds = stays && OPD.sitesOf(presentations[f.id], text, ""); return !!b && !sure.some(x => b.has(x.id) && !(stays && (stays[x.id] || []).some(s => kinds.includes(s)))) && !(r.behind && longAgo(text, named.filter(e => e.p.id === f.id))); };     // "stroke 3 years ago, cough": the cough
    // also: a cold that stands behind a fever; the fever then knows of it (a "beside" rule of a differential)
    const hidden = f => found.filter(x => x.status === "alone" && ((list.rules.get(x.id) || {}).behind || new Set()).has(f.id)).map(x => x.id), with_ = f => { const h = hidden(f); return h.length ? { ...f, also: h } : f; };
    const keep = sure.length ? found.filter(f => f.status !== "alone" || beside(f)) : found;
    // rest: what was named, but gave way to the complaint beside it, or is part of it
    return { found: keep.map(f => (sure.length && f.status !== "alone" ? with_(f) : { ...f, status: "match" })), rest: [...found.filter(f => !keep.includes(f)), ...taken.filter(t => !found.some(f => f.id === t.id))], planned: later, named, times };
  }

  OPD.daysLabel = d => {
    if (d == null) return "";
    const say = (n, unit) => `${n} ${unit}${n === 1 ? "" : "s"}`;
    if (d < HOUR) return say(Math.max(1, Math.round(d / MINUTE)), "minute");
    if (d < 1) return say(Math.round(d / HOUR), "hour");
    if (d >= 365) return say(Math.round(d / 365), "year");
    if (d % 30 === 0) return say(d / 30, "month");
    return d >= 14 && (d > 30 || d % 7 === 0) ? say(Math.round(d / 7), "week") : say(Math.round(d), "day");
  };

  // the answer for each object is worked out once
  const once = make => { const seen = new WeakMap(); return x => { if (!x || typeof x !== "object") return make(x); if (!seen.has(x)) seen.set(x, make(x)); return seen.get(x); }; };

  /* ---------- clues: "yes" when mentioned, "no" when only mentioned denied ("no rash"), null when not mentioned ---------- */
  // the same history is checked against every clue on each keystroke: split and normalise each text once
  let clauseCache = [];
  // "30 weeks pregnant", "POG 9 weeks", "7 months pregnant": one word for before 20 weeks and one for after, that a file can ask for
  const CARRYING = "(?:pregn\\w*|preg|gestation\\w*|gravid\\w*|pog|ga)", HOW_FAR = `(\\d{1,2})(?:\\s*\\+\\s*\\d)?\\s*-?\\s*(${WEEKS})`;
  const WEEKS_ALONE = /(?<=(?:^|[,;.\n])\s*)(2\d|3\d|4[0-2])(?:\s*\+\s*\d)?\s*(wks?|weeks?)(?=\s*(?:[,;.\n]|$))/gi;     // "bleeding PV, 36 weeks": nobody counts a bleeding so
  const WEEKS_ON = [new RegExp(`\\b${HOW_FAR}\\s*(?:of\\s+)?${CARRYING}\\b`, "gi"), new RegExp(`\\b(?:${CARRYING}|g\\d\\s*p\\d\\w*)[\\s:=-]*(?:at|of|for|x)?\\s*${HOW_FAR}\\b`, "gi"), new RegExp(`\\b(?:bleed\\w*|spotting|pv)\\s+at\\s+${HOW_FAR}\\b(?!\\s*(?:after|post|of\\s+age))`, "gi"), WEEKS_ALONE];
  const weeksOn = s => [...new Set(WEEKS_ON.flatMap(re => [...s.matchAll(re)]).map(m => (m[1] * (/^m/i.test(m[2]) ? 4.35 : 1) >= 20 ? "laterpregnancy" : "earlypregnancy")))];
  // the story of a seizure, a birth, a sugar: one word for each, that a file can ask for (as for the weeks above). Every rule looks at one clause at a time
  const storyWords = (() => {
    const FIT = "(?:fits?|fitting|fiting|seiz\\w*|siez\\w*|ceizure\\w*|convul\\w*|gtcs)", SHAKE = `(?:${FIT}|jerk\\w*)`, LATER = "(?!\\s*(?:\\w+\\s+)?(?:ago|back|before|after|later|apart|interval|gap))";
    const LENGTH = `(?:(?:[5-9]|[1-9]\\d)\\s*-?\\s*min\\w*|(?:[1-9]|1\\d|2[0-4])\\s*(?:hrs?|hours?|h))\\b${LATER}`, LINK = "(?:\\s*(?:\\b(?:episodes?|attacks?|of|for|since|x|from|lasted|lasting|lasts|the|last|past|about|around|approx\\w*|over|more|than|nearly|almost|duration|long|is|was|now|continuously|constantly|non\\s?-?stop)\\b|[-:,>~]))*";
    const rx = (s, f = "i") => new RegExp(s, f), any = (list, s) => list.some(re => re.test(s));
    const NUMBER = { one: 1, two: 2, three: 3, four: 4, five: 5, six: 6, seven: 7, eight: 8, nine: 9, ten: 10, fifteen: 15, twenty: 20, thirty: 30, forty: 40 }, NUMBERS = rx(`\\b(${Object.keys(NUMBER).join("|")})(?=\\s*-?\\s*(?:mins?|minutes?|hrs?|hours?|days?|wks?|weeks?|months?|yrs?|years?)\\b)`, "gi");
    const figures = s => s.replace(/\bhalf\s+(?:an?\s+)?(?:hrs?|hours?)\b/gi, "30 min").replace(/\b(?:an|a)\s+(hour|hr)\b/gi, "1 $1").replace(NUMBERS, w => NUMBER[w.toLowerCase()]);
    const DENIED = rx(`\\b(?:no|without|denies|never had|not had)\\s+(?:(?:any|more|further|a)\\s+)*${FIT}[^,.;\\n]*|\\b(?:seizure|convulsive)\\s+disorders?\\b|\\bseizure\\s+free\\b|\\b(?:cough\\w*|sneez\\w*)\\s+fits?\\b`, "gi");
    // the birth or pregnancy of somebody else
    const OTHERS = /\b(?:sister|wife|mother|daughter|friend|aunt|neighbou?r|sister in law|daughter in law)(?:\s+(?:is|was|has|had|just|recently|also))*\s+(?:delivered|gave\s+birth|pregnant|postnatal|postpartum)\b[^,;\n]*/gi;

    // ---- a seizure that lasts 5 minutes or goes on now; one of today; several today
    const WELL_NOW = /\b(?:now\s+(?:awake|well|normal|fine|ok|alert|playing)|(?:awake|well|normal|fine|ok|alert)\s+now)\b/i;
    const LONG_AGO = /\b(?:since|for|x|over)\s*(?:the\s+|last\s+|past\s+)*(?:\d+|many|some|few)?\s*(?:days?|wks?|weeks?|months?|yrs?|years?)\b|\b(?:ago|(?<!to\s)back)(?!\s+to\s+back)\b|\b(?:yesterday|last\s+(?:night|week|month|year))\b/i;
    const LONG = [rx(`\\b${SHAKE}\\b${LINK}\\s*${LENGTH}`), rx(`\\b${SHAKE}\\b[^.;\\n]{0,40}?\\b(?:for|since|x|from|lasted|lasting|lasts)(?:\\s+(?:the|last|past|about|over|more|than|around))*\\s*${LENGTH}`), rx(`(?:^|[\\n.;,])\\s*(?:(?:since|for|lasted|lasting|lasts|x)(?:\\s+(?:last|past|about|over|more|than))*)?\\s*(?:(?:[5-9]|[1-9]\\d)\\s*min\\w*|1\\s*(?:hrs?|hours?|h))\\b${LATER}(?=\\s*(?:[,.;\\n]|$|now|not\\s+stop))`), /\b(?:prolonged|long)\s+(?:fits?|seizures?|convulsions?)\b/i, rx(`\\b(?:[5-9]|[1-9]\\d)\\s*-?\\s*min\\w*\\s+(?:long\\s+)?${FIT}\\b`)];
    const STILL = [rx(`\\b${FIT}\\b[^.;\\n]{0,40}\\bnot\\s+(?:yet\\s+)?stop\\w*`), rx(`\\b(?:actively|patient|pt|is|now|still|currently|brought|came|arrived|found)\\s+(?:in\\s+)?(?:fitting|fiting|seizing|convulsing)\\b|\\b(?:fitting|fiting|seizing|convulsing)\\s+(?:continu\\w*|now|on\\s+arrival|at\\s+present|currently)\\b|(?:^|[\\n,;.])\\s*(?:fitting|seizing|convulsing)\\s*(?=[,;.\\n]|$)`), rx(`\\b${FIT}\\b[^,.;\\n]{0,25}\\bwithout\\s+(?:\\w+\\s+)?(?:regain\\w*|recover\\w*|waking|gaining|consciousness)`)];
    const GOES_ON = [/\bhaving\s+(?:an?\s+)?(?:seizure|fit|convulsion)\b/i, /(?:^|[\n,;])\s*(?:in\s+)?status\b/i, /\b(?:one\s+after\s+(?:the\s+)?(?:an)?other|again\s+and\s+again|back\s+to\s+back)\b/i, /\b(?:sleeping|asleep|drowsy|unconscious)\s+since\s+(?:the\s+)?(?:fits?|seizures?|convulsions?)\b/i, rx(`\\b${FIT}\\b[^,.;\\n]{0,20}\\b(?:ongoing|going\\s+on|continu\\w*|non\\s?-?stop)\\b|\\b(?:ongoing|continuous\\w*|continuing|non\\s?-?stop)\\s+(?:\\w+\\s+)?${FIT}\\b`), rx(`\\b${FIT}\\b[^,.;\\n]{0,15}\\bnot\\s+(?:subsid\\w*|control\\w*|reliev\\w*|respond\\w*|settl\\w*|abat\\w*)`), rx(`\\b${FIT}\\s+(?:every|each)\\s+(?:few|\\d{1,2})\\s*-?\\s*min\\w*`)];
    const ON_TABLETS = /\b(?:despite|inspite|in\s+spite|on|with|by)\s+(?:\w+\s+)?(?:phenyt\w*|phenob\w*|carbam\w*|levet\w*|valpro\w*|eptoin|medicines?|medications?|tablets?|tabs?|treatment|drugs?)\b|\b(?:monthly|every\s+month)\b/i;
    const HOURS_AGO = /\b(?:since\s+)?(?:\d{1,3}\s*min\w*|(?:[1-9]|1\d|2[0-4])\s*(?:hrs?|hours?|h))\s*(?:ago|back)\b|\bsince\s+(?:today|last\s+night|morning)\b|\bthis\s+am\b|\bat\s+\d{1,2}(?:[:.]\d\d)?\s*(?:am|pm)\b/i, USUAL = /\b(?:usually|always|daily|every|often)\b/i, TODAY = /\b(?:today|this\s+(?:morning|afternoon|evening|am)|since\s+(?:morning|last\s+night|today)|last\s+night|in\s+(?:24|12|1)\s*(?:hrs?|hours?|day)|same\s+day)\b/i;
    const MANY = rx(`\\b(?:[2-9]|1\\d|two|three|four|five|six|many|multiple|several|repeated|recurrent)\\s+(?:episodes?\\s+of\\s+|times\\s+)?${FIT}\\b|\\b${FIT}\\b\\s*(?:x\\s*)?[2-9]\\s*(?:times|episodes?|attacks?|x)?(?!\\s*(?:min|hrs?|hours?|h\\b|days?|d\\b|wks?|weeks?|months?|y|\\d))`);

    // ---- a birth in the last 6 weeks
    const BIRTH = /\b(?:post\s*-?\s*natal|post\s*-?\s*partum|postnatally|deliver(?:y|ed)|child\s?birth|(?<!date of )birth(?!\s*(?:mark|control|date|weight|certificate|order|place|history))|lscs|c\s*\/\s*s|c[\s-]?sections?|c(?:a?e)?sar\w*|svd|svb|nvd|ftnd|ftvd|fnvd|vbac|puerper\w*|still\s?(?:birth|born)|confined|confinement|(?:twins?|baby|child|boy|girl)\s+born|had\s+(?:a\s+|her\s+|the\s+)?baby)\b/i;
    const NOT_YET = /\b(?:not\s+(?:yet\s+)?deliver\w*|undelivered|(?:planned|expected|due|awaiting|before|for)\s+(?:\w+\s+)?(?:delivery|lscs|c[\s-]?section)|(?:delivery|lscs)\s+(?:planned|due|expected|tomorrow|next))\b/i;
    const PAST = /\b(?:last\s+(?:child|baby|delivery|child\s?birth|pregnancy)|previous\w*|prev|past|history\s+of|h\s*\/?\s*o|hx|(?:children|babies|deliveries|times|kids)|years?\s+ago|in\s+\d{4}|para)\b/i, JUST = /\b(?:today|yesterday|last\s+(?:night|week)|this\s+(?:week|morning)|recent\w*|just|(?:a\s+)?few\s+(?:days?|weeks?))\b/i;
    const BARE = /\b(?:delivered|gave\s+birth|post\s*-?\s*natal|post\s*-?\s*partum|puerper\w*|(?:after|post|s\s*\/\s*p)\s+(?:a\s+|the\s+|normal\s+|her\s+)?(?:delivery|child\s?birth|lscs|c[\s-]?section|c\s*\/\s*s|c(?:a?e)?sar\w*|svd|nvd|ftnd))\b/i;
    const SPAN = /\b(\d{1,3})\s*-?\s*(d|days?|w|wks?|weeks?|m|mths?|months?|y|yrs?|years?)\b/gi, DAY_NO = /\b(?:pnd|ppd|pod|d|day)\s*-?\s*(\d{1,2})\b(?!\s*(?:\/|days?))/gi, NUMBERED = /\b(?:pnd|ppd|pnd\s+day|ppd\s+day)\s*-?\s*(\d{1,2})\b/i, AT_WEEKS = /\bat\s+(?:term\b|\d{2}\s*(?:\+\s*\d\s*)?(?:w|wks?|weeks?)\b)/gi, WEEKS_PP = /\b(\d{1,2})\s*-?\s*(d|days?|w|wks?|weeks?)\s+p\s*\/?\s*p\b/i, HIS_AGE = /\b(?:baby|newborn|new\s+born|infant)\b/i;
    const days = (n, u) => n * (/^d/i.test(u) ? 1 : /^w/i.test(u) ? 7 : /^m/i.test(u) ? 30 : 365), spans = c => [...c.matchAll(SPAN)].map(m => days(+m[1], m[2])), OLD_NEXT = /^\s*(?:about\s+)?\d{1,3}\s*(?:m|mths?|months?|y|yrs?|years?)\b/i;
    const bornLately = cl => cl.some((raw, i) => {
      const c = raw.replace(AT_WEEKS, " "), pp = c.match(WEEKS_PP), nd = c.match(NUMBERED);
      if (pp) return days(+pp[1], pp[2]) <= 42;
      if (nd) return +nd[1] <= 42;
      if (NOT_YET.test(c)) return false;
      if (HIS_AGE.test(c) && !/\bexpecting\b/i.test(c)) { const a = spans(c); if (a.length) return Math.min(...a) <= 42; }
      if (!BIRTH.test(c)) return false;
      const since = [...spans(c), ...[...c.matchAll(DAY_NO)].map(m => +m[1])];
      if (since.length) return Math.min(...since) <= 42;
      return JUST.test(c) || (BARE.test(c) && !PAST.test(c) && !(cl[i + 1] && OLD_NEXT.test(cl[i + 1]) && spans(cl[i + 1])[0] > 42));
    });
    // ---- far on in pregnancy by the last period; eclampsia now, and not in an earlier pregnancy
    const PERIOD = [/\blmp\b[^,.;\n]{0,12}?\b(\d{1,2})\s*(wks?|weeks?|m|mths?|months?)\b/i, /\b(\d{1,2})\s*(wks?|weeks?|m|mths?|months?)\s*(?:of\s+)?amenorrh?o?ea\b/i, /\bamenorrh?o?ea\s*(?:of|for|since|x|[:=-])*\s*(\d{1,2})\s*(wks?|weeks?|m|mths?|months?)\b/i];
    const PE = /\b(?:pih|pre\s*-?\s*eclampsia|eclampsia|eclamptic)\b/i, ONCE_PE = /\b(?:previous|prev|last|past|earlier|first|prior)\s+(?:\w+\s+)?(?:pregnancy|delivery|child|eclampsia|pih|pre)|\b(?:h\s*\/?\s*o|hx|history|had|ago|back|no|not)\b/i;
    // ---- blue, pale or limp after a cry: in this order of words, so that "crying, pale" or "a limp" does not count
    const CRY = "(?:cr(?:y|ies|ied|ying)|angry|anger|scold\\w*|tantrum\\w*)", SPELL = "(?:(?:goes|go|going|went|turns?|turned|turning|becomes?|became)\\s+(?:\\w+\\s+)?(?:blue|pale|limp|floppy|stiff)|stop\\w*\\s+breathing|hold\\w*\\s+(?:his\\s+|her\\s+|the\\s+)?breath|pass\\w*\\s+out|faint\\w*)", CRIES = [rx(`\\b${CRY}\\b[^,.;\\n]{0,30}\\b${SPELL}`), rx(`\\b(?:${SPELL}|blue|limp|pale)\\b[^,.;\\n]{0,25}\\b(?:after|when|while|whenever|on|during|with|if)\\s+(?:(?:he|she|baby|child|is|he\\s+is|she\\s+is)\\s+)*${CRY}\\b`), rx(`\\b${CRY}\\b[^,.;\\n]{0,12}\\b(?:then|and\\s+then)\\s+(?:\\w+\\s+)?(?:blue|limp|pale|floppy)\\b(?!\\s+(?:stool|urine))`)];

    const HAS_FIT = rx(`\\b${FIT}\\b`), HAS_SHAKE = rx(`\\b${SHAKE}\\b`);
    return raw => {
      const out = [], s = figures(raw.replace(OTHERS, " ")), t = s.replace(DENIED, " "), cl = s.split(/[,;\n]|\.(?!\d)|\bbut\b|\band\s+(?=(?:known|has|had)\b)/i), ct = t.split(/[,;\n]|\.(?!\d)/), fit = HAS_FIT.test(t), shake = HAS_SHAKE.test(t);
      if (shake && !WELL_NOW.test(t) && (any(LONG, t) || (fit && (any(STILL, t) || (!LONG_AGO.test(t) && !ON_TABLETS.test(t) && any(GOES_ON, t)))))) out.push("longseizure");
      const hours = fit && ct.some((c, i) => HOURS_AGO.test(c) && !USUAL.test(c) && (HAS_FIT.test(c) || (i && c.trim().replace(HOURS_AGO, "").length < 4 && HAS_FIT.test(ct[i - 1]))));
      if (hours || (fit && ct.some(c => TODAY.test(c) && !LONG_AGO.test(c) && HAS_FIT.test(c)))) out.push("fittoday");
      if (fit && ct.some(c => MANY.test(c) && (TODAY.test(c) || HOURS_AGO.test(c)))) out.push("fitstoday");
      if (!fit && /\b(?:refill\w*|follow[\s-]*up|review|check[\s-]?up)\b/i.test(t)) out.push("refillonly");
      if (bornLately(cl)) out.push("recentbirth");
      if (PERIOD.some(re => { const m = s.match(re), w = m && days(+m[1], m[2]) / 7; return m && w >= 20 && w <= 43; })) out.push("farbyperiod");
      if (cl.some(c => PE.test(c) && !ONCE_PE.test(c))) out.push("nowpih");
      if (cl.some(c => /\b(?<!pre\s*-?\s*)eclampsia\b|\beclamptic\b/i.test(c) && !ONCE_PE.test(c))) out.push("noweclampsia");
      if (any(CRIES, s)) out.push("cryspell");
      if (/\b(?:alcohol\w*|ara|drink\w*|beer|bangchang)\b/i.test(s) && /\b(?:stopped|left|quit|gave\s+up|last\s+drink)\b[^.;\n]{0,35}?\b(?:\d+|one|two|three|many|few|some)\s*(?:months?|yrs?|years?)\b/i.test(s)) out.push("stoppedlongago");
      if (/\b(?:pulse|hr|heart\s+rate)\s*(?:rate|is|of|was|[:=-])*\s*[23]\d\b(?!\s*\/)/i.test(s)) out.push("slowpulse");
      if (/\b(?:g?rbs|blood\s+sugar|sugar|glucose)\s*(?:is|of|was|[:=-])*\s*(?:[4-9]\d\d|1\d{3})\b/i.test(s)) out.push("highsugar");
      if (/\b(?:g?rbs|cbg|(?:blood\s+)?(?:sugar|glucose))\s*(?:is|was|reads?|reading|shows?|showing|came|level|[:=-])*\s*(?:very\s+|too\s+)?(?:lo|low|unrecordable)\b/i.test(s)) out.push("sugarlow");
      return out;
    };
  })();
  const clausesOf = text => {
    const s = String(text ?? "");
    for (const e of clauseCache) if (e[0] === s) return e[1];
    const cl = [];
    tidy(s).split(/[.;:!?\n\r]+|\bbut\b/i).forEach(sentence => {
      const parts = sentence.split(",").map(wordsOf).filter(w => w.length);
      const mask = deniedMask(parts, true);
      parts.forEach((words, i) => cl.push({ words, denied: mask[i], after: i > 0 }));     // after: a comma, not a new sentence, stands before it
    });
    [...weeksOn(s), ...storyWords(s)].forEach(x => cl.push({ words: [x], denied: [false] }));
    clauseCache = [[s, cl], ...clauseCache.slice(0, 5)];
    return cl;
  };
  // "cold" beside "runny nose" in a list is the illness: not "cold hands", not "cold to touch"
  const COLD_PART = new Set("hand hands foot feet extremity extremities limb limbs leg legs arm arms finger fingers toe toes body skin to sweat sweats peripheries".split(" "));
  // "fell ill", "falls asleep": no fall
  const A_FALL = new Set(["fall", "falls", "fell", "fallen"]), NO_FALL = new Set(["ill", "sick", "unwell", "asleep"]);
  // a list of keywords is split once and kept by its first word: some hold hundreds, and each is asked for on every keystroke
  const keyed = new WeakMap(), noKeys = { n: 0 };
  const keysOf = keywords => {
    if (!keywords) return noKeys;
    const had = keyed.get(keywords);
    if (had && had.of === keywords.length) return had;
    const kws = keywords.map(wordsOf).filter(k => k.length), first = new Map(), one = new Map();
    kws.forEach(k => { if (!first.has(k[0])) first.set(k[0], []); first.get(k[0]).push(k); if (k.length === 1) one.set(k[0], [k]); });
    const out = { of: keywords.length, n: kws.length, first, one, illness: kws.some(k => k[0] === "runny" && k[1] === "nose") };
    keyed.set(keywords, out);
    return out;
  };
  // "no urine problem", "no urine complaints": it is the problem that is denied, not the urine
  const DENIES = new Set(["no", "not", "without", "nil"]), A_PROBLEM = new Set(["problem", "problems", "complaint", "complaints", "issue", "issues", "symptom", "symptoms", "trouble", "troubles"]);
  const ES = /(?:s|x|z|ch|sh|o)$/;
  OPD.clueState = (text, keywords) => {
    const K = keysOf(keywords);
    if (!K.n) return null;
    let sawNeg = false;
    for (const { words: w, denied } of clausesOf(text)) {
      for (let i = 0; i < w.length; i++) {
        const x0 = w[i], lists = K.first.get(x0), many = x0.length > 1 && x0.endsWith("s"), single = many && K.one.get(x0.slice(0, -1)), es = many && x0.endsWith("es") && ES.test(x0.slice(0, -2)) && K.one.get(x0.slice(0, -2));     // rashes, but not "hives" for HIV
        if (!lists && !single && !es) continue;
        for (const k of es ? [...(lists || []), ...(single || []), ...es] : single ? [...(lists || []), ...single] : lists) {
          const last = k.length - 1;
          if (i + last >= w.length) continue;
          let hit = true;
          for (let j = 1; j <= last && hit; j++) {
            const x = w[i + j], y = k[j];
            hit = x === y || (j === last && (x === y + "s" || (x === y + "es" && ES.test(y))));
          }
          if (!hit || (K.illness && !last && k[0] === "cold" && COLD_PART.has(w[i + 1])) || (!last && A_FALL.has(k[0]) && NO_FALL.has(w[i + 1])) || (DENIES.has(k[0]) && A_PROBLEM.has(w[i + last + 1]))) continue;
          if (denied[i] === "maybe") continue;
          // "non" negates only the word right after it: "non-smoker" is negated, "non-blanching rash" is still a rash
          if (denied[i] || w[i - 1] === "non" || deniedAfter(w, i + last + 1)) sawNeg = true;
          else return "yes";
        }
      }
    }
    return sawNeg ? "no" : null;
  };

  // one of these patterns, written and not denied
  const builtIn = (text, patterns) => !!(patterns || []).length && clausesOf(text).some(({ words: w, denied }) => w.some((_, i) => { const b = !denied[i] && builtAt(w, i, patterns); return !!b && !deniedAfter(w, i + b.words.length); }));

  // a test written with its result: "neg", "pos", or null when it is not mentioned, not done or pending
  const RESULT = { negative: "neg", neg: "neg", absent: "neg", positive: "pos", pos: "pos" };
  const BEFORE_RESULT = new Set(["is", "was", "came", "done", "today", "yesterday", "test", "urine", "result", "results", "report", "back", "as", "here", "strongly", "weakly"]);
  const STARTS_RESULT = new Set([undefined, "a", "had", "has", "with", "and", "her", "is", "was"]);     // "HIV negative UPT pending" says nothing about the UPT
  OPD.testResult = (text, names) => {
    const kws = (names || []).map(wordsOf), cl = clausesOf(text);
    let out = null;
    cl.forEach(({ words: w }, c) => kws.forEach(k => {
      for (let i = 0; i + k.length <= w.length; i++) {
        if (!k.every((y, j) => w[i + j] === y)) continue;
        let j = i + k.length, rest = w, s = i - 1;
        while (BEFORE_RESULT.has(w[s]) && !RESULT[w[s]]) s--;                       // "negative urine pregnancy test"
        const before = STARTS_RESULT.has(w[s - 1]) ? RESULT[w[s]] : null;
        while (BEFORE_RESULT.has(rest[j])) j++;
        if (j === w.length && cl[c + 1] && cl[c + 1].words.length === 1) { rest = cl[c + 1].words; j = 0; }       // "pregnancy test done today, negative"
        // an old result says nothing about today
        const r = rest.slice(j).some(x => x === "ago" || x === "last") ? null : RESULT[rest[j]] || before;
        if (r) out = out === "pos" ? out : r;
      }
    }));
    return out;
  };

  /* ---------- where it hurts: the sites named in the complaint box, the history and the abdominal findings ----------
     The longest words win and are used up ("right lower" is not also "lower"); notSites are words that hold the name of
     a site but are not one ("right lower limb"). ccWords count only in the complaint box ("gastritis" in the history is old).
     A complaint can use this for kinds instead of places ("loose stools", "vomiting"): a site with all: ["loose", "vomit"]
     is the list for the two together, and stands in place of its parts when every one of them is named.
     quiet: a site that counts only as part of an all ("bleeding PV" says nothing more, but "late period" with it does).
     notSitesWith: words that name no site once this one is named ("venom in the eye, blurred vision" is not a weak nerve). */
  const siteList = once(p => [...(p.sites || []).flatMap(s => [...(s.words || []).map(t => [t, s.id]), ...(s.ccWords || []).map(t => [t, s.id, true])]), ...(p.notSites || []).map(t => [t, null])]
    .map(([t, id, box]) => ({ words: wordsOf(t), id, box: !!box })).sort((a, b) => b.words.length - a.words.length));
  OPD.sitesOf = (p, cc, more = "", off = null) => {
    const list = off ? siteList(p).filter(s => !off.has(s.words.join(" "))) : siteList(p), built = builtOf(p).filter(x => x.site), hits = new Set(), same = (x, y) => x === y || (y.length >= 8 && !!x && slip(x, y));
    const read = (text, inBox) => clausesOf(text).forEach(({ words: w, denied }) => {
      for (let i = 0; i < w.length;) {
        const at = startingWith(list, w[i], "=", s => same(w[i], s.words[0])).filter(s => (inBox || !s.box) && s.words.every((y, j) => same(w[i + j], y)));
        const b = built.length ? builtAt(w, i, built) : null;
        if (b && (!at.length || b.words.length > at[0].words.length)) {
          if (!denied[i] && !deniedAfter(w, i + b.words.length)) hits.add(b.kind);
          i += b.words.length;
          continue;
        }
        if (!at.length) { i++; continue; }
        const n = at[0].words.length;
        if (!denied[i] && !deniedAfter(w, i + n)) at.filter(s => s.words.length === n && s.id).forEach(s => hits.add(s.id));
        i += n;
      }
    });
    read(cc, true);
    read(more, false);
    const drop = off ? [] : Object.entries(p.notSitesWith || {}).filter(([id]) => hits.has(id)).flatMap(([, w]) => w.map(t => wordsOf(t).join(" ")));
    if (drop.length) return OPD.sitesOf(p, cc, more, new Set(drop));
    const whole = (p.sites || []).filter(s => s.all && s.all.every(x => hits.has(x)));
    whole.forEach(s => s.all.forEach(x => hits.delete(x)));
    return (p.sites || []).filter(s => (hits.has(s.id) && !s.quiet) || whole.includes(s)).map(s => s.id);
  };

  // the complaints typed, each with the sites named for it when its file has any. more: the history and findings a site may be in
  const typedOnes = (cc, more, data, pt) => {
    const r = readText(cc, data.presentations, OPD.PLANNED, pt, more);
    r.found.forEach(f => withSites(f, cc, more, data));
    return r;
  };
  function withSites(f, cc, more, data) {
    const p = data.presentations[f.id];
    if (p.sites) f.sites = OPD.sitesOf(p, cc, more);
    if (f.site) { if (!f.sites.includes(f.site)) f.sites.push(f.site); delete f.site; }
    // those weeks are the pregnancy, not how long she has bled
    if (f.days != null && (p.sites || []).some(s => f.sites.includes(s.id) && (s.words || []).includes("laterpregnancy")) && [...String(cc || "").matchAll(WEEKS_ALONE)].some(m => m[1] * 7 === f.days)) f.days = null;
    return f;
  }
  /* No danger is lost because of what stands beside it. A complaint that gave way to another one ("cough, left sided weakness"), and one that only the
     history has ("itching", then "black stool since 2 days"), is read once more by itself. Its screen opens too when it brings an urgent line that the open
     screens lack, and for nothing else. Not what was long ago or what a relative had, one that is part of a complaint that is open (takesFrom), or stands behind it for its danger words
     (firm.behind), or an injury beside a screen that has injuries of its own (accident.own; not one in accident.also, which has the spine but no burn and no belly), only when that one shows no urgent line at all. Once there is an urgent line, and
     for a complaint that always gives way to the one that is open (behind), a new line has to rest on the words that name the screen: "drowsy" with a meningitis does not bring in the line of a dry child. */
  const SAME_DANGER = [["dka", "diabetes"], ["severe-medicine-rash", "mouth-ulcers"], ["abdominal-trauma", "injury-abuse"], ["newborn-herpes", "mouth-ulcers"], ["leukaemia", "bleeding-rash"], ["methanol-poisoning", "toxic-optic-neuropathy"], ["epiglottitis", "airway-block"], ["spinal-injury", "cauda-equina"], ["sinusitis-spread", "cellulitis"]], NO_HURRY = new Set(["pulmonary-tb", "measles-rubella", "influenza"]);     // their lines ask for the same thing; NO_HURRY: a test or a notice today, not a reason to open one more screen
  function hiddenOnes(cc, more, r, data, pt, ctx) {
    const P = data.presentations, story = ownStory(lately(more)), raw = cc + "\n" + more, own = cc + "\n" + story, open = r.found.filter(f => !P[f.id].unwritten);
    const again = /\p{L}/u.test(story) ? readText(own, P, OPD.PLANNED, pt) : r;
    const partOf = f => open.some(o => (P[o.id].takesFrom || []).includes(f.id)), givesWay = f => partOf(f) || open.some(o => (P[f.id].behind || []).includes(o.id)), hurt = f => !!P[f.id].accident && open.some(o => !P[o.id].ownLines && !(P[f.id].accident.also || []).includes(o.id) && (P[o.id].ddx || []).some(d => P[f.id].accident.own.includes(d.id))), stands = f => partOf(f) || hurt(f) || open.some(o => ((P[f.id].firm || {}).behind || []).includes(o.id) && !((P[f.id].stays || {})[o.id] || []).some(k => (f.sites || []).includes(k))) && OPD.clueState(own, P[f.id].firm.free || []) !== "yes";
    const ownOf = (line, ids) => !!((line.only || {}).complaints || []).length && line.only.complaints.some(id => ids.includes(id) && P[id].ownLines) && !line.only.complaints.some(id => open.some(o => o.id === id));     // ownLines: a line that only this hidden screen has counts as new, also for a cause that an open screen lists
    const names = id => again.named.filter(e => e.p.id === id && e.p.words.length).map(e => ` ${e.p.words.join(" ")} `);
    const wordings = u => [u.line, ...(((data.ddx[u.d.id] || {}).act || {}).more || []).filter(x => x !== u.line && x.text === u.line.text && x.all && x.all.every(l => OPD.clueState(own, l) === "yes"))];     // the same line, said in another way
    const rests = (f, u) => { const n = names(f.id); return !n.length || (builtOf(P[f.id]).some(x => x.site) && (u.line.sites || []).some(x => (f.sites || []).includes(x))) || wordings(u).flatMap(x => [x.words, ...(x.all || [])]).some(l => (l || []).some(k => { const w = ` ${wordsOf(k).join(" ")} `; return n.some(x => x.includes(w) || w.includes(x)) && OPD.clueState(own, [k]) === "yes"; })); };
    const maybe = [...(again === r ? [] : again.found), ...again.rest].filter(f => !P[f.id].unwritten && !r.found.some(o => o.id === f.id) && !longAgo(cc + "\n" + more, again.named.filter(e => e.p.id === f.id))).map(f => withSites({ ...f, status: "match" }, cc, more, data));
    if (!maybe.length) return [];
    const look = (list, text) => { const A = OPD.assemble(list, data, text, pt, ctx); return { A, lines: OPD.urgentLines(A, list, data, { ...ctx, text, pt }) }; };
    const causes = f => [...(P[f.id].ddx || []), ...(P[f.id].sites || []).flatMap(x => x.ddx || [])].filter(d => OPD.fitsAge(d, pt)).map(d => d.id);
    const wide = open.filter(f => P[f.id].ownLines), known = new Set(open.filter(f => !P[f.id].ownLines).flatMap(causes)), said = words => OPD.clueState(own, words) === "yes";     // known: a cause that an open screen lists has its own rules there for when to be urgent. Not for the screen of the confused patient (wide): it lists nearly every cause, but only its own lines
    // first only the words of the lines that could be new: most of what is typed stops here
    const could = f => causes(f).some(id => { const a = (data.ddx[id] || {}).act; return a && !NO_HURRY.has(id) && [a, ...(a.more || [])].some(x => (!known.has(id) || partOf(f) || ownOf(x, [f.id])) && (said(x.words) || (x.all && x.all.every(said)) || x.accident || (x.ticked && ctx.pregnant))); });
    const quiet = id => NO_HURRY.has(id) || (id === "dengue" && (!said(["fever", "febrile", "fvr", "temp", "high temp", "high temperature", "pyrexia"]) || said(["evening fever", "weight loss", "night sweats"])));     // pain in the abdomen is a warning sign only with a fever, and not with one of weeks
    const some = maybe.filter(could);
    if (!some.length) return [];
    const was = open.length ? look(open, raw) : { A: { ddx: [] }, lines: [] };
    was.A.ddx.forEach(d => { if (!wide.length) known.add(d.id); });
    let now = was.lines, all = open;
    const ready = some.filter(f => !now.length || !stands(f)).map(f => ({ ...f, hidden: true })), has = (list, h) => list.some(u => u.d.id === h.d.id);
    const same = (a, b) => a.line.text === b.line.text || SAME_DANGER.some(g => g.includes(a.d.id) && g.includes(b.d.id));
    const brings = (list, f) => list.some(u => (!known.has(u.d.id) || (f ? partOf(f) : ready.some(partOf)) || ownOf(u.line, f ? [f.id] : ready.map(o => o.id))) && !quiet(u.d.id) && !has(now, u) && !now.some(h => same(h, u)) && (!f || (!now.length && !givesWay(f)) || rests(f, u)));
    const baby = !!pt && OPD.bandOf(pt) === "infant", kept = (list, h) => has(list, h) || !baby && list.some(u => [].concat(h.line.sameAs || []).includes(u.d.id));     // or the line that takes its place: cauda equina for a full bladder. Not in a young baby, whose general line (oxygen, sugar, first injections) fits every cause
    if (!ready.length || !brings(look([...open, ...ready], own).lines)) return [];
    return ready.filter(f => {
      const then = look([...all, f], own).lines;
      if (!brings(then, f) || !now.every(h => kept(then, h)) && !now.every(h => kept(look([...all, f], raw).lines, h))) return false;
      all = [...all, f]; now = [...now, ...then.filter(u => !has(now, u))];
      return true;
    });
  }
  let lastRead = null;     // the same text is asked for more than once for each keystroke
  OPD.readComplaints = (cc, more, data, pt = null, { pregnant = false } = {}) => {
    const key = JSON.stringify([cc, more, pt, pregnant]);
    if (!lastRead || lastRead.key !== key || lastRead.data !== data) {
      const r = typedOnes(cc, more, data, pt);
      lastRead = { key, data, out: { found: [...r.found, ...(/\p{L}/u.test(cc || "") ? hiddenOnes(String(cc), String(more || ""), r, data, pt, { pregnant }) : [])], planned: r.planned } };
    }
    return { found: lastRead.out.found.map(f => ({ ...f, ...(f.sites && { sites: [...f.sites] }) })), planned: [...lastRead.out.planned] };
  };

  /* a tapped site goes right after the complaint it belongs to: "abdominal pain (right lower) x3d". When the complaint
     is misspelt, or the words around it would then be read differently, it goes at the end instead. */
  OPD.addSite = (cc, siteText, data, pt = null) => {
    const cur = String(cc || "").trimEnd(), was = typedOnes(cur, "", data, pt).found;
    const owns = f => ((data.presentations[f.id] || {}).sites || []).some(s => (s.buttons || []).some(b => b.text === siteText)), mine = was.find(f => owns(f) && !f.sites.length) || was.find(owns);
    if (!mine) return `${cur}, ${siteText}`;
    const good = t => { const now = typedOnes(t, "", data, pt).found;
      return now.some(f => f.id === mine.id && f.sites.length) && now.length === was.length && now.every((f, i) => f.id === was[i].id && f.days === was[i].days); };
    const p = data.presentations[mine.id], low = cur.toLowerCase(), names = [p.title, ...(p.synonyms || []), ...(p.abbr || []), ...(p.alsoCovers || [])]
      .map(wordsOf).filter(w => w.length && w.every(x => low.includes(x))).sort((a, b) => b.length - a.length);     // only names that are there: a pattern for each of thousands froze the first tap for seconds
    for (const w of names) {
      const m = new RegExp(`(?<![\\p{L}\\p{N}])${w.join("[^\\p{L}\\p{N}]+")}(?![\\p{L}\\p{N}])`, "iu").exec(cur);
      if (!m) continue;
      const end = m.index + m[0].length, t = `${cur.slice(0, end)} (${siteText})${cur.slice(end)}`;
      if (good(t)) return t;
    }
    return `${cur}, ${siteText}`;
  };

  /* ---------- the names of the complaints, as they are offered while typing and written in the note ----------
     The first ones are the usual ones. A complaint typed in other words keeps them; a misspelt one gets the name here. */
  OPD.NAMES = {
    fever: ["fever", "high grade fever", "low grade fever", "fever with chills", "chills and rigors"],
    cough: ["cough", "dry cough", "productive cough", "cough with sputum", "coughing blood"],
    "sore-throat": ["sore throat", "throat pain", "pain on swallowing"],
    headache: ["headache", "migraine"],
    "abdominal-pain": ["abdominal pain", "pain abdomen", "epigastric pain", "lower abdominal pain", "stomach pain", "stomach ache", "abdominal cramps", "loin pain", "heartburn", "bloating", "period pain"],
    "diarrhoea-vomiting": ["diarrhoea", "loose motions", "loose stools", "watery stools", "vomiting", "nausea", "nausea and vomiting", "diarrhoea and vomiting", "blood in stool", "black stools"],
    "urine-symptoms": ["burning urination", "burning micturition", "urinary symptoms", "painful urination", "frequent urination", "blood in urine", "difficulty passing urine", "dysuria", "urinary incontinence"],
    "back-pain": ["back pain", "low back pain", "upper back pain", "backache", "sciatica"],
    "joint-pain": ["joint pain", "knee pain", "shoulder pain", "hip pain", "ankle pain", "elbow pain", "wrist pain", "joint swelling", "pain in multiple joints"],
    "chest-pain": ["chest pain", "chest tightness", "chest discomfort", "chest heaviness"],
    breathlessness: ["breathlessness", "shortness of breath", "difficulty breathing", "wheezing", "breathlessness on exertion"],
    dizziness: ["dizziness", "giddiness", "vertigo", "fainting", "syncope", "loss of consciousness"],
    fits: ["fits", "seizure", "convulsion", "first seizure", "known epilepsy", "jerking of one side", "staring spells", "epileptic fit"],
    "rash-itch": ["rash", "itching", "skin rash", "rash and itching", "itching all over"],
    "vaginal-discharge": ["vaginal discharge", "white discharge", "white discharge PV", "foul smelling vaginal discharge"],
    "snake-bite": ["snake bite"],
    "animal-bite": ["dog bite", "cat bite", "monkey bite", "animal bite", "animal scratch"],
    "heavy-irregular-periods": ["heavy periods", "irregular periods", "missed period", "no periods", "bleeding PV", "spotting between periods", "prolonged periods"],
    nose: ["common cold", "runny nose", "blocked nose", "sneezing", "epistaxis", "nose bleed", "foreign body in nose", "injury to nose", "sinusitis"],
    injury: ["cut injury", "burn injury", "fall", "road traffic accident", "nail prick", "head injury", "crush injury", "assault", "electric shock", "infected wound", "wound dressing", "suture removal", "laceration", "abrasion", "fracture"],
    mouth: ["toothache", "bleeding gums", "mouth ulcers", "swollen cheek", "jaw pain", "white patch in mouth", "tooth knocked out", "bleeding after tooth extraction", "cannot open mouth", "lump in mouth", "sore tongue"],
    poison: ["poisoning", "pesticide poisoning", "organophosphate poisoning", "drug overdose", "paracetamol overdose", "alcohol intoxication", "mushroom poisoning", "swallowed foreign body", "fish bone in throat", "kerosene ingestion", "corrosive ingestion"],
    "limb-weakness": ["weakness of one side", "weakness of left arm", "weakness of both legs", "numbness of feet", "numbness of hands", "numbness of fingers", "burning feet", "facial deviation", "slurred speech", "tingling", "pins and needles", "cold painful leg", "wrist drop", "foot drop"],
    consciousness: ["confused", "drowsy", "unconscious", "altered sensorium", "disoriented", "agitated, seeing things", "staring, does not answer", "forgetful", "abnormal behaviour"],
    ear: ["ear pain", "ear discharge", "decreased hearing", "blocked ear", "ear wax", "itching in ear", "ringing in ears", "insect in ear", "foreign body in ear", "swelling behind ear", "sudden hearing loss", "speech delay"],
    eye: ["red eye", "eye pain", "watering of eyes", "itchy eyes", "eye discharge", "foreign body in eye", "eye injury", "swollen eyelid", "blurred vision", "loss of vision", "stye"]
  };
  // short forms, written out
  const SHORT_FOR = { fvr: "fever", cgh: "cough", st: "sore throat", ha: "headache", sob: "shortness of breath", "s o b": "shortness of breath", doe: "breathlessness on exertion", soboe: "breathlessness on exertion", cp: "chest pain", "ch pain": "chest pain", "c pain": "chest pain",
    "abd pain": "abdominal pain", "abdo pain": "abdominal pain", "abdom pain": "abdominal pain", "pain abd": "pain abdomen", "pain abdo": "pain abdomen", "epig pain": "epigastric pain", lbp: "low back pain", lm: "loose motions", nv: "nausea and vomiting", dv: "diarrhoea and vomiting",
    "jt pain": "joint pain", "jt pains": "joint pain", "burning mict": "burning micturition", "freq mict": "frequent urination", wdpv: "white discharge PV", "wd pv": "white discharge PV" };
  const nameWords = once1(t => wordsOf(t)), sameWord = (x, y) => x === y || (x.length >= 4 && y.length >= 5 && !REAL_WORDS.has(x) && x[0] === y[0] && edits(x, y, 2) <= (y.length >= 7 ? 2 : 1));
  // how a complaint is written in the note
  function sayName(typed, id) {
    const own = typed.replace(/\s+/g, " ").trim(), typedKey = wordsOf(own).join(" "), w = wordsOf(own).map(x => (SLIPS.has(x) || !(OPD.NAMES[id] || []).some(n => nameWords(n).includes(x)) ? heard(x) : x)), key = w.join(" "), names = OPD.NAMES[id] || [];
    if (SHORT_FOR[typedKey]) return SHORT_FOR[typedKey];
    const same = names.find(n => nameWords(n).join(" ") === key) || names.find(n => { const x = nameWords(n); return x.length === w.length && x.every((y, i) => sameWord(w[i], y)); }) || names.find(n => n.includes(" ") && nameWords(n).join("") === w.join(""));     // "sorethroat"
    const known = names.flatMap(nameWords);          // a slip in one word of a name that is not on the list: "burning urin"
    return same || own.replace(/\p{L}{4,}/gu, x => { const low = x.toLowerCase(), y = known.includes(low) ? null : known.find(k => k !== low + "s" && slip(low, k)); return y || (x === x.toUpperCase() ? low : x); });
  }

  /* ---------- the complaints as lines of the note, the most recent first ----------
     The text is cut into one piece for each time given. In its piece a complaint gets its proper name and its time is
     written out; every other word stays, in the doctor's own order. Complaints without a time come last.
     Returns { lines, says: { id: how long it was said to last } }. */
  const JOINER = "(?:and|with|also|plus|along\\s+with|associated\\s+with|a\\/w)";
  const QUALITY = new Set("severe mild moderate sudden acute chronic intermittent continuous constant high low grade dry wet productive bloody blood stained watery painful painless burning left right lt rt bilateral both sided side upper lower persistent recurrent repeated worsening new onset throbbing sharp dull crampy colicky pulsating frequent generalised generalized diffuse nocturnal night evening associated some slight occasional on the a his her same old".split(" "));
  const NOT_A_NAME = new Set("patient male female known case with since from about history aged years months have having came come seen here this that been also then after before when while took taken taking treated used using admitted applied given gave tablet tablets injection review follow without denies more most none nothing".split(" "));
  // a time after these is not that of a new complaint: "worse since 3 days", "took PCM 2 days"
  const NOT_ALONE = new Set("took taken taking treated used using admitted applied given gave without worse worsened worsening increased increasing aggravated progressive more improved improving better relieved relief episodes episode times time ago".split(" "));
  const HEDGE = /(?:\b(about|around|approximately|approx|nearly|almost|roughly|over|more than|less than|at least)\.?\s*|([~<>≥≤])\s*)$/i;
  const neat = t => t.replace(/\s*\n\s*/g, ", ").replace(/(?<=\p{L}{3}) n (?=\p{L}{3})/giu, " and ").replace(/[ \t]+/g, " ").replace(/\(\s+/g, "(").replace(/\(\s*\)/g, "").replace(/\s+([,.;:)])/g, "$1").replace(/([,;:.])(?:\s*[,;:.])+/g, "$1")
    .replace(new RegExp(`^(?:[\\s,;:.&+)!–-]+|\\?(?=\\s|$)|${JOINER}(?=\\s|$))+`, "i"), "").replace(new RegExp(`(?:[\\s,;:.&(!?–-]+|(?<!\\+)\\+(?!\\+)|(?<=^|[\\s,;:.&+(!?–-])(?:${JOINER}|x|for|since)(?=$|[\\s,;:.&+(!?–-]))+$`, "i"), "").trim();
  // "since yest", "since sunday", "since jan"
  const sayWhen = t => t.replace(/\b(?:yest|yday|yest?erday|yesterdy|ystrday)\b\.?/gi, "yesterday").replace(/\b(?:(?:sun|mon|tues?|wed(?:nes)?|thu(?:rs)?|fri|sat(?:ur)?)(?:day)?|jan(?:uary)?|feb(?:ruary)?|mar(?:ch)?|apr(?:il)?|may|june?|july?|aug(?:ust)?|sept?(?:ember)?|oct(?:ober)?|nov(?:ember)?|dec(?:ember)?)\b/g, x => x[0].toUpperCase() + x.slice(1));
  OPD.complaintLines = (cc, more, data, pt = null) => {
    const S = String(cc || ""), plain = S.split("\n").map(x => x.trim()).filter(Boolean), says = {};
    if (!plain.length) return { lines: [], says };
    const r = readText(S, data.presentations, OPD.PLANNED, pt, more), used = new Set(r.named.map(e => e.by).filter(Boolean));
    const things = r.named.filter(e => e.p.id).sort((a, b) => a.a - b.a).filter((e, i, l) => !i || e.a >= l[i - 1].b), marks = [...things, ...r.times].sort((a, b) => a.a - b.a);
    const floorOf = d => marks.reduce((m, x) => (x !== d && x.b <= d.a ? Math.max(m, x.b) : m), 0), ceilOf = d => marks.reduce((m, x) => (x !== d && x.a >= d.b ? Math.min(m, x.a) : m), S.length);

    /* ---- a time, with the words that only introduce it ---- */
    r.times.forEach(d => {
      let pre = S.slice(floorOf(d), d.a), say = d.say, m;
      const rest = S.slice(d.b, ceilOf(d));
      if (d.raw) {
        m = /(?:\b(?:since|from|for|this|last|past|the|on)\s+)*$/i.exec(pre);
        const t = (m[0] + S.slice(d.a, d.b)).replace(/\s+/g, " ").trim();
        const said = sayWhen(t === t.toUpperCase() ? t.toLowerCase() : t);
        return Object.assign(d, { from: d.a - m[0].length, to: d.b, short: said, text: said });
      }
      if ((m = /(\d+(?:\.\d+)?)\s*(?:-|–|to|or)\s*$/i.exec(pre))) { say = `${m[1]}-${say.replace(/^1 (\w+)$/, "1 $1s")}`; pre = pre.slice(0, m.index); }
      if ((m = HEDGE.exec(pre))) { say = m[1] ? `${m[1].toLowerCase()} ${say}` : m[2] + say; pre = pre.slice(0, m.index); }
      m = /(?:[\s:=([–-]|[×*]|\bx|\b(?:since|for|from|of|the|past|last|during|duration)\b|[,?.;!](?=\s*$))*$/i.exec(pre);
      const words = /\b(?:since|from|for|x)\b|[×*]/i.test(m[0]), ago = /^\s*(?:ago|back)\b/i.exec(rest);
      let to = d.b, tail = /^\s*(?:['’]?s?\s*(?:history|hx|h\/o|duration)\b)?(?:\s*\bof\b)?/i.exec(rest)[0];
      if (ago) tail = ago[0];
      else if (m[0].includes("(") && /^\s*\)/.test(rest)) tail = /^\s*\)/.exec(rest)[0];
      to += tail.trim() ? tail.length : 0;
      Object.assign(d, { from: floorOf(d) + m.index, to, short: say, text: ago && !words ? `${say} ago` : `x ${say}` });
    });
    r.found.forEach(f => { const e = r.named.find(x => x.p.id === f.id && x.by && x.days === f.days) || r.named.find(x => x.by && x.days === f.days); if (e && f.days != null) says[f.id] = e.by.short; });

    /* ---- what is not one of the written complaints but has a time of its own: "jaundice x3d", "known HTN 10 years" ---- */
    r.times.filter(d => !used.has(d)).forEach(d => {
      const start = Math.max(floorOf(d), marks.reduce((m, x) => (x.to && x.to <= d.from ? Math.max(m, x.to) : m), 0)), text = S.slice(start, d.from), cut = /^[\s\S]*(?:[,;.\n?!+&]|\band\b|\bwith\b)/i.exec(text), own = cut ? text.slice(cut[0].length) : text;
      const words = own.match(/\p{L}+/gu) || [];
      if (!words.some(w => (w.length >= 4 && !NOT_A_NAME.has(w.toLowerCase()) && !QUALITY.has(w.toLowerCase())) || /^[A-Z]{2,}$/.test(w)) || words.some(w => NEG.has(w.toLowerCase()) || NOT_ALONE.has(w.toLowerCase()))) return;
      const a = start + (cut ? cut[0].length : 0) + /^\s*/.exec(own)[0].length;
      things.push({ a, b: d.from - /\s*$/.exec(own)[0].length, p: {}, days: d.days, by: d });
      used.add(d);
    });
    things.sort((a, b) => a.a - b.a);
    if (!things.length) return { lines: plain, says };

    /* ---- complaints with the same time, or both without, stay on one line; so does "headache x2h with vomiting" ---- */
    const groups = [];
    things.forEach(e => {
      const g = groups[groups.length - 1], gap = g ? S.slice(g.all[g.all.length - 1].b, e.a) : "";
      if (g && ((e.by && e.by === g.by) || (!e.by && !g.by && e.days == null && g.days == null) || (!e.by && e.days == null && g.by && !/[;.\n]/.test(gap) && (/\b(?:with|a\/w)\s+(?:\p{L}+\s+){0,2}$/iu.test(gap) || g.all.some(x => x.p.id && x.p.id === e.p.id))))) g.all.push(e);
      else groups.push({ all: [e], by: e.by || null, days: e.days });
    });

    /* ---- where one piece ends and the next begins ---- */
    const strong = t => { let at = -1; for (const m of t.matchAll(/[,;\n!]|\.(?!\d)|\?/g)) at = m[0] === "?" && /(?:^|\s)$/.test(t.slice(0, m.index)) && /^\p{L}/u.test(t.slice(m.index + 1)) ? m.index : m.index + 1; return at; };
    const cutAt = (from, to) => {
      const t = S.slice(from, to), at = strong(t);
      if (at >= 0) return from + at;
      const w = [...t.matchAll(/\p{L}+/gu)];
      let k = to;
      while (w.length && QUALITY.has(w[w.length - 1][0].toLowerCase())) k = from + w.pop().index;     // "severe headache"
      return k;
    };
    groups.forEach((g, i) => {
      const first = g.all[0], prev = groups[i - 1], lead = g.by && g.by.to <= first.a ? g.by.from : first.a;
      const left = prev ? Math.max(prev.all[prev.all.length - 1].b, prev.by && prev.by.to <= first.a ? prev.by.to : 0, ...prev.all.map(e => e.b)) : 0;
      g.start = prev ? cutAt(Math.min(left, lead), lead) : Math.max(0, strong(S.slice(0, lead)));
    });
    const extra = [], also = (from, to) => { let t = S.slice(from, to); [...r.times].filter(d => used.has(d) && d.from >= from && d.to <= to).sort((a, b) => b.from - a.from).forEach(d => { t = t.slice(0, d.from - from) + " " + t.slice(d.to - from); }); return t.split("\n").map(neat).filter(x => /[\p{L}\p{N}]/u.test(x)); };
    extra.push(...also(0, groups[0].start));

    const loud = !/\p{Ll}/u.test(S), quiet = t => (loud ? t.replace(/\p{L}{5,}/gu, x => x.toLowerCase()) : t);
    groups.forEach((g, i) => {
      let end = i + 1 < groups.length ? groups[i + 1].start : S.length;
      const last = Math.max(...g.all.map(e => e.b), g.by && g.by.from >= g.start && g.by.to <= end ? g.by.to : 0), nl = S.slice(last, end).indexOf("\n");
      if (nl >= 0) { g.after = also(last + nl, end); end = last + nl; }
      // the pieces to be rewritten, from the left
      const inside = !!g.by && g.by.from >= g.all[0].b && g.by.to <= end, holder = g.by && [...g.all].reverse().find(e => e.by === g.by);
      const parts = [...g.all.map(e => ({ a: e.a, b: e.b, e, t: e.fixed || !e.p.id ? quiet(S.slice(e.a, e.b)) : sayName(S.slice(e.a, e.b), e.p.id) })),
        ...r.times.filter(d => used.has(d) && d.from >= g.start && d.to <= end && !g.all.some(e => d.a < e.b && d.b > e.a)).map(d => ({ a: d.from, b: d.to, d, t: inside && d === g.by ? d.text : "" }))].sort((x, y) => x.a - y.a);
      let t = "", at = g.start, was = null;
      parts.forEach(x => {
        const gap = S.slice(Math.min(at, x.a), x.a);
        t += was && was.e && x.e && !gap.trim() ? ", " : x.d && x.t ? gap.replace(/\s*$/, " ") : quiet(gap);
        t += x.t + (x.e && x.e === holder && !inside ? " " + g.by.text : "");
        at = x.b; was = x;
        // "x 2 days no sputum" gets its comma
        const z = S.slice(at, end);
        if (((x.d && x.t) || (x.e === holder && x.e && !inside)) && /^\s*[\p{L}\p{N}?]/u.test(z) && !/^\s*(?:with|after|following|since|while|when|during|due|on\s+(?!and\s+off)|and|or|then|but|in|at|morning|afternoon|evening|night)\b/i.test(z)) t += ",";
        else if (x.d && !x.t) t += " ";
        if (/^[\p{L}\p{N}]/u.test(z) && x.t) t += " ";
      });
      t = neat((t + quiet(S.slice(at, end))).replace(/^\s*(?:(?:the\s+)?(?:pt|patient)\s+)?(?:c\/o|cc|p\/w|complain(?:s|t|ts|ing|ed)?(?:\s+of)?|present(?:s|ed|ing)?\s+with|came\s+with)(?![\p{L}])[\s:.-]*/iu, ""));
      g.text = t.replace(/^\p{Ll}/u, x => x.toUpperCase());
    });
    const timed = groups.filter(g => g.days != null).sort((a, b) => a.days - b.days), rest = groups.filter(g => g.days == null);
    return { lines: [...timed.map(g => g.text), ...rest.map(g => g.text), ...[...extra, ...groups.flatMap(g => g.after || [])].map(t => t.replace(/^\p{Ll}/u, x => x.toUpperCase()))].filter(Boolean), says };
  };

  /* ---------- what is being typed, offered in full ----------
     { from, to, items: [{ text, id?, note? }], sure } for the word or the time that ends at the caret. sure: the word is not
     finished, so Enter takes the first one; when what is typed can be read already, Enter stays a new line. */
  const NO_OFFER = new Set("no not and with for since from on off of in the at to is are was has had have or but also a an he she pt".split(" "));
  const NOT_A_TIME = /(?:\b(?:bp|hr|pr|rr|spo2|sats?|temp|temperature|hb|age[ds]?|after|every|each|lasting|g|p|t|gcs|wt|weight)\s*[:=]?|\/|\.|[<>])\s*$/i;
  const OFFER_UNITS = [["day", 90], ["week", 60], ["month", 36], ["hour", 72], ["year", 90], ["minute", 90]];
  const checked = new WeakMap();
  // offered only when it is read as that complaint in this patient
  const readsAs = (text, id, data, pt) => {
    if (!checked.has(data)) checked.set(data, new Map());
    const seen = checked.get(data), key = [text, pt && pt.sex, pt && pt.ageY != null && Math.floor(pt.ageY / 5)].join("|");
    if (!seen.has(key)) seen.set(key, typedOnes(text, "", data, pt).found.some(f => f.id === id));
    return seen.get(key);
  };
  OPD.suggest = (text, caret, data, pt = null) => {
    const S = String(text || ""), head = S.slice(0, caret), none = { items: [], from: caret, to: caret, sure: false };
    if (/^[\p{L}\p{N}]/u.test(S.slice(caret))) return none;                    // inside a word
    const t = /(?:([x×*]\s*)|\b(?:for|since|from)\s+|^|[\s,;:.(=–-]|(?<=\p{L}))(\d{1,3}(?:\.\d)?|half|one|two|three|four|five|six|seven|eight|nine|ten|few|several)(\s*)(\p{L}{0,7})$/iu.exec(head);
    if (t && (!t[4] || /\d/.test(t[2]) || t[3])) {
      const lead = t[1] || "", at = head.length - t[2].length - t[3].length - t[4].length, before = head.slice(0, at - lead.length), n = numberOf(t[2].toLowerCase()), u = t[4].toLowerCase(), digits = /^\d/.test(t[2]);
      if (digits || u || /\b(?:for|since|x)\s+$/i.test(head.slice(0, at))) {
        const full = OFFER_UNITS.some(([x]) => u === x || u === x + "s") || /^(?:hrs?|wks?|yrs?|mths?|mins?)$/.test(u), alias = { t: "day", mt: "month" }[u];      // written in full, or as short as everyone writes it
        const units = full || NOT_A_TIME.test(before) || !(n > 0) ? [] : OFFER_UNITS.filter(([x, most]) => (alias ? x === alias : x.startsWith(u)) && n <= most && !(x === "minute" && n < 5) && !(n === 0.5 && x !== "day" && x !== "hour"));
        if (units.length) return { from: at - lead.length, to: caret, sure: !!u && unitOf(u) == null,
          items: units.slice(0, 6).map(([x]) => ({ text: (lead ? "x " : "") + (digits ? plural(+t[2], x) : sayUnit(t[2].toLowerCase(), n, UNIT[x], x)), time: true })) };
        if (full || !u) return none;
      }
    }
    const m = /(?:\p{L}+[ -]+){0,4}\p{L}+ ?$/u.exec(head);
    if (!m) return none;
    const words = [...m[0].matchAll(/\p{L}+/gu)], open = / $/.test(m[0]), cap = c => (t0 => (/^\p{Lu}/u.test(c) && !/^\p{Lu}{2}/u.test(c) ? t0.replace(/^\p{Ll}/u, x => x.toUpperCase()) : t0));
    const all = Object.keys(data.presentations || {}).filter(id => OPD.NAMES[id] && !(data.presentations[id].who === "f" && pt && pt.sex === "m")).flatMap(id => OPD.NAMES[id].map((n, i) => ({ n, id, i, low: n.toLowerCase() })));
    for (let k = 0; k < words.length; k++) {
      const from = m.index + words[k].index, raw = head.slice(from), q = raw.toLowerCase().replace(/[ -]+/g, " "), bare = q.trim(), one = k === words.length - 1;
      if (bare.length < 2 || (one && NO_OFFER.has(bare)) || NO_OFFER.has(bare.split(" ")[0]) && bare !== "no" && !/^no \p{L}/u.test(bare)) continue;
      const short = SHORT_FOR[bare], known = all.some(x => x.low === bare);
      if (known || (open && (short || one && readTail(bare, data, pt)))) return none;             // the complaint is finished
      const rank = x => (short === x.n ? 0 : x.low === bare ? 9 : x.low.startsWith(q) ? 1 : one && !open && x.low.split(" ").some((y, j) => j && y.startsWith(bare)) ? 2 : one && !open && bare.length >= 4 && misses(bare, x.low) ? 3 : 9);
      const got = all.map(x => ({ ...x, r: rank(x) })).filter(x => x.r < 9).sort((a, b) => a.r - b.r || (a.r === 1 ? 0 : a.i - b.i));
      const best = got.filter(x => x.r < 3 || !got.some(y => y.r < 3)), items = [];
      for (const x of best) { if (items.length >= 6) break; if (readsAs(x.n, x.id, data, pt)) items.push({ text: cap(raw)(x.n), id: x.id }); }
      if (items.length) return { from, to: caret, items, sure: !known && !(short ? false : one && bare.length > 3 && best[0].r > 1 && readTail(bare, data, pt)) };
    }
    return none;
  };
  const readTail = (t, data, pt) => typedOnes(t, "", data, pt).found.length > 0;
  // one letter wrong so far: "diah" for "diarrhoea", "feav" for "fever"
  const misses = (q, name) => name.split(" ").some(y => y.length >= 4 && y[0] === q[0] && [0, -1, 1].some(d => q.length + d >= 3 && q.length + d <= y.length && edits(q, y.slice(0, q.length + d), 1) <= 1)) || (heard(q) !== q && name.split(" ").some(y => y === heard(q)));

  /* a symptom picked from the list of those worked on: it takes the place of the one picked before it, unless the doctor has typed since */
  OPD.pickComplaint = (cc, last, name) => {
    const cur = String(cc || "").trim();
    return !cur || (last && cur === last) ? name : `${cur.replace(/[,;.\s]+$/, "")}, ${name}`;
  };
  OPD.workedOn = data => Object.entries(data.presentations || {}).filter(([, p]) => !p.unwritten).map(([id, p]) => ({ id, title: p.title, text: p.title.toLowerCase() }));

  // what an examination line adds to the history: the ready-made normal words, and parts that say normal, are left out
  const NORMAL_WORDS = /\b(?:normal|nad|unremarkable|soft|supple|clear|non[- ]?tender|not tender)\b/i;
  // picked: the findings of that line, kept whatever their words ("soft abdomen in spite of severe pain")
  OPD.findingText = (value, normal, picked) => {
    const cut = t => String(t || "").split(/[,;.\n]+/).map(x => x.trim()).filter(Boolean), ready = new Set(cut(normal).map(OPD.normalise));
    return cut(value).filter(x => !ready.has(OPD.normalise(x)) && (!NORMAL_WORDS.test(x) || (picked && !!findingIn(x, picked)))).map(x => {
      // the box and the note say "asterixis"; the clues listen for the plain words it stands for, and for what was added to it
      const f = picked && findingIn(x, picked);
      return f && f.plain && f.n === OPD.normalise(f.text) ? [f.plain, ...x.split(/\s+/).slice(f.text.split(/\s+/).length)].join(" ") : x;
    }).join(". ");
  };
  OPD.foundText = (exam, id, data) => OPD.findingText(exam[id], data.exam[id].normal, findingsOf(data)[id]);
  // what was written by hand: a picked finding counts by its points, for its own causes, and not once more by its words ("cold and sweating" is not a clue to malaria)
  OPD.ownWords = (exam, id, data) => OPD.findingText(cutBox(exam[id]).filter(x => !findingIn(x, findingsOf(data)[id])).join(", "), data.exam[id].normal);

  /* ---------- the boxes of the examination ----------
     A line's normal text is a list of short phrases; a finding names the phrases it contradicts (off). Picking a finding puts
     it first and takes those phrases out; picking it again puts them back. What is picked is read from the text itself, so
     a finding the doctor typed, or added to ("epigastric mass 4 cm"), counts too, and nothing else has to be saved. */
  const PROPER = /^(?:[A-Z][A-Z0-9]|[A-Z]\d|(?:Kernig|Brudzinski|Murphy|McBurney|Rovsing|Dix|Romberg|Babinski|Koplik|Bitot|Trousseau|Nikolsky|Kussmaul|Virchow|Phalen|Tinel|Lasegue|Janeway|Osler|Roth|Gottron|Cullen|Harrison|Straight|Cushingoid|Christmas|Moro|Weber|Rinne)\b)/;
  const upper1 = t => t.charAt(0).toUpperCase() + t.slice(1), lower1 = t => (PROPER.test(t) ? t : t.charAt(0).toLowerCase() + t.slice(1));
  const cutBox = t => String(t || "").split(/[,;\n]+/).map(x => x.trim()).filter(Boolean);
  // plain: the same finding in plain words ("blue nails"); typed or saved that way, it counts as well
  const findingsOf = once(data => { const m = {}; Object.entries(data.findings || {}).forEach(([id, f]) => [f.text, f.plain].filter(Boolean).forEach(t => (m[f.line] = m[f.line] || []).push({ id, ...f, n: OPD.normalise(t) }))); Object.values(m).forEach(l => l.sort((a, b) => b.n.length - a.n.length)); return m; });
  const findingIn = (part, list) => { const n = OPD.normalise(part); return (list || []).find(f => n === f.n || n.startsWith(f.n + " ")); };
  // the findings picked or typed in one box, or in all of them
  OPD.pickedIn = (text, lineId, data) => cutBox(text).map(x => findingIn(x, findingsOf(data)[lineId])).filter(Boolean).map(f => f.id);
  OPD.pickedAll = (exam, data) => new Set(Object.keys(exam || {}).flatMap(id => (exam[id] ? OPD.pickedIn(exam[id], id, data) : [])));
  OPD.pickFinding = (text, id, data) => {
    const f = data.findings[id], line = f && data.exam[f.line];
    if (!line) return text;
    const list = findingsOf(data)[f.line], normal = cutBox(line.normal), n = OPD.normalise, same = (a, b) => n(a) === n(b);
    let parts = cutBox(text);
    const at = parts.findIndex(x => (findingIn(x, list) || {}).id === id);
    if (at < 0) {
      parts = parts.filter(x => !(f.off || []).some(o => same(o, x)));
      const last = parts.reduce((k, x, i) => (findingIn(x, list) ? i + 1 : k), 0);
      parts.splice(last, 0, f.text);
    } else {
      parts.splice(at, 1);
      const left = parts.map(x => findingIn(x, list)).filter(Boolean), rank = x => normal.findIndex(y => same(x, y));
      if (parts.some(x => rank(x) >= 0) || (!parts.length && normal.length && normal.every(x => (f.off || []).some(o => same(o, x))))) normal.forEach((x, i) => {
        if (!(f.off || []).some(o => same(o, x)) || left.some(l => (l.off || []).some(o => same(o, x))) || parts.some(y => same(x, y))) return;
        const before = parts.findIndex(y => rank(y) > i);
        parts.splice(before < 0 ? parts.length : before, 0, x);
      });
    }
    return parts.length ? upper1([parts[0], ...parts.slice(1)].map(lower1).join(", ")) : "";
  };
  /* also: a finding can contradict a normal phrase of another line ("both calves very tender", and "calves soft and not tender" under the legs).
     Whatever fills or changes a box ends here, so that the note never says both. Gives a new set of boxes. */
  const sameIn = (list, x) => (list || []).some(o => OPD.normalise(o) === OPD.normalise(x));
  const boxText = parts => (parts.length ? upper1([parts[0], ...parts.slice(1)].map(lower1).join(", ")) : "");
  OPD.settleExam = (exam, data) => {
    const out = { ...exam };
    OPD.pickedAll(exam, data).forEach(id => Object.entries((data.findings[id] || {}).also || {}).forEach(([line, off]) => {
      const parts = cutBox(out[line]), left = parts.filter(x => !sameIn(off, x));
      if (left.length < parts.length) out[line] = boxText(left);
    }));
    return out;
  };
  OPD.pickInExam = (exam, id, data) => {
    const f = data.findings[id], out = { ...exam, [f.line]: OPD.pickFinding(exam[f.line], id, data) }, picked = OPD.pickedAll(out, data);
    // taken back: its phrases return to the other lines that still hold a normal phrase, unless another finding speaks against them
    if (!picked.has(id)) Object.entries(f.also || {}).forEach(([line, off]) => {
      const normal = cutBox((data.exam[line] || {}).normal), parts = cutBox(out[line]), rank = x => normal.findIndex(y => sameIn([y], x));
      if (!parts.some(x => rank(x) >= 0)) return;
      const against = [...picked].flatMap(p => { const o = data.findings[p] || {}; return [...(o.line === line ? o.off || [] : []), ...((o.also || {})[line] || [])]; });
      normal.forEach((x, i) => {
        if (!sameIn(off, x) || sameIn(against, x) || sameIn(parts, x)) return;
        const before = parts.findIndex(y => rank(y) > i);
        parts.splice(before < 0 ? parts.length : before, 0, x);
      });
      out[line] = boxText(parts);
    });
    return OPD.settleExam(out, data);
  };
  OPD.fillNormal = (exam, ids, data) => OPD.settleExam({ ...exam, ...Object.fromEntries(ids.map(id => [id, data.exam[id].normal])) }, data);

  /* ---------- the allergy box ----------
     Read with more suspicion than the history: a medicine named there is an allergy ("yes") unless the words around it
     say plainly that it is not ("no allergy to penicillin, sulfa or aspirin"): then "no". One wrong letter still counts. */
  const ALLERGY = new Set(["allergy", "allergies", "allergic", "reaction", "reactions"]);
  const ALLERGY_FILL = new Set([...ALLERGY, "known", "history", "of", "to", "be", "any", "drug", "drugs", "medicine", "medicines"]);
  const allergyVocabulary = once(data => Object.values((data && data.allergyClasses) || {}).flatMap(c => c.words || []));
  const wordList = once(list => list.flatMap(wordsOf));
  OPD.allergyState = (text, words, vocabulary) => {
    const kws = words.map(wordsOf).filter(k => k.length), all = [...wordList(vocabulary), ...kws.flat()];
    const same = (x, y) => x === y || x === y + "s" || slip(x, y), named = x => all.some(y => same(x, y));
    let state = null;
    tidy(text).split(/[.;:!?\n\r]+|\bbut\b/i).forEach(sentence => {
      const parts = sentence.split(",").map(wordsOf).filter(w => w.length);
      const plain = w => w.every(x => ALLERGY_FILL.has(x) || OR.has(x) || x === "and" || named(x));
      const no = parts.map(w => { const i = w.findIndex(x => NEG.has(x)); return i >= 0 && !w.slice(0, i).some(named) && plain(w.slice(i + 1)); });
      parts.forEach((w, i) => {                                         // "no allergy to penicillin, sulfa or aspirin"
        if (!no[i] || !named(w[w.length - 1])) return;
        for (let j = i + 1; j < parts.length && plain(parts[j]) && !parts[j].some(x => ALLERGY.has(x)); j++) {
          if (parts[j].some(x => OR.has(x))) { for (let k = i + 1; k <= j; k++) no[k] = true; return; }
        }
      });
      parts.forEach((w, i) => {
        if (state !== "yes" && kws.some(k => w.some((x, a) => k.every((y, b) => w[a + b] != null && same(w[a + b], y))))) state = no[i] ? "no" : "yes";
      });
    });
    return state;
  };
  // something is written, but no medicine in it was recognised and it does not say "none"
  OPD.allergyUnread = (text, data, list) => {
    const formulary = OPD.formularyOf(list, data);
    const none = p => /^(?:nkda|nka|nil|none|no|not|denies|unknown)\b/.test(p) && !/\b(?:except|apart|other|only|but)\b/.test(p);
    if (!String(text || "").split(/[,.;:!?\n]+/).map(OPD.normalise).some(p => p.length > 2 && !none(p))) return false;
    return OPD.allergyState(text, [...allergyVocabulary(data), ...allParts(formulary || [])], []) == null;
  };
  const allParts = once(formulary => [...new Set(formulary.flatMap(drugParts))]);

  /* medicines that must not stand in this patient's note, for OPD.noteWarnings: those this tab knows with no suitable
     option left, everything the allergy box names or its class, and what is ticked but was reworded in the note */
  OPD.unsuitable = (data, list, ctx, blocks) => {
    const formulary = OPD.formularyOf(list, data);
    const out = [], parts = new Map(), al = String(ctx.allergy || "");
    const add = (name, words, why) => { if (words.length && !out.some(b => b.name === name)) out.push({ name, words, why }); };
    (blocks || []).filter(b => b.s === "rx" && b.off && b.was === "kept").forEach(b => add(b.name, [wordsOf(b.name)[0]], b.why));
    Object.values(data.ddx).forEach(d => (d.treatment || []).filter(o => o.role !== "avoid").forEach(o => {
      const hit = OPD.findFormulation(formulary, o.formulary, o.formulation);
      if (!hit) return;
      const s = OPD.safetyCheck(o, hit.drug, { ...ctx, child: false }, data);
      drugParts(hit.drug).forEach(p => { const x = parts.get(p) || { fits: false, why: "" }; if (s.status === "hide") x.why = x.why || s.why; else x.fits = true; parts.set(p, x); });
    }));
    parts.forEach((x, p) => { if (!x.fits) add(sentence(p), [p], x.why); });
    if (al.trim()) {
      const typed = wordsOf(al), vocabulary = allergyVocabulary(data);
      Object.values(data.allergyClasses || {}).forEach(c => { if (OPD.allergyState(al, c.words, vocabulary) === "yes") c.words.filter(w => w.length > 3).forEach(w => add(sentence(w), [w], "Allergy: " + c.label)); });
      allParts(formulary || []).filter(p => wordsOf(p).some(y => typed.some(x => x === y || slip(x, y)))).forEach(p => { if (OPD.allergyState(al, [p], vocabulary) === "yes") add(sentence(p), [p], "Allergy: " + sentence(p)); });
    }
    return out;
  };

  OPD.contextAlerts = (consult, alerts) => Object.entries(alerts || {})
    .filter(([, a]) => OPD.clueState((a.fields || []).map(f => consult[f] || "").join("\n"), a.words) === "yes")
    .map(([id, a]) => ({ id, text: a.text, sources: a.sources || [] }));

  // always: a line for whatever is typed, also when no complaint opens (words of self-harm); it comes after the urgent lines of the body
  OPD.always = (text, data) => Object.values(data.alerts || {}).filter(a => a.always && OPD.clueState(text, a.words) === "yes" && !(a.unless && OPD.clueState(text, a.unless) === "yes")).map(a => a.text);

  /* ---------- one picture from all the complaints: differentials ranked together ----------
     score = how well it explains each complaint (weights) + clues in the history and findings (up to 3)
     + 3 for a telling sign ("eschar") - 2 for words that speak against it + what the number of days, the age and the sex say. Ties go to the one that explains every
     complaint better, then to the order the complaint file lists them in (what is common in Bhutan first).
     When a complaint has sites and one is named, that site's own weights are used, and what fits no site named and
     has nothing else pointing to it is left out. */
  const NOT_TO_MISS = "Don't miss";
  const asFound = f => (typeof f === "string" ? { id: f, days: null } : f);
  const inRange = (r, days) => (r.from == null || days >= r.from) && (r.to == null || days <= r.to);
  const phrasesOf = once(p => [p.title, ...(p.synonyms || []), ...(p.abbr || [])].map(OPD.normalise));

  function clueWithState(c, days, text) {
    const kws = c.keywords || [];
    if (c.minDays == null || days == null) return { ...c, state: OPD.clueState(text, kws) };
    if (days >= c.minDays) return { ...c, state: "yes" };
    return { ...c, state: OPD.clueState(text, kws.filter(k => !/week|month/.test(k))) || "no" };
  }

  // some causes belong to women, to women who could be pregnant, or to men; they show when the sex is not set
  OPD.fitsPatient = (who, pt) => !who || (who === "m" ? !pt || pt.sex !== "f" : who === "f" ? !pt || pt.sex !== "m" : OPD.showPregnancyToggles(pt));
  // fromM, toM: ages in months; an unknown age rules nothing out
  OPD.fitsAge = (x, pt) => !x || !pt || pt.ageM == null || !((x.fromM != null && pt.ageM < x.fromM) || (x.toM != null && pt.ageM > x.toM));
  const siteWeight = (p, sites, id) => {
    const w = p.sites.filter(s => sites.includes(s.id)).map(s => (s.ddx.find(x => x.id === id) || {}).weight).filter(x => x != null);
    return w.length ? Math.max(...w) : null;
  };
  const ruledOut = (d, text) => !!d.test && OPD.testResult(text, d.test) === "neg";

  // picked: the findings of the examination (OPD.pickedAll); each belongs to some causes and lifts them by its points
  OPD.assemble = (complaints, data, text = "", pt = null, { pregnant = false, picked = null } = {}) => {
    const found = (complaints || []).map(asFound), byId = new Map(), missing = [], approach = [], own = new Set();
    const miss = m => { if (!missing.includes(m)) missing.push(m); };
    found.forEach(({ id }) => { const p = data.presentations[id]; if (p) phrasesOf(p).forEach(x => own.add(x)); });
    // pregnant: ticked, or said in the history; for a cause that belongs to pregnancy only, and for what pregnancy makes likelier
    const carrying = pregnant || (OPD.showPregnancyToggles(pt) && OPD.clueState(text, ["pregnant", "in pregnancy"]) === "yes");     // not "pregnancy": a pregnancy test can be negative
    found.forEach(({ id: pid, days, sites }) => {
      const p = data.presentations[pid];
      if (!p) return miss("presentation/" + pid);
      (p.ddx || []).forEach(x => {
        const d = data.ddx[x.id];
        if (!d) return miss("ddx/" + x.id);
        if (!OPD.fitsPatient(d.who, pt) || !OPD.fitsPatient(x.who, pt) || (d.toAge != null && pt && pt.ageY != null && pt.ageY > d.toAge)) return;     // toAge: a slipped hip belongs to the growing years
        if (x.pregnant && !carrying) return;
        if (!OPD.fitsAge(x, pt)) return;     // months: intussusception belongs to the first three years
        if ((x.notBeside || []).some(o => found.some(f => f.id === o))) return;     // a mixed card gives way to the complaint that has its parts
        let e = byId.get(x.id);
        if (!e) { e = { id: x.id, name: d.name, short: d.short || d.name, page: d.page || null, tag: x.tag || "", clues: [], listed: new Set(), add: 0, first: byId.size }; byId.set(x.id, e); }
        if (x.tag === NOT_TO_MISS) e.tag = x.tag;
        e.onlySaid = e.onlySaid !== false && !!x.onlySaid;     // out of sight until its own words are in the story, unless another complaint typed lists it plainly: rabies under a fever
        if (x.noSigns) e.noSigns = true;     // the words that open this complaint are signs elsewhere (a late period, for an ectopic pregnancy)
        if (x.onlyHere) e.onlyHere = true;     // a dead hip bone: alcohol does not bring it in for a sore toe; its own name typed does
        e.listed.add(pid);
        // the days count for a cause that belongs to the kind that is named, not for one that only a clue brings in
        const elsewhere = sites && sites.length && siteWeight(p, sites, x.id) == null;
        if (days != null && !elsewhere) (x.days || []).forEach(r => { if (inRange(r, days)) e.add += r.add; });
        // people: likelier, or less likely, in men up to 44; counts only what is known of the patient
        if (pt && !elsewhere) (x.people || []).forEach(r => { if ((r.fromM == null && r.toM == null || (pt.ageM != null && inRange({ from: r.fromM, to: r.toM }, pt.ageM))) && (!r.pregnant || carrying) && (!r.who || (!!pt.sex && OPD.fitsPatient(r.who, pt))) && ((r.from == null && r.to == null) || (pt.ageY != null && inRange(r, pt.ageY)))) e.add += r.add; });
        // beside: likelier, or less likely, when another complaint is there too (vertigo of the ear with a fever); sites: only for that kind; behind: once that one gave way to this one (a cold with a fever)
        if (!elsewhere) (x.beside || []).forEach(r => { if (r.with.some(o => found.some(f => (r.behind ? (f.also || []).includes(o) : f.id === o))) && (!r.sites || r.sites.some(s => (sites || []).includes(s)))) { e.add += r.add; if (r.behind) e.beside = true; } });
        // said: likelier, or less likely, for this complaint once one of its words is said (a krait far above the plains); unless: not once one of these is; sites: only for that kind
        (x.said || []).forEach(r => { if ((!r.sites || r.sites.some(s => (sites || []).includes(s))) && OPD.clueState(text, r.words) === "yes" && !(r.unless && OPD.clueState(text, r.unless) === "yes")) e.add += r.add; });
        (x.clues || []).forEach(c => { if (!e.clues.some(y => y.text === c.text)) e.clues.push(pregnant && c.pregnant ? { ...c, state: "yes", told: true } : clueWithState(c, days, text)); });
      });
      (p.approach || []).forEach(b => approach.push({ pres: pid, presTitle: p.title, title: b.title, points: b.points || [], sources: b.sources || [] }));
    });
    const pressed = id => OPD.urgentLines({ ddx: [{ id, score: 1 }] }, found, data, { text, pt, pregnant }).length > 0;
    const ddx = [...byId.values()].map(e => {
      const d = data.ddx[e.id];
      const placed = found.map(f => !!(f.sites && f.sites.length));
      const w = found.map((f, i) => {
        const here = placed[i] ? siteWeight(data.presentations[f.id], f.sites, e.id) : null;
        const part = f.hidden ? .5 : 1;     // a screen that only a danger opened: what was typed still leads the list
        if (here != null || (placed[i] && e.listed.has(f.id))) return part * (here || 0);
        return part * (d.weights && d.weights[f.id] != null ? d.weights[f.id] : e.listed.has(f.id) ? 2 : 0);
      });
      // "cough" typed as the complaint must not count again as the clue "cough or breathlessness"
      const lit = e.clues.filter(c => c.state === "yes" && (c.minDays != null || c.told || OPD.clueState(text, (c.keywords || []).filter(k => !own.has(OPD.normalise(k)))) === "yes"));
      const sign = !e.noSigns && OPD.clueState(text, d.signs) === "yes";
      const points = picked && picked.size ? (d.finds || []).reduce((a, [f, n]) => a + (picked.has(f) ? n : 0), 0) : 0, hit = points >= 2;
      const young = d.fromAge != null && pt && pt.ageY != null && pt.ageY < d.fromAge;
      const older = d.ageUp && pt && pt.ageY != null && pt.ageY >= d.ageUp.from && w.some(x => x > 0) ? d.ageUp.add : 0, out = ruledOut(d, text), against = !!d.against && OPD.clueState(text, d.against) === "yes";
      const score = w.reduce((a, b) => a + b, 0) + Math.min(3, lit.length) + Math.max(sign ? 3 : 0, Math.min(4, points)) + e.add + older - (young ? 2 : 0) - (out ? 2 : 0) - (against ? 2 : 0);
      return { ...e, score, least: Math.max(0, Math.min(...w)), lit: !out && (sign || hit || lit.length > 0), young: !!young, off: (e.onlySaid && !sign && !hit && !lit.length && !e.beside) || (placed.some(Boolean) && !w.some(x => x > 0) && (out || !(sign || hit || (lit.length && !e.onlyHere)))), out, fits: found.filter((f, i) => w[i] > 0).map(f => f.id) };
    }).map(e => (e.off && !e.out && pressed(e.id) ? { ...e, off: false, lit: true, score: Math.max(1, e.score) } : e))     // its urgent line holds: on the list, whatever site was named
      .filter(e => !e.off).sort((a, b) => b.score - a.score || b.least - a.least || a.first - b.first)
      .map(({ listed, add, first, least, off, onlyHere, onlySaid, beside, noSigns, out, ...d }) => (out ? { ...d, out } : d));
    // "ectopic pregnancy stays in the first four for lower abdominal pain in a woman of childbearing age"; when she is
    // pregnant, also while no site has been given (pinned with pregnant: only when she is; least: not below this score)
    if (pt && pt.sex === "f") found.forEach(f => ((data.presentations[f.id] || {}).pinned || []).forEach(x => {
      const i = ddx.findIndex(d => d.id === x.id);
      if (i >= x.top && !ddx[i].out && ddx[i].score >= (x.least ?? -99) && (!x.pregnant || pregnant) && (f.sites && f.sites.length ? f.sites.some(s => x.sites.includes(s)) : pregnant)) ddx.splice(x.top - 1, 0, ...ddx.splice(i, 1));
    }));
    return { ddx, approach, missing };
  };

  // the first 8, plus any "Don't miss" that something in the history points to; one or two left over are shown too
  OPD.splitDdx = ddx => {
    const keep = (d, i) => i < 8 || (d.tag === NOT_TO_MISS && (d.lit || (d.clues || []).some(c => c.state === "yes")));
    const more = ddx.filter((d, i) => !keep(d, i));
    return more.length > 2 ? { top: ddx.filter(keep), more } : { top: ddx, more: [] };
  };

  /* ---------- the approach card: a few words per row, for all the complaints together ---------- */
  const uniq = a => [...new Set(a.filter(Boolean))];
  // one from each list in turn, until there are n
  const inTurn = (lists, n) => {
    const out = [];
    for (let k = 0; out.length < n && lists.some(l => l.length > k); k++) lists.forEach(l => { if (l[k] != null && out.length < n && !out.includes(l[k])) out.push(l[k]); });
    return out;
  };

  const NEWLY = ["sudden", "suddenly", "since morning", "since yesterday", "since today", "since last night", "today", "yesterday", "now worse", "worse since", "worse now", "got worse", "increased since", "more since", "again since", "new weakness", "acutely"];
  // the urgent lines of the causes in the picture, the likeliest first: [{ d, line }]
  OPD.urgentLines = (A, complaints, data, ctx = {}) => {
    const found = (complaints || []).map(asFound).filter(f => data.presentations[f.id]), text = ctx.text || "", pt = ctx.pt || null, entry = d => data.ddx[d.id];
    const says = words => OPD.clueState(text, words) === "yes", sites = found.flatMap(f => f.sites || []);
    // act.words: any of them; act.all: one from every list, at one of act.sites, in a patient of the sex act.sex
    // act.settled: not when one of these is said and every complaint is 2 weeks old or more ("lives in Laya", breathless for a year)
    // act.only: and only with one of these complaints open, one of these words said, or (pregnant) in a woman marked pregnant
    const allowed = o => (o.complaints || []).some(id => found.some(f => f.id === id)) || (!!o.words && says(o.words)) || (!!o.pregnant && !!ctx.pregnant);
    // act.needs: when nothing but these complaints is open, one of that complaint's words too (a fit after a headache is meningitis only with a fever or a stiff neck)
    const lacks = n => !!n && found.every(f => n[f.id]) && !found.some(f => says(n[f.id]));
    // act.fromAge, act.toAge: only in a patient known to be of that age (an infection from sex in a girl of 16); act.toAgeM: the same in months (pus from the eyes of a newborn)
    const ofAge = a => (a.fromAge == null && a.toAge == null && a.toAgeM == null) || (!!pt && pt.ageY != null && (a.toAgeM == null || (pt.ageM != null && pt.ageM <= a.toAgeM)) && (a.fromAge == null || pt.ageY >= a.fromAge) && (a.toAge == null || pt.ageY <= a.toAge));
    // act.aged: only once this complaint is so many days old (an ulcer in the mouth of 3 weeks), as read from its own time and not from any "8 weeks" in the note
    // a woman, though the box for the sex is still empty
    const aWoman = () => OPD.showPregnancyToggles(pt) && says(["pregnant", "in pregnancy", "missed period", "missed periods", "late period", "period is late", "bleeding pv", "pv bleeding", "vaginal bleeding"]);
    // act.accident: only once an accident is told with a danger sign of the head ("any": also with a headache or dizziness only), see accidentIn
    // act.notIn: another line of the same cause is for these complaints; act.ticked: a woman ticked as pregnant counts as one said to be
    const told = (a, words) => says(words) || (!!a.ticked && !!ctx.pregnant && (words || []).includes("pregnant"));
    // act.under: the opposite: a sudden illness, no longer once this complaint is older than so many days ("left arm weak for 2 years"), unless the story has something new
    const old = a => !!a.under && found.some(f => a.under[f.id] != null && f.days != null && f.days > a.under[f.id]) && !says(NEWLY);
    const pressing = a => !old(a) && (!a.only || allowed(a.only)) && (!a.accident || found.some(f => f.accident === "danger" || (a.accident === "any" && f.accident === "mild"))) && !(a.notIn && found.some(f => a.notIn.includes(f.id))) && ofAge(a) && !lacks(a.needs) && !(a.aged && !found.some(f => a.aged[f.id] != null && f.days >= a.aged[f.id])) && !(a.unless && says(a.unless)) && !(a.settled && says(a.settled) && found.every(f => f.days != null && f.days >= 14)) && (told(a, a.words) || (!!a.all && a.all.every(x => told(a, x)) && (!a.sites || a.sites.some(s => (a.only && a.only.complaints ? found.filter(f => a.only.complaints.includes(f.id)).flatMap(f => f.sites || []) : sites).includes(s))) && (!a.sex || (!!pt && pt.sex === a.sex) || (a.sex === "f" && !(pt && pt.sex) && aWoman()))) || (!!a.accident && !a.all && !(a.words || []).length));
    // act.unless: not once one of these is said (drooling from pesticide is not epiglottitis); act.sameAs: the line of that cause (or of one of these) already says it
    // act.more: other urgent lines of the same cause, each with its own words; the first that is met is shown
    const lineOf = d => { const a = entry(d).act; return a && [a, ...(a.more || [])].find(pressing); };
    const lit = A.ddx.filter(d => d.score > 0 && !d.out).map(d => ({ d, line: lineOf(d) })).filter(u => u.line);
    return lit.filter(u => !lit.some(o => [].concat(u.line.sameAs || []).includes(o.d.id)));
  };

  OPD.buildBrief = (A, complaints, data, ctx = {}) => {
    const found = (complaints || []).map(asFound).filter(f => data.presentations[f.id]), text = ctx.text || "", pt = ctx.pt || null;
    const lead = A.ddx.slice(0, 6), entry = d => data.ddx[d.id];

    // something said or found makes this urgent: do it first. One more line is shown when a danger opened a screen of its own, so that it pushes nothing out
    const says = words => OPD.clueState(text, words) === "yes", sites = found.flatMap(f => f.sites || []), shown = OPD.urgentLines(A, found, data, ctx).slice(0, found.some(f => f.hidden) ? 4 : 3), urgent = shown.map(u => u.d), act = [...shown.map(u => u.line.text), ...OPD.always(text, data)];
    // calm: a reassuring line, left out once something urgent is suspected; unless: left out once one of these words is said
    const quiet = x => !(x.calm && urgent.length) && !(x.unless && says(x.unless));

    const course = found.filter(f => f.days != null).map(f => {
      const p = data.presentations[f.id], now = (p.course || []).filter(x => inRange(x, f.days) && quiet(x));
      const mine = now.filter(x => x.sites && x.sites.some(s => (f.sites || []).includes(s)) && OPD.fitsPatient(x.who, pt));
      const r = (!(pt && pt.sex) && mine.find(x => !x.who)) || mine[0] || now.find(x => !x.sites);     // sex not known: the line for both
      return r && `${p.title}, ${OPD.daysLabel(f.days)}: ${r.text}`;
    }).filter(Boolean);

    const firstCommon = A.ddx.findIndex(d => d.tag !== NOT_TO_MISS);
    // likelyFrom: [half, near], shares of the first cause's score: a weaker cause than half is not called likely, and one not to miss is, once it is that near (the vipers after a bite)
    const [half, near] = (found.map(f => data.presentations[f.id].likelyFrom).find(Boolean)) || [0, Infinity], best = A.ddx.length ? A.ddx[0].score : 0;
    const likely = A.ddx.filter((d, i) => (d.tag !== NOT_TO_MISS || i < firstCommon || d.score >= near * best) && d.score >= half * best).slice(0, 4).map(d => d.short);

    const dangers = new Map();
    found.forEach(f => (data.presentations[f.id].danger || []).forEach((x, i) => {
      if (x.minAgeY != null && pt && pt.ageY != null && pt.ageY < x.minAgeY) return;
      if (x.female && !OPD.showPregnancyToggles(pt)) return;
      if (!OPD.fitsPatient(x.who, pt)) return;
      if (x.minDays != null && f.days != null && f.days < x.minDays) return;
      if (x.words && !(x.female && ctx.pregnant) && OPD.clueState(text, x.words) !== "yes") return;
      const own = A.ddx.find(d => d.id === x.ddx), said = !!x.lit && ((x.female && ctx.pregnant) || OPD.clueState(text, x.lit) === "yes");
      if (x.ddx ? !own || own.score <= 0 || own.out : false) return;     // dengue after 3 weeks of fever; not at this site
      if (x.sites && (f.sites || []).length && !x.sites.some(s => f.sites.includes(s)) && !said && !(own && own.lit)) return;     // the spinal cord: not for burning urine alone
      if (x.atSite && !(f.sites || []).some(s => x.sites.includes(s))) return;     // a low placenta: only once she is said to be that far on
      const had = dangers.get(x.id);
      if (had) had.n++;
      else dangers.set(x.id, { text: x.text, n: 1, i, lit: !!x.words || said || !!(own && own.lit) });
    }));
    // something in the history points to it, then shared by the complaints, then each complaint's in turn
    const danger = [...dangers.values()].sort((a, b) => b.lit - a.lit || b.n - a.n || a.i - b.i).map(x => x.text);

    // what is still unanswered; two questions about the same thing (travel, for dengue and for malaria) are asked once
    const asked = [];
    const own = new Set(found.flatMap(f => phrasesOf(data.presentations[f.id])));
    const open = lead.map(d => d.clues.filter(c => c.state == null && !(c.keywords || []).some(k => own.has(OPD.normalise(k)))));
    for (let k = 0; asked.length < 6 && open.some(l => l.length > k); k++) open.forEach(l => {
      const c = l[k];
      if (!c || asked.length >= 6) return;
      const kws = c.keywords || [];
      const same = asked.some(a => { const n = kws.filter(x => (a.keywords || []).includes(x)).length; return a.text === c.text || (n > 0 && n * 2 >= Math.min(kws.length, (a.keywords || []).length)); });
      if (!same) asked.push(c);
    });

    const look = inTurn(lead.map(d => (entry(d).look || []).map(x => x.text)), 6);

    const here = id => { if (!OPD.fitsPatient(data.tests[id].who, pt)) return false; const s = OPD.testAvailability(data.tests[id], ctx.fac, ctx.size).status; return s === "yes" || s === "selected"; };
    const carrying = x => OPD.showPregnancyToggles(pt) && (ctx.pregnant || says(x.words));     // a line for pregnancy only
    // a line for some sites shows while none is named, unless it says named; a line with words waits until one of them is said
    const fits = (x, at) => OPD.fitsPatient(x.who, pt) && (!x.pregnant || carrying(x)) && (x.minAgeY == null || !pt || pt.ageY == null || pt.ageY >= x.minAgeY) && (x.maxAgeY == null || !pt || pt.ageY == null || pt.ageY <= x.maxAgeY) && (!x.sites || (at.length ? x.sites.some(s => at.includes(s)) : !x.named)) && !(x.notSites || []).some(s => at.includes(s)) && (!x.words || x.pregnant || says(x.words)) &&
      (!x.untested || (OPD.showPregnancyToggles(pt) && !ctx.pregnant && OPD.testResult(text, x.untested) == null));
    const known = id => !!(data.tests[id] || {}).known && says(data.tests[id].known);     // no HIV test for someone on HIV medicines
    const inTime = (x, days) => (x.from == null || (days != null && days >= x.from)) && (x.to == null || days == null || days <= x.to);
    const steps = found.flatMap(f => (data.presentations[f.id].do || []).filter(x => inTime(x, f.days) && quiet(x) && !known(x.test) && fits(x, f.sites || []) && !urgent.some(d => [].concat(x.notWith || []).includes(d.id)) && (!x.onlyWith || urgent.some(d => x.onlyWith.includes(d.id))) && !(x.notBeside || []).some(id => found.some(o => o.id === id))).map(x => ({ t: x.test && !here(x.test) ? x.away : x.text, lead: !!x.lead })));
    // tests worth naming: for the causes that are likely enough, or pointed to. needs: only once one of these words is said ("fever")
    // testsFrom: how likely a cause must be before its tests are named (no tests for an ordinary upset stomach); 1 where nothing is said
    const bar = Math.min(...found.map(f => ((data.presentations[f.id].testsFrom || []).find(r => inRange(r, f.days == null ? 0 : f.days)) || { score: 1 }).score));
    const calm = found.length && found.every(f => says(data.presentations[f.id].quietWhen));     // quietWhen: a visit for tablets only: the tests of the first cause, no others
    const wanted = OPD.splitDdx(A.ddx).top.slice(0, calm ? 1 : undefined).filter(d => d.score >= bar || (d.lit && !d.young)).flatMap(d => (entry(d).first || []).filter(x => data.tests[x.test] && here(x.test) && !(x.test === "pregnancy-test" && ctx.pregnant) && (!x.needs || says(x.needs)) && !known(x.test))
      .map(x => [data.tests[x.test].short, x.when])).filter(([t]) => ![...act, ...steps.map(x => x.t)].some(s => s.toLowerCase().includes(t.toLowerCase())));
    // each test once, with what it is for; no reason given when one of the causes needs none
    const tests = uniq(wanted.map(([t]) => t)).map(t => { const why = wanted.filter(x => x[0] === t).map(x => x[1]); return t + (why.every(Boolean) ? ` (${uniq(why).join("; ")})` : ""); }).slice(0, 7);

    // avoidOnly: a cause's line is for these complaints, or these sites, only
    const meant = o => !o || (!(o.notSites || []).some(s => sites.includes(s)) && !(o.notWith || []).some(id => urgent.some(d => d.id === id)) && ((o.complaints || []).some(id => found.some(f => f.id === id)) || (o.sites || []).some(s => sites.includes(s))));
    const avoid = uniq([...lead.map(d => (meant(entry(d).avoidOnly) ? entry(d).avoid : null)),
      ...found.flatMap(f => [].concat(data.presentations[f.id].avoid || []).filter(x => typeof x === "string" || (inTime(x, f.days) && quiet(x) && fits(x, f.sites || []))).map(x => x.text || x))]).slice(0, 4);
    return { course, likely, miss: danger.slice(0, 6), more: danger.slice(6), ask: asked.map(c => c.text), look, act, do: uniq([...steps.filter(x => x.lead).map(x => x.t), ...tests, ...steps.map(x => x.t)]).filter((t, i, all) => !all.some(o => o.startsWith(t + ",") || o.startsWith(t + " with "))), avoid };     // lead: before the tests (the ECG in chest pain)
  };

  /* ---------- examination: one row per system, in a fixed order ---------- */
  OPD.EXAM_SYSTEMS = [["general", "General"], ["cvs", "CVS"], ["resp", "Respiratory"], ["cns", "CNS"], ["abdomen", "Abdomen"], ["repro", "Genitals and pelvis"], ["msk", "Musculoskeletal"],
    ["skin", "Skin"], ["nodes", "Lymph nodes and neck"], ["ent", "Ears, nose and throat"], ["eyes", "Eyes"], ["head", "Head"]];

  // typed: lines already filled in stay, even when the complaint that asked for them is gone
  // dropExam: lines a complaint replaces with its own (for a rash, "Skin: no rash" would be wrong)
  // dropExamWhen: { lines, sites, words }: lines left out at one of these sites or once one of these words is said (no speculum late in pregnancy)
  // core lines (Macleod's parts of each system) always show; the others when a cause has a finding there or asks for them
  // each line has its finds: the abnormal findings of the causes on the list, near ones (of the causes shown first) before the others
  OPD.examPlan = (A, complaints, data, typed, pt = null, text = "") => {
    const found = (complaints || []).map(asFound), F = data.findings || {}, near = new Set(OPD.splitDdx(A.ddx).top.map(d => d.id));
    const want = new Set([...Object.keys(data.exam).filter(id => data.exam[id].core), ...(typed || [])]);
    const mine = d => ((data.ddx[d.id] || {}).finds || []).filter(([f]) => F[f] && OPD.fitsPatient(F[f].who, pt) && OPD.fitsAge(F[f], pt));
    A.ddx.forEach(d => { (data.ddx[d.id].exam || []).forEach(id => want.add(id)); mine(d).forEach(([f]) => want.add(F[f].line)); });
    found.forEach(f => ((data.presentations[f.id] || {}).extraExam || []).forEach(id => want.add(id)));
    const drop = ids => ids.forEach(id => { if (!(typed || []).includes(id)) want.delete(id); });
    found.forEach(f => drop((data.presentations[f.id] || {}).dropExam || []));
    found.forEach(f => { const w = (data.presentations[f.id] || {}).dropExamWhen; if (w && ((f.sites || []).some(s => w.sites.includes(s)) || OPD.clueState(text, w.words) === "yes")) drop(w.lines); });
    const byLine = {};
    A.ddx.forEach(d => mine(d).forEach(([f]) => {
      const l = (byLine[F[f].line] = byLine[F[f].line] || new Map()), miss = d.tag === NOT_TO_MISS;
      if (!l.has(f)) l.set(f, { id: f, text: upper1(F[f].text), names: [], miss: false, near: false });
      const x = l.get(f);
      x.names.push(d.short); x.miss = x.miss || miss; x.near = x.near || near.has(d.id);
    }));
    return OPD.EXAM_SYSTEMS.map(([sys, label]) => {
      const lines = Object.keys(data.exam).filter(id => want.has(id) && data.exam[id].system === sys && ((OPD.fitsPatient(data.exam[id].who, pt) && OPD.fitsAge(data.exam[id], pt)) || (typed || []).includes(id)))
        .sort((a, b) => !!data.exam[b].core - !!data.exam[a].core || data.exam[a].order - data.exam[b].order)
        .map(id => { const x = data.exam[id], f = [...(byLine[id] || new Map()).values()]; return { id, label: x.label, note: x.note || x.label, normal: x.normal || "", placeholder: x.placeholder || "", core: !!x.core, finds: [...f.filter(y => y.near), ...f.filter(y => !y.near)] }; });
      const look = [];
      A.ddx.filter(d => !data.ddx[d.id].finds).forEach(d => (data.ddx[d.id].look || []).filter(x => x.sys === sys).forEach(x => {
        const had = look.find(y => y.text === x.text);
        if (had) had.names.push(d.short); else look.push({ text: x.text, names: [d.short] });
      }));
      const ids = new Set(lines.map(l => l.id)), names = A.ddx.filter(d => mine(d).some(([f]) => ids.has(F[f].line)) || look.some(x => x.names.includes(d.short)));
      return { id: sys, label, hint: [...names.filter(d => near.has(d.id)), ...names.filter(d => !near.has(d.id))].map(d => d.short), look, lines };
    }).filter(x => x.lines.length);
  };

  // causes that a normal examination does not rule out, with the next step
  // medicines ticked for a patient of another age group: they leave the note, and the note says why
  OPD.otherAge = (consult, all, data) => Object.keys(consult.rx || {}).filter(k => consult.rx[k]).flatMap(k => {
    const m = /^(.+):([cb]?)(\d+)$/.exec(k);
    if (!m) return [];
    const from = m[2] === "c" ? all.childDdx : m[2] === "b" ? all.infantDdx : all.ddx, o = (((from || {})[m[1]] || {}).treatment || [])[m[3]], now = ((data.ddx[m[1]] || {}).treatment || [])[m[3]];
    if (!o || (now && (now.mark || "") === m[2])) return [];
    return [{ key: k, short: "", formulation: o.formulation, dose: "", off: true, why: m[2] ? "A child's dose: this patient is of another age" : "Adult doses only: this patient is a child" }];
  });

  OPD.oftenNormal = (A, data) => OPD.splitDdx(A.ddx).top.filter(d => (data.ddx[d.id] || {}).often).map(d => ({ short: d.short, text: data.ddx[d.id].often, miss: d.tag === NOT_TO_MISS }));

  /* ---------- investigations: one row per test, those done here first ---------- */
  const TEST_ORDER = ["yes", "selected", "unknown", "no"];
  // ticked: tests already ordered stay, even when the differential that asked for them is gone
  OPD.testRows = (ddx, data, fac, size, ticked, pt = null) => {
    const rows = new Map();
    (ddx || []).forEach(d => (data.ddx[d.id].tests || []).forEach(t => {
      const test = data.tests[t.test];
      if (!test || !OPD.fitsPatient(test.who, pt)) return;     // no pregnancy test for a man
      if (!rows.has(t.test)) rows.set(t.test, { id: t.test, test, names: [], avail: OPD.testAvailability(test, fac, size) });
      const r = rows.get(t.test);
      if (!r.names.includes(d.short)) r.names.push(d.short);
    }));
    (ticked || []).filter(id => data.tests[id] && !rows.has(id)).forEach(id => rows.set(id, { id, test: data.tests[id], names: [], avail: OPD.testAvailability(data.tests[id], fac, size) }));
    return [...rows.values()].sort((a, b) => TEST_ORDER.indexOf(a.avail.status) - TEST_ORDER.indexOf(b.avail.status));
  };

  /* ---------- the one note ----------
     The note is made of blocks {k, s: section, g: group, name, head, t: text, items?}. A blank line separates the
     groups (history, examination, plan). Nothing typed, nothing written. A block that does not fit this patient (a
     medicine that is not suitable, the menstrual history of a man) is there but off: it is not written. */
  OPD.VITALS = [["T", "°C"], ["P", "/min"], ["BP", "mmHg"], ["RR", "/min"], ["SpO2", "%"], ["CRT", ""]];
  OPD.vitalLabel = k => (k === "SpO2" ? "SpO₂" : k);

  /* The wheel of a vital sign stands at the normal value and turns through the others, the highest on top. For a child the normal value is
     the middle of the range for the age in AHA PALS 2020 (awake); capillary refill is under 2 s, under 3 s in the first two months.
     Nothing is filled in by itself: a vital sign is a measurement. */
  const KID_NORMAL = [[1, "140", "74/44", "40"], [12, "130", "90/50", "36"], [36, "120", "96/54", "28"], [72, "100", "100/60", "24"], [120, "90", "106/66", "20"], [156, "90", "110/70", "20"]];   // under so many months: P, BP, RR
  const AT = { P: 1, BP: 2, RR: 3 };
  OPD.vitalNormal = (k, pt, band) => {
    if (k === "T") return "37.0";
    if (k === "SpO2") return "98";
    if (k === "CRT") return band === "infant" ? "<3 s" : "<2 s";
    if (!band || band === "adult") return ["", "80", "120/80", "16"][AT[k]];
    const row = pt && pt.ageM != null && KID_NORMAL.find(r => pt.ageM < r[0]);
    return row ? row[AT[k]] : "";      // a child of unknown age has no one normal value
  };
  // where the wheel stands at first
  OPD.vitalAnchor = (k, pt, band) => OPD.vitalNormal(k, pt, band) || ["", "100", "100/60", "24"][AT[k]];
  const steps = (from, to, step, dp = 0) => Array.from({ length: Math.round((to - from) / step) + 1 }, (_, i) => (from + i * step).toFixed(dp));
  const RANGE = { T: [32, 42.9, 0.1, 1], P: [30, 238, 2], RR: [5, 99, 1], SpO2: [51, 100, 1] }, BP_RANGE = [[50, 248, 2], [20, 148, 2]], rowsMade = {};
  // part: 0, or 1 for the lower figure of the blood pressure; own: a figure typed between two steps (a pulse of 87) gets its own place
  OPD.vitalRows = (k, part, band, own) => {
    if (k === "CRT") return [">5 s", "5 s", "4 s", "3 s", ...(band === "infant" ? ["<3 s"] : ["2 s", "<2 s"])];
    const id = k + part, rows = rowsMade[id] || (rowsMade[id] = steps(...(k === "BP" ? BP_RANGE[part] : RANGE[k])).reverse());
    if (!own || rows.includes(own)) return rows;
    const at = rows.findIndex(r => +r < +own);
    return [...rows.slice(0, at), own, ...rows.slice(at)];
  };
  // the figures in the box, "" where there is none; null when what was typed is not a figure of the wheel ("88 regular")
  OPD.vitalParts = (k, text, band) => {
    const t = String(text || "").trim(), inside = (v, r) => +v >= r[0] && +v <= r[1];
    if (k === "BP") { const m = /^(\d{2,3})?\s*(?:\/\s*(\d{2,3})?)?$/.exec(t); return m && [m[1], m[2]].every((v, i) => !v || inside(v, BP_RANGE[i])) ? [m[1] || "", m[2] || ""] : null; }
    if (!t) return [""];
    if (k === "CRT") return OPD.vitalRows(k, 0, band).includes(t) ? [t] : null;
    return (k === "T" ? /^\d\d(\.\d)?$/ : /^\d{1,3}$/).test(t) && inside(t, RANGE[k]) ? [k === "T" ? (+t).toFixed(1) : String(+t)] : null;
  };
  // what stands in the box: the lower pressure is always under the upper one
  OPD.vitalText = (k, [a, b]) => (k !== "BP" ? a : a ? a + "/" + (b && +b < +a ? b : "") : b ? "/" + b : "");
  // only one figure of the blood pressure is in: say which
  const halfBp = v => { const m = /^(\d+)\/$|^\/(\d+)$/.exec(v); return m && (m[1] ? m[1] + " mmHg systolic" : m[2] + " mmHg diastolic"); };
  const withUnit = (v, u) => (!u ? v : /^[a-z°]/i.test(u) ? v + " " + u : v + u);
  const clean = v => String(v || "").replace(/[ \t]+$/gm, "").replace(/\n{2,}/g, "\n").trim();
  // "Oral rehydration salts powder ... 1L: containing (Glucose: 75 mEq; ...) sachet": the note needs the name only
  OPD.shortFormulation = f => String(f).replace(/:\s*containing\b.*$/i, "").replace(/\s+SUMMARY Vital\b.*$/, "");     // the second: a table heading of the printed NEML caught in a name

  // view: {cc: [line], exam: [{id, label}], ddx: [{id, short}], tests: {id: test}, rx: [{key, short, formulation, dose, off?, why?}]}
  OPD.noteBlocks = (consult, pt, view) => {
    const out = [], put = (k, s, g, name, t, more) => { if (t) out.push({ k, s, g, name, t, ...more }); };
    const list = (k, g, name, label, items) => { const v = Object.values(items); put(k, k === "vitals" ? "oe" : k, g, name, v.length ? label + " " + v.join(", ") : "", { items, ...(k === "vitals" ? { head: "O/E:" } : {}) }); };
    put("pt", "hx", "hx", "patient", OPD.patientLine(pt, consult));
    const cc = view.cc || [clean(consult.cc).split("\n").map(x => x.trim()).filter(Boolean).join("; ")].filter(Boolean);     // the most recent first: OPD.complaintLines
    if (cc.length) put("cc", "hx", "hx", "complaints", "C/O:" + (cc.length > 1 ? cc.map(x => "\n- " + x).join("") : " " + cc[0]));
    OPD.HISTORY_FIELDS.forEach(([k, , label]) => {
      const v = clean(consult[k]);
      if (v) put(k, "hx", "hx", label, label + ": " + v, k === "obs" && !OPD.showPregnancyToggles(pt) ? { off: true } : {});
    });
    const vit = {}, dx = {}, ix = {};
    OPD.VITALS.forEach(([k, u]) => { const v = clean((consult.vitals || {})[k]); if (v) vit[k] = OPD.vitalLabel(k) + " " + (k === "BP" && halfBp(v) || withUnit(v, u)); });
    list("vitals", "oe", "vitals", "Vitals:", vit);
    (view.exam || []).forEach(l => { const v = clean((consult.exam || {})[l.id]); if (v) put("exam:" + l.id, "oe", "oe", l.note || l.label, (l.note || l.label) + ": " + v, { head: "O/E:" }); });
    Object.keys(consult.dx || {}).forEach(id => { const d = (view.ddx || []).find(x => x.id === id); if (d && consult.dx[id]) dx[id] = d.short; });
    list("dx", "plan", "differentials", "DDx:", dx);
    Object.keys(consult.ix || {}).forEach(id => { const t = (view.tests || {})[id]; if (t && consult.ix[id]) ix[id] = t.short || t.name; });
    list("ix", "plan", "investigations", "Ix:", ix);
    // one line per medicine, even when it is ticked under two differentials; two different doses are both named
    const meds = new Map();
    Object.keys(consult.rx || {}).filter(k => consult.rx[k]).forEach(k => {
      const x = (view.rx || []).find(y => y.key === k);
      if (x) meds.set(x.formulation, [...(meds.get(x.formulation) || []), x]);
    });
    meds.forEach((all, formulation) => {
      const name = OPD.shortFormulation(formulation), on = all.filter(x => !x.off), doses = [...new Set((on.length ? on : all).map(x => x.dose))];
      const said = doses.length === 1 ? doses[0] : doses.map(d => `${d} (${on.filter(x => x.dose === d).map(x => x.short).filter(Boolean).join(", ")})`).join("; ");
      put("rx:" + formulation, "rx", "plan", name, `- ${name}: ${said}`, { head: "Rx:", of: on.map(x => x.key), ...(on.length ? {} : { off: true, why: all[0].why || "" }) });
    });
    return out;
  };

  OPD.noteText = blocks => {
    const out = [];
    let last = null;
    (blocks || []).filter(b => !b.off).forEach(b => {
      if (last && last.g !== b.g) out.push("");
      if (b.head && !(last && last.s === b.s)) out.push(b.head);
      out.push(b.t);
      last = b;
    });
    return out.join("\n");
  };

  // the doctor's own headings for the same line
  const ALIAS = { cc: /^(?:c\/?o|cc|chief complaints?|presenting(?: with| complaints?)?|complain(?:s|ts?|ing)(?: of)?)\b[\s:]*/i,
    vitals: /^(?:vitals?|vs|v\/s)\b[\s:]*/i, dx: /^(?:d{0,2}x|d\/d|imp|impression|(?:provisional |working |differential )?diagnos[ie]s|differentials?|assessment)\b[\s:]*/i,
    ix: /^(?:ix|inv|investigations?|labs?|tests?)\b[\s:]*/i };
  const HEADS = { "O/E:": /^(?:o\/e|on examination|examination|exam)\s*:?\s*$/i, "Rx:": /^(?:rx|treatment|tx|management|medicines?|plan)\s*:?\s*$/i };
  const MEDICINE_LINE = /\b(?:tabs?|caps?|inj|syp|syr|iv|im|po|mg|ml|gm?|bd|tds|tid|qid|qds|od|hs|sos|prn|stat)\b/i;
  OPD.NOTE_WORDS = { ALIAS, HEADS, MEDICINE_LINE };      // js/opd-note.js lays the note out by the same words
  const mentions = (l, name) => { const w = wordsOf(l), n = wordsOf(name); return n.length > 0 && w.some((x, i) => n.every((y, j) => w[i + j] === y)); };

  // lines that tell the history (a medicine or an illness named there is not an order), judged by their heading
  const HX_LINE = new RegExp("^(?:" + ["C/O", "PMHx?", "PSHx?", "HPI", "HOPI", "Allerg(?:y|ies)", "Drug (?:Hx|history)", "Menstrual/Obs Hx", "FHx?", "Social (?:Hx|history)", "Past (?:medical|surgical) history", "Family history"].join("|") + ")\\s*:", "i");
  const historyLines = (lines, blocks) => {
    const more = new Set((blocks || []).filter(b => b.g === "hx").flatMap(b => b.t.split("\n").slice(1)));
    return lines.map(l => HX_LINE.test(l) || more.has(l));
  };

  /* Bring the note from prev to next. A note nobody touched is written again. In a note changed by hand, only the
     parts that changed on the left are changed in it, line by line and tick by tick. Each line of the note is first
     given to the block it came from: the same words, then the same heading (or the doctor's own: "Imp:" for "DDx:"),
     then the most similar line in the same place. Where both sides changed the same words the hand edit stays; kept
     lists what was not followed. A block that goes off remembers what became of its line (was): "out" (taken out
     here, so it can come back), "kept" (reworded by hand) or "gone" (deleted by hand). */
  OPD.mergeNote = (text, prev, next) => {
    const old = prev || [], now = next.map(b => ({ ...b })), P = new Map(old.map(b => [b.k, b])), X = new Map(now.map(b => [b.k, b]));
    text = String(text ?? "");
    if (text === OPD.noteText(old) && !old.some(b => b.off && b.was !== "out")) {
      const fresh = OPD.noteText(next), a = text.split("\n"), b = fresh.split("\n");
      let i = 0;
      while (i < b.length - 1 && a[i] === b[i]) i++;
      now.forEach(n => { if (n.off) n.was = "out"; });
      return { text: fresh, prev: now, kept: [], missed: false, line: i };
    }
    const L = text ? text.split("\n").map(t => ({ t })) : [];              // {t, k: the block it came from, same: untouched}
    const kept = new Set();
    let line = -1;
    const labelOf = b => { const m = /^(?:- .+?|[^:\n]+):(?=\s)/.exec(b.t); return b.k === "pt" || !m ? null : m[0]; };
    const labels = new Set([...old, ...now].flatMap(b => [labelOf(b), b.head]).filter(Boolean));
    const isHead = l => Object.values(HEADS).some(re => re.test(l));
    const isKnown = l => { const m = /^(?:- .+?|[^:]+):/.exec(l); return isHead(l) || (!!m && labels.has(m[0])); };

    /* ---- whose line is it ---- */
    const span = k => { const at = L.flatMap((x, i) => (x.k === k ? [i] : [])); return at.length ? { i: at[0], n: at[at.length - 1] - at[0] + 1, same: at.every(i => L[i].same) } : null; };
    const claim = (b, i, n, same) => { for (let j = i; j < i + n; j++) Object.assign(L[j], { k: b.k, same }); };
    const pickLine = (b, ok) => {                                          // the history comes first, the plan last
      const at = L.flatMap((x, i) => (!x.k && ok(x.t, i) ? [i] : []));
      return at.length ? (b.g === "hx" ? at[0] : at[at.length - 1]) : -1;
    };
    const claimSame = b => {
      const t = b.t.split("\n"), i = pickLine(b, (_, i) => t.every((x, j) => L[i + j] && !L[i + j].k && L[i + j].t === x));
      if (i >= 0) claim(b, i, t.length, true);
      return i >= 0;
    };
    const claimLabel = b => {
      const label = labelOf(b), re = ALIAS[b.k], want = b.t.split("\n").length;
      let i = -1;
      if (!label) i = b.k === "pt" && L.length && !L[0].k && !isKnown(L[0].t) && b.t.split(", ").some(x => L[0].t.includes(x)) ? 0 : -1;
      else {
        i = pickLine(b, t => t.startsWith(label));
        if (i < 0 && re) i = pickLine(b, t => re.test(t) && !isKnown(t));
      }
      if (i < 0) return false;
      let n = 1;
      while (n < want && L[i + n] && !L[i + n].k && L[i + n].t && !isKnown(L[i + n].t)) n++;
      claim(b, i, n, false);
      return true;
    };
    const bits = s => new Set(wordsOf(s).filter(x => x.length > 2 || /\d/.test(x)));
    const alike = (b, l) => {
      const a = bits(b.t.slice((labelOf(b) || "").length)), c = bits(l), n = [...a].filter(x => c.has(x)).length;
      if (b.items && Object.values(b.items).some(x => mentions(l, x))) return 1;
      return a.size && c.size ? n / Math.min(a.size, c.size) : 0;
    };
    const claimPlace = (b, at) => {
      const end = list => { for (const x of list) { const s = span(x.k); if (s) return s; } return null; };
      const a = end(old.slice(0, at).reverse()), z = end(old.slice(at + 1));
      let best = -1, top = 0;
      for (let i = a ? a.i + a.n : 0; i < (z ? z.i : L.length); i++) {
        if (L[i].k || !L[i].t || isKnown(L[i].t)) continue;
        const s = b.s === "rx" ? alike(b, L[i].t) + (MEDICINE_LINE.test(L[i].t) ? 0.5 : 0) : alike(b, L[i].t);
        if (s >= 0.5 && s > top) { best = i; top = s; }
      }
      if (best >= 0) claim(b, best, 1, false);
    };
    const written = old.filter(b => !b.off), left = () => written.filter(b => !span(b.k));
    written.forEach(claimSame);
    left().forEach(claimLabel);
    left().forEach(b => claimPlace(b, old.indexOf(b)));

    /* ---- changes ---- */
    const cut = (i, n, b) => {
      L.splice(i, n);
      const at = j => (L[j] ? L[j].t : "");
      if (b.head && i > 0 && at(i - 1) === b.head && !at(i)) { L.splice(i - 1, 1); i--; }
      if (i < L.length && !at(i) && (i === 0 || !at(i - 1))) L.splice(i, 1);
      while (L.length && !at(L.length - 1) && i >= L.length - 1) L.pop();
      line = Math.min(i, L.length - 1);
    };

    const insert = b => {
      const own = b.t.split("\n").map(t => ({ t, k: b.k, same: true })), at = now.findIndex(x => x.k === b.k), blank = () => ({ t: "" });
      const near = (list, ok) => { for (const x of list) if (ok(x)) { const f = span(x.k); if (f) return { ...f, b: x }; } return null; };
      const before = now.slice(0, at).reverse(), behind = now.slice(at + 1);
      const headAt = b.head ? L.findIndex(x => !x.k && HEADS[b.head].test(x.t)) : -1;
      const add = (i, rows) => { L.splice(i, 0, ...rows); line = i + rows.length - 1; };
      let f = near(before, x => x.s === b.s);
      if (f) return add(f.i + f.n, own);
      if (headAt >= 0) return add(headAt + 1, own);
      f = near(behind, x => x.s === b.s);
      if (f) return add(f.i, own);
      const rows = b.head ? [{ t: b.head }, ...own] : own;
      f = near(before, x => x.g === b.g);
      if (f) return add(f.i + f.n, rows);
      f = near(behind, x => x.g === b.g);
      if (f) { let h = f.i; while (h > 0 && !(f.b.head && HEADS[f.b.head].test(L[h].t))) h--; return add(f.b.head && HEADS[f.b.head].test(L[h].t) ? h : f.i, rows); }
      f = near(before, () => true);
      if (f) {
        let i = f.i + f.n;
        while (i < L.length && L[i].t) i++;
        return add(i, [blank(), ...rows]);
      }
      f = near(behind, () => true);
      if (f) { let i = f.i; while (i > 0 && L[i - 1].t) i--; add(i, [...rows, blank()]); line--; return; }
      return add(L.length, L.length && L[L.length - 1].t ? [blank(), ...rows] : rows);
    };

    // an item in its line, bounded by the commas (whole), or with something written after it (not whole)
    const itemAt = (l, item) => {
      for (let i = l.indexOf(item); i >= 0; i = l.indexOf(item, i + 1)) {
        const a = l.slice(0, i), z = l[i + item.length];
        if (/(^|[,:]\s*)$/.test(a) && (z === undefined || !/[\p{L}\p{N}]/u.test(z))) return { i, whole: z === undefined || z === "," };
      }
      return null;
    };
    const append = (l, item) => l.replace(/\s+$/, "") + (!l.trim() || /[:,]\s*$/.test(l) ? " " : ", ") + item;

    const mergeItems = (f, p, n) => {
      const b = p || n, was = (p && p.items) || {}, is = (n && n.items) || {}, row = L[f.i];
      let l = row.t;
      const start = (/^[^:,]{0,40}:/.exec(l) || (ALIAS[b.k] && ALIAS[b.k].exec(l)) || [""])[0].trim().length;    // the heading, the doctor's own too
      Object.keys(was).filter(k => !(k in is)).forEach(k => {
        const x = itemAt(l, was[k]);
        if (!x) { if (mentions(l, was[k])) kept.add(was[k]); return; }
        if (!x.whole) { kept.add(was[k]); return; }
        l = l.slice(0, x.i) + l.slice(x.i + was[k].length).replace(/^,\s*/, "");
        l = l.replace(/,\s*$/, "").replace(/\s+$/, "");
      });
      Object.keys(is).forEach(k => {
        if (was[k] === is[k] || itemAt(l, is[k])) return;
        const x = was[k] != null && itemAt(l, was[k]);
        if (x) { l = l.slice(0, x.i) + is[k] + l.slice(x.i + was[k].length); return; }
        const own = was[k] != null && was[k].split(" ")[0] + " ";         // "T 38.6 °C" changed by hand to "T 37 °C"
        if (own && itemAt(l, own.trim())) { n.held = true; kept.add(own.trim()); return; }
        l = append(l, is[k]);
      });
      if (!l.slice(start).trim()) return cut(f.i, 1, b);
      if (l !== row.t) { row.t = l; line = f.i; }
      if (n) row.same = l === n.t;
    };

    // the same change made to a line the doctor has edited, or null when it does not fit there
    const patch = (l, a, b) => {
      if (b.startsWith(a)) return l + b.slice(a.length);
      if (a.startsWith(b) && l.endsWith(a.slice(b.length))) return l.slice(0, l.length - (a.length - b.length));
      let i = 0, j = 0;
      while (i < a.length && i < b.length && a[i] === b[i]) i++;
      while (j < a.length - i && j < b.length - i && a[a.length - 1 - j] === b[b.length - 1 - j]) j++;
      const was = a.slice(i, a.length - j), is = b.slice(i, b.length - j);
      const pre = a.slice(Math.max(0, i - 12), i), post = a.slice(a.length - j, a.length - j + 12);
      const spot = pre + was + post, at = l.indexOf(spot);
      return at >= 0 && l.indexOf(spot, at + 1) < 0 ? l.slice(0, at) + pre + is + post + l.slice(at + spot.length) : null;
    };
    const rewrite = (f, t, b, same) => { L.splice(f.i, f.n, ...t.split("\n").map(x => ({ t: x, k: b.k, same }))); line = f.i; };

    old.forEach(p => {
      const n = X.get(p.k), f = p.off ? null : span(p.k);
      if (p.off) {
        if (n && n.off) n.was = p.was;
        else if (n && p.was === "kept") n.held = true;
        return;
      }
      if (n && n.off) {
        if (!f) n.was = "gone";
        else if (f.same) { cut(f.i, f.n, p); n.was = "out"; }
        else n.was = "kept";
        return;
      }
      if (n && n.t === p.t) { if (p.held) n.held = true; return; }
      if (!f) return;
      if (!n) {
        if (p.items) mergeItems(f, p, null);
        else if (f.same) cut(f.i, f.n, p);
        else kept.add(p.name);                                         // cleared on the left, edited by hand: keep it
        return;
      }
      if (f.same) return rewrite(f, n.t, n, true);
      if (p.items) return mergeItems(f, p, n);
      // a dose is never pieced together from two sources
      const got = p.held || p.s === "rx" ? null : patch(L.slice(f.i, f.i + f.n).map(x => x.t).join("\n"), p.t, n.t);
      if (got == null) { n.held = true; kept.add(n.name); }
      else rewrite(f, got, n, false);
    });

    now.forEach(n => {
      const p = P.get(n.k);
      if (n.off) { if (!p) n.was = "out"; return; }
      if (p && p.off) { if (p.was === "out") insert(n); return; }
      const more = n.of && p && n.of.some(k => !p.of.includes(k));     // ticked under another differential as well
      if (p && p.t === n.t && !more) return;                           // not changed: if it is gone, the doctor deleted it
      if (span(n.k)) return;                                           // done above
      if (p && n.s === "rx" && !more) return;                          // a new dose does not bring back a deleted medicine
      if (!p) {
        if (claimSame(n)) return;
        if (claimLabel(n)) {
          const f = span(n.k), row = L[f.i + f.n - 1];
          if (n.items) return mergeItems(f, null, n);
          row.t = append(row.t, n.t.slice(labelOf(n) ? labelOf(n).length + 1 : 0));
          line = f.i;
          return;
        }
      }
      if (!p || !n.items) return insert(n);
      const items = Object.entries(n.items).filter(([k, v]) => p.items[k] !== v).map(([, v]) => v);
      if (items.length) insert({ ...n, t: labelOf(n) + " " + items.join(", ") });
    });

    // taken off on the left, but the doctor's own lines still name it
    const hist = historyLines(L.map(x => x.t), old), free = L.filter((x, i) => !x.k && !hist[i]).map(x => x.t);
    const first = b => wordsOf(b.name)[0], drugs = new Set(now.filter(b => b.s === "rx" && !b.off).map(first));
    old.filter(b => !b.off).forEach(p => {
      const n = X.get(p.k);
      if (p.s === "rx" && !n && !drugs.has(first(p)) && free.some(l => mentions(l, first(p)))) kept.add(p.name);
      if (p.k === "dx") Object.keys(p.items).filter(k => !(n && k in n.items)).forEach(k => { if (free.some(l => mentions(l, p.items[k]))) kept.add(p.items[k]); });
    });

    text = L.map(x => x.t).join("\n");
    return { text, prev: now, kept: text === OPD.noteText(now) ? [] : [...kept], missed: kept.size > 0 && text !== OPD.noteText(now), line: Math.max(0, line) };
  };

  /* Medicines named in the note's own lines (not in the history) that do not suit this patient: [{name, why}].
     bad: [{name, words: [...], why}]. "doxy" counts for doxycycline; "avoid doxycycline" does not count. */
  const NOT_GIVEN = new Set(["avoid", "avoided", "stop", "stopped", "allergic", "allergy", "not", "no", "without", "withhold", "withheld", "contraindicated"]);
  OPD.noteWarnings = (text, blocks, bad) => {
    const lines = String(text || "").split("\n"), hist = historyLines(lines, blocks), out = new Map();
    const names = (bad || []).flatMap(b => b.words.map(x => ({ b, n: wordsOf(x) })));
    if (names.length) lines.forEach((l, i) => {
      if (hist[i]) return;
      l.split(/[.;]\s|,/).map(wordsOf).forEach(w => w.forEach((_, a) => {
        const at = n => n.length > 0 && n.every((y, j) => { const x = w[a + j]; return x != null && (x === y || x === y + "s" || slip(x, y) || (n.length === 1 && x.length >= 4 && y.length > 5 && y.startsWith(x))); });
        const hit = names.find(x => at(x.n));
        if (!hit || w.slice(Math.max(0, a - 4), a).some(x => NOT_GIVEN.has(x)) || w.slice(a + hit.n.length, a + hit.n.length + 2).some(x => NOT_GIVEN.has(x))) return;
        out.set(hit.b.name, { name: hit.b.name, why: hit.b.why });
      }));
    });
    return [...out.values()];
  };

  /* ---------- treatment options: safety filters, doses, stock ---------- */
  OPD.ROLES = ["first-line", "alternative", "severe", "avoid"];
  const RANK = { ok: 0, warn: 1, hide: 2 }, STATUS = ["ok", "warn", "hide"];
  const FORM_WORDS = new Set(["nasal", "oral", "topical", "eye", "ear", "injection", "inhaler"]);
  /* each part of a combination medicine ("ARTEMETHER + LUMEFANTRINE") on its own; bracketed text is a part too
     ("RIFAMPICIN(R) [4 FDC]" gives "rifampicin" and "4 fdc", "... (Co-trimoxazole)" gives "co-trimoxazole"), but not
     single letters or dosage-form words ("(E)", "(nasal)") */
  const drugParts = drug => String((drug && drug.n) || "").toLowerCase().replace(/[()[\]]/g, "+").split(/\s*(?:\+|\/|,|\band\b)\s*/)
    .map(x => x.trim()).filter(x => x.length >= 3 && !FORM_WORDS.has(x));
  const sentence = s => { const t = String(s || "").toLowerCase(); return t.charAt(0).toUpperCase() + t.slice(1); };

  OPD.safetyCheck = (option, drug, ctx, data) => {
    const reasons = [], info = [];
    let rank = 0;
    let why = "";                                                      // the first reason that rules it out
    const add = (action, text) => { rank = Math.max(rank, RANK[action] ?? 1); reasons.push(text); if (action === "hide" && !why) why = text; };
    const classes = option.classes || [], avoid = option.avoidIn || {};
    const al = String(ctx.allergy || "");
    if (ctx.child && !option.child) add("hide", "Adult doses only: this patient is a child");
    if (al.trim()) {
      const vocabulary = allergyVocabulary(data);
      // a medicine named as "no allergy to..." is never silently safe: it warns
      Object.values((data && data.allergyClasses) || {}).forEach(c => {
        const hit = classes.some(x => (c.hides || []).includes(x)), near = classes.some(x => (c.warns || []).includes(x));
        const st = hit || near ? OPD.allergyState(al, c.words, vocabulary) : null;
        if (!st) return;
        if (st === "no") add("warn", `Allergy box mentions ${c.label}: check`);
        else if (hit) add("hide", "Allergy: " + c.label);
        else add("warn", c.warnText || "Allergy: " + c.label);
      });
      drugParts(drug).forEach(part => {
        const st = OPD.allergyState(al, [part], vocabulary);
        if (st === "yes") add("hide", "Allergy: " + sentence(part));
        else if (st === "no") add("warn", `Allergy box mentions ${sentence(part)}: check`);
      });
    }
    if (ctx.pregnant && avoid.pregnancy) add(avoid.pregnancy.action, avoid.pregnancy.text);
    if (ctx.breastfeeding && avoid.breastfeeding) add(avoid.breastfeeding.action, avoid.breastfeeding.text);
    if (avoid.minAgeY != null && ctx.ageY != null && ctx.ageY < avoid.minAgeY) add("hide", `Not for patients under ${avoid.minAgeY} year${avoid.minAgeY === 1 ? "" : "s"}`);
    if (avoid.minAgeM != null && ctx.ageM != null && ctx.ageM < avoid.minAgeM) add("hide", `Not for children under ${avoid.minAgeM} months`);
    const renal = option.renal || [];
    if (renal.length) {
      if (ctx.crcl == null) info.push("Kidney function not entered: check whether the dose needs reducing.");
      else renal.forEach(r => { if (ctx.crcl < r.belowCrcl) add(r.action, r.text); });
    }
    return { status: STATUS[rank], reasons, info, ...(why && { why }) };
  };

  OPD.doseText = (option, pt) => {
    const d = option.dose || {}, t = d.text || "", c = d.calc;
    if (!c) return t;
    // bands: by kg ("½ tablet"), or by months of age (albendazole); a child outside every band gets the text alone
    if (c.bands || c.ageBands) {
      const v = pt ? (c.bands ? pt.wt : pt.ageM) : null, b = v == null ? null : (c.bands || c.ageBands).find(r => (r.from == null || v >= r.from) && (r.to == null || v < r.to));
      return v == null ? `${t} (enter the ${c.bands ? "weight" : "age"} to calculate)` : b ? `${t} (= ${b.text} for ${c.bands ? pt.wt + " kg" : pt.ageM < 24 ? pt.ageM + " months" : Math.floor(pt.ageM / 12) + " years"})` : t;
    }
    // byAge: another dose per kilo, or one fixed dose, at some ages (adenosine); noWeight: the table by age for when nobody has weighed the child (adrenaline)
    const ofAge = l => (pt && pt.ageM != null && l || []).find(r => (r.from == null || pt.ageM >= r.from) && (r.to == null || pt.ageM < r.to)), years = () => (pt.ageM < 24 ? pt.ageM + " months" : Math.floor(pt.ageM / 12) + " years");
    const aged = ofAge(c.byAge), table = ofAge(c.noWeight);
    if (aged && aged.text) return `${t} (= ${aged.text} for ${years()})`;
    if (!pt || pt.wt == null) return t + (table ? ` (no weight entered, so by age: ${table.text} for ${years()})` : " (set the patient's weight to calculate)");
    // fluids for the day by weight: 4 mL/kg an hour for the first 10 kg, 2 for the next 10, 1 for the rest
    if (c.hourly) return `${t} (= ${Math.min(100, Math.round(4 * Math.min(pt.wt, 10) + 2 * Math.min(Math.max(pt.wt - 10, 0), 10) + Math.max(pt.wt - 20, 0)))} mL an hour for ${pt.wt} kg)`;
    // two amounts: "first 300 mL, then 700 mL"
    if (c.parts) return `${t} (for ${pt.wt} kg: ${c.parts.map(x => `${x.say} ${Math.min(x.maxMg, +(Math.round(pt.wt * x.mgPerKg / (x.roundTo || 1)) * (x.roundTo || 1)).toFixed(2))} ${c.unit || "mg"}`).join(", ")})`;
    const raw = pt.wt * (c.under && (pt.wt < c.under.kg || c.under.incl && pt.wt === c.under.kg) ? c.under.mgPerKg : aged ? aged.mgPerKg : c.mgPerKg), unit = c.unit || "mg";     // under: a smaller dose for the smallest
    // a liquid whose label gives its strength, like RIG: 300 IU in each mL
    const mL = amt => { const v = amt / c.perMl, by = v < 1 ? 100 : 10; return c.perMl ? `, ${Math.round(v * by) / by} mL` : ""; };     // under 1 mL in hundredths: 0.25 mL shown as 0.3 is a fifth too much
    if (c.maxMg != null && c.maxFromKg != null && pt.wt >= c.maxFromKg) return `${t} (= ${c.maxMg} ${unit}${mL(c.maxMg)} per ${c.per} for ${pt.wt} kg)`;
    if (c.maxMg != null && raw > c.maxMg) return `${t} (= ${c.maxMg} ${unit}${mL(c.maxMg)} per ${c.per}: maximum)`;
    const step = c.roundTo || 1;
    let amt = Math.round(Math.round(raw / step) * step * 1000) / 1000;
    if (c.maxMg != null) amt = Math.min(amt, c.maxMg);
    return `${t} (= ${amt} ${unit}${mL(amt)} per ${c.per} for ${pt.wt} kg)`;
  };

  OPD.treatmentFor = (ddxIds, data, list, fac, ctx, pt) => {
    const groups = [], missing = [], formulary = OPD.formularyOf(list, data);
    const ord = r => { const i = OPD.ROLES.indexOf(r); return i < 0 ? 99 : i; };
    (ddxIds || []).forEach(id => {
      const d = data.ddx[id];
      if (!d) return;
      const options = [];
      (d.treatment || []).forEach((o, i) => {
        const hit = OPD.findFormulation(formulary, o.formulary, o.formulation);
        if (!hit) return missing.push(`${id}:${o.formulary}/${o.formulation}`);
        options.push({ key: `${id}:${o.mark || ""}${i}`, option: o, drug: hit.drug, f: hit.f, avail: OPD.drugAvailability(hit.f, fac),
          safety: OPD.safetyCheck(o, hit.drug, ctx, data), dose: OPD.doseText(o, pt), i });
      });
      options.sort((a, b) => ord(a.option.role) - ord(b.option.role) || a.i - b.i);
      const first = options.filter(o => o.option.role === "first-line");
      let verdict = "";
      if (first.length && !first.some(o => o.avail.here && o.safety.status !== "hide")) {
        verdict = first.some(o => o.avail.here) ? d.unsuitedVerdict || "The first-line medicine stocked here is not suitable for this patient."
          : d.noFirstLineVerdict || `No first-line medicine for this is stocked at ${fac}.`;
      } else if (!first.length) verdict = d.noFirstLineVerdict || "";       // no medicine leads: what to do instead
      groups.push({ ddx: id, name: d.name, options: options.map(({ i, ...o }) => o), verdict });
    });
    return { groups, missing };
  };
})();
