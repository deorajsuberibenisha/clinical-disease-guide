/* Clinical Quest cases, set 406 (22 Dec 2026, session fac334e4): HEAD OF DEPARTMENT band 7 — surgical department
   (batch 2, set 6). An appendicitis pathway with no pregnancy tests and a week of post-op antibiotics, a burns unit
   that counts redness and starts the fluid clock at arrival, PRN IM pethidine on the surgical wards, a missed
   compartment syndrome treated with more morphine, and bowel obstruction left on drip-and-suck for five days.
   Every finding, threshold and dose is taken from the named chapter (js/pages/<chapter>.js). */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;

  /* ===================== 1. Appendicitis ===================== */
  add({
    id: "hod-appendicitis-hcg-analgesia-24h-no-postop-abx", chapter: "appendicitis-adult", chapterTitle: "Acute Appendicitis — Adults",
    title: "A week of antibiotics after a simple appendix", teaser: "Your surgical audit of 120 appendicectomies: a woman with right iliac fossa pain operated on for 'appendicitis' had a ruptured ectopic; analgesia is withheld 'until the surgeon sees'; two patients labelled gastroenteritis perforated at home; ampicillin alone is used for perforations; and every patient gets 7 days of antibiotics after surgery.", specialty: "Surgery / Leadership", hue: 30, level: 3, diff: 5, band: 7,
    badge: "Analgesia at Triage", diagnosis: "Appendicitis pathway failures",
    patient: "A surgical department's appendicitis pathway", setting: "Regional referral hospital",
    vitals: { "Missed ectopic": "1", "Analgesia withheld": "routine", "Perforated at home": "2", "Post-op antibiotics": "7 days for all" }, start: 55, target: 72,
    decay: { grace: 67, every: 5, drop: 4, why: "Late or mistaken diagnoses perforate; needless antibiotics breed resistance." },
    objectives: [
      { t: "Assess honestly", stages: [3, 4] },
      { t: "Treat on time", stages: [5, 6] },
      { t: "Antibiotic stewardship", stages: [7] }
    ],
    pitfalls: [
      { id: "miss", t: "No pregnancy test or no re-examination." },
      { id: "abx", t: "Wrong antibiotics or unnecessary post-op courses." }
    ],
    intro: "<p><b>An appendicitis audit</b>: missed ectopic, withheld analgesia, perforations at home, week-long antibiotics.</p>",
    stages: [
      { type: "history", q: "Review.", hint: "Each step takes about 1 minute.", items: [
        { t: "The 'appendicitis' that was ectopic", a: "<b>26-year-old, RIF pain, no urine hCG; ruptured ectopic found at surgery.</b>", k: "key", min: 1, why: "Every woman of reproductive age with RIF pain needs a pregnancy test.", sec: "pearls" },
        { t: "The two home perforations", a: "<b>Diarrhoea and vomiting labelled gastroenteritis; sent home without re-examination or return advice.</b>", k: "key", min: 1, why: "Re-examine and give clear return advice.", sec: "pearls" }
      ] },
      { type: "exam", q: "Watch the ED.", hint: "Each step takes about 1 minute.", items: [
        { t: "Pain relief", a: "<b>No analgesia until the surgeon examines, often 3–4 hours.</b>", k: "key", min: 1, why: "Early analgesia makes the examination easier, not misleading.", sec: "pearls" }
      ] },
      { type: "tests", q: "Data.", items: [
        { t: "Antibiotic use", tier: 1, tat: 60, a: "<b>Ampicillin alone in perforations; 7 days post-op for every case.</b>", k: "key", why: "Wrong drugs and needless courses.", sec: "pearls" }
      ] },
      { type: "choose", tag: "Assess", q: "Assessment standard for RIF pain?", sec: "glance",
        teach: "Urine hCG in every woman of reproductive age; hours of pain; signs of perforation or sepsis. AIR or Alvarado: low → safety-net; intermediate → observe and image; high → surgeon. Ultrasound first; low-dose CT if unclear in adults. A normal WCC does not exclude appendicitis.",
        options: [
          { t: "Urine hCG for every woman of reproductive age, a score (AIR/Alvarado), ultrasound first, and safety-netting for low scores", ok: true, why: "Honest probability and the right image prevent misses.", ref: "appendicitis-adult chapter" },
          { t: "A normal white count excludes appendicitis", ok: false, harm: 15, pit: "miss", why: "Especially early, the count can be normal." },
          { t: "Pregnancy tests only if a period was missed", ok: false, harm: 20, pit: "miss", why: "Testing only after a missed period missed the ectopic." },
          { t: "Send low-score patients home without advice", ok: false, harm: 15, pit: "miss", why: "Low scores need a safety-net and return advice." }
        ] },
      { type: "choose", tag: "Analgesia", q: "When should analgesia be given?", sec: "pearls",
        teach: "Give analgesia early — at triage. It makes the examination easier, not misleading. Withholding until the surgeon arrives: needless suffering, no diagnostic gain.",
        options: [
          { t: "At triage, without waiting for the surgeon", ok: true, why: "Analgesia does not mask the diagnosis.", ref: "appendicitis-adult chapter (pearls)" },
          { t: "Only after the surgeon examines", ok: false, harm: 15, why: "Needless suffering with no diagnostic gain." },
          { t: "Never before surgery", ok: false, harm: 15, why: "Withholding all analgesia causes unnecessary suffering." },
          { t: "Only paracetamol until diagnosis", ok: false, harm: 10, why: "Give adequate analgesia, including opioids if needed." }
        ] },
      { type: "choose", tag: "Treat", q: "Confirmed appendicitis. Plan?", sec: "glance",
        teach: "Nil by mouth, IV fluids, analgesia, antibiotics — ceftriaxone 2 g daily + metronidazole 500 mg 8-hourly (WHO AWaRe); STG pre-referral ampicillin + metronidazole — and appendicectomy within 24 hours (laparoscopic where available). Ampicillin alone fails in complicated cases (resistant E. coli).",
        options: [
          { t: "Nil by mouth, IV fluids, ceftriaxone 2 g + metronidazole 500 mg 8-hourly, and appendicectomy within 24 hours", ok: true, why: "Timely surgery with the right antibiotics prevents perforation and failure.", ref: "WHO AWaRe; appendicitis-adult chapter" },
          { t: "Ampicillin alone for a perforated appendix", ok: false, harm: 20, pit: "abx", why: "Resistant E. coli cause treatment failure." },
          { t: "Ceftriaxone 20 g", ok: false, harm: 25, pit: "abx", why: "That is tenfold the 2 g ceftriaxone dose." },
          { t: "Surgery when the list allows next week", ok: false, harm: 20, why: "Waiting a week risks perforation." }
        ] },
      { type: "choose", tag: "Special", multi: true, q: "Special situations — select all.", sec: "scenarios",
        teach: "Anticoagulants: check INR, plan reversal. CKD/AKI: avoid gentamicin. Diabetes: glucose 2–4 hourly nil by mouth, check ketones (DKA mimics). Weeks of symptoms or mass: ileocaecal TB. Over 40 with mass or abscess: colonoscopy later.",
        options: [
          { t: "Diabetes nil by mouth: glucose 2–4 hourly and ketones", ok: true, why: "DKA can mimic and complicate appendicitis.", ref: "appendicitis-adult chapter" },
          { t: "Weeks of symptoms or a mass: think ileocaecal TB", ok: true, why: "TB is common in Bhutan and changes treatment.", ref: "appendicitis-adult chapter" },
          { t: "Over 40 with a mass or abscess: colonoscopy later", ok: true, why: "Cancer can present this way.", ref: "appendicitis-adult chapter (pearls)" },
          { t: "Gentamicin for patients with AKI", ok: false, harm: 15, why: "Gentamicin is nephrotoxic; avoid in AKI." }
        ] },
      { type: "choose", tag: "Post-op", q: "Post-operative antibiotic policy?", sec: "glance",
        teach: "Uncomplicated: no further antibiotics. Perforated: about 4 days after source control.",
        options: [
          { t: "None after an uncomplicated appendicectomy; about 4 days after source control if perforated", ok: true, why: "Longer courses add resistance, side effects and cost.", ref: "appendicitis-adult chapter" },
          { t: "7 days for everyone", ok: false, harm: 15, pit: "abx", why: "Unnecessary for uncomplicated cases." },
          { t: "3 weeks for perforations", ok: false, harm: 15, pit: "abx", why: "About 4 days after source control is enough." },
          { t: "Oral antibiotics for a month to be safe", ok: false, harm: 15, pit: "abx", why: "Breeds resistance without benefit." }
        ] }
    ],
    debrief: `<ul><li><b>hCG for every woman</b> with RIF pain; score (AIR/Alvarado); ultrasound first; safety-net low scores.</li>
      <li><b>Analgesia at triage.</b></li>
      <li>Ceftriaxone 2 g + metronidazole 500 mg 8-hourly; appendicectomy <b>within 24 h</b>; not ampicillin alone.</li>
      <li>Post-op: <b>none if uncomplicated</b>; ~4 days if perforated.</li></ul>`
  });

  /* ===================== 2. Burns ===================== */
  add({
    id: "hod-burns-unit-parkland-from-burn-no-erythema", chapter: "burns-adult", chapterTitle: "Burns — Adults",
    title: "The fluid clock started late", teaser: "Your burns audit: a 70 kg man with 30% burns arrived 3 hours after a bukhari accident and his Parkland clock was started at arrival; another patient's redness was counted, giving twice the fluid needed; families put toothpaste and butter on burns; every patient gets routine antibiotics; and an electrical burn with small skin wounds was sent home.", specialty: "Surgery / Burns / Leadership", hue: 15, level: 3, diff: 5, band: 7,
    badge: "Time Starts at the Burn", diagnosis: "Burns care failures",
    patient: "A burns service", setting: "Regional referral hospital",
    vitals: { "Clock from arrival": "routine", "Erythema counted": "yes", "Routine antibiotics": "all", "Electrical burn sent home": "1" }, start: 55, target: 72,
    decay: { grace: 67, every: 5, drop: 4, why: "Burn shock develops within hours of the injury." },
    objectives: [
      { t: "First aid and airway", stages: [3] },
      { t: "Size and fluids", stages: [4, 5] },
      { t: "Special burns and stewardship", stages: [6, 7] }
    ],
    pitfalls: [
      { id: "fluid", t: "Wrong burn size or fluid timing." },
      { id: "harmful", t: "Harmful first aid or routine antibiotics." }
    ],
    intro: "<p><b>A burns service</b> that counts redness, starts the clock late and gives everyone antibiotics.</p>",
    stages: [
      { type: "history", q: "Review.", hint: "Each step takes about 1 minute.", items: [
        { t: "The man with 30% burns", a: "<b>Burned at 6 pm; arrived 9 pm; Parkland started at 9 pm as if hour zero; oliguric by midnight.</b>", k: "key", min: 1, why: "The fluid clock starts from the burn, not arrival.", sec: "pearls" },
        { t: "First aid at home", a: "<b>Toothpaste, butter and ice; no cooling with water.</b>", k: "key", min: 1, why: "These cause infection and deeper burns; cool running water works.", sec: "pearls" }
      ] },
      { type: "exam", q: "Check charts.", hint: "Each step takes about 1 minute.", items: [
        { t: "Burn size charts", a: "<b>Red skin included in %TBSA; no urine output targets recorded.</b>", k: "key", min: 1, why: "Counting redness gives too much fluid.", sec: "pearls" }
      ] },
      { type: "tests", q: "Data.", items: [
        { t: "Antibiotics and infections", tier: 1, tat: 60, a: "<b>All patients on antibiotics from admission; resistant wound infections common.</b>", k: "key", why: "Routine antibiotics breed resistance.", sec: "glance" }
      ] },
      { type: "choose", tag: "First aid", multi: true, q: "First aid and airway — select all.", sec: "glance",
        teach: "Stop burning; cool running water 20 minutes (helps up to 3 hours after); remove jewellery; cling film; keep warm. Facial burns, singed nasal hair, soot, hoarse voice, stridor, enclosed-space fire: early airway assessment. No toothpaste, butter or ice.",
        options: [
          { t: "Cool running water for 20 minutes, even up to 3 hours after the burn", ok: true, why: "Cooling limits depth and pain.", ref: "burns-adult chapter" },
          { t: "Cover with cling film and keep the patient warm", ok: true, why: "Protects the wound and prevents hypothermia.", ref: "burns-adult chapter" },
          { t: "Early airway assessment for facial burns, soot, hoarse voice or enclosed-space fire", ok: true, why: "Airway swelling can close the airway quickly.", ref: "burns-adult chapter" },
          { t: "Toothpaste, butter or ice", ok: false, harm: 15, pit: "harmful", why: "Causes infection and deeper burns." }
        ] },
      { type: "choose", tag: "Size", q: "How is %TBSA counted?", sec: "glance",
        teach: "Rule of nines or palm (1%); count only partial and full thickness — not simple redness.",
        options: [
          { t: "Rule of nines or the patient's palm (1%), counting only partial- and full-thickness burns", ok: true, why: "Including redness overestimates size and fluid.", ref: "burns-adult chapter" },
          { t: "Include red skin", ok: false, harm: 15, pit: "fluid", why: "Counting red skin gives too much fluid." },
          { t: "Estimate by eye without a chart", ok: false, harm: 10, pit: "fluid", why: "Inaccurate sizing leads to wrong fluids." },
          { t: "Count only full-thickness areas", ok: false, harm: 15, pit: "fluid", why: "Partial thickness counts too." }
        ] },
      { type: "choose", tag: "Parkland", q: "70 kg, 30% TBSA, burned 3 hours ago. Fluid plan?", sec: "glance",
        teach: "Parkland (STG): 4 mL × kg × %TBSA Ringer's lactate — 4 × 70 × 30 = 8,400 mL; half (4,200 mL) in the first 8 h from the burn. He is 3 h in, so 4,200 mL over the next 5 h, then 4,200 mL over 16 h. Titrate to urine 0.5 mL/kg/h (35 mL/h).",
        options: [
          { t: "8,400 mL Ringer's lactate in 24 h: 4,200 mL over the 5 hours left of the first 8, then 4,200 mL over 16 hours, titrated to urine 35 mL/h", ok: true, why: "The clock starts at the burn; urine output guides titration.", ref: "STG §1.9; burns-adult chapter" },
          { t: "4,200 mL over 8 hours from arrival", ok: false, harm: 20, pit: "fluid", why: "Starting from arrival loses 3 hours — he becomes oliguric." },
          { t: "84,000 mL in 24 hours", ok: false, harm: 25, pit: "fluid", why: "That is a tenfold error on 8,400 mL." },
          { t: "Fixed 2 litres and see", ok: false, harm: 20, pit: "fluid", why: "Burn shock needs weight- and size-based fluids." }
        ] },
      { type: "choose", tag: "Special", q: "Electrical burn with small skin wounds?", sec: "scenarios",
        teach: "Electrical burn with small skin wounds: ECG, CK, urine; admit — deep muscle injury. Refer: over 15% TBSA, full thickness, face/hands/feet/genitals/joints, circumferential, inhalation, electrical, chemical. Long transfer: start fluids, catheter, analgesia, keep warm, document times.",
        options: [
          { t: "ECG, CK and urine, admit and consider referral", ok: true, why: "Small skin wounds hide deep muscle injury.", ref: "burns-adult chapter" },
          { t: "Dress the wounds and discharge", ok: false, harm: 20, why: "This was the error in the audit." },
          { t: "Treat by skin size alone", ok: false, harm: 15, why: "Skin size underestimates electrical injury." },
          { t: "No ECG needed", ok: false, harm: 15, why: "Electrical injury can cause arrhythmias." }
        ] },
      { type: "choose", tag: "Antibiotics", q: "Antibiotic policy for burns?", sec: "glance",
        teach: "STG lists one antibiotic 'by availability'; WHO and ISBI do not recommend routine systemic antibiotics — treat infection when it appears. Tetanus prophylaxis; silver sulfadiazine. Morphine IV titrated; paracetamol.",
        options: [
          { t: "No routine systemic antibiotics — treat infection when it appears; tetanus prophylaxis and topical care", ok: true, why: "Routine antibiotics breed resistance without preventing infection.", ref: "WHO; ISBI; burns-adult chapter" },
          { t: "Antibiotics for every burn from admission", ok: false, harm: 15, pit: "harmful", why: "Routine antibiotics breed resistance." },
          { t: "No tetanus prophylaxis", ok: false, harm: 15, why: "Burns are tetanus-prone wounds." },
          { t: "IM analgesia only when asked", ok: false, harm: 10, why: "Titrated IV morphine controls burn pain." }
        ] }
    ],
    debrief: `<ul><li>Cool running water <b>20 min</b> (helps up to 3 h); cling film; warm; airway check for face/soot/hoarse/enclosed space.</li>
      <li>Size: rule of nines/palm, <b>partial + full thickness only</b>.</li>
      <li>Parkland <b>4 × kg × %TBSA</b> RL (70 kg × 30% = 8,400 mL), half in 8 h <b>from the burn</b>; urine 0.5 mL/kg/h.</li>
      <li>Electrical: ECG, CK, urine, admit. <b>No routine antibiotics</b>; tetanus.</li></ul>`
  });

  /* ===================== 3. Post-op pain ===================== */
  add({
    id: "hod-postop-pain-multimodal-regular-laxative-naloxone", chapter: "acute-postoperative-pain", chapterTitle: "Acute postoperative pain",
    title: "IM pethidine when asked", teaser: "Your surgical wards rely on IM pethidine or tramadol 'as needed'. Patients after laparotomy can't cough and develop chest infections, pain scores peak overnight, opioid patients get no laxatives, a woman given repeated morphine was found drowsy with RR 8, and an elderly hip fracture patient was given diclofenac.", specialty: "Surgery / Anaesthesia / Leadership", hue: 260, level: 3, diff: 5, band: 7,
    badge: "Regular, Not PRN", diagnosis: "Post-operative pain management failures",
    patient: "Surgical wards' analgesia", setting: "Regional referral hospital",
    vitals: { "PRN IM opioids": "routine", "Post-op chest infections": "rising", Laxatives: "rarely", "Opioid toxicity": "1" }, start: 55, target: 72,
    decay: { grace: 67, every: 5, drop: 4, why: "Poorly treated pain stops coughing and walking; unsafe opioid use causes harm." },
    objectives: [
      { t: "Multimodal and regular", stages: [3, 4] },
      { t: "Opioid safety", stages: [5, 6] },
      { t: "Special patients", stages: [7] }
    ],
    pitfalls: [
      { id: "prn", t: "PRN-only analgesia." },
      { id: "opioid", t: "Unsafe opioid use." }
    ],
    intro: "<p><b>PRN IM opioids</b>, uncoughing laparotomy patients and an opioid overdose on the ward.</p>",
    stages: [
      { type: "history", q: "Review.", hint: "Each step takes about 1 minute.", items: [
        { t: "Day 1 after laparotomy", a: "<b>Can't cough; IM pethidine given once overnight when asked; now chest infection.</b>", k: "key", min: 1, why: "Pain that stops coughing causes chest complications.", sec: "scenarios" },
        { t: "The drowsy woman", a: "<b>Repeated IV morphine; drowsy, RR 8; no monitoring chart.</b>", k: "key", min: 1, why: "Opioid toxicity needs naloxone and monitoring.", sec: "scenarios" }
      ] },
      { type: "exam", q: "Ward round.", hint: "Each step takes about 1 minute.", items: [
        { t: "Drug charts", a: "<b>No regular paracetamol; opioids PRN; no laxatives; diclofenac for an 85-year-old hip fracture.</b>", k: "key", min: 1, why: "Regular multimodal analgesia works better; NSAIDs are advised against after hip fracture.", sec: "pearls" }
      ] },
      { type: "tests", q: "Data.", items: [
        { t: "Pain scores", tier: 1, tat: 60, a: "<b>Peaks overnight; 60% moderate–severe pain on day 1.</b>", k: "key", why: "PRN regimens let pain peak.", sec: "pearls" }
      ] },
      { type: "choose", tag: "Multimodal", q: "Standard post-operative regimen?", sec: "glance",
        teach: "Multimodal: oral paracetamol before and after surgery, oral ibuprofen unless contraindicated, oral immediate-release opioid only for moderate–severe pain titrated to function (NICE). Oral first. Goal: cough and walk.",
        options: [
          { t: "Regular paracetamol and ibuprofen (unless contraindicated), with an oral opioid only for moderate–severe pain, aiming for coughing and walking", ok: true, why: "Scheduled multimodal analgesia beats PRN injections.", ref: "NICE; acute-postoperative-pain chapter" },
          { t: "IM pethidine as needed", ok: false, harm: 15, pit: "prn", why: "PRN regimens let pain peak." },
          { t: "Opioids for all pain levels as first line", ok: false, harm: 15, pit: "opioid", why: "Opioids only for moderate–severe pain." },
          { t: "Wait until the patient asks", ok: false, harm: 15, pit: "prn", why: "Pain peaks before help arrives." }
        ] },
      { type: "choose", tag: "Can't cough", q: "Day 1 after laparotomy and unable to cough?", sec: "scenarios",
        teach: "Multimodal + PCA/epidural if oral not possible.",
        options: [
          { t: "Multimodal analgesia plus PCA or epidural", ok: true, why: "Effective analgesia lets the patient cough and prevents chest infection.", ref: "NICE; acute-postoperative-pain chapter" },
          { t: "Another single IM dose", ok: false, harm: 15, pit: "prn", why: "PRN injections let pain peak again." },
          { t: "Antibiotics only", ok: false, harm: 15, why: "Treating infection without pain control won't help him cough." },
          { t: "Accept poor coughing after laparotomy", ok: false, harm: 15, why: "Chest complications follow." }
        ] },
      { type: "choose", tag: "Toxicity", q: "Drowsy with RR 8 on morphine.", sec: "scenarios",
        teach: "Drowsy, RR 8 on morphine: naloxone. Monitor sedation and RR with opioids.",
        options: [
          { t: "Stop the opioid, support breathing, give naloxone, and monitor sedation and respiratory rate", ok: true, why: "Opioid respiratory depression is reversible and dangerous.", ref: "acute-postoperative-pain chapter" },
          { t: "Let her sleep", ok: false, harm: 25, pit: "opioid", why: "Drowsiness with RR 8 is opioid toxicity." },
          { t: "Another morphine dose for pain", ok: false, harm: 25, pit: "opioid", why: "Worsens respiratory depression." },
          { t: "Flumazenil", ok: false, harm: 15, why: "Flumazenil reverses benzodiazepines, not opioids." }
        ] },
      { type: "choose", tag: "With opioids", multi: true, q: "Opioid prescribing rules — select all.", sec: "glance",
        teach: "Laxative with opioids. Oral route first. Sedation and RR monitoring. NEML: paracetamol, ibuprofen, diclofenac, tramadol, morphine, ketamine.",
        options: [
          { t: "Prescribe a laxative with every opioid", ok: true, why: "Opioids constipate almost everyone.", ref: "acute-postoperative-pain chapter" },
          { t: "Oral route first", ok: true, why: "Oral opioids are effective and simpler than injections.", ref: "NICE" },
          { t: "Monitor sedation and respiratory rate", ok: true, why: "Monitoring detects toxicity early.", ref: "acute-postoperative-pain chapter" },
          { t: "No laxative needed for short courses", ok: false, harm: 10, pit: "opioid", why: "Constipation starts early on opioids." }
        ] },
      { type: "choose", tag: "Hip fracture", q: "An 85-year-old after hip fracture surgery — which analgesic to avoid?", sec: "pearls",
        teach: "NSAID after hip fracture: NICE advises against — avoid.",
        options: [
          { t: "Avoid NSAIDs such as diclofenac; use regular paracetamol with careful opioid titration", ok: true, why: "NICE advises against NSAIDs after hip fracture.", ref: "NICE; acute-postoperative-pain chapter" },
          { t: "Diclofenac regularly", ok: false, harm: 20, why: "NICE advises against NSAIDs after hip fracture." },
          { t: "No analgesia — elderly patients feel less pain", ok: false, harm: 20, why: "Untreated pain causes delirium and immobility." },
          { t: "High-dose IM opioids PRN", ok: false, harm: 15, pit: "opioid", why: "Unsafe in elderly patients and lets pain peak." }
        ] }
    ],
    debrief: `<ul><li><b>Regular multimodal</b>: paracetamol + ibuprofen (unless contraindicated) + oral opioid only for moderate–severe pain.</li>
      <li>Can't cough after laparotomy → PCA/epidural.</li>
      <li>Drowsy, RR 8 → stop opioid, <b>naloxone</b>; laxative with every opioid; monitor sedation and RR.</li>
      <li>No NSAIDs after hip fracture.</li></ul>`
  });

  /* ===================== 4. Compartment syndrome ===================== */
  add({
    id: "hod-compartment-split-cast-heart-level-fasciotomy-6h", chapter: "compartment-adult", chapterTitle: "Compartment Syndrome",
    title: "More morphine for a tight cast", teaser: "A 19-year-old with a tibial fracture from a road crash complained all night of pain under his cast; he received three doses of morphine and the leg was elevated high on pillows. By morning his foot was pale and pulseless. He needed an amputation. A child with a supracondylar fracture had a similar near-miss.", specialty: "Orthopaedics / Leadership", hue: 210, level: 3, diff: 5, band: 7,
    badge: "Split the Cast to Skin", diagnosis: "Missed compartment syndrome",
    patient: "An orthopaedic ward's limb monitoring", setting: "Regional referral hospital",
    vitals: { Amputation: "1", "Near-miss child": "1", "Neurovascular charts": "rarely", "Morphine for cast pain": "routine" }, start: 55, target: 72,
    decay: { grace: 67, every: 5, drop: 4, why: "Muscle dies within hours once compartment pressure rises." },
    objectives: [
      { t: "Recognise early", stages: [3, 4] },
      { t: "Act", stages: [5, 6] },
      { t: "System fixes", stages: [7] }
    ],
    pitfalls: [
      { id: "late", t: "Waiting for late signs or giving more morphine." },
      { id: "elev", t: "Elevating high or delaying fasciotomy." }
    ],
    intro: "<p><b>An amputation</b> after a night of morphine for pain under a cast.</p>",
    stages: [
      { type: "history", q: "Review.", hint: "Each step takes about 1 minute.", items: [
        { t: "The night before", a: "<b>Pain out of proportion; worse when the toes were moved; three morphine doses; leg on three pillows.</b>", k: "key", min: 1, why: "Pain out of proportion and on passive stretch are early signs.", sec: "glance" },
        { t: "When was it recognised?", a: "<b>At 7 am when the foot was pale and pulseless.</b>", k: "key", min: 1, why: "Pallor, pulselessness and paralysis are too late.", sec: "glance" }
      ] },
      { type: "exam", q: "Check the ward.", hint: "Each step takes about 1 minute.", items: [
        { t: "Monitoring", a: "<b>No neurovascular charts; staff told to give analgesia for cast pain.</b>", k: "key", min: 1, why: "Escalation, not more morphine, is the response.", sec: "pearls" }
      ] },
      { type: "tests", q: "Data.", items: [
        { t: "Time from first complaint to fasciotomy", tier: 1, tat: 60, a: "<b>10 hours in the amputation case.</b>", k: "key", why: "Fasciotomy ideally within 6 h.", sec: "glance" }
      ] },
      { type: "choose", tag: "Early", q: "Early signs to teach?", sec: "glance",
        teach: "Early: pain out of proportion, pain on passive stretch. Late: pallor, pulselessness, paralysis — too late. Unconscious: measure pressures; high suspicion.",
        options: [
          { t: "Pain out of proportion and pain on passive stretch", ok: true, why: "These appear while muscle can still be saved.", ref: "compartment-adult chapter" },
          { t: "Wait for a pulseless foot", ok: false, harm: 25, pit: "late", why: "Pulselessness is too late." },
          { t: "Paralysis confirms it", ok: false, harm: 20, pit: "late", why: "Paralysis is a late sign." },
          { t: "A palpable pulse excludes it", ok: false, harm: 20, pit: "late", why: "Pulses remain until late." }
        ] },
      { type: "choose", tag: "Morphine", q: "A patient with a cast has escalating pain needing repeated morphine.", sec: "pearls",
        teach: "More morphine instead of opening the cast: muscle death. Split cast/dressings to skin first.",
        options: [
          { t: "Split the cast and dressings to skin and call the surgeon", ok: true, why: "Releasing external pressure is the first step.", ref: "compartment-adult chapter" },
          { t: "More morphine", ok: false, harm: 25, pit: "late", why: "This masked the problem and cost the leg." },
          { t: "Wait for the morning round", ok: false, harm: 25, pit: "late", why: "Muscle dies within hours." },
          { t: "Sedate so he sleeps", ok: false, harm: 25, pit: "late", why: "Sedation hides the key symptom, pain." }
        ] },
      { type: "choose", tag: "Position", q: "Limb position?", sec: "pearls",
        teach: "Elevating high reduces perfusion — limb at heart level.",
        options: [
          { t: "At heart level", ok: true, why: "High elevation reduces perfusion in compartment syndrome.", ref: "compartment-adult chapter" },
          { t: "High on three pillows", ok: false, harm: 15, pit: "elev", why: "High elevation reduces limb perfusion." },
          { t: "Hanging below the bed", ok: false, harm: 10, pit: "elev", why: "A dependent limb swells further." },
          { t: "Position does not matter", ok: false, harm: 10, pit: "elev", why: "Heart level preserves perfusion." }
        ] },
      { type: "choose", tag: "Fasciotomy", q: "Compartment syndrome is diagnosed at a district hospital 4 hours from referral.", sec: "glance",
        teach: "Fasciotomy ideally within 6 h. District hospitals with surgeons can perform fasciotomy; do not transfer an established compartment syndrome without decompression if delay is long. Snakebite: rarely true compartment syndrome — antivenom first.",
        options: [
          { t: "Fasciotomy at the district hospital without waiting for transfer", ok: true, why: "A long transfer would pass the 6-hour window.", ref: "compartment-adult chapter" },
          { t: "Transfer first without decompression", ok: false, harm: 20, pit: "elev", why: "A long undecompressed transfer loses the limb." },
          { t: "Observe 12 hours", ok: false, harm: 25, pit: "late", why: "Far beyond the 6-hour window." },
          { t: "Fasciotomy for every swollen snakebitten limb", ok: false, harm: 15, why: "Rarely true compartment syndrome — antivenom first." }
        ] },
      { type: "choose", tag: "System", multi: true, q: "System fixes — select all.", sec: "glance",
        teach: "Common settings: tibial fractures, supracondylar fractures in children, crush injuries, burns. Measure pressures in unconscious patients.",
        options: [
          { t: "Hourly neurovascular charts for tibial, supracondylar, crush and casted injuries", ok: true, why: "Regular checks catch early signs.", ref: "compartment-adult chapter" },
          { t: "An escalation rule: pain needing repeated opioids means split the cast and call the surgeon", ok: true, why: "Stops morphine masking the diagnosis.", ref: "compartment-adult chapter (pearls)" },
          { t: "Compartment pressure measurement for unconscious patients", ok: true, why: "Unconscious patients cannot report pain.", ref: "compartment-adult chapter" },
          { t: "Standing PRN morphine orders for cast pain", ok: false, harm: 20, pit: "late", why: "Masks compartment syndrome." }
        ] }
    ],
    debrief: `<ul><li>Early: <b>pain out of proportion, pain on passive stretch</b>; pallor/pulselessness/paralysis are too late.</li>
      <li><b>Split cast and dressings to skin</b> — not more morphine; limb at heart level.</li>
      <li><b>Fasciotomy within 6 h</b>; don't transfer established syndrome undecompressed if delay is long.</li>
      <li>Neurovascular charts; pressures in unconscious patients.</li></ul>`
  });

  /* ===================== 5. Bowel obstruction ===================== */
  add({
    id: "hod-bowel-obstruction-groins-72h-strangulation-k", chapter: "bowel-obstruction-adult", chapterTitle: "Bowel Obstruction — Adults",
    title: "Five days on drip and suck", teaser: "Your surgical deaths review: a 70-year-old with vomiting had a strangulated femoral hernia nobody looked for; a woman with adhesive obstruction stayed on drip-and-suck for 5 days and had gangrenous bowel at laparotomy; a patient with pulse 120 and fever was reassured by a normal white count; and two patients had prolonged ileus with potassium never checked.", specialty: "Surgery / Leadership", hue: 40, level: 3, diff: 5, band: 7,
    badge: "Always Look at the Groins", diagnosis: "Bowel obstruction management failures",
    patient: "A surgical department's obstruction care", setting: "Regional referral hospital",
    vitals: { "Missed hernia": "1", "Drip-and-suck 5 days": "1 gangrene", "Normal WCC reassurance": "1", "Potassium unchecked": "2" }, start: 55, target: 72,
    decay: { grace: 67, every: 5, drop: 4, why: "Strangulated bowel becomes gangrenous within 6 hours." },
    objectives: [
      { t: "Assess", stages: [3, 4] },
      { t: "Non-operative limits", stages: [5] },
      { t: "Operate on time", stages: [6, 7] }
    ],
    pitfalls: [
      { id: "groin", t: "Not examining the groins or trusting a normal WCC." },
      { id: "wait", t: "Waiting beyond 72 hours or ignoring strangulation." }
    ],
    intro: "<p><b>Obstruction deaths</b>: an unexamined groin, 5 days of drip-and-suck, a reassuring white count.</p>",
    stages: [
      { type: "history", q: "Review.", hint: "Each step takes about 1 minute.", items: [
        { t: "The 70-year-old", a: "<b>Vomiting and distension; abdomen examined but not the groins; tender irreducible femoral lump found at post-mortem.</b>", k: "key", min: 1, why: "Always examine the groins.", sec: "pearls" },
        { t: "The 5-day drip-and-suck", a: "<b>Previous caesarean; adhesive obstruction; reviewed once a day; no contrast study; gangrene at day 5.</b>", k: "key", min: 1, why: "Non-operative care up to 72 h with frequent review.", sec: "glance" }
      ] },
      { type: "exam", q: "Ward round.", hint: "Each step takes about 1 minute.", items: [
        { t: "Current obstructed patients", a: "<b>One without an NG tube vomiting; potassium not on the chart.</b>", k: "key", min: 1, why: "NG prevents aspiration; low potassium prolongs ileus.", sec: "pearls" }
      ] },
      { type: "tests", q: "Data.", items: [
        { t: "Time to laparotomy in strangulation", tier: 1, tat: 60, a: "<b>Median 14 hours from admission.</b>", k: "key", why: "Gangrene can develop within 6 h.", sec: "glance" }
      ] },
      { type: "choose", tag: "First steps", multi: true, q: "First steps — select all.", sec: "glance",
        teach: "Nil by mouth, IV saline or Ringer's, NG tube on free drainage, urinary catheter, electrolytes (potassium), surgeon now. Supine + erect AXR; CT if available.",
        options: [
          { t: "Nil by mouth, IV fluids, NG tube on free drainage and a catheter", ok: true, why: "Decompresses and resuscitates; prevents aspiration.", ref: "bowel-obstruction-adult chapter" },
          { t: "Electrolytes with potassium replaced", ok: true, why: "Low potassium prolongs ileus and causes arrhythmia.", ref: "bowel-obstruction-adult chapter" },
          { t: "Examine the groins in every patient", ok: true, why: "Obstructed hernias are missed otherwise.", ref: "bowel-obstruction-adult chapter" },
          { t: "No NG tube if vomiting is mild", ok: false, harm: 15, pit: "groin", why: "Without an NG tube, aspiration is a risk." }
        ] },
      { type: "choose", tag: "Strangulation", q: "Obstruction with fever, pulse 120 and normal WCC.", sec: "glance",
        teach: "Strangulation (~25% of SBO; gangrene within 6 h): constant pain, tenderness, fever, tachycardia, shock, acidosis. Normal WBC doesn't exclude it — serial examination, lactate, CT. Fever, pulse 120, lactate 4: antibiotics, resuscitate, laparotomy.",
        options: [
          { t: "Suspect strangulation: lactate, resuscitate, ceftriaxone + metronidazole and urgent laparotomy", ok: true, why: "A normal WBC does not exclude strangulation.", ref: "bowel-obstruction-adult chapter" },
          { t: "Normal WBC — continue drip and suck", ok: false, harm: 25, pit: "groin", why: "This reassurance was fatal." },
          { t: "Recheck tomorrow", ok: false, harm: 25, pit: "wait", why: "Strangulated bowel becomes gangrenous within 6 hours." },
          { t: "Laxatives", ok: false, harm: 20, why: "Dangerous in mechanical obstruction." }
        ] },
      { type: "choose", tag: "Adhesions", q: "Adhesive SBO without strangulation?", sec: "glance",
        teach: "Non-operative care up to 72 h; water-soluble contrast — in colon by 24 h predicts resolution (Bologna; radiology decides oral contrast — Gastrografin not on NEML, iohexol is). Review 6-hourly; operate if worsening or at 72 h.",
        options: [
          { t: "Drip and suck with 6-hourly review and a water-soluble contrast study; operate if worse or not resolved by 72 hours", ok: true, why: "Limits non-operative care to a safe window.", ref: "Bologna guidelines" },
          { t: "Drip and suck for as long as it takes", ok: false, harm: 25, pit: "wait", why: "This led to gangrene at day 5." },
          { t: "Review once a day", ok: false, harm: 15, pit: "wait", why: "Obstructed patients need 6-hourly review." },
          { t: "Operate on every adhesive obstruction at once", ok: false, harm: 10, why: "Many resolve non-operatively within 72 h." }
        ] },
      { type: "choose", tag: "Operate", q: "Indications for surgery?", sec: "glance",
        teach: "Operate: strangulation, peritonitis, hernia, complete obstruction without previous surgery, failure at 72 h.",
        options: [
          { t: "Strangulation, peritonitis, hernia, obstruction without previous surgery, or failure at 72 hours", ok: true, why: "These won't resolve without surgery.", ref: "bowel-obstruction-adult chapter" },
          { t: "Only after 7 days", ok: false, harm: 20, pit: "wait", why: "Waiting 7 days risks gangrene and death." },
          { t: "Only if the patient insists", ok: false, harm: 15, why: "Clinical indications decide." },
          { t: "Never in patients with previous surgery", ok: false, harm: 15, pit: "wait", why: "Failure at 72 h still needs surgery." }
        ] },
      { type: "choose", tag: "Bhutan", q: "Massive distension with a coffee-bean X-ray in an elderly man?", sec: "scenarios",
        teach: "Sigmoid volvulus (older men): decompress if no gangrene; plan resection. Ascaris in children.",
        options: [
          { t: "Sigmoid volvulus: decompress if no gangrene, then plan resection", ok: true, why: "Decompression relieves; resection prevents recurrence.", ref: "bowel-obstruction-adult chapter" },
          { t: "Laxatives and enema at home", ok: false, harm: 20, why: "Volvulus needs decompression in hospital." },
          { t: "Ignore — it's constipation", ok: false, harm: 20, why: "Risks gangrene and perforation." },
          { t: "Decompress and never plan resection", ok: false, harm: 10, why: "Sigmoid volvulus recurs without resection." }
        ] }
    ],
    debrief: `<ul><li>NBM, IV fluids, <b>NG on free drainage</b>, catheter, <b>potassium</b>, surgeon now; <b>always examine the groins</b>.</li>
      <li>Strangulation: fever, tachycardia, constant pain, acidosis — <b>normal WBC excludes nothing</b>; lactate, CT, laparotomy.</li>
      <li>Adhesive SBO: drip-and-suck ≤<b>72 h</b>, review 6-hourly, contrast study.</li>
      <li>Sigmoid volvulus: decompress, plan resection.</li></ul>`
  });
})();
