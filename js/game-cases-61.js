/* Clinical Quest cases, set 61 (17 Dec 2026, session f75a768b): District MO trauma and surgery cases (band 3) —
   mandible fracture, elbow dislocation, clavicle fracture, patellar dislocation, surgical site infection.
   Every finding, threshold and dose is taken from the named chapter (js/pages/<chapter>.js) and its references. */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;

  /* ===================== 1. Mandible fracture ===================== */
  add({
    id: "mandible-punch-tsechu", chapter: "maxillofacial-fractures", chapterTitle: "Facial fractures (jaw, cheek, orbit and nose)",
    title: "My bite feels wrong", teaser: "A young man punched at a festival says his teeth don't meet properly; there's a step between his lower teeth and his lower lip is numb. Airway first — then the jaw.", specialty: "Maxillofacial surgery", hue: 25, level: 3, diff: 3, band: 3,
    badge: "Ask About the Bite", diagnosis: "Open mandible fracture through a tooth socket",
    patient: "Man, 24", setting: "District hospital emergency, Paro",
    vitals: { BP: "128/80", HR: "96", SpO2: "98%", GCS: "15" }, start: 50, target: 145,
    objectives: [
      { t: "Airway, C-spine and head first; recognise the mandible fracture", stages: [3] },
      { t: "Antibiotics for a socket fracture and referral", stages: [4] },
      { t: "Recognise an orbital blow-out", stages: [6] }
    ],
    pitfalls: [
      { id: "airway", t: "Skipping the airway check." },
      { id: "no-abx", t: "No antibiotics for an open fracture." },
      { id: "nose-blow", t: "Allowing nose blowing in blow-out." }
    ],
    intro: "<p>A 24-year-old was <b>punched in the jaw</b> at a festival. He says his <b>bite feels wrong</b>.</p>",
    stages: [
      { type: "history", q: "Ask.", items: [
        { t: "Bite", a: "<b>'My teeth don't meet like before.'</b>", k: "key", why: "Malocclusion = mandible fracture.", sec: "presentation" },
        { t: "Loss of consciousness, neck pain", a: "None.", k: "key", why: "Brain and C-spine first.", sec: "manage" },
        { t: "Alcohol", a: "Some ara.", k: "ok", why: "Clouds assessment.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine.", items: [
        { t: "Airway", a: "Talking clearly; no pooling blood.", k: "key", why: "Airway first.", sec: "manage" },
        { t: "Mouth", a: "<b>Step between lower premolars; gum torn over it; sublingual haematoma.</b>", k: "key", why: "Fracture open into the mouth.", sec: "presentation" },
        { t: "Lower lip sensation", a: "<b>Numb on the left.</b>", k: "key", why: "Inferior alveolar nerve (V3).", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "OPG or CT face", tier: 2, tat: 60, a: "<b>Fracture through the left premolar socket.</b>", k: "key", why: "Confirms an open fracture.", sec: "invest" }
      ] },
      { type: "choose", tag: "Diagnose", q: "Malocclusion, step in teeth, numb lip, sublingual haematoma.", sec: "glance",
        teach: "Airway first (bleeding, swelling, mobile midface); C-spine, brain and eyes. Suspect mandible fracture with malocclusion, a step in the teeth or a numb lower lip; sublingual haematoma suggests it.",
        options: [
          { t: "Mandible fracture (open through a socket), airway safe", ok: true, why: "Classic signs after assessing the airway.", ref: "Merck" },
          { t: "Dental pain only — analgesia", ok: false, harm: 20, why: "Malocclusion and numb lip mean fracture." },
          { t: "TMJ dislocation", ok: false, harm: 10, why: "Step in the teeth is a fracture." },
          { t: "Skip the airway — he's talking", ok: false, harm: 20, pit: "airway", why: "Always check airway, C-spine and head first." }
        ] },
      { type: "choose", tag: "Treat", q: "Plan?", sec: "manage", heal: 15,
        teach: "Analgesia, control bleeding, suture soft tissue, refer to oral-maxillofacial surgeon (Bhutan STG). Fracture through a tooth socket = open fracture → amoxicillin/ampicillin or clindamycin. Definitive: soft diet for minor stable fractures; MMF or ORIF by OMF.",
        options: [
          { t: "Analgesia, control bleeding, antibiotics (open socket fracture), soft diet, refer to OMF surgeon", ok: true, why: "Open fracture needs antibiotics and OMF care.", ref: "Bhutan STG; Merck" },
          { t: "No antibiotics — it's closed", ok: false, harm: 20, pit: "no-abx", why: "Through a socket it is open." },
          { t: "Wire the jaw yourself", ok: false, harm: 20, why: "MMF/ORIF by OMF surgeons." },
          { t: "Discharge with ibuprofen only", ok: false, harm: 20, why: "A jaw fracture needs OMF referral." }
        ] },
      { type: "choose", tag: "Why?", q: "Why is his lip numb?", sec: "patho",
        teach: "The fracture runs through the canal of the inferior alveolar nerve (V3), which supplies the lower lip and chin.",
        options: [
          { t: "The fracture injures the inferior alveolar nerve (V3)", ok: true, why: "V3 supplies lower lip and chin.", ref: "Chapter" },
          { t: "Swelling only", ok: false, why: "Nerve injury from the fracture." },
          { t: "Facial nerve palsy", ok: false, why: "The facial nerve is motor; this is sensory." },
          { t: "Alcohol", ok: false, why: "It is nerve injury from the fracture." }
        ] },
      { type: "choose", tag: "Another patient", scene: "<p><b>A student hit by a ball:</b> double vision looking up and a numb cheek.</p>", q: "Plan?", sec: "manage",
        teach: "Orbital floor fracture: full eye exam, CT orbits; no nose blowing; nasal decongestant 3 days; amoxicillin if sinusitis, diabetes or immunocompromise; refer. Urgent surgery for muscle entrapment (white-eyed blow-out in children with vomiting or bradycardia).",
        options: [
          { t: "Full eye exam, CT orbits, no nose blowing, decongestant 3 days, refer", ok: true, why: "This is blow-out care per the Bhutan STG.", ref: "Bhutan STG; Merck" },
          { t: "Blow the nose to clear blood", ok: false, harm: 25, pit: "nose-blow", why: "Forces air into the orbit." },
          { t: "Reassure — diplopia settles", ok: false, harm: 20, why: "Diplopia needs an eye exam and CT." },
          { t: "Ignore vomiting and bradycardia in a child", ok: false, harm: 30, why: "Suggests entrapment — urgent surgery." }
        ] }
    ],
    debrief: `<ul><li><b>Airway, C-spine, brain, eyes</b> first.</li>
      <li><b>Mandible:</b> malocclusion, step, numb lip; socket fracture = open → antibiotics; OMF referral.</li>
      <li><b>Orbital floor:</b> diplopia on upgaze, numb cheek → CT, no nose blowing, decongestant, refer.</li>
      <li><b>Child with vomiting/bradycardia</b> after blow-out → urgent surgery.</li></ul>`
  });

  /* ===================== 2. Elbow dislocation ===================== */
  add({
    id: "elbow-dislocation-cold-hand", chapter: "elbow-injuries", chapterTitle: "Elbow dislocation and elbow fractures (adults)",
    title: "A cold hand after a fall", teaser: "A 30-year-old fell on her outstretched hand from a ladder. Her elbow is deformed and her hand is pale and cool. Time is the enemy.", specialty: "Orthopaedics", hue: 210, level: 3, diff: 3, band: 3,
    badge: "Cold Hand, Reduce Now", diagnosis: "Posterior elbow dislocation with vascular compromise",
    patient: "Woman, 30, 60 kg", setting: "District hospital emergency, Wangdue",
    vitals: { BP: "124/78", HR: "104", SpO2: "99%", Pain: "9/10" }, start: 40, target: 145,
    objectives: [
      { t: "Recognise dislocation with vascular compromise", stages: [3] },
      { t: "Reduce urgently under sedation and recheck", stages: [4] },
      { t: "Recognise hidden fractures and instability", stages: [6] }
    ],
    pitfalls: [
      { id: "delay", t: "Waiting with a cold hand." },
      { id: "dose-error", t: "Sedation dose errors." },
      { id: "no-nv-check", t: "No neurovascular check after reduction." }
    ],
    intro: "<p>A 30-year-old fell from a ladder onto her outstretched hand. Her <b>elbow is deformed</b> and her <b>hand is pale and cool</b>.</p>",
    stages: [
      { type: "history", q: "Ask.", items: [
        { t: "Mechanism", a: "<b>Fell on outstretched hand, elbow hyperextended.</b>", k: "key", why: "Posterior dislocation mechanism.", sec: "patho" },
        { t: "Fasting", a: "Ate 3 hours ago.", k: "ok", why: "Sedation planning.", sec: "manage" }
      ] },
      { type: "exam", q: "Examine.", items: [
        { t: "Radial pulse", a: "<b>Absent; hand pale, cool.</b>", k: "key", why: "Brachial artery compromise.", sec: "presentation" },
        { t: "Ulnar and median nerves", a: "<b>Tingling little finger.</b>", k: "key", why: "Nerve check before reduction.", sec: "presentation" },
        { t: "Elbow shape", a: "Olecranon prominent behind.", k: "ok", why: "Posterior dislocation.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "X-ray elbow", tier: 2, tat: 30, a: "<b>Posterior dislocation; no obvious fracture.</b>", k: "key", why: "Confirms; don't delay reduction for it with a cold hand.", sec: "invest" }
      ] },
      { type: "choose", tag: "Recognise", q: "Deformed elbow, absent radial pulse, cold hand.", sec: "glance",
        teach: "Most elbow dislocations are posterior — check ulnar/median nerves and brachial artery. Dislocated elbow with a cold hand: immediate reduction and vascular review.",
        options: [
          { t: "Posterior elbow dislocation with vascular compromise — reduce immediately", ok: true, why: "Ischaemic hand cannot wait.", ref: "Merck" },
          { t: "Splint and refer for reduction tomorrow", ok: false, harm: 35, pit: "delay", why: "Cold hand needs immediate reduction." },
          { t: "Radial head fracture — sling", ok: false, harm: 25, why: "Deformity and absent pulse = dislocation." },
          { t: "Wait for CT", ok: false, harm: 25, pit: "delay", why: "Reduce first; imaging can follow." }
        ] },
      { type: "choose", tag: "Reduce", q: "60 kg. Sedation and technique?", sec: "manage", heal: 15,
        teach: "Analgesia/sedation (ketamine 1–1.5 mg/kg IV where trained: 60 kg → 60–90 mg); gentle sustained traction with forearm supinated; check stability and neurovascular status; X-ray; posterior splint at 90° for up to 1 week then movement.",
        options: [
          { t: "Ketamine 60–90 mg IV (1–1.5 mg/kg) by trained staff; gentle traction, forearm supinated; recheck pulse and nerves; X-ray; splint at 90°", ok: true, why: "Correct dose, technique and checks.", ref: "Merck" },
          { t: "Ketamine 600 mg IV", ok: false, harm: 35, pit: "dose-error", why: "Tenfold — 1–1.5 mg/kg is 60–90 mg." },
          { t: "Forceful jerk without sedation", ok: false, harm: 25, why: "Gentle sustained traction under sedation." },
          { t: "Reduce and skip the pulse recheck", ok: false, harm: 25, pit: "no-nv-check", why: "Neurovascular check after reduction." }
        ] },
      { type: "choose", tag: "Why?", q: "How does this dislocate?", sec: "patho",
        teach: "Fall on outstretched hand with hyperextension → posterior dislocation; axial load → radial head fracture; direct fall on the elbow → olecranon fracture.",
        options: [
          { t: "Hyperextension on a fall drives the forearm bones backward", ok: true, why: "Mechanism of posterior dislocation.", ref: "Merck" },
          { t: "Direct blow on the elbow tip", ok: false, why: "That causes olecranon fracture." },
          { t: "Twisting the wrist", ok: false, why: "Hyperextension mechanism." },
          { t: "Muscle spasm", ok: false, why: "Hyperextension mechanism." }
        ] },
      { type: "choose", tag: "After", q: "Pulse returns. Post-reduction X-ray shows a raised anterior fat pad; elbow re-dislocates in extension.", sec: "manage",
        teach: "A raised anterior or any posterior fat pad without visible fracture suggests a hidden fracture. Elbow that re-dislocates in extension after reduction is unstable → orthopaedics. Avoid long splints (stiffness).",
        options: [
          { t: "Treat as hidden fracture and unstable elbow — splint and urgent orthopaedics", ok: true, why: "Fat pad and instability need ortho.", ref: "Merck" },
          { t: "Ignore the fat pad", ok: false, harm: 20, why: "Fat pad suggests a hidden fracture." },
          { t: "Plaster for 6 weeks", ok: false, harm: 20, why: "Long immobilisation causes stiffness." },
          { t: "Discharge — pulse is back", ok: false, harm: 25, why: "Unstable elbow needs orthopaedics." }
        ] }
    ],
    debrief: `<ul><li><b>Most elbow dislocations are posterior;</b> check brachial artery, ulnar, median, radial nerves.</li>
      <li><b>Cold hand → immediate reduction;</b> ketamine 1–1.5 mg/kg; gentle traction, forearm supinated.</li>
      <li><b>Recheck</b> pulse and nerves; X-ray; splint 90° up to 1 week.</li>
      <li><b>Fat pad</b> = hidden fracture; re-dislocation in extension = unstable → ortho.</li></ul>`
  });

  /* ===================== 3. Clavicle fracture ===================== */
  add({
    id: "clavicle-tree-boy", chapter: "clavicle-fractures", chapterTitle: "Clavicle, AC joint and proximal humerus injuries",
    title: "Fell from the walnut tree", teaser: "A 12-year-old fell from a walnut tree onto his shoulder. The X-ray shows a mid-shaft clavicle fracture. His grandmother wants a tight figure-of-eight bandage. A sling will do better.", specialty: "Orthopaedics", hue: 90, level: 3, diff: 2, band: 3,
    badge: "Sling, Not Figure-8", diagnosis: "Midshaft clavicle fracture",
    patient: "Boy, 12, 38 kg", setting: "District hospital, Trashiyangtse",
    vitals: { HR: "98", BP: "112/70", SpO2: "99%", Pain: "7/10" }, start: 55, target: 145,
    objectives: [
      { t: "Recognise the clavicle fracture and check skin and nerves", stages: [3] },
      { t: "Sling, analgesia, no figure-of-eight", stages: [4] },
      { t: "Know when to refer urgently", stages: [6] }
    ],
    pitfalls: [
      { id: "fig8", t: "Using a figure-of-eight bandage." },
      { id: "tented", t: "Missing tented skin." },
      { id: "dose-error", t: "Dose errors." }
    ],
    intro: "<p>A 12-year-old (38 kg) fell from a walnut tree onto his shoulder. He holds his arm to his chest.</p>",
    stages: [
      { type: "history", q: "Ask.", items: [
        { t: "Mechanism", a: "<b>Landed on the shoulder.</b>", k: "key", why: "Typical clavicle mechanism.", sec: "patho" },
        { t: "Numbness or weakness", a: "None.", k: "ok", why: "Neurovascular injury.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine.", items: [
        { t: "Clavicle", a: "<b>Midshaft deformity and tenderness; skin intact, not tented.</b>", k: "key", why: "Check the skin.", sec: "presentation" },
        { t: "Radial pulse and hand", a: "<b>Normal.</b>", k: "key", why: "Neurovascular check.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "X-ray clavicle", tier: 2, tat: 30, a: "<b>Midshaft fracture, mildly displaced.</b>", k: "key", why: "About 80% are middle third.", sec: "glance" }
      ] },
      { type: "choose", tag: "Diagnose", q: "Midshaft clavicle fracture, skin intact, NV normal.", sec: "glance",
        teach: "About 80% of clavicle fractures are middle third and heal in a simple sling. Check skin and neurovascular status; tented skin needs immediate orthopaedic consultation.",
        options: [
          { t: "Uncomplicated midshaft clavicle fracture", ok: true, why: "Skin and neurovascular status are intact.", ref: "Merck" },
          { t: "Open fracture — theatre", ok: false, harm: 10, why: "The skin is intact, so it is closed." },
          { t: "Shoulder dislocation", ok: false, harm: 10, why: "X-ray shows a clavicle fracture." },
          { t: "Just a bruise", ok: false, harm: 15, why: "The X-ray shows a clavicle fracture." }
        ] },
      { type: "choose", tag: "Treat", q: "38 kg. Plan?", sec: "manage", heal: 15,
        teach: "Sling for comfort 2–4 weeks (2–3 in a child per scenario); gentle movement as pain allows; figure-of-eight bandages are no better. Paracetamol 15 mg/kg (38 kg → about 570 mg) and ibuprofen 10 mg/kg (380 mg).",
        options: [
          { t: "Triangular sling 2–3 weeks; paracetamol ~570 mg (15 mg/kg) and ibuprofen ~380 mg (10 mg/kg); gentle movement", ok: true, why: "Sling heals it; weight-based analgesia.", ref: "Merck" },
          { t: "Tight figure-of-eight bandage", ok: false, harm: 15, pit: "fig8", why: "No better and uncomfortable." },
          { t: "Paracetamol 5,700 mg", ok: false, harm: 35, pit: "dose-error", why: "Tenfold — 15 mg/kg is about 570 mg." },
          { t: "Surgery for all clavicle fractures", ok: false, harm: 10, why: "Most clavicle fractures heal in a sling." }
        ] },
      { type: "choose", tag: "Why?", q: "Why does a clavicle break this way?", sec: "patho",
        teach: "A fall onto the shoulder or outstretched hand loads young bone → clavicle fracture; a blow to the acromion → AC tear; osteoporotic bone → humeral neck fracture.",
        options: [
          { t: "Force from landing on the shoulder passes along the clavicle", ok: true, why: "This is the mechanism in young bone.", ref: "Chapter" },
          { t: "Osteoporosis", ok: false, why: "That's the older patient's humeral neck." },
          { t: "Muscle pull", ok: false, why: "It was a fall onto the shoulder." },
          { t: "Infection", ok: false, why: "This is a traumatic fracture." }
        ] },
      { type: "choose", tag: "Red flags", scene: "<p><b>Another patient:</b> the skin over a clavicle fracture spike is white and tight.</p>", q: "Now?", sec: "manage",
        teach: "Tented skin needs immediate orthopaedic consultation. Refer: tented/open skin, neurovascular injury, displaced lateral clavicle, displaced multi-part humerus. Elderly humeral neck: sling, early pendulums, bone health.",
        options: [
          { t: "Tented skin — urgent orthopaedic referral", ok: true, why: "Skin may break, making it open.", ref: "Merck" },
          { t: "Sling and review in 2 weeks", ok: false, harm: 25, pit: "tented", why: "Tented skin needs urgent orthopaedics." },
          { t: "Push the spike down and bandage", ok: false, harm: 25, why: "Orthopaedics, not manipulation." },
          { t: "Figure-of-eight bandage", ok: false, harm: 20, pit: "fig8", why: "Doesn't help; tented skin needs ortho." }
        ] }
    ],
    debrief: `<ul><li><b>~80% clavicle fractures</b> are midshaft and heal in a sling.</li>
      <li><b>Figure-of-eight</b> is no better.</li>
      <li><b>Check skin and NV;</b> tented skin → urgent orthopaedics.</li>
      <li><b>Elderly humeral neck:</b> sling, early pendulums, bone health.</li></ul>`
  });

  /* ===================== 4. Patellar dislocation ===================== */
  add({
    id: "patella-dance-spin", chapter: "patellar-dislocation", chapterTitle: "Patellar (kneecap) dislocation",
    title: "Knee stuck bent after a spin", teaser: "A 15-year-old dancer spun at a school show and her knee locked bent, with her kneecap sitting on the outside. A simple manoeuvre fixes it — and an X-ray afterwards still matters.", specialty: "Orthopaedics", hue: 330, level: 3, diff: 2, band: 3,
    badge: "Extend and Push Medially", diagnosis: "Lateral patellar dislocation",
    patient: "Girl, 15, 45 kg", setting: "District hospital emergency, Bumthang",
    vitals: { HR: "108", BP: "116/72", SpO2: "99%", Pain: "8/10" }, start: 55, target: 145,
    objectives: [
      { t: "Recognise lateral patellar dislocation", stages: [3] },
      { t: "Reduce, X-ray and rehabilitate", stages: [4] },
      { t: "Know when to refer", stages: [6] }
    ],
    pitfalls: [
      { id: "no-xray", t: "No X-ray after reduction." },
      { id: "push-wrong", t: "Pushing the patella laterally." },
      { id: "dose-error", t: "Dose errors." }
    ],
    intro: "<p>A 15-year-old (45 kg) spun during a school dance; her <b>knee is stuck bent</b> and the <b>kneecap sits on the outside</b>.</p>",
    stages: [
      { type: "history", q: "Ask.", items: [
        { t: "Mechanism", a: "<b>Twisted on a planted foot with the knee bent.</b>", k: "key", why: "Classic mechanism.", sec: "patho" },
        { t: "Previous dislocations", a: "First time.", k: "key", why: "Recurrence needs orthopaedics.", sec: "manage" }
      ] },
      { type: "exam", q: "Examine.", items: [
        { t: "Knee", a: "<b>Held bent; patella visible laterally.</b>", k: "key", why: "Lateral dislocation.", sec: "presentation" },
        { t: "Foot pulses", a: "Normal.", k: "ok", why: "NV check.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Post-reduction X-ray", tier: 2, tat: 30, a: "<b>No osteochondral fragment.</b>", k: "key", why: "Always X-ray after.", sec: "glance" }
      ] },
      { type: "choose", tag: "Recognise", q: "Knee bent, patella lateral after a twist.", sec: "glance",
        teach: "Patellar dislocations are almost always lateral. Mechanism: foot planted, femur rotates internally, quadriceps contracts; medial patellofemoral ligament tears.",
        options: [
          { t: "Lateral patellar dislocation", ok: true, why: "Patellar dislocation is almost always lateral.", ref: "Merck" },
          { t: "Knee dislocation — vascular emergency", ok: false, harm: 10, why: "The patella, not the tibiofemoral joint." },
          { t: "Meniscus tear only", ok: false, harm: 15, why: "Patella visibly displaced." },
          { t: "Fracture of the femur", ok: false, harm: 10, why: "Patella displaced laterally." }
        ] },
      { type: "choose", tag: "Reduce", q: "45 kg. Reduction and analgesia?", sec: "manage", heal: 15,
        teach: "Analgesia (paracetamol 15 mg/kg, ibuprofen 10 mg/kg; morphine 0.1 mg/kg IV rarely needed). Flex the hip, gently extend the knee while pushing the patella medially. X-ray even if already reduced. Brace 1–3 weeks, weight-bear as able, then quadriceps (VMO) and hip abductor physiotherapy.",
        options: [
          { t: "Ibuprofen 450 mg (10 mg/kg); flex hip, extend knee pushing patella medially; X-ray; brace; physio", ok: true, why: "Correct manoeuvre, dose and follow-up.", ref: "Merck" },
          { t: "Push the patella further laterally", ok: false, harm: 20, pit: "push-wrong", why: "Push medially while extending." },
          { t: "Reduce and skip the X-ray", ok: false, harm: 15, pit: "no-xray", why: "X-ray for osteochondral fracture." },
          { t: "Morphine 4.5 mg/kg", ok: false, harm: 35, pit: "dose-error", why: "Massive overdose — 0.1 mg/kg titrated." }
        ] },
      { type: "choose", tag: "Why?", q: "Why X-ray after reduction?", sec: "patho",
        teach: "On reduction the patella strikes the lateral femoral condyle → osteochondral fracture.",
        options: [
          { t: "The patella can chip the femoral condyle as it relocates", ok: true, why: "Osteochondral fragments need surgery.", ref: "Merck" },
          { t: "To check for arthritis", ok: false, why: "It looks for an osteochondral fracture." },
          { t: "Routine only", ok: false, why: "It is looking for a bone fragment." },
          { t: "To see the ligament", ok: false, why: "X-ray shows bone fragments." }
        ] },
      { type: "choose", tag: "Refer", q: "Which of these needs orthopaedics?", sec: "manage",
        teach: "Orthopaedics: osteochondral fragment, loose body, recurrence. A knee that went out and back with large tense swelling → X-ray, refer (possible osteochondral fracture). Third dislocation this year → stabilisation.",
        options: [
          { t: "Tense haemarthrosis, a fragment on X-ray, or recurrent dislocations", ok: true, why: "Each suggests fragment or instability.", ref: "Merck" },
          { t: "None — physiotherapy fixes everything", ok: false, harm: 15, why: "Fragments and recurrence need surgery." },
          { t: "Only if she can't walk", ok: false, harm: 15, why: "Refer for fragment or recurrence." },
          { t: "Every first dislocation", ok: false, harm: 5, why: "Uncomplicated first dislocations are rehabbed." }
        ] }
    ],
    debrief: `<ul><li><b>Almost always lateral;</b> twist on a planted foot.</li>
      <li><b>Reduce:</b> flex hip, extend knee, push patella medially.</li>
      <li><b>Always X-ray</b> for osteochondral fracture; brace and quadriceps physio.</li>
      <li><b>Refer:</b> fragment, loose body, tense haemarthrosis, recurrence.</li></ul>`
  });

  /* ===================== 5. Surgical site infection ===================== */
  add({
    id: "ssi-caesarean-day5", chapter: "surgical-site-infection", chapterTitle: "Surgical site infection (wound infection after surgery)",
    title: "Day 5 wound with pus", teaser: "Five days after a caesarean, a mother's wound is red and leaking pus. Antibiotics alone won't fix it. And your surgical colleague's habit of 7-day courses after hernia repair needs a word.", specialty: "Surgery", hue: 0, level: 3, diff: 3, band: 3,
    badge: "Open, Drain, Then Treat", diagnosis: "Superficial surgical site infection after caesarean",
    patient: "Woman, 28, day 5 post caesarean", setting: "District hospital, Gelephu",
    vitals: { Temp: "38.3 °C", HR: "102", BP: "116/74", RR: "18" }, start: 50, target: 145,
    objectives: [
      { t: "Recognise SSI", stages: [3] },
      { t: "Open, drain, swab and treat", stages: [4] },
      { t: "Use prophylaxis correctly", stages: [6] }
    ],
    pitfalls: [
      { id: "abx-only", t: "Antibiotics without drainage." },
      { id: "long-prophylaxis", t: "Long 'prophylactic' courses." },
      { id: "no-redose", t: "No repeat dose in long surgery." }
    ],
    intro: "<p>Day 5 after a caesarean, a 28-year-old's wound is <b>red, swollen and leaking pus</b>; temperature 38.3 °C.</p>",
    stages: [
      { type: "history", q: "Ask.", items: [
        { t: "Risk factors", a: "<b>Diabetes in pregnancy; BMI 32.</b>", k: "key", why: "Diabetes and obesity raise SSI risk.", sec: "patho" },
        { t: "Breastfeeding", a: "Yes.", k: "ok", why: "Choose compatible antibiotics.", sec: "populations" }
      ] },
      { type: "exam", q: "Examine.", items: [
        { t: "Wound", a: "<b>Red, tender, fluctuant at one end; pus.</b>", k: "key", why: "Collection to drain.", sec: "presentation" },
        { t: "Abdomen", a: "Soft; uterus involuting; no peritonism.", k: "key", why: "Excludes deeper infection.", sec: "ddx" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Wound swab", tier: 2, tat: 2880, a: "Sent.", k: "key", why: "Guides antibiotics.", sec: "invest" },
        { t: "Glucose", tier: 1, tat: 2, a: "<b>11.8 mmol/L.</b>", k: "ok", why: "Control sugar to heal.", sec: "patho" }
      ] },
      { type: "choose", tag: "Recognise", q: "Day 5, red wound with pus, fever.", sec: "presentation",
        teach: "SSI signs: redness, swelling, pain, discharge, wound opening, fever — usually day 3–10. Risk rises with diabetes, obesity, smoking, hypothermia and long operations.",
        options: [
          { t: "Superficial surgical site infection", ok: true, why: "Typical timing and signs.", ref: "NICE NG125" },
          { t: "Normal healing", ok: false, harm: 25, why: "Pus and fever are infection." },
          { t: "Allergy to dressing", ok: false, harm: 15, why: "Pus and fever mean infection." },
          { t: "Endometritis only", ok: false, harm: 10, why: "The wound itself is infected." }
        ] },
      { type: "choose", tag: "Treat", q: "Plan?", sec: "manage", heal: 15,
        teach: "Open the wound and drain pus; swab; antibiotics to cover likely organisms (NEML: cloxacillin, co-amoxiclav, cefazolin); dressings; control glucose.",
        options: [
          { t: "Open and drain the collection, swab, antibiotics for likely organisms, dressings, control glucose", ok: true, why: "Drainage is the key treatment.", ref: "NICE NG125" },
          { t: "Antibiotics only; leave closed", ok: false, harm: 25, pit: "abx-only", why: "Pus must be drained, not just treated." },
          { t: "Resuture over the pus", ok: false, harm: 30, why: "Suturing over pus traps infection." },
          { t: "Topical cream only", ok: false, harm: 20, why: "Fluctuant collection needs drainage." }
        ] },
      { type: "choose", tag: "Why?", q: "Where do SSI organisms come from?", sec: "patho",
        teach: "Skin and viscus organisms enter the wound; risk rises with diabetes, obesity, smoking, hypothermia and long operations.",
        options: [
          { t: "Skin and viscus organisms entering the wound, helped by diabetes and obesity", ok: true, why: "Explains the prevention bundle.", ref: "Chapter" },
          { t: "Only from the hospital air", ok: false, why: "Skin and viscus organisms." },
          { t: "From breastfeeding", ok: false, why: "It comes from wound contamination." },
          { t: "From the suture material alone", ok: false, why: "Skin and viscus organisms." }
        ] },
      { type: "choose", tag: "Prophylaxis", q: "Which prophylaxis practice is right?", sec: "manage",
        teach: "Prophylaxis for clean surgery with implant, clean-contaminated and contaminated surgery — single IV dose at induction, repeat if long; not routinely for clean surgery. A 4-hour laparotomy needs a repeat cefazolin dose. Clippers not razors; alcoholic chlorhexidine skin prep; shower after 48 h.",
        options: [
          { t: "Single dose at induction, repeat in a 4-hour laparotomy; no 7-day 'prophylaxis' after hernia; clippers; chlorhexidine-alcohol", ok: true, why: "Prevents SSI without driving resistance.", ref: "NICE NG125" },
          { t: "7 days of antibiotics after every hernia repair", ok: false, harm: 20, pit: "long-prophylaxis", why: "Not indicated (NICE); drives resistance." },
          { t: "No repeat dose however long the operation", ok: false, harm: 20, pit: "no-redose", why: "Repeat in long operations." },
          { t: "Shave the skin with a razor the night before", ok: false, harm: 15, why: "No razors — use clippers on the day." }
        ] }
    ],
    debrief: `<ul><li><b>SSI:</b> redness, pus, fever, usually day 3–10.</li>
      <li><b>Open and drain,</b> swab, antibiotics for likely organisms, control glucose.</li>
      <li><b>Prophylaxis:</b> single dose at induction, repeat if long; not routinely for clean surgery.</li>
      <li><b>Bundle:</b> clippers, chlorhexidine-alcohol, normothermia; shower after 48 h.</li></ul>`
  });
})();
