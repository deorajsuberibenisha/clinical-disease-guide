/* Clinical Quest cases, set 10 (16 Dec 2026): generalised tetanus, severe paediatric DKA with cerebral oedema, dengue with compensated shock in a child, febrile UTI in an infant.
   Every finding, threshold and dose below is taken from the named chapter (js/pages/<chapter>.js) and its sources. */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;
  const IMG = {
    lockjaw: { src: "images/lockjaw.jpg", cap: "Trismus (lockjaw)", by: "CDC / Dr. Thomas", lic: "Public domain", page: "https://commons.wikimedia.org/wiki/File:Lock-jaw_2857.jpg" },
    tetanus: { src: "images/tetanus-cdc.jpg", cap: "Generalised tetanus", by: "CDC Public Health Image Library", lic: "Public domain", page: "https://commons.wikimedia.org/wiki/File:PHIL_tetanus.jpg" },
    kussmaul: { src: "images/kussmaul-breathing.svg", cap: "Her breathing pattern", by: "Jmarchn", lic: "CC0", page: "https://commons.wikimedia.org/wiki/File:Kussmaul_breath_no_lang.svg" },
    ketone: { src: "images/urine-ketone-strip.jpg", cap: "Her urine strip", by: "Caipira", lic: "CC BY-SA 3.0", page: "https://commons.wikimedia.org/wiki/File:Glucose_Ketones_in_urine.JPG" },
    tourniquet: { src: "images/tourniquet-test.gif", cap: "Tourniquet test", by: "Centers for Disease Control and Prevention", lic: "Public domain", page: "https://commons.wikimedia.org/wiki/File:Positive-tourniquet-test.gif" },
    vur: { src: "images/vur-vcug.jpg", cap: "MCUG in another child", by: "RadsWiki", lic: "CC BY-SA 3.0", page: "https://commons.wikimedia.org/wiki/File:Vesicoureteral-reflux-004.jpg" }
  };

  /* ===================== 37. Generalised tetanus ===================== */
  add({
    id: "tetanus-farmer", chapter: "tetanus-adult", chapterTitle: "Tetanus — Adults",
    title: "He cannot open his mouth", teaser: "A farmer cut his foot on a bamboo stake 9 days ago. Now his jaw is locked, and a door bang sends him into spasm.", specialty: "Infection", hue: 100, level: 2, diff: 3, band: 3,
    badge: "Lockjaw Breaker", diagnosis: "Generalised tetanus from a neglected foot wound, never vaccinated",
    patient: "Man, 55 years, farmer", setting: "District hospital, Wangdue",
    vitals: { Pulse: "108", BP: "150/95", Temp: "37.0 °C", Weight: "60 kg" }, start: 60, target: 30,
    decay: { grace: 25, every: 10, drop: 5, why: "Spasms went uncontrolled and the airway was at risk." },
    intro: "<p>A 55-year-old farmer <b>cannot open his mouth</b> more than a finger's width. His neck and back are stiff.</p>",
    stages: [
      { type: "history", q: "Take his history.", items: [
        { t: "Any recent wound?", a: "<b>Cut his foot on a bamboo stake 9 days ago</b>; did nothing.", k: "key", why: "Thorn, nail and splinter injuries on farms are common entry points.", sec: "overview" },
        { t: "Tetanus vaccinations?", a: "<b>Never had a booster</b>; does not remember any.", k: "key", why: "Decides TIG and vaccine.", sec: "staging" },
        { t: "How fast did spasms follow the first stiffness?", a: "Stiff jaw 2 days ago; first spasm today.", k: "key", why: "Under 48 hours from first symptom to first spasm predicts severe disease.", sec: "overview" },
        { t: "Any new medicines (metoclopramide, haloperidol)?", a: "None.", k: "key", why: "Drug-induced dystonia is a mimic.", sec: "ddx" },
        { t: "Dog bite, fear of water?", a: "No.", k: "ok", why: "Rabies has hydrophobia and changing consciousness.", sec: "ddx" },
        { t: "Toothache or throat swelling?", a: "No.", k: "ok", why: "Dental abscess or quinsy cause local trismus.", sec: "ddx" },
        { t: "How many cows he owns", a: "Four.", k: "low", why: "Not relevant." }
      ] },
      { type: "exam", q: "Examine him gently.", items: [
        { t: "Jaw and face", a: "<b>Trismus</b>; a fixed grin.", img: IMG.lockjaw, k: "key", why: "Trismus and risus sardonicus.", sec: "presentation" },
        { t: "Back, abdomen, limbs", a: "<b>Board-like abdomen</b>, stiff back.", img: IMG.tetanus, k: "key", why: "Generalised rigidity.", sec: "presentation" },
        { t: "Conscious level", a: "<b>Fully alert.</b>", k: "key", why: "Tetanus leaves the mind clear.", sec: "presentation" },
        { t: "The foot", a: "<b>Dirty, infected puncture</b> with dead tissue.", k: "key", why: "Clean and debride under sedation.", sec: "manage" },
        { t: "Breathing rate and swallowing", a: "RR 24; swallowing difficult.", k: "ok", why: "Ablett grading.", sec: "presentation" },
        { t: "Calcium signs (Chvostek, Trousseau)", a: "Negative.", k: "ok", why: "Hypocalcaemic tetany is a mimic.", sec: "ddx" },
        { t: "Visual acuity", a: "Normal.", k: "low", why: "Not relevant." }
      ] },
      { type: "choose", tag: "Diagnosis", q: "How is tetanus diagnosed?", sec: "invest", options: [
        { t: "Clinically: trismus, rigidity and spasms with a clear mind after a wound", ok: true, why: "Wound culture is often negative and a positive culture alone does not prove disease." },
        { t: "By wound culture only", ok: false, harm: 10, why: "Do not wait for a culture." },
        { t: "By lumbar puncture", ok: false, why: "Only if meningitis is a real possibility." },
        { t: "By a blood test for toxin", ok: false, why: "It is clinical." }
      ] },
      { type: "choose", tag: "Treat", multi: true, q: "Select everything he needs now.", sec: "manage", heal: 20, options: [
        { t: "Tetanus immunoglobulin 500 IU IM once, in two sites", ok: true, why: "Neutralises circulating toxin." },
        { t: "Td 0.5 mL IM in a different limb", ok: true, why: "The illness gives no immunity." },
        { t: "Metronidazole 500 mg IV every 8 hours for 7 days", ok: true, why: "Stops toxin production." },
        { t: "A dark, quiet side room; suction, oxygen and bag-mask at the bedside", ok: true, why: "Spasms are triggered by noise, light and touch." },
        { t: "Tetanus immunoglobulin IV", ok: false, harm: 15, why: "Never IV." },
        { t: "Ceftriaxone to prevent tetanus", ok: false, why: "Antibiotics do not prevent tetanus; metronidazole treats the infection." }
      ] },
      { type: "choose", tag: "Spasms", q: "He has a painful spasm when you touch him. He weighs 60 kg. What do you give?", sec: "manage", heal: 15, options: [
        { t: "Diazepam 0.1–0.3 mg/kg (6–18 mg) by slow IV injection, repeated every 1–4 hours by response", ok: true, why: "Then an infusion if spasms persist despite hourly doses, keeping RR 12 or more." },
        { t: "Diazepam 60 mg IV push", ok: false, harm: 25, why: "1 mg/kg: far above 0.1–0.3 mg/kg." },
        { t: "No sedation: he must stay alert", ok: false, harm: 20, why: "He is fully conscious through painful spasms; sedation is part of treatment." },
        { t: "Metoclopramide", ok: false, harm: 15, why: "Can itself cause dystonia." }
      ] },
      { type: "choose", tag: "Pathophysiology", q: "Why doesn't the immunoglobulin stop his spasms at once?", sec: "patho", options: [
        { t: "Toxin already bound to nerves cannot be neutralised; it blocks GABA and glycine release, and recovery needs new nerve terminals (4–6 weeks)", ok: true, why: "TIG works only on circulating toxin." },
        { t: "The dose was too small", ok: false, why: "500 IU is the treatment dose." },
        { t: "It works only in children", ok: false, why: "No." },
        { t: "It kills bacteria slowly", ok: false, why: "TIG neutralises toxin; it does not kill bacteria." }
      ] },
      { type: "choose", tag: "Wound", q: "When should the foot wound be cleaned?", sec: "manage", options: [
        { t: "Now, under sedation: open, irrigate and debride dead tissue", ok: true, why: "Removes the source of toxin." },
        { t: "Leave it: it is too late", ok: false, harm: 15, why: "Still a source of toxin." },
        { t: "Amputate the foot", ok: false, harm: 25, why: "Debride." },
        { t: "Without sedation, while he is awake", ok: false, harm: 10, why: "Touch triggers spasms: sedate first." }
      ] },
      { type: "choose", tag: "Airway", scene: "<p><b>Day 3.</b> He has prolonged spasms with laryngospasm, and SpO₂ drops to 82% during a spasm.</p>", vitals: { SpO2: "82%" }, q: "What now?", sec: "manage", heal: 10, options: [
        { t: "Intubate and plan an early tracheostomy; ICU care", ok: true, why: "Prolonged spasms make long-term oral intubation dangerous." },
        { t: "More diazepam and keep him in the ward", ok: false, harm: 25, why: "Laryngospasm threatens the airway." },
        { t: "Remove the NG tube", ok: false, harm: 10, why: "He needs feeding." },
        { t: "Give TIG again", ok: false, why: "Bound toxin cannot be neutralised." }
      ] },
      { type: "choose", tag: "Week 2", scene: "<p><b>Week 2</b> in ICU: BP swings from 200/110 to 80/50, pulse 140 then 50, sweating.</p>", q: "What is this, and what helps?", sec: "manage", options: [
        { t: "Autonomic instability: magnesium sulphate infusion with reflex and magnesium checks, morphine for storms, avoid sudden pressure drops", ok: true, why: "Often in week 2." },
        { t: "Sepsis: stop sedation", ok: false, harm: 20, why: "Autonomic tetanus." },
        { t: "Give atenolol and nifedipine boluses", ok: false, harm: 15, why: "Avoid sudden drops in pressure." },
        { t: "It is normal; ignore it", ok: false, harm: 25, why: "Can cause arrhythmia and sudden death." }
      ] },
      { type: "choose", tag: "Weaning", q: "He improves after 4 weeks. How do you stop diazepam?", sec: "manage", options: [
        { t: "Wean slowly: convert to 4 NG doses a day, then cut by 10–20% daily", ok: true, why: "Stopping suddenly brings back spasms." },
        { t: "Stop it today", ok: false, harm: 20, why: "Spasms return." },
        { t: "Double it before discharge", ok: false, why: "No." },
        { t: "Switch to haloperidol", ok: false, harm: 15, why: "No." }
      ] },
      { type: "choose", tag: "A different patient", scene: "<p><b>A different patient</b>: a dirty sickle cut today. He had 3 tetanus doses, the last one 7 years ago.</p>", q: "What prophylaxis?", sec: "staging", options: [
        { t: "One booster dose", ok: true, why: "3 or more doses, last 5 to under 10 years ago, dirty wound." },
        { t: "Nothing", ok: false, harm: 10, why: "That is if the last dose was under 5 years ago." },
        { t: "TIG plus a full course", ok: false, why: "For unknown, none or under 3 doses." },
        { t: "Antibiotics to prevent tetanus", ok: false, why: "Antibiotics do not prevent tetanus." }
      ] }
    ],
    debrief: `<ul><li><b>Clinical diagnosis:</b> trismus, fixed grin, rigidity, spasms triggered by noise or touch, mind clear.</li>
      <li><b>TIG 500 IU IM</b> (two sites, never IV) + Td in another limb + <b>metronidazole 500 mg IV 8-hourly × 7 days</b> + debride under sedation.</li>
      <li><b>Spasms:</b> diazepam 0.1–0.3 mg/kg slow IV every 1–4 h; dark quiet room; airway kit; early tracheostomy if severe.</li>
      <li><b>Autonomic storms</b> (week 2): ICU, magnesium. Wean diazepam slowly.</li>
      <li><b>Survivors need a full vaccine course;</b> boosters every 10 years; wound prophylaxis by vaccine history.</li></ul>`
  });

  /* ===================== 38. Severe paediatric DKA with cerebral oedema ===================== */
  add({
    id: "dka-girl", chapter: "dka-child", chapterTitle: "Diabetic Ketoacidosis (DKA) — Children and Adolescents",
    title: "Not just stomach flu", teaser: "An 8-year-old treated for 'stomach flu' is now vomiting, breathing deeply, and drowsy.", specialty: "Paediatrics", hue: 210, level: 3, diff: 4, band: 5,
    badge: "Brain Guard", diagnosis: "Severe DKA at onset of type 1 diabetes, complicated by cerebral oedema",
    patient: "Girl, 8 years, 20 kg", setting: "Regional hospital (from Samtse)",
    vitals: { Pulse: "132", GCS: "14", Weight: "20 kg" }, start: 55, target: 75,
    decay: { grace: 70, every: 10, drop: 5, why: "Resuscitation and monitoring were delayed." },
    intro: "<p>An 8-year-old girl was treated for 'stomach flu' three days ago. Now she is <b>vomiting, breathing deeply and fast, and drowsy</b>.</p>",
    stages: [
      { type: "exam", q: "Examine her.", items: [
        { t: "Breathing", a: "<b>Deep, sighing, rapid breathing</b>; acetone smell; chest clear.", img: IMG.kussmaul, k: "key", why: "Kussmaul breathing: mistaken for pneumonia, but the chest is clear.", sec: "presentation" },
        { t: "Conscious level", a: "<b>GCS 14</b>, answers questions.", k: "key", why: "GCS under 14 is a danger sign; baseline for neuro checks.", sec: "presentation" },
        { t: "Pulse, capillary refill, BP", a: "<b>Pulse 132, refill 3 seconds, BP normal for age.</b>", k: "key", why: "Dehydrated but not in shock.", sec: "manage" },
        { t: "Weight", a: "<b>20 kg.</b>", k: "key", why: "Use the real weight for doses.", sec: "invest" },
        { t: "Abdomen", a: "Mild diffuse tenderness.", k: "ok", why: "Abdominal pain is common; re-examine if it persists after acidosis corrects.", sec: "ddx" },
        { t: "Ears", a: "Normal.", k: "low", why: "Not relevant." }
      ] },
      { type: "tests", q: "Choose your tests.", items: [
        { t: "Finger-prick glucose", tier: 1, tat: 2, a: "<b>520 mg/dL.</b>", k: "key", why: "Over 200 mg/dL.", sec: "invest" },
        { t: "Urine ketones", tier: 1, tat: 3, a: "<b>3+.</b>", img: IMG.ketone, k: "key", why: "Urine 2+ or more.", sec: "glance" },
        { t: "Venous gas", tier: 2, tat: 15, a: "<b>pH 7.08, bicarbonate 6.</b>", k: "key", why: "pH under 7.1 = severe.", sec: "invest" },
        { t: "Sodium, potassium, urea, creatinine", tier: 2, tat: 30, a: "<b>K 4.6</b>, Na 133, urea raised.", k: "key", why: "Potassium decides insulin start; corrected sodium should rise.", sec: "invest" },
        { t: "CBC and cultures", tier: 2, tat: 60, a: "White cells 16.", k: "ok", why: "Leucocytosis is common without infection.", sec: "invest" },
        { t: "ECG", tier: 1, tat: 5, a: "Normal T waves.", k: "ok", why: "If potassium is delayed.", sec: "invest" },
        { t: "CT head now", tier: 3, tat: 120, a: "—", k: "low", why: "Not needed: she has no neurological signs." }
      ] },
      { type: "choose", tag: "Diagnosis", q: "What is the diagnosis and severity?", sec: "overview", options: [
        { t: "Severe DKA (pH under 7.1) at the onset of type 1 diabetes, without shock", ok: true, why: "Glucose over 200, pH under 7.3, ketones." },
        { t: "Gastroenteritis with dehydration", ok: false, harm: 25, why: "The dangerous misdiagnosis." },
        { t: "Mild DKA", ok: false, why: "Mild is pH 7.20–7.29." },
        { t: "Pneumonia", ok: false, harm: 15, why: "The chest is clear." }
      ] },
      { type: "choose", tag: "Fluids", q: "She is not shocked. What first fluid?", sec: "manage", heal: 15, options: [
        { t: "0.9% saline 10 mL/kg (200 mL) over 30–60 minutes", ok: true, why: "No shock: 10 mL/kg. Shock would be 20 mL/kg." },
        { t: "20 mL/kg boluses repeated until she looks better", ok: false, harm: 10, why: "That is for shock." },
        { t: "No fluid: fluid causes cerebral oedema", ok: false, harm: 20, why: "PECARN FLUID: the fear of fluids should not under-resuscitate." },
        { t: "Oral fluids only", ok: false, harm: 15, why: "She is vomiting and acidotic." }
      ] },
      { type: "choose", tag: "Plan", q: "Deficit 10% (2,000 mL) minus the bolus over 48 hours, plus maintenance 1,500 mL/day. About what rate?", sec: "staging", options: [
        { t: "About 100 mL/hour of 0.9% saline, with KCl once she passes urine (usually 40 mmol/L, adjusted by potassium)", ok: true, why: "Deficit replaced evenly; do not add urine output to the replacement." },
        { t: "About 400 mL/hour", ok: false, harm: 25, why: "Four times the plan." },
        { t: "About 25 mL/hour", ok: false, harm: 15, why: "Far too little." },
        { t: "100 mL/hour plus replacing all urine output", ok: false, harm: 10, why: "Do not add urine output." }
      ] },
      { type: "choose", tag: "Insulin", q: "When and how does insulin start?", sec: "manage", heal: 10, options: [
        { t: "Soluble insulin 0.05–0.1 unit/kg/h (1–2 units/h) by pump, at least 1 hour after fluids start, no bolus, K above 3.3", ok: true, why: "An IV bolus raises cerebral oedema risk." },
        { t: "IV bolus 0.1 unit/kg, then infusion", ok: false, harm: 25, why: "No bolus." },
        { t: "Start insulin before any fluid", ok: false, harm: 20, why: "At least 1 hour after fluids." },
        { t: "Insulin 1 unit/kg/h", ok: false, harm: 30, why: "Ten times the dose." }
      ] },
      { type: "choose", tag: "Bicarbonate?", q: "Her pH is 7.08. Should you give bicarbonate?", sec: "manage", options: [
        { t: "No: only for pH under 6.9 with poor cardiac contractility, or life-threatening hyperkalaemia", ok: true, why: "It raises cerebral oedema risk." },
        { t: "Yes, to correct the pH fast", ok: false, harm: 20, why: "Raises cerebral oedema risk." },
        { t: "Yes, with the insulin bolus", ok: false, harm: 25, why: "Neither." },
        { t: "Yes, orally", ok: false, why: "No." }
      ] },
      { type: "choose", tag: "Pathophysiology", q: "Why is she acidotic?", sec: "patho", options: [
        { t: "Insulin deficiency plus counter-regulatory hormones drive ketogenesis; ketoacids cause acidosis, vomiting and Kussmaul breathing", ok: true, why: "And osmotic diuresis dehydrates her." },
        { t: "Lactic acid from shock", ok: false, why: "She is not in shock." },
        { t: "Kidney failure", ok: false, why: "Not the main mechanism." },
        { t: "Too much sugar in her diet", ok: false, why: "Insulin deficiency." }
      ] },
      { type: "choose", tag: "Glucose falls", scene: "<p><b>Hour 5.</b> Glucose 240 mg/dL; pH 7.18.</p>", q: "What now?", sec: "manage", options: [
        { t: "Add 5% dextrose to the saline and keep the insulin running until the acidosis resolves", ok: true, why: "Glucose under 250 mg/dL." },
        { t: "Stop the insulin", ok: false, harm: 25, why: "The acidosis has not resolved." },
        { t: "Switch to SC insulin now", ok: false, harm: 15, why: "Needs glucose under 200, eating, and resolving acidosis." },
        { t: "Give more insulin to bring glucose down faster", ok: false, harm: 20, why: "Aim for a steady fall." }
      ] },
      { type: "choose", tag: "Warning", scene: "<p><b>Hour 7.</b> She says her head hurts. Pulse has fallen from 128 to 84, BP rising, and she is now confused (GCS 12). She wet the bed.</p>", vitals: { Pulse: "84", GCS: "12" }, q: "What now?", sec: "manage", heal: 15, options: [
        { t: "Cerebral oedema: mannitol 0.5–1 g/kg (10–20 g) or 3% saline 2.5–5 mL/kg (50–100 mL) at once, before any scan; head up 30°; reduce fluids by a third", ok: true, why: "Treat at once, before imaging." },
        { t: "CT head first, then decide", ok: false, harm: 30, why: "Treat before imaging." },
        { t: "Give paracetamol and observe", ok: false, harm: 30, why: "Headache with a falling pulse and GCS is cerebral oedema." },
        { t: "Increase the fluid rate", ok: false, harm: 25, why: "Reduce by a third." }
      ] },
      { type: "choose", tag: "Monitoring", multi: true, q: "What should have been checked hourly? Select all that apply.", sec: "invest", options: [
        { t: "Glucose", ok: true, why: "Hourly." },
        { t: "GCS, pupils, heart rate, BP, headache, behaviour", ok: true, why: "Hourly neuro observations (half-hourly if under 5 or severe)." },
        { t: "Fluid balance", ok: true, why: "Hourly." },
        { t: "Corrected sodium with each sample", ok: true, why: "Should rise as glucose falls; a fall warns of cerebral oedema." },
        { t: "HbA1c every hour", ok: false, why: "Once, when stable." }
      ] },
      { type: "choose", tag: "Late acidosis", scene: "<p><b>Day 2.</b> She recovers. Glucose is normal, ketones gone, but bicarbonate 16 with a high chloride.</p>", q: "What does this mean?", sec: "complications", options: [
        { t: "Hyperchloraemic (normal anion gap) acidosis from saline: not treatment failure", ok: true, why: "Expected after saline." },
        { t: "DKA has returned: restart the infusion", ok: false, harm: 10, why: "Ketones are gone." },
        { t: "Give bicarbonate", ok: false, harm: 10, why: "No." },
        { t: "Kidney failure", ok: false, why: "No." }
      ] }
    ],
    debrief: `<ul><li><b>Check glucose</b> in any child breathing fast without a chest cause. DKA: glucose over 200 + pH under 7.3 (or HCO₃ under 18) + ketones.</li>
      <li><b>Fluids:</b> shock 20 mL/kg; no shock 10 mL/kg; then deficit over 24–48 h + maintenance; KCl once urine flows.</li>
      <li><b>Insulin 0.05–0.1 unit/kg/h</b>, 1 h after fluids, <b>no bolus</b>, K above 3.3. Dextrose when glucose under 250.</li>
      <li><b>No bicarbonate</b> unless pH under 6.9 with cardiac compromise.</li>
      <li><b>Cerebral oedema</b> (headache, slowing pulse, rising BP, falling GCS, incontinence): mannitol or 3% saline <b>before any scan</b>.</li></ul>`
  });

  /* ===================== 39. Dengue with compensated shock in a child ===================== */
  add({
    id: "dengue-boy", chapter: "dengue-child", chapterTitle: "Dengue — Children, Infants & Neonates",
    title: "The fever has gone, but he is worse", teaser: "Day 4 of dengue: the fever broke this morning, and now he is quiet with tummy pain.", specialty: "Paediatrics", hue: 350, level: 2, diff: 3, band: 3,
    badge: "Leak Watcher", diagnosis: "Dengue with compensated shock (Group C) in the critical phase",
    patient: "Boy, 7 years, 22 kg", setting: "District hospital, Samtse",
    vitals: { Pulse: "128", BP: "100/84", Weight: "22 kg" }, start: 55, target: 45,
    decay: { grace: 40, every: 10, drop: 6, why: "Compensated shock was not treated in time." },
    intro: "<p>A 7-year-old boy has had fever for 4 days. <b>This morning the fever went</b>, but he is quiet, has tummy pain and has vomited twice.</p>",
    stages: [
      { type: "exam", q: "Examine him.", hint: "Each step takes about 1 minute.", items: [
        { t: "Pulse and BP", a: "<b>Pulse 128, BP 100/84: pulse pressure 16.</b>", k: "key", min: 1, why: "Pulse pressure 20 or less with tachycardia: compensated shock, often with normal systolic BP.", sec: "presentation" },
        { t: "Capillary refill and hands", a: "<b>Capillary refill 3 seconds, cool hands.</b>", k: "key", min: 1, why: "Over 2 seconds, cool peripheries.", sec: "presentation" },
        { t: "Liver", a: "<b>Liver 3 cm</b> below the costal margin, tender.", k: "key", min: 1, why: "Liver over 2 cm is a warning sign.", sec: "glance" },
        { t: "Conscious level", a: "Quiet but alert.", k: "key", min: 1, why: "Restless or drowsy would be hypotensive shock.", sec: "presentation" },
        { t: "Chest and abdomen for fluid", a: "Reduced breath sounds at the right base.", k: "ok", min: 1, why: "Effusion: plasma leak.", sec: "glance" },
        { t: "Tourniquet test", a: "Many petechiae.", img: IMG.tourniquet, k: "ok", min: 1, why: "More specific in children.", sec: "presentation" },
        { t: "Shoe size", a: "Small.", k: "low", why: "Not relevant." }
      ] },
      { type: "tests", q: "Choose your tests.", items: [
        { t: "Haematocrit", tier: 1, tat: 15, a: "<b>47%</b> (38% on day 2).", k: "key", why: "Rising haematocrit = plasma leak.", sec: "invest" },
        { t: "Platelets and white cells", tier: 1, tat: 30, a: "<b>Platelets 42,000</b>; white cells 2,400.", k: "key", why: "Falling platelets with rising haematocrit.", sec: "invest" },
        { t: "Glucose, electrolytes, calcium, LFT, creatinine", tier: 2, tat: 60, a: "Glucose 4.8; Na 131; ALT 180.", k: "ok", why: "Group B and C.", sec: "invest" },
        { t: "Blood group and cross-match", tier: 2, tat: 60, a: "B positive.", k: "ok", why: "Shock.", sec: "invest" },
        { t: "NS1 / IgM", tier: 2, tat: 240, a: "IgM positive.", k: "ok", why: "Confirmation; do not delay treatment.", sec: "invest" },
        { t: "Platelet transfusion now", tier: 2, tat: 60, a: "—", k: "low", why: "Platelets are for bleeding only." }
      ] },
      { type: "choose", tag: "Classify", q: "What is his state?", sec: "staging", options: [
        { t: "Dengue with compensated shock (Group C), in the critical phase", ok: true, why: "Narrow pulse pressure, cool hands, slow refill, normal systolic BP." },
        { t: "Group A: home with paracetamol", ok: false, harm: 30, why: "He is in shock." },
        { t: "Recovering: the fever has gone", ok: false, harm: 25, why: "Days 3–7 as the fever falls is the danger window." },
        { t: "Hypotensive shock", ok: false, why: "Systolic BP is normal and he is alert." }
      ] },
      { type: "choose", tag: "Bolus", q: "He weighs 22 kg. First fluid?", sec: "manage", heal: 20, options: [
        { t: "Crystalloid 10–20 mL/kg (220–440 mL) over 1 hour, with haematocrit before and after", ok: true, why: "WHO 2009 compensated shock." },
        { t: "Ringer's lactate 2–3 mL/kg/h", ok: false, harm: 20, why: "That is the last step of the B2 ladder, too little for shock." },
        { t: "Oral ORS only", ok: false, harm: 25, why: "He is in shock." },
        { t: "60 mL/kg over 15 minutes", ok: false, harm: 20, why: "Overload; use measured steps." }
      ] },
      { type: "choose", tag: "Pathophysiology", q: "Why was his BP still 100 systolic?", sec: "patho", options: [
        { t: "Children keep systolic BP up by constricting vessels and raising heart rate; narrowing pulse pressure, cold hands and slow refill come first", ok: true, why: "BP falls late, then suddenly." },
        { t: "He is not in shock", ok: false, harm: 20, why: "He is." },
        { t: "The machine is wrong", ok: false, why: "No." },
        { t: "Dengue raises BP", ok: false, why: "No." }
      ] },
      { type: "choose", tag: "Step down", scene: "<p><b>After the bolus</b>: pulse 108, pulse pressure 30, refill 2 seconds, haematocrit 42%.</p>", vitals: { Pulse: "108", BP: "102/72" }, q: "What next?", sec: "manage", heal: 10, options: [
        { t: "Step down: 10 mL/kg/h for 1–2 h, 7 mL/kg/h for 2 h, 5 mL/kg/h for 4 h, 3 mL/kg/h, then stop within 24–48 hours", ok: true, why: "Improved." },
        { t: "Stop all fluids now", ok: false, harm: 20, why: "Leak continues through the critical phase." },
        { t: "Another 20 mL/kg bolus", ok: false, harm: 15, why: "He has improved." },
        { t: "Run 10 mL/kg/h for 3 days", ok: false, harm: 20, why: "Overload." }
      ] },
      { type: "choose", tag: "Fever and pain", q: "His fever returns overnight. What can he have?", sec: "drugs", options: [
        { t: "Paracetamol 10–15 mg/kg (220–330 mg) 6-hourly, max 60 mg/kg/day", ok: true, why: "The only antipyretic." },
        { t: "Ibuprofen", ok: false, harm: 20, why: "No ibuprofen or aspirin." },
        { t: "IM diclofenac", ok: false, harm: 25, why: "No IM injections." },
        { t: "Steroids", ok: false, harm: 10, why: "Avoid." }
      ] },
      { type: "choose", tag: "Falling haematocrit", scene: "<p><b>Another child</b> in shock does not improve after two boluses. Haematocrit has <b>fallen</b> from 48% to 35%.</p>", q: "What do you suspect and do?", sec: "manage", options: [
        { t: "Bleeding: packed cells 5–10 mL/kg or whole blood 10–20 mL/kg", ok: true, why: "Haematocrit falling in unresolved shock." },
        { t: "Good news: the leak has stopped", ok: false, harm: 25, why: "Not with ongoing shock." },
        { t: "A third crystalloid bolus", ok: false, harm: 15, why: "Rising haematocrit → bolus; falling → blood." },
        { t: "Platelets only", ok: false, harm: 15, why: "Blood volume is the problem." }
      ] },
      { type: "choose", tag: "Recovery phase", scene: "<p><b>Day 7.</b> He is hungry and active, but his eyes are puffy, breathing faster, crackles at both bases. BP 106/70.</p>", q: "What now?", sec: "complications", options: [
        { t: "Fluid overload as leaked fluid returns: stop IV fluids; furosemide 1 mg/kg if BP is stable", ok: true, why: "Recovery phase: continued IV fluid causes overload." },
        { t: "More IV fluid", ok: false, harm: 25, why: "Overload." },
        { t: "A blood transfusion", ok: false, harm: 15, why: "Not indicated." },
        { t: "Antibiotics for pneumonia", ok: false, why: "This is overload." }
      ] },
      { type: "choose", tag: "Who to admit", multi: true, q: "Which children with dengue should be admitted? Select all that apply.", sec: "staging", options: [
        { t: "All infants", ok: true, why: "Bhutan guideline." },
        { t: "Any warning sign (abdominal pain, persistent vomiting, liver over 2 cm, lethargy, mucosal bleeding)", ok: true, why: "Group B2." },
        { t: "Chronic illness or malnutrition", ok: true, why: "Group B1." },
        { t: "A drinking, playful older child without warning signs who can return daily", ok: false, why: "Group A: home with daily review." }
      ] },
      { type: "choose", tag: "Discharge", multi: true, q: "Discharge criteria? Select all that apply.", sec: "manage", options: [
        { t: "No fever for 48 hours", ok: true, why: "Discharge criterion." },
        { t: "Eating and active", ok: true, why: "Discharge criterion." },
        { t: "Rising platelets", ok: true, why: "Discharge criterion." },
        { t: "Stable haematocrit without IV fluids", ok: true, why: "Discharge criterion." },
        { t: "Platelets back to normal", ok: false, why: "Rising platelets are enough." }
      ] }
    ],
    debrief: `<ul><li><b>Danger window:</b> days 3–7 as the fever falls.</li>
      <li><b>Shock in children:</b> fast pulse, pulse pressure 20 or less, cold hands, refill over 2 s — often with normal systolic BP.</li>
      <li><b>Compensated shock:</b> 10–20 mL/kg over 1 h, then 10 → 7 → 5 → 3 mL/kg/h; stop within 24–48 h. Haematocrit rising → bolus; falling → blood.</li>
      <li><b>Paracetamol only;</b> no ibuprofen, aspirin, IM injections or steroids. Platelets for bleeding only.</li>
      <li><b>Recovery:</b> stop fluids; overload → furosemide 1 mg/kg if BP stable.</li></ul>`
  });

  /* ===================== 40. Febrile UTI in an infant ===================== */
  add({
    id: "uti-infant", chapter: "uti-child", chapterTitle: "Urinary Tract Infection — Children & Neonates",
    title: "Fever without a focus", teaser: "A 9-month-old has had high fever for two days. Ears, throat and chest are normal.", specialty: "Paediatrics", hue: 55, level: 1, diff: 2, band: 2,
    badge: "Clean Catch", diagnosis: "Febrile UTI (presumed pyelonephritis) in an infant",
    patient: "Girl, 9 months, 8 kg", setting: "District hospital, Wangdue",
    vitals: { Temp: "39.4 °C", Pulse: "150", Weight: "8 kg" }, start: 85, target: 50,
    intro: "<p>A 9-month-old girl has had <b>fever of 39.4 °C for two days</b>, vomited twice, and is irritable. No cough, rash or diarrhoea.</p>",
    stages: [
      { type: "history", q: "Ask her mother.", items: [
        { t: "Cough, runny nose, rash, diarrhoea?", a: "None.", k: "key", why: "Fever without focus: look at the urine.", sec: "presentation" },
        { t: "Feeding and wet nappies?", a: "Feeding a little less; nappies wet.", k: "key", why: "Able to take oral medicine?", sec: "manage" },
        { t: "Smelly urine?", a: "Yes, strong-smelling.", k: "ok", why: "Supports UTI.", sec: "presentation" },
        { t: "Travel to the south? Mosquito bites?", a: "No.", k: "ok", why: "Malaria, dengue, scrub typhus.", sec: "ddx" },
        { t: "Previous UTIs, kidney problems on antenatal scans?", a: "None.", k: "ok", why: "Recurrence and anomalies.", sec: "overview" },
        { t: "Teething?", a: "Yes, a tooth is coming.", k: "low", why: "Fever is often wrongly blamed on teething." }
      ] },
      { type: "exam", q: "Examine her.", items: [
        { t: "General look, perfusion", a: "<b>Alert, drinking, well perfused.</b>", k: "key", why: "Not toxic: can be treated orally.", sec: "presentation" },
        { t: "Ears, throat, chest", a: "Normal.", k: "key", why: "No other focus.", sec: "presentation" },
        { t: "Fontanelle and neck", a: "Normal.", k: "ok", why: "Meningitis.", sec: "ddx" },
        { t: "Abdomen, bladder, kidneys", a: "No masses; bladder not palpable.", k: "ok", why: "A palpable bladder or kidney suggests obstruction.", sec: "presentation" },
        { t: "Genitals and spine", a: "Normal.", k: "ok", why: "Labial adhesions, spina bifida.", sec: "overview" },
        { t: "Hips", a: "Normal.", k: "low", why: "Not relevant." }
      ] },
      { type: "choose", tag: "Sample", q: "How do you get the urine?", sec: "invest", options: [
        { t: "Clean catch, or a catheter sample if clean catch fails", ok: true, why: "Clean catch is first choice at all ages." },
        { t: "A urine bag", ok: false, harm: 10, why: "A positive bag result cannot diagnose UTI." },
        { t: "Squeeze a wet nappy", ok: false, harm: 10, why: "Not a valid sample." },
        { t: "No sample: just treat", ok: false, harm: 15, why: "Culture before antibiotics." }
      ] },
      { type: "tests", q: "Choose your tests.", items: [
        { t: "Urine microscopy", tier: 1, tat: 30, a: "<b>White cells and bacteria seen.</b>", k: "key", why: "Bacteria on microscopy is the most useful quick test in infants.", sec: "invest" },
        { t: "Urine culture before antibiotics", tier: 2, tat: 2880, a: "E. coli, 10⁵ CFU/mL; resistant to amoxicillin, sensitive to cefixime.", k: "key", why: "Confirms UTI; guides antibiotics.", sec: "invest" },
        { t: "Dipstick", tier: 1, tat: 3, a: "Leucocytes and nitrite positive.", k: "ok", why: "Reliable over 3 years; under 3 years microscopy and culture are needed.", sec: "invest" },
        { t: "CBC, CRP, creatinine", tier: 2, tat: 60, a: "CRP 64; creatinine normal.", k: "ok", why: "Febrile infants.", sec: "invest" },
        { t: "Kidney ultrasound", tier: 2, tat: 1440, a: "Normal kidneys.", k: "ok", why: "This guide: febrile and under 2 years, where available.", sec: "staging" },
        { t: "MCUG today", tier: 3, tat: 10080, a: "—", k: "low", why: "Only for selected children; not for a typical first UTI." }
      ] },
      { type: "choose", tag: "Diagnosis", q: "What is it?", sec: "overview", options: [
        { t: "Febrile UTI, treated as pyelonephritis", ok: true, why: "In infants any febrile UTI is treated as pyelonephritis." },
        { t: "Simple cystitis", ok: false, why: "Fever in an infant = upper tract." },
        { t: "Teething fever", ok: false, harm: 15, why: "Blamed on teething: a classic pitfall." },
        { t: "Viral illness: no antibiotic", ok: false, harm: 20, why: "Urine shows infection." }
      ] },
      { type: "choose", tag: "Treatment", q: "She is 9 months, alert and drinking. She weighs 8 kg. What treatment?", sec: "manage", heal: 15, options: [
        { t: "Oral cefixime 8 mg/kg (64 mg) once daily for 7–10 days, paracetamol, review in 48 hours", ok: true, why: "Well, drinking, able to take oral medicine." },
        { t: "Amoxicillin 15 mg/kg three times daily without culture", ok: false, harm: 10, why: "High amoxicillin resistance locally; use the STG drug only when culture shows sensitivity." },
        { t: "Admit for IV ampicillin and gentamicin", ok: false, why: "That is for under 3 months or sick children; oral and IV give equal outcomes in children who can take oral medicine." },
        { t: "Nitrofurantoin", ok: false, harm: 10, why: "Cystitis only, not febrile UTI." }
      ] },
      { type: "choose", tag: "Pathophysiology", q: "Why do we care so much about febrile UTIs in young children?", sec: "patho", options: [
        { t: "Infected urine reaching a growing kidney can scar it, especially with delayed treatment or repeated infections", ok: true, why: "Later hypertension and proteinuria." },
        { t: "UTIs spread to the lungs", ok: false, why: "No." },
        { t: "All children with a UTI need surgery", ok: false, why: "No." },
        { t: "They do not matter", ok: false, harm: 10, why: "Scarring risk." }
      ] },
      { type: "choose", tag: "48 hours", scene: "<p><b>48 hours later</b> she still has fever of 39 °C.</p>", q: "What now?", sec: "manage", options: [
        { t: "Admit, check the culture, and ultrasound for obstruction or abscess", ok: true, why: "No improvement after 48 hours is an admission sign and makes it an atypical UTI." },
        { t: "Carry on and review in a week", ok: false, harm: 20, why: "Abscess or obstruction may be present." },
        { t: "Add a second oral antibiotic at home", ok: false, harm: 10, why: "Admit and investigate." },
        { t: "Stop antibiotics: it is viral", ok: false, harm: 20, why: "No." }
      ] },
      { type: "choose", tag: "Young infant", scene: "<p><b>A different baby</b>: 6 weeks old, fever 38.5 °C, poor feeding. Catheter urine shows pyuria.</p>", q: "What is right?", sec: "manage", options: [
        { t: "Admit; IV ampicillin + gentamicin (or cefotaxime); blood and urine cultures; consider lumbar puncture if unwell", ok: true, why: "Under 3 months: admit." },
        { t: "Oral cefixime at home", ok: false, harm: 25, why: "Cefixime is for 3 months and over." },
        { t: "Ceftriaxone with calcium-containing fluids", ok: false, harm: 25, why: "Never with calcium." },
        { t: "Watch and wait", ok: false, harm: 30, why: "Admit." }
      ] },
      { type: "choose", tag: "Recurrence", img: IMG.vur, scene: "<p><b>A 6-year-old</b> has had 3 UTIs in a year. She holds her urine at school and has hard stools.</p>", q: "What is most important?", sec: "manage", options: [
        { t: "Treat bladder and bowel dysfunction (constipation, timed voiding every 2–3 hours, fluids) and refer for imaging", ok: true, why: "The commonest treatable cause of recurrence; STG refers 3 or more at any time." },
        { t: "Lifelong antibiotics for all", ok: false, why: "Prophylaxis is a paediatrician decision for selected children." },
        { t: "Reduce her fluids to stop wetting", ok: false, harm: 10, why: "Good fluid intake." },
        { t: "Nothing: UTIs are normal in girls", ok: false, why: "Recurrence needs action." }
      ] },
      { type: "choose", tag: "Boys", q: "Which feature in a baby boy with UTI suggests an obstructive anomaly such as posterior urethral valves?", sec: "overview", options: [
        { t: "Poor urinary stream or a palpable bladder", ok: true, why: "Image during the illness and refer." },
        { t: "Fever", ok: false, why: "Not specific." },
        { t: "E. coli in culture", ok: false, why: "Non-E. coli suggests atypical UTI." },
        { t: "Being breastfed", ok: false, why: "No." }
      ] }
    ],
    debrief: `<ul><li><b>Fever without focus in an infant:</b> check the urine. Clean catch or catheter; a bag cannot confirm UTI.</li>
      <li><b>Under 3 years:</b> microscopy and culture (dipstick unreliable).</li>
      <li><b>Under 3 months:</b> admit, IV ampicillin + gentamicin (or cefotaxime).</li>
      <li><b>3 months and over, well:</b> oral cefixime 8 mg/kg daily 7–10 days; IV ceftriaxone if vomiting or unwell. Review at 48 h.</li>
      <li><b>Imaging</b> by age and type; recurrent UTI → treat bladder and bowel dysfunction, refer.</li></ul>`
  });
})();
