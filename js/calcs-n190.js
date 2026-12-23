/* Calculators for batch N-190 (23 Dec 2026): mbdcalc, hypercalccalc, hyponacalc, fhcalc, htgcalc.
   Sources as named on each page: KDIGO 2017 CKD-MBD; Society for Endocrinology hypercalcaemia emergency
   guidance; ESE/ESICM/ERBP 2014 hyponatraemia; NICE CG71 FH (Dutch Lipid Clinic score); ESC/EAS TG thresholds. */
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

    mbdcalc(el, U) {
      build(el, U, "CKD-MBD helper (KDIGO 2017)", [["ca", "Adjusted calcium (mmol/L)", "e.g. 2.3"], ["po4", "Phosphate (mmol/L)", "e.g. 2.0"], ["pth", "PTH (pmol/L)", "e.g. 60"], ["vd", "25-OH vitamin D (nmol/L)", "e.g. 35"]],
        [["dial", "On dialysis (G5D)"], ["cabind", "On calcium-based binder"], ["child", "Child"]],
        (v, g) => {
          const c = v("ca"), p = v("po4"), h = v("pth"), d = v("vd"), L = [];
          if ((!isNaN(c) && (c < 1 || c > 4.5)) || (!isNaN(p) && (p < 0.2 || p > 6)) || (!isNaN(h) && (h < 0 || h > 500)) || (!isNaN(d) && (d < 0 || d > 500))) return null;
          if (isNaN(c) && isNaN(p) && isNaN(h)) return ["Enter calcium, phosphate and/or PTH."];
          if (!isNaN(p)) L.push(p > 1.5 ? `Phosphate ${p}: raised — dietary phosphate limit; binder if persistently high (${g("child") ? "calcium-based first line in children" : "prefer non-calcium binder e.g. sevelamer"}).` : `Phosphate ${p}: acceptable — no pre-emptive binder.`);
          if (!isNaN(c)) { if (c > 2.6) L.push(`Calcium ${c}: high${g("cabind") ? " — <b>stop/reduce calcium-based binder</b>" : ""}; review calcitriol.`); else if (c < 2.1) L.push(`Calcium ${c}: low — correct if symptomatic; mild asymptomatic hypocalcaemia on calcimimetic tolerated.`); else L.push(`Calcium ${c}: normal range — keep.`); }
          if (!isNaN(d) && d < 50) L.push(`Vitamin D ${d}: deficient/insufficient — cholecalciferol.`);
          if (!isNaN(h)) {
            if (g("dial")) { const uln = 7; L.push(h > 9 * uln ? `PTH ${h} pmol/L (&gt; 9× ULN): calcitriol/analogue or calcimimetic; consider parathyroidectomy if refractory.` : h < 2 * uln ? `PTH ${h}: below ~2× ULN — risk of adynamic bone; reduce suppressive therapy.` : `PTH ${h}: within ~2–9× ULN range used in dialysis.`); }
            else if (h > 7) L.push(`PTH ${h} pmol/L raised: address phosphate, calcium, vitamin D first; avoid routine calcitriol in non-dialysis CKD.`);
          }
          return L;
        });
    },

    hypercalccalc(el, U) {
      build(el, U, "Hypercalcaemia helper", [["ca", "Total calcium (mmol/L)", "e.g. 3.4"], ["alb", "Albumin (g/L)", "e.g. 32"], ["egfr", "eGFR (mL/min/1.73m²)", "e.g. 45"]],
        [["sym", "Symptomatic (confusion, vomiting, dehydration)"], ["pthhigh", "PTH high or inappropriately normal"], ["pthlow", "PTH suppressed"], ["hf", "Heart failure"], ["thiaz", "On thiazide / calcium / vitamin D / lithium"]],
        (v, g) => {
          const c = v("ca"), a = v("alb"), e = v("egfr"), L = [];
          if ((!isNaN(c) && (c < 1 || c > 6)) || (!isNaN(a) && (a < 5 || a > 60)) || (!isNaN(e) && (e < 2 || e > 200))) return null;
          if (isNaN(c)) return ["Enter calcium."];
          const adj = !isNaN(a) ? Math.round((c + 0.02 * (40 - a)) * 100) / 100 : c;
          const sev = adj > 3.5 ? "severe" : adj >= 3.0 ? "moderate" : adj > 2.6 ? "mild" : "not hypercalcaemic";
          L.push(`Adjusted calcium ${adj} mmol/L: <b>${sev}</b>.`);
          if (adj <= 2.6) return L;
          if (g("thiaz")) L.push("Stop thiazide/calcium/vitamin D/lithium if possible.");
          if (sev === "severe" || g("sym")) {
            L.push(`IV 0.9% saline${g("hf") ? " cautiously with close fluid monitoring (heart failure)" : " (e.g. 4–6 L/24 h if tolerated)"}; ECG; repeat calcium.`);
            L.push(!isNaN(e) && e < 30 ? "After rehydration: renal impairment — consider denosumab or reduced-dose bisphosphonate; dialysis if refractory." : "After rehydration: zoledronic acid (renal-adjusted) or pamidronate.");
          } else L.push("Mild/moderate asymptomatic: oral fluids, stop offending drugs, outpatient work-up.");
          if (g("pthhigh")) L.push("PTH-dependent: primary hyperparathyroidism (check urine Ca:Cr clearance ratio for FHH).");
          else if (g("pthlow")) L.push("PTH-suppressed: PTHrP, vitamin D metabolites, SPEP/FLC, imaging for malignancy, TSH.");
          else L.push("Check PTH to separate causes.");
          return L;
        });
    },

    hyponacalc(el, U) {
      build(el, U, "Hyponatraemia helper", [["na", "Serum sodium (mmol/L)", "e.g. 118"], ["sosm", "Serum osmolality (mOsm/kg)", "e.g. 250"], ["uosm", "Urine osmolality (mOsm/kg)", "e.g. 450"], ["una", "Urine sodium (mmol/L)", "e.g. 45"], ["prev", "Sodium 24 h ago (if correcting)", "e.g. 112"]],
        [["severe", "Severe symptoms (vomiting, seizure, drowsiness, coma)"], ["mod", "Moderate symptoms (nausea, confusion, headache)"], ["ods", "ODS risk (Na &lt; 120 chronic, alcohol, malnutrition, low K⁺, liver disease)"], ["hypo", "Hypovolaemic"], ["hyper", "Hypervolaemic (oedema, HF, cirrhosis)"]],
        (v, g) => {
          const n = v("na"), so = v("sosm"), uo = v("uosm"), un = v("una"), p = v("prev"), L = [];
          if ((!isNaN(n) && (n < 90 || n > 160)) || (!isNaN(so) && (so < 180 || so > 400)) || (!isNaN(uo) && (uo < 30 || uo > 1400)) || (!isNaN(un) && (un < 0 || un > 300)) || (!isNaN(p) && (p < 90 || p > 160))) return null;
          if (isNaN(n)) return ["Enter sodium."];
          if (n >= 135) return [`Na ${n}: not hyponatraemic.`];
          L.push(`Na ${n}: ${n < 125 ? "profound" : n < 130 ? "moderate" : "mild"} hyponatraemia.`);
          if (g("severe")) L.push("<b>Severe symptoms: 150 mL 3% saline over 20 min, recheck Na, repeat up to 2–3 times until +5 mmol/L.</b>");
          else if (g("mod")) L.push("Moderate symptoms: single 150 mL 3% saline bolus; then treat cause.");
          const lim = g("ods") ? 8 : 10;
          L.push(`Correction limit: ≤ ${lim} mmol/L in 24 h.`);
          if (!isNaN(p)) { const r = n - p; L.push(r > lim ? `<b>Rise ${r} mmol/L in 24 h exceeds limit — relower with water/5% dextrose ± desmopressin.</b>` : `Rise ${r} mmol/L in 24 h: within limit.`); }
          if (!isNaN(so)) { if (so >= 275) L.push("Serum osmolality not low: exclude hyperglycaemia/pseudohyponatraemia."); }
          if (!isNaN(uo) && uo <= 100) L.push("Urine osm ≤ 100: excess water/low solute intake (polydipsia, beer potomania).");
          else if (!isNaN(un)) {
            if (un <= 30) L.push("Urine Na ≤ 30: low effective arterial volume (hypovolaemia, HF, cirrhosis).");
            else L.push(g("hypo") ? "Urine Na &gt; 30 + hypovolaemic: diuretics, adrenal insufficiency, salt wasting." : g("hyper") ? "Hypervolaemic with urine Na &gt; 30: diuretics/renal failure." : "Urine Na &gt; 30 euvolaemic: SIADH — exclude hypothyroidism and adrenal insufficiency; fluid restriction.");
          }
          return L;
        });
    },

    fhcalc(el, U) {
      build(el, U, "Familial hypercholesterolaemia (simplified Dutch Lipid Clinic score)", [["ldl", "LDL cholesterol (mmol/L, untreated)", "e.g. 6.2"]],
        [["fh1", "First-degree relative with premature CHD or LDL &gt; 95th centile (1)"], ["fh2", "First-degree relative with tendon xanthoma/arcus, or child with high LDL (2)"], ["pchd", "Personal premature CHD (2)"], ["pcvd", "Personal premature cerebral/peripheral vascular disease (1)"], ["xan", "Tendon xanthoma (6)"], ["arc", "Corneal arcus before age 45 (4)"], ["dna", "Functional mutation in LDLR/APOB/PCSK9 (8)"]],
        (v, g) => {
          const l = v("ldl"), L = [];
          if (!isNaN(l) && (l < 0.5 || l > 30)) return null;
          let s = (g("fh2") ? 2 : g("fh1") ? 1 : 0) + (g("pchd") ? 2 : 0) + (g("pcvd") ? 1 : 0) + (g("xan") ? 6 : g("arc") ? 4 : 0) + (g("dna") ? 8 : 0);
          if (!isNaN(l)) s += l >= 8.5 ? 8 : l >= 6.5 ? 5 : l >= 5.0 ? 3 : l >= 4.0 ? 1 : 0;
          const cat = s > 8 ? "definite" : s >= 6 ? "probable" : s >= 3 ? "possible" : "unlikely";
          L.push(`DLCN score ${s}: <b>${cat} FH</b>.`);
          if (s > 5) L.push("Refer to FH/lipid specialist for DNA testing; cascade test first-degree relatives.");
          if (s >= 3) L.push("High-intensity statin (aim &gt; 50% LDL reduction); add ezetimibe; PCSK9 inhibitor if still high.");
          if (!isNaN(l) && l > 4.9) L.push("Exclude secondary causes (TSH, LFT, urine protein).");
          return L;
        });
    },

    htgcalc(el, U) {
      build(el, U, "Triglyceride helper", [["tg", "Triglycerides (mmol/L)", "e.g. 12"]],
        [["fast", "Fasting sample"], ["dm", "Uncontrolled diabetes"], ["alc", "Alcohol use"], ["drug", "Contributing drugs (steroids, oestrogen, ART, antipsychotics, isotretinoin)"], ["pain", "Abdominal pain now"], ["cvd", "Established CVD on statin"], ["preg", "Pregnant"]],
        (v, g) => {
          const t = v("tg"), L = [];
          if (!isNaN(t) && (t < 0.1 || t > 200)) return null;
          if (isNaN(t)) return ["Enter triglycerides."];
          if (!g("fast") && t > 4.5) L.push("Non-fasting TG &gt; 4.5: repeat fasting.");
          const cat = t >= 10 ? "severe" : t >= 5.6 ? "moderate–severe" : t >= 1.7 ? "mild–moderate" : "normal";
          L.push(`TG ${t} mmol/L: <b>${cat}</b>.`);
          if (g("pain") && t >= 10) L.push("<b>Check lipase — TG-induced pancreatitis: admit, IV fluids, insulin infusion ± plasmapheresis.</b>");
          const sec = ["dm", "alc", "drug"].filter(g).length;
          if (sec) L.push("Treat secondary causes first (glycaemic control, stop alcohol, review drugs).");
          if (t >= 10) L.push(`Very low-fat diet, no alcohol, ${g("preg") ? "specialist obstetric/lipid care (avoid most drugs)" : "fenofibrate ± omega-3"}; refer to lipid specialist.`);
          else if (t >= 1.7) L.push("Lifestyle; statin per CV risk" + (g("cvd") && t <= 5.6 ? "; consider icosapent ethyl (statin-treated CVD)." : "."));
          return L;
        });
    }
  });
})();
