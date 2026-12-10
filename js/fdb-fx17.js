/* Clinical Disease Guide — Drug monograph database, batch FX-17 (10 Dec 2026): indigo-carmine, diatrizoic-acid, iotalamic-acid, porfimer-sodium, fludeoxyglucose-18f.
   Remaining index drugs with current labels. Sources: FDA labels (DailyMed set IDs) unless tagged otherwise.
   Same rules as js/fdb-a2.js. Uses FDB_M from js/fdb-a2.js (must load after it). */
(function () { // FX-17 scope
const NEML_SRC = ["BT-NEML", "National Essential Medicines List 2025 — Ministry of Health, Bhutan", ""];
const ISMP_SRC = ["ISMP", "ISMP list of high-alert medications in acute care settings — ISMP/ECRI", "https://home.ecri.org/blogs/guidance-insights-tools/high-alert-medications-in-acute-care-settings"];
const CU_DM = id => "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=" + id;
const notBT = (alt) => ({ neml: "Not on the Bhutan NEML 2025 [BT-NEML]." + (alt ? " " + alt : ""), strengths: "Not available through the Bhutan formulary.", stg: "Not in Bhutan STG 2024 [BT-STG]." });
const LD = "Animal LD50: Not established in primary source. [NEP]";
const ADULT = { min_age_months: 216, max_age_months: null, min_weight_kg: null, max_weight_kg: null };
const pop = (a, b, w1, w2) => ({ min_age_months: a, max_age_months: b, min_weight_kg: w1, max_weight_kg: w2 });
const ONC = "High-alert medication (antineoplastic agent) [ISMP]";

FDB_M("indigo-carmine", {
  inn: "Indigo carmine", atc: "V04CH02", cls: "Diagnostic dye (indigotindisulfonate sodium)",
  linked: ["methylthioninium-chloride"],
  forms: ["Injection 40 mg/5 mL (8 mg/mL) ampoule [FDA]."],
  moa: "Excreted by the kidneys, colouring urine blue so ureteric jets can be seen at cystoscopy [UNVERIFIED-KNOWLEDGE].",
  pk: ["Blue colour at ureteric orifices within 4–9 min [FDA]."],
  ind: { adult: ["Visualisation aid for cystoscopic check of ureteric integrity after urological or gynaecological surgery [FDA]."], paed: ["Not established [FDA]."] },
  adult: [["Ureteric patency check", "5 mL (40 mg) IV over 1 minute; draw up through a ≤ 5 micron filter; use immediately [FDA]."], ["Monitoring", "BP and heart rhythm during and after injection [FDA]."]],
  paed: { tiers: ["Not established [FDA]."], transition: "Adults.", calcNote: "Fixed 5 mL." },
  adj: { other: "Can falsely lower SpO₂ readings [FDA]." },
  tox: { human: "No data [NEP].", animal: LD, manage: "Supportive [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Hypersensitivity to indigotindisulfonate [FDA]."],
  ae: { common: ["Blue urine; transient BP change [UNVERIFIED-KNOWLEDGE]."], serious: ["Severe cardiovascular reactions: cardiac arrest, arrhythmia, AV block, hypotension, hypertension, bradycardia, tachycardia [FDA]", "Anaphylaxis [FDA]"] },
  monitor: ["BP and ECG during and after injection [FDA]."],
  local: notBT(),
  calc: [
    { drug: "indigo-carmine", indication_id: "adult", label: "Cystoscopy — 40 mg (5 mL) IV over 1 min", route: "IV", population: ADULT,
      basis: "fixed", dose: { value: 40, unit: "mg", per: "dose" }, interval_h: null, caps: { max_single: 40, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "ampoule", strength: 8, unit: "mg/mL" }], rounding: "5 mL", flags: ["Filter needle ≤ 5 micron", "Monitor BP and rhythm"], sources: ["FDA"] }
  ],
  sources: [["FDA", "BLUDIGO (indigotindisulfonate sodium) injection — Provepharm, label effective 2025-11-11", CU_DM("73f246c4-b127-452e-856f-134b56cb8870")], NEML_SRC],
  dose: { tagline: "Blue dye to check the ureters at cystoscopy — 5 mL (40 mg) IV over 1 minute with BP/ECG monitoring.",
    adult: [{ ind: "Ureteric check", text: "5 mL IV over 1 min.", calc: ["adult"] }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("diatrizoic-acid", {
  inn: "Diatrizoic acid", atc: "V08AA01", cls: "Ionic water-soluble iodinated contrast (oral/rectal)",
  linked: ["iohexol", "iopromide"],
  forms: ["Oral/rectal solution: diatrizoate meglumine 660 mg + diatrizoate sodium 100 mg per mL (Gastrografin) [FDA]."],
  moa: "Iodine-containing contrast that outlines the gut on X-ray [UNVERIFIED-KNOWLEDGE].",
  pk: ["Little absorbed from an intact gut [UNVERIFIED-KNOWLEDGE]."],
  ind: { adult: ["Radiographic examination of oesophagus, stomach, proximal small bowel and colon, esp. when barium is unsuitable [FDA]."], paed: ["Same; keep IV access in infants and cachectic patients [FDA]."] },
  adult: [["Oral", "30–90 mL (11–33 g iodine) by examination and size [FDA]."], ["Enema", "240 mL in 1,000 mL tap water [FDA]."], ["Not for injection", "Oral or rectal only [FDA]."]],
  paed: { tiers: ["< 5 years oral: 30 mL; 5–10 years: 60 mL (may dilute 1:1) [FDA].", "Enema: < 5 y 1:5 in tap water; > 5 y 90 mL in 500 mL water [FDA]."], transition: "Adult volumes.", calcNote: "Volume by exam — no calculator." },
  adj: { other: "Hypertonic — undiluted use can cause hypovolaemia and hypotension from gut fluid loss; a 1:4.6 dilution is about isotonic [FDA]." },
  tox: { human: "Aspiration can cause pulmonary oedema [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "Supportive [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Hypersensitivity to Gastrografin [FDA]."],
  ae: { common: ["Nausea, vomiting, diarrhoea [FDA]."], serious: ["Urticaria, hypoxia, acute dyspnoea, tachyarrhythmia [FDA]", "Colonic mucosal injury with undiluted or extemporaneous doses [FDA]", "Hyperthyroidism (iodine load) [FDA]"] },
  monitor: ["Hydration in infants [UNVERIFIED-KNOWLEDGE]."],
  local: notBT(),
  calc: [],
  sources: [["FDA", "GASTROGRAFIN (diatrizoate meglumine and diatrizoate sodium) solution — Bracco (NDA011245), label effective 2021-10-04", CU_DM("8c2340e4-2b42-45dc-8fac-9960e8172547")], NEML_SRC],
  dose: { tagline: "Water-soluble oral/rectal contrast for gut X-rays — 30–90 mL by mouth; dilute for enemas.",
    adult: [{ ind: "Oral", text: "30–90 mL." }, { ind: "Enema", text: "240 mL in 1 L water." }],
    child: [{ ind: "< 5 y / 5–10 y", text: "30 mL / 60 mL orally." }] }
});

FDB_M("iotalamic-acid", {
  inn: "Iotalamic acid", atc: "V08AA04", cls: "Ionic iodinated contrast (iothalamate meglumine)",
  linked: ["diatrizoic-acid", "iohexol"],
  forms: ["Cysto-Conray II 17.2% w/v solution for retrograde use [FDA].", "Conray 43 (43% w/v) [FDA]."],
  moa: "Iodine contrast that outlines the bladder and urethra [UNVERIFIED-KNOWLEDGE].",
  pk: ["—"],
  ind: { adult: ["Retrograde cystography and cystourethrography [FDA]."], paed: ["Same; concentration by size and age [FDA]."] },
  adult: [["Cystography", "Instil by gravity or syringe through a sterile catheter; avoid excess pressure; concentration and volume by size, age and technique [FDA]."]],
  paed: { tiers: ["Concentration by size and age [FDA]."], transition: "Same.", calcNote: "Procedure-based — no calculator." },
  adj: { other: "Laxative the night before unless contraindicated [FDA]." },
  tox: { human: "—", animal: LD, manage: "Supportive [UNVERIFIED-KNOWLEDGE]." },
  contra: ["See warning on inadvertent intrathecal use [FDA]."],
  ae: { common: ["Bladder or ureter irritation [FDA]."], serious: ["Intravascular entry can cause systemic contrast reactions [FDA]", "Inadvertent intrathecal use: death, seizures, cerebral haemorrhage, coma, paralysis [FDA]"] },
  monitor: ["Signs of contrast reaction [UNVERIFIED-KNOWLEDGE]."],
  local: notBT(),
  calc: [],
  sources: [["FDA", "CYSTO-CONRAY II (iothalamate meglumine) — Liebel-Flarsheim (NDA017057), label effective 2020-12-31", CU_DM("8841ab4d-674d-4beb-88a5-13e35f6005cc")], NEML_SRC],
  dose: { tagline: "Iodinated contrast instilled into the bladder for cystography — not for injection or intrathecal use.",
    boxedTitle: "NOT FOR INTRAVASCULAR ADMINISTRATION",
    boxed: "NOT FOR INTRAVASCULAR ADMINISTRATION. NOT FOR INTRATHECAL USE.",
    adult: [{ ind: "Cystography", text: "Instil via catheter; volume by technique." }],
    child: [{ ind: "Cystography", text: "Concentration by size and age." }] }
});

FDB_M("porfimer-sodium", {
  inn: "Porfimer sodium", atc: "L01XD01", cls: "Photosensitiser for photodynamic therapy", risk: ONC,
  linked: [],
  forms: ["Powder for injection 75 mg vial; reconstitute with 31.8 mL (2.5 mg/mL) [FDA]."],
  moa: "Retained in tumour; laser light activates it to produce cytotoxic oxygen radicals [FDA].",
  pk: ["—"],
  ind: { adult: ["Palliation of obstructing oesophageal cancer [FDA].", "Microinvasive or obstructing endobronchial NSCLC [FDA].", "High-grade dysplasia in Barrett's oesophagus without oesophagectomy [FDA]."], paed: ["Not established [FDA]."] },
  adult: [["All indications", "2 mg/kg IV over 3–5 min, then laser light 40–50 h later [FDA]."], ["Light dose", "Oesophageal 300 J/cm; endobronchial 200 J/cm; Barrett's HGD 130 J/cm (repeat 50 J/cm); second light 96–120 h if needed [FDA]."], ["Light protection", "Avoid sunlight and bright indoor light ≥ 30 days; dark glasses (< 4% transmittance) [FDA]."]],
  paed: { tiers: ["Not established [FDA]."], transition: "Adults.", calcNote: "2 mg/kg." },
  adj: { other: "Allow 2–4 weeks between PDT and radiotherapy [FDA]." },
  tox: { human: "—", animal: LD, manage: "Protect from light [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Porphyria [FDA].", "Tracheo- or broncho-oesophageal fistula [FDA].", "Tumour eroding into a major blood vessel [FDA].", "Not for emergency treatment of severe airway obstruction [FDA]."],
  ae: { common: ["Oesophageal: anaemia, pleural effusion, pyrexia, constipation, nausea, chest pain, abdominal pain, dyspnoea, photosensitivity, pneumonia, vomiting [FDA]."], serious: ["Gastro-oesophageal fistula and perforation [FDA]", "Pulmonary and GI haemorrhage [FDA]", "Photosensitivity and ocular sensitivity [FDA]"] },
  monitor: ["Airway after endobronchial PDT; light exposure [UNVERIFIED-KNOWLEDGE]."],
  local: notBT(),
  calc: [
    { drug: "porfimer-sodium", indication_id: "adult", label: "PDT — 2 mg/kg IV (light 40–50 h later)", route: "IV", population: ADULT,
      basis: "mg_per_kg", dose: { value: 2, unit: "mg", per: "dose" }, interval_h: null, divided_doses: 1, caps: {}, weight_basis: "actual",
      formulations: [{ form: "vial (reconstituted)", strength: 2.5, unit: "mg/mL" }], rounding: "Nearest 0.1 mL", flags: ["Inject over 3–5 min", "Avoid light ≥ 30 days"], sources: ["FDA"] }
  ],
  sources: [["FDA", "PHOTOFRIN (porfimer sodium) for injection — Pinnacle Biologics (NDA020451), label effective 2026-04-28", CU_DM("5c4841b4-fbc0-4163-8ee1-cb28629cbfbf")], ISMP_SRC, NEML_SRC],
  dose: { tagline: "Photodynamic therapy for oesophageal/endobronchial cancer and Barrett's dysplasia — 2 mg/kg IV, laser 40–50 h later.",
    adult: [{ ind: "PDT", text: "2 mg/kg IV once.", calc: ["adult"] }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("fludeoxyglucose-18f", {
  inn: "Fludeoxyglucose (18F)", atc: "V09IX04", cls: "PET radiopharmaceutical (glucose analogue)",
  linked: [],
  forms: ["Injection 0.74–14.8 GBq/mL (20–400 mCi/mL) multiple-dose vial [FDA]."],
  moa: "Taken up like glucose and trapped in metabolically active cells, shown on PET [UNVERIFIED-KNOWLEDGE].",
  pk: ["F-18 physical half-life 109.8 min [FDA]."],
  ind: { adult: ["Oncology: abnormal glucose metabolism in known or suspected cancer [FDA].", "Cardiology: viable myocardium with LV dysfunction [FDA].", "Neurology: epileptic foci [FDA]."], paed: ["Neurology (epileptic foci) [FDA]."] },
  adult: [["All settings", "5–10 mCi (185–370 MBq) IV; image from 40 min (static 30–100 min) [FDA]."], ["Preparation", "Fast 4–6 h (oncology, neurology); ensure normoglycaemia; cardiology: 50–75 g glucose beforehand [FDA]."], ["Radiation", "Assay in a dose calibrator; use the smallest dose needed [FDA]."]],
  paed: { tiers: ["Neurology: 2.6 mCi (96.2 MBq) IV; weight-based adjustment not determined [FDA]."], transition: "Adult activity.", calcNote: "Activity (mCi/MBq) — no calculator." },
  adj: { other: "Blood glucose abnormalities may spoil images [FDA]." },
  tox: { human: "Radiation exposure [FDA].", animal: LD, manage: "Hydrate and void often [UNVERIFIED-KNOWLEDGE]." },
  contra: ["None [FDA]."],
  ae: { common: ["Rare hypersensitivity: itch, oedema, rash [FDA]."], serious: ["Radiation risk, esp. children [FDA]"] },
  monitor: ["Blood glucose before injection [FDA]."],
  local: notBT(),
  calc: [],
  sources: [["FDA", "FLUDEOXYGLUCOSE F 18 injection — BAMF Health (ANDA216125), label effective 2026-07-17", CU_DM("347c6beb-499e-af61-e063-6394a90a6011")], NEML_SRC],
  dose: { tagline: "FDG PET tracer for cancer, myocardial viability and epilepsy — 5–10 mCi (185–370 MBq) IV.",
    adult: [{ ind: "PET", text: "5–10 mCi (185–370 MBq) IV." }],
    child: [{ ind: "Epilepsy PET", text: "2.6 mCi (96.2 MBq) IV." }] }
});


})();
/* Brands (PharmEasy India, MedEx Bangladesh), 2026-12-10 */
(function(){ const B = {};
  Object.entries(B).forEach(([id,b]) => { if (window.FDB && window.FDB[id] && !((window.FDB[id].brands||{}).IN||[]).length) window.FDB[id].brands = b; }); })();
