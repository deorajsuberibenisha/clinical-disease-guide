/* Calculators for batch N-174 (23 Dec 2026): sbscheck, sibocheck, hpscheck, plecheck, richeck.
   Sources as named on each page: ESPEN chronic intestinal failure 2016/2023; ACG SIBO 2020 (H2 >= 20 ppm, CH4 >= 10 ppm);
   HPS reviews (A-a >= 15, >= 20 if > 64 y; contrast echo); StatPearls PLE (faecal A1AT clearance < 13 mL/24 h); renal infarction reviews. */
(function () {
  const chk = (k, t) => `<label class="chk"><input type="checkbox" data-k="${k}">${t}</label>`;
  const num = (k, t, ph) => `<label>${t}<input type="number" inputmode="decimal" data-k="${k}" placeholder="${ph}"></label>`;
  const ul = L => `<ul style="margin:0;padding-left:18px">${L.map(x => `<li>${x}</li>`).join("")}</ul>`;
  const build = (el, U, title, nums, checks, fn) => {
    el.innerHTML = `<h4>${title}</h4>${nums.length ? `<div class="row">${nums.map(a => num(...a)).join("")}</div>` : ""}<div class="checks">${checks.map(a => chk(...a)).join("")}</div><div class="out" aria-live="polite"></div>`;
    const out = U.$(".out", el), v = k => parseFloat(U.$(`[data-k=${k}]`, el).value), g = k => U.$(`[data-k=${k}]`, el).checked;
    const go = () => { const r = fn(v, g); out.innerHTML = ul(r === null ? ["Check values."] : r); };
    el.addEventListener("input", go); el.addEventListener("change", go); go();
  };

  window.EXTRA_CALCS = Object.assign(window.EXTRA_CALCS || {}, {

    sbscheck(el, U) {
      build(el, U, "Short bowel output tool", [["out", "Stoma/stool output (mL/24 h)", "e.g. 2500"], ["len", "Remaining small bowel (cm)", "e.g. 120"], ["una", "Urine sodium (mmol/L)", "e.g. 15"], ["mg", "Serum magnesium (mmol/L)", "e.g. 0.6"]],
        [["jej", "End jejunostomy (no colon)"], ["colon", "Colon in continuity"], ["water", "Drinking large volumes of water/tea"], ["aki", "AKI / postural dizziness"], ["fever", "Fever on parenteral nutrition"], ["conf", "Confusion / ataxia after carbohydrate (colon present)"]],
        (v, g) => {
          const o = v("out"), l = v("len"), na = v("una"), mg = v("mg"), L = [];
          if ((!isNaN(o) && (o < 0 || o > 15000)) || (!isNaN(l) && (l < 0 || l > 800)) || (!isNaN(na) && (na < 0 || na > 300)) || (!isNaN(mg) && (mg < 0.1 || mg > 3))) return null;
          if (g("fever")) L.push("<b>Fever on PN: treat as catheter-related bloodstream infection</b> — paired cultures, antibiotics.");
          if (!isNaN(l)) L.push(l < 100 && g("jej") ? `Remaining ${l} cm with jejunostomy: <b>likely PN/IV fluid-dependent</b> — intestinal failure centre.` : l < 60 && g("colon") ? `Remaining ${l} cm with colon: likely PN-dependent at least initially.` : `Remaining ${l} cm: may achieve enteral autonomy with optimisation.`);
          if (!isNaN(o)) {
            if (o > 1500) {
              L.push(`<b>High output (${o} mL/day)</b>: restrict hypotonic oral fluid to &lt; 1 L/day; give glucose-electrolyte ORS (Na ≥ 90 mmol/L); loperamide before meals (titrate high), PPI${o > 3000 ? "; consider codeine/octreotide and IV fluids" : ""}.`);
              if (g("water")) L.push("Drinking plain water increases sodium loss — switch to ORS.");
            } else L.push(`Output ${o} mL/day: acceptable; continue diet and monitoring.`);
          }
          if ((!isNaN(na) && na < 20) || g("aki")) L.push("<b>Sodium/water depletion</b> (urine Na &lt; 20 or AKI): IV 0.9% saline, then oral strategy above.");
          if (!isNaN(mg) && mg < 0.7) L.push(`Low magnesium (${mg}): replace (oral may worsen output — IV/SC if severe); correct sodium depletion (secondary hyperaldosteronism) first.`);
          if (g("conf") && g("colon")) L.push("<b>Possible D-lactic acidosis</b>: reduce simple carbohydrate, oral antibiotics, check anion gap.");
          if (g("colon")) L.push("Colon present: low-oxalate diet, complex carbohydrate (oxalate stones risk).");
          if (!L.length) L.push("Enter values.");
          return L;
        });
    },

    sibocheck(el, U) {
      build(el, U, "SIBO checker", [["h2", "Hydrogen rise above baseline (ppm)", "e.g. 25"], ["ch4", "Methane peak (ppm)", "e.g. 4"]],
        [["bloat", "Bloating, flatulence, diarrhoea"], ["constip", "Constipation predominant"], ["dysmot", "Dysmotility (scleroderma, diabetic neuropathy, opioids)"], ["anat", "Surgery/strictures/blind loop/diverticula"], ["achlor", "Achlorhydria / immunodeficiency"], ["b12", "Low B12 or weight loss"], ["ppionly", "Only risk is PPI use, no symptoms"], ["redflag", "Red flags (bleeding, anaemia, age &gt; 50 new symptoms)"]],
        (v, g) => {
          const h = v("h2"), m = v("ch4"), L = [];
          if ((!isNaN(h) && (h < -50 || h > 500)) || (!isNaN(m) && (m < 0 || m > 500))) return null;
          if (g("redflag")) L.push("<b>Red flags: investigate first</b> (endoscopy/colonoscopy, coeliac serology, stool tests).");
          if (g("ppionly")) L.push("ACG does not suggest breath testing in asymptomatic PPI users.");
          const risk = ["dysmot", "anat", "achlor"].filter(g).length;
          const hpos = !isNaN(h) && h >= 20, mpos = !isNaN(m) && m >= 10;
          if (hpos) L.push(`H₂ rise ${h} ppm (≥ 20): <b>positive for SIBO</b>.`);
          if (mpos) L.push(`CH₄ ${m} ppm (≥ 10): <b>intestinal methanogen overgrowth</b>${g("constip") ? " — fits constipation" : ""}.`);
          if (!isNaN(h) && !hpos && !mpos) L.push("Breath test negative — consider IBS, lactose intolerance, bile acid diarrhoea, coeliac, giardiasis.");
          if (isNaN(h) && isNaN(m) && (g("bloat") || g("constip"))) L.push(risk ? "Symptoms + risk factor: glucose/lactulose breath test, or empirical antibiotic trial if testing unavailable." : "No risk factor: IBS more likely; breath test optional.");
          if (hpos || mpos || (risk && g("bloat"))) L.push("Treat: rifaximin 550 mg tds ~14 days (alternatives metronidazole, ciprofloxacin); address cause (stop opioids, prokinetic, surgery).");
          if (g("b12")) L.push("Check and replace B12; assess nutrition (fat-soluble vitamins).");
          if (!L.length) L.push("Enter breath test values or tick features.");
          return L;
        });
    },

    hpscheck(el, U) {
      build(el, U, "HPS / PoPH tool", [["pao2", "PaO2 on air (mmHg)", "e.g. 65"], ["paco2", "PaCO2 (mmHg)", "e.g. 32"], ["age", "Age (years)", "e.g. 55"], ["pasp", "Echo PASP (mmHg)", "e.g. 35"], ["mpap", "mPAP on right heart catheter (mmHg)", "e.g. 22"]],
        [["liver", "Cirrhosis / portal hypertension"], ["bub", "Late left-heart bubbles on contrast echo (≥ 3 beats)"], ["early", "Bubbles within 3 beats (intracardiac shunt)"], ["ortho", "SpO2 falls on standing (orthodeoxia)"], ["lung", "Significant lung disease"], ["bb", "On non-selective beta-blocker"]],
        (v, g) => {
          const p = v("pao2"), c = v("paco2"), a = v("age"), s = v("pasp"), mp = v("mpap"), L = [];
          if ((!isNaN(p) && (p < 20 || p > 150)) || (!isNaN(c) && (c < 10 || c > 100)) || (!isNaN(a) && (a < 0 || a > 110)) || (!isNaN(s) && (s < 5 || s > 150)) || (!isNaN(mp) && (mp < 5 || mp > 100))) return null;
          let aa = NaN;
          if (!isNaN(p) && !isNaN(c)) { aa = 150 - c / 0.8 - p; const thr = !isNaN(a) && a > 64 ? 20 : 15; L.push(`A-a gradient ≈ <b>${Math.round(aa)} mmHg</b> (sea level, FiO2 0.21) — ${aa >= thr ? "raised" : "normal"} (threshold ${thr}).`); }
          if (g("early")) L.push("Early bubbles: <b>intracardiac shunt</b> (PFO/ASD) rather than HPS.");
          if (g("liver") && g("bub") && !isNaN(aa) && aa >= 15) {
            const sev = p >= 80 ? "mild" : p >= 60 ? "moderate" : p >= 50 ? "severe" : "very severe";
            L.push(`<b>Hepatopulmonary syndrome — ${sev}</b> (PaO2 ${p}). Oxygen as needed; liver transplant evaluation${p < 60 ? " (severe — prioritisation/MELD exception in some systems)" : ""}.`);
          } else if (g("liver") && (g("ortho") || (!isNaN(aa) && aa >= 15))) L.push("Possible HPS — perform contrast (bubble) echocardiography.");
          if (g("lung")) L.push("Lung disease present: HPS may coexist — interpret A-a gradient carefully.");
          if (!isNaN(s) && s > 45 && g("liver")) L.push(`PASP ${s}: <b>suspect portopulmonary hypertension</b> — right heart catheterisation.`);
          if (!isNaN(mp) && mp > 20 && g("liver")) {
            L.push(`mPAP ${mp}: pulmonary hypertension (PoPH if PVR raised and PAWP ≤ 15). ${mp >= 50 ? "<b>mPAP ≥ 50: liver transplant generally contraindicated</b> until treated." : mp >= 35 ? "Moderate–severe: PAH therapy before transplant." : "Mild."}`);
            if (g("bb")) L.push("Consider stopping non-selective beta-blocker in significant PoPH.");
          }
          if (!L.length) L.push("Enter blood gas/echo values and tick features.");
          return L;
        });
    },

    plecheck(el, U) {
      build(el, U, "Protein-losing enteropathy checker", [["alb", "Serum albumin (g/L)", "e.g. 22"], ["upcr", "Urine protein:creatinine (mg/mmol)", "e.g. 20"], ["a1at", "Faecal A1AT clearance (mL/24 h)", "e.g. 40"], ["lym", "Lymphocytes (×10⁹/L)", "e.g. 0.8"]],
        [["liver", "Liver disease / INR raised"], ["diar", "Diarrhoea"], ["igg", "Low immunoglobulins"], ["fontan", "Fontan circulation / right heart failure"], ["jvp", "Raised JVP, Kussmaul sign"], ["gi", "IBD, coeliac or other mucosal disease known"]],
        (v, g) => {
          const al = v("alb"), up = v("upcr"), a1 = v("a1at"), ly = v("lym"), L = [];
          if ((!isNaN(al) && (al < 5 || al > 60)) || (!isNaN(up) && (up < 0 || up > 3000)) || (!isNaN(a1) && (a1 < 0 || a1 > 1000)) || (!isNaN(ly) && (ly < 0 || ly > 50))) return null;
          if (!isNaN(al) && al >= 35) return ["Albumin normal — PLE unlikely."];
          if (!isNaN(up) && up > 300) L.push("Heavy proteinuria: <b>nephrotic syndrome</b> explains low albumin.");
          if (g("liver")) L.push("Liver disease: reduced synthesis may explain low albumin.");
          if (!isNaN(a1)) L.push(a1 > (g("diar") ? 56 : 24) ? `Faecal A1AT clearance ${a1}: <b>protein-losing enteropathy confirmed</b>.` : a1 > 13 ? `A1AT clearance ${a1}: borderline (normal &lt; 13; higher threshold with diarrhoea).` : "Normal faecal A1AT clearance — PLE unlikely.");
          else if ((isNaN(up) || up <= 300) && !g("liver")) L.push("Low albumin without proteinuria or liver disease: <b>check faecal alpha-1 antitrypsin</b>.");
          const lymph = (!isNaN(ly) && ly < 1.0) || g("igg");
          if (g("fontan") || g("jvp")) L.push("Cardiac/lymphatic cause: Fontan PLE or constrictive pericarditis/right heart failure — echo, cardiology.");
          else if (lymph) L.push("Lymphopenia/low IgG: <b>lymphatic PLE</b> (intestinal lymphangiectasia, lymphoma, TB) — endoscopy, MR lymphangiography; low-fat MCT diet.");
          if (g("gi")) L.push("Mucosal disease: treat IBD/coeliac/infection.");
          if (L.length) L.push("Supportive: high-protein diet, diuretics, compression; albumin gives only temporary benefit.");
          else L.push("Enter values.");
          return L;
        });
    },

    richeck(el, U) {
      build(el, U, "Renal infarction checker", [["ldh", "LDH (U/L)", "e.g. 900"], ["uln", "LDH upper limit of normal (U/L)", "e.g. 250"], ["hrs", "Hours since pain onset", "e.g. 8"]],
        [["pain", "Sudden constant flank/abdominal pain"], ["af", "Atrial fibrillation (or off/subtherapeutic anticoagulation)"], ["haem", "Haematuria"], ["nostone", "No stone/hydronephrosis on imaging"], ["aki", "Rising creatinine"], ["single", "Single functioning kidney or bilateral"], ["ct", "Contrast CT shows wedge-shaped defect"], ["young", "Young, no AF (consider dissection/APS/FMD)"]],
        (v, g) => {
          const l = v("ldh"), u = v("uln") || 250, h = v("hrs"), L = [];
          if ((!isNaN(l) && (l < 0 || l > 20000)) || (!isNaN(u) && (u < 50 || u > 2000)) || (!isNaN(h) && (h < 0 || h > 720))) return null;
          if (g("ct")) {
            L.push("<b>Renal infarction confirmed</b>: start anticoagulation (heparin → DOAC/warfarin); find source (ECG/Holter, echo).");
            if (g("single") || (!isNaN(h) && h < 6)) L.push("<b>Single kidney/bilateral or early presentation: urgent interventional radiology</b> for thrombectomy/catheter thrombolysis.");
            if (g("young")) L.push("No AF: screen for dissection, fibromuscular dysplasia, antiphospholipid syndrome, endocarditis, cocaine.");
            return L;
          }
          let s = 0; ["pain", "af", "haem", "nostone", "aki"].forEach(k => g(k) && s++);
          const ldhHigh = !isNaN(l) && l > 2 * u; if (ldhHigh) s++;
          if (!s) return ["Tick features or enter LDH."];
          if (ldhHigh) L.push(`LDH ${l} (&gt; 2× ULN): supports infarction (also haemolysis, MI, mesenteric ischaemia).`);
          L.push(s >= 4 ? "<b>High suspicion of renal infarction</b> — contrast-enhanced CT (not non-contrast KUB) now." : s >= 2 ? "Possible renal infarction — contrast CT if no alternative diagnosis." : "Low suspicion — consider stones, pyelonephritis.");
          if (g("af") && s >= 3) L.push("AF patient: consider starting anticoagulation while awaiting CT if no contraindication.");
          return L;
        });
    }
  });
})();
