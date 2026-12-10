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
  OPD.showPregnancyToggles = pt => {
    if (!pt || pt.sex !== "f") return false;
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
      return OPD.emptyConsult();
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
})();
