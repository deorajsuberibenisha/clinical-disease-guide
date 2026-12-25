/* Clinical Quest cases, set 90 (17 Dec 2026, session f75a768b): District MO cases (band 3) —
   post-thyroidectomy hypocalcaemia, thyrotoxic periodic paralysis, methanol acid–base, CKD electrolytes, lithium polyuria.
   Every finding, threshold and dose is taken from the named chapter (js/pages/<chapter>.js) and its references. */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;

  /* ===================== 1. Hypocalcaemia after thyroidectomy ===================== */
  add({
    id: "hypocalcaemia-day2-thyroidectomy", chapter: "calcium-adult", chapterTitle: "Hypocalcaemia & Hypercalcaemia",
    title: "Tingling fingers after the neck operation", teaser: "Two days after total thyroidectomy, a 40-year-old woman has tingling lips and her hand cramps into a claw. Correct the calcium for albumin, then give the right number of millilitres.", specialty: "Endocrinology", hue: 45, level: 3, diff: 3, band: 3,
    badge: "Correct for Albumin", diagnosis: "Post-surgical hypoparathyroidism with symptomatic hypocalcaemia",
    patient: "Woman, 40", setting: "District hospital surgical ward, Gelephu",
    vitals: { HR: "96", BP: "122/78", RR: "18", SpO2: "98%" }, start: 50, target: 145,
    objectives: [
      { t: "Correct calcium for albumin", stages: [3] },
      { t: "Give IV calcium safely", stages: [4] },
      { t: "Magnesium and long-term plan", stages: [5, 6] }
    ],
    pitfalls: [
      { id: "dose-error", t: "Calcium gluconate volume errors." },
      { id: "mg", t: "Forgetting magnesium." }
    ],
    intro: "<p>A 40-year-old, <b>2 days after total thyroidectomy</b>, has <b>tingling around her lips and fingers</b>; her hand has just gone into <b>carpopedal spasm</b>.</p>",
    stages: [
      { type: "history", q: "Ask.", items: [
        { t: "Operation", a: "<b>Total thyroidectomy 2 days ago.</b>", k: "key", why: "Post-thyroidectomy hypoparathyroidism is a classic cause of low calcium.", sec: "overview" },
        { t: "Wheeze, stridor, fits", a: "None.", k: "ok", why: "Laryngospasm and seizures mark severe hypocalcaemia.", sec: "presentation" },
        { t: "Alcohol, PPIs, diarrhoea", a: "Takes omeprazole.", k: "ok", why: "PPIs can lower magnesium, which blocks calcium correction.", sec: "overview" }
      ] },
      { type: "exam", q: "Examine.", items: [
        { t: "Trousseau and Chvostek", a: "<b>Both positive.</b>", k: "key", why: "Signs of neuromuscular excitability from low calcium.", sec: "presentation" },
        { t: "Neck wound and airway", a: "Clean; no stridor.", k: "ok", why: "Check the airway after neck surgery.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Calcium and albumin", tier: 2, tat: 60, a: "<b>Ca 1.60 mmol/L; albumin 32 g/L.</b>", k: "key", why: "Correct the calcium for albumin before deciding.", sec: "glance" },
        { t: "ECG", tier: 1, tat: 10, a: "<b>Long QT.</b>", k: "key", why: "Low calcium prolongs QT; IV calcium needs ECG monitoring.", sec: "presentation" },
        { t: "Magnesium, phosphate", tier: 2, tat: 60, a: "Mg 0.5 mmol/L (low).", k: "ok", why: "Low magnesium blocks correction of calcium.", sec: "glance" }
      ] },
      { type: "choose", tag: "Correct", q: "Corrected calcium?", sec: "glance",
        teach: "Corrected Ca = measured Ca + 0.02 × (40 − albumin g/L). Here 1.60 + 0.02 × (40 − 32) = 1.60 + 0.16 = 1.76 mmol/L — truly low.",
        options: [
          { t: "1.76 mmol/L — true symptomatic hypocalcaemia", ok: true, why: "1.60 + 0.02 × 8 = 1.76 mmol/L, confirmed by tetany signs.", ref: "Calcium chapter" },
          { t: "Normal once corrected — pseudo-hypocalcaemia", ok: false, harm: 30, why: "Corrected 1.76 is still low, and she has tetany." },
          { t: "3.20 mmol/L", ok: false, harm: 20, why: "The formula adds 0.02 × 8 = 0.16, not 1.6." },
          { t: "Hyperventilation tetany", ok: false, harm: 25, why: "Hyperventilation tetany has a normal calcium level." }
        ] },
      { type: "choose", tag: "IV calcium", q: "Treatment now?", sec: "manage", heal: 15,
        teach: "Calcium gluconate 10% 10–20 mL IV over 10 min with ECG, then infusion; oral calcium + calcitriol to follow.",
        options: [
          { t: "Calcium gluconate 10% 10 mL IV over 10 min with ECG monitoring, then infusion", ok: true, why: "Chapter dose for symptomatic hypocalcaemia.", ref: "Calcium chapter" },
          { t: "Calcium gluconate 10% 100 mL IV push", ok: false, harm: 40, pit: "dose-error", why: "Tenfold error: the bolus is 10–20 mL over 10 minutes." },
          { t: "Oral calcium only", ok: false, harm: 25, why: "Symptomatic, ECG-changing hypocalcaemia needs IV calcium first." },
          { t: "IV bicarbonate in the same line", ok: false, harm: 30, why: "Alkalosis is itself a cause of low calcium; bicarbonate is wrong here." }
        ] },
      { type: "choose", tag: "Magnesium", q: "Mg 0.5 mmol/L. What now?", sec: "drugs",
        teach: "Low Mg blocks calcium correction — give magnesium sulfate 2 g IV over 20 min (adult).",
        options: [
          { t: "Magnesium sulfate 2 g IV over 20 min", ok: true, why: "Low magnesium blocks correction of calcium.", ref: "Calcium chapter" },
          { t: "Ignore — calcium is the problem", ok: false, harm: 25, pit: "mg", why: "Calcium will not correct while magnesium stays low." },
          { t: "Magnesium sulfate 20 g IV", ok: false, harm: 40, pit: "dose-error", why: "Tenfold error: the adult dose is 2 g over 20 minutes." },
          { t: "Stop omeprazole only", ok: false, harm: 15, why: "Stopping the PPI helps later; magnesium is needed now." }
        ] },
      { type: "choose", tag: "Discharge", q: "Long-term plan?", sec: "drugs",
        teach: "Oral calcium carbonate 1–2 g elemental/day + calcitriol 0.25–1 µg/day for hypoparathyroidism; PTH at JDWNRH.",
        options: [
          { t: "Oral calcium carbonate 1–2 g elemental/day + calcitriol 0.25–1 µg/day; follow calcium", ok: true, why: "Calcitriol is needed because PTH cannot activate vitamin D.", ref: "Calcium chapter" },
          { t: "No follow-up needed", ok: false, harm: 25, why: "Hypoparathyroidism needs monitored replacement." },
          { t: "Calcitriol 10 µg/day", ok: false, harm: 30, pit: "dose-error", why: "Tenfold error: 0.25–1 µg/day." },
          { t: "IV calcium at home", ok: false, harm: 20, why: "Long-term treatment is oral calcium and calcitriol." }
        ] }
    ],
    debrief: `<ul><li><b>Corrected Ca</b> = Ca + 0.02 × (40 − albumin): 1.60 + 0.16 = 1.76.</li>
      <li><b>Symptomatic:</b> calcium gluconate 10% 10–20 mL over 10 min with ECG.</li>
      <li><b>Low Mg blocks correction:</b> MgSO₄ 2 g over 20 min.</li>
      <li><b>Hypoparathyroid:</b> calcium carbonate + calcitriol.</li></ul>`
  });

  /* ===================== 2. Thyrotoxic periodic paralysis ===================== */
  add({
    id: "tpp-woke-after-feast", chapter: "periodic-paralysis", chapterTitle: "Periodic paralysis (hypokalaemic, hyperkalaemic, thyrotoxic)",
    title: "Woke up unable to stand", teaser: "A 26-year-old man woke after a festival meal of rice and ara unable to lift his legs. He is fully alert and breathing well. Potassium is 1.9. Check the thyroid — and keep the glucose drip away.", specialty: "Medicine", hue: 280, level: 3, diff: 3, band: 3,
    badge: "Check the Thyroid", diagnosis: "Thyrotoxic periodic paralysis",
    patient: "Man, 26, 60 kg", setting: "District hospital emergency, Trashigang",
    vitals: { HR: "118", BP: "136/70", RR: "16", SpO2: "98%" }, start: 50, target: 145,
    objectives: [
      { t: "Recognise periodic paralysis", stages: [3] },
      { t: "Give oral potassium safely", stages: [4] },
      { t: "Treat the thyroid and prevent attacks", stages: [5, 6] }
    ],
    pitfalls: [
      { id: "glucose", t: "Glucose or saline drips." },
      { id: "dose-error", t: "Potassium dose errors." }
    ],
    intro: "<p>A <b>26-year-old man</b> woke this morning <b>unable to lift his legs or arms</b>, after a big <b>rice and ara</b> festival meal. He is <b>alert</b>, speaks normally and breathes well.</p>",
    stages: [
      { type: "history", q: "Ask.", items: [
        { t: "Previous attacks, triggers", a: "<b>One milder attack after a feast last month.</b>", k: "key", why: "Recurrent attacks after carbohydrate and alcohol are typical.", sec: "presentation" },
        { t: "Tremor, palpitations, weight loss", a: "<b>Lost 5 kg; hands shake.</b>", k: "key", why: "Thyrotoxic features in a young Asian man suggest TPP.", sec: "presentation" },
        { t: "Diarrhoea, diuretics", a: "None.", k: "ok", why: "These cause secondary hypokalaemia, not periodic paralysis.", sec: "ddx" }
      ] },
      { type: "exam", q: "Examine.", items: [
        { t: "Power and reflexes", a: "<b>Flaccid proximal weakness; reflexes absent; sensation normal.</b>", k: "key", why: "Flaccid weakness with lost reflexes, normal sensation, alert.", sec: "presentation" },
        { t: "Eyes, swallow, breathing", a: "Spared.", k: "ok", why: "Usually spared in periodic paralysis, unlike botulism.", sec: "glance" },
        { t: "Thyroid", a: "Small diffuse goitre; fine tremor.", k: "ok", why: "Supports thyrotoxicosis.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Potassium", tier: 1, tat: 30, a: "<b>K 1.9 mmol/L.</b>", k: "key", why: "Check K during the attack.", sec: "invest" },
        { t: "TSH, free T4", tier: 2, tat: 1440, a: "<b>TSH suppressed; free T4 high.</b>", k: "key", why: "Always check thyroid in periodic paralysis.", sec: "invest" },
        { t: "ECG", tier: 1, tat: 10, a: "U waves; sinus tachycardia.", k: "ok", why: "U waves with low K; long QT suggests Andersen–Tawil.", sec: "invest" }
      ] },
      { type: "choose", tag: "Diagnose", q: "Diagnosis?", sec: "overview",
        teach: "Flaccid limb weakness for hours in an alert patient; low K; thyrotoxic features in a young Asian man = thyrotoxic periodic paralysis. Total body potassium is normal — K has shifted into cells.",
        options: [
          { t: "Thyrotoxic periodic paralysis", ok: true, why: "Low K attack after carbohydrate and alcohol with thyrotoxicosis.", ref: "Periodic paralysis chapter [1]" },
          { t: "Guillain–Barré syndrome", ok: false, harm: 20, why: "GBS is ascending with sensory signs and persists." },
          { t: "Myasthenia gravis", ok: false, harm: 15, why: "Myasthenia is fatigable and usually ocular." },
          { t: "Drunk — sleep it off", ok: false, harm: 35, why: "K 1.9 can cause arrhythmia; this needs treatment." }
        ] },
      { type: "choose", tag: "Potassium", q: "He can swallow. 60 kg. Plan?", sec: "manage", heal: 15,
        teach: "Oral KCl 0.2–0.4 mmol/kg every 30 min : 60 × 0.2–0.4 = 12–24 mmol per dose. In THYROTOXIC paralysis the body's potassium is normal: measure before repeating, stop when strength returns, and stay at or under about 90 mmol in 24 h (rebound high potassium). The 200–250/day limit is for the inherited form. Avoid glucose/saline drips. IV only if unable to swallow, in mannitol, ≤ 20 mmol/h, ECG. TPP: KCl with close K monitoring.",
        options: [
          { t: "Oral KCl 12–24 mmol, measure K before repeating, stop when strength returns (about 90 mmol/24 h at most); no glucose drip", ok: true, why: "0.2–0.4 mmol/kg × 60 kg = 12–24 mmol.", ref: "Periodic paralysis chapter [2]" },
          { t: "IV KCl in 5% dextrose", ok: false, harm: 35, pit: "glucose", why: "Glucose drives potassium into cells and worsens weakness." },
          { t: "Oral KCl 120–240 mmol per dose", ok: false, harm: 40, pit: "dose-error", why: "Tenfold error: 12–24 mmol per dose." },
          { t: "Normal saline 2 L fast", ok: false, harm: 25, pit: "glucose", why: "The chapter says avoid glucose and saline drips." }
        ] },
      { type: "choose", tag: "Thyroid", q: "Once K is normal?", sec: "manage",
        teach: "TPP: propranolol; treat the thyroid (carbimazole). Thyrotoxic features may appear after the paralysis.",
        options: [
          { t: "Propranolol and carbimazole; refer for thyroid care", ok: true, why: "Treating thyrotoxicosis stops the attacks.", ref: "Periodic paralysis chapter [1]" },
          { t: "Discharge with potassium tablets for life", ok: false, harm: 20, why: "Total body K is normal; treat the thyroid." },
          { t: "Acetazolamide only", ok: false, harm: 15, why: "TPP is prevented by treating the thyroid." },
          { t: "No follow-up", ok: false, harm: 25, why: "Untreated thyrotoxicosis will bring more attacks." }
        ] },
      { type: "choose", tag: "Prevent", q: "Advice?", sec: "glance",
        teach: "Avoid carbohydrate/salt loads and alcohol; treat thyrotoxicosis. Rice-heavy meals and alcohol are common local triggers.",
        options: [
          { t: "Avoid big rice meals and alcohol until the thyroid is controlled", ok: true, why: "Carbohydrate and alcohol trigger attacks.", ref: "Periodic paralysis chapter; Bhutan note" },
          { t: "Eat more sweets for energy", ok: false, harm: 20, why: "Carbohydrate loads trigger potassium shifts." },
          { t: "Drink ara to relax", ok: false, harm: 20, why: "Alcohol is a trigger for attacks." },
          { t: "Hard exercise each morning", ok: false, harm: 10, why: "Attacks often follow exercise; rest after exertion." }
        ] }
    ],
    debrief: `<ul><li><b>Alert, flaccid, areflexic, K low</b> = periodic paralysis; check thyroid.</li>
      <li><b>Oral KCl 0.2–0.4 mmol/kg</b> (60 kg → 12–24 mmol), K before each repeat, at most about 90 mmol/24 h: rebound.</li>
      <li><b>No glucose or saline drips.</b></li>
      <li><b>TPP:</b> propranolol + carbimazole.</li></ul>`
  });

  /* ===================== 3. Methanol acid–base ===================== */
  add({
    id: "acidbase-festival-ara-blurred", chapter: "acidbase-adult", chapterTitle: "Acid–Base Disorders & Blood Gas Interpretation",
    title: "Blurred vision after the festival", teaser: "A 30-year-old drank home-brewed spirit at a festival and now has blurred vision and deep, sighing breaths. Read the gas step by step: anion gap, Winter's formula — and think about the rest of the village.", specialty: "Emergency medicine", hue: 260, level: 3, diff: 3, band: 3,
    badge: "Mind the Gap", diagnosis: "High-anion-gap metabolic acidosis from methanol",
    patient: "Man, 30", setting: "District hospital emergency, Mongar",
    vitals: { HR: "112", BP: "108/70", RR: "32 deep", SpO2: "98%" }, start: 45, target: 145,
    objectives: [
      { t: "Calculate anion gap and compensation", stages: [3] },
      { t: "Recognise methanol and act", stages: [4] },
      { t: "Bicarbonate dose and the cluster", stages: [5, 6] }
    ],
    pitfalls: [
      { id: "ag-error", t: "Miscalculating the anion gap." },
      { id: "dose-error", t: "Bicarbonate dose errors." }
    ],
    intro: "<p>A 30-year-old drank <b>home-brewed spirit at a festival</b> yesterday. Now he has <b>blurred vision</b> and <b>deep, rapid breathing</b>.</p>",
    stages: [
      { type: "history", q: "Ask.", items: [
        { t: "Drink source and others ill", a: "<b>Shared bottle; two friends also unwell.</b>", k: "key", why: "Clusters of high-AG acidosis with visual symptoms suggest methanol.", sec: "glance" },
        { t: "Diabetes, aspirin", a: "None.", k: "ok", why: "DKA and salicylate also cause high-AG acidosis.", sec: "overview" }
      ] },
      { type: "exam", q: "Examine.", items: [
        { t: "Breathing pattern", a: "<b>Deep sighing (Kussmaul) breaths.</b>", k: "key", why: "Kussmaul breathing signals metabolic acidosis.", sec: "presentation" },
        { t: "Vision", a: "Blurred; pupils sluggish.", k: "ok", why: "Visual symptoms point to methanol.", sec: "glance" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Blood gas and electrolytes", tier: 2, tat: 15, a: "<b>pH 7.05, HCO₃ 6, PaCO₂ 20, Na 140, Cl 102.</b>", k: "key", why: "Work through pH, primary change, compensation and anion gap.", sec: "invest" },
        { t: "Glucose, ketones, lactate", tier: 1, tat: 10, a: "Glucose normal; ketones negative.", k: "ok", why: "Excludes DKA.", sec: "invest" },
        { t: "Osmolality (osmolar gap)", tier: 3, tat: 120, a: "Raised gap.", k: "ok", why: "An osmolar gap points to toxic alcohols.", sec: "invest" }
      ] },
      { type: "choose", tag: "Read the gas", q: "Anion gap and compensation?", sec: "scenarios",
        teach: "AG = Na − (Cl + HCO₃) = 140 − (102 + 6) = 32 (high). Winter's expected PaCO₂ = 1.5 × 6 + 8 ± 2 = 15–19; measured 20 — just above the range, so a mild additional respiratory acidosis (tiring).",
        options: [
          { t: "AG 32 (high); expected PaCO₂ 15–19, measured 20 — extra mild respiratory acidosis", ok: true, why: "140 − 108 = 32; 1.5 × 6 + 8 = 17 ± 2.", ref: "Acid–base chapter" },
          { t: "AG 12 — normal-gap acidosis", ok: false, harm: 30, pit: "ag-error", why: "140 − (102 + 6) = 32, not 12." },
          { t: "Respiratory alkalosis", ok: false, harm: 25, why: "pH 7.05 is acidaemia, not alkalaemia." },
          { t: "Fully compensated — no problem", ok: false, harm: 30, why: "pH 7.05 is severe acidaemia." }
        ] },
      { type: "choose", tag: "Treat", q: "Management?", sec: "scenarios", heal: 15,
        teach: "Suspect methanol: osmolar gap, ethanol/fomepizole, bicarbonate, haemodialysis, folinic acid. Methanol is a bicarbonate indication.",
        options: [
          { t: "Suspect methanol: ethanol/fomepizole, bicarbonate, folinic acid; urgent referral for haemodialysis", ok: true, why: "Blocks toxic metabolites and removes the poison.", ref: "Acid–base chapter" },
          { t: "IV fluids and observe overnight", ok: false, harm: 35, why: "Methanol toxicity progresses to blindness and death." },
          { t: "Insulin infusion", ok: false, harm: 30, why: "This is not DKA; ketones are negative." },
          { t: "Sedate for the fast breathing", ok: false, harm: 40, why: "His fast breathing is compensation; sedation worsens acidosis." }
        ] },
      { type: "choose", tag: "Bicarbonate", q: "70 kg, base deficit 20. Bicarbonate dose?", sec: "drugs",
        teach: "Dose 0.3 × weight × base deficit = 0.3 × 70 × 20 = 420 mmol total; give half (210 mmol) over 1 h, then recheck.",
        options: [
          { t: "420 mmol total; give half (210 mmol) over 1 h, recheck", ok: true, why: "0.3 × 70 × 20 = 420 mmol.", ref: "Acid–base chapter" },
          { t: "4,200 mmol over 1 h", ok: false, harm: 40, pit: "dose-error", why: "Tenfold error: 0.3 × 70 × 20 = 420 mmol." },
          { t: "All 420 mmol as a push", ok: false, harm: 30, why: "Give half over 1 h, then recheck." },
          { t: "No bicarbonate in methanol", ok: false, harm: 20, why: "Methanol is a listed bicarbonate indication." }
        ] },
      { type: "choose", tag: "Cluster", q: "His two friends?", sec: "glance",
        teach: "Ara methanol contamination should be considered in clusters of severe high-anion-gap acidosis with visual symptoms.",
        options: [
          { t: "Find and test everyone who drank from the bottle; alert public health", ok: true, why: "A cluster means a contaminated source.", ref: "Acid–base chapter: Bhutan note" },
          { t: "Only treat if they come in", ok: false, harm: 25, why: "Others who drank the same bottle need testing now, not later." },
          { t: "Give them more ara to dilute it", ok: false, harm: 20, why: "Untested home spirit may be the source." },
          { t: "No action", ok: false, harm: 25, why: "Others may die without treatment." }
        ] }
    ],
    debrief: `<ul><li><b>AG</b> = Na − (Cl + HCO₃) = 32 (high).</li>
      <li><b>Winter's:</b> 1.5 × HCO₃ + 8 ± 2 → 15–19.</li>
      <li><b>Methanol:</b> ethanol/fomepizole, bicarbonate, folinic acid, dialysis.</li>
      <li><b>Bicarbonate:</b> 0.3 × kg × base deficit; half over 1 h.</li></ul>`
  });

  /* ===================== 4. CKD electrolytes ===================== */
  add({
    id: "ckd-k6-itch-enalapril", chapter: "ckd-electrolytes", chapterTitle: "Electrolyte Problems in Chronic Kidney Disease",
    title: "Itchy, acidotic and on enalapril", teaser: "A 60-year-old with diabetic kidney disease (eGFR 22) comes for routine bloods: potassium 6.0, bicarbonate 16, phosphate 2.1, and he scratches all night. Untangle the drugs, diet and binders.", specialty: "Nephrology", hue: 190, level: 3, diff: 3, band: 3,
    badge: "Drugs, Diet, Binders", diagnosis: "CKD stage 4 with hyperkalaemia, acidosis and hyperphosphataemia",
    patient: "Man, 60", setting: "District hospital NCD clinic, Paro",
    vitals: { HR: "78", BP: "152/88", RR: "16", SpO2: "97%" }, start: 55, target: 145,
    objectives: [
      { t: "Find the drivers of high K", stages: [3] },
      { t: "Treat acidosis and phosphate", stages: [4, 5] },
      { t: "Know when dialysis is needed", stages: [6] }
    ],
    pitfalls: [
      { id: "dose-error", t: "Bicarbonate tablet dose errors." },
      { id: "nsaid", t: "Leaving nephrotoxic drugs." }
    ],
    intro: "<p>A 60-year-old with <b>diabetic CKD (eGFR 22)</b> on <b>enalapril</b> has routine bloods: <b>K 6.0, HCO₃ 16, phosphate 2.1 mmol/L</b>. He has <b>itching</b>.</p>",
    stages: [
      { type: "history", q: "Ask.", items: [
        { t: "Drugs", a: "<b>Enalapril; diclofenac for knee pain.</b>", k: "key", why: "ACE inhibitors and NSAIDs raise potassium.", sec: "manage" },
        { t: "Diet", a: "Lots of bananas and potatoes.", k: "ok", why: "High-K diet contributes.", sec: "overview" },
        { t: "Breathlessness, confusion, chest pain", a: "None.", k: "ok", why: "Pulmonary oedema, encephalopathy or pericarditis suggest dialysis need.", sec: "manage" }
      ] },
      { type: "exam", q: "Examine.", items: [
        { t: "Fluid status", a: "<b>Mild ankle oedema; chest clear.</b>", k: "key", why: "Overload with high intake or heart failure.", sec: "presentation" },
        { t: "Skin", a: "Scratch marks.", k: "ok", why: "Itching is linked to phosphate.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "ECG", tier: 1, tat: 10, a: "<b>No peaked T waves.</b>", k: "key", why: "ECG first with high K.", sec: "scenarios" },
        { t: "Repeat K (non-haemolysed)", tier: 2, tat: 60, a: "6.0 confirmed.", k: "ok", why: "Exclude a haemolysed sample.", sec: "ddx" },
        { t: "Ca, PTH, vitamin D", tier: 3, tat: 2880, a: "Ca 2.1; PTH high.", k: "ok", why: "From stage 3a monitor Ca, PO₄, PTH, vitamin D.", sec: "glance" }
      ] },
      { type: "choose", tag: "Potassium", q: "K 6.0, ECG normal. First step?", sec: "manage",
        teach: "High K in CKD is often drug- or diet-driven: review ACEi/ARB, NSAIDs, co-trimoxazole and diet. Emergencies follow the Potassium page.",
        options: [
          { t: "Stop diclofenac, review enalapril, low-K diet advice, recheck K", ok: true, why: "Removes the drivers of hyperkalaemia.", ref: "CKD electrolytes chapter [1]" },
          { t: "Continue all drugs and recheck in 3 months", ok: false, harm: 30, pit: "nsaid", why: "NSAIDs and ACE inhibitors keep pushing potassium up." },
          { t: "Emergency dialysis now", ok: false, harm: 20, why: "K 6.0 with a normal ECG is controllable medically first." },
          { t: "Add spironolactone for BP", ok: false, harm: 30, why: "A potassium-sparing diuretic will raise K further." }
        ] },
      { type: "choose", tag: "Acidosis", q: "HCO₃ 16. Treatment?", sec: "manage", heal: 15,
        teach: "Sodium bicarbonate 1–2 g orally twice daily, titrated to HCO₃ > 18, unless sodium overload; or more fruit and vegetables. Acidosis causes muscle wasting, bone loss and faster CKD progression.",
        options: [
          { t: "Sodium bicarbonate 1 g orally twice daily, aim HCO₃ > 18; watch the oedema", ok: true, why: "Slows bone loss and CKD progression.", ref: "CKD electrolytes chapter [1]" },
          { t: "Sodium bicarbonate 10 g twice daily", ok: false, harm: 35, pit: "dose-error", why: "Tenfold error: 1–2 g twice daily." },
          { t: "Leave acidosis untreated", ok: false, harm: 20, why: "Acidosis speeds CKD and bone damage." },
          { t: "IV bicarbonate infusion", ok: false, harm: 20, why: "Chronic CKD acidosis is treated orally." }
        ] },
      { type: "choose", tag: "Phosphate", q: "Phosphate 2.1 and itch?", sec: "manage",
        teach: "Dietary phosphate 0.8–1 g/day; binders: calcium acetate/carbonate or sevelamer; keep total calcium ≤ 2000 mg/day. STG: calcium and vitamin D in CKD.",
        options: [
          { t: "Phosphate diet 0.8–1 g/day + calcium carbonate binder with meals (total Ca ≤ 2000 mg/day)", ok: true, why: "Lowers phosphate, which drives itch and vascular risk.", ref: "CKD electrolytes chapter [1][2]" },
          { t: "Antihistamine only", ok: false, harm: 15, why: "The itch is phosphate-driven; lower phosphate." },
          { t: "Unlimited calcium supplements", ok: false, harm: 20, why: "Keep total calcium ≤ 2000 mg/day." },
          { t: "Ignore phosphate", ok: false, harm: 20, why: "High phosphate is linked to cardiovascular risk." }
        ] },
      { type: "choose", tag: "Dialysis", q: "When does he need dialysis?", sec: "manage",
        teach: "Dialysis when hyperkalaemia, acidosis, fluid overload/pulmonary oedema or uraemic complications (pericarditis, encephalopathy) cannot be controlled medically. STG: refer to a specialist centre to assess.",
        options: [
          { t: "When K, acidosis, overload or uraemic complications can't be controlled; refer now for planning", ok: true, why: "Planned access is safer than emergency dialysis.", ref: "CKD electrolytes chapter [1][2]" },
          { t: "Only when eGFR reaches 0", ok: false, harm: 20, why: "Dialysis is decided by complications, not a number alone." },
          { t: "Never — he is diabetic", ok: false, harm: 25, why: "Diabetics receive dialysis when needed." },
          { t: "Today, for K 6.0", ok: false, harm: 15, why: "Medical measures come first with a normal ECG." }
        ] }
    ],
    debrief: `<ul><li><b>High K in CKD:</b> drugs (ACEi, NSAIDs) and diet first.</li>
      <li><b>Acidosis:</b> sodium bicarbonate 1–2 g BD to HCO₃ > 18.</li>
      <li><b>Phosphate:</b> diet 0.8–1 g/day + binder; total Ca ≤ 2 g/day.</li>
      <li><b>Dialysis</b> when K, acid, fluid or uraemia can't be controlled.</li></ul>`
  });

  /* ===================== 5. Polyuria on lithium ===================== */
  add({
    id: "polyuria-lithium-five-litres", chapter: "polyuria-thirst", chapterTitle: "Polyuria and excessive thirst in adults",
    title: "Five litres a day", teaser: "A 45-year-old on lithium for bipolar disorder is drinking from the tap at night and passing huge volumes. Glucose is normal. Separate polyuria from frequency, then find the cause.", specialty: "Medicine", hue: 200, level: 3, diff: 2, band: 3,
    badge: "Measure It First", diagnosis: "Lithium-induced nephrogenic diabetes insipidus",
    patient: "Woman, 45", setting: "District hospital OPD, Tsirang",
    vitals: { HR: "84", BP: "118/74", T: "36.7 °C", RR: "16" }, start: 60, target: 145,
    objectives: [
      { t: "Confirm true polyuria", stages: [3] },
      { t: "Find the cause", stages: [4] },
      { t: "Manage safely", stages: [5, 6] }
    ],
    pitfalls: [
      { id: "water-dep", t: "Unsupervised water deprivation." },
      { id: "stop-lithium", t: "Stopping lithium without the psychiatrist." }
    ],
    intro: "<p>A 45-year-old on <b>lithium for bipolar disorder</b> for 8 years is <b>always thirsty</b>, <b>drinks from the tap at night</b>, and passes <b>large volumes</b> of urine.</p>",
    stages: [
      { type: "history", q: "Ask.", items: [
        { t: "Measured volume", a: "<b>About 5 L/day; large pale voids.</b>", k: "key", why: "Polyuria is > 3 L/day with large voids, not frequency.", sec: "ddx" },
        { t: "Drugs", a: "<b>Lithium 8 years.</b>", k: "key", why: "Lithium causes nephrogenic DI.", sec: "overview" },
        { t: "Head injury, weight loss, cough", a: "None.", k: "ok", why: "Red flags for other causes.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine.", items: [
        { t: "Hydration", a: "Mildly dry.", k: "ok", why: "Large losses can dehydrate.", sec: "presentation" },
        { t: "Tremor, confusion", a: "<b>None.</b>", k: "key", why: "Signs of lithium toxicity would change urgency.", sec: "populations" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Glucose", tier: 1, tat: 5, a: "<b>Normal.</b>", k: "key", why: "Glucose first — diabetes is the commonest cause.", sec: "glance" },
        { t: "Ca, K, Na, creatinine", tier: 2, tat: 60, a: "Ca, K normal; Na 146; creatinine mildly raised.", k: "ok", why: "High Ca and low K also cause nephrogenic DI.", sec: "glance" },
        { t: "Urine osmolality", tier: 2, tat: 120, a: "Low, but not < 100.", k: "ok", why: "Urine osm < 100 suggests primary polydipsia.", sec: "invest" }
      ] },
      { type: "choose", tag: "Confirm", q: "First, is this polyuria?", sec: "ddx",
        teach: "Polyuria = urine > 3 L/day with large voids. Frequency = normal total volume, small voids (UTI, overactive bladder, prostate, pregnancy).",
        options: [
          { t: "Yes — 5 L/day with large voids is polyuria", ok: true, why: "Volume over 3 L/day defines polyuria.", ref: "Merck" },
          { t: "Frequency — treat UTI", ok: false, harm: 20, why: "Large voids and 5 L/day are polyuria, not frequency." },
          { t: "Overactive bladder", ok: false, harm: 15, why: "Overactive bladder gives small, frequent voids." },
          { t: "Normal for her age", ok: false, harm: 20, why: "5 L/day is above the 3 L polyuria threshold at any age." }
        ] },
      { type: "choose", tag: "Cause", q: "Most likely cause?", sec: "overview",
        teach: "Commonest: diabetes, diuretics. Otherwise primary polydipsia, AVP deficiency (cranial DI) or AVP resistance (nephrogenic DI — lithium, hypercalcaemia, hypokalaemia).",
        options: [
          { t: "Lithium-induced nephrogenic DI (AVP resistance)", ok: true, why: "Long-term lithium with normal glucose, Ca and K.", ref: "Merck" },
          { t: "Cranial DI", ok: false, harm: 15, why: "No head injury or pituitary disease." },
          { t: "Diabetes mellitus", ok: false, harm: 15, why: "Glucose is normal, so diabetes mellitus is excluded." },
          { t: "Primary polydipsia", ok: false, harm: 15, why: "Na is high-normal and urine osm is not < 100." }
        ] },
      { type: "choose", tag: "Manage", q: "Plan?", sec: "manage", heal: 15,
        teach: "Nephrogenic DI: stop the offending drug if possible; thiazide, low-salt diet (specialist). On lithium: monitor renal function, urine volume. Water deprivation testing only at JDWNRH/RRH, supervised.",
        options: [
          { t: "Discuss with psychiatrist about lithium; check lithium level and renal function; specialist for thiazide/low salt", ok: true, why: "Balances mood control against kidney harm.", ref: "Polyuria chapter; bipolar-adult" },
          { t: "Water deprivation test overnight at home", ok: false, harm: 35, pit: "water-dep", why: "Only under close supervision at a referral hospital." },
          { t: "Stop lithium today yourself", ok: false, harm: 25, pit: "stop-lithium", why: "Lithium decisions are made with the psychiatrist, not alone." },
          { t: "Restrict her water to 1 L/day", ok: false, harm: 35, why: "She cannot concentrate urine; restriction risks dangerous dehydration." }
        ] },
      { type: "choose", tag: "Desmopressin", scene: "<p>Another patient has <b>cranial DI</b> after pituitary surgery and starts desmopressin.</p>", q: "What to watch?", sec: "drugs",
        teach: "Cranial DI: desmopressin (NEML) — specialist; risk of hyponatraemia; check sodium.",
        options: [
          { t: "Sodium — risk of hyponatraemia; drink only to thirst", ok: true, why: "Desmopressin retains water.", ref: "Polyuria chapter" },
          { t: "Potassium only", ok: false, harm: 15, why: "Sodium is the key risk with desmopressin." },
          { t: "Encourage 5 L water a day", ok: false, harm: 30, why: "Water excess on desmopressin causes hyponatraemia." },
          { t: "Nothing to monitor", ok: false, harm: 20, why: "The chapter says check sodium on desmopressin." }
        ] }
    ],
    debrief: `<ul><li><b>Polyuria</b> > 3 L/day with large voids; not frequency.</li>
      <li><b>Glucose first,</b> then Ca, K, Na; review drugs (lithium).</li>
      <li><b>Water deprivation</b> only supervised at a referral hospital.</li>
      <li><b>Desmopressin:</b> watch sodium.</li></ul>`
  });
})();
