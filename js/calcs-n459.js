/* N-459 calculators: turpcalc, tacocalc, nppecalc, repecalc, pgtcalc */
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
    turpcalc(el, U) {
      build(el, U, "Transurethral resection syndrome", [["na", "Serum sodium (mmol/L)", "e.g. 118"], ["deficit", "Fluid deficit (mL)", "e.g. 1200"], ["hr", "Heart rate (beats/minute)", "e.g. 52"], ["sbp", "Systolic pressure (mmHg)", "e.g. 172"], ["osm", "Measured osmolality (mOsmol/kg)", "e.g. 255"]], [["fits", "Seizures or obtundation"], ["symptoms", "Restless, headache, nausea or visual disturbance"], ["glycine", "Glycine-based irrigation used"], ["oedema", "Pulmonary oedema"], ["spinal", "Spinal or regional anaesthesia, patient awake"], ["ongoing", "Resection still in progress"]], (v, g) => {
        const na = v("na"), d = v("deficit"), hr = v("hr"), sbp = v("sbp"), osm = v("osm"), L = [];
        if (!n(na) || na < 80 || na > 180 || !n(d) || d < 0 || d > 20000 || !n(hr) || hr < 0 || hr > 250 || !n(sbp) || sbp < 0 || sbp > 300 || !n(osm) || osm < 150 || osm > 400) return null;
        if (hr < 60 && sbp > 140) L.push("BRADYCARDIA " + hr + " WITH HYPERTENSION " + sbp + " mmHg: this is the signature of the syndrome. Every other cause of peri-operative collapse gives tachycardia with hypotension, so treat this as resection syndrome until proved otherwise.");
        else if (hr > 100 && sbp < 100) L.push("Tachycardia with hypotension: this is NOT the pattern of resection syndrome. Consider urosepsis, haemorrhage or bladder perforation instead.");
        if (g("ongoing")) L.push("RESECTION STILL IN PROGRESS: stop it now, and stop intravenous fluids.");
        if (d >= 1000) L.push("Fluid deficit " + d + " mL: a deficit of 1 to 1.5 litres is linked to a significant rise in neurological symptoms. Stop resecting at this point rather than waiting for symptoms to appear.");
        else L.push("Fluid deficit " + d + " mL: keep measuring irrigation run in minus fluid recovered, and stop at about a litre.");
        L.push("Sodium " + na + " mmol/L. " + (na < 120 ? "Severe acute dilutional hyponatraemia." : na < 130 ? "Moderate fall." : "Mild or no fall yet — recheck, since it can drop quickly."));
        if (g("fits")) L.push("SEIZURES OR OBTUNDATION: give hypertonic saline now. One source restricts it to osmolality below 260 mOsmol/kg" + (osm < 260 ? ", and the measured osmolality of " + osm + " meets that" : ", and the measured osmolality of " + osm + " does not, so reconsider other causes of the neurology") + ". Aim to raise sodium by no more than 10 to 12 mmol in 24 hours, but remember this fall is ACUTE, so fear of osmotic demyelination should not delay treatment. Treat the fits with a benzodiazepine; magnesium is sometimes considered.");
        else L.push("No seizures or obtundation: fluid restriction, intravenous furosemide 40 mg and time are enough. Recheck sodium until it is stable.");
        if (g("oedema")) L.push("Pulmonary oedema: give oxygen, sit the patient up and diurese; consider non-invasive ventilation.");
        if (g("glycine")) L.push("Glycine irrigation: check AMMONIA as well, since glycine raises glycine, serine and ammonia and can cause encephalopathy. Glycine fluids should be avoided where possible — bipolar resection with isotonic saline is the most effective prevention.");
        if (g("symptoms") && g("spinal")) L.push("Awake patient reporting early symptoms: this is exactly why regional anaesthesia is preferred for these operations. Under general anaesthesia these warnings are invisible until the patient is already in trouble.");
        else if (!g("spinal")) L.push("Under general anaesthesia the early symptoms cannot be reported, so rely on the fluid deficit, pulse and pressure instead.");
        return L;
      });
    },
    tacocalc(el, U) {
      build(el, U, "Transfusion-associated circulatory overload", [["age", "Age (years)", "e.g. 82"], ["wt", "Weight (kg)", "e.g. 45"], ["units", "Units transfused", "e.g. 2"], ["hours", "Hours since transfusion started", "e.g. 4"], ["sbp", "Systolic pressure (mmHg)", "e.g. 168"]], [["jvp", "Raised jugular venous pressure"], ["balance", "Positive fluid balance before transfusion"], ["bnp", "Natriuretic peptide risen"], ["diuresis", "Improved with diuresis"], ["cardiorenal", "Cardiac, pulmonary or renal disease"], ["hypotension", "HYPOTENSION instead of hypertension"]], (v, g) => {
        const a = v("age"), w = v("wt"), u = v("units"), h = v("hours"), s = v("sbp"), L = [];
        if (!n(a) || a < 0 || a > 120 || !n(w) || w < 1 || w > 300 || !n(u) || u < 0 || u > 60 || !n(h) || h < 0 || h > 200 || !n(s) || s < 0 || s > 300) return null;
        if (g("hypotension") && !g("jvp")) {
          L.push("HYPOTENSION WITH A NORMAL VENOUS PRESSURE: this points to transfusion-related ACUTE LUNG INJURY, anaphylaxis or sepsis, not circulatory overload. The treatments are opposite — diuresis is HARMFUL in permeability oedema.");
          return L;
        }
        let risk = 0;
        if (a >= 70) risk++;
        if (w < 50) risk++;
        if (g("cardiorenal")) risk++;
        if (g("balance")) risk++;
        if (u >= 2) risk++;
        L.push("Risk features: " + risk + " of 5 (age 70 or more, weight under 50 kg, cardiac/pulmonary/renal disease, positive balance before transfusion, two or more units). At " + a + " years and " + w + " kg, a single unit is a substantial fluid load.");
        L.push(h <= 12 ? "Onset " + h + " hours after starting: within the 12-hour window used in current definitions; older haemovigilance reports used 6 hours." : "Onset " + h + " hours after starting: outside the usual 6 to 12 hour window, so reconsider other causes.");
        let hydro = 0;
        if (s > 140) hydro++;
        if (g("jvp")) hydro++;
        if (g("balance")) hydro++;
        if (g("bnp")) hydro++;
        if (g("diuresis")) hydro++;
        L.push("Hydrostatic features: " + hydro + " of 5 (hypertension, raised venous pressure, positive balance, rising natriuretic peptide, response to diuresis). " + (hydro >= 2 ? "This is circulatory overload, not acute lung injury." : "Few hydrostatic features — reconsider acute lung injury, sepsis or anaphylaxis before diuresing."));
        if (hydro >= 2) L.push("STOP THE TRANSFUSION, sit the patient up, give oxygen and intravenous furosemide. Use non-invasive ventilation for respiratory failure. REPORT the reaction so it is counted: this is now one of the leading causes of transfusion-related death and is the reaction most often misrecorded.");
        if (u >= 2) L.push("Give ONE UNIT AT A TIME with reassessment between units, over 2 to 4 hours in anyone frail or elderly. That single habit prevents most of these episodes.");
        if (g("balance")) L.push("Already in positive balance before transfusion: do not transfuse such a patient without a diuretic plan.");
        return L;
      });
    },
    nppecalc(el, U) {
      build(el, U, "Negative pressure pulmonary oedema", [["mins", "Minutes from the obstructed breath", "e.g. 15"], ["age", "Age (years)", "e.g. 26"], ["spo2", "Oxygen saturation (%)", "e.g. 86"], ["hours", "Hours since onset", "e.g. 6"]], [["froth", "Pink frothy sputum"], ["bilat", "Bilateral infiltrates on chest radiograph"], ["cardiac", "Cardiac history or abnormal echocardiogram"], ["aspiration", "Witnessed aspiration"], ["cpap", "Positive pressure already applied"], ["osa", "Obstructive sleep apnoea or nasal/throat surgery"]], (v, g) => {
        const m = v("mins"), a = v("age"), sp = v("spo2"), h = v("hours"), L = [];
        if (!n(m) || m < 0 || m > 1000 || !n(a) || a < 0 || a > 120 || !n(sp) || sp < 30 || sp > 100 || !n(h) || h < 0 || h > 200) return null;
        if (g("aspiration")) L.push("WITNESSED ASPIRATION: this changes the diagnosis and is the one situation where antibiotics may be justified. Look for a dependent or unilateral distribution on the radiograph.");
        if (g("cardiac")) L.push("Cardiac history or abnormal echocardiogram: consider cardiogenic oedema instead, where diuresis does help.");
        if (m <= 60 && g("froth") && g("bilat") && !g("cardiac")) L.push("Pink frothy sputum with bilateral infiltrates " + m + " minutes after an obstructed breath in a patient with a normal heart: this is negative pressure pulmonary oedema. Forceful inspiration against a closed airway generates pleural pressures of minus 50 to minus 100 cm of water, driving fluid into the alveoli.");
        if (a < 45) L.push("Age " + a + " years: the classic patient is a young, fit, often muscular adult who can generate large negative pressures. This patient looks like fulminant heart failure but is not.");
        L.push("Saturation " + sp + "%. " + (sp < 92 ? "Hypoxaemic: give 100% oxygen." : "Acceptable: continue oxygen and monitoring."));
        L.push(g("cpap") ? "Positive pressure applied: correct. Continue mask continuous positive airway pressure, escalating to reintubation with positive end-expiratory pressure if oxygenation fails — it splints the alveoli while the fluid reabsorbs." : "APPLY POSITIVE PRESSURE: mask continuous positive airway pressure, or reintubation with positive end-expiratory pressure where oxygenation fails. This is the treatment.");
        L.push("Do NOT reach for diuretics: the patient is not fluid overloaded. Do not give antibiotics unless aspiration is proved.");
        if (h > 48 && !g("aspiration")) L.push("Still unwell at " + h + " hours: this condition usually resolves within 12 to 48 hours, so reconsider aspiration or another diagnosis.");
        else L.push("Expect resolution within 12 to 48 hours. Tell the team so the patient is not admitted for days on diuretics and antibiotics.");
        if (g("osa")) L.push("Obstructive sleep apnoea or nasal or throat surgery: higher risk. Record the event for future anaesthetic planning.");
        L.push("Prevent by treating laryngospasm early: jaw thrust, the Larson manoeuvre, continuous positive airway pressure with 100% oxygen, deepening anaesthesia with propofol 0.5 to 0.8 mg/kg, and suxamethonium before the damaging pressures are generated.");
        return L;
      });
    },
    repecalc(el, U) {
      build(el, U, "Re-expansion pulmonary oedema", [["days", "Days of lung collapse before drainage", "e.g. 8"], ["vol", "Fluid drained (mL; 0 if air only)", "e.g. 1800"], ["spo2", "Oxygen saturation (%)", "e.g. 88"], ["mins", "Minutes since drainage", "e.g. 40"]], [["cough", "Persistent cough or chest tightness during drainage"], ["unilat", "Oedema confined to the DRAINED side"], ["smoke", "Smoking history"], ["effusion", "Drain is for FLUID (effusion). Leave empty if it is for air (pneumothorax)"], ["clamped", "Drain is clamped now"], ["diuresed", "Diuretic already given"]], (v, g) => {
        const d = v("days"), vol = v("vol"), sp = v("spo2"), m = v("mins"), L = [];
        if (!n(d) || d < 0 || d > 400 || !n(vol) || vol < 0 || vol > 15000 || !n(sp) || sp < 30 || sp > 100 || !n(m) || m < 0 || m > 5000) return null;
        if (g("cough")) L.push("PERSISTENT COUGH OR CHEST TIGHTNESS DURING DRAINAGE: that is the warning sign. " + (g("effusion") ? "Stop and clamp the drain now." : "With a pneumothorax stop any suction, give oxygen and call a senior, but do not clamp a bubbling drain.") + " This complication is caused by the operator, not the disease.");
        if (vol > 1500) L.push("Volume drained " + vol + " mL: above the 1 to 1.5 litre limit advised for a single sitting. It is mostly described after drainage of more than about a litre.");
        else if (vol > 1000) L.push("Volume drained " + vol + " mL: at the limit. Stop here rather than draining to dryness.");
        else L.push("Volume drained " + vol + " mL: within the usual limit for one sitting.");
        if (d >= 3) L.push("Collapsed for " + d + " days: a lung collapsed for days or weeks has lost surfactant and has ischaemic capillaries, so re-expansion injures vessels that a lung collapsed for hours tolerates. This is the major risk factor.");
        else L.push("Collapsed for " + d + " days: short collapse carries lower risk, though it does not abolish it.");
        if (g("smoke")) L.push("Smoking history: associated with higher risk in the 2024 meta-analysis, along with longer symptom duration and larger pneumothorax.");
        if (g("effusion")) L.push("Large effusion: one retrospective study found pleural effusion itself a risk factor. Stop early rather than draining to dryness.");
        if (g("unilat")) L.push("OEDEMA CONFINED TO THE DRAINED SIDE: that confirms the diagnosis, since unilateral oedema is otherwise rare. Symptoms appear within the first hour and worsen over 24 to 48 hours.");
        L.push("Saturation " + sp + "% at " + m + " minutes. " + (sp < 92 ? "Give high-flow oxygen with continuous positive airway pressure; ventilate if oxygenation fails." : "Continue oxygen and close monitoring through the next 24 to 48 hours."));
        L.push(g("diuresed") ? "DIURETIC GIVEN: watch for hypotension. The oedema is permeability-driven and the patient may be hypovolaemic because fluid has shifted into the lung." : "Use a diuretic cautiously if at all — assess volume status first, since aggressive diuresis causes hypotension here.");
        L.push(g("effusion") ? "Drain for FLUID: clamp after 1 to 1.5 litres, or at once for repeated cough or chest pain, and let the rest out later in steps. If the drain bubbles, air is leaking: do not keep it clamped." : "Drain for AIR: do not clamp a bubbling drain, even after a long collapse, because this can cause a tension pneumothorax. No routine suction at the start. The drain must be open and working before CPAP." + (g("clamped") ? " THE DRAIN IS CLAMPED NOW: if it was bubbling, or the patient is worse, unclamp it at once and call a senior." : ""));
        return L;
      });
    },
    pgtcalc(el, U) {
      build(el, U, "Propylene glycol toxicity", [["gap", "Osmol gap (mOsmol/kg)", "e.g. 18"], ["lactate", "Lactate (mmol/L)", "e.g. 4"], ["dose", "Lorazepam dose (mg/kg/day)", "e.g. 1.5"], ["days", "Days of infusion", "e.g. 4"], ["creat", "Creatinine (micromol/L)", "e.g. 180"]], [["measured", "MEASURED osmolality obtained, not estimated"], ["acidosis", "Unexplained anion gap metabolic acidosis"], ["phen", "Phenytoin, diazepam or intravenous co-trimoxazole also given"], ["cns", "Reduced consciousness, agitation or seizures"], ["haem", "Haemolysis or arrhythmia"], ["stopped", "Infusion already stopped"]], (v, g) => {
        const gap = v("gap"), lac = v("lactate"), dose = v("dose"), d = v("days"), cr = v("creat"), L = [];
        if (!n(gap) || gap < -20 || gap > 200 || !n(lac) || lac < 0 || lac > 40 || !n(dose) || dose < 0 || dose > 50 || !n(d) || d < 0 || d > 200 || !n(cr) || cr < 0 || cr > 3000) return null;
        if (!g("measured")) L.push("REQUEST A MEASURED OSMOLALITY. The osmol gap cannot be calculated without it and it is not on a routine panel — this is the step most often missed.");
        L.push(gap >= 10 ? "Osmol gap " + gap + ": at or above the threshold of 10, which carried a likelihood ratio of 4.4 for a propylene glycol concentration above 18 mg/dL. A gap rising over days in this setting is close to diagnostic." : "Osmol gap " + gap + ": below 10. Accumulation is less likely, though the thresholds come from small studies and are not firmly established.");
        L.push("Lactate " + lac + " mmol/L: remember lactate MISLEADS here. Propylene glycol is oxidised by alcohol dehydrogenase to lactic acid, so lactate can be raised without hypoperfusion, and a normal lactate does not exclude accumulation. Lactate did not correlate with concentrations in one study.");
        if (dose >= 1) L.push("Lorazepam " + dose + " mg/kg/day: at or above the 1 mg/kg/day threshold at which screening with the osmol gap is most useful. Intravenous lorazepam is about 80% propylene glycol.");
        if (d >= 2) L.push("Infusion running " + d + " days: cases arise from prolonged infusion of THERAPEUTIC doses, so a normal prescription does not reassure.");
        if (cr > 120) L.push("Creatinine " + cr + " micromol/L: renal impairment is the usual precipitant, since accumulation then occurs at therapeutic doses.");
        if (g("acidosis")) L.push("Unexplained anion gap acidosis: ask what the drug is DISSOLVED IN, not what the drug is. Teams search for sepsis and ischaemic bowel while the cause sits in the infusion pump.");
        if (g("phen")) L.push("Phenytoin, diazepam or intravenous co-trimoxazole also given: phenytoin and diazepam are about 40% diluent and co-trimoxazole contains it too, so this is a ward problem as well as an intensive care one. Add up every source.");
        L.push(g("stopped") ? "Infusion stopped: the acidosis should clear over a day or two. Recheck the gas and osmol gap." : "STOP THE INFUSION and switch sedation to an agent without this diluent, such as midazolam, propofol or dexmedetomidine.");
        if ((gap >= 10 && g("acidosis") && cr > 120) || g("haem") || g("cns")) L.push("Severe or renally impaired: consider FOMEPIZOLE to block alcohol dehydrogenase, and haemodialysis or continuous haemofiltration. Support seizures, arrhythmia and haemolysis.");
        L.push("Prevent by limiting the duration of lorazepam infusions and watching the cumulative dose in renal impairment.");
        return L;
      });
    }
  });
})();
