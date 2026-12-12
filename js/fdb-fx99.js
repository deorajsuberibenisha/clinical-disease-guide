/* Clinical Disease Guide — Drug monograph database, batch FX-99 (12 Dec 2026): cicletanine, oxeladin, oxetorone, vindesine, iobitridol.
   No US or UK labels exist. Sources: French BDPM RCPs (translated, tag EU-SmPC).
   Research copies in _work/research/intl3/. Same rules as js/fdb-a2.js. Uses FDB_M from js/fdb-a2.js (must load after it). */
(function () { // FX-99 scope
const NEML_SRC = ["BT-NEML", "National Essential Medicines List 2025 — Ministry of Health, Bhutan", ""];
const notBT = (alt) => ({ neml: "Not on the Bhutan NEML 2025 [BT-NEML]." + (alt ? " " + alt : ""), strengths: "Not available through the Bhutan formulary.", stg: "Not in Bhutan STG 2024 [BT-STG]." });
const LD = "Animal LD50: Not established in primary source. [NEP]";
const pop = (a, b, w1, w2) => ({ min_age_months: a, max_age_months: b, min_weight_kg: w1, max_weight_kg: w2 });
const ADULT = pop(216, null, null, null);
const EU = (t, url, rev) => ["EU-SmPC", t + " — " + rev, url];
const FI = "Fachinfo-Service (Germany)";
const BD = "BDPM (France), RCP updated 30/11/2026", BU = id => "https://base-donnees-publique.medicaments.gouv.fr/medicament/" + id + "/extrait";

FDB_M("cicletanine", {
  inn: "Cicletanine (hydrochloride)", atc: "C03BX03", cls: "Thiazide-like diuretic antihypertensive",
  linked: ["indapamide", "hydrochlorothiazide"],
  forms: ["Capsules 50 mg (Cicletanine Biogaran; formerly Tenstaten) [EU-SmPC]."],
  moa: "Diuretic with vasodilator (prostacyclin-mediated) action [UNVERIFIED-KNOWLEDGE].",
  pk: ["Once-daily dosing [EU-SmPC]."],
  ind: { adult: ["Hypertension in adults [EU-SmPC]."], paed: ["Not established [EU-SmPC]."] },
  adult: [["Start", "50 mg once daily in the morning [EU-SmPC]."], ["Usual", "100 mg daily [EU-SmPC]."], ["Maximum", "150 mg daily (more side effects, no extra benefit) [EU-SmPC]."], ["Renal, hepatic, elderly", "Dose adjustment may be needed [EU-SmPC]."]],
  paed: { tiers: ["Not established — no data [EU-SmPC]."], transition: "Adults.", calcNote: "No child calculator." },
  adj: { renal: "Adjust; contraindicated in severe renal impairment [EU-SmPC].", hepatic: "Adjust; contraindicated in severe hepatic impairment or encephalopathy — stop at once if encephalopathy appears [EU-SmPC].", preg: "Not recommended; diuretics can cause fetoplacental ischaemia [EU-SmPC].", other: "Lithium, drugs causing torsades with hypokalaemia, NSAIDs [UNVERIFIED-KNOWLEDGE]." },
  tox: { human: "Fluid and electrolyte disturbance (hyponatraemia, hypokalaemia), nausea, vomiting, hypotension, cramps, confusion, polyuria or oliguria to anuria [EU-SmPC].", animal: LD, manage: "Symptomatic; correct fluids and electrolytes [EU-SmPC]." },
  contra: ["Hypersensitivity; severe renal or hepatic impairment; hepatic encephalopathy [EU-SmPC]."],
  ae: { common: ["Weight loss, asthenia, headache, polyuria, hypokalaemia [EU-SmPC]."], serious: ["Hepatic encephalopathy in liver disease [EU-SmPC]", "Photosensitivity [EU-SmPC]", "Choroidal effusion, acute myopia, angle-closure glaucoma (sulfonamide-type) [EU-SmPC]", "Hyponatraemia, gout, hyperglycaemia (uncommon) [EU-SmPC]"] },
  monitor: ["Electrolytes (potassium, sodium) [EU-SmPC].", "Blood pressure [UNVERIFIED-KNOWLEDGE]."],
  local: notBT("Hydrochlorothiazide or amlodipine are usual alternatives [UNVERIFIED-KNOWLEDGE]."),
  calc: [
    { drug: "cicletanine", indication_id: "adult", label: "Hypertension — start 50 mg once daily in the morning, usual 100 mg (adult; max 150 mg)", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 50, unit: "mg", per: "dose" }, interval_h: 24, caps: { max_single: 150, max_daily: 150, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "capsule", strength: 50, unit: "mg", whole: true }], rounding: "Whole capsule", renal_note: "Adjust in renal impairment; contraindicated if severe.", flags: ["Check potassium and sodium", "Photosensitivity"], sources: ["EU-SmPC"] }
  ],
  sources: [EU("Cicletanine Biogaran 50 mg, gélule (France) — RCP, translated from French", BU("64828545"), BD), NEML_SRC],
  dose: { tagline: "Once-daily diuretic antihypertensive — start 50 mg, usual 100 mg, max 150 mg in the morning.",
    cautionTitle: "Liver disease and eyes",
    caution: "In hepatic impairment, diuretics can cause hepatic encephalopathy; cicletanine must then be stopped immediately. Sulfonamides or their derivatives can cause an idiosyncratic reaction leading to choroidal effusion with visual field defect, transient myopia and acute angle-closure glaucoma [EU-SmPC, translated].",
    adult: [{ ind: "Hypertension", text: "50 mg OD morning → usually 100 mg; max 150 mg.", calc: ["adult"] }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("oxeladin", {
  inn: "Oxeladin (citrate)", atc: "R05DB09", cls: "Central non-opioid antitussive",
  linked: ["dextromethorphan"],
  forms: ["Syrup 2 mg/mL — 10 mg per 5 mL (Paxeladine) [EU-SmPC]."],
  moa: "Centrally acting cough suppressant; not an opioid or antihistamine [EU-SmPC].",
  pk: ["Limited data [EU-SmPC]."],
  ind: { adult: ["Short symptomatic treatment of troublesome dry (non-productive) cough [EU-SmPC]."], paed: ["Over 30 months and 15 kg [EU-SmPC]."] },
  adult: [["Adult", "5 mL (10 mg) per dose, repeat after 4 h if needed; max 5 doses a day [EU-SmPC]."], ["Duration", "A few days, only at times of cough [EU-SmPC]."]],
  paed: { tiers: ["15–20 kg (30 months–6 y): 2.5 mL (5 mg) per dose, ≥ 4 h apart, max 3–4 doses/day [EU-SmPC].", "20–30 kg (6–10 y): 5 mL (10 mg), max 2–3 doses/day [EU-SmPC].", "30–50 kg (10–15 y): 5 mL (10 mg), max 3–5 doses/day [EU-SmPC].", "Under 30 months: do not use [EU-SmPC]."], transition: "Adult dose over 50 kg.", calcNote: "Weight bands from the label." },
  adj: { preg: "Avoid as a precaution in pregnancy and breastfeeding [EU-SmPC].", other: "Contains sucrose (4.25 g per 5 mL) and a little ethanol [EU-SmPC]." },
  tox: { human: "Few overdose cases; no symptoms reported [EU-SmPC].", animal: LD, manage: "Supportive [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Allergy to any ingredient [EU-SmPC]."],
  ae: { common: ["None common [EU-SmPC]."], serious: ["Hypersensitivity — urticaria, rash, angioedema [EU-SmPC]"] },
  monitor: ["If cough persists at usual dose, reassess — do not increase [EU-SmPC]."],
  local: notBT("Honey and treating the cause are preferred for cough [UNVERIFIED-KNOWLEDGE]."),
  calc: [
    { drug: "oxeladin", indication_id: "adult", label: "Dry cough — 10 mg (5 mL) every 4 h as needed (adult; max 5 doses/day)", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 10, unit: "mg", per: "dose" }, interval_h: 4, caps: { max_single: 10, max_daily: 50, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "syrup", strength: 2, unit: "mg/mL" }], rounding: "2.5 mL", flags: ["Few days only", "Not for productive cough"], sources: ["EU-SmPC"] },
    { drug: "oxeladin", indication_id: "child15", label: "Dry cough, child 15–20 kg — 5 mg (2.5 mL) every 4 h as needed (max 3–4 doses/day)", route: "PO", population: pop(30, 216, 15, 20),
      basis: "fixed", dose: { value: 5, unit: "mg", per: "dose" }, interval_h: 4, caps: { max_single: 5, max_daily: 20, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "syrup", strength: 2, unit: "mg/mL" }], rounding: "2.5 mL", flags: ["Not under 30 months"], sources: ["EU-SmPC"] },
    { drug: "oxeladin", indication_id: "child20", label: "Dry cough, child 20–30 kg — 10 mg (5 mL) every 4 h as needed (max 2–3 doses/day)", route: "PO", population: pop(30, 216, 20, 30),
      basis: "fixed", dose: { value: 10, unit: "mg", per: "dose" }, interval_h: 4, caps: { max_single: 10, max_daily: 30, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "syrup", strength: 2, unit: "mg/mL" }], rounding: "5 mL", flags: ["Few days only"], sources: ["EU-SmPC"] },
    { drug: "oxeladin", indication_id: "child30", label: "Dry cough, child 30–50 kg — 10 mg (5 mL) every 4 h as needed (max 3–5 doses/day)", route: "PO", population: pop(30, 216, 30, 50),
      basis: "fixed", dose: { value: 10, unit: "mg", per: "dose" }, interval_h: 4, caps: { max_single: 10, max_daily: 50, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "syrup", strength: 2, unit: "mg/mL" }], rounding: "5 mL", flags: ["Few days only"], sources: ["EU-SmPC"] }
  ],
  sources: [EU("Paxeladine 2 mg/mL, sirop (France) — RCP, translated from French", BU("66856803"), BD), NEML_SRC],
  dose: { tagline: "Non-opioid cough syrup for dry cough — 5 mL every 4 h as needed for a few days; not under 30 months.",
    cautionTitle: "Treat the cause",
    caution: "Productive cough, a fundamental part of lung defence, should be respected. Before prescribing an antitussive, look for causes of cough that need specific treatment. If cough resists an antitussive at usual dose, do not increase the dose but re-examine the clinical situation. Not for children under 30 months [EU-SmPC, translated].",
    adult: [{ ind: "Dry cough", text: "5 mL (10 mg) q4h PRN; max 5/day.", calc: ["adult"] }],
    child: [{ ind: "15–20 kg", text: "2.5 mL q4h PRN; max 3–4/day.", calc: ["child15"] }, { ind: "20–30 kg", text: "5 mL; max 2–3/day.", calc: ["child20"] }, { ind: "30–50 kg", text: "5 mL; max 3–5/day.", calc: ["child30"] }] }
});

