/* New-disease batch N-16 calculators (4 Dec 2026, session f75a768b). File: js/calcs-n16.js
   asgrade: Merck (Jun 2025) echo severity of aortic stenosis and intervention indications. */
(function () {
  const sel = (k, t, o) => `<label>${t}<select data-k="${k}">${o.map(([v, l]) => `<option value="${v}">${l}</option>`).join("")}</select></label>`;
  const chk = (k, t) => `<label class="chk"><input type="checkbox" data-k="${k}">${t}</label>`;
  window.EXTRA_CALCS = Object.assign(window.EXTRA_CALCS || {}, {

  asgrade(el, U) {
    el.innerHTML = `<h4>Aortic stenosis: echo grade and intervention (Merck 2025)</h4><div class="row"><label>Peak velocity m/s<input type="number" step="any" data-k="v" placeholder="e.g. 4.6"></label><label>Mean gradient mmHg<input type="number" step="any" data-k="g" placeholder="e.g. 52"></label><label>Valve area cm²<input type="number" step="any" data-k="a" placeholder="e.g. 0.7"></label><label>LV EF %<input type="number" data-k="ef" placeholder="e.g. 55"></label></div><div class="checks" style="margin-top:8px">${chk("sym", "Exertional syncope, angina or breathlessness")}${chk("ex", "Exercise test: symptoms, poor tolerance or BP fall ≥10 mmHg")}${chk("bnp", "BNP &gt;3× normal")}${chk("ph", "Severe pulmonary hypertension (unexplained)")}</div><div class="out" aria-live="polite"></div>`;
    const go = () => {
      const g = k => U.$(`[data-k=${k}]`, el), c = k => g(k).checked, v = U.num(g("v")), gr = U.num(g("g")), a = U.num(g("a")), ef = U.num(g("ef")), out = U.$(".out", el);
      const L = [];
      const rank = [];
      if (v > 0) rank.push(v > 5 ? 4 : v > 4 ? 3 : v >= 3 ? 2 : v >= 2.5 ? 1 : 0);
      if (gr > 0) rank.push(gr > 60 ? 4 : gr > 40 ? 3 : gr >= 20 ? 2 : gr >= 10 ? 1 : 0);
      if (a > 0) rank.push(a < 1.0 ? 3 : a <= 1.5 ? 2 : a <= 2.0 ? 1 : 0);
      if (!rank.length) { out.innerHTML = "<ul style=\"margin:0;padding-left:18px\"><li>Enter echo values.</li></ul>"; return; }
      const top = Math.max(...rank), lo = Math.min(...rank), names = ["Below mild / sclerosis", "Mild", "Moderate", "Severe", "Very severe"];
      L.push(`Grade: <b>${names[top]}</b>${top !== lo ? ` (parameters discordant — ${names[lo]} to ${names[top]}; use clinical judgement; peak velocity is most reproducible when LV function is normal)` : ""}.`);
      if (top >= 3) {
        const ind = c("sym") || c("ex") || (ef > 0 && ef < 50);
        if (ind) L.push("<b>Valve replacement indicated</b> (severe AS with symptoms, abnormal exercise test or EF &lt;50%) — refer (surgical AVR or TAVI).");
        else {
          const cons = top === 4 || c("bnp") || c("ph") || (ef > 0 && ef < 60);
          L.push(cons ? "Asymptomatic severe AS with a high-risk feature (very severe, BNP &gt;3×, pulmonary hypertension or EF &lt;60%): intervention may be considered if surgical risk is low — refer." : "Asymptomatic severe AS: close clinical and echo follow-up; teach to report symptoms immediately.");
        }
        L.push("Avoid nitrates/vasodilators and hypotension; diuretics cautiously.");
      } else if (top >= 1) L.push("Not severe: periodic clinical review and echo; treat BP and risk factors.");
      out.innerHTML = `<ul style="margin:0;padding-left:18px">${L.map(x => `<li>${x}</li>`).join("")}</ul>`;
    };
    el.addEventListener("input", go); el.addEventListener("change", go); go();
  }
  ,
  phprob(el, U) {
    el.innerHTML = `<h4>Pulmonary hypertension: echo probability and likely group (ESC/ERS 2022; TRV bands standard)</h4><div class="row"><label>Peak TR velocity m/s<input type="number" step="any" data-k="trv" placeholder="e.g. 3.6"></label><label>PaO2 kPa (if known)<input type="number" step="any" data-k="po2" placeholder="e.g. 7.5"></label></div><div class="checks" style="margin-top:8px">${chk("rv", "Other RV signs (dilated RV, septal flattening, dilated IVC)")}${chk("lh", "Left heart/valve disease, HF, AF, hypertension")}${chk("lung", "COPD, ILD, OSA or living at high altitude")}${chk("pe", "Previous PE/DVT")}${chk("ctd", "Raynaud, skin thickening, CTD")}${chk("hiv", "HIV, liver disease/portal hypertension")}${chk("chd", "Congenital heart disease / shunt")}${chk("syn", "Exertional syncope or rapid progression")}</div><div class="out" aria-live="polite"></div>`;
    const go = () => {
      const g = k => U.$(`[data-k=${k}]`, el), c = k => g(k).checked, trv = U.num(g("trv")), po2 = U.num(g("po2")), out = U.$(".out", el);
      const L = [];
      if (trv > 0) {
        const p = trv > 3.4 ? "high" : trv > 2.8 ? (c("rv") ? "high" : "intermediate") : (c("rv") ? "intermediate" : "low");
        L.push(`Echo probability: <b>${p}</b> (TRV ${trv} m/s${c("rv") ? " + other RV signs" : ""}). TRV alone cannot confirm or exclude PH.`);
      } else L.push("Enter TR velocity.");
      const grp = [];
      if (c("lh")) grp.push("group 2 (left heart) — optimise HF/valve disease");
      if (c("lung")) grp.push("group 3 (lung/hypoxia/altitude) — treat lung disease, oxygen, consider lower altitude");
      if (c("pe")) grp.push("group 4 (CTEPH) — V/Q scan; refer after ≥3 months anticoagulation if perfusion defects");
      if (c("ctd") || c("hiv") || c("chd")) grp.push("group 1 (PAH) — refer to PH centre");
      if (grp.length) L.push("Likely cause: " + grp.join("; ") + ".");
      else if (trv > 2.8) L.push("No obvious cause: V/Q scan, CT chest, HIV, liver tests, autoantibodies; refer to PH centre (possible idiopathic PAH).");
      if (po2 > 0 && po2 < 8) L.push("PaO2 &lt;8 kPa: <b>long-term oxygen</b>.");
      if (c("syn")) L.push("<b>Exertional syncope / rapid progression</b>: high-risk feature — urgent specialist referral.");
      out.innerHTML = `<ul style="margin:0;padding-left:18px">${L.map(x => `<li>${x}</li>`).join("")}</ul>`;
    };
    el.addEventListener("input", go); el.addEventListener("change", go); go();
  }
  ,
  ildpath(el, U) {
    el.innerHTML = `<h4>ILD: suspicion, cause and treatment pathway (NICE CG163; Merck 2025)</h4><div class="row"><label>Age years<input type="number" data-k="age" placeholder="e.g. 64"></label><label>FVC % predicted (if known)<input type="number" step="any" data-k="fvc" placeholder="e.g. 72"></label></div><div class="checks" style="margin-top:8px">${chk("br", "Persistent exertional breathlessness")}${chk("co", "Persistent cough")}${chk("cr", "Bilateral inspiratory crackles")}${chk("cl", "Clubbing")}${chk("ct", "HRCT: subpleural reticulation/honeycombing (UIP-like)")}${chk("ctd", "Features of CTD (RA, scleroderma, myositis, SLE)")}${chk("hp", "Exposure: birds, mouldy hay/grain, moulds")}${chk("dust", "Silica/stone/asbestos/coal dust")}${chk("drug", "Possible drug cause (e.g. methotrexate, amiodarone, nitrofurantoin)")}</div><div class="out" aria-live="polite"></div>`;
    const go = () => {
      const g = k => U.$(`[data-k=${k}]`, el), c = k => g(k).checked, age = U.num(g("age")), fvc = U.num(g("fvc")), out = U.$(".out", el);
      const L = [];
      const feat = ["br", "co", "cr", "cl"].filter(c).length + (age > 45 ? 1 : 0);
      L.push(`NICE suspicion features present: <b>${feat}/5</b>${feat >= 2 ? " — consider ILD: spirometry + gas transfer, CXR, HRCT" : ""}.`);
      const cause = [];
      if (c("ctd")) cause.push("CTD-ILD → rheumatology + respiratory; immunosuppression by specialist");
      if (c("hp")) cause.push("hypersensitivity pneumonitis → antigen avoidance; glucocorticoids (specialist)");
      if (c("dust")) cause.push("pneumoconiosis → stop exposure, occupational review");
      if (c("drug")) cause.push("drug-induced → stop the drug, specialist review");
      if (cause.length) L.push("Possible cause: " + cause.join("; ") + ".");
      else if (c("ct")) {
        L.push("No cause found + UIP-like HRCT: <b>probable IPF</b> → ILD MDT. Do NOT give prednisolone/azathioprine/warfarin/sildenafil to modify IPF.");
        if (fvc > 80) L.push("FVC &gt;80%: nintedanib is an option (NICE TA864).");
        else if (fvc >= 50) L.push("FVC 50–80%: pirfenidone or nintedanib are options (NICE TA504/TA379).");
        else if (fvc > 0) L.push("FVC &lt;50%: outside NICE antifibrotic TA ranges — specialist decision; supportive and palliative focus.");
      }
      L.push("All: stop smoking, rehab assessment, oxygen assessment (rest and walking), lung function at diagnosis, 6 and 12 months.");
      out.innerHTML = `<ul style="margin:0;padding-left:18px">${L.map(x => `<li>${x}</li>`).join("")}</ul>`;
    };
    el.addEventListener("input", go); el.addEventListener("change", go); go();
  }
  ,
  osapath(el, U) {
    el.innerHTML = `<h4>OSA: NICE features, STOP-Bang (standard), AHI severity and plan (NICE NG202)</h4><div class="row"><label>AHI events/hour (if known)<input type="number" step="any" data-k="ahi" placeholder="e.g. 22"></label><label>BMI kg/m²<input type="number" step="any" data-k="bmi" placeholder="e.g. 34"></label><label>Age years<input type="number" data-k="age" placeholder="e.g. 48"></label><label>Neck cm<input type="number" data-k="neck" placeholder="e.g. 42"></label></div><div class="checks" style="margin-top:8px">${chk("sn", "Snoring")}${chk("wa", "Witnessed apnoeas")}${chk("ur", "Unrefreshing sleep")}${chk("hd", "Waking headaches")}${chk("sl", "Sleepiness/tiredness/fatigue")}${chk("nc", "Nocturia")}${chk("ch", "Choking in sleep")}${chk("fr", "Fragmented sleep/insomnia")}${chk("cg", "Memory/cognitive problems")}${chk("bp", "High blood pressure (treated or not)")}${chk("male", "Male")}${chk("pri", "Priority: vocational driver, safety-critical job, unstable CVD, pregnant, pre-op major surgery, NAION")}${chk("dsym", "Symptoms affect daily life")}${chk("ohs", "SpO2 &lt;94% on air, oedema or polycythaemia")}</div><div class="out" aria-live="polite"></div>`;
    const go = () => {
      const g = k => U.$(`[data-k=${k}]`, el), c = k => g(k).checked, ahi = U.num(g("ahi")), bmi = U.num(g("bmi")), age = U.num(g("age")), neck = U.num(g("neck")), out = U.$(".out", el);
      const L = [];
      const nf = ["sn", "wa", "ur", "hd", "sl", "nc", "ch", "fr", "cg"].filter(c).length;
      L.push(`NICE features: <b>${nf}/9</b>${nf >= 2 ? " — take a sleep history and assess for OSAHS" : ""}.`);
      const sb = [c("sn"), c("sl"), c("wa"), c("bp"), bmi > 35, age > 50, neck > 40, c("male")].filter(Boolean).length;
      L.push(`STOP-Bang: <b>${sb}/8</b> (${sb >= 5 ? "high" : sb >= 3 ? "intermediate" : "low"} risk — standard bands; neck cut-off simplified to &gt;40 cm).`);
      if (c("pri")) L.push("<b>Priority factor</b>: ask for rapid sleep-service assessment; advise not to drive while sleepy.");
      if (bmi >= 30 && (c("ohs") || c("hd"))) L.push("BMI ≥30 with hypoventilation features: <b>suspect obesity hypoventilation</b> — blood gas; urgent if PaCO2 &gt;7.0 kPa or SpO2 &lt;94% on air.");
      if (ahi > 0) {
        const sev = ahi >= 30 ? "severe" : ahi >= 15 ? "moderate" : ahi >= 5 ? "mild" : "below OSAHS threshold";
        L.push(`AHI ${ahi}: <b>${sev}</b>.`);
        if (ahi >= 15) L.push("Offer fixed-level CPAP + lifestyle; splint if CPAP declined/not tolerated; review within 1 month.");
        else if (ahi >= 5) L.push(c("dsym") ? "Symptomatic mild: CPAP with lifestyle if a priority factor applies or lifestyle fails." : "Mild with no/minor symptoms: lifestyle advice; treatment usually not needed.");
      }
      L.push("All: weight loss, stop smoking, less alcohol, sleep hygiene; treat rhinitis.");
      out.innerHTML = `<ul style="margin:0;padding-left:18px">${L.map(x => `<li>${x}</li>`).join("")}</ul>`;
    };
    el.addEventListener("input", go); el.addEventListener("change", go); go();
  }
  ,
  pkdcheck(el, U) {
    el.innerHTML = `<h4>ADPKD review: CKD stage, aneurysm screen, progression risk, red flags (Merck 2025; ERA/KDIGO 2025)</h4><div class="row"><label>eGFR mL/min/1.73m²<input type="number" step="any" data-k="egfr" placeholder="e.g. 58"></label><label>Age years<input type="number" data-k="age" placeholder="e.g. 34"></label></div><div class="checks" style="margin-top:8px">${chk("fh", "Family history of brain aneurysm, SAH or unexplained sudden death")}${chk("ha", "New severe/sudden headache or cranial nerve signs")}${chk("fev", "Fever with flank pain")}${chk("htn", "Hypertension")}${chk("gh", "Visible haematuria episodes")}${chk("big", "Large or rapidly enlarging kidneys")}${chk("prot", "Rising proteinuria")}${chk("male", "Male")}${chk("liver", "Liver disease")}${chk("preg", "Pregnant or planning pregnancy")}</div><div class="out" aria-live="polite"></div>`;
    const go = () => {
      const g = k => U.$(`[data-k=${k}]`, el), c = k => g(k).checked, egfr = U.num(g("egfr")), age = U.num(g("age")), out = U.$(".out", el);
      const L = [];
      if (c("ha")) L.push("<b>Red flag</b>: possible aneurysm/SAH — urgent CT/angiography.");
      if (c("fev")) L.push("<b>Fever + flank pain</b>: pyelonephritis or cyst infection — urine/blood culture, treat promptly.");
      if (egfr > 0) { const st = egfr >= 90 ? "G1" : egfr >= 60 ? "G2" : egfr >= 45 ? "G3a" : egfr >= 30 ? "G3b" : egfr >= 15 ? "G4" : "G5"; L.push(`CKD stage <b>${st}</b> (eGFR ${egfr}).${egfr < 30 ? " Plan for dialysis/transplant with nephrology." : ""}`); }
      L.push(c("fh") ? "Family history: offer <b>MR angiography</b> (no contrast); if negative, rescreen every 5–10 years." : "No family history: routine aneurysm screening not advised; screen if symptoms.");
      const risk = ["htn", "gh", "big", "prot", "male"].filter(c).length + (age > 0 && age < 30 ? 1 : 0);
      if (risk >= 2) L.push(`Rapid-progression features: ${risk}. Discuss tolvaptan with nephrology${c("liver") ? " — <b>contraindicated with significant liver disease</b>" : ""}${age > 0 && age < 18 ? " (not under 18)" : ""}.`);
      if (c("htn")) L.push("Strict BP control with ACE inhibitor or ARB" + (c("preg") ? " — <b>but not in pregnancy</b>: switch agent." : "."));
      L.push("All: increase water if safe, avoid NSAIDs, treat UTI promptly; counsel relatives (50% risk).");
      out.innerHTML = `<ul style="margin:0;padding-left:18px">${L.map(x => `<li>${x}</li>`).join("")}</ul>`;
    };
    el.addEventListener("input", go); el.addEventListener("change", go); go();
  }

  });
})();
