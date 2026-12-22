/* Clinical Quest cases, set 423 (22 Dec 2026, session fac334e4): HEAD OF DEPARTMENT band 7 — gastroenterology and
   hepatology services (batch 4, set 3). Metronidazole-plus-ciprofloxacin for every loose motion, lifelong PPIs and
   ranitidine, cholangitis treated with antibiotics alone, 'fatty liver is harmless' reports, and silent hepatitis B
   in families. Every finding, threshold and dose is taken from the named chapter (js/pages/<chapter>.js); the STG's
   7-day ciprofloxacin, ranitidine/metoclopramide, ampicillin for cholecystitis and the paracetamol-versus-ibuprofen
   advice in acute hepatitis are flagged. */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;

  /* ===================== 1. Adult gastroenteritis ===================== */
  add({
    id: "hod-ge-adult-ors-dysentery-cipro-cholera-doxy-no-loperamide", chapter: "ge-adult", chapterTitle: "Diarrhoea & Gastroenteritis — Adults",
    title: "Metronidazole and ciprofloxacin for everyone", teaser: "Your medical OPD gives metronidazole plus ciprofloxacin for every loose motion. A 70-year-old diabetic sent home with 'gastroenteritis' had an inferior MI; a man with bloody diarrhoea got loperamide and became toxic; a patient on furosemide and enalapril developed AKI; and 40 wedding guests fell ill with nobody notified.", specialty: "Gastroenterology / Public health / Leadership", hue: 35, level: 3, diff: 5, band: 7,
    badge: "Stools Not Antibiotics", diagnosis: "Adult diarrhoea care failures",
    patient: "A medical OPD and emergency department", setting: "Regional referral hospital",
    vitals: { "Antibiotics for watery diarrhoea": "most", "Missed MI": "1", "Loperamide in dysentery": "1", "Outbreak notified": "no" }, start: 55, target: 72,
    decay: { grace: 67, every: 5, drop: 4, why: "Dehydration, missed mimics and outbreaks cost lives." },
    objectives: [
      { t: "Assess and rehydrate", stages: [3, 4] },
      { t: "Antibiotics only when needed", stages: [5, 6] },
      { t: "Mimics and outbreaks", stages: [7] }
    ],
    pitfalls: [
      { id: "abx", t: "Antibiotics or loperamide given wrongly." },
      { id: "miss", t: "Missing mimics, AKI or outbreaks." }
    ],
    intro: "<p><b>Antibiotics for every loose motion</b>, a missed MI and an un-notified outbreak.</p>",
    stages: [
      { type: "history", q: "Review.", hint: "Each step takes about 1 minute.", items: [
        { t: "The missed MI", a: "<b>70-year-old diabetic with vomiting and 'gastroenteritis'; no ECG or glucose.</b>", k: "key", min: 1, why: "In older or diabetic patients check glucose, ECG and abdomen first.", sec: "pearls" },
        { t: "The AKI", a: "<b>On furosemide and enalapril; continued while dehydrated; creatinine doubled.</b>", k: "key", min: 1, why: "Sick-day rules: hold both drugs, give fluids, recheck in 24–48 h.", sec: "scenarios" }
      ] },
      { type: "exam", q: "Assessment check.", hint: "Each step takes about 1 minute.", items: [
        { t: "Hydration", a: "<b>Only skin pinch recorded; no lying and standing pulse or BP.</b>", k: "key", min: 1, why: "Postural pulse and BP find dehydration skin pinch misses.", sec: "pearls" }
      ] },
      { type: "tests", q: "Data.", items: [
        { t: "Prescribing audit", tier: 1, tat: 60, a: "<b>Most watery diarrhoea got metronidazole plus ciprofloxacin.</b>", k: "key", why: "Fluids save lives; antibiotics rarely do in watery diarrhoea.", sec: "pearls" }
      ] },
      { type: "choose", tag: "Fluids", q: "Severe dehydration, BP 80/50.", sec: "glance",
        teach: "ORS 200–400 mL per stool; some dehydration 75 mL/kg over 4 h; severe: Ringer's lactate 30 mL/kg in 30 min, then 70 mL/kg over 3 h (care in heart failure or CKD).",
        options: [
          { t: "Ringer's lactate 30 mL/kg in 30 minutes, then 70 mL/kg over 3 hours, watching for overload", ok: true, why: "Rapid volume replacement reverses shock.", ref: "WHO; ge-adult chapter" },
          { t: "ORS by mouth alone", ok: false, harm: 15, pit: "miss", why: "Shock needs IV fluid first." },
          { t: "Ringer's lactate 300 mL/kg in 30 minutes", ok: false, harm: 25, pit: "miss", why: "That is tenfold the 30 mL/kg bolus." },
          { t: "Maintenance fluids at 1 litre a day", ok: false, harm: 20, pit: "miss", why: "Far too little for severe dehydration." }
        ] },
      { type: "choose", tag: "Sick day", multi: true, q: "Standard assessment — select all.", sec: "pearls",
        teach: "Check hydration (lying and standing), blood, fever, pain, duration, others ill. Ask about recent antibiotics (C. difficile). Hold ACE inhibitor, diuretic, metformin while dehydrated. Older or diabetic: glucose, ECG and abdomen.",
        options: [
          { t: "Lying and standing pulse and BP", ok: true, why: "Finds dehydration skin pinch misses.", ref: "ge-adult chapter" },
          { t: "Hold ACE inhibitor, diuretic and metformin while dehydrated", ok: true, why: "Sick-day rules prevent AKI and lactic acidosis.", ref: "ge-adult chapter" },
          { t: "Glucose, ECG and abdominal exam in older or diabetic patients", ok: true, why: "MI, DKA and appendicitis mimic gastroenteritis.", ref: "ge-adult chapter" },
          { t: "Continue all usual medicines unchanged", ok: false, harm: 15, pit: "miss", why: "Dehydration plus ACE inhibitor and diuretic cause AKI." }
        ] },
      { type: "choose", tag: "Dysentery", q: "Bloody diarrhoea with fever.", sec: "glance",
        teach: "Antibiotics only for dysentery, cholera with dehydration, severe illness, immunocompromise, elderly with fever. Dysentery: ciprofloxacin 500 mg BD (STG 7 days; WHO/IDSA 3 days); azithromycin if pregnant or resistant. Never loperamide with blood or fever. Flag the course-length difference.",
        options: [
          { t: "Ciprofloxacin 500 mg twice daily (3 days internationally; STG says 7 — flag it), with fluids and no loperamide", ok: true, why: "Dysentery is an antibiotic indication; loperamide risks toxicity.", ref: "STG §8.1.2; WHO; IDSA" },
          { t: "Loperamide to stop the stools", ok: false, harm: 20, pit: "abx", why: "Antimotility in dysentery risks toxic megacolon." },
          { t: "Ciprofloxacin 5,000 mg twice daily", ok: false, harm: 25, pit: "abx", why: "That is tenfold the 500 mg dose." },
          { t: "No antibiotic for bloody diarrhoea with fever", ok: false, harm: 15, pit: "abx", why: "Dysentery with fever needs treatment." }
        ] },
      { type: "choose", tag: "Cholera", q: "Rice-water stools with dehydration in an outbreak; one patient is pregnant.", sec: "glance",
        teach: "Cholera: doxycycline 300 mg single dose; azithromycin 1 g single dose in pregnancy. Oral azithromycin isn't on NEML 2025 — flag for programme supply.",
        options: [
          { t: "Rehydrate plus doxycycline 300 mg single dose, and azithromycin 1 g single dose for the pregnant woman", ok: true, why: "Single doses shorten cholera; avoid doxycycline in pregnancy.", ref: "WHO/MSF; ge-adult chapter" },
          { t: "Doxycycline for the pregnant woman too", ok: false, harm: 15, pit: "abx", why: "Use azithromycin in pregnancy." },
          { t: "Doxycycline 3,000 mg once", ok: false, harm: 25, pit: "abx", why: "That is tenfold the 300 mg dose." },
          { t: "Antibiotics instead of fluids", ok: false, harm: 20, pit: "abx", why: "Fluids are what save lives." }
        ] },
      { type: "choose", tag: "Mimics", q: "Wedding guests ill 2–4 hours after a meal; another patient has diarrhoea for 2 months with weight loss.", sec: "scenarios",
        teach: "Toxin food poisoning (S. aureus, B. cereus): supportive care; notify for food-safety investigation. Two months with weight loss is not gastroenteritis: stool ova/cysts, HIV, TSH, coeliac, colonoscopy if over 45 or blood. Diarrhoea after antibiotics with WBC 25,000: C. difficile — stop antibiotic, test, oral vancomycin.",
        options: [
          { t: "Supportive care and notify the outbreak; investigate the chronic case for other causes (stool, HIV, TSH, coeliac, colonoscopy if over 45)", ok: true, why: "Outbreaks need notification; chronic diarrhoea isn't gastroenteritis.", ref: "ge-adult chapter" },
          { t: "Antibiotics for all wedding guests", ok: false, harm: 10, pit: "abx", why: "Toxin illness needs supportive care only." },
          { t: "Treat the chronic case as gastroenteritis again", ok: false, harm: 15, pit: "miss", why: "Misses HIV, thyroid, coeliac or cancer." },
          { t: "No need to notify", ok: false, harm: 15, pit: "miss", why: "Food-safety investigation prevents more cases." }
        ] }
    ],
    debrief: `<ul><li>Postural pulse/BP; older or diabetic → glucose, ECG, abdomen; sick-day rules (hold ACEi, diuretic, metformin).</li>
      <li>Severe: <b>Ringer's 30 mL/kg in 30 min, then 70 mL/kg over 3 h</b>; ORS 200–400 mL per stool.</li>
      <li>Antibiotics only for dysentery (cipro 500 mg BD; STG 7 d vs 3 d — flagged), cholera (doxy 300 mg once; azithro 1 g in pregnancy), severe illness.</li>
      <li><b>No loperamide with blood or fever</b>; notify outbreaks; chronic diarrhoea needs a work-up.</li></ul>`
  });

  /* ===================== 2. GERD ===================== */
  add({
    id: "hod-gerd-ppi-8wk-step-down-ecg-alarm-endoscopy-famotidine", chapter: "gerd-adult", chapterTitle: "Gastro-oesophageal Reflux Disease — Adults",
    title: "Lifelong omeprazole", teaser: "Half your medical OPD patients are on omeprazole 20 mg twice daily with no review in years. A 58-year-old's 'reflux' chest pain was unstable angina; a 65-year-old with new dyspepsia and weight loss had oesophageal cancer found late; the pharmacy still asks for ranitidine; and metoclopramide is given routinely.", specialty: "Gastroenterology / Leadership", hue: 30, level: 3, diff: 5, band: 7,
    badge: "Test Before Lifelong PPI", diagnosis: "Reflux disease care failures",
    patient: "A medical OPD's reflux prescribing", setting: "Regional referral hospital",
    vitals: { "PPI never reviewed": "many", "Angina called reflux": "1", "Late cancer": "1", "Ranitidine requested": "yes" }, start: 55, target: 72,
    decay: { grace: 67, every: 5, drop: 4, why: "Missed angina and cancer hide behind 'reflux'." },
    objectives: [
      { t: "Exclude danger", stages: [3, 4] },
      { t: "Treat and step down", stages: [5, 6] },
      { t: "Medicine choices", stages: [7] }
    ],
    pitfalls: [
      { id: "danger", t: "Missing angina or alarm features." },
      { id: "ppi", t: "Wrong PPI use or outdated drugs." }
    ],
    intro: "<p><b>Lifelong PPIs</b>, missed angina and a late cancer.</p>",
    stages: [
      { type: "history", q: "Review.", hint: "Each step takes about 1 minute.", items: [
        { t: "The angina", a: "<b>Chest burning on exertion; called reflux; no ECG.</b>", k: "key", min: 1, why: "Chest pain needs a heart check first.", sec: "pearls" },
        { t: "The cancer", a: "<b>65, new dyspepsia, weight loss, dysphagia; PPI for months.</b>", k: "key", min: 1, why: "Alarm features need endoscopy.", sec: "glance" }
      ] },
      { type: "exam", q: "Prescribing check.", hint: "Each step takes about 1 minute.", items: [
        { t: "PPIs", a: "<b>20 mg twice daily for years; no step-down; metoclopramide added.</b>", k: "key", min: 1, why: "Once daily for 8 weeks, then step down.", sec: "glance" }
      ] },
      { type: "tests", q: "Data.", items: [
        { t: "Formulary", tier: 1, tat: 60, a: "<b>Ranitidine withdrawn 2020; famotidine on NEML.</b>", k: "key", why: "Use famotidine for step-down.", sec: "glance" }
      ] },
      { type: "choose", tag: "Chest pain", q: "Exertional chest burning in a 58-year-old smoker.", sec: "pearls",
        teach: "Chest pain needs a heart check first — calling angina reflux misses MI. ECG first.",
        options: [
          { t: "ECG and cardiac assessment before labelling it reflux", ok: true, why: "Angina can feel like heartburn.", ref: "gerd-adult chapter" },
          { t: "Trial of PPI first", ok: false, harm: 20, pit: "danger", why: "A PPI trial missed unstable angina." },
          { t: "Antacid and reassure", ok: false, harm: 20, pit: "danger", why: "Reassurance misses a cardiac cause." },
          { t: "Endoscopy first", ok: false, harm: 10, pit: "danger", why: "Exclude the heart before endoscopy." }
        ] },
      { type: "choose", tag: "Alarm", multi: true, q: "Endoscopy if — select all.", sec: "glance",
        teach: "Endoscopy if dysphagia, weight loss, bleeding, anaemia, vomiting, or age over 60 with new symptoms. Typical reflux needs no tests.",
        options: [
          { t: "Dysphagia or weight loss", ok: true, why: "Possible oesophageal or gastric cancer.", ref: "ACG 2022" },
          { t: "Bleeding, anaemia or persistent vomiting", ok: true, why: "Alarm features need endoscopy.", ref: "gerd-adult chapter" },
          { t: "Age over 60 with new symptoms", ok: true, why: "Older age carries higher cancer risk.", ref: "gerd-adult chapter" },
          { t: "Every young patient with typical heartburn", ok: false, harm: 5, pit: "ppi", why: "Typical reflux needs no tests." }
        ] },
      { type: "choose", tag: "Treat", q: "Typical heartburn, no alarm features.", sec: "glance",
        teach: "Omeprazole 20 mg once daily before breakfast for 8 weeks + lifestyle; twice daily only if partial response; then step down. STG says 20 mg BD for 1 month — flag.",
        options: [
          { t: "Omeprazole 20 mg once daily before breakfast for 8 weeks with lifestyle advice, then step down (STG's twice daily flagged)", ok: true, why: "Lowest effective dose, reviewed.", ref: "ACG 2022; gerd-adult chapter" },
          { t: "Omeprazole 200 mg daily", ok: false, harm: 25, pit: "ppi", why: "That is tenfold the 20 mg dose." },
          { t: "Omeprazole after dinner", ok: false, harm: 5, pit: "ppi", why: "Works best before breakfast." },
          { t: "Twice daily for life from day one", ok: false, harm: 10, pit: "ppi", why: "Start once daily and step down." }
        ] },
      { type: "choose", tag: "Review", q: "Years of PPI without review.", sec: "scenarios",
        teach: "Try step-down; check indication. Lifelong PPI without review causes side effects and cost.",
        options: [
          { t: "Check the indication and step down to the lowest effective dose or on-demand use", ok: true, why: "Reduces side effects and cost.", ref: "gerd-adult chapter" },
          { t: "Continue indefinitely", ok: false, harm: 10, pit: "ppi", why: "Side effects and cost without review." },
          { t: "Double the dose", ok: false, harm: 10, pit: "ppi", why: "No indication to increase." },
          { t: "Stop abruptly without plan", ok: false, harm: 5, pit: "ppi", why: "Plan a step-down instead." }
        ] },
      { type: "choose", tag: "Drugs", q: "Ranitidine and metoclopramide?", sec: "glance",
        teach: "Ranitidine was withdrawn in 2020 — use famotidine 20 mg BD or 40 mg at night. Metoclopramide is not recommended for GERD (no benefit, neurological side effects) — the STG lists it; flag.",
        options: [
          { t: "Famotidine 20 mg twice daily or 40 mg at night instead of ranitidine; no metoclopramide (flag the STG)", ok: true, why: "Ranitidine is withdrawn; metoclopramide adds harm.", ref: "gerd-adult chapter" },
          { t: "Keep ranitidine", ok: false, harm: 10, pit: "ppi", why: "Withdrawn worldwide in 2020." },
          { t: "Metoclopramide for every reflux patient", ok: false, harm: 15, pit: "ppi", why: "No benefit, neurological side effects." },
          { t: "Famotidine 400 mg at night", ok: false, harm: 25, pit: "ppi", why: "That is tenfold the 40 mg dose." }
        ] }
    ],
    debrief: `<ul><li>Chest pain → <b>ECG first</b>; alarm features (dysphagia, weight loss, bleeding, anaemia, vomiting, >60 new) → endoscopy.</li>
      <li><b>Omeprazole 20 mg once daily before breakfast × 8 weeks</b>, then step down (STG BD — flagged).</li>
      <li>Review long-term PPIs; famotidine replaces ranitidine; no metoclopramide.</li></ul>`
  });

  /* ===================== 3. Gallstones ===================== */
  add({
    id: "hod-gallstones-tg18-cholangitis-drain-early-chole-ceftriaxone", chapter: "gallstones-adult", chapterTitle: "Gallstones, Cholecystitis & Cholangitis — Adults",
    title: "Antibiotics alone for cholangitis", teaser: "A man with fever, jaundice and right upper quadrant pain got IV ampicillin for five days in your surgical ward; he became confused and hypotensive before transfer for ERCP and died. Your audit also finds silent stones operated on, cholecystitis patients sent home for surgery 'in 12 weeks' and readmitted, and diclofenac given in CKD.", specialty: "Surgery / Leadership", hue: 50, level: 3, diff: 5, band: 7,
    badge: "Colic Then Cholecystectomy", diagnosis: "Gallstone disease care failures",
    patient: "A surgical ward's biliary pathway", setting: "Regional referral hospital",
    vitals: { "Cholangitis death": "1", "Silent stones operated": "several", "Delayed surgery readmissions": "many", "NSAID in CKD": "yes" }, start: 55, target: 72,
    decay: { grace: 67, every: 5, drop: 4, why: "Undrained cholangitis kills; delayed surgery readmits." },
    objectives: [
      { t: "Recognise the three dangers", stages: [3, 4] },
      { t: "Antibiotics and drainage", stages: [5, 6] },
      { t: "Surgery timing", stages: [7] }
    ],
    pitfalls: [
      { id: "chol", t: "Cholangitis without drainage." },
      { id: "surg", t: "Wrong surgery timing, silent-stone surgery or unsafe NSAIDs." }
    ],
    intro: "<p><b>A cholangitis death</b> on antibiotics alone, and delayed cholecystectomy.</p>",
    stages: [
      { type: "history", q: "Review.", hint: "Each step takes about 1 minute.", items: [
        { t: "The death", a: "<b>Fever, jaundice, RUQ pain; ampicillin 5 days; then confusion and shock.</b>", k: "key", min: 1, why: "Fever + jaundice = cholangitis; drainage is the cure.", sec: "pearls" },
        { t: "Readmissions", a: "<b>Cholecystitis sent home for surgery in 6–12 weeks.</b>", k: "key", min: 1, why: "Early laparoscopic cholecystectomy prevents readmissions.", sec: "pearls" }
      ] },
      { type: "exam", q: "Ward check.", hint: "Each step takes about 1 minute.", items: [
        { t: "Analgesia", a: "<b>Diclofenac given in CKD and late pregnancy.</b>", k: "key", min: 1, why: "Use paracetamol or morphine instead.", sec: "pearls" }
      ] },
      { type: "tests", q: "Data.", items: [
        { t: "ERCP access", tier: 1, tat: 60, a: "<b>ERCP, MRCP and EUS mainly at the national referral hospital.</b>", k: "key", why: "Cholangitis usually needs transfer.", sec: "glance" }
      ] },
      { type: "choose", tag: "Recognise", q: "Which is which?", sec: "glance",
        teach: "Colic: constant pain 30 min to a few hours, no fever. Cholecystitis: pain over 6 h, fever, Murphy's, raised WCC, thick-walled gallbladder. Cholangitis: fever + jaundice + RUQ pain (Charcot); with confusion and shock (Reynolds) a septic emergency. ECG in older or diabetic patients.",
        options: [
          { t: "Colic is constant pain under 6 hours without fever; cholecystitis adds fever and Murphy's sign; fever with jaundice is cholangitis", ok: true, why: "Each needs a different urgency.", ref: "TG18; gallstones-adult chapter" },
          { t: "Biliary colic comes and goes in waves", ok: false, harm: 5, pit: "surg", why: "It is constant, not colicky." },
          { t: "Jaundice and fever is just cholecystitis", ok: false, harm: 20, pit: "chol", why: "It is cholangitis until proven otherwise." },
          { t: "No ECG needed for gallbladder pain", ok: false, harm: 15, pit: "surg", why: "Older or diabetic patients may have MI." }
        ] },
      { type: "choose", tag: "Analgesia", q: "Biliary colic in a patient with CKD.", sec: "pearls",
        teach: "NSAID first (diclofenac 75 mg IM, max 150 mg/day) if no contraindication; avoid in CKD, ulcer, late pregnancy — use paracetamol or morphine (2.5–5 mg IV titrated).",
        options: [
          { t: "Paracetamol or titrated IV morphine 2.5–5 mg, avoiding diclofenac", ok: true, why: "NSAIDs cause AKI in kidney disease.", ref: "gallstones-adult chapter" },
          { t: "Diclofenac 75 mg IM", ok: false, harm: 15, pit: "surg", why: "Avoid NSAIDs in kidney disease." },
          { t: "Morphine 25–50 mg IV", ok: false, harm: 25, pit: "surg", why: "That is tenfold the 2.5–5 mg dose." },
          { t: "Withhold analgesia until diagnosed", ok: false, harm: 10, why: "Analgesia doesn't mask diagnosis." }
        ] },
      { type: "choose", tag: "Antibiotics", q: "Cholecystitis or cholangitis antibiotics.", sec: "glance",
        teach: "Ceftriaxone 2 g daily ± metronidazole 500 mg 8-hourly (severe, elderly, post-procedure); piperacillin–tazobactam 4.5 g 6-hourly for grade III or hospital-acquired. STG: ampicillin 1 g 6-hourly — weak against many E. coli; flag.",
        options: [
          { t: "Ceftriaxone 2 g daily, adding metronidazole 500 mg 8-hourly if severe or elderly (STG ampicillin flagged)", ok: true, why: "Covers biliary E. coli better than ampicillin.", ref: "WHO AWaRe; TG18" },
          { t: "Ampicillin alone as the STG says", ok: false, harm: 10, pit: "chol", why: "Many E. coli are resistant." },
          { t: "Ceftriaxone 20 g daily", ok: false, harm: 25, pit: "chol", why: "That is tenfold the 2 g dose." },
          { t: "Oral amoxicillin at home", ok: false, harm: 15, pit: "chol", why: "These need admission and IV treatment." }
        ] },
      { type: "choose", tag: "Drain", q: "Fever, jaundice, RUQ pain, now confused and hypotensive.", sec: "glance",
        teach: "Reynolds pentad: septic emergency. Resuscitate, antibiotics, urgent biliary drainage (ERCP) by TG18 grade — antibiotics alone cause persistent sepsis and death. Transfer early to where ERCP is available.",
        options: [
          { t: "Resuscitate, antibiotics and urgent transfer for biliary drainage (ERCP) by TG18 grade", ok: true, why: "Drainage is the cure for cholangitis.", ref: "TG18; gallstones-adult chapter" },
          { t: "Five more days of antibiotics", ok: false, harm: 25, pit: "chol", why: "Undrained cholangitis kills." },
          { t: "Emergency cholecystectomy locally", ok: false, harm: 15, pit: "chol", why: "The duct must be drained." },
          { t: "Wait for the jaundice to settle", ok: false, harm: 25, pit: "chol", why: "Sepsis worsens without drainage." }
        ] },
      { type: "choose", tag: "Surgery", multi: true, q: "Surgery standard — select all.", sec: "glance",
        teach: "Cholecystitis: early laparoscopic cholecystectomy, ideally within 72 h and up to 7 days of admission. Silent stones: leave alone. Check liver tests and duct-stone risk before surgery. Jaundice with weight loss, no pain: CT for cancer.",
        options: [
          { t: "Early laparoscopic cholecystectomy for cholecystitis where a surgeon is available", ok: true, why: "Fewer readmissions than delayed surgery.", ref: "TG18; WSES 2020" },
          { t: "Leave silent stones alone", ok: true, why: "Surgical risk without benefit.", ref: "gallstones-adult chapter" },
          { t: "Liver tests to look for a duct stone before surgery", ok: true, why: "Prevents retained stones and cholangitis.", ref: "gallstones-adult chapter" },
          { t: "Routine surgery 6–12 weeks later", ok: false, harm: 10, pit: "surg", why: "Readmissions and complications." }
        ] }
    ],
    debrief: `<ul><li>Colic (constant, &lt;6 h, no fever) / cholecystitis (fever, Murphy's) / <b>cholangitis (fever + jaundice)</b>.</li>
      <li>Diclofenac 75 mg IM for colic unless CKD, ulcer, late pregnancy; ECG in older/diabetic.</li>
      <li><b>Ceftriaxone 2 g</b> ± metronidazole (STG ampicillin flagged); cholangitis → <b>drain</b> (ERCP).</li>
      <li>Early laparoscopic cholecystectomy; leave silent stones.</li></ul>`
  });

  /* ===================== 4. MASLD ===================== */
  add({
    id: "hod-masld-fib4-all-normal-alt-no-tonic-statins-safe", chapter: "masld-adult", chapterTitle: "Fatty Liver (MASLD) — Adults",
    title: "'Fatty liver — harmless'", teaser: "Ultrasound reports in your hospital say 'fatty liver' and patients are told it is harmless, given a liver tonic, and sometimes told to stop their statin. A 52-year-old diabetic with normal ALT was told he was fine — two years later he had cirrhosis. Nobody calculates FIB-4 or asks about ara.", specialty: "Hepatology / NCD / Leadership", hue: 45, level: 3, diff: 5, band: 7,
    badge: "Fibrosis Not Enzymes", diagnosis: "Fatty liver care failures",
    patient: "A medical OPD's fatty liver patients", setting: "Regional referral hospital",
    vitals: { "FIB-4 done": "never", "Liver tonics": "routine", "Statins stopped": "some", "Missed cirrhosis": "1" }, start: 55, target: 72,
    decay: { grace: 67, every: 5, drop: 4, why: "Unstaged fatty liver hides fibrosis and heart risk." },
    objectives: [
      { t: "Define and stage", stages: [3, 4] },
      { t: "Treat and protect", stages: [5, 6] },
      { t: "Alcohol and referral", stages: [7] }
    ],
    pitfalls: [
      { id: "stage", t: "Reassuring by ALT or ultrasound alone." },
      { id: "treat", t: "Tonics, stopping statins or ignoring alcohol." }
    ],
    intro: "<p><b>'Fatty liver — harmless'</b>: liver tonics, stopped statins and a missed cirrhosis.</p>",
    stages: [
      { type: "history", q: "Review.", hint: "Each step takes about 1 minute.", items: [
        { t: "The missed cirrhosis", a: "<b>Diabetic, normal ALT, 'fine'; no FIB-4.</b>", k: "key", min: 1, why: "Advanced fibrosis often has normal ALT.", sec: "pearls" },
        { t: "Alcohol", a: "<b>Daily ara never asked about.</b>", k: "key", min: 1, why: "Ask grams per week; many have MetALD.", sec: "glance" }
      ] },
      { type: "exam", q: "Prescribing check.", hint: "Each step takes about 1 minute.", items: [
        { t: "Medicines", a: "<b>Liver tonics; statins stopped because of fatty liver.</b>", k: "key", min: 1, why: "Statins are safe; tonics have no benefit.", sec: "pearls" }
      ] },
      { type: "tests", q: "Data.", items: [
        { t: "FIB-4 availability", tier: 1, tat: 60, a: "<b>Needs age, AST, ALT and platelets — available at district hospitals.</b>", k: "key", why: "FIB-4 can be done everywhere.", sec: "glance" }
      ] },
      { type: "choose", tag: "Define", q: "'Fatty liver' on a routine scan; feels well.", sec: "scenarios",
        teach: "Steatosis + any 1 of 5 cardiometabolic criteria = MASLD; significant alcohol: MetALD or alcohol-related disease. Check metabolic risk, alcohol, HBsAg/HCV and FIB-4 — not just reassurance.",
        options: [
          { t: "Check metabolic risk factors, alcohol, HBsAg and HCV, and calculate FIB-4", ok: true, why: "Finds fibrosis and other causes.", ref: "AASLD 2023; masld-adult chapter" },
          { t: "Reassure — fatty liver is harmless", ok: false, harm: 15, pit: "stage", why: "Reassurance misses fibrosis." },
          { t: "Normal ALT means no damage", ok: false, harm: 15, pit: "stage", why: "Advanced fibrosis often has normal ALT." },
          { t: "Prescribe a liver tonic", ok: false, harm: 10, pit: "treat", why: "Tonics have no proven benefit." }
        ] },
      { type: "choose", tag: "Stage", q: "FIB-4 thresholds.", sec: "glance",
        teach: "FIB-4 under 1.3: low risk, primary care; 1.3 or more: elastography or referral; over 2.67: refer. FibroScan limited to referral centres.",
        options: [
          { t: "Under 1.3 stays in primary care; 1.3 or more needs elastography or referral; over 2.67 refer", ok: true, why: "Finds the minority with fibrosis.", ref: "AASLD 2023" },
          { t: "Refer only if ALT is raised", ok: false, harm: 15, pit: "stage", why: "ALT alone misses fibrosis." },
          { t: "Under 13 is low risk", ok: false, harm: 20, pit: "stage", why: "That is tenfold the 1.3 cut-off." },
          { t: "Ultrasound grade decides referral", ok: false, harm: 10, pit: "stage", why: "Ultrasound doesn't stage fibrosis." }
        ] },
      { type: "choose", tag: "Treat", multi: true, q: "Management — select all.", sec: "glance",
        teach: "Weight loss (3–5% clears fat; over 10% for inflammation and fibrosis), activity, Mediterranean-style diet, little or no alcohol. Treat diabetes, BP, lipids — statins are safe. Pioglitazone for diabetes with MASH. No ursodeoxycholic acid, silymarin or tonics.",
        options: [
          { t: "Weight loss — over 10% for inflammation and fibrosis — with activity and diet", ok: true, why: "Weight loss is the core treatment.", ref: "AASLD 2023" },
          { t: "Continue or start statins for heart risk", ok: true, why: "Statins are safe in MASLD.", ref: "masld-adult chapter" },
          { t: "Pioglitazone for diabetes with MASH", ok: true, why: "Improves MASH in diabetes.", ref: "masld-adult chapter" },
          { t: "Silymarin or ursodeoxycholic acid", ok: false, harm: 10, pit: "treat", why: "No proven benefit; costs money." }
        ] },
      { type: "choose", tag: "Heart", q: "Main cause of death in MASLD?", sec: "glance",
        teach: "Heart disease is the main cause of death — cut cardiovascular risk; screen for diabetes.",
        options: [
          { t: "Heart disease — so treat BP, lipids and diabetes alongside the liver", ok: true, why: "Cardiovascular risk drives mortality.", ref: "masld-adult chapter" },
          { t: "Liver failure in most patients", ok: false, harm: 10, pit: "stage", why: "Most never get liver damage." },
          { t: "Stop statins to protect the liver", ok: false, harm: 20, pit: "treat", why: "Stopping loses heart protection." },
          { t: "No diabetes screening needed", ok: false, harm: 10, pit: "treat", why: "MASLD patients need diabetes screening." }
        ] },
      { type: "choose", tag: "Alcohol", q: "Heavy drinker with metabolic risk; another has cirrhosis on ultrasound.", sec: "scenarios",
        teach: "Heavy drinker: treat as alcohol-related disease first — stop alcohol. None with fibrosis. Cirrhosis: refer; HCC and varices surveillance.",
        options: [
          { t: "Stop alcohol and treat as alcohol-related disease; refer the cirrhosis for HCC and varices surveillance", ok: true, why: "Alcohol speeds progression; cirrhosis needs surveillance.", ref: "masld-adult chapter" },
          { t: "A little ara is fine with fibrosis", ok: false, harm: 15, pit: "treat", why: "No alcohol at all with fibrosis." },
          { t: "Cirrhosis needs no follow-up", ok: false, harm: 20, pit: "stage", why: "HCC and varices surveillance." },
          { t: "Ignore alcohol", ok: false, harm: 15, pit: "treat", why: "Alcohol speeds liver progression." }
        ] }
    ],
    debrief: `<ul><li>MASLD = steatosis + 1 metabolic risk; ask alcohol (MetALD); HBsAg/HCV.</li>
      <li><b>FIB-4 for all</b>: &lt;1.3 primary care, ≥1.3 elastography/referral, &gt;2.67 refer; normal ALT doesn't reassure.</li>
      <li>Weight loss (&gt;10% for fibrosis); <b>statins are safe</b>; pioglitazone in diabetes with MASH; no tonics.</li>
      <li>Heart disease is the main killer; no alcohol with fibrosis; cirrhosis → surveillance.</li></ul>`
  });

  /* ===================== 5. Viral hepatitis ===================== */
  add({
    id: "hod-hepatitis-b-screen-family-tenofovir-hbig-inr-hev-preg", chapter: "hepatitis-adult", chapterTitle: "Viral Hepatitis — Adults",
    title: "Only 1 in 18 knew", teaser: "A jaundiced pregnant woman with hepatitis E was sent home and returned in liver failure. A man with HBV cirrhosis stopped tenofovir and had a fatal flare. Your hepatitis clinic never tests family members, anti-HCV positives are told they have hepatitis C without RNA, and ibuprofen is given for pain in acute hepatitis.", specialty: "Hepatology / Public health / Leadership", hue: 55, level: 3, diff: 5, band: 7,
    badge: "Every Pregnancy Screened", diagnosis: "Viral hepatitis care failures",
    patient: "A hepatitis service", setting: "Regional referral hospital",
    vitals: { "HEV in pregnancy sent home": "1", "Tenofovir stopped": "1 death", "Family testing": "never", "Ibuprofen in hepatitis": "yes" }, start: 55, target: 72,
    decay: { grace: 67, every: 5, drop: 4, why: "Missed liver failure and untreated HBV kill." },
    objectives: [
      { t: "Acute danger", stages: [3, 4] },
      { t: "Chronic B and C", stages: [5, 6] },
      { t: "Prevention", stages: [7] }
    ],
    pitfalls: [
      { id: "acute", t: "Missing liver failure or unsafe drugs." },
      { id: "chronic", t: "Mismanaging chronic B or C, or missing prevention." }
    ],
    intro: "<p><b>A hepatitis E death in pregnancy</b>, a tenofovir flare, and no family testing.</p>",
    stages: [
      { type: "history", q: "Review.", hint: "Each step takes about 1 minute.", items: [
        { t: "The pregnant woman", a: "<b>Jaundiced; sent home; returned confused with INR 2.4.</b>", k: "key", min: 1, why: "Admit pregnant women with jaundice until HEV excluded or improving.", sec: "pearls" },
        { t: "The flare", a: "<b>HBV cirrhosis; stopped tenofovir; fatal flare.</b>", k: "key", min: 1, why: "Tenofovir in cirrhosis is lifelong.", sec: "pearls" }
      ] },
      { type: "exam", q: "Clinic check.", hint: "Each step takes about 1 minute.", items: [
        { t: "Pain relief", a: "<b>Ibuprofen given as the STG suggests.</b>", k: "key", min: 1, why: "NSAIDs risk bleeding and kidney injury.", sec: "pearls" }
      ] },
      { type: "tests", q: "Data.", items: [
        { t: "Survey", tier: 1, tat: 60, a: "<b>HBV 2% (2017); only 1 of 18 knew; higher in rural areas.</b>", k: "key", why: "Chronic HBV is mostly silent — screen families.", sec: "glance" }
      ] },
      { type: "choose", tag: "Danger", q: "Jaundiced patient — what decides admission?", sec: "glance",
        teach: "Confusion, drowsiness, bleeding, INR 1.5 or more, persistent vomiting, falling liver size: acute liver failure — refer urgently. Check INR and glucose in every jaundiced patient. Pregnant with jaundice: admit until HEV excluded or improving.",
        options: [
          { t: "INR and glucose in every jaundiced patient; refer urgently for confusion, bleeding, INR 1.5 or more or vomiting; admit every jaundiced pregnant woman", ok: true, why: "Finds liver failure early.", ref: "hepatitis-adult chapter" },
          { t: "Send home unless deeply jaundiced", ok: false, harm: 20, pit: "acute", why: "Sending home misses liver failure." },
          { t: "Refer only if INR over 15", ok: false, harm: 25, pit: "acute", why: "That is tenfold the 1.5 threshold." },
          { t: "Pregnant women can go home like others", ok: false, harm: 20, pit: "acute", why: "Hepatitis E is dangerous in pregnancy." }
        ] },
      { type: "choose", tag: "Pain", q: "Pain and fever in acute hepatitis.", sec: "glance",
        teach: "STG §4.5: avoid paracetamol, use ibuprofen. International: paracetamol up to 2 g/day (3 g if well-nourished, no alcohol); avoid NSAIDs (bleeding, kidney injury). Flag. Avoid herbal remedies, alcohol, sedatives.",
        options: [
          { t: "Paracetamol up to 2 g a day and no NSAIDs, flagging the STG's ibuprofen advice", ok: true, why: "NSAIDs cause bleeding and kidney injury.", ref: "EASL; AASLD; BNF" },
          { t: "Ibuprofen as the STG says", ok: false, harm: 15, pit: "acute", why: "Bleeding and kidney injury." },
          { t: "Paracetamol 20 g a day", ok: false, harm: 25, pit: "acute", why: "That is tenfold the 2 g limit." },
          { t: "Herbal remedies", ok: false, harm: 15, pit: "acute", why: "Herbs cause further liver injury." }
        ] },
      { type: "choose", tag: "Hep B", q: "Chronic HBsAg positive — who gets tenofovir?", sec: "glance",
        teach: "WHO 2024: cirrhosis, APRI over 0.5, HBV DNA over 2000 with raised ALT, co-infection, family history, immunosuppression; raised ALT alone if no DNA test. Tenofovir 300 mg once daily; lifelong in cirrhosis.",
        options: [
          { t: "Tenofovir 300 mg daily for cirrhosis, APRI over 0.5, or HBV DNA over 2000 with raised ALT — lifelong in cirrhosis", ok: true, why: "WHO 2024 expanded criteria.", ref: "WHO 2024" },
          { t: "Stop tenofovir once ALT normalises in cirrhosis", ok: false, harm: 25, pit: "chronic", why: "Stopping risks a fatal flare." },
          { t: "Tenofovir 3,000 mg daily", ok: false, harm: 25, pit: "chronic", why: "That is tenfold the 300 mg dose." },
          { t: "Treat only if jaundiced", ok: false, harm: 15, pit: "chronic", why: "Chronic HBV is mostly silent." }
        ] },
      { type: "choose", tag: "Hep C", q: "Anti-HCV positive.", sec: "pearls",
        teach: "Anti-HCV positive is not the same as infection — check HCV RNA. Cured in over 95% with 12 weeks of sofosbuvir-based tablets; refer to NRH/RRH programme (DAAs not on NEML 2025).",
        options: [
          { t: "Check HCV RNA; if positive, refer for 12 weeks of sofosbuvir-based treatment", ok: true, why: "Antibody alone doesn't mean infection.", ref: "WHO 2022" },
          { t: "Tell him he has hepatitis C", ok: false, harm: 10, pit: "chronic", why: "Infection needs RNA confirmation." },
          { t: "Nothing can be done for hepatitis C", ok: false, harm: 15, pit: "chronic", why: "Cure exceeds 95% with DAAs." },
          { t: "Tenofovir for hepatitis C", ok: false, harm: 15, pit: "chronic", why: "Tenofovir treats HBV, not HCV." }
        ] },
      { type: "choose", tag: "Prevent", multi: true, q: "Prevention — select all.", sec: "glance",
        teach: "Screen all pregnant women for HBsAg; birth dose within 24 h; HBIG for babies of positive mothers; tenofovir from 28 weeks if HBV DNA over 200,000 or HBeAg positive. Household testing and vaccine (0, 1, 6 months). HBsAg test and prophylaxis before chemotherapy.",
        options: [
          { t: "HBsAg for every pregnant woman; birth-dose vaccine within 24 hours and HBIG for babies of positive mothers", ok: true, why: "Prevents mother-to-baby transmission.", ref: "NSP IV; WHO" },
          { t: "Tenofovir from 28 weeks if HBV DNA over 200,000", ok: true, why: "Cuts transmission at high viral load.", ref: "WHO 2024" },
          { t: "Test household members and vaccinate if non-immune", ok: true, why: "Chronic HBV is silent in families.", ref: "hepatitis-adult chapter" },
          { t: "Skip HBsAg before chemotherapy", ok: false, harm: 15, pit: "chronic", why: "Risks fatal reactivation." }
        ] }
    ],
    debrief: `<ul><li>INR + glucose in every jaundice; INR ≥1.5, confusion, bleeding → refer; <b>admit jaundiced pregnant women</b> (HEV).</li>
      <li>Paracetamol ≤2 g/day, no NSAIDs (STG ibuprofen — flagged).</li>
      <li><b>Tenofovir 300 mg daily</b> by WHO 2024 criteria; lifelong in cirrhosis. Anti-HCV → RNA → 12-week DAAs.</li>
      <li>Screen every pregnancy; birth dose + HBIG; tenofovir from 28 weeks if DNA &gt;200,000; test families.</li></ul>`
  });
})();
