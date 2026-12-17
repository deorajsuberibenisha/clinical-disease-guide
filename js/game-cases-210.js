/* Clinical Quest cases, set 210 (17 Dec 2026, session f75a768b): District MO cases (band 3) —
   TB lymphadenitis, painless obstructive jaundice, amlodipine oedema, diabetic neuropathy, obstructive sleep apnoea.
   Every finding, threshold and dose is taken from the named chapter (js/pages/<chapter>.js) and its references. */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;

  /* ===================== 1. TB lymphadenitis ===================== */
  add({
    id: "tb-node-dagana-matted", chapter: "lymphnode-adult", chapterTitle: "Lymphadenopathy: Approach",
    title: "Matted nodes and evening fevers", teaser: "A 23-year-old woman in Dagana has painless matted left neck nodes for two months, evening fevers and 4 kg weight loss. She has had three courses of antibiotics. Get tissue, not another prescription.", specialty: "Infectious disease", hue: 25, level: 3, diff: 2, band: 3,
    badge: "Tissue, Not Tablets", diagnosis: "Suspected TB lymphadenitis",
    patient: "Woman, 23", setting: "District hospital OPD, Dagana",
    vitals: { T: "37.8 °C", HR: "92", BP: "108/70", RR: "16" }, start: 55, target: 145,
    objectives: [
      { t: "Spot red-flag nodes", stages: [3] },
      { t: "Get the right tissue", stages: [4] },
      { t: "Treat and handle paradoxical swelling", stages: [5, 6] }
    ],
    pitfalls: [
      { id: "blind-rx", t: "Repeated antibiotics or steroids without a diagnosis." },
      { id: "stop-tb", t: "Stopping TB treatment for paradoxical swelling." }
    ],
    intro: "<p>A 23-year-old woman has <b>painless lumps in the left neck for 2 months</b>, <b>evening fevers</b> and <b>4 kg weight loss</b>. Three antibiotic courses did nothing.</p>",
    stages: [
      { type: "history", q: "Ask.", items: [
        { t: "Duration, fever, sweats, weight", a: "<b>2 months; evening fever; night sweats; 4 kg lost.</b>", k: "key", why: "B symptoms and > 4–6 weeks are red flags.", sec: "glance" },
        { t: "TB contact, HIV risk", a: "Grandfather treated for TB last year.", k: "ok", why: "TB contact raises the likelihood of TB.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine.", items: [
        { t: "Nodes", a: "<b>Matted, firm, 3 cm, painless; no sinus.</b>", k: "key", why: "Over 2 cm and matted are red flags.", sec: "glance" },
        { t: "Throat, teeth, scalp, other groups, spleen", a: "No local infection; no other nodes; no spleen.", k: "ok", why: "A local infection would point to reactive nodes.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "FNAC with Xpert and cytology", tier: 3, tat: 2880, a: "<b>Caseous material; Xpert MTB detected, rifampicin sensitive.</b>", k: "key", why: "FNAC + Xpert for TB.", sec: "glance" },
        { t: "Chest X-ray, HIV, FBC, ESR", tier: 2, tat: 240, a: "CXR clear; HIV negative; ESR 70.", k: "ok", why: "Standard work-up.", sec: "invest" }
      ] },
      { type: "choose", tag: "Red flags", q: "Assessment of the nodes?", sec: "glance",
        teach: "Reactive: small, soft, tender, mobile, with local infection — observe 2–4 weeks. Red flags: over 2 cm, hard/fixed/matted, supraclavicular, generalised, B symptoms, over 4–6 weeks.",
        options: [
          { t: "Red-flag nodes — suspected TB lymphadenitis; needs tissue", ok: true, why: "Matted, > 2 cm, 2 months, B symptoms, TB contact.", ref: "Lymphadenopathy chapter; STG 4.6" },
          { t: "Reactive nodes — observe", ok: false, harm: 25, why: "Reactive nodes are small, soft, tender with a local cause." },
          { t: "Bacterial lymphadenitis — fourth antibiotic course", ok: false, harm: 25, pit: "blind-rx", why: "Repeated antibiotics without a diagnosis are discouraged." },
          { t: "Thyroid nodule", ok: false, harm: 10, why: "These nodes don't move with swallowing." }
        ] },
      { type: "choose", tag: "Tissue", q: "Best next step?", sec: "invest", heal: 15,
        teach: "FNAC with Xpert/AFB/culture/cytology; excision biopsy (whole node) if lymphoma suspected or FNAC non-diagnostic. Don't give steroids without a diagnosis.",
        options: [
          { t: "FNAC with Xpert and cytology; excision biopsy if non-diagnostic", ok: true, why: "Xpert on node aspirate is available through the NTP.", ref: "Lymphadenopathy chapter; Bhutan note" },
          { t: "Prednisolone to shrink the nodes", ok: false, harm: 30, pit: "blind-rx", why: "Steroids without a diagnosis are discouraged." },
          { t: "Start TB drugs without any test", ok: false, harm: 20, why: "Get tissue to confirm and check resistance." },
          { t: "Review in 6 months", ok: false, harm: 25, why: "Red-flag nodes need tissue now." }
        ] },
      { type: "choose", tag: "Treat", q: "Xpert positive. Treatment?", sec: "manage",
        teach: "TB lymphadenitis: standard 6-month regimen through the NTP.",
        options: [
          { t: "Standard 6-month TB regimen via the NTP; contact tracing", ok: true, why: "Confirmed rifampicin-sensitive TB lymphadenitis.", ref: "Lymphadenopathy chapter" },
          { t: "Surgery to remove all nodes instead", ok: false, harm: 20, why: "TB lymphadenitis is treated with drugs." },
          { t: "Co-amoxiclav 7 days", ok: false, harm: 30, pit: "blind-rx", why: "Antibiotics don't treat TB." },
          { t: "Two months of TB treatment", ok: false, harm: 25, why: "The standard regimen lasts 6 months." }
        ] },
      { type: "choose", tag: "Bigger", scene: "<p>At 6 weeks of treatment the <b>nodes are bigger</b>, but she has <b>gained weight and has no fever</b>.</p>", q: "Plan?", sec: "manage",
        teach: "Nodes may enlarge (paradoxical reaction) — continue treatment.",
        options: [
          { t: "Paradoxical reaction — continue TB treatment; check adherence", ok: true, why: "Paradoxical enlargement is expected; she is improving.", ref: "Lymphadenopathy chapter" },
          { t: "Stop TB drugs — treatment failure", ok: false, harm: 35, pit: "stop-tb", why: "Continue treatment through paradoxical swelling." },
          { t: "Switch to MDR regimen", ok: false, harm: 25, why: "She is improving; rifampicin-sensitive." },
          { t: "Add antibiotics", ok: false, harm: 20, pit: "blind-rx", why: "This is a TB paradoxical reaction." }
        ] }
    ],
    debrief: `<ul><li><b>Red flags:</b> &gt; 2 cm, matted, supraclavicular, B symptoms, &gt; 4–6 weeks.</li>
      <li><b>FNAC + Xpert</b>; excision biopsy if lymphoma suspected.</li>
      <li><b>No blind antibiotics or steroids.</b></li>
      <li><b>Paradoxical enlargement:</b> continue TB treatment.</li></ul>`
  });

  /* ===================== 2. Painless jaundice ===================== */
  add({
    id: "jaundice-painless-65-itch", chapter: "jaundice-adult-approach", chapterTitle: "Jaundice in adults (approach)",
    title: "Yellow, itchy, no pain", teaser: "A 65-year-old man has slowly turned yellow over a month, with itch, pale stools and weight loss — but no pain. The ultrasound shows dilated ducts. Painless jaundice in an older man is cancer until proven otherwise.", specialty: "Gastroenterology", hue: 50, level: 3, diff: 3, band: 3,
    badge: "Painless Is Worrying", diagnosis: "Obstructive jaundice — suspected pancreatic cancer",
    patient: "Man, 65", setting: "District hospital medical ward, Tsirang",
    vitals: { T: "36.8 °C", HR: "82", BP: "124/76", RR: "16" }, start: 55, target: 145,
    objectives: [
      { t: "Pattern the jaundice", stages: [3] },
      { t: "Image and refer", stages: [4] },
      { t: "Cholangitis and Gilbert", stages: [5, 6] }
    ],
    pitfalls: [
      { id: "miss-cholangitis", t: "Missing cholangitis." },
      { id: "over-test", t: "Over-investigating Gilbert." }
    ],
    intro: "<p>A 65-year-old man has <b>slowly become yellow over a month</b>, with <b>itch, dark urine, pale stools and 6 kg weight loss</b>. No pain.</p>",
    stages: [
      { type: "history", q: "Ask.", items: [
        { t: "Pain, fever, stools, itch", a: "<b>No pain or fever; pale stools; itch.</b>", k: "key", why: "Pale stools and itch suggest cholestasis; painless with weight loss suggests cancer.", sec: "ddx" },
        { t: "Alcohol, drugs, herbal remedies, TB drugs", a: "None.", k: "ok", why: "Drugs and herbs are common causes.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine.", items: [
        { t: "Abdomen", a: "<b>Jaundiced; scratch marks; no tenderness.</b>", k: "key", why: "Painless jaundice with weight loss = think cancer.", sec: "ddx" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Bilirubin, ALT, ALP, GGT, INR", tier: 2, tat: 240, a: "<b>Conjugated bilirubin high; ALP and GGT very high; ALT mildly raised; INR 1.3.</b>", k: "key", why: "ALP-predominant pattern = cholestatic.", sec: "invest" },
        { t: "Ultrasound", tier: 2, tat: 240, a: "Dilated intra- and extrahepatic ducts; no stones.", k: "ok", why: "Ultrasound separates obstruction from liver disease.", sec: "glance" }
      ] },
      { type: "choose", tag: "Pattern", q: "Most likely?", sec: "scenarios",
        teach: "Cholestatic: stones, cancer (pancreas, bile duct), drugs, PBC. Painless jaundice, weight loss, age 65 → ultrasound/CT for pancreatic cancer.",
        options: [
          { t: "Obstructive jaundice, suspected pancreatic/bile-duct cancer", ok: true, why: "Painless cholestatic jaundice, weight loss, dilated ducts.", ref: "Jaundice chapter (Merck)" },
          { t: "Viral hepatitis", ok: false, harm: 20, why: "Hepatitis is ALT-predominant without dilated ducts." },
          { t: "Haemolysis", ok: false, harm: 20, why: "Haemolysis gives unconjugated bilirubin, not ALP-led cholestasis." },
          { t: "Gilbert syndrome", ok: false, harm: 25, why: "Gilbert is mild, unconjugated and fasting-related." }
        ] },
      { type: "choose", tag: "Plan", q: "Next?", sec: "manage", heal: 15,
        teach: "Treat the cause; jaundice itself needs no treatment. CT and referral; ERCP at JDWNRH. Itch: cholestyramine where available.",
        options: [
          { t: "CT abdomen and urgent referral to JDWNRH for ERCP/surgical opinion; treat itch", ok: true, why: "Imaging stages the cause; ERCP is at JDWNRH.", ref: "Jaundice chapter; Bhutan note" },
          { t: "Liver tonic and review in 3 months", ok: false, harm: 30, why: "Painless obstructive jaundice needs urgent work-up." },
          { t: "Steroids for the itch", ok: false, harm: 20, why: "Treat the cause; cholestyramine for itch." },
          { t: "Start TB drugs empirically", ok: false, harm: 25, why: "No TB features; TB drugs themselves cause jaundice." }
        ] },
      { type: "choose", tag: "Rigors", scene: "<p>Another patient has <b>fever, rigors, RUQ pain and jaundice</b>; BP 96/60.</p>", q: "Diagnosis and action?", sec: "manage",
        teach: "Fever + RUQ pain + jaundice = cholangitis: ceftriaxone + metronidazole, urgent drainage (ERCP).",
        options: [
          { t: "Cholangitis — IV ceftriaxone + metronidazole, fluids, urgent drainage", ok: true, why: "Cholangitis needs antibiotics and biliary drainage.", ref: "Jaundice chapter" },
          { t: "Viral hepatitis — rest at home", ok: false, harm: 35, pit: "miss-cholangitis", why: "Fever + RUQ pain + jaundice is cholangitis." },
          { t: "Oral amoxicillin", ok: false, harm: 30, pit: "miss-cholangitis", why: "Septic cholangitis needs IV treatment and drainage." },
          { t: "Paracetamol and review", ok: false, harm: 35, pit: "miss-cholangitis", why: "Cholangitis can kill without drainage." }
        ] },
      { type: "choose", tag: "Young", scene: "<p>A <b>20-year-old</b> has <b>mild yellow eyes when fasting</b> during a religious fast; otherwise well; ALT, ALP, Hb normal.</p>", q: "Likely?", sec: "scenarios",
        teach: "Young, mild jaundice when fasting = Gilbert. Unconjugated; benign.",
        options: [
          { t: "Gilbert syndrome — reassure", ok: true, why: "Mild unconjugated jaundice with fasting and normal tests.", ref: "Jaundice chapter" },
          { t: "ERCP", ok: false, harm: 30, pit: "over-test", why: "There is no obstruction; ERCP is not indicated." },
          { t: "Liver biopsy", ok: false, harm: 30, pit: "over-test", why: "Gilbert syndrome needs no liver biopsy." },
          { t: "Hepatitis B treatment", ok: false, harm: 20, why: "Normal ALT; this is Gilbert." }
        ] }
    ],
    debrief: `<ul><li><b>Pattern:</b> unconjugated, hepatocellular (ALT) or cholestatic (ALP).</li>
      <li><b>Painless jaundice + weight loss</b> → ultrasound/CT for cancer; ERCP at JDWNRH.</li>
      <li><b>Fever + RUQ pain + jaundice</b> = cholangitis: ceftriaxone + metronidazole, drainage.</li>
      <li><b>Fasting mild jaundice</b> in the young = Gilbert.</li></ul>`
  });

  /* ===================== 3. Amlodipine oedema ===================== */
  add({
    id: "oedema-amlodipine-trongsa", chapter: "oedema-adult", chapterTitle: "Oedema & Hypoalbuminaemia: Approach",
    title: "Swollen ankles on BP tablets", teaser: "A 60-year-old in Trongsa on amlodipine 10 mg has swollen ankles. JVP normal, urine dipstick negative, albumin 40. Furosemide won't fix this one.", specialty: "General medicine", hue: 205, level: 3, diff: 2, band: 3,
    badge: "Not Furosemide", diagnosis: "Calcium-channel blocker (amlodipine) oedema",
    patient: "Man, 60", setting: "District hospital NCD clinic, Trongsa",
    vitals: { BP: "134/82", HR: "72", RR: "14", SpO2: "97%" }, start: 60, target: 145,
    objectives: [
      { t: "Work up bilateral oedema", stages: [3] },
      { t: "Treat drug oedema correctly", stages: [4] },
      { t: "One leg and nephrotic patterns", stages: [5, 6] }
    ],
    pitfalls: [
      { id: "furo", t: "Furosemide for amlodipine oedema." },
      { id: "miss-dvt", t: "Missing DVT in a single swollen leg." }
    ],
    intro: "<p>A 60-year-old on <b>amlodipine 10 mg</b> for hypertension has <b>swollen ankles for 2 months</b>.</p>",
    stages: [
      { type: "history", q: "Ask.", items: [
        { t: "Breathlessness, orthopnoea, frothy urine, alcohol", a: "<b>None.</b>", k: "key", why: "Look for heart, kidney and liver causes.", sec: "presentation" },
        { t: "Drugs", a: "Amlodipine increased to 10 mg 3 months ago.", k: "ok", why: "Calcium-channel blockers cause oedema.", sec: "overview" }
      ] },
      { type: "exam", q: "Examine.", items: [
        { t: "JVP, chest, abdomen", a: "<b>JVP normal; chest clear; no ascites or liver signs.</b>", k: "key", why: "Normal JVP argues against heart failure.", sec: "presentation" },
        { t: "Legs", a: "Both ankles pitting; no calf tenderness.", k: "ok", why: "Both legs → systemic cause or drug.", sec: "glance" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Urine dipstick, creatinine, albumin, LFT", tier: 2, tat: 240, a: "<b>Dipstick negative; creatinine normal; albumin 40 g/L; LFT normal.</b>", k: "key", why: "Always: urine dipstick, BP, creatinine, albumin, LFT.", sec: "glance" }
      ] },
      { type: "choose", tag: "Cause", q: "Cause?", sec: "presentation",
        teach: "Amlodipine oedema: bilateral ankle swelling, normal JVP, negative dipstick, normal albumin.",
        options: [
          { t: "Calcium-channel blocker (amlodipine) oedema", ok: true, why: "Normal JVP, urine, albumin and LFTs on amlodipine 10 mg.", ref: "Oedema chapter" },
          { t: "Heart failure", ok: false, harm: 15, why: "JVP is normal and chest clear." },
          { t: "Nephrotic syndrome", ok: false, harm: 15, why: "Dipstick negative and albumin normal." },
          { t: "Cirrhosis", ok: false, harm: 15, why: "Normal LFTs and no liver signs." }
        ] },
      { type: "choose", tag: "Treat", q: "Treatment?", sec: "glance", heal: 15,
        teach: "Reduce amlodipine or switch to an ACE inhibitor/ARB — not furosemide. Furosemide only for fluid overload.",
        options: [
          { t: "Reduce amlodipine or switch to an ACE inhibitor/ARB", ok: true, why: "The oedema is from the drug, not fluid overload.", ref: "Oedema chapter" },
          { t: "Add furosemide 40 mg", ok: false, harm: 25, pit: "furo", why: "Not furosemide for amlodipine oedema." },
          { t: "Stop all BP treatment", ok: false, harm: 25, why: "Hypertension still needs treatment." },
          { t: "Albumin infusion", ok: false, harm: 25, why: "Albumin is normal; infusion only for specific indications." }
        ] },
      { type: "choose", tag: "One leg", scene: "<p>A <b>45-year-old woman</b> has a <b>swollen, tender left calf</b> after a long bus journey from Phuentsholing.</p>", q: "Next?", sec: "glance",
        teach: "One leg: DVT, cellulitis, Baker's cyst, lymphatic. Doppler for one leg.",
        options: [
          { t: "Suspect DVT — Doppler ultrasound", ok: true, why: "One swollen tender leg after travel needs DVT excluded.", ref: "Oedema chapter" },
          { t: "Furosemide", ok: false, harm: 30, pit: "miss-dvt", why: "One leg needs Doppler, not diuretics." },
          { t: "Compression stocking and home", ok: false, harm: 30, pit: "miss-dvt", why: "Exclude DVT first with a Doppler scan." },
          { t: "Reassure — travel swelling", ok: false, harm: 30, pit: "miss-dvt", why: "A single tender leg is DVT until excluded." }
        ] },
      { type: "choose", tag: "Albumin low", scene: "<p>A <b>30-year-old</b> has <b>puffy eyes and legs</b>, <b>frothy urine</b>, dipstick protein 4+, albumin 18 g/L.</p>", q: "Likely and plan?", sec: "invest",
        teach: "Low oncotic pressure (albumin under 25–30 g/L): nephrotic syndrome. Urine UPCR, creatinine; loop diuretic for overload; refer.",
        options: [
          { t: "Nephrotic syndrome — UPCR, creatinine, lipids; salt restriction, loop diuretic; refer", ok: true, why: "Heavy proteinuria with low albumin = nephrotic.", ref: "Oedema chapter" },
          { t: "Amlodipine oedema", ok: false, harm: 20, why: "Proteinuria and low albumin point to the kidney." },
          { t: "Allergy — antihistamine", ok: false, harm: 25, why: "4+ protein is nephrotic, not allergy." },
          { t: "Albumin infusions weekly", ok: false, harm: 20, why: "Albumin infusion only for specific indications." }
        ] }
    ],
    debrief: `<ul><li><b>Always:</b> urine dipstick, BP, creatinine, albumin, LFT.</li>
      <li><b>Amlodipine oedema:</b> reduce or switch — not furosemide.</li>
      <li><b>One leg</b> → Doppler for DVT.</li>
      <li><b>Protein 4+, albumin low</b> → nephrotic.</li></ul>`
  });

  /* ===================== 4. Diabetic neuropathy ===================== */
  add({
    id: "neuropathy-burning-feet-ara", chapter: "neuropathy-adult", chapterTitle: "Peripheral Neuropathy — Adults",
    title: "Burning feet at night", teaser: "A 56-year-old from Samtse with diabetes for 12 years and daily ara has burning feet at night. Ankle reflexes gone, monofilament missed at 4 of 10 sites. Pain relief, foot protection — and check for leprosy.", specialty: "Neurology", hue: 285, level: 3, diff: 2, band: 3,
    badge: "Numb Feet Ulcerate", diagnosis: "Diabetic (± alcohol) distal symmetric neuropathy",
    patient: "Man, 56", setting: "District hospital NCD clinic, Samtse",
    vitals: { BP: "142/86", HR: "80", T: "36.6 °C", RR: "14" }, start: 60, target: 145,
    objectives: [
      { t: "Pattern and causes", stages: [3] },
      { t: "Treat pain and protect feet", stages: [4, 5] },
      { t: "Spot red flags", stages: [6] }
    ],
    pitfalls: [
      { id: "opioid", t: "Long-term tramadol or morphine." },
      { id: "dose-error", t: "Amitriptyline dose errors." }
    ],
    intro: "<p>A 56-year-old man with <b>diabetes for 12 years</b> who drinks <b>ara daily</b> has <b>burning feet at night</b>.</p>",
    stages: [
      { type: "history", q: "Ask.", items: [
        { t: "Distribution, speed, weakness", a: "<b>Both feet, slowly over a year; no weakness.</b>", k: "key", why: "Symmetric distal slow = toxic/metabolic pattern.", sec: "overview" },
        { t: "Isoniazid, diet, bladder, back pain", a: "No TB drugs; poor diet; bladder normal.", k: "ok", why: "Isoniazid without pyridoxine and B12 deficiency cause neuropathy.", sec: "overview" }
      ] },
      { type: "exam", q: "Examine.", items: [
        { t: "Reflexes, sensation", a: "<b>Ankle reflexes absent; monofilament not felt at 4/10 sites.</b>", k: "key", why: "Lost reflexes and monofilament = neuropathy with ulcer risk.", sec: "presentation" },
        { t: "Skin and nerves", a: "No anaesthetic patches or thickened nerves.", k: "ok", why: "Always look for leprosy.", sec: "overview" },
        { t: "Plantars, sensory level", a: "Plantars down; no level.", k: "ok", why: "Upgoing plantars or a level suggest cord disease.", sec: "ddx" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "HbA1c, B12, FBC, kidney, TSH, HIV", tier: 2, tat: 1440, a: "<b>HbA1c 9.8%; B12 normal.</b>", k: "key", why: "Baseline tests look for treatable causes.", sec: "overview" }
      ] },
      { type: "choose", tag: "Diagnose", q: "Diagnosis?", sec: "scenarios",
        teach: "Distal symmetric sensory neuropathy: diabetes, alcohol, CKD, B12/thiamine deficiency, hypothyroidism, isoniazid, HIV.",
        options: [
          { t: "Diabetic (± alcohol) distal symmetric neuropathy", ok: true, why: "Glove-and-stocking, absent ankle reflexes, HbA1c 9.8%, ara.", ref: "Neuropathy chapter [1]" },
          { t: "Guillain–Barré syndrome", ok: false, harm: 15, why: "GBS is acute ascending weakness." },
          { t: "Spinal cord compression", ok: false, harm: 15, why: "No brisk reflexes, level or bladder change." },
          { t: "Leprosy", ok: false, harm: 10, why: "No patches or thickened nerves; symmetric pattern." }
        ] },
      { type: "choose", tag: "Pain", q: "Pain treatment?", sec: "manage", heal: 15,
        teach: "Amitriptyline start 10 mg at night, increase slowly (usual up to 75 mg) or gabapentin (start 300 mg, increase to TDS; reduce in kidney failure). Tramadol only short rescue. No morphine.",
        options: [
          { t: "Amitriptyline 10 mg at night, titrate slowly; or gabapentin 300 mg", ok: true, why: "First-line neuropathic agents on the NEML.", ref: "Neuropathy chapter [2]" },
          { t: "Amitriptyline 100 mg at night to start", ok: false, harm: 35, pit: "dose-error", why: "Tenfold error: start at 10 mg." },
          { t: "Tramadol daily long term", ok: false, harm: 30, pit: "opioid", why: "Tramadol only for short rescue." },
          { t: "Morphine", ok: false, harm: 35, pit: "opioid", why: "Don't start morphine for neuropathic pain." }
        ] },
      { type: "choose", tag: "Feet", q: "Cause and foot care?", sec: "manage",
        teach: "Glucose control, foot protection, yearly monofilament; stop alcohol; thiamine and nutrition. Daily foot inspection, proper footwear, no barefoot walking, test bath water by elbow.",
        options: [
          { t: "Improve glucose, stop ara, thiamine; daily foot checks, footwear, no barefoot, test water by elbow", ok: true, why: "Numb feet ulcerate; protection prevents amputation.", ref: "Neuropathy chapter" },
          { t: "Walk barefoot to toughen the feet", ok: false, harm: 30, why: "No walking barefoot with numb feet." },
          { t: "Hot water soaks for pain", ok: false, harm: 30, why: "Test water with the elbow; numb feet burn." },
          { t: "Continue ara in moderation", ok: false, harm: 20, why: "Stop alcohol in alcohol-related neuropathy." }
        ] },
      { type: "choose", tag: "Red flag", scene: "<p>A <b>35-year-old</b> has <b>weakness rising from the feet to the thighs over 4 days</b> with lost reflexes and mild breathlessness.</p>", q: "Think?", sec: "presentation",
        teach: "Red flags: fast progression, weakness more than sensory loss, asymmetry, breathing or swallowing trouble — GBS.",
        options: [
          { t: "Possible GBS — watch breathing and swallowing, urgent referral", ok: true, why: "Acute ascending weakness with breathing trouble is GBS.", ref: "Neuropathy chapter" },
          { t: "Diabetic neuropathy — amitriptyline", ok: false, harm: 35, why: "Fast weakness is a red flag, not diabetic neuropathy." },
          { t: "Vitamin B and review in a month", ok: false, harm: 35, why: "GBS can paralyse breathing." },
          { t: "Physiotherapy only", ok: false, harm: 30, why: "Needs urgent assessment and breathing monitoring." }
        ] }
    ],
    debrief: `<ul><li><b>Pattern first:</b> symmetric distal = metabolic/toxic.</li>
      <li><b>Tests:</b> HbA1c, B12, kidney, TSH, HIV; look for leprosy.</li>
      <li><b>Amitriptyline 10 mg</b> or gabapentin 300 mg; no long-term tramadol/morphine.</li>
      <li><b>Foot protection;</b> fast weakness = GBS.</li></ul>`
  });

  /* ===================== 5. Obstructive sleep apnoea ===================== */
  add({
    id: "osa-driver-snoring-bmi", chapter: "osa-adult", chapterTitle: "Obstructive Sleep Apnoea — Adults",
    title: "Snores and stops breathing", teaser: "A 50-year-old man with resistant hypertension and BMI 34 snores loudly; his wife hears him stop breathing. He wakes with headaches and dozes in meetings. Epworth alone doesn't decide.", specialty: "Respiratory", hue: 230, level: 3, diff: 2, band: 3,
    badge: "Not Epworth Alone", diagnosis: "Obstructive sleep apnoea",
    patient: "Man, 50, BMI 34", setting: "District hospital medical OPD, Gelephu",
    vitals: { BP: "158/96", HR: "82", SpO2: "96%", RR: "16" }, start: 60, target: 145,
    objectives: [
      { t: "Suspect OSA", stages: [3] },
      { t: "Confirm and grade", stages: [4] },
      { t: "Treat by severity", stages: [5, 6] }
    ],
    pitfalls: [
      { id: "sedative", t: "Sedatives in suspected OSA." },
      { id: "epworth", t: "Using Epworth alone." }
    ],
    intro: "<p>A 50-year-old man (BMI 34) on <b>three BP drugs</b> snores loudly; his wife says he <b>stops breathing at night</b>.</p>",
    stages: [
      { type: "history", q: "Ask.", items: [
        { t: "Night and day symptoms", a: "<b>Loud snoring, witnessed apnoeas, waking headache, unrefreshing sleep, dozing in meetings.</b>", k: "key", why: "≥ 2 of these symptoms → suspect OSAHS.", sec: "glance" },
        { t: "Alcohol, sedatives, smoking", a: "Drinks most evenings; smokes.", k: "ok", why: "Lifestyle changes are for all severities.", sec: "manage" }
      ] },
      { type: "exam", q: "Examine.", items: [
        { t: "BMI, neck, tonsils, jaw, nose", a: "<b>BMI 34; thick neck; small jaw.</b>", k: "key", why: "Fat, tonsils and jaw narrow the pharynx.", sec: "presentation" }
      ] },
      { type: "tests", q: "Assess.", items: [
        { t: "Epworth + STOP-Bang", tier: 1, tat: 10, a: "<b>Epworth 14; STOP-Bang 6.</b>", k: "key", why: "Use Epworth with STOP-Bang, never alone.", sec: "glance" },
        { t: "Overnight oximetry", tier: 3, tat: 1440, a: "Repeated desaturations; ODI suggests moderate OSA.", k: "ok", why: "Oximetry if polygraphy is unavailable.", sec: "glance" }
      ] },
      { type: "choose", tag: "Suspect", q: "Assessment?", sec: "overview",
        teach: "OSAHS: repeated upper-airway collapse during sleep. Associated: obesity, resistant hypertension, diabetes, AF, stroke. Severity by AHI: mild 5–<15, moderate 15–<30, severe ≥30.",
        options: [
          { t: "Likely OSA — confirm with home polygraphy or overnight oximetry", ok: true, why: "Snoring, apnoeas, sleepiness, resistant hypertension, obesity.", ref: "OSA chapter [1] (NICE)" },
          { t: "Insomnia — start diazepam", ok: false, harm: 35, pit: "sedative", why: "Benzodiazepines are avoided in OSA." },
          { t: "Epworth 14 alone — refer or not on that", ok: false, harm: 15, pit: "epworth", why: "Never Epworth alone to decide referral." },
          { t: "Just snoring — ignore", ok: false, harm: 25, why: "Witnessed apnoeas with sleepiness need assessment." }
        ] },
      { type: "choose", tag: "Treat", q: "Polygraphy: AHI 24. Treatment?", sec: "manage", heal: 15,
        teach: "All: weight loss, stop smoking, reduce alcohol, sleep hygiene, treat rhinitis. Moderate 15–<30 / severe ≥30: fixed-level CPAP + lifestyle. CPAP usually needs referral or self-purchase in Bhutan.",
        options: [
          { t: "Moderate OSA — CPAP plus weight loss, stop smoking, less alcohol", ok: true, why: "AHI 15–30 = moderate → CPAP + lifestyle.", ref: "OSA chapter [1]; Bhutan note" },
          { t: "Lifestyle only — treatment not needed", ok: false, harm: 20, why: "That's for mild OSA with minor symptoms." },
          { t: "Nightly sleeping tablet", ok: false, harm: 35, pit: "sedative", why: "Benzodiazepines are avoided in suspected OSA." },
          { t: "Alcohol at night to relax", ok: false, harm: 30, why: "The chapter advises reducing alcohol in OSA." }
        ] },
      { type: "choose", tag: "No CPAP", q: "He can't tolerate CPAP. Option?", sec: "manage",
        teach: "CPAP declined or not tolerated: customised mandibular advancement splint (age ≥ 18, healthy teeth).",
        options: [
          { t: "Mandibular advancement splint (healthy teeth) plus lifestyle", ok: true, why: "The splint is the option when CPAP fails.", ref: "OSA chapter [1]" },
          { t: "Give up treatment", ok: false, harm: 25, why: "A splint is the alternative." },
          { t: "Diazepam to help him sleep with CPAP", ok: false, harm: 30, pit: "sedative", why: "Benzodiazepines are avoided in OSA." },
          { t: "Oxygen alone instead", ok: false, harm: 15, why: "Not the listed alternative; splint is." }
        ] },
      { type: "choose", tag: "Mild", scene: "<p>His <b>brother</b> snores; polygraphy shows <b>AHI 8</b>; he has <b>no daytime symptoms</b>.</p>", q: "Plan?", sec: "manage",
        teach: "Mild 5–<15 with no or minor symptoms: lifestyle; treatment usually not needed. Mild with symptoms affecting daily life: CPAP if a priority factor applies or lifestyle fails.",
        options: [
          { t: "Mild OSA — lifestyle advice; CPAP usually not needed", ok: true, why: "Mild OSA without symptoms is managed with lifestyle.", ref: "OSA chapter [1]" },
          { t: "CPAP immediately for everyone with OSA", ok: false, harm: 15, why: "Mild asymptomatic OSA usually needs no CPAP." },
          { t: "Diazepam for better sleep", ok: false, harm: 30, pit: "sedative", why: "Benzodiazepines are avoided in OSA." },
          { t: "Surgery to the jaw", ok: false, harm: 20, why: "Not in the plan for mild asymptomatic OSA." }
        ] }
    ],
    debrief: `<ul><li><b>≥ 2 symptoms</b> (snoring, apnoeas, sleepiness, waking headache) → suspect OSA.</li>
      <li><b>Epworth + STOP-Bang;</b> confirm with polygraphy or oximetry.</li>
      <li><b>Moderate/severe → CPAP + lifestyle;</b> splint if CPAP fails.</li>
      <li><b>No sedatives.</b></li></ul>`
  });
})();
