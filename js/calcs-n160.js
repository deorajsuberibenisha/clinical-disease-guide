/* Calculators for batch N-160 (22 Dec 2026): intertak, bctplan, lsbp, rvtrisk, aspplan.
   Sources as named on each page: InterTAK diagnostic score (Ghadri 2017/2018 consensus); Resuscitation Council UK tachyarrhythmia
   algorithm 2025/2026; MSD orthostatic hypotension definitions; KDIGO/nephrotic thrombosis reviews (albumin thresholds; expert consensus);
   ATS/IDSA 2019 via UCSF/AHRQ (aspiration). */
(function () {
  const sel = (k, t, o) => `<label>${t}<select data-k="${k}">${o.map(([v, l]) => `<option value="${v}">${l}</option>`).join("")}</select></label>`;
  const chk = (k, t) => `<label class="chk"><input type="checkbox" data-k="${k}">${t}</label>`;
  const num = (k, t, ph) => `<label>${t}<input type="number" inputmode="decimal" data-k="${k}" placeholder="${ph}"></label>`;
  const ul = L => `<ul style="margin:0;padding-left:18px">${L.map(x => `<li>${x}</li>`).join("")}</ul>`;
  const wire = (el, go) => { el.addEventListener("input", go); el.addEventListener("change", go); go(); };

  window.EXTRA_CALCS = Object.assign(window.EXTRA_CALCS || {}, {

    intertak(el, U) {
      const I = [["f", "Female sex", 25], ["emo", "Emotional trigger", 24], ["phy", "Physical trigger", 13], ["nost", "No ST-segment depression (except aVR)", 12], ["psy", "Psychiatric disorder", 11], ["neu", "Neurological disorder", 9], ["qt", "QTc prolongation", 6]];
      el.innerHTML = `<h4>InterTAK diagnostic score</h4>
<div class="checks">${I.map(([k, l, p]) => chk(k, `${l} (${p})`)).join("")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        let s = 0; I.forEach(([k, , p]) => { if (U.$(`[data-k=${k}]`, el).checked) s += p; });
        const L = [`Score <b>${s}</b>/100.`];
        L.push(s > 70 ? "<b>High probability</b> of takotsubo — still needs coronary angiography to exclude ACS (echo first may be considered if stable)." : "<b>Low–intermediate probability</b> — treat as ACS; coronary angiography.");
        L.push("Use only in patients without ST elevation; it supports, not replaces, angiography.");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    },

    bctplan(el, U) {
      el.innerHTML = `<h4>Broad complex tachycardia — next step</h4>
<div class="row">${sel("pulse", "Pulse present?", [["y", "Yes"], ["n", "No"]])}${sel("reg", "Rhythm", [["r", "Regular"], ["i", "Irregular"]])}${sel("type", "If irregular / known", [["u", "Unknown / monomorphic"], ["tdp", "Polymorphic with long QT (torsades)"], ["afbbb", "AF with bundle branch block"], ["pre", "Pre-excited AF (WPW)"], ["svt", "Known SVT with aberrancy"]])}${num("shocks", "Synchronised shocks given", "0")}</div>
<div class="checks">${chk("shock", "Shock (SBP &lt; 90, poor perfusion)")}${chk("sync", "Syncope")}${chk("isch", "Myocardial ischaemia")}${chk("hf", "Severe heart failure")}${chk("k", "Hyperkalaemia suspected")}${chk("tca", "Tricyclic / sodium-channel blocker overdose")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const v = k => U.$(`[data-k=${k}]`, el).value, g = k => U.$(`[data-k=${k}]`, el).checked, sh = parseFloat(v("shocks")) || 0, L = [];
        if (sh < 0 || sh > 10 || sh % 1) { out.innerHTML = ul(["Shocks: whole number 0–10."]); return; }
        if (v("pulse") === "n") { out.innerHTML = ul(["<b>Cardiac arrest</b>: CPR, unsynchronised shock for pulseless VT/VF, adrenaline and amiodarone per ALS."]); return; }
        if (g("k")) L.push("Hyperkalaemia: IV calcium gluconate now, then insulin-glucose.");
        if (g("tca")) L.push("Sodium-channel blocker toxicity: sodium bicarbonate 1–2 mmol/kg IV.");
        const adverse = g("shock") || g("sync") || g("isch") || g("hf");
        if (adverse) {
          if (sh < 3) L.push(`<b>Unstable</b>: sedation/anaesthesia, <b>synchronised DC shock</b> (attempt ${sh + 1} of up to 3).`);
          else L.push("3 shocks failed: <b>amiodarone 300 mg IV over 10–20 min</b>, then repeat shock; expert help; then amiodarone 900 mg over 24 h.");
          if (v("type") === "tdp") L.push("Torsades: also magnesium 2 g (8 mmol) IV over 10 min.");
        } else if (v("reg") === "r") {
          if (v("type") === "svt") L.push("Known SVT with aberrancy: treat as narrow-complex — vagal manoeuvres, adenosine.");
          else L.push("<b>Stable regular BCT — treat as VT</b>: amiodarone 300 mg IV over 20–60 min, then 900 mg over 24 h; expert help. (Suspected aberrancy: adenosine trial, treat as VT if ineffective.)");
        } else {
          const t = v("type");
          if (t === "tdp") L.push("<b>Torsades</b>: magnesium 2 g IV over 10 min; correct K; stop QT drugs; avoid amiodarone; pacing/isoprenaline if recurrent.");
          else if (t === "pre") L.push("<b>Pre-excited AF</b>: avoid adenosine, verapamil, digoxin, beta-blockers; expert help; cardioversion.");
          else L.push("Irregular BCT — most likely AF with bundle branch block: rate control as for AF; expert help.");
        }
        L.push("Check K, Mg, Ca; 12-lead ECG; never give verapamil for broad complex tachycardia.");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    },

    lsbp(el, U) {
      el.innerHTML = `<h4>Lying and standing BP</h4>
<div class="row">${num("ls", "Lying systolic", "e.g. 140")}${num("ld", "Lying diastolic", "e.g. 80")}${num("lh", "Lying heart rate", "e.g. 70")}${num("ss", "Standing systolic (lowest, 1–3 min)", "e.g. 112")}${num("sd", "Standing diastolic", "e.g. 70")}${num("sh", "Standing heart rate (highest)", "e.g. 78")}${num("age", "Age (years)", "e.g. 72")}</div>
<div class="checks">${chk("sym", "Symptoms on standing")}${chk("sup", "Supine hypertension (≥ 140/90 lying)")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const v = k => parseFloat(U.$(`[data-k=${k}]`, el).value), g = k => U.$(`[data-k=${k}]`, el).checked;
        const ls = v("ls"), ld = v("ld"), lh = v("lh"), ss = v("ss"), sd = v("sd"), sh = v("sh"), age = v("age"), L = [];
        const bad = [ls, ss].some(x => !isNaN(x) && (x < 50 || x > 260)) || [ld, sd].some(x => !isNaN(x) && (x < 20 || x > 160)) || [lh, sh].some(x => !isNaN(x) && (x < 25 || x > 220)) || (!isNaN(age) && (age < 5 || age > 110));
        if (bad) { out.innerHTML = ul(["Check values."]); return; }
        if (isNaN(ls) || isNaN(ss)) { out.innerHTML = ul(["Enter lying and standing systolic."]); return; }
        const dS = ls - ss, dD = (!isNaN(ld) && !isNaN(sd)) ? ld - sd : NaN, dH = (!isNaN(lh) && !isNaN(sh)) ? sh - lh : NaN;
        const thrS = g("sup") ? 30 : 20;
        L.push(`Systolic fall ${dS} mmHg${!isNaN(dD) ? `, diastolic fall ${dD}` : ""}${!isNaN(dH) ? `, HR change ${dH > 0 ? "+" : ""}${dH} bpm` : ""}.`);
        const oh = dS >= thrS || (!isNaN(dD) && dD >= 10);
        if (oh) {
          L.push(`<b>Orthostatic hypotension</b>${g("sup") ? " (30 mmHg threshold used for supine hypertension)" : ""}.`);
          if (!isNaN(dH)) L.push(dH < 15 ? "Small HR rise: suggests <b>neurogenic</b> OH (Parkinson, autonomic neuropathy) — beware drugs." : "HR rise appropriate: suggests volume depletion or drugs.");
          L.push("Review drugs, fluids/salt, slow rising, compression; fludrocortisone/midodrine if persistent.");
        } else if (!isNaN(dH)) {
          const pthr = !isNaN(age) && age < 18 ? 40 : 30;
          if (dH >= pthr || sh > 120) L.push(`<b>${g("sym") ? "Consistent with POTS" : "Postural tachycardia"}</b> (HR rise ≥ ${pthr} or &gt; 120) without OH — exclude dehydration, anaemia, drugs, thyroid; fluids, salt, exercise programme.`);
          else L.push("No OH or POTS on this test." + (g("sym") ? " Symptomatic: repeat at 5–10 min (delayed OH) or tilt test." : ""));
        } else L.push("No orthostatic hypotension on this test.");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    },

    rvtrisk(el, U) {
      el.innerHTML = `<h4>Nephrotic syndrome — thrombosis prophylaxis prompt</h4>
<div class="row">${num("alb", "Serum albumin (g/L)", "e.g. 18")}${sel("dx", "Cause", [["mn", "Membranous nephropathy"], ["oth", "Other / unknown (adult)"], ["ch", "Child (steroid-sensitive)"]])}</div>
<div class="checks">${chk("prior", "Previous VTE")}${chk("imm", "Immobile / admitted / surgery")}${chk("obes", "Obesity or heart failure")}${chk("prot", "Proteinuria &gt; 10 g/day")}${chk("bleed", "High bleeding risk (recent bleed, ulcer, thrombocytopenia, falls)")}${chk("sym", "Flank pain, haematuria or AKI now")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const a = parseFloat(U.$("[data-k=alb]", el).value), dx = U.$("[data-k=dx]", el).value, g = k => U.$(`[data-k=${k}]`, el).checked, L = [];
        if (!isNaN(a) && (a < 5 || a > 50)) { out.innerHTML = ul(["Check albumin (g/L)."]); return; }
        if (g("sym")) L.push("<b>Possible acute RVT</b>: Doppler ultrasound / CT venography now; therapeutic anticoagulation if confirmed.");
        if (g("prior")) L.push("Previous VTE: therapeutic/long-term anticoagulation usually indicated — specialist.");
        if (isNaN(a)) { L.push("Enter albumin."); out.innerHTML = ul(L); return; }
        if (dx === "ch") L.push("Children: prophylaxis not routine; consider if previous thrombosis, central line or immobile.");
        else {
          const thr = dx === "mn" ? 25 : 20, extra = ["imm", "obes", "prot"].filter(g).length;
          if (a < thr || (a < 25 && extra)) {
            if (g("bleed")) L.push(`Albumin ${a} g/L: high thrombosis risk but <b>high bleeding risk</b> — individual decision; at least mechanical measures and LMWH while admitted.`);
            else L.push(`Albumin ${a} g/L${dx === "mn" ? " with membranous" : ""}${extra ? ` + ${extra} extra risk(s)` : ""}: <b>discuss prophylactic anticoagulation</b> (warfarin INR 2–3 or LMWH) while albumin stays low (KDIGO expert consensus).`);
          } else L.push(`Albumin ${a} g/L: prophylactic anticoagulation not usually needed; LMWH if admitted/immobile.`);
        }
        L.push("Avoid over-diuresis; reassess as albumin recovers (&gt; 30 g/L).");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    },

    aspplan(el, U) {
      el.innerHTML = `<h4>Aspiration — antibiotics or not?</h4>
<div class="row">${sel("t", "Time since aspiration event", [["lt", "&lt; 48 h (witnessed)"], ["gt", "≥ 48 h / not witnessed"]])}${sel("set", "Setting", [["c", "Community"], ["h", "Hospital ≥ 48 h / recent IV antibiotics"]])}</div>
<div class="checks">${chk("imp", "Not improving / worsening after 48 h")}${chk("sbo", "Small bowel obstruction or gastric colonisation (PPI, tube)")}${chk("imm", "Immunosuppressed")}${chk("abs", "Cavity, abscess or empyema")}${chk("sev", "Septic shock / ICU")}${chk("dys", "Known dysphagia / stroke / dementia")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const v = k => U.$(`[data-k=${k}]`, el).value, g = k => U.$(`[data-k=${k}]`, el).checked, L = [];
        const pneumonitis = v("t") === "lt" && !g("imp") && !g("abs");
        if (pneumonitis && !g("sbo") && !g("imm") && !g("sev")) L.push("<b>Likely aspiration pneumonitis</b>: suction, oxygen, supportive care — <b>no antibiotics now</b>; reassess at 48 h.");
        else {
          if (pneumonitis) L.push("Early aspiration but high-risk feature: empirical antibiotics reasonable; stop at 48–72 h if cultures negative and rapid improvement.");
          else L.push("<b>Aspiration pneumonia</b>: treat as pneumonia.");
          L.push(v("set") === "c" && !g("sev") ? "Community regimen: amoxicillin-clavulanate or ceftriaxone (local CAP guide), 5–7 days." : "Hospital/severe regimen: piperacillin-tazobactam (local HAP guide), 7 days.");
        }
        if (g("abs")) L.push("Abscess/empyema: <b>add anaerobic cover</b> (metronidazole if regimen lacks it); drain empyema; longer course.");
        else L.push("Routine extra anaerobic cover (metronidazole) not needed.");
        if (g("dys")) L.push("Swallow assessment, upright positioning, oral care; discuss diet texture and goals of care.");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    }
  });
})();
