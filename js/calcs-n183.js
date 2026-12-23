/* Calculators for batch N-183 (23 Dec 2026): dcmcheck, inocacheck, arrcalc, pheocheck, hecalc.
   Sources as named on each page: 2023 ESC cardiomyopathies; 2024 ESC CCS; Endocrine Society PA 2025;
   Endocrine Society PPGL 2014; AASLD/EASL 2014 + ACG 2026 hepatic encephalopathy. */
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

    dcmcheck(el, U) {
      build(el, U, "Dilated cardiomyopathy steps", [["ef", "LVEF (%)", "e.g. 28"], ["qrs", "QRS duration (ms)", "e.g. 155"], ["mo", "Months on optimised GDMT", "e.g. 4"]],
        [["alc", "Heavy alcohol use"], ["chemo", "Previous anthracycline/trastuzumab"], ["pp", "Late pregnancy / within 5 months postpartum"], ["tachy", "Persistent tachyarrhythmia (AF/flutter)"], ["lbbb", "LBBB morphology"], ["lmna", "LMNA/FLNC variant or AV block in young patient"], ["fam", "Family history of DCM/sudden death"]],
        (v, g) => {
          const e = v("ef"), q = v("qrs"), m = v("mo"), L = [];
          if ((!isNaN(e) && (e < 5 || e > 85)) || (!isNaN(q) && (q < 60 || q > 300)) || (!isNaN(m) && (m < 0 || m > 600))) return null;
          L.push("GDMT: ARNI/ACEi, beta-blocker, MRA, SGLT2 inhibitor; diuretic for congestion.");
          if (g("alc")) L.push("Alcohol: complete abstinence (function may recover); thiamine.");
          if (g("chemo")) L.push("Cardiotoxicity: liaise with oncology; HF therapy.");
          if (g("pp")) L.push("Peripartum cardiomyopathy: ACEi after delivery, anticoagulation if EF very low; consider bromocriptine (specialist); counsel future pregnancy.");
          if (g("tachy")) L.push("Tachycardia-induced possible: rate/rhythm control, reassess EF.");
          if (!isNaN(e)) {
            if (e <= 35 && !isNaN(m) && m >= 3) L.push(`EF ${e}% after ${m} months GDMT: <b>consider primary-prevention ICD</b>${g("lmna") ? " (strongly — high-risk genotype)" : ""}.`);
            else if (e <= 35) L.push(`EF ${e}%: optimise GDMT ≥ 3 months, then reassess for ICD${g("lmna") ? " (LMNA: consider ICD earlier)" : ""}.`);
            if (e <= 35 && !isNaN(q) && q >= 150 && g("lbbb")) L.push("QRS ≥ 150 ms with LBBB: <b>CRT indicated</b>.");
            else if (e <= 35 && !isNaN(q) && q >= 130) L.push("QRS 130–149 or non-LBBB: CRT may be considered.");
          }
          if (g("fam") || g("lmna")) L.push("Genetic testing with counselling; screen first-degree relatives.");
          return L;
        });
    },

    inocacheck(el, U) {
      build(el, U, "Non-obstructive coronary disease — endotype helper", [],
        [["mi", "Troponin rise (MI) with &lt; 50% stenosis"], ["rest", "Rest/nocturnal angina, transient ST elevation"], ["ex", "Exertional angina, reduced flow reserve on PET/CMR"], ["pp", "Young/peripartum woman, abnormal artery tapering"], ["cmrmyo", "CMR: myocarditis pattern"], ["cmrtak", "Apical ballooning / takotsubo pattern"], ["ach", "Positive acetylcholine provocation"]],
        (v, g) => {
          const L = [];
          if (g("cmrmyo")) return ["MINOCA mimic: <b>myocarditis</b> — see myocarditis chapter."];
          if (g("cmrtak")) return ["MINOCA mimic: <b>takotsubo</b> — see takotsubo chapter."];
          if (g("mi")) L.push("<b>MINOCA</b>: cardiac MRI early; IVUS/OCT for plaque disruption/SCAD; treat cause; statin ± DAPT for plaque event.");
          if (g("pp")) L.push("Suspect <b>SCAD</b>: conservative management, beta-blocker; avoid stenting unless ongoing ischaemia; screen for FMD.");
          if (g("rest") || g("ach")) L.push("<b>Vasospastic angina</b>: CCB (high dose) + long-acting nitrate; stop smoking; avoid non-selective beta-blockers, triptans.");
          if (g("ex")) L.push("<b>Microvascular angina</b>: beta-blocker, ACEi, statin; add CCB/ranolazine.");
          if (!L.length) L.push("Tick findings. Persistent symptoms after excluding obstruction: consider invasive coronary function testing (ESC 2024).");
          L.push("All: risk-factor control (BP, lipids, diabetes, smoking).");
          return L;
        });
    },

    arrcalc(el, U) {
      build(el, U, "Primary aldosteronism screen", [["aldo", "Aldosterone (pmol/L)", "e.g. 450"], ["renin", "Renin concentration (mU/L)", "e.g. 3"], ["k", "Potassium (mmol/L)", "e.g. 3.3"]],
        [["mra", "On MRA (spironolactone/eplerenone) / amiloride"], ["bb", "On beta-blocker / clonidine"], ["res", "Resistant hypertension (≥ 3 drugs)"], ["inc", "Adrenal incidentaloma"], ["surg", "Willing to consider surgery"]],
        (v, g) => {
          const a = v("aldo"), r = v("renin"), k = v("k"), L = [];
          if ((!isNaN(a) && (a < 0 || a > 10000)) || (!isNaN(r) && (r < 0 || r > 2000)) || (!isNaN(k) && (k < 1 || k > 10))) return null;
          if (!isNaN(k) && k < 3.5) L.push(`K⁺ ${k}: correct before/while testing (hypokalaemia lowers aldosterone → false negative).`);
          if (isNaN(a) || isNaN(r)) { L.push("Enter aldosterone and renin (assay-specific thresholds apply)."); return L; }
          const ratio = a / Math.max(r, 0.5);
          L.push(`ARR ≈ ${ratio.toFixed(0)} pmol/mU.`);
          const supp = r <= 8.2;
          if (supp && a >= 300) L.push("<b>Positive screen</b>: suppressed renin with inappropriate aldosterone.");
          else if (supp && a >= 150) L.push("Indeterminate: renin suppressed, aldosterone moderate — repeat/confirmatory test.");
          else L.push("Screen negative (renin not suppressed or aldosterone low).");
          if (g("bb")) L.push("Beta-blocker/clonidine suppress renin → possible false positive.");
          if (g("mra")) L.push("MRA/amiloride raise renin → a suppressed renin despite them strongly supports PA.");
          if (supp && a >= 300 && !isNaN(k) && k < 3.5) L.push("Spontaneous hypokalaemia + suppressed renin + high aldosterone: confirmatory test may be skipped (2025).");
          if (supp && a >= 300) L.push(g("surg") ? "Adrenal CT then adrenal vein sampling to lateralise → adrenalectomy if unilateral." : "MRA (spironolactone) titrated to raise renin.");
          if (g("res") || g("inc")) L.push("High-yield group for PA screening.");
          return L;
        });
    },

    pheocheck(el, U) {
      build(el, U, "Phaeochromocytoma helper", [["xuln", "Metanephrine result (× upper limit of normal)", "e.g. 4"], ["sbp", "Systolic BP (mmHg)", "e.g. 180"]],
        [["spell", "Spells (headache, sweating, palpitations)"], ["inc", "Adrenal incidentaloma"], ["her", "Hereditary syndrome (MEN2, VHL, NF1, SDH) / family history"], ["bb", "Already given a beta-blocker"], ["crisis", "Crisis: severe HTN with end-organ damage"], ["preop", "Planned for surgery"]],
        (v, g) => {
          const x = v("xuln"), s = v("sbp"), L = [];
          if ((!isNaN(x) && (x < 0 || x > 200)) || (!isNaN(s) && (s < 50 || s > 320))) return null;
          if (g("crisis")) L.push("<b>Catecholamine crisis: ICU — IV phentolamine (or nitroprusside); then labetalol after alpha cover.</b>");
          if (g("bb")) L.push("<b>Beta-blocker without alpha-blockade risks crisis</b> — start alpha-blocker urgently.");
          if (!isNaN(x)) L.push(x >= 3 ? `${x}× ULN: <b>PPGL very likely</b> — CT/MRI, genetics, alpha-blockade.` : x > 1 ? `${x}× ULN: borderline — repeat supine plasma sample, review drugs; clonidine suppression test.` : "Normal metanephrines: PPGL very unlikely.");
          else if (g("spell") || g("inc") || g("her")) L.push("Check plasma free or urinary fractionated metanephrines (before any adrenal biopsy/surgery).");
          if (g("preop")) L.push("Pre-op: alpha-blocker 7–14 days (doxazosin/phenoxybenzamine), high salt + fluids; beta-blocker only after alpha; target BP &lt; 130/80 seated, orthostatic drop acceptable.");
          if (g("her")) L.push("Genetic testing (offer to all PPGL patients).");
          if (!isNaN(s) && s >= 180 && !g("crisis")) L.push(`SBP ${s}: control with alpha-blocker ± CCB.`);
          if (!L.length) L.push("Enter results or tick features.");
          return L;
        });
    },

    hecalc(el, U) {
      el.innerHTML = `<h4>Hepatic encephalopathy management</h4><div class="row"><label>West Haven grade<select data-k="gr"><option value="">Select…</option><option value="0">Covert/minimal</option><option value="1">I</option><option value="2">II</option><option value="3">III</option><option value="4">IV</option></select></label><label>Stools per day<input type="number" inputmode="decimal" data-k="st" placeholder="e.g. 1"></label></div><div class="checks">${[["inf", "Infection / fever / ascites (tap for SBP)"], ["bleed", "GI bleeding"], ["con", "Constipation"], ["dehy", "Dehydration / over-diuresis / AKI"], ["lowk", "Hypokalaemia / hyponatraemia"], ["sed", "Benzodiazepines / opioids"], ["rec", "Previous overt HE episode"]].map(a => chk(...a)).join("")}</div><div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el), g = k => U.$(`[data-k=${k}]`, el).checked;
      const go = () => {
        const gr = U.$("[data-k=gr]", el).value, st = parseFloat(U.$("[data-k=st]", el).value), L = [];
        if (!isNaN(st) && (st < 0 || st > 30)) { out.innerHTML = ul(["Check values."]); return; }
        const p = { inf: "Infection: cultures, diagnostic paracentesis, antibiotics.", bleed: "GI bleed: resuscitate, endoscopy, antibiotics.", con: "Constipation: lactulose/enema.", dehy: "Stop diuretics, IV fluids/albumin as appropriate.", lowk: "Correct K⁺/Na⁺ (slowly for Na⁺).", sed: "Stop sedatives/opioids." };
        Object.keys(p).filter(g).forEach(k => L.push(p[k]));
        if (gr === "") { if (!L.length) L.push("Select grade and tick precipitants."); }
        else {
          const n = +gr;
          if (n === 0) L.push("Covert HE: advise on driving; lactulose may help.");
          else L.push(`Overt HE grade ${["", "I", "II", "III", "IV"][n]}: lactulose 20–30 mL 2–4×/day${n >= 3 ? " via NG or as enema" : ""}; consider adding rifaximin.`);
          if (n >= 3) L.push("<b>Grade III–IV: airway protection, ICU/HDU</b>; CT head if not improving or focal signs.");
        }
        if (!isNaN(st)) L.push(st < 2 ? `Stools ${st}/day: increase lactulose to 2–3 soft stools/day.` : st > 4 ? `Stools ${st}/day: reduce lactulose (dehydration/hypernatraemia risk).` : `Stools ${st}/day: on target.`);
        if (g("rec")) L.push("<b>Secondary prophylaxis: lactulose + rifaximin</b>; refer for transplant assessment.");
        L.push("Normal protein intake (1.2–1.5 g/kg/day), late-evening snack; ammonia not needed to guide treatment.");
        out.innerHTML = ul(L);
      };
      el.addEventListener("input", go); el.addEventListener("change", go); go();
    }
  });
})();
