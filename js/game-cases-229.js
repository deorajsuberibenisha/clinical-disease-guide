/* Clinical Quest cases, set 229 (18 Dec 2026, session f75a768b): CONSULTANT band 6 — Bhutan's big cancers.
   Liver cancer in cirrhosis, stomach cancer with alarm features, nasopharyngeal cancer behind a glue ear,
   a malignant-feeling prostate, cervical cancer in an unscreened woman. Every finding, threshold and dose is taken from
   the named chapter (js/pages/<chapter>.js) and its references; STANDARD / LOCAL ADAPTATION points are labelled. */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;

  /* ===================== 1. HCC ===================== */
  add({
    id: "hcc-tsirang-cirrhosis-afp2400", chapter: "hcc-adult", chapterTitle: "Liver Cancer (Hepatocellular Carcinoma) — Adults",
    title: "Cirrhosis, then a 6 cm mass", teaser: "A 52-year-old man in Tsirang with alcohol-related cirrhosis suddenly has worsening ascites and weight loss. Ultrasound shows a 6 cm liver mass; AFP is 2,400. Stage it properly — and ask why he was never under surveillance.", specialty: "Hepatology / oncology", hue: 35, level: 3, diff: 5, band: 6,
    badge: "Survey Every Six Months", diagnosis: "Hepatocellular carcinoma in cirrhosis",
    patient: "Man, 52", setting: "Medical ward, Gelephu",
    vitals: { HR: "92", BP: "108/70", Albumin: "28 g/L", INR: "1.6" }, start: 55, target: 125,
    decay: { grace: 125, every: 5, drop: 3, why: "Each week of delay narrows treatment options." },
    objectives: [
      { t: "Diagnose without biopsy", stages: [3] },
      { t: "Stage and treat", stages: [4, 5] },
      { t: "Surveillance and prevention", stages: [6, 7] }
    ],
    pitfalls: [
      { id: "nsaid", t: "NSAIDs in cirrhosis." },
      { id: "no-surv", t: "No surveillance for at-risk patients." }
    ],
    intro: "<p>A 52-year-old with <b>alcohol-related cirrhosis</b> has <b>worsening ascites and weight loss</b>; ultrasound shows a <b>6 cm liver mass</b>.</p>",
    stages: [
      { type: "history", q: "Ask.", hint: "Each step takes about 1 minute.", items: [
        { t: "Liver history, surveillance, HBV", a: "<b>Cirrhosis known 4 years; never had a 6-monthly scan; HBsAg not checked.</b>", k: "key", min: 1, why: "Cirrhosis needs 6-monthly ultrasound ± AFP.", sec: "glance" },
        { t: "Function, appetite", a: "Mostly in bed; eats little.", k: "ok", min: 1, why: "Performance status drives the stage.", sec: "invest" }
      ] },
      { type: "exam", q: "Examine.", hint: "Each step takes about 1 minute.", items: [
        { t: "Ascites, jaundice, encephalopathy", a: "<b>Tense ascites, mild jaundice, no asterixis.</b>", k: "key", min: 1, why: "Decompensated cirrhosis affects staging.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Triple-phase CT, AFP, LFT, INR, albumin, HBV/HCV", tier: 3, tat: 120, a: "<b>Arterial enhancement with washout; portal vein invasion; AFP 2,400; Child–Pugh C.</b>", k: "key", why: "Typical imaging in cirrhosis is diagnostic without biopsy.", sec: "invest" }
      ] },
      { type: "choose", tag: "Diagnose", q: "Biopsy needed?", sec: "invest",
        teach: "Triple-phase CT or MRI showing arterial enhancement and washout is diagnostic in cirrhosis without biopsy; biopsy if imaging atypical or no cirrhosis.",
        options: [
          { t: "No — typical enhancement and washout in cirrhosis is diagnostic", ok: true, why: "Imaging criteria suffice in cirrhosis.", ref: "HCC chapter [1]" },
          { t: "Always biopsy first", ok: false, harm: 15, why: "Not needed when imaging is typical in cirrhosis." },
          { t: "AFP alone confirms it", ok: false, harm: 10, why: "Imaging is diagnostic; AFP supports." },
          { t: "It's a haemangioma", ok: false, harm: 20, why: "Haemangioma has normal AFP and typical imaging." }
        ] },
      { type: "choose", tag: "Stage", q: "Child–Pugh C, bed-bound, portal invasion. BCLC?", sec: "invest",
        teach: "BCLC 0–A: resection/ablation/transplant; B: TACE; C (portal invasion, PS 1–2): systemic therapy; D (poor liver function or PS 3–4): palliative care.",
        options: [
          { t: "BCLC D — palliative care", ok: true, why: "Poor liver function and PS 3–4.", ref: "HCC chapter (BCLC)" },
          { t: "BCLC A — resection", ok: false, harm: 25, why: "Not early; liver function too poor." },
          { t: "BCLC B — TACE", ok: false, harm: 20, why: "Portal invasion and Child–Pugh C." },
          { t: "Sorafenib for everyone", ok: false, harm: 15, why: "Systemic therapy is for BCLC C with preserved function." }
        ] },
      { type: "choose", tag: "Palliate", multi: true, q: "Palliative plan — select all.", sec: "manage",
        teach: "Analgesia: paracetamol up to 2–3 g/day, opioids with care in cirrhosis; avoid NSAIDs; ascites care; lactulose for encephalopathy; nutrition; treat HBV with tenofovir if positive.",
        options: [
          { t: "Paracetamol up to 2–3 g/day; opioids with care", ok: true, why: "Safe analgesia in cirrhosis.", ref: "HCC chapter" },
          { t: "Ascites care (spironolactone, drainage) and lactulose", ok: true, why: "Manage cirrhosis complications." },
          { t: "Nutrition and family discussion", ok: true, why: "Palliative care is holistic." },
          { t: "Ibuprofen for pain", ok: false, harm: 25, pit: "nsaid", why: "Avoid NSAIDs in cirrhosis." }
        ] },
      { type: "choose", tag: "Surveillance", q: "His 45-year-old brother has hepatitis B, no cirrhosis.", sec: "populations",
        teach: "Asian men over 40 and women over 50 with HBV, and anyone with family history of HCC, should be under surveillance even without cirrhosis: ultrasound ± AFP every 6 months. Tenofovir for eligible HBV.",
        options: [
          { t: "Ultrasound ± AFP every 6 months; assess for tenofovir", ok: true, why: "HBV man over 40 with a family history.", ref: "HCC chapter" },
          { t: "No surveillance without cirrhosis", ok: false, harm: 25, pit: "no-surv", why: "HBV causes HCC without cirrhosis." },
          { t: "Yearly CT", ok: false, harm: 10, why: "Ultrasound every 6 months." },
          { t: "AFP once only", ok: false, harm: 15, pit: "no-surv", why: "AFP and ultrasound are repeated 6-monthly." }
        ] },
      { type: "choose", tag: "Early", scene: "<p>A man under surveillance has a <b>single 2.5 cm nodule</b>, Child–Pugh A, fully active.</p>", q: "Treatment?", sec: "manage",
        teach: "BCLC 0–A: single or up to 3 nodules ≤ 3 cm, preserved function, PS 0 → resection, ablation, transplant; refer all to MDT. Tenofovir reduces recurrence in HBV.",
        options: [
          { t: "MDT referral for resection or ablation (curative intent)", ok: true, why: "Early HCC can be cured by resection or ablation.", ref: "HCC chapter (BCLC)" },
          { t: "Palliative care", ok: false, harm: 25, why: "Early disease is curable." },
          { t: "Watch for a year", ok: false, harm: 25, why: "Treat now, while it is still curable." },
          { t: "TACE only", ok: false, harm: 15, why: "TACE is for intermediate stage." }
        ] }
    ],
    debrief: `<ul><li><b>Cirrhosis or high-risk HBV</b> → ultrasound ± AFP every 6 months.</li>
      <li><b>Arterial enhancement + washout</b> in cirrhosis = HCC without biopsy.</li>
      <li><b>BCLC:</b> A resect/ablate, B TACE, C systemic, D palliative.</li>
      <li><b>No NSAIDs;</b> paracetamol ≤ 2–3 g/day; tenofovir for HBV.</li></ul>`
  });

  /* ===================== 2. Gastric cancer ===================== */
  add({
    id: "gastric-bumthang-farmer-hb85", chapter: "gastric-cancer-adult", chapterTitle: "Stomach (Gastric) Cancer — Adults",
    title: "Full after a few mouthfuls", teaser: "A 58-year-old farmer from Bumthang has 3 months of epigastric pain, early fullness and 6 kg weight loss. Hb 8.5. He's had two courses of omeprazole. Stomach cancer is Bhutan's leading cancer killer — act on the alarm features.", specialty: "Gastroenterology / surgery", hue: 25, level: 3, diff: 5, band: 6,
    badge: "Alarm Features = Scope", diagnosis: "Gastric adenocarcinoma",
    patient: "Man, 58", setting: "District hospital, Bumthang",
    vitals: { HR: "98", BP: "112/70", Hb: "8.5 g/dL", Weight: "lost 6 kg" }, start: 55, target: 125,
    decay: { grace: 125, every: 5, drop: 3, why: "Most gastric cancers are found late; delay worsens stage." },
    objectives: [
      { t: "Act on alarm features", stages: [3] },
      { t: "Diagnose and stage", stages: [4, 5] },
      { t: "Prevention and family", stages: [6, 7] }
    ],
    pitfalls: [
      { id: "ppi-only", t: "More PPI without endoscopy." },
      { id: "young-dismiss", t: "Dismissing a young patient." }
    ],
    intro: "<p>A 58-year-old has <b>epigastric pain, early satiety, 6 kg weight loss</b> and <b>Hb 8.5</b>.</p>",
    stages: [
      { type: "history", q: "Ask.", hint: "Each step takes about 1 minute.", items: [
        { t: "Weight, vomiting, bleeding, diet", a: "<b>6 kg lost; full after a few mouthfuls; black stools once; salted dried meat daily; smoker.</b>", k: "key", min: 1, why: "Alarm features plus risk factors.", sec: "glance" },
        { t: "Family history", a: "Father died of 'stomach ulcer'.", k: "ok", min: 1, why: "Family risk.", sec: "manage" }
      ] },
      { type: "exam", q: "Examine.", hint: "Each step takes about 1 minute.", items: [
        { t: "Abdomen, neck, pallor", a: "<b>Pale; epigastric fullness; no left supraclavicular node; no ascites.</b>", k: "key", min: 1, why: "Virchow node and ascites mean advanced disease.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Upper GI endoscopy with multiple biopsies", tier: 3, tat: 120, a: "<b>Ulcerated antral mass; biopsy: adenocarcinoma; H. pylori positive.</b>", k: "key", why: "Endoscopy with biopsy is the test.", sec: "glance" }
      ] },
      { type: "choose", tag: "Alarm", q: "At first visit, what was needed?", sec: "glance",
        teach: "Alarm features: weight loss, anaemia, dysphagia, persistent vomiting, GI bleeding, mass, age 40+ with new dyspepsia → upper GI endoscopy with biopsy.",
        options: [
          { t: "Urgent endoscopy with biopsy — not more omeprazole", ok: true, why: "Weight loss, anaemia and age > 40 are alarm features.", ref: "Gastric cancer chapter [1]" },
          { t: "Another PPI course", ok: false, harm: 25, pit: "ppi-only", why: "PPIs can mask cancer and delay diagnosis." },
          { t: "H. pylori breath test and treat only", ok: false, harm: 20, pit: "ppi-only", why: "Alarm features need endoscopy." },
          { t: "Ultrasound only", ok: false, harm: 15, why: "Endoscopy with biopsy is the test." }
        ] },
      { type: "choose", tag: "Stage", q: "Adenocarcinoma confirmed. Next?", sec: "invest",
        teach: "CT chest/abdomen/pelvis for staging; staging laparoscopy where available. Locally advanced: perioperative chemotherapy (FLOT) + gastrectomy. Metastatic: palliative chemotherapy, symptom care.",
        options: [
          { t: "CT chest/abdomen/pelvis staging; refer to surgery/oncology", ok: true, why: "Stage determines treatment.", ref: "Gastric cancer chapter [1]" },
          { t: "Gastrectomy tomorrow without staging", ok: false, harm: 20, why: "Stage first with CT before surgery." },
          { t: "Palliative care only", ok: false, harm: 20, why: "Stage the cancer before deciding." },
          { t: "Repeat endoscopy in 3 months", ok: false, harm: 25, why: "Cancer is already confirmed on biopsy." }
        ] },
      { type: "choose", tag: "Support", multi: true, q: "While awaiting surgery — select all.", sec: "manage",
        teach: "Nutrition, iron/transfusion for anaemia; eradicate H. pylori; omeprazole for symptoms/bleeding.",
        options: [
          { t: "Nutritional support", ok: true, why: "Weight loss worsens surgical outcome.", ref: "Gastric cancer chapter" },
          { t: "Correct anaemia (iron or transfusion)", ok: true, why: "Hb 8.5 needs correction before surgery." },
          { t: "Eradicate H. pylori", ok: true, why: "Eradication is recommended in patients." },
          { t: "NSAIDs for pain", ok: false, harm: 20, why: "NSAIDs raise the bleeding risk." }
        ] },
      { type: "choose", tag: "Family", q: "His children ask what they should do.", sec: "manage",
        teach: "Eradicate H. pylori in patients and screen first-degree relatives; national programme offers H. pylori testing and endoscopy for adults 40+.",
        options: [
          { t: "H. pylori testing and treatment for first-degree relatives; endoscopy screening at 40+", ok: true, why: "Prevention via the Correa cascade.", ref: "Gastric cancer chapter; Bhutan note" },
          { t: "Nothing — not hereditary", ok: false, harm: 20, why: "First-degree relatives should be screened." },
          { t: "Gastrectomy for relatives", ok: false, harm: 30, why: "No; test and treat H. pylori." },
          { t: "Annual CT", ok: false, harm: 15, why: "CT is not the screening test." }
        ] },
      { type: "choose", tag: "Young", scene: "<p>A <b>32-year-old woman</b> has 4 months of persistent dyspepsia, early satiety and mild weight loss.</p>", q: "Approach?", sec: "populations",
        teach: "Diffuse (signet-ring) type can occur under 40, especially in women: do not dismiss persistent symptoms.",
        options: [
          { t: "Endoscopy — diffuse-type cancer occurs under 40", ok: true, why: "Persistent symptoms with weight loss need a scope.", ref: "Gastric cancer chapter" },
          { t: "Too young for cancer — reassure", ok: false, harm: 25, pit: "young-dismiss", why: "Signet-ring cancer affects young women." },
          { t: "Antacids for 6 months", ok: false, harm: 20, pit: "young-dismiss", why: "Weight loss is an alarm feature." },
          { t: "Psychiatric referral", ok: false, harm: 20, why: "Exclude organic disease first." }
        ] }
    ],
    debrief: `<ul><li><b>Alarm features</b> (weight loss, anaemia, vomiting, bleeding, 40+) → endoscopy + biopsy.</li>
      <li><b>CT staging;</b> FLOT + gastrectomy if locally advanced.</li>
      <li><b>Nutrition, anaemia, H. pylori eradication.</b></li>
      <li><b>Screen relatives;</b> don't dismiss young women (signet-ring).</li></ul>`
  });

  /* ===================== 3. Nasopharyngeal cancer ===================== */
  add({
    id: "npc-glue-ear-node-adult", chapter: "nasopharyngeal-cancer", chapterTitle: "Nasopharyngeal Cancer",
    title: "Glue ear in a 45-year-old", teaser: "A 45-year-old man has had a blocked right ear for 3 months despite two antibiotic courses, a firm node high in his neck and blood-streaked mucus in the mornings. Someone wants to excise the node. Look at the nasopharynx first.", specialty: "ENT / oncology", hue: 185, level: 3, diff: 5, band: 6,
    badge: "Scope, Don't Excise", diagnosis: "Nasopharyngeal carcinoma",
    patient: "Man, 45", setting: "ENT OPD, JDWNRH",
    vitals: { HR: "76", BP: "128/80", T: "36.7 °C", Weight: "stable" }, start: 55, target: 125,
    decay: { grace: 125, every: 5, drop: 3, why: "Stage at diagnosis drives survival." },
    objectives: [
      { t: "Recognise NPC", stages: [3] },
      { t: "Biopsy the right way", stages: [4] },
      { t: "Stage and treat", stages: [5, 6, 7] }
    ],
    pitfalls: [
      { id: "excise-node", t: "Open excision of the neck node." },
      { id: "abx", t: "Repeated antibiotics." }
    ],
    intro: "<p>A 45-year-old has a <b>unilateral glue ear</b>, a <b>firm upper neck node</b> and <b>blood-stained nasal mucus</b>.</p>",
    stages: [
      { type: "history", q: "Ask.", hint: "Each step takes about 1 minute.", items: [
        { t: "Ear, nose, eyes", a: "<b>Right ear full and deaf for 3 months; blood in morning mucus; occasional double vision.</b>", k: "key", min: 1, why: "Effusion, blood-stained discharge, CN VI diplopia.", sec: "presentation" },
        { t: "Diet, smoke", a: "Salted dried fish; wood fire at home.", k: "ok", min: 1, why: "Salted fish and smoke are risks.", sec: "glance" }
      ] },
      { type: "exam", q: "Examine.", hint: "Each step takes about 1 minute.", items: [
        { t: "Ear, neck, cranial nerves", a: "<b>Right middle ear effusion; firm 3 cm level II node; partial right CN VI palsy.</b>", k: "key", min: 1, why: "Adult unilateral effusion + node + CN VI = suspect NPC.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Nasendoscopy and biopsy of nasopharynx", tier: 3, tat: 120, a: "<b>Mass at fossa of Rosenmüller; biopsy: undifferentiated carcinoma, EBV positive.</b>", k: "key", why: "Biopsy the primary.", sec: "invest" }
      ] },
      { type: "choose", tag: "Recognise", q: "Most likely?", sec: "presentation",
        teach: "Clues: neck node (often bilateral), unilateral glue ear in an adult, blood-stained nasal discharge, diplopia (CN VI). Adult with unilateral effusion or firm upper neck node needs nasendoscopy, not repeated antibiotics.",
        options: [
          { t: "Nasopharyngeal carcinoma — nasendoscopy", ok: true, why: "Adult unilateral effusion, node, blood-stained mucus, CN VI.", ref: "NPC chapter [1]; Bhutan note" },
          { t: "Otitis media — third antibiotic course", ok: false, harm: 25, pit: "abx", why: "Persistent adult unilateral effusion needs scoping." },
          { t: "TB lymphadenitis", ok: false, harm: 15, why: "Ear and CN VI point to the nasopharynx." },
          { t: "Adenoids", ok: false, harm: 15, why: "Adenoids are a childhood problem." }
        ] },
      { type: "choose", tag: "Biopsy", q: "How to sample?", sec: "invest",
        teach: "Nasendoscopy + biopsy of nasopharynx; needle (not open) node biopsy only if primary not seen; do not excise the node.",
        options: [
          { t: "Biopsy the nasopharynx; needle biopsy of the node only if no primary seen", ok: true, why: "Open node excision worsens outcome.", ref: "NPC chapter [1][2]" },
          { t: "Open excision of the neck node", ok: false, harm: 25, pit: "excise-node", why: "Do not excise; needle only." },
          { t: "No biopsy — treat empirically", ok: false, harm: 20, why: "Histology is needed before treatment." },
          { t: "Grommet only", ok: false, harm: 20, why: "Treats the symptom, misses the cancer." }
        ] },
      { type: "choose", tag: "Stage", multi: true, q: "Staging — select all.", sec: "invest",
        teach: "Gadolinium MRI (nasopharynx, skull base); CT for bone; PET-CT; plasma EBV DNA (prognostic, follow-up).",
        options: [
          { t: "MRI nasopharynx and skull base", ok: true, why: "MRI defines the local extent.", ref: "NPC chapter [1][2]" },
          { t: "CT for skull-base bone; PET-CT", ok: true, why: "Shows bone and distant spread." },
          { t: "Plasma EBV DNA", ok: true, why: "Prognostic and for follow-up." },
          { t: "Chest X-ray alone is enough", ok: false, harm: 15, why: "A chest film alone is incomplete staging." }
        ] },
      { type: "choose", tag: "Treat", q: "Stage III. Treatment?", sec: "manage",
        teach: "Stage I: IMRT alone. II: RT ± cisplatin. III–IVA: induction chemo + concurrent cisplatin 100 mg/m² 3-weekly with IMRT 70 Gy; MDT at a high-volume centre.",
        options: [
          { t: "Induction chemotherapy then concurrent cisplatin chemoradiation (IMRT) at a high-volume centre", ok: true, why: "This is the stage III–IVA standard.", ref: "NPC chapter [2]" },
          { t: "Surgery to the primary", ok: false, harm: 20, why: "NPC is treated with chemoradiation." },
          { t: "Radiotherapy alone", ok: false, harm: 15, why: "RT alone is for stage I only." },
          { t: "Cisplatin 1000 mg/m²", ok: false, harm: 35, why: "Tenfold error: 100 mg/m²." }
        ] },
      { type: "choose", tag: "After", q: "Two years after radiotherapy he is tired and cold.", sec: "drugs",
        teach: "Thyroxine for post-RT hypothyroidism; supportive dental and nutrition care.",
        options: [
          { t: "Check TFTs — post-radiotherapy hypothyroidism; thyroxine", ok: true, why: "Neck radiotherapy causes hypothyroidism.", ref: "NPC chapter [2]" },
          { t: "Recurrence — palliative care", ok: false, harm: 20, why: "Check the thyroid before assuming recurrence." },
          { t: "Depression only", ok: false, harm: 15, why: "Check the thyroid function first." },
          { t: "Iron tablets", ok: false, harm: 15, why: "Nothing suggests iron deficiency." }
        ] }
    ],
    debrief: `<ul><li><b>Adult unilateral glue ear + upper neck node + blood-stained mucus ± CN VI</b> → NPC.</li>
      <li><b>Nasendoscopy and biopsy;</b> needle node biopsy only — never excise.</li>
      <li><b>MRI, CT, PET, EBV DNA;</b> III–IVA: induction + cisplatin chemoradiation.</li>
      <li><b>Post-RT hypothyroidism</b> → thyroxine.</li></ul>`
  });

  /* ===================== 4. Prostate cancer ===================== */
  add({
    id: "prostate-hard-nodule-psa28", chapter: "prostate-cancer-adult", chapterTitle: "Prostate Cancer — Adults",
    title: "A hard nodule on DRE", teaser: "A 68-year-old with nocturia and hesitancy has a hard nodule on the left lobe of his prostate. PSA comes back 28. Then a second man arrives with back pain, weak legs and a PSA of 900. Match urgency and treatment to risk.", specialty: "Urology", hue: 210, level: 3, diff: 5, band: 6,
    badge: "Refer the Hard Prostate", diagnosis: "Prostate cancer (high-risk localised; metastatic)",
    patient: "Man, 68", setting: "Surgical OPD, JDWNRH",
    vitals: { HR: "76", BP: "138/84", PSA: "28 µg/L", Creatinine: "1.0 mg/dL" }, start: 55, target: 125,
    decay: { grace: 125, every: 5, drop: 3, why: "High-risk disease progresses without treatment." },
    objectives: [
      { t: "Refer correctly", stages: [3] },
      { t: "Diagnose and risk-group", stages: [4, 5] },
      { t: "Metastatic disease", stages: [6, 7] }
    ],
    pitfalls: [
      { id: "wait-psa", t: "Waiting for PSA before referring a hard prostate." },
      { id: "biopsy-first", t: "Biopsy on PSA alone without MRI." }
    ],
    intro: "<p>A 68-year-old with <b>nocturia and hesitancy</b> has a <b>hard nodule</b> on DRE.</p>",
    stages: [
      { type: "history", q: "Ask.", hint: "Each step takes about 1 minute.", items: [
        { t: "Urinary, bone pain, family", a: "<b>6 months nocturia, hesitancy; no bone pain; brother had prostate cancer.</b>", k: "key", min: 1, why: "LUTS overlap with BPH; family history raises risk.", sec: "glance" }
      ] },
      { type: "exam", q: "Examine.", hint: "Each step takes about 1 minute.", items: [
        { t: "DRE", a: "<b>Hard irregular nodule in the left lobe.</b>", k: "key", min: 1, why: "A malignant-feeling prostate needs urgent referral.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "PSA, creatinine, urine", tier: 2, tat: 120, a: "<b>PSA 28 µg/L (threshold at 60–69: > 4.5); urine clear.</b>", k: "key", why: "PSA well above the age threshold.", sec: "glance" }
      ] },
      { type: "choose", tag: "Refer", q: "When to refer?", sec: "glance",
        teach: "Refer urgently if the prostate feels malignant on DRE — even before the PSA result. PSA thresholds: 50–59 > 3.5; 60–69 > 4.5; 70–79 > 6.5.",
        options: [
          { t: "Urgent referral now — even before the PSA result", ok: true, why: "A malignant-feeling prostate is enough.", ref: "Prostate chapter [1]" },
          { t: "Wait for PSA, refer only if > 10", ok: false, harm: 20, pit: "wait-psa", why: "DRE alone triggers referral." },
          { t: "Tamsulosin and review in 3 months", ok: false, harm: 25, why: "A hard nodule is not BPH." },
          { t: "Biopsy at the district hospital", ok: false, harm: 15, pit: "biopsy-first", why: "MRI first, then targeted biopsy." }
        ] },
      { type: "choose", tag: "Diagnose", q: "Diagnostic pathway?", sec: "invest",
        teach: "MRI first, then targeted biopsy; never biopsy on PSA alone.",
        options: [
          { t: "MRI prostate, then targeted biopsy", ok: true, why: "This is the MRI-first pathway.", ref: "Prostate chapter [2]" },
          { t: "Random biopsy on PSA alone", ok: false, harm: 15, pit: "biopsy-first", why: "MRI comes first, then targeted biopsy." },
          { t: "Bone scan only", ok: false, harm: 15, why: "Diagnose the primary first." },
          { t: "Repeat PSA monthly", ok: false, harm: 20, why: "Investigate now; don't just repeat PSA." }
        ] },
      { type: "choose", tag: "Risk", q: "Gleason 4+3 = 7, T2, PSA 28.", sec: "manage",
        teach: "CPG 4 (PSA > 20): no active surveillance; radical treatment (prostatectomy or radiotherapy) if long-term control likely. Explain effects on erections, continence, fertility.",
        options: [
          { t: "CPG 4 — radical prostatectomy or radiotherapy; no active surveillance; explain side effects", ok: true, why: "PSA > 20 places him in CPG 4.", ref: "Prostate chapter [2]" },
          { t: "Active surveillance", ok: false, harm: 25, why: "Active surveillance is not for CPG 4–5." },
          { t: "Watchful waiting only", ok: false, harm: 20, why: "Radical treatment is appropriate." },
          { t: "Combined androgen blockade first", ok: false, harm: 15, why: "Localised disease needs radical treatment." }
        ] },
      { type: "choose", tag: "Metastatic", multi: true, scene: "<p>A <b>74-year-old</b> has <b>back pain, weak legs</b> and <b>PSA 900</b>.</p>", q: "Now — select all.", sec: "populations",
        teach: "Metastatic: bone pain, cord compression; urgent MRI for spinal symptoms; ADT (LHRH agonist or bilateral orchidectomy) + docetaxel if fit; LHRH agonists are not on the NEML.",
        options: [
          { t: "Urgent MRI spine and cord-compression pathway (dexamethasone)", ok: true, why: "Weak legs = possible cord compression.", ref: "Prostate chapter [2]; cord compression page" },
          { t: "Androgen deprivation — bilateral orchidectomy or LHRH agonist", ok: true, why: "ADT is the backbone for metastatic disease." },
          { t: "Docetaxel within 12 weeks if fit", ok: true, why: "ADT + docetaxel improves survival in fit men." },
          { t: "Prostate biopsy before any treatment", ok: false, harm: 20, why: "Treat cord compression first." }
        ] },
      { type: "choose", tag: "Flushes", q: "On ADT he has troublesome hot flushes.", sec: "drugs",
        teach: "Hot flushes: medroxyprogesterone 20 mg/day for 10 weeks; cyproterone 50 mg twice daily for 4 weeks if needed. Discuss bone loss.",
        options: [
          { t: "Medroxyprogesterone 20 mg/day for 10 weeks; discuss bone protection", ok: true, why: "NICE treatment for ADT flushes.", ref: "Prostate chapter [2]" },
          { t: "Medroxyprogesterone 200 mg/day", ok: false, harm: 30, why: "Tenfold error: the dose is 20 mg/day." },
          { t: "Stop ADT", ok: false, harm: 25, why: "Manage side effects instead." },
          { t: "Oestrogen cream", ok: false, harm: 15, why: "Not the listed treatment." }
        ] }
    ],
    debrief: `<ul><li><b>Malignant-feeling prostate</b> → urgent referral even before PSA.</li>
      <li><b>MRI first,</b> then targeted biopsy.</li>
      <li><b>CPG 4–5:</b> no active surveillance; radical treatment.</li>
      <li><b>Metastatic:</b> MRI for spinal symptoms, ADT (orchidectomy/LHRH) + docetaxel.</li></ul>`
  });

  /* ===================== 5. Cervical cancer ===================== */
  add({
    id: "cervix-lhuentse-postcoital-friable", chapter: "cervical-cancer-adult", chapterTitle: "Cervical Cancer & Screening — Women",
    title: "Bleeding after sex, never screened", teaser: "A 47-year-old woman in Lhuentse, never screened, has post-coital bleeding. Speculum shows a friable growth on the cervix. Her creatinine is up. Biopsy, stage, refer — and use her case to fix screening in her village.", specialty: "Gynaecological oncology", hue: 330, level: 3, diff: 5, band: 6,
    badge: "Almost Entirely Preventable", diagnosis: "Invasive cervical cancer with ureteric obstruction",
    patient: "Woman, 47", setting: "District hospital, Lhuentse",
    vitals: { HR: "96", BP: "122/78", Hb: "8.2 g/dL", Creatinine: "1.9 mg/dL" }, start: 55, target: 125,
    decay: { grace: 125, every: 5, drop: 3, why: "Delay lets the tumour block the ureters and spread." },
    objectives: [
      { t: "Recognise cancer", stages: [3] },
      { t: "Stage and refer", stages: [4, 5] },
      { t: "Screening and prevention", stages: [6, 7] }
    ],
    pitfalls: [
      { id: "ectropion", t: "Calling it ectropion." },
      { id: "no-hiv", t: "Wrong screening interval or age." }
    ],
    intro: "<p>A 47-year-old, <b>never screened</b>, has <b>post-coital bleeding</b>; a <b>friable cervical growth</b> on speculum.</p>",
    stages: [
      { type: "history", q: "Ask.", hint: "Each step takes about 1 minute.", items: [
        { t: "Bleeding, discharge, pain, screening", a: "<b>Post-coital and intermenstrual bleeding; offensive discharge; never screened.</b>", k: "key", min: 1, why: "Classic symptoms in an unscreened woman.", sec: "presentation" },
        { t: "HIV status", a: "Unknown.", k: "ok", min: 1, why: "HIV increases risk six-fold.", sec: "patho" }
      ] },
      { type: "exam", q: "Examine.", hint: "Each step takes about 1 minute.", items: [
        { t: "Speculum, bimanual", a: "<b>Friable exophytic growth; parametrium thickened to the left pelvic wall.</b>", k: "key", min: 1, why: "Pelvic wall extension changes the stage.", sec: "invest" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Biopsy, FBC, creatinine, renal ultrasound, CXR", tier: 2, tat: 120, a: "<b>Squamous carcinoma; Hb 8.2; creatinine 1.9; left hydronephrosis; CXR clear.</b>", k: "key", why: "Hydronephrosis = FIGO stage III.", sec: "invest" }
      ] },
      { type: "choose", tag: "Recognise", q: "Assessment?", sec: "ddx",
        teach: "Post-coital, intermenstrual or postmenopausal bleeding → speculum exam; friable growth = suspected cancer: biopsy or refer urgently. Ectropion: smooth red area; screening normal.",
        options: [
          { t: "Suspected cervical cancer — biopsy and urgent referral", ok: true, why: "Friable growth with post-coital bleeding.", ref: "Cervical cancer chapter [1]" },
          { t: "Ectropion — reassure", ok: false, harm: 30, pit: "ectropion", why: "Ectropion is smooth, not a friable growth." },
          { t: "Cervicitis — antibiotics and review", ok: false, harm: 25, why: "A visible growth needs biopsy." },
          { t: "Polyp — twist off in clinic", ok: false, harm: 20, why: "The lesion is not pedunculated." }
        ] },
      { type: "choose", tag: "Stage", q: "Pelvic wall involvement and hydronephrosis. FIGO stage and treatment?", sec: "invest",
        teach: "FIGO 2018: I confined to cervix (surgery or chemoradiation); II beyond uterus (chemoradiation); III pelvic wall, lower vagina, hydronephrosis, nodes (chemoradiation); IV bladder/rectum or distant (palliative).",
        options: [
          { t: "FIGO III — chemoradiation (referral)", ok: true, why: "Pelvic wall and hydronephrosis = stage III.", ref: "Cervical cancer chapter (FIGO 2018)" },
          { t: "FIGO I — radical hysterectomy", ok: false, harm: 25, why: "Disease extends to pelvic wall." },
          { t: "FIGO IV — palliative only", ok: false, harm: 20, why: "No bladder, rectum or distant spread." },
          { t: "Simple hysterectomy at district level", ok: false, harm: 30, why: "Inadequate and dangerous." }
        ] },
      { type: "choose", tag: "Before transfer", multi: true, q: "Before referral — select all.", sec: "manage",
        teach: "Correct anaemia; manage kidney obstruction; palliative measures for bleeding (vaginal packing, tranexamic acid), offensive discharge (metronidazole).",
        options: [
          { t: "Correct anaemia", ok: true, why: "Hb 8.2 needs correcting before treatment.", ref: "Cervical cancer chapter" },
          { t: "Address kidney obstruction (urology/nephrostomy as needed)", ok: true, why: "Creatinine 1.9 with hydronephrosis." },
          { t: "Tranexamic acid or packing for bleeding; metronidazole for odour", ok: true, why: "Controls bleeding and offensive discharge." },
          { t: "Delay referral until Hb normal", ok: false, harm: 20, why: "Refer urgently while correcting." }
        ] },
      { type: "choose", tag: "Screen", q: "Her village: screening policy?", sec: "glance",
        teach: "HPV-DNA from 30 (25 with HIV), every 5–10 years; self-sampling; VIA/colposcopy triage; thermal ablation or LEEP; retest at 12 months.",
        options: [
          { t: "HPV-DNA from 30 (25 if HIV) every 5–10 years; self-sampling; screen-and-treat", ok: true, why: "Bhutan's HPV-DNA programme.", ref: "Cervical cancer chapter; Bhutan note" },
          { t: "Pap smear yearly from 18", ok: false, harm: 15, pit: "no-hiv", why: "Bhutan uses HPV-DNA testing from 30." },
          { t: "Screen only women with symptoms", ok: false, harm: 25, why: "Screening finds pre-cancer without symptoms." },
          { t: "Women with HIV start at 40", ok: false, harm: 20, pit: "no-hiv", why: "Women with HIV start at 25." }
        ] },
      { type: "choose", tag: "Prevent", q: "Her 11-year-old daughter?", sec: "populations",
        teach: "HPV vaccine for girls (and boys) 9–14 years; Bhutan introduced HPV vaccination in 2010.",
        options: [
          { t: "HPV vaccine now (girls and boys 9–14)", ok: true, why: "Prevents most cervical cancer.", ref: "Cervical cancer chapter [1][2]" },
          { t: "Wait until she is married", ok: false, harm: 20, why: "Vaccinate at 9–14, before exposure." },
          { t: "Pap smear for the daughter", ok: false, harm: 15, why: "Vaccinate; screening starts at 30." },
          { t: "Not needed if mother treated", ok: false, harm: 20, why: "The daughter has her own risk." }
        ] }
    ],
    debrief: `<ul><li><b>Post-coital bleeding + friable cervix</b> → biopsy and urgent referral.</li>
      <li><b>FIGO III</b> (pelvic wall, hydronephrosis) → chemoradiation; I surgery or chemoradiation; IV palliative.</li>
      <li><b>Correct anaemia,</b> relieve obstruction, tranexamic acid, metronidazole.</li>
      <li><b>HPV-DNA from 30 (25 with HIV)</b> every 5–10 years; HPV vaccine at 9–14.</li></ul>`
  });
})();
