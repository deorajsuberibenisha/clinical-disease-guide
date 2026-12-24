/* N-335 calculators: cipncalc, fertprescalc, lateffcalc, cchfcalc, kyasanurcalc. Sources on each page (ASCO CIPN 2020, ASCO fertility 2025, COG LTFU, WHO CCHF, CDC KFD). */
(function () {
  const chk = (k, t) => `<label class="chk"><input type="checkbox" data-k="${k}">${t}</label>`;
  const num = (k, t, ph) => `<label>${t}<input type="number" inputmode="decimal" data-k="${k}" placeholder="${ph}"></label>`;
  const ul = L => `<ul style="margin:0;padding-left:18px">${L.map(x => `<li>${x}</li>`).join("")}</ul>`;
  const build = (el, U, title, nums, checks, fn) => {
    el.innerHTML = `<h4>${title}</h4>${nums.length ? `<div class="row">${nums.map(a => num(...a)).join("")}</div>` : ""}<div class="checks">${checks.map(a => chk(...a)).join("")}</div><div class="out" aria-live="polite"></div>`;
    const out = U.$(".out", el), v = k => { const i = U.$(`[data-k=${k}]`, el); return i ? parseFloat(i.value) : NaN; }, g = k => U.$(`[data-k=${k}]`, el).checked;
    const go = () => { const r = fn(v, g); out.innerHTML = ul(r === null ? ["Check values."] : r); };
    el.addEventListener("input", go); el.addEventListener("change", go); go();
  };
  const n = x => !isNaN(x);
  window.EXTRA_CALCS = Object.assign(window.EXTRA_CALCS || {}, {
    cipncalc(el, U) {
      build(el, U, "CIPN grading tool (CTCAE-style)", [["grade", "Sensory grade (1 = paraesthesia, 2 = limits instrumental ADL, 3 = limits self-care)", "e.g. 2"], ["cycles", "Cycles remaining", "e.g. 4"]], [["pain", "Painful neuropathy"], ["falls", "Falls or imbalance"], ["motor", "Motor weakness / asymmetry"], ["dm", "Diabetes / B12 deficiency / alcohol"], ["oxali", "Oxaliplatin-based"]], (v, g) => {
        const gr = v("grade"), cy = v("cycles"), L = [];
        if (!n(gr) || gr < 0 || gr > 4 || !n(cy) || cy < 0 || cy > 50) return null;
        if (g("motor")) L.push("Motor or asymmetric signs: exclude cord compression, CIDP or other causes.");
        if (gr >= 3) L.push("Grade " + gr + ": discuss stopping/substituting the neurotoxic drug with oncology.");
        else if (gr === 2) L.push("Grade 2: consider dose delay or reduction" + (cy > 0 ? " for remaining " + cy + " cycle(s)" : "") + (g("oxali") ? " (oxaliplatin: consider stop-and-go)" : "") + ".");
        else L.push("Grade " + gr + ": continue with monitoring each cycle.");
        if (g("pain")) L.push("Painful CIPN: duloxetine (ASCO); modest benefit.");
        if (g("falls")) L.push("Imbalance: physiotherapy, balance training, home safety.");
        if (g("dm")) L.push("Treat contributing causes (glycaemic control, B12, alcohol).");
        return L;
      });
    },
    fertprescalc(el, U) {
      build(el, U, "Gonadotoxic risk tool", [["age", "Age (years)", "e.g. 28"], ["cyclo", "Cumulative cyclophosphamide (g/m²; 0 if none)", "e.g. 0"]], [["female", "Female"], ["pelvic", "Pelvic/testicular or total-body radiation"], ["sct", "Stem cell transplant conditioning"], ["urgent", "Treatment must start within days"], ["prepub", "Prepubertal"]], (v, g) => {
        const a = v("age"), cy = v("cyclo"), L = [];
        if (!n(a) || a < 0 || a > 60 || !n(cy) || cy < 0 || cy > 50) return null;
        const high = g("pelvic") || g("sct") || cy >= (g("female") ? (a >= 30 ? 5 : 7.5) : 7.5);
        L.push("Gonadotoxic risk: " + (high ? "HIGH" : cy > 0 ? "intermediate" : "low–intermediate (check regimen)") + ". Discuss fertility before treatment and document.");
        if (g("prepub")) L.push(g("female") ? "Prepubertal girl: ovarian tissue cryopreservation." : "Prepubertal boy: testicular tissue cryopreservation (experimental) — specialist centre.");
        else if (!g("female")) L.push("Sperm banking before treatment (testicular sperm extraction if no sample).");
        else L.push(g("urgent") ? "No time for stimulation: ovarian tissue cryopreservation; GnRH agonist during chemo as adjunct." : "Oocyte/embryo cryopreservation (random-start, ~2 weeks); GnRH agonist adjunct.");
        return L;
      });
    },
    lateffcalc(el, U) {
      build(el, U, "Childhood cancer late-effects screening tool", [["anth", "Cumulative anthracycline (mg/m² doxorubicin-equivalent)", "e.g. 250"], ["chestrt", "Chest radiation dose (Gy; 0 if none)", "e.g. 0"]], [["cranial", "Cranial radiation"], ["alkyl", "Alkylating agents"], ["cis", "Cisplatin/carboplatin"], ["bleo", "Bleomycin"], ["ster", "High-dose steroids / dexamethasone"], ["neck", "Neck radiation"]], (v, g) => {
        const an = v("anth"), cr = v("chestrt"), L = [];
        if (!n(an) || an < 0 || an > 1000 || !n(cr) || cr < 0 || cr > 100) return null;
        if (an > 0 || cr > 0) L.push("Cardiac: echocardiogram " + (an >= 250 || (an > 0 && cr >= 15) ? "every 2 years (high risk)" : "every 5 years (lower risk)") + " per COG-style schedule.");
        if (cr >= 20) L.push("Chest RT ≥ 20 Gy (females): annual breast MRI + mammogram from age 25 or 8 years after RT.");
        if (g("cranial")) L.push("Cranial RT: growth, GH, thyroid, puberty, neurocognitive testing.");
        if (g("neck")) L.push("Neck RT: TSH yearly and thyroid exam (nodules/cancer).");
        if (g("alkyl")) L.push("Alkylators: pubertal/gonadal assessment, fertility counselling; secondary leukaemia awareness.");
        if (g("cis")) L.push("Platinum: audiology, renal function, magnesium.");
        if (g("bleo") || cr > 0) L.push("Lung: baseline PFTs; avoid smoking; caution with high FiO2 (bleomycin).");
        if (g("ster")) L.push("Steroids: bone density, osteonecrosis symptoms, cataracts.");
        if (!L.length) L.push("Enter exposures; all survivors need yearly review, treatment summary and healthy lifestyle advice.");
        return L;
      });
    },
    cchfcalc(el, U) {
      build(el, U, "CCHF suspicion tool", [["days", "Days since exposure", "e.g. 4"], ["plt", "Platelets (×10⁹/L)", "e.g. 60"]], [["fever", "Sudden fever + myalgia"], ["tick", "Tick bite / tick crushing"], ["blood", "Contact with livestock blood/tissue (slaughter)"], ["patient", "Contact with blood of a suspected case / needlestick"], ["bleed", "Bleeding (petechiae, gums, GI)"], ["endemic", "In/from endemic area within 14 days"]], (v, g) => {
        const d = v("days"), p = v("plt"), L = [];
        if (!n(d) || d < 0 || d > 60 || !n(p) || p < 0 || p > 1500) return null;
        const exp = (g("tick") || g("blood") || g("patient")) && d <= 14;
        if (!g("fever")) { L.push(exp ? "Exposed, no fever: monitor temperature daily for 14 days." : "No fever or exposure entered: CCHF unlikely."); return L; }
        if (exp && (g("endemic") || g("patient"))) {
          L.push("Suspected VHF: isolate now (single room, VHF PPE), notify public health, send PCR to reference lab.");
          if (p < 50 || g("bleed")) L.push("Severe: blood products, ICU-level supportive care; avoid IM injections and NSAIDs.");
          L.push("List and monitor contacts for 14 days.");
        } else L.push("Exposure criteria not met: investigate dengue, malaria, leptospirosis, scrub typhus.");
        return L;
      });
    },
    kyasanurcalc(el, U) {
      build(el, U, "Kyasanur forest disease suspicion tool", [["plt", "Platelets (×10⁹/L)", "e.g. 80"], ["wbc", "WBC (×10⁹/L)", "e.g. 3"]], [["forest", "Forest exposure in SW India (Karnataka, Kerala, Goa, Maharashtra, Tamil Nadu)"], ["monkey", "Monkey deaths reported nearby"], ["fever", "Sudden fever, headache, myalgia"], ["bleed", "Bleeding / conjunctival suffusion"], ["neuro", "Confusion, tremor, neck stiffness (after initial recovery)"], ["vacc", "KFD vaccinated (full course + booster)"]], (v, g) => {
        const p = v("plt"), w = v("wbc"), L = [];
        if (!n(p) || p < 0 || p > 1500 || !n(w) || w < 0 || w > 200) return null;
        if (!g("forest")) { L.push("No exposure in an endemic area: KFD unlikely — consider dengue, scrub typhus, leptospirosis."); return L; }
        const pts = [g("monkey"), g("fever"), g("bleed"), p < 150, w < 4].filter(Boolean).length;
        L.push(pts >= 3 ? "KFD likely (" + pts + "/5): RT-PCR/IgM via reference lab; supportive care; test dengue/scrub/leptospirosis in parallel." : "KFD possible (" + pts + "/5): test alongside other tropical fevers.");
        if (g("vacc")) L.push("Vaccination reduces but does not exclude risk.");
        if (g("neuro")) L.push("Second (neurological) phase: admit, CSF, neuro monitoring.");
        if (p < 50) L.push("Platelets " + p + ": bleeding precautions; transfuse if bleeding.");
        return L;
      });
    }
  });
})();
