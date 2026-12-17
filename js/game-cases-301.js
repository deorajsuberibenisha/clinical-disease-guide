/* Clinical Quest cases, set 301 (17 Dec 2026): CONSULTANT band 6, set 301 (session 37d0f154): breast cancer in a breastfeeding woman, hypersensitivity pneumonitis vs IPF, young colorectal cancer with Lynch features, metastatic pancreatic cancer, cancer-associated dermatomyositis.
   Every finding, threshold and dose below is taken from the named chapter (js/pages/<chapter>.js) and its sources.
   Points a chapter marks NOT VERIFIED are left out. Patient names are left out. */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;
  const IMG = {

  };

  /* ===================== 1. Breast cancer: the lump that was 'a blocked duct' ===================== */
  add({
    id: "breast-lump-breastfeeding-34", chapter: "breast-cancer-adult", chapterTitle: "Breast Cancer — Adults",
    title: "Four months of 'a blocked duct'", teaser: "A 34-year-old breastfeeding mother was told her lump was a blocked duct. Four months later it is still there. As consultant you must get the diagnosis right without over-investigating, plan around what Bhutan can and cannot provide, and keep her fertile and on treatment for years.", specialty: "Surgical Oncology", hue: 330, level: 3, diff: 5, band: 6,
    badge: "Triple Assessment First", diagnosis: "Early breast cancer (T2 N0, stage 2A), ER/PR-positive, HER2-negative, in a young breastfeeding woman",
    patient: "Woman, 34 years, breastfeeding a 9-month-old", setting: "National referral hospital, Thimphu (JDWNRH) breast clinic",
    vitals: { Pulse: "80", BP: "112/72", Temp: "36.8 °C", Lump: "2.8 cm" }, start: 75, target: 137,
    decay: { grace: 132, every: 15, drop: 2, why: "Every month of delay lets the cancer spread to the nodes." },
    objectives: [
      { t: "Make the diagnosis by triple assessment, in the right order", stages: [3, 4] },
      { t: "Stage only as far as the evidence needs and plan surgery with her", stages: [5, 6, 7] },
      { t: "Plan adjuvant and long-term treatment around Bhutan's supply", stages: [8, 9, 10, 11] },
      { t: "Adapt the plan for metastatic and frail patients", stages: [12, 13] }
    ],
    pitfalls: [
      { id: "excise-first", t: "Excising a lump to 'see what it is' before triple assessment." },
      { id: "over-stage", t: "Full staging scans for early (stage 1–2A) disease." },
      { id: "dismiss-young", t: "Reassuring a young or breastfeeding woman without imaging and biopsy." },
      { id: "stop-tamoxifen", t: "Stopping or never starting endocrine therapy because of supply or side effects." },
      { id: "routine-scans", t: "Routine blood tests and scans in follow-up." }
    ],
    intro: "<p>A <b>34-year-old woman</b> who is <b>breastfeeding</b> has had a <b>painless lump in the left breast for 4 months</b>. A clinic called it a blocked duct. It has not gone. Her aunt had breast cancer at 45.</p>",
    stages: [
      { type: "history", q: "Take a focused history.", hint: "Each step takes about 1 minute.", items: [
        { t: "The lump", a: "Painless, <b>4 months</b>, not changing with feeds; no fever.", k: "key", min: 1, why: "A lump that does not settle during breastfeeding needs ultrasound and biopsy.", sec: "populations" },
        { t: "Family history", a: "<b>Aunt (mother's sister) breast cancer at 45</b>; no ovarian cancer known.", k: "key", min: 1, why: "Family history of breast, uterine or ovarian cancer and BRCA mutations are risk factors.", sec: "overview" },
        { t: "Plans for children", a: "<b>Wants another child.</b>", k: "key", min: 1, why: "Women under 40 need fertility counselling before chemotherapy.", sec: "populations" },
        { t: "Bone pain, breathlessness, jaundice, headache", a: "None.", k: "key", min: 1, why: "These are signs of distant spread that change staging.", sec: "patho" }
      ] },
      { type: "exam", q: "Examine her.", hint: "Each step takes about 1 minute.", items: [
        { t: "Both breasts", a: "<b>2.8 cm hard irregular lump</b>, upper outer left breast; slight skin puckering; not fixed to chest wall.", k: "key", min: 1, why: "Size, fixity and skin changes are recorded for staging.", sec: "presentation" },
        { t: "Both axillae and supraclavicular fossae", a: "<b>No palpable nodes.</b>", k: "key", min: 1, why: "Node status decides axillary surgery and stage.", sec: "presentation" },
        { t: "Liver, chest, spine", a: "Normal.", k: "ok", min: 1, why: "Looks for distant spread.", sec: "presentation" }
      ] },
      { type: "tests", q: "Order tests.", items: [
        { t: "Bilateral mammography with ultrasound of breast and axilla", tier: 3, tat: 60, a: "<b>BI-RADS 5</b> left mass 2.8 cm; axillary nodes normal on ultrasound; right breast normal.", k: "key", why: "At 30 and over, mammography with ultrasound comes before any biopsy.", sec: "invest" },
        { t: "Image-guided core needle biopsy with ER, PR, HER2, Ki-67", tier: 3, tat: 120, a: "<b>Invasive ductal carcinoma, grade 2; ER and PR positive; HER2 negative.</b>", k: "key", why: "Core biopsy gives type, grade and receptors, which decide drug treatment.", sec: "invest" },
        { t: "Blood count, liver and renal function", tier: 2, tat: 60, a: "Normal.", k: "key", why: "Baseline before treatment.", sec: "invest" },
        { t: "CT chest–abdomen and bone scan", tier: 3, tat: 120, a: "The team asks why: her stage is 2A.", k: "low", why: "Metastatic work-up is not needed up to stage 2A.", sec: "pearls" },
        { t: "Excision biopsy of the lump", tier: 3, tat: 120, a: "The surgeon refuses: triple assessment first.", k: "harm", why: "Excising for diagnosis spoils staging, receptor testing and conservation.", sec: "pearls" }
      ] },
      { type: "choose", tag: "Order", q: "A junior asks why you did not simply excise the lump on day 1.", sec: "pearls",
        teach: "Triple assessment: clinical examination + imaging (ultrasound under 30; mammography ± ultrasound at 30 and over) + core needle biopsy with ER, PR, HER2 — in that order. Never excise a lump for diagnosis or biopsy before imaging.",
        options: [
          { t: "Excision spoils staging, receptors and conservation; image first, then core biopsy", ok: true, why: "Triple assessment keeps every treatment option open.", ref: "ICMR STW 2020" },
          { t: "Excision would have been fine and faster", ok: false, harm: 20, pit: "excise-first", why: "Excision before triple assessment spoils staging and receptor testing." },
          { t: "Core biopsy first, then imaging", ok: false, harm: 15, why: "A biopsy haematoma obscures the scan; image first." },
          { t: "She is breastfeeding, so it was right to wait 4 months", ok: false, harm: 20, pit: "dismiss-young", why: "A lump that does not settle needs ultrasound and biopsy, not reassurance." }
        ] },
      { type: "choose", tag: "Diagnosis", q: "What is her diagnosis?", sec: "staging",
        teach: "2.8 cm tumour (T2), no nodes clinically or on ultrasound (N0), no symptoms of spread = early breast cancer, stage 2A, hormone receptor-positive, HER2-negative.",
        options: [
          { t: "Early breast cancer, T2 N0 (stage 2A), ER/PR-positive, HER2-negative", ok: true, why: "Size, node status and receptors define the stage and the drug plan.", ref: "ICMR STW 2020" },
          { t: "Locally advanced breast cancer", ok: false, harm: 15, why: "Locally advanced means T3–4 or N2–3; hers is T2 N0." },
          { t: "Mastitis needing antibiotics", ok: false, harm: 25, pit: "dismiss-young", why: "The biopsy shows invasive carcinoma." },
          { t: "Triple-negative cancer", ok: false, harm: 10, why: "Her tumour is ER/PR-positive." }
        ] },
      { type: "choose", tag: "Staging scans", q: "Her husband asks for a CT and bone scan 'to be safe'.", sec: "invest",
        teach: "Stage up to 2A: no metastatic work-up. Scans from stage 2B upwards. Full staging for early cancer adds cost, delay and false positives.",
        options: [
          { t: "Not needed at stage 2A: explain that scans add delay and false alarms without benefit", ok: true, why: "Metastatic work-up starts at stage 2B.", ref: "ICMR STW 2020" },
          { t: "CT and bone scan now", ok: false, harm: 15, pit: "over-stage", why: "Full staging for early disease adds cost, delay and false positives." },
          { t: "PET-CT abroad before any surgery", ok: false, harm: 20, pit: "over-stage", why: "It delays curative surgery with no benefit at this stage." },
          { t: "Tumour markers every month instead", ok: false, harm: 10, why: "Markers are not part of staging or follow-up for early disease." }
        ] },
      { type: "choose", tag: "Surgery", q: "She wants to keep her breast. Radiotherapy means referral to India.", sec: "manage",
        teach: "Breast-conserving surgery needs radiotherapy afterwards and follow-up; it is not suitable if radiotherapy cannot be completed. Otherwise modified radical mastectomy. Large tumour in a small breast: neoadjuvant chemotherapy can allow conservation. Decide in the MDT with her.",
        options: [
          { t: "Breast conservation only if she can complete radiotherapy and follow-up; otherwise mastectomy — decided with her in the MDT", ok: true, why: "Conservation without radiotherapy is unsafe; the choice is shared.", ref: "ICMR 2016" },
          { t: "Wide local excision without radiotherapy", ok: false, harm: 25, why: "Radiotherapy is given after every breast-conserving operation." },
          { t: "Mastectomy without discussing conservation", ok: false, harm: 10, why: "She is eligible for conservation if radiotherapy is possible; she should choose." },
          { t: "Delay surgery until she stops breastfeeding", ok: false, harm: 20, why: "Curative treatment should not wait." }
        ] },
      { type: "choose", tag: "Axilla", q: "Her axilla is clinically and sonographically negative. What axillary surgery?", sec: "manage",
        teach: "Clinically node-negative: sentinel node biopsy or low axillary sampling; axillary dissection only if nodes are positive (dissection causes more lymphoedema).",
        options: [
          { t: "Sentinel node biopsy (or low axillary sampling); dissection only if positive", ok: true, why: "This stages the axilla with less lymphoedema.", ref: "ICMR STW 2020" },
          { t: "Full axillary dissection for everyone", ok: false, harm: 15, why: "Dissection is for positive nodes; it adds lymphoedema and stiffness." },
          { t: "No axillary assessment", ok: false, harm: 20, why: "Node status decides adjuvant treatment." },
          { t: "Axillary radiotherapy instead of any surgery", ok: false, harm: 10, why: "The axilla is staged surgically first." }
        ] },
      { type: "choose", tag: "Fertility", q: "Chemotherapy is planned (tumour over 1 cm). She wants another child.", sec: "populations",
        teach: "Young women (under 40): more aggressive tumours; fertility counselling before chemotherapy. Chemotherapy for tumours over 1 cm or node-positive, chosen by receptors and Ki-67.",
        options: [
          { t: "Fertility counselling before chemotherapy starts", ok: true, why: "Chemotherapy can cause early menopause; options are discussed first.", ref: "ICMR STW 2020" },
          { t: "Skip chemotherapy so she can conceive", ok: false, harm: 20, why: "Chemotherapy is indicated; fertility is discussed, not traded for cure." },
          { t: "Advise pregnancy as soon as possible during treatment", ok: false, harm: 25, why: "Pregnancy is planned with the oncology team, not during chemotherapy." },
          { t: "Fertility is not relevant to cancer care", ok: false, harm: 10, why: "It matters to her and is part of care." }
        ] },
      { type: "choose", tag: "Endocrine", q: "After chemotherapy she needs endocrine therapy. The pharmacy says tamoxifen is not on the NEML.", sec: "scenarios",
        teach: "ER/PR-positive premenopausal: tamoxifen for at least 5 years (up to 10 if high risk). NEML 2025 lists no tamoxifen or aromatase inhibitor — never leave a hormone-positive patient untreated; arrange supply through the oncology unit.",
        options: [
          { t: "Arrange tamoxifen supply through the oncology unit for at least 5 years", ok: true, why: "Endocrine therapy is essential; supply gaps are solved, not accepted.", ref: "ICMR STW 2020" },
          { t: "Skip endocrine therapy because it is not on the NEML", ok: false, harm: 30, pit: "stop-tamoxifen", why: "Leaving a hormone-positive patient untreated raises recurrence." },
          { t: "Letrozole alone now (she is premenopausal)", ok: false, harm: 15, why: "Aromatase inhibitors alone are for postmenopausal women; tamoxifen is used before menopause." },
          { t: "Tamoxifen for 6 months only", ok: false, harm: 20, pit: "stop-tamoxifen", why: "Endocrine therapy runs for at least 5 years." }
        ] },
      { type: "choose", tag: "Adherence", q: "At 18 months she wants to stop tamoxifen because of hot flushes.", sec: "followup",
        teach: "Stopping tamoxifen after 1–2 years increases recurrence. Support adherence for 5–10 years; manage menopausal symptoms.",
        options: [
          { t: "Explain the recurrence benefit, manage the flushes, and support her to continue to at least 5 years", ok: true, why: "Adherence for at least 5 years prevents recurrence.", ref: "ICMR STW 2020" },
          { t: "Stop it: 18 months is enough", ok: false, harm: 25, pit: "stop-tamoxifen", why: "Stopping early raises recurrence." },
          { t: "Switch to HRT for the flushes", ok: false, harm: 25, why: "HRT is itself a breast cancer risk factor; the flushes are managed while tamoxifen continues." },
          { t: "Double the tamoxifen dose", ok: false, harm: 20, why: "Dose changes do not treat flushes." }
        ] },
      { type: "choose", tag: "Follow-up", q: "What does her follow-up look like?", sec: "followup",
        teach: "Every 6 months for 5 years, then yearly to 10 years, then every 2 years; history and examination; mammogram every 12–24 months. No routine blood tests or scans — they do not improve survival or quality of life.",
        options: [
          { t: "Clinic every 6 months for 5 years with examination and mammography every 12–24 months; no routine bloods or scans", ok: true, why: "Routine scans and bloods do not improve survival.", ref: "ICMR 2016" },
          { t: "CT, bone scan and tumour markers every 6 months", ok: false, harm: 15, pit: "routine-scans", why: "Routine scans add cost and false positives without benefit." },
          { t: "Discharge after surgery", ok: false, harm: 20, why: "Follow-up continues for years." },
          { t: "Mammogram only if she finds a new lump", ok: false, harm: 15, why: "Mammography is scheduled every 12–24 months." }
        ] },
      { type: "choose", tag: "Metastatic", q: "A different patient: 60 years, ER-positive cancer with painful spine metastases, no liver or lung disease.", sec: "manage",
        teach: "Metastatic disease: aim for quality and length of life. Hormone-positive with bone or soft-tissue disease: hormone therapy first; chemotherapy for visceral crisis or hormone-negative disease. Radiotherapy is the best treatment for bone pain; zoledronic acid every 4–12 weeks.",
        options: [
          { t: "Hormone therapy first, radiotherapy for the bone pain, and a bone-modifying agent", ok: true, why: "Bone-only hormone-positive disease is treated with hormones; radiotherapy relieves pain.", ref: "ICMR STW 2020" },
          { t: "Intensive combination chemotherapy first", ok: false, harm: 15, why: "Chemotherapy first is for visceral crisis or hormone-negative disease." },
          { t: "Mastectomy to cure her", ok: false, harm: 20, why: "Surgery does not cure metastatic disease." },
          { t: "Opioids only; no cancer treatment", ok: false, harm: 15, why: "Hormone therapy and radiotherapy can control disease and pain." }
        ] },
      { type: "choose", tag: "Frail", q: "A different patient: 84 years, frail, with a small ER-positive cancer.", sec: "populations",
        teach: "Older or frail women: hormone therapy alone may be reasonable for hormone-positive disease; radiotherapy may be omitted after conservation in selected low-risk older women.",
        options: [
          { t: "Hormone therapy alone may be reasonable, decided with her", ok: true, why: "It controls hormone-positive disease without surgical risk.", ref: "ICMR 2016" },
          { t: "Mastectomy and full chemotherapy regardless of frailty", ok: false, harm: 20, why: "Treatment is matched to fitness and goals." },
          { t: "No treatment because of age", ok: false, harm: 15, why: "Age alone does not rule out effective, low-burden treatment." },
          { t: "Staging PET-CT first", ok: false, harm: 10, pit: "over-stage", why: "It does not change a hormone-only plan in early disease." }
        ] }
    ],
    debrief: "<ul><li>Triple assessment in order: examination → imaging (mammography + ultrasound at 30+) → core biopsy with ER/PR/HER2. Never excise for diagnosis.</li><li>A lump during breastfeeding that does not settle needs imaging and biopsy.</li><li>No metastatic work-up up to stage 2A.</li><li>Conservation only with radiotherapy and follow-up; sentinel node biopsy for N0.</li><li>Fertility counselling before chemotherapy in women under 40.</li><li>Tamoxifen ≥5 years before menopause — not on NEML, so arrange supply; support adherence.</li><li>Follow-up: clinical + mammography; no routine scans. Metastatic ER+ bone: hormones + radiotherapy.</li></ul>"
  });

  /* ===================== 2. ILD: hay, steroids and the IPF trap ===================== */
  add({
    id: "ild-hay-farmer-bumthang", chapter: "ild-adult", chapterTitle: "Interstitial Lung Disease — Adults",
    title: "Breathless after stacking hay", teaser: "A 58-year-old farmer has been treated three times for 'bronchitis'. Her crackles sound like Velcro. The same steroid that could rescue her would harm the next patient with a different scan. The cause decides everything.", specialty: "Respiratory Medicine", hue: 150, level: 3, diff: 5, band: 6,
    badge: "Cause Before Steroid", diagnosis: "Hypersensitivity pneumonitis from mouldy hay (farmer's lung), with a contrasting IPF patient",
    patient: "Woman, 58 years, farmer", setting: "National referral hospital, Thimphu (JDWNRH), referred from Bumthang (2,600 m)",
    vitals: { RR: "22", SpO2: "92% rest, 85% walking", Pulse: "96", Temp: "36.9 °C" }, start: 70, target: 140,
    decay: { grace: 135, every: 12, drop: 2, why: "Continued exposure and hypoxia keep scarring her lungs." },
    objectives: [
      { t: "Find the cause before choosing treatment", stages: [3, 4] },
      { t: "Treat hypersensitivity pneumonitis: avoidance, steroids, oxygen", stages: [5, 6, 7] },
      { t: "Treat IPF without harmful drugs and plan its end stage", stages: [8, 9, 10] },
      { t: "Recognise drug and CTD causes and core care for all ILD", stages: [11, 12] }
    ],
    pitfalls: [
      { id: "abx-bronchitis", t: "Repeated antibiotics for 'bronchitis' with Velcro crackles." },
      { id: "steroid-ipf", t: "Prednisolone to modify IPF." },
      { id: "no-exposure", t: "Missing the exposure history." },
      { id: "tb-skip", t: "Not excluding TB, a common mimic." },
      { id: "ventilate-ipf", t: "Routine mechanical ventilation for end-stage IPF." }
    ],
    intro: "<p>A <b>58-year-old farmer from Bumthang</b> has had <b>8 months of breathlessness and dry cough</b>. She has had <b>three courses of antibiotics</b> for 'bronchitis'. Her doctor heard crackles 'like Velcro' and referred her.</p>",
    stages: [
      { type: "history", q: "Take the history.", hint: "Each step takes about 1 minute.", items: [
        { t: "Exposures at home and work", a: "<b>Stacks and feeds hay all winter</b>; some is mouldy. Breathlessness and fever come <b>hours after</b> handling it; better when she visited her daughter in Thimphu.", k: "key", min: 1, why: "Symptoms hours after exposure that ease away from it suggest hypersensitivity pneumonitis.", sec: "presentation" },
        { t: "Birds, smoke, dust", a: "No birds. Wood-stove kitchen. No quarry work.", k: "key", min: 1, why: "Birds, biomass smoke and stone dust are other exposures in Bhutan.", sec: "glance" },
        { t: "Medicines", a: "No methotrexate, amiodarone, nitrofurantoin or chemotherapy.", k: "key", min: 1, why: "Drugs are a treatable cause of ILD.", sec: "overview" },
        { t: "Joints, skin, muscles, dry eyes", a: "None.", k: "key", min: 1, why: "Connective tissue disease causes ILD and needs rheumatology.", sec: "presentation" },
        { t: "Night sweats, TB contact", a: "No night sweats; no contact.", k: "ok", min: 1, why: "TB is a common mimic in Bhutan.", sec: "ddx" }
      ] },
      { type: "exam", q: "Examine her.", hint: "Each step takes about 1 minute.", items: [
        { t: "Chest", a: "<b>Fine bibasal inspiratory crackles.</b>", k: "key", min: 1, why: "Velcro crackles suggest ILD, not bronchitis.", sec: "presentation" },
        { t: "Hands", a: "No clubbing.", k: "key", min: 1, why: "Clubbing occurs in about half with IPF.", sec: "presentation" },
        { t: "SpO2 at rest and walking", a: "<b>92% at rest; 85% after walking.</b>", k: "key", min: 1, why: "Exertional desaturation guides oxygen assessment.", sec: "invest" },
        { t: "Heart failure signs", a: "No raised JVP, no oedema.", k: "ok", min: 1, why: "Heart failure mimics ILD.", sec: "ddx" }
      ] },
      { type: "tests", q: "Order tests.", items: [
        { t: "Chest X-ray", tier: 2, tat: 30, a: "Bilateral reticular and hazy opacities.", k: "key", why: "Reticular opacities support ILD.", sec: "invest" },
        { t: "Sputum AFB and GeneXpert", tier: 2, tat: 120, a: "<b>Negative.</b>", k: "key", why: "TB is excluded before immunosuppression.", sec: "ddx" },
        { t: "Spirometry and gas transfer", tier: 3, tat: 60, a: "<b>Restrictive pattern; low DLCO.</b>", k: "key", why: "Restriction with low gas transfer fits ILD.", sec: "invest" },
        { t: "HRCT thorax", tier: 3, tat: 120, a: "<b>Ground-glass, centrilobular nodules and mosaic attenuation</b>; little honeycombing.", k: "key", why: "Ground-glass, nodules and mosaic attenuation suggest HP rather than UIP.", sec: "invest" },
        { t: "CTD serology", tier: 3, tat: 120, a: "Negative.", k: "key", why: "Bloods exclude alternatives.", sec: "invest" },
        { t: "Lung biopsy straight away", tier: 3, tat: 120, a: "The MDT declines: the pattern and exposure are already confident.", k: "low", why: "Lavage or biopsy only if a confident diagnosis cannot be made.", sec: "invest" }
      ] },
      { type: "choose", tag: "Cause", q: "What is the diagnosis?", sec: "conflicts",
        teach: "The cause matters: a steroid course that helps hypersensitivity pneumonitis is harmful as IPF therapy. Exposure history + HRCT (ground-glass, nodules, mosaic) = HP; subpleural reticulation with honeycombing and no cause = probable IPF.",
        options: [
          { t: "Hypersensitivity pneumonitis from mouldy hay (farmer's lung)", ok: true, why: "Exposure-linked symptoms and the HRCT pattern fit HP.", ref: "Merck 2025" },
          { t: "Idiopathic pulmonary fibrosis", ok: false, harm: 20, why: "There is a clear exposure and the HRCT is not a UIP pattern." },
          { t: "Chronic bronchitis: another antibiotic", ok: false, harm: 20, pit: "abx-bronchitis", why: "Velcro crackles and restriction mean ILD, not bronchitis." },
          { t: "Post-TB fibrosis: start TB treatment", ok: false, harm: 20, pit: "tb-skip", why: "GeneXpert is negative and the pattern is HP." }
        ] },
      { type: "choose", tag: "Why not earlier", q: "The referring doctor asks what was missed.", sec: "pearls",
        teach: "Repeated antibiotics for 'bronchitis' with crackles delays ILD diagnosis. Think ILD with Velcro crackles or clubbing, and always ask about birds, hay, moulds and dust.",
        options: [
          { t: "Velcro crackles and an exposure history should have prompted ILD tests, not more antibiotics", ok: true, why: "Recognising ILD early stops ongoing exposure.", ref: "NICE CG163" },
          { t: "Nothing: antibiotics were right each time", ok: false, harm: 15, pit: "abx-bronchitis", why: "Three courses delayed the diagnosis." },
          { t: "An earlier lung biopsy", ok: false, harm: 10, why: "History and HRCT were enough; biopsy is for uncertainty." },
          { t: "A trial of steroids from the start", ok: false, harm: 15, why: "Steroids before knowing the cause can harm IPF patients." }
        ] },
      { type: "choose", tag: "Key treatment", q: "What is the single most important long-term treatment?", sec: "manage",
        teach: "Antigen identification and avoidance is the key long-term treatment of hypersensitivity pneumonitis. In a farming family this means someone else handles the mouldy hay.",
        options: [
          { t: "Stop her handling mouldy hay — the family takes over the fodder", ok: true, why: "Antigen avoidance is the key long-term treatment.", ref: "Merck 2025" },
          { t: "Long-term steroids while she keeps stacking hay", ok: false, harm: 25, pit: "no-exposure", why: "Ongoing exposure keeps the disease active." },
          { t: "An antifibrotic first", ok: false, harm: 15, why: "Antifibrotics are for progressive fibrosis; avoidance comes first." },
          { t: "Antibiotics each winter", ok: false, harm: 15, why: "This is an immune reaction, not infection." }
        ] },
      { type: "choose", tag: "Steroids", q: "Her disease is subacute with ground-glass. TB is excluded. What about steroids?", sec: "manage",
        teach: "Hypersensitivity pneumonitis, acute/subacute: high-dose prednisone for 1–2 weeks, then taper over weeks; chronic: low-dose maintenance and steroid-sparing agents (specialist); nintedanib if progressive fibrosis.",
        options: [
          { t: "High-dose prednisolone for 1–2 weeks, then taper over weeks, with exposure removed", ok: true, why: "Steroids help subacute HP once TB is excluded.", ref: "Merck 2025" },
          { t: "No steroids ever in any ILD", ok: false, harm: 15, why: "Steroids help HP; they are avoided only to modify IPF." },
          { t: "High-dose steroids for a year without a taper plan", ok: false, harm: 15, why: "Treatment is a short high-dose course then a taper." },
          { t: "Steroids before excluding TB", ok: false, harm: 20, pit: "tb-skip", why: "TB is excluded first in Bhutan." }
        ] },
      { type: "choose", tag: "Oxygen", q: "She lives at 2,600 m and falls to 85% when walking.", sec: "manage",
        teach: "Assess for ambulatory and long-term oxygen; pulmonary rehabilitation at diagnosis and every 6–12 months. Hypoxia is worse at altitude.",
        options: [
          { t: "Oxygen assessment (ambulatory and long-term), pulmonary rehabilitation, plan for altitude", ok: true, why: "Hypoxia is worse at altitude and limits recovery.", ref: "NICE CG163" },
          { t: "No oxygen: resting SpO2 is above 90%", ok: false, harm: 15, why: "She desaturates on walking and lives at altitude." },
          { t: "Bed rest until better", ok: false, harm: 15, why: "Rehabilitation, not bed rest, helps." },
          { t: "Send her home to Bumthang the same day", ok: false, harm: 15, why: "Oxygen needs and exposure plans come first." }
        ] },
      { type: "choose", tag: "IPF", q: "A different patient: 66-year-old ex-smoker, clubbing, HRCT honeycombing with subpleural reticulation, no exposure, no CTD.", sec: "manage",
        teach: "Probable IPF: MDT, rehabilitation, oxygen, antifibrotic discussion (nintedanib or pirfenidone by FVC; specialist; not on NEML). Do NOT use prednisolone, azathioprine, warfarin, sildenafil and others to modify IPF.",
        options: [
          { t: "MDT, rehab, oxygen, antifibrotic discussion — no prednisolone", ok: true, why: "Steroids do not help and can harm IPF.", ref: "NICE CG163" },
          { t: "Prednisolone and azathioprine", ok: false, harm: 30, pit: "steroid-ipf", why: "NICE advises against them in IPF." },
          { t: "Warfarin to slow fibrosis", ok: false, harm: 25, why: "Warfarin is not used to modify IPF." },
          { t: "Antibiotics and review in 6 months", ok: false, harm: 15, pit: "abx-bronchitis", why: "This is IPF, not infection." }
        ] },
      { type: "choose", tag: "Sudden worse", q: "The IPF patient suddenly worsens over a week.", sec: "scenarios",
        teach: "Sudden worsening in IPF: look for infection, PE, pneumothorax and heart failure; acute exacerbation carries high mortality.",
        options: [
          { t: "Look for infection, PE, pneumothorax and heart failure before calling it an exacerbation", ok: true, why: "Treatable causes are excluded first.", ref: "Merck 2025" },
          { t: "Assume progression and do nothing", ok: false, harm: 20, why: "Infection, PE or pneumothorax may be treatable." },
          { t: "Start long-term prednisolone", ok: false, harm: 20, pit: "steroid-ipf", why: "Steroids are not used to modify IPF." },
          { t: "Increase the antifibrotic dose", ok: false, harm: 10, why: "The cause of the change must be found." }
        ] },
      { type: "choose", tag: "End stage", q: "Years later he is breathless at rest with end-stage IPF.", sec: "manage",
        teach: "End-stage IPF: oxygen, opioids and/or benzodiazepines for breathlessness, palliative care; discuss ventilation outcomes early; do not routinely offer mechanical ventilation or NIV for life-threatening respiratory failure.",
        options: [
          { t: "Oxygen, opioids for breathlessness and palliative care; no routine ventilation", ok: true, why: "Ventilation rarely helps end-stage IPF; comfort is the aim.", ref: "NICE CG163" },
          { t: "Intubate and ventilate if he deteriorates", ok: false, harm: 20, pit: "ventilate-ipf", why: "Routine ventilation is not offered in end-stage IPF." },
          { t: "Withhold opioids for fear of respiratory depression", ok: false, harm: 20, why: "Opioids are recommended for breathlessness at rest." },
          { t: "High-dose steroids as a last try", ok: false, harm: 20, pit: "steroid-ipf", why: "Steroids do not modify IPF." }
        ] },
      { type: "choose", tag: "Drug or CTD", q: "A different patient with rheumatoid arthritis on methotrexate is newly breathless with crackles.", sec: "populations",
        teach: "Drugs such as methotrexate, amiodarone and nitrofurantoin cause ILD; rheumatoid arthritis itself causes CTD-ILD. Screen for ILD when breathless; remove a causative drug; co-manage with rheumatology.",
        options: [
          { t: "Investigate for ILD (drug or RA-related) and review methotrexate with rheumatology", ok: true, why: "Both the drug and the disease can cause ILD.", ref: "Merck 2025" },
          { t: "Increase methotrexate for the RA", ok: false, harm: 20, why: "Methotrexate may be the cause." },
          { t: "Antibiotics only", ok: false, harm: 15, pit: "abx-bronchitis", why: "Crackles and breathlessness need ILD work-up." },
          { t: "Ignore: RA patients are often breathless", ok: false, harm: 15, why: "RA patients are screened for ILD when breathless." }
        ] },
      { type: "choose", tag: "All ILD", multi: true, q: "What applies to every patient with ILD? Select all that apply.", sec: "manage",
        teach: "All ILD: stop smoking; remove exposures and causative drugs; pulmonary rehabilitation; oxygen assessment; treat comorbidities (reflux, pulmonary hypertension, depression); vaccinations; plan early, including palliative care.",
        options: [
          { t: "Stop smoking and remove exposures or causative drugs", ok: true, why: "Removing the cause is first-line.", ref: "NICE CG163" },
          { t: "Pulmonary rehabilitation and oxygen assessment", ok: true, why: "They improve function and safety." },
          { t: "Treat reflux and other comorbidities", ok: true, why: "Comorbidities worsen symptoms." },
          { t: "Routine N-acetylcysteine for everyone", ok: false, harm: 5, why: "Its benefit is uncertain." }
        ] }
    ],
    debrief: "<ul><li>Velcro crackles + months of breathlessness = think ILD, not bronchitis.</li><li>The cause decides treatment: ask about hay, moulds, birds, dust, biomass smoke, drugs and CTD; exclude TB.</li><li>HP: antigen avoidance first; high-dose steroid 1–2 weeks then taper for subacute disease.</li><li>IPF: MDT, rehab, oxygen, antifibrotics (not on NEML) — never prednisolone or azathioprine.</li><li>Sudden worsening: infection, PE, pneumothorax, heart failure.</li><li>End-stage IPF: oxygen, opioids, palliative care; no routine ventilation.</li></ul>"
  });

  /* ===================== 3. Colorectal cancer: young, anaemic, and a family pattern ===================== */
  add({
    id: "crc-young-lynch-anaemia", chapter: "colorectal-cancer-adult", chapterTitle: "Colorectal Cancer — Adults",
    title: "Six months of iron tablets", teaser: "A 38-year-old woman has been given iron for six months. Her mother had womb cancer at 44 and an uncle bowel cancer at 48. As consultant you must find the cancer, stage it properly, decide who gets chemotherapy and who does not, and protect her family.", specialty: "Colorectal Surgery / Oncology", hue: 20, level: 3, diff: 5, band: 6,
    badge: "Find the Cause of Anaemia", diagnosis: "Caecal adenocarcinoma, stage II (pT3 N0, 14 nodes), MMR-deficient, suspected Lynch syndrome",
    patient: "Woman, 38 years", setting: "National referral hospital, Thimphu (JDWNRH)",
    vitals: { Pulse: "96", BP: "108/68", Hb: "79 g/L", Temp: "36.8 °C" }, start: 70, target: 137,
    decay: { grace: 132, every: 12, drop: 2, why: "Each month the tumour may spread to nodes and liver." },
    objectives: [
      { t: "Investigate iron-deficiency anaemia properly and stage the cancer", stages: [3, 4] },
      { t: "Operate adequately and decide adjuvant treatment by pathology", stages: [5, 6] },
      { t: "Recognise hereditary cancer and plan surveillance", stages: [7, 8] },
      { t: "Manage stage III, obstruction, rectal and metastatic disease", stages: [9, 10, 11, 12] }
    ],
    pitfalls: [
      { id: "iron-no-cause", t: "Giving iron for anaemia without finding the cause." },
      { id: "dre-reassure", t: "Relying on a normal rectal examination." },
      { id: "few-nodes", t: "Accepting fewer than 12 nodes." },
      { id: "chemo-dmmr", t: "Giving 5-FU to a low-risk MMR-deficient stage II tumour." },
      { id: "no-genetics", t: "Missing a hereditary cancer family." }
    ],
    intro: "<p>A <b>38-year-old woman</b> has been tired and breathless for a year. She has taken <b>iron for 6 months</b> without improvement. She has <b>lost 5 kg</b>.</p>",
    stages: [
      { type: "history", q: "Take the history.", hint: "Each step takes about 1 minute.", items: [
        { t: "Bowel habit and bleeding", a: "Occasional loose stools; no visible blood.", k: "key", min: 1, why: "Right-sided cancers cause anaemia with few bowel symptoms.", sec: "presentation" },
        { t: "Family history", a: "<b>Mother: womb cancer at 44. Maternal uncle: bowel cancer at 48.</b>", k: "key", min: 1, why: "Young cancers in two generations suggest Lynch syndrome.", sec: "manage" },
        { t: "Periods and diet", a: "Light periods; eats meat.", k: "key", min: 1, why: "Menstrual loss and diet do not explain this anaemia.", sec: "scenarios" },
        { t: "Weight and appetite", a: "<b>5 kg lost</b>.", k: "ok", min: 1, why: "Weight loss is a red flag.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine her.", hint: "Each step takes about 1 minute.", items: [
        { t: "Abdomen", a: "<b>Firm mass in the right iliac fossa.</b>", k: "key", min: 1, why: "A right-sided mass with anaemia suggests caecal cancer.", sec: "presentation" },
        { t: "Digital rectal examination", a: "Normal.", k: "key", min: 1, why: "A normal DRE misses more than 60% of colorectal cancers.", sec: "presentation" },
        { t: "Liver, nodes", a: "No hepatomegaly; no nodes.", k: "ok", min: 1, why: "Looks for spread.", sec: "presentation" }
      ] },
      { type: "tests", q: "Order tests.", items: [
        { t: "Colonoscopy with biopsy (whole colon)", tier: 3, tat: 120, a: "<b>Ulcerating caecal tumour</b>; adenocarcinoma; rest of colon clear.", k: "key", why: "Colonoscopy of the whole colon finds synchronous lesions and gives tissue.", sec: "invest" },
        { t: "CBC, liver and kidney tests, CEA", tier: 2, tat: 60, a: "Hb 79 g/L, MCV low; LFTs normal; CEA mildly raised.", k: "key", why: "Baseline for follow-up and prognosis.", sec: "invest" },
        { t: "CECT chest–abdomen–pelvis", tier: 3, tat: 120, a: "Caecal mass; <b>no liver or lung metastases</b>.", k: "key", why: "CT stages the cancer before surgery.", sec: "invest" },
        { t: "MMR/MSI testing on the biopsy", tier: 3, tat: 120, a: "<b>MMR-deficient (loss of MLH1/PMS2).</b>", k: "key", why: "MMR status guides chemotherapy and points to Lynch syndrome.", sec: "invest" },
        { t: "MRI pelvis", tier: 3, tat: 120, a: "Not needed: this is a colon, not rectal, cancer.", k: "low", why: "Pelvic MRI is for rectal cancer.", sec: "invest" },
        { t: "FIT", tier: 2, tat: 60, a: "Positive.", k: "low", why: "FIT is for prioritising when colonoscopy is not available; she already has the colonoscopy.", sec: "conflicts" }
      ] },
      { type: "choose", tag: "Lesson", q: "Why did six months of iron miss this?", sec: "pearls",
        teach: "Iron-deficiency anaemia in men and post-menopausal women — and any unexplained iron deficiency — needs a bowel cause looked for (colonoscopy and upper endoscopy); giving iron alone misses cancer. A normal DRE misses most cancers.",
        options: [
          { t: "Unexplained iron deficiency needs colonoscopy (and upper endoscopy), not iron alone", ok: true, why: "Iron treats the number, not the cause.", ref: "NICE NG12" },
          { t: "Iron was right; she just needed longer", ok: false, harm: 20, pit: "iron-no-cause", why: "Iron without a cause misses cancer." },
          { t: "Her normal rectal exam excluded cancer", ok: false, harm: 20, pit: "dre-reassure", why: "DRE misses more than 60% of colorectal cancers." },
          { t: "Worms explain it; deworm and repeat iron", ok: false, harm: 15, why: "With weight loss and a mass, cancer must be excluded." }
        ] },
      { type: "choose", tag: "Stage", q: "How is she staged before surgery?", sec: "invest",
        teach: "Colon cancer staging: CBC, LFT, CEA; CECT chest–abdomen–pelvis (ideal); MRI pelvis only for rectal cancer. Complete colonoscopy before or within 3 months after surgery.",
        options: [
          { t: "Complete colonoscopy, CEA and CECT chest–abdomen–pelvis are enough", ok: true, why: "These stage a colon cancer.", ref: "ICMR 2014" },
          { t: "Add MRI pelvis and PET-CT", ok: false, harm: 10, why: "MRI pelvis is for rectal cancer; PET adds cost without change." },
          { t: "Operate without CT", ok: false, harm: 15, why: "CT looks for liver and lung metastases first." },
          { t: "CEA alone decides resectability", ok: false, harm: 15, why: "CEA is a baseline marker, not staging." }
        ] },
      { type: "choose", tag: "Surgery", q: "What operation does she need?", sec: "manage",
        teach: "Resect the tumour with at least 5 cm of bowel either side and its lymph nodes (right hemicolectomy for the caecum); at least 12 nodes for adequate staging; MDT discussion.",
        options: [
          { t: "Right hemicolectomy with ≥5 cm margins and its lymph nodes (≥12 nodes)", ok: true, why: "Adequate resection and node harvest give cure and correct staging.", ref: "ICMR 2014" },
          { t: "Local excision of the tumour only", ok: false, harm: 25, pit: "few-nodes", why: "Nodes must be removed for staging and cure." },
          { t: "Chemotherapy alone", ok: false, harm: 20, why: "Surgery is the curative treatment." },
          { t: "Accept 4 nodes in the specimen", ok: false, harm: 15, pit: "few-nodes", why: "Under 12 nodes under-stages the cancer." }
        ] },
      { type: "choose", tag: "Adjuvant?", q: "Pathology: pT3 N0, 14 nodes negative, MMR-deficient, no high-risk features. Chemotherapy?", sec: "manage",
        teach: "Stage II: high-risk features (under 12 nodes, poorly differentiated, vascular/lymphatic/perineural invasion, obstruction or perforation, pT4, positive margins) → capecitabine. MMR-deficient stage II tumours do not benefit from 5-FU.",
        options: [
          { t: "No adjuvant chemotherapy: low-risk stage II and MMR-deficient (no 5-FU benefit); follow up", ok: true, why: "She has no high-risk features, and MMR-deficient stage II does not benefit from 5-FU.", ref: "ICMR 2014" },
          { t: "5-FU + folinic acid for 6 months", ok: false, harm: 15, pit: "chemo-dmmr", why: "MMR-deficient stage II does not benefit from 5-FU." },
          { t: "FOLFOX as for stage III", ok: false, harm: 15, why: "FOLFOX is for node-positive (stage III) disease." },
          { t: "Radiotherapy to the abdomen", ok: false, harm: 15, why: "Radiotherapy is not used for colon cancer here." }
        ] },
      { type: "choose", tag: "Family", q: "Her family pattern and MMR-deficient tumour — what next?", sec: "manage",
        teach: "Refer for genetic assessment if cancer before 40 (or uterine before 45), multiple polyps, two primaries, Amsterdam II criteria (3 relatives, 2 generations, 1 under 50) or a known mutation. Screen first-degree relatives in hereditary cases.",
        options: [
          { t: "Genetic assessment for Lynch syndrome and screening of first-degree relatives", ok: true, why: "She meets several hereditary criteria.", ref: "ICMR 2014" },
          { t: "Nothing: cancer is common", ok: false, harm: 20, pit: "no-genetics", why: "Her family fits Amsterdam II and she is under 40." },
          { t: "Colonoscopy for relatives only if they bleed", ok: false, harm: 20, pit: "no-genetics", why: "Hereditary families need screening before symptoms." },
          { t: "Test only her children at 50", ok: false, harm: 15, why: "Relatives are assessed through genetics, not by age 50 rules." }
        ] },
      { type: "choose", tag: "Surveillance", q: "What is her follow-up?", sec: "followup",
        teach: "Clinic and CEA every 3–6 months for 2–3 years, then less often to 5 years; CT at intervals; colonoscopy 1 year after surgery, then every 3 years (polyps: every 6–12 months until clear).",
        options: [
          { t: "CEA every 3–6 months for 2–3 years, CT at intervals, colonoscopy at 1 year then every 3 years", ok: true, why: "Surveillance finds recurrence and new polyps.", ref: "ICMR 2014" },
          { t: "No follow-up: she is cured", ok: false, harm: 20, why: "Recurrence and new polyps need surveillance." },
          { t: "Colonoscopy only if symptoms return", ok: false, harm: 15, why: "Colonoscopy is scheduled at 1 year, then every 3 years." },
          { t: "PET-CT every 3 months for life", ok: false, harm: 10, why: "That is not the recommended schedule." }
        ] },
      { type: "choose", tag: "Stage III", q: "A different patient has node-positive (stage III) colon cancer. Oxaliplatin and capecitabine are not on the NEML.", sec: "conflicts",
        teach: "Stage III: adjuvant FOLFOX or CAPEOX if available; 5-FU + folinic acid (on the NEML) otherwise.",
        options: [
          { t: "FOLFOX or CAPEOX through oncology if obtainable; otherwise 5-FU + folinic acid", ok: true, why: "Stage III needs adjuvant chemotherapy, adapted to supply.", ref: "ICMR 2014" },
          { t: "No chemotherapy because oxaliplatin is not on the NEML", ok: false, harm: 25, why: "5-FU + folinic acid is available and better than nothing." },
          { t: "Radiotherapy alone", ok: false, harm: 15, why: "Colon cancer adjuvant treatment is chemotherapy." },
          { t: "Observation like low-risk stage II", ok: false, harm: 25, why: "Node-positive disease needs chemotherapy." }
        ] },
      { type: "choose", tag: "Obstruction", q: "Another patient presents to a district hospital with large bowel obstruction from a sigmoid mass.", sec: "scenarios",
        teach: "Large bowel obstruction at a district hospital: resuscitate, NG tube, CT if available, surgical decompression (stoma) and refer. Resection, or stent/stoma as a bridge; primary anastomosis may be deferred if the bowel is oedematous.",
        options: [
          { t: "Resuscitate, NG tube, CT if available, decompression (stoma), refer", ok: true, why: "Decompression saves life; definitive surgery follows.", ref: "ICMR 2014" },
          { t: "Colonoscopy to diagnose first", ok: false, harm: 20, why: "Obstruction needs decompression first." },
          { t: "Laxatives and wait", ok: false, harm: 30, why: "Laxatives risk perforation in obstruction." },
          { t: "Primary anastomosis in oedematous bowel", ok: false, harm: 15, why: "Anastomosis may be deferred when bowel is oedematous." }
        ] },
      { type: "choose", tag: "Rectal", q: "Another patient has a low rectal cancer and wants to keep the sphincter. Radiotherapy is mostly in India.", sec: "manage",
        teach: "Rectal cancer: MRI pelvis; higher-risk or low tumours: long-course chemoradiotherapy (45–50.4 Gy with capecitabine or 5-FU), then total mesorectal excision 5–10 weeks later.",
        options: [
          { t: "MRI pelvis, then long-course chemoradiotherapy (referral) and TME 5–10 weeks later", ok: true, why: "Preoperative chemoradiotherapy can save the sphincter.", ref: "ICMR 2014" },
          { t: "Immediate abdominoperineal excision without MRI", ok: false, harm: 20, why: "MRI staging and preoperative therapy come first." },
          { t: "Local transanal excision of any rectal cancer", ok: false, harm: 20, why: "Transanal excision is only for small T1 tumours meeting strict criteria." },
          { t: "Chemotherapy alone", ok: false, harm: 15, why: "Rectal cancer is treated with chemoradiotherapy and surgery." }
        ] },
      { type: "choose", tag: "Liver mets", q: "Another patient has two liver metastases at presentation.", sec: "manage",
        teach: "Resectable liver or lung metastases: surgery with chemotherapy can cure some; MDT decides; otherwise palliative chemotherapy and supportive care.",
        options: [
          { t: "MDT review: some liver metastases are resectable with chemotherapy, and curable", ok: true, why: "Resection can cure selected patients.", ref: "ICMR 2014" },
          { t: "Palliative care only: metastatic means incurable", ok: false, harm: 20, why: "Some liver metastases are curable." },
          { t: "Resect the bowel tumour and ignore the liver", ok: false, harm: 15, why: "The liver disease decides the plan." },
          { t: "Radiotherapy to the liver", ok: false, harm: 10, why: "Surgery with chemotherapy is the curative option." }
        ] }
    ],
    debrief: "<ul><li>Unexplained iron deficiency → colonoscopy (± upper endoscopy); never iron alone. DRE misses >60%.</li><li>Stage colon cancer with colonoscopy, CEA and CECT; MRI pelvis only for rectal cancer.</li><li>Resect with ≥5 cm margins and ≥12 nodes.</li><li>Stage II: chemotherapy only for high-risk features; MMR-deficient stage II gains nothing from 5-FU. Stage III: FOLFOX/CAPEOX, or 5-FU + folinic acid (NEML).</li><li>Cancer before 40 or Amsterdam II → genetics (Lynch); screen relatives.</li><li>Obstruction: decompress and refer. Low rectal: chemoradiotherapy then TME. Liver metastases can be resectable.</li></ul>"
  });

  /* ===================== 4. Pancreatic cancer: painless jaundice and goals of care ===================== */
  add({
    id: "pancreas-itch-new-diabetes", chapter: "pancreatic-cancer", chapterTitle: "Pancreatic Cancer — Adults",
    title: "Itching, dark urine, new diabetes", teaser: "A 66-year-old smoker has two months of itch, dark urine and pale stools, and diabetes that appeared out of nowhere. The scan shows more than the pancreas. The consultant's job is to confirm, relieve and plan honestly — not to chase an operation that cannot help.", specialty: "Hepatobiliary / Palliative Care", hue: 45, level: 3, diff: 5, band: 6,
    badge: "Relieve, Don't Chase", diagnosis: "Metastatic adenocarcinoma of the pancreatic head (liver metastases) with obstructive jaundice",
    patient: "Man, 66 years, smoker", setting: "National referral hospital, Thimphu (JDWNRH)",
    vitals: { Pulse: "88", BP: "126/78", Temp: "36.9 °C", Glucose: "14.2 mmol/L" }, start: 65, target: 136,
    decay: { grace: 131, every: 12, drop: 2, why: "Unrelieved jaundice, itch and pain wear him down by the day." },
    objectives: [
      { t: "Recognise suspected pancreatic cancer and get tissue even when spread is obvious", stages: [3, 4] },
      { t: "Relieve jaundice and plan treatment with the patient", stages: [5, 6] },
      { t: "Control pain, itch and malabsorption well", stages: [7, 8, 9] },
      { t: "Know genetics, early warning signs and the resectable patient", stages: [10, 11, 12] }
    ],
    pitfalls: [
      { id: "amylase", t: "Calling it 'not pancreas' because amylase is normal." },
      { id: "no-tissue", t: "Skipping tissue diagnosis because spread is obvious." },
      { id: "futile-whipple", t: "Offering a Whipple operation for metastatic disease." },
      { id: "underdose-opioid", t: "Under-dosing opioids for fear of addiction." },
      { id: "ca199-screen", t: "Using CA 19-9 to diagnose or screen." }
    ],
    intro: "<p>A <b>66-year-old smoker</b> has had <b>2 months of itching, dark urine and pale stools</b>, has <b>lost 6 kg</b>, and was told last month he has <b>new diabetes</b>. He now has back pain at night.</p>",
    stages: [
      { type: "history", q: "Take the history.", hint: "Each step takes about 1 minute.", items: [
        { t: "Jaundice symptoms", a: "<b>Itch, dark urine, pale stools</b> for 2 months; no fever; little pain at first.", k: "key", min: 1, why: "Painless obstructive jaundice suggests a pancreatic head tumour.", sec: "patho" },
        { t: "Weight, diabetes, back pain", a: "<b>6 kg lost; diabetes diagnosed last month; back pain at night.</b>", k: "key", min: 1, why: "Weight loss with new diabetes and back pain raise suspicion.", sec: "presentation" },
        { t: "Smoking, pancreatitis, alcohol", a: "40 years of smoking; no pancreatitis.", k: "key", min: 1, why: "Smoking is a risk factor.", sec: "overview" },
        { t: "Family history", a: "Brother died of 'stomach cancer' at 58.", k: "ok", min: 1, why: "About 10% are genetic; family history guides testing.", sec: "overview" }
      ] },
      { type: "exam", q: "Examine him.", hint: "Each step takes about 1 minute.", items: [
        { t: "Skin and eyes", a: "<b>Jaundiced</b>, scratch marks.", k: "key", min: 1, why: "Obstructive jaundice with itch.", sec: "presentation" },
        { t: "Abdomen", a: "Liver edge 3 cm, slightly irregular; no ascites.", k: "key", min: 1, why: "An enlarged irregular liver suggests spread.", sec: "presentation" },
        { t: "Nutrition and performance", a: "Thin; walks and cares for himself.", k: "ok", min: 1, why: "Fitness decides whether chemotherapy is possible.", sec: "manage" }
      ] },
      { type: "tests", q: "Order tests.", items: [
        { t: "Bilirubin, ALP, amylase, lipase, HbA1c", tier: 2, tat: 60, a: "<b>Bilirubin and ALP high; amylase and lipase normal</b>; HbA1c 8.8%.", k: "key", why: "Amylase and lipase are usually normal in pancreatic cancer.", sec: "invest" },
        { t: "Pancreatic-protocol CT", tier: 3, tat: 120, a: "<b>3.5 cm pancreatic head mass</b>, dilated bile duct, <b>two liver lesions</b>.", k: "key", why: "Pancreatic-protocol CT stages the tumour.", sec: "invest" },
        { t: "Tissue: EUS-FNA or liver biopsy", tier: 3, tat: 120, a: "<b>Adenocarcinoma</b> on liver biopsy.", k: "key", why: "Tissue is obtained even when the disease looks metastatic.", sec: "invest" },
        { t: "CA 19-9", tier: 3, tat: 120, a: "Raised.", k: "ok", why: "A baseline for monitoring, not a diagnostic test.", sec: "conflicts" },
        { t: "CA 19-9 as the test that makes the diagnosis", tier: 3, tat: 120, a: "Not diagnostic.", k: "low", why: "CA 19-9 is for monitoring; some tumours do not produce it.", sec: "pearls" }
      ] },
      { type: "choose", tag: "Diagnosis", q: "The ward team says 'amylase is normal, so it isn't the pancreas'. What is it?", sec: "pearls",
        teach: "Amylase and lipase are usually normal in pancreatic cancer — image instead. Painless jaundice + weight loss + new diabetes + a head mass with liver lesions = metastatic pancreatic cancer until tissue says otherwise.",
        options: [
          { t: "Metastatic pancreatic head cancer: normal amylase does not exclude it", ok: true, why: "Amylase is usually normal; CT and tissue decide.", ref: "Merck 2025" },
          { t: "Not pancreatic: amylase is normal", ok: false, harm: 20, pit: "amylase", why: "Amylase is usually normal in cancer." },
          { t: "Gallstone in the bile duct", ok: false, harm: 15, why: "CT shows a mass and liver lesions, not stones." },
          { t: "Type 2 diabetes with hepatitis", ok: false, harm: 20, why: "New diabetes with weight loss and jaundice is a cancer warning." }
        ] },
      { type: "choose", tag: "Tissue", q: "A colleague says the scan is obvious and biopsy is pointless.", sec: "invest",
        teach: "Obtain tissue (EUS or liver biopsy) even if apparently metastatic: it confirms the diagnosis and allows chemotherapy decisions.",
        options: [
          { t: "Still get tissue: it confirms the diagnosis and opens chemotherapy", ok: true, why: "Treatment and honest prognosis need a tissue diagnosis.", ref: "Merck 2025" },
          { t: "No biopsy: treat on imaging", ok: false, harm: 20, pit: "no-tissue", why: "Lymphoma, neuroendocrine tumours and others behave differently." },
          { t: "Use CA 19-9 instead of biopsy", ok: false, harm: 15, pit: "ca199-screen", why: "CA 19-9 is not diagnostic." },
          { t: "Laparotomy to biopsy", ok: false, harm: 20, why: "EUS or liver biopsy is far less invasive." }
        ] },
      { type: "choose", tag: "Jaundice", q: "How do you relieve his jaundice?", sec: "manage",
        teach: "Unresectable (80–90%): endoscopic biliary stent; duodenal stent for obstruction; surgical double bypass only if expected survival is over 6–7 months. Whipple is for resectable disease only.",
        options: [
          { t: "ERCP with an endoscopic biliary stent", ok: true, why: "A stent relieves jaundice and itch with least burden.", ref: "Merck 2025" },
          { t: "Whipple operation abroad", ok: false, harm: 25, pit: "futile-whipple", why: "Metastatic disease is not resectable." },
          { t: "Surgical bypass as routine", ok: false, harm: 10, why: "Bypass is for those expected to live over 6–7 months." },
          { t: "Leave the jaundice", ok: false, harm: 20, why: "Unrelieved jaundice causes itch and cholangitis risk." }
        ] },
      { type: "choose", tag: "Goals", q: "He asks what can be done.", sec: "manage",
        teach: "Unresectable disease: chemotherapy if fit (fluorouracil-based on NEML; gemcitabine not listed), discuss goals of care and end-of-life care early, and involve palliative care early.",
        options: [
          { t: "Honest discussion of goals; chemotherapy if he is fit and wishes; palliative care from now", ok: true, why: "Early palliative care and shared goals improve care.", ref: "Merck 2025" },
          { t: "Promise cure with surgery abroad", ok: false, harm: 25, pit: "futile-whipple", why: "Metastatic disease is not curable by surgery." },
          { t: "Avoid discussing prognosis", ok: false, harm: 15, why: "Goals and end-of-life care are discussed early." },
          { t: "Palliative care only when he is dying", ok: false, harm: 15, why: "Palliative care starts early." }
        ] },
      { type: "choose", tag: "Pain", q: "His back pain wakes him at night despite paracetamol.", sec: "manage",
        teach: "Pain: regular oral opioid at adequate dose (e.g. morphine), long-acting forms for chronic pain; coeliac plexus block; SC/IV/spinal routes if intolerable. Fear of addiction must not limit relief.",
        options: [
          { t: "Regular oral morphine, titrated to relief; coeliac plexus block if still uncontrolled", ok: true, why: "Adequate opioid and coeliac block control pancreatic pain.", ref: "Merck 2025" },
          { t: "Keep morphine low to avoid addiction", ok: false, harm: 25, pit: "underdose-opioid", why: "Fear of addiction must not limit relief." },
          { t: "Ibuprofen only", ok: false, harm: 15, why: "Severe cancer pain needs opioids." },
          { t: "Morphine only when pain is unbearable", ok: false, harm: 15, pit: "underdose-opioid", why: "Regular dosing prevents pain returning." }
        ] },
      { type: "choose", tag: "Itch", q: "After the stent his itch returns, with jaundice.", sec: "scenarios",
        teach: "Unbearable itch despite a stent: check for stent blockage; cholestyramine 4 g orally 1–4 times daily (not on the NEML).",
        options: [
          { t: "Check for stent blockage; cholestyramine 4 g 1–4 times daily if obtainable", ok: true, why: "A blocked stent is common; cholestyramine treats the itch.", ref: "Merck 2025" },
          { t: "Antihistamine and reassure", ok: false, harm: 15, why: "Returning jaundice suggests stent blockage." },
          { t: "Cholestyramine 40 g four times daily", ok: false, harm: 25, why: "This is ten times the 4 g cholestyramine dose." },
          { t: "Steroid cream only", ok: false, harm: 10, why: "The cause is biliary obstruction." }
        ] },
      { type: "choose", tag: "Fatty stools", q: "He has pale, floating, greasy stools and bloating.", sec: "manage",
        teach: "Steatorrhoea: pancreatic enzyme capsules with meals, ± acid suppression (PPI such as omeprazole); enzymes are not on the NEML — arrange supply. Monitor and control diabetes closely.",
        options: [
          { t: "Pancreatic enzymes with meals (± omeprazole) — arrange supply; control his diabetes", ok: true, why: "Enzymes treat exocrine failure; a PPI improves their action.", ref: "Merck 2025" },
          { t: "Loperamide", ok: false, harm: 10, why: "The cause is enzyme loss, not motility." },
          { t: "Fat-free starvation diet", ok: false, harm: 15, why: "He is losing weight; enzymes allow normal eating." },
          { t: "Antibiotics for 'infection'", ok: false, harm: 10, why: "This is malabsorption from pancreatic failure." }
        ] },
      { type: "choose", tag: "Genetics", q: "His daughter asks about her own risk.", sec: "overview",
        teach: "About 10% are genetic (BRCA1/2, PALB2, ATM, CDKN2A, Lynch, Peutz-Jeghers, hereditary pancreatitis): offer germline testing to all patients. High-risk families: annual MRI ± EUS from 50 or 10 years before the youngest case; not for average risk.",
        options: [
          { t: "Offer him germline testing; relatives' screening depends on the result and family pattern", ok: true, why: "Testing identifies families who benefit from surveillance.", ref: "Merck 2025" },
          { t: "Screen all relatives with CA 19-9 yearly", ok: false, harm: 15, pit: "ca199-screen", why: "CA 19-9 is not a screening test." },
          { t: "CT every year for all relatives", ok: false, harm: 10, why: "Screening is only for high-risk families, with MRI ± EUS." },
          { t: "Nothing can be done", ok: false, harm: 10, why: "Germline testing is offered to all patients." }
        ] },
      { type: "choose", tag: "Early sign", q: "A different patient: 68 years, thin, with new diabetes and weight loss.", sec: "populations",
        teach: "New diabetes over 60 with weight loss: consider pancreatic cancer. NICE: age ≥60 with weight loss plus abdominal/back pain, bowel change, nausea or new diabetes → urgent CT.",
        options: [
          { t: "Consider pancreatic cancer: urgent CT", ok: true, why: "New diabetes with weight loss in an older person is a warning sign.", ref: "NICE NG12" },
          { t: "Type 2 diabetes: metformin only", ok: false, harm: 20, why: "Weight loss with new diabetes needs imaging." },
          { t: "Amylase to exclude pancreas", ok: false, harm: 15, pit: "amylase", why: "Amylase is usually normal in cancer." },
          { t: "CA 19-9 to screen", ok: false, harm: 10, pit: "ca199-screen", why: "CA 19-9 is not for diagnosis." }
        ] },
      { type: "choose", tag: "Resectable", q: "A different patient: fit 55-year-old with a small resectable head tumour.", sec: "manage",
        teach: "Potentially curable (10–20%): head — Whipple (pancreaticoduodenectomy) plus chemotherapy; borderline resectable — neoadjuvant chemotherapy or chemoradiation first.",
        options: [
          { t: "Whipple with perioperative chemotherapy at a specialist centre", ok: true, why: "Resection plus chemotherapy is the only curative route.", ref: "Merck 2025" },
          { t: "Stent and palliative care only", ok: false, harm: 20, why: "Resectable disease deserves curative surgery." },
          { t: "Chemotherapy only", ok: false, harm: 15, why: "Surgery is required for cure." },
          { t: "Wait and rescan in 6 months", ok: false, harm: 20, why: "Delay can make it unresectable." }
        ] }
    ],
    debrief: "<ul><li>Painless jaundice, weight loss, new diabetes over 60 → pancreatic-protocol CT. Normal amylase means nothing.</li><li>Get tissue even when spread is obvious; CA 19-9 only for monitoring.</li><li>Metastatic: biliary stent, not Whipple; chemotherapy if fit; goals of care and palliative care early.</li><li>Regular titrated morphine; coeliac block if uncontrolled.</li><li>Itch after stent: check blockage; cholestyramine. Steatorrhoea: enzymes + PPI (not on NEML).</li><li>Offer germline testing; resectable head tumour: Whipple + chemotherapy.</li></ul>"
  });

  /* ===================== 5. Dermatomyositis: the rash, the swallow and the hidden cancer ===================== */
  add({
    id: "dm-choking-nasopharynx", chapter: "myositis-adult", chapterTitle: "Inflammatory Myositis: Dermatomyositis and Polymyositis",
    title: "She cannot comb her hair", teaser: "A 52-year-old cannot lift her arms or climb stairs, has violet eyelids and now chokes on tea. Her right ear has felt blocked for months. The muscle disease may be the visible sign of a cancer — and the swallow may kill her first.", specialty: "Rheumatology", hue: 280, level: 3, diff: 5, band: 6,
    badge: "Look for the Cancer", diagnosis: "Cancer-associated dermatomyositis (anti-TIF1γ) with dysphagia; nasopharyngeal carcinoma",
    patient: "Woman, 52 years, 55 kg", setting: "National referral hospital, Thimphu (JDWNRH)",
    vitals: { Pulse: "92", BP: "124/76", SpO2: "96%", Temp: "37.1 °C" }, start: 65, target: 140,
    decay: { grace: 135, every: 12, drop: 2, why: "Every meal risks aspiration while the swallow muscles are weak." },
    objectives: [
      { t: "Recognise dermatomyositis and its dangers", stages: [3] },
      { t: "Protect the airway and dose immunosuppression correctly", stages: [4, 5, 6] },
      { t: "Find and treat the associated cancer and avoid steroid traps", stages: [7, 8] },
      { t: "Recognise MDA5-ILD, IBM, statin and checkpoint myositis", stages: [9, 10, 11, 12] }
    ],
    pitfalls: [
      { id: "miss-cancer", t: "Missing the cancer in dermatomyositis." },
      { id: "oral-when-choking", t: "Continuing oral feeding and tablets when she chokes." },
      { id: "steroid-alone", t: "Steroids alone for months without a steroid-sparing drug." },
      { id: "steroid-myopathy", t: "Increasing steroids when CK is normal and she is weaker." }
    ],
    intro: "<p>A <b>52-year-old woman</b> has had <b>3 months of weakness</b>: she cannot comb her hair or climb stairs. She has a <b>violet rash on her eyelids</b>. This week she <b>chokes on tea</b>. Her <b>right ear has felt blocked</b> for months.</p>",
    stages: [
      { type: "history", q: "Take the history.", hint: "Each step takes about 1 minute.", items: [
        { t: "Pattern of weakness", a: "Shoulders and hips; cannot rise from a chair; <b>3 months</b>.", k: "key", min: 1, why: "Symmetric proximal weakness over weeks to months is typical.", sec: "presentation" },
        { t: "Swallowing and breathing", a: "<b>Chokes on fluids</b>; weak cough; mild breathlessness.", k: "key", min: 1, why: "Dysphagia and respiratory weakness mean severe disease.", sec: "presentation" },
        { t: "Ear, nose, weight", a: "<b>Blocked right ear for months, blood-stained nasal mucus</b>; 4 kg lost.", k: "key", min: 1, why: "Nasopharyngeal cancer is the typical associated cancer in Asian patients.", sec: "glance" },
        { t: "Statins and other drugs", a: "No statins; no immune checkpoint inhibitors.", k: "key", min: 1, why: "Statins and checkpoint inhibitors cause myopathy.", sec: "ddx" }
      ] },
      { type: "exam", q: "Examine her.", hint: "Each step takes about 1 minute.", items: [
        { t: "Skin", a: "<b>Heliotrope eyelids; Gottron papules</b> on knuckles; V-neck rash.", k: "key", min: 1, why: "Heliotrope rash and Gottron papules are specific for DM.", sec: "presentation" },
        { t: "Power", a: "<b>Neck flexors and proximal limbs 3/5</b>; hands normal.", k: "key", min: 1, why: "Proximal and neck flexor weakness with spared hands fits myositis.", sec: "presentation" },
        { t: "Breasts, pelvis, rectum, ENT", a: "<b>Right middle-ear effusion</b>; breasts and pelvis normal.", k: "key", min: 1, why: "Cancer screening includes breast, pelvic, rectal and ENT examination.", sec: "invest" }
      ] },
      { type: "tests", q: "Order tests.", items: [
        { t: "CK, AST/ALT", tier: 2, tat: 60, a: "<b>CK 6,800 U/L.</b>", k: "key", why: "CK is the most specific test of muscle damage.", sec: "invest" },
        { t: "ANA and myositis antibody panel", tier: 3, tat: 120, a: "ANA positive; <b>anti-TIF1γ positive</b>.", k: "key", why: "TIF1γ is associated with cancer.", sec: "invest" },
        { t: "Chest X-ray / CT, spirometry, ECG, troponin", tier: 3, tat: 120, a: "No ILD; ECG normal; troponin normal.", k: "key", why: "Lungs and heart are checked in every patient.", sec: "invest" },
        { t: "Swallow assessment", tier: 2, tat: 30, a: "<b>Aspiration of thin fluids.</b>", k: "key", why: "Dysphagia means aspiration risk.", sec: "invest" },
        { t: "Nasopharyngoscopy and biopsy", tier: 3, tat: 120, a: "<b>Nasopharyngeal carcinoma.</b>", k: "key", why: "ENT examination is part of the cancer screen in Asian patients.", sec: "invest" },
        { t: "Muscle biopsy before treatment", tier: 3, tat: 120, a: "Deferred: typical DM skin.", k: "low", why: "Biopsy is often unnecessary with typical DM skin; recommended in suspected polymyositis.", sec: "conflicts" }
      ] },
      { type: "choose", tag: "Diagnosis", q: "What is the diagnosis?", sec: "overview",
        teach: "Characteristic skin + proximal weakness + high CK = dermatomyositis. TIF1γ antibodies and the nasopharyngeal mass make this cancer-associated DM. Dysphagia marks severe disease.",
        options: [
          { t: "Cancer-associated dermatomyositis with dysphagia", ok: true, why: "Typical skin, weakness, CK, TIF1γ and a cancer.", ref: "Merck 2026" },
          { t: "Polymyositis", ok: false, harm: 10, why: "The skin signs make it dermatomyositis." },
          { t: "Myasthenia gravis", ok: false, harm: 15, why: "Myasthenia has normal CK and fatigable ocular signs." },
          { t: "Hypothyroid myopathy", ok: false, harm: 15, why: "The rash and antibodies point to DM." }
        ] },
      { type: "choose", tag: "Swallow", q: "She aspirates thin fluids. What now?", sec: "scenarios",
        teach: "Choking on fluids with a weak cough: admit; nil by mouth; swallow assessment; IV methylprednisolone 0.5–1 g daily for 3–5 days + IVIG. Speech and swallow therapy.",
        options: [
          { t: "Nil by mouth, swallow therapy, IV methylprednisolone 0.5–1 g daily for 3–5 days plus IVIG", ok: true, why: "Severe disease with dysphagia needs pulse steroids and IVIG while the airway is protected.", ref: "Merck 2026" },
          { t: "Oral prednisolone tablets with tea", ok: false, harm: 25, pit: "oral-when-choking", why: "She aspirates; oral intake risks pneumonia." },
          { t: "Methylprednisolone 5–10 g IV daily", ok: false, harm: 30, why: "This is ten times the 0.5–1 g methylprednisolone pulse." },
          { t: "Wait for the cancer to be treated first", ok: false, harm: 25, why: "The swallow threatens life now." }
        ] },
      { type: "choose", tag: "Prednisolone", q: "After the pulses she can swallow soft food. She weighs 55 kg. Oral dose?", sec: "manage",
        teach: "Prednisolone about 1 mg/kg once daily (maximum 80 mg) for active disease: 55 kg → about 55 mg.",
        options: [
          { t: "Prednisolone about 55 mg once daily (1 mg/kg)", ok: true, why: "1 mg/kg × 55 kg ≈ 55 mg, under the 80 mg maximum.", ref: "Merck 2026" },
          { t: "Prednisolone 550 mg daily", ok: false, harm: 30, why: "This is a tenfold overdose." },
          { t: "Prednisolone 10 mg daily", ok: false, harm: 20, why: "Too low for active dermatomyositis." },
          { t: "Prednisolone 80 mg regardless of weight", ok: false, harm: 5, why: "Dose is about 1 mg/kg with 80 mg as the ceiling." }
        ] },
      { type: "choose", tag: "Add-ons", multi: true, q: "What else starts with the steroid? Select all that apply.", sec: "manage",
        teach: "Start a steroid-sparing drug early (methotrexate with folic acid, azathioprine or tacrolimus; azathioprine suits ILD) and aim to taper prednisolone within about 6 months. Bone protection, PJP prophylaxis (co-trimoxazole) on combination therapy, vaccines.",
        options: [
          { t: "An early steroid-sparing drug (e.g. azathioprine, or methotrexate with folic acid)", ok: true, why: "Steroids alone for months cause toxicity.", ref: "Merck 2026" },
          { t: "Co-trimoxazole PJP prophylaxis on combination immunosuppression", ok: true, why: "Combination therapy raises PJP risk." },
          { t: "Bone protection (calcium, vitamin D, alendronate)", ok: true, why: "High-dose steroids cause osteoporosis." },
          { t: "Steroids alone and review in 6 months", ok: false, harm: 20, pit: "steroid-alone", why: "A steroid-sparing drug is added early." }
        ] },
      { type: "choose", tag: "Cancer", q: "The biopsy confirms nasopharyngeal carcinoma. How does it change the myositis plan?", sec: "scenarios",
        teach: "Cancer-associated myositis is refractory until the cancer is treated: oncology referral now; IVIG can be used during chemotherapy. Resistant DM in a 55-year-old means look harder for cancer.",
        options: [
          { t: "Urgent oncology treatment of the cancer; IVIG can support the myositis during chemotherapy", ok: true, why: "The myositis will not settle while the cancer is untreated.", ref: "Merck 2026" },
          { t: "Treat the myositis first and the cancer later", ok: false, harm: 25, pit: "miss-cancer", why: "Cancer-associated myositis is refractory." },
          { t: "The ear problem is unrelated", ok: false, harm: 25, pit: "miss-cancer", why: "It is the cancer that drives the myositis." },
          { t: "Stop all immunosuppression", ok: false, harm: 20, why: "The myositis still needs treatment alongside cancer care." }
        ] },
      { type: "choose", tag: "Weaker", q: "Four months later CK is normal but she is weaker.", sec: "scenarios",
        teach: "Better CK but weaker after months of steroids = steroid myopathy (normal CK); MRI oedema or a CK rise means relapse. Do not increase steroid when CK is normal.",
        options: [
          { t: "Suspect steroid myopathy: taper steroid with the sparing drug; MRI if unsure", ok: true, why: "Normal CK with weakness on steroids suggests steroid myopathy.", ref: "Merck 2026" },
          { t: "Double the prednisolone", ok: false, harm: 25, pit: "steroid-myopathy", why: "More steroid worsens steroid myopathy." },
          { t: "Relapse: give pulse steroids", ok: false, harm: 20, pit: "steroid-myopathy", why: "A relapse would show a CK rise or MRI oedema." },
          { t: "Stop all treatment suddenly", ok: false, harm: 20, why: "Steroids are tapered, not stopped suddenly." }
        ] },
      { type: "choose", tag: "MDA5", q: "A different patient with DM rash and skin ulcers becomes rapidly more breathless.", sec: "scenarios",
        teach: "Rapidly worsening breathlessness with DM rash and skin ulcers: suspect anti-MDA5 rapidly progressive ILD — urgent CT and intensive combination therapy (IV cyclophosphamide, plasma exchange).",
        options: [
          { t: "Suspect MDA5 rapidly progressive ILD: urgent CT and intensive combination therapy", ok: true, why: "MDA5-ILD progresses fast and needs aggressive treatment.", ref: "Merck 2026" },
          { t: "Antibiotics and review next week", ok: false, harm: 25, why: "Rapidly progressive ILD needs urgent treatment." },
          { t: "Methotrexate as the main drug", ok: false, harm: 15, why: "Methotrexate is avoided in ILD-predominant disease." },
          { t: "Topical steroids for the ulcers only", ok: false, harm: 20, why: "The lungs are the danger." }
        ] },
      { type: "choose", tag: "Older man", q: "A different patient: 72-year-old man with slow finger-flexor and quadriceps weakness over years, CK only slightly raised.", sec: "populations",
        teach: "Inclusion body myositis: older, slow, distal (finger flexor) and quadriceps weakness, low CK, poor response to immunosuppression.",
        options: [
          { t: "Inclusion body myositis: little benefit from steroids; rehabilitation", ok: true, why: "IBM responds poorly to immunosuppression.", ref: "Merck 2026" },
          { t: "High-dose steroids for a year", ok: false, harm: 20, why: "Steroids rarely help IBM and cause harm." },
          { t: "Dermatomyositis", ok: false, harm: 10, why: "No rash; the pattern fits IBM." },
          { t: "Motor neurone disease without further thought", ok: false, harm: 10, why: "The pattern and CK point to IBM." }
        ] },
      { type: "choose", tag: "Statin", q: "A different patient stopped atorvastatin 3 months ago, but weakness and a very high CK persist.", sec: "ddx",
        teach: "Statin myopathy settles on stopping; if it persists, test for HMGCR antibodies (immune-mediated necrotising myopathy: severe, very high CK, dysphagia).",
        options: [
          { t: "Persistent after stopping: test HMGCR antibodies for necrotising myopathy", ok: true, why: "Anti-HMGCR myopathy needs immunosuppression.", ref: "Merck 2026" },
          { t: "Restart the statin", ok: false, harm: 20, why: "It would worsen the myopathy." },
          { t: "Reassure: statin myopathy always settles", ok: false, harm: 15, why: "Persistence suggests immune-mediated necrotising myopathy." },
          { t: "Vitamin D and wait a year", ok: false, harm: 15, why: "This needs diagnosis and treatment." }
        ] },
      { type: "choose", tag: "Checkpoint", q: "A patient on an immune checkpoint inhibitor develops weakness and a raised CK.", sec: "populations",
        teach: "On immune checkpoint inhibitors: myositis can come with myocarditis and myasthenia — check troponin and refer to oncology urgently.",
        options: [
          { t: "Check troponin for myocarditis and contact oncology urgently", ok: true, why: "Checkpoint myositis can coexist with fatal myocarditis.", ref: "Merck 2026" },
          { t: "Continue the checkpoint inhibitor and review in a month", ok: false, harm: 25, why: "Myocarditis risk makes this urgent." },
          { t: "Statin myopathy", ok: false, harm: 10, why: "The checkpoint inhibitor is the likely cause." },
          { t: "Physiotherapy only", ok: false, harm: 20, why: "Heart involvement must be excluded urgently." }
        ] }
    ],
    debrief: "<ul><li>Proximal weakness + heliotrope/Gottron + high CK = dermatomyositis; check swallow, lungs and heart.</li><li>Screen for cancer at diagnosis (breast, pelvic, rectal, ENT in Asian patients); TIF1γ/NXP-2 = cancer risk.</li><li>Dysphagia: nil by mouth, methylprednisolone 0.5–1 g × 3–5 days + IVIG.</li><li>Prednisolone ~1 mg/kg (55 kg → 55 mg, max 80) + early steroid-sparing drug, PJP prophylaxis, bone protection.</li><li>Cancer-associated myositis is refractory until the cancer is treated.</li><li>Weaker with normal CK = steroid myopathy. MDA5: rapidly progressive ILD. IBM: poor steroid response. HMGCR after statins.</li></ul>"
  });
})();
