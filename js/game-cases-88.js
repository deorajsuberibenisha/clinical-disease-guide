/* Clinical Quest cases, set 88 (17 Dec 2026, session f75a768b): District MO cases (band 3) —
   pyomyositis, ingrown toenail, pilonidal abscess, rectal prolapse in a child, anal fissure after childbirth.
   Every finding, threshold and dose is taken from the named chapter (js/pages/<chapter>.js) and its references. */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;

  /* ===================== 1. Pyomyositis ===================== */
  add({
    id: "pyomyositis-thigh-football", chapter: "pyomyositis", chapterTitle: "Pyomyositis (muscle abscess) — all ages",
    title: "The thigh that won't stop hurting", teaser: "A 14-year-old footballer has high fever and a hard, painful thigh a week after a knock. The skin looks almost normal. The pus is deep in the muscle.", specialty: "Surgery", hue: 20, level: 3, diff: 3, band: 3,
    badge: "Drain the Muscle", diagnosis: "Pyomyositis of the quadriceps (suppurative stage)",
    patient: "Boy, 14, 40 kg", setting: "District hospital emergency, Gelephu",
    vitals: { T: "39.6 °C", HR: "124", BP: "108/66", RR: "22" }, start: 45, target: 145,
    objectives: [
      { t: "Suspect deep muscle infection", stages: [3] },
      { t: "Antibiotics plus drainage", stages: [4] },
      { t: "Step down and follow up", stages: [5, 6] }
    ],
    pitfalls: [
      { id: "dose-error", t: "Vancomycin dose errors." },
      { id: "no-drain", t: "Antibiotics without drainage." }
    ],
    intro: "<p>A 14-year-old was <b>kicked on the thigh playing football</b> 8 days ago. For 4 days he has had <b>high fever</b> and a <b>hard, painful right thigh</b>. He cannot bend his knee.</p>",
    stages: [
      { type: "history", q: "Ask.", items: [
        { t: "Fever and pain", a: "<b>Fever over 39 °C; deep thigh pain.</b>", k: "key", why: "High fever with localised muscle pain suggests pyomyositis.", sec: "presentation" },
        { t: "Trauma or exercise", a: "<b>Kick to the thigh 8 days ago.</b>", k: "key", why: "Muscle trauma is a risk factor.", sec: "overview" },
        { t: "Skin wounds, diabetes, HIV", a: "None known.", k: "ok", why: "Immunosuppression raises risk.", sec: "overview" }
      ] },
      { type: "exam", q: "Examine.", items: [
        { t: "Thigh", a: "<b>Woody, deeply tender swelling; skin warm but intact.</b>", k: "key", why: "Deep induration with near-normal skin is typical.", sec: "presentation" },
        { t: "Knee and hip", a: "No effusion; hip moves.", k: "ok", why: "Septic arthritis gives a joint effusion.", sec: "ddx" },
        { t: "Other muscles", a: "Left calf also tender.", k: "ok", why: "Pyomyositis can be multifocal (15–43%).", sec: "glance" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Ultrasound thigh", tier: 2, tat: 60, a: "<b>Collection 6 cm in the quadriceps.</b>", k: "key", why: "Ultrasound first; aspiration of pus is the gold standard.", sec: "glance" },
        { t: "FBC, CRP, CK", tier: 2, tat: 60, a: "WBC 19,000; CRP high; CK normal.", k: "ok", why: "CK is usually normal in pyomyositis.", sec: "presentation" },
        { t: "Blood culture", tier: 2, tat: 2880, a: "Sent.", k: "ok", why: "Positive in a minority.", sec: "presentation" },
        { t: "X-ray thigh", tier: 2, tat: 60, a: "No fracture.", k: "low", why: "STG: X-ray to exclude fracture.", sec: "glance" }
      ] },
      { type: "choose", tag: "Diagnose", q: "Diagnosis?", sec: "presentation",
        teach: "Pyomyositis: bacterial infection of skeletal muscle, usually an abscess; S. aureus > 90%. High fever, deep woody tender swelling, skin intact; thigh most often. Ultrasound first; CK usually normal.",
        options: [
          { t: "Pyomyositis of the quadriceps (suppurative stage)", ok: true, why: "Fever, woody thigh and a deep collection after muscle trauma.", ref: "Pyomyositis chapter [1][3]" },
          { t: "Muscle bruise — rest and paracetamol", ok: false, harm: 35, why: "A bruise doesn't cause high fever and a pus collection." },
          { t: "DVT — anticoagulate", ok: false, harm: 25, why: "DVT has no fever and no collection." },
          { t: "Viral myositis", ok: false, harm: 20, why: "Viral myositis is diffuse with high CK." }
        ] },
      { type: "choose", tag: "Treat", q: "Treatment (40 kg, CA-MRSA common in the region)?", sec: "manage", heal: 15,
        teach: "IV anti-staphylococcal antibiotic + drainage. STG: penicillin or ceftriaxone and refer for drainage. MRSA cover when likely: vancomycin 15 mg/kg 12-hourly, max 1 g/dose — 15 × 40 = 600 mg.",
        options: [
          { t: "Drain the abscess (needle or open); IV antibiotics with MRSA cover, e.g. vancomycin 600 mg 12-hourly", ok: true, why: "Pus must be drained, and the dose is 15 mg/kg.", ref: "Pyomyositis chapter [2][3]; Bhutan STG" },
          { t: "Vancomycin 6 g 12-hourly", ok: false, harm: 40, pit: "dose-error", why: "Tenfold error: 15 mg/kg × 40 kg = 600 mg (max 1 g/dose)." },
          { t: "Oral antibiotics only, no drainage", ok: false, harm: 30, pit: "no-drain", why: "An abscess needs drainage." },
          { t: "Steroids for swelling", ok: false, harm: 25, why: "This is infection, and steroids would worsen it." }
        ] },
      { type: "choose", tag: "Fever", scene: "<p>After drainage the fever settles for a day, then returns.</p>", q: "What to think?", sec: "manage",
        teach: "Fever persisting after drainage: other collections, resistance, or drug fever. Repeat drainage for new collections.",
        options: [
          { t: "Look for other collections (the calf), resistance or drug fever; re-image and drain", ok: true, why: "Multifocal disease is common.", ref: "Pyomyositis chapter [3]" },
          { t: "Stop antibiotics", ok: false, harm: 30, why: "He still has active infection that needs treatment." },
          { t: "Add steroids", ok: false, harm: 25, why: "Steroids are not indicated in pyomyositis." },
          { t: "Ignore and discharge", ok: false, harm: 30, why: "Undrained collections cause sepsis." }
        ] },
      { type: "choose", tag: "Step-down", q: "He is better. Oral plan?", sec: "manage",
        teach: "When better (usually a few days after drainage): oral for 2–3 weeks — methicillin-sensitive: cloxacillin, cefalexin 100 mg/kg/day or clindamycin (children); MRSA: clindamycin or linezolid by sensitivity.",
        options: [
          { t: "Oral antibiotic by culture for a further 2–3 weeks; mobilise", ok: true, why: "Completes treatment safely.", ref: "Pyomyositis chapter [3]" },
          { t: "Stop at discharge", ok: false, harm: 20, why: "Total course needs 2–3 more weeks." },
          { t: "Six months of antibiotics", ok: false, harm: 10, why: "A further 2–3 weeks of oral treatment is enough." },
          { t: "Bed rest for 6 weeks", ok: false, harm: 10, why: "Rest the limb briefly, then mobilise." }
        ] }
    ],
    debrief: `<ul><li><b>Fever + deep woody muscle swelling,</b> skin intact; thigh commonest.</li>
      <li><b>Ultrasound first;</b> CK usually normal.</li>
      <li><b>IV antibiotic + drainage;</b> vancomycin 15 mg/kg (40 kg → 600 mg) if MRSA.</li>
      <li>Persistent fever → other collections. Oral 2–3 weeks.</li></ul>`
  });

  /* ===================== 2. Ingrown toenail ===================== */
  add({
    id: "ingrown-toenail-school-shoes", chapter: "ingrown-toenail", chapterTitle: "Ingrown toenail (onychocryptosis)",
    title: "Tight school shoes", teaser: "A 17-year-old has a red, pus-filled corner of the big toenail after cutting it short. And the next patient is a diabetic farmer with the same toe — and weak pulses.", specialty: "Surgery", hue: 100, level: 3, diff: 2, band: 3,
    badge: "Cut Straight Across", diagnosis: "Ingrown toenail, stage 2 (infected)",
    patient: "Boy, 17", setting: "District hospital minor OT, Tsirang",
    vitals: { T: "36.9 °C", HR: "80", BP: "118/72", Pain: "6/10" }, start: 60, target: 145,
    objectives: [
      { t: "Stage the ingrown nail", stages: [3] },
      { t: "Partial avulsion safely", stages: [4] },
      { t: "Prevent recurrence and protect the ischaemic foot", stages: [5, 6] }
    ],
    pitfalls: [
      { id: "phenol-ischaemia", t: "Phenol with arterial insufficiency." },
      { id: "whole-nail", t: "Removing the whole nail." }
    ],
    intro: "<p>A 17-year-old has had a <b>painful, red, discharging corner</b> of his right big toenail for 2 weeks. He <b>cuts his nails short and curved</b> and wears tight school shoes.</p>",
    stages: [
      { type: "history", q: "Ask.", items: [
        { t: "Nail cutting and shoes", a: "<b>Short and curved; tight pointed shoes.</b>", k: "key", why: "Short curved cuts leave a spike; tight shoes compress the fold.", sec: "overview" },
        { t: "Tried at home", a: "Soaks only; worse.", k: "ok", why: "Failed conservative care supports a procedure.", sec: "manage" },
        { t: "Diabetes, circulation", a: "None.", k: "ok", why: "Diabetes and poor pulses need caution.", sec: "glance" }
      ] },
      { type: "exam", q: "Examine.", items: [
        { t: "Toe", a: "<b>Nail spike in the lateral fold; pus; no granulation tissue.</b>", k: "key", why: "Stage 2 — infected.", sec: "presentation" },
        { t: "Pulses", a: "Normal.", k: "ok", why: "Check before any procedure.", sec: "glance" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Pulses and capillary refill", tier: 1, tat: 2, a: "<b>Normal.</b>", k: "key", why: "Arterial insufficiency changes the plan.", sec: "manage" },
        { t: "X-ray toe", tier: 2, tat: 60, a: "Daily antibiotics are not needed to prevent recurrence.", k: "low", why: "X-ray is for a young patient with recurrence (osteochondroma).", sec: "overview" }
      ] },
      { type: "choose", tag: "Stage", q: "What stage, and what does it need?", sec: "presentation",
        teach: "Stage 1: pain, mild redness. Stage 2: infected with pus. Stage 3: chronic granulation tissue. Procedure for stage 2–3 or failed conservative care.",
        options: [
          { t: "Stage 2 with failed conservative care — partial avulsion", ok: true, why: "Infected and not settling with soaks.", ref: "Merck" },
          { t: "Stage 1 — cotton wisp only", ok: false, harm: 15, why: "There is pus and failed home care." },
          { t: "Stage 3 — amputate the toe", ok: false, harm: 40, why: "Amputation is grossly excessive for an ingrown nail." },
          { t: "Oral antibiotics only", ok: false, harm: 15, why: "The nail spike keeps the infection going." }
        ] },
      { type: "choose", tag: "Procedure", q: "How?", sec: "manage", heal: 15,
        teach: "Digital (ring) block with plain lidocaine; partial avulsion of the lateral quarter of the nail; curette granulation; dressing; elevate; paracetamol or ibuprofen. Antibiotics not needed for local pus once drained.",
        options: [
          { t: "Ring block with plain lidocaine; remove the lateral quarter of the nail; dressing; elevate", ok: true, why: "Removes the spike while keeping most of the nail.", ref: "Merck" },
          { t: "Remove the whole nail", ok: false, harm: 20, pit: "whole-nail", why: "Partial avulsion of the lateral quarter is enough." },
          { t: "No anaesthetic — be quick", ok: false, harm: 25, why: "A digital ring block is needed before avulsion." },
          { t: "Cut a V in the middle of the nail", ok: false, harm: 15, why: "Not an effective treatment." }
        ] },
      { type: "choose", tag: "Prevent", q: "Advice to stop it coming back?", sec: "manage",
        teach: "Cut nails straight across, not too short; wide toe box shoes; sandals at home. Recurrent: phenol (or sodium hydroxide) to the lateral matrix — wedge excision of the matrix if phenol is not stocked.",
        options: [
          { t: "Cut straight across, not too short; wide shoes; phenol to the matrix if it recurs", ok: true, why: "Removes the causes and treats recurrence.", ref: "Merck; Bhutan note" },
          { t: "Cut nails shorter and rounder", ok: false, harm: 20, why: "Short, curved cutting is what causes the spike." },
          { t: "Tighter shoes for support", ok: false, harm: 15, why: "Tight shoes compress the fold." },
          { t: "Daily antibiotics", ok: false, harm: 15, why: "Daily antibiotics are not needed to prevent recurrence." }
        ] },
      { type: "choose", tag: "Diabetic", scene: "<p>A <b>64-year-old diabetic farmer</b> has a recurrent ingrown nail; <b>foot pulses are absent</b>.</p>", q: "Phenol?", sec: "manage",
        teach: "Avoid phenol with arterial insufficiency. Caution in diabetes and poor pulses.",
        options: [
          { t: "No phenol — arterial insufficiency; conservative care and vascular/surgical review", ok: true, why: "Poor blood supply can turn a small wound into gangrene.", ref: "Merck" },
          { t: "Phenolise now", ok: false, harm: 35, pit: "phenol-ischaemia", why: "Phenol is avoided with arterial insufficiency." },
          { t: "Full nail avulsion today", ok: false, harm: 30, why: "Ischaemic toes heal poorly." },
          { t: "Ignore", ok: false, harm: 20, why: "Diabetic foot problems need review." }
        ] }
    ],
    debrief: `<ul><li><b>Stages:</b> 1 inflamed, 2 infected, 3 granulation.</li>
      <li><b>Partial avulsion</b> of the lateral quarter under plain lidocaine ring block.</li>
      <li><b>Cut straight across;</b> wide shoes.</li>
      <li><b>No phenol</b> with arterial insufficiency.</li></ul>`
  });

  /* ===================== 3. Pilonidal abscess ===================== */
  add({
    id: "pilonidal-taxi-driver", chapter: "pilonidal-sinus", chapterTitle: "Pilonidal Sinus and Abscess",
    title: "He can't sit down", teaser: "A 22-year-old taxi driver has a very painful swelling at the top of the buttock cleft and cannot sit. Two midline pits with hairs give it away.", specialty: "Surgery", hue: 60, level: 3, diff: 2, band: 3,
    badge: "Off the Midline", diagnosis: "Acute pilonidal abscess",
    patient: "Man, 22, taxi driver", setting: "District hospital minor OT, Phuentsholing",
    vitals: { T: "37.8 °C", HR: "92", BP: "124/78", Pain: "8/10" }, start: 60, target: 145,
    objectives: [
      { t: "Recognise pilonidal disease", stages: [3] },
      { t: "Drain correctly; antibiotics only if needed", stages: [4] },
      { t: "Plan for the chronic sinus", stages: [5, 6] }
    ],
    pitfalls: [
      { id: "antibiotics-only", t: "Antibiotics instead of drainage." },
      { id: "dose-error", t: "Local anaesthetic dose errors." }
    ],
    intro: "<p>A 22-year-old <b>taxi driver</b> has a <b>very painful swelling</b> at the top of his buttock cleft for 3 days. He <b>cannot sit</b>.</p>",
    stages: [
      { type: "history", q: "Ask.", items: [
        { t: "Sitting and hair", a: "<b>Drives 10 hours a day; hairy back.</b>", k: "key", why: "Young hairy men who sit long are typical.", sec: "presentation" },
        { t: "Previous discharge", a: "Discharge from the area last year.", k: "ok", why: "Suggests a chronic sinus.", sec: "presentation" },
        { t: "Bowel symptoms", a: "None.", k: "ok", why: "A perianal opening suggests fistula, not pilonidal.", sec: "ddx" }
      ] },
      { type: "exam", q: "Examine.", items: [
        { t: "Natal cleft", a: "<b>Two midline pits with hairs; 3 cm fluctuant red swelling to the left.</b>", k: "key", why: "Midline pits plus a lateral abscess are pilonidal.", sec: "presentation" },
        { t: "Perianal skin", a: "Normal.", k: "ok", why: "Excludes perianal abscess.", sec: "ddx" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Clinical diagnosis", tier: 1, tat: 1, a: "<b>No tests needed.</b>", k: "key", why: "Diagnosis is clinical.", sec: "invest" },
        { t: "Glucose", tier: 1, tat: 5, a: "Normal.", k: "low", why: "Diabetes would raise infection risk.", sec: "manage" }
      ] },
      { type: "choose", tag: "Diagnose", q: "Diagnosis?", sec: "presentation",
        teach: "Pilonidal disease: abscess or chronic sinus in the natal cleft over the sacrum and coccyx, usually with hair. Midline pits ± painful swelling to one side.",
        options: [
          { t: "Acute pilonidal abscess", ok: true, why: "Midline pits with hair and a lateral fluctuant swelling.", ref: "Pilonidal chapter [1]" },
          { t: "Perianal abscess", ok: false, harm: 15, why: "No opening near the anus." },
          { t: "Hidradenitis", ok: false, harm: 10, why: "Hidradenitis has multiple nodules in axilla/groin." },
          { t: "Sacral bone tumour", ok: false, harm: 15, why: "Fluctuant red swelling with pits is an abscess." }
        ] },
      { type: "choose", tag: "Drain", q: "Treatment?", sec: "manage", heal: 15,
        teach: "Incision and drainage under local anaesthetic (lignocaine 2%, NEML), incising off the midline; remove hair and debris; pack or leave open; analgesia. Antibiotics only if spreading cellulitis, systemic illness or immunosuppression.",
        options: [
          { t: "I&D off the midline under lignocaine 2%; remove hair and debris; paracetamol/ibuprofen", ok: true, why: "Drainage cures the abscess.", ref: "Pilonidal chapter [1]" },
          { t: "Oral antibiotics only", ok: false, harm: 25, pit: "antibiotics-only", why: "An abscess needs drainage; antibiotics are not routine." },
          { t: "Incise exactly in the midline", ok: false, harm: 10, why: "The chapter advises incising off the midline." },
          { t: "Wait for it to burst", ok: false, harm: 20, why: "A fluctuant abscess should be drained now." }
        ] },
      { type: "choose", tag: "Sinus", scene: "<p>Two months later a <b>sinus still discharges</b>.</p>", q: "Plan?", sec: "manage",
        teach: "Chronic sinus: excision of all tracts with primary closure, or open technique; flap for large defects. Refer recurrent or complex disease.",
        options: [
          { t: "Refer for excision of all sinus tracts (primary closure, open or flap)", ok: true, why: "Pilonidal disease recurs if any tracts remain.", ref: "Pilonidal chapter [1]" },
          { t: "Repeated antibiotics", ok: false, harm: 20, pit: "antibiotics-only", why: "Antibiotics don't remove tracts." },
          { t: "Leave it forever", ok: false, harm: 15, why: "Chronic discharge needs excision." },
          { t: "Steroid injection", ok: false, harm: 15, why: "Steroid injection is not a treatment for a sinus." }
        ] },
      { type: "choose", tag: "Prevent", q: "Prevention advice?", sec: "manage",
        teach: "Keep the cleft clean and dry; hair removal around the cleft; weight loss; avoid prolonged sitting.",
        options: [
          { t: "Keep clean and dry; hair removal; breaks from sitting; weight control", ok: true, why: "These simple measures reduce recurrence.", ref: "Pilonidal chapter [1]" },
          { t: "Sit more to rest it", ok: false, harm: 15, why: "Prolonged sitting is a risk factor." },
          { t: "Antiseptic soaks only", ok: false, harm: 10, why: "Hair and friction must be addressed." },
          { t: "Nothing helps", ok: false, harm: 10, why: "Simple measures reduce recurrence." }
        ] }
    ],
    debrief: `<ul><li><b>Midline pits + lateral abscess</b> in the natal cleft.</li>
      <li><b>I&D off the midline</b> under lignocaine 2%; antibiotics only if cellulitis or systemic illness.</li>
      <li><b>Chronic sinus:</b> excise all tracts.</li>
      <li>Keep clean, dry, hair-free; avoid long sitting.</li></ul>`
  });

  /* ===================== 4. Rectal prolapse in a child ===================== */
  add({
    id: "rectal-prolapse-worms-dagana", chapter: "rectal-prolapse", chapterTitle: "Rectal Prolapse & Procidentia",
    title: "A red mass after every stool", teaser: "A 3-year-old from Dagana has had a red mass come out of his bottom after stools for two weeks. His mother has seen worms. Reduce it gently and treat the cause.", specialty: "Paediatric surgery", hue: 10, level: 3, diff: 2, band: 3,
    badge: "Treat the Straining", diagnosis: "Rectal mucosal prolapse from diarrhoea and worms",
    patient: "Boy, 3", setting: "District hospital OPD, Dagana",
    vitals: { T: "36.9 °C", HR: "110", RR: "26", Weight: "12 kg" }, start: 60, target: 145,
    objectives: [
      { t: "Recognise rectal prolapse", stages: [3] },
      { t: "Reduce it and treat the cause", stages: [4] },
      { t: "Spot cystic fibrosis and adult procidentia", stages: [5, 6] }
    ],
    pitfalls: [
      { id: "surgery-child", t: "Surgery first in a child." },
      { id: "force", t: "Forcing reduction or ignoring a dark prolapse." }
    ],
    intro: "<p>A <b>3-year-old boy</b> has had a <b>red mass coming out of his anus after stools</b> for 2 weeks. He has had <b>diarrhoea</b>, and his mother has seen <b>worms in the stool</b>.</p>",
    stages: [
      { type: "history", q: "Ask.", items: [
        { t: "Stools and worms", a: "<b>Loose stools for 3 weeks; worms seen.</b>", k: "key", why: "Diarrhoea and worms are common causes in Bhutanese children.", sec: "overview" },
        { t: "Chest infections, growth", a: "<b>None; growing well.</b>", k: "key", why: "Recurrent prolapse with chest infections suggests cystic fibrosis.", sec: "scenarios" },
        { t: "Pain, abdominal pain, red-currant stool", a: "No.", k: "ok", why: "Intussusception gives an ill child and red-currant stool.", sec: "ddx" }
      ] },
      { type: "exam", q: "Examine.", items: [
        { t: "Anus while straining", a: "<b>Pink circumferential mucosal folds; reduces with gentle pressure.</b>", k: "key", why: "Circumferential folds = prolapse; haemorrhoids have radial folds.", sec: "ddx" },
        { t: "Colour", a: "Pink, not dark.", k: "ok", why: "Dark or irreducible = incarceration.", sec: "manage" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Stool microscopy", tier: 2, tat: 60, a: "<b>Roundworm and hookworm eggs.</b>", k: "key", why: "Confirms worms.", sec: "manage" },
        { t: "Sweat test", tier: 3, tat: 10080, a: "Not needed now.", k: "low", why: "For recurrent prolapse with chest infections.", sec: "scenarios" }
      ] },
      { type: "choose", tag: "Diagnose", q: "Diagnosis?", sec: "presentation",
        teach: "Rectal prolapse: painless protrusion of the rectum through the anus. Children: usually under 6; treat the cause (straining, diarrhoea, worms, cystic fibrosis). Circumferential folds; haemorrhoids have radial folds.",
        options: [
          { t: "Rectal mucosal prolapse from diarrhoea and worms", ok: true, why: "Circumferential folds in a toddler with diarrhoea and worms.", ref: "Rectal prolapse chapter [1][2]" },
          { t: "Haemorrhoids", ok: false, harm: 10, why: "Haemorrhoids have radial folds." },
          { t: "Intussusception", ok: false, harm: 15, why: "He is well, without red-currant stool." },
          { t: "Rectal polyp", ok: false, harm: 10, why: "A polyp is pedunculated, not circumferential." }
        ] },
      { type: "choose", tag: "Treat", q: "Plan?", sec: "manage", heal: 15,
        teach: "Reduce gently with a warm, wet cloth, child on the side in knee-chest position. Remove causes of straining: treat diarrhoea and worms (albendazole), laxative for hard stools; strapping the buttocks between stools helps. Most resolve.",
        options: [
          { t: "Reduce with a warm wet cloth; albendazole; treat diarrhoea; avoid straining; most resolve", ok: true, why: "Treating the cause cures most children.", ref: "Rectal prolapse chapter [2]; Bhutan note" },
          { t: "Refer for rectopexy", ok: false, harm: 25, pit: "surgery-child", why: "Children are treated by removing the cause; most resolve." },
          { t: "Push it back hard with a finger, no lubricant", ok: false, harm: 20, pit: "force", why: "Gentle reduction with a warm wet cloth." },
          { t: "Antidiarrhoeal drugs only", ok: false, harm: 15, why: "Worms must be treated too." }
        ] },
      { type: "choose", tag: "CF?", scene: "<p>Another child, thin, has <b>recurrent prolapse and repeated chest infections</b>.</p>", q: "Test?", sec: "scenarios",
        teach: "Recurrent prolapse in a thin child with chest infections → sweat test (cystic fibrosis).",
        options: [
          { t: "Sweat test for cystic fibrosis", ok: true, why: "CF is a cause of prolapse with chest infections.", ref: "Rectal prolapse chapter" },
          { t: "More albendazole", ok: false, harm: 15, why: "Chest infections point to CF." },
          { t: "Rectopexy", ok: false, harm: 20, pit: "surgery-child", why: "In a child, find and treat the cause first." },
          { t: "Reassure", ok: false, harm: 20, why: "Thin, recurrent infections need investigation." }
        ] },
      { type: "choose", tag: "Adult", scene: "<p>A <b>70-year-old woman</b> has a large prolapse with soiling.</p>", q: "Plan?", sec: "manage",
        teach: "Adults: mostly women over 60; procidentia persists — colonoscopy and surgical referral: rectopexy if fit, otherwise perineal operations. Urgent review if irreducible or dark.",
        options: [
          { t: "Colonoscopy and surgical referral (rectopexy or perineal operation)", ok: true, why: "Adult procidentia persists and needs surgery.", ref: "Rectal prolapse chapter [1]" },
          { t: "Albendazole and wait", ok: false, harm: 20, why: "Adult procidentia doesn't resolve." },
          { t: "Leave it", ok: false, harm: 20, why: "It worsens with incontinence." },
          { t: "Ignore a dark, irreducible prolapse", ok: false, harm: 35, pit: "force", why: "Dark/irreducible = incarceration — urgent." }
        ] }
    ],
    debrief: `<ul><li><b>Circumferential folds</b> = prolapse (piles are radial).</li>
      <li><b>Children:</b> reduce with a warm wet cloth; treat worms, diarrhoea, straining.</li>
      <li><b>Recurrent + chest infections</b> → sweat test.</li>
      <li><b>Adults:</b> procidentia → surgery; dark or irreducible → urgent.</li></ul>`
  });

  /* ===================== 5. Anal fissure ===================== */
  add({
    id: "fissure-breastfeeding-mother", chapter: "anal-fissure", chapterTitle: "Anal Fissure",
    title: "Glass with every stool", teaser: "A 28-year-old breastfeeding mother, 3 months after delivery, has severe pain with every stool and blood on the paper. She is scared to go. Break the cycle — and choose a cream that's safe while breastfeeding.", specialty: "Surgery", hue: 330, level: 3, diff: 2, band: 3,
    badge: "Soft Stools Heal Tears", diagnosis: "Chronic posterior anal fissure",
    patient: "Woman, 28, breastfeeding", setting: "District hospital OPD, Trongsa",
    vitals: { HR: "78", BP: "112/70", T: "36.7 °C", Pain: "9/10 at stool" }, start: 60, target: 145,
    objectives: [
      { t: "Diagnose fissure gently", stages: [3] },
      { t: "Start step-1 care", stages: [4] },
      { t: "Choose a safe sphincter relaxant and know when to refer", stages: [5, 6] }
    ],
    pitfalls: [
      { id: "gtn-lactation", t: "GTN while breastfeeding." },
      { id: "codeine", t: "Constipating opioids." },
      { id: "pr-exam", t: "Forcing a finger examination." }
    ],
    intro: "<p>A 28-year-old, <b>3 months after delivery and breastfeeding</b>, has <b>severe pain with every stool</b> lasting an hour, and <b>bright red blood on the paper</b> for 8 weeks.</p>",
    stages: [
      { type: "history", q: "Ask.", items: [
        { t: "Pain pattern", a: "<b>Sharp pain during and for hours after stools.</b>", k: "key", why: "Typical fissure pain.", sec: "presentation" },
        { t: "Duration", a: "<b>8 weeks.</b>", k: "key", why: "Over 6 weeks = chronic.", sec: "overview" },
        { t: "Bowels", a: "Hard stools; codeine after delivery.", k: "ok", why: "Constipation is cause and result; codeine constipates.", sec: "manage" },
        { t: "Weight loss, diarrhoea", a: "None.", k: "ok", why: "Crohn's and cancer cause secondary fissures.", sec: "overview" }
      ] },
      { type: "exam", q: "Examine (gently).", items: [
        { t: "Gentle buttock separation", a: "<b>Posterior midline split with a sentinel tag.</b>", k: "key", why: "Posterior midline with a sentinel tag = chronic primary fissure.", sec: "presentation" },
        { t: "Digital rectal exam", a: "Deferred — too painful.", k: "low", why: "No finger examination if very painful.", sec: "glance" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Clinical diagnosis", tier: 1, tat: 1, a: "<b>No tests needed for a typical fissure.</b>", k: "key", why: "Typical site and features.", sec: "presentation" }
      ] },
      { type: "choose", tag: "Diagnose", q: "Diagnosis?", sec: "presentation",
        teach: "A tear in the anal lining below the dentate line; sphincter spasm reduces blood flow. Acute < 6 weeks; chronic > 6 weeks with sentinel tag and exposed sphincter fibres.",
        options: [
          { t: "Chronic primary posterior anal fissure", ok: true, why: "Posterior midline, 8 weeks, sentinel tag.", ref: "Merck; BJGP 2019" },
          { t: "Haemorrhoids", ok: false, harm: 15, why: "Haemorrhoids bleed painlessly." },
          { t: "Perianal abscess", ok: false, harm: 15, why: "Constant throbbing pain with swelling and fever." },
          { t: "Anal cancer — refer urgently", ok: false, harm: 10, why: "A typical midline fissure; cancer is indurated and irregular." }
        ] },
      { type: "choose", tag: "Step 1", q: "First treatment?", sec: "manage", heal: 15,
        teach: "Soft stools (fibre 18–30 g/day, fluids, ispaghula or lactulose); paracetamol or ibuprofen, avoid codeine; warm sitz baths 10–15 min after stools; lidocaine gel before stools for max 14 days.",
        options: [
          { t: "Fibre, fluids, lactulose; stop codeine; paracetamol; sitz baths; lidocaine gel before stools (≤ 14 days)", ok: true, why: "Soft stools and pain relief break the spasm cycle.", ref: "BJGP 2019; Merck" },
          { t: "More codeine for the pain", ok: false, harm: 25, pit: "codeine", why: "Codeine constipates and re-tears the fissure." },
          { t: "Lidocaine gel for 3 months", ok: false, harm: 10, why: "Short term only, max 14 days." },
          { t: "Examine under force today", ok: false, harm: 20, pit: "pr-exam", why: "No finger exam if very painful." }
        ] },
      { type: "choose", tag: "Step 2", q: "It is chronic. A sphincter relaxant — which, while breastfeeding?", sec: "manage",
        teach: "GTN 0.2–0.4% twice daily up to 8 weeks — headache common; avoid in pregnancy and lactation. Diltiazem 2% or nifedipine 0.2% twice daily — as effective, fewer side effects.",
        options: [
          { t: "Topical diltiazem 2% twice daily for up to 8 weeks", ok: true, why: "As effective as GTN and fewer side effects; GTN is avoided in lactation.", ref: "BJGP 2019; Merck" },
          { t: "GTN ointment", ok: false, harm: 20, pit: "gtn-lactation", why: "GTN is avoided in lactation." },
          { t: "Diltiazem 20% ointment", ok: false, harm: 30, why: "Tenfold error: the cream strength is 2%." },
          { t: "Steroid cream for months", ok: false, harm: 15, why: "Does not relax the sphincter." }
        ] },
      { type: "choose", tag: "Refer", q: "When do you refer?", sec: "glance",
        teach: "Refer adults not better at 8 weeks of treatment, children not better at 2 weeks, an unusual site or a suspected cause. Specialist: botulinum toxin or lateral internal sphincterotomy.",
        options: [
          { t: "Not healed after 8 weeks of treatment, or off-midline/multiple/painless fissures", ok: true, why: "These need specialist care or point to a secondary cause.", ref: "BJGP 2019" },
          { t: "Refer every fissure at first visit", ok: false, harm: 10, why: "Most heal with steps 1–2." },
          { t: "Never refer", ok: false, harm: 20, why: "Chronic non-healing needs surgery." },
          { t: "Refer only if she stops breastfeeding", ok: false, harm: 15, why: "Breastfeeding has nothing to do with the referral decision." }
        ] }
    ],
    debrief: `<ul><li><b>Pain during and after stools + blood on paper;</b> posterior midline split.</li>
      <li><b>Step 1:</b> fibre, fluids, laxative, sitz baths, lidocaine ≤ 14 days, no codeine.</li>
      <li><b>Step 2:</b> diltiazem 2% or GTN 0.2–0.4% (not in pregnancy/lactation) for 8 weeks.</li>
      <li><b>Refer:</b> not healed at 8 weeks, off-midline or unusual.</li></ul>`
  });
})();
