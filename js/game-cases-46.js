/* Clinical Quest cases, set 46 (17 Dec 2026): district hospital cases (band 3) —
   newborn hypothermia, subgaleal haemorrhage, twin delivery, postpartum sepsis,
   acute kidney injury with hyperkalaemia in a child.
   Every finding, threshold and dose is taken from the named chapter (js/pages/<chapter>.js) and its references. */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;

  /* ===================== 1. Newborn hypothermia ===================== */
  add({
    id: "cold-baby-haa", chapter: "neotherm-child", chapterTitle: "Newborn Hypothermia & Thermal Care",
    title: "A January baby from Haa", teaser: "A 2.1 kg baby born at home in winter isn't feeding. She was bathed soon after birth and the room is unheated. Her chest is cool and her glucose is low. Warmth is the treatment — and the prevention.", specialty: "Neonatology", hue: 205, level: 3, diff: 3, band: 3,
    badge: "Keep the Warm Chain", diagnosis: "Moderate neonatal hypothermia with hypoglycaemia",
    patient: "Baby girl, day 2, 2.1 kg", setting: "District hospital, Haa",
    vitals: { Temp: "34.8 °C (axillary)", HR: "112", RR: "38", Glucose: "38 mg/dL" }, start: 45, target: 21,
    objectives: [
      { t: "Grade the hypothermia", stages: [3] },
      { t: "Rewarm and correct glucose", stages: [4] },
      { t: "Prevent with the warm chain and KMC", stages: [6] }
    ],
    pitfalls: [
      { id: "dose-error", t: "Dextrose dose errors." },
      { id: "hot-bottle", t: "Hot-water bottles or rapid unsafe heating." },
      { id: "early-bath", t: "Early bathing and separation." }
    ],
    intro: "<p>A <b>2.1 kg</b> baby girl born at home in Haa in <b>January</b> is brought on day 2, <b>not feeding well</b>. She was bathed soon after birth; the room is unheated.</p>",
    stages: [
      { type: "history", q: "Ask.", items: [
        { t: "Bathing, room, wrapping", a: "<b>Bathed at birth; unheated room; one thin layer.</b>", k: "key", why: "Heat loss causes.", sec: "manage" },
        { t: "Feeding", a: "<b>Sucking weakly since last night.</b>", k: "key", why: "Cold babies feed poorly.", sec: "glance" },
        { t: "Maternal fever, prolonged rupture", a: "None.", k: "ok", why: "Sepsis risk.", sec: "glance" }
      ] },
      { type: "exam", q: "Examine.", items: [
        { t: "Axillary temperature", a: "<b>34.8 °C.</b>", k: "key", why: "Moderate hypothermia.", sec: "glance" },
        { t: "Hands, feet, chest", a: "<b>Cold hands and feet, cool chest.</b>", k: "key", why: "Trunk cool means true hypothermia.", sec: "glance" },
        { t: "Breathing, colour", a: "Mild recession; pink.", k: "ok", why: "Sickness signs.", sec: "glance" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Bedside glucose", tier: 1, tat: 2, a: "<b>38 mg/dL.</b>", k: "key", why: "Cold babies become hypoglycaemic.", sec: "manage" }
      ] },
      { type: "choose", tag: "Grade", q: "Axillary 34.8 °C. Which grade (Bhutan IMNCI)?", sec: "glance",
        teach: "Normal 36.5–37.5 °C. Mild (cold stress) 36.0–36.4; moderate 32–35.9; severe below 32 °C (Bhutan IMNCI 2024).",
        options: [
          { t: "Moderate hypothermia (32–35.9 °C)", ok: true, why: "34.8 °C lies in the moderate band.", ref: "Bhutan IMNCI 2024" },
          { t: "Normal for a newborn", ok: false, harm: 25, why: "Normal newborn range is 36.5–37.5 °C." },
          { t: "Mild cold stress", ok: false, harm: 10, why: "Mild cold stress is 36.0–36.4 °C." },
          { t: "Severe", ok: false, why: "Severe hypothermia is below 32 °C." }
        ] },
      { type: "choose", tag: "Rewarm", q: "Glucose 38 mg/dL, 2.1 kg. Orders?", sec: "manage", heal: 15,
        teach: "Moderate: check glucose; skin-to-skin in a room ≥ 25 °C, or radiant warmer if sick; treat glucose < 45 mg/dL with 10% dextrose 2 mL/kg (2.1 kg → 4.2 mL); feed; recheck temperature and glucose; look for sepsis.",
        options: [
          { t: "Skin-to-skin (or radiant warmer) in a warm room, 4.2 mL 10% dextrose IV, breastfeed, recheck temperature and glucose", ok: true, why: "Warms safely and fixes glucose.", ref: "Bhutan IMNCI 2024" },
          { t: "Hot-water bottle against the skin", ok: false, harm: 25, pit: "hot-bottle", why: "Burns and uneven heating." },
          { t: "42 mL 10% dextrose bolus", ok: false, harm: 35, pit: "dose-error", why: "A tenfold error — 2 mL/kg is 4.2 mL." },
          { t: "Warm bath now", ok: false, harm: 20, pit: "early-bath", why: "Bathing causes more heat loss." }
        ] },
      { type: "choose", tag: "Why?", q: "Why do newborns get cold so fast?", sec: "patho",
        teach: "Newborns lose heat about four times faster than adults: large surface area, little fat, thin skin, poor shivering; small and preterm babies most at risk.",
        options: [
          { t: "Large surface area, little fat, thin skin and no shivering", ok: true, why: "This explains the warm chain.", ref: "Chapter" },
          { t: "Their blood is thinner", ok: false, why: "Surface area and fat matter." },
          { t: "They breathe faster", ok: false, why: "It's the physics of heat loss." },
          { t: "They don't", ok: false, harm: 10, why: "They lose heat four times faster." }
        ] },
      { type: "choose", tag: "Prevent", q: "Before discharge, what do you teach?", sec: "manage",
        teach: "Warm chain: room 25–28 °C, dry at once, skin-to-skin, cap, breastfeed in first hour, bath after 24 h, warm transport; KMC for babies under 2000 g; 2–3 layers plus cap, socks, mittens.",
        options: [
          { t: "Warm room, skin-to-skin (KMC), cap and layers, frequent breastfeeds, delay baths, warm transport", ok: true, why: "This prevents recurrence at home.", ref: "WHO; Bhutan IMNCI" },
          { t: "Daily morning bath", ok: false, harm: 15, pit: "early-bath", why: "Heat loss in a small baby." },
          { t: "Keep baby in a separate cot", ok: false, harm: 15, why: "Skin-to-skin contact is warmer." },
          { t: "Water and honey feeds", ok: false, harm: 20, why: "Exclusive breastfeeding only." }
        ] }
    ],
    debrief: `<ul><li><b>Normal</b> 36.5–37.5 °C; mild 36.0–36.4; moderate 32–35.9; severe &lt; 32.</li>
      <li><b>Moderate:</b> glucose check, skin-to-skin in a warm room or radiant warmer.</li>
      <li><b>Glucose &lt; 45 mg/dL:</b> 10% dextrose 2 mL/kg.</li>
      <li><b>Warm chain:</b> dry, skin-to-skin, cap, early breastfeeding, bath after 24 h, KMC.</li></ul>`
  });

  /* ===================== 2. Subgaleal haemorrhage ===================== */
  add({
    id: "subgaleal-vacuum", chapter: "birth-injury", chapterTitle: "Birth injuries in the newborn",
    title: "A boggy scalp after vacuum", teaser: "A baby born by vacuum six hours ago has a soft swelling spreading over the whole scalp and into the temples. He's pale and his heart is racing. This isn't a cephalhaematoma.", specialty: "Neonatology", hue: 0, level: 3, diff: 3, band: 3,
    badge: "Crosses Every Suture", diagnosis: "Subgaleal haemorrhage with hypovolaemia",
    patient: "Baby boy, 6 hours, 3.4 kg", setting: "District hospital",
    vitals: { HR: "182", CRT: "4 s", Hb: "—", RR: "56" }, start: 45, target: 80,
    objectives: [
      { t: "Tell scalp swellings apart", stages: [3] },
      { t: "Resuscitate the bleeding baby", stages: [4] },
      { t: "Handle other birth injuries", stages: [6] }
    ],
    pitfalls: [
      { id: "miss-subgaleal", t: "Mistaking subgaleal haemorrhage for caput or cephalhaematoma." },
      { id: "dose-error", t: "Dose errors." },
      { id: "aspirate", t: "Aspirating a cephalhaematoma." }
    ],
    intro: "<p>A 3.4 kg baby born by <b>vacuum extraction</b> 6 hours ago has a <b>soft fluctuant swelling over the whole scalp</b>, spreading into the temples. He is pale and his heart rate is 182.</p>",
    stages: [
      { type: "history", q: "Ask.", items: [
        { t: "Delivery", a: "<b>Vacuum after prolonged second stage.</b>", k: "key", why: "Subgaleal risk factor.", sec: "glance" },
        { t: "Vitamin K given?", a: "<b>Not yet recorded.</b>", k: "key", why: "Every newborn needs it.", sec: "drugs" },
        { t: "Family bleeding history", a: "None.", k: "ok", why: "Coagulopathy.", sec: "glance" }
      ] },
      { type: "exam", q: "Examine.", items: [
        { t: "Scalp", a: "<b>Fluctuant, crosses sutures, into temples and behind ears; growing.</b>", k: "key", why: "Subgaleal haemorrhage.", sec: "glance" },
        { t: "Perfusion", a: "<b>CRT 4 s, pale, HR 182.</b>", k: "key", why: "Hypovolaemic shock.", sec: "manage" },
        { t: "Head circumference", a: "Up 2 cm since birth.", k: "ok", why: "Each cm ≈ large blood loss.", sec: "glance" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Haemoglobin", tier: 2, tat: 30, a: "<b>11.2 g/dL (cord 16).</b>", k: "key", why: "Falling Hb.", sec: "manage" },
        { t: "Coagulation, group and crossmatch", tier: 2, tat: 60, a: "Sent.", k: "key", why: "Transfusion and coagulopathy.", sec: "manage" }
      ] },
      { type: "choose", tag: "Which?", q: "Fluctuant swelling over the whole scalp, crossing sutures, growing, baby shocked.", sec: "glance",
        teach: "Caput: soft oedema, crosses sutures, harmless. Cephalhaematoma: limited to one bone (stops at sutures), resolves over weeks. Subgaleal: fluctuant over whole scalp into temples/neck, first hours, after vacuum/forceps — large blood loss, shock.",
        options: [
          { t: "Subgaleal haemorrhage with hypovolaemic shock", ok: true, why: "Crosses sutures, spreads, baby shocked.", ref: "Chapter" },
          { t: "Caput succedaneum — harmless", ok: false, harm: 30, pit: "miss-subgaleal", why: "Caput doesn't cause shock." },
          { t: "Cephalhaematoma", ok: false, harm: 25, pit: "miss-subgaleal", why: "Cephalhaematoma stops at sutures." },
          { t: "Normal moulding", ok: false, harm: 30, pit: "miss-subgaleal", why: "Moulding isn't fluctuant." }
        ] },
      { type: "choose", tag: "Resuscitate", q: "3.4 kg baby in shock. Orders?", sec: "manage", heal: 15,
        teach: "Close monitoring, IV saline and packed red cells as needed (10–20 mL/kg), correct coagulopathy, vitamin K, urgent transfer.",
        options: [
          { t: "IV saline 34 mL (10 mL/kg), packed cells, vitamin K, correct clotting, urgent transfer to NICU", ok: true, why: "Restores volume and stops bleeding.", ref: "Chapter" },
          { t: "Saline 340 mL", ok: false, harm: 35, pit: "dose-error", why: "A tenfold error — 10 mL/kg is 34 mL." },
          { t: "Aspirate the swelling", ok: false, harm: 30, pit: "aspirate", why: "Risk of infection and more bleeding." },
          { t: "Observe and recheck tomorrow", ok: false, harm: 30, pit: "miss-subgaleal", why: "Babies can bleed out into the scalp." }
        ] },
      { type: "choose", tag: "Why?", q: "Why can a subgaleal bleed cause shock?", sec: "patho",
        teach: "The subgaleal space spans the whole scalp from orbits to neck, without suture boundaries — it can hold a large part of a baby's blood volume.",
        options: [
          { t: "The space has no suture boundaries and holds much of the baby's blood volume", ok: true, why: "This explains rapid shock.", ref: "Chapter" },
          { t: "Brain injury", ok: false, why: "Blood loss is the cause of shock." },
          { t: "Infection", ok: false, why: "It is haemorrhage, not infection." },
          { t: "Pain", ok: false, why: "Hypovolaemia, not pain, causes it." }
        ] },
      { type: "choose", tag: "Other", scene: "<p><b>Another baby</b> after shoulder dystocia holds one arm still at the side, internally rotated; Moro asymmetric.</p>", q: "Plan?", sec: "manage",
        teach: "Clavicle fracture: no treatment, gentle handling. Erb palsy: protect the shoulder (arm across upper abdomen), gentle passive range of motion from 1 week, physiotherapy, specialist review if no improvement by 1–2 months. Cephalhaematoma: don't aspirate.",
        options: [
          { t: "Check for clavicle fracture; if Erb palsy — protect the arm, passive movement from 1 week, physiotherapy, review", ok: true, why: "Most recover with physiotherapy.", ref: "Bhutan STG; chapter" },
          { t: "Tight bandage of the arm for 6 weeks", ok: false, harm: 15, why: "Gentle protection, not tight binding." },
          { t: "Nothing ever needed", ok: false, harm: 10, why: "It still needs follow-up and review." },
          { t: "Immediate nerve surgery", ok: false, harm: 10, why: "Only if no recovery by months." }
        ] }
    ],
    debrief: `<ul><li><b>Caput</b> crosses sutures, harmless; <b>cephalhaematoma</b> stops at sutures, don't aspirate.</li>
      <li><b>Subgaleal:</b> fluctuant whole-scalp swelling after vacuum, shock — saline/blood, vitamin K, clotting, transfer.</li>
      <li><b>Arm not moving:</b> clavicle fracture or Erb palsy — physiotherapy.</li>
      <li><b>Vitamin K</b> for every newborn.</li></ul>`
  });

  /* ===================== 3. Twins in labour ===================== */
  add({
    id: "twins-district", chapter: "multiple-pregnancy", chapterTitle: "Multiple pregnancy (twins and triplets)",
    title: "And then there's another", teaser: "Twin 1 has just been born. The cord is clamped. Twin 2 is still inside, contractions have paused, and the PPH risk is high. Now what?", specialty: "Obstetrics", hue: 330, level: 3, diff: 3, band: 3,
    badge: "Check the Second Lie", diagnosis: "Twin delivery (dichorionic twins, 37 weeks)",
    patient: "Woman, 29 years, G2P1, 37 weeks", setting: "District hospital",
    vitals: { Pulse: "96", BP: "122/78", FHR2: "138" }, start: 50, target: 34,
    objectives: [
      { t: "Plan birth by presentation", stages: [3] },
      { t: "Deliver twin 2 safely", stages: [4] },
      { t: "Prevent PPH; know chorionicity", stages: [5, 7] }
    ],
    pitfalls: [
      { id: "ignore-twin2", t: "Ignoring the second twin's lie or heart." },
      { id: "no-amtsl", t: "No active third-stage management." }
    ],
    intro: "<p>A 29-year-old with <b>dichorionic twins</b> at 37 weeks is in labour. <b>Twin 1 is cephalic</b>. Two resuscitaires are ready.</p>",
    stages: [
      { type: "history", q: "Ask.", items: [
        { t: "Chorionicity on early scan", a: "<b>Dichorionic (lambda sign).</b>", k: "key", why: "Drives antenatal care and timing.", sec: "glance" },
        { t: "Presentation of twin 1", a: "<b>Cephalic.</b>", k: "key", why: "Vaginal birth reasonable.", sec: "manage" },
        { t: "Haemoglobin", a: "10.8 g/dL.", k: "ok", why: "PPH reserve.", sec: "manage" }
      ] },
      { type: "exam", q: "Examine.", items: [
        { t: "Abdomen after twin 1", a: "<b>Twin 2 lying obliquely.</b>", k: "key", why: "Stabilise longitudinal lie.", sec: "manage" },
        { t: "Twin 2 heart", a: "138.", k: "key", why: "Monitor continuously.", sec: "manage" }
      ] },
      { type: "tests", q: "Preparation.", items: [
        { t: "IV access, group and save", tier: 1, tat: 15, a: "Done.", k: "key", why: "High PPH risk.", sec: "manage" },
        { t: "Bedside ultrasound for twin 2", tier: 1, tat: 5, a: "Oblique, head near the iliac fossa.", k: "ok", why: "Confirms lie.", sec: "manage" }
      ] },
      { type: "choose", tag: "Mode", q: "Twin 1 cephalic, DCDA at 37 weeks.", sec: "manage",
        teach: "Twin 1 cephalic: vaginal birth reasonable; twin 1 non-cephalic → caesarean. Planned birth: DCDA 37, MCDA 36, MCMA 32–33+6 by CS, triplets 35. Labour: IV, group and save, continuous monitoring of both, two paediatric teams, theatre ready.",
        options: [
          { t: "Vaginal birth with IV access, group and save, continuous monitoring of both, two teams, theatre ready", ok: true, why: "Twin 1 cephalic allows vaginal birth.", ref: "NICE NG137" },
          { t: "Caesarean for all twins", ok: false, harm: 10, why: "Not needed when twin 1 is cephalic." },
          { t: "Monitor only twin 1", ok: false, harm: 20, pit: "ignore-twin2", why: "Both twins need monitoring." },
          { t: "Home birth", ok: false, harm: 25, why: "Twins need a hospital with theatre." }
        ] },
      { type: "choose", tag: "Twin 2", q: "After twin 1: twin 2 oblique, contractions paused, FHR 138.", sec: "manage", heal: 15,
        teach: "After twin 1: check lie of twin 2, stabilise a longitudinal lie (external pressure), monitor its heart, oxytocin infusion if contractions stop, then rupture membranes once the presenting part is engaged.",
        options: [
          { t: "Stabilise a longitudinal lie by abdominal pressure, monitor its heart, start oxytocin if contractions don't return", ok: true, why: "Safe delivery of the second twin.", ref: "Chapter; NICE" },
          { t: "Rupture membranes with oblique lie", ok: false, harm: 25, pit: "ignore-twin2", why: "Risk of cord or arm prolapse." },
          { t: "Wait several hours without monitoring", ok: false, harm: 25, pit: "ignore-twin2", why: "Twin 2 can become hypoxic." },
          { t: "Fundal pressure immediately", ok: false, harm: 20, why: "Not with an unstable lie." }
        ] },
      { type: "choose", tag: "Third stage", q: "Both born. Placenta?", sec: "manage",
        teach: "Active management of third stage + oxytocin infusion — high PPH risk (over-distended uterus).",
        options: [
          { t: "Active third-stage management and an oxytocin infusion; watch blood loss closely", ok: true, why: "Over-distended uterus contracts poorly.", ref: "Bhutan STG; Merck" },
          { t: "Physiological third stage", ok: false, harm: 20, pit: "no-amtsl", why: "PPH risk is high in twins." },
          { t: "No uterotonic", ok: false, harm: 25, pit: "no-amtsl", why: "Withholding uterotonic invites PPH." },
          { t: "Pull the cord hard immediately", ok: false, harm: 20, why: "Hard traction risks uterine inversion." }
        ] },
      { type: "choose", tag: "Why?", q: "Why does chorionicity matter so much?", sec: "patho",
        teach: "Monochorionic twins share a placenta with vascular connections → TTTS, TAPS, FGR; scans every 2 weeks from 16 weeks; DCDA every 4 weeks from 20 weeks.",
        options: [
          { t: "Monochorionic twins share placental vessels, risking twin-to-twin transfusion", ok: true, why: "Explains fortnightly scans.", ref: "NICE NG137" },
          { t: "It doesn't", ok: false, harm: 10, why: "Chorionicity drives all care." },
          { t: "It decides sex", ok: false, why: "Placental sharing matters." },
          { t: "Only for twin size", ok: false, why: "Shared circulation risks." }
        ] },
      { type: "choose", tag: "Antenatal", scene: "<p><b>Another woman</b> at 20 weeks with monochorionic twins asks about her plan.</p>", q: "Plan?", sec: "manage",
        teach: "Monochorionic: fortnightly scans from 16 weeks; specialist care (JDWNRH or regional referral); planned birth MCDA 36 weeks after steroids; aspirin if ≥ 2 moderate pre-eclampsia risks (twins count as one); iron and folate.",
        options: [
          { t: "Specialist booking, scans every 2 weeks from 16 weeks, iron/folate, aspirin if risk factors, birth at 36 weeks", ok: true, why: "This is the monochorionic pathway.", ref: "NICE NG137" },
          { t: "Routine single scans", ok: false, harm: 20, why: "TTTS needs fortnightly scans." },
          { t: "Deliver at 40 weeks", ok: false, harm: 20, why: "MCDA twins deliver at 36 weeks." },
          { t: "No special care", ok: false, harm: 20, why: "This is a high-risk pregnancy." }
        ] }
    ],
    debrief: `<ul><li><b>Chorionicity</b> at the first scan drives everything.</li>
      <li><b>Planned birth:</b> DCDA 37, MCDA 36, MCMA 32–33+6 (CS), triplets 35.</li>
      <li><b>Twin 1 cephalic</b> → vaginal reasonable; after twin 1 check lie, monitor twin 2, oxytocin if needed.</li>
      <li><b>Active third stage + oxytocin infusion</b> — high PPH risk.</li></ul>`
  });

  /* ===================== 4. Postpartum sepsis ===================== */
  add({
    id: "endometritis-postpartum", chapter: "fever-pregnancy", chapterTitle: "Fever in pregnancy and after birth",
    title: "Offensive lochia on day four", teaser: "Four days after a long labour with retained membranes, a mother has fever, rigors and foul lochia. Maternal sepsis kills women in Bhutan. The clock started an hour ago.", specialty: "Obstetrics", hue: 345, level: 3, diff: 3, band: 3,
    badge: "Sepsis in an Hour", diagnosis: "Postpartum endometritis with sepsis",
    patient: "Woman, 24 years, day 4 postpartum", setting: "District hospital",
    vitals: { Temp: "39.2 °C", Pulse: "124", BP: "96/58", RR: "26" }, start: 45, target: 50,
    objectives: [
      { t: "Find the source", stages: [3] },
      { t: "Antibiotics within 1 hour and source control", stages: [4, 5] },
      { t: "Know antenatal fever causes", stages: [7] }
    ],
    pitfalls: [
      { id: "delay-abx", t: "Delaying antibiotics." },
      { id: "no-source", t: "Missing retained products." },
      { id: "miss-malaria", t: "Not testing for malaria in the south." }
    ],
    intro: "<p>A 24-year-old, <b>4 days after a long labour</b> with incomplete membranes, has <b>fever, rigors and foul-smelling lochia</b>.</p>",
    stages: [
      { type: "history", q: "Ask.", items: [
        { t: "Labour details", a: "<b>Prolonged labour, many exams, membranes incomplete.</b>", k: "key", why: "Endometritis risk.", sec: "glance" },
        { t: "Breast, urine, cough, leg pain", a: "None.", k: "key", why: "Other sources.", sec: "glance" },
        { t: "Where does she live?", a: "Samtse.", k: "ok", why: "Malaria area.", sec: "glance" }
      ] },
      { type: "exam", q: "Examine.", items: [
        { t: "Uterus", a: "<b>Tender, bulky; offensive lochia.</b>", k: "key", why: "Endometritis.", sec: "glance" },
        { t: "Perfusion", a: "<b>Cool peripheries; BP 96/58.</b>", k: "key", why: "Sepsis.", sec: "glance" },
        { t: "Breasts, perineum, legs", a: "Normal.", k: "ok", why: "Exclude sources.", sec: "glance" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Blood cultures, lactate", tier: 2, tat: 30, a: "<b>Lactate 3.4.</b>", k: "key", why: "Sepsis severity.", sec: "manage" },
        { t: "Ultrasound uterus", tier: 2, tat: 30, a: "<b>Retained tissue.</b>", k: "key", why: "Source control.", sec: "manage" },
        { t: "Malaria RDT", tier: 1, tat: 15, a: "Negative.", k: "ok", why: "Southern district.", sec: "glance" }
      ] },
      { type: "choose", tag: "Source", q: "Fever, tender uterus, foul lochia, retained tissue, low BP.", sec: "glance",
        teach: "Think urine, chest, uterus (chorioamnionitis, endometritis), breast, wound, listeria, malaria. Postpartum: endometritis, wound, perineum, mastitis, VTE, UTI.",
        options: [
          { t: "Postpartum endometritis with retained products and sepsis", ok: true, why: "Uterine source with shock signs.", ref: "Merck; chapter" },
          { t: "Normal postpartum fever", ok: false, harm: 30, pit: "delay-abx", why: "Sepsis signs are not normal." },
          { t: "Mastitis", ok: false, why: "Her breasts are normal on examination." },
          { t: "Malaria only", ok: false, harm: 15, why: "RDT negative; uterus is the source." }
        ] },
      { type: "choose", tag: "1 hour", q: "Orders?", sec: "manage", heal: 15,
        teach: "Sepsis: antibiotics within 1 hour — ampicillin + gentamicin + metronidazole, or ceftriaxone + metronidazole; cultures; fluids; oxytocic; paracetamol for fever.",
        options: [
          { t: "Cultures, IV ampicillin + gentamicin + metronidazole within 1 hour, IV fluid bolus, monitor urine", ok: true, why: "Covers polymicrobial uterine sepsis fast.", ref: "Chapter; WHO" },
          { t: "Oral amoxicillin and review tomorrow", ok: false, harm: 30, pit: "delay-abx", why: "She is septic and needs IV drugs." },
          { t: "Wait for cultures", ok: false, harm: 25, pit: "delay-abx", why: "Antibiotics within 1 hour." },
          { t: "Paracetamol only", ok: false, harm: 30, pit: "delay-abx", why: "Treats fever, not sepsis." }
        ] },
      { type: "choose", tag: "Source control", q: "Ultrasound shows retained tissue.", sec: "manage",
        teach: "Source control: evacuate retained products; deliver for chorioamnionitis.",
        options: [
          { t: "Evacuate retained products after antibiotics have started", ok: true, why: "Source control is essential.", ref: "Chapter" },
          { t: "Antibiotics alone", ok: false, harm: 20, pit: "no-source", why: "Retained tissue keeps infection going." },
          { t: "Wait a week", ok: false, harm: 25, pit: "no-source", why: "Sepsis worsens while waiting." },
          { t: "Hysterectomy first", ok: false, harm: 15, why: "Evacuation of the uterus comes first." }
        ] },
      { type: "choose", tag: "Why?", q: "Why is maternal sepsis so dangerous?", sec: "patho",
        teach: "Pregnancy physiology (high heart rate, low BP) masks early sepsis; deterioration can be rapid; maternal sepsis features in Bhutan's maternal death reviews.",
        options: [
          { t: "Normal pregnancy changes mask early signs, so deterioration is sudden", ok: true, why: "Explains low threshold to act.", ref: "Chapter" },
          { t: "Pregnant women have no immunity", ok: false, why: "Masking of signs matters." },
          { t: "Antibiotics don't work", ok: false, why: "Antibiotics work if given early." },
          { t: "It isn't", ok: false, harm: 10, why: "Leading cause of maternal death." }
        ] },
      { type: "choose", tag: "Antenatal", scene: "<p><b>Another woman</b> at 32 weeks has fever, muscle aches and diarrhoea after eating soft cheese.</p>", q: "Cover what?", sec: "manage",
        teach: "Listeria: ampicillin (penicillins). In southern districts, test for malaria. Aciclovir safe for herpes.",
        options: [
          { t: "Listeria — include ampicillin; test for malaria if from the south", ok: true, why: "Listeria needs a penicillin.", ref: "Merck; chapter" },
          { t: "Ceftriaxone alone", ok: false, harm: 15, why: "Cephalosporins miss listeria." },
          { t: "No treatment — gastroenteritis", ok: false, harm: 20, why: "Listeria harms the fetus." },
          { t: "Skip the malaria test", ok: false, harm: 10, pit: "miss-malaria", why: "Malaria in southern districts." }
        ] }
    ],
    debrief: `<ul><li><b>Sources:</b> urine, chest, uterus, breast, wound, listeria, malaria.</li>
      <li><b>Sepsis:</b> antibiotics within 1 h — ampicillin + gentamicin + metronidazole (or ceftriaxone + metronidazole).</li>
      <li><b>Source control:</b> evacuate retained products.</li>
      <li><b>Listeria:</b> ampicillin. Test for malaria in the south.</li></ul>`
  });

  /* ===================== 5. AKI with hyperkalaemia ===================== */
  add({
    id: "aki-hyperkalaemia-child", chapter: "aki-child", chapterTitle: "Acute Kidney Injury — Children & Neonates",
    title: "Peaked T waves", teaser: "A 6-year-old after days of diarrhoea has passed almost no urine. His creatinine looks only 'mildly' raised. Then the potassium comes back at 7.2 and the T waves are tall. Every dose is weight-based.", specialty: "Paediatrics", hue: 60, level: 3, diff: 3, band: 3,
    badge: "Calcium First", diagnosis: "Acute kidney injury with severe hyperkalaemia",
    patient: "Boy, 6 years, 20 kg", setting: "District hospital",
    vitals: { HR: "88", BP: "112/70", RR: "28", CRT: "3 s" }, start: 45, target: 80,
    objectives: [
      { t: "Recognise AKI in a child", stages: [3] },
      { t: "Treat hyperkalaemia by weight", stages: [4] },
      { t: "Fluids and nephrotoxins", stages: [5, 7] }
    ],
    pitfalls: [
      { id: "dose-error", t: "Dose errors." },
      { id: "nephrotoxin", t: "Nephrotoxins (gentamicin, NSAIDs)." },
      { id: "overload", t: "Fluid overload in oliguria." }
    ],
    intro: "<p>A 6-year-old (20 kg) has had <b>diarrhoea for 4 days</b> and has passed <b>almost no urine</b> today. He was given ibuprofen for fever.</p>",
    stages: [
      { type: "history", q: "Ask.", items: [
        { t: "Urine output", a: "<b>Almost none for 12 hours.</b>", k: "key", why: "Oliguria.", sec: "glance" },
        { t: "Medicines", a: "<b>Ibuprofen for fever.</b>", k: "key", why: "Nephrotoxin.", sec: "glance" },
        { t: "Blood in stool, pallor", a: "None.", k: "ok", why: "HUS.", sec: "glance" }
      ] },
      { type: "exam", q: "Examine.", items: [
        { t: "Hydration", a: "<b>Dry mucosa; CRT 3 s.</b>", k: "key", why: "Pre-renal cause.", sec: "manage" },
        { t: "Chest, liver", a: "Clear; liver not enlarged.", k: "key", why: "Overload baseline.", sec: "manage" },
        { t: "Bladder", a: "Not palpable.", k: "ok", why: "Obstruction.", sec: "glance" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Potassium, ECG", tier: 2, tat: 20, a: "<b>K 7.2; peaked T waves.</b>", k: "key", why: "Severe hyperkalaemia.", sec: "manage" },
        { t: "Creatinine", tier: 2, tat: 60, a: "<b>110 µmol/L (baseline ~40).</b>", k: "key", why: "Nearly 3× baseline.", sec: "glance" },
        { t: "Platelets, smear", tier: 2, tat: 60, a: "Normal.", k: "ok", why: "HUS.", sec: "glance" }
      ] },
      { type: "choose", tag: "AKI?", q: "Creatinine 110 in a 6-year-old — 'only mildly raised'?", sec: "glance",
        teach: "Children's creatinine is lower — a normal-looking number can hide kidney failure. KDIGO: rise ≥ 26.5 µmol/L in 48 h, ≥ 1.5× baseline in 7 days, or urine < 0.5 mL/kg/h for 6 h.",
        options: [
          { t: "Significant AKI — nearly three times his baseline with oliguria", ok: true, why: "He clearly meets KDIGO criteria.", ref: "KDIGO; chapter" },
          { t: "Normal adult range — not AKI", ok: false, harm: 25, why: "Children's creatinine is lower." },
          { t: "Lab error", ok: false, harm: 20, why: "Oliguria confirms real AKI." },
          { t: "Recheck next week", ok: false, harm: 25, why: "K 7.2 needs treatment now." }
        ] },
      { type: "choose", tag: "K 7.2", q: "Peaked T waves, 20 kg. Orders?", sec: "manage", heal: 15,
        teach: "Calcium gluconate 10% 0.68 mL/kg (20 kg → 13.6 mL, max 30) over 2–5 min if unstable; salbutamol 2.5 mg neb (≤ 25 kg); severe: glucose 10% 5 mL/kg (100 mL) then insulin 0.1 unit/kg (2 units); polystyrene; dialysis if refractory.",
        options: [
          { t: "Calcium gluconate 10% 13.6 mL IV, salbutamol 2.5 mg neb, 100 mL 10% glucose with 2 units insulin, glucose checks", ok: true, why: "Stabilises the heart and shifts potassium.", ref: "RCH Melbourne 2024" },
          { t: "Insulin 20 units", ok: false, harm: 35, pit: "dose-error", why: "A tenfold error — 0.1 unit/kg is 2 units." },
          { t: "Calcium gluconate 136 mL", ok: false, harm: 35, pit: "dose-error", why: "A tenfold error — max 30 mL." },
          { t: "Recheck potassium in the morning", ok: false, harm: 30, why: "Arrhythmia risk is immediate." }
        ] },
      { type: "choose", tag: "Fluids", q: "He's dry and oliguric. Fluid plan?", sec: "manage",
        teach: "If dehydrated: 10–20 mL/kg Ringer's lactate or saline, reassess after each bolus (HR, CRT, liver, crackles); stop at overload. Once stabilised in oliguric AKI: insensible losses (300–400 mL/m²/day) plus urine output; glucose-containing isotonic fluid.",
        options: [
          { t: "Bolus 200 mL (10 mL/kg), reassess liver and chest, then insensible losses plus urine output", ok: true, why: "Corrects deficit without overload.", ref: "Chapter" },
          { t: "Double maintenance fluids", ok: false, harm: 25, pit: "overload", why: "Oliguric kidneys can't excrete it." },
          { t: "No fluids at all", ok: false, harm: 20, why: "He is dehydrated and needs fluid." },
          { t: "Fluids with potassium", ok: false, harm: 25, why: "He's already hyperkalaemic." }
        ] },
      { type: "choose", tag: "Why?", q: "Why is potassium dangerous?", sec: "patho",
        teach: "High potassium reduces the resting membrane potential of heart cells → peaked T waves, wide QRS, arrhythmia, arrest. Calcium stabilises the membrane; insulin and salbutamol shift K into cells.",
        options: [
          { t: "It disturbs heart cell membranes, risking fatal arrhythmia", ok: true, why: "This explains giving calcium first.", ref: "Chapter" },
          { t: "It damages kidneys", ok: false, why: "The heart is what's at risk." },
          { t: "It lowers glucose", ok: false, why: "Its danger is the cardiac effect." },
          { t: "It isn't", ok: false, harm: 10, why: "A potassium of 7.2 can kill." }
        ] },
      { type: "choose", tag: "Drugs", q: "Fever tonight. What about ibuprofen and gentamicin?", sec: "manage",
        teach: "Stop nephrotoxins (gentamicin, NSAIDs); use paracetamol; adjust drug doses for kidney function.",
        options: [
          { t: "Stop ibuprofen; paracetamol for fever; avoid gentamicin; adjust doses for kidney function", ok: true, why: "Avoids further kidney injury.", ref: "Chapter" },
          { t: "Continue ibuprofen", ok: false, harm: 20, pit: "nephrotoxin", why: "NSAIDs worsen kidney injury." },
          { t: "Start gentamicin empirically", ok: false, harm: 20, pit: "nephrotoxin", why: "Gentamicin is nephrotoxic." },
          { t: "Double paracetamol dose", ok: false, harm: 15, why: "Use the standard dose only." }
        ] }
    ],
    debrief: `<ul><li><b>Children's creatinine is low</b> — compare with baseline; KDIGO criteria.</li>
      <li><b>Hyperkalaemia:</b> calcium gluconate 10% 0.68 mL/kg (max 30), salbutamol, glucose 5 mL/kg + insulin 0.1 unit/kg, polystyrene, dialysis.</li>
      <li><b>Fluids:</b> bolus if dry with reassessment; then insensible + urine output.</li>
      <li><b>Stop nephrotoxins</b> (NSAIDs, gentamicin).</li></ul>`
  });
})();
