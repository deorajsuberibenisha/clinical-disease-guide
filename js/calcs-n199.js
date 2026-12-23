/* Calculators for batch N-199 (23 Dec 2026): cpcheck, thrombtest, svtcalc, roscbundle, trcalc.
   Sources as named on each page: constrictive pericarditis reviews / Mayo criteria; ASH 2023 / ISTH thrombophilia testing;
   CALISTO / SVT guideline table; ERC-ESICM 2025 post-resuscitation; ESC/EACTS 2025 VHD. */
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

    cpcheck(el, U) {
      build(el, U, "Constriction vs restriction check", [["mv", "Mitral E respiratory variation (%)", "e.g. 30"], ["ep", "Medial e′ (cm/s)", "e.g. 10"], ["bnp", "BNP (pg/mL), optional", "e.g. 150"], ["thick", "Pericardial thickness on CT/MRI (mm)", "e.g. 5"]],
        [["bounce", "Septal bounce / respiratory septal shift"], ["hv", "Hepatic vein expiratory diastolic flow reversal"], ["calc", "Pericardial calcification"], ["kuss", "Kussmaul sign / pericardial knock"], ["lge", "CMR pericardial enhancement or CRP raised (active inflammation)"], ["tb", "TB history or TB suspected"], ["wall", "Thick myocardium / low-voltage (amyloid suspicion)"]],
        (v, g) => {
          const mv = v("mv"), ep = v("ep"), b = v("bnp"), t = v("thick"), L = [];
          if ((!isNaN(mv) && (mv < 0 || mv > 100)) || (!isNaN(ep) && (ep < 1 || ep > 30)) || (!isNaN(b) && (b < 0 || b > 50000)) || (!isNaN(t) && (t < 0 || t > 30))) return null;
          let c = 0, r = 0;
          if (g("bounce")) c += 2; if (g("hv")) c += 2; if (g("calc")) c += 2; if (g("kuss")) c++;
          if (!isNaN(mv)) { if (mv > 25) c++; else r++; }
          if (!isNaN(ep)) { if (ep >= 9) c++; else if (ep < 6) r += 2; }
          if (!isNaN(b)) { if (b > 600) r++; else if (b < 200) c++; }
          if (!isNaN(t) && t >= 4) c++;
          if (g("wall")) r += 2;
          if (!c && !r) { L.push("Enter echo/imaging findings and tick features."); return L; }
          L.push(`Constriction points ${c}, restriction points ${r}.`);
          if (c >= 3 && c > r) L.push("<b>Findings favour constrictive pericarditis.</b>");
          else if (r > c) L.push("<b>Findings favour restrictive cardiomyopathy — consider amyloid work-up.</b>");
          else L.push("Indeterminate — CMR/CT and simultaneous catheterisation.");
          if (c >= 3 && c > r) {
            if (g("lge")) L.push("Active inflammation: trial of anti-inflammatory therapy 2–3 months (transient constriction may resolve).");
            else L.push("Chronic constriction: refer for pericardiectomy before advanced NYHA class; diuretics meanwhile.");
            if (g("tb")) L.push("TB: complete antituberculous therapy; surgery if constriction persists/progresses.");
          }
          if (!isNaN(t) && t < 4 && c >= 3) L.push("Normal thickness does not exclude constriction.");
          return L;
        });
    },

    thrombtest(el, U) {
      build(el, U, "Should I test for inherited thrombophilia? (ASH 2023 / ISTH)", [["age", "Age at first VTE (years)", "e.g. 35"]],
        [["surg", "VTE provoked by surgery"], ["nonsurg", "VTE provoked by non-surgical major transient factor (immobility, trauma)"], ["preg", "VTE in pregnancy/postpartum or on oestrogen"], ["unprov", "Unprovoked VTE"], ["unusual", "Unusual site (cerebral, splanchnic)"], ["fam", "First-degree relative with VTE"], ["famhigh", "Relative has known high-risk thrombophilia (AT, PC, PS deficiency, homozygous/combined)"], ["famlow", "Relative has known heterozygous FVL or prothrombin variant only"], ["coc", "Considering COC/HRT or pregnancy prophylaxis decision"], ["acute", "Acute thrombosis now / on heparin or warfarin"]],
        (v, g) => {
          const a = v("age"), L = [];
          if (!isNaN(a) && (a < 0 || a > 110)) return null;
          if (g("surg")) L.push("<b>Surgery-provoked VTE: do not test.</b>");
          if (g("nonsurg")) L.push("Non-surgical transient provoked VTE: testing suggested (conditional) — may support extended anticoagulation if high-risk thrombophilia found.");
          if (g("preg")) L.push("VTE in pregnancy/postpartum/oestrogen: testing suggested (conditional).");
          if (g("unprov")) L.push("Unprovoked VTE: testing usually not needed — extended anticoagulation is already indicated; consider APS testing.");
          if (g("unusual")) L.push("Unusual-site thrombosis: test for APS, JAK2/MPN, PNH; inherited testing per specialist.");
          if (g("famhigh") && g("coc")) L.push("<b>Relative with high-risk thrombophilia and contraception/HRT/pregnancy decision: test is reasonable.</b>");
          else if (g("famlow")) L.push("Relative with heterozygous FVL/prothrombin only: testing not recommended.");
          else if (g("fam") && g("coc")) L.push("Family history (unknown thrombophilia) + COC decision: consider avoiding oestrogen rather than testing, or test if result would change choice.");
          if (!isNaN(a) && a < 50 && g("unprov") && g("fam")) L.push("Age &lt; 50, unprovoked, strong family history: ISTH suggests testing may be considered.");
          if (g("acute")) L.push("<b>Timing: defer AT/PC/PS functional tests until ≥ 3 months, off heparin (AT) and warfarin (PC/PS); genetic FVL/PT tests unaffected.</b>");
          if (!L.length) L.push("Tick the clinical scenario. General population testing before COC is not recommended.");
          L.push("Test only if the result will change management; a negative test does not exclude thrombophilia.");
          return L;
        });
    },

    svtcalc(el, U) {
      build(el, U, "Superficial vein thrombosis treatment", [["len", "Thrombus length (cm)", "e.g. 8"], ["dist", "Distance from saphenofemoral/popliteal junction (cm)", "e.g. 10"]],
        [["dvt", "Concurrent DVT or PE on scan"], ["above", "Above knee / great saphenous trunk"], ["risk", "Risk factors (prior VTE, cancer, recent surgery, no varicose veins, male)"], ["arm", "Arm / infusion-related phlebitis"], ["preg", "Pregnant"], ["mig", "Migratory / recurrent unexplained SVT"]],
        (v, g) => {
          const l = v("len"), d = v("dist"), L = [];
          if ((!isNaN(l) && (l < 0 || l > 100)) || (!isNaN(d) && (d < 0 || d > 100))) return null;
          if (g("mig")) L.push("Migratory SVT: look for cancer, Behçet, Buerger disease, thrombophilia.");
          if (g("arm")) { L.push("Infusion phlebitis: remove cannula, topical/oral NSAID, warm compress; anticoagulate only if extensive or DVT."); return L; }
          if (g("dvt")) { L.push("<b>DVT/PE present: therapeutic anticoagulation ≥ 3 months.</b>"); return L; }
          if (!isNaN(d) && d <= 3) { L.push("<b>Within 3 cm of junction: treat as DVT — therapeutic anticoagulation (≥ 6 weeks to 3 months).</b>"); return L; }
          if (isNaN(l)) { L.push("Enter thrombus length and distance from junction (duplex)."); return L; }
          if (l >= 5 || (g("risk") && g("above"))) L.push(`<b>${l >= 5 ? "≥ 5 cm" : "Higher risk"}: fondaparinux 2.5 mg daily for 45 days</b> (alternatives: prophylactic LMWH or rivaroxaban 10 mg).` + (g("preg") ? " Pregnancy: use LMWH." : ""));
          else L.push("&lt; 5 cm without risk factors: NSAID, warm compress, compression; repeat duplex in 7–10 days if symptoms extend.");
          return L;
        });
    },

    roscbundle(el, U) {
      build(el, U, "Post-ROSC bundle check (ERC-ESICM 2025)", [["spo2", "SpO₂ (%)", "e.g. 99"], ["map", "MAP (mmHg)", "e.g. 60"], ["co2", "PaCO₂ (kPa)", "e.g. 5.2"], ["t", "Temperature (°C)", "e.g. 37.9"], ["glu", "Glucose (mmol/L)", "e.g. 12"], ["hrs", "Hours since ROSC", "e.g. 20"]],
        [["coma", "Remains comatose"], ["stemi", "ST elevation / LBBB new"], ["unclear", "Cause unclear"], ["seiz", "Seizures / myoclonus"], ["sed", "Sedated / paralysed"]],
        (v, g) => {
          const s = v("spo2"), m = v("map"), c = v("co2"), t = v("t"), gl = v("glu"), h = v("hrs"), L = [];
          if ((!isNaN(s) && (s < 40 || s > 100)) || (!isNaN(m) && (m < 10 || m > 200)) || (!isNaN(c) && (c < 1 || c > 20)) || (!isNaN(t) && (t < 25 || t > 43)) || (!isNaN(gl) && (gl < 0.5 || gl > 60)) || (!isNaN(h) && (h < 0 || h > 1000))) return null;
          if (!isNaN(s)) L.push(s > 98 ? "SpO₂ &gt; 98%: reduce FiO₂ (target 94–98%)." : s < 94 ? "<b>SpO₂ &lt; 94%: increase oxygen/ventilation.</b>" : "SpO₂ on target.");
          if (!isNaN(m)) L.push(m < 65 ? "<b>MAP &lt; 65: fluids/noradrenaline; echo.</b>" : "MAP ≥ 65 on target.");
          if (!isNaN(c)) L.push(c < 4.5 ? "Hypocapnia: reduce ventilation (target normocapnia 4.5–6 kPa)." : c > 6 ? "Hypercapnia: increase ventilation (target 4.5–6 kPa)." : "PaCO₂ normocapnic.");
          if (!isNaN(t)) L.push(t > 37.5 ? "<b>Temperature &gt; 37.5 °C: active fever prevention (antipyretic, device).</b>" : t < 32 ? "Hypothermia &lt; 32 °C: rewarm cautiously." : "Temperature controlled (≤ 37.5).");
          if (!isNaN(gl)) L.push(gl > 10 ? "Glucose &gt; 10: insulin (target ~7.8–10)." : gl < 4 ? "<b>Hypoglycaemia: treat.</b>" : "Glucose acceptable.");
          if (g("stemi")) L.push("<b>STEMI: emergency coronary angiography.</b>");
          if (g("unclear")) L.push("Cause unclear: CT head ± CT pulmonary angiogram; echo.");
          if (g("seiz")) L.push("Seizures: EEG; levetiracetam/valproate, sedation.");
          if (g("coma")) {
            if (!isNaN(h) && h < 72) L.push(`Comatose at ${h} h: too early to prognosticate; continue fever prevention to ≥ 72 h.`);
            else if (!isNaN(h)) L.push("≥ 72 h: multimodal prognostication " + (g("sed") ? "<b>after sedation cleared</b> " : "") + "— pupils/corneal reflexes, SSEP N20, NSE, EEG, CT/MRI.");
          }
          if (!L.length) L.push("Enter post-ROSC values to check against targets.");
          return L;
        });
    },

    trcalc(el, U) {
      build(el, U, "Tricuspid regurgitation decision helper", [["vc", "Vena contracta (mm)", "e.g. 8"], ["ann", "Tricuspid annulus diameter (mm)", "e.g. 42"], ["pasp", "PA systolic pressure (mmHg)", "e.g. 45"]],
        [["sev", "Severe or greater TR on integrated echo"], ["mod", "Moderate TR"], ["left", "Left-sided valve surgery planned"], ["sym", "Symptomatic (RHF, oedema)"], ["rvd", "Severe RV dysfunction"], ["hirisk", "High surgical risk"], ["ie", "Endocarditis / vegetation"]],
        (v, g) => {
          const vc = v("vc"), a = v("ann"), p = v("pasp"), L = [];
          if ((!isNaN(vc) && (vc < 0 || vc > 30)) || (!isNaN(a) && (a < 15 || a > 80)) || (!isNaN(p) && (p < 5 || p > 150))) return null;
          const severe = g("sev") || (!isNaN(vc) && vc >= 7);
          if (!isNaN(vc)) L.push(vc >= 7 ? "Vena contracta ≥ 7 mm: severe TR." : vc >= 3 ? "Vena contracta 3–6.9 mm: moderate range." : "Vena contracta &lt; 3 mm: mild.");
          if (!isNaN(p) && p > 60) L.push("PASP &gt; 60: significant pulmonary hypertension — assess cause, worse outcome after TR intervention.");
          if (g("left")) {
            if (severe) L.push("<b>Severe TR at left-sided surgery: concomitant tricuspid repair (class I).</b>");
            else if ((g("mod") || (!isNaN(vc) && vc >= 3)) && !isNaN(a) && a >= 40) L.push("<b>Moderate TR + annulus ≥ 40 mm: concomitant repair should be considered (IIa).</b>");
            else if (!isNaN(a) && a >= 40) L.push("Annulus ≥ 40 mm with mild TR: consider repair (lower-grade recommendation).");
            else L.push("Tricuspid intervention not routinely needed at left-sided surgery.");
          } else if (severe) {
            if (g("rvd")) L.push("Severe RV dysfunction: high risk — Heart Team; medical/palliative may be best.");
            else if (g("sym")) L.push(g("hirisk") ? "<b>Symptomatic severe TR, high surgical risk: transcatheter therapy (IIa) via Heart Team.</b>" : "<b>Symptomatic severe isolated TR: surgery before RV failure (Heart Team).</b>");
            else L.push("Asymptomatic severe TR: diuretics as needed, echo 6–12 monthly; consider surgery if progressive RV dilatation.");
          }
          if (g("ie")) L.push("Endocarditis: antibiotics; surgery if persistent bacteraemia, vegetation &gt; 20 mm with emboli, or refractory RHF.");
          if (!L.length) L.push("Enter echo measurements and tick findings.");
          L.push("Treat AF, pulmonary hypertension and left heart disease; loop diuretic ± MRA for congestion.");
          return L;
        });
    }
  });
})();
