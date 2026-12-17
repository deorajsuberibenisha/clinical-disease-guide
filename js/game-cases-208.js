/* Clinical Quest cases, set 208 (17 Dec 2026, session f75a768b): District MO cases (band 3) —
   headache in pregnancy, AKI with HELLP, asthma in pregnancy, fetal growth restriction, breast engorgement.
   Every finding, threshold and dose is taken from the named chapter (js/pages/<chapter>.js) and its references. */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;

  /* ===================== 1. Headache in pregnancy ===================== */
  add({
    id: "headache-34-weeks-bp-160", chapter: "headache-pregnancy", chapterTitle: "Headache in pregnancy and after birth",
    title: "Headache at 34 weeks", teaser: "A 24-year-old at 34 weeks comes to the BHU-referred clinic with a headache she calls her 'usual migraine'. Her BP is 160/110. Check BP first — always.", specialty: "Obstetrics", hue: 320, level: 3, diff: 3, band: 3,
    badge: "BP Before Paracetamol", diagnosis: "Severe pre-eclampsia presenting as headache",
    patient: "Woman, 24, G1, 34 weeks", setting: "District hospital maternity, Lhuentse",
    vitals: { BP: "160/110", HR: "92", RR: "18", T: "36.8 °C" }, start: 45, target: 145,
    objectives: [
      { t: "Find the secondary cause", stages: [3] },
      { t: "Treat severe pre-eclampsia", stages: [4] },
      { t: "Postpartum and migraine headaches", stages: [5, 6] }
    ],
    pitfalls: [
      { id: "migraine-label", t: "Labelling a hypertensive headache as migraine." },
      { id: "nsaid", t: "NSAIDs late in pregnancy." }
    ],
    intro: "<p>A 24-year-old in her first pregnancy, <b>34 weeks</b>, has a <b>headache for 6 hours</b> that she thinks is migraine.</p>",
    stages: [
      { type: "history", q: "Ask.", items: [
        { t: "Visual symptoms, epigastric pain", a: "<b>Flashing lights and pain under the ribs.</b>", k: "key", why: "Visual symptoms and epigastric pain point to pre-eclampsia.", sec: "presentation" },
        { t: "Previous headaches", a: "Occasional migraine before pregnancy.", k: "ok", why: "Primary headaches usually improve in pregnancy.", sec: "overview" },
        { t: "Onset", a: "Gradual, not thunderclap.", k: "ok", why: "Thunderclap onset means SAH, RCVS or apoplexy.", sec: "ddx" }
      ] },
      { type: "exam", q: "Examine.", items: [
        { t: "Blood pressure", a: "<b>160/110 on repeat.</b>", k: "key", why: "High BP after 20 weeks = pre-eclampsia until proven otherwise.", sec: "ddx" },
        { t: "Reflexes, focal signs", a: "Brisk reflexes; no focal signs.", k: "ok", why: "Focal signs suggest CVT, eclampsia or stroke.", sec: "ddx" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Urine protein", tier: 1, tat: 5, a: "<b>Protein 3+.</b>", k: "key", why: "Check BP and urine protein in every pregnant woman with headache.", sec: "overview" },
        { t: "Platelets, LFTs, creatinine", tier: 2, tat: 120, a: "Platelets 140; ALT mildly raised.", k: "ok", why: "Looks for HELLP and organ involvement.", sec: "manage" }
      ] },
      { type: "choose", tag: "Diagnose", q: "Cause of headache?", sec: "scenarios",
        teach: "Headache at 34 weeks with BP 160/110 = severe pre-eclampsia. Headache with high BP is a leading warning sign of eclampsia.",
        options: [
          { t: "Severe pre-eclampsia", ok: true, why: "Headache, BP 160/110, proteinuria and visual symptoms at 34 weeks.", ref: "Headache in pregnancy chapter; Bhutan note" },
          { t: "Her usual migraine", ok: false, harm: 35, pit: "migraine-label", why: "BP 160/110 makes this pre-eclampsia, not migraine." },
          { t: "Tension headache", ok: false, harm: 30, pit: "migraine-label", why: "High BP after 20 weeks needs a pre-eclampsia work-up." },
          { t: "Sinusitis", ok: false, harm: 25, why: "No sinus features; BP is dangerously high." }
        ] },
      { type: "choose", tag: "Treat", q: "Management?", sec: "manage", heal: 15,
        teach: "Pre-eclampsia: lower BP with labetalol or nifedipine, magnesium sulfate for seizure prevention (see pre-eclampsia page), and plan delivery with the obstetric team.",
        options: [
          { t: "Labetalol or nifedipine, magnesium sulfate, obstetric team for delivery planning", ok: true, why: "Treats BP and prevents eclampsia.", ref: "Headache in pregnancy chapter; pre-eclampsia page" },
          { t: "Paracetamol and home", ok: false, harm: 40, pit: "migraine-label", why: "Missed pre-eclampsia leads to eclampsia, stroke and death." },
          { t: "Ibuprofen for the headache", ok: false, harm: 30, pit: "nsaid", why: "Ibuprofen is avoided after 20 weeks." },
          { t: "Ergotamine", ok: false, harm: 35, why: "Ergotamine is avoided in pregnancy." }
        ] },
      { type: "choose", tag: "Day 6", scene: "<p>Another woman, <b>day 6 after birth</b>, has a severe headache and then a <b>seizure</b>. BP 128/80.</p>", q: "Think?", sec: "scenarios",
        teach: "Postpartum: CVT, PDPH, postpartum pre-eclampsia and RCVS peak in the first weeks. Day 6 headache + seizure → CVT or eclampsia: BP, imaging. CVT: therapeutic enoxaparin.",
        options: [
          { t: "CVT or eclampsia — magnesium if eclampsia possible, urgent imaging; enoxaparin if CVT", ok: true, why: "Postpartum hypercoagulability raises the risk of CVT.", ref: "Headache in pregnancy chapter" },
          { t: "New epilepsy — start phenytoin and discharge", ok: false, harm: 30, why: "A postpartum seizure needs CVT and eclampsia excluded." },
          { t: "Post-dural headache — caffeine and rest", ok: false, harm: 25, why: "PDPH doesn't cause seizures." },
          { t: "No imaging in the postpartum period", ok: false, harm: 25, why: "Imaging is safe when needed." }
        ] },
      { type: "choose", tag: "Migraine", scene: "<p>A woman at <b>16 weeks</b> with known migraine has her typical headache; <b>BP 112/70</b>, normal exam.</p>", q: "Treatment?", sec: "manage",
        teach: "Primary headache: non-drug first; paracetamol; metoclopramide for nausea. Avoid ergotamine; ibuprofen avoided after 20 weeks.",
        options: [
          { t: "Rest, fluids, paracetamol; metoclopramide if nauseated", ok: true, why: "Typical migraine with normal BP: paracetamol first line.", ref: "Headache in pregnancy chapter" },
          { t: "Ergotamine", ok: false, harm: 35, why: "Ergotamine is avoided in pregnancy." },
          { t: "CT head for every migraine", ok: false, harm: 15, why: "A typical migraine with normal BP and exam needs no imaging." },
          { t: "Codeine every 4 hours long term", ok: false, harm: 20, why: "Not in the chapter plan; paracetamol is first line." }
        ] }
    ],
    debrief: `<ul><li><b>Check BP and urine protein</b> in every pregnant woman with headache.</li>
      <li><b>Headache + BP 160/110</b> = severe pre-eclampsia: antihypertensive, magnesium, deliver.</li>
      <li><b>Postpartum headache + seizure:</b> CVT or eclampsia.</li>
      <li><b>Migraine:</b> paracetamol; no ergotamine; no NSAIDs after 20 weeks.</li></ul>`
  });

  /* ===================== 2. AKI in pregnancy (HELLP) ===================== */
  add({
    id: "aki-hellp-33-weeks", chapter: "aki-pregnancy", chapterTitle: "Acute kidney injury in pregnancy",
    title: "Low urine at 33 weeks", teaser: "A 30-year-old at 33 weeks with pre-eclampsia has passed little urine. Platelets 40, creatinine 180. Her normal creatinine should be lower than yours. Delivery treats the cause.", specialty: "Obstetrics", hue: 300, level: 3, diff: 3, band: 3,
    badge: "Deliver the Cause", diagnosis: "HELLP syndrome with acute kidney injury",
    patient: "Woman, 30, 33 weeks", setting: "District hospital maternity, Trashigang",
    vitals: { BP: "164/108", HR: "104", RR: "20", SpO2: "97%" }, start: 40, target: 145,
    objectives: [
      { t: "Recognise HELLP with AKI", stages: [3] },
      { t: "Treat by cause and adjust drugs", stages: [4, 5] },
      { t: "Bleeding-related AKI", stages: [6] }
    ],
    pitfalls: [
      { id: "mg-toxic", t: "Full magnesium in oliguria." },
      { id: "nephrotoxin", t: "Nephrotoxic drugs." }
    ],
    intro: "<p>A 30-year-old at <b>33 weeks</b> with pre-eclampsia has passed <b>only 60 mL of urine in 4 hours</b>. She has right upper abdominal pain.</p>",
    stages: [
      { type: "history", q: "Ask.", items: [
        { t: "Upper abdominal pain, vomiting", a: "<b>Right upper quadrant pain and nausea.</b>", k: "key", why: "RUQ pain suggests HELLP.", sec: "ddx" },
        { t: "Bleeding, fever", a: "None.", k: "ok", why: "Haemorrhage and sepsis are the other commonest causes.", sec: "overview" }
      ] },
      { type: "exam", q: "Examine.", items: [
        { t: "Urine output, fluid status", a: "<b>Oliguric; mild oedema; chest clear.</b>", k: "key", why: "Trend urine output and fluid balance.", sec: "invest" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "FBC, film, LFT, LDH, glucose, creatinine, K", tier: 2, tat: 120, a: "<b>Platelets 40; ALT high; LDH high; creatinine 180 µmol/L; glucose normal.</b>", k: "key", why: "Platelets and LFTs identify HELLP.", sec: "invest" },
        { t: "Film", tier: 2, tat: 120, a: "Some fragmented cells.", k: "ok", why: "Schistocytes also suggest TMA.", sec: "ddx" }
      ] },
      { type: "choose", tag: "Diagnose", q: "Diagnosis?", sec: "scenarios",
        teach: "Commonest causes: haemorrhage, sepsis, pre-eclampsia/HELLP. Platelets 40, creatinine 180 at 33 weeks = HELLP — deliver. Creatinine is normally lower in pregnancy.",
        options: [
          { t: "HELLP syndrome with AKI", ok: true, why: "Low platelets, raised liver enzymes and LDH with rising creatinine.", ref: "AKI pregnancy chapter" },
          { t: "Acute fatty liver of pregnancy", ok: false, harm: 15, why: "AFLP has hypoglycaemia and jaundice." },
          { t: "Normal pregnancy creatinine", ok: false, harm: 30, why: "Creatinine should be lower in pregnancy, not 180." },
          { t: "Lupus nephritis", ok: false, harm: 15, why: "No active sediment; HELLP fits the picture." }
        ] },
      { type: "choose", tag: "Treat", q: "Management?", sec: "manage", heal: 15,
        teach: "Treat the cause: delivery for HELLP and severe pre-eclampsia. Hyperkalaemia as for adult AKI. Furosemide only for fluid overload. Avoid gentamicin and ibuprofen.",
        options: [
          { t: "Stabilise BP and deliver with the obstetric team; careful fluids; watch K", ok: true, why: "Delivery is the treatment for HELLP.", ref: "AKI pregnancy chapter" },
          { t: "Furosemide to make urine", ok: false, harm: 25, why: "Furosemide only for fluid overload." },
          { t: "Wait to 37 weeks", ok: false, harm: 35, why: "HELLP needs delivery now." },
          { t: "Ibuprofen for the RUQ pain", ok: false, harm: 30, pit: "nephrotoxin", why: "Ibuprofen is avoided in AKI." }
        ] },
      { type: "choose", tag: "Magnesium", q: "She is on magnesium sulfate and oliguric. Adjust?", sec: "manage",
        teach: "Magnesium sulfate: reduce or stop if oliguric — toxicity in AKI. Gentamicin: avoid or check levels.",
        options: [
          { t: "Reduce or stop the maintenance magnesium; monitor reflexes and breathing", ok: true, why: "Magnesium accumulates when the kidneys fail.", ref: "AKI pregnancy chapter" },
          { t: "Double the magnesium", ok: false, harm: 40, pit: "mg-toxic", why: "Oliguria raises magnesium toxicity risk." },
          { t: "Add gentamicin for infection cover", ok: false, harm: 30, pit: "nephrotoxin", why: "Gentamicin is avoided in AKI." },
          { t: "Continue unchanged without checks", ok: false, harm: 30, pit: "mg-toxic", why: "Reduce or stop magnesium in oliguria." }
        ] },
      { type: "choose", tag: "PPH", scene: "<p>Another woman after a <b>massive PPH</b> is <b>anuric</b>.</p>", q: "Plan?", sec: "scenarios",
        teach: "Bleeding: replace volume and blood; dialysis if needed (JDWNRH and some regional hospitals). PPH and septic abortion remain preventable causes.",
        options: [
          { t: "Stop bleeding, replace volume and blood; refer for dialysis if needed", ok: true, why: "Restoring volume treats the cause.", ref: "AKI pregnancy chapter; Bhutan note" },
          { t: "Fluid restrict immediately", ok: false, harm: 35, why: "She is hypovolaemic from bleeding." },
          { t: "Furosemide first", ok: false, harm: 30, why: "Replace volume first; furosemide only for overload." },
          { t: "Wait for urine to return", ok: false, harm: 30, why: "Replace volume and arrange dialysis if needed." }
        ] }
    ],
    debrief: `<ul><li><b>Causes:</b> haemorrhage, sepsis, pre-eclampsia/HELLP.</li>
      <li><b>HELLP + AKI</b> → deliver.</li>
      <li><b>Reduce magnesium</b> if oliguric; avoid gentamicin and NSAIDs.</li>
      <li><b>PPH:</b> volume and blood; dialysis if needed.</li></ul>`
  });

  /* ===================== 3. Asthma in pregnancy ===================== */
  add({
    id: "asthma-pregnant-stopped-inhaler", chapter: "asthma-pregnancy", chapterTitle: "Asthma in pregnancy",
    title: "Stopped her inhaler for the baby", teaser: "A 26-year-old at 28 weeks stopped her inhalers because she feared they'd harm the baby. Now she is wheezy and can't finish sentences. Treat the attack fully — for both of them.", specialty: "Obstetrics", hue: 190, level: 3, diff: 3, band: 3,
    badge: "Treat Her Fully", diagnosis: "Severe acute asthma in pregnancy",
    patient: "Woman, 26, 28 weeks", setting: "District hospital emergency, Paro",
    vitals: { RR: "30", HR: "118", SpO2: "91%", BP: "118/72" }, start: 40, target: 145,
    objectives: [
      { t: "Assess the attack", stages: [3] },
      { t: "Treat as if not pregnant", stages: [4] },
      { t: "Maintenance and obstetric drugs", stages: [5, 6] }
    ],
    pitfalls: [
      { id: "undertreat", t: "Undertreating because she is pregnant." },
      { id: "carboprost", t: "Carboprost in asthma." }
    ],
    intro: "<p>A 26-year-old at <b>28 weeks</b> has <b>wheeze and breathlessness</b>; she <b>stopped her inhalers</b> when she found out she was pregnant.</p>",
    stages: [
      { type: "history", q: "Ask.", items: [
        { t: "Inhaler use", a: "<b>Stopped budesonide and salbutamol 3 months ago.</b>", k: "key", why: "Women often stop inhalers in pregnancy — ask.", sec: "overview" },
        { t: "Fever, sudden pleuritic pain", a: "None.", k: "ok", why: "Pneumonia and PE cause breathlessness in pregnancy.", sec: "ddx" }
      ] },
      { type: "exam", q: "Examine.", items: [
        { t: "Speech, chest", a: "<b>Can't complete sentences; widespread wheeze.</b>", k: "key", why: "Signs of a severe attack.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "PEF and SpO₂", tier: 1, tat: 5, a: "<b>PEF 40% of best; SpO₂ 91%.</b>", k: "key", why: "PEF in all, SpO₂ in an attack.", sec: "invest" },
        { t: "Blood gas", tier: 2, tat: 30, a: "Normal CO₂.", k: "ok", why: "Blood gas in severe attacks.", sec: "invest" }
      ] },
      { type: "choose", tag: "Severity", q: "Assessment?", sec: "overview",
        teach: "Poorly controlled asthma increases growth restriction, prematurity, pre-eclampsia and maternal death. Pregnancy does not change treatment.",
        options: [
          { t: "Severe acute asthma — treat fully now", ok: true, why: "Can't finish sentences, PEF 40%, SpO₂ 91%.", ref: "Asthma pregnancy chapter (Merck)" },
          { t: "Normal breathlessness of pregnancy", ok: false, harm: 30, pit: "undertreat", why: "Physiological breathlessness has no wheeze." },
          { t: "Anxiety", ok: false, harm: 30, why: "Wheeze and low SpO₂ are objective." },
          { t: "Mild — reassure", ok: false, harm: 30, pit: "undertreat", why: "This is a severe attack needing full treatment." }
        ] },
      { type: "choose", tag: "Treat", q: "Treatment?", sec: "manage", heal: 15,
        teach: "Attack: oxygen, nebulised salbutamol ± ipratropium, methylprednisolone 60 mg IV 6-hourly then prednisolone; IV magnesium if severe. Steroids are safe for attacks.",
        options: [
          { t: "Oxygen, nebulised salbutamol + ipratropium, IV methylprednisolone 60 mg, magnesium if not improving", ok: true, why: "Maternal hypoxia reduces oxygen to the fetus.", ref: "Asthma pregnancy chapter (Merck)" },
          { t: "Avoid steroids because of the baby", ok: false, harm: 35, pit: "undertreat", why: "Steroids are safe for attacks in pregnancy." },
          { t: "Methylprednisolone 600 mg IV", ok: false, harm: 35, why: "Tenfold error: the dose is 60 mg 6-hourly." },
          { t: "Salbutamol inhaler and home", ok: false, harm: 30, pit: "undertreat", why: "A severe attack needs full emergency treatment." }
        ] },
      { type: "choose", tag: "Maintenance", q: "Discharge plan?", sec: "manage",
        teach: "Maintenance: ICS (budesonide preferred) + salbutamol; budesonide–formoterol safe. Check technique and adherence. Labour: hydrocortisone if recent systemic steroids.",
        options: [
          { t: "Restart budesonide (ICS) + reliever; explain safety; check technique; prednisolone course", ok: true, why: "Controlled asthma is safer for mother and baby.", ref: "Asthma pregnancy chapter" },
          { t: "Stop all inhalers until after delivery", ok: false, harm: 35, pit: "undertreat", why: "Stopping inhalers caused this attack." },
          { t: "Salbutamol only", ok: false, harm: 20, why: "She needs an inhaled corticosteroid." },
          { t: "Oral theophylline only", ok: false, harm: 15, why: "ICS + reliever is the maintenance plan." }
        ] },
      { type: "choose", tag: "Delivery", scene: "<p>At delivery she has a <b>PPH</b>; a colleague reaches for <b>carboprost</b>. Her BP was also high last week.</p>", q: "Your advice?", sec: "populations",
        teach: "Avoid carboprost in asthma (PPH). For pre-eclampsia, avoid labetalol in severe asthma — use nifedipine.",
        options: [
          { t: "Avoid carboprost; use other uterotonics; nifedipine rather than labetalol for BP", ok: true, why: "The chapter advises avoiding both carboprost and labetalol here.", ref: "Asthma pregnancy chapter" },
          { t: "Carboprost is fine", ok: false, harm: 35, pit: "carboprost", why: "Avoid carboprost in asthma." },
          { t: "Labetalol for BP", ok: false, harm: 25, why: "Avoid labetalol in severe asthma." },
          { t: "Stop all uterotonics", ok: false, harm: 35, why: "PPH needs other uterotonics." }
        ] }
    ],
    debrief: `<ul><li><b>Ask about stopped inhalers.</b></li>
      <li><b>Attack:</b> O₂, salbutamol ± ipratropium, methylprednisolone 60 mg IV — steroids safe.</li>
      <li><b>Maintenance:</b> budesonide + reliever.</li>
      <li><b>Avoid carboprost;</b> nifedipine not labetalol.</li></ul>`
  });

  /* ===================== 4. Fetal growth restriction ===================== */
  add({
    id: "fgr-fundal-lag-doma", chapter: "fetal-growth-restriction", chapterTitle: "Fetal growth restriction (small fetus)",
    title: "Fundal height lagging", teaser: "A 35-year-old chews doma and has hypertension. At 33 weeks her fundal height is 28 cm. The growth scan shows a small baby — the umbilical Doppler decides what comes next.", specialty: "Obstetrics", hue: 35, level: 3, diff: 3, band: 3,
    badge: "Doppler Decides", diagnosis: "Fetal growth restriction (placental)",
    patient: "Woman, 35, 33 weeks", setting: "District hospital ANC, Pemagatshel",
    vitals: { BP: "146/94", HR: "84", T: "36.7 °C", RR: "16" }, start: 55, target: 145,
    objectives: [
      { t: "Detect and define FGR", stages: [3] },
      { t: "Plan surveillance and steroids", stages: [4] },
      { t: "Prevention and the newborn", stages: [5, 6] }
    ],
    pitfalls: [
      { id: "dose-error", t: "Dexamethasone dose errors." },
      { id: "false-cure", t: "Using drugs or bed rest to grow the baby." }
    ],
    intro: "<p>A 35-year-old at <b>33 weeks</b> has <b>fundal height 28 cm</b>. She has <b>hypertension</b> and chews <b>doma</b> heavily.</p>",
    stages: [
      { type: "history", q: "Ask.", items: [
        { t: "Risk factors", a: "<b>Hypertension, heavy chewing tobacco/doma, age 35.</b>", k: "key", why: "Hypertension, tobacco and age over 35 are FGR risk factors.", sec: "presentation" },
        { t: "Dates", a: "Dating scan at 11 weeks.", k: "ok", why: "Wrong dates mimic FGR.", sec: "ddx" },
        { t: "Fetal movements", a: "Slightly reduced.", k: "ok", why: "Reduced movements may accompany FGR.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine.", items: [
        { t: "Fundal height", a: "<b>28 cm at 33 weeks.</b>", k: "key", why: "More than 2–3 cm below gestation → growth scan.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Growth scan + UA Doppler", tier: 3, tat: 1440, a: "<b>EFW < 3rd centile; UA PI raised; end-diastolic flow present.</b>", k: "key", why: "Umbilical artery Doppler is the key test.", sec: "glance" },
        { t: "Liquor", tier: 3, tat: 1440, a: "Reduced.", k: "ok", why: "Oligohydramnios accompanies FGR.", sec: "presentation" }
      ] },
      { type: "choose", tag: "Define", q: "Diagnosis?", sec: "overview",
        teach: "SGA = EFW/AC < 10th centile; FGR = < 3rd centile, or < 10th with abnormal Doppler. Asymmetric FGR = late placental cause (hypertension, tobacco).",
        options: [
          { t: "Fetal growth restriction from placental insufficiency", ok: true, why: "EFW below the 3rd centile with raised UA PI.", ref: "FGR chapter [2]" },
          { t: "Healthy constitutionally small baby", ok: false, harm: 20, why: "Healthy SGA has normal Doppler and steady growth." },
          { t: "Wrong dates", ok: false, harm: 15, why: "An 11-week dating scan confirms the dates." },
          { t: "Normal — fundal height varies", ok: false, harm: 25, why: "A 5 cm lag with a small EFW is FGR." }
        ] },
      { type: "choose", tag: "Plan", q: "Plan?", sec: "manage", heal: 15,
        teach: "< 3rd centile / raised UA PI → deliver ~37 weeks; AEDF ~33–34, REDF ~30–32 (caesarean). Before planned birth < 34–35 weeks: dexamethasone 6 mg IM every 12 h × 4. Continuous CTG in labour.",
        options: [
          { t: "Refer for Doppler surveillance and BP control; plan birth ~37 weeks; dexamethasone 6 mg IM 12-hourly × 4 if delivery before 34–35 weeks", ok: true, why: "Timing follows the Doppler stage.", ref: "FGR chapter [2]" },
          { t: "Dexamethasone 60 mg IM", ok: false, harm: 35, pit: "dose-error", why: "Tenfold error: the dose is 6 mg." },
          { t: "Bed rest and extra diet to grow the baby", ok: false, harm: 20, pit: "false-cure", why: "Bed rest does not help, and no treatment improves established FGR." },
          { t: "Deliver today at 33 weeks regardless", ok: false, harm: 20, why: "With end-diastolic flow present, aim around 37 weeks." }
        ] },
      { type: "choose", tag: "Aspirin", q: "She asks for aspirin now to help the baby grow.", sec: "manage",
        teach: "Aspirin 75–150 mg at night from 12–16 weeks in the next pregnancy after placental FGR or pre-eclampsia; it does not treat established FGR. Stop smoking/alcohol/chewing tobacco.",
        options: [
          { t: "Aspirin doesn't treat established FGR; plan it from 12–16 weeks next pregnancy; stop doma", ok: true, why: "Aspirin is for prevention in the next pregnancy.", ref: "FGR chapter" },
          { t: "Start aspirin now to grow the baby", ok: false, harm: 20, pit: "false-cure", why: "Aspirin does not treat established FGR." },
          { t: "Aspirin 1.5 g at night", ok: false, harm: 35, why: "Tenfold error: the dose is 75–150 mg." },
          { t: "Doma is fine in pregnancy", ok: false, harm: 20, why: "Chewing tobacco is a growth risk factor." }
        ] },
      { type: "choose", tag: "Newborn", scene: "<p>The baby is born at 37 weeks: <b>thin, little fat, alert, feeding keenly</b>.</p>", q: "Newborn care?", sec: "manage",
        teach: "Paediatrician at birth; early feeding, glucose checks, keep warm.",
        options: [
          { t: "Early feeding, glucose checks, keep warm", ok: true, why: "Growth-restricted babies get low glucose and cold.", ref: "FGR chapter (Merck)" },
          { t: "Delay feeding for 12 hours", ok: false, harm: 30, why: "Early feeding prevents hypoglycaemia." },
          { t: "Bath immediately", ok: false, harm: 20, why: "Keep warm; little fat to hold heat." },
          { t: "No glucose checks — he's feeding", ok: false, harm: 20, why: "Glucose checks are part of the plan." }
        ] }
    ],
    debrief: `<ul><li><b>Fundal height > 2–3 cm behind</b> → growth scan.</li>
      <li><b>FGR:</b> &lt; 3rd centile or &lt; 10th with abnormal Doppler; Doppler decides timing.</li>
      <li><b>Dexamethasone 6 mg IM 12-hourly × 4</b> before birth &lt; 34–35 weeks.</li>
      <li><b>Aspirin is prevention,</b> not treatment.</li></ul>`
  });

  /* ===================== 5. Breast engorgement ===================== */
  add({
    id: "engorgement-day4-hard-breasts", chapter: "breast-engorgement", chapterTitle: "Breast engorgement and blocked ducts",
    title: "Hard breasts on day 4", teaser: "A first-time mother on day 4 has both breasts hard, shiny and painful; the baby struggles to latch. No fever. Feed more, not less.", specialty: "Obstetrics", hue: 340, level: 3, diff: 1, band: 3,
    badge: "Feed More, Not Less", diagnosis: "Breast engorgement",
    patient: "Woman, 22, day 4 postpartum", setting: "District hospital postnatal ward, Dagana",
    vitals: { T: "37.4 °C", HR: "86", BP: "116/74", RR: "16" }, start: 60, target: 145,
    objectives: [
      { t: "Tell engorgement from mastitis", stages: [3] },
      { t: "Relieve engorgement", stages: [4] },
      { t: "Plugged duct and mastitis", stages: [5, 6] }
    ],
    pitfalls: [
      { id: "stop-feed", t: "Stopping breastfeeding." },
      { id: "antibiotic", t: "Antibiotics for simple engorgement." }
    ],
    intro: "<p>A first-time mother on <b>day 4</b> has <b>both breasts hard, swollen and painful</b>. The baby can't latch well.</p>",
    stages: [
      { type: "history", q: "Ask.", items: [
        { t: "Feeding frequency", a: "<b>Feeds every 4–5 hours; missed night feeds.</b>", k: "key", why: "Missed feeds and poor latch cause stasis.", sec: "patho" },
        { t: "Fever, flu-like aches", a: "None.", k: "ok", why: "Fever with aches suggests mastitis.", sec: "ddx" }
      ] },
      { type: "exam", q: "Examine.", items: [
        { t: "Breasts", a: "<b>Both hard, shiny, tender; flat areola.</b>", k: "key", why: "Both breasts hard = engorgement, not one red wedge.", sec: "overview" },
        { t: "Baby's mouth", a: "No tongue-tie.", k: "ok", why: "Tongue-tie can cause a poor latch.", sec: "presentation" }
      ] },
      { type: "tests", q: "Watch.", items: [
        { t: "Observe a full feed", tier: 1, tat: 20, a: "<b>Shallow latch on a flat areola.</b>", k: "key", why: "Observing a feed shows the latch problem.", sec: "presentation" }
      ] },
      { type: "choose", tag: "Diagnose", q: "Diagnosis?", sec: "overview",
        teach: "Engorgement: days 3–5, both breasts hard, painful, swollen, shiny; flat areola; poor latch. Plugged duct: one tender lump. Mastitis: red wedge, fever ≥ 38.5 °C.",
        options: [
          { t: "Breast engorgement", ok: true, why: "Day 4, both breasts hard and shiny, no fever.", ref: "Engorgement chapter (Merck)" },
          { t: "Mastitis", ok: false, harm: 15, why: "There is no fever or red wedge, so not mastitis." },
          { t: "Breast abscess", ok: false, harm: 20, why: "There is no fluctuant mass to suggest an abscess." },
          { t: "Physiological fullness", ok: false, harm: 10, why: "Fullness is soft with milk flowing; this is hard and painful." }
        ] },
      { type: "choose", tag: "Relieve", q: "Advice?", sec: "manage", heal: 15,
        teach: "Feed 8–12 times in 24 h on demand; correct latch; before feeds warm compress and hand-express a little to soften the areola; cool compresses between; supportive bra; ibuprofen or paracetamol; express only to comfort.",
        options: [
          { t: "Feed 8–12 times a day, soften areola before feeds, cool packs between, ibuprofen", ok: true, why: "Frequent milk removal relieves the stasis.", ref: "Engorgement chapter (Merck)" },
          { t: "Stop breastfeeding until it settles", ok: false, harm: 35, pit: "stop-feed", why: "Stopping feeds worsens engorgement." },
          { t: "Antibiotics", ok: false, harm: 20, pit: "antibiotic", why: "Antibiotics are only for infective mastitis." },
          { t: "Pump to empty fully every hour", ok: false, harm: 15, why: "Express only to comfort, not to empty." }
        ] },
      { type: "choose", tag: "Lump", scene: "<p>On day 10 she has <b>one mildly tender lump</b>, no fever, feeling well.</p>", q: "Diagnosis and plan?", sec: "overview",
        teach: "Plugged duct: mildly tender lump, no systemic signs — continue feeding, positioning, warmth before feeds.",
        options: [
          { t: "Plugged duct — keep feeding from that side, vary position, analgesia", ok: true, why: "A plugged duct clears with continued milk removal.", ref: "Engorgement chapter" },
          { t: "Antibiotics", ok: false, harm: 20, pit: "antibiotic", why: "No systemic signs; antibiotics aren't needed." },
          { t: "Stop that side", ok: false, harm: 25, pit: "stop-feed", why: "Stopping that side worsens stasis." },
          { t: "Breast cancer referral", ok: false, harm: 10, why: "A mildly tender lump without systemic signs fits a plugged duct." }
        ] },
      { type: "choose", tag: "Fever", scene: "<p>On day 14 she has a <b>red, hot wedge</b> on the right breast and <b>fever 38.8 °C</b>; no better after 24 hours of frequent feeding.</p>", q: "Plan?", sec: "ddx",
        teach: "Fever ≥ 38.5 °C → think mastitis. Antibiotics only for infective mastitis (no response in 12–24 h) — see mastitis page. Fluctuant mass → abscess.",
        options: [
          { t: "Infective mastitis — antibiotics per mastitis page, keep breastfeeding, analgesia", ok: true, why: "Fever ≥ 38.5 with no response to feeding = infective mastitis.", ref: "Engorgement chapter; mastitis page" },
          { t: "Stop breastfeeding", ok: false, harm: 30, pit: "stop-feed", why: "Continue feeding to clear the breast." },
          { t: "Cool packs only", ok: false, harm: 25, why: "Infective mastitis now needs antibiotics." },
          { t: "Incise the red area", ok: false, harm: 25, why: "No fluctuant abscess to drain." }
        ] }
    ],
    debrief: `<ul><li><b>Day 3–5, both breasts hard</b> = engorgement.</li>
      <li><b>Feed 8–12 times/24 h,</b> soften areola, cool packs, ibuprofen.</li>
      <li><b>One lump, no fever</b> = plugged duct.</li>
      <li><b>Fever ≥ 38.5 + red wedge</b> → mastitis; keep feeding.</li></ul>`
  });
})();
