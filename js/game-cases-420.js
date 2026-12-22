/* Clinical Quest cases, set 420 (22 Dec 2026, session fac334e4): HEAD OF DEPARTMENT band 7 — rural emergencies, skin
   and blood (batch 3, set 10). An ED that induces vomiting after acid ingestion, a district hospital that sends a
   child home after a hornet swarm, a southern BHU giving atropine for scorpion stings, a surgical OPD that gives
   antibiotics for abscesses and misses necrotising fasciitis, and a referral paediatric ward caring for a rare
   sickle-cell patient. Every finding, threshold and dose is taken from the named chapter (js/pages/<chapter>.js). */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;

  /* ===================== 1. Caustic ingestion ===================== */
  add({
    id: "hod-caustic-no-vomit-endoscopy-ct-no-steroids", chapter: "caustic-ingestion", chapterTitle: "Caustic (acid or alkali) ingestion",
    title: "Salt water to make her vomit", teaser: "A young woman who drank toilet acid was given salt water to vomit and then 'neutralising' baking soda at a BHU; she arrived drooling with stridor. Your review also finds endoscopy skipped when the mouth looks normal, routine steroids and antibiotics, and no mental health review after deliberate ingestion.", specialty: "Emergency / Gastroenterology / Leadership", hue: 15, level: 3, diff: 5, band: 7,
    badge: "Never Make Them Vomit", diagnosis: "Caustic ingestion care failures",
    patient: "A district's response to caustic ingestion", setting: "BHU and regional referral hospital",
    vitals: { "Induced vomiting": "1", "Neutralising agent": "1", "Endoscopy skipped": "normal mouth", "Mental health review": "none" }, start: 55, target: 72,
    decay: { grace: 67, every: 5, drop: 4, why: "Vomiting and neutralising deepen burns; missed perforation kills." },
    objectives: [
      { t: "First aid", stages: [3, 4] },
      { t: "Airway and perforation", stages: [5] },
      { t: "Grade and follow up", stages: [6, 7] }
    ],
    pitfalls: [
      { id: "firstaid", t: "Vomiting, lavage, charcoal or neutralising." },
      { id: "assess", t: "Skipping endoscopy or using steroids." }
    ],
    intro: "<p><b>Acid ingestion</b> treated with induced vomiting and baking soda.</p>",
    stages: [
      { type: "history", q: "Review.", hint: "Each step takes about 1 minute.", items: [
        { t: "The BHU treatment", a: "<b>Salt water to vomit, then baking soda to neutralise.</b>", k: "key", min: 1, why: "Never induce vomiting or neutralise — re-exposure and heat burns.", sec: "glance" },
        { t: "Endoscopy decisions", a: "<b>Skipped in patients with a normal-looking mouth.</b>", k: "key", min: 1, why: "Endoscopy even without mouth burns.", sec: "pearls" }
      ] },
      { type: "exam", q: "The young woman.", hint: "Each step takes about 1 minute.", items: [
        { t: "Airway", a: "<b>Drooling, hoarse, early stridor.</b>", k: "key", min: 1, why: "Stridor means airway risk.", sec: "glance" }
      ] },
      { type: "tests", q: "Data.", items: [
        { t: "Who ingests?", tier: 1, tat: 60, a: "<b>Children by accident; adults deliberately with cleaning or battery acid.</b>", k: "key", why: "Shapes prevention and mental health review.", sec: "glance" }
      ] },
      { type: "choose", tag: "First aid", q: "First aid after caustic ingestion?", sec: "glance",
        teach: "No vomiting, lavage, charcoal or neutralisation. Dilute with water/milk only if no drooling, nausea, stridor or perforation signs. Giving acid to neutralise alkali: heat burn.",
        options: [
          { t: "No vomiting, lavage, charcoal or neutralising; small sips of water only if no drooling, stridor or perforation signs", ok: true, why: "Vomiting re-burns; neutralising causes heat injury.", ref: "Merck; caustic-ingestion chapter" },
          { t: "Salt water to induce vomiting", ok: false, harm: 25, pit: "firstaid", why: "Re-exposes the oesophagus." },
          { t: "Baking soda to neutralise acid", ok: false, harm: 20, pit: "firstaid", why: "Neutralising causes a heat burn." },
          { t: "Activated charcoal", ok: false, harm: 15, pit: "firstaid", why: "Doesn't bind caustics and obscures endoscopy." }
        ] },
      { type: "choose", tag: "Drooling", q: "She is drooling with early stridor.", sec: "glance",
        teach: "Airway: stridor? Nil by mouth. Drooling after acid: nil by mouth, endoscopy. CT for perforation.",
        options: [
          { t: "Protect the airway early, nil by mouth, and CT for perforation before endoscopy", ok: true, why: "Airway swelling and perforation kill quickly.", ref: "caustic-ingestion chapter" },
          { t: "Give milk to drink", ok: false, harm: 20, pit: "firstaid", why: "Not with drooling or stridor." },
          { t: "Observe in the ward without airway plan", ok: false, harm: 20, pit: "assess", why: "The swollen airway can close suddenly." },
          { t: "Send home with antacids", ok: false, harm: 25, pit: "assess", why: "This is a life-threatening injury." }
        ] },
      { type: "choose", tag: "Endoscopy", q: "Adult drank acid but mouth looks normal.", sec: "pearls",
        teach: "Endoscopy even without mouth burns. Child sipped bleach and well: observe.",
        options: [
          { t: "Endoscopy to grade the injury despite a normal mouth", ok: true, why: "Oesophageal burns occur without mouth burns.", ref: "caustic-ingestion chapter" },
          { t: "No endoscopy — mouth is fine", ok: false, harm: 20, pit: "assess", why: "Skipping endoscopy misses the burn." },
          { t: "Barium swallow first", ok: false, harm: 10, pit: "assess", why: "Endoscopy and CT are the tools." },
          { t: "Discharge after 1 hour", ok: false, harm: 20, pit: "assess", why: "Oesophageal injury may be severe." }
        ] },
      { type: "choose", tag: "Drugs", multi: true, q: "Ongoing care — select all.", sec: "glance",
        teach: "Steroids and prophylactic antibiotics not recommended. Later: strictures. Deliberate ingestion: self-harm — mental health review (safe storage of acids).",
        options: [
          { t: "No routine steroids or prophylactic antibiotics", ok: true, why: "Not recommended; no proven benefit.", ref: "Merck" },
          { t: "Follow up for strictures", ok: true, why: "Strictures develop weeks later.", ref: "caustic-ingestion chapter" },
          { t: "Mental health review after deliberate ingestion", ok: true, why: "Self-harm risk continues.", ref: "caustic-ingestion chapter" },
          { t: "High-dose steroids for every case", ok: false, harm: 15, pit: "assess", why: "Routine steroids are not recommended." }
        ] },
      { type: "choose", tag: "Teach BHUs", q: "What do you change at BHUs?", sec: "glance",
        teach: "Never vomit/neutralise; airway check; urgent referral for endoscopy (JDWNRH and RRH).",
        options: [
          { t: "Teach 'never vomit, never neutralise', airway check and urgent referral for endoscopy", ok: true, why: "This prevents the BHU errors.", ref: "caustic-ingestion chapter" },
          { t: "Stock ipecac", ok: false, harm: 20, pit: "firstaid", why: "Induced vomiting worsens burns." },
          { t: "Stock baking soda for acid", ok: false, harm: 20, pit: "firstaid", why: "Neutralising causes heat burns." },
          { t: "Treat at BHU without referral", ok: false, harm: 20, pit: "assess", why: "Endoscopy is needed after caustic ingestion." }
        ] }
    ],
    debrief: `<ul><li><b>Never vomit, lavage, charcoal or neutralise</b>; sips of water only if no drooling or stridor.</li>
      <li>Airway first; nil by mouth; <b>CT for perforation</b>.</li>
      <li><b>Endoscopy even with a normal mouth</b>.</li>
      <li>No routine steroids or antibiotics; follow up for strictures; mental health review.</li></ul>`
  });

  /* ===================== 2. Insect stings ===================== */
  add({
    id: "hod-hornet-swarm-admit-ck-k-adrenaline-first", chapter: "insect-stings", chapterTitle: "Bee, Wasp & Hornet Stings",
    title: "Sent home after 80 hornet stings", teaser: "A 9-year-old attacked by a hornet swarm while herding cattle had about 80 stings; he was given cetirizine and sent home, and returned 2 days later with dark urine and AKI. Your review also finds antihistamine given before adrenaline for anaphylactic stings, antibiotics for every swollen arm, and no adrenaline kits for farmers with past anaphylaxis.", specialty: "Emergency / Leadership", hue: 45, level: 3, diff: 5, band: 7,
    badge: "Admit After a Swarm", diagnosis: "Sting management failures",
    patient: "A district's sting management", setting: "District hospital",
    vitals: { "Swarm child sent home": "1 AKI", "Antihistamine first": "routine", "Antibiotics for local swelling": "common", "Adrenaline kits": "none" }, start: 55, target: 72,
    decay: { grace: 67, every: 5, drop: 4, why: "Anaphylaxis kills in minutes; venom load causes delayed AKI." },
    objectives: [
      { t: "Allergy versus venom load", stages: [3, 4] },
      { t: "Swarm", stages: [5] },
      { t: "Local reactions and prevention", stages: [6, 7] }
    ],
    pitfalls: [
      { id: "adr", t: "Delaying adrenaline in anaphylaxis." },
      { id: "swarm", t: "Sending home after a swarm or antibiotics for local swelling." }
    ],
    intro: "<p><b>A swarm attack</b> sent home with cetirizine; antihistamine before adrenaline.</p>",
    stages: [
      { type: "history", q: "Review.", hint: "Each step takes about 1 minute.", items: [
        { t: "The swarm child", a: "<b>About 80 hornet stings; cetirizine; home; dark urine and AKI at day 2.</b>", k: "key", min: 1, why: "Many stings cause delayed AKI and haemolysis — admit.", sec: "pearls" },
        { t: "The anaphylactic farmer", a: "<b>One sting; wheeze and low BP; promethazine, then adrenaline 20 minutes later.</b>", k: "key", min: 1, why: "Adrenaline first, always.", sec: "pearls" }
      ] },
      { type: "exam", q: "Check the ED.", hint: "Each step takes about 1 minute.", items: [
        { t: "Supplies", a: "<b>Adrenaline, promethazine, cetirizine and hydrocortisone on NEML; no adrenaline kits issued.</b>", k: "key", min: 1, why: "Prior anaphylaxis needs a kit and plan.", sec: "glance" }
      ] },
      { type: "tests", q: "Data.", items: [
        { t: "Sting attacks", tier: 1, tat: 60, a: "<b>Hornet swarms during farming and forest work.</b>", k: "key", why: "Targets readiness.", sec: "glance" }
      ] },
      { type: "choose", tag: "Two dangers", q: "What are the two dangers?", sec: "glance",
        teach: "Allergy (anaphylaxis — even after one sting) and venom load (many stings — toxic injury). Local swelling, even of a whole limb, is not allergy. About 500 stings can kill a child.",
        options: [
          { t: "Anaphylaxis from even one sting, and toxic venom load from many stings", ok: true, why: "Each needs a different response.", ref: "insect-stings chapter" },
          { t: "Only allergy matters", ok: false, harm: 15, pit: "swarm", why: "Venom load causes AKI and haemolysis." },
          { t: "A swollen arm means allergy", ok: false, harm: 10, pit: "swarm", why: "Large local reactions are not allergy." },
          { t: "Children tolerate any number of stings", ok: false, harm: 20, pit: "swarm", why: "About 500 can kill a child." }
        ] },
      { type: "choose", tag: "Anaphylaxis", q: "Hives, wheeze and low BP after a sting.", sec: "glance",
        teach: "IM adrenaline now (0.5 mL of 1 mg/mL in adults, anterolateral thigh — see anaphylaxis). Delaying adrenaline for antihistamine: death.",
        options: [
          { t: "IM adrenaline 0.5 mg into the thigh now, then supportive care", ok: true, why: "Adrenaline first saves lives.", ref: "insect-stings chapter; anaphylaxis-adult chapter" },
          { t: "Promethazine first", ok: false, harm: 25, pit: "adr", why: "Death from delayed adrenaline." },
          { t: "Hydrocortisone and observe", ok: false, harm: 20, pit: "adr", why: "Steroids don't treat acute anaphylaxis." },
          { t: "Adrenaline 5 mg IM", ok: false, harm: 25, pit: "adr", why: "That is tenfold the 0.5 mg dose." }
        ] },
      { type: "choose", tag: "Swarm", multi: true, q: "Swarm attack — select all.", sec: "glance",
        teach: "Many stings (child especially): admit, fluids, monitor urine, CK, creatinine, potassium. Sending home: delayed AKI, haemolysis. Scrape out bee stingers quickly.",
        options: [
          { t: "Admit with IV fluids and urine output monitoring", ok: true, why: "Prevents and detects AKI.", ref: "insect-stings chapter" },
          { t: "Check CK, creatinine and potassium", ok: true, why: "Venom causes rhabdomyolysis and haemolysis.", ref: "insect-stings chapter" },
          { t: "Scrape out any bee stingers quickly", ok: true, why: "Quick removal reduces venom delivered.", ref: "insect-stings chapter" },
          { t: "Antihistamine and home", ok: false, harm: 25, pit: "swarm", why: "Sending him home caused the delayed AKI." }
        ] },
      { type: "choose", tag: "Local", q: "Whole arm swollen the day after a sting; no fever.", sec: "scenarios",
        teach: "Large local reaction, not infection or allergy; ice, antihistamine, analgesia; antibiotics unnecessary. Sting in mouth/throat: airway risk — observe, ice, antihistamine, adrenaline if swelling progresses.",
        options: [
          { t: "Large local reaction — ice, antihistamine and analgesia; no antibiotics", ok: true, why: "It is not infection or allergy.", ref: "insect-stings chapter" },
          { t: "Antibiotics for cellulitis", ok: false, harm: 10, pit: "swarm", why: "Antibiotics here are unnecessary." },
          { t: "Adrenaline", ok: false, harm: 10, pit: "adr", why: "A local reaction is not anaphylaxis." },
          { t: "Incise the swelling", ok: false, harm: 15, why: "There is no pus; incision is harmful." }
        ] },
      { type: "choose", tag: "Prevent", q: "A farmer with past sting anaphylaxis.", sec: "glance",
        teach: "Prior anaphylaxis: adrenaline kit, alert bracelet, refer for venom immunotherapy.",
        options: [
          { t: "Adrenaline kit with training, alert bracelet and referral for venom immunotherapy", ok: true, why: "Prevents death at the next sting.", ref: "insect-stings chapter" },
          { t: "Antihistamine tablets to carry", ok: false, harm: 20, pit: "adr", why: "Antihistamines don't treat anaphylaxis." },
          { t: "Avoid farming", ok: false, harm: 5, why: "Kit and immunotherapy allow safer work." },
          { t: "Nothing", ok: false, harm: 20, pit: "adr", why: "Without a kit, the next sting may kill." }
        ] }
    ],
    debrief: `<ul><li>Two dangers: <b>anaphylaxis</b> (even one sting) and <b>venom load</b> (many stings).</li>
      <li>Anaphylaxis: <b>IM adrenaline first</b>.</li>
      <li>Swarm: <b>admit</b>, fluids, urine, CK, creatinine, K⁺; scrape stingers.</li>
      <li>Big local swelling isn't infection; past anaphylaxis → kit, bracelet, immunotherapy.</li></ul>`
  });

  /* ===================== 3. Scorpion ===================== */
  add({
    id: "hod-scorpion-child-prazosin-observe-6h-no-atropine", chapter: "scorpion-sting", chapterTitle: "Scorpion sting",
    title: "Atropine for the sweating child", teaser: "A 4-year-old stung by a scorpion in Samtse arrived sweating, vomiting and with cold feet; she was given atropine for the sweating and sent home after 2 hours, then returned with pink frothy sputum. The BHU cut the wound, prazosin isn't stocked, and staff treat every sting the same.", specialty: "Paediatrics / Emergency / Leadership", hue: 30, level: 3, diff: 5, band: 7,
    badge: "Prazosin, Not Atropine", diagnosis: "Scorpion envenoming management failures",
    patient: "A southern district's scorpion sting care", setting: "Samtse BHU and hospital",
    vitals: { "Atropine given": "1", "Discharged at 2 h": "1 pulmonary oedema", "Wound cut": "yes", "Prazosin stock": "none" }, start: 55, target: 72,
    decay: { grace: 67, every: 5, drop: 4, why: "Venomous stings kill young children through pulmonary oedema." },
    objectives: [
      { t: "Recognise envenoming", stages: [3, 4] },
      { t: "Treat", stages: [5, 6] },
      { t: "Observe and supply", stages: [7] }
    ],
    pitfalls: [
      { id: "drug", t: "Atropine or wound cutting." },
      { id: "obs", t: "Early discharge of a child." }
    ],
    intro: "<p><b>A scorpion-stung child</b> given atropine and sent home early.</p>",
    stages: [
      { type: "history", q: "Review.", hint: "Each step takes about 1 minute.", items: [
        { t: "The 4-year-old", a: "<b>Sweating, vomiting, cold feet; atropine; home at 2 hours; pulmonary oedema later.</b>", k: "key", min: 1, why: "Atropine worsens the storm; observe children at least 6 hours.", sec: "pearls" },
        { t: "First aid", a: "<b>Wound cut at the BHU.</b>", k: "key", min: 1, why: "Cutting causes infection; cold pack and analgesia instead.", sec: "pearls" }
      ] },
      { type: "exam", q: "Check supplies.", hint: "Each step takes about 1 minute.", items: [
        { t: "Drugs", a: "<b>No prazosin; not on NEML.</b>", k: "key", min: 1, why: "Check local stock; refer early.", sec: "glance" }
      ] },
      { type: "tests", q: "Data.", items: [
        { t: "Where stings occur", tier: 1, tat: 60, a: "<b>Warm southern foothills near Indian red scorpion areas.</b>", k: "key", why: "Targets supply and training.", sec: "glance" }
      ] },
      { type: "choose", tag: "Recognise", q: "Which signs mean systemic envenoming?", sec: "glance",
        teach: "Most stings cause only local pain. Systemic: agitation, muscle spasms, sweating, salivation, tachycardia, hypertension, vomiting, cold limbs — most in children; deaths under 6. Treat every sting as potentially dangerous until absence of signs.",
        options: [
          { t: "Sweating, vomiting, cold limbs, salivation, tachycardia and hypertension — especially in young children", ok: true, why: "Signs of autonomic storm and danger.", ref: "Merck; scorpion-sting chapter" },
          { t: "Only local pain matters", ok: false, harm: 15, pit: "obs", why: "Misses systemic envenoming." },
          { t: "Sweating means fever", ok: false, harm: 15, pit: "drug", why: "It is part of the venom storm." },
          { t: "Adults are at highest risk", ok: false, harm: 10, pit: "obs", why: "Children under 6 die most." }
        ] },
      { type: "choose", tag: "Atropine", q: "Sweating and salivation in a stung child.", sec: "pearls",
        teach: "Giving atropine for sweating worsens the storm — prazosin instead.",
        options: [
          { t: "No atropine — it worsens the storm; give prazosin and admit", ok: true, why: "Prazosin counters the catecholamine surge.", ref: "Merck; scorpion-sting chapter" },
          { t: "Atropine to dry secretions", ok: false, harm: 25, pit: "drug", why: "Atropine worsens the venom storm." },
          { t: "Antihistamine", ok: false, harm: 10, pit: "drug", why: "Doesn't treat envenoming." },
          { t: "Steroids", ok: false, harm: 10, pit: "drug", why: "Steroids have no role here." }
        ] },
      { type: "choose", tag: "Treat", multi: true, q: "Treatment — select all.", sec: "glance",
        teach: "Child stung 1 h ago, sweating, vomiting, cold feet: prazosin now, admit, monitor BP. Pink frothy sputum, crackles: pulmonary oedema — oxygen, refer ICU. Tetanus cover. Cold pack, analgesia; don't cut.",
        options: [
          { t: "Prazosin, admission and BP monitoring", ok: true, why: "Prevents pulmonary oedema from extreme hypertension.", ref: "Merck; scorpion-sting chapter" },
          { t: "Pink frothy sputum: oxygen and ICU referral", ok: true, why: "Pulmonary oedema is life-threatening.", ref: "scorpion-sting chapter" },
          { t: "Cold pack, analgesia and tetanus cover — never cut the wound", ok: true, why: "Cutting causes infection.", ref: "scorpion-sting chapter" },
          { t: "Cut and suck the sting site", ok: false, harm: 15, pit: "drug", why: "Cutting the wound causes infection." }
        ] },
      { type: "choose", tag: "Adult", q: "An adult with pain only, 6 hours after a sting.", sec: "scenarios",
        teach: "Adult with pain only after 6 h: analgesia, discharge with advice.",
        options: [
          { t: "Analgesia and discharge with advice", ok: true, why: "No systemic signs after 6 hours.", ref: "scorpion-sting chapter" },
          { t: "Admit for 3 days", ok: false, harm: 5, why: "Not needed without systemic signs." },
          { t: "Atropine", ok: false, harm: 20, pit: "drug", why: "Atropine is harmful in scorpion stings." },
          { t: "Prazosin for pain only", ok: false, harm: 5, why: "Prazosin is for systemic envenoming." }
        ] },
      { type: "choose", tag: "System", q: "District system fix?", sec: "glance",
        teach: "Observe children ≥6 h; prazosin not on NEML — check stock, refer early; STG has no scorpion section.",
        options: [
          { t: "Observe stung children at least 6 hours, secure a prazosin supply for southern facilities, and refer early — flagging the STG and NEML gap", ok: true, why: "Late pulmonary oedema kills children sent home early.", ref: "scorpion-sting chapter" },
          { t: "Discharge children at 2 hours if calm", ok: false, harm: 20, pit: "obs", why: "Early discharge risks late pulmonary oedema." },
          { t: "Stock atropine for stings", ok: false, harm: 20, pit: "drug", why: "Atropine worsens the venom storm." },
          { t: "Treat all stings as trivial", ok: false, harm: 15, pit: "obs", why: "Some are deadly in children." }
        ] }
    ],
    debrief: `<ul><li>Systemic signs (sweating, vomiting, cold limbs, tachycardia, hypertension) — <b>children under 6 most at risk</b>.</li>
      <li><b>No atropine</b> — prazosin, admit, BP monitoring; pulmonary oedema → oxygen, ICU.</li>
      <li>Cold pack, analgesia, tetanus; never cut.</li>
      <li><b>Observe children ≥6 h</b>; secure prazosin (not on NEML).</li></ul>`
  });

  /* ===================== 4. SSTI ===================== */
  add({
    id: "hod-ssti-drain-abscess-5-days-necrotising-pain", chapter: "ssti-adult", chapterTitle: "Skin and Soft-Tissue Infections — Adults",
    title: "A pill for the pus", teaser: "Your surgical OPD treats abscesses with antibiotics alone, gives 14 days for simple cellulitis, calls bilateral red legs cellulitis, and sent home a diabetic farmer with leg pain far worse than the redness after a paddy-field wound — necrotising fasciitis, found at amputation.", specialty: "Surgery / Infectious diseases / Leadership", hue: 10, level: 3, diff: 5, band: 7,
    badge: "Pus Needs a Knife", diagnosis: "Skin infection management failures",
    patient: "A surgical OPD's skin infection care", setting: "Regional referral hospital",
    vitals: { "Abscess without drainage": "common", "Cellulitis course": "14 days", "Bilateral 'cellulitis'": "common", "Necrotising missed": "1 amputation" }, start: 55, target: 72,
    decay: { grace: 67, every: 5, drop: 4, why: "Necrotising infection spreads by the hour; undrained pus persists." },
    objectives: [
      { t: "Cellulitis", stages: [3, 4] },
      { t: "Abscess", stages: [5] },
      { t: "Necrotising and special", stages: [6, 7] }
    ],
    pitfalls: [
      { id: "abx", t: "Antibiotics without drainage or long courses." },
      { id: "nec", t: "Missing necrotising infection or orbital cellulitis." }
    ],
    intro: "<p><b>Skin infections</b> treated with long antibiotics and a missed necrotising fasciitis.</p>",
    stages: [
      { type: "history", q: "Review.", hint: "Each step takes about 1 minute.", items: [
        { t: "The amputation", a: "<b>Diabetic farmer, paddy-field wound, pain far worse than the redness; sent home with cloxacillin.</b>", k: "key", min: 1, why: "Pain out of proportion means necrotising infection — surgeon now.", sec: "glance" },
        { t: "Abscess care", a: "<b>Fluctuant abscesses given antibiotics without incision.</b>", k: "key", min: 1, why: "Pus needs a knife more than a pill.", sec: "glance" }
      ] },
      { type: "exam", q: "OPD check.", hint: "Each step takes about 1 minute.", items: [
        { t: "Bilateral red legs", a: "<b>Elderly patients with both legs red and scaly treated as cellulitis.</b>", k: "key", min: 1, why: "Cellulitis is rarely bilateral — usually venous eczema.", sec: "pearls" }
      ] },
      { type: "tests", q: "Data.", items: [
        { t: "Antibiotic courses", tier: 1, tat: 60, a: "<b>Median 14 days for simple cellulitis.</b>", k: "key", why: "5 days is enough for most.", sec: "glance" }
      ] },
      { type: "choose", tag: "Cellulitis", q: "Simple leg cellulitis in a 70 kg adult.", sec: "glance",
        teach: "Cefalexin 500 mg 8-hourly or cloxacillin 500 mg 6-hourly, 5 days. Elevate, mark the edge, review at 48–72 h; redness often spreads a little on day 1. Treat the entry point (toe-web tinea, wounds, oedema); check glucose.",
        options: [
          { t: "Cloxacillin 500 mg 6-hourly (or cefalexin 500 mg 8-hourly) for 5 days, elevate, mark the edge and review at 48–72 hours", ok: true, why: "Five days of a cheap penicillin cures most cellulitis.", ref: "STG §16.1.2; ssti-adult chapter" },
          { t: "14 days for every cellulitis", ok: false, harm: 10, pit: "abx", why: "Resistance and side effects." },
          { t: "Cloxacillin 5,000 mg 6-hourly", ok: false, harm: 25, pit: "abx", why: "That is tenfold the 500 mg dose." },
          { t: "Switch antibiotics because redness spread on day 1", ok: false, harm: 10, pit: "abx", why: "Early spread is common; review at 48–72 h." }
        ] },
      { type: "choose", tag: "Entry", multi: true, q: "Diagnosis and entry points — select all.", sec: "pearls",
        teach: "Bilateral red legs usually venous eczema. Treat toe-web tinea, wounds, oedema; check glucose. Abscess recurs: sinus, foreign body, diabetes, MRSA culture.",
        options: [
          { t: "Bilateral red legs: think venous eczema, not cellulitis", ok: true, why: "Cellulitis is rarely bilateral.", ref: "ssti-adult chapter" },
          { t: "Treat toe-web tinea and oedema, and check glucose", ok: true, why: "Treating the portal prevents recurrence.", ref: "ssti-adult chapter" },
          { t: "Recurrent abscess: look for sinus, foreign body, diabetes and MRSA", ok: true, why: "Finds the underlying cause.", ref: "ssti-adult chapter" },
          { t: "Antibiotics for every red leg", ok: false, harm: 10, pit: "abx", why: "Most bilateral red legs aren't infection." }
        ] },
      { type: "choose", tag: "Abscess", q: "A fluctuant abscess on the thigh.", sec: "glance",
        teach: "Incise and drain. Antibiotics only with spreading cellulitis, systemic illness, face or hand, or immunosuppression.",
        options: [
          { t: "Incise and drain; antibiotics only if spreading cellulitis, systemic illness, face or hand, or immunosuppression", ok: true, why: "Pus needs drainage, not just antibiotics.", ref: "ssti-adult chapter" },
          { t: "Antibiotics alone", ok: false, harm: 15, pit: "abx", why: "Without drainage the abscess persists." },
          { t: "Warm compress for 2 weeks", ok: false, harm: 10, pit: "abx", why: "Compresses alone delay drainage." },
          { t: "Needle aspiration only for every abscess", ok: false, harm: 5, pit: "abx", why: "Incision and drainage is standard." }
        ] },
      { type: "choose", tag: "Necrotising", q: "Pain far worse than the skin looks, after a paddy-field wound.", sec: "glance",
        teach: "Necrotising: pain out of proportion, rapid spread, bullae, crepitus, shock — surgery now. Wound in river or paddy water: consider necrotising infection and Aeromonas; culture, broad cover.",
        options: [
          { t: "Suspect necrotising infection — surgeon today, broad-spectrum antibiotics covering water organisms such as Aeromonas", ok: true, why: "Only surgery saves life and limb.", ref: "ssti-adult chapter" },
          { t: "Oral cloxacillin and review in 3 days", ok: false, harm: 25, pit: "nec", why: "That delay led to amputation." },
          { t: "Wait for bullae or crepitus", ok: false, harm: 25, pit: "nec", why: "Late signs; tissue already dying." },
          { t: "Analgesia only", ok: false, harm: 25, pit: "nec", why: "Pain out of proportion means surgery." }
        ] },
      { type: "choose", tag: "Face", q: "Facial cellulitis near the eye with painful eye movements.", sec: "scenarios",
        teach: "Orbital cellulitis: IV ceftriaxone + metronidazole, refer to eye/ENT — vision and brain at risk. Impetigo: few lesions — clean + mupirocin (fusidic acid not on NEML); widespread — oral antibiotic 5 days.",
        options: [
          { t: "Orbital cellulitis — IV ceftriaxone and metronidazole, and urgent eye/ENT referral", ok: true, why: "Vision and brain are at risk.", ref: "ssti-adult chapter" },
          { t: "Oral cefalexin at home", ok: false, harm: 20, pit: "nec", why: "Inadequate for orbital cellulitis." },
          { t: "Eye drops only", ok: false, harm: 20, pit: "nec", why: "Doesn't treat orbital infection." },
          { t: "Review in a week", ok: false, harm: 20, pit: "nec", why: "Waiting a week risks losing vision." }
        ] }
    ],
    debrief: `<ul><li>Cellulitis: <b>cloxacillin 500 mg 6-hourly or cefalexin 500 mg 8-hourly × 5 days</b>; mark, elevate, review 48–72 h.</li>
      <li>Bilateral red legs = venous eczema usually; treat toe-web tinea; check glucose.</li>
      <li><b>Pus needs a knife</b>; antibiotics only for spread, systemic illness, face/hand, immunosuppression.</li>
      <li><b>Pain out of proportion = surgeon today</b>; orbital cellulitis → IV ceftriaxone + metronidazole.</li></ul>`
  });

  /* ===================== 5. Sickle cell ===================== */
  add({
    id: "hod-sickle-cell-spleen-fever-analgesia-penicillin", chapter: "sickle-cell-disease", chapterTitle: "Sickle Cell Disease",
    title: "A rare disease on a busy ward", teaser: "Your referral paediatric ward cares for a child with sickle cell disease from a family of Indian ancestry. Last admission his pain was under-treated and he was called 'drug-seeking', he was transfused for every pain crisis, his spleen wasn't examined when he became pale and floppy, and a febrile episode was sent home. He is not on penicillin, and hydroxyurea isn't on the NEML.", specialty: "Paediatrics / Haematology / Leadership", hue: 355, level: 3, diff: 5, band: 7,
    badge: "Feel the Spleen Every Visit", diagnosis: "Sickle cell disease care failures",
    patient: "A child with sickle cell disease", setting: "JDWNRH paediatric ward",
    vitals: { "Pain undertreated": "yes", "Transfused every crisis": "yes", "Spleen examined": "no", "Penicillin prophylaxis": "none" }, start: 55, target: 72,
    decay: { grace: 67, every: 5, drop: 4, why: "Sequestration and sepsis kill children with sickle cell disease quickly." },
    objectives: [
      { t: "Confirm and recognise", stages: [3, 4] },
      { t: "Emergencies", stages: [5, 6] },
      { t: "Prevention", stages: [7] }
    ],
    pitfalls: [
      { id: "emerg", t: "Missing sequestration, chest syndrome or sepsis." },
      { id: "care", t: "Under-treating pain or transfusing every crisis." }
    ],
    intro: "<p><b>A rare disease</b> mishandled: under-treated pain, routine transfusion and an unexamined spleen.</p>",
    stages: [
      { type: "history", q: "Review.", hint: "Each step takes about 1 minute.", items: [
        { t: "The pale floppy episode", a: "<b>Pale and floppy; spleen not examined; Hb fell 3 g/dL; nearly died.</b>", k: "key", min: 1, why: "Splenic sequestration — examine the spleen every visit.", sec: "pearls" },
        { t: "Pain management", a: "<b>Paracetamol only; labelled 'drug-seeking'.</b>", k: "key", min: 1, why: "Fast, adequate analgesia.", sec: "pearls" }
      ] },
      { type: "exam", q: "Ward round.", hint: "Each step takes about 1 minute.", items: [
        { t: "Drug chart", a: "<b>No penicillin, folic acid or vaccine record; transfused for each crisis.</b>", k: "key", min: 1, why: "Penicillin and vaccines prevent sepsis; transfuse only for indications.", sec: "glance" }
      ] },
      { type: "tests", q: "Confirm the diagnosis.", items: [
        { t: "Film, solubility test and HPLC", tier: 2, tat: 60, a: "<b>Sickle cells; HbS with variable HbF.</b>", k: "key", why: "Confirms HbSS.", sec: "glance" }
      ] },
      { type: "choose", tag: "Recognise", q: "When to suspect sickle cell disease in Bhutan?", sec: "glance",
        teach: "Suspect: normocytic haemolytic anaemia, mild jaundice, painful swollen hands/feet in infant, bone pain crises, family history. Mainly African, Middle Eastern, Indian, Mediterranean ancestry; thalassaemia and HbE far commoner locally. Confirm: film, solubility, HPLC (referral labs).",
        options: [
          { t: "Haemolytic anaemia, painful swollen hands in an infant or bone crises — especially with relevant ancestry — confirmed by HPLC", ok: true, why: "Rare locally; thalassaemia and HbE are commoner.", ref: "sickle-cell-disease chapter" },
          { t: "Assume iron deficiency", ok: false, harm: 10, pit: "care", why: "Assuming iron deficiency misses haemolysis." },
          { t: "Diagnose from a film alone", ok: false, harm: 5, why: "Confirm the diagnosis with HPLC." },
          { t: "Common in all Bhutanese", ok: false, harm: 5, why: "Thalassaemia and HbE are far commoner." }
        ] },
      { type: "choose", tag: "Pain", q: "Pain crisis management?", sec: "pearls",
        teach: "Fast, adequate analgesia; don't label drug-seeking. Transfusing for every pain crisis: iron overload, alloimmunisation, no benefit — transfuse only for indications.",
        options: [
          { t: "Fast, adequate analgesia (opioids as needed) without labelling him drug-seeking; no routine transfusion", ok: true, why: "Under-treatment causes suffering and hides complications.", ref: "sickle-cell-disease chapter" },
          { t: "Paracetamol only", ok: false, harm: 15, pit: "care", why: "Paracetamol alone leaves him suffering." },
          { t: "Transfuse for every crisis", ok: false, harm: 15, pit: "care", why: "Iron overload and alloimmunisation." },
          { t: "Delay analgesia to watch the pain", ok: false, harm: 15, pit: "care", why: "Delaying analgesia is needless suffering." }
        ] },
      { type: "choose", tag: "Emergencies", multi: true, q: "Emergencies — select all.", sec: "glance",
        teach: "Fever: sepsis — admit, cultures, IV antibiotics. Pain crisis becoming breathless day 2: acute chest syndrome — X-ray, SpO₂, antibiotics, transfusion. Pale floppy child with bigger spleen: sequestration (Hb fall ≥2 g/dL + big spleen) — resuscitate, cross-match, cautious transfusion. Low Hb with no reticulocytes: aplastic crisis (parvovirus) — simple transfusion.",
        options: [
          { t: "Fever: admit, cultures and IV antibiotics", ok: true, why: "Pneumococcal sepsis kills.", ref: "sickle-cell-disease chapter" },
          { t: "Breathless on day 2 of a crisis: X-ray, SpO₂, antibiotics and transfusion for acute chest syndrome", ok: true, why: "A leading cause of death.", ref: "sickle-cell-disease chapter" },
          { t: "Pale with a bigger spleen: resuscitate, cross-match and cautious transfusion for sequestration", ok: true, why: "Sequestration can kill within hours.", ref: "sickle-cell-disease chapter" },
          { t: "Send a febrile ill-looking child home", ok: false, harm: 25, pit: "emerg", why: "Febrile children risk pneumococcal sepsis." }
        ] },
      { type: "choose", tag: "Aplastic", q: "Hb lower than usual and reticulocytes under 1%.", sec: "scenarios",
        teach: "Aplastic crisis (parvovirus) — simple transfusion.",
        options: [
          { t: "Aplastic crisis — simple transfusion", ok: true, why: "The marrow has temporarily stopped.", ref: "sickle-cell-disease chapter" },
          { t: "Iron tablets", ok: false, harm: 10, pit: "emerg", why: "Aplastic crisis is not iron deficiency." },
          { t: "Wait for recovery at home", ok: false, harm: 20, pit: "emerg", why: "Untreated, Hb can fall dangerously." },
          { t: "Exchange transfusion routinely", ok: false, harm: 5, why: "Simple transfusion is enough." }
        ] },
      { type: "choose", tag: "Prevent", q: "Long-term prevention?", sec: "glance",
        teach: "Penicillin from birth to at least 5 years, vaccines, folic acid, hydroxyurea for all children (not on NEML — arrange supply), yearly transcranial Doppler 2–16 y. Examine spleen every visit; teach parents.",
        options: [
          { t: "Penicillin to at least 5 years, vaccines, folic acid, yearly transcranial Doppler, and arranging hydroxyurea (not on NEML)", ok: true, why: "Prevents sepsis, stroke and crises.", ref: "sickle-cell-disease chapter" },
          { t: "No penicillin after infancy", ok: false, harm: 15, pit: "emerg", why: "Penicillin continues until at least 5 years." },
          { t: "Skip hydroxyurea because it's not listed", ok: false, harm: 10, pit: "care", why: "Arrange supply and flag the gap." },
          { t: "No stroke screening", ok: false, harm: 10, pit: "emerg", why: "Transcranial Doppler prevents strokes." }
        ] }
    ],
    debrief: `<ul><li>Suspect with haemolysis, dactylitis, crises and relevant ancestry; confirm by HPLC (thalassaemia and HbE commoner locally).</li>
      <li><b>Fast, adequate analgesia</b>; no routine transfusion for pain.</li>
      <li>Emergencies: fever → admit and IV antibiotics; acute chest syndrome; <b>sequestration (examine the spleen every visit)</b>; aplastic crisis.</li>
      <li>Penicillin to ≥5 years, vaccines, folic acid, TCD, hydroxyurea (not on NEML — arrange).</li></ul>`
  });
})();
