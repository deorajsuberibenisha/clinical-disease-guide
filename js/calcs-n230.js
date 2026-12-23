/* N-230 calculators: tbmcalc, tblncalc, tbpecalc, tbpercalc, hivtbcalc. Sources on each page: WHO TB Module 4, IMPI, pleural TB reviews. */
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
    tbmcalc(el, U) {
      build(el, U, "TB meningitis severity and plan", [["gcs", "GCS (3–15)", "e.g. 13"], ["wt", "Weight (kg)", "e.g. 50"], ["age", "Age (years)", "e.g. 30"]], [["focal", "Focal neurological deficit / cranial nerve palsy"], ["hiv", "HIV positive"], ["rr", "Rifampicin resistance / DR-TB suspected"], ["hydro", "Hydrocephalus on imaging"]], (v, g) => {
        const c = v("gcs"), w = v("wt"), a = v("age"), L = [];
        if (!n(c) || c < 3 || c > 15 || !n(w) || w < 2 || w > 200 || (n(a) && (a < 0 || a > 110))) return null;
        const gr = c <= 10 ? 3 : (c <= 14 || g("focal")) ? 2 : 1;
        L.push("MRC grade " + gr + (gr === 3 ? " — high mortality; ICU-level care." : gr === 2 ? " — intermediate." : " — mild."));
        L.push("Start treatment now (do not wait for Xpert/culture).");
        if (g("rr")) L.push("DR-TB suspected: specialist DR-TB regimen with CNS-penetrating drugs (e.g. high-dose levofloxacin/linezolid).");
        else if (n(a) && a < 18 && !g("hiv")) L.push("Child/adolescent, HIV-negative: 12-month 2HRZE/10HR or 6-month short intensive 6HRZEto (WHO conditional).");
        else L.push("Regimen: 2HRZE then 10HR (12 months total).");
        const dx = a >= 14 || !n(a) ? (gr === 1 ? 0.3 : 0.4) : 0.6;
        L.push("Dexamethasone " + dx + " mg/kg/day = " + Math.min(16, Math.round(dx * w * 10) / 10) + " mg/day IV (oral if IV unavailable), taper over 6–8 weeks — all grades.");
        if (g("hydro")) L.push("Hydrocephalus: urgent neurosurgical review (VP shunt/ETV).");
        if (g("hiv")) L.push("HIV: delay ART ≥ 4 weeks, start within 8 weeks; check CrAg; cotrimoxazole.");
        L.push("Monitor sodium, GCS, LFTs; give pyridoxine.");
        return L;
      });
    },
    tblncalc(el, U) {
      build(el, U, "TB lymphadenitis work-up", [["size", "Largest node (cm)", "e.g. 3"], ["wk", "Duration (weeks)", "e.g. 6"], ["age", "Age (years)", "e.g. 24"]], [["matted", "Matted / fluctuant / sinus"], ["cyto", "FNA: granulomas or caseation"], ["xpert", "Xpert/AFB/culture positive"], ["hiv", "HIV positive"], ["ontx", "Enlarging after starting TB treatment"], ["bsym", "Weight loss, night sweats"]], (v, g) => {
        const s = v("size"), w = v("wk"), a = v("age"), L = [];
        if (!n(s) || s < 0.2 || s > 20 || !n(w) || w < 0 || w > 520 || (n(a) && (a < 0 || a > 110))) return null;
        if (g("ontx")) { L.push("Enlargement on treatment: likely paradoxical reaction (~20%) — continue treatment, aspirate fluctuant nodes, prednisolone if severe; check adherence and Xpert for rifampicin resistance."); return L; }
        if (g("xpert")) L.push("Microbiologically confirmed TB lymphadenitis: 2HRZE/4HR (6 months); check rifampicin result.");
        else if (g("cyto")) L.push("Cytology consistent with TB: clinically diagnosed — treat 2HRZE/4HR; send culture.");
        else L.push(w >= 2 || s > 1.5 || g("matted") ? "FNA (US-guided): cytology, AFB, Xpert Ultra, culture; excision biopsy if non-diagnostic." : "Small, recent node: reassess in 2–4 weeks.");
        if (n(a) && a < 5 && !g("xpert")) L.push("Young child with unilateral node: consider NTM (excision, not HRZE).");
        if (g("bsym") && !g("cyto") && !g("xpert")) L.push("B symptoms without TB evidence: exclude lymphoma (biopsy).");
        if (g("hiv")) L.push("HIV: start ART within 2 weeks of TB treatment; watch for IRIS.");
        L.push("Chest X-ray, HIV test, notify and trace contacts.");
        return L;
      });
    },
    tbpecalc(el, U) {
      build(el, U, "Pleural fluid: Light's criteria and ADA", [["fp", "Fluid protein (g/L)", "e.g. 50"], ["sp", "Serum protein (g/L)", "e.g. 72"], ["fl", "Fluid LDH (U/L)", "e.g. 400"], ["sl", "Serum LDH (U/L)", "e.g. 250"], ["uln", "Serum LDH upper limit (U/L)", "e.g. 250"], ["ada", "Fluid ADA (U/L)", "e.g. 55"], ["lym", "Lymphocytes (%)", "e.g. 80"]], [["smoker", "Age > 50 or smoker / weight loss"], ["pus", "Pus or neutrophilic, loculated"]], (v, g) => {
        const fp = v("fp"), sp = v("sp"), fl = v("fl"), sl = v("sl"), u = v("uln"), ada = v("ada"), ly = v("lym"), L = [];
        if (!n(fp) || !n(sp) || !n(fl) || !n(sl) || fp < 0 || sp <= 0 || fl < 0 || sl <= 0 || fp > 120 || sp > 150 || (n(u) && u <= 0) || (n(ada) && (ada < 0 || ada > 500)) || (n(ly) && (ly < 0 || ly > 100))) return null;
        const r1 = fp / sp, r2 = fl / sl, ul2 = n(u) ? fl > (2 / 3) * u : false;
        const ex = r1 > 0.5 || r2 > 0.6 || ul2;
        L.push("Protein ratio " + r1.toFixed(2) + ", LDH ratio " + r2.toFixed(2) + (n(u) ? ", LDH > 2/3 ULN: " + (ul2 ? "yes" : "no") : "") + " → " + (ex ? "EXUDATE." : "transudate (heart, liver, kidney causes)."));
        if (!ex) return L;
        if (g("pus")) L.push("Purulent/loculated: empyema likely — chest drain, cultures; TB empyema possible if ADA very high.");
        if (n(ada)) { const lp = !n(ly) || ly > 50; if (ada > 40 && lp) L.push("ADA " + ada + " U/L with lymphocytic exudate: TB pleurisy highly likely in high-prevalence setting — treat 2HRZE/4HR; send Xpert/culture."); else if (ada >= 30 && lp) L.push("ADA " + ada + " U/L borderline (30–40): consider pleural biopsy."); else L.push("ADA " + ada + " U/L: TB less likely — cytology, CT, biopsy for malignancy/other."); }
        if (g("smoker")) L.push("Older/smoker/weight loss: exclude malignancy (cytology, CT, biopsy) even if ADA high.");
        return L;
      });
    },
    tbpercalc(el, U) {
      build(el, U, "TB pericarditis (Tygerberg score)", [["glob", "Serum globulin (g/L)", "e.g. 45"], ["wbc", "Peripheral WBC (×10⁹/L)", "e.g. 7"], ["ada", "Pericardial ADA (U/L) if known", "e.g. 50"]], [["fever", "Fever"], ["sweat", "Night sweats"], ["wl", "Weight loss"], ["hiv", "HIV positive"], ["tamp", "Tamponade (hypotension, pulsus paradoxus)"], ["constr", "Constriction persisting > 6–8 weeks of treatment"]], (v, g) => {
        const gl = v("glob"), w = v("wbc"), ada = v("ada"), L = [];
        if (!n(gl) || gl < 10 || gl > 120 || !n(w) || w < 0.1 || w > 100 || (n(ada) && (ada < 0 || ada > 500))) return null;
        let s = 0; if (g("fever")) s += 1; if (g("sweat")) s += 1; if (g("wl")) s += 2; if (gl > 40) s += 3; if (w < 10) s += 3;
        L.push("Tygerberg score " + s + "/10: " + (s >= 6 ? "TB pericarditis likely." : "TB less likely — consider other causes."));
        if (n(ada)) L.push("Pericardial ADA " + ada + " U/L: " + (ada >= 40 ? "supports TB." : "does not support TB."));
        if (g("tamp")) L.push("Tamponade: urgent echo-guided pericardiocentesis; send fluid for ADA, Xpert, culture.");
        if (s >= 6 || (n(ada) && ada >= 40)) {
          L.push("Treat 2HRZE/4HR (6 months).");
          L.push(g("hiv") ? "HIV positive: avoid adjunctive prednisolone (IMPI — increased HIV-associated cancers); start ART within 2 weeks." : "HIV negative: consider prednisolone (reduces constriction, IMPI) e.g. 60 mg/day 4 weeks, then 30, 15, 5 mg/day.");
        }
        if (g("constr")) L.push("Persistent constriction: refer for pericardiectomy.");
        return L;
      });
    },
    hivtbcalc(el, U) {
      build(el, U, "HIV–TB integrated plan", [["cd4", "CD4 count (cells/µL)", "e.g. 150"]], [["tbm", "TB meningitis"], ["dtg", "On dolutegravir (TLD)"], ["pi", "On protease inhibitor (e.g. LPV/r, ATV/r)"], ["naive", "ART-naive"], ["iris", "New/worsening features after starting ART"], ["rr", "Rifampicin resistant"]], (v, g) => {
        const c = v("cd4"), L = [];
        if (!n(c) || c < 0 || c > 3000) return null;
        L.push("Start TB treatment now + cotrimoxazole preventive therapy + pyridoxine.");
        if (g("naive")) L.push(g("tbm") ? "TB meningitis: delay ART ≥ 4 weeks, start within 8 weeks." : "Start ART within 2 weeks of TB treatment (regardless of CD4)" + (g("rr") ? "; DR-TB — as soon as possible." : "."));
        if (g("dtg") || g("naive")) L.push("Dolutegravir with rifampicin: 50 mg twice daily (extra 50 mg 12 h after TLD) until 2 weeks after rifampicin ends.");
        if (g("pi")) L.push("Protease inhibitor + rifampicin: avoid — switch to DTG or use rifabutin.");
        if (c < 200) L.push("CD4 " + c + " (advanced HIV): urine LF-LAM, serum CrAg screening, higher IRIS risk.");
        if (c < 100 && g("naive") && !g("tbm") && !g("rr")) L.push("CD4 < 100: consider prednisone 40 mg/day 2 weeks then 20 mg/day 2 weeks from ART start to reduce TB-IRIS.");
        if (g("iris")) L.push("Possible IRIS: exclude other OI, resistance, non-adherence; continue ART and TB drugs; NSAID or prednisone for moderate–severe.");
        L.push("After TB treatment: viral load monitoring; TPT for household contacts.");
        return L;
      });
    }
  });
})();
