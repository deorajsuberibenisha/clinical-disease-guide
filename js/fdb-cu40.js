/* Clinical Disease Guide — Drug monograph database, batch CU-40 (10 Dec 2026): bromazepam, flunarizine, nadroparin, trimebutine, pinaverium.
   Common non-US/UK drugs: Health Canada product monographs (Drug Product Database, pdf.hres.ca).
   Same rules as js/fdb-a2.js. Uses FDB_M from js/fdb-a2.js (must load after it). */
(function () { // CU-40 scope
const NEML_SRC = ["BT-NEML", "National Essential Medicines List 2025 — Ministry of Health, Bhutan", ""];
const ISMP_SRC = ["ISMP", "ISMP list of high-alert medications in acute care settings — ISMP/ECRI", "https://home.ecri.org/blogs/guidance-insights-tools/high-alert-medications-in-acute-care-settings"];
const HC = id => "https://pdf.hres.ca/dpd_pm/" + id + ".PDF";
const notBT = (alt) => ({ neml: "Not on the Bhutan NEML 2025 [BT-NEML]." + (alt ? " " + alt : ""), strengths: "Not available through the Bhutan formulary.", stg: "Not in Bhutan STG 2024 [BT-STG]." });
const LD = "Animal LD50: Not established in primary source. [NEP]";
const ADULT = { min_age_months: 216, max_age_months: null, min_weight_kg: null, max_weight_kg: null };
const pop = (a, b, w1, w2) => ({ min_age_months: a, max_age_months: b, min_weight_kg: w1, max_weight_kg: w2 });

FDB_M("bromazepam", {
  inn: "Bromazepam", atc: "N05BA08", cls: "Benzodiazepine anxiolytic", risk: "Standard",
  linked: ["diazepam", "lorazepam", "alprazolam", "clonazepam"],
  forms: ["Tablets 1.5, 3, 6 mg [HC-PM]."],
  moa: "Enhances GABA-A receptor activity [UNVERIFIED-KNOWLEDGE].",
  pk: ["Accumulates — prone to oversedation in older people [HC-PM]."],
  ind: { adult: ["Short-term symptomatic relief of excessive anxiety [HC-PM]."], paed: ["Not recommended under 18 [HC-PM]."] },
  adult: [["Anxiety", "Start 6–18 mg/day in equally divided doses; usual range 6–30 mg/day; limited experience up to 60 mg [HC-PM]."], ["Duration", "Review after 1 week; supply 1 week at first; no automatic renewals; taper to stop [HC-PM]."], ["Over 50, elderly, debilitated", "Start ≤ 3 mg/day in divided doses; avoid long-term use in the elderly [HC-PM]."]],
  paed: { tiers: ["Not recommended under 18 [HC-PM]."], transition: "Adults.", calcNote: "Fixed." },
  adj: { hepatic: "Contraindicated in severe hepatic impairment [HC-PM].", other: "Avoid with opioids unless no alternative — lowest doses, shortest time [HC-PM]." },
  tox: { human: "Drowsiness, ataxia, dysarthria, nystagmus; with other depressants: areflexia, apnoea, hypotension, coma [HC-PM].", animal: LD, manage: "Supportive; activated charcoal within 1–2 h with airway protection; consider other drugs taken [HC-PM]." },
  contra: ["Hypersensitivity to benzodiazepines [HC-PM].", "Myasthenia gravis; severe respiratory insufficiency; sleep apnoea [HC-PM].", "Severe hepatic impairment; narrow-angle glaucoma [HC-PM]."],
  ae: { common: ["Drowsiness, fatigue, ataxia, dizziness [UNVERIFIED-KNOWLEDGE]."], serious: ["Respiratory depression with opioids [HC-PM]", "Dependence, abuse, withdrawal [HC-PM]", "Falls and fractures in the elderly [HC-PM]"] },
  monitor: ["Sedation, misuse, falls; taper plan [HC-PM]."],
  local: notBT("Diazepam per NEML."),
  calc: [
    { drug: "bromazepam", indication_id: "adult", label: "Anxiety — 6–18 mg/day divided (2–3 doses), short term", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 6, value_max: 18, unit: "mg", per: "day" }, divided_doses: 3, interval_h: 8, caps: { max_daily: 30, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "tablet", strength: 3, unit: "mg" }], rounding: "Nearest ½ tablet (1.5 mg)",
      flags: ["Over 50 / elderly: start ≤ 3 mg/day", "Review at 1 week; taper to stop", "Avoid with opioids"], sources: ["HC-PM"] }
  ],
  sources: [["HC-PM", "APO-BROMAZEPAM (bromazepam tablets) — Health Canada product monograph, revised 18 Oct 2022", HC("00067862")], NEML_SRC],
  dose: { tagline: "Benzodiazepine for short-term anxiety — 6–18 mg/day divided (≤ 3 mg/day if over 50); review weekly, taper off.",
    cautionTitle: "Serious warnings (Health Canada)",
    caution: "The use of benzodiazepines, including bromazepam, can lead to abuse, misuse, addiction, physical dependence and withdrawal reactions. Benzodiazepines can produce severe or life-threatening withdrawal symptoms; avoid abrupt discontinuation or rapid dose reduction. Concomitant use with opioids may result in profound sedation, respiratory depression, coma, and death [HC-PM].",
    adult: [{ ind: "Anxiety", text: "6–18 mg/day divided; max usual 30 mg.", calc: ["adult"] }],
    child: [{ ind: "—", text: "Not under 18." }] }
});

