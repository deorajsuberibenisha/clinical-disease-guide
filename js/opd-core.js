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
      presentations[id] = x ? { ...none, ...base, ...without(x, ["siteDdx", "moreWords", "siteLabels", "noButton"]), synonyms: [...(x.title && x.title !== p.title ? [p.title] : []), ...(p.synonyms || []), ...(x.moreWords || [])] } : { ...none, ...base, unwritten: true };
      // a baby cannot point: the place is read when it is typed, but there are no buttons to ask for it
      // noButton: places a child is not asked about (on a contraceptive), still read when typed; siteLabels: a child's own words for a button ("button" or "button|words for the note")
      if (p.sites) presentations[id].sites = p.sites.map(s => {
        const mine = ((x && x.siteDdx) || {})[s.id] || [], hide = ((x && x.noButton) || []).includes(s.id), label = (((x && x.siteLabels) || {})[s.id] || "").split("|").filter(Boolean);
        return { ...s, ddx: mine, ...((band === "infant" || hide) && { buttons: [] }), ...(label.length && band === "child" && s.buttons && { label: label[0], buttons: s.buttons.map(b => ({ ...b, label: label[0], ...(label[1] && { text: label[1] }) })), ...(label[1] && { words: [...(s.words || []), label[1]] }) }) };
      });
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

  // the ways of writing no, with and history that the splitting into words would lose
  const tidy = s => String(s ?? "")
    // "Hb: 5", "SpO₂ is 82%", "BP = 80/50": the figure stays with its name
    .replace(/₂/g, "2").replace(/\b(hb|haemoglobin|hemoglobin|spo2|sats?|saturation|bp|rr|pr|hr|pulse|temp|rbs|grbs)\s*(?:[:=]|\b(?:is|of|at|only)\b)\s*(?=\d)/gi, "$1 ")
    .replace(/\?\s*(?=(?:snake|cobra|krait|viper|pit viper)\b)/gi, " ")                                             // "bite ?snake" is one thing
    .replace(/\b(?:k\/c\/o|c\/o|h\/o|s\/o|p\/w)\b/gi, " ").replace(/\bw\/o(?:ut)?\b/gi, " without ").replace(/\bw\/(?=\s|\p{L})/giu, " with ")
    .replace(/\(\s*[-–]\s*\)|[-–]\s*ve\b/gi, " absent ").replace(/\(\s*\+\s*\)|\+\s*ve\b/gi, " positive ")
    .replace(/\s[-–]\s*(?=[,;.\n]|$)/g, " absent ")                                                     // "cough -"
    .replace(/[:=]\s*(?=(?:absent|nil|no|none|negative|not\s+\p{L}+)\s*(?:[,;.\n]|$))/giu, " ");      // "Eschar: absent"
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
  const REAL_WORDS = new Set(["fewer", "fiver", "couch", "conch", "chilli", "chilly", "waist", "waists", "wrist", "wrists", "saying", "wheel", "wheels", "wheat", "wells", "wets", "scald", "scalds", "scalp", "scale", "loose", "lose", "louise", "hides", "bull", "bully", "vehicle", "tinel"]);
  const slip = (w, target) => target.length >= 5 && w.length >= 4 && !REAL_WORDS.has(w) && w[0] === target[0] && oneEdit(w, target);

  /* ---------- complaints: free text in, complaints with their duration out ---------- */
  // named as "not written yet" instead of being ignored, until each gets its own presentation file
  OPD.PLANNED = {};     // { "Title": ["words", ...] }; empty since the periods got their own file

  // these hold the name of a complaint but are not one
  const NOT_COMPLAINTS = ["snake like", "snake shaped", "like a snake", "snake phobia", "snake gourd",
    ...["fear of", "afraid of", "scared of", "scared by", "frightened of", "frightened by", "chased by", "phobia of", "dreams of", "saw", "killed"].flatMap(a => ["", "a ", "the "].flatMap(b => ["snake", "snakes", "cobra", "krait", "viper"].map(c => `${a} ${b}${c}`))),     // a snake that did not bite
    ...["difficulty breathing", "difficulty in breathing", "breathing difficulty", "unable to breathe", "cannot breathe", "trouble breathing"].flatMap(a => [`${a} through nose`, `${a} through the nose`, `${a} from nose`]),
    "fit for", "fit to", "fit and well", "medically fit", "physically fit", "not fit", "keep fit", "keeps fit", "rheumatic fever", "hay fever", "yellow fever", "cut injury", "burn injury", "rectal prolapse", "rectum prolapse", "prolapse rectum", "prolapse of rectum", "prolapse of the rectum", "prolapsed rectum", "prolapsed piles", "prolapse piles", "mitral valve prolapse", "collapsed lung", "collapse of lung", "lung collapse", "electrolyte imbalance", "hormonal imbalance",
    ...["throat", "eye", "eyes", "nose", "ear", "ears"].flatMap(a => [`itchy ${a}`, `itching ${a}`, `itch in the ${a}`, `itching in ${a}`, `itching in the ${a}`, `itching of ${a}`, `itching of the ${a}`, `${a} itching`, `${a} itchy`, `${a} itch`]),     // not of the skin
    "for long periods", "for longer periods", "for prolonged periods", "long periods of", "prolonged periods of", "for short periods",
    "no period pain", "no period pains", "no period problem", "no period problems", "no menstrual problem", "no menstrual problems", "no menstrual complaint", "no menstrual complaints",
    "nappy rash", "rash driving", "spots before the eyes", "spots in front of eyes", "spots in front of the eyes", "black spots in front of eyes", "dark spots in front of eyes", "black spots before the eyes",
    ...["dental", "tooth", "gum", "peritonsillar", "tonsillar", "liver", "lung", "brain", "psoas"].map(a => `${a} abscess`), "mouth sore", "mouth sores", "sore in mouth", "sores in mouth", "sore in the mouth", "sores in the mouth",
    ...["penicillin", "amoxicillin", "sulfa", "sulpha", "nsaid", "aspirin", "diclofenac", "ibuprofen", "ceftriaxone"].flatMap(a => [`${a} allergy`, `allergy to ${a}`, `allergic to ${a}`]),     // the allergy box, not a rash
    ...["measles", "chickenpox", "scabies"].flatMap(a => [`${a} contact`, `contact with ${a}`, `${a} vaccine`]),
    ...["pain back of", "pain in back of", "pain in the back of", "pain over back of", "pain over the back of", "pain on the back of", "pain at the back of"]     // "pain in the back of the neck" is not back pain
      .flatMap(a => ["neck", "head", "throat", "knee", "thigh", "leg", "calf", "hand", "arm", "ear"].flatMap(b => [`${a} ${b}`, `${a} the ${b}`]))];

  const NUMBER = { half: 0.5, a: 1, an: 1, one: 1, two: 2, three: 3, four: 4, five: 5, six: 6, seven: 7, eight: 8, nine: 9, ten: 10, twelve: 12, couple: 2, few: 3 };
  const UNIT = {};
  [[1 / 24, "h hr hrs hour hours"], [1, "d day days dayz dy dys night nights"], [7, "w wk wks week weeks"], [14, "fortnight fortnights"],
    [30, "m mo mth mths mnth mnths month months"], [365, "y yr yrs year years"]].forEach(([n, ws]) => ws.split(" ").forEach(w => { UNIT[w] = n; }));
  const OVER = new Set(["settled", "resolved", "subsided", "gone", "stopped"]);
  const RATE = new Set(["times", "twice", "once", "thrice", "per", "every", "each", "episodes"]);   // "3 times a day" is not a duration
  const numberOf = w => (/^\d/.test(w || "") ? parseFloat(w) : NUMBER[w] ?? null);

  // {days, len} when a duration starts at word i
  function durationAt(w, i) {
    const x = w[i], prev = w[i - 1], n = numberOf(x);
    if (n != null && !(NUMBER[x] && RATE.has(prev))) {
      let j = i + 1;
      if ((w[j] === "of" && x === "couple") || (w[j] === "a" && x === "half")) j++;
      if (UNIT[w[j]] === 365 && n > 30) return null;                   // "cough, 65 y": an age
      if (UNIT[w[j]]) return { days: n * UNIT[w[j]], len: j - i + 1 };
    }
    if ((x === "day" || x === "d") && /^\d/.test(w[i + 1] || "") && !UNIT[w[i + 2]]) return { days: parseFloat(w[i + 1]), len: 2 };
    if (x === "yesterday") return { days: 1, len: 1 };
    if (["today", "morning", "afternoon", "evening", "night"].includes(x) && ["since", "this", "last", "from"].includes(prev)) return { days: 1, len: 1 };
    if ((prev === "last" || prev === "past") && UNIT[x] && x.length > 3) return { days: UNIT[x], len: 1 };
    if (x === "fortnight") return { days: 14, len: 1 };
    return null;
  }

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
    /\b\d+\s*(?:d|days?|nights?|times)\s+(?:a|per|every|each|in\s+a)\s+(?:d|day|wk|week|month|year)\b/gi,
    /(?<=\b(?:stools?|motions?|episodes?|bouts?|vomits?|vomiting|diarrh?oea)\s+)(?:a|per|every|each|in\s+a)\s+(?:d|day|wk|week|month)\b/gi     // 5 loose stools a day
  ];
  const WORD_N = { one: 1, two: 2, three: 3, four: 4 };
  // "6 weeks amenorrhoea": the word stays with its own time, which is not how long the bleeding or the vomiting has lasted
  const AMEN = "(amenorrh?o?ea)", SPAN = "(\\d{1,3})\\s*(d|days?|w|wks?|weeks?|m|months?|y|yrs?|years?)";
  const NO_PERIODS = [[new RegExp(`\\b${SPAN}\\s*(?:of\\s+)?${AMEN}\\b`, "gi"), (m, n, u, a) => ` ${a} owndays ${n * UNIT[u.toLowerCase()]} `],
    [new RegExp(`\\b${AMEN}[\\s,:=-]*(?:of|for|x|since)?\\s*${SPAN}\\b`, "gi"), (m, a, n, u) => ` ${a} owndays ${n * UNIT[u.toLowerCase()]} `]];

  function sentencesOf(text) {
    return NOT_DURATIONS.reduce((t, re) => t.replace(re, " "), NO_PERIODS.reduce((t, [re, to]) => t.replace(re, to), tidy(text)))
      .replace(/\b(\d{1,3})[\s\/-]*([mf])\b/gi, (m, n, x) => ((/[MF]/.test(x) ? n >= 13 : n > 24) ? " " : m))                    // 45M, 30/F
      .toLowerCase()
      .replace(/\b(since|from|on)\s+\d{1,2}\s*\/\s*12\b(?!\s*\/)/g, "$1 ")                                             // since 18/12: a date
      .replace(/\b(\d+)(?:st|nd|rd|th)\s+day\b/g, "$1 days").replace(/\b\d+(?:st|nd|rd|th)\b/g, " ")                     // 5th day; 1st episode
      .replace(/\b1\s*\/\s*2\b(?!\s*\/)/g, " half ")
      .replace(/\b(\d+|one|two|three|four)\s+(?:and\s+)?(?:a\s+)?half\s+(?=(?:d|days?|w|wks?|weeks?|m|months?|y|years?)\b)/g, (m, n) => ` ${(WORD_N[n] || +n) + 0.5} `)
      .replace(/\bh\/a\b/g, " ha ").replace(/\bs\/t\b/g, " st ")
      .replace(/\d+(?:\.\d+)?\s*(?:-|–|\bto\b|\bor\b)\s*(?=\d)/g, "")                                  // 3-4 days: 4
      .replace(/(\d+)\s*\/\s*(7|52|12)(?![\d/])/g, (m, n, u) => ` ${n} ${{ 7: "days", 52: "weeks", 12: "months" }[u]} `)   // 5/7, 2/52, 3/12
      .replace(/(?<!\bse)[x×*]\s*(?=\d)/g, " ").replace(/(\d)(?=\p{L})/gu, "$1 ").replace(/(\p{L})(?=\d)/gu, "$1 ")                 // x5d
      .replace(/[+&]/g, " and ").replace(/\//g, " or ").replace(/:/g, " ")
      .split(/[;!?\n\r]+|\.(?!\d)|\bbut\b/)
      .map(s => s.split(",").map(p => p.match(/\d+(?:\.\d+)?|\p{L}+/gu) || []).filter(w => w.length)).filter(s => s.length);
  }

  /* names put together from short lists, for a complaint that can be in many places: "pain in" + "the left" + "knee",
     or "knee" + "pain". patterns: [{ before, at, after }] in the presentation file; the longest reading wins. */
  const longFirst = texts => (texts || []).map(wordsOf).filter(x => x.length).sort((a, b) => b.length - a.length);
  const SIDE_WORDS = new Set(["the", "his", "her", "my", "left", "right", "both", "lt", "rt", "l", "r", "b", "or", "bilateral", "one"]);
  const fitsAt = (w, i, x) => x.every((y, j) => w[i + j] === y || slip(w[i + j] || "", y));
  function builtAt(w, i, patterns) {
    let best = null;
    const take = (p, end) => { if (end - i > (best ? best.words.length : 0)) best = { id: p.id, title: p.title, status: "match", words: w.slice(i, end) }; };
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
    list.patterns = Object.entries(presentations || {}).flatMap(([id, p]) => (p.patterns || []).map(x => ({ id, title: p.title, ...Object.fromEntries(["before", "at", "after"].map(k => [k, longFirst(x[k])])) })));
    const written = new Set(Object.values(presentations || {}).map(p => p.title));
    Object.entries(planned || {}).filter(([t]) => !written.has(t)).forEach(([title, ps]) => ps.forEach(t => push(t, { title, status: "planned" })));
    NOT_COMPLAINTS.forEach(t => push(t, { status: "ignore" }));
    list.rules = new Map(Object.entries(presentations || {}).filter(([, p]) => p.notBefore || p.takes || p.takesFrom || p.aloneUnless || p.bare).map(([id, p]) => [id,
      { bare: p.bare && { said: p.bare.said, unless: new Set(p.bare.unless) }, notBefore: longFirst(p.notBefore), takes: new Set((p.takes || []).map(t => wordsOf(t).join(" "))), takesFrom: new Set(p.takesFrom || []), aloneUnless: p.aloneUnless && new Set(p.aloneUnless) }]));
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
     men: in a man its words with men.has in them are the complaint men.to, and its other words are not read
     bare: words that open it beside another complaint only once one of its said words is written ("bleeding" + "pregnant");
       on their own they open it in a woman (those in alone: in anyone); never once one of its unless words is written ("gums")
     ownDays: words with a time of their own ("no periods for 3 months"): it is not that of another complaint, nor of the
       rest of this one ("bleeding PV 2 days") when that is written too
     who: "f": not read in a man
     afterAge: words that open it only from an age, or once one of its said words is written, and the site they stand for ("bleeding PV" at 60); before it they are the complaint that has the same words, if any
     takes: words of another complaint that are part of this one when both are written ("white discharge with itching")
     takesFrom: whole complaints that are part of this one when both are written ("snake bite, vomiting"), unless they
       have lasted longer than it has, or longer than 2 weeks where it has no days ("knee pain for years, snake bite today") */
  OPD.parseComplaints = (text, presentations, planned = OPD.PLANNED, pt = null, more = "") => {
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
    sentencesOf(text).forEach(parts => {
      const mask = deniedMask(parts), ev = [];
      parts.forEach((w, pi) => {
        if (pi) ev.push({ t: "," });
        for (let i = 0; i < w.length;) {
          const p = phraseAt(w, i, list), q = p && meant(p);
          if (q) {
            const n = p.words.length;
            const over = OVER.has(w[["is", "was", "has", "now"].includes(w[i + n]) ? i + n + 1 : i + n]);
            const other = follows(p, w, i + n);     // then the last word is read again, for the complaint it does belong to: "bitten on [leg by a dog]"
            if (q.status !== "ignore" && !mask[pi][i] && !deniedAfter(w, i + n) && !other) ev.push({ t: "c", p: q, days: null, over });
            i += other && n > 1 ? n - 1 : n;
            continue;
          }
          if (w[i] === "owndays") { const e = ev[ev.length - 1]; if (e && e.t === "c" && e.p.own) { e.days = +w[i + 1]; e.fixed = true; } i += 2; continue; }
          const d = durationAt(w, i);
          if (d) { ev.push({ t: "d", days: d.days }); i += d.len; } else i++;
        }
      });
      let open = [], ahead = null, last = null;
      ev.forEach((e, k) => {
        if (e.t === "c") {
          if (e.over || e.fixed) return;                          // "fever settled, cough persisting 2 weeks"
          if (ahead != null) { e.days = ahead; e.fromAhead = true; if (e.p.own) ahead = null; } else open.push(e);
          last = e;
        } else if (e.t === ",") {
          if (ev.slice(k).some(x => x.t === "d")) ahead = null;   // "5 days fever, 2 days cough"
        } else if (last && last.p.own && ev[k - 1] === last && open.includes(last)) {
          last.days = e.days; open = open.filter(x => x !== last); ahead = null;     // "vomiting, no periods for 2 months"
        } else if (open.length) {
          const once = c => e.days > 14 && !!((list.rules.get(c.p.id) || {}).takesFrom || new Set()).size && open.some(o => o.p.id !== c.p.id);     // "snake bite, knee pain 2 years": not a bite of 2 years ago
          open.forEach(c => { if (!once(c)) c.days = e.days; });
          open = []; ahead = null;
        } else if (ev[k + 1] && ev[k + 1].t === "c") {
          if (e.days < 365) ahead = e.days;                       // "45 y male with fever": an age, not a duration
        } else if (last && last.fromAhead) last.days = e.days;
      });
      named.push(...ev.filter(e => e.t === "c"));
    });
    const ruleOf = (e, k) => (list.rules.get(e.p.id) || {})[k] || new Set(), since = id => named.filter(e => e.p.id === id).reduce((a, e) => (e.days == null ? a : Math.max(a ?? 0, e.days)), null);
    const takenBy = (p, days) => named.find(e => e.p.id !== p.id && (ruleOf(e, "takes").has(p.words.join(" ")) || (e.p.status === "match" && ruleOf(e, "takesFrom").has(p.id) && (days == null || days <= (since(e.p.id) ?? 14)))));
    const ownTime = new Set();     // the complaints whose days are so far those of an ownDays word
    named.forEach(({ p, days }) => {
      if (p.status === "planned") { if (!later.includes(p.title)) later.push(p.title); return; }
      const by = takenBy(p, days);
      if (by) { if (by.days == null) by.days = days; const f = found.find(x => x.id === by.p.id); if (f && f.days == null) f.days = days; return; }
      const had = found.find(f => f.id === p.id);
      if (!had) { found.push({ id: p.id, title: p.title, status: p.status, days, ...(p.site ? { site: p.site } : {}) }); if (p.own) ownTime.add(p.id); }
      else { if (p.site) had.site = p.site; if (ownTime.has(p.id) && !p.own) { had.days = days; ownTime.delete(p.id); } else if (had.days == null && (!p.own || ownTime.has(p.id))) had.days = days; if (p.status === "match" || had.status === "alone") had.status = p.status; }
    });
    const sure = found.filter(f => f.status !== "alone");
    return { found: sure.length ? sure : found.map(f => ({ ...f, status: "match" })), planned: later };
  };

  OPD.daysLabel = d => {
    if (d == null) return "";
    const say = (n, unit) => `${n} ${unit}${n === 1 ? "" : "s"}`;
    if (d < 1) return "under a day";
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
  const CARRYING = "(?:pregnan\\w*|preg|gestation\\w*|gravid\\w*|pog|ga)", HOW_FAR = `(\\d{1,2})(?:\\s*\\+\\s*\\d)?\\s*-?\\s*(${WEEKS})`;
  const WEEKS_ALONE = /(?<=(?:^|[,;.\n])\s*)(2\d|3\d|4[0-2])(?:\s*\+\s*\d)?\s*(wks?|weeks?)(?=\s*(?:[,;.\n]|$))/gi;     // "bleeding PV, 36 weeks": nobody counts a bleeding so
  const WEEKS_ON = [new RegExp(`\\b${HOW_FAR}\\s*(?:of\\s+)?${CARRYING}\\b`, "gi"), new RegExp(`\\b(?:${CARRYING}|g\\d\\s*p\\d\\w*)[\\s:=-]*(?:at|of|for|x)?\\s*${HOW_FAR}\\b`, "gi"), new RegExp(`\\b(?:bleed\\w*|spotting|pv)\\s+at\\s+${HOW_FAR}\\b(?!\\s*(?:after|post|of\\s+age))`, "gi"), WEEKS_ALONE];
  const weeksOn = s => [...new Set(WEEKS_ON.flatMap(re => [...s.matchAll(re)]).map(m => (m[1] * (/^m/i.test(m[2]) ? 4.35 : 1) >= 20 ? "laterpregnancy" : "earlypregnancy")))];
  const clausesOf = text => {
    const s = String(text ?? "");
    for (const e of clauseCache) if (e[0] === s) return e[1];
    const cl = [];
    tidy(s).split(/[.;:!?\n\r]+|\bbut\b/i).forEach(sentence => {
      const parts = sentence.split(",").map(wordsOf).filter(w => w.length);
      const mask = deniedMask(parts, true);
      parts.forEach((words, i) => cl.push({ words, denied: mask[i] }));
    });
    weeksOn(s).forEach(x => cl.push({ words: [x], denied: [false] }));
    clauseCache = [[s, cl], ...clauseCache.slice(0, 5)];
    return cl;
  };
  // "cold" beside "runny nose" in a list is the illness: not "cold hands", not "cold to touch"
  const COLD_PART = new Set("hand hands foot feet extremity extremities limb limbs leg legs arm arms finger fingers toe toes body skin to sweat sweats peripheries".split(" "));
  OPD.clueState = (text, keywords) => {
    const kws = (keywords || []).map(wordsOf).filter(k => k.length);
    if (!kws.length) return null;
    const illness = kws.some(k => k[0] === "runny" && k[1] === "nose");
    let sawNeg = false;
    for (const { words: w, denied } of clausesOf(text)) {
      for (const k of kws) {
        const last = k.length - 1;
        for (let i = 0; i + last < w.length; i++) {
          let hit = true;
          for (let j = 0; j <= last && hit; j++) {
            const x = w[i + j], y = k[j];
            hit = x === y || (j === last && (x === y + "s" || (x === y + "es" && /(?:s|x|z|ch|sh|o)$/.test(y))));     // rashes, but not "hives" for HIV
          }
          if (!hit || (illness && !last && k[0] === "cold" && COLD_PART.has(w[i + 1]))) continue;
          if (denied[i] === "maybe") continue;
          // "non" negates only the word right after it: "non-smoker" is negated, "non-blanching rash" is still a rash
          if (denied[i] || w[i - 1] === "non" || deniedAfter(w, i + last + 1)) sawNeg = true;
          else return "yes";
        }
      }
    }
    return sawNeg ? "no" : null;
  };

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
    const list = off ? siteList(p).filter(s => !off.has(s.words.join(" "))) : siteList(p), hits = new Set(), same = (x, y) => x === y || (y.length >= 8 && !!x && slip(x, y));
    const read = (text, inBox) => clausesOf(text).forEach(({ words: w, denied }) => {
      for (let i = 0; i < w.length;) {
        const at = startingWith(list, w[i], "=", s => same(w[i], s.words[0])).filter(s => (inBox || !s.box) && s.words.every((y, j) => same(w[i + j], y)));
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
  OPD.readComplaints = (cc, more, data, pt = null) => {
    const r = OPD.parseComplaints(cc, data.presentations, OPD.PLANNED, pt, more);
    r.found.forEach(f => { const p = data.presentations[f.id]; if (p.sites) f.sites = OPD.sitesOf(p, cc, more); if (f.site) { if (!f.sites.includes(f.site)) f.sites.push(f.site); delete f.site; }
      // those weeks are the pregnancy, not how long she has bled
      if (f.days != null && (p.sites || []).some(s => f.sites.includes(s.id) && (s.words || []).includes("laterpregnancy")) && [...String(cc || "").matchAll(WEEKS_ALONE)].some(m => m[1] * 7 === f.days)) f.days = null; });
    return r;
  };

  /* a tapped site goes right after the complaint it belongs to: "abdominal pain (right lower) x3d". When the complaint
     is misspelt, or the words around it would then be read differently, it goes at the end instead. */
  OPD.addSite = (cc, siteText, data, pt = null) => {
    const cur = String(cc || "").trimEnd(), was = OPD.readComplaints(cur, "", data, pt).found;
    const owns = f => ((data.presentations[f.id] || {}).sites || []).some(s => (s.buttons || []).some(b => b.text === siteText)), mine = was.find(f => owns(f) && !f.sites.length) || was.find(owns);
    if (!mine) return `${cur}, ${siteText}`;
    const good = t => { const now = OPD.readComplaints(t, "", data, pt).found;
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

  // what an examination line adds to the history: the ready-made normal words, and parts that say normal, are left out
  const NORMAL_WORDS = /\b(?:normal|nad|unremarkable|soft|supple|clear|non[- ]?tender|not tender)\b/i;
  // picked: the findings of that line, kept whatever their words ("soft abdomen in spite of severe pain")
  OPD.findingText = (value, normal, picked) => {
    const cut = t => String(t || "").split(/[,;.\n]+/).map(x => x.trim()).filter(Boolean), ready = new Set(cut(normal).map(OPD.normalise));
    return cut(value).filter(x => !ready.has(OPD.normalise(x)) && (!NORMAL_WORDS.test(x) || (picked && !!findingIn(x, picked)))).join(". ");
  };
  OPD.foundText = (exam, id, data) => OPD.findingText(exam[id], data.exam[id].normal, findingsOf(data)[id]);
  // what was written by hand: a picked finding counts by its points, for its own causes, and not once more by its words ("cold and sweating" is not a clue to malaria)
  OPD.ownWords = (exam, id, data) => OPD.findingText(cutBox(exam[id]).filter(x => !findingIn(x, findingsOf(data)[id])).join(", "), data.exam[id].normal);

  /* ---------- the boxes of the examination ----------
     A line's normal text is a list of short phrases; a finding names the phrases it contradicts (off). Picking a finding puts
     it first and takes those phrases out; picking it again puts them back. What is picked is read from the text itself, so
     a finding the doctor typed, or added to ("epigastric mass 4 cm"), counts too, and nothing else has to be saved. */
  const PROPER = /^(?:[A-Z][A-Z0-9]|[A-Z]\d|(?:Kernig|Brudzinski|Murphy|McBurney|Rovsing|Dix|Romberg|Babinski|Koplik|Bitot|Trousseau|Nikolsky|Kussmaul|Virchow|Phalen|Tinel|Lasegue|Janeway|Osler|Roth|Gottron|Cullen|Harrison|Straight)\b)/;
  const upper1 = t => t.charAt(0).toUpperCase() + t.slice(1), lower1 = t => (PROPER.test(t) ? t : t.charAt(0).toLowerCase() + t.slice(1));
  const cutBox = t => String(t || "").split(/[,;\n]+/).map(x => x.trim()).filter(Boolean);
  const findingsOf = once(data => { const m = {}; Object.entries(data.findings || {}).forEach(([id, f]) => (m[f.line] = m[f.line] || []).push({ id, ...f, n: OPD.normalise(f.text) })); Object.values(m).forEach(l => l.sort((a, b) => b.n.length - a.n.length)); return m; });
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
        // beside: likelier, or less likely, when another complaint is there too (vertigo of the ear with a fever); sites: only for that kind
        if (!elsewhere) (x.beside || []).forEach(r => { if (r.with.some(o => found.some(f => f.id === o)) && (!r.sites || r.sites.some(s => (sites || []).includes(s)))) e.add += r.add; });
        // said: likelier, or less likely, for this complaint once one of its words is said (a krait far above the plains); unless: not once one of these is
        (x.said || []).forEach(r => { if (OPD.clueState(text, r.words) === "yes" && !(r.unless && OPD.clueState(text, r.unless) === "yes")) e.add += r.add; });
        (x.clues || []).forEach(c => { if (!e.clues.some(y => y.text === c.text)) e.clues.push(pregnant && c.pregnant ? { ...c, state: "yes", told: true } : clueWithState(c, days, text)); });
      });
      (p.approach || []).forEach(b => approach.push({ pres: pid, presTitle: p.title, title: b.title, points: b.points || [], sources: b.sources || [] }));
    });
    const ddx = [...byId.values()].map(e => {
      const d = data.ddx[e.id];
      const placed = found.map(f => !!(f.sites && f.sites.length));
      const w = found.map((f, i) => {
        const here = placed[i] ? siteWeight(data.presentations[f.id], f.sites, e.id) : null;
        if (here != null || (placed[i] && e.listed.has(f.id))) return here || 0;
        return d.weights && d.weights[f.id] != null ? d.weights[f.id] : e.listed.has(f.id) ? 2 : 0;
      });
      // "cough" typed as the complaint must not count again as the clue "cough or breathlessness"
      const lit = e.clues.filter(c => c.state === "yes" && (c.minDays != null || c.told || OPD.clueState(text, (c.keywords || []).filter(k => !own.has(OPD.normalise(k)))) === "yes"));
      const sign = !e.noSigns && OPD.clueState(text, d.signs) === "yes";
      const points = picked && picked.size ? (d.finds || []).reduce((a, [f, n]) => a + (picked.has(f) ? n : 0), 0) : 0, hit = points >= 2;
      const young = d.fromAge != null && pt && pt.ageY != null && pt.ageY < d.fromAge;
      const older = d.ageUp && pt && pt.ageY != null && pt.ageY >= d.ageUp.from && w.some(x => x > 0) ? d.ageUp.add : 0, out = ruledOut(d, text), against = !!d.against && OPD.clueState(text, d.against) === "yes";
      const score = w.reduce((a, b) => a + b, 0) + Math.min(3, lit.length) + Math.max(sign ? 3 : 0, Math.min(4, points)) + e.add + older - (young ? 2 : 0) - (out ? 2 : 0) - (against ? 2 : 0);
      return { ...e, score, least: Math.max(0, Math.min(...w)), lit: !out && (sign || hit || lit.length > 0), young: !!young, off: (e.onlySaid && !sign && !hit && !lit.length) || (placed.some(Boolean) && !w.some(x => x > 0) && (out || !(sign || hit || (lit.length && !e.onlyHere)))), out, fits: found.filter((f, i) => w[i] > 0).map(f => f.id) };
    }).filter(e => !e.off).sort((a, b) => b.score - a.score || b.least - a.least || a.first - b.first)
      .map(({ listed, add, first, least, off, onlyHere, onlySaid, noSigns, out, ...d }) => (out ? { ...d, out } : d));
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

  OPD.buildBrief = (A, complaints, data, ctx = {}) => {
    const found = (complaints || []).map(asFound).filter(f => data.presentations[f.id]), text = ctx.text || "", pt = ctx.pt || null;
    const lead = A.ddx.slice(0, 6), entry = d => data.ddx[d.id];

    // something said or found makes this urgent: do it first
    const says = words => OPD.clueState(text, words) === "yes", sites = found.flatMap(f => f.sites || []);
    // act.words: any of them; act.all: one from every list, at one of act.sites, in a patient of the sex act.sex
    // act.settled: not when one of these is said and every complaint is 2 weeks old or more ("lives in Laya", breathless for a year)
    // act.only: and only with one of these complaints open, one of these words said, or (pregnant) in a woman marked pregnant
    const allowed = o => (o.complaints || []).some(id => found.some(f => f.id === id)) || (!!o.words && says(o.words)) || (!!o.pregnant && !!ctx.pregnant);
    // act.needs: when nothing but these complaints is open, one of that complaint's words too (a fit after a headache is meningitis only with a fever or a stiff neck)
    const lacks = n => !!n && found.every(f => n[f.id]) && !found.some(f => says(n[f.id]));
    // act.fromAge, act.toAge: only in a patient known to be of that age (an infection from sex in a girl of 16)
    const ofAge = a => (a.fromAge == null && a.toAge == null) || (!!pt && pt.ageY != null && (a.fromAge == null || pt.ageY >= a.fromAge) && (a.toAge == null || pt.ageY <= a.toAge));
    // act.notIn: another line of the same cause is for these complaints; act.ticked: a woman ticked as pregnant counts as one said to be
    const told = (a, words) => says(words) || (!!a.ticked && !!ctx.pregnant && (words || []).includes("pregnant"));
    const pressing = a => (!a.only || allowed(a.only)) && !(a.notIn && found.some(f => a.notIn.includes(f.id))) && ofAge(a) && !lacks(a.needs) && !(a.unless && says(a.unless)) && !(a.settled && says(a.settled) && found.every(f => f.days != null && f.days >= 14)) && (told(a, a.words) || (!!a.all && a.all.every(x => told(a, x)) && (!a.sites || a.sites.some(s => sites.includes(s))) && (!a.sex || (!!pt && pt.sex === a.sex))));
    // act.unless: not once one of these is said (drooling from pesticide is not epiglottitis); act.sameAs: that cause's line already says it
    // act.more: other urgent lines of the same cause, each with its own words; the first that is met is shown
    const lineOf = d => { const a = entry(d).act; return a && [a, ...(a.more || [])].find(pressing); };
    const urgent = A.ddx.filter(d => d.score > 0 && !d.out && lineOf(d)).filter((d, i, all) => !all.some(o => o.id === lineOf(d).sameAs)).slice(0, 3), act = urgent.map(d => lineOf(d).text);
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
    const wanted = OPD.splitDdx(A.ddx).top.filter(d => d.score >= bar || (d.lit && !d.young)).flatMap(d => (entry(d).first || []).filter(x => data.tests[x.test] && here(x.test) && (!x.needs || says(x.needs)) && !known(x.test))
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
  const withUnit = (v, u) => (!u ? v : /^[a-z°]/i.test(u) ? v + " " + u : v + u);
  const clean = v => String(v || "").replace(/[ \t]+$/gm, "").replace(/\n{2,}/g, "\n").trim();
  // "Oral rehydration salts powder ... 1L: containing (Glucose: 75 mEq; ...) sachet": the note needs the name only
  OPD.shortFormulation = f => String(f).replace(/:\s*containing\b.*$/i, "").replace(/\s+SUMMARY Vital\b.*$/, "");     // the second: a table heading of the printed NEML caught in a name

  // view: {exam: [{id, label}], ddx: [{id, short}], tests: {id: test}, rx: [{key, short, formulation, dose, off?, why?}]}
  OPD.noteBlocks = (consult, pt, view) => {
    const out = [], put = (k, s, g, name, t, more) => { if (t) out.push({ k, s, g, name, t, ...more }); };
    const list = (k, g, name, label, items) => { const v = Object.values(items); put(k, k === "vitals" ? "oe" : k, g, name, v.length ? label + " " + v.join(", ") : "", { items, ...(k === "vitals" ? { head: "O/E:" } : {}) }); };
    put("pt", "hx", "hx", "patient", OPD.patientLine(pt, consult));
    const cc = clean(consult.cc).split("\n").map(x => x.trim()).filter(Boolean).join("; ");
    if (cc) put("cc", "hx", "hx", "complaints", "C/O: " + cc);
    OPD.HISTORY_FIELDS.forEach(([k, , label]) => {
      const v = clean(consult[k]);
      if (v) put(k, "hx", "hx", label, label + ": " + v, k === "obs" && !OPD.showPregnancyToggles(pt) ? { off: true } : {});
    });
    const vit = {}, dx = {}, ix = {};
    OPD.VITALS.forEach(([k, u]) => { const v = clean((consult.vitals || {})[k]); if (v) vit[k] = OPD.vitalLabel(k) + " " + withUnit(v, u); });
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
    const raw = pt.wt * (c.under && pt.wt < c.under.kg ? c.under.mgPerKg : aged ? aged.mgPerKg : c.mgPerKg), unit = c.unit || "mg";     // under: a smaller dose for the smallest
    // a liquid whose label gives its strength, like RIG: 300 IU in each mL
    const mL = amt => (c.perMl ? `, ${Math.round(amt / c.perMl * 10) / 10} mL` : "");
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
