/* Clinical Quest cases, set 2 (16 Dec 2026): DKA, organophosphate poisoning, pre-eclampsia to eclampsia, Russell's viper bite.
   Every finding, threshold and dose below is taken from the named chapter (js/pages/<chapter>.js) and its sources. */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;
  const IMG = {
    kussmaul: { src: "images/kussmaul-breathing.svg", cap: "Breathing pattern: deep, regular, rapid breaths", by: "Jmarchn", lic: "CC0", page: "https://commons.wikimedia.org/wiki/File:Kussmaul_breath_no_lang.svg" },
    ketone: { src: "images/urine-ketone-strip.jpg", cap: "Urine strip: glucose and ketone pads", by: "Caipira", lic: "CC BY-SA 3.0", page: "https://commons.wikimedia.org/wiki/File:Glucose_Ketones_in_urine.JPG" },
    dipstick: { src: "images/urine-strip-multi.jpg", cap: "Urine dipstick", by: "J3D3", lic: "CC BY-SA 3.0", page: "https://commons.wikimedia.org/wiki/File:Comp.Urine.Test.Strip.jpg" },
    oedema: { src: "images/pitting-oedema.jpg", cap: "Pitting oedema", by: "James Heilman, MD", lic: "CC BY-SA 3.0", page: "https://commons.wikimedia.org/wiki/File:Pitting_Edema2008.jpg" },
    russell: { src: "images/russells-viper.jpg", cap: "The snake, photographed by a relative", by: "Hopeland", lic: "CC BY 4.0", page: "https://commons.wikimedia.org/wiki/File:Daboia_russelii_142066935.jpg" },
    krait: { src: "images/common-krait.jpg", cap: "Common krait", by: "Chayant Gonsalves", lic: "CC BY 4.0", page: "https://commons.wikimedia.org/wiki/File:Bungarus_caeruleus_160434547.jpg" }
  };

  /* ===================== 5. Diabetic ketoacidosis ===================== */
  add({
    id: "dka-young", chapter: "dka-adult", chapterTitle: "Diabetic Ketoacidosis (DKA) and HHS — Adults",
    title: "She stopped her insulin", teaser: "Vomiting, drowsy and breathing deeply: a young woman with type 1 diabetes.", specialty: "Endocrine", hue: 40, level: 2, diff: 3, band: 3,
    badge: "Insulin Master", diagnosis: "Severe diabetic ketoacidosis, triggered by insulin omission and a probable UTI",
    patient: "Woman, 22 years, type 1 diabetes", setting: "District hospital, Wangdue Phodrang",
    vitals: { Pulse: "118", BP: "96/60", Weight: "50 kg" }, start: 50, target: 75,
    decay: { grace: 70, every: 15, drop: 5, why: "Fluids and insulin were delayed while the acidosis deepened." },
    intro: "<p>A 22-year-old woman with type 1 diabetes is brought in by her mother. She has been <b>vomiting for two days</b>, and today she is drowsy and breathing deeply and fast.</p>",
    stages: [
      { type: "history", q: "Take a focused history (from her and her mother).", items: [
        { t: "What insulin does she take, and when was the last dose?", a: "Type 1 diabetes since age 14. She <b>stopped her insulin two days ago</b> because she was vomiting and \"not eating\".", k: "key", why: "Missed insulin is the commonest trigger. Never stop insulin, even when you cannot eat.", sec: "overview" },
        { t: "Any thirst, passing more urine, abdominal pain?", a: "Very thirsty, passing a lot of urine, and her tummy hurts.", k: "key", why: "Osmotic diuresis, and abdominal pain that can mimic an acute abdomen.", sec: "presentation" },
        { t: "Any burning on passing urine, fever or cough?", a: "Burning on passing urine for four days. No cough.", k: "key", why: "Infection is a common trigger; fever may be absent.", sec: "overview" },
        { t: "Could she be pregnant?", a: "Her last period was three weeks ago.", k: "key", why: "A pregnancy test is essential in women of reproductive age: DKA occurs at lower glucose in pregnancy and endangers the fetus.", sec: "invest" },
        { t: "Is she taking any other medicines, such as an SGLT2 inhibitor or steroids?", a: "No other medicines.", k: "ok", why: "SGLT2 inhibitors cause euglycaemic DKA; steroids also trigger it.", sec: "overview" },
        { t: "Has she used traditional medicine instead of insulin?", a: "No.", k: "ok", why: "A known cause of insulin omission in Bhutan.", sec: "overview" },
        { t: "Any chest pain?", a: "No.", k: "ok", why: "MI can trigger DKA." },
        { t: "Alcohol intake?", a: "She does not drink.", k: "low", why: "Alcoholic ketoacidosis is unlikely in this story." }
      ] },
      { type: "exam", q: "Examine her.", items: [
        { t: "Breathing pattern and breath", a: "<b>Deep, sighing, rapid breathing</b>, with a fruity smell.", img: IMG.kussmaul, k: "key", why: "Kussmaul breathing is the body blowing off CO₂ to offset the acidosis.", sec: "presentation" },
        { t: "Level of consciousness", a: "Drowsy but rousable.", k: "key", why: "Mental state helps grade severity; stupor or coma is severe.", sec: "presentation" },
        { t: "Pulse, BP and hydration", a: "Pulse 118, BP 96/60, dry mouth, cool peripheries.", k: "key", why: "Dehydration is often 5–8 litres.", sec: "patho" },
        { t: "Abdomen", a: "Diffusely tender, no guarding.", k: "ok", why: "If pain persists after the acidosis corrects, look for an acute abdomen.", sec: "ddx" },
        { t: "Feet and skin for infection", a: "No foot ulcers or abscess.", k: "ok", why: "Skin and foot infection are common triggers." },
        { t: "Fundoscopy", a: "Not possible: she is too drowsy to cooperate.", k: "low", why: "Not needed now." }
      ] },
      { type: "tests", q: "Choose your investigations.", items: [
        { t: "Capillary glucose", tier: 1, tat: 2, a: "<b>486 mg/dL</b>.", k: "key", why: "Diagnosis and hourly monitoring.", sec: "invest" },
        { t: "Urine ketones (dipstick)", tier: 1, tat: 2, a: "<b>3+</b>.", img: IMG.ketone, k: "key", why: "2+ or more supports DKA where blood ketone meters are not available, but urine ketones lag behind blood levels.", sec: "invest" },
        { t: "Venous blood gas", tier: 2, tat: 15, a: "<b>pH 7.08, bicarbonate 8 mmol/L</b>.", k: "key", why: "Severity; venous is as good as arterial. Repeat 2–4-hourly.", sec: "invest" },
        { t: "Sodium, potassium, chloride, urea, creatinine", tier: 2, tat: 45, a: "Na 131, <b>K 5.6</b>, Cl 98 mmol/L; creatinine 1.4 mg/dL.", k: "key", why: "Potassium must be known before insulin. The anion gap and kidney function come from these.", sec: "manage" },
        { t: "Pregnancy test", tier: 1, tat: 5, a: "Negative.", k: "key", why: "Essential in women of reproductive age.", sec: "invest" },
        { t: "ECG", tier: 1, tat: 5, a: "Sinus tachycardia; no peaked T waves.", k: "ok", why: "Shows potassium effects and silent MI.", sec: "invest" },
        { t: "Urine microscopy and culture", tier: 2, tat: 30, a: "Many pus cells; culture sent.", k: "ok", why: "Looks for the trigger.", sec: "invest" },
        { t: "CBC", tier: 1, tat: 30, a: "White cells 16 × 10⁹/L.", k: "ok", why: "Leucocytosis up to about 25 occurs with DKA alone, so it does not prove infection.", sec: "invest" },
        { t: "Blood ketone meter", tier: 3, tat: 2, a: "Not available at this hospital.", k: "low", why: "Preferred where available, but meters are not widely available in Bhutan. Use urine ketones and the gas.", sec: "invest" },
        { t: "HbA1c", tier: 2, tat: 1440, a: "11.2%.", k: "low", why: "Chronic control: useful later, not now." },
        { t: "CT abdomen", tier: 3, tat: 240, a: "Normal.", k: "low", why: "DKA pain usually settles as the acidosis corrects. Re-examine first." }
      ] },
      { type: "choose", tag: "Differential diagnosis", multi: true, q: "Which conditions belong on the differential for a high-anion-gap acidosis like hers? Select all that apply.", sec: "ddx", options: [
        { t: "Diabetic ketoacidosis", ok: true, why: "Glucose 200 or more, ketones, and acidosis." },
        { t: "Lactic acidosis (sepsis, shock, metformin)", ok: true, why: "Check lactate." },
        { t: "Alcoholic ketoacidosis", ok: true, why: "Glucose normal or low; give thiamine and dextrose." },
        { t: "Toxic alcohols or salicylates", ok: true, why: "Osmolal gap, history, salicylate level." },
        { t: "Uraemic acidosis", ok: true, why: "Very high creatinine." },
        { t: "Diabetes insipidus", ok: false, why: "Causes polyuria, but not ketoacidosis." },
        { t: "Panic attack with hyperventilation", ok: false, why: "Hyperventilation alone causes alkalosis, not acidosis." }
      ] },
      { type: "choose", tag: "Calculation", q: "What is her anion gap? (Na 131, Cl 98, HCO₃ 8)", sec: "invest", options: [
        { t: "25", ok: true, why: "Anion gap = Na − (Cl + HCO₃) = 131 − (98 + 8) = 25. Normal is about 12." },
        { t: "33", ok: false, why: "Check the arithmetic: 131 − 106." },
        { t: "41", ok: false, why: "Bicarbonate must be subtracted too." },
        { t: "12", ok: false, why: "That is a normal anion gap." }
      ] },
      { type: "choose", tag: "Diagnosis", q: "What is the diagnosis and its severity?", sec: "presentation", options: [
        { t: "Severe DKA (bicarbonate under 10), triggered by insulin omission and a probable UTI", ok: true, why: "Bicarbonate 8 is in the severe range, though pH 7.08 alone would be moderate. Grade by the worse marker." },
        { t: "Moderate DKA", ok: false, why: "pH 7.0–7.25 is moderate, but bicarbonate under 10 is severe." },
        { t: "Hyperosmolar hyperglycaemic state (HHS)", ok: false, why: "HHS has glucose usually over 600 and no significant ketoacidosis." },
        { t: "Mild DKA: subcutaneous insulin at home", ok: false, harm: 30, why: "She is drowsy with a bicarbonate of 8. This needs HDU care." }
      ] },
      { type: "choose", tag: "Pathophysiology", q: "Her potassium is 5.6, yet the body is short of potassium. Why?", sec: "patho", options: [
        { t: "Acidosis and lack of insulin shift potassium out of cells; the body is short of 3–6 mmol/kg; insulin drives it back in, so it falls fast", ok: true, why: "That is why potassium must be known before insulin is given." },
        { t: "The kidneys are retaining potassium", ok: false, why: "Osmotic diuresis loses potassium in the urine." },
        { t: "The lab result is wrong", ok: false, why: "The high-normal serum level is real but misleading." },
        { t: "Vomiting raises potassium", ok: false, why: "Vomiting loses potassium." }
      ] },
      { type: "choose", tag: "Management", multi: true, q: "The first hour: what do you order? Select all that apply.", sec: "manage", heal: 25, options: [
        { t: "0.9% saline (or Ringer's lactate) 1 litre over the first hour", ok: true, why: "500–1,000 mL/hour for the first 2–4 hours." },
        { t: "Fixed-rate IV soluble insulin 5 units/hour (0.1 unit/kg/h × 50 kg)", ok: true, why: "50 units in 50 mL saline = 1 unit/mL by syringe pump." },
        { t: "No potassium in the first bag (K 5.6); recheck potassium at 2 hours", ok: true, why: "K 5.0 or more: none yet, recheck at 2 hours." },
        { t: "Ceftriaxone after a urine culture", ok: true, why: "Treat a likely infection; do not wait for fever." },
        { t: "Add 40 mmol KCl to the first litre", ok: false, harm: 15, why: "Her potassium is 5.6. Adding potassium now risks dangerous hyperkalaemia." },
        { t: "Sodium bicarbonate 8.4% now", ok: false, harm: 10, why: "Consider bicarbonate only if pH is under 7.0. Hers is 7.08." },
        { t: "10 units of insulin IV stat, then stop once glucose is normal", ok: false, harm: 15, why: "DKA needs a continuous fixed-rate infusion until the ketoacidosis has resolved." }
      ] },
      { type: "choose", tag: "Potassium safety", scene: "<p><b>Imagine instead</b> that her first potassium had been <b>3.1 mmol/L</b>.</p>",
        q: "What changes?", sec: "manage", options: [
        { t: "Give KCl 10 mmol/hour through a large vein with a cardiac monitor, and hold insulin until K is over 3.5", ok: true, why: "Insulin would drive potassium lower; a level of 2.5 or under during treatment triples mortality." },
        { t: "Start insulin anyway; add potassium later", ok: false, harm: 40, why: "Insulin pushes potassium into cells. Starting it at 3.1 can cause a fatal arrhythmia." },
        { t: "Give 20 mmol KCl as an IV push", ok: false, harm: 60, why: "Potassium is never given as an IV bolus: it can stop the heart. Here it goes in by pump at 10 mmol/h, on a monitor." },
        { t: "Nothing changes", ok: false, harm: 40, why: "Potassium under 3.5 changes everything: replace it first, hold insulin." }
      ] },
      { type: "choose", tag: "Management", scene: "<p><b>Six hours later.</b> Glucose is now <b>230 mg/dL</b>, but the bicarbonate is only 14 and urine ketones are still 2+.</p>", vitals: { Pulse: "100", BP: "110/70" },
        q: "What do you do with the insulin?", sec: "manage", heal: 10, options: [
        { t: "Add 5–10% dextrose and reduce the insulin to 0.05 unit/kg/h (2.5 units/h); never stop the drip early", ok: true, why: "Keep glucose around 200 mg/dL until the ketones are cleared." },
        { t: "Stop the insulin: the sugar is controlled", ok: false, harm: 30, why: "The ketoacidosis is not resolved. Stopping insulin lets ketones rise again." },
        { t: "Continue 5 units/hour without dextrose", ok: false, harm: 15, why: "Glucose will fall too low before the ketones clear." },
        { t: "Double the insulin to clear the ketones faster", ok: false, harm: 20, why: "Risks hypoglycaemia and hypokalaemia. Add dextrose instead." }
      ] },
      { type: "choose", tag: "Complications", scene: "<p><b>A warning.</b> Imagine that a few hours into treatment she complains of a headache and becomes increasingly confused.</p>",
        q: "What must you suspect, and how is it treated?", sec: "complications", options: [
        { t: "Cerebral oedema (more common in adolescents and young adults): mannitol 0.5–1 g/kg or 3% saline", ok: true, why: "Avoid rapid falls in osmolality." },
        { t: "Hypoglycaemia only: give dextrose and carry on", ok: false, why: "Always check glucose, but new headache and falling consciousness suggest cerebral oedema." },
        { t: "Increase the IV fluid rate", ok: false, harm: 20, why: "Faster fluid can worsen brain swelling." },
        { t: "Sodium bicarbonate", ok: false, harm: 15, why: "Not a treatment for cerebral oedema." }
      ] },
      { type: "choose", tag: "Resolution", q: "When has her DKA resolved?", sec: "manage", options: [
        { t: "Ketones under 0.6 mmol/L and pH 7.3 or more (or bicarbonate 18 or more). Without a meter: anion gap 12 or less, bicarbonate 18 or more, and eating", ok: true, why: "The 2024 consensus criteria." },
        { t: "When the glucose is under 200 mg/dL", ok: false, why: "Glucose falls long before the ketoacidosis clears." },
        { t: "When the urine ketones are negative", ok: false, why: "Urine ketones lag behind blood levels." },
        { t: "After 24 hours, whatever the results", ok: false, why: "Resolution is defined by results, not time." }
      ] },
      { type: "choose", tag: "Transition", q: "How do you switch her back to subcutaneous insulin?", sec: "manage", options: [
        { t: "Give basal subcutaneous insulin 1–2 hours before stopping the drip", ok: true, why: "Stopping the drip first leaves her with no insulin, and DKA returns." },
        { t: "Stop the drip, then restart insulin with breakfast tomorrow", ok: false, harm: 20, why: "A gap without insulin restarts ketosis within hours." },
        { t: "Switch to tablets", ok: false, harm: 20, why: "Type 1 diabetes always needs insulin." },
        { t: "Keep the drip for a week", ok: false, why: "Not needed once resolved and eating." }
      ] },
      { type: "choose", tag: "Prevention", q: "What is the most important lesson before she goes home?", sec: "presentation", options: [
        { t: "Sick-day rules: never stop insulin, even when you cannot eat", ok: true, why: "She stopped insulin because she was vomiting and not eating. That started all of this." },
        { t: "Stop insulin whenever she vomits", ok: false, harm: 20, why: "This is exactly what caused her DKA." },
        { t: "Eat no carbohydrate at all", ok: false, why: "No." },
        { t: "Check sugar only once a month", ok: false, why: "No." }
      ] }
    ],
    debrief: `<ul><li><b>D-K-A:</b> glucose 200 or more (or known diabetes), ketones (urine 2+ or blood 3.0 or more), and acidosis (pH under 7.3 and/or bicarbonate under 18).</li>
      <li><b>Fluids first; potassium before insulin.</b> K under 3.5: KCl 10 mmol/h and hold insulin. 3.5–5.0: 20–30 mmol per litre. 5.0 or more: none yet.</li>
      <li><b>Insulin 0.1 unit/kg/h.</b> Glucose under 250: add dextrose, halve the insulin, keep the drip running.</li>
      <li><b>Resolved</b> when ketones are under 0.6 and pH 7.3 or more. Basal insulin 1–2 hours before stopping the drip.</li>
      <li><b>Never stop insulin</b> when you cannot eat.</li></ul>`
  });

  /* ===================== 6. Organophosphate poisoning ===================== */
  add({
    id: "op-poisoning", chapter: "poisoning-adult", chapterTitle: "Poisoning — Adults: Approach, Organophosphates, Aconite and Paracetamol",
    title: "Wet, pinpoint and slow", teaser: "A farmer drank pesticide after a family quarrel an hour ago.", specialty: "Toxicology", hue: 280, level: 3, diff: 3, band: 3,
    badge: "Antidote Ace", diagnosis: "Organophosphate poisoning (cholinergic toxidrome), intentional",
    patient: "Man, 24 years, farmer", setting: "District hospital, Tsirang",
    vitals: { Pulse: "50", BP: "94/60" }, start: 45, target: 30,
    decay: { grace: 20, every: 10, drop: 8, why: "Secretions kept flooding the lungs while atropine was delayed." },
    intro: "<p>His brother brings in a 24-year-old farmer <b>one hour after he drank a pesticide</b> following a family quarrel. He is drooling, sweating, and wheezing.</p>",
    stages: [
      { type: "history", q: "Ask the brother. Be quick.", hint: "Each question takes about 1 minute.", items: [
        { t: "What did he take, and when?", a: "A pesticide from the shed, about an hour ago. The brother has brought the bottle: an organophosphate insecticide.", k: "key", min: 1, why: "What, how much, when, and why. Bring the container.", sec: "presentation" },
        { t: "Why did he take it?", a: "After a quarrel at home.", k: "key", min: 1, why: "Every intentional poisoning needs a suicide risk assessment before discharge.", sec: "manage" },
        { t: "Has he vomited or had diarrhoea?", a: "Vomited twice and wet himself.", k: "key", min: 1, why: "Vomiting, diarrhoea and urination are cholinergic features.", sec: "overview" },
        { t: "Could he have taken any medicines, such as paracetamol, as well?", a: "Not known. There is paracetamol in the house.", k: "ok", min: 1, why: "Paracetamol is often hidden in combinations; consider a level.", sec: "invest" },
        { t: "Any alcohol?", a: "No smell of alcohol.", k: "ok", min: 1, why: "Alcohol coexists with poisoning and head injury." },
        { t: "Has he self-harmed before?", a: "Not that the family knows.", k: "ok", min: 1, why: "Part of the later risk assessment." },
        { t: "Past medical history in detail", a: "Healthy.", k: "low", min: 3, why: "Not now: treat the patient first." }
      ] },
      { type: "exam", q: "Examine him.", hint: "Each step takes about 1 minute.", items: [
        { t: "Airway and secretions", a: "Drooling, with <b>gurgling secretions</b> in the throat.", k: "key", min: 1, why: "Bronchorrhoea and coma kill through the airway.", sec: "patho" },
        { t: "Pupils", a: "<b>Pinpoint</b>.", k: "key", min: 1, why: "Wet, pinpoint, slow and wheezy is the cholinergic toxidrome.", sec: "overview" },
        { t: "Chest", a: "Wheeze and crackles everywhere.", k: "key", min: 1, why: "A clear chest is the main end-point of atropine.", sec: "manage" },
        { t: "Skin", a: "Sweating heavily; axillae wet.", k: "key", min: 1, why: "Dry axillae are an atropinisation end-point.", sec: "manage" },
        { t: "Muscles", a: "Fasciculations over the chest and arms.", k: "ok", min: 1, why: "Nicotinic effect." },
        { t: "Conscious level", a: "Drowsy; responds to voice.", k: "ok", min: 1, why: "GCS 8 or less is a danger sign." },
        { t: "Smell of the breath", a: "A strong chemical smell.", k: "ok", min: 1, why: "Some pesticides smell of garlic or kerosene." },
        { t: "Fundoscopy", a: "Not possible: pinpoint pupils.", k: "low", min: 2, why: "No value here." }
      ] },
      { type: "tests", q: "Choose your investigations.", items: [
        { t: "Capillary glucose", tier: 1, tat: 2, a: "Normal.", k: "key", why: "Check glucose in every poisoned or unconscious patient.", sec: "invest" },
        { t: "ECG", tier: 1, tat: 5, a: "Sinus bradycardia, 50/min.", k: "ok", why: "Bradycardia in organophosphate poisoning; checks QRS and QT.", sec: "invest" },
        { t: "Paracetamol level at 4 hours", tier: 2, tat: 60, a: "Undetectable (taken at 4 hours).", k: "ok", why: "Any possible paracetamol ingestion.", sec: "invest" },
        { t: "Blood gas and electrolytes", tier: 2, tat: 15, a: "Mild respiratory acidosis.", k: "ok", why: "If available.", sec: "invest" },
        { t: "Plasma cholinesterase", tier: 3, tat: 240, a: "Very low.", k: "low", why: "Confirms organophosphate poisoning but is not needed to treat. Don't wait for it.", sec: "invest" },
        { t: "CT head", tier: 3, tat: 180, a: "Normal.", k: "low", why: "No head injury or focal signs." },
        { t: "Wait for the cholinesterase result before atropine", tier: 3, tat: 240, a: "Four hours later: very low.", k: "harm", harm: 25, why: "The toxidrome is the diagnosis. Waiting lets secretions drown the patient." }
      ] },
      { type: "choose", tag: "Toxidrome", q: "Which toxidrome is this?", sec: "overview", options: [
        { t: "Cholinergic", ok: true, why: "Salivation, sweating, vomiting, urination, pinpoint pupils, bradycardia, wheeze, fasciculation." },
        { t: "Opioid", ok: false, why: "Opioids give coma, slow breathing and pinpoint pupils, but not drooling, sweating, wheeze and fasciculation." },
        { t: "Anticholinergic", ok: false, why: "Hot, dry, flushed, dilated pupils, tachycardia: the opposite picture." },
        { t: "Sympathomimetic", ok: false, why: "Agitation, dilated pupils, tachycardia, hypertension." },
        { t: "Sedative-hypnotic", ok: false, why: "Normal pupils and no secretions." }
      ] },
      { type: "choose", tag: "Pathophysiology", q: "How do organophosphates cause this picture?", sec: "patho", options: [
        { t: "They irreversibly block acetylcholinesterase, flooding muscarinic and nicotinic receptors with acetylcholine", ok: true, why: "Muscarinic: secretions, bradycardia, miosis. Nicotinic: fasciculation, weakness." },
        { t: "They block acetylcholine receptors", ok: false, why: "That would cause an anticholinergic picture." },
        { t: "They hold sodium channels open in the heart", ok: false, why: "That is aconite (Tshendu)." },
        { t: "They deplete liver glutathione", ok: false, why: "That is paracetamol." }
      ] },
      { type: "choose", tag: "Resuscitation", multi: true, q: "What do you do now? Select all that apply.", sec: "manage", heal: 25, options: [
        { t: "Suction the airway and give oxygen", ok: true, why: "Airway first." },
        { t: "Atropine 2 mg IV, doubling the dose every 5 minutes until atropinised", ok: true, why: "The key antidote. Large numbers of 0.6 mg ampoules may be needed." },
        { t: "Remove soaked clothes and wash the skin (staff wear gloves)", ok: true, why: "Decontamination protects the patient and staff." },
        { t: "IV access and glucose check", ok: true, why: "For everyone." },
        { t: "Make him vomit", ok: false, harm: 15, why: "No induced vomiting: it risks aspiration." },
        { t: "Activated charcoal 50 g by mouth now", ok: false, harm: 10, why: "Charcoal only with a safe airway. He is drowsy with copious secretions." },
        { t: "Intubate with suxamethonium", ok: false, harm: 15, why: "Intubate early if needed, but avoid suxamethonium in organophosphate poisoning." }
      ] },
      { type: "choose", tag: "Drug dose", scene: "<p>You gave <b>atropine 2 mg IV</b>. Five minutes later the chest is still wet and the pulse is 56.</p>",
        q: "What is the next dose?", sec: "manage", heal: 10, options: [
        { t: "4 mg IV, then 8 mg if still not atropinised at the next check", ok: true, why: "Double every 5 minutes until atropinised." },
        { t: "2 mg again", ok: false, harm: 8, why: "Repeating the same small dose wastes time; the dose doubles." },
        { t: "0.6 mg", ok: false, harm: 10, why: "Far too little." },
        { t: "Stop: the pulse is rising", ok: false, harm: 20, why: "The chest is still wet. Atropinisation is judged mainly by a clear chest." }
      ] },
      { type: "choose", tag: "End-points", multi: true, q: "Which are the end-points of atropinisation? Select all that apply.", sec: "manage", options: [
        { t: "Clear chest on auscultation", ok: true, why: "The most important end-point." },
        { t: "Heart rate over 80", ok: true, why: "Part of the target." },
        { t: "Systolic BP over 80", ok: true, why: "Part of the target." },
        { t: "Dry axillae", ok: true, why: "Part of the target." },
        { t: "Pupils no longer pinpoint", ok: true, why: "Part of the target." },
        { t: "Pupils fully dilated", ok: false, why: "Not required; chasing this causes atropine toxicity." },
        { t: "Stop atropine if the heart rate reaches 110, even if the chest is still wet", ok: false, harm: 15, why: "Tachycardia is not a reason to stop if the chest is still wet." }
      ] },
      { type: "choose", tag: "Drug dose", scene: "<p>He is atropinised after a total loading dose of <b>30 mg</b>.</p>",
        q: "What infusion do you start?", sec: "manage", options: [
        { t: "3–6 mg per hour (10–20% of the loading total per hour)", ok: true, why: "Then titrate to keep the end-points." },
        { t: "30 mg per hour", ok: false, harm: 20, why: "That repeats the entire loading dose every hour: atropine toxicity." },
        { t: "0.5 mg per hour", ok: false, harm: 10, why: "Too little: secretions return." },
        { t: "No infusion needed", ok: false, harm: 15, why: "Organophosphate effects outlast a single bolus." }
      ] },
      { type: "choose", tag: "Antidote", q: "Pralidoxime is stocked at this district hospital. He weighs 60 kg. What is the regimen?", sec: "drugs", options: [
        { t: "30 mg/kg (1.8 g) over 30 minutes, then 8 mg/kg/h (480 mg/h); maximum 12 g/day", ok: true, why: "For organophosphates only, where available." },
        { t: "2 g IV push", ok: false, why: "The loading dose is given over 30 minutes, by weight." },
        { t: "Pralidoxime instead of atropine", ok: false, harm: 20, why: "Atropine is the life-saving antidote; pralidoxime is added where available." },
        { t: "30 mg once", ok: false, why: "The dose is per kilogram." }
      ] },
      { type: "choose", tag: "Complications", scene: "<p><b>Day 2.</b> He cannot lift his head off the pillow, has drooping eyelids, and his breathing is becoming shallow.</p>",
        q: "What is happening?", sec: "manage", options: [
        { t: "Intermediate syndrome: prepare to intubate and ventilate", ok: true, why: "Watch for it at 24–96 hours: weak neck flexion, cranial nerve palsies, respiratory failure." },
        { t: "Atropine toxicity: stop everything", ok: false, why: "Atropine toxicity gives agitation, hyperthermia and dry skin, not neck weakness." },
        { t: "He is just tired", ok: false, harm: 30, why: "Weak neck flexion predicts respiratory failure." },
        { t: "Give more atropine", ok: false, why: "Atropine does not reverse this nicotinic weakness." }
      ] },
      { type: "choose", tag: "Before discharge", multi: true, q: "He has recovered. What is needed before discharge? Select all that apply.", sec: "manage", options: [
        { t: "Suicide risk assessment", ok: true, why: "For every intentional poisoning." },
        { t: "Involve the family and remove pesticides and medicines from the home", ok: true, why: "Remove access to the means." },
        { t: "Arrange follow-up", ok: true, why: "Repeat self-harm is a recognised complication." },
        { t: "Discharge as soon as he is medically well", ok: false, harm: 15, why: "Discharging without assessing intent risks a repeat attempt." }
      ] }
    ],
    debrief: `<ul><li><b>Wet, pinpoint, slow, wheezy</b> = cholinergic toxidrome. Treat on the clinical picture; never wait for cholinesterase.</li>
      <li><b>Atropine 2 mg IV, doubling every 5 minutes</b> until the chest is clear, HR over 80, SBP over 80, axillae dry and pupils not pinpoint. Then infuse 10–20% of the loading total per hour.</li>
      <li><b>Tachycardia is not a reason to stop</b> if the chest is still wet.</li>
      <li><b>No induced vomiting; charcoal only with a safe airway; avoid suxamethonium.</b></li>
      <li><b>Watch for the intermediate syndrome</b> at 24–96 hours, and assess suicide risk before discharge.</li></ul>`
  });

  /* ===================== 7. Pre-eclampsia with severe features, then eclampsia ===================== */
  add({
    id: "eclampsia", chapter: "preeclampsia-preg", chapterTitle: "Pre-eclampsia & Eclampsia — Pregnancy",
    title: "Headache at 35 weeks", teaser: "First pregnancy, blurred vision and a BP of 166/112.", specialty: "Obstetrics", hue: 320, level: 2, diff: 3, band: 3,
    badge: "Mother's Shield", diagnosis: "Pre-eclampsia with severe features, complicated by eclampsia",
    patient: "Woman, 22 years, first pregnancy, 35 weeks", setting: "District hospital, Mongar",
    vitals: { BP: "166/112" }, start: 55, target: 105,
    decay: { grace: 100, every: 15, drop: 6, why: "Severe blood pressure stayed untreated: the risk of stroke and fits rose." },
    intro: "<p>A 22-year-old woman in her <b>first pregnancy, at 35 weeks</b>, comes in with a headache and blurred vision since this morning. Her blood pressure at triage is <b>166/112</b>.</p>",
    stages: [
      { type: "history", q: "Take a focused history.", items: [
        { t: "Describe the headache and the eyesight problem.", a: "A severe headache since morning, with blurred vision and flashing lights.", k: "key", why: "Cerebral symptoms are a severe feature: give magnesium.", sec: "presentation" },
        { t: "Any pain in the upper abdomen or vomiting?", a: "No.", k: "key", why: "Epigastric or right upper pain suggests liver involvement or HELLP. Don't call it heartburn.", sec: "presentation" },
        { t: "Was her blood pressure normal earlier in pregnancy?", a: "Normal at booking at 10 weeks.", k: "key", why: "High BP before 20 weeks would be chronic hypertension.", sec: "overview" },
        { t: "Is the baby moving?", a: "Moving well.", k: "key", why: "Reduced movements suggest placental insufficiency.", sec: "presentation" },
        { t: "Any breathlessness?", a: "No.", k: "key", why: "Breathlessness suggests pulmonary oedema.", sec: "presentation" },
        { t: "Any vaginal bleeding or abdominal pain?", a: "No.", k: "ok", why: "Bleeding with pain suggests abruption.", sec: "presentation" },
        { t: "Does she have epilepsy?", a: "No.", k: "ok", why: "Epilepsy is a differential for fits; if in doubt, treat as eclampsia.", sec: "ddx" },
        { t: "Has she noticed swelling?", a: "Some swelling of her ankles for two weeks.", img: IMG.oedema, k: "low", why: "Oedema is common in normal pregnancy and is not a diagnostic criterion.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine her.", items: [
        { t: "Repeat the BP after 15 minutes (correct cuff, seated)", a: "<b>162/108</b>.", min: 15, k: "key", why: "In the severe range, repeat within 15 minutes to confirm.", sec: "invest" },
        { t: "Chest", a: "Clear; oxygen saturation 98%.", k: "key", why: "Pulmonary oedema is a severe feature.", sec: "presentation" },
        { t: "Fetal heart rate", a: "140/min, regular.", k: "key", why: "The STG asks you to document the fetal heart rate.", sec: "invest" },
        { t: "Reflexes", a: "Brisk.", k: "ok", why: "A baseline before magnesium, which is monitored by reflexes." },
        { t: "Right upper abdomen", a: "Not tender.", k: "ok", why: "Liver tenderness suggests HELLP or a liver haematoma." },
        { t: "Fundal height", a: "Consistent with 35 weeks.", k: "ok", why: "A small baby suggests growth restriction." },
        { t: "Thyroid", a: "Normal.", k: "low", why: "Not relevant." }
      ] },
      { type: "tests", q: "Choose your investigations.", items: [
        { t: "Urine dipstick for protein", tier: 1, tat: 2, a: "Protein <b>3+</b>.", img: IMG.dipstick, k: "key", why: "2+ or more supports pre-eclampsia.", sec: "invest" },
        { t: "Platelets and haemoglobin", tier: 1, tat: 30, a: "Platelets 168,000; Hb 11 g/dL.", k: "key", why: "Platelets under 100,000 would be a severe feature (HELLP).", sec: "invest" },
        { t: "Creatinine, ALT and AST", tier: 2, tat: 60, a: "Normal.", k: "key", why: "Creatinine over 90 µmol/L or ALT over 70 would be severe.", sec: "invest" },
        { t: "Clotting screen, group and save", tier: 2, tat: 45, a: "Normal; blood grouped.", k: "ok", why: "Before delivery or anaesthesia if severe.", sec: "invest" },
        { t: "Ultrasound for fetal growth and Doppler", tier: 2, tat: 30, a: "Growth on the 20th centile; normal Doppler.", k: "ok", why: "Placental function.", sec: "invest" },
        { t: "LDH and blood film", tier: 2, tat: 60, a: "Normal.", k: "low", why: "Needed if HELLP is suspected; platelets and liver tests are normal.", sec: "invest" },
        { t: "sFlt-1/PlGF ratio", tier: 3, tat: 1440, a: "Not available.", k: "low", why: "Not available in most settings; it is for ruling out, not for a confirmed severe case.", sec: "invest" },
        { t: "CT head", tier: 3, tat: 240, a: "Normal.", k: "low", why: "Only for focal signs or a persistent headache after treatment." }
      ] },
      { type: "choose", tag: "Differential diagnosis", multi: true, q: "Which differentials should you consider? Select all that apply.", sec: "ddx", options: [
        { t: "Pre-eclampsia with severe features", ok: true, why: "The leading diagnosis." },
        { t: "Chronic hypertension with superimposed pre-eclampsia", ok: true, why: "Ruled out by the normal booking BP." },
        { t: "Cerebral venous thrombosis or stroke", ok: true, why: "Focal signs or a persistent headache need imaging." },
        { t: "Acute fatty liver of pregnancy", ok: true, why: "Low glucose, jaundice, coagulopathy." },
        { t: "TTP or haemolytic uraemic syndrome", ok: true, why: "Severe low platelets, kidney failure." },
        { t: "Migraine: paracetamol and home", ok: false, why: "New hypertension with heavy proteinuria and visual symptoms is pre-eclampsia until proven otherwise." }
      ] },
      { type: "choose", tag: "Definition", q: "Which is the definition of pre-eclampsia (ISSHP)?", sec: "overview", options: [
        { t: "New hypertension after 20 weeks with proteinuria, or maternal organ dysfunction, or uteroplacental dysfunction", ok: true, why: "Proteinuria is not essential if there is organ involvement." },
        { t: "BP over 140/90 at any stage of pregnancy", ok: false, why: "Before 20 weeks it is chronic hypertension." },
        { t: "Hypertension with oedema", ok: false, why: "Oedema is not a criterion." },
        { t: "Seizures in pregnancy", ok: false, why: "That is eclampsia when it occurs in pre-eclampsia." }
      ] },
      { type: "choose", tag: "Pathophysiology", q: "What is the underlying cause of pre-eclampsia?", sec: "patho", options: [
        { t: "Poor remodelling of the spiral arteries; the stressed placenta releases anti-angiogenic factors (sFlt-1) that damage the mother's endothelium", ok: true, why: "A placental disease that becomes a maternal disease. Delivery of the placenta is the only cure." },
        { t: "Salt and water overload", ok: false, why: "No." },
        { t: "A primary kidney disease", ok: false, why: "The kidney is a target organ, not the cause." },
        { t: "Stress and anxiety", ok: false, why: "No." }
      ] },
      { type: "choose", tag: "Blood pressure", q: "Her BP is 162/108 with symptoms. How do you lower it?", sec: "manage", heal: 15, options: [
        { t: "Within 30–60 minutes to 140–150/90–100: labetalol 20 mg IV, then 40, 80, 80 mg every 10–30 minutes, or oral nifedipine 10–20 mg repeated after 30 minutes", ok: true, why: "Hydralazine IV is the other option (STG)." },
        { t: "Nifedipine capsule bitten and held under the tongue", ok: false, harm: 15, why: "Do not give nifedipine sublingually: the chapter uses immediate-release nifedipine swallowed, because a sublingual dose can drop the BP unpredictably." },
        { t: "Bring it down to 110/70 as fast as possible", ok: false, harm: 15, why: "The target is 140–150/90–100. Dropping too far reduces placental blood flow." },
        { t: "Enalapril", ok: false, harm: 15, why: "Stop ACE inhibitors in pregnancy." },
        { t: "Recheck in four hours", ok: false, harm: 25, why: "Severe BP must be lowered within the hour: stroke is a leading cause of death." }
      ] },
      { type: "choose", tag: "Magnesium", q: "What magnesium sulphate regimen does the STG use?", sec: "manage", heal: 15, options: [
        { t: "Pritchard: 4 g IV over 5 minutes plus 5 g IM into each buttock, then 5 g IM every 4 hours", ok: true, why: "Continue for 24 hours after delivery or the last fit." },
        { t: "Diazepam 10 mg IV as the first-line drug", ok: false, harm: 10, why: "Diazepam only if magnesium is not available." },
        { t: "Wait until she has a fit", ok: false, harm: 25, why: "Severe features are an indication for magnesium now." },
        { t: "1 g IM once", ok: false, harm: 15, why: "Far too little to prevent eclampsia." }
      ] },
      { type: "choose", tag: "Monitoring", multi: true, q: "What must you check before each magnesium dose? Select all that apply.", sec: "drugs", options: [
        { t: "Knee reflexes present", ok: true, why: "Lost reflexes are the first sign of toxicity." },
        { t: "Respiratory rate 12 or more", ok: true, why: "Respiratory depression follows." },
        { t: "Urine output 100 mL or more per 4 hours", ok: true, why: "Magnesium is excreted by the kidneys." },
        { t: "Calcium gluconate 10%, 10 mL (1 g) ready as the antidote", ok: true, why: "Given IV over 10 minutes for toxicity." },
        { t: "Give the dose even if reflexes are absent", ok: false, harm: 20, why: "Absent reflexes mean toxicity. Withhold, and give calcium gluconate if breathing is affected." }
      ] },
      { type: "choose", tag: "Emergency", scene: "<p><b>Twenty minutes after the loading dose</b>, she has a generalised seizure on the trolley.</p>", vitals: { BP: "158/104" },
        q: "What do you do?", sec: "manage", heal: 10, options: [
        { t: "Call for help, left lateral position, protect her from injury, oxygen, and give magnesium 2 g IV over 5 minutes", ok: true, why: "A recurrent fit after loading: 2 g IV over 5 minutes. Do not leave her alone." },
        { t: "Diazepam 10 mg IV", ok: false, why: "Diazepam only if magnesium is unavailable. Magnesium is the anticonvulsant of choice." },
        { t: "Immediate caesarean section while she is fitting", ok: false, harm: 25, why: "Stabilise the mother first, then deliver." },
        { t: "Lie her flat on her back and restrain her", ok: false, harm: 15, why: "Left lateral protects her airway and the blood flow to the uterus." }
      ] },
      { type: "choose", tag: "Steroids", q: "Should she get dexamethasone for the baby's lungs?", sec: "manage", options: [
        { t: "No: she is 35 weeks. Steroids are for 24–34 weeks (WHO up to 34+6)", ok: true, why: "Dexamethasone 6 mg IM every 12 hours × 4 is for earlier gestations." },
        { t: "Yes, always before delivery", ok: false, why: "Not at 35 weeks." },
        { t: "Yes, and delay delivery 48 hours for it", ok: false, harm: 20, why: "After eclampsia, delivery must not be delayed once she is stable." },
        { t: "Give hydrocortisone instead", ok: false, why: "No." }
      ] },
      { type: "choose", tag: "Delivery", q: "When and how should she be delivered?", sec: "manage", heal: 10, options: [
        { t: "Promptly once she is stable, at a hospital with neonatal care. Vaginal birth is often possible", ok: true, why: "Eclampsia is an indication to deliver after stabilising, at any gestation." },
        { t: "Wait until 37 weeks", ok: false, harm: 30, why: "Expectant care is not an option after eclampsia." },
        { t: "Caesarean section in every case", ok: false, why: "Caesarean for the usual obstetric reasons." },
        { t: "Send her home on tablets", ok: false, harm: 40, why: "She needs delivery, magnesium and close monitoring." }
      ] },
      { type: "choose", tag: "After delivery", multi: true, q: "After delivery, what continues? Select all that apply.", sec: "manage", options: [
        { t: "Magnesium for 24 hours after delivery or the last fit", ok: true, why: "The risk of eclampsia continues after birth." },
        { t: "BP checks every 4 hours", ok: true, why: "Stroke and pulmonary oedema can occur for days, up to 6 weeks." },
        { t: "Antihypertensives such as nifedipine, labetalol or enalapril (safe in breastfeeding)", ok: true, why: "Reduce them as the BP falls." },
        { t: "Aspirin 150 mg at night from 12–16 weeks in her next pregnancy", ok: true, why: "Previous pre-eclampsia is a high-risk factor." },
        { t: "Stop all treatment once the baby is born", ok: false, harm: 15, why: "Eclampsia can occur up to weeks after birth." }
      ] }
    ],
    debrief: `<ul><li><b>BP 140/90 after 20 weeks plus proteinuria or organ involvement</b> = pre-eclampsia. Headache, visual change, epigastric pain, BP 160/110 or more = severe features.</li>
      <li><b>Lower severe BP within the hour</b> to 140–150/90–100: IV labetalol, oral nifedipine (never sublingual), or IV hydralazine.</li>
      <li><b>Magnesium (Pritchard):</b> 4 g IV + 5 g IM each buttock, then 5 g IM every 4 hours. Check reflexes, breathing (12 or more) and urine (100 mL per 4 h). Antidote: calcium gluconate 1 g IV.</li>
      <li><b>A fit:</b> left lateral, oxygen, magnesium 2 g IV. <b>Deliver once stable.</b></li>
      <li><b>Continue magnesium 24 hours</b> after delivery or the last fit.</li></ul>`
  });

  /* ===================== 8. Russell's viper bite ===================== */
  add({
    id: "viper-bite", chapter: "snakebite-adult", chapterTitle: "Snakebite — Adults & Children",
    title: "Bitten in the grass", teaser: "A farmer from Samtse with a swollen leg and bleeding gums.", specialty: "Emergency", hue: 15, level: 2, diff: 3, band: 3,
    badge: "Venom Vanquisher", diagnosis: "Haemotoxic envenoming, probably Russell's viper",
    patient: "Man, 35 years, farmer", setting: "District hospital, Samtse",
    vitals: { Pulse: "104", BP: "112/72" }, start: 50, target: 90,
    decay: { grace: 85, every: 15, drop: 6, why: "Antivenom was delayed and the venom kept consuming clotting factors." },
    intro: "<p>A 35-year-old farmer from Samtse was <b>bitten on the foot while cutting grass three hours ago</b>. His relatives have tied a tight cord above his knee and cut the bite site.</p>",
    stages: [
      { type: "choose", tag: "First aid", q: "What do you do first on arrival?", sec: "manage", heal: 10, options: [
        { t: "Reassure him, splint the limb, put an IV line in the unbitten arm, and remove the tight cord carefully with antivenom ready", ok: true, why: "Tight tourniquets are removed carefully, with antivenom at hand." },
        { t: "Tighten the cord to stop the venom spreading", ok: false, harm: 15, why: "Tourniquets cause ischaemia and harm. No tourniquet, cutting, sucking or herbs." },
        { t: "Suck out the venom from the cut", ok: false, harm: 10, why: "Harmful first aid wastes precious time." },
        { t: "Apply a traditional herbal paste", ok: false, harm: 10, why: "No herbs." }
      ] },
      { type: "history", q: "Take a focused history.", items: [
        { t: "When and where was he bitten, and what was he doing?", a: "Three hours ago, in a field in daylight, cutting grass.", k: "key", why: "Krait bites happen at night while sleeping on the floor. This was a daytime field bite.", sec: "presentation" },
        { t: "What did the snake look like?", a: "His brother took a photo: a brown snake with a chain of dark oval spots.", img: IMG.russell, k: "key", why: "A Russell's viper. Never bring a live snake.", sec: "presentation" },
        { t: "Any bleeding from the gums, in the urine or elsewhere?", a: "His gums started bleeding an hour ago.", k: "key", why: "Spontaneous bleeding means systemic envenoming.", sec: "presentation" },
        { t: "Any double vision, drooping eyelids or difficulty swallowing?", a: "None.", k: "key", why: "These are signs of neurotoxic envenoming.", sec: "presentation" },
        { t: "Has he passed urine, and what colour?", a: "Passed a small amount; it looked normal.", k: "ok", why: "Dark urine and low output signal myotoxicity and AKI.", sec: "presentation" },
        { t: "Has he ever had antivenom before?", a: "Never.", k: "ok", why: "Relevant to reactions." },
        { t: "What vaccines has he had?", a: "Not sure about tetanus.", k: "low", why: "Tetanus toxoid comes later, once clotting is normal." }
      ] },
      { type: "exam", q: "Examine him.", items: [
        { t: "The bitten limb: mark the edge of swelling and the time", a: "Swelling from the foot to the knee; edge marked at 14:10.", k: "key", why: "Rapidly spreading swelling is a danger sign; marking shows progress.", sec: "presentation" },
        { t: "Bleeding sites", a: "Oozing gums, and oozing from the cut at the bite site.", k: "key", why: "Bleeding confirms coagulopathy.", sec: "presentation" },
        { t: "Eyelids, eye movements, swallowing and neck flexion", a: "No ptosis; normal eye movements, swallowing and neck flexion.", k: "key", why: "Checks for neurotoxicity.", sec: "presentation" },
        { t: "Pulse and BP", a: "Pulse 104, BP 112/72.", k: "ok", why: "Shock is a danger sign." },
        { t: "Pulses and sensation in the foot", a: "Pulses present; sensation normal.", k: "ok", why: "Compartment syndrome must be proven before fasciotomy.", sec: "manage" },
        { t: "Abdominal examination", a: "Normal.", k: "low", why: "Low yield." }
      ] },
      { type: "tests", q: "Choose your investigations.", items: [
        { t: "20-minute whole blood clotting test (20WBCT)", tier: 1, tat: 20, a: "2 mL in a clean glass tube: <b>still liquid at 20 minutes</b> (unclotted).", k: "key", why: "Unclotted = coagulopathy = antivenom. A positive test points to a viper and makes an elapid bite unlikely.", sec: "invest" },
        { t: "Creatinine, potassium and urine", tier: 2, tat: 60, a: "Creatinine normal; potassium 4.3; urine shows a little blood.", k: "key", why: "Haemotoxic and myotoxic bites cause AKI.", sec: "invest" },
        { t: "Platelets, PT/INR", tier: 2, tat: 45, a: "Platelets 92,000; INR not measurable (no clot).", k: "ok", why: "If available.", sec: "invest" },
        { t: "ECG", tier: 1, tat: 5, a: "Sinus tachycardia.", k: "ok", why: "For shock or AKI." },
        { t: "Peak flow or single-breath count", tier: 1, tat: 3, a: "Normal.", k: "low", why: "For neurotoxic bites; he has no neurological signs.", sec: "invest" },
        { t: "CT head", tier: 3, tat: 240, a: "Normal.", k: "low", why: "Only for signs of intracranial bleeding; moving a coagulopathic patient for it delays antivenom." }
      ] },
      { type: "choose", tag: "Diagnosis", q: "What is the syndrome?", sec: "overview", options: [
        { t: "Haemotoxic envenoming: local swelling with bleeding and a non-clotting test, probably Russell's viper", ok: true, why: "Syndromes I and II in the Bhutan guideline. Russell's viper lives in the southern foothills." },
        { t: "Krait bite", ok: false, why: "Krait gives paralysis with little local swelling, usually at night while sleeping on the floor." },
        { t: "Cobra bite", ok: false, why: "Cobra gives local swelling with paralysis." },
        { t: "Dry bite", ok: false, harm: 20, why: "Bleeding and an unclotted 20WBCT mean systemic envenoming." }
      ] },
      { type: "choose", tag: "Pathophysiology", q: "Why does his blood not clot?", sec: "patho", options: [
        { t: "Viper venom causes a consumption coagulopathy that uses up the clotting factors", ok: true, why: "Antivenom neutralises circulating venom." },
        { t: "The venom destroys the liver", ok: false, why: "No." },
        { t: "He is on blood thinners", ok: false, why: "Not in this story." },
        { t: "The tube was not clean", ok: false, why: "A clean, dry glass tube is used. Never dismiss an unclotted result." }
      ] },
      { type: "choose", tag: "Antivenom", q: "How do you give antivenom?", sec: "manage", heal: 30, options: [
        { t: "ASV 10 vials IV over 60 minutes, after adrenaline 0.25 mL (1:1000) SC; IM adrenaline drawn up and ready", ok: true, why: "The same dose for adults and children." },
        { t: "Wait for a second unclotted test before deciding", ok: false, harm: 20, why: "One unclotted 20WBCT with bleeding is enough." },
        { t: "Inject antivenom around the bite site", ok: false, harm: 15, why: "Antivenom is given IV." },
        { t: "Heparin and tranexamic acid", ok: false, harm: 20, why: "No heparin or tranexamic acid: antivenom first." }
      ] },
      { type: "choose", tag: "Reactions", scene: "<p><b>Twenty minutes into the infusion</b> he develops hives, wheeze and his BP falls to 84/50.</p>", vitals: { BP: "84/50" },
        q: "What do you do?", sec: "manage", heal: 10, options: [
        { t: "Stop the infusion, give IM adrenaline 0.5 mL (1:1000), and restart slowly once he settles", ok: true, why: "Anaphylaxis: stop, adrenaline, restart slowly. He still needs the antivenom." },
        { t: "Stop antivenom for good", ok: false, harm: 25, why: "Without antivenom the coagulopathy continues." },
        { t: "Run the infusion faster to finish it", ok: false, harm: 25, why: "This worsens the anaphylaxis." },
        { t: "Paracetamol only", ok: false, harm: 15, why: "Paracetamol is for fever reactions, not anaphylaxis." }
      ] },
      { type: "choose", tag: "Monitoring", scene: "<p>He settles and the antivenom is completed. BP 110/70.</p>", vitals: { BP: "110/70" },
        q: "The 20WBCT at 6 hours is still unclotted. What next?", sec: "manage", heal: 10, options: [
        { t: "5 more vials, then repeat the 20WBCT every 6 hours until the blood clots (maximum 30 vials)", ok: true, why: "The haemotoxic repeat regimen." },
        { t: "Another 10 vials", ok: false, why: "Repeat doses for haemotoxic bites are 5 vials. Repeat 10 vials is for worsening paralysis." },
        { t: "FFP instead of antivenom", ok: false, why: "Antivenom first; FFP 10–15 mL/kg only for persistent bleeding." },
        { t: "No more antivenom: wait 24 hours", ok: false, harm: 20, why: "An unclotted test means venom is still active." }
      ] },
      { type: "choose", tag: "Supportive care", multi: true, q: "Which of these are right for him? Select all that apply.", sec: "manage", options: [
        { t: "Paracetamol for pain", ok: true, why: "No NSAIDs or aspirin." },
        { t: "Elevate and clean the limb", ok: true, why: "Antibiotics only if infected." },
        { t: "Tetanus toxoid once clotting is normal", ok: true, why: "Not while coagulopathic." },
        { t: "Diclofenac IM for pain", ok: false, harm: 15, why: "No IM injections while coagulopathic, and no NSAIDs." },
        { t: "Fasciotomy now because the leg is swollen", ok: false, harm: 20, why: "Fasciotomy only after correcting clotting and with proven compartment syndrome." }
      ] },
      { type: "choose", tag: "Complications", scene: "<p><b>Day 2.</b> His urine output has fallen and the creatinine is rising.</p>",
        q: "What do you do?", sec: "manage", options: [
        { t: "Acute kidney injury: fluids, a single furosemide dose after a fluid challenge, and refer for dialysis if oliguric", ok: true, why: "AKI is a known complication of Russell's viper bites." },
        { t: "Restrict all fluids", ok: false, harm: 10, why: "Give a fluid challenge first." },
        { t: "Repeated large furosemide doses", ok: false, why: "One dose after a fluid challenge; refer if oliguric." },
        { t: "More antivenom will fix it", ok: false, why: "Antivenom neutralises circulating venom; supportive care handles the rest." }
      ] },
      { type: "choose", tag: "A different snake", img: IMG.krait, scene: "<p><b>A different patient.</b> A man was bitten while sleeping on the floor at night and felt little at first. By morning he has drooping eyelids and difficulty swallowing; there is hardly any swelling.</p>",
        q: "What is the priority?", sec: "manage", options: [
        { t: "Airway and breathing first; ASV 10 vials; repeat 10 vials if paralysis worsens over 2 hours (maximum 20); atropine then neostigmine trial", ok: true, why: "Neurotoxic krait bite. Bag-mask ventilation can keep a patient alive for days." },
        { t: "20WBCT only; treat if unclotted", ok: false, harm: 25, why: "Krait venom paralyses without causing coagulopathy. A clotted test does not exclude it." },
        { t: "Observe; he is just tired", ok: false, harm: 30, why: "Ptosis and difficulty swallowing are danger signs of respiratory paralysis." },
        { t: "Neostigmine alone without antivenom", ok: false, harm: 15, why: "Antivenom plus airway support; neostigmine is an adjunct after atropine." }
      ] }
    ],
    debrief: `<ul><li><b>Harmful first aid wastes time:</b> no tourniquet, cutting, sucking or herbs. Splint and transport.</li>
      <li><b>20WBCT:</b> 2 mL in a clean glass tube for 20 minutes. Unclotted = coagulopathy = antivenom.</li>
      <li><b>ASV 10 vials IV over 60 minutes</b> after adrenaline 0.25 mL SC. Haemotoxic: 5 more vials every 6 hours until clotted (max 30). Neurotoxic: repeat 10 if paralysis worsens (max 20).</li>
      <li><b>Anaphylaxis:</b> stop, IM adrenaline 0.5 mL, restart slowly.</li>
      <li><b>No IM injections or NSAIDs</b> while coagulopathic; fasciotomy only after correcting clotting with proven compartment syndrome. <b>Observe every bite 24 hours.</b></li></ul>`
  });
})();
