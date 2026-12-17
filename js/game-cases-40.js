/* Clinical Quest cases, set 40 (17 Dec 2026): district hospital cases (band 3) —
   appendicitis in a 9-year-old, intussusception in an infant, placental abruption,
   adult epiglottitis, childhood ITP.
   Every finding, threshold and dose is taken from the named chapter (js/pages/<chapter>.js) and its references. */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;

  /* ===================== 1. Appendicitis in a child ===================== */
  add({
    id: "appendix-tsirang-boy", chapter: "appendicitis-child", chapterTitle: "Acute Appendicitis — Children & Adolescents",
    title: "He can't hop", teaser: "A 9-year-old's pain started at the navel and moved to the right. He won't eat and limps in. Score him, treat the pain — and don't let a scan delay theatre.", specialty: "Surgery", hue: 20, level: 3, diff: 3, band: 3,
    badge: "Ask Him to Hop", diagnosis: "Acute appendicitis (PAS 10)",
    patient: "Boy, 9 years, 28 kg", setting: "District hospital, Tsirang",
    vitals: { Temp: "38.1 °C", HR: "118", BP: "102/64", RR: "22" }, start: 50, target: 84,
    objectives: [
      { t: "Score and diagnose", stages: [3] },
      { t: "First orders with correct doses", stages: [4, 5] },
      { t: "Check the mimics and plan surgery", stages: [7, 8] }
    ],
    pitfalls: [
      { id: "no-analgesia", t: "Withholding analgesia to 'keep signs'." },
      { id: "dose-error", t: "Dose errors." },
      { id: "scan-delay", t: "Delaying surgery for imaging." },
      { id: "miss-testis", t: "Not examining the testes." }
    ],
    intro: "<p>A 9-year-old (28 kg) has had pain <b>first around the navel, now on the right</b>, since yesterday. He won't eat, <b>vomited twice after the pain began</b>, and limps in.</p>",
    stages: [
      { type: "history", q: "Ask.", items: [
        { t: "Order: pain or vomiting first?", a: "<b>Pain first, then vomiting.</b>", k: "key", why: "Vomiting first suggests gastroenteritis.", sec: "presentation" },
        { t: "Appetite", a: "<b>Won't eat.</b>", k: "key", why: "A hungry child rarely has appendicitis.", sec: "presentation" },
        { t: "Diarrhoea, cough, urinary symptoms?", a: "None.", k: "key", why: "Mimics.", sec: "ddx" },
        { t: "Sick contacts", a: "None.", k: "ok", why: "Gastroenteritis.", sec: "ddx" }
      ] },
      { type: "exam", q: "Examine.", items: [
        { t: "Ask him to hop", a: "<b>Can't — too painful.</b>", k: "key", why: "Peritoneal irritation.", sec: "presentation" },
        { t: "Abdomen", a: "<b>RIF tenderness and guarding.</b>", k: "key", why: "Local peritonitis.", sec: "presentation" },
        { t: "Testes", a: "<b>Normal.</b>", k: "key", why: "Exclude torsion in every boy.", sec: "ddx" },
        { t: "Chest", a: "Clear.", k: "ok", why: "Right lower lobe pneumonia.", sec: "ddx" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "FBC", tier: 2, tat: 60, a: "<b>WBC 14.2, neutrophils 80%.</b>", k: "key", why: "Part of the PAS.", sec: "glance" },
        { t: "Urine dipstick, glucose", tier: 1, tat: 5, a: "Normal; glucose 5.8.", k: "key", why: "UTI and DKA mimics.", sec: "ddx" },
        { t: "Ultrasound", tier: 2, tat: 120, a: "Non-compressible appendix 9 mm.", k: "ok", why: "Confirms — but mustn't delay theatre.", sec: "glance" }
      ] },
      { type: "choose", tag: "Score", q: "Migration, anorexia, vomiting, hop pain, RIF tenderness, fever, WBC 14.2 with neutrophilia. PAS?", sec: "glance",
        teach: "Paediatric Appendicitis Score: 0–3 low, 4–6 ultrasound and observe, 7–10 surgeon now.",
        options: [
          { t: "PAS 10 — surgeon now", ok: true, why: "Every feature fits; the score is most reliable at this age.", ref: "Chapter; PAS" },
          { t: "PAS 4 — observe overnight", ok: false, harm: 15, why: "He scores 10 on the PAS, not 4." },
          { t: "Low risk — home", ok: false, harm: 25, why: "High score needs surgery." },
          { t: "Scores don't work in children", ok: false, why: "PAS works best in this age group." }
        ] },
      { type: "choose", tag: "Orders", q: "First orders?", sec: "manage", heal: 15,
        teach: "Nil by mouth, IV access, bloods incl. group and save; maintenance isotonic fluid; analgesia: paracetamol 15 mg/kg, morphine 0.1 mg/kg IV (28 kg → 2.8 mg) titrated — pain relief doesn't hide the diagnosis; ondansetron 0.15 mg/kg (max 4 mg).",
        options: [
          { t: "Nil by mouth, IV fluids, morphine 2.8 mg IV titrated, ondansetron, group and save", ok: true, why: "Comfort and safety; analgesia doesn't mask signs.", ref: "Chapter" },
          { t: "No analgesia until the surgeon sees him", ok: false, harm: 15, pit: "no-analgesia", why: "Pain relief doesn't hide the diagnosis." },
          { t: "Morphine 28 mg IV", ok: false, harm: 35, pit: "dose-error", why: "A tenfold error — 0.1 mg/kg is 2.8 mg." },
          { t: "Oral fluids and paracetamol", ok: false, harm: 10, why: "Nil by mouth before theatre." }
        ] },
      { type: "choose", tag: "Antibiotics", q: "Antibiotics?", sec: "manage",
        teach: "Ceftriaxone 80 mg/kg once daily (max 2 g) + metronidazole 7.5 mg/kg 8-hourly (max 500 mg) (WHO AWaRe). 28 kg → ceftriaxone 2 g (2,240 capped), metronidazole 210 mg. STG alternative ampicillin + metronidazole.",
        options: [
          { t: "Ceftriaxone 2 g (80 mg/kg, capped) + metronidazole 210 mg 8-hourly", ok: true, why: "Covers gut organisms; doses checked.", ref: "WHO AWaRe; chapter" },
          { t: "Metronidazole 2,100 mg", ok: false, harm: 30, pit: "dose-error", why: "A tenfold error — 210 mg." },
          { t: "Ceftriaxone 2,240 mg", ok: false, harm: 10, pit: "dose-error", why: "Ceftriaxone is capped at 2 g." },
          { t: "No antibiotics", ok: false, harm: 15, why: "One pre-op dose at least." }
        ] },
      { type: "choose", tag: "Why?", q: "Why does pain move from navel to the right iliac fossa?", sec: "patho",
        teach: "Visceral then parietal irritation: blocked lumen → distension → central visceral pain; inflamed appendix touches parietal peritoneum → localised RIF pain.",
        options: [
          { t: "First visceral pain from the distended appendix, then parietal peritoneum is irritated locally", ok: true, why: "This explains the pain migration.", ref: "Chapter" },
          { t: "The appendix moves", ok: false, why: "Nerve supply explains it." },
          { t: "Two different diseases", ok: false, why: "It is one process, not two." },
          { t: "It's psychological", ok: false, why: "This is a classic organic pattern." }
        ] },
      { type: "choose", tag: "Plan", q: "Ultrasound list is 4 hours away. Surgeon available now.", sec: "manage",
        teach: "PAS 7–10: surgeon now; ultrasound can confirm but must not delay theatre. Appendicectomy within 24 h; one pre-op antibiotic dose for uncomplicated.",
        options: [
          { t: "Surgical review and appendicectomy without waiting for the scan", ok: true, why: "Delay risks perforation in children.", ref: "Chapter" },
          { t: "Wait 4 hours for ultrasound", ok: false, harm: 15, pit: "scan-delay", why: "Imaging must not delay theatre." },
          { t: "CT first", ok: false, harm: 15, pit: "scan-delay", why: "CT only when nothing else answers." },
          { t: "Antibiotics alone at a district hospital", ok: false, harm: 10, why: "Needs specialist follow-up; surgery remains standard here." }
        ] },
      { type: "choose", tag: "Mimic", scene: "<p><b>A 13-year-old boy</b> with sudden lower abdominal pain and vomiting; abdomen soft.</p>", q: "What must you examine?", sec: "ddx",
        teach: "Testicular torsion: sudden pain, high tender testis, vomiting — examine the testes in every boy; urgent exploration. Girls: pregnancy test, ovarian torsion.",
        options: [
          { t: "The testes — torsion can present as abdominal pain", ok: true, why: "A missed torsion loses the testis.", ref: "Chapter" },
          { t: "Only the abdomen", ok: false, harm: 25, pit: "miss-testis", why: "Torsion refers pain to the abdomen." },
          { t: "Pregnancy test", ok: false, why: "He's a boy — check testes." },
          { t: "Throat", ok: false, harm: 10, pit: "miss-testis", why: "Examine the testes first." }
        ] }
    ],
    debrief: `<ul><li><b>Clues:</b> migration to RIF, anorexia, vomiting after pain, can't hop, low fever.</li>
      <li><b>PAS</b> 0–3 low, 4–6 scan/observe, 7–10 surgeon now.</li>
      <li><b>Orders:</b> NBM, fluids, morphine 0.1 mg/kg (pain relief doesn't hide signs), ceftriaxone 80 mg/kg (max 2 g) + metronidazole 7.5 mg/kg.</li>
      <li><b>Imaging never delays theatre.</b></li>
      <li><b>Always check</b> testes, chest, urine, glucose, pregnancy in girls.</li></ul>`
  });

  /* ===================== 2. Intussusception ===================== */
  add({
    id: "intuss-tsirang-infant", chapter: "intuss-child", chapterTitle: "Intussusception & Bowel Obstruction in Children",
    title: "Red-currant jelly", teaser: "A 9-month-old screams in bouts, goes pale and floppy between them, and has just passed a stool like red jelly. Stabilise and send him where the enema is.", specialty: "Surgery", hue: 0, level: 3, diff: 3, band: 3,
    badge: "Screams, Pale, Jelly", diagnosis: "Intussusception",
    patient: "Boy, 9 months, 9 kg", setting: "District hospital, Tsirang",
    vitals: { HR: "164", Temp: "37.8 °C", CRT: "2 s", RR: "36" }, start: 45, target: 83,
    objectives: [
      { t: "Recognise intussusception", stages: [3] },
      { t: "Stabilise with correct fluids and antibiotics", stages: [4, 5] },
      { t: "Know reduction and bilious vomiting rules", stages: [7] }
    ],
    pitfalls: [
      { id: "ge-label", t: "Calling it gastroenteritis." },
      { id: "dose-error", t: "Dose errors." },
      { id: "delay-refer", t: "Delaying referral." }
    ],
    intro: "<p>A 9-month-old (9 kg) has had <b>bouts of screaming with pallor</b> for 18 hours, drawing up his legs, vomiting, and now a stool like <b>red-currant jelly</b>.</p>",
    stages: [
      { type: "history", q: "Ask.", items: [
        { t: "Pattern of crying", a: "<b>Every 15–20 minutes; pale and quiet between.</b>", k: "key", why: "Paroxysmal colic.", sec: "presentation" },
        { t: "Vomit colour", a: "Milky, now yellow-green.", k: "key", why: "Bilious later.", sec: "presentation" },
        { t: "Stool", a: "<b>Blood and mucus.</b>", k: "key", why: "Late sign.", sec: "presentation" },
        { t: "Recent cold", a: "Yes, last week.", k: "ok", why: "Lymphoid lead point.", sec: "patho" }
      ] },
      { type: "exam", q: "Examine.", items: [
        { t: "Abdomen", a: "<b>Sausage-shaped mass, right upper quadrant.</b>", k: "key", why: "Classic.", sec: "presentation" },
        { t: "Perfusion, alertness", a: "Lethargic; CRT 2 s.", k: "key", why: "Shock risk.", sec: "manage" },
        { t: "Peritonism", a: "None.", k: "key", why: "Peritonitis → surgery.", sec: "manage" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Ultrasound if available", tier: 2, tat: 60, a: "<b>Target sign.</b>", k: "key", why: "Confirms.", sec: "invest" },
        { t: "Glucose, electrolytes", tier: 1, tat: 15, a: "Glucose 4.6; Na 136.", k: "ok", why: "Fluid planning.", sec: "manage" }
      ] },
      { type: "choose", tag: "Diagnose", q: "Episodic screaming, pallor, sausage mass, red-currant stool at 9 months.", sec: "presentation",
        teach: "Intussusception: commonest cause of obstruction 3 months–3 years; episodic screaming, drawing up legs, pallor, vomiting, red-currant stool (late), RUQ sausage mass; lethargy alone in some infants.",
        options: [
          { t: "Intussusception", ok: true, why: "Classic features at the classic age.", ref: "Bhutan STG 12.4.4" },
          { t: "Gastroenteritis", ok: false, harm: 25, pit: "ge-label", why: "Episodic pain and a mass mean obstruction." },
          { t: "Colic", ok: false, harm: 25, pit: "ge-label", why: "Blood and mass are red flags." },
          { t: "Dysentery", ok: false, harm: 15, pit: "ge-label", why: "Mass and colic point to intussusception." }
        ] },
      { type: "choose", tag: "Stabilise", q: "STG stabilisation for 9 kg?", sec: "manage", heal: 15,
        teach: "STG 12.4.4: ABC, NPO, NG tube, IV maintenance (9 kg → 900 mL/day ≈ 38 mL/h), ampicillin 25 mg/kg 6-hourly (225 mg) + gentamicin 5 mg/kg daily (45 mg); refer urgently with escort.",
        options: [
          { t: "NPO, NG tube, maintenance 38 mL/h, ampicillin 225 mg 6-hourly + gentamicin 45 mg daily, urgent referral with escort", ok: true, why: "STG doses, checked against weight.", ref: "Bhutan STG 12.4.4" },
          { t: "Gentamicin 450 mg", ok: false, harm: 35, pit: "dose-error", why: "A tenfold error — 5 mg/kg is 45 mg." },
          { t: "ORS and observe", ok: false, harm: 25, pit: "delay-refer", why: "Obstruction needs NPO and referral." },
          { t: "Maintenance 380 mL/h", ok: false, harm: 30, pit: "dose-error", why: "A tenfold error — about 38 mL/h." }
        ] },
      { type: "choose", tag: "Refer", q: "Where and why?", sec: "manage",
        teach: "Enema reduction (air or saline) if stable without peritonitis — success 80–90%, recurrence ~10% — and paediatric surgery are at JDWNRH. Surgery: peritonitis, perforation, shock, failed reduction.",
        options: [
          { t: "To JDWNRH for air/saline enema reduction; surgery if peritonitis or failure", ok: true, why: "Enema avoids surgery in most.", ref: "Chapter" },
          { t: "Open surgery here immediately", ok: false, harm: 10, why: "Enema reduction comes first if stable." },
          { t: "Wait 24 h to see if it reduces", ok: false, harm: 25, pit: "delay-refer", why: "The bowel becomes ischaemic while waiting." },
          { t: "Barium meal", ok: false, harm: 10, why: "Reduction is by enema, not barium meal." }
        ] },
      { type: "choose", tag: "Why?", q: "Why does delay cause bloody stool and perforation?", sec: "patho",
        teach: "Lead point (lymphoid hyperplasia after a virus) → ileum telescopes into colon → venous congestion → ischaemia → perforation.",
        options: [
          { t: "Telescoped bowel loses venous drainage, becomes ischaemic, then perforates", ok: true, why: "This explains the urgency.", ref: "Chapter" },
          { t: "Infection in the stool", ok: false, why: "Ischaemia causes the blood." },
          { t: "Haemorrhoids", ok: false, why: "Haemorrhoids don't occur in infants." },
          { t: "Vitamin K deficiency", ok: false, why: "The cause is mechanical, not a deficiency." }
        ] },
      { type: "choose", tag: "Bilious", scene: "<p><b>A 4-day-old</b> has green vomiting.</p>", q: "What now?", sec: "glance",
        teach: "Bilious vomiting = malrotation/volvulus until proven otherwise; urgent contrast study/surgery.",
        options: [
          { t: "Malrotation with volvulus until proven otherwise — NPO, NG, IV fluids, urgent surgical referral", ok: true, why: "Volvulus kills the whole midgut within hours.", ref: "Chapter" },
          { t: "Change formula", ok: false, harm: 30, pit: "delay-refer", why: "Green vomit is a surgical emergency." },
          { t: "Reflux — upright feeds", ok: false, harm: 30, pit: "delay-refer", why: "Bilious vomit is never reflux." },
          { t: "Observe 2 days", ok: false, harm: 30, pit: "delay-refer", why: "The midgut can die within hours." }
        ] }
    ],
    debrief: `<ul><li><b>Intussusception</b> (3 months–3 years): episodic screaming, pallor, vomiting, sausage mass, red-currant stool (late).</li>
      <li><b>STG:</b> NPO, NG, maintenance fluids, ampicillin 25 mg/kg 6-hourly + gentamicin 5 mg/kg daily; refer.</li>
      <li><b>Enema reduction</b> at JDWNRH (80–90%); surgery if peritonitis/failed.</li>
      <li><b>Bilious vomiting in a neonate</b> = malrotation until proven otherwise.</li></ul>`
  });

  /* ===================== 3. Placental abruption ===================== */
  add({
    id: "abruption-pemagatshel", chapter: "aph-preg", chapterTitle: "Antepartum Haemorrhage (APH)",
    title: "A hard, tender uterus", teaser: "At 35 weeks with pre-eclampsia, a mother has sudden pain and dark bleeding. Her uterus is woody and the fetal heart is 90. Don't put a finger in — yet.", specialty: "Obstetrics", hue: 345, level: 3, diff: 3, band: 3,
    badge: "Woody Uterus", diagnosis: "Placental abruption with fetal distress",
    patient: "Woman, 34 years, para 3, 35 weeks", setting: "District hospital, Pemagatshel",
    vitals: { Pulse: "118", BP: "150/100", "FHR": "90/min", SpO2: "97%" }, start: 40, target: 65,
    objectives: [
      { t: "Tell abruption from praevia and rupture", stages: [3] },
      { t: "Resuscitate and deliver", stages: [4, 5] },
      { t: "Anticipate DIC and PPH", stages: [7] }
    ],
    pitfalls: [
      { id: "ve-praevia", t: "Vaginal examination before praevia is excluded." },
      { id: "delay-delivery", t: "Delaying delivery in abruption." },
      { id: "miss-dic", t: "Not preparing for DIC/PPH." }
    ],
    intro: "<p>A 34-year-old para 3 at <b>35 weeks with pre-eclampsia</b> has sudden <b>abdominal pain and dark vaginal bleeding</b>.</p>",
    stages: [
      { type: "history", q: "Ask.", items: [
        { t: "Pain", a: "<b>Constant, severe.</b>", k: "key", why: "Abruption is painful; praevia painless.", sec: "overview" },
        { t: "Fetal movements", a: "<b>Reduced.</b>", k: "key", why: "Fetal distress.", sec: "overview" },
        { t: "Previous caesarean, placenta site on scan", a: "No CS; fundal placenta at 20 weeks.", k: "ok", why: "Praevia/rupture risk.", sec: "overview" }
      ] },
      { type: "exam", q: "Examine.", items: [
        { t: "Uterus", a: "<b>Hard, tender, woody; fetal parts hard to feel.</b>", k: "key", why: "Abruption.", sec: "overview" },
        { t: "Fetal heart", a: "<b>90/min.</b>", k: "key", why: "Fetal distress.", sec: "overview" },
        { t: "Vaginal examination", a: "Not done.", k: "harm", why: "Not until praevia excluded.", sec: "glance" },
        { t: "Pulse, BP", a: "118; 150/100.", k: "ok", why: "Shock with pre-eclampsia.", sec: "glance" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Bedside clotting test (20-minute WBCT)", tier: 1, tat: 20, a: "<b>Clot forms but small.</b>", k: "key", why: "DIC screen.", sec: "manage" },
        { t: "Group and crossmatch, Hb", tier: 2, tat: 45, a: "Hb 9.4.", k: "key", why: "Blood early.", sec: "manage" },
        { t: "Ultrasound for placental site", tier: 2, tat: 30, a: "Fundal placenta; retroplacental clot.", k: "ok", why: "Excludes praevia.", sec: "overview" }
      ] },
      { type: "choose", tag: "Which?", q: "Painful, tense uterus, dark bleeding, fetal distress, pre-eclampsia.", sec: "overview",
        teach: "Abruption: constant pain, tense woody uterus, shock out of proportion, fetal distress; associations: hypertension, trauma. Praevia: painless bright red, soft uterus. Rupture: pain then sudden relief + shock.",
        options: [
          { t: "Placental abruption (grade 2: tender uterus, fetal distress)", ok: true, why: "Pain, woody uterus, pre-eclampsia.", ref: "Bhutan Midwifery Standards; India STG" },
          { t: "Placenta praevia", ok: false, why: "Praevia is painless with a soft uterus." },
          { t: "Ruptured uterus", ok: false, why: "No sudden relief, no scar, not in labour." },
          { t: "Labour 'show'", ok: false, harm: 20, why: "Woody uterus and FHR 90 mean abruption." }
        ] },
      { type: "choose", tag: "Resus", q: "First actions?", sec: "manage", heal: 15,
        teach: "Left lateral tilt, oxygen, two large IV lines, Ringer's lactate or saline, Foley catheter, blood early; fresh whole blood/FFP for coagulopathy; magnesium sulfate for pre-eclampsia.",
        options: [
          { t: "Left tilt, oxygen, two large IV lines, Ringer's, catheter, crossmatch, magnesium sulfate for pre-eclampsia", ok: true, why: "Restores circulation and prevents eclampsia.", ref: "Chapter" },
          { t: "Vaginal exam to assess cervix", ok: false, harm: 20, pit: "ve-praevia", why: "Not until praevia is excluded." },
          { t: "Lie flat on her back", ok: false, harm: 15, why: "Lying flat causes aortocaval compression." },
          { t: "Wait for labour to start", ok: false, harm: 25, pit: "delay-delivery", why: "Abruption needs urgent delivery." }
        ] },
      { type: "choose", tag: "Deliver", q: "Fetus alive with distress; cervix closed. Mode?", sec: "manage",
        teach: "Abruption: urgent delivery. Fetus alive and birth not imminent, or fetal distress → caesarean. Near term, cephalic, cervix > 4 cm → amniotomy and labour. Fully dilated → instrumental.",
        options: [
          { t: "Urgent caesarean section", ok: true, why: "Live fetus in distress, birth not imminent.", ref: "Chapter; India STG" },
          { t: "Induction with oxytocin and wait", ok: false, harm: 25, pit: "delay-delivery", why: "Fetal distress needs caesarean." },
          { t: "Tocolysis to delay", ok: false, harm: 25, pit: "delay-delivery", why: "Never delay delivery in abruption." },
          { t: "Steroids then deliver in 48 h", ok: false, harm: 25, pit: "delay-delivery", why: "The distressed fetus can't wait." }
        ] },
      { type: "choose", tag: "Why?", q: "Why is shock out of proportion to visible bleeding?", sec: "patho",
        teach: "Bleeding can be concealed behind the placenta (concealed/mixed); grade 3: fetal death, maternal shock, extensive concealed haemorrhage, coagulopathy.",
        options: [
          { t: "Blood is trapped behind the placenta, so loss is hidden", ok: true, why: "Resuscitate by signs, not visible loss.", ref: "Chapter" },
          { t: "She's anxious", ok: false, harm: 10, why: "Shock reflects real loss." },
          { t: "Pre-eclampsia causes all of it", ok: false, why: "The bleeding is concealed." },
          { t: "Measurement error", ok: false, why: "It is concealed haemorrhage." }
        ] },
      { type: "choose", tag: "After", q: "After delivery, what must you prepare for?", sec: "manage",
        teach: "Watch for DIC, renal failure and PPH; fresh whole blood or FFP for coagulopathy.",
        options: [
          { t: "PPH and DIC: uterotonics ready, repeat clotting test, fresh blood/FFP, urine output", ok: true, why: "Abruption commonly causes DIC and PPH.", ref: "India STG; chapter" },
          { t: "Nothing; the danger is over", ok: false, harm: 25, pit: "miss-dic", why: "DIC and PPH commonly follow." },
          { t: "Aspirin for pre-eclampsia", ok: false, harm: 20, why: "Aspirin adds to the bleeding risk." },
          { t: "Discharge next morning", ok: false, harm: 15, pit: "miss-dic", why: "Monitor for renal failure." }
        ] }
    ],
    debrief: `<ul><li><b>Never a VE</b> until praevia excluded (or in theatre).</li>
      <li><b>Abruption:</b> pain, woody uterus, dark blood, fetal distress, shock out of proportion.</li>
      <li><b>Praevia:</b> painless, bright, soft uterus. <b>Rupture:</b> pain then relief + shock → laparotomy.</li>
      <li><b>Resuscitate:</b> tilt, O₂, 2 lines, catheter, blood; deliver urgently; magnesium if pre-eclampsia.</li>
      <li><b>Prepare</b> for PPH and DIC.</li></ul>`
  });

  /* ===================== 4. Adult epiglottitis ===================== */
  add({
    id: "epiglottitis-adult", chapter: "epiglottitis", chapterTitle: "Epiglottitis (Supraglottitis)",
    title: "Worst sore throat of my life", teaser: "A 45-year-old diabetic can't swallow his saliva and speaks with a muffled voice. His throat looks almost normal. That's the trap.", specialty: "ENT", hue: 200, level: 3, diff: 3, band: 3,
    badge: "Normal Throat, Can't Swallow", diagnosis: "Acute supraglottitis (adult)",
    patient: "Man, 45 years, diabetic", setting: "District hospital",
    vitals: { Temp: "39.0 °C", Pulse: "116", RR: "24", SpO2: "95%" }, start: 45, target: 21,
    objectives: [
      { t: "Recognise supraglottitis", stages: [3] },
      { t: "Secure the airway safely", stages: [4] },
      { t: "Treat and know the child version", stages: [5, 7] }
    ],
    pitfalls: [
      { id: "lie-flat", t: "Forcing him to lie flat or sending to X-ray." },
      { id: "dose-error", t: "Dose errors." },
      { id: "probe-throat", t: "Examining a child's throat." }
    ],
    intro: "<p>A 45-year-old with diabetes has a <b>severe sore throat for 12 hours</b>, cannot swallow, is <b>drooling</b>, and speaks with a <b>muffled voice</b>.</p>",
    stages: [
      { type: "history", q: "Ask.", items: [
        { t: "Swallowing saliva", a: "<b>Can't — spitting into a cup.</b>", k: "key", why: "Drooling = supraglottic swelling.", sec: "presentation" },
        { t: "Breathing, voice", a: "<b>Muffled voice; noisy breathing starting.</b>", k: "key", why: "Airway threat.", sec: "presentation" },
        { t: "Cough", a: "Little.", k: "ok", why: "Little cough in epiglottitis.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine gently (adult).", items: [
        { t: "Posture", a: "<b>Sitting forward, neck extended.</b>", k: "key", why: "Tripod position.", sec: "presentation" },
        { t: "Pharynx", a: "<b>Almost normal.</b>", k: "key", why: "Pharynx may look normal.", sec: "presentation" },
        { t: "Soft stridor", a: "Present on inspiration.", k: "key", why: "Obstruction.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Send for neck X-ray", tier: 2, tat: 60, a: "Leaves the resuscitation area.", k: "harm", why: "Never send to X-ray.", sec: "glance" },
        { t: "Blood culture (after airway plan)", tier: 2, tat: 2880, a: "Taken.", k: "key", why: "Cultures.", sec: "manage" },
        { t: "Glucose", tier: 1, tat: 2, a: "16.8 mmol/L.", k: "ok", why: "Comorbidity.", sec: "glance" }
      ] },
      { type: "choose", tag: "Recognise", q: "Severe sore throat, drooling, muffled voice, stridor, near-normal pharynx.", sec: "presentation",
        teach: "Supraglottitis: abrupt fever, severe sore throat, drooling, can't swallow, muffled voice, soft stridor, tripod, little cough; pharynx may look normal. Now mainly adults with comorbidities.",
        options: [
          { t: "Acute epiglottitis/supraglottitis", ok: true, why: "Classic signs with normal-looking pharynx.", ref: "Chapter" },
          { t: "Simple pharyngitis", ok: false, harm: 20, why: "Drooling and stridor are red flags." },
          { t: "Quinsy", ok: false, why: "No peritonsillar swelling." },
          { t: "Croup", ok: false, why: "No barking cough, and he's an adult." }
        ] },
      { type: "choose", tag: "Airway", q: "What do you do?", sec: "manage", heal: 15,
        teach: "Keep upright and calm, humidified O₂, call senior anaesthesia + ENT; adults: fibreoptic intubation if severe, otherwise ICU with intubation and cricothyrotomy tray at bedside. Don't lie flat; don't send to X-ray.",
        options: [
          { t: "Keep him sitting up, humidified oxygen, call anaesthesia and ENT, intubation and cricothyrotomy kit at bedside", ok: true, why: "The airway can close suddenly.", ref: "Chapter" },
          { t: "Lie him flat to examine", ok: false, harm: 25, pit: "lie-flat", why: "Can precipitate obstruction." },
          { t: "Send to X-ray", ok: false, harm: 25, pit: "lie-flat", why: "Never send an unsecured airway away." },
          { t: "Oral antibiotics and home", ok: false, harm: 30, why: "This is a life-threatening airway." }
        ] },
      { type: "choose", tag: "Antibiotic", q: "Antibiotic?", sec: "manage",
        teach: "Ceftriaxone 50–75 mg/kg IV once daily (max 2 g) or cefotaxime; add vancomycin if MRSA suspected; narrow to culture.",
        options: [
          { t: "Ceftriaxone 2 g IV once daily", ok: true, why: "Covers Hib, pneumococcus, streptococci.", ref: "Chapter" },
          { t: "Ceftriaxone 20 g", ok: false, harm: 30, pit: "dose-error", why: "A tenfold error — max 2 g." },
          { t: "Oral amoxicillin", ok: false, harm: 20, why: "Supraglottitis needs IV antibiotics." },
          { t: "Steroids only", ok: false, harm: 20, why: "Antibiotics are essential." }
        ] },
      { type: "choose", tag: "Why?", q: "Why drooling?", sec: "patho",
        teach: "Swollen supraglottis obstructs the airway and prevents clearing secretions — hence drooling; distress worsens obstruction.",
        options: [
          { t: "The swollen epiglottis blocks swallowing of secretions", ok: true, why: "A warning sign of airway obstruction.", ref: "Chapter" },
          { t: "Excess saliva production", ok: false, why: "He can't swallow the saliva he makes." },
          { t: "Dental infection", ok: false, why: "The cause is supraglottic swelling." },
          { t: "Nerve palsy", ok: false, why: "It is mechanical obstruction." }
        ] },
      { type: "choose", tag: "Child", scene: "<p><b>An unvaccinated 3-year-old</b>: high fever, drooling, tripod, soft stridor.</p>", q: "What NOT to do?", sec: "glance",
        teach: "Do not examine the throat, force lying down, cannulate an upset child, or send to X-ray. Keep upright on parent's lap, humidified O₂, intubate in theatre.",
        options: [
          { t: "Don't examine the throat, cannulate or lie the child down; keep on parent's lap, call anaesthesia", ok: true, why: "Upset can cause complete obstruction.", ref: "Chapter" },
          { t: "Tongue depressor to look", ok: false, harm: 30, pit: "probe-throat", why: "Can trigger total obstruction." },
          { t: "Cannulate first", ok: false, harm: 25, pit: "probe-throat", why: "Distress worsens obstruction." },
          { t: "Lie flat for X-ray", ok: false, harm: 25, pit: "lie-flat", why: "Never lie this child flat." }
        ] }
    ],
    debrief: `<ul><li><b>Supraglottitis:</b> severe sore throat, drooling, muffled voice, stridor, tripod — pharynx may look normal.</li>
      <li><b>Now mainly adults</b> (Hib vaccine in pentavalent).</li>
      <li><b>Airway:</b> upright, humidified O₂, anaesthesia + ENT, cricothyrotomy kit; no X-ray, no lying flat.</li>
      <li><b>Ceftriaxone</b> 50–75 mg/kg IV (max 2 g).</li>
      <li><b>Child:</b> don't look, don't cannulate, parent's lap, intubate in theatre.</li></ul>`
  });

  /* ===================== 5. Childhood ITP ===================== */
  add({
    id: "itp-wangdue-child", chapter: "itp", chapterTitle: "Immune Thrombocytopenia (ITP) — adults & children",
    title: "Spots after a cold", teaser: "A playful 4-year-old has petechiae two weeks after a cold. Platelets are 18. Everyone wants to transfuse. Treat the child, not the number.", specialty: "Haematology", hue: 300, level: 3, diff: 3, band: 3,
    badge: "Treat Bleeding, Not Numbers", diagnosis: "Childhood ITP with skin bleeding only",
    patient: "Boy, 4 years, 16 kg", setting: "District hospital, Wangdue",
    vitals: { Temp: "36.8 °C", HR: "104", BP: "96/60" }, start: 55, target: 79,
    objectives: [
      { t: "Confirm ITP and exclude leukaemia", stages: [3] },
      { t: "Observe skin-only bleeding", stages: [4] },
      { t: "Treat mucosal and life-threatening bleeding", stages: [6, 7] }
    ],
    pitfalls: [
      { id: "platelets-itp", t: "Platelet transfusion for skin bleeding." },
      { id: "miss-leukaemia", t: "Missing leukaemia." },
      { id: "nsaid-im", t: "NSAIDs or IM injections." },
      { id: "dose-error", t: "Dose errors." }
    ],
    intro: "<p>A 4-year-old (16 kg) has had <b>petechiae on his legs for 2 days</b>, 2 weeks after a cold. He is playful.</p>",
    stages: [
      { type: "history", q: "Ask.", items: [
        { t: "Bleeding from gums, nose, urine, stool", a: "<b>None.</b>", k: "key", why: "Mucosal bleeding changes management.", sec: "manage" },
        { t: "Fever, bone pain, weight loss", a: "<b>None.</b>", k: "key", why: "Leukaemia features.", sec: "presentation" },
        { t: "Recent illness", a: "Cold 2 weeks ago.", k: "ok", why: "Typical trigger.", sec: "overview" },
        { t: "Medicines", a: "None.", k: "ok", why: "Drug causes.", sec: "overview" }
      ] },
      { type: "exam", q: "Examine.", items: [
        { t: "Nodes, liver, spleen", a: "<b>None palpable.</b>", k: "key", why: "If present, think leukaemia.", sec: "presentation" },
        { t: "Skin, mouth", a: "Petechiae on legs; no wet purpura.", k: "key", why: "Skin-only bleeding.", sec: "manage" },
        { t: "Pallor", a: "None.", k: "ok", why: "Normal Hb expected.", sec: "glance" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "FBC and film", tier: 2, tat: 60, a: "<b>Platelets 18; Hb and WBC normal; film: large platelets only.</b>", k: "key", why: "Isolated thrombocytopenia, no blasts.", sec: "glance" },
        { t: "Bone marrow", tier: 3, tat: 2880, a: "Not needed.", k: "low", why: "Typical ITP.", sec: "glance" }
      ] },
      { type: "choose", tag: "Diagnose", q: "Isolated platelets 18, normal Hb/WBC, film normal except large platelets, no nodes or spleen.", sec: "glance",
        teach: "ITP: isolated low platelets, normal Hb and WBC; film shows no blasts, fragments or clumping; otherwise well. If fever, weight loss, bone pain, nodes or big spleen → leukaemia, lymphoma, infection.",
        options: [
          { t: "Childhood ITP", ok: true, why: "Isolated thrombocytopenia in a well child after a virus.", ref: "ASH 2019; chapter" },
          { t: "Leukaemia", ok: false, why: "Normal Hb, WBC and film; no nodes or spleen." },
          { t: "Dengue", ok: false, why: "There's no fever to suggest dengue." },
          { t: "Haemophilia", ok: false, why: "Petechiae mean platelet problem." }
        ] },
      { type: "choose", tag: "Manage", q: "Skin bleeding only, platelets 18. Plan?", sec: "manage", heal: 15,
        teach: "Children with no or skin-only bleeding: observe as outpatient, whatever the count — no steroids, no IVIg, no platelets. Admit if far from care or diagnosis uncertain. Avoid aspirin, NSAIDs, IM injections, contact sports.",
        options: [
          { t: "Observe at home with bleeding advice, no NSAIDs or IM injections, no contact sports, review in a few days", ok: true, why: "Most children recover by themselves.", ref: "ASH 2019; chapter" },
          { t: "Platelet transfusion", ok: false, harm: 20, pit: "platelets-itp", why: "Not indicated for skin bleeding." },
          { t: "Prednisolone for 4 weeks", ok: false, harm: 15, why: "No steroids for skin-only bleeding." },
          { t: "Ibuprofen for any pain", ok: false, harm: 20, pit: "nsaid-im", why: "NSAIDs make bleeding worse." }
        ] },
      { type: "choose", tag: "Why?", q: "Why are platelets low?", sec: "patho",
        teach: "Autoantibodies and T cells against platelets; destroyed in spleen and liver; marrow production also impaired.",
        options: [
          { t: "Antibodies, often after a virus, destroy platelets in the spleen", ok: true, why: "Explains spontaneous recovery.", ref: "Chapter" },
          { t: "Marrow cancer", ok: false, why: "Film and exam are normal." },
          { t: "Low iron", ok: false, why: "The cause is autoimmune destruction." },
          { t: "Dehydration", ok: false, why: "The cause is immune destruction." }
        ] },
      { type: "choose", tag: "Mucosal", scene: "<p><b>Day 4</b>: heavy nosebleeds and gum bleeding; platelets 8.</p>", q: "What now?", sec: "manage",
        teach: "Non-life-threatening mucosal bleeding: prednisolone 2–4 mg/kg/day (max 120 mg) for 5–7 days then stop (16 kg → 32–64 mg/day).",
        options: [
          { t: "Prednisolone 2–4 mg/kg/day (32–64 mg) for 5–7 days, then stop; local measures", ok: true, why: "Short steroid course for mucosal bleeding.", ref: "ASH 2019; chapter" },
          { t: "Prednisolone 320 mg/day", ok: false, harm: 30, pit: "dose-error", why: "A tenfold error; max 120 mg." },
          { t: "Steroids for 3 months", ok: false, harm: 15, why: "Steroids no longer than 7 days." },
          { t: "Nothing", ok: false, harm: 15, why: "Mucosal bleeding needs treatment." }
        ] },
      { type: "choose", tag: "Life", scene: "<p><b>A different child</b> with ITP has a severe headache and vomiting; platelets 4.</p>", q: "What now?", sec: "manage",
        teach: "Life-threatening bleeding: IV methylprednisolone/dexamethasone + platelet transfusion now (don't delay, especially intracranial), tranexamic acid, IVIg if obtainable, urgent haematology/neurosurgery.",
        options: [
          { t: "Platelet transfusion now, IV steroid, tranexamic acid, urgent CT and transfer", ok: true, why: "Intracranial bleeding is the exception where platelets are given.", ref: "Chapter; ASH" },
          { t: "Observe — ITP is benign", ok: false, harm: 30, why: "Intracranial bleed suspected." },
          { t: "Oral prednisolone only", ok: false, harm: 25, why: "Too slow; needs platelets." },
          { t: "Lumbar puncture", ok: false, harm: 30, why: "Contraindicated with platelets 4." }
        ] }
    ],
    debrief: `<ul><li><b>ITP:</b> isolated low platelets, normal Hb/WBC/film, well child, no nodes or spleen.</li>
      <li><b>Skin-only bleeding:</b> observe, whatever the count — no steroids, no platelets.</li>
      <li><b>Mucosal bleeding:</b> prednisolone 2–4 mg/kg/day (max 120 mg) 5–7 days.</li>
      <li><b>Life-threatening bleed:</b> platelets + IV steroid + TXA; urgent transfer.</li>
      <li><b>Avoid</b> NSAIDs, aspirin, IM injections, contact sports.</li></ul>`
  });
})();
