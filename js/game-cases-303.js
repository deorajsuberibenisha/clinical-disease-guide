/* Clinical Quest cases, set 303 (17 Dec 2026): CONSULTANT band 6, set 303 (session 37d0f154): oesophageal cancer, thyroid nodule and cancer, alpha-1 antitrypsin deficiency, Sjögren disease, Huntington disease.
   Every finding, threshold and dose below is taken from the named chapter (js/pages/<chapter>.js) and its sources.
   Points a chapter marks NOT VERIFIED are left out. Patient names are left out. */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;
  const IMG = {

  };

  /* ===================== 1. Oesophageal cancer: biopsy before dilatation, feed before surgery ===================== */
  add({
    id: "oeso-ca-ara-trashigang", chapter: "oesophageal-cancer-adult", chapterTitle: "Oesophageal Cancer — Adults",
    title: "Only soft rice and tea", teaser: "A 62-year-old who smokes and drinks ara daily can now swallow only soft rice and tea. He had three months of antacids. As consultant you must get tissue before anyone dilates, feed him before anyone operates, and match the treatment to the tumour's site and stage.", specialty: "Upper GI Surgery / Oncology", hue: 15, level: 3, diff: 5, band: 6,
    badge: "Biopsy, Feed, Then Treat", diagnosis: "Locally advanced squamous cell carcinoma of the mid-oesophagus (T3 N1 M0) with malnutrition",
    patient: "Man, 62 years, 46 kg (lost 8 kg)", setting: "Eastern regional referral hospital, Mongar → national referral hospital",
    vitals: { Pulse: "92", BP: "118/72", SpO2: "96%", Weight: "46 kg (−8 kg)" }, start: 65, target: 137,
    decay: { grace: 132, every: 12, drop: 2, why: "Each week of delay worsens his nutrition and lets the cancer spread." },
    objectives: [
      { t: "Investigate progressive dysphagia properly", stages: [3, 4] },
      { t: "Feed first and choose treatment by site and stage", stages: [5, 6, 7] },
      { t: "Offer the right option when surgery is not suitable", stages: [8, 9] },
      { t: "Palliate obstruction and catch early disease", stages: [10, 11, 12] }
    ],
    pitfalls: [
      { id: "antacid-delay", t: "Treating progressive dysphagia with antacids." },
      { id: "dilate-first", t: "Dilating a stricture before biopsy." },
      { id: "no-nutrition", t: "Ignoring nutrition before treatment." },
      { id: "surgery-upper", t: "Operating on an upper-third tumour." }
    ],
    intro: "<p>A <b>62-year-old man</b> who <b>smokes and drinks ara every day</b> has had <b>food sticking behind the breastbone for 3 months</b>. He was given antacids. Now he manages <b>only soft rice and tea</b> and has <b>lost 8 kg</b>.</p>",
    stages: [
      { type: "history", q: "Take the history.", hint: "Each step takes about 1 minute.", items: [
        { t: "Pattern of dysphagia", a: "<b>Solids first, now only soft food and liquids</b>; regurgitation.", k: "key", min: 1, why: "Progressive dysphagia from solids to liquids suggests a malignant stricture.", sec: "presentation" },
        { t: "Weight and intake", a: "<b>8 kg lost</b> in 3 months.", k: "key", min: 1, why: "Weight loss marks malnutrition, which raises treatment risk.", sec: "manage" },
        { t: "Tobacco, alcohol, hot drinks", a: "<b>40 years of smoking, daily ara, very hot tea.</b>", k: "key", min: 1, why: "These are risk factors for squamous cancer.", sec: "overview" },
        { t: "Hoarseness, coughing on drinking", a: "No hoarseness; no cough with drinks.", k: "ok", min: 1, why: "Hoarseness or cough on drinking suggests nerve invasion or a fistula.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine him.", hint: "Each step takes about 1 minute.", items: [
        { t: "Neck nodes", a: "No supraclavicular nodes.", k: "key", min: 1, why: "Nodes suggest spread.", sec: "presentation" },
        { t: "Nutrition", a: "<b>Wasted; temporal hollowing.</b>", k: "key", min: 1, why: "Every patient needs nutritional assessment.", sec: "invest" },
        { t: "Chest", a: "Clear.", k: "ok", min: 1, why: "Looks for aspiration.", sec: "presentation" }
      ] },
      { type: "tests", q: "Order tests.", items: [
        { t: "Upper endoscopy with at least 6 biopsies", tier: 3, tat: 120, a: "<b>Ulcerated stricture at 30 cm (mid-oesophagus); squamous cell carcinoma.</b>", k: "key", why: "Endoscopy with at least 6 biopsies is the first test.", sec: "invest" },
        { t: "CECT thorax and abdomen", tier: 3, tat: 120, a: "<b>Wall thickening with peri-oesophageal nodes; no liver or lung metastases.</b>", k: "key", why: "CT stages the tumour.", sec: "invest" },
        { t: "CBC, albumin, kidney and liver tests", tier: 2, tat: 60, a: "<b>Hb 10.2; albumin 28 g/L.</b>", k: "key", why: "Fitness and nutrition before treatment.", sec: "invest" },
        { t: "Echo and spirometry", tier: 3, tat: 120, a: "Adequate for radical treatment.", k: "key", why: "Heart–lung reserve decides fitness for surgery.", sec: "invest" },
        { t: "Barium swallow", tier: 2, tat: 60, a: "Irregular stricture.", k: "low", why: "Optional; endoscopy comes first.", sec: "conflicts" },
        { t: "Blind bougie dilatation now", tier: 3, tat: 60, a: "The endoscopist refuses before biopsy.", k: "harm", why: "Dilating a malignant stricture risks perforation and delay.", sec: "pearls" }
      ] },
      { type: "choose", tag: "Lesson", q: "What went wrong in the first 3 months?", sec: "pearls",
        teach: "Any progressive dysphagia needs urgent endoscopy at any age. Treating dysphagia with antacids delays diagnosis.",
        options: [
          { t: "Progressive dysphagia needed urgent endoscopy, not antacids", ok: true, why: "Antacids delayed the diagnosis by months.", ref: "NICE NG12" },
          { t: "Nothing: antacids were reasonable for 3 months", ok: false, harm: 20, pit: "antacid-delay", why: "Dysphagia is an alarm symptom at any age." },
          { t: "A barium swallow would have been enough", ok: false, harm: 10, why: "Endoscopy with biopsy is needed for tissue." },
          { t: "He should have been dilated earlier", ok: false, harm: 20, pit: "dilate-first", why: "Dilatation before biopsy is unsafe." }
        ] },
      { type: "choose", tag: "Dilate?", q: "A surgeon suggests dilating the stricture so he can eat, before the biopsy result.", sec: "scenarios",
        teach: "Biopsy first; dilating malignant strictures is not advised. Histology is needed before staging or treatment.",
        options: [
          { t: "No: biopsy and staging first; feed by soft diet or tube meanwhile", ok: true, why: "Dilatation risks perforation and delays diagnosis.", ref: "ICMR 2017" },
          { t: "Dilate today", ok: false, harm: 25, pit: "dilate-first", why: "Dilating a malignant stricture is not advised." },
          { t: "Stent before biopsy", ok: false, harm: 15, why: "Tissue and staging decide whether he is curable." },
          { t: "Antacids and review", ok: false, harm: 20, pit: "antacid-delay", why: "Antacids repeat the three-month delay that let the cancer grow." }
        ] },
      { type: "choose", tag: "Nutrition", q: "Albumin 28, 8 kg lost. Treatment is planned. What first?", sec: "manage",
        teach: "Assess everyone; feed first — enteral feeding preferred (soft/liquid high-calorie diet, NG tube, or feeding jejunostomy/gastrostomy). Severe weight loss before surgery: feed first, as malnutrition raises surgical risk.",
        options: [
          { t: "Start enteral nutrition now (high-calorie liquids, NG or feeding jejunostomy)", ok: true, why: "Malnutrition raises treatment risk; enteral feeding is preferred.", ref: "ICMR 2017" },
          { t: "Operate immediately; he will eat afterwards", ok: false, harm: 25, pit: "no-nutrition", why: "Malnutrition raises surgical risk." },
          { t: "Nil by mouth with IV dextrose only for weeks", ok: false, harm: 20, why: "Enteral feeding is preferred." },
          { t: "Nutrition is not the cancer team's job", ok: false, harm: 20, pit: "no-nutrition", why: "Nutrition is part of every plan." }
        ] },
      { type: "choose", tag: "Plan", q: "Mid-oesophageal SCC, T3 N1 M0, fit. What does the MDT recommend?", sec: "manage",
        teach: "Locally advanced (T3/T4a or node-positive): neoadjuvant chemotherapy or chemoradiation, then surgery — CROSS: median survival 49.4 vs 24 months. Decided in an MDT; oesophagectomy and radiotherapy usually by referral to India.",
        options: [
          { t: "Neoadjuvant chemoradiation (or chemotherapy), then oesophagectomy — via referral", ok: true, why: "Neoadjuvant therapy doubled median survival in CROSS.", ref: "ICMR 2017" },
          { t: "Surgery alone at once", ok: false, harm: 15, why: "Locally advanced disease benefits from neoadjuvant therapy." },
          { t: "Palliative stent only", ok: false, harm: 20, why: "He is fit with no metastases; cure is possible." },
          { t: "Endoscopic mucosal resection", ok: false, harm: 20, why: "EMR is only for very early T1a disease." }
        ] },
      { type: "choose", tag: "Surgery standards", q: "What standards should his oesophagectomy meet?", sec: "manage",
        teach: "Surgery needs ECOG 0–1 and adequate heart–lung reserve; margins of 5 cm, two-field lymphadenectomy, at least 15 nodes, stomach conduit with pyloric drainage; oral hygiene and pulmonary rehabilitation before.",
        options: [
          { t: "ECOG 0–1, 5 cm margins, two-field lymphadenectomy with at least 15 nodes; prehabilitation", ok: true, why: "These standards give adequate staging and cure.", ref: "ICMR 2017" },
          { t: "Any node count is acceptable", ok: false, harm: 15, why: "At least 15 nodes are needed." },
          { t: "Skip pulmonary preparation", ok: false, harm: 10, why: "Oral hygiene and pulmonary rehabilitation reduce complications." },
          { t: "Operate even if ECOG is 3", ok: false, harm: 20, why: "Surgery needs good performance status." }
        ] },
      { type: "choose", tag: "Upper third", q: "A different patient has a tumour within 5 cm of the cricopharynx.", sec: "manage",
        teach: "Tumour within 5 cm of the cricopharynx (upper oesophagus): definitive concurrent chemoradiation. Surgery for upper-third tumours carries high morbidity.",
        options: [
          { t: "Definitive concurrent chemoradiation", ok: true, why: "Upper-third tumours are treated with chemoradiation.", ref: "ICMR 2017" },
          { t: "Oesophagectomy", ok: false, harm: 20, pit: "surgery-upper", why: "Surgery here causes high morbidity." },
          { t: "Stent and discharge", ok: false, harm: 15, why: "Curative chemoradiation is possible." },
          { t: "Endoscopic dilatation monthly", ok: false, harm: 20, why: "This does not treat the cancer." }
        ] },
      { type: "choose", tag: "Unfit", q: "Another patient with mid-oesophageal cancer is unfit for surgery (or declines it).", sec: "manage",
        teach: "Unfit or declining surgery: definitive chemoradiation (5-FU + cisplatin, or taxane + platinum; about 50 Gy). Residual or recurrent disease after chemoradiation: salvage surgery only if fit.",
        options: [
          { t: "Definitive chemoradiation", ok: true, why: "It offers a chance of control without surgery.", ref: "ICMR 2017" },
          { t: "Surgery regardless", ok: false, harm: 20, why: "He is unfit or has declined." },
          { t: "No treatment at all", ok: false, harm: 20, why: "Chemoradiation can still help." },
          { t: "Antacids", ok: false, harm: 20, pit: "antacid-delay", why: "Antacids do not treat cancer." }
        ] },
      { type: "choose", tag: "Metastatic", q: "A different patient has liver metastases and cannot swallow solids.", sec: "manage",
        teach: "Metastatic: palliation — self-expanding metal stent, palliative radiotherapy or brachytherapy, chemotherapy if fit, nutrition, pain control.",
        options: [
          { t: "Stent or palliative radiotherapy, nutrition, pain control and palliative care", ok: true, why: "Relieving dysphagia and symptoms is the goal.", ref: "ICMR 2017" },
          { t: "Oesophagectomy", ok: false, harm: 25, why: "Metastatic disease is not resectable for cure." },
          { t: "Repeated blind dilatation", ok: false, harm: 20, pit: "dilate-first", why: "A stent or radiotherapy palliates more safely." },
          { t: "Nothing can be done", ok: false, harm: 20, why: "Palliation greatly improves swallowing and comfort." }
        ] },
      { type: "choose", tag: "Saliva", q: "A patient arrives unable to swallow even saliva.", sec: "scenarios",
        teach: "Cannot swallow saliva: IV fluids; NG tube if it passes, otherwise urgent endoscopy for a stent; treat aspiration.",
        options: [
          { t: "IV fluids, NG tube if it passes (else urgent endoscopic stent), treat aspiration", ok: true, why: "Hydration, access and airway protection come first.", ref: "Chapter" },
          { t: "Discharge with antacids", ok: false, harm: 30, pit: "antacid-delay", why: "Complete obstruction is an emergency." },
          { t: "Force oral fluids", ok: false, harm: 25, why: "He cannot swallow saliva, so oral fluids will be aspirated." },
          { t: "Wait for the outpatient clinic", ok: false, harm: 25, why: "He cannot drink; this is urgent." }
        ] },
      { type: "choose", tag: "Very early", q: "Endoscopy in a different patient shows a tiny mucosal-only (T1a N0) cancer.", sec: "manage",
        teach: "Very early (T1a, mucosa only, N0): endoscopic mucosal resection.",
        options: [
          { t: "Endoscopic mucosal resection", ok: true, why: "Mucosal-only disease can be cured endoscopically.", ref: "ICMR 2017" },
          { t: "Oesophagectomy", ok: false, harm: 15, why: "Major surgery is not needed for T1a N0." },
          { t: "Palliative stent", ok: false, harm: 20, why: "Mucosal-only T1a disease is curable, so a palliative stent is wrong." },
          { t: "Observe", ok: false, harm: 20, why: "An early cancer should be removed endoscopically, not watched." }
        ] }
    ],
    debrief: "<ul><li>Progressive dysphagia at any age → urgent endoscopy with ≥6 biopsies, never antacids.</li><li>Never dilate before biopsy. Feed first (enteral): malnutrition raises treatment risk.</li><li>Stage with CECT; decide in an MDT.</li><li>T1a: EMR. Early mid/lower: surgery. Locally advanced: neoadjuvant chemo(radio)therapy then surgery (CROSS). Upper third: definitive chemoradiation. Unfit: chemoradiation.</li><li>Metastatic: stent or radiotherapy, nutrition, palliative care. Cannot swallow saliva: fluids, NG or urgent stent.</li></ul>"
  });

  /* ===================== 2. Thyroid nodule and cancer: do enough, not too much ===================== */
  add({
    id: "thyroid-ptc-family-wants-total", chapter: "thyroid-cancer", chapterTitle: "Thyroid Nodule and Thyroid Cancer",
    title: "Her family wants everything removed", teaser: "A 38-year-old has a 2-cm papillary thyroid cancer. Her family wants a total thyroidectomy and radioactive iodine abroad 'to be safe'. The consultant's job is to cure her with the smallest effective operation — and to know when a neck lump is an emergency.", specialty: "Endocrine Surgery", hue: 55, level: 3, diff: 5, band: 6,
    badge: "Right-Sized Surgery", diagnosis: "Low-risk papillary thyroid carcinoma, 2 cm (Bethesda VI, TI-RADS 5)",
    patient: "Woman, 38 years", setting: "National referral hospital, Thimphu (JDWNRH)",
    vitals: { Pulse: "76", BP: "116/74", Temp: "36.7 °C", Voice: "normal" }, start: 70, target: 135,
    decay: { grace: 130, every: 15, drop: 2, why: "Uncertainty and delay worry her, though the cancer grows slowly." },
    objectives: [
      { t: "Work up a nodule in the right order", stages: [3, 4] },
      { t: "Size surgery and RAI to the risk", stages: [5, 6, 7] },
      { t: "Avoid over-investigating small and indeterminate nodules", stages: [8, 9] },
      { t: "Recognise medullary and anaplastic emergencies", stages: [10, 11] }
    ],
    pitfalls: [
      { id: "over-op", t: "Total thyroidectomy and RAI for low-risk small papillary cancer." },
      { id: "fna-tiny", t: "FNA of every tiny nodule." },
      { id: "ret-missed", t: "Not testing RET in medullary cancer." },
      { id: "slow-anaplastic", t: "Treating a rapidly enlarging neck mass as routine." }
    ],
    intro: "<p>A <b>38-year-old woman</b> noticed a <b>painless lump in the right side of her neck</b> 2 months ago. She has no hoarseness or swallowing problems.</p>",
    stages: [
      { type: "history", q: "Take the history.", hint: "Each step takes about 1 minute.", items: [
        { t: "The lump and symptoms", a: "<b>Painless, 2 months</b>; no hoarseness, no dysphagia, no breathlessness.", k: "key", min: 1, why: "Compressive symptoms and hoarseness raise cancer risk.", sec: "presentation" },
        { t: "Radiation and family history", a: "<b>No neck irradiation; no family thyroid cancer, phaeochromocytoma or hyperparathyroidism.</b>", k: "key", min: 1, why: "Childhood irradiation and MEN2 families raise risk.", sec: "populations" },
        { t: "Thyroid symptoms", a: "No palpitations, weight change or heat intolerance.", k: "ok", min: 1, why: "Hyperthyroid symptoms suggest a hot adenoma.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine her.", hint: "Each step takes about 1 minute.", items: [
        { t: "Thyroid", a: "<b>2-cm firm right nodule</b>, moves with swallowing, not fixed.", k: "key", min: 1, why: "Hard, fixed or growing nodules worry more.", sec: "presentation" },
        { t: "Neck nodes", a: "<b>No lymph nodes.</b>", k: "key", min: 1, why: "Nodes change the extent of surgery.", sec: "overview" },
        { t: "Voice", a: "Normal.", k: "ok", min: 1, why: "Hoarseness suggests nerve invasion.", sec: "pearls" }
      ] },
      { type: "tests", q: "Order tests.", items: [
        { t: "TSH", tier: 2, tat: 60, a: "<b>Normal.</b>", k: "key", why: "TSH comes first; a low TSH would lead to an uptake scan.", sec: "invest" },
        { t: "Neck ultrasound with TI-RADS", tier: 3, tat: 60, a: "<b>Solid, hypoechoic, taller-than-wide, microcalcifications: TI-RADS 5</b>; no abnormal nodes.", k: "key", why: "Suspicious features are scored with TI-RADS.", sec: "invest" },
        { t: "US-guided FNA", tier: 3, tat: 120, a: "<b>Bethesda VI: papillary carcinoma.</b>", k: "key", why: "TI-RADS 5 over 1 cm meets the FNA threshold.", sec: "invest" },
        { t: "Calcium/PTH and vocal cord check before surgery", tier: 2, tat: 60, a: "Normal.", k: "ok", why: "Baseline before thyroid surgery.", sec: "invest" },
        { t: "Radioiodine uptake scan", tier: 3, tat: 120, a: "Not indicated with a normal TSH.", k: "low", why: "Uptake scans are for a low TSH.", sec: "invest" },
        { t: "PET-CT for staging", tier: 3, tat: 120, a: "The team questions it.", k: "low", why: "Not needed for a small low-risk papillary cancer.", sec: "manage" }
      ] },
      { type: "choose", tag: "Order", q: "Why was TSH the first test?", sec: "invest",
        teach: "TSH first. Low → radioiodine uptake scan (hot nodules rarely malignant). Normal or high → ultrasound with TI-RADS → FNA by score and size.",
        options: [
          { t: "A low TSH means a hot nodule (rarely cancer) and an uptake scan instead of FNA", ok: true, why: "The TSH result decides whether the next step is an uptake scan or ultrasound.", ref: "Merck 2026" },
          { t: "TSH diagnoses thyroid cancer", ok: false, harm: 10, why: "TSH does not diagnose cancer; it directs the work-up." },
          { t: "FNA should always come first", ok: false, harm: 10, why: "TSH and ultrasound decide whether FNA is needed." },
          { t: "CT first, then TSH", ok: false, harm: 10, why: "CT is not the first test." }
        ] },
      { type: "choose", tag: "Diagnosis", q: "What is the diagnosis and risk?", sec: "overview",
        teach: "Papillary cancer (80–90%) has excellent prognosis when under 55 and confined. ATA risk (low / intermediate / high) guides RAI and TSH suppression.",
        options: [
          { t: "Low-risk papillary thyroid carcinoma, 2 cm, no nodes", ok: true, why: "Small, confined, no nodes, under 55.", ref: "Merck 2026" },
          { t: "Anaplastic cancer", ok: false, harm: 20, why: "Anaplastic cancer is rapidly growing and painful in older people." },
          { t: "Benign colloid nodule", ok: false, harm: 25, why: "Bethesda VI is malignant." },
          { t: "Medullary cancer", ok: false, harm: 15, why: "Cytology shows papillary carcinoma." }
        ] },
      { type: "choose", tag: "Operation", q: "Her family wants a total thyroidectomy. What do you recommend?", sec: "manage",
        teach: "Papillary 1.5–4 cm, low risk: hemithyroidectomy (lobectomy) is almost always curative. Total/near-total for >4 cm or multifocal. Under 1.5 cm low risk: surgery or active ultrasound surveillance.",
        options: [
          { t: "Hemithyroidectomy: almost always curative for a 1.5–4 cm low-risk tumour", ok: true, why: "Lobectomy cures her with less risk to voice and calcium.", ref: "Merck 2026" },
          { t: "Total thyroidectomy because the family asks", ok: false, harm: 15, pit: "over-op", why: "It adds risk without benefit at this size and risk." },
          { t: "Active surveillance only", ok: false, harm: 10, why: "Surveillance is for selected tumours under 1.5 cm." },
          { t: "Radioactive iodine without surgery", ok: false, harm: 20, why: "Surgery is the treatment." }
        ] },
      { type: "choose", tag: "RAI?", q: "Should she travel abroad for radioactive iodine (not on the NEML)?", sec: "conflicts",
        teach: "Radioactive iodine after surgery is not for low-risk disease — it does not reduce recurrence. RAI is for intermediate/high risk, staging or metastases.",
        options: [
          { t: "No: RAI does not reduce recurrence in low-risk disease", ok: true, why: "It would add cost, travel and harm without benefit.", ref: "Merck 2026" },
          { t: "Yes: every papillary cancer needs RAI", ok: false, harm: 15, pit: "over-op", why: "RAI is not used for low-risk disease." },
          { t: "Yes, and lifelong high-dose thyroxine", ok: false, harm: 15, why: "TSH suppression is for intermediate/high risk." },
          { t: "RAI instead of surgery", ok: false, harm: 20, why: "Surgery is the main treatment." }
        ] },
      { type: "choose", tag: "Follow-up", q: "How is she followed?", sec: "followup",
        teach: "Thyroglobulin + thyroglobulin antibodies and neck ultrasound detect recurrence. After 5 years disease-free, recurrence risk is under 1% → survivorship care with US + thyroglobulin every 5 years.",
        options: [
          { t: "Thyroglobulin, thyroglobulin antibodies and neck ultrasound; survivorship care after 5 disease-free years", ok: true, why: "These detect recurrence efficiently.", ref: "Merck 2026" },
          { t: "Whole-body scans every year for life", ok: false, harm: 10, why: "Not needed for low-risk disease." },
          { t: "No follow-up", ok: false, harm: 15, why: "Recurrence is monitored with thyroglobulin and neck ultrasound." },
          { t: "Calcitonin every 3 months", ok: false, harm: 10, why: "Calcitonin is for medullary cancer." }
        ] },
      { type: "choose", tag: "Incidental", q: "A different patient has an incidental 6-mm nodule on a carotid scan.", sec: "scenarios",
        teach: "FNA is not recommended for nodules under 1 cm (or purely cystic ones). FNA of every tiny nodule over-diagnoses indolent cancers.",
        options: [
          { t: "No FNA for a nodule under 1 cm; follow clinically", ok: true, why: "FNA thresholds prevent over-diagnosis.", ref: "Merck 2026" },
          { t: "FNA now", ok: false, harm: 15, pit: "fna-tiny", why: "Nodules under 1 cm are not biopsied." },
          { t: "Total thyroidectomy", ok: false, harm: 25, pit: "over-op", why: "This is massive over-treatment." },
          { t: "CT neck and chest", ok: false, harm: 10, why: "Imaging adds nothing here." }
        ] },
      { type: "choose", tag: "Bethesda III", q: "Another patient's FNA is Bethesda III (indeterminate).", sec: "scenarios",
        teach: "Bethesda III–IV indeterminate: repeat FNA or molecular test, or calcitonin; specialist discussion.",
        options: [
          { t: "Repeat FNA or molecular testing; specialist discussion", ok: true, why: "Indeterminate cytology needs clarification before surgery.", ref: "Merck 2026" },
          { t: "Total thyroidectomy immediately", ok: false, harm: 15, pit: "over-op", why: "Clarify first; many are benign." },
          { t: "Discharge as benign", ok: false, harm: 20, why: "Indeterminate is not benign." },
          { t: "Radioactive iodine", ok: false, harm: 20, why: "No diagnosis of cancer has been made." }
        ] },
      { type: "choose", tag: "Medullary", q: "A different patient's FNA suggests medullary carcinoma; calcitonin is high.", sec: "manage",
        teach: "Medullary: C cells, calcitonin marker; 25% familial (RET, MEN 2A/2B) — RET germline testing for all and their relatives; specialist thyroidectomy with node surgery; no RAI uptake.",
        options: [
          { t: "RET germline testing for the patient and relatives; specialist surgery", ok: true, why: "A quarter are familial; relatives can be saved.", ref: "Merck 2026" },
          { t: "Radioactive iodine", ok: false, harm: 20, why: "Medullary cancer does not take up iodine." },
          { t: "Hemithyroidectomy without genetics", ok: false, harm: 15, pit: "ret-missed", why: "RET testing is needed in all." },
          { t: "Thyroglobulin follow-up", ok: false, harm: 10, why: "Calcitonin is the medullary marker." }
        ] },
      { type: "choose", tag: "Rapid mass", q: "An older woman's neck mass has doubled in 3 weeks; she has stridor.", sec: "scenarios",
        teach: "Rapid painful neck mass in an older person → anaplastic cancer or lymphoma: airway assessment, same-week (urgent) ENT/oncology. BRAF-targeted therapy ± immunotherapy before surgery improves survival in anaplastic cancer.",
        options: [
          { t: "Airway assessment and urgent ENT/oncology the same day", ok: true, why: "Anaplastic cancer or lymphoma can obstruct the airway.", ref: "Merck 2026" },
          { t: "Routine ultrasound in 6 weeks", ok: false, harm: 30, pit: "slow-anaplastic", why: "Stridor with a rapid mass is an emergency." },
          { t: "Antibiotics for thyroiditis", ok: false, harm: 20, why: "Rapid growth with stridor is not thyroiditis." },
          { t: "Thyroxine and review", ok: false, harm: 25, pit: "slow-anaplastic", why: "This delays emergency care." }
        ] }
    ],
    debrief: "<ul><li>Thyroid nodule: TSH → (low: uptake scan) → ultrasound with TI-RADS → FNA if TR5 >1 cm or TR4 >1.5 cm → Bethesda.</li><li>Low-risk papillary 1.5–4 cm: hemithyroidectomy; no RAI for low risk (and RAI is not on NEML).</li><li>No FNA under 1 cm; Bethesda III: repeat FNA or molecular test.</li><li>Follow with thyroglobulin + neck ultrasound.</li><li>Medullary: calcitonin and RET testing for patient and relatives.</li><li>Rapid neck mass with stridor: anaplastic or lymphoma — airway and same-day referral.</li></ul>"
  });

  /* ===================== 3. Alpha-1 antitrypsin deficiency: the 'asthma' that wasn't ===================== */
  add({
    id: "aatd-nonsmoker-brother-cirrhosis", chapter: "alpha-1-antitrypsin-deficiency", chapterTitle: "Alpha-1 Antitrypsin Deficiency",
    title: "Emphysema in a man who never smoked", teaser: "A 44-year-old who has never smoked has been treated for asthma for six years, but his breathlessness only gets worse. His brother died of cirrhosis at 40. The test he needs is sent abroad, and the treatment he qualifies for is not available — what can a consultant still do?", specialty: "Respiratory Medicine", hue: 205, level: 3, diff: 5, band: 6,
    badge: "Lower Zones, Look Deeper", diagnosis: "Alpha-1 antitrypsin deficiency (PI*ZZ) with lower-zone emphysema",
    patient: "Man, 44 years, never smoker", setting: "National referral hospital, Thimphu (JDWNRH)",
    vitals: { RR: "22", SpO2: "93%", Pulse: "92", Temp: "36.8 °C" }, start: 70, target: 136,
    decay: { grace: 131, every: 15, drop: 2, why: "His lungs keep declining while the wrong diagnosis stands." },
    objectives: [
      { t: "Recognise when to test for AATD", stages: [3, 4] },
      { t: "Give the care that is available and be honest about augmentation", stages: [5, 6] },
      { t: "Protect the liver and test the family", stages: [7, 8] },
      { t: "Apply the rules to smokers, carriers and infants", stages: [9, 10, 11] }
    ],
    pitfalls: [
      { id: "asthma-label", t: "Labelling young or non-smoker emphysema as asthma." },
      { id: "augment-smoker", t: "Offering augmentation to someone still smoking." },
      { id: "augment-liver", t: "Expecting augmentation to treat liver disease." },
      { id: "atresia-missed", t: "Missing biliary atresia in a jaundiced infant." }
    ],
    intro: "<p>A <b>44-year-old man who has never smoked</b> has been treated for <b>asthma for 6 years</b>, but his breathlessness worsens every year. His <b>brother died of cirrhosis at 40</b>. His kitchen uses a wood stove.</p>",
    stages: [
      { type: "history", q: "Take the history.", hint: "Each step takes about 1 minute.", items: [
        { t: "Breathlessness and response to inhalers", a: "<b>Breathless on mild exertion since 38</b>; inhalers help little.", k: "key", min: 1, why: "AATD is often undiagnosed or labelled asthma.", sec: "overview" },
        { t: "Smoking and exposures", a: "<b>Never smoked</b>; wood-stove kitchen; no dusty work.", k: "key", min: 1, why: "Non-smoker emphysema at any age is a reason to test.", sec: "invest" },
        { t: "Family history", a: "<b>Brother: cirrhosis, died at 40</b>; father 'weak lungs'.", k: "key", min: 1, why: "Family emphysema or unexplained cirrhosis is a testing trigger.", sec: "invest" },
        { t: "Skin", a: "No painful nodules.", k: "ok", min: 1, why: "Panniculitis is another trigger.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine him.", hint: "Each step takes about 1 minute.", items: [
        { t: "Chest", a: "<b>Barrel chest, prolonged expiration</b>, quiet breath sounds at the bases.", k: "key", min: 1, why: "Signs of emphysema.", sec: "presentation" },
        { t: "Liver signs", a: "Liver edge just palpable; no jaundice.", k: "ok", min: 1, why: "AATD can cause cirrhosis.", sec: "presentation" }
      ] },
      { type: "tests", q: "Order tests.", items: [
        { t: "Spirometry with bronchodilator", tier: 3, tat: 60, a: "<b>FEV1 52% predicted</b>; little reversibility.", k: "key", why: "Fixed obstruction, not asthma.", sec: "invest" },
        { t: "Chest X-ray / CT", tier: 3, tat: 120, a: "<b>Lower-zone predominant emphysema.</b>", k: "key", why: "Lower-zone emphysema is a clue to AATD.", sec: "invest" },
        { t: "Serum AAT level and genotype (referral laboratory)", tier: 3, tat: 120, a: "<b>Very low level; PI*ZZ.</b>", k: "key", why: "Genotype plus a level confirm AATD.", sec: "invest" },
        { t: "Liver tests and ultrasound", tier: 2, tat: 60, a: "ALT mildly raised; liver slightly coarse.", k: "key", why: "Look for liver disease.", sec: "invest" },
        { t: "Sputum AFB/GeneXpert", tier: 2, tat: 120, a: "Negative.", k: "ok", why: "TB is common and excluded.", sec: "ddx" }
      ] },
      { type: "choose", tag: "Diagnosis", q: "What is the diagnosis?", sec: "ddx",
        teach: "Emphysema before 50 or in a non-smoker, lower-zone predominance and a family history of cirrhosis → AATD. Often misdiagnosed as asthma.",
        options: [
          { t: "Alpha-1 antitrypsin deficiency (PI*ZZ) with emphysema", ok: true, why: "Genotype, level and the clinical picture all fit.", ref: "Merck 2026" },
          { t: "Asthma: increase inhaled steroids", ok: false, harm: 20, pit: "asthma-label", why: "Fixed obstruction with emphysema is not asthma." },
          { t: "Smoking COPD", ok: false, harm: 15, why: "He has never smoked, and emphysema is lower-zone." },
          { t: "Post-TB lung disease", ok: false, harm: 10, why: "TB tests are negative and the emphysema is lower-zone, not post-TB scarring." }
        ] },
      { type: "choose", tag: "Who to test", q: "Which features should trigger AATD testing in future patients?", sec: "invest",
        teach: "Test: smokers with emphysema before 50; non-smokers with emphysema at any age; lower-zone emphysema; family history of emphysema, cirrhosis or AATD; panniculitis; neonatal jaundice; unexplained bronchiectasis or liver disease. The Z allele is rare in Asians, so test on these triggers rather than everyone.",
        options: [
          { t: "Non-smoker or early emphysema, lower-zone disease, family cirrhosis or emphysema, panniculitis, unexplained liver disease", ok: true, why: "These are the testing triggers.", ref: "Merck 2026" },
          { t: "Every COPD patient in Bhutan", ok: false, harm: 10, why: "The Z allele is rare in Asians; testing is targeted." },
          { t: "Only children with jaundice", ok: false, harm: 10, why: "Adults with these features also need testing." },
          { t: "Nobody: it is too rare here", ok: false, harm: 15, why: "It is the explanation to look for in these situations." }
        ] },
      { type: "choose", tag: "Care", multi: true, q: "What can he receive in Bhutan now? Select all that apply.", sec: "manage",
        teach: "Lung: smoking avoidance, bronchodilators (salbutamol, ipratropium, tiotropium on NEML), early treatment of infections, rehabilitation and vaccination as for COPD; reduce smoke exposure.",
        options: [
          { t: "Bronchodilators (salbutamol, tiotropium)", ok: true, why: "They relieve symptoms and are on the NEML.", ref: "Merck 2026" },
          { t: "Early treatment of chest infections", ok: true, why: "Infections accelerate decline." },
          { t: "Vaccination and pulmonary rehabilitation", ok: true, why: "Vaccination and rehabilitation help AATD emphysema as they do COPD." },
          { t: "Reduce wood-smoke exposure in the kitchen", ok: true, why: "Smoke accelerates lung damage." },
          { t: "High-dose oral steroids long term", ok: false, harm: 15, why: "This is not asthma; steroids do not halt emphysema." }
        ] },
      { type: "choose", tag: "Augmentation", q: "He is a non-smoker, ZZ, FEV1 52%. He asks about augmentation therapy.", sec: "conflicts",
        teach: "Augmentation (IV purified human AAT): non-smokers, 2 abnormal alleles, confirmed low level, FEV1 roughly 35–65% — it halts progression but cannot repair lung. It is not available in Bhutan.",
        options: [
          { t: "He meets the criteria, but it is not available here: explain honestly and focus on available care", ok: true, why: "He fits the criteria; honesty about access matters.", ref: "Merck 2026" },
          { t: "Tell him it would cure his lungs", ok: false, harm: 20, why: "Augmentation halts progression but cannot repair lung." },
          { t: "He does not qualify", ok: false, harm: 10, why: "Non-smoker, ZZ and FEV1 52% fit the criteria." },
          { t: "Start oral steroids as a substitute", ok: false, harm: 15, why: "Steroids are not a substitute." }
        ] },
      { type: "choose", tag: "Liver", q: "His ALT is raised. Will augmentation protect his liver?", sec: "patho",
        teach: "Liver damage comes from misfolded Z protein retained in hepatocytes, not from deficiency — augmentation does not help the liver. Supportive care, avoid alcohol, liver tests and imaging; transplant for liver failure.",
        options: [
          { t: "No: liver injury is from retained Z protein; supportive care, avoid alcohol, monitor the liver", ok: true, why: "Replacement does not remove retained protein.", ref: "Merck 2026" },
          { t: "Yes: augmentation treats the liver", ok: false, harm: 15, pit: "augment-liver", why: "Augmentation does not help the liver." },
          { t: "Ignore the liver", ok: false, harm: 15, why: "Cirrhosis and HCC can follow." },
          { t: "Liver biopsy for everyone", ok: false, harm: 10, why: "Tests and imaging guide care." }
        ] },
      { type: "choose", tag: "Family", q: "He has two sons and a sister.", sec: "manage",
        teach: "Offer testing to relatives with genetic counselling (codominant inheritance).",
        options: [
          { t: "Offer testing to relatives with genetic counselling", ok: true, why: "Relatives may carry Z alleles and can avoid smoke.", ref: "MedlinePlus" },
          { t: "Test only if they become breathless", ok: false, harm: 15, why: "Knowing early allows smoking avoidance." },
          { t: "No: it is not inherited", ok: false, harm: 20, why: "It is inherited (codominant alleles)." },
          { t: "Start augmentation in all relatives", ok: false, harm: 15, why: "Treatment depends on genotype, level and lung function." }
        ] },
      { type: "choose", tag: "Smoker", q: "A different patient: ZZ, still smoking, FEV1 45%, asks for augmentation.", sec: "scenarios",
        teach: "Augmentation is not indicated while smoking — cessation first. Smokers with ZZ have markedly shorter life expectancy.",
        options: [
          { t: "Smoking cessation first; augmentation is not for current smokers", ok: true, why: "Smoking makes augmentation futile.", ref: "Merck 2026" },
          { t: "Start augmentation now", ok: false, harm: 20, pit: "augment-smoker", why: "Not indicated while smoking." },
          { t: "Smoking does not matter in AATD", ok: false, harm: 25, why: "Smoking accelerates emphysema dramatically." },
          { t: "Lung transplant at once", ok: false, harm: 15, why: "Smoking cessation comes before any advanced therapy." }
        ] },
      { type: "choose", tag: "Carrier", q: "A PI*MZ carrier who smokes asks if he is safe.", sec: "populations",
        teach: "PI*MZ carriers who smoke have faster FEV1 decline — a strong reason to quit.",
        options: [
          { t: "Not safe: carriers who smoke lose lung function faster — quit", ok: true, why: "Smoking accelerates decline even in carriers.", ref: "Merck 2026" },
          { t: "Completely safe: only ZZ matters", ok: false, harm: 15, why: "MZ smokers decline faster." },
          { t: "Needs augmentation", ok: false, harm: 10, why: "Augmentation is for two abnormal alleles with a low level." },
          { t: "Needs a liver transplant", ok: false, harm: 15, why: "A carrier with normal liver tests has no indication for transplant." }
        ] },
      { type: "choose", tag: "Infant", q: "A 3-week-old has conjugated jaundice and a big liver. AATD is suspected.", sec: "scenarios",
        teach: "Neonatal cholestasis: exclude biliary atresia urgently (pale stools, persistent conjugated jaundice — urgent surgery) while sending the AAT phenotype. AATD jaundice usually settles by 2–4 months.",
        options: [
          { t: "Exclude biliary atresia urgently and send the AAT phenotype", ok: true, why: "Biliary atresia needs urgent surgery and must not be missed.", ref: "Merck 2026" },
          { t: "Assume AATD and review at 4 months", ok: false, harm: 25, pit: "atresia-missed", why: "Biliary atresia surgery is time-critical." },
          { t: "Phototherapy and discharge", ok: false, harm: 20, why: "Conjugated jaundice needs investigation." },
          { t: "Start augmentation", ok: false, harm: 15, pit: "augment-liver", why: "Augmentation does not help the liver." }
        ] }
    ],
    debrief: "<ul><li>Test for AATD: emphysema before 50 or in a non-smoker, lower-zone emphysema, family cirrhosis/emphysema, panniculitis, unexplained liver disease or neonatal cholestasis.</li><li>Genotype + serum level (assay-specific cut-off).</li><li>Available care: no smoke, bronchodilators, early antibiotics, vaccines, rehab.</li><li>Augmentation: non-smoker, 2 abnormal alleles, FEV1 35–65% — not in Bhutan, and never for smokers; it does not help the liver.</li><li>Test relatives; MZ smokers must quit; jaundiced infant: exclude biliary atresia first.</li></ul>"
  });

  /* ===================== 4. Sjögren: more than dry eyes ===================== */
  add({
    id: "sjogren-dry-amitriptyline-40kg", chapter: "sjogren-syndrome", chapterTitle: "Sjögren Syndrome (Sjögren Disease)",
    title: "Gritty eyes, rotten teeth", teaser: "A 50-year-old teacher has gritty eyes, a mouth so dry she cannot eat rice, and new cavities. She also takes amitriptyline for sleep. The consultant must separate drug dryness from autoimmune disease, choose what Bhutan can supply, and watch for the lymphoma that this disease breeds.", specialty: "Rheumatology", hue: 185, level: 3, diff: 5, band: 6,
    badge: "Watch the Glands", diagnosis: "Primary Sjögren disease (classification score 7)",
    patient: "Woman, 50 years, 40 kg", setting: "National referral hospital, Thimphu (JDWNRH)",
    vitals: { Pulse: "78", BP: "120/76", Temp: "36.8 °C", Schirmer: "3 mm/5 min" }, start: 75, target: 138,
    decay: { grace: 133, every: 15, drop: 2, why: "Dryness keeps destroying her teeth and corneas while untreated." },
    objectives: [
      { t: "Exclude drug dryness and classify Sjögren correctly", stages: [3, 4] },
      { t: "Treat dryness with what Bhutan can supply", stages: [5, 6] },
      { t: "Use hydroxychloroquine and steroids appropriately", stages: [7, 8] },
      { t: "Catch lymphoma, renal tubular acidosis and pregnancy risks", stages: [9, 10, 11] }
    ],
    pitfalls: [
      { id: "drug-dry", t: "Diagnosing Sjögren without reviewing anticholinergic drugs." },
      { id: "eyedrop-oral", t: "Giving pilocarpine eye drops by mouth." },
      { id: "routine-steroid", t: "Routine steroids for dryness or fatigue." },
      { id: "parotid-ignored", t: "Ignoring a persistently swollen parotid." },
      { id: "preserved-drops", t: "Preserved eye drops every hour." }
    ],
    intro: "<p>A <b>50-year-old teacher</b> has had <b>gritty, burning eyes</b> and a <b>dry mouth</b> for 2 years. She needs water to swallow rice and has had <b>four new cavities</b> this year. She takes <b>amitriptyline</b> for sleep.</p>",
    stages: [
      { type: "history", q: "Take the history.", hint: "Each step takes about 1 minute.", items: [
        { t: "Eyes and mouth", a: "<b>Gritty eyes; needs sips to swallow dry food; four new cavities.</b>", k: "key", min: 1, why: "Dry eyes, dry mouth and tooth decay are core features.", sec: "presentation" },
        { t: "Medicines", a: "<b>Amitriptyline 25 mg at night</b> for 1 year.", k: "key", min: 1, why: "Anticholinergic drugs cause dryness and must be reviewed.", sec: "ddx" },
        { t: "Fatigue, joints, swelling of the face", a: "Tiredness, aching joints; <b>both cheeks swell at times</b>.", k: "key", min: 1, why: "Parotid swelling and joint pain occur in Sjögren.", sec: "presentation" },
        { t: "Asthma, glaucoma, pregnancy plans", a: "No asthma; no glaucoma; post-menopausal.", k: "ok", min: 1, why: "Pilocarpine is avoided in asthma and angle-closure glaucoma.", sec: "manage" }
      ] },
      { type: "exam", q: "Examine her.", hint: "Each step takes about 1 minute.", items: [
        { t: "Mouth and teeth", a: "Dry mucosa, cervical caries, mild oral Candida.", k: "key", min: 1, why: "Dental decay and Candida are major harms.", sec: "complications" },
        { t: "Parotids and nodes", a: "<b>Soft, mildly enlarged parotids</b>; no hard masses; no nodes.", k: "key", min: 1, why: "Hard persistent swelling or nodes would raise lymphoma concern.", sec: "followup" },
        { t: "Skin", a: "No purpura.", k: "ok", min: 1, why: "Purpura suggests vasculitis.", sec: "presentation" }
      ] },
      { type: "tests", q: "Order tests.", items: [
        { t: "Anti-Ro (SSA), anti-La, ANA, RF", tier: 3, tat: 120, a: "<b>Anti-Ro positive</b>; RF positive.", k: "key", why: "Only anti-Ro is in the classification criteria (3 points).", sec: "invest" },
        { t: "Schirmer test", tier: 2, tat: 15, a: "<b>3 mm in 5 minutes.</b>", k: "key", why: "≤5 mm in 5 minutes scores 1 point.", sec: "invest" },
        { t: "FBC, ESR, IgG, C3/C4, protein electrophoresis", tier: 3, tat: 120, a: "IgG high; <b>C4 normal; no monoclonal band.</b>", k: "key", why: "Low C4 and a monoclonal band mark lymphoma risk.", sec: "invest" },
        { t: "Urine, creatinine, bicarbonate, potassium", tier: 2, tat: 60, a: "Normal.", k: "key", why: "Screens for renal tubular acidosis and nephritis.", sec: "invest" },
        { t: "Labial gland biopsy", tier: 3, tat: 120, a: "<b>Focus score 2.</b>", k: "key", why: "Focus score ≥1 scores 3 points.", sec: "invest" },
        { t: "ANA screening in everyone with tiredness", tier: 2, tat: 60, a: "—", k: "low", why: "ANA is not tested without clinical reason.", sec: "invest" }
      ] },
      { type: "choose", tag: "Classify", q: "Focus score 2, anti-Ro positive, Schirmer 3 mm. Classification score?", sec: "staging",
        teach: "2016 ACR/EULAR: focus score ≥1 = 3; anti-Ro = 3; ocular staining ≥5 = 1; Schirmer ≤5 mm = 1; unstimulated saliva ≤0.1 mL/min = 1. Score ≥4 with a dryness symptom and no exclusion = primary Sjögren. Here 3 + 3 + 1 = 7.",
        options: [
          { t: "7: primary Sjögren", ok: true, why: "3 (biopsy) + 3 (anti-Ro) + 1 (Schirmer) = 7, above the threshold of 4.", ref: "Shiboski 2017" },
          { t: "3: not Sjögren", ok: false, harm: 15, why: "Anti-Ro and Schirmer add 4 more points." },
          { t: "Cannot classify without ultrasound", ok: false, harm: 10, why: "Ultrasound is supportive but not in the adult criteria." },
          { t: "Drug-induced dryness only", ok: false, harm: 15, pit: "drug-dry", why: "Antibodies and biopsy show autoimmune disease." }
        ] },
      { type: "choose", tag: "Amitriptyline", q: "What about her amitriptyline?", sec: "scenarios",
        teach: "Review medicines that cause dryness (anticholinergics, antihistamines, antidepressants, diuretics) before or alongside diagnosis.",
        options: [
          { t: "Review and reduce or replace it: it worsens dryness", ok: true, why: "Anticholinergic drugs add to dryness.", ref: "Merck 2026" },
          { t: "Increase it for better sleep", ok: false, harm: 15, pit: "drug-dry", why: "More would dry her further." },
          { t: "Ignore: she has Sjögren anyway", ok: false, harm: 10, pit: "drug-dry", why: "Drugs still add to the dryness." },
          { t: "Add an antihistamine for sleep", ok: false, harm: 15, pit: "drug-dry", why: "Antihistamines also cause dryness." }
        ] },
      { type: "choose", tag: "Eyes and mouth", multi: true, q: "What dryness care do you start? Select all that apply.", sec: "manage",
        teach: "Preservative-free lubricating drops every 2–3 hours (carboxymethyl cellulose 1% on NEML), ointment at night; warm lid compresses; sips of water, saliva substitutes, sugar-free gum/xylitol; fluoride toothpaste and regular dental review; treat Candida.",
        options: [
          { t: "Preservative-free lubricating drops every 2–3 hours", ok: true, why: "Preservatives damage the cornea with frequent use.", ref: "BSR 2025" },
          { t: "Fluoride toothpaste, xylitol or sugar-free gum, regular dental review", ok: true, why: "Tooth decay is a major harm." },
          { t: "Treat the oral Candida", ok: true, why: "Candida thrives in a dry mouth." },
          { t: "Preserved drops every hour", ok: false, harm: 15, pit: "preserved-drops", why: "Preservatives are toxic to the cornea." }
        ] },
      { type: "choose", tag: "Pilocarpine", q: "Pilocarpine tablets are not on the NEML — only 2% eye drops for glaucoma.", sec: "drugs",
        teach: "Pilocarpine tablets if some gland function remains: start 5 mg once daily, increase to 5 mg 3–4 times a day (BSR). Avoid in asthma and angle-closure glaucoma. Side effects: sweating, urinary frequency, flushing. The 2% eye drops are not an oral treatment.",
        options: [
          { t: "Procure pilocarpine tablets: start 5 mg once daily, build up to 5 mg 3–4 times a day", ok: true, why: "Starting low reduces side effects.", ref: "BSR 2025" },
          { t: "Give the 2% pilocarpine eye drops by mouth", ok: false, harm: 25, pit: "eyedrop-oral", why: "Eye drops are not an oral product and the dose is uncontrolled." },
          { t: "Pilocarpine 50 mg three times daily", ok: false, harm: 30, why: "This is ten times the dose." },
          { t: "Prednisolone for the dry mouth", ok: false, harm: 15, pit: "routine-steroid", why: "Steroids are not for dryness." }
        ] },
      { type: "choose", tag: "HCQ", q: "Fatigue and joint pain persist. She weighs 40 kg. Hydroxychloroquine 200 mg is on the NEML.", sec: "manage",
        teach: "Hydroxychloroquine: trial for 6–12 months for fatigue, joint pain, systemic symptoms or high IgG (BSR); dose 5 mg/kg once daily (Merck): 40 kg → 200 mg. Retinal screening while on treatment; stop if no benefit.",
        options: [
          { t: "Hydroxychloroquine 200 mg once daily (5 mg/kg) for a 6–12-month trial, with retinal screening", ok: true, why: "5 mg/kg × 40 kg = 200 mg; stop if no benefit.", ref: "BSR 2025; Merck" },
          { t: "Hydroxychloroquine 2,000 mg daily", ok: false, harm: 30, why: "This is a tenfold overdose." },
          { t: "Hydroxychloroquine for life without review", ok: false, harm: 10, why: "It is a trial; stop if it does not help." },
          { t: "Rituximab first", ok: false, harm: 15, why: "Biologics are for specific severe complications." }
        ] },
      { type: "choose", tag: "Steroids?", q: "A colleague suggests prednisolone for her fatigue.", sec: "conflicts",
        teach: "Steroids: short courses for specific organ problems only, not routinely. Severe vasculitis, neuropathy or lung disease: prednisolone up to 1 mg/kg or rituximab by a specialist. Fatigue: pacing, sleep, exercise.",
        options: [
          { t: "No routine steroids: pacing, sleep and exercise for fatigue", ok: true, why: "Steroids are for specific organ-threatening disease.", ref: "BSR 2025" },
          { t: "Prednisolone 40 mg daily long term", ok: false, harm: 20, pit: "routine-steroid", why: "Long-term steroids cause harm without benefit for fatigue." },
          { t: "Pulse methylprednisolone", ok: false, harm: 20, pit: "routine-steroid", why: "Pulse steroids are not indicated for fatigue in Sjögren." },
          { t: "IV immunoglobulin", ok: false, harm: 15, why: "Not routine; only for specific complications." }
        ] },
      { type: "choose", tag: "Hard parotid", q: "Two years later her right parotid is hard and has been swollen for 8 weeks; C4 is now low.", sec: "scenarios",
        teach: "Known Sjögren with new hard parotid swelling lasting weeks: suspect lymphoma (MALT; risk about 16-fold) — urgent investigation. Low C4 is the strongest single predictor.",
        options: [
          { t: "Suspect lymphoma: urgent investigation (imaging and biopsy) with haematology", ok: true, why: "Persistent gland swelling with low C4 predicts lymphoma.", ref: "BSR 2025" },
          { t: "Antibiotics for parotitis", ok: false, harm: 20, pit: "parotid-ignored", why: "Eight weeks of hard swelling is not infection." },
          { t: "Reassure: Sjögren glands swell", ok: false, harm: 25, pit: "parotid-ignored", why: "A persistent hard parotid needs investigation." },
          { t: "Steroid trial", ok: false, harm: 20, why: "Steroids could mask lymphoma." }
        ] },
      { type: "choose", tag: "Weak, low K", q: "Another Sjögren patient has weakness, potassium 2.8 and a metabolic acidosis.", sec: "scenarios",
        teach: "Low potassium with metabolic acidosis: distal renal tubular acidosis — check urine pH; replace bicarbonate and potassium.",
        options: [
          { t: "Distal RTA: check urine pH; replace bicarbonate and potassium", ok: true, why: "dRTA occurs in Sjögren and causes hypokalaemia.", ref: "BSR 2025" },
          { t: "Potassium alone", ok: false, harm: 15, why: "The acidosis also needs bicarbonate." },
          { t: "Furosemide", ok: false, harm: 25, why: "It would lower potassium further." },
          { t: "Ignore: fatigue is part of Sjögren", ok: false, harm: 20, why: "Hypokalaemia is dangerous." }
        ] },
      { type: "choose", tag: "Pregnancy", q: "A different anti-Ro positive woman, 29, plans pregnancy.", sec: "populations",
        teach: "Anti-Ro (± anti-La) pregnancy: congenital heart block in about 1.8%. Consider HCQ in pregnancy (offer after a previous affected baby); aspirin if high pre-eclampsia risk; fetal heart monitoring; refer urgently if heart block is found.",
        options: [
          { t: "Counsel on heart block (~1.8%), consider hydroxychloroquine, plan fetal heart monitoring", ok: true, why: "Early detection of heart block allows urgent care.", ref: "BSR 2025" },
          { t: "Advise against pregnancy", ok: false, harm: 15, why: "Most pregnancies go well with monitoring." },
          { t: "No special care", ok: false, harm: 20, why: "Fetal heart monitoring is needed." },
          { t: "Stop all drugs including hydroxychloroquine", ok: false, harm: 15, why: "HCQ is considered in pregnancy." }
        ] }
    ],
    debrief: "<ul><li>Dry eyes/mouth: review anticholinergic drugs first; then anti-Ro, Schirmer, lip biopsy; score ≥4 = primary Sjögren (biopsy 3 + anti-Ro 3 + Schirmer 1 = 7).</li><li>Preservative-free drops every 2–3 h; fluoride, xylitol, dental review; treat Candida.</li><li>Pilocarpine tablets 5 mg once daily → 3–4 times daily (not on NEML; never the eye drops by mouth).</li><li>HCQ 5 mg/kg (40 kg = 200 mg) 6–12-month trial; no routine steroids.</li><li>Hard persistent parotid + low C4 = lymphoma until proven otherwise. Low K + acidosis = dRTA.</li><li>Anti-Ro pregnancy: heart block ~1.8%, HCQ, fetal monitoring.</li></ul>"
  });

  /* ===================== 5. Huntington disease: movements, mood and the family question ===================== */
  add({
    id: "hd-chorea-depressed-father", chapter: "huntington-disease", chapterTitle: "Huntington Disease",
    title: "Restless hands and a heavy heart", teaser: "A 38-year-old has started making jerky movements and has become low and withdrawn. His father 'went mad' and died at 50. There is no cure. The consultant's work is the right drug for this patient, preventing a suicide, and helping a family decide whether they want to know.", specialty: "Neurology / Psychiatry", hue: 260, level: 3, diff: 5, band: 6,
    badge: "Treat the Person, Not the Gene", diagnosis: "Huntington disease (CAG 44) with chorea and depression",
    patient: "Man, 38 years", setting: "National referral hospital, Thimphu (JDWNRH)",
    vitals: { Pulse: "84", BP: "122/78", Temp: "36.8 °C", Mood: "low" }, start: 70, target: 136,
    decay: { grace: 131, every: 15, drop: 2, why: "Untreated depression in Huntington disease carries a high suicide risk." },
    objectives: [
      { t: "Recognise Huntington disease, exclude mimics and counsel before testing", stages: [3, 4] },
      { t: "Protect him from suicide and choose chorea treatment by mood", stages: [5, 6, 7] },
      { t: "Plan ahead and support the family's choices about testing", stages: [8, 9, 10] },
      { t: "Manage side effects", stages: [11] }
    ],
    pitfalls: [
      { id: "vmat-depressed", t: "Giving a VMAT-2 inhibitor to a depressed patient." },
      { id: "no-counsel", t: "Genetic testing without counselling." },
      { id: "no-suicide-q", t: "Not asking about suicide." },
      { id: "late-planning", t: "Leaving care planning until he has lost capacity." }
    ],
    intro: "<p>A <b>38-year-old man</b> has had <b>jerky, restless movements</b> of his hands and face for a year, and for 6 months has been <b>low, withdrawn and irritable</b>. His <b>father 'went mad'</b> in his forties and died at 50.</p>",
    stages: [
      { type: "history", q: "Take the history (with his wife).", hint: "Each step takes about 1 minute.", items: [
        { t: "Mood and thoughts of death", a: "<b>Low mood, no pleasure; says the family would be better off without him.</b>", k: "key", min: 1, why: "Suicide is much commoner in Huntington disease — ask at every visit.", sec: "presentation" },
        { t: "Family history", a: "<b>Father: movements, personality change, died at 50.</b> A grandmother similar.", k: "key", min: 1, why: "Autosomal dominant inheritance through generations.", sec: "overview" },
        { t: "Medicines and drugs", a: "<b>No antipsychotics, levodopa or other drugs.</b>", k: "key", min: 1, why: "Drug-induced movements must be excluded.", sec: "ddx" },
        { t: "Liver disease, jaundice", a: "None.", k: "ok", min: 1, why: "Wilson disease is a mimic in younger patients.", sec: "ddx" }
      ] },
      { type: "exam", q: "Examine him.", hint: "Each step takes about 1 minute.", items: [
        { t: "Movements", a: "<b>Chorea of face and hands</b>; cannot be suppressed.", k: "key", min: 1, why: "Unsuppressible chorea; true tics can be briefly suppressed.", sec: "presentation" },
        { t: "Motor impersistence and eye movements", a: "<b>Cannot keep the tongue out; head-thrusts to move eyes.</b>", k: "key", min: 1, why: "Motor impersistence and oculomotor apraxia are typical.", sec: "presentation" },
        { t: "Cognition", a: "Slowed thinking; mild executive difficulty.", k: "ok", min: 1, why: "Cognitive decline progresses.", sec: "presentation" }
      ] },
      { type: "tests", q: "Order tests.", items: [
        { t: "Slit-lamp, LFTs, ceruloplasmin", tier: 3, tat: 120, a: "No KF rings; normal.", k: "key", why: "Wilson disease must be excluded in young chorea.", sec: "ddx" },
        { t: "CT/MRI brain", tier: 3, tat: 120, a: "<b>Caudate atrophy.</b>", k: "key", why: "Caudate atrophy supports Huntington disease.", sec: "invest" },
        { t: "CAG repeat test (after counselling and consent; overseas lab)", tier: 3, tat: 120, a: "<b>44 repeats.</b>", k: "key", why: "≥40 repeats means full penetrance.", sec: "invest" },
        { t: "TSH, glucose, FBC", tier: 2, tat: 60, a: "Normal.", k: "ok", why: "Basic tests exclude other causes.", sec: "invest" }
      ] },
      { type: "choose", tag: "Diagnosis", q: "What is the diagnosis?", sec: "overview",
        teach: "Chorea, motor impersistence, oculomotor apraxia, psychiatric change around 35–40, family history, caudate atrophy and CAG ≥40 = Huntington disease.",
        options: [
          { t: "Huntington disease", ok: true, why: "Typical features with CAG 44.", ref: "Merck 2026" },
          { t: "Tardive dyskinesia", ok: false, harm: 15, why: "He has never taken antipsychotics." },
          { t: "Wilson disease", ok: false, harm: 15, why: "No KF rings, normal liver tests." },
          { t: "Primary depression with a tic disorder", ok: false, harm: 15, why: "Chorea cannot be suppressed and CAG is 44." }
        ] },
      { type: "choose", tag: "Counselling", q: "Why was he counselled before the CAG test?", sec: "conflicts",
        teach: "Genetic testing is offered only after counselling — the result is life-changing for him and his children (50% each).",
        options: [
          { t: "The result is life-changing and affects his children (50% risk each)", ok: true, why: "Counselling prepares the person and family.", ref: "Merck 2026" },
          { t: "Counselling is optional", ok: false, harm: 15, pit: "no-counsel", why: "Testing without counselling causes harm." },
          { t: "To decide the treatment dose", ok: false, harm: 10, why: "Treatment is symptomatic and does not depend on the count." },
          { t: "To avoid telling the family", ok: false, harm: 10, why: "Counselling helps the family decide openly." }
        ] },
      { type: "choose", tag: "Suicide", q: "He says the family would be better off without him.", sec: "glance",
        teach: "Suicide risk is much higher than in the general population — ask at every visit; treat depression; safety plan with the family.",
        options: [
          { t: "Ask directly about plans and means, make a safety plan with his wife, treat the depression", ok: true, why: "Asking is safe and protective.", ref: "Merck 2026" },
          { t: "Avoid the topic to protect him", ok: false, harm: 25, pit: "no-suicide-q", why: "Asking does not cause suicide; not asking misses it." },
          { t: "Reassure and review in 6 months", ok: false, harm: 25, pit: "no-suicide-q", why: "Expressed hopelessness needs suicide assessment today, not in 6 months." },
          { t: "Start tetrabenazine for the movements", ok: false, harm: 25, pit: "vmat-depressed", why: "It worsens depression and suicidality." }
        ] },
      { type: "choose", tag: "Chorea", q: "His chorea is distressing. Tetrabenazine is not on the NEML; risperidone, haloperidol and olanzapine are.", sec: "manage",
        teach: "VMAT-2 inhibitors are first line for chorea but must be avoided in depression. Antipsychotics (haloperidol, risperidone, olanzapine, chlorpromazine) are the alternative first line when depressed — and are what Bhutan stocks.",
        options: [
          { t: "An antipsychotic (e.g. risperidone), titrated to effect or side effects", ok: true, why: "Antipsychotics suit a depressed patient and are on the NEML.", ref: "Merck 2026" },
          { t: "Tetrabenazine through special procurement", ok: false, harm: 25, pit: "vmat-depressed", why: "VMAT-2 inhibitors worsen depression and suicidality." },
          { t: "Levodopa", ok: false, harm: 20, why: "Levodopa can cause chorea." },
          { t: "No treatment: chorea is harmless", ok: false, harm: 10, why: "Distressing chorea is worth treating." }
        ] },
      { type: "choose", tag: "Mood", q: "How do you treat his depression?", sec: "manage",
        teach: "SSRIs (e.g. fluoxetine) for depression, anxiety, obsessive-compulsive symptoms and impulsive behaviour.",
        options: [
          { t: "An SSRI such as fluoxetine, with close follow-up", ok: true, why: "SSRIs treat mood and impulsivity in Huntington disease.", ref: "Merck 2026" },
          { t: "No treatment: depression is expected", ok: false, harm: 20, why: "Depression is treatable and drives suicide risk." },
          { t: "Tetrabenazine", ok: false, harm: 25, pit: "vmat-depressed", why: "VMAT-2 inhibitors such as tetrabenazine worsen depression and suicidality." },
          { t: "Benzodiazepines long term", ok: false, harm: 15, why: "SSRIs, not long-term benzodiazepines, are the treatment for his depression." }
        ] },
      { type: "choose", tag: "Plan ahead", q: "When should end-of-life wishes be discussed?", sec: "manage",
        teach: "Discuss end-of-life care early, while the person can decide; physiotherapy, speech and swallowing, nutrition, home safety and carer support.",
        options: [
          { t: "Now, while he has capacity, and revisit as the disease progresses", ok: true, why: "He loses capacity as dementia advances.", ref: "Merck 2026" },
          { t: "Only when he cannot swallow", ok: false, harm: 20, pit: "late-planning", why: "By then he may not be able to decide." },
          { t: "Never: it upsets families", ok: false, harm: 20, pit: "late-planning", why: "Early planning respects his wishes." },
          { t: "Let the family decide later", ok: false, harm: 15, pit: "late-planning", why: "His own wishes should guide care." }
        ] },
      { type: "choose", tag: "Daughter", q: "His 20-year-old daughter asks for the test 'just to know'.", sec: "scenarios",
        teach: "Adult child asks for a test: genetic counselling first; respect the choice not to know. Offer counselling and testing to first-degree relatives, especially those planning children.",
        options: [
          { t: "Genetic counselling first; respect whatever she decides, including not to know", ok: true, why: "Predictive testing is her choice after counselling.", ref: "Merck 2026" },
          { t: "Test her today", ok: false, harm: 20, pit: "no-counsel", why: "Testing without counselling causes harm." },
          { t: "Refuse: she is too young", ok: false, harm: 10, why: "An adult may choose testing after counselling." },
          { t: "Tell her she certainly has it", ok: false, harm: 25, why: "Her risk is 50%, not certain." }
        ] },
      { type: "choose", tag: "37 repeats", q: "A different person's result is 37 repeats.", sec: "invest",
        teach: "CAG ≤26 normal; 27–35 normal but unstable (children at risk); 36–39 abnormal with variable penetrance; ≥40 full penetrance.",
        options: [
          { t: "Abnormal with variable penetrance: counsel carefully", ok: true, why: "36–39 may or may not cause disease.", ref: "Merck 2026" },
          { t: "Normal", ok: false, harm: 15, why: "A count of 36–39 is abnormal with variable penetrance, not normal." },
          { t: "Certain to develop full disease", ok: false, harm: 15, why: "Penetrance is variable at 36–39." },
          { t: "Start treatment now", ok: false, harm: 15, why: "There is no preventive treatment; counselling is needed." }
        ] },
      { type: "choose", tag: "Akathisia", q: "Another patient on tetrabenazine paces restlessly and cannot sit.", sec: "scenarios",
        teach: "Restless and pacing on tetrabenazine = akathisia — reduce the dose or switch. Side effects also include sedation and parkinsonism.",
        options: [
          { t: "Akathisia: reduce the dose or switch", ok: true, why: "Akathisia is a VMAT-2 inhibitor side effect.", ref: "Merck 2026" },
          { t: "Increase tetrabenazine: chorea is worse", ok: false, harm: 20, why: "More drug worsens akathisia." },
          { t: "Add haloperidol on top", ok: false, harm: 15, why: "Adding drugs without addressing the cause worsens side effects." },
          { t: "Ignore it", ok: false, harm: 15, why: "Akathisia is distressing and treatable." }
        ] }
    ],
    debrief: "<ul><li>Chorea + psychiatric change + family history → exclude drugs and Wilson; counsel, then CAG test (≥40 full penetrance; 36–39 variable).</li><li>Ask about suicide at every visit; safety plan; SSRI for mood.</li><li>Chorea: VMAT-2 inhibitor first only if NOT depressed; if depressed, an antipsychotic (risperidone, haloperidol, olanzapine — on NEML).</li><li>Discuss end-of-life wishes early; multidisciplinary support.</li><li>Relatives: counselling first; respect the right not to know.</li><li>Akathisia on tetrabenazine: reduce or switch.</li></ul>"
  });
})();
