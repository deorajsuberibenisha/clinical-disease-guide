/* Clinical Quest cases, set 272 (19 Dec 2026, session f75a768b): CONSULTANT band 6 — sports and pelvic soft tissue.
   A one-sided heel pain with night pain in a 6-year-old (not Sever), a recruit's shin pain that is a stress fracture,
   a hamstring "pop" at the buttock crease (avulsion), tailbone pain that is a pilonidal sinus or a cancer, and
   buttock pain with foot drop that is not piriformis syndrome. Every finding, threshold and dose is taken from the
   named chapter (js/pages/<chapter>.js); points not in it are labelled STANDARD (not in chapter). */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;

  /* ===================== 1. Sever vs red flags ===================== */
  add({
    id: "sever-10y-footballer-vs-6y-night-pain", chapter: "sever-disease", chapterTitle: "Sever disease (heel pain in active children)",
    title: "Two children with heel pain", teaser: "A 10-year-old footballer who walks 5 km to school has pain at the backs of both heels after games, better with rest. Squeezing the heel sides hurts. His 6-year-old cousin has one painful heel that wakes her at night, with a low fever for a week.", specialty: "Paediatrics / Sports", hue: 120, level: 3, diff: 5, band: 6,
    badge: "Squeeze the Heel", diagnosis: "Sever disease (cousin: suspected calcaneal osteomyelitis)",
    patient: "Boy, 10 (and girl, 6)", setting: "Paediatric OPD, district hospital",
    vitals: { "Squeeze test": "positive both", Calves: "tight", Fever: "none (boy)", Cousin: "night pain, fever" }, start: 55, target: 65,
    decay: { grace: 65, every: 5, drop: 3, why: "Missed osteomyelitis destroys bone; overtreated Sever stops a child playing." },
    objectives: [
      { t: "Recognise Sever", stages: [3, 4] },
      { t: "Manage", stages: [5, 6] },
      { t: "Red flags", stages: [7] }
    ],
    pitfalls: [
      { id: "xray", t: "Unneeded imaging or injection." },
      { id: "miss", t: "Missing red flags." }
    ],
    intro: "<p>Activity-related <b>bilateral heel pain</b> in a 10-year-old; a <b>6-year-old with night pain and fever</b>.</p>",
    stages: [
      { type: "history", q: "Ask (boy).", hint: "Each step takes about 1 minute.", items: [
        { t: "Age, sports, timing, night pain, fever, trauma, other joints", a: "<b>Football 5 days a week in studded boots; growth spurt this year; pain during and after play, better with rest; no night pain, fever, trauma or other joint pain.</b>", k: "key", min: 1, why: "Active child in a growth spurt; red flags absent.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine (boy).", hint: "Each step takes about 1 minute.", items: [
        { t: "Heel squeeze, calf tightness, tiptoe, swelling", a: "<b>Tender back and sides of both heels; squeeze test positive; tight calves; pain on tiptoe; no redness.</b>", k: "key", min: 1, why: "Positive squeeze, tight calves (expert opinion).", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests (boy).", items: [
        { t: "None for typical cases", tier: 1, tat: 5, a: "<b>No investigations needed.</b>", k: "key", why: "No tests for typical Sever disease.", sec: "invest" }
      ] },
      { type: "choose", tag: "Diagnosis", q: "The boy?", sec: "glance",
        teach: "Sever: heel pain in children 8–12 during rapid growth, uncommon after 15; very active; tender heel sides; tight calves pull on the calcaneal growth plate.",
        options: [
          { t: "Sever disease", ok: true, why: "Active 10-year-old in a growth spurt with positive heel squeeze.", ref: "Sever chapter (healthdirect)" },
          { t: "Plantar fasciitis", ok: false, harm: 10, why: "Plantar fasciitis is under the heel and rare in children." },
          { t: "Achilles tendinopathy", ok: false, harm: 10, why: "Pain would be above the heel." },
          { t: "Juvenile arthritis", ok: false, harm: 10, why: "No other joints or morning stiffness." }
        ] },
      { type: "choose", tag: "Mechanism", q: "Explain it to his parents.", sec: "patho",
        teach: "Bones lengthen faster than calf muscles and Achilles tendon, which tighten and pull on the weaker calcaneal growth plate. Resolves.",
        options: [
          { t: "Fast bone growth makes the calf tight, pulling on the heel growth plate; it resolves", ok: true, why: "The chapter's mechanism and outlook.", ref: "Sever chapter (healthdirect)" },
          { t: "Permanent heel damage", ok: false, harm: 15, why: "Sever disease resolves with growth." },
          { t: "A bone infection", ok: false, harm: 15, pit: "miss", why: "No fever or night pain in him." },
          { t: "Caused by walking to school", ok: false, harm: 10, why: "Activity contributes; growth is the root cause." }
        ] },
      { type: "choose", tag: "Treat", multi: true, q: "Plan — select all.", sec: "manage",
        teach: "Reduce running/jumping while painful, continue swimming/cycling; ice after activity; paracetamol or ibuprofen; daily calf stretches; cushioned heel pads; avoid studded shoes; return as pain allows. No injections.",
        options: [
          { t: "Cut back running/jumping while painful; swimming or cycling instead", ok: true, why: "Load management is first-line.", ref: "Sever chapter (healthdirect)" },
          { t: "Ice after activity; daily calf stretches; heel pads; no studded boots", ok: true, why: "Listed self-care measures.", ref: "Sever chapter (healthdirect)" },
          { t: "Return to sport as pain allows", ok: true, why: "Listed return-to-play advice.", ref: "Sever chapter (healthdirect)" },
          { t: "Steroid injection into the heel", ok: false, harm: 25, pit: "xray", why: "No injections in Sever disease." }
        ] },
      { type: "choose", tag: "X-ray?", q: "His mother asks for an X-ray.", sec: "invest",
        teach: "None for typical cases. X-ray if red flags: night pain, pain at rest, fever, swelling/redness, under 7 or over 15, trauma, one-sided and not improving.",
        options: [
          { t: "Not needed — typical with no red flags", ok: true, why: "The chapter recommends no tests in typical cases.", ref: "Sever chapter (healthdirect)" },
          { t: "MRI both heels", ok: false, harm: 15, pit: "xray", why: "No imaging is needed for typical Sever." },
          { t: "Bone scan", ok: false, harm: 15, pit: "xray", why: "A bone scan is unnecessary radiation." },
          { t: "X-ray every 3 months", ok: false, harm: 15, pit: "xray", why: "Not needed for typical cases." }
        ] },
      { type: "choose", tag: "Cousin", q: "The 6-year-old with one-sided night pain and fever?", sec: "ddx",
        teach: "Red flags: night pain, rest pain, fever, swelling, under 7 or over 15, one-sided not improving. Osteomyelitis/bone tumour: night pain, fever, constant pain.",
        options: [
          { t: "Not Sever — red flags (under 7, night pain, fever): X-ray, bloods, think osteomyelitis", ok: true, why: "Several red flags point beyond Sever.", ref: "Sever chapter (expert opinion)" },
          { t: "Sever — heel pads", ok: false, harm: 30, pit: "miss", why: "She is under 7 with fever and night pain." },
          { t: "Ibuprofen and review in a month", ok: false, harm: 25, pit: "miss", why: "Infection can destroy bone." },
          { t: "Calf stretches", ok: false, harm: 25, pit: "miss", why: "Stretches would miss osteomyelitis." }
        ] }
    ],
    debrief: `<ul><li>Sever: 8–12 years, active, growth spurt; <b>positive heel squeeze</b>, tight calves.</li>
      <li>No tests; reduce impact, ice, stretches, heel pads, no studs; no injections; resolves.</li>
      <li><b>Red flags → X-ray</b>: night/rest pain, fever, swelling, &lt; 7 or &gt; 15, trauma, one-sided not improving.</li></ul>`
  });

  /* ===================== 2. Shin splints vs stress fracture ===================== */
  add({
    id: "shin-recruit-point-tender-rest-pain", chapter: "shin-splints", chapterTitle: "Shin Splints (Medial Tibial Stress Syndrome)",
    title: "The recruit with shin pain at night", teaser: "A 19-year-old woman police recruit started running 10 km a day on hard roads 5 weeks ago in worn shoes. Both inner shins ached at first; now one spot on her left shin hurts even at rest and at night. Her periods stopped 4 months ago and she has been dieting.", specialty: "Sports medicine", hue: 130, level: 3, diff: 5, band: 6,
    badge: "One Finger Point", diagnosis: "Tibial stress fracture (female athlete triad) on a background of shin splints",
    patient: "Woman, 19", setting: "Police training centre clinic",
    vitals: { Tenderness: "focal, left tibia", "Rest pain": "yes", Periods: "absent 4 months", BMI: "17.5" }, start: 55, target: 65,
    decay: { grace: 65, every: 5, drop: 3, why: "Continued running on a stress fracture can complete the break." },
    objectives: [
      { t: "Shin splints or fracture", stages: [3, 4] },
      { t: "Treat", stages: [5, 6] },
      { t: "Compartments and prevention", stages: [7] }
    ],
    pitfalls: [
      { id: "run", t: "Running through a stress fracture." },
      { id: "triad", t: "Missing the female athlete triad." }
    ],
    intro: "<p>Diffuse shin ache became <b>focal pain at rest</b>; <b>amenorrhoea</b> and dieting.</p>",
    stages: [
      { type: "history", q: "Ask.", hint: "Each step takes about 1 minute.", items: [
        { t: "Training change, shoes, surface, rest pain, periods, diet", a: "<b>Sudden jump to 10 km/day on roads; shoes over 600 km old; focal left shin pain at rest and at night; amenorrhoea 4 months; restricting food.</b>", k: "key", min: 1, why: "Training errors, worn shoes; rest pain → stress fracture; triad.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine.", hint: "Each step takes about 1 minute.", items: [
        { t: "Tenderness pattern, swelling, compartments", a: "<b>Right shin: diffuse posteromedial tenderness. Left shin: one finger-point tender spot on the tibia; compartments soft; no numbness.</b>", k: "key", min: 1, why: "Diffuse = shin splints; focal bony = stress fracture.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "X-ray; MRI if X-ray normal", tier: 3, tat: 240, a: "<b>X-ray normal; MRI: left tibial stress fracture; right shin periosteal oedema (MTSS).</b>", k: "key", why: "X-ray usually normal; MRI if stress fracture suspected.", sec: "invest" }
      ] },
      { type: "choose", tag: "Which", q: "Left shin?", sec: "ddx",
        teach: "Shin splints: pain at start of exercise easing as it continues; diffuse posteromedial tenderness. Stress fracture: focal bony tenderness, pain at rest. One finger-point tender spot → treat as stress fracture.",
        options: [
          { t: "Tibial stress fracture — focal tenderness and rest pain", ok: true, why: "The chapter's warning signs.", ref: "Shin splints chapter [1]" },
          { t: "Shin splints — keep running", ok: false, harm: 25, pit: "run", why: "Rest pain means fracture." },
          { t: "Acute compartment syndrome", ok: false, harm: 10, why: "Her leg compartments are soft." },
          { t: "Muscle cramp", ok: false, harm: 10, why: "There is focal bony tenderness, not cramp." }
        ] },
      { type: "choose", tag: "Triad", q: "Why does her history matter?", sec: "populations",
        teach: "Female athletes with recurrent bony pain: check menstrual history and diet (female athlete triad).",
        options: [
          { t: "Amenorrhoea plus dieting — the female athlete triad weakens bone", ok: true, why: "The chapter flags the triad.", ref: "Shin splints chapter" },
          { t: "Irrelevant", ok: false, harm: 20, pit: "triad", why: "Low energy and amenorrhoea weaken bone." },
          { t: "Encourage more dieting for speed", ok: false, harm: 25, pit: "triad", why: "More dieting worsens bone health." },
          { t: "Periods always stop with training — normal", ok: false, harm: 20, pit: "triad", why: "Amenorrhoea needs assessment." }
        ] },
      { type: "choose", tag: "Treat", multi: true, q: "Plan — select all.", sec: "manage",
        teach: "Stress fracture: imaging, rest. Shin splints: stop running until pain-free (often 2–4 weeks), ice, NSAID (ibuprofen 400 mg TDS with food), calf stretches, cross-train (swimming, cycling), gradual return, supportive shoes, softer surfaces.",
        options: [
          { t: "Rest from running; cross-train with swimming or cycling", ok: true, why: "Listed non-impact alternatives.", ref: "Shin splints chapter [1]" },
          { t: "Replace worn shoes; run on grass or earth tracks; gradual return", ok: true, why: "Listed prevention measures.", ref: "Shin splints chapter [1][2]" },
          { t: "Address diet and periods (triad)", ok: true, why: "Listed for female athletes.", ref: "Shin splints chapter" },
          { t: "Continue 10 km/day with painkillers", ok: false, harm: 30, pit: "run", why: "Risks a complete fracture." }
        ] },
      { type: "choose", tag: "Dose", q: "Ibuprofen dose for her right shin?", sec: "drugs",
        teach: "Ibuprofen 400 mg three times daily with food.",
        options: [
          { t: "400 mg three times daily with food", ok: true, why: "This is the chapter's ibuprofen dose.", ref: "Shin splints chapter [1]" },
          { t: "4,000 mg three times daily", ok: false, harm: 30, why: "This is a tenfold overdose." },
          { t: "400 mg every hour", ok: false, harm: 25, why: "Far over the daily maximum." },
          { t: "40 mg three times daily", ok: false, harm: 10, why: "This is a tenth of the dose." }
        ] },
      { type: "choose", tag: "Compartment", scene: "<p>Another recruit gets <b>leg tightness and foot numbness after 10 minutes of every run</b>, settling quickly at rest.</p>", q: "Likely?", sec: "ddx",
        teach: "Exertional compartment syndrome: tight aching leg that builds with exercise; numbness; needs pressure testing — refer. Acute compartment syndrome: severe pain, swelling, discolouration — emergency.",
        options: [
          { t: "Exertional compartment syndrome — refer for pressure testing", ok: true, why: "Builds with exercise, numbness, settles with rest.", ref: "Shin splints chapter [1]" },
          { t: "Shin splints — run through it", ok: false, harm: 15, why: "Numbness suggests compartment syndrome." },
          { t: "Emergency fasciotomy now", ok: false, harm: 15, why: "That's for acute, not exertional." },
          { t: "Stress fracture", ok: false, harm: 10, why: "No focal tenderness; symptoms settle quickly." }
        ] }
    ],
    debrief: `<ul><li>Shin splints: diffuse posteromedial ache that eases with exercise.</li>
      <li><b>Focal tenderness or rest pain = stress fracture</b>: imaging, rest.</li>
      <li>Female athletes: menstrual history and diet (triad).</li>
      <li>Rest 2–4 weeks, ice, ibuprofen 400 mg TDS, cross-train; shoes lose shock absorption after ~400 km; exertional compartment syndrome → refer.</li></ul>`
  });

  /* ===================== 3. Hamstring avulsion ===================== */
  add({
    id: "hamstring-lunge-buttock-bruise-gap", chapter: "hamstring-strain", chapterTitle: "Hamstring Strain",
    title: "A pop high in the back of the thigh", teaser: "A 45-year-old teacher playing in a staff football match felt a violent pop at his buttock crease while lunging with his knee straight. Two days later a large bruise has spread down the back of his thigh. He walks stiff-legged. A colleague said it's a simple pulled muscle.", specialty: "Sports medicine / Orthopaedics", hue: 140, level: 3, diff: 5, band: 6,
    badge: "Gap at the Crease", diagnosis: "Proximal hamstring avulsion",
    patient: "Man, 45", setting: "Orthopaedic OPD, JDWNRH",
    vitals: { Bruise: "large, posterior thigh", Gap: "palpable at ischium", "Knee flexion": "weak", Sciatic: "no deficit" }, start: 55, target: 65,
    decay: { grace: 65, every: 5, drop: 3, why: "Delayed reattachment of an avulsion is harder." },
    objectives: [
      { t: "Strain or avulsion", stages: [3, 4] },
      { t: "Act", stages: [5, 6] },
      { t: "Ordinary strain", stages: [7] }
    ],
    pitfalls: [
      { id: "miss", t: "Missing an avulsion." },
      { id: "rush", t: "Rushing return to sport." }
    ],
    intro: "<p>Pop at the <b>buttock crease</b>, <b>large bruise</b> and a palpable gap.</p>",
    stages: [
      { type: "history", q: "Ask.", hint: "Each step takes about 1 minute.", items: [
        { t: "Mechanism, site, bruising, back pain, numbness", a: "<b>Lunging with hip flexed and knee straight; pop at the buttock crease; bruise spreading; no back pain; no numbness or foot weakness.</b>", k: "key", min: 1, why: "Site near buttock with lots of bruising suggests avulsion.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine.", hint: "Each step takes about 1 minute.", items: [
        { t: "Bruise, palpation, gap, resisted flexion, sciatic nerve", a: "<b>Extensive posterior thigh bruising; palpable gap below the ischial tuberosity; weak painful resisted knee flexion; sciatic nerve function intact.</b>", k: "key", min: 1, why: "Pain at buttock crease, large bruise, palpable gap = avulsion.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "MRI (or ultrasound)", tier: 3, tat: 240, a: "<b>Complete proximal hamstring avulsion with 4 cm retraction.</b>", k: "key", why: "Imaging for suspected avulsion or severe tears.", sec: "invest" }
      ] },
      { type: "choose", tag: "Diagnosis", q: "Diagnosis?", sec: "glance",
        teach: "Strain: musculotendinous junction tear, mid-thigh tenderness. Grade 1 mild, 2 partial, 3 complete. Proximal avulsion: pain at buttock crease, large bruise, palpable gap.",
        options: [
          { t: "Proximal hamstring avulsion", ok: true, why: "Buttock-crease pop, big bruise and a gap.", ref: "Hamstring chapter [2]" },
          { t: "Grade 1 strain", ok: false, harm: 20, pit: "miss", why: "Too much bruising and a gap." },
          { t: "Sciatica", ok: false, harm: 10, why: "No back pain or neural signs." },
          { t: "DVT", ok: false, harm: 10, why: "There was a clear injury." }
        ] },
      { type: "choose", tag: "Refer", q: "Plan?", sec: "manage",
        teach: "Suspected avulsion: orthopaedic referral — may need reattachment.",
        options: [
          { t: "Urgent orthopaedic referral — may need reattachment", ok: true, why: "The chapter's avulsion rule.", ref: "Hamstring chapter [2]" },
          { t: "Home stretches only", ok: false, harm: 25, pit: "miss", why: "Avulsions may need surgery." },
          { t: "Massage and return next week", ok: false, harm: 25, pit: "rush", why: "Massage misses the avulsion." },
          { t: "Steroid injection", ok: false, harm: 20, why: "Not a treatment for avulsion." }
        ] },
      { type: "choose", tag: "Risks", multi: true, q: "Hamstring strain risk factors — select all.", sec: "patho",
        teach: "Poor flexibility, inadequate warm-up, previous hamstring injury, older athletes. Eccentric overload while sprinting.",
        options: [
          { t: "Poor flexibility and inadequate warm-up", ok: true, why: "These are listed risk factors.", ref: "Hamstring chapter [1]" },
          { t: "Previous hamstring injury", ok: true, why: "This is a listed risk factor.", ref: "Hamstring chapter [1]" },
          { t: "Older athlete", ok: true, why: "This is a listed risk factor.", ref: "Hamstring chapter [1]" },
          { t: "Wearing a thigh sleeve", ok: false, harm: 10, why: "A sleeve is treatment, not a risk." }
        ] },
      { type: "choose", tag: "Return", q: "When can a strained player return to running?", sec: "manage",
        teach: "Return to running only with satisfactory strength; recovery may take months.",
        options: [
          { t: "Only with satisfactory strength — may take months", ok: true, why: "The chapter's return rule.", ref: "Hamstring chapter [1]" },
          { t: "As soon as pain stops at rest", ok: false, harm: 20, pit: "rush", why: "Strength must be restored." },
          { t: "After 3 days always", ok: false, harm: 20, pit: "rush", why: "Recovery may take months." },
          { t: "Never", ok: false, harm: 10, why: "Most athletes return with rehab." }
        ] },
      { type: "choose", tag: "Strain", scene: "<p>A <b>20-year-old footballer</b> felt a pop mid-thigh sprinting; tender mid-thigh, pain on resisted flexion, little bruising.</p>", q: "Plan?", sec: "drugs",
        teach: "Grade 1–2 strain: ice and thigh compression sleeve ASAP, ice ~20 min 2–3 times a day; NSAID; crutches if walking hurts; gentle stretching when pain eases; strengthening when pain gone.",
        options: [
          { t: "Ice ~20 min 2–3 times daily, thigh sleeve, NSAID, crutches; stretch then strengthen", ok: true, why: "The chapter's grade 1–2 plan.", ref: "Hamstring chapter [1][2]" },
          { t: "Ice for 2 hours continuously", ok: false, harm: 15, why: "About 20 minutes at a time." },
          { t: "Urgent surgery", ok: false, harm: 15, why: "Mid-thigh strains are conservative." },
          { t: "Sprint training tomorrow", ok: false, harm: 20, pit: "rush", why: "Strength must return first." }
        ] }
    ],
    debrief: `<ul><li>Strain: musculotendinous junction; grades 1–3.</li>
      <li><b>Pain at the buttock crease + big bruise + gap = avulsion → orthopaedics</b> (may need reattachment).</li>
      <li>Ice ~20 min 2–3×/day, compression, NSAID, crutches; stretch, then strengthen.</li>
      <li>Return only with satisfactory strength — may take months.</li></ul>`
  });

  /* ===================== 4. Coccydynia ===================== */
  add({
    id: "coccyx-70-constant-no-fall-red-flag", chapter: "coccydynia", chapterTitle: "Coccydynia (Tailbone Pain)",
    title: "Tailbone pain with no fall", teaser: "A 70-year-old man has 4 months of constant tailbone pain that wakes him at night. He never fell. He has lost 6 kg, and recently has constipation with some bleeding. He has been sitting on a rubber ring and taking ibuprofen.", specialty: "Surgery / Medicine", hue: 20, level: 3, diff: 5, band: 6,
    badge: "Constant Means Look", diagnosis: "Coccygeal pain from a retrorectal/rectal tumour (red flags)",
    patient: "Man, 70", setting: "Surgical OPD, JDWNRH",
    vitals: { Pain: "constant, nocturnal", Weight: "-6 kg", "Rectal bleeding": "yes", Fall: "none" }, start: 55, target: 65,
    decay: { grace: 65, every: 5, drop: 3, why: "A tumour grows while treated as simple coccydynia." },
    objectives: [
      { t: "Red flags", stages: [3, 4] },
      { t: "Investigate", stages: [5, 6] },
      { t: "Simple coccydynia", stages: [7] }
    ],
    pitfalls: [
      { id: "cushion", t: "Treating red flags with a cushion." },
      { id: "xray", t: "Imaging simple acute cases." }
    ],
    intro: "<p>Constant <b>night</b> tailbone pain, <b>no injury</b>, weight loss and <b>rectal bleeding</b>.</p>",
    stages: [
      { type: "history", q: "Ask.", hint: "Each step takes about 1 minute.", items: [
        { t: "Trauma, pattern, weight, bowels, bleeding, neuro, discharge", a: "<b>No fall; constant pain, worse at night; 6 kg weight loss; new constipation with blood; no saddle numbness; no discharge.</b>", k: "key", min: 1, why: "Constant chronic pain without injury, weight loss, rectal bleeding are red flags.", sec: "ddx" }
      ] },
      { type: "exam", q: "Examine.", hint: "Each step takes about 1 minute.", items: [
        { t: "Coccyx palpation, natal cleft, rectal exam, neuro", a: "<b>Coccyx tender; no pit or sinus; rectal exam: firm mass posteriorly; neuro normal.</b>", k: "key", min: 1, why: "Rectal mass is a red flag.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "MRI pelvis; colonoscopy", tier: 3, tat: 240, a: "<b>Rectal carcinoma invading the presacral space.</b>", k: "key", why: "Red flags need investigation.", sec: "invest" }
      ] },
      { type: "choose", tag: "Red flags", multi: true, q: "Coccygeal red flags present — select all.", sec: "ddx",
        teach: "Investigate if: neuro symptoms, weight loss/fever/fatigue/nodes, constant chronic pain without injury, pus/discharge, rectal mass/bleeding/pain on defecation. Older adults with constant pain: exclude cancer.",
        options: [
          { t: "Constant chronic pain without injury", ok: true, why: "This is a listed coccygeal red flag.", ref: "Coccydynia chapter [1]" },
          { t: "Weight loss", ok: true, why: "This is a listed coccygeal red flag.", ref: "Coccydynia chapter [1]" },
          { t: "Rectal bleeding and mass", ok: true, why: "This is a listed coccygeal red flag.", ref: "Coccydynia chapter [1]" },
          { t: "Pain on sitting after a backward fall", ok: false, harm: 10, pit: "cushion", why: "That's typical simple coccydynia." }
        ] },
      { type: "choose", tag: "Plan", q: "Continue the ring cushion?", sec: "manage",
        teach: "Investigate red flags; older adults with constant pain: exclude cancer; treat any nearby cause.",
        options: [
          { t: "No — urgent investigation (rectal exam, imaging, colonoscopy)", ok: true, why: "Red flags demand investigation.", ref: "Coccydynia chapter [1]" },
          { t: "Steroid injection to the coccyx", ok: false, harm: 25, pit: "cushion", why: "Treats a symptom of cancer." },
          { t: "Coccygectomy", ok: false, harm: 25, pit: "cushion", why: "Coccygectomy misses the tumour." },
          { t: "Ring cushion for 6 more months", ok: false, harm: 25, pit: "cushion", why: "A cushion delays cancer diagnosis." }
        ] },
      { type: "choose", tag: "Nearby", q: "Causes from nearby structures?", sec: "patho",
        teach: "Nearby: anal fissure, haemorrhoids, perianal abscess, pilonidal sinus, levator syndrome, piriformis, pudendal nerve, SI joint, Tarlov cysts, retrorectal tumours. Lateral pain suggests non-coccyx cause.",
        options: [
          { t: "Anal fissure, abscess, pilonidal sinus, retrorectal tumours, levator syndrome", ok: true, why: "These are the listed nearby causes.", ref: "Coccydynia chapter [1]" },
          { t: "Only the coccyx itself", ok: false, harm: 15, pit: "cushion", why: "Many nearby causes exist." },
          { t: "Kidney stones only", ok: false, harm: 10, why: "This option is not listed in the chapter." },
          { t: "Asthma", ok: false, harm: 10, why: "Asthma is not relevant to tailbone pain." }
        ] },
      { type: "choose", tag: "Pit", q: "A young man has tailbone pain with a discharging pit in the natal cleft.", sec: "ddx",
        teach: "Tailbone pain with discharging pit → pilonidal sinus.",
        options: [
          { t: "Pilonidal sinus", ok: true, why: "A discharging pit is pilonidal disease.", ref: "Coccydynia chapter" },
          { t: "Coccyx fracture", ok: false, harm: 15, why: "Discharge suggests pilonidal sinus." },
          { t: "Steroid injection", ok: false, harm: 20, pit: "cushion", why: "Into infection is harmful." },
          { t: "Ring cushion only", ok: false, harm: 15, pit: "cushion", why: "A cushion alone misses the sinus." }
        ] },
      { type: "choose", tag: "Simple", scene: "<p>A <b>30-year-old woman</b> slipped on ice a week ago; sitting hurts; coccyx tender; no red flags.</p>", q: "Plan?", sec: "populations",
        teach: "No X-ray if < 2 weeks after minor trauma; ring/wedge cushion, paracetamol or ibuprofen, stool softener (lactulose); persistent > 2 weeks: sitting and standing lateral X-rays; injection; pelvic floor physio; rarely coccygectomy.",
        options: [
          { t: "No X-ray yet; cushion, paracetamol/ibuprofen, stool softener", ok: true, why: "The chapter's acute plan.", ref: "Coccydynia chapter [1][2]" },
          { t: "CT pelvis today", ok: false, harm: 15, pit: "xray", why: "Not needed under 2 weeks after minor trauma." },
          { t: "Coccygectomy", ok: false, harm: 25, why: "Rarely needed, never first." },
          { t: "Steroid injection today", ok: false, harm: 15, why: "Injection is for persistent pain." }
        ] }
    ],
    debrief: `<ul><li>Coccydynia: midline pain on sitting after a fall; coccyx tender.</li>
      <li>No X-ray &lt; 2 weeks after minor trauma; cushion, analgesia, stool softener; persistent → dynamic X-rays, injection.</li>
      <li><b>Red flags</b>: neuro signs, weight loss, constant pain without injury, discharge, rectal mass/bleeding — investigate.</li>
      <li>Older adults with constant pain: exclude cancer; discharging pit = pilonidal.</li></ul>`
  });

  /* ===================== 5. Piriformis vs foot drop ===================== */
  add({
    id: "piriformis-taxi-vs-foot-drop-disc", chapter: "piriformis-syndrome", chapterTitle: "Piriformis Syndrome",
    title: "Buttock pain on long drives", teaser: "A 38-year-old taxi driver has right buttock ache with tingling down the back of his leg after long drives on the Phuentsholing road. No back pain. His colleague, 45, has similar buttock pain but now catches his toes on steps.", specialty: "Orthopaedics / Neurology", hue: 150, level: 3, diff: 5, band: 6,
    badge: "Foot Drop Is Not Piriformis", diagnosis: "Piriformis syndrome (colleague: L5 radiculopathy with foot drop)",
    patient: "Man, 38 (and colleague, 45)", setting: "Orthopaedic OPD, regional referral hospital",
    vitals: { SLR: "normal", Freiberg: "positive", "Back pain": "none", Colleague: "foot drop" }, start: 55, target: 65,
    decay: { grace: 65, every: 5, drop: 3, why: "Missed nerve-root compression with foot drop risks permanent weakness." },
    objectives: [
      { t: "Diagnose piriformis", stages: [3, 4] },
      { t: "Treat", stages: [5, 6] },
      { t: "Not piriformis", stages: [7] }
    ],
    pitfalls: [
      { id: "miss", t: "Missing disc/cauda equina/foot drop." },
      { id: "over", t: "Overtreatment." }
    ],
    intro: "<p>Buttock ache with posterior-thigh tingling after <b>long sitting</b>; no back pain.</p>",
    stages: [
      { type: "history", q: "Ask.", hint: "Each step takes about 1 minute.", items: [
        { t: "Provocation, back pain, bladder/bowel, saddle numbness", a: "<b>Worse after long drives and on the toilet; no back pain; no bladder, bowel or saddle symptoms.</b>", k: "key", min: 1, why: "Worse sitting; screen for disc and cauda equina.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine.", hint: "Each step takes about 1 minute.", items: [
        { t: "SLR, Freiberg, Pace, Beatty, neuro, SI joint", a: "<b>Straight-leg raise normal; Freiberg (forced internal rotation of flexed thigh) reproduces pain; Pace positive; power, reflexes, sensation normal; SI joint not tender.</b>", k: "key", min: 1, why: "Freiberg, Pace, Beatty reproduce pain; SLR normal.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Clinical diagnosis", tier: 1, tat: 5, a: "<b>Clinical: piriformis syndrome.</b>", k: "key", why: "Piriformis syndrome is a clinical diagnosis.", sec: "invest" }
      ] },
      { type: "choose", tag: "Diagnosis", q: "Diagnosis?", sec: "glance",
        teach: "Piriformis: sciatic nerve compressed by piriformis; buttock ache, tingling down back of thigh; worse sitting; uncommon; Freiberg, Pace, Beatty positive. Disc sciatica: back pain, positive SLR, dermatomal signs.",
        options: [
          { t: "Piriformis syndrome", ok: true, why: "Sitting-provoked buttock pain, positive Freiberg, normal SLR.", ref: "Piriformis chapter [1]" },
          { t: "Lumbar disc sciatica", ok: false, harm: 10, why: "No back pain and SLR normal." },
          { t: "Ischial bursitis", ok: false, harm: 10, why: "Ischial tuberosity not tender." },
          { t: "Cauda equina", ok: false, harm: 10, why: "No saddle or sphincter symptoms." }
        ] },
      { type: "choose", tag: "Anatomy", q: "Why does sitting hurt?", sec: "patho",
        teach: "Piriformis runs from sacrum to greater trochanter; sciatic nerve emerges beneath it; running/sitting tightens piriformis → compression.",
        options: [
          { t: "Pressure and tightness of piriformis compress the sciatic nerve beneath it", ok: true, why: "This is the chapter's anatomy.", ref: "Piriformis chapter [1]" },
          { t: "A slipped disc", ok: false, harm: 10, why: "The straight-leg raise is normal." },
          { t: "Hip arthritis", ok: false, harm: 10, why: "Not the described mechanism." },
          { t: "Poor circulation", ok: false, harm: 10, why: "It is nerve compression, not circulation." }
        ] },
      { type: "choose", tag: "Treat", multi: true, q: "Plan — select all.", sec: "manage",
        teach: "Stop provoking activity; change position when sitting; posterior hip and piriformis stretches (clamshell); NSAIDs; glucocorticoid injection near the piriformis–sciatic crossing; surgery rarely. Folded cushion.",
        options: [
          { t: "Break long drives, change position, folded cushion", ok: true, why: "These remove pressure on the buttock.", ref: "Piriformis chapter [1]" },
          { t: "Clamshell and piriformis stretches", ok: true, why: "These are the listed stretches.", ref: "Piriformis chapter [1]" },
          { t: "Short NSAID course; injection if needed", ok: true, why: "These are the listed relief options.", ref: "Piriformis chapter [1]" },
          { t: "Surgery first", ok: false, harm: 20, pit: "over", why: "Surgery is rarely needed here." }
        ] },
      { type: "choose", tag: "Injection", q: "Not settling after stretches — next?", sec: "drugs",
        teach: "Glucocorticoid injection near the piriformis–sciatic crossing often helps temporarily; surgery rarely.",
        options: [
          { t: "Glucocorticoid injection near the piriformis–sciatic crossing (temporary help)", ok: true, why: "This is the chapter's next step.", ref: "Piriformis chapter [1]" },
          { t: "Sciatic nerve division", ok: false, harm: 30, pit: "over", why: "Dividing the nerve is grossly harmful." },
          { t: "Long-term opioids", ok: false, harm: 20, pit: "over", why: "This option is not listed in the chapter." },
          { t: "Lumbar fusion", ok: false, harm: 25, pit: "over", why: "The spine isn't the problem." }
        ] },
      { type: "choose", tag: "Foot drop", q: "His colleague's buttock pain with foot drop?", sec: "populations",
        teach: "Buttock pain plus foot drop — not simple piriformis syndrome — urgent imaging. Cauda equina: saddle numbness, bladder/bowel — emergency.",
        options: [
          { t: "Not simple piriformis — urgent imaging for nerve-root compression", ok: true, why: "Foot drop changes the diagnosis.", ref: "Piriformis chapter (scenario)" },
          { t: "Piriformis stretches", ok: false, harm: 25, pit: "miss", why: "Stretches miss a motor deficit." },
          { t: "Reassure", ok: false, harm: 25, pit: "miss", why: "Foot drop needs urgent assessment." },
          { t: "Cushion and NSAID", ok: false, harm: 20, pit: "miss", why: "Delays root decompression." }
        ] }
    ],
    debrief: `<ul><li>Piriformis: buttock ache ± posterior-thigh tingling, worse sitting; <b>Freiberg/Pace/Beatty</b> positive, SLR normal; uncommon.</li>
      <li>Stop provoking activity, cushion, clamshell stretches, NSAID; injection; surgery rarely.</li>
      <li>Disc: back pain, positive SLR, dermatomal signs. <b>Foot drop → urgent imaging</b>; saddle/sphincter → emergency.</li></ul>`
  });
})();
