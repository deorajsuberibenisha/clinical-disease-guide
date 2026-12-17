/* Clinical Quest cases, set 83 (17 Dec 2026, session f75a768b): District MO cases (band 3) —
   pulled elbow, reduced fetal movements, perineal tear (OASI), TB in pregnancy, breech at term and in labour.
   Every finding, threshold and dose is taken from the named chapter (js/pages/<chapter>.js) and its references. */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;

  /* ===================== 1. Pulled elbow ===================== */
  add({
    id: "pulled-elbow-up-the-step", chapter: "pulled-elbow", chapterTitle: "Pulled Elbow (Nursemaid's Elbow)",
    title: "Lifted up the step by the hand", teaser: "A 2-year-old stopped using her left arm after her father lifted her up a step by the hand. No swelling, no deformity. A one-minute fix, if you are sure it is not a fracture.", specialty: "Paediatric orthopaedics", hue: 140, level: 3, diff: 2, band: 3,
    badge: "Hyperpronate and Smile", diagnosis: "Pulled elbow (radial head subluxation)",
    patient: "Girl, 2", setting: "BHU / district hospital OPD, Haa",
    vitals: { HR: "112", RR: "24", T: "36.7 °C", Pain: "cries on moving" }, start: 60, target: 145,
    objectives: [
      { t: "Separate pulled elbow from fracture and infection", stages: [3] },
      { t: "Reduce without unnecessary X-ray", stages: [4] },
      { t: "Know when to X-ray and how to prevent it", stages: [5, 6] }
    ],
    pitfalls: [
      { id: "xray-all", t: "X-ray for every typical case." },
      { id: "miss-fracture", t: "Manipulating a swollen, deformed elbow." }
    ],
    intro: "<p>A <b>2-year-old girl</b> cried and stopped using her <b>left arm</b> after her father <b>lifted her up a step by the hand</b>. She holds the arm still by her side.</p>",
    stages: [
      { type: "history", q: "Ask.", items: [
        { t: "Mechanism", a: "<b>Lifted by the hand up a step; no fall.</b>", k: "key", why: "Traction on the forearm is the classic mechanism.", sec: "presentation" },
        { t: "Fever or illness", a: "None.", k: "ok", why: "Fever with swelling and no traction suggests septic arthritis or osteomyelitis.", sec: "ddx" },
        { t: "Previous episodes", a: "Once before, 3 weeks ago.", k: "ok", why: "Recurrence is common in the 3–4 weeks after.", sec: "populations" }
      ] },
      { type: "exam", q: "Examine.", items: [
        { t: "Arm position", a: "<b>Held still, slightly flexed and pronated.</b>", k: "key", why: "The typical posture of a pulled elbow.", sec: "presentation" },
        { t: "Swelling, deformity, bruising", a: "<b>None; mild tenderness over the radial head only.</b>", k: "key", why: "Deformity, major swelling or bruising suggest a fracture.", sec: "presentation" },
        { t: "Pulses and capillary refill", a: "Normal.", k: "ok", why: "Check circulation before reduction.", sec: "manage" },
        { t: "Clavicle", a: "Not tender.", k: "low", why: "Clavicle fracture is another cause of not using the arm.", sec: "ddx" }
      ] },
      { type: "tests", q: "Tests?", items: [
        { t: "Bedside check: pulses, capillary refill, other injuries", tier: 1, tat: 2, a: "<b>Normal; no other injury.</b>", k: "key", why: "Check pulses, capillary refill and other injuries before reduction.", sec: "manage" },
        { t: "Elbow X-ray", tier: 2, tat: 60, a: "Not needed for a typical case.", k: "low", why: "No X-ray with a clear history and no other injury signs.", sec: "invest" }
      ] },
      { type: "choose", tag: "Diagnose", q: "What is it?", sec: "presentation",
        teach: "Radial head subluxation is common at 2–3 years after traction on the forearm; the child refuses to move the elbow (pseudoparalysis). There is little swelling. A fall with swelling and deformity suggests supracondylar fracture.",
        options: [
          { t: "Pulled elbow: traction, arm held pronated, no swelling or deformity", ok: true, why: "The history and examination fit radial head subluxation.", ref: "Pulled elbow chapter [1]" },
          { t: "Supracondylar fracture", ok: false, harm: 15, why: "There was no fall and there is no swelling or deformity." },
          { t: "Septic arthritis", ok: false, harm: 15, why: "No fever or swelling, and there is a clear traction history." },
          { t: "Child is pretending — send home", ok: false, harm: 20, why: "Refusal to use the arm after traction is a real injury that is easily fixed." }
        ] },
      { type: "choose", tag: "Reduce", q: "How do you treat her?", sec: "manage", heal: 15,
        teach: "Child on the caregiver's lap; elbow at 90° with your thumb on the radial head; rapidly hyperpronate the forearm (first choice) or supinate fully then flex. A click may be felt; she cries briefly and uses the arm within minutes. No analgesia or sling needed.",
        options: [
          { t: "Thumb on the radial head, rapid hyperpronation; watch her reach for a toy", ok: true, why: "Hyperpronation is the first-choice reduction and works in minutes.", ref: "Pulled elbow chapter [1][2]" },
          { t: "X-ray first, then plaster cast for 3 weeks", ok: false, harm: 15, pit: "xray-all", why: "A typical case needs no X-ray and no cast." },
          { t: "Sling and review in a week", ok: false, harm: 15, why: "Reduction fixes it now; a sling alone leaves it out." },
          { t: "Strong traction on the forearm", ok: false, harm: 20, why: "Traction caused it; reduction is hyperpronation or supination-flexion." }
        ] },
      { type: "choose", tag: "Fall", scene: "<p>Next patient: a 4-year-old <b>fell off a bed</b> onto her hand. Her elbow is <b>swollen and bruised</b>.</p>", q: "Reduce it the same way?", sec: "scenarios",
        teach: "X-ray if there is deformity, swelling, bruising, marked tenderness beyond the radial head, a fall, or failed reduction. A swollen elbow after a fall is not a pulled elbow.",
        options: [
          { t: "No — X-ray first; a fall with swelling suggests fracture", ok: true, why: "Swelling and bruising after a fall point to a fracture.", ref: "Pulled elbow chapter [2]" },
          { t: "Yes — hyperpronate it", ok: false, harm: 30, pit: "miss-fracture", why: "Manipulating a fractured elbow can injure vessels and nerves." },
          { t: "Send home with paracetamol", ok: false, harm: 25, why: "A possible fracture needs X-ray and checking of circulation." },
          { t: "Two attempts at reduction then X-ray", ok: false, harm: 20, pit: "miss-fracture", why: "With a fall and swelling, X-ray comes first." }
        ] },
      { type: "choose", tag: "Prevent", q: "Her father asks how to stop it happening again.", sec: "scenarios",
        teach: "Recurrence is common, especially in the 3–4 weeks after. Teach caregivers to lift children under the arms, not by the hands. It is uncommon after age 5.",
        options: [
          { t: "Lift her under the arms, not by the hands or wrists; it becomes rare after age 5", ok: true, why: "Avoiding traction prevents recurrence.", ref: "Pulled elbow chapter [3]; Bhutan note" },
          { t: "Keep the arm in a sling for a month", ok: false, harm: 10, why: "A sling is not needed and does not prevent recurrence." },
          { t: "Calcium supplements", ok: false, harm: 10, why: "It is a ligament slip, not a bone problem." },
          { t: "Surgery to tighten the ligament", ok: false, harm: 20, why: "Surgery is not used; it is outgrown." }
        ] }
    ],
    debrief: `<ul><li><b>2–3 years, pulled by the hand,</b> arm held pronated, no swelling.</li>
      <li><b>No X-ray</b> for a typical case.</li>
      <li><b>Hyperpronation</b> (first choice) or supination-flexion; uses the arm in minutes.</li>
      <li><b>X-ray</b> if fall, swelling, deformity, bruising or failed reduction.</li>
      <li>Lift under the arms.</li></ul>`
  });

  /* ===================== 2. Reduced fetal movements ===================== */
  add({
    id: "rfm-waited-for-anc", chapter: "reduced-fetal-movements", chapterTitle: "Reduced fetal movements",
    title: "She waited two days", teaser: "A 34-week farmer felt her baby move less for two days but waited for her ANC visit. This is the second time. Listen, monitor, scan — and teach her to come the same day.", specialty: "Obstetrics", hue: 300, level: 3, diff: 3, band: 3,
    badge: "Same Day, Every Time", diagnosis: "Recurrent reduced fetal movements at 34 weeks with fetal growth restriction",
    patient: "Woman, 29, G2P1, 34 weeks", setting: "District hospital labour room, Lhuentse",
    vitals: { BP: "136/88", HR: "84", T: "36.8 °C", FHR: "?" }, start: 50, target: 145,
    objectives: [
      { t: "Assess the fetus the same day", stages: [3] },
      { t: "Choose CTG and scan correctly", stages: [4] },
      { t: "Escalate recurrent RFM and counsel", stages: [5, 6] }
    ],
    pitfalls: [
      { id: "reassure", t: "Reassuring without listening to the heart." },
      { id: "doppler", t: "Advising home Doppler." }
    ],
    intro: "<p>A 34-week pregnant woman says her baby has been <b>moving less for two days</b>. She waited for today's ANC visit. She had the same feeling <b>a week ago</b>.</p>",
    stages: [
      { type: "history", q: "Ask.", items: [
        { t: "Pattern and duration", a: "<b>Fewer movements for 2 days; second episode in a week.</b>", k: "key", why: "Any reduction needs same-day assessment; recurrent episodes need consultant care.", sec: "presentation" },
        { t: "Bleeding, pain, headache", a: "No.", k: "ok", why: "Bleeding or pain suggest abruption; headache suggests pre-eclampsia.", sec: "presentation" },
        { t: "Risk factors", a: "<b>Smokes; previous baby was small.</b>", k: "key", why: "FGR, smoking and previous small babies raise risk.", sec: "ddx" }
      ] },
      { type: "exam", q: "Examine.", items: [
        { t: "Fetal heart (Doppler)", a: "<b>Heard, 140/min.</b>", k: "key", why: "Listen to the fetal heart in every woman with RFM.", sec: "invest" },
        { t: "Fundal height", a: "<b>30 cm at 34 weeks — small.</b>", k: "key", why: "Small fundal height suggests FGR and needs a scan.", sec: "ddx" },
        { t: "BP and urine", a: "BP 136/88; urine protein negative.", k: "ok", why: "Hypertension is a risk factor for placental disease.", sec: "ddx" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "CTG", tier: 2, tat: 40, a: "<b>Baseline 140, reactive, normal variability.</b>", k: "key", why: "CTG is used from 28 weeks.", sec: "invest" },
        { t: "Ultrasound growth and liquor", tier: 2, tat: 120, a: "<b>Estimated weight below 10th centile; liquor reduced.</b>", k: "key", why: "Scan for risk factors, recurrent RFM or abnormal CTG.", sec: "invest" }
      ] },
      { type: "choose", tag: "Assess", q: "What is the first step when she arrives?", sec: "invest", heal: 10,
        teach: "Any reduction, change or stop in movements needs same-day assessment. Listen to the fetal heart for all; CTG from 28 weeks; ultrasound for growth and liquor when there are risk factors, recurrent RFM or an abnormal CTG.",
        options: [
          { t: "Listen to the fetal heart now, then CTG (she is ≥ 28 weeks)", ok: true, why: "The heart is checked first, and CTG is indicated from 28 weeks.", ref: "NHS guidance citing RCOG" },
          { t: "Reassure — babies move less near term", ok: false, harm: 35, pit: "reassure", why: "Movements do not normally reduce; RFM is linked to stillbirth." },
          { t: "Tell her to count kicks at home for a week", ok: false, harm: 30, why: "RFM needs same-day assessment, not waiting." },
          { t: "Book a scan next month", ok: false, harm: 30, why: "She has recurrent RFM and a small fundus; assessment is today." }
        ] },
      { type: "choose", tag: "Result", q: "CTG is normal, but the scan shows FGR with reduced liquor. Plan?", sec: "manage",
        teach: "Recurrent RFM with FGR needs consultant care. An abnormal CTG or scan means an obstetric decision on delivery. RFM is associated with FGR, placental insufficiency and stillbirth.",
        options: [
          { t: "Admit and refer for consultant obstetric care to plan monitoring and timing of delivery", ok: true, why: "Recurrent RFM with FGR and low liquor is high risk and needs a specialist decision.", ref: "NHS guidance citing RCOG" },
          { t: "CTG normal — send home, next ANC in 4 weeks", ok: false, harm: 35, pit: "reassure", why: "A normal CTG does not cancel FGR and recurrent RFM." },
          { t: "Induce labour tonight at the district hospital without discussion", ok: false, harm: 20, why: "Timing of delivery is a specialist decision." },
          { t: "Aspirin now to treat the FGR", ok: false, harm: 15, why: "Aspirin is for the next pregnancy if placental disease, not treatment now." }
        ] },
      { type: "choose", tag: "No heart", scene: "<p>At a BHU, another woman at 32 weeks with RFM: the health assistant <b>cannot hear a fetal heart</b>.</p>", q: "Advice to the BHU?", sec: "scenarios",
        teach: "No heart heard at a BHU needs an urgent scan at a hospital. BHUs auscultate with Pinard or Doppler and refer.",
        options: [
          { t: "Urgent referral for scan today", ok: true, why: "Absent heart sounds need urgent confirmation and care.", ref: "Reduced fetal movements chapter; Bhutan note" },
          { t: "Try again next week", ok: false, harm: 35, why: "Delay may cost the baby's life." },
          { t: "Reassure — Pinard is often wrong", ok: false, harm: 30, why: "A missing heart must be checked by scan today." },
          { t: "Give her a home Doppler", ok: false, harm: 20, pit: "doppler", why: "Home Dopplers falsely reassure and are not advised." }
        ] },
      { type: "choose", tag: "Counsel", q: "What do you teach her and every ANC mother?", sec: "scenarios",
        teach: "Counsel at every ANC visit to come the same day if movements reduce, change or stop. Sleep cycles rarely explain it. Do not use home Dopplers. Rural women often wait for the next visit.",
        options: [
          { t: "Come the same day if movements reduce, change or stop — don't wait for ANC; no home Doppler", ok: true, why: "Waiting two days could have meant a stillbirth.", ref: "NHS guidance citing RCOG; Bhutan note" },
          { t: "Use a home Doppler to check", ok: false, harm: 20, pit: "doppler", why: "Home Dopplers falsely reassure." },
          { t: "Drink cold water and wait a day", ok: false, harm: 25, why: "RFM needs same-day assessment." },
          { t: "Only come if there is no movement at all", ok: false, harm: 25, why: "Any reduction or change matters." }
        ] }
    ],
    debrief: `<ul><li><b>Same-day assessment</b> for any reduction, change or stop.</li>
      <li><b>Fetal heart for all;</b> CTG from 28 weeks; scan for risk, recurrence or abnormal CTG.</li>
      <li><b>Recurrent RFM → consultant care.</b></li>
      <li>No home Dopplers; counsel at every ANC visit.</li></ul>`
  });

  /* ===================== 3. Perineal tear ===================== */
  add({
    id: "perineal-tear-forceps-3b", chapter: "perineal-tears", chapterTitle: "Perineal tears and episiotomy",
    title: "The tear you only find with a finger", teaser: "A first-time mother had a forceps delivery of a 4.1 kg baby. The tear looks like a second-degree tear — until you do a rectal examination.", specialty: "Obstetrics", hue: 320, level: 3, diff: 3, band: 3,
    badge: "Rectal Exam Always", diagnosis: "Third-degree tear (3b) after forceps delivery",
    patient: "Woman, 24, P1", setting: "District hospital labour room, Mongar",
    vitals: { HR: "96", BP: "112/70", EBL: "450 mL", T: "37.0 °C" }, start: 55, target: 145,
    objectives: [
      { t: "Examine and classify the tear correctly", stages: [3] },
      { t: "Repair in the right place", stages: [4] },
      { t: "Give the right aftercare", stages: [5, 6] }
    ],
    pitfalls: [
      { id: "no-pr", t: "Skipping the rectal examination." },
      { id: "dose-error", t: "Lidocaine dose errors." }
    ],
    intro: "<p>A <b>first-time mother</b> has just had a <b>forceps delivery</b> of a <b>4.1 kg</b> baby after a long second stage. There is a perineal tear.</p>",
    stages: [
      { type: "history", q: "Review the delivery.", items: [
        { t: "Risk factors", a: "<b>First vaginal birth, forceps, baby 4.1 kg, long second stage.</b>", k: "key", why: "All are risk factors for obstetric anal sphincter injury.", sec: "patho" },
        { t: "Blood loss", a: "About 450 mL.", k: "ok", why: "Check estimated blood loss.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine (good light, analgesia, lithotomy).", items: [
        { t: "Inspection", a: "Tear through perineal muscle.", k: "ok", why: "Looks second degree on inspection alone.", sec: "presentation" },
        { t: "Rectal examination with pill-rolling", a: "<b>More than half of the external anal sphincter torn; rectal mucosa intact.</b>", k: "key", why: "Only a rectal examination shows sphincter injury.", sec: "presentation" },
        { t: "Swab and needle count", a: "Correct.", k: "ok", why: "Count swabs and needles every time.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Hb", tier: 2, tat: 30, a: "<b>10.8 g/dL.</b>", k: "key", why: "Baseline after blood loss.", sec: "presentation" }
      ] },
      { type: "choose", tag: "Classify", q: "Classify the tear.", sec: "presentation",
        teach: "1st: skin/mucosa. 2nd: perineal muscle, sphincter intact. 3a: < 50% external sphincter. 3b: > 50% external sphincter. 3c: external and internal sphincter. 4th: sphincter complex and rectal mucosa. Classify after a rectal examination.",
        options: [
          { t: "3b: more than 50% of the external anal sphincter torn", ok: true, why: "The rectal examination found more than half of the external sphincter torn.", ref: "Merck; RCOG subtypes (expert opinion)" },
          { t: "Second degree — the muscle is torn", ok: false, harm: 30, pit: "no-pr", why: "Skipping the rectal examination misses the sphincter injury." },
          { t: "Fourth degree", ok: false, harm: 10, why: "The rectal mucosa is intact." },
          { t: "3a", ok: false, harm: 10, why: "3a is less than half of the external sphincter." }
        ] },
      { type: "choose", tag: "Repair", q: "Where and how is it repaired?", sec: "manage", heal: 10,
        teach: "1st/2nd degree: labour room with lidocaine 1% (up to 20 mL). 3rd/4th degree: theatre, spinal or general anaesthesia, experienced operator; repair rectal mucosa, internal then external sphincter (overlap or end-to-end).",
        options: [
          { t: "Theatre, spinal anaesthesia, experienced operator to repair the sphincter", ok: true, why: "Sphincter injuries need theatre conditions and an experienced operator.", ref: "Perineal tears chapter (expert opinion)" },
          { t: "Repair in the labour room under lidocaine 1% 200 mL", ok: false, harm: 40, pit: "dose-error", why: "Tenfold error: the maximum is 20 mL, and sphincter tears need theatre." },
          { t: "Leave it to heal on its own", ok: false, harm: 35, why: "An unrepaired sphincter causes faecal incontinence." },
          { t: "Repair skin only", ok: false, harm: 30, why: "The sphincter must be repaired." }
        ] },
      { type: "choose", tag: "Aftercare", q: "After the repair?", sec: "manage",
        teach: "After OASI: cefuroxime + metronidazole or co-amoxiclav; lactulose for about 10 days; catheter until mobile; paracetamol and ibuprofen; ice and sitz baths; pelvic floor exercises.",
        options: [
          { t: "Antibiotics, lactulose ~10 days, catheter until mobile, paracetamol + ibuprofen, pelvic floor exercises", ok: true, why: "This protects the repair from infection and straining.", ref: "Merck; perineal tears chapter (expert opinion)" },
          { t: "Codeine and no laxative", ok: false, harm: 25, why: "Constipation and straining can break the repair." },
          { t: "No antibiotics needed", ok: false, harm: 15, why: "Antibiotics are recommended after OASI." },
          { t: "Strict bed rest for 2 weeks", ok: false, harm: 15, why: "Early mobility with pelvic floor exercises is advised." }
        ] },
      { type: "choose", tag: "Follow-up", q: "What happens at 6–12 weeks?", sec: "manage",
        teach: "Ask about continence of flatus and stool at 6–12 weeks; refer for specialist review if symptoms. Discuss the next delivery.",
        options: [
          { t: "Ask about continence of flatus and stool; refer if symptoms; discuss next delivery", ok: true, why: "Sphincter injury can cause hidden incontinence that women don't mention.", ref: "Perineal tears chapter" },
          { t: "No follow-up needed after repair", ok: false, harm: 20, why: "Incontinence may be missed." },
          { t: "Only check the scar", ok: false, harm: 15, why: "Continence of flatus and stool matters most." },
          { t: "Tell her any leakage is normal after childbirth", ok: false, harm: 25, why: "Incontinence needs specialist review." }
        ] }
    ],
    debrief: `<ul><li><b>Rectal examination after every tear.</b></li>
      <li><b>3a < 50%, 3b > 50% external sphincter;</b> 3c internal too; 4th rectal mucosa.</li>
      <li><b>1st/2nd</b> in labour room (lidocaine 1% up to 20 mL); <b>3rd/4th</b> in theatre.</li>
      <li><b>After OASI:</b> antibiotics, lactulose, catheter, analgesia, pelvic floor.</li>
      <li>Ask about continence at 6–12 weeks.</li></ul>`
  });

  /* ===================== 4. TB in pregnancy ===================== */
  add({
    id: "tb-pregnancy-cough-anc", chapter: "tb-pregnancy", chapterTitle: "Tuberculosis in pregnancy",
    title: "Cough blamed on pregnancy", teaser: "A 26-year-old at 22 weeks has coughed for three weeks and is not gaining weight. Everyone blamed the pregnancy. Treat the TB fully — and plan for the baby.", specialty: "Infectious disease", hue: 90, level: 3, diff: 3, band: 3,
    badge: "Full Course, Plus B6", diagnosis: "Pulmonary TB in pregnancy (Xpert positive, rifampicin sensitive)",
    patient: "Woman, 26, 22 weeks", setting: "District hospital ANC, Trashigang",
    vitals: { T: "37.8 °C", HR: "102", RR: "22", SpO2: "96%" }, start: 50, target: 145,
    objectives: [
      { t: "Suspect and confirm TB in pregnancy", stages: [3] },
      { t: "Treat with the full first-line course and pyridoxine", stages: [4] },
      { t: "Protect the newborn and support breastfeeding", stages: [5, 6] }
    ],
    pitfalls: [
      { id: "delay", t: "Delaying treatment until after delivery." },
      { id: "strepto", t: "Using streptomycin." },
      { id: "no-b6", t: "Forgetting pyridoxine." }
    ],
    intro: "<p>A 26-year-old at <b>22 weeks</b> has had a <b>cough for 3 weeks</b>, evening fevers and night sweats. She has <b>not gained weight</b>. Her husband had TB last year.</p>",
    stages: [
      { type: "history", q: "Ask.", items: [
        { t: "Cough, fever, sweats", a: "<b>Cough 3 weeks, evening fever, night sweats.</b>", k: "key", why: "Easily blamed on pregnancy; screen cough ≥ 2 weeks at ANC.", sec: "presentation" },
        { t: "Contact", a: "<b>Husband treated for TB last year.</b>", k: "key", why: "A household contact raises the likelihood.", sec: "presentation" },
        { t: "Orthopnoea", a: "No.", k: "ok", why: "Heart failure from mitral stenosis is a differential.", sec: "ddx" }
      ] },
      { type: "exam", q: "Examine.", items: [
        { t: "Chest", a: "Crackles at the right apex.", k: "key", why: "Upper-zone signs fit TB.", sec: "presentation" },
        { t: "Weight", a: "Same as at booking.", k: "ok", why: "Poor weight gain in pregnancy.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Sputum GeneXpert", tier: 2, tat: 120, a: "<b>MTB detected, rifampicin resistance not detected.</b>", k: "key", why: "Xpert is the first test.", sec: "invest" },
        { t: "Chest X-ray with abdominal shield", tier: 2, tat: 60, a: "Right upper-lobe infiltrate with cavity.", k: "ok", why: "CXR with shielding is safe in pregnancy.", sec: "invest" },
        { t: "HIV test", tier: 1, tat: 20, a: "Negative.", k: "key", why: "HIV test for all with TB.", sec: "invest" },
        { t: "Baseline LFT", tier: 2, tat: 60, a: "Normal.", k: "ok", why: "Baseline before drugs that can affect the liver.", sec: "invest" }
      ] },
      { type: "choose", tag: "Decide", q: "She asks whether TB drugs will harm the baby.", sec: "overview",
        teach: "First-line TB drugs are safe in pregnancy. Untreated TB raises maternal death, preterm birth, low birth weight and congenital or neonatal TB. Treat now.",
        options: [
          { t: "Treat now — first-line drugs are safe, and untreated TB harms her and the baby", ok: true, why: "The risk is from TB, not from first-line drugs.", ref: "Bhutan TB guideline" },
          { t: "Wait until after delivery", ok: false, harm: 35, pit: "delay", why: "Untreated TB raises maternal death and neonatal TB." },
          { t: "Terminate the pregnancy first", ok: false, harm: 30, why: "TB is treated in pregnancy; this is not needed." },
          { t: "Treat only if she gets worse", ok: false, harm: 30, pit: "delay", why: "Confirmed TB needs treatment now." }
        ] },
      { type: "choose", tag: "Regimen", q: "Which regimen?", sec: "manage", heal: 15,
        teach: "2HRZE/4HR full course with pyridoxine 25 mg daily. Avoid streptomycin and aminoglycosides. Shorter regimens are excluded in pregnancy and breastfeeding. Watch the liver.",
        options: [
          { t: "2HRZE/4HR full course + pyridoxine 25 mg daily; monitor liver", ok: true, why: "The standard first-line course with pyridoxine is safe and effective.", ref: "Bhutan TB guideline (tb-adult)" },
          { t: "HRZE plus streptomycin injections", ok: false, harm: 30, pit: "strepto", why: "Streptomycin and aminoglycosides are avoided in pregnancy (fetal ear damage)." },
          { t: "HRZE without pyridoxine", ok: false, harm: 15, pit: "no-b6", why: "Pyridoxine prevents isoniazid neuropathy in pregnancy." },
          { t: "Pyridoxine 250 mg daily", ok: false, harm: 20, why: "Tenfold error: the dose is 25 mg." },
          { t: "A short 4-month regimen", ok: false, harm: 20, why: "Shorter regimens are excluded in pregnancy and breastfeeding." }
        ] },
      { type: "choose", tag: "Newborn", scene: "<p>At 39 weeks she delivers a healthy boy. She has been on treatment for 4 months; her last sputum was <b>still positive at month 2</b>, now unknown.</p>", q: "Newborn plan?", sec: "manage",
        teach: "Newborn of a mother on rifampicin: vitamin K. If the mother may be infectious, give isoniazid preventive therapy after excluding disease, then BCG. Breastfeeding is safe on first-line drugs; mother wears a mask while infectious.",
        options: [
          { t: "Vitamin K; assess the baby; isoniazid preventive therapy, then BCG; breastfeed with mother masked", ok: true, why: "Protects the baby from bleeding and TB while keeping breastfeeding.", ref: "Bhutan TB guideline; CDC" },
          { t: "Separate mother and baby; formula feed", ok: false, harm: 30, why: "Breastfeeding is safe on first-line drugs; mask while infectious." },
          { t: "BCG only, nothing else", ok: false, harm: 20, why: "An exposed baby needs assessment and preventive therapy first." },
          { t: "Skip vitamin K", ok: false, harm: 20, why: "Rifampicin in the mother raises the baby's bleeding risk." }
        ] },
      { type: "choose", tag: "Breastfeed", q: "She asks if her drugs will poison her milk.", sec: "populations",
        teach: "Breastfeeding is safe on first-line TB drugs (CDC). The mother should wear a mask while infectious and complete the full course.",
        options: [
          { t: "Breastfeed — first-line drugs are safe; wear a mask while infectious; finish the course", ok: true, why: "Breastfeeding is safe and protects the baby.", ref: "CDC; tb-pregnancy chapter" },
          { t: "Stop TB drugs to breastfeed", ok: false, harm: 35, why: "Stopping treatment risks relapse and resistance." },
          { t: "Stop breastfeeding for 6 months", ok: false, harm: 25, why: "This is not needed on first-line drugs." },
          { t: "Pump and discard the milk", ok: false, harm: 15, why: "The milk is safe to give." }
        ] }
    ],
    debrief: `<ul><li><b>Screen cough ≥ 2 weeks at ANC</b> — don't blame the pregnancy.</li>
      <li><b>2HRZE/4HR + pyridoxine 25 mg;</b> no streptomycin; no short regimens.</li>
      <li><b>Newborn:</b> vitamin K; TPT if mother infectious, then BCG.</li>
      <li><b>Breastfeed</b>; mask while infectious.</li></ul>`
  });

  /* ===================== 5. Breech ===================== */
  add({
    id: "breech-36-weeks-labour", chapter: "breech-malpresentation", chapterTitle: "Breech presentation and abnormal lie",
    title: "Head at the top", teaser: "At 36 weeks a first-time mother has a hard round head under her ribs. Plan ECV and refer — then a woman in advanced labour arrives with a breech already coming.", specialty: "Obstetrics", hue: 270, level: 3, diff: 3, band: 3,
    badge: "Hands Off the Breech", diagnosis: "Breech presentation at term; assisted breech delivery in advanced labour",
    patient: "Woman, 22, primigravida, 36 weeks", setting: "District hospital ANC and labour room, Zhemgang",
    vitals: { BP: "112/72", HR: "82", FHR: "144", T: "36.7 °C" }, start: 55, target: 145,
    objectives: [
      { t: "Detect breech at 36 weeks", stages: [3] },
      { t: "Plan ECV and the right mode of delivery", stages: [4] },
      { t: "Assist a breech birth safely when there is no time", stages: [5, 6] }
    ],
    pitfalls: [
      { id: "pull", t: "Pulling on the breech." },
      { id: "dose-error", t: "Terbutaline dose errors." }
    ],
    intro: "<p>A <b>22-year-old first-time mother at 36 weeks</b> comes for ANC. She says she feels a <b>hard lump under her ribs</b>.</p>",
    stages: [
      { type: "history", q: "Ask.", items: [
        { t: "Where she feels kicks", a: "Low down in the pelvis.", k: "ok", why: "Kicks low suggest feet near the pelvis.", sec: "presentation" },
        { t: "Bleeding, ruptured membranes", a: "<b>None.</b>", k: "key", why: "APH and ruptured membranes are contraindications to ECV.", sec: "manage" },
        { t: "Previous caesarean", a: "None — first pregnancy.", k: "ok", why: "Previous caesarean is a relative caution for ECV.", sec: "manage" }
      ] },
      { type: "exam", q: "Examine.", items: [
        { t: "Leopold manoeuvres", a: "<b>Hard round head at the fundus; soft irregular part above the pubis.</b>", k: "key", why: "Classic breech findings on palpation.", sec: "presentation" },
        { t: "Fetal heart", a: "<b>Heard above the umbilicus, 144/min.</b>", k: "key", why: "Heart above the umbilicus fits breech.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Ultrasound", tier: 2, tat: 60, a: "<b>Frank breech; placenta fundal; liquor normal.</b>", k: "key", why: "Confirms breech and excludes placenta praevia.", sec: "manage" },
        { t: "Blood group", tier: 1, tat: 30, a: "O Rh positive.", k: "ok", why: "Rh-negative women need anti-D after ECV.", sec: "drugs" }
      ] },
      { type: "choose", tag: "Plan", q: "Breech at 36 weeks. Plan?", sec: "manage", heal: 10,
        teach: "Check presentation at 36 weeks; scan if unsure. Breech at term → offer ECV at 37–38 weeks in a unit with theatre (success 50–75%). Bhutan note: refer known breech at 36 weeks to a hospital that can do ECV and caesarean.",
        options: [
          { t: "Offer ECV at 37–38 weeks at a hospital with theatre; refer now", ok: true, why: "ECV turns about half to three-quarters of breech babies.", ref: "Merck; Bhutan note in chapter" },
          { t: "Wait for labour and deliver vaginally at the BHU", ok: false, harm: 35, why: "A known breech should deliver where caesarean is available." },
          { t: "Caesarean today at 36 weeks", ok: false, harm: 20, why: "ECV is offered first; planned caesarean is at 39 weeks if breech persists." },
          { t: "Tell her to turn the baby herself with exercises", ok: false, harm: 15, why: "ECV in hospital is the evidence-based option." }
        ] },
      { type: "choose", tag: "ECV", q: "At the referral hospital, ECV is planned. Tocolysis?", sec: "drugs",
        teach: "ECV with CTG and ultrasound, terbutaline 0.25 mg SC once to relax the uterus, gentle forward-roll pressure. Contraindications: placenta praevia, APH, ruptured membranes, abnormal CTG, multiple pregnancy. Persistent breech → caesarean at 39 weeks or in labour.",
        options: [
          { t: "Terbutaline 0.25 mg SC once, CTG before and after; caesarean at 39 weeks if it fails", ok: true, why: "The correct tocolytic dose and safety checks for ECV.", ref: "Merck: Breech" },
          { t: "Terbutaline 2.5 mg SC", ok: false, harm: 35, pit: "dose-error", why: "Tenfold error: 0.25 mg SC once." },
          { t: "ECV without CTG", ok: false, harm: 20, why: "CTG is checked before and after ECV." },
          { t: "Vaginal breech is planned if ECV fails", ok: false, harm: 15, why: "Persistent breech is usually delivered by planned caesarean." }
        ] },
      { type: "choose", tag: "In labour", scene: "<p>Another night: a multigravida arrives <b>fully dilated</b> with the <b>buttocks on the perineum</b>. Caesarean is not possible in time.</p>", q: "How do you assist the breech birth?", sec: "manage", heal: 10,
        teach: "Hands off until the umbilicus appears; deliver the legs (press the knee outward); hold the pelvis with thumbs on the sacrum; rotate to deliver the arms (Løvset); body on your forearm, fingers on the maxilla to flex the head while an assistant gives suprapubic pressure. Never pull on the body; keep the back anterior.",
        options: [
          { t: "Hands off until the umbilicus; legs, then hold the pelvis, Løvset for arms, flex the head with fingers on the maxilla", ok: true, why: "The assisted breech sequence avoids head entrapment and injury.", ref: "Merck: Breech" },
          { t: "Pull on the legs to speed it up", ok: false, harm: 40, pit: "pull", why: "Pulling extends the arms and head and causes entrapment." },
          { t: "Turn the baby back to face up (back posterior)", ok: false, harm: 30, why: "The baby's back must be kept anterior throughout." },
          { t: "Push the breech back up and wait for transfer", ok: false, harm: 35, why: "The birth is imminent; assisted breech delivery is safest now." }
        ] },
      { type: "choose", tag: "After", q: "The baby is born and well. Anything special for a breech baby?", sec: "drugs",
        teach: "Breech babies need a hip ultrasound (developmental dysplasia). Rh-negative mothers need anti-D after ECV.",
        options: [
          { t: "Hip ultrasound for the breech baby; routine newborn care", ok: true, why: "Breech raises the risk of hip dysplasia.", ref: "Breech chapter" },
          { t: "Nothing more", ok: false, harm: 15, why: "A breech baby needs a hip check." },
          { t: "X-ray of the whole skeleton", ok: false, harm: 10, why: "Hip ultrasound is the test." },
          { t: "Antibiotics for the baby", ok: false, harm: 10, why: "Breech birth alone is not an indication." }
        ] }
    ],
    debrief: `<ul><li><b>Palpate at 36 weeks;</b> scan if unsure.</li>
      <li><b>ECV at 37–38 weeks</b> with terbutaline 0.25 mg SC; success 50–75%.</li>
      <li><b>Persistent breech:</b> caesarean at 39 weeks or in labour.</li>
      <li><b>Assisted breech:</b> hands off till umbilicus, back anterior, Løvset, flex the head — never pull.</li>
      <li>Hip ultrasound for breech babies.</li></ul>`
  });
})();