FDB_M("oxetorone", {
  inn: "Oxetorone (fumarate)", atc: "N02CX06", cls: "Migraine preventive (antiserotonin/antihistamine)",
  linked: ["pizotifen", "propranolol"],
  forms: ["Film-coated scored tablets 60 mg (Nocertone) [EU-SmPC]."],
  moa: "Serotonin and histamine antagonist with neuroleptic-like properties [UNVERIFIED-KNOWLEDGE].",
  pk: ["Taken in the evening and at bedtime [EU-SmPC]."],
  ind: { adult: ["Prevention (background treatment) of migraine [EU-SmPC]."], paed: ["Not stated [NEP]."] },
  adult: [["Usual", "60–120 mg (1–2 tablets) daily, split between evening meal and bedtime [EU-SmPC]."], ["Resistant cases", "Up to 180 mg (3 tablets) daily, not more [EU-SmPC]."], ["Duration", "Daily for several months; no effect on an established attack [EU-SmPC]."]],
  paed: { tiers: ["Not stated in the label [NEP]."], transition: "Adults.", calcNote: "No child calculator." },
  adj: { preg: "Avoid throughout pregnancy; not recommended in breastfeeding [EU-SmPC].", other: "Alcohol and other CNS depressants increase sedation — avoid alcohol [EU-SmPC]." },
  tox: { human: "Like neuroleptic poisoning: severe parkinsonism, coma; seizures and cardiac conduction disorders reported [EU-SmPC].", animal: LD, manage: "Symptomatic treatment in a specialised unit [EU-SmPC]." },
  contra: ["Hypersensitivity [EU-SmPC]."],
  ae: { common: ["Somnolence, especially early [EU-SmPC]."], serious: ["Extrapyramidal effects (hypertonia, dyskinesia, tremor) [EU-SmPC]", "Depression; withdrawal syndrome on stopping [EU-SmPC]", "Microscopic colitis; profuse diarrhoea [EU-SmPC]", "Hyperprolactinaemia, galactorrhoea (exceptional) [EU-SmPC]", "Increased appetite [EU-SmPC]"] },
  monitor: ["Mood, movement disorder, bowel habit [EU-SmPC]."],
  local: notBT("Propranolol or amitriptyline are NEML options for migraine prevention [UNVERIFIED-KNOWLEDGE]."),
  calc: [
    { drug: "oxetorone", indication_id: "adult", label: "Migraine prevention — 60 mg evening + 60 mg bedtime (adult; 1–2 tablets/day, max 3)", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 60, unit: "mg", per: "dose" }, interval_h: 12, caps: { max_single: 120, max_daily: 180, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "tablet", strength: 60, unit: "mg" }], rounding: "Half tablet", flags: ["Evening meal and bedtime", "No alcohol"], sources: ["EU-SmPC"] }
  ],
  sources: [EU("Nocertone 60 mg, comprimé pelliculé sécable (France) — RCP, translated from French", BU("69768949"), BD), NEML_SRC],
  dose: { tagline: "Migraine preventive — 1–2 tablets (60–120 mg) daily in the evening and at bedtime; max 3 tablets.",
    cautionTitle: "Alcohol and sedation",
    caution: "Drinking alcohol is strongly discouraged during treatment because alcohol increases the sedative effects of oxetorone; reduced alertness can make driving and using machines dangerous. Overdose resembles neuroleptic poisoning: very severe parkinsonian syndrome, coma, seizures and cardiac conduction disorders [EU-SmPC, translated].",
    adult: [{ ind: "Migraine prevention", text: "60–120 mg/day split evening + bedtime; max 180 mg.", calc: ["adult"] }],
    child: [{ ind: "—", text: "Not stated." }] }
});

