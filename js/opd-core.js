/* Clinical Disease Guide — OPD consult: core logic (no page code, so it is unit-tested in tools/opd-tests.js).
   The screen is drawn by js/opd-ui.js; content lives in js/opd-data/*.js, one call per file:
     OPD_DATA.add("<category>", <strict JSON>);
   Categories: sources, tests, exam, allergyClasses, alerts, ddx, presentations (shapes: tools/opd-check.py).
   Everything stays on this device: OPD writes only localStorage "cdg-opd-consult" and "cdg-opd-facility". */
(() => {
  const OPD = (window.OPD = window.OPD || {});
  const CATS = ["sources", "tests", "exam", "allergyClasses", "alerts", "ddx", "presentations"];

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

  OPD.readPatient = store => {
    const p = getJSON(store, "cdg-patient");
    if (!p || typeof p !== "object") return null;
    PT_NUM.forEach(k => { if (k in p) { const n = parseFloat(p[k]); if (isFinite(n)) p[k] = n; else delete p[k]; } });
    const ageM = p.ay != null ? p.ay * 12 + (p.am || 0) : null;
    let crcl = null, crclSrc = null;
    if (p.crclM != null) { crcl = p.crclM; crclSrc = "measured"; }
    else if (window.FDBCalc) {
      const k = window.FDBCalc.kidney({ ...p, ageM });
      if (k && !k.err) { crcl = Math.round(k.value * 10) / 10; crclSrc = k.method; }
    }
    return { ageY: ageM == null ? null : Math.floor(ageM / 12), ageM, sex: p.sex || null, wt: p.wt ?? null, crcl, crclSrc };
  };

  const ageYOf = pt => (pt.ageM != null ? Math.floor(pt.ageM / 12) : pt.ageY ?? null);
  // shown unless the patient is known to be male or outside 10-55 years: an unset sex must not switch the pregnancy check off
  OPD.showPregnancyToggles = pt => {
    if (!pt) return true;
    if (pt.sex === "m") return false;
    const y = ageYOf(pt);
    return y == null || (y >= 10 && y <= 55);
  };
  OPD.isChild = pt => !!pt && pt.ageM != null && pt.ageM < 156;

  OPD.patientLine = (pt, consult) => {
    if (!pt) return "";
    const age = pt.ageM != null ? (pt.ageM < 24 ? pt.ageM + " mo" : Math.floor(pt.ageM / 12) + " y") : pt.ageY != null ? pt.ageY + " y" : "";
    const sex = pt.sex === "m" ? "M" : pt.sex === "f" ? "F" : "";
    const parts = [[age, sex].filter(Boolean).join(" "), pt.wt != null ? pt.wt + " kg" : ""];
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
    pregnant: false, breastfeeding: false, vitals: {}, exam: {}, dx: {}, ix: {}, rx: {}, note: { text: "", prev: [], missed: false }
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
    try { store.setItem(CONSULT_KEY, JSON.stringify({ v: 1, t: nowMs, c: consult })); } catch (e) {}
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
     stands in the 3 words before it, or when it belongs to a denied list ("no cough, rash or bleeding"). */
  OPD.normalise = s => String(s ?? "").toLowerCase().replace(/[^\p{L}\p{N}]+/gu, " ").trim();
  const wordsOf = s => OPD.normalise(s).split(" ").filter(Boolean);
  const NEG = new Set(["no", "not", "denies", "denied", "without", "nil", "never"]);
  const OR = new Set(["or", "nor"]), HAS = new Set(["has", "have", "having"]);
  // "no improvement in cough": the cough is still there
  const STILL = new Set(["improvement", "improving", "relief", "relieved", "change", "better", "response", "settling"]);

  function deniedIn(words) {
    let cover = 0;
    return words.map((w, i) => {
      if (NEG.has(w)) { cover = STILL.has(words[i + 1]) ? 0 : 3; return false; }
      if (HAS.has(w) && !NEG.has(words[i + 1])) { cover = 0; return false; }
      const denied = cover > 0;
      cover = denied && OR.has(w) ? 3 : cover - 1;
      return denied;
    });
  }
  // parts: the word lists of one sentence. Returns the same shape, true where the word is denied.
  function deniedMask(parts) {
    const mask = parts.map(deniedIn);
    const opensList = w => w.some((x, i) => NEG.has(x) && !STILL.has(w[i + 1]) && (x !== "not" || ["had", "have", "having", "any"].includes(w[i + 1])));
    parts.forEach((w, i) => {
      if (!opensList(w)) return;
      for (let j = i + 1; j < parts.length; j++) {
        if (parts[j].some(x => NEG.has(x) || HAS.has(x) || x === "with")) return;
        if (!parts[j].some(x => OR.has(x))) continue;
        for (let k = i + 1; k <= j; k++) mask[k] = mask[k].map(() => true);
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
  const REAL_WORDS = new Set(["fewer", "fiver", "couch", "conch", "chilli", "chilly"]);
  const slip = (w, target) => target.length >= 5 && w.length >= 4 && !REAL_WORDS.has(w) && w[0] === target[0] && oneEdit(w, target);

  /* ---------- complaints: free text in, complaints with their duration out ---------- */
  // named as "not written yet" instead of being ignored, until each gets its own presentation file
  OPD.PLANNED = {
    "Abdominal pain": ["abdominal pain", "stomach pain", "stomach ache", "stomachache", "belly pain", "tummy pain", "pain abdomen", "pain in abdomen", "pain in the abdomen", "abd pain", "abdo pain"],
    "Epigastric pain or dyspepsia": ["epigastric pain", "dyspepsia", "heartburn", "indigestion", "gastritis", "acidity"],
    "Diarrhoea or vomiting": ["diarrhoea", "diarrhea", "loose motion", "loose stool", "loose stools", "vomiting", "vomitting"],
    "Burning urine": ["dysuria", "burning urine", "burning urination", "burning micturition", "pain passing urine", "painful urination"],
    "Back pain": ["back pain", "backache", "back ache", "lbp"],
    "Joint pain": ["joint pain", "knee pain", "arthralgia"],
    "Chest pain": ["chest pain"],
    "Breathlessness": ["breathlessness", "breathless", "shortness of breath", "short of breath", "difficulty breathing", "difficulty in breathing", "sob", "dyspnoea", "dyspnea"],
    "Dizziness": ["dizziness", "dizzy", "giddiness", "giddy", "vertigo"],
    "Rash or itch": ["rash", "itch", "itching", "itchy", "pruritus"],
    "Vaginal discharge": ["vaginal discharge", "white discharge", "leucorrhoea", "leukorrhea"],
    "Snake bite": ["snake bite", "snakebite", "snake bitten", "bitten by a snake", "bitten by snake"]
  };

  const NUMBER = { a: 1, an: 1, one: 1, two: 2, three: 3, four: 4, five: 5, six: 6, seven: 7, eight: 8, nine: 9, ten: 10, twelve: 12, couple: 2, few: 3 };
  const UNIT = {};
  [[1 / 24, "h hr hrs hour hours"], [1, "d day days dy dys night nights"], [7, "w wk wks week weeks"], [14, "fortnight fortnights"],
    [30, "m mo mth mths mnth mnths month months"], [365, "y yr yrs year years"]].forEach(([n, ws]) => ws.split(" ").forEach(w => { UNIT[w] = n; }));
  const RATE = new Set(["times", "twice", "once", "thrice", "per", "every", "each", "episodes"]);   // "3 times a day" is not a duration
  const numberOf = w => (/^\d/.test(w || "") ? parseFloat(w) : NUMBER[w] ?? null);

  // {days, len} when a duration starts at word i
  function durationAt(w, i) {
    const x = w[i], prev = w[i - 1], n = numberOf(x);
    if (n != null && !(NUMBER[x] && RATE.has(prev))) {
      let j = i + 1;
      if (w[j] === "of" && x === "couple") j++;
      if (UNIT[w[j]]) return { days: n * UNIT[w[j]], len: j - i + 1 };
    }
    if ((x === "day" || x === "d") && /^\d/.test(w[i + 1] || "") && !UNIT[w[i + 2]]) return { days: parseFloat(w[i + 1]), len: 2 };
    if (x === "yesterday") return { days: 1, len: 1 };
    if (["today", "morning", "afternoon", "evening", "night"].includes(x) && ["since", "this", "last", "from"].includes(prev)) return { days: 1, len: 1 };
    if ((prev === "last" || prev === "past") && UNIT[x] && x.length > 3) return { days: UNIT[x], len: 1 };
    if (x === "fortnight") return { days: 14, len: 1 };
    return null;
  }

  function sentencesOf(text) {
    return String(text ?? "").toLowerCase()
      .replace(/\b(?:k\/c\/o|c\/o|h\/o|s\/o|p\/w)\b/g, " ").replace(/\bh\/a\b/g, " ha ").replace(/\bs\/t\b/g, " st ")
      .replace(/\(\s*-\s*\)|[-–]\s*ve\b/g, " absent ").replace(/\+\s*ve\b/g, " ")
      .replace(/\d+(?:\.\d+)?\s*(?:-|–|\bto\b|\bor\b)\s*(?=\d)/g, "")                                  // 3-4 days: 4
      .replace(/(\d+)\s*\/\s*(7|52|12)(?![\d/])/g, (m, n, u) => ` ${n} ${{ 7: "days", 52: "weeks", 12: "months" }[u]} `)   // 5/7, 2/52, 3/12
      .replace(/[x×*]\s*(?=\d)/g, " ").replace(/(\d)(?=\p{L})/gu, "$1 ").replace(/(\p{L})(?=\d)/gu, "$1 ")                 // x5d
      .replace(/[+&]/g, " and ").replace(/\//g, " or ").replace(/:/g, " ")
      .split(/[;!?\n\r]+|\.(?!\d)|\bbut\b/)
      .map(s => s.split(",").map(p => p.match(/\d+(?:\.\d+)?|\p{L}+/gu) || []).filter(w => w.length)).filter(s => s.length);
  }

  function phraseList(presentations, planned) {
    const list = [];
    const add = (text, entry) => { const words = wordsOf(text); if (words.length) list.push({ words, ...entry }); };
    Object.entries(presentations || {}).forEach(([id, p]) => {
      [p.title, ...(p.synonyms || []), ...(p.abbr || [])].forEach(t => add(t, { id, title: p.title, status: "match" }));
      const own = wordsOf(p.title);   // "fever with headache" names two complaints: it must not swallow the second
      (p.alsoCovers || []).filter(t => { const w = wordsOf(t); return !own.every(x => w.includes(x)); })
        .forEach(t => add(t, { id, title: p.title, status: "covered" }));
    });
    const written = new Set(Object.values(presentations || {}).map(p => p.title));
    Object.entries(planned || {}).filter(([t]) => !written.has(t)).forEach(([title, ps]) => ps.forEach(t => add(t, { title, status: "planned" })));
    return list.sort((a, b) => b.words.length - a.words.length);
  }

  function phraseAt(w, i, list) {
    const same = (x, y, last) => x === y || (last && y.length > 3 && (x === y + "s" || x === y + "es"));   // "has" is not two HAs
    const exact = list.find(p => p.words.every((y, j) => same(w[i + j], y, j === p.words.length - 1)));
    if (exact) return exact;
    return list.find(p => p.status === "match" && i + p.words.length <= w.length && p.words.every((y, j) => w[i + j] === y || slip(w[i + j], y))
      && (p.words.length === 1 || p.words.some((y, j) => w[i + j] === y))) || null;
  }

  /* {found: [{id, title, status, days}], planned: [title]} in the order written. A duration belongs to the complaints
     before it that have none yet ("fever and cough for 3 days"), or to those after it ("5 days fever, 2 days cough"). */
  OPD.parseComplaints = (text, presentations, planned = OPD.PLANNED) => {
    const list = phraseList(presentations, planned), found = [], later = [];
    sentencesOf(text).forEach(parts => {
      const mask = deniedMask(parts), ev = [];
      parts.forEach((w, pi) => {
        if (pi) ev.push({ t: "," });
        for (let i = 0; i < w.length;) {
          const p = phraseAt(w, i, list);
          if (p) {
            const n = p.words.length;
            if (!mask[pi][i] && w[i + n] !== "absent") ev.push({ t: "c", p, days: null });
            i += n;
            continue;
          }
          const d = durationAt(w, i);
          if (d) { ev.push({ t: "d", days: d.days }); i += d.len; } else i++;
        }
      });
      let open = [], ahead = null, last = null;
      ev.forEach((e, k) => {
        if (e.t === "c") {
          if (ahead != null) { e.days = ahead; e.fromAhead = true; } else open.push(e);
          last = e;
        } else if (e.t === ",") {
          if (ev.slice(k).some(x => x.t === "d")) ahead = null;   // "5 days fever, 2 days cough"
        } else if (open.length) {
          open.forEach(c => { c.days = e.days; });
          open = []; ahead = null;
        } else if (ev[k + 1] && ev[k + 1].t === "c") {
          if (e.days < 365) ahead = e.days;                       // "45 y male with fever": an age, not a duration
        } else if (last && last.fromAhead) last.days = e.days;
      });
      ev.filter(e => e.t === "c").forEach(({ p, days }) => {
        if (p.status === "planned") { if (!later.includes(p.title)) later.push(p.title); return; }
        const had = found.find(f => f.id === p.id);
        if (!had) found.push({ id: p.id, title: p.title, status: p.status, days });
        else { if (had.days == null) had.days = days; if (p.status === "match") had.status = "match"; }
      });
    });
    return { found, planned: later };
  };

  OPD.daysLabel = d => {
    if (d == null) return "";
    const say = (n, unit) => `${n} ${unit}${n === 1 ? "" : "s"}`;
    if (d < 1) return "under a day";
    if (d >= 365) return say(Math.round(d / 365), "year");
    if (d % 30 === 0) return say(d / 30, "month");
    return d >= 14 && (d > 30 || d % 7 === 0) ? say(Math.round(d / 7), "week") : say(Math.round(d), "day");
  };

  /* ---------- clues: "yes" when mentioned, "no" when only mentioned denied ("no rash"), null when not mentioned ---------- */
  // the same history is checked against every clue on each keystroke: split and normalise each text once
  let clauseCache = [];
  const clausesOf = text => {
    const s = String(text ?? "");
    for (const e of clauseCache) if (e[0] === s) return e[1];
    const cl = [];
    s.split(/[.;:!?\n\r]+|\bbut\b/i).forEach(sentence => {
      const parts = sentence.split(",").map(wordsOf).filter(w => w.length);
      const mask = deniedMask(parts);
      parts.forEach((words, i) => cl.push({ words, denied: mask[i] }));
    });
    clauseCache = [[s, cl], ...clauseCache.slice(0, 5)];
    return cl;
  };
  OPD.clueState = (text, keywords) => {
    const kws = (keywords || []).map(wordsOf).filter(k => k.length);
    if (!kws.length) return null;
    let sawNeg = false;
    for (const { words: w, denied } of clausesOf(text)) {
      for (const k of kws) {
        const last = k.length - 1;
        for (let i = 0; i + last < w.length; i++) {
          let hit = true;
          for (let j = 0; j <= last && hit; j++) {
            const x = w[i + j], y = k[j];
            hit = x === y || (j === last && (x === y + "s" || x === y + "es"));
          }
          if (!hit) continue;
          // "non" negates only the word right after it: "non-smoker" is negated, "non-blanching rash" is still a rash
          if (denied[i] || w[i - 1] === "non") sawNeg = true;
          else return "yes";
        }
      }
    }
    return sawNeg ? "no" : null;
  };

  OPD.contextAlerts = (consult, alerts) => Object.entries(alerts || {})
    .filter(([, a]) => OPD.clueState((a.fields || []).map(f => consult[f] || "").join("\n"), a.words) === "yes")
    .map(([id, a]) => ({ id, text: a.text, sources: a.sources || [] }));

  /* ---------- one picture from all the complaints: differentials ranked together ----------
     score = how well it explains each complaint (weights) + clues in the history and findings (up to 3)
     + 3 for a telling sign ("eschar") + what the number of days says. Ties go to the one that explains every
     complaint better, then to the order the complaint file lists them in (what is common in Bhutan first). */
  const NOT_TO_MISS = "Don't miss";
  const asFound = f => (typeof f === "string" ? { id: f, days: null } : f);
  const inRange = (r, days) => (r.from == null || days >= r.from) && (r.to == null || days <= r.to);
  const phrasesOf = p => [p.title, ...(p.synonyms || []), ...(p.abbr || [])].map(OPD.normalise);

  function clueWithState(c, days, text) {
    const kws = c.keywords || [];
    if (c.minDays == null || days == null) return { ...c, state: OPD.clueState(text, kws) };
    if (days >= c.minDays) return { ...c, state: "yes" };
    return { ...c, state: OPD.clueState(text, kws.filter(k => !/week|month/.test(k))) || "no" };
  }

  OPD.assemble = (complaints, data, text = "") => {
    const found = (complaints || []).map(asFound), byId = new Map(), missing = [], approach = [], own = new Set();
    const miss = m => { if (!missing.includes(m)) missing.push(m); };
    found.forEach(({ id }) => { const p = data.presentations[id]; if (p) phrasesOf(p).forEach(x => own.add(x)); });
    found.forEach(({ id: pid, days }) => {
      const p = data.presentations[pid];
      if (!p) return miss("presentation/" + pid);
      (p.ddx || []).forEach(x => {
        const d = data.ddx[x.id];
        if (!d) return miss("ddx/" + x.id);
        let e = byId.get(x.id);
        if (!e) { e = { id: x.id, name: d.name, short: d.short || d.name, page: d.page || null, tag: x.tag || "", clues: [], listed: new Set(), add: 0, first: byId.size }; byId.set(x.id, e); }
        if (x.tag === NOT_TO_MISS) e.tag = x.tag;
        e.listed.add(pid);
        if (days != null) (x.days || []).forEach(r => { if (inRange(r, days)) e.add += r.add; });
        (x.clues || []).forEach(c => { if (!e.clues.some(y => y.text === c.text)) e.clues.push(clueWithState(c, days, text)); });
      });
      (p.approach || []).forEach(b => approach.push({ pres: pid, presTitle: p.title, title: b.title, points: b.points || [], sources: b.sources || [] }));
    });
    const ddx = [...byId.values()].map(e => {
      const d = data.ddx[e.id];
      const w = found.map(f => (d.weights && d.weights[f.id] != null ? d.weights[f.id] : e.listed.has(f.id) ? 2 : 0));
      // "cough" typed as the complaint must not count again as the clue "cough or breathlessness"
      const lit = e.clues.filter(c => c.state === "yes" && (c.minDays != null || OPD.clueState(text, (c.keywords || []).filter(k => !own.has(OPD.normalise(k)))) === "yes"));
      const sign = OPD.clueState(text, d.signs) === "yes";
      const score = w.reduce((a, b) => a + b, 0) + Math.min(3, lit.length) + (sign ? 3 : 0) + e.add;
      return { ...e, score, least: Math.min(...w), lit: sign || lit.length > 0, fits: found.filter((f, i) => w[i] > 0).map(f => f.id) };
    }).sort((a, b) => b.score - a.score || b.least - a.least || a.first - b.first)
      .map(({ listed, add, first, least, ...d }) => d);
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

    const course = found.filter(f => f.days != null).map(f => {
      const p = data.presentations[f.id], r = (p.course || []).find(x => inRange(x, f.days));
      return r && `${p.title}, ${OPD.daysLabel(f.days)}: ${r.text}`;
    }).filter(Boolean);

    const firstCommon = A.ddx.findIndex(d => d.tag !== NOT_TO_MISS);
    const likely = A.ddx.filter((d, i) => d.tag !== NOT_TO_MISS || i < firstCommon).slice(0, 4).map(d => d.short);

    const dangers = new Map();
    found.forEach(f => (data.presentations[f.id].danger || []).forEach((x, i) => {
      if (x.minAgeY != null && pt && pt.ageY != null && pt.ageY < x.minAgeY) return;
      if (x.female && !OPD.showPregnancyToggles(pt)) return;
      if (x.minDays != null && f.days != null && f.days < x.minDays) return;
      if (x.words && OPD.clueState(text, x.words) !== "yes") return;
      const own = A.ddx.find(d => d.id === x.ddx);
      if (own && own.score <= 0) return;                  // dengue after 3 weeks of fever
      const had = dangers.get(x.id);
      if (had) had.n++;
      else dangers.set(x.id, { text: x.text, n: 1, i, lit: !!x.words || !!(own && own.lit) });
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

    const here = id => { const s = OPD.testAvailability(data.tests[id], ctx.fac, ctx.size).status; return s === "yes" || s === "selected"; };
    const steps = found.flatMap(f => (data.presentations[f.id].do || []).filter(x => x.from == null || (f.days != null && f.days >= x.from)).map(x => x.text));
    const tests = uniq(lead.flatMap(d => (entry(d).first || []).filter(x => data.tests[x.test] && here(x.test))
      .map(x => [data.tests[x.test].short, x.when]))
      .filter(([t]) => !steps.some(s => s.includes(t))).map(([t, when]) => t + (when ? ` (${when})` : ""))).slice(0, 5);

    const avoid = uniq([...lead.map(d => entry(d).avoid), ...found.map(f => data.presentations[f.id].avoid)]).slice(0, 4);
    return { course, likely, miss: danger.slice(0, 6), more: danger.slice(6), ask: asked.map(c => c.text), look, do: uniq([...tests, ...steps]), avoid };
  };

  /* ---------- examination: one row per system, in a fixed order ---------- */
  OPD.EXAM_SYSTEMS = [["general", "General"], ["cvs", "CVS"], ["resp", "Respiratory"], ["cns", "CNS"], ["abdomen", "Abdomen"], ["msk", "Musculoskeletal"],
    ["skin", "Skin"], ["nodes", "Lymph nodes and neck"], ["ent", "Ears, nose and throat"], ["eyes", "Eyes"], ["head", "Head"]];
  const ALWAYS = ["general", "heart", "chest", "cns", "abdomen", "msk", "skin", "nodes"];

  // typed: lines already filled in stay, even when the complaint that asked for them is gone
  OPD.examPlan = (A, complaints, data, typed) => {
    const want = new Set([...ALWAYS, ...(typed || [])]);
    A.ddx.forEach(d => (data.ddx[d.id].exam || []).forEach(id => want.add(id)));
    (complaints || []).map(asFound).forEach(f => ((data.presentations[f.id] || {}).extraExam || []).forEach(id => want.add(id)));
    return OPD.EXAM_SYSTEMS.map(([sys, label]) => {
      const lines = Object.keys(data.exam).filter(id => want.has(id) && data.exam[id].system === sys)
        .sort((a, b) => ALWAYS.includes(b) - ALWAYS.includes(a) || data.exam[a].order - data.exam[b].order)
        .map(id => ({ id, label: data.exam[id].label, normal: data.exam[id].normal || "", placeholder: data.exam[id].placeholder || "" }));
      const look = [];
      A.ddx.forEach(d => (data.ddx[d.id].look || []).filter(x => x.sys === sys).forEach(x => {
        const had = look.find(y => y.text === x.text);
        if (had) had.names.push(d.short); else look.push({ text: x.text, names: [d.short] });
      }));
      return { id: sys, label, hint: uniq(look.flatMap(x => x.names)), look, lines };
    }).filter(x => x.lines.length);
  };

  /* ---------- investigations: one row per test, those done here first ---------- */
  const TEST_ORDER = ["yes", "selected", "unknown", "no"];
  OPD.testRows = (ddx, data, fac, size) => {
    const rows = new Map();
    (ddx || []).forEach(d => (data.ddx[d.id].tests || []).forEach(t => {
      const test = data.tests[t.test];
      if (!test) return;
      if (!rows.has(t.test)) rows.set(t.test, { id: t.test, test, names: [], avail: OPD.testAvailability(test, fac, size) });
      const r = rows.get(t.test);
      if (!r.names.includes(d.short)) r.names.push(d.short);
    }));
    return [...rows.values()].sort((a, b) => TEST_ORDER.indexOf(a.avail.status) - TEST_ORDER.indexOf(b.avail.status));
  };

  /* ---------- the one note ----------
     The note is made of blocks {k, s: section, g: group, head, t: text, items?}. A blank line separates the groups
     (history, examination, plan). Nothing typed, nothing written. */
  OPD.VITALS = [["T", "°C"], ["P", "/min"], ["BP", "mmHg"], ["RR", "/min"], ["SpO2", "%"], ["CRT", ""]];
  OPD.vitalLabel = k => (k === "SpO2" ? "SpO₂" : k);
  const withUnit = (v, u) => (!u ? v : /^[a-z°]/i.test(u) ? v + " " + u : v + u);
  const clean = v => String(v || "").replace(/[ \t]+$/gm, "").replace(/\n{2,}/g, "\n").trim();
  // "Oral rehydration salts powder ... 1L: containing (Glucose: 75 mEq; ...) sachet": the note needs the name only
  OPD.shortFormulation = f => String(f).replace(/:\s*containing\b.*$/i, "");

  OPD.noteBlocks = (consult, pt, view) => {
    const out = [], put = (k, s, g, t, more) => { if (t) out.push({ k, s, g, t, ...more }); };
    const list = (k, g, label, items) => { const v = Object.values(items); put(k, k === "vitals" ? "oe" : k, g, v.length ? label + " " + v.join(", ") : "", { items, ...(k === "vitals" ? { head: "O/E:" } : {}) }); };
    put("pt", "hx", "hx", OPD.patientLine(pt, consult));
    const cc = clean(consult.cc).split("\n").map(x => x.trim()).filter(Boolean).join("; ");
    if (cc) put("cc", "hx", "hx", "C/O: " + cc);
    OPD.HISTORY_FIELDS.forEach(([k, , label]) => {
      const v = clean(consult[k]);
      if (v && (k !== "obs" || OPD.showPregnancyToggles(pt))) put(k, "hx", "hx", label + ": " + v);
    });
    const vit = {}, dx = {}, ix = {};
    OPD.VITALS.forEach(([k, u]) => { const v = clean((consult.vitals || {})[k]); if (v) vit[k] = OPD.vitalLabel(k) + " " + withUnit(v, u); });
    list("vitals", "oe", "Vitals:", vit);
    (view.exam || []).forEach(l => { const v = clean((consult.exam || {})[l.id]); if (v) put("exam:" + l.id, "oe", "oe", l.label + ": " + v, { head: "O/E:" }); });
    Object.keys(consult.dx || {}).forEach(id => { const d = (view.ddx || []).find(x => x.id === id); if (d && consult.dx[id]) dx[id] = d.short; });
    list("dx", "plan", "DDx:", dx);
    Object.keys(consult.ix || {}).forEach(id => { const t = (view.tests || {})[id]; if (t && consult.ix[id]) ix[id] = t.short || t.name; });
    list("ix", "plan", "Ix:", ix);
    (view.rx || []).filter(x => (consult.rx || {})[x.key]).forEach(x => put("rx:" + x.key, "rx", "plan", `- ${OPD.shortFormulation(x.formulation)}: ${x.dose}`, { head: "Rx:" }));
    return out;
  };

  OPD.noteText = blocks => {
    const out = [];
    (blocks || []).forEach((b, i) => {
      const last = blocks[i - 1];
      if (last && last.g !== b.g) out.push("");
      if (b.head && !(last && last.s === b.s)) out.push(b.head);
      out.push(b.t);
    });
    return out.join("\n");
  };

  /* Bring the note from prev to next. A note nobody touched is written again. In a note changed by hand, only the
     parts that changed on the left are changed in it, line by line and tick by tick; where both sides changed the
     same words the hand edit stays, the block is marked held, and missed is true. */
  OPD.mergeNote = (text, prev, next) => {
    const old = prev || [], fresh = OPD.noteText(next);
    text = String(text ?? "");
    if (text === OPD.noteText(old)) {
      const a = text.split("\n"), b = fresh.split("\n");
      let i = 0;
      while (i < b.length - 1 && a[i] === b[i]) i++;
      return { text: fresh, prev: next, missed: false, line: i };
    }
    const L = text ? text.split("\n") : [];
    const now = next.map(b => ({ ...b })), P = new Map(old.map(b => [b.k, b])), X = new Map(now.map(b => [b.k, b]));
    let line = -1, clash = false;
    const labelOf = b => { const m = /^(?:- .+?|[^:\n]+):(?=\s)/.exec(b.t); return b.k === "pt" || !m ? null : m[0]; };
    const labels = new Set([...old, ...now].flatMap(b => [labelOf(b), b.head]).filter(Boolean));
    const isKnown = l => { const m = /^(?:- .+?|[^:]+):/.exec(l); return !!m && labels.has(m[0]); };

    const find = b => {
      const t = b.t.split("\n");
      for (let i = 0; i + t.length <= L.length; i++) if (t.every((x, j) => L[i + j] === x)) return { i, n: t.length, exact: true };
      const label = labelOf(b);
      if (!label) {
        const parts = b.t.split(", ");
        return b.k === "pt" && L.length && !isKnown(L[0]) && parts.some(x => L[0].includes(x)) ? { i: 0, n: 1 } : null;
      }
      const i = L.findIndex(l => l.startsWith(label));
      if (i < 0) return null;
      let n = 1;
      while (n < t.length && i + n < L.length && L[i + n] && !isKnown(L[i + n])) n++;
      return { i, n };
    };

    const cut = (at, n, b) => {
      L.splice(at, n);
      if (b.head && at > 0 && L[at - 1] === b.head && !L[at]) { L.splice(at - 1, 1); at--; }
      if (!L[at] && (at === 0 || !L[at - 1]) && at < L.length) L.splice(at, 1);
      while (L.length && !L[L.length - 1] && at >= L.length - 1) L.pop();
      line = Math.min(at, L.length - 1);
    };

    const insert = b => {
      const t = b.t.split("\n"), at = now.findIndex(x => x.k === b.k);
      const near = (list, ok) => { for (const x of list) if (ok(x)) { const f = find(x); if (f) return { ...f, b: x }; } return null; };
      const before = now.slice(0, at).reverse(), behind = now.slice(at + 1), headAt = b.head ? L.indexOf(b.head) : -1;
      const add = (i, rows) => { L.splice(i, 0, ...rows); line = i + rows.length - 1; };
      let f = near(before, x => x.s === b.s);
      if (f) return add(f.i + f.n, t);
      if (headAt >= 0) return add(headAt + 1, t);
      f = near(behind, x => x.s === b.s);
      if (f) return add(f.i, t);
      const rows = b.head ? [b.head, ...t] : t;
      f = near(before, x => x.g === b.g);
      if (f) return add(f.i + f.n, rows);
      f = near(behind, x => x.g === b.g);
      if (f) { const h = f.b.head ? L.lastIndexOf(f.b.head, f.i) : -1; return add(h >= 0 ? h : f.i, rows); }
      f = near(before, () => true);
      if (f) {
        let i = f.i + f.n;
        while (i < L.length && L[i]) i++;
        return add(i, ["", ...rows]);
      }
      f = near(behind, () => true);
      if (f) { let i = f.i; while (i > 0 && L[i - 1]) i--; add(i, [...rows, ""]); line--; return; }
      return add(L.length, L.length && L[L.length - 1] ? ["", ...rows] : rows);
    };

    // an item in its line, bounded by the commas (whole), or with something written after it (not whole)
    const itemAt = (l, item) => {
      for (let i = l.indexOf(item); i >= 0; i = l.indexOf(item, i + 1)) {
        const a = l.slice(0, i), z = l[i + item.length];
        if (/(^|[,:]\s*)$/.test(a) && (z === undefined || !/[\p{L}\p{N}]/u.test(z))) return { i, whole: z === undefined || z === "," };
      }
      return null;
    };
    const append = (l, item) => l.replace(/\s+$/, "") + (/[:,]\s*$/.test(l) ? " " : ", ") + item;

    const mergeItems = (f, p, n) => {
      const label = labelOf(p || n), a = (p && p.items) || {}, b = (n && n.items) || {};
      let l = L[f.i];
      Object.keys(a).filter(k => !(k in b)).forEach(k => {
        const x = itemAt(l, a[k]);
        if (!x) return;
        if (!x.whole) { clash = true; return; }
        l = l.slice(0, x.i) + l.slice(x.i + a[k].length).replace(/^,\s*/, "");
        l = l.replace(/,\s*$/, "").replace(/\s+$/, "");
      });
      Object.keys(b).forEach(k => {
        if (a[k] === b[k] || itemAt(l, b[k])) return;
        const x = a[k] != null && itemAt(l, a[k]);
        if (x) { l = l.slice(0, x.i) + b[k] + l.slice(x.i + a[k].length); return; }
        const own = a[k] != null && a[k].split(" ")[0] + " ";          // "T 38.6 °C" changed by hand to "T 37 °C"
        if (own && itemAt(l, own.trim())) { n.held = clash = true; return; }
        l = append(l, b[k]);
      });
      if (l === label || !l.slice(label.length).trim()) return cut(f.i, 1, p || n);
      if (l !== L[f.i]) { L[f.i] = l; line = f.i; }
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

    old.forEach(p => {
      const n = X.get(p.k);
      if (n && n.t === p.t) { if (p.held) n.held = true; return; }
      const f = find(p);
      if (!n) {
        if (!f) return;
        if (f.exact) cut(f.i, f.n, p);
        else if (p.items) mergeItems(f, p, null);
        else clash = true;                                             // cleared on the left, edited by hand: keep it
        return;
      }
      if (!f) return;
      if (f.exact) { L.splice(f.i, f.n, ...n.t.split("\n")); line = f.i; return; }
      if (p.items) return mergeItems(f, p, n);
      const was = L.slice(f.i, f.i + f.n).join("\n"), got = p.held ? null : patch(was, p.t, n.t);
      if (got == null) n.held = true;
      else { L.splice(f.i, f.n, ...got.split("\n")); line = f.i; }
    });

    now.forEach(n => {
      const p = P.get(n.k);
      if (p && p.t === n.t) return;                                    // not changed: if it is gone, the doctor deleted it
      const f = find(n);
      if (p && (f || find(p))) return;                                 // done above
      if (f && f.exact) return;
      if (f && n.items) return mergeItems(f, null, n);
      if (f) { L[f.i + f.n - 1] = append(L[f.i + f.n - 1], n.t.slice(labelOf(n).length + 1)); line = f.i; return; }
      if (!p || !n.items) return insert(n);
      const items = Object.entries(n.items).filter(([k, v]) => p.items[k] !== v).map(([, v]) => v);
      if (items.length) insert({ ...n, t: labelOf(n) + " " + items.join(", ") });
    });

    text = L.join("\n");
    return { text, prev: now, missed: clash || now.some(b => b.held), line: Math.max(0, line) };
  };

  /* ---------- treatment options: safety filters, doses, stock ---------- */
  OPD.ROLES = ["first-line", "alternative", "severe", "avoid"];
  const RANK = { ok: 0, warn: 1, hide: 2 }, STATUS = ["ok", "warn", "hide"];
  const FORM_WORDS = new Set(["nasal", "oral", "topical", "eye", "ear", "injection", "inhaler"]);
  const sentence = s => { const t = String(s || "").toLowerCase(); return t.charAt(0).toUpperCase() + t.slice(1); };

  OPD.safetyCheck = (option, drug, ctx, data) => {
    const reasons = [], info = [];
    let rank = 0;
    const add = (action, text) => { rank = Math.max(rank, RANK[action] ?? 1); reasons.push(text); };
    const classes = option.classes || [], avoid = option.avoidIn || {};
    const al = String(ctx.allergy || "");
    if (al.trim()) {
      // a negated mention ("no penicillin allergy", but also "do not give doxycycline") is never read as safe: it warns
      Object.values((data && data.allergyClasses) || {}).forEach(c => {
        const st = OPD.clueState(al, c.words);
        if (!st) return;
        const hit = classes.some(x => (c.hides || []).includes(x)), near = classes.some(x => (c.warns || []).includes(x));
        if (st === "no") { if (hit || near) add("warn", `Allergy box mentions ${c.label}: check`); }
        else if (hit) add("hide", "Allergy: " + c.label);
        else if (near) add("warn", c.warnText || "Allergy: " + c.label);
      });
      // each part of a combination medicine ("ARTEMETHER + LUMEFANTRINE") is checked on its own; bracketed text is a part
      // too ("RIFAMPICIN(R) [4 FDC]" gives "rifampicin" and "4 fdc", "... (Co-trimoxazole)" gives "co-trimoxazole"),
      // but not single letters or dosage-form words ("(E)", "(nasal)")
      if (drug && drug.n) String(drug.n).toLowerCase().replace(/[()[\]]/g, "+").split(/\s*(?:\+|\/|,|\band\b)\s*/)
        .map(x => x.trim()).filter(x => x.length >= 3 && !FORM_WORDS.has(x)).forEach(part => {
        const st = OPD.clueState(al, [part]);
        if (st === "yes") add("hide", "Allergy: " + sentence(part));
        else if (st === "no") add("warn", `Allergy box mentions ${sentence(part)}: check`);
      });
    }
    if (ctx.pregnant && avoid.pregnancy) add(avoid.pregnancy.action, avoid.pregnancy.text);
    if (ctx.breastfeeding && avoid.breastfeeding) add(avoid.breastfeeding.action, avoid.breastfeeding.text);
    if (avoid.minAgeY != null && ctx.ageY != null && ctx.ageY < avoid.minAgeY) add("hide", `Not for patients under ${avoid.minAgeY} years`);
    const renal = option.renal || [];
    if (renal.length) {
      if (ctx.crcl == null) info.push("Kidney function not entered: check whether the dose needs reducing.");
      else renal.forEach(r => { if (ctx.crcl < r.belowCrcl) add(r.action, r.text); });
    }
    return { status: STATUS[rank], reasons, info };
  };

  OPD.doseText = (option, pt) => {
    const d = option.dose || {}, t = d.text || "", c = d.calc;
    if (!c) return t;
    if (!pt || pt.wt == null) return t + " (set the patient's weight to calculate)";
    const raw = pt.wt * c.mgPerKg;
    if (c.maxMg != null && raw > c.maxMg) return `${t} (= ${c.maxMg} mg per ${c.per}: maximum)`;
    const step = c.roundTo || 1;
    let amt = Math.round(raw / step) * step;
    if (c.maxMg != null) amt = Math.min(amt, c.maxMg);
    return `${t} (= ${amt} mg per ${c.per} for ${pt.wt} kg)`;
  };

  OPD.treatmentFor = (ddxIds, data, formulary, fac, ctx, pt) => {
    const groups = [], missing = [];
    const ord = r => { const i = OPD.ROLES.indexOf(r); return i < 0 ? 99 : i; };
    (ddxIds || []).forEach(id => {
      const d = data.ddx[id];
      if (!d) return;
      const options = [];
      (d.treatment || []).forEach((o, i) => {
        const hit = OPD.findFormulation(formulary, o.formulary, o.formulation);
        if (!hit) return missing.push(`${id}:${o.formulary}/${o.formulation}`);
        options.push({ key: `${id}:${i}`, option: o, drug: hit.drug, f: hit.f, avail: OPD.drugAvailability(hit.f, fac),
          safety: OPD.safetyCheck(o, hit.drug, ctx, data), dose: OPD.doseText(o, pt), i });
      });
      options.sort((a, b) => ord(a.option.role) - ord(b.option.role) || a.i - b.i);
      const first = options.filter(o => o.option.role === "first-line");
      let verdict = "";
      if (first.length && !first.some(o => o.avail.here && o.safety.status !== "hide")) {
        verdict = first.some(o => o.avail.here) ? "The first-line medicine stocked here is not suitable for this patient."
          : d.noFirstLineVerdict || `No first-line medicine for this is stocked at ${fac}.`;
      }
      groups.push({ ddx: id, name: d.name, options: options.map(({ i, ...o }) => o), verdict });
    });
    return { groups, missing };
  };
})();
