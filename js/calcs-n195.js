/* Calculators for batch N-195 (23 Dec 2026): bpdcalc, cnschildcheck, hbcalc, sacalc, rccheck.
   Sources as named on each page: Jensen 2019 BPD grading; HeadSmart/RCPCH red flags; CHIC hepatoblastoma
   risk inputs (simplified); BSR hot swollen joint guideline; HAS 2023 / AAOS 2025 / BJSM rotator cuff. */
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

    bpdcalc(el, U) {
      build(el, U, "BPD grade at 36 weeks PMA (Jensen 2019)", [["ga", "Gestational age at birth (weeks)", "e.g. 26"], ["pma", "Current postmenstrual age (weeks)", "e.g. 36"], ["flow", "Nasal cannula flow (L/min, 0 if none)", "e.g. 1"]],
        [["cpap", "On CPAP / NIPPV / high-flow &gt; 2 L/min"], ["vent", "Invasive mechanical ventilation"], ["ph", "Echo evidence of pulmonary hypertension"]],
        (v, g) => {
          const ga = v("ga"), pma = v("pma"), f = v("flow"), L = [];
          if ((!isNaN(ga) && (ga < 22 || ga > 42)) || (!isNaN(pma) && (pma < 22 || pma > 60)) || (!isNaN(f) && (f < 0 || f > 15))) return null;
          if (!isNaN(ga) && ga >= 32) L.push("Born ≥ 32 weeks: BPD definition applies mainly to &lt; 32 weeks.");
          if (!isNaN(pma) && pma < 36) { L.push(`PMA ${pma} weeks: grade at 36 weeks. Prevention bundle: CPAP, caffeine, SpO₂ 90–94%, nutrition; consider DART if ventilated after day 7.`); return L; }
          let grade = "no BPD";
          if (g("vent")) grade = "grade 3";
          else if (g("cpap") || (!isNaN(f) && f > 2)) grade = "grade 2";
          else if (!isNaN(f) && f > 0) grade = "grade 1";
          L.push(`<b>${grade === "no BPD" ? "No BPD (room air)" : "BPD " + grade}</b>.`);
          if (grade !== "no BPD") L.push("Echo for pulmonary hypertension; nutrition optimisation; plan home oxygen/weaning; RSV prophylaxis; neurodevelopmental follow-up.");
          if (g("ph")) L.push("<b>BPD-PH: target SpO₂ 92–95%, cardiology (sildenafil), avoid hypoxaemia.</b>");
          return L;
        });
    },

    cnschildcheck(el, U) {
      build(el, U, "Childhood brain tumour red flags (HeadSmart-style)", [["age", "Age (years)", "e.g. 6"], ["wk", "Symptom duration (weeks)", "e.g. 4"]],
        [["head", "Persistent/recurrent headache (esp. morning or waking)"], ["vom", "Persistent/morning vomiting"], ["eye", "Squint, abnormal eye movements, reduced vision, papilloedema"], ["gait", "Abnormal gait, balance, coordination, head tilt"], ["seiz", "New seizure"], ["endo", "Growth failure, early/delayed puberty, polyuria/polydipsia"], ["beh", "Behaviour change, lethargy, regression"], ["head0", "Increasing head circumference / bulging fontanelle (infant)"], ["risk", "Predisposition (NF1, TSC, prior cranial RT, family cancer syndrome)"]],
        (v, g) => {
          const a = v("age"), w = v("wk"), L = [];
          if ((!isNaN(a) && (a < 0 || a > 19)) || (!isNaN(w) && (w < 0 || w > 520))) return null;
          const n = ["head", "vom", "eye", "gait", "seiz", "endo", "beh", "head0"].filter(g).length;
          const neuro = g("eye") || g("gait") || g("head0");
          if (neuro || (g("head") && g("vom")) || n >= 3) L.push(`<b>${n} red flag(s) incl. high-risk features: same-day assessment and imaging (MRI preferred).</b>`);
          else if (n >= 1) L.push(`${n} red flag(s): full neuro exam + fundoscopy; specialist review/imaging within 2 weeks.`);
          else L.push("No red flags ticked; safety-net — symptoms may fluctuate.");
          if (g("risk")) L.push("Predisposition: lower threshold for imaging.");
          if (g("head") && !isNaN(a) && a < 4) L.push("Headache under 4 years is a red flag in itself.");
          if (!isNaN(w) && w >= 4 && n) L.push("Symptoms ≥ 4 weeks: avoid further delay.");
          return L;
        });
    },

    hbcalc(el, U) {
      build(el, U, "Hepatoblastoma risk (simplified CHIC-style)", [["age", "Age (years)", "e.g. 1.5"], ["pretext", "PRETEXT group (1–4)", "e.g. 2"], ["afp", "AFP (ng/mL)", "e.g. 250000"]],
        [["mets", "Distant metastases"], ["annot", "Annotation factors (V/P/E/F/R/C/N positive)"], ["scu", "Small cell undifferentiated histology"], ["resect", "Resectable at diagnosis"]],
        (v, g) => {
          const a = v("age"), p = v("pretext"), afp = v("afp"), L = [];
          if ((!isNaN(a) && (a < 0 || a > 19)) || (!isNaN(p) && (p < 1 || p > 4 || p % 1 !== 0)) || (!isNaN(afp) && (afp < 0 || afp > 1e8))) return null;
          if (isNaN(p)) return ["Enter PRETEXT group."];
          let grp;
          if (g("mets") || (!isNaN(afp) && afp < 100) || (!isNaN(a) && a >= 8)) grp = "high";
          else if (p === 4 || g("annot") || (!isNaN(a) && a >= 3)) grp = "intermediate";
          else if ((p === 1 || p === 2) && g("resect")) grp = "very low";
          else grp = "low";
          L.push(`Estimated risk group: <b>${grp}</b> (verify with full CHIC criteria).`);
          if (!isNaN(afp) && afp < 100) L.push("AFP &lt; 100 ng/mL: poor prognostic factor — confirm histology (exclude other tumours).");
          if (g("scu")) L.push("Small cell undifferentiated histology: adverse.");
          L.push(grp === "very low" ? "Upfront resection may suffice; limited chemotherapy." : grp === "low" ? "Cisplatin-based neoadjuvant chemotherapy then resection." : grp === "intermediate" ? "Intensified cisplatin-based therapy; early transplant-centre review." : "Intensive multi-agent chemotherapy; resection of primary and metastases; transplant evaluation.");
          if (p === 4) L.push("PRETEXT IV: refer to liver transplant centre early.");
          return L;
        });
    },

    sacalc(el, U) {
      build(el, U, "Hot swollen joint — septic arthritis helper", [["wcc", "Synovial WCC (×10⁶/L)", "e.g. 60000"], ["crp", "CRP (mg/L)", "e.g. 120"], ["age", "Age (years)", "e.g. 72"]],
        [["septic", "Systemic sepsis / shock"], ["gram", "Gram stain positive"], ["cryst", "Crystals seen"], ["prost", "Prosthetic joint"], ["ra", "Rheumatoid arthritis"], ["dm", "Diabetes / immunosuppression"], ["inj", "Recent joint surgery or injection"], ["ivdu", "IV drug use"], ["gc", "Young sexually active, pustules/tenosynovitis"], ["mrsa", "MRSA risk"]],
        (v, g) => {
          const w = v("wcc"), c = v("crp"), a = v("age"), L = [];
          if ((!isNaN(w) && (w < 0 || w > 1000000)) || (!isNaN(c) && (c < 0 || c > 700)) || (!isNaN(a) && (a < 15 || a > 110))) return null;
          if (g("septic")) L.push("<b>Septic patient: give IV antibiotics now (after blood cultures); aspirate as soon as possible.</b>");
          else L.push("Aspirate joint (Gram, culture, WCC, crystals) and take blood cultures before antibiotics.");
          if (g("prost")) L.push("<b>Prosthetic joint: urgent orthopaedic referral; avoid blind antibiotics if stable.</b>");
          const rf = ["ra", "dm", "inj", "ivdu", "prost"].filter(g).length + (!isNaN(a) && a > 80 ? 1 : 0);
          if (rf) L.push(`${rf} risk factor(s) for septic arthritis.`);
          if (g("gram")) L.push("<b>Gram stain positive: treat as septic arthritis; drainage (aspiration/washout).</b>");
          else if (!isNaN(w)) L.push(w >= 50000 ? `Synovial WCC ${w}: high — septic arthritis likely (treat pending culture).` : w >= 20000 ? `WCC ${w}: inflammatory range — septic not excluded.` : `WCC ${w}: lower — sepsis less likely but not excluded.`);
          if (g("cryst")) L.push("Crystals do not exclude infection — await culture if suspicion.");
          L.push(`Empirical (per local policy): ${g("mrsa") ? "vancomycin" : "flucloxacillin (or cefazolin)"}${g("gc") || (!isNaN(a) && a > 60) ? " ± ceftriaxone (gonococcal/Gram-negative risk)" : ""}.`);
          if (!isNaN(c) && c < 10 && !g("gram")) L.push("Normal CRP makes sepsis less likely but does not exclude it.");
          return L;
        });
    },

    rccheck(el, U) {
      build(el, U, "Rotator cuff pathway", [["age", "Age (years)", "e.g. 52"], ["wk", "Weeks of conservative care completed", "e.g. 0"]],
        [["trauma", "Acute onset after fall/injury"], ["weak", "Marked weakness / cannot lift arm"], ["arc", "Painful arc 60–120°"], ["night", "Night pain"], ["passive", "Loss of passive external rotation"], ["red", "Red flags (fever, mass, weight loss, dislocation, neuro deficit)"], ["inj", "≥ 2 previous steroid injections"], ["ft", "Full-thickness tear on imaging"]],
        (v, g) => {
          const a = v("age"), w = v("wk"), L = [];
          if ((!isNaN(a) && (a < 12 || a > 105)) || (!isNaN(w) && (w < 0 || w > 520))) return null;
          if (g("red")) { L.push("<b>Red flags: urgent investigation (infection, tumour, unreduced dislocation, neurological).</b>"); return L; }
          if (g("passive")) L.push("Loss of passive external rotation: consider frozen shoulder or glenohumeral OA (X-ray).");
          if (g("trauma") && g("weak")) L.push(`<b>Possible acute traumatic tear${!isNaN(a) && a < 65 ? " in patient &lt; 65" : ""}: urgent ultrasound/MRI and orthopaedic referral for early repair.</b>`);
          else if (g("arc") || g("night")) {
            L.push("Likely rotator cuff tendinopathy: education, analgesia, 12-week progressive exercise physiotherapy.");
            L.push(g("inj") ? "Avoid further steroid injections." : "Subacromial steroid injection may help short-term to enable rehabilitation.");
          }
          if (!isNaN(w) && w >= 12) L.push(g("ft") ? "Failed conservative care with full-thickness tear: orthopaedic opinion on repair." : "Failed conservative care: imaging (US/MRI) and specialist review; surgery has no proven benefit without full-thickness tear.");
          L.push("Avoid routine PRP injections.");
          return L;
        });
    }
  });
})();