FDB_M("vindesine", {
  inn: "Vindesine (sulfate)", atc: "L01CA03", cls: "Vinca alkaloid antineoplastic",
  linked: ["vincristine", "vinblastine", "vinorelbine"],
  forms: ["Powder for injection 5 mg vial (Eldisine) — reconstitute to 1 mg/mL [EU-SmPC]."],
  moa: "Binds tubulin and arrests mitosis in metaphase [UNVERIFIED-KNOWLEDGE].",
  pk: ["Similar to other vinca alkaloids — hepatic elimination [EU-SmPC]."],
  ind: { adult: ["Acute lymphoblastic leukaemia and lymphomas refractory to other chemotherapy; some solid tumours — breast, oesophagus, head and neck, lung [EU-SmPC]."], paed: ["Children: specialist protocols [EU-SmPC]."] },
  adult: [["Single agent", "3 mg/m² IV every 7–10 days for a month, then every 15 days [EU-SmPC]."], ["Combination", "2–4 mg/m² every 3–4 weeks per protocol [EU-SmPC]."], ["Delay", "If neutrophils below 2000/mm³, delay until recovery [EU-SmPC]."], ["Hepatic", "Halve dose in hepatocellular failure or direct bilirubin ≥ 10 × normal [EU-SmPC]."]],
  paed: { tiers: ["Single agent: 4 mg/m² every 7–10 days [EU-SmPC]."], transition: "Adult dosing for adults.", calcNote: "BSA calculators; specialist use only." },
  adj: { hepatic: "Halve dose in hepatocellular failure or direct bilirubin ≥ 10 × normal [EU-SmPC].", preg: "Contraindicated in pregnancy and breastfeeding [EU-SmPC].", other: "Contraindicated with yellow-fever vaccine and prophylactic phenytoin; avoid live vaccines and itraconazole (more neurotoxicity) [EU-SmPC]." },
  tox: { human: "Exaggerated adverse effects (marrow suppression, neurotoxicity, ileus, SIADH) [EU-SmPC].", animal: LD, manage: "Treat SIADH, prophylactic anticonvulsant, prevent and treat paralytic ileus, cardiovascular and blood count monitoring [EU-SmPC]." },
  contra: ["Pregnancy and breastfeeding; severe chemotherapy-induced neutropenia or thrombocytopenia; infection; severe peripheral neuropathy; severe dyspnoea or bronchospasm with a previous dose; with yellow-fever vaccine or prophylactic phenytoin [EU-SmPC]."],
  ae: { common: ["Leucopenia (dose-limiting; nadir day 3–5, recovery day 7–10); alopecia; constipation [EU-SmPC]."], serious: ["FATAL if given intrathecally (ascending paralysis) [EU-SmPC]", "Peripheral neuropathy, paralytic ileus, seizures [EU-SmPC]", "Extravasation injury [EU-SmPC]", "Thrombocytopenia; bronchospasm; ischaemic heart events [EU-SmPC]"] },
  monitor: ["Full blood count before every dose [EU-SmPC].", "Reflexes and paraesthesia; bowel function [EU-SmPC]."],
  local: notBT("Vincristine is the NEML vinca alkaloid [UNVERIFIED-KNOWLEDGE]."),
  calc: [
    { drug: "vindesine", indication_id: "adult", label: "Single agent — 3 mg/m² IV weekly (every 7–10 days) (adult; specialist only)", route: "IV", population: ADULT,
      basis: "mg_per_m2", dose: { value: 3, unit: "mg", per: "dose" }, interval_h: 168, caps: {}, weight_basis: "actual",
      formulations: [{ form: "vial (reconstituted)", strength: 1, unit: "mg/mL" }], rounding: "0.1 mg", flags: ["IV ONLY — fatal intrathecally", "Neutrophils ≥ 2000/mm³ before each dose", "Halve in severe liver impairment"], sources: ["EU-SmPC"] },
    { drug: "vindesine", indication_id: "child", label: "Child single agent — 4 mg/m² IV every 7–10 days (specialist only)", route: "IV", population: pop(0, 216, null, null),
      basis: "mg_per_m2", dose: { value: 4, unit: "mg", per: "dose" }, interval_h: 168, caps: {}, weight_basis: "actual",
      formulations: [{ form: "vial (reconstituted)", strength: 1, unit: "mg/mL" }], rounding: "0.1 mg", flags: ["IV ONLY — fatal intrathecally", "Specialist protocol"], sources: ["EU-SmPC"] }
  ],
  sources: [EU("Eldisine 5 mg, poudre pour solution injectable (France) — RCP, translated from French", BU("61886269"), BD), NEML_SRC],
  dose: { tagline: "Vinca alkaloid for refractory leukaemia, lymphoma and some solid tumours — 3 mg/m² IV weekly (child 4 mg/m²); strictly IV.",
    cautionTitle: "STRICTLY INTRAVENOUS",
    caution: "WARNING: STRICTLY INTRAVENOUS ROUTE. Death or major neurological sequelae if given intrathecally. When combined with drugs given intrathecally, separate the intravenous vindesine and the intrathecal administration of other anticancer drugs in time. Intrathecal administration causes fatal ascending paralysis. Dilute in a 50–100 mL bag and infuse over 5–10 minutes, watching for extravasation [EU-SmPC, translated].",
    adult: [{ ind: "Single agent", text: "3 mg/m² IV q7–10 d × 1 month, then q15 d.", calc: ["adult"] }],
    child: [{ ind: "Single agent", text: "4 mg/m² IV q7–10 d.", calc: ["child"] }] }
});

