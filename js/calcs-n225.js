/* Calculators for batch N-225 (23 Dec 2026): fuocalc, fllcalc, miscalc, biocalc, popancalc.
   Sources as named on each page: FUO reviews; ACG 2024 focal liver lesions; CDC/ACR MIS-C; EULAR 2022 screening; NAP6/AAGBI. */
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

  window.EXTRA_CALCS = Object.assign(window.EXTRA_CALCS || {}, {

    fuocalc(el, U) {
      build(el, U, "FUO work-up guide", [["days", "Days of fever", "e.g. 25"], ["temp", "Highest documented temperature (°C)", "e.g. 38.6"], ["age", "Age (years)", "e.g. 45"], ["fer", "Ferritin (µg/L)", "e.g. 2500"]],
        [["imm", "Neutropenic / HIV / immunocompromised"], ["hosp", "Fever started in hospital"], ["bc", "≥ 3 blood cultures done"], ["base", "Basic tests (FBC, LFT, urine, CXR, US) unrevealing"], ["ct", "CT chest/abdomen/pelvis unrevealing"], ["head", "New headache / jaw claudication / visual symptoms"], ["mur", "New murmur"], ["nodes", "Lymphadenopathy / splenomegaly"], ["rash", "Salmon rash + arthritis + sore throat"], ["drugs", "New drug in last weeks"], ["tbrisk", "TB contact / night sweats / weight loss"], ["animal", "Animal/raw milk exposure or rural fieldwork"]],
        (v, g) => {
          const d = v("days"), t = v("temp"), a = v("age"), f = v("fer"), L = [];
          if ((!isNaN(d) && (d < 0 || d > 1000)) || (!isNaN(t) && (t < 34 || t > 43)) || (!isNaN(a) && (a < 0 || a > 110)) || (!isNaN(f) && (f < 0 || f > 200000))) return null;
          if (g("imm")) return ["<b>Immunocompromised/neutropenic FUO: different pathway — urgent cultures and empirical therapy per protocol.</b>"];
          if (g("hosp")) L.push("Nosocomial FUO: lines, C. difficile, drug fever, sinusitis, VTE, abscess.");
          if (!isNaN(d) && !isNaN(t)) L.push(d >= 21 && t > 38.3 ? "Meets duration/temperature criteria for classic FUO." : "Does not yet meet classic FUO criteria (> 38.3 °C, > 3 weeks) — continue focused evaluation.");
          if (g("head") || (!isNaN(a) && a >= 50 && g("head"))) L.push("<b>Possible GCA: ESR/CRP, start steroids if visual symptoms, temporal artery US/biopsy.</b>");
          if (g("mur")) L.push("Murmur: repeat blood cultures (3 sets), echocardiography (TOE if TTE negative).");
          if (g("nodes")) L.push("Nodes/spleen: excision node biopsy (lymphoma, TB), film, LDH.");
          if (g("rash") || (!isNaN(f) && f > 3000)) L.push("Adult-onset Still's possible (very high ferritin, rash, arthritis) — diagnosis of exclusion; consider HLH.");
          if (g("drugs")) L.push("Stop non-essential drugs — drug fever resolves in 48–72 h.");
          if (g("tbrisk")) L.push("TB: sputum/Xpert, CT, tissue biopsy for AFB/culture/histology; consider empirical therapy only if strongly suspected.");
          if (g("animal")) L.push("Zoonoses: brucella serology/culture, scrub typhus IgM, Q fever, leptospira.");
          if (!g("bc")) L.push("Take ≥ 3 blood cultures before any antibiotic.");
          if (g("base") && !g("ct")) L.push("Next: CT chest/abdomen/pelvis, echo.");
          if (g("base") && g("ct")) L.push("<b>Next: FDG PET/CT (where available), then targeted biopsy; bone marrow if cytopenias.</b>");
          if (!L.length) L.push("Enter fever details and tick findings.");
          L.push("Avoid empirical antibiotics/steroids in a stable patient.");
          return L;
        });
    },

    fllcalc(el, U) {
      build(el, U, "Focal liver lesion guide (ACG 2024)", [["size", "Largest lesion size (cm)", "e.g. 4"], ["age", "Age (years)", "e.g. 32"]],
        [["cirr", "Cirrhosis / chronic HBV"], ["cancer", "Known extrahepatic cancer"], ["cyst", "Anechoic thin-walled cyst"], ["haem", "Peripheral nodular enhancement, fill-in"], ["scar", "Central scar / retains hepatobiliary contrast"], ["ocp", "Oestrogen use / young woman / obesity, adenoma features"], ["male", "Male"], ["wash", "Arterial enhancement + washout"], ["fever", "Fever / rim-enhancing collection"], ["multi", "Multiple solid lesions"]],
        (v, g) => {
          const s = v("size"), a = v("age"), L = [];
          if ((!isNaN(s) && (s <= 0 || s > 40)) || (!isNaN(a) && (a < 0 || a > 110))) return null;
          if (g("fever")) L.push("<b>Liver abscess: blood cultures, drainage if large, antibiotics ± metronidazole (amoebic).</b>");
          if (g("wash") && g("cirr")) L.push(`<b>Arterial enhancement + washout in cirrhosis/HBV${!isNaN(s) && s >= 1 ? ` (${s} cm)` : ""}: HCC (LI-RADS 5 if ≥ 1 cm) — MDT, AFP, staging.</b>`);
          else if (g("cirr")) L.push("Cirrhosis/HBV: multiphase MRI/CT; any indeterminate lesion → MDT; haemangioma here needs imaging 3–6-monthly for ≥ 1 year.");
          if ((g("multi") || g("cancer")) && !g("cyst")) L.push("Known cancer/multiple lesions: suspect metastases — staging CT, biopsy if it changes management.");
          if (g("cyst")) L.push("Simple cyst: no follow-up regardless of size if asymptomatic.");
          if (g("haem") && !g("cirr")) L.push("Typical haemangioma in normal liver: no follow-up.");
          if (g("scar")) L.push("FNH: confirm with hepatobiliary-contrast MRI; no follow-up; OCP need not be stopped.");
          if (g("ocp")) {
            const big = (!isNaN(s) && s >= 5) || g("male");
            L.push(`Hepatocellular adenoma: stop oestrogen/hormonal IUD; ${big ? "<b>≥ 5 cm or male → resection/ablation referral</b>" : "&lt; 5 cm → weight loss, repeat MRI 6–12 months"}.`);
          }
          if (!L.length) L.push(isNaN(s) ? "Tick imaging features and context." : "Indeterminate: multiphase MRI (preferred) or CT; biopsy only if result changes management.");
          return L;
        });
    },

    miscalc(el, U) {
      build(el, U, "MIS-C criteria and treatment", [["age", "Age (years)", "e.g. 9"], ["wt", "Weight (kg)", "e.g. 28"], ["plt", "Platelets (×10⁹/L)", "e.g. 140"], ["crp", "CRP (mg/L)", "e.g. 180"]],
        [["fever", "Fever, hospitalised, severe"], ["covid", "SARS-CoV-2 PCR/antigen/serology or exposure ≤ 60 days"], ["card", "Cardiac (EF ↓, coronary dilatation, troponin/BNP ↑)"], ["shock", "Shock"], ["gi", "GI (abdominal pain, vomiting, diarrhoea)"], ["muco", "Mucocutaneous (rash, conjunctivitis, oral)"], ["haem", "Low platelets / lymphopenia"], ["alt", "Alternative diagnosis more likely"], ["bleed", "Active bleeding"], ["ef35", "EF < 35% / giant aneurysm / thrombosis"]],
        (v, g) => {
          const a = v("age"), w = v("wt"), p = v("plt"), c = v("crp"), L = [];
          if ((!isNaN(a) && (a < 0 || a > 25)) || (!isNaN(w) && (w < 2 || w > 150)) || (!isNaN(p) && (p < 0 || p > 2000)) || (!isNaN(c) && (c < 0 || c > 700))) return null;
          const org = ["card", "shock", "gi", "muco", "haem"].filter(g).length;
          const crpok = isNaN(c) || c >= 30;
          const meets = g("fever") && g("covid") && org >= 2 && crpok && !g("alt") && (isNaN(a) || a < 21);
          L.push(`Organ systems: ${org}. ${meets ? "<b>Meets MIS-C criteria.</b>" : "Criteria not met (needs fever/hospitalisation, raised CRP, ≥ 2 systems, COVID link, no likelier alternative)."}`);
          if (g("shock")) L.push("<b>Shock: PICU, cautious fluids (10 mL/kg aliquots), early inotropes, echo; empirical antibiotics.</b>");
          if (meets) {
            if (!isNaN(w)) L.push(`IVIG 2 g/kg = ${Math.min(2 * w, 100).toFixed(0)} g over 12–24 h (cardiac function permitting); methylprednisolone 1–2 mg/kg/day (${Math.min(2 * w, 60).toFixed(0)} mg max/day)${g("shock") || g("card") ? "; consider pulse 10–30 mg/kg (max 1 g)" : ""}.`);
            else L.push("IVIG 2 g/kg + methylprednisolone 1–2 mg/kg/day (enter weight for doses).");
            const lowp = !isNaN(p) && p < 80;
            L.push(lowp || g("bleed") ? "Withhold aspirin (low platelets/bleeding)." : `Aspirin 3–5 mg/kg/day${!isNaN(w) ? ` (${Math.min(5 * w, 81).toFixed(0)} mg)` : ""}, max 81 mg.`);
            if (g("ef35")) L.push("Therapeutic anticoagulation (enoxaparin).");
            L.push("Refractory: anakinra; echo at diagnosis, 2 and 4–6 weeks.");
          }
          return L;
        });
    },

    biocalc(el, U) {
      build(el, U, "Pre-biologic screening actions", [["pred", "Prednisolone dose (mg/day)", "e.g. 20"], ["wks", "Expected duration (weeks)", "e.g. 8"]],
        [["ltbi", "IGRA/TST positive"], ["acttb", "TB symptoms / abnormal CXR"], ["hbsag", "HBsAg positive"], ["hbc", "Anti-HBc positive (HBsAg negative)"], ["ritux", "Rituximab / B-cell depleting therapy"], ["hcv", "Anti-HCV positive"], ["vzv", "No varicella immunity"], ["live", "Needs live vaccine"], ["other", "Combined with other immunosuppressant"], ["strong", "From strongyloides-endemic area"]],
        (v, g) => {
          const p = v("pred"), w = v("wks"), L = [];
          if ((!isNaN(p) && (p < 0 || p > 2000)) || (!isNaN(w) && (w < 0 || w > 520))) return null;
          if (g("acttb")) L.push("<b>Exclude active TB first (sputum Xpert/culture, imaging) — do not start biologic.</b>");
          else if (g("ltbi")) L.push("Latent TB: start TPT (e.g. 3HP, 3HR, 6–9H); biologic after ≥ 1 month (or per local policy).");
          if (g("hbsag")) L.push("<b>HBsAg+: tenofovir/entecavir before therapy, continue 12–18 months after; hepatology.</b>");
          else if (g("hbc")) L.push(g("ritux") ? "<b>Anti-HBc+ with rituximab: antiviral prophylaxis.</b>" : "Anti-HBc+: monitor HBV DNA/ALT every 1–3 months, or prophylaxis.");
          if (g("hcv")) L.push("HCV: HCV RNA; treat with DAAs, hepatology.");
          if (g("vzv")) L.push("VZV non-immune: varicella vaccine ≥ 4 weeks before (live); post-exposure prophylaxis advice.");
          if (g("live")) L.push("Live vaccines ≥ 4 weeks before starting; none during therapy.");
          if (g("ritux")) L.push("Rituximab: complete vaccines ≥ 2 weeks before; responses poor for ~6 months after.");
          if (g("strong") && !isNaN(p) && p >= 20) L.push("Strongyloides: serology or empirical ivermectin before high-dose steroids.");
          if ((!isNaN(p) && p >= 20 && (isNaN(w) || w >= 4) && g("other")) || g("ritux")) L.push("<b>Consider PJP prophylaxis (co-trimoxazole).</b>");
          L.push("All: inactivated vaccines (influenza, pneumococcal, HBV, recombinant zoster, COVID) ideally ≥ 2 weeks before; HIV test.");
          return L;
        });
    },

    popancalc(el, U) {
      build(el, U, "Perioperative anaphylaxis: dosing", [["wt", "Weight (kg)", "e.g. 70"], ["bol", "Adrenaline boluses given", "e.g. 2"], ["sbp", "Current systolic BP (mmHg)", "e.g. 65"], ["base", "Baseline tryptase (µg/L)", "e.g. 5"], ["peak", "Acute tryptase (µg/L)", "e.g. 22"]],
        [["child", "Child"], ["beta", "On beta-blocker"], ["bronch", "Bronchospasm"]],
        (v, g) => {
          const w = v("wt"), b = v("bol"), s = v("sbp"), bt = v("base"), pk = v("peak"), L = [];
          if ((!isNaN(w) && (w < 1 || w > 250)) || (!isNaN(b) && (b < 0 || b > 50)) || (!isNaN(s) && (s < 0 || s > 300)) || (!isNaN(bt) && (bt < 0 || bt > 500)) || (!isNaN(pk) && (pk < 0 || pk > 2000))) return null;
          if (!isNaN(s) && s < 50) L.push("<b>Systolic &lt; 50: start CPR; adrenaline 1 mg (adult) per ALS.</b>");
          if (!isNaN(w)) {
            const child = g("child") || w < 40;
            L.push(child ? `IV adrenaline 1 µg/kg = ${w.toFixed(0)} µg boluses (IM 10 µg/kg = ${(Math.min(10 * w, 500)).toFixed(0)} µg).` : "IV adrenaline 50 µg boluses titrated (IM 0.5 mg if no IV).");
            L.push(`Crystalloid 20 mL/kg = ${(20 * w).toFixed(0)} mL, repeat as needed.`);
          }
          if (!isNaN(b) && b >= 2) L.push("<b>≥ 2 boluses: start adrenaline infusion; add noradrenaline/vasopressin if refractory.</b>");
          if (g("beta")) L.push("Beta-blocked: glucagon 1–2 mg IV every 5 min (adult).");
          if (g("bronch")) L.push("Bronchospasm: salbutamol (inhaled/IV), deepen anaesthesia cautiously.");
          if (!isNaN(bt) && !isNaN(pk)) { const thr = 1.2 * bt + 2; L.push(`Tryptase threshold ${thr.toFixed(1)} µg/L: acute ${pk} → ${pk > thr ? "<b>mast cell activation supported</b>" : "not met (does not exclude anaphylaxis)"}.`); }
          L.push("Tryptase at ~1 h, 2–4 h, ≥ 24 h; refer to allergy clinic; record all drugs given.");
          return L;
        });
    }
  });
})();
