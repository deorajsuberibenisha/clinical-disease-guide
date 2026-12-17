/* Clinical Quest cases, set 34 (17 Dec 2026): Grade-1 BHU cases, fifth set (band 2, diff 2) —
   sulfonylurea hypoglycaemia, mumps with orchitis, recurrent child nosebleeds,
   minor head injury in a toddler, hand-foot-and-mouth disease in a crèche.
   Every finding, threshold and dose is taken from the named chapter (js/pages/<chapter>.js) and its references. */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;

  /* ===================== 1. Sulfonylurea hypoglycaemia ===================== */
  add({
    id: "hypo-glibenclamide", chapter: "hypo-adult", chapterTitle: "Hypoglycaemia — Adults",
    title: "Confused grandfather", teaser: "A 68-year-old on glibenclamide stopped eating during a chest infection and is found confused. Glucose 2.1. Fix it in minutes — and know why it comes back.", specialty: "Medicine", hue: 50, level: 2, diff: 2, band: 2,
    badge: "Check the Glucose", diagnosis: "Sulfonylurea-induced hypoglycaemia",
    patient: "Man, 68 years", setting: "Grade 1 BHU, Trashigang",
    vitals: { Pulse: "104", BP: "142/84", Temp: "37.8 °C", GCS: "12" }, start: 45, target: 23,
    objectives: [
      { t: "Check glucose in every confused patient", stages: [3] },
      { t: "Treat severe hypoglycaemia correctly", stages: [4] },
      { t: "Know sulfonylurea hypos recur and admit", stages: [5, 7] }
    ],
    pitfalls: [
      { id: "no-glucose", t: "Not checking glucose." },
      { id: "oral-unconscious", t: "Sugar by mouth to a drowsy patient." },
      { id: "send-home", t: "Sending a sulfonylurea hypo home." },
      { id: "dose-error", t: "Dose errors." }
    ],
    intro: "<p>A 68-year-old with type 2 diabetes on <b>glibenclamide</b> has a chest infection and has <b>eaten little for 2 days</b>. His family found him confused and sweating this morning.</p>",
    stages: [
      { type: "history", q: "Ask the family.", items: [
        { t: "Diabetes medicines and doses", a: "<b>Glibenclamide twice daily, still taken.</b>", k: "key", why: "Sulfonylureas cause prolonged hypos.", sec: "overview" },
        { t: "Eating, alcohol", a: "<b>Hardly eating for 2 days; no alcohol.</b>", k: "key", why: "Missed meals trigger hypos.", sec: "overview" },
        { t: "Kidney disease", a: "Told his kidneys are 'weak'.", k: "key", why: "Reduced clearance prolongs sulfonylurea effect.", sec: "overview" },
        { t: "Weakness on one side?", a: "No.", k: "ok", why: "Hypoglycaemia can mimic stroke.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine.", items: [
        { t: "Consciousness, airway", a: "<b>GCS 12, can't swallow safely.</b>", k: "key", why: "Decides IV vs oral.", sec: "manage" },
        { t: "Sweating, tremor", a: "Sweaty, tremulous.", k: "key", why: "Adrenergic signs.", sec: "patho" },
        { t: "Chest", a: "Right basal crackles.", k: "ok", why: "The infection that cut his appetite.", sec: "presentation" }
      ] },
      { type: "tests", q: "First test.", items: [
        { t: "Capillary glucose", tier: 1, tat: 2, a: "<b>2.1 mmol/L (38 mg/dL).</b>", k: "key", why: "Hypoglycaemia under 3 is clinically important.", sec: "invest" },
        { t: "CT head before glucose", tier: 3, tat: 240, a: "Delay.", k: "harm", why: "Check glucose first in confusion.", sec: "ddx" }
      ] },
      { type: "choose", tag: "Recognise", q: "Confused, sweaty diabetic, glucose 2.1 mmol/L. What?", sec: "glance",
        teach: "Under 4 mmol/L (70 mg/dL) in diabetes is hypoglycaemia; under 3 mmol/L (54 mg/dL) clinically important; needing help = severe. Confusion, aggression (mistaken for drunkenness), focal weakness (mimics stroke), seizures, coma.",
        options: [
          { t: "Severe hypoglycaemia (level 3) from glibenclamide", ok: true, why: "Low glucose and needs help from others.", ref: "ADA 2024; Bhutan STG 5.5" },
          { t: "Stroke", ok: false, harm: 15, pit: "no-glucose", why: "Correct glucose first; reassess." },
          { t: "Pneumonia confusion only", ok: false, harm: 15, pit: "no-glucose", why: "A glucose of 2.1 explains the confusion." },
          { t: "Drunk", ok: false, harm: 15, why: "He drank no alcohol and his glucose is low." }
        ] },
      { type: "choose", tag: "Treat", q: "GCS 12, unsafe swallow. Treatment?", sec: "manage", heal: 20,
        teach: "Drowsy/unconscious: recovery position; 10% dextrose 150–200 mL IV over 15 min (or 20% 75–100 mL; STG 25% 50 mL); recheck in 10 min. No IV: glucagon 1 mg IM (not on NEML) or sugar by NG. Conscious: 15–20 g fast sugar, recheck 15 min.",
        options: [
          { t: "10% dextrose 200 mL IV over 15 minutes; recheck glucose in 10 minutes", ok: true, why: "Rapidly restores brain glucose.", ref: "Bhutan STG 5.5; JBDS" },
          { t: "Sugar water by mouth", ok: false, harm: 20, pit: "oral-unconscious", why: "Unsafe swallow — aspiration risk." },
          { t: "10% dextrose 2,000 mL bolus", ok: false, harm: 25, pit: "dose-error", why: "A tenfold error — 150–200 mL." },
          { t: "Insulin", ok: false, harm: 30, why: "Insulin lowers glucose further." }
        ] },
      { type: "choose", tag: "Recurs", q: "He wakes and eats. Glucose 7.2. Send home?", sec: "manage",
        teach: "Sulfonylurea or long-acting insulin: 10% dextrose infusion 100 mL/h, admit 24–72 h; sulfonylurea hypos recur. Then long-acting carbohydrate; find the cause.",
        options: [
          { t: "No — start a 10% dextrose infusion and refer for 24–72 hour admission", ok: true, why: "Glibenclamide keeps acting, especially with weak kidneys.", ref: "Chapter; JBDS" },
          { t: "Home now that he's awake", ok: false, harm: 25, pit: "send-home", why: "Hypos recur for many hours." },
          { t: "Home with double glibenclamide", ok: false, harm: 30, why: "Glibenclamide caused this hypo." },
          { t: "Home with a sweet drink", ok: false, harm: 20, pit: "send-home", why: "Not enough for a sulfonylurea hypo." }
        ] },
      { type: "choose", tag: "Why?", q: "Why do warning symptoms sometimes fail?", sec: "patho",
        teach: "Adrenergic (sweating, tremor, palpitations, hunger) then neuroglycopenic (confusion, seizures, coma). Repeated hypos blunt warnings (hypoglycaemia unawareness); beta-blockers mask them.",
        options: [
          { t: "Repeated hypos and beta-blockers blunt the adrenaline warning signs", ok: true, why: "Explains silent severe hypos.", ref: "Chapter pathophysiology" },
          { t: "Old people don't feel hunger", ok: false, why: "Unawareness is the mechanism." },
          { t: "Diabetes protects the brain", ok: false, why: "The brain depends on glucose." },
          { t: "Glucose meters are wrong", ok: false, why: "The physiology explains it." }
        ] },
      { type: "choose", tag: "Prevent", q: "Before discharge from hospital, what changes?", sec: "overview",
        teach: "Commonest cause: insulin or sulfonylurea with missed meals, exercise, alcohol or kidney impairment. Review the drug, sick-day rules, teach family to check glucose.",
        options: [
          { t: "Review glibenclamide (kidneys), sick-day rules: reduce or hold it when not eating; teach glucose checks", ok: true, why: "Prevents the next severe hypo.", ref: "ADA 2024; chapter" },
          { t: "Keep the same dose", ok: false, harm: 15, why: "The same dose carries the same risk again." },
          { t: "Stop all diabetes care", ok: false, harm: 15, why: "Adjust treatment; don't abandon it." },
          { t: "Eat sweets all day", ok: false, harm: 10, why: "Eating sweets all day is not a plan." }
        ] },
      { type: "choose", tag: "Drunk?", scene: "<p><b>Another man</b> is brought in 'drunk' and aggressive; he's malnourished and drinks daily. Glucose 2.4 mmol/L.</p>", q: "What first?", sec: "manage",
        teach: "Check glucose in every drunk patient. Malnourished or alcohol: thiamine 100 mg IV before or with glucose; glucagon doesn't work in alcohol, starvation, liver disease.",
        options: [
          { t: "Thiamine 100 mg IV with IV dextrose", ok: true, why: "Prevents Wernicke's; corrects glucose.", ref: "Chapter" },
          { t: "Glucagon IM", ok: false, harm: 10, why: "Doesn't work in alcohol or starvation." },
          { t: "Sleep it off", ok: false, harm: 25, why: "Untreated hypoglycaemia can kill." },
          { t: "Thiamine 1,000 mg", ok: false, harm: 10, pit: "dose-error", why: "A tenfold error — 100 mg." }
        ] }
    ],
    debrief: `<ul><li><b>Check glucose</b> in every confused, drowsy, 'drunk' or stroke-like patient.</li>
      <li><b>Conscious:</b> 15–20 g fast sugar, recheck 15 min. <b>Drowsy:</b> 10% dextrose 150–200 mL IV.</li>
      <li><b>Sulfonylurea hypos recur</b> — dextrose infusion and admit 24–72 h.</li>
      <li><b>Alcohol/malnourished:</b> thiamine 100 mg with glucose; glucagon won't work.</li>
      <li><b>Prevent:</b> review drug and kidneys, sick-day rules.</li></ul>`
  });

  /* ===================== 2. Mumps with orchitis ===================== */
  add({
    id: "mumps-hostel", chapter: "mumps", chapterTitle: "Mumps",
    title: "Swollen cheeks in the hostel", teaser: "A 19-year-old college student has a painful swelling in front of the ear; three hostel mates had the same. A week later, a painful testis.", specialty: "Primary care", hue: 30, level: 2, diff: 2, band: 2,
    badge: "Lifted Earlobe", diagnosis: "Mumps parotitis, later orchitis",
    patient: "Man, 19 years", setting: "Grade 1 BHU near a college",
    vitals: { Temp: "38.3 °C", Pulse: "92" }, start: 55, target: 21,
    objectives: [
      { t: "Recognise mumps parotitis", stages: [3] },
      { t: "Treat supportively and isolate", stages: [4, 5] },
      { t: "Manage complications safely", stages: [7, 8] }
    ],
    pitfalls: [
      { id: "abx-mumps", t: "Antibiotics for viral mumps." },
      { id: "miss-torsion", t: "Missing testicular torsion." },
      { id: "miss-mening", t: "Missing meningitis." }
    ],
    intro: "<p>A 19-year-old college student has had <b>painful swelling in front of the right ear</b> for 2 days with fever. Three hostel mates had the same.</p>",
    stages: [
      { type: "history", q: "Ask.", items: [
        { t: "Pain with chewing or sour food?", a: "<b>Yes — lemon makes it worse.</b>", k: "key", why: "Saliva flow worsens parotid pain.", sec: "presentation" },
        { t: "Contacts", a: "<b>Three hostel mates with swollen cheeks.</b>", k: "key", why: "Outbreaks in hostels.", sec: "overview" },
        { t: "MMR vaccination", a: "Unsure.", k: "ok", why: "Two doses ~88% effective.", sec: "glance" },
        { t: "Headache, neck stiffness, testicular pain", a: "None.", k: "key", why: "Complications.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine.", items: [
        { t: "Swelling", a: "<b>Tender swelling lifting the earlobe and blurring the jaw angle.</b>", k: "key", why: "Parotid, not a lymph node.", sec: "presentation" },
        { t: "Parotid duct", a: "No pus.", k: "key", why: "Pus suggests bacterial parotitis.", sec: "ddx" },
        { t: "Teeth", a: "Healthy.", k: "ok", why: "Dental abscess mimic.", sec: "ddx" }
      ] },
      { type: "tests", q: "Tests?", items: [
        { t: "Clinical diagnosis; buccal swab PCR in an outbreak", tier: 2, tat: 2880, a: "Swab sent for outbreak confirmation.", k: "key", why: "Confirmation helps in outbreaks.", sec: "invest" },
        { t: "Blood culture", tier: 2, tat: 2880, a: "Not needed.", k: "low", why: "Viral illness.", sec: "invest" }
      ] },
      { type: "choose", tag: "Diagnose", q: "Tender swelling lifting the earlobe, pain with sour food, hostel cluster. What?", sec: "presentation",
        teach: "Mumps: painful parotid swelling in front of and below the ear, lifting the earlobe and blurring the jaw angle; one or both sides. Bacterial parotitis: red, very tender, pus from the duct. Lymph node: ear lobe not lifted.",
        options: [
          { t: "Mumps parotitis", ok: true, why: "Classic signs in a hostel outbreak.", ref: "Bhutan STG §8.5.7; CDC" },
          { t: "Bacterial parotitis", ok: false, why: "There is no pus from the parotid duct." },
          { t: "Cervical lymphadenitis", ok: false, why: "The earlobe is lifted — parotid." },
          { t: "Dental abscess", ok: false, why: "His teeth are healthy, so not dental." }
        ] },
      { type: "choose", tag: "Treat", q: "Treatment?", sec: "manage", heal: 10,
        teach: "Supportive: paracetamol or ibuprofen, soft diet, avoid sour foods, plenty of fluids. Antibiotics only for secondary bacterial infection. No antiviral.",
        options: [
          { t: "Paracetamol or ibuprofen, fluids, soft food, avoid sour foods", ok: true, why: "Mumps is viral and self-limiting.", ref: "Bhutan STG; Merck" },
          { t: "Amoxicillin", ok: false, harm: 10, pit: "abx-mumps", why: "Antibiotics don't treat viral mumps." },
          { t: "Aciclovir", ok: false, harm: 5, why: "No antiviral works for mumps." },
          { t: "Incise the swelling", ok: false, harm: 20, why: "There's no pus to drain in mumps." }
        ] },
      { type: "choose", tag: "Isolate", q: "How long should he stay away from the hostel?", sec: "glance",
        teach: "Infectious 2 days before to 5 days after swelling starts; isolate 5 days. 15–30% have no symptoms.",
        options: [
          { t: "5 days after the swelling started; notify the college and district health office", ok: true, why: "Limits spread in close-contact groups.", ref: "CDC; Bhutan STG" },
          { t: "No isolation needed", ok: false, harm: 10, why: "Mumps spreads in hostels." },
          { t: "Isolate for a month", ok: false, why: "Infectivity ends ~5 days after swelling." },
          { t: "Until all contacts get antibiotics", ok: false, harm: 10, pit: "abx-mumps", why: "Antibiotics don't prevent mumps." }
        ] },
      { type: "choose", tag: "Why?", q: "Why can mumps affect the testes, pancreas and brain?", sec: "patho",
        teach: "Virus multiplies in the upper airway and nodes, then spreads in the blood to glands (parotid, testis, ovary, breast, pancreas) and the nervous system (meningitis, encephalitis, deafness).",
        options: [
          { t: "The virus spreads in the blood to glands and the nervous system", ok: true, why: "Explains orchitis, pancreatitis, meningitis.", ref: "CDC; chapter" },
          { t: "Swelling spreads by touch", ok: false, why: "Spread is through the blood." },
          { t: "Antibiotic side effects", ok: false, why: "The mumps virus itself causes it." },
          { t: "Only adults get complications", ok: false, why: "Complications can occur at any age." }
        ] },
      { type: "choose", tag: "Testis", scene: "<p><b>A week later</b>: painful swollen right testis, fever. He felt it come on over a day.</p>", q: "What now?", sec: "manage",
        teach: "Orchitis (about 30% of unvaccinated men), usually one-sided, about a week after parotitis: bed rest, scrotal support, ice, analgesia; steroids not shown to help. Exclude testicular torsion if the history or exam is unclear.",
        options: [
          { t: "Likely mumps orchitis: scrotal support, ice, analgesia — but refer urgently if torsion can't be excluded", ok: true, why: "Torsion loses the testis within hours.", ref: "Merck; CDC" },
          { t: "Steroids to protect fertility", ok: false, harm: 10, why: "Not shown to help; may lower testosterone." },
          { t: "Ignore — it always settles", ok: false, harm: 15, pit: "miss-torsion", why: "Always consider testicular torsion." },
          { t: "Antibiotics", ok: false, harm: 10, pit: "abx-mumps", why: "Mumps orchitis is viral; antibiotics don't help." }
        ] },
      { type: "choose", tag: "Headache", scene: "<p><b>A hostel mate</b> with mumps has severe headache, vomiting and neck stiffness.</p>", q: "What now?", sec: "presentation",
        teach: "Meningitis up to 10% (CDC); usually benign in mumps, but bacterial meningitis must be excluded — refer.",
        options: [
          { t: "Refer urgently to exclude bacterial meningitis", ok: true, why: "Can't distinguish clinically at a BHU.", ref: "CDC; chapter" },
          { t: "Paracetamol and rest", ok: false, harm: 20, pit: "miss-mening", why: "Neck stiffness needs assessment." },
          { t: "It's just mumps", ok: false, harm: 20, pit: "miss-mening", why: "Exclude bacterial meningitis." },
          { t: "Steroids", ok: false, harm: 10, why: "Steroids are not indicated here." }
        ] }
    ],
    debrief: `<ul><li><b>Mumps:</b> painful parotid swelling lifting the earlobe; pain with sour food; outbreaks in hostels.</li>
      <li><b>Supportive</b> care; no antibiotics unless secondary infection.</li>
      <li><b>Isolate 5 days</b> after swelling; notify clusters.</li>
      <li><b>Orchitis</b> ~1 week later: support, ice, analgesia — exclude torsion.</li>
      <li><b>Meningitis, pancreatitis, deafness</b> are complications. Prevent with MMR.</li></ul>`
  });

  /* ===================== 3. Recurrent child nosebleeds ===================== */
  add({
    id: "epistaxis-boy-thimphu", chapter: "epistaxis-child", chapterTitle: "Epistaxis (Nosebleed) — Children",
    title: "Five nosebleeds this winter", teaser: "An 8-year-old keeps bleeding from the left nostril. Most are from picking — but know the few that aren't.", specialty: "ENT", hue: 0, level: 2, diff: 2, band: 2,
    badge: "Pinch the Soft Part", diagnosis: "Recurrent anterior epistaxis from Little's area",
    patient: "Boy, 8 years", setting: "Grade 1 BHU, Thimphu",
    vitals: { Pulse: "96", BP: "100/64", Temp: "36.7 °C" }, start: 55, target: 21,
    objectives: [
      { t: "Give correct first aid", stages: [3] },
      { t: "Find the cause and treat recurrent bleeds", stages: [4, 5] },
      { t: "Recognise red flags", stages: [7, 8] }
    ],
    pitfalls: [
      { id: "head-back", t: "Tilting the head back." },
      { id: "miss-bleeding-disorder", t: "Missing a bleeding disorder or dengue." },
      { id: "miss-jna", t: "Missing an adolescent's angiofibroma." }
    ],
    intro: "<p>An 8-year-old has had <b>five nosebleeds this winter</b>, all from the left nostril, each stopping within 10 minutes. He's bleeding now.</p>",
    stages: [
      { type: "history", q: "Ask.", items: [
        { t: "Picking, colds, dry air?", a: "<b>Picks his nose; has a cold.</b>", k: "key", why: "Commonest causes.", sec: "overview" },
        { t: "Bruising, gum bleeding, family bleeding history?", a: "<b>None.</b>", k: "key", why: "Bleeding disorder.", sec: "presentation" },
        { t: "Fever, rash (dengue season)?", a: "No.", k: "ok", why: "Dengue warning sign.", sec: "presentation" },
        { t: "One-sided blockage?", a: "No.", k: "ok", why: "Mass.", sec: "ddx" }
      ] },
      { type: "exam", q: "Examine.", items: [
        { t: "Front of the septum with a light (after bleeding stops)", a: "<b>Crusting and a prominent vessel on the left anterior septum.</b>", k: "key", why: "Little's area.", sec: "patho" },
        { t: "Skin, gums, nodes, pallor", a: "<b>No bruises, petechiae or pallor.</b>", k: "key", why: "Red flags absent.", sec: "presentation" },
        { t: "Nasal mass, foreign body", a: "None.", k: "ok", why: "Other causes.", sec: "ddx" }
      ] },
      { type: "tests", q: "Tests?", items: [
        { t: "Blood count and clotting", tier: 2, tat: 120, a: "Not needed.", k: "low", why: "Only with heavy bleeds, bleeding elsewhere, family history, under 2, anaemia.", sec: "invest" },
        { t: "Look with good light", tier: 1, tat: 2, a: "<b>Anterior bleeding point seen.</b>", k: "key", why: "Most bleeds are anterior.", sec: "invest" }
      ] },
      { type: "choose", tag: "First aid", q: "He's bleeding now. First aid?", sec: "glance",
        teach: "Sit up and forward, pinch the soft part of the nose for 10 minutes by the clock without letting go; spit out blood; ice to suck.",
        options: [
          { t: "Sit up, lean forward, pinch the soft nose for 10 minutes by the clock", ok: true, why: "Compresses Little's area and stops most bleeds.", ref: "Bhutan STG §14.5" },
          { t: "Tilt the head back", ok: false, harm: 15, pit: "head-back", why: "Blood is swallowed; vomiting and hidden loss." },
          { t: "Pinch the bony bridge", ok: false, harm: 10, why: "Pressure must be on the soft part." },
          { t: "Pinch for 1 minute and check", ok: false, harm: 10, why: "Hold 10 minutes without peeking." }
        ] },
      { type: "choose", tag: "Cause", q: "Crusts and a prominent vessel, picking, a cold, no red flags. Cause?", sec: "patho",
        teach: "Little's area vessels lie under thin mucosa within finger's reach; colds and dry air make mucosa fragile; crusts are picked off and bleeding restarts.",
        options: [
          { t: "Anterior bleed from Little's area — the dry-crust-picking cycle", ok: true, why: "Explains recurrent short one-sided bleeds.", ref: "Chapter" },
          { t: "Leukaemia", ok: false, harm: 10, pit: "miss-bleeding-disorder", why: "No pallor, bruising or nodes." },
          { t: "Haemophilia", ok: false, why: "No family history or other bleeding." },
          { t: "High blood pressure", ok: false, why: "Not a cause in a well child." }
        ] },
      { type: "choose", tag: "Prevent", q: "How do you stop the recurrences?", sec: "manage", heal: 10,
        teach: "Trim nails; antiseptic cream or mupirocin 2% to the front of the nose for about 10 days; petroleum jelly at night through winter; silver nitrate cautery for a visible vessel if bleeds continue (trained doctor, one side).",
        options: [
          { t: "Trim nails, mupirocin (or antiseptic cream) to the front of the nose ~10 days, petroleum jelly at night", ok: true, why: "Breaks the crust-pick cycle.", ref: "Chapter; Cochrane" },
          { t: "Pack the nose for a week", ok: false, harm: 10, why: "Packing is for active bleeding that won't stop." },
          { t: "Oral antibiotics for a month", ok: false, harm: 10, why: "Oral antibiotics are not needed." },
          { t: "Cauterise both sides at once", ok: false, harm: 15, why: "One side at a time — septal perforation risk." }
        ] },
      { type: "choose", tag: "Not stopping", scene: "<p><b>Another child</b>: 20 minutes of good pressure and the bleed continues.</p>", q: "Next?", sec: "manage",
        teach: "Remove clots, look with a light; oxymetazoline-soaked cotton; repeat pressure; still bleeding → anterior pack (Vaseline gauze, STG) and refer to ENT.",
        options: [
          { t: "Clear clots, oxymetazoline pledget, repeat pressure; then Vaseline gauze pack and refer", ok: true, why: "Stepwise control before referral.", ref: "Bhutan STG §14.5" },
          { t: "Keep pinching for another hour", ok: false, harm: 10, why: "Escalate after failed pressure." },
          { t: "Tilt the head back", ok: false, harm: 15, pit: "head-back", why: "Swallowed blood hides loss." },
          { t: "Send home", ok: false, harm: 20, why: "He is still actively bleeding." }
        ] },
      { type: "choose", tag: "Red flag", scene: "<p><b>A 15-year-old boy</b>: blocked left nostril for months and heavy recurrent bleeds.</p>", q: "What do you suspect?", sec: "ddx",
        teach: "Adolescent boy, one-sided blockage, heavy recurrent bleeds: juvenile nasopharyngeal angiofibroma — refer; do not biopsy outside a specialist centre.",
        options: [
          { t: "Juvenile nasopharyngeal angiofibroma — refer to ENT; no biopsy here", ok: true, why: "Biopsy can cause torrential bleeding.", ref: "Chapter" },
          { t: "Picking — mupirocin", ok: false, harm: 20, pit: "miss-jna", why: "Blockage plus heavy bleeds is a red flag." },
          { t: "Biopsy the mass at the BHU", ok: false, harm: 30, pit: "miss-jna", why: "Never biopsy outside a specialist centre." },
          { t: "Allergy spray", ok: false, harm: 15, pit: "miss-jna", why: "An allergy spray misses a tumour." }
        ] },
      { type: "choose", tag: "Bruises", scene: "<p><b>A 6-year-old</b> with nosebleeds also has petechiae and bruises on the legs.</p>", q: "What now?", sec: "presentation",
        teach: "Red flags: heavy bleeding, pallor, bruising, petechiae, fever with rash (dengue). FBC, film, clotting; paediatric or haematology review (ITP, leukaemia, von Willebrand).",
        options: [
          { t: "Refer for blood count, film and clotting (ITP, leukaemia, bleeding disorder)", ok: true, why: "Bleeding elsewhere points beyond the nose.", ref: "Chapter" },
          { t: "Nasal cream only", ok: false, harm: 20, pit: "miss-bleeding-disorder", why: "Petechiae are a red flag." },
          { t: "Aspirin for pain", ok: false, harm: 20, why: "Aspirin worsens bleeding." },
          { t: "Reassure", ok: false, harm: 20, pit: "miss-bleeding-disorder", why: "Petechiae need investigation." }
        ] }
    ],
    debrief: `<ul><li><b>First aid:</b> sit forward, pinch the soft nose 10 minutes by the clock — never head back.</li>
      <li><b>Most bleeds</b> are from Little's area: picking, colds, dry air.</li>
      <li><b>Recurrent:</b> nails, mupirocin/antiseptic cream ~10 days, petroleum jelly; cautery one side.</li>
      <li><b>Not stopping:</b> clots out, oxymetazoline, pressure, Vaseline pack, refer.</li>
      <li><b>Red flags:</b> bruises/petechiae, pallor, dengue, adolescent boy with blockage (angiofibroma — no biopsy).</li></ul>`
  });

  /* ===================== 4. Toddler minor head injury ===================== */
  add({
    id: "headinjury-toddler-paro", chapter: "headinjury-child", chapterTitle: "Head Injury — Children",
    title: "Fell off the bed", teaser: "A 3-year-old fell a metre onto a wooden floor, cried at once and vomited once. Now he is playing. CT is a day's journey away — does he need it?", specialty: "Paediatrics", hue: 230, level: 2, diff: 2, band: 2,
    badge: "Very Low Risk", diagnosis: "Minor head injury (PECARN intermediate: one vomit)",
    patient: "Boy, 3 years, 14 kg", setting: "Grade 1 BHU, Paro",
    vitals: { Pulse: "110", RR: "24", GCS: "15", SpO2: "99%" }, start: 55, target: 26,
    objectives: [
      { t: "Assess with ABCDE, GCS and danger signs", stages: [3] },
      { t: "Use PECARN to decide CT vs observation", stages: [4] },
      { t: "Give safe advice; recognise severe injury and abuse", stages: [5, 7, 8] }
    ],
    pitfalls: [
      { id: "ct-everyone", t: "Sending every child for CT." },
      { id: "miss-severe", t: "Missing danger signs." },
      { id: "miss-abuse", t: "Missing abusive head trauma." },
      { id: "dose-error", t: "Dose errors." }
    ],
    intro: "<p>A 3-year-old (14 kg) fell <b>1 metre from a bed onto a wooden floor</b> an hour ago. He cried at once, <b>vomited once</b>, and is now playing.</p>",
    stages: [
      { type: "history", q: "Ask.", items: [
        { t: "Height and mechanism", a: "<b>1 metre from a bed.</b>", k: "key", why: "Severity of mechanism.", sec: "presentation" },
        { t: "Loss of consciousness, vomiting, behaviour", a: "<b>Cried at once; vomited once; acting normally.</b>", k: "key", why: "PECARN features.", sec: "presentation" },
        { t: "Seizure?", a: "None.", k: "ok", why: "Danger sign.", sec: "presentation" },
        { t: "Does the story fit his development?", a: "Yes — he climbs on the bed.", k: "key", why: "Abuse screen.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine.", items: [
        { t: "GCS, pupils", a: "<b>GCS 15, pupils equal.</b>", k: "key", why: "High-risk features absent.", sec: "presentation" },
        { t: "Scalp", a: "<b>Small frontal bruise; no boggy swelling.</b>", k: "key", why: "Skull fracture signs absent.", sec: "overview" },
        { t: "Other injuries, bruises elsewhere", a: "None.", k: "ok", why: "Abuse and other trauma.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests?", items: [
        { t: "Bedside glucose", tier: 1, tat: 2, a: "5.5 mmol/L.", k: "ok", why: "In any drowsy child.", sec: "invest" },
        { t: "Skull X-ray", tier: 2, tat: 60, a: "Not useful.", k: "harm", why: "Skull X-ray does not replace CT.", sec: "invest" },
        { t: "Repeat GCS and observation chart", tier: 1, tat: 5, a: "<b>Stays GCS 15.</b>", k: "key", why: "Observation is the test.", sec: "manage" }
      ] },
      { type: "choose", tag: "Danger?", q: "Which features would mean urgent referral?", sec: "presentation",
        teach: "Danger signs: GCS 14 or less, drowsy, irritable, not acting normally; bulging fontanelle, unequal pupils, seizures; repeated vomiting, severe headache; injury that doesn't match the story.",
        options: [
          { t: "Drowsiness or GCS ≤ 14, unequal pupils, seizures, repeated vomiting, injury not fitting the story", ok: true, why: "These need CT and neurosurgical care.", ref: "PECARN; NICE" },
          { t: "Any crying after a fall", ok: false, why: "Crying at once is reassuring." },
          { t: "Any bruise", ok: false, why: "Small frontal bruises are low risk." },
          { t: "Nothing — children bounce back", ok: false, harm: 15, pit: "miss-severe", why: "You must know the danger signs." }
        ] },
      { type: "choose", tag: "PECARN", q: "GCS 15, normal behaviour, small frontal bruise, one vomit. CT?", sec: "glance",
        teach: "PECARN: high risk (altered mental state, skull fracture signs) → CT; intermediate (e.g. vomiting, LOC, severe mechanism) → observe 4–6 h or CT; very low → no CT. CT and neurosurgery are mainly at the national referral hospital.",
        options: [
          { t: "Observe 4–6 hours at the BHU; CT only if symptoms persist or worsen", ok: true, why: "One vomit is intermediate; observation avoids needless travel and radiation.", ref: "PECARN 2009; chapter" },
          { t: "Send to Thimphu for CT now", ok: false, harm: 10, pit: "ct-everyone", why: "Not high risk; observe first." },
          { t: "Discharge immediately, no advice", ok: false, harm: 10, why: "Observe, then give clear advice." },
          { t: "Skull X-ray instead", ok: false, harm: 5, why: "A skull X-ray doesn't replace CT." }
        ] },
      { type: "choose", tag: "Discharge", q: "After 5 hours he's well and eating. Advice?", sec: "manage",
        teach: "Minor injury: discharge with clear advice; paracetamol 15 mg/kg (14 kg → 210 mg) for pain; return for drowsiness, repeated vomiting, severe headache, seizure, unequal pupils, behaviour change.",
        options: [
          { t: "Paracetamol 210 mg (15 mg/kg) if needed; return for drowsiness, repeated vomiting, seizure or behaviour change", ok: true, why: "Safe discharge with a clear safety net.", ref: "Chapter" },
          { t: "Paracetamol 2,100 mg", ok: false, harm: 30, pit: "dose-error", why: "A tenfold error — 15 mg/kg is 210 mg." },
          { t: "Keep him awake all night", ok: false, why: "Not needed; wake to check if worried." },
          { t: "No advice", ok: false, harm: 10, why: "Parents need warning signs." }
        ] },
      { type: "choose", tag: "Why?", q: "Why are infants injured more easily?", sec: "overview",
        teach: "Infants have a large head, thin skull and weak neck: skull fractures and subdurals occur with less force; scalp haematomas can hide fractures. Secondary injury from hypoxia, hypotension, hypoglycaemia, seizures.",
        options: [
          { t: "Large head, thin skull and weak neck let less force cause fractures and bleeds", ok: true, why: "Explains lower thresholds in infants.", ref: "Chapter" },
          { t: "Their brains are fully protected", ok: false, why: "Infants are more vulnerable, not protected." },
          { t: "Open sutures prevent all bleeding", ok: false, why: "Open sutures buy only a little time." },
          { t: "Infants never get head injuries", ok: false, why: "Falls and abuse both injure infants." }
        ] },
      { type: "choose", tag: "Severe", scene: "<p><b>Another child</b>, 20 kg, after a fall from a roof: GCS 9, vomiting, one pupil larger.</p>", q: "What at the BHU?", sec: "manage",
        teach: "Severe: airway, oxygen to SpO₂ 94–98%, avoid hypotension (0.9% saline 10–20 mL/kg), glucose, head up 30°, treat seizures; STG: oxygen, IV saline, stat antibiotic for open or basal fracture, refer immediately with an escort.",
        options: [
          { t: "Airway, oxygen, IV saline to keep BP, head up 30°, refer immediately with an escort", ok: true, why: "Prevents secondary brain injury during transfer.", ref: "Bhutan STG §12.1.4" },
          { t: "Observe for 6 hours", ok: false, harm: 25, pit: "miss-severe", why: "Unequal pupil = herniation risk." },
          { t: "Saline 200 mL/kg", ok: false, harm: 25, pit: "dose-error", why: "A tenfold error — 10–20 mL/kg boluses." },
          { t: "Lie flat and sedate", ok: false, harm: 15, why: "Head up; avoid sedation hiding decline." }
        ] },
      { type: "choose", tag: "Infant", scene: "<p><b>A 4-month-old</b>, 'rolled off the sofa', is irritable and vomiting with a bulging fontanelle; bruises on the chest.</p>", q: "What do you consider?", sec: "presentation",
        teach: "Infants: bulging fontanelle, irritability, vomiting, poor feeding; unexplained or inconsistent injuries, bruises in non-mobile infants → abusive head trauma: admit, protect, document, child protection.",
        options: [
          { t: "Abusive head trauma — urgent referral, document, involve child protection", ok: true, why: "A 4-month-old can't roll off with this injury; bruises in a non-mobile infant.", ref: "Chapter; NICE" },
          { t: "Accidental fall — home", ok: false, harm: 25, pit: "miss-abuse", why: "Story doesn't fit; dangerous signs." },
          { t: "Colic", ok: false, harm: 20, pit: "miss-abuse", why: "Bulging fontanelle is not colic." },
          { t: "Accuse the parents in the waiting room", ok: false, harm: 10, why: "Follow the safeguarding process." }
        ] }
    ],
    debrief: `<ul><li><b>Danger signs:</b> GCS ≤ 14, drowsy, unequal pupils, seizures, repeated vomiting, story doesn't fit.</li>
      <li><b>PECARN:</b> high risk → CT; intermediate → observe 4–6 h; very low → no CT.</li>
      <li><b>Discharge advice</b> with paracetamol 15 mg/kg and clear return signs.</li>
      <li><b>Severe:</b> airway, oxygen, saline 10–20 mL/kg, head up 30°, escorted referral.</li>
      <li><b>Infants:</b> think abusive head trauma.</li></ul>`
  });

  /* ===================== 5. Hand, foot and mouth disease ===================== */
  add({
    id: "hfmd-creche", chapter: "hfmd-child", chapterTitle: "Hand, Foot & Mouth Disease",
    title: "Blisters on hands and feet", teaser: "A crèche outbreak: a 3-year-old with fever, mouth ulcers and blisters on palms and soles. Most go home — learn which ones don't.", specialty: "Paediatrics", hue: 300, level: 2, diff: 2, band: 2,
    badge: "Watch for Jerks", diagnosis: "Hand, foot and mouth disease (stage 1)",
    patient: "Girl, 3 years, 14 kg", setting: "Grade 1 BHU",
    vitals: { Temp: "38.5 °C", Pulse: "124", RR: "26" }, start: 55, target: 21,
    objectives: [
      { t: "Recognise HFMD", stages: [3] },
      { t: "Treat at home safely", stages: [4] },
      { t: "Spot danger signs and control the outbreak", stages: [6, 7] }
    ],
    pitfalls: [
      { id: "miss-ev71", t: "Missing neurological danger signs." },
      { id: "abx-viral", t: "Antibiotics for HFMD." },
      { id: "dose-error", t: "Dose errors." }
    ],
    intro: "<p>A 3-year-old (14 kg) from a crèche has <b>fever, mouth ulcers and blisters</b> on her hands and feet. Several crèche children are ill.</p>",
    stages: [
      { type: "history", q: "Ask.", items: [
        { t: "Drinking, urine", a: "<b>Drinking slowly because of mouth pain; passing urine.</b>", k: "key", why: "Dehydration risk.", sec: "complications" },
        { t: "Drowsiness, jerks, vomiting, weakness?", a: "<b>None.</b>", k: "key", why: "EV71 danger signs.", sec: "glance" },
        { t: "Contacts", a: "Crèche outbreak.", k: "ok", why: "Notify clusters.", sec: "glance" }
      ] },
      { type: "exam", q: "Examine.", items: [
        { t: "Palms, soles, buttocks, mouth", a: "<b>Grey oval vesicles with red halo on palms and soles; ulcers on tongue.</b>", k: "key", why: "Typical HFMD.", sec: "presentation" },
        { t: "Alertness, breathing, neuro", a: "Alert, normal breathing, no ataxia.", k: "key", why: "Stage 1.", sec: "glance" },
        { t: "Hydration", a: "Moist mouth.", k: "ok", why: "Hydration status.", sec: "manage" }
      ] },
      { type: "tests", q: "Tests?", items: [
        { t: "None for mild disease; swabs only in outbreaks/severe", tier: 1, tat: 2, a: "<b>Clinical diagnosis.</b>", k: "key", why: "No tests in mild cases.", sec: "invest" },
        { t: "Blood culture", tier: 2, tat: 2880, a: "Not needed.", k: "low", why: "Viral illness.", sec: "invest" }
      ] },
      { type: "choose", tag: "Diagnose", q: "Fever, mouth ulcers, vesicles on palms and soles in a crèche outbreak.", sec: "presentation",
        teach: "HFMD: fever, sore mouth, grey oval vesicles with red halo on palms/soles and buttocks, mouth ulcers. Chickenpox is trunk-first and spares palms/soles; herpetic gingivostomatitis has swollen gums.",
        options: [
          { t: "Hand, foot and mouth disease", ok: true, why: "Classic distribution in an outbreak.", ref: "Bhutan STG 16.1.3.4; WHO WPRO" },
          { t: "Chickenpox", ok: false, why: "Chickenpox starts on the trunk and spares palms." },
          { t: "Scabies", ok: false, why: "No burrows; fever and mouth ulcers." },
          { t: "Measles", ok: false, why: "No cough, coryza, conjunctivitis or Koplik spots." }
        ] },
      { type: "choose", tag: "Treat", q: "She's alert and drinking. Plan?", sec: "manage", heal: 10,
        teach: "Stage 1: home care, paracetamol 15 mg/kg (14 kg → 210 mg) 6-hourly, cold fluids and soft food, stay home while unwell; return for jerks, vomiting, drowsiness, weakness or fast breathing.",
        options: [
          { t: "Paracetamol 210 mg (15 mg/kg), cold fluids, soft food, home; return for jerks, vomiting or drowsiness", ok: true, why: "Supportive care; clear warning signs.", ref: "Bhutan STG; chapter" },
          { t: "Amoxicillin", ok: false, harm: 10, pit: "abx-viral", why: "HFMD is viral; antibiotics don't help." },
          { t: "Paracetamol 2,100 mg", ok: false, harm: 30, pit: "dose-error", why: "A tenfold error — 210 mg." },
          { t: "Admit everyone", ok: false, why: "Stage 1 disease is managed at home." }
        ] },
      { type: "choose", tag: "Why?", q: "Why do a few children with HFMD die?", sec: "patho",
        teach: "EV71 → viraemia → brainstem invasion → autonomic storm → neurogenic pulmonary oedema and shock.",
        options: [
          { t: "EV71 can invade the brainstem, causing autonomic storm, lung oedema and shock", ok: true, why: "Why jerks and fast breathing are danger signs.", ref: "WHO WPRO; chapter" },
          { t: "The blisters get infected", ok: false, why: "Brainstem disease is the killer." },
          { t: "Dehydration only", ok: false, why: "EV71 encephalitis is the main threat." },
          { t: "Allergy", ok: false, why: "It's viral brainstem invasion." }
        ] },
      { type: "choose", tag: "Danger", scene: "<p><b>Another crèche child</b>: day 3, startle jerks in sleep, vomiting, unsteady walking, RR 48.</p>", vitals: { RR: "48" }, q: "What now?", sec: "glance",
        teach: "Danger: lethargy, vomiting, myoclonic jerks, ataxia, weakness, fast breathing → stage 2+: admit, close monitoring, refer.",
        options: [
          { t: "Stage 2+ (EV71 neurological signs): urgent referral for admission and monitoring", ok: true, why: "Can progress to cardiopulmonary failure quickly.", ref: "WHO WPRO; chapter" },
          { t: "Home with paracetamol", ok: false, harm: 25, pit: "miss-ev71", why: "Jerks and fast breathing are danger signs." },
          { t: "Antibiotics and review tomorrow", ok: false, harm: 20, pit: "abx-viral", why: "This child needs admission now." },
          { t: "Sedate for the jerks", ok: false, harm: 15, why: "Sedation masks deterioration." }
        ] },
      { type: "choose", tag: "Outbreak", q: "What about the crèche?", sec: "glance",
        teach: "Hand washing, stay home while unwell; notify clusters to the district health office.",
        options: [
          { t: "Hand washing, sick children home until well, notify the district health office", ok: true, why: "Faecal-oral and droplet spread.", ref: "Bhutan STG; MoH/WHO WPRO guide" },
          { t: "Close the crèche for 3 months", ok: false, why: "Closing for 3 months is disproportionate." },
          { t: "Antibiotics for all children", ok: false, harm: 10, pit: "abx-viral", why: "Antibiotics don't prevent a viral illness." },
          { t: "Nothing", ok: false, harm: 10, why: "Hygiene and notification limit spread." }
        ] }
    ],
    debrief: `<ul><li><b>HFMD:</b> fever, mouth ulcers, oval vesicles on palms, soles, buttocks.</li>
      <li><b>Stage 1:</b> home, paracetamol 15 mg/kg, cold fluids; no antibiotics.</li>
      <li><b>Danger (EV71):</b> lethargy, vomiting, jerks, ataxia, weakness, fast breathing → admit and refer.</li>
      <li><b>Outbreak:</b> hand washing, stay home, notify clusters.</li></ul>`
  });
})();