FDB_M("flunarizine", {
  inn: "Flunarizine", atc: "N07CA03", cls: "Calcium-entry blocker (migraine prophylaxis, vertigo)", risk: "Standard",
  linked: ["propranolol", "topiramate", "cinnarizine", "amitriptyline"],
  forms: ["Capsules 5 mg (as hydrochloride) [HC-PM]."],
  moa: "Selective calcium-entry blocker with antihistamine activity [UNVERIFIED-KNOWLEDGE].",
  pk: ["Half-life about 19 days [HC-PM]."],
  ind: { adult: ["Prophylaxis of frequent, severe migraine when other treatment failed or not tolerated; not for acute attacks [HC-PM].", "Vestibular vertigo in some countries [UNVERIFIED-KNOWLEDGE]."], paed: ["Not authorised under 18 in Canada [HC-PM]."] },
  adult: [["Migraine prophylaxis (< 65 y)", "10 mg once daily at night [HC-PM]."], ["Review", "Stop if no benefit at 3 months, or with depression or extrapyramidal effects; monitor closely beyond 6 months [HC-PM]."], ["Drug holidays", "Two drug-free days a week may reduce adverse effects [HC-PM]."]],
  paed: { tiers: ["Not authorised under 18 [HC-PM]."], transition: "Adults.", calcNote: "Fixed." },
  adj: { other: "Over 65: safety not established [HC-PM]." },
  tox: { human: "Sedation, asthenia; up to 600 mg: sedation, confusion, agitation, tachycardia [HC-PM].", animal: LD, manage: "No antidote; activated charcoal if appropriate [HC-PM]." },
  contra: ["Hypersensitivity [HC-PM].", "History of depression [HC-PM].", "Parkinsonism or other extrapyramidal disorders [HC-PM]."],
  ae: { common: ["Drowsiness, weight gain, increased appetite [UNVERIFIED-KNOWLEDGE]."], serious: ["Depression [HC-PM]", "Extrapyramidal symptoms, parkinsonism [HC-PM]"] },
  monitor: ["Mood and movement disorders, especially after 6 months [HC-PM]."],
  local: notBT("Propranolol/amitriptyline for migraine prophylaxis per NEML."),
  calc: [
    { drug: "flunarizine", indication_id: "adult", label: "Migraine prophylaxis — 10 mg at night", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 10, unit: "mg", per: "dose" }, interval_h: 24, caps: { max_single: 10, max_daily: 10, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "capsule", strength: 5, unit: "mg", whole: true }], rounding: "2 capsules at night",
      flags: ["Under 65 years", "Stop if no response at 3 months", "Not with depression or parkinsonism"], sources: ["HC-PM"] }
  ],
  sources: [["HC-PM", "FLUNARIZINE (flunarizine hydrochloride capsules) — Health Canada product monograph, revised 15 Feb 2022", HC("00064788")], NEML_SRC],
  dose: { tagline: "Migraine preventive — 10 mg at night; stop if no help by 3 months or if depression or parkinsonism appears.",
    adult: [{ ind: "Migraine prophylaxis", text: "10 mg at night.", calc: ["adult"] }],
    child: [{ ind: "—", text: "Not authorised." }] }
});

