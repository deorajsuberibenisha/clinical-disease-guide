/* Clinical Quest cases, set 310 (18 Dec 2026): Consultant set 310: Gaucher/Fabry/MPS, puberty, melanoma, pemphigoid, cerebral palsy.
   Every finding, threshold and dose below is taken from the named chapter (js/pages/<chapter>.js) and its sources.
   Points a chapter marks NOT VERIFIED are left out. Patient names are left out. */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;
  const IMG = {

  };

  /* ===================== 1. A big spleen that is not kala-azar ===================== */
  add({
    id: "gaucher-teen-spleen-not-kala-azar", chapter: "lysosomal-storage-disorders", chapterTitle: "Lysosomal Storage Disorders (Gaucher, Fabry, MPS)",
    title: "The spleen that was not kala-azar", teaser: "A 15-year-old has a massive spleen, platelets of 60, nosebleeds and bone pain. Kala-azar was assumed, but rK39 is negative and he has no fever. A surgeon offers splenectomy. The consultant works through the common causes first, then tests for a rare enzyme deficiency — and protects the tissue and the family.", specialty: "Haematology / Metabolic Medicine", hue: 280, level: 3, diff: 5, band: 6,
    badge: "Diagnose Before You Remove", diagnosis: "Gaucher disease type 1 (glucocerebrosidase deficiency)",
    patient: "Boy, 15 years", setting: "National referral hospital, Thimphu (JDWNRH)",
    vitals: { Temp: "36.8 °C", Pulse: "88", Spleen: "14 cm below costal margin", Platelets: "60 × 10⁹/L" }, start: 75, target: 136,
    decay: { grace: 131, every: 15, drop: 2, why: "Bleeding, bone crises and fractures continue while undiagnosed." },
    objectives: [
      { t: "Exclude the common causes of a big spleen", stages: [3] },
      { t: "Diagnose Gaucher disease and avoid premature splenectomy", stages: [4, 5] },
      { t: "Plan treatment and family counselling", stages: [6, 7] },
      { t: "Recognise other storage disorders", stages: [8, 9] }
    ],
    pitfalls: [
      { id: "splenectomy-first", t: "Splenectomy before diagnosis." },
      { id: "kala-azar-assumed", t: "Treating for kala-azar without evidence." },
      { id: "fabry-growing", t: "Labelling Fabry pain as 'growing pains'." },
      { id: "mps-intubation", t: "Routine intubation in MPS." }
    ],
    intro: "<p>A <b>15-year-old boy</b> from Samtse has a <b>massive spleen</b>, <b>platelets 60 × 10⁹/L</b>, frequent <b>nosebleeds</b> and episodes of <b>severe thigh bone pain</b>. He has <b>no fever or weight loss</b>. His <b>rK39 is negative</b>. A surgeon has suggested <b>splenectomy</b>. His parents are first cousins.</p>",
    stages: [
      { type: "history", q: "Take the history.", hint: "Each step takes about 1 minute.", items: [
        { t: "Fever, weight loss, travel", a: "<b>No fever, no weight loss</b>; never in kala-azar areas.", k: "key", min: 1, why: "Kala-azar and malaria usually cause fever and wasting.", sec: "ddx" },
        { t: "Bone pain and puberty", a: "<b>Crises of severe thigh pain; a femur fracture after a minor fall; puberty delayed.</b>", k: "key", min: 1, why: "Bone crises, fractures and delayed puberty fit Gaucher type 1.", sec: "presentation" },
        { t: "Family", a: "<b>Parents first cousins</b>; an older sister had a big spleen.", k: "key", min: 1, why: "Gaucher is autosomal recessive; consanguinity raises risk.", sec: "overview" },
        { t: "Development and seizures", a: "Normal development; no seizures.", k: "ok", min: 1, why: "Neurological decline would suggest types 2 or 3.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine him.", hint: "Each step takes about 1 minute.", items: [
        { t: "Abdomen", a: "<b>Massive spleen; liver enlarged.</b>", k: "key", min: 1, why: "Splenohepatomegaly.", sec: "presentation" },
        { t: "Nodes, skin, eyes", a: "No lymph nodes; bruises; no jaundice.", k: "key", min: 1, why: "Nodes would suggest lymphoma; jaundice suggests haemolysis or liver disease.", sec: "ddx" }
      ] },
      { type: "tests", q: "Order tests.", items: [
        { t: "CBC, film, malaria test, Hb electrophoresis", tier: 2, tat: 60, a: "<b>Hb 9.8, platelets 60, WBC 3.4; no blasts; malaria negative; Hb electrophoresis normal.</b>", k: "key", why: "Excludes leukaemia, malaria and haemoglobinopathy.", sec: "ddx" },
        { t: "Liver tests, ultrasound for portal hypertension", tier: 2, tat: 60, a: "Mild ALT rise; no portal hypertension.", k: "key", why: "Excludes portal hypertension.", sec: "ddx" },
        { t: "Leucocyte glucocerebrosidase (send-out) ± GBA1 DNA", tier: 3, tat: 120, a: "<b>Glucocerebrosidase markedly low.</b>", k: "key", why: "Confirms Gaucher disease.", sec: "invest" },
        { t: "Femur X-ray", tier: 2, tat: 30, a: "<b>Erlenmeyer flask deformity of the distal femur.</b>", k: "ok", why: "A classic radiological sign of Gaucher bone disease.", sec: "invest" }
      ] },
      { type: "choose", tag: "Big spleen", q: "In Bhutan, what must be excluded first?", sec: "glance",
        teach: "A big spleen with low counts is far more often kala-azar, malaria, haemoglobinopathy, portal hypertension or leukaemia — exclude these first. Enzyme assays and genetic tests are send-out.",
        options: [
          { t: "Kala-azar, malaria, haemoglobinopathy, portal hypertension and leukaemia", ok: true, why: "These are far commoner than storage disorders.", ref: "Chapter" },
          { t: "Nothing: test for Gaucher only", ok: false, harm: 15, why: "Common causes must be excluded first." },
          { t: "Treat for kala-azar despite a negative rK39 and no fever", ok: false, harm: 20, pit: "kala-azar-assumed", why: "There is no evidence of kala-azar." },
          { t: "Only TB", ok: false, harm: 10, why: "The differential is broader." }
        ] },
      { type: "choose", tag: "Diagnosis", q: "Common causes excluded; enzyme low; Erlenmeyer flask femur. Diagnosis?", sec: "presentation",
        teach: "Gaucher type 1: childhood–adult splenohepatomegaly, anaemia, thrombocytopenia, bone pain crises, fractures, Erlenmeyer flask femur, delayed puberty; no neurological disease. Type 2 is infantile and rapidly fatal; type 3 has slower neurological disease.",
        options: [
          { t: "Gaucher disease type 1", ok: true, why: "Visceral and bone disease, low enzyme, no neurological signs.", ref: "Merck 2024" },
          { t: "Gaucher type 2", ok: false, harm: 10, why: "Type 2 presents in infancy with rapid neurological decline." },
          { t: "Chronic myeloid leukaemia", ok: false, harm: 10, why: "No blasts; low enzyme confirms Gaucher." },
          { t: "Fabry disease", ok: false, harm: 10, why: "Fabry causes pain, angiokeratomas and kidney disease, not a massive spleen." }
        ] },
      { type: "choose", tag: "Splenectomy", q: "The surgeon still wants to remove the spleen now.", sec: "pearls",
        teach: "Splenectomy before diagnosis loses diagnostic tissue and Gaucher bone disease may worsen — diagnose first. Splenectomy is reserved for cytopenias or discomfort after diagnosis.",
        options: [
          { t: "No splenectomy now: diagnose first; it may worsen bone disease", ok: true, why: "Splenectomy before diagnosis harms.", ref: "Merck 2024" },
          { t: "Proceed: the spleen is the problem", ok: false, harm: 25, pit: "splenectomy-first", why: "It can worsen bone disease and loses tissue." },
          { t: "Partial splenectomy without diagnosis", ok: false, harm: 20, pit: "splenectomy-first", why: "Partial splenectomy before diagnosis is still premature." },
          { t: "Splenic biopsy", ok: false, harm: 15, why: "The enzyme assay is the diagnosis; splenic biopsy risks bleeding." }
        ] },
      { type: "choose", tag: "Treatment", q: "Enzyme replacement is not on the NEML. What is the plan?", sec: "manage",
        teach: "Types 1 and 3: IV enzyme replacement (imiglucerase/velaglucerase) or oral miglustat/eliglustat — specialist, not on NEML. Monitor Hb, platelets, spleen/liver volume and bone. Transfusion for anaemia; splenectomy for cytopenias or discomfort; stem-cell transplant last resort.",
        options: [
          { t: "Refer to a metabolic centre for enzyme replacement or substrate reduction; supportive care meanwhile", ok: true, why: "Specific therapy exists, though it must be arranged abroad or via programmes.", ref: "Merck 2024" },
          { t: "Nothing can be done", ok: false, harm: 15, why: "Effective treatments exist." },
          { t: "Steroids", ok: false, harm: 15, why: "Not a treatment for Gaucher." },
          { t: "Antileishmanial drugs", ok: false, harm: 20, pit: "kala-azar-assumed", why: "Antileishmanial drugs treat the wrong diagnosis here." }
        ] },
      { type: "choose", tag: "Family", multi: true, q: "What does the family need? Select all that apply.", sec: "manage",
        teach: "All storage disorders: genetic counselling; cascade testing of relatives. Consanguineous couples: higher recessive risk — counselling.",
        options: [
          { t: "Genetic counselling", ok: true, why: "Autosomal recessive inheritance affects future pregnancies.", ref: "Merck 2024" },
          { t: "Test his sister with the big spleen", ok: true, why: "Cascade testing finds affected relatives." },
          { t: "Counselling about recessive risk in consanguineous marriage", ok: true, why: "Cousin marriage raises recessive disease risk." },
          { t: "Keep the diagnosis from the family", ok: false, harm: 15, why: "Relatives need testing and counselling." }
        ] },
      { type: "choose", tag: "Fabry", q: "A different patient: 24-year-old man, burning feet since childhood ('growing pains'), poor sweating, proteinuria, small red spots on the lower trunk.", sec: "scenarios",
        teach: "Fabry: burning pain in hands/feet, angiokeratomas on lower trunk, reduced sweating, proteinuria, early stroke; X-linked. α-Gal A activity in men; GLA DNA in women. ACE inhibitor/ARB for proteinuria; gabapentin for pain; ERT or migalastat.",
        options: [
          { t: "Suspect Fabry disease: α-galactosidase A activity; nephrology", ok: true, why: "Burning feet, angiokeratomas, low sweating and proteinuria fit Fabry.", ref: "Merck 2024" },
          { t: "Growing pains: reassure", ok: false, harm: 20, pit: "fabry-growing", why: "Years of delay cause organ damage." },
          { t: "Diabetic neuropathy", ok: false, harm: 10, why: "Childhood onset and angiokeratomas point to Fabry." },
          { t: "Test enzyme only in his sister", ok: false, harm: 10, why: "Women can have normal enzyme; GLA DNA is needed." }
        ] },
      { type: "choose", tag: "MPS", q: "A toddler with MPS I (coarse face, cloudy corneas, hernias) needs hernia repair.", sec: "populations",
        teach: "MPS children needing anaesthesia: difficult airway, cervical instability — specialist anaesthetist. Routine intubation in MPS risks an airway disaster.",
        options: [
          { t: "Specialist anaesthetist with a difficult-airway plan and cervical spine assessment", ok: true, why: "MPS airways are difficult and the neck may be unstable.", ref: "Merck 2024" },
          { t: "Routine anaesthesia by the duty team", ok: false, harm: 25, pit: "mps-intubation", why: "Routine intubation risks an airway disaster." },
          { t: "Never operate", ok: false, harm: 10, why: "Surgery can be done with planning." },
          { t: "Sedate on the ward", ok: false, harm: 20, why: "Unplanned sedation risks airway obstruction." }
        ] }
    ],
    debrief: "<ul><li>Big spleen + low counts in Bhutan: exclude kala-azar, malaria, haemoglobinopathy, portal hypertension and leukaemia first.</li><li>Then leucocyte glucocerebrosidase (send-out): Gaucher type 1 — spleen, cytopenias, bone crises, Erlenmeyer flask femur, delayed puberty.</li><li>No splenectomy before diagnosis — it loses tissue and may worsen bone disease.</li><li>Enzyme replacement or substrate reduction via a metabolic centre (not NEML); genetic counselling; cascade testing; consanguinity counselling.</li><li>Fabry: burning feet, angiokeratomas, low sweating, proteinuria — not 'growing pains'. MPS: difficult airway plan.</li></ul>"
  });

  /* ===================== 2. Early puberty in a boy: assume a cause until imaging says otherwise ===================== */
  add({
    id: "puberty-boy-7-testes-growth", chapter: "puberty-disorders", chapterTitle: "Early and Late Puberty",
    title: "A seven-year-old with a growth spurt", teaser: "A 7-year-old boy has shot up a size in shoes and trousers, has pubic hair and a deepening voice. His father uses a testosterone gel. The consultant uses the testes to separate central from peripheral puberty, knows that boys need a brain scan, and does not miss the simpler explanation in the bathroom cabinet.", specialty: "Paediatric Endocrinology", hue: 200, level: 3, diff: 5, band: 6,
    badge: "Boys Get the Scan", diagnosis: "Central precocious puberty due to a hypothalamic hamartoma",
    patient: "Boy, 7 years", setting: "National referral hospital, Thimphu (JDWNRH)",
    vitals: { Height: "+2.5 SD (was 0 SD at 5)", BP: "100/64", Pulse: "84", Testes: "8 mL each" }, start: 75, target: 137,
    decay: { grace: 132, every: 15, drop: 2, why: "Early sex steroids fuse growth plates and may signal a brain lesion." },
    objectives: [
      { t: "Classify early puberty by the examination", stages: [3, 4] },
      { t: "Investigate central puberty properly", stages: [5] },
      { t: "Treat and support", stages: [6, 7] },
      { t: "Recognise benign variants and late puberty", stages: [8, 9] }
    ],
    pitfalls: [
      { id: "boy-idiopathic", t: "Labelling all early puberty in boys idiopathic." },
      { id: "hair-puberty", t: "Treating pubic hair alone as puberty." },
      { id: "growth-ignored", t: "Ignoring a changing height centile." },
      { id: "no-exposure", t: "Missing exposure to adult testosterone gel." }
    ],
    intro: "<p>A <b>7-year-old boy</b> has grown quickly over a year, has <b>pubic hair</b>, <b>acne</b> and a <b>deepening voice</b>. His <b>father uses a testosterone gel</b>. His height has moved from the 50th centile to above the 97th.</p>",
    stages: [
      { type: "history", q: "Take the history.", hint: "Each step takes about 1 minute.", items: [
        { t: "Growth and sequence", a: "<b>Rapid growth for a year; pubic hair, then voice change.</b>", k: "key", min: 1, why: "A growth spurt with progressive signs suggests true puberty.", sec: "presentation" },
        { t: "Headache, vision, seizures", a: "<b>Brief laughing spells for 2 years</b>; no headache.", k: "key", min: 1, why: "Gelastic (laughing) seizures suggest a hypothalamic hamartoma.", sec: "presentation" },
        { t: "Testosterone gel at home", a: "Father applies gel to his shoulders and hugs the boy each morning.", k: "key", min: 1, why: "Transfer of adult testosterone gel causes peripheral precocity.", sec: "overview" },
        { t: "Family timing of puberty", a: "Normal.", k: "ok", min: 1, why: "Familial male precocity runs in families.", sec: "overview" }
      ] },
      { type: "exam", q: "Examine him.", hint: "Each step takes about 1 minute.", items: [
        { t: "Testicular volume", a: "<b>8 mL each (pubertal, ≥4 mL).</b>", k: "key", min: 1, why: "Enlarged testes point to central (gonadotropin-driven) puberty.", sec: "glance" },
        { t: "Skin and neurology", a: "No café-au-lait spots; fundi and visual fields normal.", k: "key", min: 1, why: "Café-au-lait spots suggest NF1 or McCune-Albright.", sec: "presentation" },
        { t: "Height chart", a: "<b>Crossed from the 50th to above the 97th centile.</b>", k: "key", min: 1, why: "Rapid growth confirms progression.", sec: "invest" }
      ] },
      { type: "tests", q: "Order tests.", items: [
        { t: "Bone age X-ray (left hand)", tier: 2, tat: 30, a: "<b>Bone age 11 years.</b>", k: "key", why: "Advanced bone age shows sex-steroid effect.", sec: "invest" },
        { t: "Morning ultrasensitive LH and testosterone", tier: 3, tat: 120, a: "<b>LH 1.8 IU/L (pubertal); testosterone raised.</b>", k: "key", why: "LH >0.2–0.3 IU/L indicates central puberty.", sec: "invest" },
        { t: "Brain MRI", tier: 3, tat: 120, a: "<b>Hypothalamic hamartoma.</b>", k: "key", why: "All boys with central precocious puberty need MRI.", sec: "invest" }
      ] },
      { type: "choose", tag: "Testes", q: "What do 8 mL testes tell you?", sec: "presentation",
        teach: "Central precocious puberty: normal sequence, testes enlarge (≥4 mL). Peripheral: discordant — virilisation with small testes (e.g. testosterone gel, CAH, adrenal tumour). Virilisation with normal testes: CAH or adrenal tumour.",
        options: [
          { t: "Testes are pubertal, so this is central (gonadotropin-driven) puberty", ok: true, why: "Gel exposure or adrenal causes would leave the testes small.", ref: "Merck 2026" },
          { t: "Gel exposure explains everything", ok: false, harm: 15, pit: "no-exposure", why: "Gel causes virilisation with small testes." },
          { t: "Premature adrenarche", ok: false, harm: 15, pit: "hair-puberty", why: "Adrenarche does not enlarge testes or cause a growth spurt." },
          { t: "Normal for age", ok: false, harm: 20, why: "Puberty at 7 in a boy is early." }
        ] },
      { type: "choose", tag: "Gel", q: "Should the father's gel still be addressed?", sec: "scenarios",
        teach: "Boy with pubic hair and father using testosterone gel: stop exposure; recheck. Exposure can coexist and worsen virilisation.",
        options: [
          { t: "Yes: stop skin-to-skin transfer (cover, wash hands) and recheck", ok: true, why: "Exposure adds androgen even when another cause exists.", ref: "Merck 2026" },
          { t: "No: irrelevant now", ok: false, harm: 10, pit: "no-exposure", why: "Exposure worsens virilisation." },
          { t: "Father must stop all treatment forever", ok: false, harm: 5, why: "Covering and hand-washing are usually enough." },
          { t: "Start the boy on anti-androgens only", ok: false, harm: 15, why: "Treat the cause and remove the exposure." }
        ] },
      { type: "choose", tag: "MRI", q: "Why MRI in every boy with central precocious puberty?", sec: "populations",
        teach: "Boys with early puberty: MRI — brain lesions in 13% vs 2% in girls. Central MRI: all boys; girls with onset under 6 or neurological signs. Under 6 more often have a brain cause.",
        options: [
          { t: "Brain lesions are much commoner in boys (13% vs 2%)", ok: true, why: "Labelling boys idiopathic misses tumours.", ref: "Merck 2026" },
          { t: "Only if headaches", ok: false, harm: 20, pit: "boy-idiopathic", why: "Brain lesions in boys can be silent, without headache." },
          { t: "Not needed: most are idiopathic", ok: false, harm: 25, pit: "boy-idiopathic", why: "That applies to girls, not boys." },
          { t: "CT of the abdomen instead", ok: false, harm: 10, why: "Central puberty needs brain imaging." }
        ] },
      { type: "choose", tag: "Treatment", q: "Progressive central puberty at 7. What treatment?", sec: "manage",
        teach: "Progressive central precocious puberty (especially girls <7, boys <9): GnRH agonist depot (leuprolide, triptorelin; 3–6-monthly or implant), monitored every 3–6 months, continued to about age 11–12 in boys. Referral-level. Psychosocial support.",
        options: [
          { t: "GnRH agonist depot (specialist), reviewed every 3–6 months", ok: true, why: "Suppresses puberty and protects adult height.", ref: "Merck 2026" },
          { t: "Testosterone to finish puberty", ok: false, harm: 25, why: "Testosterone accelerates growth-plate fusion and harms adult height." },
          { t: "Watch only", ok: false, harm: 15, why: "Progressive central puberty in a boy under 9 needs treatment." },
          { t: "Letrozole alone", ok: false, harm: 15, why: "Letrozole is for peripheral causes such as McCune-Albright." }
        ] },
      { type: "choose", tag: "Support", q: "He is teased at school. What else matters?", sec: "manage",
        teach: "Psychosocial support — bullying, anxiety and depression risk. Height, velocity and Tanner stage every 4–6 months.",
        options: [
          { t: "Psychosocial support and school liaison, plus growth checks every 4–6 months", ok: true, why: "Early puberty carries bullying and mood risk.", ref: "Merck 2026" },
          { t: "Nothing: he will cope", ok: false, harm: 10, why: "Distress needs attention." },
          { t: "Keep him home from school", ok: false, harm: 10, why: "School inclusion with support is better." },
          { t: "Growth checks every 2 years", ok: false, harm: 10, pit: "growth-ignored", why: "Checks are every 4–6 months." }
        ] },
      { type: "choose", tag: "Benign", q: "A different 6-year-old has pubic hair and body odour only; normal growth and bone age.", sec: "ddx",
        teach: "Pubic hair/odour only, normal growth, bone age normal: premature adrenarche — watch. Pubic hair alone is not puberty (adrenarche ≠ gonadarche); check breasts/testes. Bone age within 1 year and benign exam: no further tests; re-examine every 4–6 months.",
        options: [
          { t: "Premature adrenarche: re-examine every 4–6 months", ok: true, why: "Normal growth and bone age make true puberty unlikely.", ref: "Merck 2026" },
          { t: "Central puberty: start GnRH agonist", ok: false, harm: 20, pit: "hair-puberty", why: "Pubic hair alone is adrenarche." },
          { t: "Brain MRI", ok: false, harm: 10, why: "Not needed for benign adrenarche." },
          { t: "Ignore completely", ok: false, harm: 10, why: "Re-examination is needed." }
        ] },
      { type: "choose", tag: "Late", q: "A 16-year-old girl has no breast development or periods, short stature, wide-spaced nipples. FSH 48 IU/L.", sec: "scenarios",
        teach: "Delayed puberty in girls: no breasts by 13, no menses by 15. FSH >20 IU/L → gonadal failure → karyotype (Turner). Induction with low-dose oestrogen (transdermal preferred) increased over 18–24 months, then progestin.",
        options: [
          { t: "Karyotype for Turner syndrome; low-dose oestrogen induction later", ok: true, why: "High FSH means ovarian failure; Turner fits.", ref: "Merck 2026" },
          { t: "Constitutional delay: wait", ok: false, harm: 20, why: "High FSH means permanent gonadal failure." },
          { t: "Full-dose combined pill now", ok: false, harm: 15, why: "Induction starts low and rises over 18–24 months." },
          { t: "Brain MRI first", ok: false, harm: 10, why: "High FSH points to the ovaries; karyotype first." }
        ] }
    ],
    debrief: "<ul><li>Testes ≥4 mL = central puberty; virilisation with small testes = peripheral (gel, CAH, tumour).</li><li>Bone age + morning ultrasensitive LH; MRI for all boys (13% brain lesion) and girls under 6 or with neuro signs. Laughing seizures = hypothalamic hamartoma.</li><li>Stop testosterone-gel transfer even when another cause exists.</li><li>Progressive central puberty: GnRH agonist, review every 3–6 months; psychosocial support.</li><li>Pubic hair alone = adrenarche — watch. FSH >20 in late puberty → karyotype (Turner); low-dose oestrogen induction.</li></ul>"
  });

  /* ===================== 3. Acral melanoma in dark skin: the 'corn' on the sole ===================== */
  add({
    id: "melanoma-sole-farmer-corn", chapter: "skin-cancer", chapterTitle: "Skin Cancer — Basal Cell, Squamous Cell, Melanoma",
    title: "The black 'corn' on her sole", teaser: "A 58-year-old farmer has had a black patch on her heel for a year that a clinic pared as a corn and then shaved off. It has come back, larger and bleeding. In dark skin, melanoma hides on soles and nails. The consultant gets a proper biopsy, reads the depth, and plans the margin and the node.", specialty: "Dermatology / Surgical Oncology", hue: 20, level: 3, diff: 5, band: 6,
    badge: "Check the Soles", diagnosis: "Acral lentiginous melanoma of the heel, Breslow 1.6 mm",
    patient: "Woman, 58 years", setting: "National referral hospital, Thimphu (JDWNRH)",
    vitals: { BP: "128/80", Pulse: "76", Temp: "36.7 °C", Lesion: "14 mm, irregular" }, start: 75, target: 134,
    decay: { grace: 129, every: 15, drop: 2, why: "Melanoma thickens and spreads with every month of delay." },
    objectives: [
      { t: "Recognise acral melanoma in dark skin", stages: [3] },
      { t: "Biopsy correctly and read the report", stages: [4, 5] },
      { t: "Plan excision margins and node staging", stages: [6, 7] },
      { t: "Recognise other skin cancers", stages: [8, 9] }
    ],
    pitfalls: [
      { id: "shave-mole", t: "Shave or cautery of a suspicious mole." },
      { id: "no-feet", t: "Not looking at feet and nails in dark skin." },
      { id: "radical-first", t: "Radical surgery before histology." },
      { id: "ulcer-antibiotics", t: "Treating a non-healing ulcer with repeated antibiotics." }
    ],
    intro: "<p>A <b>58-year-old farmer</b> has had a <b>black patch on her right heel</b> for a year. A clinic <b>pared it as a corn</b>, then <b>shaved it off</b> and sent nothing to the laboratory. It has returned, <b>larger, irregular and bleeding</b>.</p>",
    stages: [
      { type: "history", q: "Take the history.", hint: "Each step takes about 1 minute.", items: [
        { t: "Change over time", a: "<b>Growing, darker in parts, bleeding after the shave.</b>", k: "key", min: 1, why: "Evolution and bleeding are melanoma red flags.", sec: "presentation" },
        { t: "Previous treatment", a: "<b>Paring and a shave; no histology.</b>", k: "key", min: 1, why: "Shave or cautery loses the Breslow depth.", sec: "pearls" },
        { t: "Lumps in the groin", a: "None noticed.", k: "key", min: 1, why: "Nodal spread changes staging.", sec: "presentation" },
        { t: "Other lesions", a: "A streak in a toenail for some months.", k: "ok", min: 1, why: "Nail streaks can be subungual melanoma.", sec: "scenarios" }
      ] },
      { type: "exam", q: "Examine her.", hint: "Each step takes about 1 minute.", items: [
        { t: "Heel lesion (ABCDE)", a: "<b>14 mm, asymmetric, irregular border, black and brown, raised centre.</b>", k: "key", min: 1, why: "Asymmetry, border, colour, diameter >6 mm and evolution.", sec: "presentation" },
        { t: "Whole skin, nails, nodes", a: "<b>Toenail streak is narrow and stable; groin nodes not palpable.</b>", k: "key", min: 1, why: "Whole-skin and node examination is essential.", sec: "invest" }
      ] },
      { type: "tests", q: "Order tests.", items: [
        { t: "Excision biopsy (full dermis, small margin)", tier: 3, tat: 120, a: "<b>Acral lentiginous melanoma, Breslow 1.6 mm, no ulceration.</b>", k: "key", why: "Excision gives the Breslow depth.", sec: "invest" },
        { t: "Another shave biopsy", tier: 2, tat: 60, a: "—", k: "harm", why: "A shave loses the depth needed for staging.", sec: "pearls" },
        { t: "Wide excision and node dissection before any histology", tier: 3, tat: 120, a: "—", k: "harm", why: "Never do radical surgery before histology.", sec: "glance" }
      ] },
      { type: "choose", tag: "Diagnosis", q: "What is most likely?", sec: "overview",
        teach: "Acral lentiginous melanoma (palms, soles, under nails) is the commonest type in dark skin; often found late. In darker skin, check soles, palms, nail beds and mouth. ABCDE: asymmetry, border, colour, diameter >6 mm, evolution.",
        options: [
          { t: "Acral lentiginous melanoma", ok: true, why: "Changing, irregular, multicoloured, bleeding lesion on the sole.", ref: "Merck 2026" },
          { t: "A corn: pare again", ok: false, harm: 25, pit: "no-feet", why: "Corns are not black, irregular and bleeding." },
          { t: "Fungal infection", ok: false, harm: 15, why: "Fungus does not form an irregular pigmented growing patch." },
          { t: "Plantar wart", ok: false, harm: 15, why: "The ABCDE features point to melanoma." }
        ] },
      { type: "choose", tag: "The shave", q: "What was wrong with the earlier shave?", sec: "pearls",
        teach: "Shave or cautery of a suspicious mole gives no Breslow depth. Excisional biopsy for suspected melanoma: full dermis, slightly beyond the edges.",
        options: [
          { t: "Shaving gives no Breslow depth and nothing was sent for histology", ok: true, why: "Depth guides margins, nodes and prognosis.", ref: "Merck 2026" },
          { t: "Nothing: shaving is standard", ok: false, harm: 20, pit: "shave-mole", why: "A shave loses depth information." },
          { t: "Cautery would have been better", ok: false, harm: 20, pit: "shave-mole", why: "Cautery destroys the specimen." },
          { t: "It should have been frozen instead", ok: false, harm: 10, why: "Excision biopsy is correct." }
        ] },
      { type: "choose", tag: "Report", q: "What matters most on the histology report?", sec: "invest",
        teach: "Melanoma report: Breslow thickness (to 0.1 mm), ulceration, mitoses, margins, microsatellites, perineural/lymphovascular invasion. Breslow thickness is the most important prognostic measure.",
        options: [
          { t: "Breslow thickness, with ulceration and mitoses", ok: true, why: "Breslow thickness is the key prognostic measure.", ref: "Merck 2026" },
          { t: "Lesion colour", ok: false, harm: 10, why: "Colour is clinical, not prognostic." },
          { t: "Patient age only", ok: false, harm: 10, why: "Histology factors drive staging." },
          { t: "Whether it was itchy", ok: false, harm: 10, why: "Itch is a clinical symptom, not a histology factor." }
        ] },
      { type: "choose", tag: "Margin", q: "Breslow 1.6 mm. Wide local excision margin?", sec: "manage",
        teach: "Wide local excision: 1-cm margin for <0.8 mm thick; wider for thicker tumours (exact widths debated).",
        options: [
          { t: "Wider than 1 cm, because it is thicker than 0.8 mm", ok: true, why: "Margins widen with thickness.", ref: "Merck 2026" },
          { t: "1 mm margin", ok: false, harm: 25, why: "Far too narrow for invasive melanoma." },
          { t: "No further surgery", ok: false, harm: 25, why: "Wide excision reduces local recurrence." },
          { t: "Amputate the foot", ok: false, harm: 25, why: "Amputating the foot is grossly excessive for this melanoma." }
        ] },
      { type: "choose", tag: "Node", q: "Groin nodes not palpable. Sentinel node biopsy?", sec: "manage",
        teach: "Sentinel node biopsy: Breslow 1.0–4.0 mm or >4 mm without palpable nodes; consider for 0.8–1.0 mm or thinner with ulceration/high mitoses. Clinically involved nodes → node dissection. Metastatic disease needs oncology abroad.",
        options: [
          { t: "Yes: Breslow 1.6 mm is in the 1.0–4.0 mm range", ok: true, why: "Sentinel node staging is recommended.", ref: "Merck 2026" },
          { t: "No: nodes not palpable", ok: false, harm: 15, why: "Impalpable nodes can still hold tumour." },
          { t: "Full groin dissection now", ok: false, harm: 15, why: "Dissection is for clinically involved nodes." },
          { t: "Only if she develops a lump", ok: false, harm: 15, why: "Sentinel node staging is done now, not after a lump appears." }
        ] },
      { type: "choose", tag: "Burn scar", q: "A different patient has an ulcer with a heaped edge in an old burn scar, treated with antibiotics for months.", sec: "scenarios",
        teach: "Ulcer in an old burn scar with heaped edge: biopsy the edge — Marjolin (SCC). Treating a non-healing ulcer with repeated antibiotics delays SCC/BCC diagnosis.",
        options: [
          { t: "Biopsy the edge for squamous cell carcinoma (Marjolin ulcer)", ok: true, why: "Chronic scars can turn malignant.", ref: "Merck 2026" },
          { t: "Another antibiotic course", ok: false, harm: 20, pit: "ulcer-antibiotics", why: "Delays the cancer diagnosis." },
          { t: "Dressings only", ok: false, harm: 15, why: "A heaped edge needs biopsy." },
          { t: "Skin graft over it", ok: false, harm: 20, why: "Diagnose before covering." }
        ] },
      { type: "choose", tag: "BCC", q: "An elderly farmer has a pearly nodule beside the eye that crusts and 'heals'.", sec: "scenarios",
        teach: "Nodular BCC: pearly, translucent, telangiectasia, rolled edge, central ulcer that crusts and heals. Large BCC near the eye: expedited referral due to site; high-risk sites (face) need Mohs or margin-controlled excision.",
        options: [
          { t: "Expedited referral for margin-controlled excision because of the site", ok: true, why: "BCC near the eye threatens local structures.", ref: "NICE NG12" },
          { t: "Reassure: it heals", ok: false, harm: 20, why: "BCC crusts and heals cyclically." },
          { t: "Cryotherapy in clinic", ok: false, harm: 15, why: "High-risk facial sites need margin control." },
          { t: "Antibiotic ointment", ok: false, harm: 15, pit: "ulcer-antibiotics", why: "This is a basal cell carcinoma; ointment will not treat it." }
        ] }
    ],
    debrief: "<ul><li>In dark skin, melanoma is often acral (soles, palms, nails) and found late — examine feet and nails.</li><li>A changing, irregular, multicoloured, bleeding pigmented lesion (ABCDE) → excision biopsy; never shave, cautery or pare; no radical surgery before histology.</li><li>Breslow thickness drives everything: >0.8 mm → margin wider than 1 cm; 1.0–4.0 mm → sentinel node biopsy.</li><li>Ulcer in a burn scar with heaped edge → biopsy (Marjolin SCC), not more antibiotics.</li><li>Pearly crusting nodule near the eye = BCC: expedited margin-controlled excision.</li></ul>"
  });

  /* ===================== 4. Bullous pemphigoid: the itch that was called eczema ===================== */
  add({
    id: "bp-gliptin-elderly-itch", chapter: "bullous-skin", chapterTitle: "Pemphigus and Pemphigoid (Autoimmune Blistering)",
    title: "Itch for months, then blisters", teaser: "An 80-year-old with dementia and diabetes on vildagliptin has itched for four months — called eczema — and now has tense blisters on her thighs and abdomen. The consultant tells pemphigoid from pemphigus and drug reactions, biopsies the right spot, reviews the gliptin, and calculates a steroid dose a frail old woman can survive.", specialty: "Dermatology", hue: 50, level: 3, diff: 5, band: 6,
    badge: "Biopsy Beside the Blister", diagnosis: "Bullous pemphigoid, possibly triggered by a DPP-4 inhibitor",
    patient: "Woman, 80 years, 50 kg", setting: "National referral hospital, Thimphu (JDWNRH)",
    vitals: { Temp: "36.9 °C", BP: "138/80", Glucose: "11 mmol/L", Eosinophils: "1.4 × 10⁹/L" }, start: 75, target: 135,
    decay: { grace: 130, every: 15, drop: 2, why: "Widespread blisters raise infection and fluid-loss risk." },
    objectives: [
      { t: "Distinguish pemphigoid from pemphigus and SJS", stages: [3, 4] },
      { t: "Biopsy correctly and find the trigger", stages: [5, 6] },
      { t: "Treat with the right steroid dose and steroid-sparing agent", stages: [7, 8] },
      { t: "Recognise pemphigus and its management", stages: [9, 10] }
    ],
    pitfalls: [
      { id: "eczema-label", t: "Calling pre-bullous pemphigoid 'eczema'." },
      { id: "blister-dif", t: "Biopsying only the blister for DIF." },
      { id: "gliptin-missed", t: "Missing a gliptin trigger." },
      { id: "oral-thrush", t: "Treating chronic mouth erosions as thrush or aphthae for months." }
    ],
    intro: "<p>An <b>80-year-old woman</b> with <b>dementia</b> and <b>type 2 diabetes on vildagliptin</b> has had <b>generalised itch for 4 months</b>, treated as eczema. Now she has <b>tense, fluid-filled blisters</b> on her thighs and abdomen. Her mouth is clear.</p>",
    stages: [
      { type: "history", q: "Take the history.", hint: "Each step takes about 1 minute.", items: [
        { t: "Itch before blisters", a: "<b>Severe itch with red urticarial patches for 4 months.</b>", k: "key", min: 1, why: "Itch often precedes pemphigoid blisters for months.", sec: "presentation" },
        { t: "Medicines", a: "<b>Vildagliptin started 8 months ago</b>; furosemide.", k: "key", min: 1, why: "Gliptins and diuretics can trigger pemphigoid.", sec: "overview" },
        { t: "New drug in the last 1–4 weeks, fever, mouth or eye soreness", a: "None.", k: "key", min: 1, why: "These would suggest SJS/TEN, an emergency.", sec: "ddx" },
        { t: "Neurological disease", a: "Dementia.", k: "ok", min: 1, why: "Neurological disease is associated with pemphigoid.", sec: "overview" }
      ] },
      { type: "exam", q: "Examine her.", hint: "Each step takes about 1 minute.", items: [
        { t: "Blisters", a: "<b>Tense, intact blisters on urticarial plaques on thighs, flexures and abdomen.</b>", k: "key", min: 1, why: "Tense blisters suggest a subepidermal split.", sec: "presentation" },
        { t: "Nikolsky sign and mouth", a: "<b>Nikolsky negative; mouth clear.</b>", k: "key", min: 1, why: "Negative Nikolsky and no mouth lesions favour pemphigoid.", sec: "overview" }
      ] },
      { type: "tests", q: "Order tests.", items: [
        { t: "Punch biopsy of an early blister (histology)", tier: 3, tat: 120, a: "<b>Subepidermal blister with eosinophils.</b>", k: "key", why: "Shows the level of the split.", sec: "invest" },
        { t: "Perilesional skin (~3 mm from edge) for direct immunofluorescence", tier: 3, tat: 120, a: "<b>Linear IgG and C3 at the basement membrane.</b>", k: "key", why: "DIF needs perilesional skin.", sec: "invest" },
        { t: "FBC, U&E, glucose", tier: 2, tat: 60, a: "Eosinophilia; glucose 11.", k: "ok", why: "Eosinophilia is common; glucose matters before steroids.", sec: "presentation" },
        { t: "DIF taken from the blister itself only", tier: 3, tat: 120, a: "Negative.", k: "harm", why: "Blister-only DIF gives false negatives.", sec: "pearls" }
      ] },
      { type: "choose", tag: "Diagnosis", q: "What is the diagnosis?", sec: "overview",
        teach: "Bullous pemphigoid: over 60, months of itch, urticarial plaques, then tense blisters on trunk/flexures; mouth rarely; Nikolsky negative; subepidermal split. Pemphigus: middle age, painful mouth erosions, flaccid blisters, Nikolsky positive.",
        options: [
          { t: "Bullous pemphigoid", ok: true, why: "Elderly, itch first, tense blisters, Nikolsky negative, mouth clear.", ref: "Merck 2026" },
          { t: "Eczema: stronger emollients", ok: false, harm: 20, pit: "eczema-label", why: "Refractory itch with tense blisters in the elderly is pemphigoid." },
          { t: "Pemphigus vulgaris", ok: false, harm: 10, why: "No mouth erosions and Nikolsky negative." },
          { t: "Bullous impetigo", ok: false, harm: 10, why: "No honey crusts; an elderly patient with months of itch." }
        ] },
      { type: "choose", tag: "SJS check", q: "Why ask about a new drug, fever and mucosal soreness?", sec: "ddx",
        teach: "Blisters with mucosal involvement after a new drug: think SJS/TEN first — acute, drug 1–4 weeks earlier, fever, target lesions, mucosa — emergency; stop the drug.",
        options: [
          { t: "To exclude SJS/TEN, an emergency", ok: true, why: "SJS/TEN needs the drug stopped and urgent care.", ref: "Merck 2026" },
          { t: "Not relevant to blisters", ok: false, harm: 15, why: "SJS/TEN must be excluded." },
          { t: "Only to choose an antibiotic", ok: false, harm: 10, why: "It is to exclude a drug emergency." },
          { t: "To diagnose pemphigus", ok: false, harm: 5, why: "Pemphigus is not drug-timed." }
        ] },
      { type: "choose", tag: "Biopsy site", q: "Where is skin taken for direct immunofluorescence?", sec: "invest",
        teach: "Punch biopsy of an early blister for histology and perilesional normal-looking skin (~3 mm from edge) for DIF. Biopsying only the blister for DIF gives false negatives. Samples may need sending out in the correct transport medium.",
        options: [
          { t: "Perilesional normal-looking skin about 3 mm from a blister", ok: true, why: "Immune deposits are best preserved there.", ref: "Merck 2026" },
          { t: "The centre of the blister", ok: false, harm: 15, pit: "blister-dif", why: "Blister-only DIF gives false negatives." },
          { t: "Any old crusted lesion", ok: false, harm: 10, why: "Old lesions are unreliable." },
          { t: "DIF is not needed", ok: false, harm: 10, why: "DIF confirms the diagnosis." }
        ] },
      { type: "choose", tag: "Trigger", q: "What about the vildagliptin?", sec: "manage",
        teach: "Review possible trigger drugs — gliptins (DPP-4 inhibitors), diuretics, penicillins, NSAIDs, ACE inhibitors. Missing a gliptin trigger means ongoing disease. Discuss alternative diabetes treatment.",
        options: [
          { t: "Review and replace the gliptin with another diabetes medicine", ok: true, why: "Gliptins are a recognised trigger.", ref: "Merck 2026" },
          { t: "Continue it: unrelated", ok: false, harm: 20, pit: "gliptin-missed", why: "It may sustain the disease." },
          { t: "Stop all diabetes treatment", ok: false, harm: 20, why: "Diabetes still needs control, especially on steroids." },
          { t: "Double the gliptin to improve glucose", ok: false, harm: 20, pit: "gliptin-missed", why: "This adds to the trigger." }
        ] },
      { type: "choose", tag: "Steroid dose", q: "Generalised disease, 50 kg. Oral prednisolone dose?", sec: "drugs",
        teach: "Generalised BP: prednisolone 0.5 mg/kg once daily, tapered over weeks to ≤0.1 mg/kg/day maintenance. 0.5 × 50 = 25 mg. Localised: clobetasol 0.05% cream. Steroid safety: bone protection, glucose and BP monitoring.",
        options: [
          { t: "25 mg once daily (0.5 mg/kg × 50 kg), tapered; monitor glucose", ok: true, why: "0.5 mg/kg × 50 kg = 25 mg once daily.", ref: "Merck 2026" },
          { t: "250 mg once daily", ok: false, harm: 30, why: "This is a tenfold overdose." },
          { t: "75 mg once daily (1.5 mg/kg)", ok: false, harm: 20, why: "That is the severe pemphigus dose, not pemphigoid." },
          { t: "2.5 mg once daily", ok: false, harm: 15, why: "This is a tenfold underdose." }
        ] },
      { type: "choose", tag: "Steroid-sparing", q: "Which steroid-sparing agent is preferred, and is on the NEML?", sec: "manage",
        teach: "Steroid-sparing, mild–moderate BP: doxycycline (preferred for tolerability), tetracycline/minocycline with nicotinamide, dapsone; dupilumab. BP flares when prednisolone is reduced below 10 mg: add doxycycline or methotrexate; slower taper.",
        options: [
          { t: "Doxycycline (NEML)", ok: true, why: "Doxycycline is preferred for tolerability and is available.", ref: "Merck 2026" },
          { t: "Rituximab first", ok: false, harm: 10, why: "Rituximab is a pemphigus drug and not on the NEML." },
          { t: "No steroid-sparing agent ever", ok: false, harm: 10, why: "Steroid-sparing reduces harm." },
          { t: "Stop steroids abruptly once blisters settle", ok: false, harm: 20, why: "Taper slowly to avoid flare." }
        ] },
      { type: "choose", tag: "Pemphigus", q: "A different patient, 45, has had painful mouth erosions for 3 months treated as thrush, now flaccid blisters; Nikolsky positive.", sec: "pearls",
        teach: "Treating chronic mouth ulcers as thrush/aphthae for months delays pemphigus diagnosis — biopsy persistent oral erosions. Pemphigus vulgaris: refer to dermatology; admit for all but minor disease; prednisolone 0.5–1.5 mg/kg ± azathioprine/mycophenolate (rituximab where available).",
        options: [
          { t: "Pemphigus vulgaris: biopsy + DIF, admit, prednisolone ± mycophenolate", ok: true, why: "Painful mouth erosions, flaccid blisters and positive Nikolsky fit pemphigus.", ref: "Merck 2026" },
          { t: "More antifungal gel", ok: false, harm: 20, pit: "oral-thrush", why: "This delays a fatal disease." },
          { t: "Bullous pemphigoid", ok: false, harm: 10, why: "Mouth involvement and positive Nikolsky point to pemphigus." },
          { t: "Viral ulcers: reassure", ok: false, harm: 20, why: "Pemphigus is fatal untreated." }
        ] },
      { type: "choose", tag: "Severe", q: "That pemphigus patient now has extensive erosions, fever and dehydration.", sec: "scenarios",
        teach: "Extensive erosions, dehydration, fever: admit; fluids/electrolytes; swab and treat infection; sepsis screen. Skin care as for partial-thickness burns. Untreated pemphigus is often fatal.",
        options: [
          { t: "Admit: fluids, electrolytes, sepsis screen, burns-type skin care", ok: true, why: "Extensive erosions cause fluid loss and sepsis.", ref: "Merck 2026" },
          { t: "Outpatient review next week", ok: false, harm: 25, why: "This is life-threatening." },
          { t: "Stop all steroids", ok: false, harm: 20, why: "Disease control is needed." },
          { t: "Topical cream only", ok: false, harm: 20, why: "Extensive disease needs systemic and supportive care." }
        ] }
    ],
    debrief: "<ul><li>Elderly + months of itch + tense blisters, Nikolsky negative, mouth clear = bullous pemphigoid (not eczema).</li><li>Exclude SJS/TEN (new drug, fever, mucosa). Biopsy a blister for histology and perilesional skin for DIF.</li><li>Review gliptins and diuretics as triggers.</li><li>Localised: clobetasol; generalised: prednisolone 0.5 mg/kg (50 kg = 25 mg), slow taper; doxycycline as steroid-sparing (NEML).</li><li>Pemphigus: painful mouth erosions, flaccid blisters, Nikolsky positive — biopsy persistent oral erosions; admit, prednisolone ± mycophenolate; extensive erosions = burns-type care and sepsis screen.</li></ul>"
  });

  /* ===================== 5. Cerebral palsy: act early, look wide, and spot what is not CP ===================== */
  add({
    id: "cp-preterm-9mo-not-sitting", chapter: "cerebral-palsy", chapterTitle: "Cerebral Palsy",
    title: "Not sitting at nine months", teaser: "A baby born at 28 weeks is 9 months corrected and not sitting; her legs are stiff and she already reaches only with her right hand. The family has been told to wait until she is two. The consultant starts therapy now, looks for the hidden problems that come with CP, and knows the warning signs that it is something else.", specialty: "Paediatric Neurology / Rehabilitation", hue: 160, level: 3, diff: 5, band: 6,
    badge: "Don't Wait for Two", diagnosis: "Spastic diplegic cerebral palsy after preterm birth (periventricular leukomalacia)",
    patient: "Girl, 9 months corrected age", setting: "National referral hospital, Thimphu (JDWNRH)",
    vitals: { Weight: "7.0 kg", HC: "normal", Pulse: "120", Temp: "36.8 °C" }, start: 75, target: 135,
    decay: { grace: 130, every: 15, drop: 2, why: "Each month without therapy loses a window for neuroplasticity." },
    objectives: [
      { t: "Recognise suspected CP and act early", stages: [3] },
      { t: "Investigate and screen for associated problems", stages: [4, 5] },
      { t: "Manage spasticity, feeding and hips safely", stages: [6, 7, 8] },
      { t: "Recognise red flags and counsel the family", stages: [9, 10] }
    ],
    pitfalls: [
      { id: "wait-two", t: "Waiting until 2 years to act." },
      { id: "regression-cp", t: "Calling regression 'CP'." },
      { id: "baclofen-stop", t: "Stopping baclofen abruptly." },
      { id: "aspiration-missed", t: "Missing aspiration." }
    ],
    intro: "<p>A girl born at <b>28 weeks</b> is now <b>9 months corrected age</b>. She <b>cannot sit</b>, her <b>legs are stiff and cross when lifted</b>, and she reaches only with her right hand. A health worker told the family to <b>wait until she is 2</b>.</p>",
    stages: [
      { type: "history", q: "Take the history.", hint: "Each step takes about 1 minute.", items: [
        { t: "Birth and neonatal course", a: "<b>28 weeks; ventilated; cranial ultrasound showed periventricular changes.</b>", k: "key", min: 1, why: "Preterm birth with periventricular leukomalacia is the typical cause of spastic diplegia.", sec: "overview" },
        { t: "Milestones", a: "<b>Not sitting at 9 months corrected; hand preference already.</b>", k: "key", min: 1, why: "Not sitting by 8 months and hand preference before 1 year are early clues.", sec: "presentation" },
        { t: "Feeding", a: "Slow feeds; occasional coughing with feeds.", k: "key", min: 1, why: "Swallowing problems cause aspiration.", sec: "manage" },
        { t: "Loss of skills, family neurological disease", a: "<b>No loss of skills</b>; no family history.", k: "key", min: 1, why: "Regression or family history would be red flags for another disorder.", sec: "ddx" }
      ] },
      { type: "exam", q: "Examine her.", hint: "Each step takes about 1 minute.", items: [
        { t: "Tone and reflexes", a: "<b>Increased leg tone rising with speed of movement; brisk reflexes; scissoring.</b>", k: "key", min: 1, why: "Spasticity in the legs more than arms is diplegia.", sec: "presentation" },
        { t: "Hips, eyes, hearing response", a: "Hips abduct to 40°; intermittent squint; turns to sound.", k: "ok", min: 1, why: "Hips, vision and hearing need monitoring.", sec: "presentation" }
      ] },
      { type: "tests", q: "Order tests.", items: [
        { t: "Brain MRI (when feasible, usually with sedation)", tier: 3, tat: 120, a: "<b>Periventricular leukomalacia.</b>", k: "key", why: "MRI is preferred and confirms the cause.", sec: "invest" },
        { t: "Hearing and vision screening", tier: 2, tat: 60, a: "Hearing normal; squint confirmed.", k: "key", why: "Screen all children with CP.", sec: "invest" },
        { t: "Metabolic and genetic panel for everyone", tier: 3, tat: 120, a: "—", k: "low", why: "Reserved for when history and MRI do not give a cause.", sec: "invest" }
      ] },
      { type: "choose", tag: "Act", q: "The family was told to wait until she is 2. What do you do?", sec: "pearls",
        teach: "Waiting until 2 years loses the window for neuroplasticity. Refer every child with suspected CP to a multidisciplinary child development team and start therapy as soon as CP is suspected. IMNCI: refer any child with motor delay.",
        options: [
          { t: "Refer to the child development team and start physiotherapy now", ok: true, why: "Early therapy uses the window for neuroplasticity.", ref: "NICE NG62" },
          { t: "Wait until 2 for a firm label", ok: false, harm: 25, pit: "wait-two", why: "Therapy should not wait for a label." },
          { t: "Review in 6 months", ok: false, harm: 20, pit: "wait-two", why: "A 6-month delay loses the window for early therapy." },
          { t: "Reassure: preterm babies catch up", ok: false, harm: 20, why: "Stiff legs and no sitting at 9 months need action." }
        ] },
      { type: "choose", tag: "Type", q: "What type of CP is this?", sec: "overview",
        teach: "Spastic (over 80%). Spastic diplegia: legs more than arms, toe walking, scissoring, often normal intelligence; typical cause preterm birth (periventricular leukomalacia). Hemiplegia: one side, early hand preference, neonatal stroke. Dyskinetic: writhing movements.",
        options: [
          { t: "Spastic diplegia from periventricular leukomalacia", ok: true, why: "Leg-predominant spasticity after preterm birth.", ref: "Merck 2025" },
          { t: "Dyskinetic CP", ok: false, harm: 10, why: "No writhing involuntary movements." },
          { t: "Ataxic CP", ok: false, harm: 10, why: "Tone is increased, not ataxic." },
          { t: "Muscular dystrophy", ok: false, harm: 15, why: "Reflexes are brisk, not reduced." }
        ] },
      { type: "choose", tag: "Associated", multi: true, q: "Which associated problems must be looked for? Select all that apply.", sec: "presentation",
        teach: "Associated problems: epilepsy (about half), learning disability, speech and swallowing problems, drooling, squint and visual loss, deafness, hip displacement, chronic pain, constipation.",
        options: [
          { t: "Epilepsy", ok: true, why: "About half have seizures.", ref: "Merck 2025" },
          { t: "Swallowing problems and aspiration", ok: true, why: "Aspiration pneumonia is the main cause of early death." },
          { t: "Vision, hearing and hip displacement", ok: true, why: "All are common and treatable." },
          { t: "Nothing else: CP affects only movement", ok: false, harm: 20, why: "Many associated problems need care." }
        ] },
      { type: "choose", tag: "Spasticity", q: "At 4 years she has generalised spasticity. Baclofen is started by the specialist. What must the family know?", sec: "drugs",
        teach: "Oral antispastic drugs (baclofen, diazepam) for generalised spasticity — specialist starts and titrates (under 12: specialist titration only). Never stop baclofen suddenly — withdrawal seizures and hallucinations. Botulinum toxin for focal spasticity (not on NEML).",
        options: [
          { t: "Never stop baclofen suddenly — withdrawal can cause seizures; keep a supply", ok: true, why: "Abrupt stopping causes withdrawal seizures and hallucinations.", ref: "Merck 2025" },
          { t: "Stop it whenever she seems drowsy", ok: false, harm: 20, pit: "baclofen-stop", why: "Abrupt stopping is dangerous; ask the specialist." },
          { t: "Give adult label doses from day one", ok: false, harm: 20, why: "Under 12, the specialist titrates." },
          { t: "Baclofen replaces physiotherapy", ok: false, harm: 15, why: "Physiotherapy remains first line." }
        ] },
      { type: "choose", tag: "Feeding", q: "A different child with quadriplegia coughs at every meal and has had three pneumonias.", sec: "scenarios",
        teach: "Coughing, choking, recurrent chest infection or long stressful meals: speech and language therapist mealtime assessment, specialist dysphagia team, thickened feeds; gastrostomy when oral feeding is unsafe; discuss goals with family. Aspiration pneumonia is the main cause of early death.",
        options: [
          { t: "Swallowing assessment, thickened feeds, consider gastrostomy; discuss goals with family", ok: true, why: "Aspiration is the main cause of early death.", ref: "NICE NG62" },
          { t: "Antibiotics each time only", ok: false, harm: 20, pit: "aspiration-missed", why: "The cause, aspiration, continues." },
          { t: "Feed faster to finish meals", ok: false, harm: 20, pit: "aspiration-missed", why: "Faster feeding worsens aspiration." },
          { t: "Asthma inhalers", ok: false, harm: 15, why: "The pneumonias are caused by aspiration, not asthma." }
        ] },
      { type: "choose", tag: "Hips", q: "A non-walking (GMFCS IV) 6-year-old cries when her nappy is changed.", sec: "pearls",
        teach: "Non-walking children (GMFCS IV–V) have the highest risk of hip dislocation, scoliosis, low bone density and pain. Ignoring hips in non-walkers leads to painful dislocation — examine hips; X-ray.",
        options: [
          { t: "Examine and X-ray the hips for displacement", ok: true, why: "Hip dislocation is common and painful in non-walkers.", ref: "NICE NG62" },
          { t: "Behavioural problem: ignore", ok: false, harm: 20, why: "Pain on nappy changes needs a cause, often the hips." },
          { t: "Increase sedation", ok: false, harm: 15, why: "Find the pain source first." },
          { t: "Paracetamol only, no examination", ok: false, harm: 15, why: "The hips must be examined and X-rayed for displacement." }
        ] },
      { type: "choose", tag: "Red flag", q: "A 4-year-old labelled 'CP' has started losing words and walking worse.", sec: "ddx",
        teach: "NICE red flags for another disorder: no known risk factor, family history of progressive neurological disorder, loss of skills, new focal signs, MRI not fitting CP. Calling regression 'CP' misses treatable or genetic disease — neurology and metabolic work-up.",
        options: [
          { t: "Not CP until proven otherwise: neurology, MRI, metabolic and genetic tests", ok: true, why: "CP is non-progressive; regression means another disease.", ref: "NICE NG62" },
          { t: "CP is getting worse: more physiotherapy", ok: false, harm: 25, pit: "regression-cp", why: "CP does not cause loss of skills." },
          { t: "Increase baclofen", ok: false, harm: 20, pit: "regression-cp", why: "Regression needs diagnosis." },
          { t: "Reassure", ok: false, harm: 25, pit: "regression-cp", why: "A treatable disease may be missed." }
        ] },
      { type: "choose", tag: "Walking", q: "At 2 years she sits but does not walk. Parents ask if she will walk.", sec: "scenarios",
        teach: "NICE prognosis at 2 years: sits → likely to walk unaided by 6; rolls only → possible; neither → unlikely.",
        options: [
          { t: "Sitting at 2 makes walking unaided likely by about 6, though not certain", ok: true, why: "This is the NICE prognosis for a child who sits at 2.", ref: "NICE NG62" },
          { t: "She will never walk", ok: false, harm: 15, why: "Sitting at 2 predicts likely walking." },
          { t: "She will walk normally by 3", ok: false, harm: 10, why: "Walking normally by 3 is false reassurance for this child." },
          { t: "Prognosis cannot be discussed", ok: false, harm: 10, why: "Families value an honest estimate." }
        ] }
    ],
    debrief: "<ul><li>Not sitting by 8 months, hand preference before 1, stiff scissoring legs after preterm birth = suspected CP. Refer and start therapy now — don't wait for 2.</li><li>MRI when feasible; screen hearing and vision; look for epilepsy, swallowing, drooling, hips, pain.</li><li>PT/OT with a home programme; specialist-titrated baclofen — never stop suddenly.</li><li>Coughing with feeds and pneumonias → swallowing assessment, thickened feeds, gastrostomy, goals discussion. Non-walkers: check hips.</li><li>Loss of skills = not CP: neurology and metabolic work-up. Sits at 2 → likely walks by 6.</li></ul>"
  });
})();
