/* N-463 calculators: alpsev, dropsycheck, pyrethsev
   Every figure used here comes from a source read for batch N-463 and cited on the matching page. */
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
  const r1 = x => Math.round(x * 10) / 10;

  window.EXTRA_CALCS = Object.assign(window.EXTRA_CALCS || {}, {

    alpsev(el, U) {
      build(el, U, "Phosphide poisoning: risk and weight-based doses",
        [["amt", "Amount swallowed (mg of phosphide salt)", "e.g. 3000"], ["wt", "Weight (kg)", "e.g. 60"], ["hrs", "Hours since ingestion", "e.g. 2"], ["sbp", "Systolic blood pressure (mmHg)", "e.g. 86"], ["hr", "Heart rate (beats/min)", "e.g. 124"], ["ph", "Arterial pH", "e.g. 7.19"], ["hco3", "Bicarbonate (mmol/L)", "e.g. 11"]],
        [["zinc", "Zinc phosphide (grey rat-poison powder) rather than an aluminium phosphide tablet"], ["fresh", "Tablet was fresh, from a sealed foil tube"], ["vomited", "Vomited after the ingestion"], ["ecg", "ECG abnormal (ST or T change, block, wide QRS or ventricular arrhythmia)"], ["presspite", "Still hypotensive despite fluid and a vasopressor"], ["glucose", "Hourly glucose measurement possible"], ["icu", "Intensive care or ventilation available here"]],
        (v, g) => {
          const amt = v("amt"), wt = v("wt"), hrs = v("hrs"), sbp = v("sbp"), hr = v("hr"), ph = v("ph"), hco3 = v("hco3"), L = [];
          if (!n(amt) || amt < 0 || amt > 100000 || !n(wt) || wt < 2 || wt > 250 || !n(hrs) || hrs < 0 || hrs > 120 || !n(sbp) || sbp < 20 || sbp > 300 || !n(hr) || hr < 10 || hr > 300 || !n(ph) || ph < 6.5 || ph > 7.9 || !n(hco3) || hco3 < 1 || hco3 > 50) return null;

          // Dose
          if (g("zinc")) L.push("ZINC PHOSPHIDE: " + amt + " mg swallowed. Slower and usually milder than aluminium phosphide — mortality was 7% in 455 Thai patients, most of whom had only gastrointestinal symptoms. Observe in hospital for 2 DAYS: three-quarters of those who died developed systemic symptoms within 24 hours.");
          else if (amt >= 500) L.push("ALUMINIUM PHOSPHIDE " + amt + " mg (roughly " + r1(amt / 3000) + (r1(amt / 3000) === 1 ? " standard 3 g tablet)" : " standard 3 g tablets)") + ": 500 mg or more carries a reported mortality of 30 to 100%. Treat as life-threatening whatever the patient looks like.");
          else if (amt >= 150) L.push("ALUMINIUM PHOSPHIDE " + amt + " mg: inside the reported lethal range of 150 to 500 mg, with mortality quoted at 70 to 100%. Treat as life-threatening.");
          else L.push("ALUMINIUM PHOSPHIDE " + amt + " mg: below the usually quoted lethal range of 150 to 500 mg, but the history is often wrong and survival depends on the tablet's age as much as its number. Admit and monitor.");
          L.push(g("fresh") ? "FRESH SEALED TABLET: worst case — the tablet still carries its full load of phosphine, and blood phosphine concentrations are highest in these patients." : "Tablet not known to be fresh: if the packet had been open, much of the phosphine will already have escaped and the outcome is usually better. Ask the family to bring the packet.");
          L.push(g("vomited") ? "Vomited after the ingestion: this has been associated with better outcome." : "No vomiting after the ingestion: this is listed among the poor prognostic features. Do NOT induce vomiting — it fills the room with phosphine.");

          // Risk
          const si = hr / sbp;
          const risk = [];
          if (hco3 < 16.75) risk.push("bicarbonate " + hco3 + " (below 16.75)");
          if (ph < 7.34) risk.push("pH " + ph + " (below 7.34)");
          if (si > 1.14) risk.push("shock index " + r1(si) + " (above 1.14)");
          if (sbp < 90) risk.push("systolic " + sbp + " mmHg");
          if (g("ecg")) risk.push("abnormal ECG");
          L.push(risk.length ? "HIGH RISK: " + risk.join(", ") + ". In a prospective cohort, bicarbonate below 16.75 mmol/L separated those who died from those who lived with a sensitivity of 96% (area under the curve 0.89), and an abnormal ECG was far commoner among non-survivors. Intensive care now." : "None of the published high-risk markers present (bicarbonate " + hco3 + ", pH " + ph + ", shock index " + r1(si) + "). This is NOT reassurance: deterioration at 6 to 24 hours is the usual pattern. Repeat the gas and the ECG every 2 to 4 hours.");
          if (hrs < 12) L.push("Hour " + hrs + " after ingestion: most deaths occur in the first 24 hours from circulatory collapse and arrhythmia. Liver injury appears at 48 to 72 hours and pulmonary oedema up to 72 hours, so the monitoring does not stop at a day.");
          else L.push("Hour " + hrs + ": past the peak of cardiovascular death, but watch for pulmonary oedema and liver and kidney injury for another 2 to 3 days.");

          // Decontamination and doses
          L.push("DECONTAMINATION: liquid paraffin or coconut oil down a nasogastric tube, NEVER water. Meta-analysis of 7 randomised trials: with paraffin oil, mortality risk ratio 0.59 (0.45 to 0.76) and intubation risk ratio 0.59 (0.46 to 0.76). Give 200 mL through the tube, repeated every 2 hours until diarrhoea; no validated paediatric volume exists.");
          L.push("MAGNESIUM SULPHATE (50% = 500 mg/mL): " + (wt < 40 ? "child regimen 200 mg/kg over 0 to 2 hours = " + r1(0.2 * wt) + " g (" + r1(0.4 * wt) + " mL), then 40 mg/kg/hour = " + r1(0.04 * wt) + " g (" + r1(0.08 * wt) + " mL) an hour. The one paediatric series does not say how long the infusion ran: check the magnesium level, the reflexes and the breathing, and stop if reflexes are lost." : "adult regimen 1 g IV then 1 g/hour for 24 hours, then 1 g 6-hourly for about 5 days. Evidence conflicts, but it is cheap, available and corrects a real deficit.") + " Check magnesium, potassium and calcium.");
          L.push("INSULIN-EUGLYCAEMIA (the strongest single-drug evidence: mortality 64.8% versus 96.3% in a randomised trial): bolus 1 IU/kg = " + Math.round(wt) + " IU, then 0.2 to 0.5 IU/kg/hour = " + r1(0.2 * wt) + " to " + r1(0.5 * wt) + " IU/hour, with dextrose through a large vein — about 0.5 g/kg with the bolus = " + r1(0.5 * wt) + " g (" + Math.round(wt) + " mL of 50% dextrose), then titrated by hourly glucose to keep it between 5.5 and 14 mmol/L. " + (g("glucose") ? "Hourly glucose confirmed: start it." : "HOURLY GLUCOSE IS NOT AVAILABLE HERE — do not start this infusion until it is, or until the patient is somewhere it can be done."));
          L.push("N-ACETYLCYSTEINE (meta-analysis of 4 randomised trials: mortality risk ratio 0.50): 150 mg/kg over 1 hour = " + r1(0.15 * wt) + " g, then 50 mg/kg over 4 hours = " + r1(0.05 * wt) + " g, then 100 mg/kg over 16 hours = " + r1(0.1 * wt) + " g.");
          if (ph < 7.0) L.push("pH " + ph + ": below 7.0, so sodium bicarbonate is reasonable — but full correction guided by base excess did not change survival, and bicarbonate worsens intracellular acidosis. The real treatment is perfusion.");
          else L.push("pH " + ph + ": above 7.0, so do NOT give sodium bicarbonate. The acidosis is hypoperfusion, and chasing the number does not help.");
          if (g("presspite")) L.push("STILL HYPOTENSIVE ON FLUID AND A VASOPRESSOR: add insulin-euglycaemia if not running; recheck potassium, magnesium, calcium and glucose; reassess volume with ultrasound rather than giving more blind boluses, because the circulation leaks; consider 20% lipid emulsion (one open-label trial: mortality 22.9% versus 62.0%, corrected relative risk 0.37) at 1.5 mL/kg = " + r1(1.5 * wt) + " mL, or the trial regimen of 250 mL then 250 mL over 20 minutes in an adult.");
          L.push(g("icu") ? "Intensive care available here: echocardiography, invasive monitoring and ventilation as needed. Where veno-arterial ECMO exists, an ejection fraction of 35% or less with pH 7.0 or lower or systolic under 80 mmHg is the published trigger (mortality 33.3% with ECMO versus 86.7% without) — refer early, because the heart recovers completely in survivors." : "NO INTENSIVE CARE HERE: telephone the referral hospital NOW and transfer while the patient still has a blood pressure. Send oxygen, suction, IV fluids and a written record of times, amount, tablet type and every dose given.");
          L.push("STAFF: phosphine comes off the vomit and the gastric washings and has poisoned hospital staff. Ventilate the room, stay upwind and above the patient, gloves and gown for everyone, contain the washings. A surgical mask does not protect.");
          return L;
        });
    },

    dropsycheck(el, U) {
      build(el, U, "Epidemic dropsy: case fit, severity and public health steps",
        [["affected", "People in the household with swollen legs (including this patient)", "e.g. 3"], ["weeks", "Weeks the household has used this oil", "e.g. 6"], ["age", "Age (years)", "e.g. 34"], ["hr", "Heart rate (beats/min)", "e.g. 108"], ["spo2", "Oxygen saturation (%)", "e.g. 95"], ["iop", "Highest intraocular pressure (mmHg), 0 if not measured", "e.g. 24"]],
        [["oedema", "Bilateral pitting oedema of both legs"], ["skin", "Erythema, tenderness or dark pigmentation of the legs"], ["itch", "Perianal itching"], ["gi", "Diarrhoea, vomiting or abdominal pain before the swelling"], ["oil", "Loose or unlabelled cooking oil, or oil shared from one source"], ["chf", "Orthopnoea, raised jugular venous pressure or basal crackles"], ["sparedchild", "A child under 3 in the house who eats only breast milk and is well"], ["proteinuria", "Heavy proteinuria on dipstick"]],
        (v, g) => {
          const a = v("affected"), wk = v("weeks"), age = v("age"), hr = v("hr"), spo2 = v("spo2"), iop = v("iop"), L = [];
          if (!n(a) || a < 1 || a > 200 || !n(wk) || wk < 0 || wk > 520 || !n(age) || age < 0 || age > 120 || !n(hr) || hr < 20 || hr > 250 || !n(spo2) || spo2 < 30 || spo2 > 100 || !n(iop) || iop < 0 || iop > 80) return null;

          let score = 0;
          if (a > 1) score += 2;
          if (g("oedema")) score += 2;
          if (g("skin")) score += 1;
          if (g("itch")) score += 1;
          if (g("gi")) score += 1;
          if (g("oil")) score += 2;
          if (g("sparedchild")) score += 1;
          if (g("proteinuria")) score -= 2;
          if (score < 0) score = 0;

          L.push(score >= 6 ? "FITS EPIDEMIC DROPSY WELL (" + score + " of 10 features). Act as if it is: stop the oil today." : score >= 3 ? "POSSIBLE epidemic dropsy (" + score + " of 10). Stop the oil anyway while you work through the other causes of bilateral oedema." : "POOR FIT (" + score + " of 10). Work through the other causes of oedema first — above all wet beriberi, which responds to thiamine within hours, and heart, kidney and liver disease.");
          if (!g("oedema")) L.push("Bilateral pitting leg oedema was present in 100% of patients in the Delhi, Assam, Nepali and Ethiopian series. Without it this diagnosis is unlikely.");
          if (g("proteinuria")) L.push("HEAVY PROTEINURIA argues AGAINST dropsy, in which the urine is bland. Investigate for nephrotic syndrome or glomerulonephritis.");
          L.push(a > 1 ? a + " people in one household affected: clustering is the single most useful clue. Examine EVERY member, including those who feel well — in the Addis Ababa outbreak 83 of 106 household members of affected homes were affected." : "Only one person affected so far: still ask about the oil and examine the household. Single-family and even single-patient cases are reported, including one traced to adulterated SESAME oil and four from oil used for MASSAGE.");
          if (g("sparedchild")) L.push("A well breastfed toddler in an affected house SUPPORTS the diagnosis: children of about 3 and under, who do not eat food cooked in the oil, were spared in every outbreak.");
          L.push(g("oil") ? "Loose or shared oil: take a SEALED, LABELLED sample from the home and from the shop or mill before the family discards it, and send it for sanguinarine testing." : "Ask again about every oil in the house, including any given by relatives and any used on the skin or hair.");
          if (wk >= 1) L.push("About " + wk + " weeks of exposure. Severity and outcome track how long the family went on cooking with the oil, so the clock stops today. Expect the oedema to take about SIX WEEKS to settle after the oil stops, and the carditis 2 to 3 weeks.");

          const sev = [];
          if (g("chf")) sev.push("signs of congestive cardiac failure");
          if (spo2 < 92) sev.push("oxygen saturation " + spo2 + "%");
          L.push(sev.length ? "SEVERE: " + sev.join(", ") + ". Congestive cardiac failure caused almost every reported death (all six deaths in the Delhi series and three of four in Assam). Admit: oxygen, sitting up, intravenous furosemide for CARDIAC congestion only, ECG, chest X-ray and echocardiography." : "No features of heart failure at present: admission is decided by the heart, the breathing and the kidneys, not by the swelling.");
          if (hr > 100 && !g("chf")) L.push("Resting tachycardia " + hr + " without signs of failure: this is the rule rather than a danger sign — 98.4% of 106 Delhi patients and 82% of 164 Ethiopian patients had it. Recheck the pulse at every visit and examine the heart each time, but do not give diuretics for the tachycardia alone.");
          if (spo2 < 92 && !g("chf")) L.push("Hypoxia without heart failure signs: think non-cardiogenic pulmonary oedema — lung function in these patients shows a restrictive defect with reduced gas transfer and a normal echocardiogram, and ARDS caused the deaths in one Ethiopian hospital series.");
          L.push("The leg oedema itself responds POORLY to diuretics and settles on its own. Use diuretics for cardiac congestion only; escalating them for stubborn legs causes hypovolaemia and kidney injury in a patient whose plasma volume is already low.");
          if (iop > 22) L.push("Intraocular pressure " + iop + " mmHg is raised (above 22). About 11% of patients have this at presentation and about 9% develop open-angle glaucoma over three months. Treat under ophthalmology advice and review WEEKLY — the rise is usually transient, with almost nobody needing drops after 20 weeks.");
          else if (iop > 0) L.push("Intraocular pressure " + iop + " mmHg is not raised — but visual field defects occurred in 90% of eyes with NORMAL pressure in one study, so refer anyone with a visual symptom for fields and fundus anyway.");
          else L.push("Eye pressure not measured: examine acuity and the fundus today and arrange tonometry. Glaucoma and field loss are the lasting harm of this poisoning.");
          if (age < 3) L.push("Under 3 years: no child of this age was affected in the published outbreaks, because they eat only breast milk. Look hard for another explanation.");
          L.push("PUBLIC HEALTH, today: notify the district health officer and food safety authority; seal and label oil samples from the home and the supplier; search the neighbouring houses; replace the family's oil with a safe one. Closing the implicated oil firm ended the Addis Ababa outbreak within six weeks.");
          return L;
        });
    },

    pyrethsev(el, U) {
      build(el, U, "Pyrethroid poisoning: severity, atropine decision and observation",
        [["vol", "Volume swallowed (mL), 0 if skin or inhalation only", "e.g. 90"], ["wt", "Weight (kg)", "e.g. 55"], ["hrs", "Hours since exposure", "e.g. 3"], ["glu", "Glucose (mmol/L)", "e.g. 9.5"], ["lac", "Lactate (mmol/L), 0 if not measured", "e.g. 3.8"]],
        [["type2", "Type II compound (name contains cyano group: cypermethrin, deltamethrin, lambda-cyhalothrin, fenvalerate, cyfluthrin)"], ["op", "Product also contains an organophosphate or carbamate"], ["solvent", "Liquid product with a kerosene, xylene or similar solvent"], ["pbo", "Piperonyl butoxide in the product"], ["cholinergic", "Cholinergic signs: wet chest, miosis, bradycardia, fasciculations, sweating"], ["seizure", "Seizure or depressed consciousness"], ["emesis", "Vomiting was induced at home"], ["resp", "Cough, tachypnoea or hypoxia"]],
        (v, g) => {
          const vol = v("vol"), wt = v("wt"), hrs = v("hrs"), glu = v("glu"), lac = v("lac"), L = [];
          if (!n(vol) || vol < 0 || vol > 5000 || !n(wt) || wt < 2 || wt > 250 || !n(hrs) || hrs < 0 || hrs > 168 || !n(glu) || glu < 0.5 || glu > 60 || !n(lac) || lac < 0 || lac > 40) return null;

          L.push(g("type2") ? "TYPE II (cyano) compound: expect the CS syndrome — coarse tremor, choreoathetosis, hypersalivation (about 21%), depressed sensorium (about 19%) and seizures (about 7%). Moderate or severe toxicity was associated with lambda-cyhalothrin and with the volume swallowed." : "TYPE I (no cyano group) or compound unknown: expect the T syndrome — fine tremor, reflex hyperexcitability, paraesthesia. Type I can still cause seizures and coma in small children, so do not dismiss a drowsy toddler.");
          if (vol > 0) L.push("Volume swallowed " + vol + " mL. " + (vol > 250 ? "ABOVE 250 mL: in a Korean series this, and a lactate above 3.5 mmol/L, predicted an atypical complicated course. Treat as potentially severe." : "Below the 250 mL that predicted an atypical course — but volume histories are unreliable, so watch the patient, not the number."));
          else L.push("No ingestion: skin or inhalation exposure. Remove clothing and wash with soap and cool water. Facial paraesthesia peaks at 3 to 6 hours and settles by about 24 hours; heat, sunlight, sweating and water make it worse.");

          if (g("op")) L.push("ORGANOPHOSPHATE OR CARBAMATE IN THE SAME PRODUCT: this is now a cholinergic poisoning. Give atropine 2 to 5 mg IV (child 0.05 mg/kg = " + r1(0.05 * wt) + " mg, the Bhutan STG figure), repeated every 5 minutes — doubling each dose is usual practice — until the chest is dry, plus pralidoxime 1 to 2 g then 0.5 to 1 g/hour (child 20 to 50 mg/kg = " + Math.round(20 * wt) + " to " + Math.round(50 * wt) + " mg, then 10 to 20 mg/kg/hour). Expect fewer ventilator-free days than with either poison alone, watch for the intermediate syndrome, and be ready for cholinergic features to RECUR for up to 3 to 4 weeks with a normal cholinesterase.");
          else if (g("cholinergic")) L.push("CHOLINERGIC SIGNS WITH NO ORGANOPHOSPHATE ON THE LABEL: assume the label is incomplete. Treat as organophosphate poisoning — atropine doubled every 5 minutes to a dry chest, pralidoxime — and send cholinesterase. Note that deltamethrin alone has mimicked organophosphate poisoning exactly, including a positive atropine challenge, so review the diagnosis as the picture evolves.");
          else L.push("NO CHOLINERGIC SIGNS: do NOT give atropine. It may lower the seizure threshold in pyrethroid poisoning, and the salivation of a type II compound is not on its own a reason for it. Small doses for genuinely troublesome secretions or pulmonary oedema are reasonable.");

          L.push("DO NOT LAVAGE and DO NOT induce vomiting: the solvent is the danger to the lungs. Activated charcoal 1 g/kg, to a maximum of 50 g (here " + Math.min(Math.round(wt), 50) + " g), only within 1 hour with a protected airway.");
          if (g("emesis")) L.push("VOMITING WAS INDUCED AT HOME: examine the chest carefully and X-ray it. A 21-month-old treated this way developed aspiration pneumonitis, ARDS, septic shock, multi-organ failure and a cardiac arrest. Admit even if neurologically well, and tell the family never to do it again.");
          if (g("solvent")) L.push("HYDROCARBON SOLVENT: aspiration pneumonitis is the commonest serious complication and caused the only death among 48 patients poisoned with a permethrin-xylene product. In 23 children who drank liquid mosquito repellent, 70% had mild to moderate ARDS from the kerosene rather than from the pyrethroid.");
          if (g("pbo")) L.push("PIPERONYL BUTOXIDE: it blocks pyrethroid metabolism, raising dermal absorption from about 1.5% to about 8% and oral absorption to 70% or more. Expect a bigger effective dose than the concentration suggests.");
          if (g("seizure")) L.push("SEIZURE OR DEPRESSED CONSCIOUSNESS: benzodiazepine first (diazepam 5 to 10 mg IV in an adult, 0.1 to 0.3 mg/kg = " + r1(0.1 * wt) + " to " + r1(0.3 * wt) + " mg in a child), then phenytoin or levetiracetam 15 to 20 and 20 to 60 mg/kg. Expect difficulty: a reported patient needed phenytoin, repeated benzodiazepines, propofol and phenobarbitone and was controlled only by paralysis and 48 hours of elective ventilation, after which she recovered completely. Escalate to intubation rather than titrating endlessly.");
          if (g("resp")) L.push("RESPIRATORY SIGNS: chest X-ray, oxygen, and airway pressure support if needed. 73% of reported children who swallowed a mosquito liquid needed respiratory support and 65% needed intensive care.");
          if (glu > 7.8) L.push("Glucose " + glu + " mmol/L is above the usual range. In 104 patients with type II poisoning, initial hyperglycaemia independently predicted complications in those without diabetes; no numerical cut-off was published, so treat this as a warning, not a threshold.");
          if (lac > 3.5) L.push("Lactate " + lac + " mmol/L: above 3.5 predicted an atypical complicated course. Intensive care.");

          const sev = g("op") || g("cholinergic") || g("seizure") || g("resp") || g("emesis") || vol > 250 || lac > 3.5;
          L.push(sev ? "OBSERVATION: admit. At least 24 hours for a solvent-containing ingestion or any child, at least 72 hours if an organophosphate is involved or atropine is needed, and intensive care for seizures, a large type II ingestion, hyperglycaemia or a high lactate." : hrs >= 6 && vol === 0 ? "OBSERVATION: if still free of symptoms at 6 hours after a skin or inhalation exposure, discharge with WRITTEN advice to return for breathlessness, fits or drowsiness — systemic effects can appear 4 to 48 hours after exposure." : "OBSERVATION: admit and watch the breathing and consciousness for at least 24 hours. 31% of reported children were asymptomatic at first, and both reported child deaths presented 3 to 5 hours after the event.");
          L.push("PROGNOSIS to tell the family: pyrethroids are about 2,250 times more toxic to insects than to mammals, fewer than 10 deaths have been reported worldwide from this class, and most patients recover within about 6 days.");
          return L;
        });
    }
  });
})();
