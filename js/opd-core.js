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
    cc: [{ c: "", d: "" }], hpi: "", pmh: "", psh: "", drug: "", allergy: "", obs: "", fhx: "", social: "",
    pregnant: false, breastfeeding: false, flags: {}, vitals: {}, exam: {}, keepBlanks: false, ix: {}, rx: {}, imp: {}
  });

  OPD.loadConsult = (store, nowMs) => {
    const rec = getJSON(store, CONSULT_KEY);
    if (!rec || rec.v !== 1 || typeof rec.t !== "number" || !rec.c || nowMs - rec.t > KEEP_MS) {
      try { store.removeItem(CONSULT_KEY); } catch (e) {}
      const fresh = OPD.emptyConsult();
      // an expired consult means a new patient: the details still in the Patient panel are the previous patient's until changed or confirmed
      if (rec && typeof rec.t === "number") { let raw = null; try { raw = store.getItem("cdg-patient"); } catch (e) {} if (raw) fresh.ptPrev = raw; }
      return fresh;
    }
    const c = Object.assign(OPD.emptyConsult(), rec.c);
    if (!Array.isArray(c.cc) || !c.cc.length) c.cc = [{ c: "", d: "" }];
    return c;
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

  /* ---------- history note: an empty field produces nothing, not even its label ---------- */
  OPD.HISTORY_FIELDS = [["hpi", "History of presenting illness", "HPI"], ["pmh", "Past medical history", "PMH"],
    ["psh", "Past surgical history", "PSH"], ["drug", "Drug history", "Drug Hx"], ["allergy", "Allergies", "Allergy"],
    ["obs", "Menstrual and obstetric history", "Menstrual/Obs Hx"], ["fhx", "Family history", "FHx"],
    ["social", "Social history", "Social Hx"]];

  OPD.buildHistoryNote = (consult, pt) => {
    const lines = [];
    const who = OPD.patientLine(pt, consult);
    if (who) lines.push(who);
    const cc = (consult.cc || []).filter(x => String(x.c || "").trim())
      .map(x => String(x.c).trim() + (String(x.d || "").trim() ? " × " + String(x.d).trim() : ""));
    if (cc.length) lines.push("C/O: " + cc.join("; ") + ".");
    OPD.HISTORY_FIELDS.forEach(([k, , abbr]) => {
      if (k === "obs" && !OPD.showPregnancyToggles(pt)) return;
      const v = String(consult[k] || "").trim();
      if (v) lines.push(abbr + ": " + v);
    });
    return lines.join("\n");
  };

  /* ---------- complaint matching ---------- */
  OPD.normalise = s => String(s ?? "").toLowerCase().replace(/[^\p{L}\p{N}]+/gu, " ").trim();
  const hasPhrase = (normText, phrase) => { const p = OPD.normalise(phrase); return !!p && (" " + normText + " ").includes(" " + p + " "); };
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

  // every presentation a complaint box names ("fever with cough" opens both): exact matches first, then "covered",
  // and a one-typo match only when nothing matched exactly
  OPD.matchComplaints = (text, presentations) => {
    const t = OPD.normalise(text);
    if (!t) return [];
    const all = Object.entries(presentations || {}), out = [];
    for (const [id, p] of all) if ([p.title, ...(p.synonyms || [])].some(x => hasPhrase(t, x))) out.push({ status: "match", id, title: p.title });
    for (const [id, p] of all) if (!out.some(m => m.id === id) && (p.alsoCovers || []).some(x => hasPhrase(t, x))) out.push({ status: "covered", id, title: p.title });
    if (out.length) return out;
    const words = t.split(" ").filter(w => w.length >= 5);
    for (const [id, p] of all) {
      const targets = [p.title, ...(p.synonyms || [])].map(OPD.normalise).filter(x => x.length >= 5 && !x.includes(" "));
      if (words.some(w => targets.some(x => oneEdit(w, x)))) return [{ status: "match", id, title: p.title }];
    }
    return [];
  };
  OPD.matchComplaint = (text, presentations) => OPD.matchComplaints(text, presentations)[0] || { status: "none" };

  /* ---------- clues: "yes" when mentioned, "no" when only mentioned negated ("no rash"), null when not mentioned ---------- */
  const NEG = new Set(["no", "not", "denies", "denied", "without", "nil"]);
  // the same history is checked against every clue on each keystroke: split and normalise each text once
  let clauseCache = [];
  const clausesOf = text => {
    const s = String(text ?? "");
    for (const e of clauseCache) if (e[0] === s) return e[1];
    const cl = s.split(/[.,;:!?\n\r]+|\bbut\b/i).map(c => OPD.normalise(c).split(" ").filter(Boolean)).filter(w => w.length);
    clauseCache = [[s, cl], ...clauseCache.slice(0, 5)];
    return cl;
  };
  OPD.clueState = (text, keywords) => {
    const kws = (keywords || []).map(k => OPD.normalise(k).split(" ").filter(Boolean)).filter(k => k.length);
    if (!kws.length) return null;
    let sawNeg = false;
    for (const w of clausesOf(text)) {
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
          if (w.slice(Math.max(0, i - 3), i).some(x => NEG.has(x)) || w[i - 1] === "non") sawNeg = true;
          else return "yes";
        }
      }
    }
    return sawNeg ? "no" : null;
  };

  OPD.contextAlerts = (consult, alerts) => Object.entries(alerts || {})
    .filter(([, a]) => OPD.clueState((a.fields || []).map(f => consult[f] || "").join("\n"), a.words) === "yes")
    .map(([id, a]) => ({ id, text: a.text, sources: a.sources || [] }));

  /* ---------- approach: red flags, differentials, exam lines and approach blocks from the matched presentations ---------- */
  OPD.assemble = (presIds, data) => {
    const redFlags = [], seenFlag = new Set(), byId = new Map(), missing = [];
    const miss = m => { if (!missing.includes(m)) missing.push(m); };
    let n = 0;
    (presIds || []).forEach(pid => {
      const p = data.presentations[pid];
      if (!p) return miss("presentation/" + pid);
      (p.redFlags || []).forEach(f => { if (!seenFlag.has(f.id)) { seenFlag.add(f.id); redFlags.push(f); } });
      (p.ddx || []).forEach(x => {
        const d = data.ddx[x.id];
        if (!d) return miss("ddx/" + x.id);
        let e = byId.get(x.id);
        if (!e) { e = { id: x.id, name: d.name, page: d.page || null, tag: x.tag || "", clues: [], count: 0, first: n++ }; byId.set(x.id, e); }
        e.count++;
        (x.clues || []).forEach(c => { if (!e.clues.some(y => y.text === c.text)) e.clues.push(c); });
      });
    });
    const ddx = [...byId.values()].sort((a, b) => b.count - a.count || a.first - b.first).map(({ first, ...d }) => d);
    const why = new Map();
    const addLine = (id, name) => {
      if (!data.exam[id]) return miss("exam/" + id);
      if (!why.has(id)) why.set(id, []);
      if (name && !why.get(id).includes(name)) why.get(id).push(name);
    };
    ddx.forEach(d => (data.ddx[d.id].exam || []).forEach(id => addLine(id, d.name)));
    (presIds || []).forEach(pid => ((data.presentations[pid] || {}).extraExam || []).forEach(id => addLine(id, null)));
    const exam = [...why.entries()].map(([id, w]) => { const x = data.exam[id];
      return { id, label: x.label, normal: x.normal || "", placeholder: x.placeholder || "", order: x.order ?? 999, why: w }; })
      .sort((a, b) => a.order - b.order);
    const approach = [];
    (presIds || []).forEach(pid => { const p = data.presentations[pid];
      if (p) (p.approach || []).forEach(b => approach.push({ pres: pid, presTitle: p.title, title: b.title, points: b.points || [], sources: b.sources || [] })); });
    return { redFlags, ddx, exam, approach, missing };
  };

  /* ---------- notes: blank lines are left out unless the doctor asks to keep them ---------- */
  OPD.VITALS = [["T", "°C"], ["P", "/min"], ["BP", "mmHg"], ["RR", "/min"], ["SpO2", "%"], ["CRT", ""], ["RBS", ""]];
  const vitalLabel = k => (k === "SpO2" ? "SpO₂" : k);
  const withUnit = (v, u) => (!u ? v : /^[a-z°]/i.test(u) ? v + " " + u : v + u);

  OPD.buildExamNote = (vitals, findings, lines, keepBlanks) => {
    const vit = [];
    OPD.VITALS.forEach(([k, u]) => {
      const v = String((vitals || {})[k] || "").trim();
      if (v) vit.push(vitalLabel(k) + " " + withUnit(v, u));
      else if (keepBlanks) vit.push(vitalLabel(k) + " " + withUnit("___", u));
    });
    const out = [];
    (lines || []).forEach(l => {
      const f = String((findings || {})[l.id] || "").trim();
      if (f) out.push(l.label + ": " + f);
      else if (keepBlanks) out.push(l.label + ": ___");
    });
    if (!vit.length && !out.length) return "";
    return ["O/E:", ...(vit.length ? ["Vitals: " + vit.join(", ")] : []), ...out].join("\n");
  };

  OPD.buildIxLine = (testIds, tests) => {
    const names = (testIds || []).map(id => tests[id] && tests[id].name).filter(Boolean);
    return names.length ? "Ix: " + names.join(", ") : "";
  };

  OPD.buildImpression = (imp, ddxList) => {
    const pick = v => (ddxList || []).filter(d => (imp || {})[d.id] === v).map(d => d.name);
    const w = pick("working"), c = pick("considering");
    return [w.length ? "Imp: " + w.join(", ") : "", c.length ? "DDx: " + c.join(", ") : ""].filter(Boolean).join("; ");
  };

  OPD.buildFullNote = parts => (parts || []).filter(p => p && String(p).trim()).join("\n\n");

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

  OPD.buildRxLines = items => (items && items.length ? "Rx:\n" + items.map(x => `- ${x.formulation}: ${x.dose}`).join("\n") : "");
})();