FDB_M("nadroparin", {
  inn: "Nadroparin", atc: "B01AB06", cls: "Low-molecular-weight heparin", risk: "High-alert — anticoagulants are on the ISMP list of high-alert medications [ISMP]",
  linked: ["enoxaparin", "dalteparin", "heparin", "fondaparinux", "protamine"],
  forms: ["Prefilled syringes 9,500 anti-Xa IU/mL (Fraxiparine; 0.3–1 mL) [HC-PM].", "Forte 19,000 anti-Xa IU/mL [HC-PM]."],
  moa: "Antithrombin-mediated anti-Xa activity [UNVERIFIED-KNOWLEDGE].",
  pk: ["Renally excreted; anti-Xa prolonged in renal impairment [HC-PM].", "Not interchangeable unit-for-unit with heparin or other LMWHs [HC-PM]."],
  ind: { adult: ["VTE prophylaxis: general and orthopaedic surgery, high-risk medical patients [HC-PM].", "Treatment of DVT [HC-PM].", "Clotting prevention in haemodialysis [HC-PM].", "Unstable angina / non-Q-wave MI (with aspirin) [HC-PM]."], paed: ["Not established under 18 [HC-PM]."] },
  adult: [["General surgery prophylaxis", "2,850 IU (0.3 mL) SC 2–4 h before surgery, then once daily ≥ 7 days [HC-PM]."], ["Orthopaedic prophylaxis", "38 IU/kg 12 h before and after surgery, daily to day 3; 57 IU/kg from day 4; ≥ 10 days [HC-PM]."], ["Medical prophylaxis", "≤ 70 kg 3,800 IU (0.4 mL); > 70 kg 5,700 IU (0.6 mL) once daily; elderly may use 0.3 mL [HC-PM]."], ["DVT treatment", "171 IU/kg SC once daily (max 17,100 IU), or 86 IU/kg twice daily if bleeding risk; ~10 days with warfarin [HC-PM]."], ["Unstable angina / NQMI", "86 IU/kg IV bolus then 86 IU/kg SC every 12 h with aspirin; ~6 days [HC-PM]."], ["Haemodialysis", "~65 IU/kg into the arterial line at the start (≤ 4 h session) [HC-PM]."]],
  paed: { tiers: ["Not established under 18 [HC-PM]."], transition: "Adults.", calcNote: "IU/kg." },
  adj: { renal: "Treatment: CrCl < 30 contraindicated; 30–49 consider 25–33% reduction. Prophylaxis: CrCl < 30 reduce 25–33% [HC-PM].", hepatic: "Not studied [HC-PM].", other: "Elderly or < 45 kg: check renal function, monitor closely [HC-PM]. Spinal/epidural: contraindicated with repeated treatment doses [HC-PM]." },
  tox: { human: "Bleeding [HC-PM].", animal: LD, manage: "Stop; protamine only in serious cases — 1 mg per 1 mg nadroparin slow IV, partial reversal; second 0.5 mg/mg if APTT still prolonged at 2–4 h [HC-PM]." },
  contra: ["Hypersensitivity to nadroparin, LMWHs or heparin; history of HIT [HC-PM].", "Acute infective endocarditis; active bleeding or major clotting disorder; active peptic ulcer; haemorrhagic stroke [HC-PM].", "Severe uncontrolled hypertension; diabetic or haemorrhagic retinopathy; CNS, eye or ear injury or surgery [HC-PM].", "Severe renal impairment (CrCl < 30) for treatment doses [HC-PM]."],
  ae: { common: ["Injection-site haematoma, bleeding [UNVERIFIED-KNOWLEDGE]."], serious: ["Major haemorrhage [HC-PM]", "Heparin-induced thrombocytopenia [HC-PM]", "Spinal/epidural haematoma [HC-PM]", "Skin necrosis (very rare) [HC-PM]"] },
  monitor: ["Platelets; renal function; anti-Xa 3–4 h post-dose in renal impairment, extremes of weight [HC-PM]."],
  local: notBT("Heparin / enoxaparin per local formulary."),
  calc: [
    { drug: "nadroparin", indication_id: "dvt", label: "DVT treatment — 171 IU/kg SC once daily (max 17,100 IU)", route: "SC", population: ADULT,
      basis: "mg_per_kg", dose: { value: 171, unit: "units", per: "dose" }, interval_h: 24, caps: { max_single: 17100, max_daily: 17100, unit: "units" }, weight_basis: "actual",
      formulations: [{ form: "prefilled syringe (Forte)", strength: 19000, unit: "units/mL" }], rounding: "Nearest 0.1 mL of Forte (weight table)",
      renal: [{ crcl_min: 0, crcl_max: 29.999, action: "avoid", note: "CrCl < 30: contraindicated for treatment doses" }],
      flags: ["CrCl 30–49: consider 25–33% reduction", "Bleeding risk: 86 IU/kg twice daily instead", "Not interchangeable with other LMWHs"], sources: ["HC-PM"] },
    { drug: "nadroparin", indication_id: "surg", label: "General surgery prophylaxis — 2,850 IU (0.3 mL) SC once daily", route: "SC", population: ADULT,
      basis: "fixed", dose: { value: 2850, unit: "units", per: "dose" }, interval_h: 24, caps: { max_single: 2850, unit: "units" }, weight_basis: "NEP",
      formulations: [{ form: "prefilled syringe", strength: 9500, unit: "units/mL" }], rounding: "0.3 mL syringe",
      flags: ["First dose 2–4 h before surgery", "≥ 7 days", "CrCl < 30: reduce 25–33%"], sources: ["HC-PM"] }
  ],
  sources: [["HC-PM", "FRAXIPARINE / FRAXIPARINE FORTE (nadroparin calcium injection) — Health Canada product monograph, revised 8 Jul 2022", HC("00066611")], ISMP_SRC, NEML_SRC],
  dose: { tagline: "LMWH — DVT 171 IU/kg once daily (max 17,100 IU); surgical prophylaxis 2,850 IU daily; not interchangeable with other LMWHs.",
    adult: [{ ind: "DVT treatment", text: "171 IU/kg SC daily.", calc: ["dvt"] }, { ind: "Surgical prophylaxis", text: "2,850 IU SC daily.", calc: ["surg"] }, { ind: "Medical prophylaxis", text: "3,800 IU (≤ 70 kg) / 5,700 IU daily." }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("trimebutine", {
  inn: "Trimebutine", atc: "A03AA05", cls: "Gut motility regulator (peripheral opioid-receptor agonist)", risk: "Standard",
  linked: ["mebeverine", "dicycloverine", "pinaverium"],
  forms: ["Tablets 100, 200 mg (maleate) [HC-PM]."],
  moa: "Acts on enteric opioid receptors to normalise motility [UNVERIFIED-KNOWLEDGE].",
  pk: ["Before meals [HC-PM]."],
  ind: { adult: ["Irritable bowel syndrome symptoms [HC-PM].", "Postoperative paralytic ileus — speeds return of bowel transit [HC-PM]."], paed: ["Not recommended under 12 [HC-PM]."] },
  adult: [["IBS", "Up to 600 mg/day: 200 mg three times daily before meals [HC-PM]."]],
  paed: { tiers: ["Under 12: not recommended [HC-PM]."], transition: "Adult dose from 12 [UNVERIFIED-KNOWLEDGE].", calcNote: "Fixed." },
  adj: { other: "Not recommended in pregnancy [HC-PM]. May prolong curare-type blockade (animal data) [HC-PM]." },
  tox: { human: "No overdose reported [HC-PM].", animal: LD, manage: "Gastric lavage; symptomatic [HC-PM]." },
  contra: ["Hypersensitivity [HC-PM]."],
  ae: { common: ["Dry mouth, bad taste, diarrhoea, dyspepsia, nausea, drowsiness, dizziness, headache (each < 2%) [HC-PM]."], serious: ["Rash [HC-PM]"] },
  monitor: ["Symptom response [UNVERIFIED-KNOWLEDGE]."],
  local: notBT("Hyoscine butylbromide / mebeverine where stocked."),
  calc: [
    { drug: "trimebutine", indication_id: "adult", label: "IBS — 200 mg three times daily before meals (max 600 mg/day)", route: "PO", population: pop(144, null, null, null),
      basis: "fixed", dose: { value: 200, unit: "mg", per: "dose" }, interval_h: 8, caps: { max_single: 200, max_daily: 600, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "tablet", strength: 200, unit: "mg", whole: true }], rounding: "1 tablet (or 2 × 100 mg)", flags: ["Before meals", "Not in pregnancy"], sources: ["HC-PM"] }
  ],
  sources: [["HC-PM", "APO-TRIMEBUTINE (trimebutine maleate tablets) — Health Canada product monograph, revised 2 Nov 2011", HC("00074927")], NEML_SRC],
  dose: { tagline: "IBS motility regulator — 200 mg three times daily before meals (max 600 mg/day).",
    adult: [{ ind: "IBS", text: "200 mg TDS before meals.", calc: ["adult"] }],
    child: [{ ind: "≥ 12 y", text: "As adults.", calc: ["adult"] }, { ind: "< 12 y", text: "Not recommended." }] }
});

FDB_M("pinaverium", {
  inn: "Pinaverium bromide", atc: "A03AX04", cls: "Gut-selective calcium-channel blocker (antispasmodic)", risk: "Standard",
  linked: ["mebeverine", "trimebutine", "dicycloverine"],
  forms: ["Tablets 50 mg, 100 mg [HC-PM]."],
  moa: "Blocks calcium entry into intestinal smooth muscle [UNVERIFIED-KNOWLEDGE].",
  pk: ["Poorly absorbed; acts locally [UNVERIFIED-KNOWLEDGE]."],
  ind: { adult: ["IBS: abdominal pain, bowel disturbance, discomfort [HC-PM].", "Functional biliary tract disorders [HC-PM]."], paed: ["Not recommended in children [HC-PM]."] },
  adult: [["IBS", "50 mg three times daily; up to 100 mg three times daily (max 300 mg/day) [HC-PM]."], ["How", "Swallow whole with a glass of water during a meal; never lying down or at bedtime [HC-PM]."]],
  paed: { tiers: ["Not recommended [HC-PM]."], transition: "Adults.", calcNote: "Fixed." },
  adj: { other: "Oesophageal irritation — take upright with water and food; extra care with hiatus hernia [HC-PM]." },
  tox: { human: "Up to 1,200 mg/day: only diarrhoea and flatulence [HC-PM].", animal: LD, manage: "Symptomatic [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Hypersensitivity [HC-PM]."],
  ae: { common: ["Abdominal pain, nausea, constipation, headache [UNVERIFIED-KNOWLEDGE]."], serious: ["Oesophageal ulceration if taken incorrectly [HC-PM]"] },
  monitor: ["Symptom response [UNVERIFIED-KNOWLEDGE]."],
  local: notBT("Hyoscine butylbromide / mebeverine where stocked."),
  calc: [
    { drug: "pinaverium", indication_id: "adult", label: "IBS — 50 mg three times daily (max 100 mg TDS)", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 50, unit: "mg", per: "dose" }, interval_h: 8, caps: { max_single: 100, max_daily: 300, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "tablet", strength: 50, unit: "mg", whole: true }], rounding: "1 tablet with a meal and water", flags: ["Up to 100 mg TDS", "Never lying down or at bedtime"], sources: ["HC-PM"] }
  ],
  sources: [["HC-PM", "PINAVERIUM (pinaverium bromide tablets) — Health Canada product monograph, revised 16 Dec 2020", HC("00060408")], NEML_SRC],
  dose: { tagline: "Gut-selective antispasmodic for IBS — 50 mg TDS with meals and water (max 300 mg/day); never lying down.",
    adult: [{ ind: "IBS", text: "50–100 mg TDS with meals.", calc: ["adult"] }],
    child: [{ ind: "—", text: "Not recommended." }] }
});

})();
/* Brands (PharmEasy India, MedEx Bangladesh), 2026-12-09 */
(function(){ const B = {"bromazepam":{"IN":[],"BD":[["Tynaxie","Navana Pharmaceuticals Ltd","3 mg"],["Bomaz","Sharif Pharmaceuticals Ltd","3 mg"]],"src":["https://medex.com.bd/brands/37639/bromazepam-3-mg-tablet","https://medex.com.bd/brands/18333/tynaxie-3-mg-tablet","https://medex.com.bd/brands/27954/bomaz-3-mg-tablet"]},"flunarizine":{"IN":[["Migrafin","Leeford Healthcare Ltd","Migrafin 10 Strip Of 10 Tablets"],["Sibelium","Johnson & Johnson Private Limited","Sibelium 5Mg Strip Of 30 Tablets"],["Migranex","Intas Pharmaceuticals Ltd","Migranex 10Mg Strip Of 10 Tablets"]],"BD":[["Vertig","Alco Pharma Ltd","10 mg"],["Fizi","Beacon Pharmaceuticals PLC","5 mg"],["Nalzin","Radiant Pharmaceuticals Ltd","10 mg"]],"src":["https://pharmeasy.in/online-medicine-order/migrafin-10-tablet-10-no-s-3735683","https://pharmeasy.in/online-medicine-order/sibelium-5mg-strip-of-30-tablets-190870","https://pharmeasy.in/online-medicine-order/migranex-10mg-tablet-13946","https://medex.com.bd/brands/27895/vertig-10-mg-tablet","https://medex.com.bd/brands/31738/fizi-5-mg-tablet","https://medex.com.bd/brands/29550/nalzin-10-mg-tablet"]},"trimebutine":{"IN":[],"BD":[["Timotor","Square Pharmaceuticals PLC","100 mg"],["Tritin","Renata PLC","100 mg"],["Trimotil","Incepta Pharmaceuticals Ltd","100 mg"]],"src":["https://medex.com.bd/brands/16726/timotor-100-mg-tablet","https://medex.com.bd/brands/16727/tritin-100-mg-tablet","https://medex.com.bd/brands/16728/trimotil-100-mg-tablet"]},"pinaverium":{"IN":[["Eldicet","Abbott India Ltd","Eldicet 50Mg Strip Of 15 Tablets"]],"BD":[],"src":["https://pharmeasy.in/online-medicine-order/eldicet-50mg-strip-of-15-tablets-4256684"]}};
  Object.entries(B).forEach(([id,b]) => { if (window.FDB && window.FDB[id] && !((window.FDB[id].brands||{}).IN||[]).length) window.FDB[id].brands = b; }); })();
