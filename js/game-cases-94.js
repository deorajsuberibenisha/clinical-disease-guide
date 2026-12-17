/* Clinical Quest cases, set 94 (17 Dec 2026, session 4df039a6): DISTRICT MEDICAL OFFICER band 3, set A.
   Cardiac arrest in the OPD, an unconscious drinker, a dehydrated infant, an acute fever without a focus,
   and a diabetic woman's cellulitis.
   Every finding, threshold and dose is taken from the named chapter (js/pages/<chapter>.js) and its references. */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;

  /* ===================== 1. Cardiac arrest (VF) in the OPD ===================== */
  add({
    id: "arrest-vf-opd", chapter: "arrest-adult", chapterTitle: "Cardiac Arrest & Choking — Adults",
    title: "He fell off the bench", teaser: "A man in the OPD queue clutches his chest and collapses. He is gasping. The defibrillator is down the corridor. Every minute counts.", specialty: "Emergency medicine", hue: 0, level: 2, diff: 3, band: 3,
    badge: "Push Hard, Shock Early", diagnosis: "Out-of-hospital-style cardiac arrest in the OPD (ventricular fibrillation)",
    patient: "Man, 58 years", setting: "District hospital OPD waiting area",
    vitals: { Response: "none", Breathing: "gasping", Pulse: "none felt", Rhythm: "unknown" }, start: 50, target: 8,
    decay: { grace: 3, every: 2, drop: 5, why: "Every minute without CPR or a shock costs survival." },
    objectives: [
      { t: "Recognise arrest and give high-quality CPR", stages: [1, 2] },
      { t: "Shock VF early and time adrenaline and amiodarone", stages: [3, 4, 5] },
      { t: "Manage the airway, avoid useless drugs and care after ROSC", stages: [6, 7, 8] },
      { t: "Handle PEA from bleeding and choking", stages: [9, 10] }
    ],
    pitfalls: [
      { id: "gasp-alive", t: "Taking gasping as a sign of life." },
      { id: "pulse-after-shock", t: "Checking the pulse straight after a shock." },
      { id: "stop-cpr", t: "Stopping compressions to intubate or give drugs." },
      { id: "dose-error", t: "A tenfold dose error." }
    ],
    intro: "<p>A <b>58-year-old man</b> in the OPD queue clutches his chest and <b>falls off the bench</b>. You reach him in seconds.</p>",
    stages: [
      { type: "exam", q: "The first 10 seconds.", hint: "Each step takes about 1 minute.", items: [
        { t: "Response: shake and shout", a: "<b>No response.</b>", k: "key", min: 1, why: "An unresponsive patient needs help now.", sec: "presentation" },
        { t: "Breathing, with the airway opened", a: "<b>Slow, noisy gasps.</b>", k: "key", min: 1, why: "Gasping is a sign of arrest, not of life.", sec: "presentation" },
        { t: "Carotid pulse, no more than 10 seconds", a: "<b>Not felt.</b>", k: "key", min: 1, why: "If a pulse is not definitely felt in 10 seconds, start CPR.", sec: "presentation" },
        { t: "Ask about his medical history first", a: "His wife is still parking.", k: "low", min: 1, why: "History waits; compressions cannot.", sec: "glance" }
      ] },
      { type: "choose", tag: "Recognise", q: "Unresponsive, gasping, no pulse felt. What now?", sec: "glance",
        teach: "Unresponsive and not breathing normally (gasping counts as not breathing) is cardiac arrest: shout for help, call the team and get the defibrillator, and start compressions at once.",
        options: [
          { t: "Call for help and the defibrillator, and start chest compressions now", ok: true, why: "Gasping with no pulse is arrest; every minute without CPR costs survival.", ref: "ERC/AHA 2025; Bhutan STG 2024 §1.3" },
          { t: "He is breathing, so put him in the recovery position", ok: false, harm: 30, pit: "gasp-alive", why: "Gasping is not normal breathing; it is a sign of arrest." },
          { t: "Feel for a pulse for another minute to be sure", ok: false, harm: 25, why: "Pulse checks over 10 seconds delay compressions." },
          { t: "Wait for the doctor on call", ok: false, harm: 30, why: "Any health worker starts CPR at once." }
        ] },
      { type: "choose", tag: "CPR", multi: true, q: "What makes CPR high quality? Select all that apply.", sec: "staging",
        teach: "Compress 100–120 a minute, 5–6 cm deep on the lower half of the sternum, full recoil, 30:2 without an advanced airway, change compressors every 2 minutes, and keep pauses as short as possible.",
        options: [
          { t: "100–120 compressions a minute, 5–6 cm deep, full recoil", ok: true, why: "These targets give the most blood flow CPR can provide.", ref: "ERC/AHA 2025" },
          { t: "30 compressions to 2 breaths, each breath just enough to raise the chest", ok: true, why: "Over-ventilation raises chest pressure and cuts venous return." },
          { t: "Change the person compressing about every 2 minutes", ok: true, why: "Compressions become shallow as the compressor tires." },
          { t: "Stop every 30 seconds to check the pulse", ok: false, harm: 20, why: "Pauses drop coronary perfusion; check only at the 2-minute rhythm check." }
        ] },
      { type: "choose", tag: "Shock", q: "Pads on: ventricular fibrillation. What now?", sec: "manage",
        teach: "VF or pulseless VT: shock (biphasic at least 150 J, or the manufacturer's dose; if unsure, the highest setting), then straight back to CPR for 2 minutes without checking the pulse.",
        options: [
          { t: "Shock, then resume CPR at once for 2 minutes without a pulse check", ok: true, why: "Coronary pressure falls the moment compressions stop; the pulse is not checked after a shock.", ref: "ERC 2025" },
          { t: "Shock, then check the pulse for 10 seconds", ok: false, harm: 20, pit: "pulse-after-shock", why: "Checking the pulse straight after a shock loses coronary pressure." },
          { t: "Give adrenaline first, then shock in 5 minutes", ok: false, harm: 25, why: "In VF the shock comes first; delay makes VF harder to reverse." },
          { t: "Do not shock: wait for the cardiologist", ok: false, harm: 35, why: "Survival from VF without a shock is very low." }
        ] },
      { type: "choose", tag: "Drugs", q: "Still VF after the third shock. Which drugs now?", sec: "drugs",
        teach: "ERC 2025: after the 3rd shock give adrenaline 1 mg IV/IO and amiodarone 300 mg; adrenaline every 3–5 minutes; amiodarone 150 mg after the 5th shock. (AHA places adrenaline after the 2nd shock; either is acceptable.)",
        options: [
          { t: "Adrenaline 1 mg IV and amiodarone 300 mg IV", ok: true, why: "These are given together after the third shock (ERC).", ref: "ERC 2025" },
          { t: "Adrenaline 10 mg IV", ok: false, harm: 25, pit: "dose-error", why: "That is a tenfold dose; high-dose adrenaline brings no benefit." },
          { t: "Amiodarone 30 mg IV", ok: false, harm: 15, pit: "dose-error", why: "That is a tenfold underdose; the first dose is 300 mg." },
          { t: "Atropine 3 mg", ok: false, harm: 15, why: "Atropine is not part of the VF algorithm." }
        ] },
      { type: "choose", tag: "Volume", q: "Bhutan's amiodarone is 50 mg/mL (150 mg in 3 mL). How much is 300 mg?", sec: "drugs",
        teach: "Amiodarone 300 mg = 2 Bhutan ampoules (6 mL of 50 mg/mL); flush well.",
        options: [
          { t: "6 mL (two 3 mL ampoules)", ok: true, why: "300 mg ÷ 50 mg/mL = 6 mL.", ref: "Chapter; Bhutan NEML 2025" },
          { t: "3 mL (one ampoule)", ok: false, harm: 10, why: "One ampoule is 150 mg, the second dose, not the first." },
          { t: "60 mL", ok: false, harm: 25, pit: "dose-error", why: "That is ten times the dose." },
          { t: "0.6 mL", ok: false, harm: 15, pit: "dose-error", why: "That is a tenth of the dose." }
        ] },
      { type: "choose", tag: "Airway", q: "A colleague wants to stop compressions to intubate.", sec: "manage",
        teach: "Start with bag-valve-mask and oxygen (with an oropharyngeal airway), or a supraglottic airway. Intubate only if skilled, with a compression pause under 5 seconds. Never delay CPR or shocks for the airway.",
        options: [
          { t: "Keep compressing; use bag-mask or a supraglottic airway, and intubate only if skilled with a pause under 5 seconds", ok: true, why: "Long hands-off time for intubation cuts perfusion.", ref: "ERC/AHA 2025" },
          { t: "Stop CPR for as long as intubation takes", ok: false, harm: 25, pit: "stop-cpr", why: "Stopping to intubate leaves the brain and heart without flow." },
          { t: "Give drugs down the tracheal tube", ok: false, harm: 10, why: "Drugs are no longer given down the tube; use IV or IO." },
          { t: "No ventilation at all", ok: false, harm: 15, why: "Breaths are part of CPR at 30:2." }
        ] },
      { type: "choose", tag: "Routine drugs?", q: "A nurse draws up calcium, sodium bicarbonate and magnesium 'just in case'.", sec: "drugs",
        teach: "Do not give calcium, bicarbonate, magnesium or steroids routinely: none improves survival. Each has specific uses (hyperkalaemia, tricyclic overdose, torsades).",
        options: [
          { t: "Not routinely: only for specific causes such as hyperkalaemia or torsades", ok: true, why: "Routine calcium, bicarbonate or magnesium does not improve survival.", ref: "AHA 2025; ERC 2025" },
          { t: "Give all three now", ok: false, harm: 15, why: "Routine use brings no benefit and may harm." },
          { t: "Give a steroid too", ok: false, harm: 10, why: "Steroids are not routine in arrest." },
          { t: "Stop CPR to give them", ok: false, harm: 20, pit: "stop-cpr", why: "Never stop CPR to give drugs." }
        ] },
      { type: "choose", tag: "ROSC", multi: true, q: "After the 4th shock he has a pulse (ROSC). Select the right targets.", sec: "complications",
        scene: "Pulse 104, BP 92/60, SpO₂ 88%, GCS 5.",
        teach: "After ROSC: ABCDE, 12-lead ECG, SpO₂ 94–98%, PaCO₂ 35–45 mmHg, MAP at least 65 mmHg, prevent fever, and find the cause (emergency angiography if ST elevation).",
        options: [
          { t: "SpO₂ 94–98%", ok: true, why: "This range sits inside both ERC and AHA targets.", ref: "ERC–ESICM 2025; AHA 2025" },
          { t: "MAP at least 65 mmHg", ok: true, why: "Adequate pressure protects the injured brain and heart." },
          { t: "12-lead ECG and look for the cause", ok: true, why: "ST elevation needs emergency coronary angiography." },
          { t: "Prevent fever", ok: true, why: "Fever worsens brain injury after arrest." },
          { t: "Predict a poor outcome now because GCS is 5", ok: false, harm: 15, why: "Early prognosis is unreliable; reassess at 72 hours or later." }
        ] },
      { type: "choose", tag: "PEA", q: "A different patient: a young woman with abdominal pain collapses in PEA.", sec: "scenarios",
        teach: "PEA and asystole: CPR, adrenaline 1 mg as soon as possible, and a hard look for the 4 Hs and 4 Ts. A young woman with abdominal pain: think ruptured ectopic (hypovolaemia), so give fluids and blood and arrange urgent surgery.",
        options: [
          { t: "CPR, adrenaline 1 mg at once, and treat a likely ruptured ectopic: fluids, blood, urgent surgery", ok: true, why: "Hypovolaemia is a reversible cause of PEA.", ref: "Chapter; ERC 2025" },
          { t: "Shock her", ok: false, harm: 20, why: "PEA is not shockable; find and fix the cause." },
          { t: "Wait for adrenaline until after the 3rd cycle", ok: false, harm: 15, why: "In non-shockable rhythms adrenaline is given as soon as possible." },
          { t: "CPR only; causes do not matter", ok: false, harm: 20, why: "PEA usually has a reversible cause that must be treated." }
        ] },
      { type: "choose", tag: "Choking", q: "In the canteen a man is choking: he cannot speak or cough.", sec: "manage",
        teach: "Severe choking: up to 5 back blows, then up to 5 abdominal thrusts, alternating; chest thrusts in late pregnancy. If he becomes unresponsive, start CPR; never do blind finger sweeps.",
        options: [
          { t: "Up to 5 back blows, then up to 5 abdominal thrusts, alternating", ok: true, why: "This sequence clears most obstructions; ERC and AHA now agree.", ref: "ERC 2025; AHA 2025" },
          { t: "A blind finger sweep", ok: false, harm: 20, why: "Blind sweeps push the object deeper." },
          { t: "Give him water to drink", ok: false, harm: 20, why: "He cannot breathe; drinking worsens the obstruction." },
          { t: "Encourage coughing only", ok: false, harm: 20, why: "He cannot cough; that is severe choking needing back blows." }
        ] }
    ],
    debrief: "<ul><li>Gasping = arrest. Compress 100–120/min, 5–6 cm, 30:2; pulse checks under 10 s.</li><li>VF: shock, then 2 min CPR without a pulse check. After the 3rd shock: adrenaline 1 mg + amiodarone 300 mg (6 mL of 50 mg/mL); amiodarone 150 mg after the 5th.</li><li>Airway without stopping CPR; no routine calcium, bicarbonate, magnesium or steroids.</li><li>PEA/asystole: adrenaline at once; 4 Hs and 4 Ts. After ROSC: SpO₂ 94–98%, MAP ≥ 65, ECG, prevent fever.</li><li>Choking: 5 back blows, 5 abdominal thrusts.</li></ul>"
  });

  /* ===================== 2. Coma in a heavy drinker ===================== */
  add({
    id: "coma-wangdue-drinker", chapter: "coma-adult", chapterTitle: "Coma and reduced consciousness — adults",
    title: "Found unrousable in the morning", teaser: "A heavy drinker from Wangdue is found unrousable. Everyone says he is just drunk. His GCS is 7 — and something on the glucometer changes everything.", specialty: "Emergency medicine", hue: 260, level: 2, diff: 3, band: 3,
    badge: "Glucose First", diagnosis: "Coma from hypoglycaemia in a heavy drinker (thiamine risk)",
    patient: "Man, 56 years", setting: "District hospital emergency room",
    vitals: { GCS: "7", Pulse: "98", BP: "118/72", SpO2: "93%" }, start: 50, target: 14,
    decay: { grace: 9, every: 3, drop: 4, why: "Hypoglycaemic coma injures the brain with every minute." },
    objectives: [
      { t: "Protect the airway, check glucose first and score GCS properly", stages: [3, 4] },
      { t: "Treat hypoglycaemia and give thiamine without delay", stages: [5, 6] },
      { t: "Recognise other reversible causes: opioids, carbon monoxide, sulfonylureas", stages: [7, 8, 9] },
      { t: "Monitor and refer", stages: [10] }
    ],
    pitfalls: [
      { id: "just-alcohol", t: "Blaming coma on alcohol." },
      { id: "no-glucose", t: "Not checking glucose first." },
      { id: "big-naloxone", t: "One large naloxone dose in a dependent patient." }
    ],
    intro: "<p>A <b>56-year-old man</b> from Wangdue is brought in, <b>found unrousable</b> this morning. His family says he <b>drinks heavily</b>. Staff say he is 'just drunk'.</p>",
    stages: [
      { type: "history", q: "Ask the family.", hint: "Each step takes about 1 minute.", items: [
        { t: "Onset and any fall or injury", a: "Found in bed; no known fall.", k: "key", min: 1, why: "Trauma or a sudden onset suggests a structural cause.", sec: "presentation" },
        { t: "Diabetes, epilepsy, liver disease, tablets", a: "No diabetes; <b>eats little, drinks daily</b>.", k: "key", min: 1, why: "Malnutrition and alcohol raise the risk of hypoglycaemia and Wernicke.", sec: "presentation" },
        { t: "Pesticides or stove in a closed room", a: "None.", k: "ok", min: 1, why: "Poisoning and carbon monoxide are common causes in Bhutan.", sec: "overview" }
      ] },
      { type: "exam", q: "Examine.", hint: "Each step takes about 1 minute.", items: [
        { t: "Airway and breathing", a: "<b>Snoring</b>; SpO₂ 93%.", k: "key", min: 1, why: "A snoring airway in coma needs protecting.", sec: "presentation" },
        { t: "GCS components", a: "<b>Eyes 1, verbal 2, motor 4.</b>", k: "key", min: 1, why: "Record each part, not just the total.", sec: "presentation" },
        { t: "Pupils and injuries", a: "Equal and reactive; no head injury seen.", k: "ok", min: 1, why: "A unilateral fixed pupil would mean herniation.", sec: "ddx" }
      ] },
      { type: "tests", q: "Bedside test.", items: [
        { t: "Capillary glucose", tier: 1, tat: 2, a: "<b>2.1 mmol/L.</b>", k: "key", why: "Glucose on arrival: the commonest reversible cause.", sec: "manage" },
        { t: "CT head", tier: 3, tat: 120, a: "Only at the referral hospital.", k: "low", why: "CT is for trauma, focal signs or a likely structural cause; treat the glucose first.", sec: "invest" }
      ] },
      { type: "choose", tag: "First", q: "GCS 7 and snoring. What are your first actions?", sec: "glance",
        teach: "Coma: airway, breathing and circulation first (recovery position if no trauma, jaw thrust if neck injury possible), oxygen, IV access, and glucose now.",
        options: [
          { t: "Open and protect the airway, oxygen, IV access, and check glucose now", ok: true, why: "ABC and glucose come first; several causes reverse within minutes.", ref: "Bhutan STG 2024 §7.1" },
          { t: "Let him sleep it off", ok: false, harm: 30, pit: "just-alcohol", why: "Attributing coma to alcohol misses hypoglycaemia, head injury and Wernicke." },
          { t: "Send him for CT before anything else", ok: false, harm: 20, why: "Airway and glucose come before imaging." },
          { t: "Give flumazenil", ok: false, harm: 20, why: "Flumazenil is rarely used and can cause seizures in mixed overdose." }
        ] },
      { type: "choose", tag: "GCS", q: "Eyes 1, verbal 2, motor 4. How do you record it, and what does it mean?", sec: "staging",
        teach: "Record E, V and M separately (E1 V2 M4 = 7). GCS 8 or less is coma: protect the airway (intubation if available).",
        options: [
          { t: "E1 V2 M4 = 7: severe coma, protect the airway", ok: true, why: "GCS 8 or less means the airway is at risk.", ref: "Chapter" },
          { t: "'GCS 7' only", ok: false, harm: 5, why: "Recording only the total makes change hard to follow." },
          { t: "GCS 12: moderate", ok: false, harm: 15, why: "E1 + V2 + M4 adds up to 7, not 12." },
          { t: "GCS 7: no airway concern", ok: false, harm: 20, why: "GCS 8 or less needs airway protection." }
        ] },
      { type: "choose", tag: "Glucose", q: "Glucose 2.1 mmol/L. He is a malnourished heavy drinker. What do you give?", sec: "manage",
        teach: "Low glucose: 25% dextrose 50 mL (or 10% dextrose 150–200 mL) IV, recheck in 10 minutes, then a dextrose infusion and food when awake. Thiamine 100 mg IV straight away if malnourished or drinking, but it must not delay glucose.",
        options: [
          { t: "25% dextrose 50 mL IV and thiamine 100 mg IV, recheck glucose in 10 minutes", ok: true, why: "Both are given now; thiamine must not delay the glucose.", ref: "Bhutan STG 2024; chapter" },
          { t: "Thiamine first, and wait 30 minutes before glucose", ok: false, harm: 25, why: "Thiamine must not delay glucose in hypoglycaemic coma." },
          { t: "Oral sugar water", ok: false, harm: 25, why: "A comatose patient cannot swallow safely." },
          { t: "25% dextrose 500 mL", ok: false, harm: 15, why: "That is ten times the bolus; give 50 mL and recheck." }
        ] },
      { type: "choose", tag: "Just alcohol?", q: "He wakes partly. A colleague says: 'See? Just alcohol.'", sec: "pearls",
        teach: "Do not attribute coma to alcohol: head injury, hypoglycaemia and Wernicke encephalopathy are missed. If he does not wake fully, look for head injury (CT), infection and alcohol-withdrawal seizures.",
        options: [
          { t: "If he does not wake fully, look for head injury, infection and seizures", ok: true, why: "Alcohol often hides other causes of coma.", ref: "Chapter" },
          { t: "Agree and discharge him when he can walk", ok: false, harm: 25, pit: "just-alcohol", why: "Calling it alcohol misses treatable causes." },
          { t: "Stop the dextrose infusion now", ok: false, harm: 15, why: "Glucose can fall again; continue the infusion and food." },
          { t: "No more glucose checks", ok: false, harm: 20, pit: "no-glucose", why: "Recheck glucose; hypoglycaemia may recur." }
        ] },
      { type: "choose", tag: "Opioids", q: "A different patient: a young woman, GCS 6, pinpoint pupils, slow breathing, needle marks.", sec: "scenarios",
        teach: "Suspected opioids: naloxone 0.4–2 mg IV, repeated every 2–3 minutes as needed, titrated to breathing; IM or SC if no vein. It wears off before many opioids, so watch for re-sedation. Small titrated doses avoid violent withdrawal.",
        options: [
          { t: "Naloxone titrated to her breathing (0.4–2 mg, repeated), and watch for re-sedation", ok: true, why: "Titration restores breathing without violent withdrawal.", ref: "Chapter" },
          { t: "One large dose of 10 mg at once", ok: false, harm: 15, pit: "big-naloxone", why: "A big dose in a dependent patient causes violent withdrawal and vomiting." },
          { t: "Discharge as soon as she wakes", ok: false, harm: 25, why: "Naloxone wears off before many opioids; she may re-sedate." },
          { t: "Atropine", ok: false, harm: 15, why: "Atropine treats organophosphates, not opioids." }
        ] },
      { type: "choose", tag: "Family of four", q: "A family of four is drowsy in the morning; a bukhari stove burned in a closed room.", sec: "ddx",
        teach: "Several people affected after a stove in a closed room: carbon monoxide. Give 100% oxygen and remove them from the source.",
        options: [
          { t: "Carbon monoxide: 100% oxygen and remove them from the source", ok: true, why: "Several people ill together with a stove points to carbon monoxide.", ref: "Chapter (local adaptation)" },
          { t: "Food poisoning: give ORS", ok: false, harm: 20, why: "Drowsiness in a whole family with a stove is carbon monoxide until proven otherwise." },
          { t: "Send them home to rest", ok: false, harm: 30, why: "Returning to the room continues the poisoning." },
          { t: "Oxygen only if SpO₂ is low", ok: false, harm: 15, why: "Pulse oximetry can look normal in carbon monoxide poisoning; give 100% oxygen." }
        ] },
      { type: "choose", tag: "Sulfonylurea", q: "An elderly man on glibenclamide has GCS 8 and glucose 1.8.", sec: "scenarios",
        teach: "Sulfonylurea hypoglycaemia recurs: give dextrose and admit for a prolonged infusion.",
        options: [
          { t: "Dextrose now and admit for a prolonged dextrose infusion", ok: true, why: "Glibenclamide keeps lowering glucose for many hours.", ref: "Chapter" },
          { t: "One dextrose bolus and send home when awake", ok: false, harm: 25, why: "Sulfonylurea hypoglycaemia recurs after a single bolus." },
          { t: "Double his glibenclamide", ok: false, harm: 30, why: "The drug caused the hypoglycaemia." },
          { t: "Wait for a CT before treating", ok: false, harm: 25, pit: "no-glucose", why: "Treat the low glucose first; a scan can wait." }
        ] },
      { type: "choose", tag: "Watch", q: "Back to the first man: two hours later his GCS has fallen from 12 to 9.", sec: "manage",
        teach: "Repeat GCS and pupils often; a fall of 2 or more points needs urgent review. Refer for CT and ICU when a structural cause is likely or coma persists.",
        options: [
          { t: "Urgent review: recheck glucose, examine for head injury, and refer for CT with an escort", ok: true, why: "A fall of 2 or more points means something new is happening.", ref: "Chapter (expert opinion)" },
          { t: "Note it and check again tomorrow", ok: false, harm: 25, why: "A falling GCS needs urgent action." },
          { t: "Give a sedative so he rests", ok: false, harm: 25, why: "Sedation hides deterioration and endangers the airway." },
          { t: "Blame the alcohol again", ok: false, harm: 20, pit: "just-alcohol", why: "A new fall in GCS needs a cause, not a label." }
        ] }
    ],
    debrief: "<ul><li>ABC, oxygen, IV, and glucose on arrival.</li><li>Record E, V, M separately; GCS ≤ 8 = protect the airway.</li><li>Hypoglycaemia: 25% dextrose 50 mL (or 10% 150–200 mL), recheck in 10 min; thiamine 100 mg IV without delaying glucose.</li><li>Opioids: titrated naloxone, watch re-sedation. Stove + several ill = carbon monoxide. Glibenclamide = admit for infusion.</li><li>GCS falls 2+ points → urgent review, CT, refer.</li></ul>"
  });

  /* ===================== 3. Gastroenteritis with dehydration in an infant ===================== */
  add({
    id: "ge-infant-samtse", chapter: "ge-child", chapterTitle: "Diarrhoea & Gastroenteritis — Children",
    title: "Eight stools a day", teaser: "An 11-month-old has had watery diarrhoea for two days. He drinks eagerly and his eyes are sunken. How much ORS, and when does a child need a drip?", specialty: "Paediatrics", hue: 195, level: 2, diff: 3, band: 3,
    badge: "ORS and Zinc", diagnosis: "Acute watery diarrhoea with some dehydration",
    patient: "Boy, 11 months, 8 kg", setting: "District hospital, Samtse",
    vitals: { Pulse: "140", Temp: "37.9 °C", Weight: "8 kg", Stools: "8 a day" }, start: 55, target: 12,
    decay: { grace: 7, every: 3, drop: 4, why: "Dehydration worsens with every stool." },
    objectives: [
      { t: "Classify dehydration by the IMNCI signs", stages: [2] },
      { t: "Give Plan B ORS correctly, with zinc and feeding", stages: [3, 4, 5, 6] },
      { t: "Give Plan C for severe dehydration and treat dysentery right", stages: [7, 8, 9] },
      { t: "Teach the four home rules", stages: [10] }
    ],
    pitfalls: [
      { id: "antibiotic-watery", t: "Antibiotics for watery diarrhoea." },
      { id: "antidiarrhoeal", t: "Antidiarrhoeals such as loperamide." },
      { id: "dextrose-iv", t: "IV 5% dextrose for dehydration." },
      { id: "dose-error", t: "A tenfold volume or dose error." }
    ],
    intro: "<p>An <b>11-month-old boy (8 kg)</b> has had <b>watery stools 8 times a day for 2 days</b> and has vomited twice. His mother is worried.</p>",
    stages: [
      { type: "history", q: "Ask.", hint: "Each step takes about 1 minute.", items: [
        { t: "Blood in the stool?", a: "<b>No blood.</b>", k: "key", min: 1, why: "Blood means dysentery, which changes treatment.", sec: "presentation" },
        { t: "Urine, vomiting, feeding", a: "Less urine; vomited twice; still breastfeeding.", k: "key", min: 1, why: "These help judge dehydration and feeding.", sec: "presentation" },
        { t: "Medicines already given", a: "A neighbour's 'diarrhoea syrup'.", k: "ok", min: 1, why: "Antidiarrhoeal mixtures are harmful in children.", sec: "drugs" }
      ] },
      { type: "exam", q: "Assess dehydration.", hint: "Each step takes about 1 minute.", items: [
        { t: "General condition", a: "<b>Restless and irritable.</b>", k: "key", min: 1, why: "Restless and irritable is a 'some dehydration' sign.", sec: "presentation" },
        { t: "Eyes", a: "<b>Sunken.</b>", k: "key", min: 1, why: "Sunken eyes are a dehydration sign.", sec: "presentation" },
        { t: "Offer a drink", a: "<b>Drinks eagerly, thirsty.</b>", k: "key", min: 1, why: "Eager drinking is a 'some dehydration' sign.", sec: "presentation" },
        { t: "Skin pinch", a: "Goes back slowly.", k: "ok", min: 1, why: "A slow pinch is a 'some dehydration' sign.", sec: "presentation" }
      ] },
      { type: "choose", tag: "Classify", q: "Restless, sunken eyes, drinks eagerly, skin pinch slow. How dehydrated?", sec: "presentation",
        teach: "IMNCI: two or more signs classify the child. Severe: lethargic, sunken eyes, drinks poorly, pinch very slow (over 2 s) → Plan C. Some: restless, sunken eyes, drinks eagerly, pinch slow → Plan B. Otherwise no dehydration → Plan A.",
        options: [
          { t: "Some dehydration: Plan B", ok: true, why: "He has several 'some dehydration' signs and none of the severe ones.", ref: "Bhutan IMNCI 2024; WHO" },
          { t: "No dehydration: Plan A at home", ok: false, harm: 15, why: "Two or more 'some' signs mean Plan B in the clinic." },
          { t: "Severe dehydration: Plan C", ok: false, harm: 10, why: "He is alert and drinks eagerly, so he is not severe." },
          { t: "Cannot classify without blood tests", ok: false, harm: 10, why: "Classification is clinical; most children need no tests." }
        ] },
      { type: "choose", tag: "Plan B", q: "He weighs 8 kg. How much ORS over 4 hours?", sec: "manage",
        teach: "Plan B: ORS 75 mL/kg over 4 hours in the clinic (8 kg = 600 mL; the 6–10 kg band is 400–700 mL), more if he wants it, then reassess.",
        options: [
          { t: "About 600 mL over 4 hours (75 mL/kg)", ok: true, why: "75 mL/kg × 8 kg = 600 mL.", ref: "Bhutan IMNCI 2024" },
          { t: "6,000 mL", ok: false, harm: 25, pit: "dose-error", why: "That is ten times the volume." },
          { t: "60 mL", ok: false, harm: 20, pit: "dose-error", why: "That is a tenth of the volume." },
          { t: "IV 5% dextrose instead", ok: false, harm: 25, pit: "dextrose-iv", why: "5% dextrose does not rehydrate, and he can drink ORS." }
        ] },
      { type: "choose", tag: "How", q: "He vomits after a big gulp. How should his mother give the ORS?", sec: "manage",
        teach: "Small sips by cup or spoon; if he vomits, wait 10 minutes and go slower. Keep breastfeeding. Ondansetron (single dose, over 6 months) or NG ORS only if vomiting prevents ORS in hospital.",
        options: [
          { t: "Small sips by cup or spoon; after vomiting wait 10 minutes and go slower; keep breastfeeding", ok: true, why: "Small frequent sips are kept down, and breastfeeding continues.", ref: "IMNCI 2024" },
          { t: "Stop ORS because he vomits", ok: false, harm: 20, why: "Vomiting usually settles with small sips; stopping lets dehydration worsen." },
          { t: "Stop breastfeeding during the illness", ok: false, harm: 20, why: "Feeding continues; starving worsens malnutrition." },
          { t: "Give sweet tea instead", ok: false, harm: 15, why: "Sugary drinks worsen diarrhoea." }
        ] },
      { type: "choose", tag: "Zinc", q: "Which zinc dose?", sec: "drugs",
        teach: "Zinc 20 mg daily (10 mg under 6 months) for 10–14 days for every child with diarrhoea; complete the course even when stools settle.",
        options: [
          { t: "Zinc 20 mg daily for 10–14 days", ok: true, why: "He is over 6 months, so 20 mg daily for 10–14 days.", ref: "Bhutan STG 2024 §12.4.1; IMNCI 2024" },
          { t: "Zinc 10 mg for 3 days", ok: false, harm: 10, why: "Over 6 months the dose is 20 mg, and the course is 10–14 days." },
          { t: "Stop zinc when the stools settle", ok: false, harm: 10, why: "The zinc course is 10–14 days even when stools settle." },
          { t: "No zinc needed", ok: false, harm: 10, why: "Zinc shortens the illness and is given to every child." }
        ] },
      { type: "choose", tag: "Medicines?", q: "His mother asks for 'medicine to stop the diarrhoea' and an antibiotic.", sec: "scenarios",
        teach: "No antibiotics for watery diarrhoea (except cholera) and no antidiarrhoeals such as loperamide. Explain that ORS replaces losses and zinc shortens the illness.",
        options: [
          { t: "Explain: ORS replaces losses, zinc shortens it; antidiarrhoeals and antibiotics are not needed", ok: true, why: "Antidiarrhoeals harm children, and antibiotics do not help watery diarrhoea.", ref: "WHO 2024; IMNCI 2024" },
          { t: "Loperamide syrup", ok: false, harm: 25, pit: "antidiarrhoeal", why: "Antimotility drugs are harmful in children." },
          { t: "Ciprofloxacin for 3 days", ok: false, harm: 15, pit: "antibiotic-watery", why: "Antibiotics are for dysentery and cholera, not watery diarrhoea." },
          { t: "Metronidazole", ok: false, harm: 15, pit: "antibiotic-watery", why: "Metronidazole is only for proven amoebiasis or giardiasis." }
        ] },
      { type: "choose", tag: "Plan C", q: "A different child: 2 years, 12 kg, lethargic, drinks poorly, pinch very slow. What fluid?", sec: "manage",
        teach: "Plan C: Ringer's lactate (or normal saline) 100 mL/kg. Child 12 months to 5 years: 30 mL/kg in 30 minutes, then 70 mL/kg in 2½ hours (infants: 1 hour then 5 hours). Reassess every 15–30 minutes. Never 5% dextrose alone.",
        options: [
          { t: "Ringer's lactate 360 mL in 30 minutes, then 840 mL over 2½ hours", ok: true, why: "30 mL/kg then 70 mL/kg for 12 kg: 360 mL then 840 mL.", ref: "IMNCI 2024" },
          { t: "5% dextrose 1,200 mL", ok: false, harm: 25, pit: "dextrose-iv", why: "5% dextrose alone does not rehydrate." },
          { t: "ORS 75 mL/kg over 4 hours", ok: false, harm: 20, why: "Severe dehydration needs IV Plan C." },
          { t: "Ringer's lactate 3,600 mL in 30 minutes", ok: false, harm: 30, pit: "dose-error", why: "That is ten times the first bolus." }
        ] },
      { type: "choose", tag: "Blood", q: "Another child has blood in the stool, is eating and is not dehydrated.", sec: "manage",
        teach: "Dysentery: ciprofloxacin 15 mg/kg twice daily for 3 days (co-trimoxazole at PHC); review in 2 days. Metronidazole is not for Shigella unless amoebiasis is proven.",
        options: [
          { t: "Ciprofloxacin 15 mg/kg twice daily for 3 days, review in 2 days", ok: true, why: "Shigella is the usual cause and ciprofloxacin is first line.", ref: "WHO 2024; IMNCI 2024" },
          { t: "Metronidazole for every bloody stool", ok: false, harm: 15, why: "Metronidazole is only for proven amoebiasis." },
          { t: "Amoxicillin", ok: false, harm: 15, why: "Amoxicillin is ineffective for Shigella." },
          { t: "No antibiotic for blood", ok: false, harm: 15, why: "Dysentery needs an antibiotic for Shigella." }
        ] },
      { type: "choose", tag: "Puffy eyes", q: "During Plan B the first boy's eyelids become puffy.", sec: "scenarios",
        teach: "Puffy eyelids during rehydration mean over-hydration: stop ORS, give breast milk or water, and reassess.",
        options: [
          { t: "Over-hydration: stop ORS, give breast milk or water, reassess", ok: true, why: "Puffy eyelids are a sign of too much fluid.", ref: "Chapter" },
          { t: "Give more ORS faster", ok: false, harm: 20, why: "More fluid worsens over-hydration." },
          { t: "An allergy: give an antihistamine", ok: false, harm: 10, why: "Puffy eyelids during rehydration are over-hydration." },
          { t: "Start IV fluids", ok: false, harm: 20, why: "He is over-hydrated, not dry." }
        ] },
      { type: "choose", tag: "Home", multi: true, q: "After 4 hours he is playful. What does his mother take home? Select all that apply.", sec: "manage",
        teach: "Plan A home rules: extra fluid (ORS 50–100 mL after each stool under 2 years), zinc for 10–14 days, continue feeding (an extra meal a day for 2 weeks), and know when to return (many stools, repeated vomiting, very thirsty, poor feeding, fever, blood, or not better in 5 days).",
        options: [
          { t: "ORS 50–100 mL after each loose stool, and two sachets with mixing shown", ok: true, why: "Under 2 years, 50–100 mL after each stool replaces losses.", ref: "IMNCI 2024" },
          { t: "Zinc to finish 10–14 days", ok: true, why: "The full zinc course shortens the illness." },
          { t: "Continue feeding, with an extra meal a day for 2 weeks", ok: true, why: "Feeding prevents malnutrition." },
          { t: "When to return: blood, repeated vomiting, poor drinking, fever, no better in 5 days", ok: true, why: "The mother knows the danger signs." },
          { t: "No food until the diarrhoea stops", ok: false, harm: 15, why: "Starving a child with diarrhoea worsens malnutrition." }
        ] }
    ],
    debrief: "<ul><li>Two signs classify: severe (Plan C), some (Plan B), none (Plan A).</li><li>Plan B: ORS 75 mL/kg over 4 h (8 kg = 600 mL), small sips, keep breastfeeding.</li><li>Zinc 20 mg (10 mg under 6 months) for 10–14 days. No antibiotics for watery diarrhoea; no loperamide.</li><li>Plan C: Ringer's lactate 100 mL/kg (child: 30 mL/kg in 30 min, 70 mL/kg in 2½ h); never 5% dextrose.</li><li>Dysentery: ciprofloxacin 15 mg/kg BD × 3 days. Puffy eyelids = over-hydration.</li></ul>"
  });

  /* ===================== 4. Acute fever without a focus ===================== */
  add({
    id: "afi-farmer-october", chapter: "afi-adult", chapterTitle: "Acute Fever Without a Focus",
    title: "Five days of fever in October", teaser: "A farmer has had fever and headache for five days after the monsoon. The first doctor found 'no focus'. Where do you look, which tests matter, and what can you give before the results?", specialty: "Infectious disease", hue: 90, level: 2, diff: 3, band: 3,
    badge: "Look for the Eschar", diagnosis: "Acute undifferentiated fever: probable scrub typhus",
    patient: "Man, 40 years, farmer", setting: "District hospital, Zhemgang",
    vitals: { Temp: "38.8 °C", Pulse: "102", BP: "116/72", RR: "18" }, start: 55, target: 42,
    decay: { grace: 37, every: 10, drop: 3, why: "Untreated scrub typhus can become severe." },
    objectives: [
      { t: "Think through the causes of fever without a focus in Bhutan", stages: [3] },
      { t: "Treat fever safely and start the right empirical antibiotic", stages: [4, 5, 6] },
      { t: "Adapt for pregnancy, danger signs and prolonged fever", stages: [7, 8, 9] }
    ],
    pitfalls: [
      { id: "no-eschar", t: "Not looking for an eschar." },
      { id: "nsaid", t: "NSAIDs before dengue is excluded." }
    ],
    intro: "<p>A <b>40-year-old farmer</b> from Zhemgang has had <b>fever and headache for 5 days</b> in October. A clinic found 'no focus' and gave paracetamol.</p>",
    stages: [
      { type: "history", q: "Ask about exposures.", hint: "Each step takes about 1 minute.", items: [
        { t: "Work and season", a: "<b>Cutting grass in the fields after the monsoon.</b>", k: "key", min: 1, why: "Field work after the monsoon points to scrub typhus.", sec: "overview" },
        { t: "Travel, floods, animals", a: "No travel south; no floods; no livestock contact.", k: "ok", min: 1, why: "Travel, floodwater and animals point to malaria, leptospirosis or brucellosis.", sec: "overview" },
        { t: "Bleeding, vomiting, confusion", a: "None.", k: "ok", min: 1, why: "These are danger signs.", sec: "glance" }
      ] },
      { type: "exam", q: "Examine carefully.", hint: "Each step takes about 1 minute.", items: [
        { t: "Groin, axilla and waistline", a: "<b>A small black eschar in the left groin</b>; tender nodes nearby.", k: "key", min: 1, why: "An eschar is easily missed unless you look in the groin, axilla and waist.", sec: "presentation" },
        { t: "Neck stiffness, rash, jaundice", a: "None.", k: "ok", min: 1, why: "These point to meningitis, dengue or leptospirosis.", sec: "presentation" },
        { t: "Liver and spleen", a: "Liver edge just palpable.", k: "ok", min: 1, why: "Organomegaly is part of the search for a cause.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Full blood count", tier: 1, tat: 30, a: "<b>Platelets 110,000</b>; white cells normal.", k: "key", why: "Low platelets occur in scrub typhus and dengue.", sec: "invest" },
        { t: "Malaria RDT", tier: 1, tat: 20, a: "Negative.", k: "key", why: "Malaria is tested in every acute fever.", sec: "invest" },
        { t: "Dengue NS1/IgM", tier: 2, tat: 60, a: "Negative.", k: "ok", why: "Dengue is excluded before NSAIDs are considered.", sec: "invest" },
        { t: "Scrub typhus IgM", tier: 2, tat: 90, a: "Pending.", k: "ok", why: "The test supports the diagnosis but must not delay treatment.", sec: "invest" },
        { t: "Liver tests", tier: 2, tat: 60, a: "ALT 120.", k: "ok", why: "Raised liver enzymes are common in scrub typhus.", sec: "invest" }
      ] },
      { type: "choose", tag: "Causes", multi: true, q: "Which causes must you consider for fever without a focus in Bhutan? Select all that apply.", sec: "overview",
        teach: "Common causes: viral illness, scrub typhus, dengue, enteric fever, malaria (south) and leptospirosis; brucellosis and Q fever with livestock. Fever over 2–3 weeks: TB, HIV, abscess, endocarditis, lymphoma, autoimmune disease.",
        options: [
          { t: "Scrub typhus", ok: true, why: "Field work after the monsoon with an eschar makes it likely.", ref: "Bhutan AUFI surveillance; chapter" },
          { t: "Dengue", ok: true, why: "Low platelets and fever keep dengue on the list until tested." },
          { t: "Malaria", ok: true, why: "Malaria is tested in every acute fever, especially in the south." },
          { t: "Enteric fever and leptospirosis", ok: true, why: "Both cause acute fever without a clear focus." },
          { t: "Appendicitis", ok: false, harm: 10, why: "Nothing in his story or examination suggests appendicitis." }
        ] },
      { type: "choose", tag: "Fever relief", q: "Dengue is not yet excluded at first. What can he take for fever?", sec: "manage",
        teach: "Paracetamol 1 g 6-hourly, fluids and rest; avoid NSAIDs until dengue is excluded, because they raise bleeding risk in dengue.",
        options: [
          { t: "Paracetamol 1 g 6-hourly, fluids and rest", ok: true, why: "Paracetamol is safe whatever the cause.", ref: "Chapter" },
          { t: "Ibuprofen", ok: false, harm: 20, pit: "nsaid", why: "NSAIDs in early fever can cause dengue bleeding." },
          { t: "Diclofenac injection", ok: false, harm: 25, pit: "nsaid", why: "NSAIDs and injections are avoided until dengue is excluded." },
          { t: "Paracetamol 4 g every 6 hours", ok: false, harm: 25, why: "That is four times the dose; 1 g 6-hourly is correct." }
        ] },
      { type: "choose", tag: "Treat", q: "Eschar, field work, low platelets, negative malaria and dengue tests. What do you give?", sec: "drugs",
        teach: "Probable scrub typhus: doxycycline 100 mg twice daily for 7 days; expect the fever to settle within 48 hours. In the monsoon with an eschar and no tests, give doxycycline empirically.",
        options: [
          { t: "Doxycycline 100 mg twice daily for 7 days; expect improvement within 48 hours", ok: true, why: "Doxycycline treats scrub typhus and leptospirosis.", ref: "Chapter" },
          { t: "Wait for the scrub IgM before treating", ok: false, harm: 20, why: "With an eschar in season, treat empirically." },
          { t: "Amoxicillin", ok: false, harm: 15, why: "Amoxicillin does not treat scrub typhus." },
          { t: "Chloroquine", ok: false, harm: 15, why: "Malaria is negative, and chloroquine does not treat scrub typhus." }
        ] },
      { type: "choose", tag: "Missed", q: "Why did the first clinic find 'no focus'?", sec: "pearls",
        teach: "Not looking for an eschar misses scrub typhus: examine the groin, axilla and waistline in every acute fever.",
        options: [
          { t: "No one looked in the groin, axilla and waist for an eschar", ok: true, why: "Eschars hide in skin folds; a careful look finds them.", ref: "Chapter" },
          { t: "Scrub typhus never has signs", ok: false, harm: 10, pit: "no-eschar", why: "The eschar is a key sign when looked for." },
          { t: "The eschar appears only after treatment", ok: false, harm: 10, why: "The eschar is present at presentation." },
          { t: "A focus is never found in fever", ok: false, harm: 10, why: "A careful examination often finds a focus." }
        ] },
      { type: "choose", tag: "Pregnancy", q: "A different patient: a pregnant woman with the same picture.", sec: "manage",
        teach: "In pregnancy or young children, azithromycin replaces doxycycline: 500 mg daily for 5 days.",
        options: [
          { t: "Azithromycin 500 mg daily for 5 days", ok: true, why: "Azithromycin is the alternative in pregnancy.", ref: "Chapter" },
          { t: "Doxycycline as usual", ok: false, harm: 15, why: "Azithromycin is used instead in pregnancy." },
          { t: "No antibiotic in pregnancy", ok: false, harm: 20, why: "Untreated scrub typhus harms mother and baby." },
          { t: "Azithromycin 5 g daily", ok: false, harm: 25, why: "That is ten times the dose." }
        ] },
      { type: "choose", tag: "Danger", q: "Another patient with fever is now confused, hypotensive and bleeding from the gums.", sec: "glance",
        teach: "Danger signs (shock, confusion, bleeding, jaundice, breathlessness) mean the sepsis pathway: ceftriaxone 2 g plus doxycycline, and artesunate if malaria is positive.",
        options: [
          { t: "Sepsis pathway with ceftriaxone 2 g plus doxycycline; artesunate if malaria is positive", ok: true, why: "Danger signs need broad cover for the likely causes at once.", ref: "Chapter" },
          { t: "Oral paracetamol and review tomorrow", ok: false, harm: 30, why: "Shock and confusion need the sepsis pathway now." },
          { t: "Ibuprofen for the fever", ok: false, harm: 25, pit: "nsaid", why: "NSAIDs are dangerous with bleeding and possible dengue." },
          { t: "Wait for all test results", ok: false, harm: 25, why: "Danger signs need treatment before results." }
        ] },
      { type: "choose", tag: "Prolonged", q: "A different patient has had fever for 3 weeks with no cause found.", sec: "overview",
        teach: "Fever lasting over 2–3 weeks: think TB, HIV, abscess, endocarditis, lymphoma and autoimmune disease (pyrexia of unknown origin).",
        options: [
          { t: "Look for TB, HIV, abscess, endocarditis, lymphoma and autoimmune disease", ok: true, why: "Prolonged fever has a different list of causes.", ref: "Chapter" },
          { t: "Keep giving paracetamol and wait", ok: false, harm: 15, why: "Prolonged fever needs a search for the cause." },
          { t: "Treat as a viral illness", ok: false, harm: 15, why: "Viral fevers rarely last 3 weeks." },
          { t: "A course of steroids", ok: false, harm: 20, why: "Steroids can hide TB and lymphoma." }
        ] }
    ],
    debrief: "<ul><li>Causes: viral, scrub typhus, dengue, enteric, malaria (south), leptospirosis; livestock: brucellosis, Q fever.</li><li>Look for an eschar in the groin, axilla and waist.</li><li>Paracetamol 1 g 6-hourly; no NSAIDs until dengue is excluded.</li><li>Scrub/lepto: doxycycline 100 mg BD × 7 days (azithromycin 500 mg × 5 days in pregnancy).</li><li>Danger signs: ceftriaxone 2 g + doxycycline (+ artesunate if malaria). Fever over 2–3 weeks: TB, HIV, abscess, endocarditis, lymphoma.</li></ul>"
  });

  /* ===================== 5. Cellulitis in a diabetic woman ===================== */
  add({
    id: "cellulitis-diabetic-sj", chapter: "ssti-adult", chapterTitle: "Skin and Soft-Tissue Infections — Adults",
    title: "A hot red leg", teaser: "A woman with diabetes has a hot, red, swollen leg and cracked skin between her toes. Five days of a cheap pill — or is this the rare infection that needs a surgeon today?", specialty: "General medicine", hue: 10, level: 2, diff: 3, band: 3,
    badge: "Mark the Edge", diagnosis: "Lower-leg cellulitis (Eron class II) entering through tinea pedis",
    patient: "Woman, 58 years, diabetes", setting: "District hospital, Samdrup Jongkhar",
    vitals: { Temp: "38.4 °C", Pulse: "96", BP: "128/80", Leg: "hot, red, swollen" }, start: 55, target: 14,
    decay: { grace: 9, every: 5, drop: 3, why: "Untreated cellulitis spreads." },
    objectives: [
      { t: "Classify cellulitis and choose the right antibiotic and length", stages: [3, 4] },
      { t: "Give supportive care, treat the portal and judge early spread", stages: [5, 6, 7] },
      { t: "Drain abscesses, spot necrotising infection and prevent recurrence", stages: [8, 9, 10] }
    ],
    pitfalls: [
      { id: "long-course", t: "10–14-day courses for simple cellulitis." },
      { id: "no-drain", t: "Antibiotics without draining pus." },
      { id: "missed-nf", t: "Missing necrotising infection." },
      { id: "bilateral", t: "Calling bilateral red legs cellulitis." }
    ],
    intro: "<p>A <b>58-year-old woman with diabetes</b> has had a <b>hot, red, swollen lower leg for 2 days</b> with fever. She has itchy cracked skin between her toes.</p>",
    stages: [
      { type: "history", q: "Ask.", hint: "Each step takes about 1 minute.", items: [
        { t: "Speed of spread and pain", a: "Spread slowly over 2 days; <b>pain matches the redness</b>.", k: "key", min: 1, why: "Pain far worse than the skin, or rapid spread, suggests necrotising infection.", sec: "presentation" },
        { t: "Diabetes control and previous episodes", a: "Diabetes for 8 years; first episode.", k: "ok", min: 1, why: "Diabetes is a comorbidity that raises the Eron class.", sec: "presentation" },
        { t: "Portal of entry", a: "<b>Itchy cracked skin between the toes.</b>", k: "key", min: 1, why: "Toe-web tinea is a common portal of entry.", sec: "glance" }
      ] },
      { type: "exam", q: "Examine.", hint: "Each step takes about 1 minute.", items: [
        { t: "Mark the edge with a pen and the time", a: "<b>Edge marked</b>: red area 12 cm.", k: "key", min: 1, why: "A marked edge shows spread at review.", sec: "glance" },
        { t: "Fluctuation, bullae, crepitus, numbness", a: "<b>None.</b>", k: "key", min: 1, why: "Their absence argues against abscess and necrotising infection.", sec: "presentation" },
        { t: "The other leg", a: "Normal.", k: "ok", min: 1, why: "Cellulitis is rarely bilateral.", sec: "pearls" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Capillary glucose", tier: 1, tat: 2, a: "Raised.", k: "key", why: "Check glucose in skin infections, especially with diabetes.", sec: "invest" },
        { t: "CBC and creatinine", tier: 2, tat: 30, a: "White cells mildly raised; creatinine normal.", k: "ok", why: "Bloods are checked in Eron class II or above.", sec: "invest" },
        { t: "MRI of the leg", tier: 3, tat: 120, a: "Not available; not needed.", k: "low", why: "Imaging is for gas or deep collections, not simple cellulitis.", sec: "invest" }
      ] },
      { type: "choose", tag: "Classify", q: "Hot red leg, fever, diabetes, tinea between the toes, no fluctuation or crepitus.", sec: "presentation",
        teach: "Eron classes: I well, no comorbidity; II systemically unwell or comorbidity; III significant systemic upset or limb-threatening; IV sepsis or necrotising infection. Her diabetes and mild systemic upset make this class II, entering through tinea pedis.",
        options: [
          { t: "Cellulitis, Eron class II, entering through tinea pedis", ok: true, why: "Diabetes and fever with a stable BP make class II.", ref: "Chapter (Eron)" },
          { t: "Necrotising fasciitis", ok: false, harm: 10, why: "Pain matches the skin, and there are no bullae, crepitus or shock." },
          { t: "Deep vein thrombosis", ok: false, harm: 10, why: "DVT causes less redness and usually no fever." },
          { t: "An abscess", ok: false, harm: 10, why: "There is no fluctuation, so there is no pus to drain." }
        ] },
      { type: "choose", tag: "Antibiotic", q: "She is well enough for oral treatment. Which antibiotic, and for how long?", sec: "manage",
        teach: "Cellulitis: oral cefalexin 500 mg 8-hourly or cloxacillin 500 mg 6-hourly for 5 days; penicillin allergy: doxycycline 100 mg 12-hourly. IV cloxacillin 2 g 6-hourly or ceftriaxone 2 g daily for Eron II–III who need IV. Extend only if needed.",
        options: [
          { t: "Cefalexin 500 mg 8-hourly (or cloxacillin 500 mg 6-hourly) for 5 days", ok: true, why: "Most cellulitis is streptococcal and responds to 5 days of a penicillin.", ref: "Chapter; Bhutan STG 2024 §16.1.2" },
          { t: "Cefalexin for 14 days", ok: false, harm: 10, pit: "long-course", why: "5 days is enough; long courses add resistance and side effects." },
          { t: "IV meropenem", ok: false, harm: 15, why: "Broad-spectrum carbapenems are for necrotising infection, not simple cellulitis." },
          { t: "No antibiotic: just elevate", ok: false, harm: 15, why: "Cellulitis with fever needs an antibiotic." }
        ] },
      { type: "choose", tag: "Supportive", multi: true, q: "What else? Select all that apply.", sec: "manage",
        teach: "Elevate the limb, give analgesia, treat tinea, oedema and wounds, check glucose, and review at 48–72 hours.",
        options: [
          { t: "Elevate the leg and give analgesia", ok: true, why: "Elevation reduces swelling and speeds recovery.", ref: "Chapter" },
          { t: "Treat the toe-web tinea", ok: true, why: "Treating the portal prevents recurrence." },
          { t: "Control her glucose", ok: true, why: "High glucose slows healing of infection." },
          { t: "Review at 48–72 hours", ok: true, why: "Review shows whether the treatment is working." },
          { t: "A tight bandage on the red leg now", ok: false, harm: 10, why: "Compression is for after recovery in recurrent leg cellulitis." }
        ] },
      { type: "choose", tag: "Day 1", q: "Next day the redness has spread 1 cm beyond the pen mark. She feels better.", sec: "scenarios",
        teach: "Redness often spreads a little on day 1 of antibiotics (toxin-mediated); review at 48–72 hours unless she is unwell.",
        options: [
          { t: "Continue, and review at 48–72 hours unless she becomes unwell", ok: true, why: "Slight early spread is common and does not mean failure.", ref: "Chapter" },
          { t: "Switch to IV meropenem", ok: false, harm: 15, why: "Early spread with a well patient does not need escalation." },
          { t: "Add two more antibiotics", ok: false, harm: 15, why: "Early spread is usually toxin-mediated." },
          { t: "Send for surgery", ok: false, harm: 15, why: "She has no features of necrotising infection." }
        ] },
      { type: "choose", tag: "Both legs", q: "A different patient: both lower legs red, itchy and brownish for months, no fever.", sec: "pearls",
        teach: "Bilateral red legs are usually venous (stasis) eczema, not cellulitis, which is rarely bilateral.",
        options: [
          { t: "Probably venous eczema: cellulitis is rarely bilateral", ok: true, why: "Chronic, itchy, brownish bilateral changes fit venous eczema.", ref: "Chapter" },
          { t: "Bilateral cellulitis: IV antibiotics", ok: false, harm: 15, pit: "bilateral", why: "Calling bilateral red legs cellulitis leads to needless antibiotics." },
          { t: "Necrotising fasciitis", ok: false, harm: 15, why: "Months of itchy changes without fever are not necrotising infection." },
          { t: "Gout in both legs", ok: false, harm: 10, why: "Gout is centred on a joint." }
        ] },
      { type: "choose", tag: "Abscess", q: "Another patient has a 4 cm fluctuant, tender swelling on the thigh, with no spreading redness.", sec: "manage",
        teach: "Pus needs a knife more than a pill: incise and drain under local anaesthetic. Antibiotics only with cellulitis over 5 cm, systemic signs, face, hand or perineum, immunosuppression, extremes of age or failed drainage.",
        options: [
          { t: "Incise and drain under local anaesthetic; no antibiotic needed", ok: true, why: "Drainage cures a simple abscess.", ref: "Chapter" },
          { t: "Antibiotics alone", ok: false, harm: 15, pit: "no-drain", why: "Without drainage the abscess persists." },
          { t: "A needle aspiration and 14 days of antibiotics", ok: false, harm: 10, why: "Adequate incision and drainage is the treatment." },
          { t: "Leave it to burst", ok: false, harm: 15, why: "Pus should be drained, not left to burst." }
        ] },
      { type: "choose", tag: "Danger", q: "A man has a red leg with pain far worse than it looks, dusky skin, blisters and pulse 128.", sec: "glance",
        teach: "Pain out of proportion, rapid spread, dusky skin, bullae, crepitus or shock mean necrotising soft-tissue infection: resuscitate, broad IV cover, and urgent surgical debridement. Never delay surgery for imaging.",
        options: [
          { t: "Necrotising infection: resuscitate, broad IV antibiotics and a surgeon today", ok: true, why: "Urgent debridement is the life-saving step.", ref: "Chapter" },
          { t: "Oral cefalexin and review in 3 days", ok: false, harm: 35, pit: "missed-nf", why: "Necrotising infection kills without surgery." },
          { t: "CT first, then decide", ok: false, harm: 25, why: "Never delay surgery for imaging in suspected necrotising infection." },
          { t: "Elevate and give painkillers", ok: false, harm: 30, pit: "missed-nf", why: "Pain out of proportion is the warning sign, not something to mask." }
        ] },
      { type: "choose", tag: "Recurrent boils", q: "A young man keeps getting boils.", sec: "manage",
        teach: "Recurrent boils: check glucose; decolonise the household with mupirocin to the nostrils twice daily for 5 days and chlorhexidine washes; avoid shaving legs.",
        options: [
          { t: "Check glucose and decolonise: nasal mupirocin twice daily for 5 days and chlorhexidine washes", ok: true, why: "Diabetes and staphylococcal carriage drive recurrent boils.", ref: "Chapter; Bhutan STG 2024" },
          { t: "A long course of antibiotics every month", ok: false, harm: 15, why: "Decolonisation and treating the cause are the approach." },
          { t: "Nothing: boils are normal", ok: false, harm: 10, why: "Recurrence has a cause to find." },
          { t: "Shave the area daily", ok: false, harm: 10, why: "Shaving spreads the infection." }
        ] }
    ],
    debrief: "<ul><li>Mark the edge; look for the portal (tinea); check glucose; Eron class guides route.</li><li>Cellulitis: cefalexin 500 mg 8-hourly or cloxacillin 500 mg 6-hourly × 5 days; IV cloxacillin 2 g or ceftriaxone 2 g if needed.</li><li>Elevate; treat tinea; slight day-1 spread is common; review 48–72 h. Bilateral red legs are usually venous eczema.</li><li>Abscess: incise and drain. Pain out of proportion, bullae, crepitus, shock = necrotising: surgeon today.</li><li>Recurrent boils: glucose, nasal mupirocin 5 days, chlorhexidine.</li></ul>"
  });
})();