FDB_M("iobitridol", {
  inn: "Iobitridol", atc: "V08AB11", cls: "Non-ionic low-osmolar iodinated contrast medium",
  linked: ["iohexol", "iopamidol", "iodixanol"],
  forms: ["Solution for injection 250, 300 and 350 mg iodine/mL (Xenetix) [EU-SmPC]."],
  moa: "Iodine absorbs X-rays, opacifying vessels and tissues [UNVERIFIED-KNOWLEDGE].",
  pk: ["Renal excretion; removable by haemodialysis [EU-SmPC]."],
  ind: { adult: ["Diagnostic only: phlebography, CT, intra-arterial digital angiography, ERCP (Xenetix 250) [EU-SmPC]."], paed: ["Dose adapted to weight and renal function [EU-SmPC]."] },
  adult: [["Phlebography", "Mean 2.6 mL/kg; total 150–220 mL (Xenetix 250) [EU-SmPC]."], ["CT thorax", "Mean 2.0 mL/kg; 95–170 mL [EU-SmPC]."], ["IA digital angiography", "Mean 3.1 mL/kg; 75–360 mL [EU-SmPC]."], ["ERCP", "0.7 mL/kg; under 50 mL [EU-SmPC]."]],
  paed: { tiers: ["Dose adapted to examination, weight and renal function [EU-SmPC]."], transition: "As adults.", calcNote: "Exam-specific volumes — no calculator." },
  adj: { renal: "Adapt dose; hydrate; renal function monitoring in at-risk patients [EU-SmPC].", preg: "Avoid as a precaution; iodine load after 14 weeks may cause fetal thyroid dysfunction — check newborn thyroid [EU-SmPC].", other: "Metformin (lactic acidosis with renal impairment), beta-blockers (anaphylaxis harder to treat), interleukin-2 [UNVERIFIED-KNOWLEDGE]." },
  tox: { human: "Very large doses: fluid and electrolyte loss [EU-SmPC].", animal: LD, manage: "Rehydrate; monitor renal function for ≥ 3 days; haemodialysis if needed [EU-SmPC]." },
  contra: ["Hypersensitivity to iobitridol; previous major immediate or delayed skin reaction to Xenetix; overt thyrotoxicosis [EU-SmPC]."],
  ae: { common: ["Feeling of warmth, injection-site pain and oedema, taste disturbance, nausea [EU-SmPC]."], serious: ["Anaphylaxis — immediate (within 1 h) or delayed skin reactions [EU-SmPC]", "Contrast-associated kidney injury [UNVERIFIED-KNOWLEDGE]", "Thyroid dysfunction [UNVERIFIED-KNOWLEDGE]"] },
  monitor: ["Observe after injection; resuscitation ready [UNVERIFIED-KNOWLEDGE].", "Renal function in at-risk patients [EU-SmPC]."],
  local: notBT("Iohexol is a commonly used alternative [UNVERIFIED-KNOWLEDGE]."),
  calc: [],
  sources: [EU("Xenetix 250 (iobitridol), solution injectable (France) — RCP, translated from French", BU("60407463"), BD), NEML_SRC],
  dose: { tagline: "Non-ionic iodinated contrast for CT, phlebography, angiography and ERCP — volume set by the examination and weight.",
    cautionTitle: "Allergy risk",
    caution: "Whatever the route and dose, an allergic risk exists. Contraindicated after a previous major immediate or delayed skin reaction to Xenetix, and in overt thyrotoxicosis. Doses must be adapted to the examination, the area to be opacified, body weight and renal function, especially in children [EU-SmPC, translated].",
    adult: [{ ind: "CT thorax (Xenetix 250)", text: "≈ 2 mL/kg (95–170 mL)." }],
    child: [{ ind: "All", text: "Adapt to weight and renal function." }] }
});

})();
/* Brands — not yet checked for this batch; left empty */
(function(){ const B = {};
  Object.entries(B).forEach(([id,b]) => { if (window.FDB && window.FDB[id] && !((window.FDB[id].brands||{}).IN||[]).length) window.FDB[id].brands = b; }); })();
