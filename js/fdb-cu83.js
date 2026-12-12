/* Clinical Disease Guide — Drug monograph database, batch CU-83 (12 Dec 2026): see FDB_M records below — current FDA labels (DailyMed set IDs).
   Sources: current FDA labels (DailyMed set IDs) — drugs missing from the WHO/NLM index; shown in the A–Z via fdbExtra.
   Same rules as js/fdb-a2.js. Uses FDB_M from js/fdb-a2.js (must load after it). */
(function () { // CU-83 scope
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

FDB_M("anacaulase-bcdb", {
  inn: "Anacaulase-bcdb (bromelain-based enzymatic debridement)", atc: "D03BA03", cls: "Topical proteolytic enzyme (burn eschar removal)", risk: "Standard",
  linked: ["silver-sulfadiazine"],
  forms: ["Topical gel 8.8%: lyophilised powder (2 g or 5 g) mixed with gel vehicle (20 g or 50 g) [FDA]."],
  moa: "Proteolytic enzymes from pineapple stem dissolve burn eschar [UNVERIFIED-KNOWLEDGE].",
  pk: ["Bromelain half-life 12 ± 4 h [FDA]."],
  ind: { adult: ["Eschar removal in deep partial-thickness and/or full-thickness thermal burns [FDA]."], paed: ["Children (≥ 6 y up to 15% BSA; < 6 y up to 10% BSA) [FDA]."] },
  adult: [["Application", "3 mm layer (tongue-depressor thickness) on up to 15% BSA per application; remove after 4 h [FDA]."], ["Second application", "May repeat after 24 h (same or new area); total treated area ≤ 20% BSA [FDA]."], ["Mixing", "2 g powder + 20 g gel covers ≤ 180 cm²; 5 g + 50 g covers ≤ 450 cm² [FDA]."]],
  paed: { tiers: ["≥ 6 years: up to 15% BSA, one application, remove after 4 h; no second application [FDA].", "< 6 years: up to 10% BSA, one application [FDA]."], transition: "Adult limits from adulthood.", calcNote: "Topical %BSA — no calculator." },
  adj: { other: "Avoid in uncontrolled coagulation disorders; caution with anticoagulants [FDA]. Not established for chemical/electrical burns, face, perineum, genitalia [FDA]." },
  tox: { human: "Not described [NEP].", animal: LD, manage: "Remove the gel; supportive [FDA]." },
  contra: ["Hypersensitivity to anacaulase-bcdb, bromelain, pineapple, papaya or papain [FDA]."],
  ae: { common: ["Pruritus, pyrexia (> 10%) [FDA]."], serious: ["Anaphylaxis [FDA]", "Coagulopathy [FDA]"] },
  monitor: ["Coagulation in at-risk patients; wound bed after removal [FDA] [UNVERIFIED-KNOWLEDGE]."],
  local: notBT(),
  calc: [],
  sources: [FDA("NEXOBRID (anacaulase-bcdb) topical gel — Vericel", "1a2f23ad-78ef-43fa-9864-6bd77aac9e57", "2025-09-11"), NEML_SRC],
  dose: { tagline: "Enzymatic burn debridement — 3 mm layer for 4 h on ≤ 15% BSA (adults may repeat once; total ≤ 20%).",
    adult: [{ ind: "Deep partial/full-thickness burns", text: "3 mm layer ≤ 15% BSA for 4 h; one repeat at 24 h; total ≤ 20% BSA." }],
    child: [{ ind: "≥ 6 y / < 6 y", text: "One application, ≤ 15% / ≤ 10% BSA." }] }
});

FDB_M("remestemcel-l", {
  inn: "Remestemcel-L (-rknd)", atc: "L04AX", cls: "Allogeneic bone-marrow mesenchymal stromal cell therapy", risk: "Standard",
  linked: ["ruxolitinib"],
  forms: ["Cell suspension ~25 × 10⁶ MSC per 6 mL cryovial (6.68 × 10⁶/mL) [FDA]."],
  moa: "Immunomodulatory mesenchymal stromal cells [FDA].",
  pk: ["IV [FDA]."],
  ind: { adult: ["Not labelled in adults [FDA]."], paed: ["Steroid-refractory acute GvHD in children ≥ 2 months [FDA]."] },
  adult: [["—", "Paediatric label [FDA]."]],
  paed: { tiers: ["2 × 10⁶ MSC/kg IV twice weekly for 4 weeks (8 infusions), ≥ 3 days apart [FDA].", "Assess at day 28: complete response → stop; partial/mixed → further course per label [FDA].", "Premedicate with corticosteroid and antihistamine [FDA]."], transition: "Paediatric only.", calcNote: "Cells/kg — dose in million cells." },
  adj: { other: "May transmit infectious agents; ectopic tissue formation possible [FDA]." },
  tox: { human: "Not described [NEP].", animal: LD, manage: "Supportive [NEP]." },
  contra: ["Hypersensitivity to DMSO or porcine/bovine proteins [FDA]."],
  ae: { common: ["Infections (viral, bacterial), fever, haemorrhage, oedema, abdominal pain, hypertension (≥ 20%) [FDA]."], serious: ["Hypersensitivity/infusion reactions [FDA]"] },
  monitor: ["Infusion reactions; GvHD response at day 28 [FDA]."],
  local: notBT(),
  calc: [
    { drug: "remestemcel-l", indication_id: "gvhd", label: "SR-aGvHD, children ≥ 2 months — 2 million MSC/kg IV twice weekly", route: "IV", population: pop(2, 215, null, null),
      basis: "mg_per_kg", dose: { value: 2, unit: "million cells", per: "dose" }, interval_h: null, divided_doses: 1, caps: {}, weight_basis: "actual",
      formulations: [], rounding: "Nearest 1 million cells", flags: ["Twice weekly × 4 weeks, ≥ 3 days apart", "Premedicate"], sources: ["FDA"] }
  ],
  sources: [FDA("RYONCIL (remestemcel-L-rknd) — Mesoblast", "a4e0918f-7444-4694-adeb-d38d98345659", "2025-09-11"), NEML_SRC],
  dose: { tagline: "MSC therapy for steroid-refractory acute GvHD in children — 2 × 10⁶ cells/kg IV twice weekly × 4 weeks.",
    adult: [{ ind: "—", text: "Paediatric label only." }],
    child: [{ ind: "Steroid-refractory acute GvHD (≥ 2 months)", text: "2 × 10⁶ MSC/kg twice weekly × 4 weeks.", calc: ["gvhd"] }] }
});

FDB_M("allogeneic-thymus-tissue", {
  inn: "Allogeneic processed thymus tissue (-agdc)", atc: "L04AX", cls: "Tissue-engineered thymus implant", risk: "Standard",
  linked: [],
  forms: ["Slices of processed thymus tissue on filter membranes (up to 42 slices per patient) [FDA]."],
  moa: "Implanted thymus supports T-cell development [UNVERIFIED-KNOWLEDGE].",
  pk: ["Surgical implantation into quadriceps muscle [UNVERIFIED-KNOWLEDGE]."],
  ind: { adult: ["Not applicable [NEP]."], paed: ["Immune reconstitution in children with congenital athymia; not for SCID [FDA]."] },
  adult: [["—", "Paediatric product [FDA]."]],
  paed: { tiers: ["5,000–22,000 mm² of tissue surface area per m² BSA, implanted surgically; dose prepared by the manufacturer [FDA].", "Immunosuppression per phenotype and PHA levels [FDA]."], transition: "Paediatric only.", calcNote: "Surgical implant — no calculator." },
  adj: { renal: "Consider baseline renal function when choosing immunosuppressants [FDA]." },
  tox: { human: "Standard care if > 22,000 mm²/m² given [FDA].", animal: LD, manage: "Supportive [FDA]." },
  contra: ["None [FDA]."],
  ae: { common: ["Hypertension, cytokine release syndrome, rash, hypomagnesaemia, renal impairment (≥ 10%) [FDA]."], serious: ["GvHD; autoimmune disorders; infections before reconstitution (6–12 months) [FDA]"] },
  monitor: ["Infection control until thymic function develops; GvHD; autoimmunity [FDA]."],
  local: notBT(),
  calc: [],
  sources: [FDA("RETHYMIC (allogeneic processed thymus tissue-agdc) — Sumitomo", "e0022c28-8cda-4f1e-bcf1-1f440d37ec4a", "2025-10-31"), NEML_SRC],
  dose: { tagline: "Thymus tissue implant for congenital athymia — 5,000–22,000 mm²/m² BSA, surgically implanted.",
    adult: [{ ind: "—", text: "Paediatric product." }],
    child: [{ ind: "Congenital athymia", text: "5,000–22,000 mm²/m² BSA (surgical)." }] }
});

FDB_M("fluoroestradiol-18f", {
  inn: "Fluoroestradiol (18F)", atc: "V09IX", cls: "PET radiopharmaceutical (oestrogen receptor imaging)", risk: RADIO,
  linked: ["fludeoxyglucose-18f"],
  forms: ["Injection 148–3,700 MBq/mL at end of synthesis [FDA]."],
  moa: "Binds oestrogen receptors in ER-positive lesions [UNVERIFIED-KNOWLEDGE].",
  pk: ["Imaging 80 min (20–80) after injection [FDA]."],
  ind: { adult: ["PET detection of ER-positive lesions as an adjunct to biopsy in recurrent or metastatic breast cancer [FDA]."], paed: ["Not established [FDA]."] },
  adult: [["PET", "222 MBq (6 mCi), range 111–222 MBq, IV over 1–2 min (≤ 10 mL); then saline flush [FDA]."]],
  paed: { tiers: ["Not established [FDA]."], transition: "Adults.", calcNote: "Activity — no calculator." },
  adj: { other: "Do not use instead of biopsy; interrupt breastfeeding [FDA]." },
  tox: { human: "Radiation [FDA].", animal: LD, manage: "Hydration and voiding [UNVERIFIED-KNOWLEDGE]." },
  contra: ["None [FDA]."],
  ae: { common: ["Injection-site pain, dysgeusia [FDA]."], serious: [] },
  monitor: ["Radiation safety [FDA]."],
  local: notBT(),
  calc: [],
  sources: [FDA("CERIANNA (fluoroestradiol F 18) injection — GE Healthcare", "b2c2a2df-cf3e-4a29-a033-231ed5a94b58", "2026-01-12"), NEML_SRC],
  dose: { tagline: "ER-PET tracer for metastatic breast cancer — 222 MBq (111–222) IV; adjunct to biopsy.",
    adult: [{ ind: "ER-positive lesion imaging", text: "111–222 MBq IV." }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("floretyrosine-18f", {
  inn: "Floretyrosine (18F) (FET)", atc: "V09IX", cls: "PET radiopharmaceutical (amino acid tracer)", risk: RADIO,
  linked: ["fluorodopa-18f"],
  forms: ["Injection 185–11,100 MBq/mL at end of synthesis [FDA]."],
  moa: "Amino-acid transport into glioma cells [UNVERIFIED-KNOWLEDGE].",
  pk: ["Fast ≥ 4 h before imaging [FDA]."],
  ind: { adult: ["PET to differentiate recurrent/progressive glioma from treatment-related change, with other evaluations [FDA]."], paed: ["From 1 month [FDA]."] },
  adult: [["Adults", "185–259 MBq (5–7 mCi) IV bolus [FDA]."]],
  paed: { tiers: ["≥ 1 month: 3 MBq/kg (0.081 mCi/kg); min 14 MBq, max 259 MBq [FDA]."], transition: "Adult activity in adults.", calcNote: "MBq/kg with min/max." },
  adj: { other: "Temporarily stop breastfeeding [FDA]." },
  tox: { human: "Radiation [FDA].", animal: LD, manage: "Hydration and frequent voiding [FDA]." },
  contra: ["None [FDA]."],
  ae: { common: ["Headache (≥ 0.5%) [FDA]."], serious: ["Image misinterpretation [FDA]"] },
  monitor: ["Correlate with clinical findings [FDA]."],
  local: notBT(),
  calc: [
    { drug: "floretyrosine-18f", indication_id: "child", label: "Glioma PET, children ≥ 1 month — 3 MBq/kg (14–259 MBq)", route: "IV", population: pop(1, 215, null, null),
      basis: "mg_per_kg", dose: { value: 3, unit: "MBq", per: "dose" }, interval_h: null, divided_doses: 1, caps: { max_single: 259, unit: "MBq" }, weight_basis: "actual",
      formulations: [], rounding: "Nearest 1 MBq", flags: ["Minimum 14 MBq", "Fast ≥ 4 h"], sources: ["FDA"] }
  ],
  sources: [FDA("PIXCLARA (floretyrosine F 18) injection — Telix", "dc78b128-3768-4448-b019-61574db05714", "2026-10-07"), NEML_SRC],
  dose: { tagline: "FET-PET for recurrent glioma vs treatment change — adults 185–259 MBq; children 3 MBq/kg (14–259).",
    adult: [{ ind: "Glioma PET", text: "185–259 MBq IV." }],
    child: [{ ind: "≥ 1 month", text: "3 MBq/kg (14–259 MBq).", calc: ["child"] }] }
});

/*NEXT*/
})();
