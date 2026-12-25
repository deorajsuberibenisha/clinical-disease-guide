/* Clinical Quest cases, set 27 (17 Dec 2026): District-MO band (band 3, diff 3) —
   obstructed labour, newborn resuscitation, early haemolytic jaundice, PID, measles.
   Every finding, threshold and dose is taken from the named chapter (js/pages/<chapter>.js) and its references. */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;

  /* ===================== 1. Obstructed labour ===================== */
  add({
    id: "labour-lhuentse-obstructed", chapter: "labour-preg", chapterTitle: "Prolonged & Obstructed Labour",
    title: "Stuck at six centimetres", teaser: "A first labour at a district hospital: 6 cm for 6 hours, strong contractions, dark urine, pulse 116. Oxytocin — or the theatre?", specialty: "Obstetrics", hue: 320, level: 3, diff: 3, band: 3,
    badge: "No Oxytocin in Obstruction", diagnosis: "Obstructed labour (cephalopelvic disproportion) in a primigravida",
    patient: "Woman, 19 years, first pregnancy, 40 weeks", setting: "Lhuentse district hospital, labour room",
    vitals: { Pulse: "116", BP: "118/76", Temp: "37.6 °C", FHR: "164" }, start: 50, target: 70,
    decay: { grace: 65, every: 10, drop: 6, why: "Obstruction continued, raising the risk of rupture and fetal death." },
    objectives: [
      { t: "Read the partograph and recognise obstruction", stages: [3, 4] },
      { t: "Give the right first steps — and no oxytocin", stages: [5, 6] },
      { t: "Decide caesarean urgency and transfer safely", stages: [7] },
      { t: "Prevent PPH and fistula after delivery", stages: [9, 10] }
    ],
    pitfalls: [
      { id: "oxytocin-obstructed", t: "Oxytocin in obstructed labour." },
      { id: "fundal", t: "Fundal pressure or forceps from a high head." },
      { id: "delay-cs", t: "Delaying caesarean or referral." },
      { id: "miss-fistula", t: "Removing the catheter early after prolonged obstruction." }
    ],
    intro: "<p>A 19-year-old in her <b>first labour</b> has been at <b>6 cm for 6 hours</b> despite strong contractions. She is exhausted, her urine is dark, and her pulse is 116.</p>",
    stages: [
      { type: "history", q: "Review her labour.", items: [
        { t: "Contractions: how many, how strong?", a: "<b>4–5 in 10 minutes, each over 40 seconds.</b>", k: "key", why: "Good contractions without progress point to obstruction, not weak power.", sec: "presentation" },
        { t: "Membranes, liquor", a: "Ruptured 10 hours ago; light meconium.", k: "key", why: "Ruptured over 18 hours needs ampicillin; meconium is an alert.", sec: "manage" },
        { t: "Previous caesarean, ANC height, pelvis concerns?", a: "None; height 145 cm.", k: "key", why: "Short stature suggests a small pelvis.", sec: "patho" },
        { t: "Eating, drinking, passing urine?", a: "Vomiting; not passed urine for 5 hours.", k: "ok", why: "Dehydration and a full bladder obstruct further.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine.", items: [
        { t: "Abdomen: fifths palpable, lower segment, Bandl's ring", a: "<b>Head 3/5 palpable; lower segment tender; a groove across the abdomen.</b>", k: "key", why: "Bandl's ring and tender lower segment warn of impending rupture.", sec: "presentation" },
        { t: "Vaginal examination", a: "<b>6 cm; caput +++, moulding +++; oedematous cervix.</b>", k: "key", why: "Severe moulding means disproportion.", sec: "presentation" },
        { t: "Bladder, urine", a: "Distended bladder; ketones ++, blood +.", k: "key", why: "Signs of obstruction and dehydration.", sec: "presentation" },
        { t: "Fetal heart after a contraction", a: "164/min.", k: "ok", why: "Tachycardia is an alert (160 or above).", sec: "presentation" }
      ] },
      { type: "tests", q: "What do you check?", items: [
        { t: "Plot the partograph (cervix, descent, contractions, FHR, pulse)", tier: 1, tat: 5, a: "<b>Crossed the alert and action lines; no descent.</b>", k: "key", why: "The partograph turns slow progress into a timely decision.", sec: "glance" },
        { t: "Hb, group and crossmatch", tier: 2, tat: 45, a: "Hb 10.8; 2 units crossmatched.", k: "key", why: "Caesarean and PPH risk.", sec: "manage" },
        { t: "Urine dipstick", tier: 1, tat: 2, a: "Ketones ++, protein trace, blood +.", k: "ok", why: "Dehydration; haematuria from pressure.", sec: "presentation" },
        { t: "Routine CTG before deciding", tier: 2, tat: 60, a: "Not available; delay.", k: "harm", why: "The clinical picture is enough; delay is dangerous.", sec: "presentation" }
      ] },
      { type: "choose", tag: "Read", q: "6 cm for 6 hours with good contractions. What does the WHO Labour Care Guide say?", sec: "presentation",
        teach: "Alert values for no cervical progress: ≥6 h at 5 cm, ≥5 h at 6, ≥3 h at 7, ≥2.5 h at 8, ≥2 h at 9 cm; second stage ≥3 h nulliparous, ≥2 h multiparous. An alert means reassess, tell the senior, record the action.",
        options: [
          { t: "Alert: no progress for 5 hours or more at 6 cm — reassess the 3 Ps now", ok: true, why: "6 hours at 6 cm passes the 5-hour alert.", ref: "WHO Labour Care Guide 2020" },
          { t: "Normal — latent phase can be long", ok: false, harm: 15, pit: "delay-cs", why: "6 cm is active labour (WHO from 5 cm)." },
          { t: "Wait until 12 hours after 4 cm", ok: false, harm: 15, pit: "delay-cs", why: "Obstruction signs need action now, not a clock." },
          { t: "Normal for a first baby", ok: false, harm: 15, pit: "delay-cs", why: "The alert value applies to first labours too." }
        ] },
      { type: "choose", tag: "Diagnose", q: "Strong contractions, head 3/5, moulding +++, Bandl's ring, maternal tachycardia. What is it?", sec: "patho",
        teach: "The 3 Ps: Power, Passenger, Passage. Obstructed labour: no descent despite good contractions because of a mechanical block. Strong contractions thin the lower segment (Bandl's ring) → uterine rupture; pressure necrosis → vesicovaginal fistula; fetal death.",
        options: [
          { t: "Obstructed labour from disproportion (passage/passenger), threatening rupture", ok: true, why: "Good power with no descent and severe moulding.", ref: "Bhutan STG 2024 §11.6" },
          { t: "Weak contractions (power problem)", ok: false, harm: 15, pit: "oxytocin-obstructed", why: "Contractions are 4–5 in 10 minutes and strong." },
          { t: "Prolonged latent phase", ok: false, why: "She is at 6 cm, in active labour." },
          { t: "Normal progress", ok: false, harm: 20, pit: "delay-cs", why: "Progress has crossed the action line." }
        ] },
      { type: "choose", tag: "First steps", multi: true, q: "What do you do now? Select all.", sec: "manage", heal: 15,
        teach: "Obstructed labour: no oxytocin; IV Ringer's lactate for dehydration, Foley catheter, ampicillin 1 g IV stat then 500 mg 6-hourly, pain relief, urgent caesarean or referral.",
        options: [
          { t: "IV Ringer's lactate and a Foley catheter", ok: true, why: "Treats dehydration and empties the bladder.", ref: "Bhutan STG 2024 §11.6" },
          { t: "Ampicillin 1 g IV stat, then 500 mg 6-hourly", ok: true, why: "Prolonged labour with ruptured membranes risks sepsis." },
          { t: "Call the obstetrician/anaesthetist for urgent caesarean", ok: true, why: "Obstruction is relieved only by delivery." },
          { t: "Oxytocin infusion to strengthen contractions", ok: false, harm: 30, pit: "oxytocin-obstructed", why: "Oxytocin in obstruction ruptures the uterus." }
        ] },
      { type: "choose", tag: "Push?", q: "A relative asks you to push on her fundus to help the baby out.", sec: "manage",
        teach: "No fundal pressure. Assisted vaginal birth only in the second stage with the head low and engaged, criteria met and a trained operator; otherwise caesarean.",
        options: [
          { t: "No: fundal pressure and instrumental delivery from a high head are dangerous; caesarean is needed", ok: true, why: "Head 3/5 palpable at 6 cm — no vaginal route.", ref: "WHO 2018 intrapartum; chapter" },
          { t: "Fundal pressure in the next contraction", ok: false, harm: 25, pit: "fundal", why: "Fundal pressure risks uterine rupture." },
          { t: "Vacuum delivery now", ok: false, harm: 25, pit: "fundal", why: "Not fully dilated; head is high." },
          { t: "Episiotomy will solve it", ok: false, harm: 15, why: "The block is the pelvis, not the perineum." }
        ] },
      { type: "choose", tag: "Urgency", q: "The fetal heart drops to 90 and stays low. What category of caesarean?", sec: "manage",
        teach: "Category 1 (immediate threat — suspected rupture, abruption, cord prolapse, persistent fetal bradycardia): within 30 min. Category 2: within 60 min. If no theatre: emergency transfer with a health worker.",
        options: [
          { t: "Category 1 — within 30 minutes (or emergency transfer with a health worker)", ok: true, why: "Persistent fetal bradycardia with threatened rupture.", ref: "NICE/chapter caesarean categories" },
          { t: "Category 3 — later today", ok: false, harm: 25, pit: "delay-cs", why: "Immediate threat to mother and baby." },
          { t: "Wait for full dilatation", ok: false, harm: 30, pit: "delay-cs", why: "She will not dilate past an obstruction." },
          { t: "Start oxytocin to finish quickly", ok: false, harm: 30, pit: "oxytocin-obstructed", why: "Oxytocin is never used in obstruction." }
        ] },
      { type: "choose", tag: "Why?", q: "Why does obstructed labour cause a vesicovaginal fistula?", sec: "patho",
        teach: "The impacted head compresses the bladder and vagina against the pelvis for hours → pressure necrosis → fistula. After prolonged obstruction: bladder catheter for 7–14 days and check for fistula.",
        options: [
          { t: "The impacted head crushes the bladder base against the pelvis, causing pressure necrosis", ok: true, why: "Explains why catheter drainage afterwards matters.", ref: "Bhutan STG 2024 §11.6" },
          { t: "Infection from vaginal examinations", ok: false, why: "Pressure necrosis is the cause." },
          { t: "Caesarean section damages the bladder always", ok: false, why: "Fistula comes from obstruction." },
          { t: "Oxytocin causes fistula", ok: false, why: "Pressure necrosis, not the drug, causes it." }
        ] },
      { type: "choose", tag: "Third stage", q: "A live baby is delivered by caesarean. What prevents PPH?", sec: "manage",
        teach: "Oxytocin 10 IU IM (or IV at caesarean per protocol) for every birth; check bleeding, uterine tone, pulse and temperature regularly for 24 hours. Prolonged labour is a PPH risk.",
        options: [
          { t: "Oxytocin 10 IU for every birth and close checks of tone and bleeding for 24 hours", ok: true, why: "Prolonged labour raises atony risk.", ref: "WHO 2018; Bhutan Midwifery Standards" },
          { t: "Oxytocin 100 IU", ok: false, harm: 25, why: "Tenfold: the dose is 10 IU." },
          { t: "No uterotonic after caesarean", ok: false, harm: 20, why: "Every birth gets a uterotonic." },
          { t: "Check once at 24 hours", ok: false, harm: 15, why: "Regular checks for 24 hours." }
        ] },
      { type: "choose", tag: "Catheter", q: "After 16 hours of labour with obstruction, how long should the catheter stay?", sec: "manage",
        teach: "After prolonged obstruction: bladder catheter for 7–14 days and check for fistula (leaking urine).",
        options: [
          { t: "7–14 days, then check for urine leaking", ok: true, why: "Rest lets a damaged bladder base heal.", ref: "Chapter after-care" },
          { t: "Remove after 6 hours", ok: false, harm: 20, pit: "miss-fistula", why: "Risks fistula from an injured bladder." },
          { t: "No catheter needed after caesarean", ok: false, harm: 20, pit: "miss-fistula", why: "Prolonged obstruction injures the bladder." },
          { t: "Only if she complains", ok: false, harm: 15, pit: "miss-fistula", why: "Prevention, not waiting for leakage." }
        ] }
    ],
    debrief: `<ul><li><b>Partograph / Labour Care Guide:</b> no progress ≥6 h at 5 cm, ≥5 h at 6, ≥3 h at 7 → alert.</li>
      <li><b>Obstruction:</b> good contractions, no descent, head ≥3/5, moulding +++, Bandl's ring, maternal tachycardia.</li>
      <li><b>Act:</b> Ringer's lactate, catheter, ampicillin 1 g IV, <b>no oxytocin</b>, no fundal pressure, caesarean or transfer.</li>
      <li><b>Category 1</b> within 30 min for rupture or persistent bradycardia.</li>
      <li><b>After:</b> oxytocin 10 IU, watch for PPH; catheter 7–14 days for fistula.</li></ul>`
  });

  /* ===================== 2. Newborn resuscitation ===================== */
  add({
    id: "newborn-not-breathing", chapter: "asphyxia-child", chapterTitle: "Newborn Resuscitation & Birth Asphyxia",
    title: "Floppy and silent", teaser: "After a long second stage, a 3 kg baby is born limp and not breathing. You have one golden minute.", specialty: "Neonatology", hue: 190, level: 3, diff: 3, band: 3,
    badge: "Move the Chest", diagnosis: "Perinatal asphyxia (Apgar 3) with moderate hypoxic-ischaemic encephalopathy",
    patient: "Baby girl, term, 3 kg", setting: "District hospital labour room",
    vitals: { HR: "70", Resp: "None", Tone: "Floppy" }, start: 50, target: 20,
    decay: { grace: 15, every: 5, drop: 8, why: "Hypoxia continued while ventilation was delayed or ineffective." },
    objectives: [
      { t: "Do the initial steps and start ventilation in the golden minute", stages: [3, 4] },
      { t: "Fix ineffective ventilation (MR SOPA)", stages: [5] },
      { t: "Know when to compress and give adrenaline", stages: [6, 7] },
      { t: "Post-resuscitation care: glucose, temperature, seizures", stages: [9, 10] }
    ],
    pitfalls: [
      { id: "delay-ppv", t: "Delaying bag-mask ventilation." },
      { id: "compress-first", t: "Starting compressions before effective ventilation." },
      { id: "routine-suction", t: "Routine deep suction." },
      { id: "dose-error", t: "Dose errors." },
      { id: "overheat", t: "Overheating or cooling outside a NICU protocol." }
    ],
    intro: "<p>After a <b>prolonged second stage</b>, a term baby (3 kg) is born <b>floppy and not breathing</b>.</p>",
    stages: [
      { type: "history", q: "What do you need to know (fast)?", items: [
        { t: "Term? Liquor clear?", a: "<b>39 weeks; clear liquor.</b>", k: "key", why: "Term → air for ventilation; no meconium.", sec: "presentation" },
        { t: "Is the bag-mask checked and the warmer on?", a: "<b>Yes; masks 0 and 1 ready.</b>", k: "key", why: "Check the bag before every birth.", sec: "manage" },
        { t: "Maternal opioids, fever, prolonged rupture?", a: "No opioids; no fever.", k: "ok", why: "Opioids and sepsis change the picture.", sec: "ddx" },
        { t: "Who else is in the room?", a: "One midwife; you call for a second.", k: "ok", why: "Compressions need two people.", sec: "manage" }
      ] },
      { type: "exam", q: "Assess at birth.", items: [
        { t: "Three questions: term? tone? breathing or crying?", a: "<b>Term, floppy, not breathing.</b>", k: "key", why: "Any 'no' → to the warmer for initial steps.", sec: "presentation" },
        { t: "Heart rate (cord base or stethoscope, 6 s × 10)", a: "<b>70/min.</b>", k: "key", why: "HR under 100 → ventilate.", sec: "presentation" },
        { t: "Colour", a: "Blue.", k: "low", why: "Colour is unreliable; use HR and SpO₂." },
        { t: "Pulse oximeter on right hand", a: "Reading pending.", k: "ok", why: "Pre-ductal SpO₂ guides oxygen.", sec: "presentation" }
      ] },
      { type: "tests", q: "What monitoring?", items: [
        { t: "Heart rate by stethoscope every 30 s", tier: 1, tat: 1, a: "Ongoing.", k: "key", why: "HR is the best guide to effective ventilation.", sec: "presentation" },
        { t: "Pre-ductal SpO₂ against the minute table", tier: 1, tat: 1, a: "Ongoing.", k: "key", why: "1 min 60–65% → 10 min 85–95%.", sec: "presentation" },
        { t: "Cord blood gas", tier: 2, tat: 30, a: "pH 6.95, base deficit 17 (later).", k: "ok", why: "Supports asphyxia.", sec: "invest" },
        { t: "Wait for Apgar at 1 minute before acting", tier: 1, tat: 1, a: "Lost a minute.", k: "harm", why: "Do not wait for the Apgar to start ventilation.", sec: "glance" }
      ] },
      { type: "choose", tag: "First 30 s", q: "What do you do in the first 30 seconds?", sec: "manage",
        teach: "Not vigorous: to the warmer; dry; gentle stimulation; sniffing position with a shoulder roll; suction mouth then nose only if secretions block the airway. No routine suction, even with meconium.",
        options: [
          { t: "Warmer, dry, stimulate, position the head (sniffing); suction only if secretions block", ok: true, why: "Primary apnoea may respond to these steps.", ref: "Bhutan IMNCI 2024; AHA 2025" },
          { t: "Deep suction of the throat and stomach", ok: false, harm: 15, pit: "routine-suction", why: "Routine suction causes bradycardia and delays ventilation." },
          { t: "Hold upside down and slap", ok: false, harm: 20, why: "This is harmful and wastes the golden minute." },
          { t: "Cold water splash", ok: false, harm: 20, pit: "overheat", why: "Cold stress worsens asphyxia." }
        ] },
      { type: "choose", tag: "Golden minute", q: "Still not breathing, HR 70. What now?", sec: "manage", heal: 20,
        teach: "Apnoea, gasping, or HR under 100: bag-mask ventilation by 60 seconds, mask over chin, mouth and nose, 40–60/min, start 20–25 cmH₂O, air for 35 weeks and over. Primary vs secondary apnoea cannot be told apart — ventilate.",
        options: [
          { t: "Bag-mask ventilation with air at 40–60 breaths/min within the golden minute", ok: true, why: "Ventilation is the single most important step.", ref: "Bhutan IMNCI 2024 Chart 10" },
          { t: "Keep stimulating for another 2 minutes", ok: false, harm: 25, pit: "delay-ppv", why: "Secondary apnoea needs ventilation." },
          { t: "Start chest compressions", ok: false, harm: 20, pit: "compress-first", why: "Ventilate first — HR is low from hypoxia." },
          { t: "Give 100% oxygen by face mask without bagging", ok: false, harm: 20, pit: "delay-ppv", why: "An apnoeic baby needs ventilation." }
        ] },
      { type: "choose", tag: "MR SOPA", scene: "<p>After 15 seconds of bagging the <b>chest is not moving</b> and HR is still 70.</p>", q: "What next?", sec: "ddx",
        teach: "Ineffective ventilation is the commonest problem: MR SOPA — Mask adjust, Reposition head, Suction, Open mouth, Pressure up (max 40 term), Alternative airway (LMA/ETT).",
        options: [
          { t: "MR SOPA: adjust mask, reposition, suction, open mouth, increase pressure, then alternative airway", ok: true, why: "HR rises only when the chest moves.", ref: "AHA 2025; chapter" },
          { t: "Start compressions because HR is under 100", ok: false, harm: 20, pit: "compress-first", why: "Fix ventilation first; compressions come later." },
          { t: "Give adrenaline now", ok: false, harm: 20, why: "Adrenaline before effective ventilation does not work." },
          { t: "Bag faster at 120/min", ok: false, harm: 15, why: "Rate is 40–60; fix the seal and airway." }
        ] },
      { type: "choose", tag: "Compress?", scene: "<p>Variant: if after 30 s of <b>chest-moving</b> ventilation the HR were 50…</p>", q: "What would you do?", sec: "manage",
        teach: "After 30 s of effective ventilation: HR ≥100 wean; 60–99 continue; under 60 compressions — lower third of sternum, 2-thumb, one-third depth, 3:1 (90 compressions, 30 breaths/min), oxygen to 100%.",
        options: [
          { t: "Chest compressions 3:1 with the 2-thumb technique and 100% oxygen", ok: true, why: "HR under 60 despite effective ventilation.", ref: "Bhutan IMNCI 2024" },
          { t: "15:2 compressions as for children", ok: false, harm: 15, why: "The newborn ratio is 3 compressions to 1 breath." },
          { t: "Continue ventilation only", ok: false, harm: 15, why: "HR under 60 after effective ventilation needs compressions." },
          { t: "Stop resuscitation", ok: false, harm: 30, why: "Far too early to consider stopping." }
        ] },
      { type: "choose", tag: "Adrenaline", q: "HR still under 60 after 60 s of compressions. Dose for 3 kg?", sec: "manage",
        teach: "Adrenaline 1:10,000 (1 mL of 1 mg/mL + 9 mL saline) 0.1–0.3 mL/kg IV/UVC/IO (3 kg → 0.3–0.9 mL), flush 3 mL saline; repeat every 3–5 min. ETT 0.5–1 mL/kg while access is placed.",
        options: [
          { t: "1:10,000 adrenaline 0.3–0.9 mL (0.1–0.3 mL/kg) via UVC, flush with saline", ok: true, why: "Correct concentration and dose.", ref: "Bhutan IMNCI 2024; AHA 2025" },
          { t: "1 mg/mL (1:1,000) adrenaline 0.3 mL IV", ok: false, harm: 30, pit: "dose-error", why: "Tenfold: undiluted 1:1,000 strength." },
          { t: "Adrenaline 3–9 mL of 1:10,000 IV", ok: false, harm: 30, pit: "dose-error", why: "That is tenfold the IV dose." },
          { t: "Sodium bicarbonate", ok: false, harm: 15, why: "No bicarbonate in the delivery room." }
        ] },
      { type: "choose", tag: "Why?", q: "Why does ventilation, not compression, usually fix the newborn heart rate?", sec: "patho",
        teach: "The newborn heart slows from lack of oxygen, not heart disease. Primary apnoea responds to stimulation; secondary apnoea only to ventilation. Oxygenating the lungs restores HR.",
        options: [
          { t: "Bradycardia is caused by hypoxia; inflating the lungs delivers oxygen to the heart", ok: true, why: "Explains why ventilation comes first.", ref: "Chapter pathophysiology" },
          { t: "Newborn hearts have congenital defects", ok: false, why: "Heart defects are rarely the cause." },
          { t: "Compression damages the ribs", ok: false, why: "Rib injury is not the reason." },
          { t: "Babies don't need oxygen at birth", ok: false, why: "Hypoxia is the whole problem." }
        ] },
      { type: "choose", tag: "After", scene: "<p>She gasps at 4 minutes; Apgar 3, 6, 8. At 6 hours: lethargic, hypotonic, weak suck.</p>", q: "What care now?", sec: "manage",
        teach: "Moderate HIE (lethargy, hypotonia, weak suck). Radiant warmer 36.5–37.5 °C (avoid cold and overheating); glucose checks — treat under 45 mg/dL with 10% dextrose 2 mL/kg; IV fluids day 1: 60 mL/kg/day 10% dextrose; refer moderate/severe asphyxia to NICU.",
        options: [
          { t: "Keep 36.5–37.5 °C, check glucose (treat under 45 mg/dL), fluids 60 mL/kg/day, refer to NICU", ok: true, why: "Prevents secondary brain injury.", ref: "Bhutan IMNCI §6.6" },
          { t: "Wrap tightly under a heater to keep very warm", ok: false, harm: 15, pit: "overheat", why: "Fever worsens brain injury." },
          { t: "Put on ice packs to cool her", ok: false, harm: 20, pit: "overheat", why: "Cooling only under a NICU protocol." },
          { t: "Breastfeed normally and discharge tomorrow", ok: false, harm: 20, why: "Moderate HIE needs NICU care." }
        ] },
      { type: "choose", tag: "Seizures", scene: "<p>At 14 hours she has lip-smacking and cycling movements.</p>", q: "What do you give?", sec: "manage",
        teach: "Seizures: phenobarbital 20 mg/kg (3 kg → 60 mg).",
        options: [
          { t: "Phenobarbital 60 mg (20 mg/kg) IV", ok: true, why: "First-line for neonatal seizures.", ref: "Bhutan IMNCI; neonatal seizure page" },
          { t: "Phenobarbital 600 mg", ok: false, harm: 30, pit: "dose-error", why: "Tenfold: 20 mg/kg is 60 mg." },
          { t: "Ignore — babies normally move like this", ok: false, harm: 20, why: "Subtle seizures are common in HIE." },
          { t: "Diazepam rectally at home", ok: false, harm: 15, why: "Not the neonatal first line." }
        ] }
    ],
    debrief: `<ul><li><b>Three questions:</b> term? tone? breathing? Any no → warmer, dry, stimulate, position.</li>
      <li><b>Golden minute:</b> apnoea/gasping/HR under 100 → bag-mask, air (term), 40–60/min.</li>
      <li><b>Chest not moving → MR SOPA.</b> HR under 60 after 30 s of effective ventilation → 3:1 compressions, 100% O₂.</li>
      <li><b>Adrenaline 1:10,000</b> 0.1–0.3 mL/kg IV/UVC; no bicarbonate.</li>
      <li><b>After:</b> 36.5–37.5 °C, glucose ≥45 mg/dL, 60 mL/kg/day, phenobarbital 20 mg/kg, NICU.</li></ul>`
  });

  /* ===================== 3. Early haemolytic jaundice ===================== */
  add({
    id: "neojaundice-day-one", chapter: "neojaundice-child", chapterTitle: "Neonatal Jaundice — Newborns",
    title: "Yellow at twenty hours", teaser: "A baby is noticeably yellow before his first day is over. Mother is group O. Early jaundice is never normal.", specialty: "Neonatology", hue: 50, level: 3, diff: 3, band: 3,
    badge: "Plot by the Hour", diagnosis: "ABO haemolytic disease of the newborn with early jaundice",
    patient: "Baby boy, 39 weeks, 20 hours old, 3.2 kg", setting: "District hospital postnatal ward",
    vitals: { Temp: "36.9 °C", HR: "142", RR: "44" }, start: 50, target: 85,
    decay: { grace: 80, every: 10, drop: 5, why: "Bilirubin kept rising while treatment waited." },
    objectives: [
      { t: "Recognise always-abnormal jaundice", stages: [3] },
      { t: "Find the cause and plot by hours", stages: [4, 5] },
      { t: "Start phototherapy correctly", stages: [6, 7] },
      { t: "Escalate near exchange and recognise encephalopathy", stages: [8, 9, 10] }
    ],
    pitfalls: [
      { id: "eyeball", t: "Estimating bilirubin by eye." },
      { id: "stop-bf", t: "Stopping breastfeeding or giving water." },
      { id: "late-exchange", t: "Delaying exchange in encephalopathy." },
      { id: "miss-pale", t: "Missing pale stools (biliary atresia)." },
      { id: "dose-error", t: "Dose errors." }
    ],
    intro: "<p>A boy born at 39 weeks is <b>noticeably yellow at 20 hours</b>. His mother is <b>group O</b>. He is feeding reasonably.</p>",
    stages: [
      { type: "history", q: "Take a history.", items: [
        { t: "Age in hours and when the yellow started", a: "<b>Yellow noticed at 18 hours.</b>", k: "key", why: "Jaundice in the first 24 hours is always abnormal.", sec: "glance" },
        { t: "Mother's blood group and antibodies; siblings jaundiced?", a: "<b>Mother O positive; first child needed phototherapy.</b>", k: "key", why: "Isoimmune haemolysis risk.", sec: "ddx" },
        { t: "Feeding, wet nappies, weight", a: "Breastfeeding 8 times; 3 wet nappies.", k: "key", why: "Poor intake worsens jaundice.", sec: "presentation" },
        { t: "Stool and urine colour", a: "Meconium; urine pale.", k: "key", why: "Pale stools/dark urine suggest conjugated jaundice.", sec: "presentation" },
        { t: "Family G6PD deficiency?", a: "Unknown.", k: "ok", why: "G6PD deficiency causes rapid rises in boys.", sec: "ddx" }
      ] },
      { type: "exam", q: "Examine.", items: [
        { t: "Jaundice extent in daylight", a: "Face and chest yellow.", k: "low", why: "Visual estimates are unreliable — always measure." },
        { t: "Bruising, cephalohaematoma", a: "None.", k: "key", why: "Extravascular blood raises bilirubin.", sec: "ddx" },
        { t: "Tone, cry, suck, temperature", a: "<b>Normal tone, normal cry, good suck.</b>", k: "key", why: "No signs of encephalopathy.", sec: "presentation" },
        { t: "Liver, spleen", a: "Spleen tip palpable.", k: "ok", why: "Haemolysis.", sec: "presentation" }
      ] },
      { type: "tests", q: "Choose tests.", items: [
        { t: "Total serum bilirubin", tier: 2, tat: 30, a: "<b>10 mg/dL (171 µmol/L) at 20 hours.</b>", k: "key", why: "Plot against age in hours.", sec: "invest" },
        { t: "Baby blood group and direct Coombs; Hb, retics, film", tier: 2, tat: 60, a: "<b>Group A, Coombs positive; Hb 14.2; retics 9%; spherocytes.</b>", k: "key", why: "Confirms isoimmune haemolysis.", sec: "invest" },
        { t: "G6PD screen", tier: 2, tat: 120, a: "Normal.", k: "ok", why: "Excludes G6PD deficiency.", sec: "invest" },
        { t: "Repeat bilirubin in 4–6 hours", tier: 2, tat: 300, a: "<b>13 mg/dL (222 µmol/L) at 26 hours.</b>", k: "key", why: "Rate of rise guides escalation.", sec: "manage" }
      ] },
      { type: "choose", tag: "Abnormal?", q: "Visible jaundice at 18–20 hours. Normal?", sec: "glance",
        teach: "Always abnormal: jaundice in the first 24 hours; rise over 5 mg/dL (85 µmol/L) a day; yellow palms and soles; beyond 14 days (21 preterm); pale stools, dark urine. Physiological jaundice appears day 2–3.",
        options: [
          { t: "No — jaundice in the first 24 hours is always pathological", ok: true, why: "Usually haemolysis or sepsis.", ref: "AAP 2022; NICE CG98" },
          { t: "Yes — physiological jaundice", ok: false, harm: 20, why: "Physiological jaundice appears day 2–3." },
          { t: "Breast-milk jaundice", ok: false, harm: 15, why: "That is a well baby in weeks 2–12." },
          { t: "Put him in sunlight at home", ok: false, harm: 20, why: "Sunlight is unmeasured and unsafe." }
        ] },
      { type: "choose", tag: "Cause", q: "Mother O, baby A, Coombs positive, retics 9%. Cause?", sec: "ddx",
        teach: "Isoimmune haemolysis: first 24 hours, mother O or Rh negative → baby blood group, Coombs, Hb, retics. ABO incompatibility: group O mother, group A or B baby.",
        options: [
          { t: "ABO haemolytic disease of the newborn", ok: true, why: "Mother O, baby A, positive Coombs, raised retics.", ref: "Chapter differential" },
          { t: "Biliary atresia", ok: false, why: "Unconjugated, day 1, haemolysis; stools not pale." },
          { t: "Breastfeeding jaundice", ok: false, why: "Feeding well; haemolysis proven." },
          { t: "Hypothyroidism", ok: false, why: "Causes prolonged, not day-1, jaundice." }
        ] },
      { type: "choose", tag: "Plot", q: "171 µmol/L at 20 hours; 222 at 26 hours. How do you interpret?", sec: "staging",
        teach: "Plot against age in hours on a gestation-specific chart (NICE/AAP). At 20 hours the NICE phototherapy threshold is about 183 µmol/L. A rise of 51 µmol/L in 6 hours (≈8.5 µmol/L/h) is rapid.",
        options: [
          { t: "Now above the phototherapy threshold and rising about 8.5 µmol/L per hour — start phototherapy, plan escalation", ok: true, why: "Rate and hour-specific level both matter.", ref: "NICE CG98; AAP 2022" },
          { t: "Below 300, so no treatment", ok: false, harm: 20, why: "Thresholds depend on age in hours." },
          { t: "Use the adult bilirubin range", ok: false, harm: 15, why: "Newborn thresholds are hour-specific." },
          { t: "Recheck in a week", ok: false, harm: 25, why: "Rapid rise needs action now." }
        ] },
      { type: "choose", tag: "Phototherapy", q: "How do you give phototherapy?", sec: "manage", heal: 15,
        teach: "Baby naked except a nappy, eyes covered, maximum skin exposure, light close; turn regularly; continue breastfeeding with short breaks; recheck 4–6 h after starting, then 6–12-hourly; intensive phototherapy if rising fast or near exchange. Avoid water or glucose water.",
        options: [
          { t: "Naked except nappy, eyes covered, lamp close, keep breastfeeding; intensive phototherapy as he is rising fast", ok: true, why: "Maximum skin exposure converts bilirubin fastest.", ref: "NICE CG98; chapter" },
          { t: "Stop breastfeeding and give glucose water", ok: false, harm: 20, pit: "stop-bf", why: "Feeding helps clear bilirubin; water does not." },
          { t: "Keep him wrapped under the lamp", ok: false, harm: 10, why: "Clothing blocks the light." },
          { t: "Sunlight by the window", ok: false, harm: 15, why: "Window sunlight is not effective or safe." }
        ] },
      { type: "choose", tag: "Why?", q: "Why is high unconjugated bilirubin dangerous?", sec: "patho",
        teach: "Newborns break down more red cells; the immature liver enzyme (UGT1A1) conjugates slowly. Very high levels — or with acidosis, sepsis, low albumin — let free bilirubin cross into the brain: acute encephalopathy → kernicterus (athetoid CP, deafness, gaze palsy).",
        options: [
          { t: "Free unconjugated bilirubin crosses into the brain and causes kernicterus", ok: true, why: "Phototherapy and exchange prevent this.", ref: "AAP 2022" },
          { t: "It damages the liver permanently", ok: false, why: "The brain, not the liver, is the target." },
          { t: "It causes skin burns", ok: false, why: "Skin burns are not the danger." },
          { t: "Only the colour is a problem", ok: false, why: "Brain injury is the danger." }
        ] },
      { type: "choose", tag: "Escalate", q: "Despite intensive phototherapy, bilirubin keeps rising over 8.5 µmol/L/h. What next?", sec: "manage",
        teach: "Near exchange: NICU, intensive phototherapy, IV access, group-specific blood; IVIG 0.5–1 g/kg for isoimmune haemolysis if rising (3.2 kg → 1.6–3.2 g over 2 h); exchange transfusion (double-volume 160–180 mL/kg) at or above threshold.",
        options: [
          { t: "Refer to NICU; IVIG 1.6–3.2 g (0.5–1 g/kg) and prepare for exchange transfusion", ok: true, why: "IVIG reduces haemolysis and exchange need.", ref: "NICE CG98; AAP 2022" },
          { t: "IVIG 16–32 g", ok: false, harm: 30, pit: "dose-error", why: "A tenfold error — recheck the per-kg arithmetic." },
          { t: "Continue the same and recheck tomorrow", ok: false, harm: 25, why: "Exchange level may be reached in hours." },
          { t: "Stop phototherapy to rest the baby", ok: false, harm: 20, why: "Phototherapy must continue." }
        ] },
      { type: "choose", tag: "Danger", scene: "<p>Another baby (day 4) arrives lethargic with a high-pitched cry and arching; bilirubin 450 µmol/L.</p>", q: "What now?", sec: "manage",
        teach: "Acute bilirubin encephalopathy (lethargy, poor feeding, high-pitched cry, arching): immediate exchange transfusion, intensive phototherapy meanwhile.",
        options: [
          { t: "Acute bilirubin encephalopathy: immediate exchange transfusion with intensive phototherapy en route", ok: true, why: "Every hour adds brain injury.", ref: "AAP 2022" },
          { t: "Phototherapy and recheck in 6 hours", ok: false, harm: 25, pit: "late-exchange", why: "Encephalopathy needs immediate exchange." },
          { t: "Treat as sepsis only", ok: false, harm: 20, pit: "late-exchange", why: "Bilirubin 450 with neuro signs." },
          { t: "Give phenobarbital and observe", ok: false, harm: 25, pit: "late-exchange", why: "Does not lower bilirubin." }
        ] },
      { type: "choose", tag: "Pale stools", scene: "<p>A 5-week-old is still yellow with <b>pale stools and dark urine</b>.</p>", q: "What now?", sec: "manage",
        teach: "Conjugated jaundice (direct over 1 mg/dL or over 20% of total; pale stools, dark urine) → urgent referral: stool colour card, conjugated bilirubin, ultrasound; biliary atresia needs Kasai ideally before 45–60 days.",
        options: [
          { t: "Conjugated bilirubin, ultrasound and urgent referral for possible biliary atresia", ok: true, why: "Kasai works best before 45–60 days.", ref: "NICE CG98; chapter" },
          { t: "Breast-milk jaundice; reassure", ok: false, harm: 25, pit: "miss-pale", why: "Pale stools are never breast-milk jaundice." },
          { t: "Phototherapy", ok: false, harm: 20, pit: "miss-pale", why: "Does not treat conjugated jaundice." },
          { t: "Review at 3 months", ok: false, harm: 25, pit: "miss-pale", why: "Three months is too late for Kasai surgery." }
        ] }
    ],
    debrief: `<ul><li><b>Always abnormal:</b> first 24 h, rise over 85 µmol/L/day, palms/soles, beyond 14 days, pale stools.</li>
      <li><b>Measure and plot by hours</b> on a gestation chart — never by eye.</li>
      <li><b>Phototherapy:</b> naked, eyes covered, lamp close, keep breastfeeding; recheck 4–6 h.</li>
      <li><b>Isoimmune near exchange:</b> NICU, intensive phototherapy, IVIG 0.5–1 g/kg, exchange 160–180 mL/kg.</li>
      <li><b>Encephalopathy</b> → immediate exchange. <b>Pale stools</b> → biliary atresia, Kasai before 45–60 days.</li></ul>`
  });

  /* ===================== 4. Pelvic inflammatory disease ===================== */
  add({
    id: "pid-phuentsholing", chapter: "pid-adult", chapterTitle: "Pelvic Inflammatory Disease (PID)",
    title: "Lower abdominal pain and discharge", teaser: "A young woman with four days of pelvic pain and fever. Before treating, rule out the diagnosis that can kill.", specialty: "Gynaecology", hue: 300, level: 3, diff: 3, band: 3,
    badge: "Pregnancy Test First", diagnosis: "Pelvic inflammatory disease",
    patient: "Woman, 22 years", setting: "Phuentsholing hospital OPD",
    vitals: { Temp: "37.9 °C", Pulse: "96", BP: "112/72" }, start: 50, target: 45,
    objectives: [
      { t: "Exclude ectopic pregnancy and appendicitis", stages: [3, 4] },
      { t: "Diagnose PID on a low threshold", stages: [5] },
      { t: "Treat with the right regimen and doses", stages: [6] },
      { t: "Know when to admit, and handle partners and the IUD", stages: [8, 9, 10] }
    ],
    pitfalls: [
      { id: "no-hcg", t: "Treating pelvic pain without a pregnancy test." },
      { id: "short-course", t: "Short or incomplete antibiotic courses." },
      { id: "no-partner", t: "Not treating partners." },
      { id: "dose-error", t: "Dose errors." }
    ],
    intro: "<p>A 22-year-old has <b>4 days of lower abdominal pain</b> and an abnormal vaginal discharge, with mild fever.</p>",
    stages: [
      { type: "history", q: "Take a history.", items: [
        { t: "Last menstrual period, contraception", a: "<b>Period 2 weeks ago, normal; no contraception.</b>", k: "key", why: "Ectopic must be excluded.", sec: "ddx" },
        { t: "New or multiple partners; IUD insertion?", a: "<b>New partner 2 months ago; no IUD.</b>", k: "key", why: "Risk factors for PID.", sec: "overview" },
        { t: "Pain on intercourse, bleeding after sex?", a: "Deep dyspareunia.", k: "key", why: "Supports PID.", sec: "presentation" },
        { t: "Pain migration, anorexia, urinary symptoms?", a: "No migration; eating; no urinary symptoms.", k: "key", why: "Appendicitis and UTI.", sec: "ddx" },
        { t: "Sudden one-sided pain?", a: "No, gradual and bilateral.", k: "ok", why: "Ovarian torsion is sudden.", sec: "ddx" }
      ] },
      { type: "exam", q: "Examine.", items: [
        { t: "Abdomen", a: "<b>Bilateral lower abdominal tenderness; no guarding at McBurney's point.</b>", k: "key", why: "Bilateral pain favours PID.", sec: "presentation" },
        { t: "Speculum", a: "<b>Mucopurulent cervical discharge.</b>", k: "key", why: "Cervicitis.", sec: "presentation" },
        { t: "Bimanual", a: "<b>Cervical motion and adnexal tenderness; no mass.</b>", k: "key", why: "Minimum criteria for PID; no abscess.", sec: "presentation" },
        { t: "General", a: "Not toxic; tolerating oral fluids.", k: "ok", why: "Outpatient treatment possible.", sec: "manage" }
      ] },
      { type: "tests", q: "Choose tests.", items: [
        { t: "Urine pregnancy test", tier: 1, tat: 5, a: "<b>Negative.</b>", k: "key", why: "Excludes ectopic pregnancy.", sec: "invest" },
        { t: "NAAT for gonorrhoea and chlamydia; wet mount", tier: 2, tat: 1440, a: "Chlamydia positive (later).", k: "key", why: "Confirms the organism; do not wait to treat.", sec: "invest" },
        { t: "HIV and syphilis tests", tier: 1, tat: 20, a: "Negative.", k: "key", why: "All STI patients should be offered testing.", sec: "invest" },
        { t: "Pelvic ultrasound", tier: 2, tat: 60, a: "No mass, no free fluid.", k: "ok", why: "If mass or severe.", sec: "invest" }
      ] },
      { type: "choose", tag: "First", q: "Before you diagnose PID, what must you exclude first?", sec: "ddx",
        teach: "Exclude pregnancy (ectopic) and appendicitis. Ectopic: positive pregnancy test. Appendicitis: right-sided, migratory pain, anorexia.",
        options: [
          { t: "Ectopic pregnancy, with a pregnancy test — and appendicitis clinically", ok: true, why: "An ectopic treated as PID can rupture and kill.", ref: "CDC 2021; chapter" },
          { t: "Nothing — treat empirically", ok: false, harm: 20, pit: "no-hcg", why: "A missed ectopic is fatal." },
          { t: "Only UTI", ok: false, harm: 15, pit: "no-hcg", why: "Ectopic is the dangerous one." },
          { t: "Wait for NAAT results first", ok: false, harm: 10, why: "Do not delay treatment for NAAT." }
        ] },
      { type: "choose", tag: "Mimic", scene: "<p>Variant: if the pregnancy test were <b>positive</b> with pelvic pain…</p>", q: "What then?", sec: "ddx",
        teach: "Positive pregnancy test with pain → ectopic pregnancy until proven otherwise: urgent ultrasound and gynaecology review.",
        options: [
          { t: "Treat as possible ectopic: urgent ultrasound and gynaecology review", ok: true, why: "Ectopic rupture causes fatal bleeding.", ref: "Chapter differential" },
          { t: "Treat as PID anyway", ok: false, harm: 25, pit: "no-hcg", why: "Treating as PID misses an ectopic." },
          { t: "Send home with analgesia", ok: false, harm: 25, why: "Sending her home is dangerous." },
          { t: "Give doxycycline", ok: false, harm: 15, why: "Contraindicated in pregnancy; misses ectopic." }
        ] },
      { type: "choose", tag: "Diagnose", q: "Pelvic pain, cervical motion and adnexal tenderness, negative pregnancy test. Diagnosis?", sec: "presentation",
        teach: "Diagnose: pelvic pain + cervical motion/uterine/adnexal tenderness. Because tests are imperfect, the threshold to treat is low.",
        options: [
          { t: "PID — treat now on clinical grounds", ok: true, why: "Minimum criteria met; delay causes tubal damage.", ref: "CDC 2021; WHO STI guideline" },
          { t: "Wait for NAAT before diagnosing", ok: false, harm: 15, why: "PID has a low threshold to treat." },
          { t: "Irritable bowel", ok: false, harm: 15, why: "Fever, discharge, cervical tenderness." },
          { t: "Endometriosis", ok: false, why: "Not cyclical; infective signs." }
        ] },
      { type: "choose", tag: "Treat", q: "Outpatient regimen?", sec: "manage", heal: 15,
        teach: "Ceftriaxone IM once (500 mg CDC; STG 250 mg) + doxycycline 100 mg BD × 14 days + metronidazole 500 mg BD × 14 days.",
        options: [
          { t: "Ceftriaxone 500 mg IM once + doxycycline 100 mg BD + metronidazole 500 mg BD, both 14 days", ok: true, why: "Covers gonorrhoea, chlamydia and anaerobes.", ref: "CDC 2021; Bhutan STG ch. 9" },
          { t: "Doxycycline for 3 days", ok: false, harm: 15, pit: "short-course", why: "A 14-day course is needed." },
          { t: "Metronidazole alone", ok: false, harm: 15, why: "Misses gonorrhoea and chlamydia." },
          { t: "Doxycycline 1,000 mg BD", ok: false, harm: 25, pit: "dose-error", why: "A tenfold error — recheck the per-kg arithmetic." }
        ] },
      { type: "choose", tag: "Why?", q: "Why does untreated PID cause infertility and ectopic pregnancy?", sec: "patho",
        teach: "Cervical infection ascends → endometritis, salpingitis, abscess → tubal scarring → infertility and ectopic pregnancy.",
        options: [
          { t: "Infection scars the fallopian tubes, blocking or narrowing them", ok: true, why: "Explains the low threshold to treat.", ref: "Chapter pathophysiology" },
          { t: "Antibiotics damage the ovaries", ok: false, why: "Infection, not antibiotics, is the cause." },
          { t: "The cervix closes", ok: false, why: "Tubal scarring is the mechanism." },
          { t: "Hormones change", ok: false, why: "The damage is structural, in the tubes." }
        ] },
      { type: "choose", tag: "Admit?", q: "When should a woman with PID be admitted?", sec: "manage",
        teach: "Admit if severe, abscess, pregnant, unable to take oral, or no response in 72 h. Review at 72 h.",
        options: [
          { t: "Severe illness, abscess, pregnancy, cannot take oral, or no response by 72 hours", ok: true, why: "These need IV treatment and closer care.", ref: "CDC 2021" },
          { t: "Every woman with PID", ok: false, why: "Most are treated as outpatients." },
          { t: "Never", ok: false, harm: 15, why: "Abscess and severe disease need admission." },
          { t: "Only if over 40", ok: false, why: "Age is not the criterion." }
        ] },
      { type: "choose", tag: "Partner", q: "What about her partner?", sec: "manage",
        teach: "Partner treatment for gonorrhoea and chlamydia; abstain until treatment is completed; condoms.",
        options: [
          { t: "Treat her partner for gonorrhoea and chlamydia; abstain until both finish; condoms", ok: true, why: "Partner treatment prevents reinfection.", ref: "CDC 2021; WHO" },
          { t: "Partner needs nothing without symptoms", ok: false, harm: 15, pit: "no-partner", why: "Partners are often asymptomatic." },
          { t: "Treat only if she gets symptoms again", ok: false, harm: 15, pit: "no-partner", why: "Reinfection causes more tubal damage." },
          { t: "Tell her to avoid men forever", ok: false, why: "That is not a medical plan." }
        ] },
      { type: "choose", tag: "IUD", scene: "<p>Another woman with PID has a copper IUD and is improving on day 3.</p>", q: "Remove the IUD?", sec: "manage",
        teach: "IUD may stay if improving.",
        options: [
          { t: "No — the IUD can stay if she is improving", ok: true, why: "Removal is not required when improving.", ref: "CDC 2021" },
          { t: "Remove it immediately in all cases", ok: false, why: "Removal is not needed if improving." },
          { t: "Stop antibiotics because the IUD is in", ok: false, harm: 20, why: "She must complete the antibiotic course." },
          { t: "Insert a second IUD", ok: false, harm: 10, why: "A second IUD makes no sense." }
        ] }
    ],
    debrief: `<ul><li><b>Pelvic pain in a woman:</b> pregnancy test first (ectopic), then think appendicitis.</li>
      <li><b>PID:</b> pelvic pain + cervical motion/uterine/adnexal tenderness — low threshold to treat.</li>
      <li><b>Regimen:</b> ceftriaxone IM once + doxycycline 100 mg BD + metronidazole 500 mg BD × 14 days.</li>
      <li><b>Admit:</b> severe, abscess, pregnant, no oral, no response at 72 h.</li>
      <li><b>Partner treatment</b>, abstinence until done, HIV/syphilis tests; IUD can stay if improving.</li></ul>`
  });

  /* ===================== 5. Measles ===================== */
  add({
    id: "measles-returning-child", chapter: "measles-child", chapterTitle: "Measles, Mumps & Rubella",
    title: "Red eyes, cough, then a rash", teaser: "An unvaccinated 2-year-old back from India with fever, cough, red eyes and a rash spreading down from the face. Bhutan eliminated measles in 2017.", specialty: "Paediatrics", hue: 10, level: 3, diff: 3, band: 3,
    badge: "Notify and Vitamin A", diagnosis: "Measles complicated by pneumonia",
    patient: "Girl, 2 years, 11 kg, unvaccinated", setting: "District hospital emergency",
    vitals: { Temp: "39.4 °C", RR: "46", SpO2: "94%", Pulse: "140" }, start: 50, target: 20,
    objectives: [
      { t: "Recognise measles and its public-health importance", stages: [3, 4] },
      { t: "Give vitamin A correctly", stages: [5] },
      { t: "Treat complications: pneumonia, eyes, diarrhoea", stages: [6, 7] },
      { t: "Protect contacts", stages: [9, 10] }
    ],
    pitfalls: [
      { id: "no-vita", t: "Forgetting vitamin A." },
      { id: "no-notify", t: "Not isolating or notifying." },
      { id: "miss-eye", t: "Missing corneal damage." },
      { id: "dose-error", t: "Dose errors." }
    ],
    intro: "<p>An <b>unvaccinated 2-year-old</b> (11 kg) returned from India a week ago. She has had <b>4 days of fever, cough and red eyes</b>, and today a <b>rash spreading down from the face</b>.</p>",
    stages: [
      { type: "history", q: "Take a history.", items: [
        { t: "Sequence of symptoms", a: "<b>Fever, cough, runny nose, red eyes for 3 days, then rash from the face down.</b>", k: "key", why: "Prodrome of 3 Cs then descending rash.", sec: "presentation" },
        { t: "Vaccination record", a: "<b>No MR vaccine.</b>", k: "key", why: "Unvaccinated child.", sec: "glance" },
        { t: "Breathing, feeding, diarrhoea, fits", a: "Fast breathing; drinking less; loose stools.", k: "key", why: "Complicated measles.", sec: "presentation" },
        { t: "Eye pain, avoids light?", a: "Watery red eyes.", k: "ok", why: "Eye complications threaten sight.", sec: "presentation" },
        { t: "Pregnant women or infants at home?", a: "Mother is 3 months pregnant; baby cousin 7 months.", k: "ok", why: "Contacts at risk.", sec: "manage" }
      ] },
      { type: "exam", q: "Examine.", items: [
        { t: "Mouth", a: "<b>Koplik's spots on the buccal mucosa.</b>", k: "key", why: "Pathognomonic for measles.", sec: "presentation" },
        { t: "Chest", a: "<b>RR 46, lower chest indrawing, crackles.</b>", k: "key", why: "Pneumonia — the commonest killer.", sec: "presentation" },
        { t: "Eyes: cornea", a: "Conjunctivitis; cornea clear.", k: "key", why: "Corneal clouding needs urgent eye care.", sec: "manage" },
        { t: "Hydration and nutrition", a: "Mild dehydration; weight-for-height normal.", k: "ok", why: "Diarrhoea and SAM risk.", sec: "presentation" }
      ] },
      { type: "tests", q: "Choose tests.", items: [
        { t: "Measles/rubella IgM and throat/urine sample via surveillance", tier: 2, tat: 2880, a: "<b>Measles IgM positive (later).</b>", k: "key", why: "Case-based surveillance confirmation.", sec: "invest" },
        { t: "Chest X-ray", tier: 2, tat: 30, a: "Bilateral patchy shadowing.", k: "ok", why: "If pneumonia.", sec: "invest" },
        { t: "FBC, platelets", tier: 2, tat: 60, a: "Platelets 240.", k: "ok", why: "Excludes dengue mimic.", sec: "ddx" }
      ] },
      { type: "choose", tag: "Diagnose", q: "Fever, 3 Cs, Koplik's spots, rash from face down. What is it?", sec: "presentation",
        teach: "Measles: prodrome 2–4 days (fever, cough, coryza, red eyes), Koplik's spots, maculopapular rash from day 3–4 spreading down for 5–6 days, then brown staining and peeling.",
        options: [
          { t: "Measles", ok: true, why: "Classic sequence with Koplik's spots.", ref: "WHO measles fact sheet" },
          { t: "Rubella", ok: false, why: "Rubella is milder with post-auricular nodes." },
          { t: "Dengue", ok: false, why: "Normal platelets; prodrome of 3 Cs." },
          { t: "Drug rash", ok: false, why: "No drug was given; Koplik's spots seen." }
        ] },
      { type: "choose", tag: "Public health", q: "What must happen today?", sec: "glance",
        teach: "Bhutan eliminated measles in 2017; every suspected case is a public health event: isolate, notify the district health officer the same day, send samples.",
        options: [
          { t: "Isolate her and notify the district health officer today; send samples", ok: true, why: "A single case can start an outbreak (R0 12–18).", ref: "Bhutan STG 8.5.6; surveillance" },
          { t: "Notify at the end of the month", ok: false, harm: 20, pit: "no-notify", why: "Measles needs same-day notification." },
          { t: "No isolation needed", ok: false, harm: 20, pit: "no-notify", why: "Airborne and very contagious." },
          { t: "Send her home to avoid infecting the ward", ok: false, harm: 20, why: "She has pneumonia and needs admission." }
        ] },
      { type: "choose", tag: "Vitamin A", q: "She is 2 years old. Vitamin A dose?", sec: "manage", heal: 15,
        teach: "Vitamin A by age, two doses (days 1 and 2): under 6 months 50,000 IU; 6–11 months 100,000 IU; 12 months and over 200,000 IU (WHO). Bhutan STG 8.5.6 gives one dose; WHO gives two.",
        options: [
          { t: "200,000 IU today and 200,000 IU tomorrow", ok: true, why: "Reduces blindness and death.", ref: "WHO Pocket Book; chapter" },
          { t: "50,000 IU once", ok: false, harm: 15, why: "That dose is for under 6 months." },
          { t: "No vitamin A — she is well nourished", ok: false, harm: 20, pit: "no-vita", why: "Every child with measles gets vitamin A." },
          { t: "2,000,000 IU", ok: false, harm: 30, pit: "dose-error", why: "A tenfold error — recheck the per-kg arithmetic." }
        ] },
      { type: "choose", tag: "Pneumonia", q: "Chest indrawing, crackles, SpO₂ 94%. Antibiotic?", sec: "manage",
        teach: "Pneumonia: amoxicillin 40 mg/kg 12-hourly for 5 days (11 kg → 440 mg); severe: ampicillin + gentamicin. Diarrhoea: ORS + zinc.",
        options: [
          { t: "Amoxicillin 440 mg (40 mg/kg) 12-hourly for 5 days; ampicillin + gentamicin if severe; ORS and zinc", ok: true, why: "Pneumonia is the commonest cause of measles death.", ref: "WHO Pocket Book" },
          { t: "No antibiotics — measles is viral", ok: false, harm: 20, why: "Secondary bacterial pneumonia is common." },
          { t: "Amoxicillin 4,400 mg", ok: false, harm: 30, pit: "dose-error", why: "A tenfold error — recheck the per-kg arithmetic." },
          { t: "Antiviral", ok: false, why: "No antiviral for measles." }
        ] },
      { type: "choose", tag: "Eyes", q: "How do you care for her eyes?", sec: "manage",
        teach: "Eyes: clean, tetracycline eye ointment; corneal clouding — urgent eye care. Vitamin A depletion causes corneal damage.",
        options: [
          { t: "Clean the eyes, tetracycline eye ointment, check cornea daily; urgent eye care if clouding", ok: true, why: "Eye care with vitamin A prevents blindness.", ref: "WHO Pocket Book" },
          { t: "Steroid eye drops", ok: false, harm: 20, pit: "miss-eye", why: "Steroids risk corneal ulceration." },
          { t: "Nothing; red eyes are normal in measles", ok: false, harm: 15, pit: "miss-eye", why: "Measles is a cause of blindness." },
          { t: "Patch both eyes for a week", ok: false, harm: 10, why: "Patching the eyes is not recommended." }
        ] },
      { type: "choose", tag: "Why?", q: "Why are children with measles prone to pneumonia and blindness for weeks?", sec: "patho",
        teach: "Measles causes immune suppression for weeks to years → secondary infections; and vitamin A depletion → corneal damage.",
        options: [
          { t: "Measles suppresses immunity and depletes vitamin A", ok: true, why: "Explains vitamin A and close follow-up.", ref: "WHO" },
          { t: "The rash spreads to the lungs and eyes", ok: false, why: "Immune suppression and vitamin A loss." },
          { t: "Fever damages the cornea", ok: false, why: "Vitamin A depletion does." },
          { t: "Antibiotics cause it", ok: false, why: "Measles itself causes it." }
        ] },
      { type: "choose", tag: "Contacts", q: "Her 7-month-old cousin was exposed yesterday. What do you do?", sec: "manage",
        teach: "Contacts: MR/MMR vaccine within 72 h of exposure (from 6 months in outbreak response per programme guidance).",
        options: [
          { t: "Measles-containing vaccine within 72 hours of exposure", ok: true, why: "Post-exposure vaccine within 72 h can prevent disease.", ref: "WHO; chapter" },
          { t: "Wait until the routine 9-month dose", ok: false, harm: 15, why: "Exposure needs vaccine within 72 h." },
          { t: "Antibiotics prophylaxis", ok: false, harm: 10, why: "Measles is viral; antibiotics do not prevent it." },
          { t: "Vitamin A only", ok: false, why: "Vaccine is the protection." }
        ] },
      { type: "choose", tag: "Pregnant contact", q: "Her mother is 3 months pregnant. What advice?", sec: "manage",
        teach: "MR vaccine is a live vaccine (not given in pregnancy). Rubella: keep pregnant women away and test exposed pregnant women. Measles in pregnancy: check immunity and seek specialist advice.",
        options: [
          { t: "Do not give her live MR vaccine; check her immunity and refer for specialist advice", ok: true, why: "Live vaccines are contraindicated in pregnancy.", ref: "WHO; chapter" },
          { t: "Give MR vaccine now", ok: false, harm: 20, why: "Live vaccine in pregnancy." },
          { t: "Nothing needed", ok: false, harm: 10, why: "She needs immunity assessment." },
          { t: "Terminate the pregnancy", ok: false, harm: 20, why: "Termination is not indicated." }
        ] }
    ],
    debrief: `<ul><li><b>Measles:</b> 3 Cs prodrome, Koplik's spots, rash from face down day 3–4.</li>
      <li><b>Isolate and notify the same day</b> — Bhutan eliminated measles in 2017.</li>
      <li><b>Vitamin A</b> days 1 and 2: 50,000 / 100,000 / 200,000 IU by age.</li>
      <li><b>Complications:</b> amoxicillin for pneumonia, ORS + zinc, tetracycline eye ointment; corneal clouding → eye care.</li>
      <li><b>Contacts:</b> vaccine within 72 h; no live vaccine in pregnancy.</li></ul>`
  });
})();
