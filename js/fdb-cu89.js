/* Clinical Disease Guide — Drug monograph database, batch CU-89 (12 Dec 2026): see FDB_M records below — current FDA labels (DailyMed set IDs).
   Sources: current FDA labels (DailyMed set IDs) — drugs missing from the WHO/NLM index; shown in the A–Z via fdbExtra.
   Same rules as js/fdb-a2.js. Uses FDB_M from js/fdb-a2.js (must load after it). */
(function () { // CU-89 scope
const NEML_SRC = ["BT-NEML", "National Essential Medicines List 2025 — Ministry of Health, Bhutan", ""];
const notBT = (alt) => ({ neml: "Not on the Bhutan NEML 2025 [BT-NEML]." + (alt ? " " + alt : ""), strengths: "Not available through the Bhutan formulary.", stg: "Not in Bhutan STG 2024 [BT-STG]." });
const LD = "Animal LD50: Not established in primary source. [NEP]";
const ADULT = { min_age_months: 216, max_age_months: null, min_weight_kg: null, max_weight_kg: null };
const pop = (a, b, w1, w2) => ({ min_age_months: a, max_age_months: b, min_weight_kg: w1, max_weight_kg: w2 });
const UK = (t, id, rev) => ["UK-SmPC", t + " — SmPC, revised " + rev + " (electronic medicines compendium)", "https://www.medicines.org.uk/emc/product/" + id + "/smpc"];
const ISMP_SRC = ["ISMP", "ISMP list of high-alert medications in acute care settings — ISMP/ECRI", "https://home.ecri.org/blogs/guidance-insights-tools/high-alert-medications-in-acute-care-settings"];
const EMA = (t, slug, rev) => ["EMA", t + " — EU SmPC (EPAR product information), " + rev + " (European Medicines Agency)", "https://www.ema.europa.eu/en/medicines/human/EPAR/" + slug];
const TB = ["WHO-TB", "WHO consolidated operational handbook on tuberculosis, Module 4: treatment and care — WHO, April 2025", "https://iris.who.int/handle/10665/381095"];
const CU_DM = id => "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=" + id;
const FDA = (t, setid, eff) => ["FDA", t + " — label effective " + eff + " (DailyMed)", CU_DM(setid)];
const NEO = pop(0, 1, null, null);
const DISC = "Discontinued in the US — last FDA label shown; check local availability.";
const ONC = "High-alert — antineoplastic agents are on the ISMP list of high-alert medications [ISMP]";
const RADIO = "Radiopharmaceutical — trained staff and radiation safety";
const HC = (t, pdf, rev) => ["HC-PM", t + " — Product Monograph, " + rev + " (Health Canada Drug Product Database)", pdf];

FDB_M("ziftomenib", {
  inn: "Ziftomenib", atc: "L01XX", cls: "Menin inhibitor", risk: ONC,
  linked: ["revumenib", "venetoclax", "azacitidine"],
  forms: ["Capsules 200 mg [FDA]."],
  moa: "Blocks the menin–KMT2A interaction that drives NPM1-mutant leukaemia [UNVERIFIED-KNOWLEDGE].",
  pk: ["Long half-life (label table ~189 h) [FDA]."],
  ind: { adult: ["Relapsed/refractory NPM1-mutated AML without satisfactory alternatives [FDA]."], paed: ["Not established [FDA]."] },
  adult: [["R/R NPM1m AML", "600 mg (3 × 200 mg) orally once daily on an empty stomach (1 h before or 2 h after food); treat ≥ 6 months if no progression [FDA]."], ["Before starting", "WBC must be < 25 × 10⁹/L; correct K⁺ and Mg²⁺ [FDA]."]],
  paed: { tiers: ["Not established [FDA]."], transition: "Adults.", calcNote: "Fixed 600 mg." },
  adj: { renal: "Severe (CrCl < 30) not studied [FDA].", preg: "Fetal harm; no breastfeeding [FDA]." },
  tox: { human: "Not described [NEP].", animal: LD, manage: "Supportive [NEP]." },
  contra: ["None [FDA]."],
  ae: { common: ["Infections, haemorrhage, diarrhoea, nausea, fatigue, oedema, musculoskeletal pain, pruritus, febrile neutropenia, raised transaminases (≥ 20%) [FDA]."], serious: ["Differentiation syndrome (can be fatal) [FDA]", "QTc prolongation [FDA]"] },
  monitor: ["ECG and electrolytes; differentiation syndrome signs; counts [FDA]."],
  local: notBT(),
  calc: [
    { drug: "ziftomenib", indication_id: "aml", label: "R/R NPM1m AML — 600 mg once daily", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 600, unit: "mg", per: "dose" }, interval_h: 24, divided_doses: 1, caps: { max_single: 600, max_daily: 600, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "capsule", strength: 200, unit: "mg", whole: true }], rounding: "3 × 200 mg capsules", flags: ["Empty stomach", "WBC < 25 × 10⁹/L before start", "Interrupt if QTc > 500 ms"], sources: ["FDA"] }
  ],
  sources: [FDA("KOMZIFTI (ziftomenib) capsules — Kura Oncology", "b650f696-3391-4274-8b55-a5f5e9d04769", "2025-12-09"), ISMP_SRC, NEML_SRC],
  dose: { tagline: "Menin inhibitor for relapsed NPM1-mutant AML — 600 mg daily on an empty stomach; watch for differentiation syndrome and QTc.",
    boxedTitle: "Differentiation syndrome",
    boxed: "Differentiation syndrome, which can be fatal, has occurred with KOMZIFTI. Signs and symptoms may include fever, joint pain, hypotension, hypoxia, dyspnea, rapid weight gain or peripheral edema, pleural or pericardial effusions, pulmonary infiltrates, acute kidney injury, and rashes. If differentiation syndrome is suspected, interrupt KOMZIFTI and initiate oral or intravenous corticosteroids with hemodynamic and laboratory monitoring until symptom resolution; resume KOMZIFTI upon symptom improvement. [FDA]",
    adult: [{ ind: "R/R NPM1-mutated AML", text: "600 mg once daily.", calc: ["aml"] }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("tividenofusp-alfa", {
  inn: "Tividenofusp alfa (-eknm)", atc: "A16AB", cls: "Brain-penetrant iduronate-2-sulfatase fusion protein (ERT)", risk: "Standard",
  linked: ["idursulfase"],
  forms: ["Powder for infusion 150 mg vial [FDA]."],
  moa: "Transferrin-receptor-targeted enzyme crosses the blood–brain barrier [UNVERIFIED-KNOWLEDGE].",
  pk: ["Weekly IV [FDA]."],
  ind: { adult: ["Not applicable [NEP]."], paed: ["Neurologic manifestations of Hunter syndrome (MPS II) in children ≥ 5 kg before advanced neurologic impairment — accelerated approval [FDA]."] },
  adult: [["—", "Paediatric label [FDA]."]],
  paed: { tiers: ["Weeks 1–4: 3 mg/kg IV weekly [FDA].", "Weeks 5–8: 7.5 mg/kg weekly [FDA].", "Week 9 onward: 15 mg/kg weekly (maintenance); do not escalate if current level not tolerated [FDA]."], transition: "Paediatric label.", calcNote: "mg/kg weekly titration." },
  adj: { other: "Baseline Hb; monitor creatinine and urine protein (membranous nephropathy) [FDA]." },
  tox: { human: "Not described [NEP].", animal: LD, manage: "Not applicable [NEP]." },
  contra: ["None [FDA]."],
  ae: { common: ["Infusion reactions, URTI, ear infection, fever, anaemia, cough, vomiting, diarrhoea, rash (≥ 20%) [FDA]."], serious: ["Anaphylaxis [FDA]", "Anaemia; membranous nephropathy [FDA]"] },
  monitor: ["Hb at baseline and 3 months; creatinine, UPCR [FDA]."],
  local: notBT(),
  calc: [
    { drug: "tividenofusp-alfa", indication_id: "maint", label: "MPS II — maintenance 15 mg/kg IV weekly (after titration)", route: "IV", population: pop(null, null, 5, null),
      basis: "mg_per_kg", dose: { value: 15, unit: "mg", per: "dose" }, interval_h: 168, divided_doses: 1, caps: {}, weight_basis: "actual",
      formulations: [], rounding: "150 mg vials", flags: ["Titrate: 3 mg/kg wk 1–4, 7.5 mg/kg wk 5–8"], sources: ["FDA"] },
    { drug: "tividenofusp-alfa", indication_id: "start", label: "MPS II — start 3 mg/kg IV weekly (weeks 1–4)", route: "IV", population: pop(null, null, 5, null),
      basis: "mg_per_kg", dose: { value: 3, unit: "mg", per: "dose" }, interval_h: 168, divided_doses: 1, caps: {}, weight_basis: "actual",
      formulations: [], rounding: "150 mg vials", flags: ["Then 7.5 mg/kg weeks 5–8"], sources: ["FDA"] }
  ],
  sources: [FDA("AVLAYAH (tividenofusp alfa-eknm) — Denali Therapeutics", "014d92c1-b643-4680-8ca6-f0b3307da915", "2026-03-20"), NEML_SRC],
  dose: { tagline: "Brain-penetrant ERT for Hunter syndrome (neurologic) — 3 → 7.5 → 15 mg/kg IV weekly; anaphylaxis risk.",
    boxedTitle: "Hypersensitivity reactions including anaphylaxis",
    boxed: "Patients treated with enzyme replacement therapies, including AVLAYAH, have experienced life-threatening hypersensitivity reactions, including anaphylaxis. Anaphylaxis has occurred during the early course of enzyme replacement therapy and after extended duration of therapy. Initiate AVLAYAH in a healthcare setting with appropriate medical monitoring and support measures, including access to cardiopulmonary resuscitation equipment. If a severe hypersensitivity reaction (e.g., anaphylaxis) occurs, discontinue AVLAYAH and immediately initiate appropriate medical treatment, including use of epinephrine. Inform patients of the symptoms of life-threatening hypersensitivity reactions, including anaphylaxis and to seek immediate medical care should symptoms occur. [FDA]",
    adult: [{ ind: "—", text: "Paediatric label." }],
    child: [{ ind: "MPS II (≥ 5 kg)", text: "3 mg/kg weekly × 4, 7.5 mg/kg × 4, then 15 mg/kg weekly.", calc: ["start", "maint"] }] }
});

FDB_M("veligrotug", {
  inn: "Veligrotug", atc: "H05", cls: "IGF-1 receptor-blocking monoclonal antibody", risk: "Standard",
  linked: ["teprotumumab"],
  forms: ["Injection 500 mg/10 mL (50 mg/mL) vial [FDA]."],
  moa: "Inhibits IGF-1 receptor signalling in orbital fibroblasts [UNVERIFIED-KNOWLEDGE].",
  pk: ["Half-life ~18 days [FDA]."],
  ind: { adult: ["Thyroid eye disease regardless of activity or duration [FDA]."], paed: ["Not established [FDA]."] },
  adult: [["Thyroid eye disease", "10 mg/kg IV over 30–45 min every 3 weeks for 5 infusions [FDA]."]],
  paed: { tiers: ["Not established [FDA]."], transition: "Adults.", calcNote: "mg/kg × 5 infusions." },
  adj: { other: "Check glucose before infusions; watch for IBD and hearing changes [FDA]." },
  tox: { human: "No information [FDA].", animal: LD, manage: "Supportive [NEP]." },
  contra: ["None [FDA]."],
  ae: { common: ["Muscle spasms, headache, hearing impairment, hyperglycaemia, fatigue, diarrhoea, ear discomfort (≥ 5%) [FDA]."], serious: ["Infusion reactions; IBD; hyperglycaemia [FDA]"] },
  monitor: ["Glucose; bowel symptoms; hearing [FDA] [UNVERIFIED-KNOWLEDGE]."],
  local: notBT(),
  calc: [
    { drug: "veligrotug", indication_id: "ted", label: "Thyroid eye disease — 10 mg/kg IV every 3 weeks × 5", route: "IV", population: ADULT,
      basis: "mg_per_kg", dose: { value: 10, unit: "mg", per: "dose" }, interval_h: 504, divided_doses: 1, caps: {}, weight_basis: "actual",
      formulations: [{ form: "vial", strength: 50, unit: "mg/mL" }], rounding: "Nearest 0.5 mL", flags: ["5 infusions total", "Over 30–45 min in 250 mL saline"], sources: ["FDA"] }
  ],
  sources: [FDA("LUMVOA (veligrotug) injection — Viridian Therapeutics", "11bc286a-5411-45af-af3f-69ad38efb610", "2026-06-29"), NEML_SRC],
  dose: { tagline: "IGF-1R antibody for thyroid eye disease — 10 mg/kg IV every 3 weeks × 5; watch glucose, hearing, IBD.",
    adult: [{ ind: "Thyroid eye disease", text: "10 mg/kg every 3 weeks × 5.", calc: ["ted"] }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("vusolimogene-oderparepvec", {
  inn: "Vusolimogene oderparepvec (RP1)", atc: "L01XL", cls: "Oncolytic HSV-1 immunotherapy (intratumoral)", risk: ONC,
  linked: ["nivolumab", "talimogene-laherparepvec"],
  forms: ["Intratumoral suspension 10⁶ PFU/mL (start) and 10⁷ PFU/mL (subsequent), 1 mL vials [FDA]."],
  moa: "Oncolytic virus expressing GM-CSF and a fusogenic protein [UNVERIFIED-KNOWLEDGE].",
  pk: ["Local injection [FDA]."],
  ind: { adult: ["With nivolumab, unresectable advanced cutaneous melanoma after progression on PD-1-based therapy — accelerated approval [FDA]."], paed: ["Not established [FDA]."] },
  adult: [["Melanoma", "Intratumoral 1 mL per cm of largest tumour dimension (max 10 mL per session) every 2 weeks × 8 doses: 10⁶ PFU/mL week 1, then 10⁷ PFU/mL [FDA]."], ["Never IV", "Intratumoral only [FDA]."]],
  paed: { tiers: ["Not established [FDA]."], transition: "Adults.", calcNote: "Volume by lesion size." },
  adj: { other: "Avoid contact with injected sites by staff, contacts, pregnant women and newborns [FDA]." },
  tox: { human: "Not described [NEP].", animal: LD, manage: "Not applicable [NEP]." },
  contra: ["None [FDA]."],
  ae: { common: ["Fatigue, fever, infections, chills, musculoskeletal pain, nausea, diarrhoea, injection-site reaction (> 10%) [FDA]."], serious: ["Herpetic infection/reactivation; injection complications incl. haemorrhage [FDA]"] },
  monitor: ["Injection sites; herpetic lesions [FDA]."],
  local: notBT(),
  calc: [],
  sources: [FDA("TUDRIQEV (vusolimogene oderparepvec) — Replimune", "26627b8d-91ac-4f76-a213-7e25efd024d1", "2026-08-17"), ISMP_SRC, NEML_SRC],
  dose: { tagline: "Oncolytic HSV for PD-1-refractory melanoma with nivolumab — intratumoral 1 mL/cm (max 10 mL) every 2 weeks × 8.",
    adult: [{ ind: "Advanced melanoma after PD-1", text: "Intratumoral every 2 weeks × 8 (10⁶ then 10⁷ PFU/mL)." }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("sonrotoclax", {
  inn: "Sonrotoclax", atc: "L01XX", cls: "BCL2 inhibitor", risk: ONC,
  linked: ["venetoclax", "zanubrutinib"],
  forms: ["Tablets 1, 5, 20, 80 mg and higher (ramp-up starter pack) [FDA]."],
  moa: "Selective BCL2 inhibition restoring apoptosis [UNVERIFIED-KNOWLEDGE].",
  pk: ["Half-life 4–6 h [FDA]."],
  ind: { adult: ["Relapsed/refractory mantle cell lymphoma after ≥ 2 lines incl. a BTK inhibitor — accelerated approval [FDA]."], paed: ["Not established [FDA]."] },
  adult: [["Ramp-up (4 weeks)", "Week 1: 1 mg d1–3, 2 mg d4–7; week 2: 5 then 10 mg; week 3: 20 then 40 mg; week 4: 80 then 160 mg [FDA]."], ["Target", "320 mg orally once daily with food after ramp-up [FDA]."], ["TLS", "Hydration, anti-hyperuricaemics and monitoring [FDA]."]],
  paed: { tiers: ["Not established [FDA]."], transition: "Adults.", calcNote: "Fixed target 320 mg." },
  adj: { renal: "eGFR < 30 not studied [FDA].", preg: "Fetal harm; no breastfeeding [FDA]." },
  tox: { human: "Not described [NEP].", animal: LD, manage: "Supportive [NEP]." },
  contra: ["Strong CYP3A inhibitors at initiation and during ramp-up [FDA]."],
  ae: { common: ["Pneumonia, fatigue (≥ 15%) [FDA]."], serious: ["Tumour lysis syndrome [FDA]", "Serious infections; neutropenia [FDA]"] },
  monitor: ["TLS labs during ramp-up; blood counts [FDA]."],
  local: notBT(),
  calc: [
    { drug: "sonrotoclax", indication_id: "mcl", label: "R/R MCL — target 320 mg once daily (after 4-week ramp-up)", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 320, unit: "mg", per: "dose" }, interval_h: 24, divided_doses: 1, caps: { max_single: 320, max_daily: 320, unit: "mg" }, weight_basis: "NEP",
      formulations: [], rounding: "Tablet strengths", flags: ["4-week ramp-up 1 → 160 mg first", "TLS prophylaxis", "With food"], sources: ["FDA"] }
  ],
  sources: [FDA("BEQALZI (sonrotoclax) tablets — BeOne Medicines", "ff684558-e9cb-46de-a8bf-f4d79093df7a", "2026-09-25"), ISMP_SRC, NEML_SRC],
  dose: { tagline: "BCL2 inhibitor for relapsed mantle cell lymphoma — 4-week ramp-up then 320 mg daily; TLS precautions.",
    adult: [{ ind: "R/R mantle cell lymphoma", text: "Ramp-up 1 → 160 mg over 4 weeks, then 320 mg daily.", calc: ["mcl"] }],
    child: [{ ind: "—", text: "Not established." }] }
});

/*NEXT*/
})();
