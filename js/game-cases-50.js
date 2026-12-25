/* Clinical Quest cases, set 50 (17 Dec 2026): referral hospital cases (band 4) —
   hyperkalaemia with ECG change, severe hyponatraemia, SVT and broad-complex tachycardia,
   ARDS ventilation, DVT in pregnancy.
   Every finding, threshold and dose is taken from the named chapter (js/pages/<chapter>.js) and its references. */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;

  /* ===================== 1. Hyperkalaemia ===================== */
  add({
    id: "hyperk-ckd-gelephu", chapter: "potassium-adult", chapterTitle: "Hypokalaemia & Hyperkalaemia",
    title: "Wide QRS, weak legs", teaser: "A man with CKD on enalapril and diclofenac feels weak. Potassium 7.2, peaked T waves, and the QRS is widening. The ECG — not the number — sets the clock.", specialty: "Nephrology", hue: 60, level: 4, diff: 4, band: 4,
    badge: "Protect, Shift, Remove", diagnosis: "Life-threatening hyperkalaemia (drug-induced, CKD)",
    patient: "Man, 58 years", setting: "Regional referral hospital, Gelephu",
    vitals: { Pulse: "52", BP: "132/80", RR: "18", SpO2: "97%" }, start: 40, target: 36,
    objectives: [
      { t: "Judge urgency from the ECG", stages: [3] },
      { t: "Protect, shift and remove", stages: [4] },
      { t: "Find causes and treat low potassium safely", stages: [5, 7] }
    ],
    pitfalls: [
      { id: "dose-error", t: "Dose errors." },
      { id: "no-calcium", t: "Shifting potassium without protecting the heart." },
      { id: "fast-kcl", t: "Fast IV potassium." }
    ],
    intro: "<p>A 58-year-old with <b>CKD</b> on <b>enalapril</b> and recently <b>diclofenac</b> for knee pain feels weak and dizzy.</p>",
    stages: [
      { type: "history", q: "Ask.", items: [
        { t: "Medicines", a: "<b>Enalapril, diclofenac, spironolactone.</b>", k: "key", why: "Three potassium-raising drugs.", sec: "glance" },
        { t: "Urine output", a: "Passing urine.", k: "ok", why: "Dialysis need.", sec: "manage" },
        { t: "Palpitations, weakness", a: "Weak legs.", k: "ok", why: "Hyperkalaemia symptom.", sec: "glance" }
      ] },
      { type: "exam", q: "Examine.", items: [
        { t: "Pulse", a: "<b>52, regular.</b>", k: "key", why: "Bradycardia from hyperkalaemia.", sec: "glance" },
        { t: "Fluid status", a: "Euvolaemic.", k: "ok", why: "Fluids.", sec: "manage" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "ECG", tier: 1, tat: 5, a: "<b>Peaked T waves, wide QRS.</b>", k: "key", why: "ECG change = emergency.", sec: "glance" },
        { t: "Potassium (repeat, unhaemolysed)", tier: 2, tat: 20, a: "<b>7.2 mmol/L.</b>", k: "key", why: "Exclude pseudo-hyperkalaemia.", sec: "glance" },
        { t: "Creatinine, gas", tier: 2, tat: 30, a: "Creatinine 310; pH 7.30.", k: "ok", why: "Kidney function; acidosis.", sec: "manage" }
      ] },
      { type: "choose", tag: "Urgency", q: "K 7.2 with peaked T and wide QRS.", sec: "glance",
        teach: "Treat K ≥ 6.5 or any ECG change as an emergency. A normal ECG does not make a high potassium safe.",
        options: [
          { t: "Life-threatening hyperkalaemia — treat now", ok: true, why: "ECG changes mean imminent arrhythmia.", ref: "UK Kidney Association; chapter" },
          { t: "Repeat potassium tomorrow", ok: false, harm: 30, why: "Wide QRS can progress to arrest." },
          { t: "Stop enalapril only", ok: false, harm: 20, why: "Needs emergency treatment as well." },
          { t: "Probably haemolysed sample", ok: false, harm: 25, why: "ECG confirms real hyperkalaemia." }
        ] },
      { type: "choose", tag: "Treat", q: "Orders?", sec: "manage", heal: 15,
        teach: "Calcium gluconate 10% 30 mL IV over 10 min (repeat if ECG persists); insulin 10 units (0.25 mL of 40 units/mL) + 25 g glucose IV (glucose checks for 6 h; if glucose was under 7 before insulin, 10% glucose 50 mL/h for 5 h); salbutamol 10–20 mg neb as an add-on; bicarbonate only if acidotic; dialysis if refractory; calcium polystyrene 15 g QDS is slow. Repeat K at 1, 2, 4, 6, 24 h.",
        options: [
          { t: "Calcium gluconate 10% 30 mL over 10 min, insulin 10 units + 25 g glucose, salbutamol 10 mg neb, stop the drugs", ok: true, why: "Protects the heart, then shifts potassium.", ref: "Chapter" },
          { t: "Insulin 100 units", ok: false, harm: 35, pit: "dose-error", why: "A tenfold error — 10 units." },
          { t: "Insulin and glucose without calcium", ok: false, harm: 20, pit: "no-calcium", why: "Protect the myocardium first." },
          { t: "Calcium polystyrene alone", ok: false, harm: 20, why: "Too slow for ECG changes." }
        ] },
      { type: "choose", tag: "Why?", q: "Why give calcium if it doesn't lower potassium?", sec: "patho",
        teach: "Calcium stabilises the cardiac membrane (restores threshold) within minutes; insulin and salbutamol shift K into cells; resins/dialysis remove it.",
        options: [
          { t: "Calcium stabilises heart cell membranes within minutes while other drugs work", ok: true, why: "Explains the order: protect, shift, remove.", ref: "Chapter" },
          { t: "It lowers potassium", ok: false, why: "It doesn't change the level." },
          { t: "It treats kidney failure", ok: false, why: "Calcium works by membrane stabilisation." },
          { t: "It's optional", ok: false, harm: 10, why: "Essential with ECG change." }
        ] },
      { type: "choose", tag: "Cause", q: "Long term?", sec: "manage",
        teach: "Causes: AKI/CKD; ACE inhibitors, ARBs, spironolactone, NSAIDs, trimethoprim; rhabdomyolysis, snakebite, haemolysis, tumour lysis; DKA, adrenal insufficiency.",
        options: [
          { t: "Stop diclofenac and spironolactone, review enalapril, low-potassium diet, recheck kidney function", ok: true, why: "This removes the triggers.", ref: "Chapter" },
          { t: "Add trimethoprim", ok: false, harm: 15, why: "Trimethoprim raises potassium." },
          { t: "Restart all drugs at discharge", ok: false, harm: 20, why: "Restarting them invites recurrence." },
          { t: "Potassium supplements", ok: false, harm: 25, why: "Extra potassium is obviously harmful." }
        ] },
      { type: "choose", tag: "Low K", scene: "<p><b>Another patient</b> after diarrhoea: K 2.2, weak, U waves on ECG.</p>", q: "Replace how?", sec: "manage",
        teach: "Severe (< 2.5, ECG change, paralysis): IV KCl by pump ≤ 10 mmol/h peripherally; correct magnesium; treat cause. Mild: oral KCl 24 mmol (3 tablets) 2–3 times daily.",
        options: [
          { t: "IV KCl by pump at no more than 10 mmol/h peripherally, check and correct magnesium, cardiac monitoring", ok: true, why: "Safe rate with magnesium correction.", ref: "Chapter" },
          { t: "KCl 20 mmol IV push", ok: false, harm: 35, pit: "fast-kcl", why: "Bolus potassium can cause cardiac arrest." },
          { t: "100 mmol/h", ok: false, harm: 35, pit: "fast-kcl", why: "A tenfold error — ≤ 10 mmol/h." },
          { t: "Ignore magnesium", ok: false, harm: 15, why: "Low Mg stops K correcting." }
        ] }
    ],
    debrief: `<ul><li><b>Emergency:</b> K ≥ 6.5 (even with a normal ECG) or any ECG change.</li>
      <li><b>Protect:</b> calcium gluconate 10% 30 mL over 10 min. <b>Shift:</b> insulin 10 units + 25 g glucose, salbutamol 10–20 mg. <b>Remove:</b> resin, dialysis.</li>
      <li><b>Stop</b> ACE-i/ARB/spironolactone/NSAIDs/trimethoprim.</li>
      <li><b>Low K:</b> IV ≤ 10 mmol/h peripherally; correct magnesium.</li></ul>`
  });

  /* ===================== 2. Severe hyponatraemia ===================== */
  add({
    id: "hypona-thiazide-punakha", chapter: "sodium-adult", chapterTitle: "Hyponatraemia & Hypernatraemia",
    title: "Confused on a water tablet", teaser: "A 72-year-old on hydrochlorothiazide is confused and vomiting. Sodium 114. Raise it fast enough to save her brain — but not so fast that you damage it.", specialty: "Medicine", hue: 190, level: 4, diff: 4, band: 4,
    badge: "Five Up, Then Slow", diagnosis: "Severe symptomatic hyponatraemia (thiazide)",
    patient: "Woman, 72 years, 50 kg", setting: "Regional referral hospital",
    vitals: { Pulse: "88", BP: "128/76", GCS: "13", RR: "18" }, start: 45, target: 37,
    objectives: [
      { t: "Recognise severe symptomatic hyponatraemia", stages: [3] },
      { t: "Hypertonic saline bolus", stages: [4] },
      { t: "Limit correction and fix overcorrection", stages: [5, 7] }
    ],
    pitfalls: [
      { id: "dose-error", t: "Hypertonic saline dose errors." },
      { id: "fast-correct", t: "Raising sodium too fast." },
      { id: "keep-thiazide", t: "Continuing the thiazide." }
    ],
    intro: "<p>A 72-year-old (50 kg) on <b>hydrochlorothiazide</b> is <b>confused and vomiting</b>. She drinks a lot of tea and eats little.</p>",
    stages: [
      { type: "history", q: "Ask.", items: [
        { t: "Medicines", a: "<b>Hydrochlorothiazide 25 mg for 2 years.</b>", k: "key", why: "Common cause.", sec: "overview" },
        { t: "Intake", a: "Lots of tea, little food.", k: "ok", why: "Low solute.", sec: "overview" },
        { t: "Seizure, drowsiness", a: "Drowsy; no seizure.", k: "key", why: "Severe symptoms.", sec: "manage" }
      ] },
      { type: "exam", q: "Examine.", items: [
        { t: "Volume status", a: "<b>Euvolaemic.</b>", k: "key", why: "Guides cause.", sec: "overview" },
        { t: "Neuro", a: "Confused; no focal signs.", k: "ok", why: "Encephalopathy.", sec: "glance" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Sodium", tier: 2, tat: 20, a: "<b>114 mmol/L.</b>", k: "key", why: "Severe.", sec: "glance" },
        { t: "Urine Na, osmolality", tier: 2, tat: 60, a: "Urine Na 52; serum osm 240.", k: "ok", why: "Renal loss / thiazide.", sec: "overview" },
        { t: "Glucose", tier: 1, tat: 2, a: "6.1 mmol/L.", k: "ok", why: "Pseudohyponatraemia.", sec: "glance" }
      ] },
      { type: "choose", tag: "Severity", q: "Na 114, confused, vomiting.", sec: "glance",
        teach: "Severe symptoms (vomiting, confusion, drowsiness, seizures, coma) need hypertonic saline now — low sodium draws water into brain cells.",
        options: [
          { t: "Severe symptomatic hyponatraemia — hypertonic saline now", ok: true, why: "Vomiting and confusion are severe symptoms.", ref: "Chapter" },
          { t: "Fluid restriction only", ok: false, harm: 20, why: "Too slow for severe symptoms." },
          { t: "Normal saline 2 L fast", ok: false, harm: 15, why: "Not the treatment for severe symptoms." },
          { t: "Observe", ok: false, harm: 25, why: "Risk of seizures and herniation." }
        ] },
      { type: "choose", tag: "Bolus", q: "First treatment?", sec: "manage", heal: 15,
        teach: "3% saline 150 mL over 20 min, recheck; repeat up to 3 times until Na up 5 mmol/L or symptoms improve; then treat cause; stop thiazide.",
        options: [
          { t: "3% saline 150 mL over 20 minutes, recheck sodium, repeat until up 5 mmol/L; stop the thiazide", ok: true, why: "A 5 mmol/L rise relieves brain swelling.", ref: "Chapter" },
          { t: "3% saline 1,500 mL", ok: false, harm: 35, pit: "dose-error", why: "A tenfold error — 150 mL." },
          { t: "Continue hydrochlorothiazide", ok: false, harm: 20, pit: "keep-thiazide", why: "The thiazide caused this." },
          { t: "Correct to 135 today", ok: false, harm: 30, pit: "fast-correct", why: "Osmotic demyelination risk." }
        ] },
      { type: "choose", tag: "Limit", q: "Sodium now 119 after two boluses; symptoms better.", sec: "manage",
        teach: "Rise no more than 10 mmol/L in 24 h (8 if high risk — elderly, malnourished, alcohol, low K). Watch for water diuresis once the cause is removed.",
        options: [
          { t: "Stop hypertonic saline; limit total rise to 8 mmol/L in 24 h (high risk); check sodium every 4–6 h and urine output", ok: true, why: "Protects against osmotic demyelination.", ref: "Chapter" },
          { t: "Keep 3% saline running", ok: false, harm: 25, pit: "fast-correct", why: "Continuing risks overcorrection." },
          { t: "No further sodium checks", ok: false, harm: 20, pit: "fast-correct", why: "Water diuresis can raise Na fast." },
          { t: "Restart thiazide", ok: false, harm: 20, pit: "keep-thiazide", why: "The thiazide would cause recurrence." }
        ] },
      { type: "choose", tag: "Why?", q: "Why is overcorrection dangerous?", sec: "patho",
        teach: "After 48 h the brain adapts by losing solutes; rapid correction of chronic hyponatraemia shrinks brain cells → osmotic demyelination.",
        options: [
          { t: "Adapted brain cells shrink too fast, causing osmotic demyelination", ok: true, why: "Explains the 24-hour limits.", ref: "Chapter" },
          { t: "Salt poisoning", ok: false, why: "The danger is osmotic demyelination." },
          { t: "Heart failure only", ok: false, why: "The injury is to the brain." },
          { t: "It isn't", ok: false, harm: 10, why: "It can cause permanent paralysis." }
        ] },
      { type: "choose", tag: "Overcorrection", scene: "<p><b>Next morning</b>: Na 126 — up 12 mmol/L in 18 hours; passing large volumes of dilute urine.</p>", q: "Now?", sec: "manage",
        teach: "Overcorrection: stop, give 5% dextrose and desmopressin (specialist) to bring sodium back.",
        options: [
          { t: "Re-lower: 5% dextrose and desmopressin with specialist input; frequent sodium checks", ok: true, why: "Reverses dangerous overcorrection.", ref: "Chapter" },
          { t: "Give more 3% saline", ok: false, harm: 30, pit: "fast-correct", why: "More saline worsens overcorrection." },
          { t: "Do nothing — it's improving", ok: false, harm: 25, pit: "fast-correct", why: "The rise exceeds safe limits." },
          { t: "Furosemide", ok: false, harm: 15, why: "A diuretic won't bring the sodium back down." }
        ] }
    ],
    debrief: `<ul><li><b>Severe symptoms:</b> 3% saline 150 mL over 20 min, up to 3 times, aim +5 mmol/L.</li>
      <li><b>Limit</b> rise to 10 mmol/L/24 h (8 if high risk).</li>
      <li><b>Cause:</b> volume status + urine Na + osmolality; stop thiazides.</li>
      <li><b>Overcorrection:</b> 5% dextrose + desmopressin.</li></ul>`
  });

  /* ===================== 3. SVT and VT ===================== */
  add({
    id: "svt-bumthang-teacher", chapter: "arrhythmia-adult", chapterTitle: "SVT, VT & Bradycardia (Arrhythmias)",
    title: "Pounding at 190", teaser: "A young teacher has sudden pounding palpitations. HR 190, narrow and regular, BP fine. Blow into a syringe — then push the adenosine fast.", specialty: "Cardiology", hue: 350, level: 4, diff: 4, band: 4,
    badge: "Stable or Not?", diagnosis: "Supraventricular tachycardia (AVNRT)",
    patient: "Woman, 26 years", setting: "Regional referral hospital",
    vitals: { HR: "190 regular", BP: "110/70", SpO2: "98%", RR: "20" }, start: 50, target: 24,
    objectives: [
      { t: "Stable or unstable; read the ECG", stages: [3] },
      { t: "Valsalva then adenosine", stages: [4] },
      { t: "Broad-complex and unstable rhythms", stages: [6] }
    ],
    pitfalls: [
      { id: "dose-error", t: "Dose errors." },
      { id: "slow-adenosine", t: "Slow adenosine push." },
      { id: "verapamil-broad", t: "Verapamil for broad-complex tachycardia." }
    ],
    intro: "<p>A 26-year-old teacher has <b>sudden pounding palpitations for 40 minutes</b>. No chest pain or fainting.</p>",
    stages: [
      { type: "history", q: "Ask.", items: [
        { t: "Onset and offset", a: "<b>Sudden on; similar short episodes before.</b>", k: "key", why: "Re-entry SVT.", sec: "glance" },
        { t: "Asthma", a: "None.", k: "key", why: "Adenosine caution.", sec: "manage" },
        { t: "Chest pain, syncope", a: "None.", k: "key", why: "Stability.", sec: "glance" }
      ] },
      { type: "exam", q: "Examine.", items: [
        { t: "BP, perfusion", a: "<b>110/70; warm; alert.</b>", k: "key", why: "Stable.", sec: "glance" },
        { t: "Heart failure signs", a: "None.", k: "ok", why: "Stability.", sec: "glance" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "12-lead ECG", tier: 1, tat: 5, a: "<b>Regular narrow-complex tachycardia 190; no P waves visible.</b>", k: "key", why: "SVT.", sec: "glance" }
      ] },
      { type: "choose", tag: "Assess", q: "Stable, regular narrow-complex at 190.", sec: "glance",
        teach: "Two questions: unstable (shock, syncope with low BP, chest pain, heart failure)? What does the 12-lead show (narrow/broad, regular/irregular)? Narrow regular 150–250 with hidden P = SVT.",
        options: [
          { t: "Stable SVT", ok: true, why: "Narrow regular, no adverse features.", ref: "Resus Council UK; chapter" },
          { t: "Unstable — shock now", ok: false, harm: 15, why: "There are no adverse features." },
          { t: "Sinus tachycardia from anxiety", ok: false, harm: 15, why: "Fixed rate 190, sudden onset." },
          { t: "VT", ok: false, why: "The QRS is narrow, so not VT." }
        ] },
      { type: "choose", tag: "Treat", q: "First steps?", sec: "manage", heal: 15,
        teach: "Modified Valsalva (blow into a syringe 15 s semi-recumbent, then lie flat with legs raised) → adenosine 6 mg rapid IV push with flush (then 12, then 18 mg; not if pre-excitation) → verapamil or beta-blocker (not both) → synchronised shock.",
        options: [
          { t: "Modified Valsalva, then adenosine 6 mg rapid IV push with a fast flush (12 then 18 mg if needed)", ok: true, why: "Terminates most re-entry SVT.", ref: "Resus Council UK; chapter" },
          { t: "Adenosine 60 mg", ok: false, harm: 35, pit: "dose-error", why: "A tenfold error — the first dose is 6 mg." },
          { t: "Adenosine slowly over 5 minutes", ok: false, harm: 15, pit: "slow-adenosine", why: "Half-life seconds — rapid push." },
          { t: "Immediate DC shock without sedation", ok: false, harm: 25, why: "She is stable; no shock needed." }
        ] },
      { type: "choose", tag: "Why?", q: "Why does adenosine stop SVT?", sec: "patho",
        teach: "AVNRT/AVRT use the AV node in a re-entry circuit; adenosine transiently blocks the AV node, breaking the circuit.",
        options: [
          { t: "It blocks the AV node for seconds, breaking the re-entry circuit", ok: true, why: "This explains the rapid push.", ref: "Chapter" },
          { t: "It slows sinus node only", ok: false, why: "It acts by AV node block." },
          { t: "It's a sedative", ok: false, why: "It works by nodal block, not sedation." },
          { t: "It replaces potassium", ok: false, why: "It has no potassium effect; it blocks the node." }
        ] },
      { type: "choose", tag: "Broad", scene: "<p><b>Another patient</b> with an old MI: regular broad-complex tachycardia 170, BP 112/72, alert.</p>", q: "Treat?", sec: "manage",
        teach: "Broad regular = treat as VT: amiodarone 300 mg IV over 10–60 min, then 900 mg over 24 h; shock if drugs fail. Unstable: synchronised shock up to 3, then amiodarone 300 mg. Torsades: magnesium 2 g. Avoid AV-node blockers in pre-excited AF.",
        options: [
          { t: "Treat as VT: amiodarone 300 mg IV over 10–60 minutes; synchronised shock if he becomes unstable", ok: true, why: "Broad regular after MI is VT.", ref: "Resus Council UK; chapter" },
          { t: "Verapamil", ok: false, harm: 30, pit: "verapamil-broad", why: "Can cause collapse in VT." },
          { t: "Amiodarone 3,000 mg bolus", ok: false, harm: 35, pit: "dose-error", why: "A tenfold error — 300 mg." },
          { t: "Reassure and discharge", ok: false, harm: 30, why: "VT can degenerate into VF." }
        ] }
    ],
    debrief: `<ul><li><b>Ask:</b> unstable? and what does the 12-lead show?</li>
      <li><b>Unstable tachycardia:</b> synchronised shock ×3 then amiodarone 300 mg.</li>
      <li><b>SVT:</b> modified Valsalva → adenosine 6/12/18 mg rapid push.</li>
      <li><b>Broad regular</b> = VT: amiodarone 300 mg; no verapamil. Torsades: magnesium 2 g.</li></ul>`
  });

  /* ===================== 4. ARDS ===================== */
  add({
    id: "ards-pancreatitis-mongar", chapter: "ards-adult", chapterTitle: "Acute Respiratory Distress Syndrome (ARDS) — Adults",
    title: "White lungs on day two", teaser: "A man with severe pancreatitis is hypoxic on 15 L. Both lungs are white; the heart is normal. Now set the ventilator by his height, not his weight.", specialty: "Critical care", hue: 200, level: 4, diff: 4, band: 4,
    badge: "Six mL per Kilo", diagnosis: "ARDS complicating acute pancreatitis",
    patient: "Man, 52 years, 165 cm, 88 kg", setting: "ICU, regional referral hospital, Mongar",
    vitals: { SpO2: "86% (15 L)", RR: "36", HR: "122", BP: "104/62" }, start: 40, target: 47,
    objectives: [
      { t: "Diagnose ARDS", stages: [3] },
      { t: "Lung-protective ventilation by PBW", stages: [4] },
      { t: "Proning and fluids", stages: [6] }
    ],
    pitfalls: [
      { id: "actual-weight", t: "Tidal volume by actual weight." },
      { id: "high-plateau", t: "Plateau pressure above 30." },
      { id: "fluid-flood", t: "Liberal fluids after shock resolves." }
    ],
    intro: "<p>A 52-year-old (165 cm, 88 kg) with <b>severe pancreatitis</b> becomes hypoxic on day 2: SpO₂ 86% on a 15 L mask.</p>",
    stages: [
      { type: "history", q: "Ask.", items: [
        { t: "Heart disease, fluid given", a: "<b>No heart disease; 6 L fluid in 24 h.</b>", k: "key", why: "Exclude cardiac cause; fluid balance.", sec: "manage" },
        { t: "Aspiration", a: "No.", k: "ok", why: "Other cause.", sec: "overview" }
      ] },
      { type: "exam", q: "Examine.", items: [
        { t: "Breathing", a: "<b>RR 36, bilateral crackles.</b>", k: "key", why: "Lung injury.", sec: "glance" },
        { t: "JVP, oedema", a: "Not raised.", k: "ok", why: "Not cardiac.", sec: "glance" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Chest X-ray", tier: 2, tat: 30, a: "<b>Bilateral opacities.</b>", k: "key", why: "ARDS criterion.", sec: "glance" },
        { t: "Echo", tier: 2, tat: 30, a: "<b>Normal LV function.</b>", k: "key", why: "Not cardiac.", sec: "glance" },
        { t: "Blood gas after intubation (PEEP 10)", tier: 2, tat: 15, a: "<b>PaO₂ 64 on FiO₂ 0.6 (P/F 107).</b>", k: "key", why: "Moderate ARDS.", sec: "glance" }
      ] },
      { type: "choose", tag: "Diagnose", q: "Within a week of pancreatitis, bilateral opacities, normal heart, P/F 107 on PEEP 10.", sec: "glance",
        teach: "ARDS: within 1 week; bilateral opacities; not cardiac; P/F ≤ 300 on PEEP ≥ 5. Mild 201–300, moderate 101–200, severe ≤ 100. Causes: pneumonia, sepsis, aspiration, pancreatitis, trauma, transfusion.",
        options: [
          { t: "Moderate ARDS from pancreatitis", ok: true, why: "Meets Berlin criteria; P/F 101–200.", ref: "Berlin; 2023 global definition" },
          { t: "Cardiogenic pulmonary oedema", ok: false, harm: 15, why: "The echo shows a normal heart." },
          { t: "Pneumonia only", ok: false, why: "Bilateral non-cardiac oedema after pancreatitis." },
          { t: "Severe ARDS", ok: false, why: "Severe ARDS is P/F ≤ 100." }
        ] },
      { type: "choose", tag: "Ventilate", q: "165 cm man: tidal volume?", sec: "manage", heal: 15,
        teach: "Vt 6 mL/kg predicted body weight (4–8): PBW = 50 + 0.91 × (165 − 152.4) ≈ 61.5 kg → Vt ≈ 370 mL; plateau ≤ 30; driving pressure ≤ 15; PEEP by ARDSNet table.",
        options: [
          { t: "Vt about 370 mL (6 mL/kg × PBW 61.5 kg), plateau ≤ 30, driving pressure ≤ 15, PEEP 10–14", ok: true, why: "Protects the 'baby lung'.", ref: "ARDSNet" },
          { t: "Vt 530 mL (6 mL/kg × actual 88 kg)", ok: false, harm: 25, pit: "actual-weight", why: "Use predicted, not actual, weight." },
          { t: "Vt 900 mL to improve CO₂", ok: false, harm: 30, pit: "high-plateau", why: "Ventilator-induced lung injury." },
          { t: "Accept plateau 40", ok: false, harm: 25, pit: "high-plateau", why: "Keep plateau pressure ≤ 30." }
        ] },
      { type: "choose", tag: "Why?", q: "Why small tidal volumes?", sec: "patho",
        teach: "Leak and surfactant loss leave a small aerated 'baby lung'; normal volumes over-distend it → ventilator-induced lung injury.",
        options: [
          { t: "Only a small part of the lung is aerated; big breaths overstretch it", ok: true, why: "Explains lung-protective ventilation.", ref: "Chapter" },
          { t: "To save oxygen", ok: false, why: "The aim is to protect lung." },
          { t: "Patient comfort only", ok: false, why: "The aim is lung protection." },
          { t: "To lower CO₂", ok: false, why: "CO₂ may rise and is accepted." }
        ] },
      { type: "choose", tag: "Worse", scene: "<p><b>Next day</b>: P/F 92 despite optimised PEEP; shock resolved.</p>", q: "Next?", sec: "manage",
        teach: "P/F < 150: prone 12–16 h/day; higher PEEP. Conservative fluids once shock resolved; diuretics as tolerated. Refractory: ECMO not in Bhutan — early transfer discussion.",
        options: [
          { t: "Prone 12–16 hours a day, conservative fluids with diuretic, discuss refractory options early", ok: true, why: "Proning improves survival when P/F < 150.", ref: "Chapter" },
          { t: "More IV fluids", ok: false, harm: 20, pit: "fluid-flood", why: "Conservative fluids once shock resolved." },
          { t: "Increase Vt to 10 mL/kg", ok: false, harm: 25, pit: "high-plateau", why: "Large volumes worsen lung injury." },
          { t: "Extubate", ok: false, harm: 25, why: "He is far too hypoxic to extubate." }
        ] }
    ],
    debrief: `<ul><li><b>ARDS:</b> within 1 week, bilateral opacities, not cardiac, P/F ≤ 300 on PEEP ≥ 5.</li>
      <li><b>Vt 6 mL/kg PBW</b> (height!), plateau ≤ 30, driving pressure ≤ 15.</li>
      <li><b>P/F &lt; 150:</b> prone 12–16 h/day.</li>
      <li><b>Conservative fluids</b> once shock resolves; treat the cause.</li></ul>`
  });

  /* ===================== 5. DVT in pregnancy ===================== */
  add({
    id: "dvt-pregnancy-30wk", chapter: "vte-pregnancy", chapterTitle: "Blood clots (VTE) in pregnancy and after birth",
    title: "A swollen left leg at 30 weeks", teaser: "After a long road journey, a woman 30 weeks pregnant has a swollen, aching left calf. Which test? Which anticoagulant — and which one never?", specialty: "Obstetrics", hue: 270, level: 4, diff: 4, band: 4,
    badge: "LMWH, Never Warfarin", diagnosis: "Deep vein thrombosis in pregnancy",
    patient: "Woman, 30 years, 30 weeks pregnant, 70 kg", setting: "Regional referral hospital",
    vitals: { Pulse: "92", BP: "118/72", SpO2: "98%", RR: "16" }, start: 50, target: 47,
    objectives: [
      { t: "Diagnose DVT in pregnancy", stages: [3] },
      { t: "Treat with LMWH by weight", stages: [4] },
      { t: "Plan delivery and postpartum care", stages: [6] }
    ],
    pitfalls: [
      { id: "warfarin-preg", t: "Warfarin in pregnancy." },
      { id: "dose-error", t: "Enoxaparin dose errors." },
      { id: "ddimer-trust", t: "Relying on a positive D-dimer." }
    ],
    intro: "<p>A 30-year-old (70 kg) at <b>30 weeks</b> has a <b>swollen, aching left calf</b> after a 10-hour road journey.</p>",
    stages: [
      { type: "history", q: "Ask.", items: [
        { t: "Previous clots, family history", a: "None.", k: "key", why: "Risk factors.", sec: "overview" },
        { t: "Breathlessness, chest pain", a: "<b>None.</b>", k: "key", why: "PE.", sec: "glance" },
        { t: "Long journey", a: "<b>10 hours by road.</b>", k: "ok", why: "Immobility risk.", sec: "overview" }
      ] },
      { type: "exam", q: "Examine.", items: [
        { t: "Leg", a: "<b>Left calf 3 cm larger, tender, warm.</b>", k: "key", why: "DVT signs.", sec: "glance" },
        { t: "Chest, SpO₂", a: "Clear; 98%.", k: "ok", why: "PE.", sec: "glance" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Compression Doppler", tier: 2, tat: 30, a: "<b>Left popliteal-femoral DVT.</b>", k: "key", why: "Diagnosis.", sec: "glance" },
        { t: "D-dimer", tier: 2, tat: 60, a: "Raised.", k: "low", why: "Normally raised in pregnancy.", sec: "glance" },
        { t: "FBC, creatinine", tier: 2, tat: 60, a: "Normal.", k: "ok", why: "Before LMWH.", sec: "manage" }
      ] },
      { type: "choose", tag: "Diagnose", q: "Swollen tender calf; Doppler shows DVT.", sec: "glance",
        teach: "D-dimer helps only if negative (normally raised in pregnancy); Doppler for DVT, CT for PE. VTE is a leading cause of maternal death; risk peaks postpartum for 6 weeks.",
        options: [
          { t: "DVT in pregnancy, confirmed by Doppler", ok: true, why: "Imaging confirms; D-dimer can't.", ref: "Merck; chapter" },
          { t: "Normal pregnancy swelling", ok: false, harm: 25, why: "The Doppler shows a clot." },
          { t: "Raised D-dimer alone proves DVT", ok: false, harm: 10, pit: "ddimer-trust", why: "D-dimer rises in normal pregnancy." },
          { t: "Cellulitis — antibiotics", ok: false, harm: 15, why: "The Doppler shows a DVT, not cellulitis." }
        ] },
      { type: "choose", tag: "Treat", q: "70 kg. Anticoagulant?", sec: "manage", heal: 15,
        teach: "Enoxaparin 1 mg/kg twice daily (expert dose; 70 kg → 70 mg BD) for the rest of pregnancy and ≥ 6 weeks postpartum. LMWH doesn't cross the placenta. Never warfarin in pregnancy (OK when breastfeeding).",
        options: [
          { t: "Enoxaparin 70 mg SC twice daily for the rest of pregnancy and at least 6 weeks after birth", ok: true, why: "LMWH doesn't cross the placenta.", ref: "Merck; chapter" },
          { t: "Warfarin", ok: false, harm: 30, pit: "warfarin-preg", why: "Teratogenic and causes fetal bleeding." },
          { t: "Enoxaparin 700 mg", ok: false, harm: 35, pit: "dose-error", why: "A tenfold error — 1 mg/kg." },
          { t: "Aspirin alone", ok: false, harm: 20, why: "Aspirin is not treatment for DVT." }
        ] },
      { type: "choose", tag: "Why?", q: "Why LMWH rather than warfarin in pregnancy?", sec: "drugs",
        teach: "Enoxaparin does not cross the placenta (Merck); warfarin is avoided in pregnancy but is acceptable while breastfeeding.",
        options: [
          { t: "LMWH does not cross the placenta; warfarin does and must be avoided in pregnancy", ok: true, why: "Protects the fetus while treating the clot.", ref: "Merck; chapter" },
          { t: "Warfarin is too expensive", ok: false, why: "The reason is fetal safety, not cost." },
          { t: "LMWH dissolves the clot", ok: false, why: "It prevents extension; it isn't a thrombolytic." },
          { t: "No difference", ok: false, harm: 10, why: "Warfarin crosses the placenta; LMWH does not." }
        ] },
      { type: "choose", tag: "Delivery", q: "Planning labour on treatment-dose LMWH?", sec: "manage",
        teach: "Stop LMWH at onset of labour (or before planned delivery); no neuraxial block within 24 h of a treatment dose (12 h prophylactic); UFH near delivery or in renal failure; restart after birth; warfarin acceptable while breastfeeding.",
        options: [
          { t: "Stop LMWH at labour onset; no epidural within 24 hours of the last treatment dose; restart after birth for ≥ 6 weeks", ok: true, why: "Balances bleeding and clot risk.", ref: "Chapter" },
          { t: "Epidural 2 hours after a treatment dose", ok: false, harm: 25, why: "That risks a spinal haematoma." },
          { t: "Stop anticoagulation at delivery for good", ok: false, harm: 25, why: "Postpartum is the peak risk." },
          { t: "Avoid warfarin when breastfeeding", ok: false, harm: 5, why: "Warfarin is acceptable in breastfeeding." }
        ] }
    ],
    debrief: `<ul><li><b>VTE peaks postpartum</b> (6 weeks); a leading cause of maternal death.</li>
      <li><b>D-dimer helps only if negative;</b> Doppler for DVT, CT for PE.</li>
      <li><b>Enoxaparin 1 mg/kg BD</b> through pregnancy and ≥ 6 weeks postpartum; never warfarin in pregnancy.</li>
      <li><b>Labour:</b> stop LMWH; no neuraxial within 24 h of a treatment dose.</li></ul>`
  });
})();
