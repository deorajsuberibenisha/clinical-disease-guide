/* Clinical Quest cases, set 29 (17 Dec 2026): Grade-1 BHU cases (band 2, diff 2) —
   the problems a health assistant or BHU doctor sees most and must not get wrong:
   dog bite, UTI in pregnancy, sickle cut with tendon injury, toddler iron-deficiency anaemia,
   iron–folic acid tablet poisoning.
   Every finding, threshold and dose is taken from the named chapter (js/pages/<chapter>.js) and its references. */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;

  /* ===================== 1. Dog bite at the BHU ===================== */
  add({
    id: "dogbite-bhu-hand", chapter: "animal-bite-wounds", chapterTitle: "Animal and human bite wounds",
    title: "Bitten by a stray dog", teaser: "A boy reached out to a street dog and was bitten on the hand. Wash, don't stitch, and think rabies and tetanus.", specialty: "Primary care", hue: 30, level: 2, diff: 2, band: 2,
    badge: "Fifteen Minutes of Soap", diagnosis: "Category III dog bite to the hand",
    patient: "Boy, 9 years, 26 kg", setting: "Grade 1 BHU, Samtse",
    vitals: { Temp: "36.8 °C", Pulse: "98" }, start: 55, target: 20,
    objectives: [
      { t: "Wash the wound correctly", stages: [3] },
      { t: "Decide closure and antibiotics", stages: [4, 5] },
      { t: "Give rabies and tetanus protection by category", stages: [6, 7] }
    ],
    pitfalls: [
      { id: "suture-hand", t: "Suturing a hand bite." },
      { id: "no-pep", t: "Missing rabies PEP or immunoglobulin." },
      { id: "no-wash", t: "Skipping thorough washing." },
      { id: "dose-error", t: "Dose errors." }
    ],
    intro: "<p>A 9-year-old (26 kg) was <b>bitten on the back of the hand by a stray dog</b> 1 hour ago. The wound is bleeding a little.</p>",
    stages: [
      { type: "history", q: "Ask.", items: [
        { t: "Owned or stray, provoked, can it be watched?", a: "<b>Stray; ran away.</b>", k: "key", why: "Unknown dog — rabies risk cannot be excluded.", sec: "presentation" },
        { t: "Rabies vaccine before? Tetanus vaccines?", a: "<b>No rabies vaccine; tetanus up to date (school booster).</b>", k: "key", why: "Decides PEP and tetanus.", sec: "presentation" },
        { t: "Time since bite", a: "1 hour.", k: "ok", why: "Early washing and PEP work best.", sec: "manage" },
        { t: "Illnesses (immune problems)?", a: "None.", k: "ok", why: "High-risk hosts need antibiotics.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine.", items: [
        { t: "Wound", a: "<b>Two punctures and a 1 cm tear through the skin, bleeding.</b>", k: "key", why: "Skin broken → category III.", sec: "ddx" },
        { t: "Tendons, nerves, circulation (fist position)", a: "All fingers move fully; sensation normal.", k: "key", why: "Check deep structures; examine in the bitten position.", sec: "presentation" },
        { t: "Signs of infection", a: "None yet.", k: "ok", why: "Fresh wound.", sec: "presentation" }
      ] },
      { type: "tests", q: "Any tests?", items: [
        { t: "Check vaccination records (rabies, tetanus)", tier: 1, tat: 2, a: "<b>School card: tetanus booster 2 years ago; no rabies vaccine ever.</b>", k: "key", why: "Records decide PEP and tetanus.", sec: "manage" },
        { t: "Wound swab now", tier: 1, tat: 10, a: "Not helpful.", k: "low", why: "Culture only infected wounds, not fresh ones." },
        { t: "X-ray if deep or tooth fragment suspected", tier: 2, tat: 60, a: "Not needed; superficial.", k: "low", why: "Only for deep hand bites." }
      ] },
      { type: "choose", tag: "Wash", q: "What is the single most important first step?", sec: "manage",
        teach: "Wash every bite with soap and running water for 15 minutes — the most effective way to prevent infection and rabies; then irrigate and debride.",
        options: [
          { t: "Wash with soap and running water for 15 minutes", ok: true, why: "Washing removes virus and bacteria from the wound.", ref: "WHO 2018; Merck 2025" },
          { t: "Apply chilli or turmeric paste", ok: false, harm: 15, pit: "no-wash", why: "Traditional pastes contaminate the wound." },
          { t: "A quick wipe with spirit", ok: false, harm: 10, pit: "no-wash", why: "A thorough 15-minute wash is needed." },
          { t: "Bandage tightly without washing", ok: false, harm: 15, pit: "no-wash", why: "Traps virus and bacteria." }
        ] },
      { type: "choose", tag: "Close?", q: "Should you suture the hand wound?", sec: "manage",
        teach: "Leave open: human bites, punctures, hand/foot/genital wounds, deep or inflamed wounds; facial dog bites can be closed. Hand: splint in function, elevate, review in 24 h.",
        options: [
          { t: "No — leave the hand bite open, elevate, review in 24 hours", ok: true, why: "Closed hand bites trap bacteria and get infected.", ref: "Merck 2025; Bhutan STG §13.3" },
          { t: "Suture neatly for a good scar", ok: false, harm: 15, pit: "suture-hand", why: "Hand punctures must stay open." },
          { t: "Glue the wound", ok: false, harm: 10, pit: "suture-hand", why: "Closing a hand bite traps infection." },
          { t: "Cauterise it", ok: false, harm: 15, why: "Burns tissue; not recommended." }
        ] },
      { type: "choose", tag: "Antibiotic", q: "Antibiotic for this hand bite? He weighs 26 kg.", sec: "drugs",
        teach: "Prophylaxis: co-amoxiclav 3 days for hand, cat, monkey, human, deep/crush bites and high-risk hosts. Children: 25 mg/kg (amoxicillin component) twice daily → 26 kg ≈ 650 mg twice daily (use nearest tablet/suspension dose).",
        options: [
          { t: "Co-amoxiclav for 3 days, about 25 mg/kg twice daily", ok: true, why: "Hand bites carry high infection risk.", ref: "Merck 2025" },
          { t: "No antibiotic for a hand bite", ok: false, harm: 10, why: "Hand bites need prophylaxis." },
          { t: "Co-amoxiclav 250 mg/kg twice daily", ok: false, harm: 25, pit: "dose-error", why: "Tenfold error — recheck the per-kg dose." },
          { t: "Ciprofloxacin alone", ok: false, harm: 5, why: "Misses Pasteurella and anaerobes; not for children." }
        ] },
      { type: "choose", tag: "Rabies", q: "Skin broken by a stray dog's bite. What rabies protection?", sec: "ddx",
        teach: "WHO categories: I touching/licks on intact skin — none; II nibbling, minor scratch without bleeding — vaccine; III bite/scratch breaking skin, licks on broken skin or mucosa, bat contact — vaccine + rabies immunoglobulin infiltrated into and around the wound.",
        options: [
          { t: "Category III: rabies vaccine (national intradermal schedule) plus rabies immunoglobulin into and around the wound", ok: true, why: "Immunoglobulin protects until the vaccine works.", ref: "WHO 2018; Bhutan rabies guideline" },
          { t: "Vaccine only (category II)", ok: false, harm: 20, pit: "no-pep", why: "Skin was broken with bleeding: category III." },
          { t: "Nothing — dogs here are healthy", ok: false, harm: 30, pit: "no-pep", why: "Rabies is endemic in southern dzongkhags and fatal." },
          { t: "Wait to see if the dog gets sick", ok: false, harm: 25, pit: "no-pep", why: "The dog ran away; start PEP now." }
        ] },
      { type: "choose", tag: "Tetanus", q: "His tetanus vaccines are up to date with a recent booster. What tetanus care?", sec: "manage",
        teach: "Tetanus: check every time. Td 0.5 mL IM as indicated by vaccination history; tetanus immunoglobulin 250 IU for dirty wounds in unvaccinated people.",
        options: [
          { t: "No extra tetanus vaccine needed now (recent booster); document it", ok: true, why: "Recently boosted children are protected.", ref: "Chapter; tetanus calculator" },
          { t: "Tetanus immunoglobulin for everyone", ok: false, harm: 5, why: "Only for unvaccinated people with dirty wounds." },
          { t: "Never think about tetanus in bites", ok: false, harm: 10, why: "Check tetanus every time." },
          { t: "Td 5 mL IM", ok: false, harm: 20, pit: "dose-error", why: "Tenfold: the dose is 0.5 mL." }
        ] },
      { type: "choose", tag: "Why?", q: "Why do hand and puncture bites become infected so easily?", sec: "patho",
        teach: "Teeth inoculate oral flora and crush tissue; small puncture holes seal, trapping bacteria in joints or tendon sheaths → cellulitis, tenosynovitis, septic arthritis.",
        options: [
          { t: "The small hole seals over and traps mouth bacteria deep in tendon sheaths and joints", ok: true, why: "Explains leaving them open and giving prophylaxis.", ref: "Merck 2025" },
          { t: "Dog saliva is sterile", ok: false, why: "It contains Pasteurella, staphylococci and anaerobes." },
          { t: "Hands have no blood supply", ok: false, why: "Trapped bacteria are the problem." },
          { t: "Only rabies causes infection", ok: false, why: "Bacterial infection is separate." }
        ] },
      { type: "choose", tag: "Return", q: "Two days later the hand is red, swollen and painful to move. What now?", sec: "manage",
        teach: "Infected: co-amoxiclav 5–7 days; severe/hand/human → admit, IV cover (ampicillin-sulbactam type or ceftriaxone + metronidazole), surgical review. Admit for loss of function or deep structure involvement.",
        options: [
          { t: "Refer to the district hospital for admission, IV antibiotics and surgical review", ok: true, why: "Infected hand bites can destroy tendons and joints.", ref: "Merck 2025" },
          { t: "Continue the same tablets and review in a week", ok: false, harm: 20, why: "Hand infection needs admission now." },
          { t: "Stop the rabies vaccine", ok: false, harm: 25, pit: "no-pep", why: "Infection is no reason to stop PEP; finish it." },
          { t: "Steroid cream", ok: false, harm: 15, why: "Does not treat infection." }
        ] }
    ],
    debrief: `<ul><li><b>Wash</b> 15 minutes with soap and running water — the best rabies and infection prevention.</li>
      <li><b>Leave open:</b> hand, puncture, human bites; facial dog bites can be closed.</li>
      <li><b>Co-amoxiclav 3 days</b> for hand, cat, monkey, human, deep bites.</li>
      <li><b>Rabies:</b> category II → vaccine; III → vaccine + immunoglobulin into the wound.</li>
      <li><b>Tetanus every time.</b> Infected hand bite → refer for IV antibiotics.</li></ul>`
  });

  /* ===================== 2. UTI in pregnancy at the BHU ===================== */
  add({
    id: "uti-preg-bhu", chapter: "uti-preg", chapterTitle: "Urinary Tract Infection in Pregnancy",
    title: "Burning at twenty weeks", teaser: "A first pregnancy, two days of burning and frequency at the BHU. Treat the bladder now — and know when the kidney means refer.", specialty: "Obstetrics", hue: 50, level: 2, diff: 2, band: 2,
    badge: "Culture Then Treat", diagnosis: "Acute cystitis in pregnancy; later pyelonephritis",
    patient: "Woman, 24 years, 20 weeks pregnant", setting: "Grade 1 BHU",
    vitals: { Temp: "36.9 °C", Pulse: "84", BP: "108/70" }, start: 55, target: 20,
    objectives: [
      { t: "Diagnose cystitis and send a culture", stages: [3] },
      { t: "Choose a pregnancy-safe antibiotic", stages: [4, 5] },
      { t: "Recognise pyelonephritis and refer", stages: [7, 8] }
    ],
    pitfalls: [
      { id: "unsafe-drug", t: "Quinolones, tetracyclines or co-trimoxazole in pregnancy." },
      { id: "no-culture", t: "Not sending a culture." },
      { id: "miss-pyelo", t: "Treating pyelonephritis at the BHU with tablets." },
      { id: "dose-error", t: "Dose errors." }
    ],
    intro: "<p>A 24-year-old, <b>20 weeks pregnant</b> with her first baby, has had <b>2 days of burning and frequency</b>.</p>",
    stages: [
      { type: "history", q: "Ask.", items: [
        { t: "Fever, loin pain, vomiting?", a: "<b>None.</b>", k: "key", why: "Separates cystitis from pyelonephritis.", sec: "presentation" },
        { t: "Tightenings, bleeding, fetal movements?", a: "Baby moving; no tightenings.", k: "key", why: "UTI can trigger preterm labour.", sec: "ddx" },
        { t: "Discharge or itch?", a: "No.", k: "ok", why: "Vaginitis mimic.", sec: "ddx" },
        { t: "Allergies", a: "None.", k: "ok", why: "Drug choice.", sec: "manage" }
      ] },
      { type: "exam", q: "Examine.", items: [
        { t: "Temperature, pulse, BP", a: "Normal.", k: "key", why: "No sepsis.", sec: "presentation" },
        { t: "Loin and suprapubic tenderness", a: "<b>Mild suprapubic tenderness; no loin tenderness.</b>", k: "key", why: "Lower tract infection.", sec: "presentation" },
        { t: "Fundal height, fetal heart", a: "20 cm; FHR 148.", k: "ok", why: "Fetal wellbeing.", sec: "presentation" }
      ] },
      { type: "tests", q: "Choose tests.", items: [
        { t: "Urine dipstick", tier: 1, tat: 2, a: "<b>Nitrite positive, leucocytes 2+.</b>", k: "key", why: "Nitrite positive is specific.", sec: "invest" },
        { t: "Midstream urine to the district lab for culture (before first dose)", tier: 2, tat: 2880, a: "<b>E. coli, sensitive to nitrofurantoin and cefalexin, resistant to amoxicillin (later).</b>", k: "key", why: "Culture before the first dose.", sec: "invest" },
        { t: "Wait for culture before treating", tier: 2, tat: 2880, a: "Symptoms worsen.", k: "harm", why: "Treat at once in pregnancy.", sec: "manage" }
      ] },
      { type: "choose", tag: "Diagnose", q: "Burning, frequency, nitrite positive, no fever or loin pain. What and when to treat?", sec: "overview",
        teach: "Cystitis in pregnancy: MSU culture, then start treatment the same day — do not wait for the result; no back-up prescriptions in pregnancy.",
        options: [
          { t: "Cystitis: send MSU culture and start antibiotics today", ok: true, why: "Untreated it can ascend to the kidney.", ref: "NICE NG109" },
          { t: "Wait for the culture result", ok: false, harm: 15, pit: "no-culture", why: "Treat at once in pregnancy." },
          { t: "Give antibiotics without sending a culture", ok: false, harm: 10, pit: "no-culture", why: "Culture guides the switch if resistant." },
          { t: "Increased frequency is normal in pregnancy; no treatment", ok: false, harm: 15, why: "Burning with nitrite is infection." }
        ] },
      { type: "choose", tag: "Antibiotic", q: "Which antibiotic?", sec: "manage", heal: 10,
        teach: "First choice: nitrofurantoin 100 mg MR twice daily for 7 days (avoid from about 36 weeks or in labour). Second: cefalexin 500 mg twice daily 7 days; amoxicillin only if sensitive.",
        options: [
          { t: "Nitrofurantoin 100 mg twice daily for 7 days", ok: true, why: "Safe at 20 weeks and effective for E. coli.", ref: "NICE NG109" },
          { t: "Ciprofloxacin", ok: false, harm: 20, pit: "unsafe-drug", why: "Quinolones are avoided in pregnancy." },
          { t: "Doxycycline", ok: false, harm: 20, pit: "unsafe-drug", why: "Tetracyclines harm fetal teeth and bone." },
          { t: "Nitrofurantoin 1,000 mg twice daily", ok: false, harm: 25, pit: "dose-error", why: "Tenfold: the dose is 100 mg." }
        ] },
      { type: "choose", tag: "Never", q: "Which antibiotics are avoided in pregnancy?", sec: "glance",
        teach: "Never in pregnancy: ciprofloxacin and other quinolones, tetracyclines; co-trimoxazole in the first trimester and near term. Nitrofurantoin not from about 36 weeks or in labour.",
        options: [
          { t: "Quinolones, tetracyclines, and co-trimoxazole in the first trimester and near term", ok: true, why: "Each carries fetal harm risks.", ref: "NICE NG109" },
          { t: "Cefalexin", ok: false, why: "Cefalexin is a safe second choice." },
          { t: "Nitrofurantoin at 20 weeks", ok: false, why: "Safe until about 36 weeks." },
          { t: "Paracetamol", ok: false, why: "Paracetamol is safe for pain and fever." }
        ] },
      { type: "choose", tag: "Why?", q: "Why does pregnancy make kidney infection more likely?", sec: "patho",
        teach: "Progesterone relaxes ureteric muscle; the growing uterus presses on the ureters (right more than left) → physiological hydronephrosis, urine stagnates, bowel bacteria climb.",
        options: [
          { t: "Relaxed, compressed ureters let urine stagnate so bacteria climb to the kidney", ok: true, why: "Why we treat even asymptomatic bacteriuria in pregnancy.", ref: "IDSA 2019" },
          { t: "Pregnancy weakens the immune system only", ok: false, why: "Ureteric dilation is the main reason." },
          { t: "Babies cause infection", ok: false, why: "Urine stasis, not the baby, causes it." },
          { t: "Drinking more water", ok: false, why: "Drinking fluids helps, not harms." }
        ] },
      { type: "choose", tag: "Pyelonephritis", scene: "<p><b>At 30 weeks</b> she returns with fever 39 °C, right loin pain and vomiting; pulse 112.</p>", vitals: { Temp: "39.0 °C", Pulse: "112" }, q: "What now at the BHU?", sec: "manage",
        teach: "Refer from BHU at once: fever with loin pain or vomiting, sepsis signs (pulse over 100, systolic under 90, RR 22+, confusion), contractions or bleeding, or no better after 48 h of oral treatment. Hospital: cultures, IV ceftriaxone 1–2 g daily, fluids with care, paracetamol, monitor contractions.",
        options: [
          { t: "Pyelonephritis: paracetamol, start IV fluids, refer urgently to the district hospital for IV ceftriaxone", ok: true, why: "Risk of sepsis and preterm labour.", ref: "NICE NG111; chapter BHU referral rules" },
          { t: "Oral nitrofurantoin at home", ok: false, harm: 25, pit: "miss-pyelo", why: "Nitrofurantoin does not reach the kidney; she needs IV treatment." },
          { t: "Ciprofloxacin tablets", ok: false, harm: 25, pit: "unsafe-drug", why: "Unsafe in pregnancy and wrong setting." },
          { t: "Review tomorrow", ok: false, harm: 25, pit: "miss-pyelo", why: "Sepsis can develop within hours." }
        ] },
      { type: "choose", tag: "Warning", q: "In hospital, what complication do you watch for?", sec: "manage",
        teach: "Monitor contractions and fetal heart (preterm labour); watch IV fluids — pregnant women with pyelonephritis are prone to pulmonary oedema. Review by 48 h; step down to oral cefalexin to complete 7–10 days. Test of cure culture after treatment.",
        options: [
          { t: "Preterm contractions and fluid overload; repeat culture after treatment", ok: true, why: "Both are common in pregnant pyelonephritis.", ref: "NICE NG111" },
          { t: "Nothing; it is just an infection", ok: false, harm: 15, why: "Preterm labour and sepsis risks." },
          { t: "Give 5 litres of fluid quickly", ok: false, harm: 20, why: "Prone to pulmonary oedema." },
          { t: "Stop antibiotics once fever settles on day 1", ok: false, harm: 15, why: "Complete 7–10 days in total." }
        ] }
    ],
    debrief: `<ul><li><b>Cystitis in pregnancy:</b> MSU culture first, then treat the same day.</li>
      <li><b>Nitrofurantoin 100 mg MR BD × 7 days</b> (not from ~36 weeks); cefalexin second; amoxicillin only if sensitive.</li>
      <li><b>Never:</b> quinolones, tetracyclines; co-trimoxazole in 1st trimester and near term.</li>
      <li><b>Refer from BHU:</b> fever with loin pain or vomiting, sepsis signs, contractions, no response in 48 h.</li>
      <li><b>Hospital:</b> IV ceftriaxone, careful fluids, watch for preterm labour; test of cure.</li></ul>`
  });

  /* ===================== 3. Sickle cut with tendon injury ===================== */
  add({
    id: "wound-sickle-tendon", chapter: "wounds", chapterTitle: "Wounds, lacerations and bites",
    title: "Cut while cutting grass", teaser: "A clean 3 cm sickle cut on the back of the hand. Easy to stitch — but can he straighten his finger?", specialty: "Surgery", hue: 25, level: 2, diff: 2, band: 2,
    badge: "Test Every Tendon", diagnosis: "Hand laceration with extensor tendon injury",
    patient: "Man, 19 years", setting: "Grade 1 BHU, Samtse",
    vitals: { Pulse: "88", BP: "124/78" }, start: 55, target: 25,
    objectives: [
      { t: "Stop bleeding and examine beyond the wound", stages: [3, 4] },
      { t: "Clean, protect and decide closure", stages: [5, 6] },
      { t: "Refer the tendon injury correctly", stages: [7] }
    ],
    pitfalls: [
      { id: "miss-tendon", t: "Closing a wound without testing tendons." },
      { id: "tourniquet", t: "Tourniquet for minor bleeding." },
      { id: "no-tetanus", t: "Forgetting tetanus." },
      { id: "dose-error", t: "Dose errors." }
    ],
    intro: "<p>A 19-year-old cut the <b>back of his hand with a sickle</b> while cutting grass 2 hours ago. The 3 cm wound looks clean.</p>",
    stages: [
      { type: "history", q: "Ask.", items: [
        { t: "How, when, with what?", a: "<b>Sickle, 2 hours ago, in a field.</b>", k: "key", why: "Soil contamination raises tetanus risk.", sec: "presentation" },
        { t: "Tetanus vaccination", a: "<b>Last dose at school 10 years ago.</b>", k: "key", why: "Decides tetanus booster.", sec: "staging" },
        { t: "Numbness or weakness of fingers?", a: "Can't straighten the ring finger.", k: "key", why: "Loss of movement signals tendon injury.", sec: "ddx" },
        { t: "Diabetes, immune problems?", a: "None.", k: "ok", why: "Healing and infection risk.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine beyond the wound.", items: [
        { t: "Bleeding", a: "Oozing; stops with pressure.", k: "key", why: "Direct pressure and elevation.", sec: "manage" },
        { t: "Active extension of each finger against resistance", a: "<b>Ring finger droops; cannot extend against resistance.</b>", k: "key", why: "Extensor tendon division.", sec: "ddx" },
        { t: "Sensation and capillary refill", a: "Normal.", k: "key", why: "No nerve or vessel injury.", sec: "presentation" },
        { t: "Bone visible, joint involvement", a: "None.", k: "ok", why: "Open fracture or joint.", sec: "ddx" }
      ] },
      { type: "tests", q: "Tests?", items: [
        { t: "X-ray of the hand if available", tier: 2, tat: 60, a: "No fracture, no foreign body.", k: "ok", why: "Fracture or radio-opaque foreign body.", sec: "invest" },
        { t: "Check the tetanus record", tier: 1, tat: 2, a: "<b>Last tetanus dose 10 years ago.</b>", k: "key", why: "Decides the booster.", sec: "staging" },
        { t: "Wound swab", tier: 1, tat: 10, a: "Not useful.", k: "low", why: "Swab only infected wounds." }
      ] },
      { type: "choose", tag: "Bleeding", q: "How do you control the bleeding?", sec: "manage",
        teach: "Bleeding: direct pressure and elevation; tourniquet only for life-threatening limb bleeding.",
        options: [
          { t: "Direct pressure and elevation", ok: true, why: "Stops most bleeding from hand wounds.", ref: "Bhutan STG §13.3" },
          { t: "Tourniquet on the arm", ok: false, harm: 15, pit: "tourniquet", why: "Only for life-threatening bleeding." },
          { t: "Clamp blindly in the wound", ok: false, harm: 20, why: "Damages nerves and tendons." },
          { t: "Pack with soil to stop bleeding", ok: false, harm: 20, why: "Soil contaminates the wound (tetanus)." }
        ] },
      { type: "choose", tag: "Look deeper", q: "The wound looks clean. What must you check before closing?", sec: "ddx",
        teach: "Examine beyond the wound: pulses and capillary refill, sensation, active movement of each tendon against resistance; explore under good light and anaesthesia. Loss of movement, bleeding or numbness signal deeper injury.",
        options: [
          { t: "Each tendon against resistance, sensation and circulation beyond the wound", ok: true, why: "Missed tendon injuries cause permanent disability.", ref: "Bhutan STG §13.3" },
          { t: "Nothing — clean wounds can be closed straight away", ok: false, harm: 20, pit: "miss-tendon", why: "He can't straighten a finger." },
          { t: "Only the skin edges", ok: false, harm: 15, pit: "miss-tendon", why: "Deep structures must be tested." },
          { t: "Only pain level", ok: false, harm: 15, pit: "miss-tendon", why: "Tendon function, not pain, decides." }
        ] },
      { type: "choose", tag: "Clean", q: "How do you clean it?", sec: "manage",
        teach: "Irrigate thoroughly with clean tap water or saline under some pressure; remove dirt and dead tissue. Lidocaine 1–2% infiltration within the weight-based maximum.",
        options: [
          { t: "Irrigate generously with clean tap water or saline under lidocaine", ok: true, why: "Tap water is as good as saline for wound cleaning.", ref: "Cochrane 2022; chapter" },
          { t: "Pour iodine in and close", ok: false, harm: 10, why: "Irrigation volume matters more than antiseptic." },
          { t: "Dry gauze wipe only", ok: false, harm: 10, why: "Leaves dirt and bacteria." },
          { t: "Lidocaine 200 mL", ok: false, harm: 25, pit: "dose-error", why: "Tenfold over the safe maximum." }
        ] },
      { type: "choose", tag: "Tetanus", q: "Last tetanus 10 years ago; sickle cut in a field. What?", sec: "staging",
        teach: "Tetanus: TT (Td) 0.5 mL IM as indicated; tetanus immunoglobulin for dirty wounds in unvaccinated people.",
        options: [
          { t: "Td 0.5 mL IM booster", ok: true, why: "10 years since the last dose with a soil-contaminated wound.", ref: "Bhutan STG; tetanus calculator" },
          { t: "No tetanus — the wound looks clean", ok: false, harm: 15, pit: "no-tetanus", why: "Field injury; booster due." },
          { t: "Td 5 mL IM", ok: false, harm: 20, pit: "dose-error", why: "Tenfold: the dose is 0.5 mL." },
          { t: "Antibiotics instead of tetanus vaccine", ok: false, harm: 15, pit: "no-tetanus", why: "Antibiotics don't replace the booster." }
        ] },
      { type: "choose", tag: "Tendon", q: "Extensor tendon cut. What now at the BHU?", sec: "manage",
        teach: "Tendon injury: irrigate, cover, splint, tetanus, antibiotics (co-amoxiclav for deep contaminated hand wounds), and refer for tendon repair. STG: do not suture; refer tendon and nerve injuries.",
        options: [
          { t: "Cover, splint the finger in extension, co-amoxiclav, refer for tendon repair", ok: true, why: "Early specialist repair restores function.", ref: "Bhutan STG §13.3" },
          { t: "Suture the skin and send home", ok: false, harm: 20, pit: "miss-tendon", why: "The tendon stays cut; permanent droop." },
          { t: "Physiotherapy only", ok: false, harm: 15, pit: "miss-tendon", why: "Divided tendons need repair." },
          { t: "Review in a month", ok: false, harm: 15, pit: "miss-tendon", why: "Delay makes repair harder." }
        ] },
      { type: "choose", tag: "Why?", q: "Why are contaminated and crushed wounds left open?", sec: "patho",
        teach: "Bacteria from skin, soil, saliva or the object + dead tissue, foreign material, poor blood supply and time → infection. Cleaning, removing dead tissue and not closing heavily contaminated wounds prevent infection.",
        options: [
          { t: "Closing traps bacteria with dead tissue, so infection is likely", ok: true, why: "Explains delayed closure for dirty wounds.", ref: "Chapter; Eliya-Masamba 2013" },
          { t: "Open wounds heal faster always", ok: false, why: "Clean wounds can be closed." },
          { t: "Sutures cause tetanus", ok: false, why: "Trapped contamination is the risk." },
          { t: "To save suture material", ok: false, why: "Infection prevention is the reason." }
        ] }
    ],
    debrief: `<ul><li><b>Pressure and elevation</b> stop bleeding; tourniquet only if life-threatening.</li>
      <li><b>Test every tendon, nerve and pulse</b> beyond the wound before closing.</li>
      <li><b>Irrigate</b> generously — tap water is fine.</li>
      <li><b>Tetanus</b> Td 0.5 mL IM as indicated.</li>
      <li><b>Tendon/nerve injury:</b> cover, splint, antibiotics, refer — don't just suture the skin.</li></ul>`
  });

  /* ===================== 4. Toddler iron-deficiency anaemia ===================== */
  add({
    id: "anaemia-toddler-milk", chapter: "anaemia-child", chapterTitle: "Anaemia — Children & Adolescents",
    title: "Pale and picky", teaser: "A toddler from Bumthang drinks over a litre of milk a day and eats little else. Pale palms. Anaemia that slows learning — and is fixable.", specialty: "Paediatrics", hue: 0, level: 2, diff: 2, band: 2,
    badge: "Less Milk, More Iron", diagnosis: "Iron-deficiency anaemia from excess cow's milk",
    patient: "Boy, 3 years, 13 kg", setting: "Grade 1 BHU, Bumthang (2,600 m)",
    vitals: { Pulse: "118", RR: "28", Temp: "36.7 °C" }, start: 55, target: 80,
    objectives: [
      { t: "Recognise and define anaemia with altitude adjustment", stages: [3, 4] },
      { t: "Treat iron deficiency and its cause", stages: [5, 6] },
      { t: "Know when to refer or transfuse", stages: [8, 9] }
    ],
    pitfalls: [
      { id: "no-altitude", t: "Ignoring the altitude adjustment." },
      { id: "short-iron", t: "Stopping iron as soon as Hb is normal." },
      { id: "miss-other", t: "Missing haemolysis, thalassaemia or marrow disease." },
      { id: "dose-error", t: "Dose errors." }
    ],
    intro: "<p>A 3-year-old (13 kg) is brought for <b>poor appetite</b>. He drinks <b>over a litre of cow's milk a day</b> and eats little else.</p>",
    stages: [
      { type: "history", q: "Ask his mother.", items: [
        { t: "Diet: milk volume, meat, eggs, green vegetables", a: "<b>Over 1 L milk a day; rarely eats meat or greens.</b>", k: "key", why: "Cow's milk is low in iron and blocks absorption.", sec: "patho" },
        { t: "Worms, deworming", a: "Never dewormed.", k: "key", why: "Hookworm causes iron loss.", sec: "overview" },
        { t: "Jaundice, dark urine, family blood problems", a: "None.", k: "key", why: "Haemolysis and thalassaemia.", sec: "ddx" },
        { t: "Bruising, fever, bone pain", a: "None.", k: "ok", why: "Leukaemia warning signs.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine.", items: [
        { t: "Palms", a: "<b>Palmar pallor (some, not severe).</b>", k: "key", why: "IMNCI sign of anaemia.", sec: "presentation" },
        { t: "Breathing, liver, heart", a: "Breathing normal; no gallop; liver normal.", k: "key", why: "No heart failure.", sec: "presentation" },
        { t: "Spleen, jaundice, nodes, bruises", a: "None.", k: "key", why: "Against haemolysis and marrow disease.", sec: "ddx" },
        { t: "Weight and growth", a: "Weight-for-height normal.", k: "ok", why: "SAM changes the plan.", sec: "overview" }
      ] },
      { type: "tests", q: "Choose tests.", items: [
        { t: "Hb and MCV", tier: 2, tat: 60, a: "<b>Hb 9.2 g/dL (92 g/L); MCV 62.</b>", k: "key", why: "Microcytic anaemia.", sec: "invest" },
        { t: "Blood film", tier: 2, tat: 120, a: "Microcytic hypochromic; normal white cells and platelets.", k: "ok", why: "Excludes blasts and haemolysis.", sec: "invest" },
        { t: "Stool for ova", tier: 2, tat: 120, a: "Hookworm ova.", k: "ok", why: "Over 1 year.", sec: "invest" }
      ] },
      { type: "choose", tag: "Altitude", q: "Hb 92 g/L at 2,600 m (adjustment 18 g/L). Interpret for a 3-year-old.", sec: "glance",
        teach: "WHO 2024: 2–4 years anaemia under 110 g/L, plus altitude adjustment. At about 2,600 m subtract 18 g/L: 92 − 18 = 74 g/L — moderate anaemia (70–94).",
        options: [
          { t: "Adjusted Hb 74 g/L — moderate anaemia", ok: true, why: "Altitude raises normal Hb; adjust before grading.", ref: "WHO 2024 Hb cut-offs" },
          { t: "92 g/L — mild, no adjustment", ok: false, harm: 10, pit: "no-altitude", why: "At 2,600 m you must subtract about 18 g/L." },
          { t: "Normal for a toddler", ok: false, harm: 15, pit: "no-altitude", why: "Below 110 even before adjustment." },
          { t: "Add 18 to make 110 — normal", ok: false, harm: 15, pit: "no-altitude", why: "Adjustment is subtracted." }
        ] },
      { type: "choose", tag: "Cause", q: "Microcytic, excess milk, hookworm, no spleen or jaundice. Most likely?", sec: "ddx",
        teach: "Iron deficiency: low-iron diet, excess cow's milk (over 500 mL/day), hookworm. Thalassaemia trait: low MCV with normal ferritin and no response to iron. Haemolysis: jaundice, big spleen.",
        options: [
          { t: "Iron-deficiency anaemia from excess milk and hookworm", ok: true, why: "Classic history and findings.", ref: "Bhutan STG §4.3; WHO" },
          { t: "Thalassaemia major", ok: false, why: "No big spleen or transfusion history." },
          { t: "Leukaemia", ok: false, harm: 10, pit: "miss-other", why: "White cells and platelets are normal." },
          { t: "G6PD deficiency", ok: false, why: "No episodes of jaundice or dark urine." }
        ] },
      { type: "choose", tag: "Iron", q: "He weighs 13 kg. Iron dose and duration?", sec: "manage", heal: 10,
        teach: "Ferrous 3 mg/kg/day elemental iron (13 kg → about 39 mg/day; up to 6 mg/kg in severe cases) for 3 months after Hb normalises; Hb check in 4 weeks.",
        options: [
          { t: "About 39 mg elemental iron daily (3 mg/kg), continued 3 months after Hb normalises", ok: true, why: "Refills iron stores, not just Hb.", ref: "Bhutan STG §4.3; WHO" },
          { t: "390 mg elemental iron daily", ok: false, harm: 25, pit: "dose-error", why: "Tenfold — iron poisoning risk." },
          { t: "Stop as soon as he looks pink", ok: false, harm: 10, pit: "short-iron", why: "Continue 3 months after Hb is normal." },
          { t: "Iron injections", ok: false, harm: 10, why: "Oral iron works and is safer." }
        ] },
      { type: "choose", tag: "Cause too", q: "What else must you treat?", sec: "manage",
        teach: "Milk cut to under 500 mL a day; iron-rich foods (green leafy vegetables, meat); albendazole: 12–23 months 200 mg, 2 years and over 400 mg once.",
        options: [
          { t: "Cut milk to under 500 mL a day, iron-rich foods, albendazole 400 mg once", ok: true, why: "Removes the causes so iron works.", ref: "Bhutan STG §4.3; WHO" },
          { t: "More milk for strength", ok: false, harm: 15, why: "Excess milk is the cause here." },
          { t: "Albendazole 4,000 mg", ok: false, harm: 25, pit: "dose-error", why: "A tenfold error — recheck the dose arithmetic." },
          { t: "Tonic syrup only", ok: false, harm: 10, why: "Tonics don't treat iron deficiency." }
        ] },
      { type: "choose", tag: "Why?", q: "Why does excess cow's milk cause anaemia?", sec: "patho",
        teach: "Cow's milk is low in iron, inhibits iron absorption, displaces iron-rich food, and in infants can cause small intestinal blood loss.",
        options: [
          { t: "Milk has little iron, blocks absorption and fills the child so he eats less food", ok: true, why: "Explains the diet advice.", ref: "Chapter pathophysiology" },
          { t: "Milk destroys red cells", ok: false, why: "It is about iron supply, not destruction." },
          { t: "Milk causes worms", ok: false, why: "Worms are a separate cause." },
          { t: "Milk contains too much iron", ok: false, why: "Cow's milk contains very little iron." }
        ] },
      { type: "choose", tag: "No response", scene: "<p><b>After 4 weeks</b> of iron taken well, Hb hasn't risen.</p>", q: "What next?", sec: "ddx",
        teach: "Suspect something else: no response to iron → thalassaemia/HbE trait (HPLC), anaemia of inflammation, ongoing loss; jaundice or big spleen (haemolysis), low white cells or platelets (marrow) → refer.",
        options: [
          { t: "Check adherence, then refer for HPLC and further tests (thalassaemia/HbE trait, inflammation)", ok: true, why: "Thalassaemia and HbE are common locally.", ref: "Chapter; Bhutan STG" },
          { t: "Double the iron and wait another 3 months", ok: false, harm: 10, pit: "miss-other", why: "No response means look for another cause." },
          { t: "Transfuse", ok: false, harm: 10, why: "Not indicated at this Hb." },
          { t: "Stop all treatment", ok: false, harm: 10, why: "Investigate rather than stop." }
        ] },
      { type: "choose", tag: "Danger", scene: "<p><b>Another child</b>: severe palmar pallor, fast breathing, enlarged liver, gallop; Hb 45 g/L.</p>", q: "What now?", sec: "presentation",
        teach: "Danger signs: severe pallor with fast breathing, lethargy or poor feeding; heart failure. Transfuse: Hb under 40 g/L, or under 60 g/L with breathing difficulty, heart failure, shock or severe malaria (WHO). Refer urgently.",
        options: [
          { t: "Urgent referral for transfusion — Hb under 60 with heart failure", ok: true, why: "Severe anaemia with heart failure can kill.", ref: "WHO; Bhutan IMNCI" },
          { t: "Start iron at the BHU and review in 4 weeks", ok: false, harm: 25, why: "Heart failure needs urgent care." },
          { t: "Large IV fluid bolus", ok: false, harm: 25, why: "A fluid bolus worsens heart failure." },
          { t: "Deworm and send home", ok: false, harm: 25, why: "Emergency referral needed." }
        ] }
    ],
    debrief: `<ul><li><b>Define:</b> 2–4 y under 110 g/L — subtract the altitude adjustment (~18 g/L at 2,600 m).</li>
      <li><b>Causes:</b> excess cow's milk, low-iron diet, hookworm.</li>
      <li><b>Iron 3 mg/kg/day</b> elemental, continue 3 months after Hb normal; milk under 500 mL; albendazole.</li>
      <li><b>No response</b> → thalassaemia/HbE, inflammation → refer.</li>
      <li><b>Transfuse:</b> Hb under 40, or under 60 with distress/heart failure — refer urgently.</li></ul>`
  });

  /* ===================== 5. Iron–folic acid tablet poisoning ===================== */
  add({
    id: "iron-ifa-toddler", chapter: "iron-poisoning", chapterTitle: "Iron tablet poisoning",
    title: "Mother's red tablets", teaser: "A toddler swallowed a strip of his pregnant mother's iron–folic acid tablets an hour ago and has vomited. Calculate the dose — then act.", specialty: "Toxicology", hue: 10, level: 2, diff: 2, band: 2,
    badge: "Milligrams per Kilogram", diagnosis: "Severe iron poisoning (IFA tablets, about 75 mg/kg elemental iron)",
    patient: "Boy, 2 years, 12 kg", setting: "Grade 1 BHU",
    vitals: { Pulse: "132", BP: "92/60", RR: "28", Temp: "36.8 °C" }, start: 55, target: 20,
    objectives: [
      { t: "Calculate elemental iron per kg", stages: [3, 4] },
      { t: "Avoid useless treatments and refer early", stages: [5, 6] },
      { t: "Know the hospital plan and prevention", stages: [8, 9] }
    ],
    pitfalls: [
      { id: "charcoal", t: "Activated charcoal for iron." },
      { id: "false-reassure", t: "Sending home after early vomiting settles." },
      { id: "dose-error", t: "Calculation errors." }
    ],
    intro: "<p>A 2-year-old (12 kg) swallowed <b>15 of his mother's iron–folic acid (IFA) tablets</b> about 1 hour ago. He has <b>vomited twice</b>.</p>",
    stages: [
      { type: "history", q: "Ask.", items: [
        { t: "Which product, how many missing, when?", a: "<b>IFA tablets (60 mg elemental iron each); 15 missing; 1 hour ago.</b>", k: "key", why: "Needed to calculate mg/kg.", sec: "presentation" },
        { t: "Vomiting blood, diarrhoea?", a: "<b>Vomited twice, streaks of blood.</b>", k: "key", why: "Stage 1 GI toxicity.", sec: "overview" },
        { t: "Siblings who may have eaten some?", a: "Sister, 5, says she ate none.", k: "ok", why: "Check siblings.", sec: "presentation" },
        { t: "Other tablets in the house?", a: "None missing.", k: "ok", why: "Mixed ingestions.", sec: "ddx" }
      ] },
      { type: "exam", q: "Examine.", items: [
        { t: "Pulse, BP, capillary refill", a: "<b>HR 132, CRT 2 s.</b>", k: "key", why: "Early shock signs.", sec: "overview" },
        { t: "Alertness", a: "Alert, irritable.", k: "key", why: "Lethargy suggests severe toxicity.", sec: "overview" },
        { t: "Abdomen", a: "Mild tenderness.", k: "ok", why: "GI injury.", sec: "overview" }
      ] },
      { type: "tests", q: "What can you do at the BHU?", items: [
        { t: "Count and calculate elemental iron per kg", tier: 1, tat: 2, a: "<b>15 × 60 mg = 900 mg ÷ 12 kg = 75 mg/kg.</b>", k: "key", why: "Severity depends on mg/kg elemental iron.", sec: "staging" },
        { t: "Serum iron at 3–4 h, abdominal X-ray, blood gas (at hospital)", tier: 3, tat: 240, a: "Arrange at the district hospital.", k: "ok", why: "Confirms toxicity and tablets in the gut.", sec: "invest" }
      ] },
      { type: "choose", tag: "Calculate", q: "15 IFA tablets of 60 mg elemental iron, 12 kg. How severe?", sec: "glance",
        teach: "Elemental iron: ≤20 mg/kg non-toxic, 20–60 mild–moderate, over 60 mg/kg severe. IFA tablet 60 mg elemental. 900 mg ÷ 12 kg = 75 mg/kg.",
        options: [
          { t: "75 mg/kg — severe (over 60)", ok: true, why: "15 × 60 = 900 mg; ÷ 12 = 75 mg/kg.", ref: "Merck iron poisoning" },
          { t: "7.5 mg/kg — non-toxic", ok: false, harm: 25, pit: "dose-error", why: "Tenfold under-calculation: it is 75 mg/kg." },
          { t: "Use tablet weight, not elemental iron", ok: false, harm: 15, pit: "dose-error", why: "Toxicity is by elemental iron." },
          { t: "Number of tablets doesn't matter", ok: false, harm: 20, why: "Dose per kg decides severity." }
        ] },
      { type: "choose", tag: "Salts", q: "Another child swallowed ferrous sulfate 200 mg tablets. How much elemental iron is in each?", sec: "drugs",
        teach: "Elemental iron: ferrous sulfate 20%, fumarate 33%, gluconate 12%; IFA tablet 60 mg. Ferrous sulfate 200 mg → 40 mg elemental.",
        options: [
          { t: "About 40 mg (20% of 200 mg)", ok: true, why: "Calculate with the elemental percentage.", ref: "Merck" },
          { t: "200 mg", ok: false, harm: 15, pit: "dose-error", why: "That is the salt weight, not elemental iron." },
          { t: "4 mg", ok: false, harm: 15, pit: "dose-error", why: "That is tenfold too low: 20% of 200 mg is 40 mg." },
          { t: "Iron content is the same in all salts", ok: false, harm: 10, why: "Salts differ: 12–33% elemental iron." }
        ] },
      { type: "choose", tag: "Act", q: "What do you do now at the BHU?", sec: "manage", heal: 10,
        teach: "Severe iron poisoning: urgent transfer for X-ray, serum iron and pH at 3–4 h, whole-bowel irrigation if tablets on X-ray, IV desferrioxamine (referral hospitals). Charcoal does not bind iron.",
        options: [
          { t: "IV access and fluids, urgent referral to hospital with the tablet strip", ok: true, why: "Severe dose: needs X-ray, iron level and possibly desferrioxamine.", ref: "Merck" },
          { t: "Activated charcoal", ok: false, harm: 15, pit: "charcoal", why: "Charcoal does not bind iron." },
          { t: "He vomited, so send home", ok: false, harm: 25, pit: "false-reassure", why: "Early vomiting is stage 1; shock may follow." },
          { t: "Give milk and observe at home", ok: false, harm: 25, pit: "false-reassure", why: "This is a severe ingestion." }
        ] },
      { type: "choose", tag: "Latent", q: "In hospital at 8 hours he looks better and stops vomiting. Discharge?", sec: "overview",
        teach: "Stages: 1 (0–6 h) GI; 2 (6–48 h) latent apparent recovery; 3 (12–48 h) shock, acidosis, coagulopathy; 4 (2–5 days) liver failure; 5 (2–5 weeks) gastric outlet obstruction. No symptoms by 6 h → serious toxicity unlikely — but he had symptoms.",
        options: [
          { t: "No — after a severe, symptomatic ingestion this may be the latent stage before shock", ok: true, why: "Apparent recovery can precede collapse.", ref: "Merck" },
          { t: "Yes — he is better", ok: false, harm: 25, pit: "false-reassure", why: "Stage 2 is a false recovery." },
          { t: "Yes if he eats", ok: false, harm: 20, pit: "false-reassure", why: "Eating does not exclude toxicity." },
          { t: "Discharge with iron syrup", ok: false, harm: 30, why: "Giving more iron is dangerous." }
        ] },
      { type: "choose", tag: "Why?", q: "Why does iron poisoning cause shock and acidosis?", sec: "patho",
        teach: "Free iron disrupts oxidative phosphorylation → acidosis; free radicals; coagulopathy. Corrosive GI injury causes fluid loss.",
        options: [
          { t: "Free iron poisons cell energy production and damages the gut, causing acidosis and fluid loss", ok: true, why: "Explains fluids and desferrioxamine.", ref: "Merck" },
          { t: "Iron makes blood too thick", ok: false, why: "Cellular toxicity is the cause." },
          { t: "It is an allergy", ok: false, why: "It is dose-dependent toxicity, not allergy." },
          { t: "Folic acid is toxic", ok: false, why: "The iron, not folic acid, is the danger." }
        ] },
      { type: "choose", tag: "Antidote", q: "Serum iron is over 350 mcg/dL and he has acidosis. Antidote?", sec: "manage",
        teach: "Desferrioxamine IV up to 15 mg/kg/h for severe toxicity, with fluids; whole-bowel irrigation if tablets on X-ray; supportive care and blood products for coagulopathy.",
        options: [
          { t: "IV desferrioxamine up to 15 mg/kg/h with fluids", ok: true, why: "Desferrioxamine chelates free iron.", ref: "Merck" },
          { t: "Desferrioxamine 150 mg/kg/h", ok: false, harm: 30, pit: "dose-error", why: "A tenfold error — recheck the dose arithmetic." },
          { t: "Activated charcoal", ok: false, harm: 15, pit: "charcoal", why: "Charcoal does not bind iron." },
          { t: "Vitamin C", ok: false, harm: 10, why: "Increases iron absorption." }
        ] },
      { type: "choose", tag: "Prevent", q: "How do you prevent this at ANC?", sec: "glance",
        teach: "Every pregnant woman receives IFA tablets at ANC, so many homes with toddlers have them: advise safe storage at every ANC visit.",
        options: [
          { t: "Advise every pregnant woman to store IFA tablets locked and out of children's reach", ok: true, why: "Prevention is simple and effective.", ref: "Chapter Bhutan note" },
          { t: "Stop giving IFA in pregnancy", ok: false, harm: 15, why: "IFA prevents maternal anaemia." },
          { t: "Tell children tablets are sweets", ok: false, harm: 20, why: "Calling tablets sweets encourages ingestion." },
          { t: "Nothing can be done", ok: false, why: "Safe storage prevents it." }
        ] }
    ],
    debrief: `<ul><li><b>Calculate elemental iron per kg:</b> IFA 60 mg/tablet; ferrous sulfate 20%, fumarate 33%, gluconate 12%.</li>
      <li><b>≤20 mg/kg</b> non-toxic; 20–60 mild–moderate; <b>over 60 severe</b>.</li>
      <li><b>No charcoal.</b> Refer: X-ray, iron and pH at 3–4 h; whole-bowel irrigation; desferrioxamine up to 15 mg/kg/h.</li>
      <li><b>Beware the latent stage</b> (6–48 h) before shock.</li>
      <li><b>Prevent:</b> safe storage advice at every ANC visit.</li></ul>`
  });
})();
