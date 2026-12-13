/* Clinical Disease Guide — Drug monograph database, batch CU-149 (13 Dec 2026): see FDB_M records below — batch CU-149.
   Sources: current FDA labels (DailyMed set IDs) and WHO guidance where no FDA label exists; shown in the A–Z via fdbExtra.
   Same rules as js/fdb-a2.js. Uses FDB_M from js/fdb-a2.js (must load after it). */
(function () { // CU-149 scope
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

const OPI = "High-alert — opioids are on the ISMP list of high-alert medications [ISMP]";
const INS = "High-alert — insulin is on the ISMP list of high-alert medications [ISMP]";
const COMBO = "Fixed-dose combination — see the single-ingredient monographs for full detail of each component.";

const WHO_MAL = ["WHO-MAL", "WHO guidelines for malaria — World Health Organization, 10 September 2026", "https://iris.who.int/handle/10665/387504"];
const BT_HIV = ["BT-HIV", "National Guidelines on Treatment and Management of HIV & AIDS 2024 — Ministry of Health, Bhutan", ""];
const BT_TB = ["BT-TB", "Integrated National Guidelines for Management of TB in Bhutan, 8th ed. (March 2024 update) and National Guidelines for Management of Pediatric TB, 2024 update — NTCP, Ministry of Health", ""];
const NOFDA = "No current US FDA label; WHO and Bhutan sources used.";
const OTC = "OTC monograph product — label 'Drug Facts'; many brands.";

FDB_M("compound-sodium-lactate-dextrose", {
  inn: "Lactated Ringer's (compound sodium lactate) + 5% dextrose IV", atc: "B05BB02", cls: "Balanced crystalloid with dextrose", risk: "Moderate",
  linked: ["compound-sodium-lactate", "dextrose", "dextrose-sodium-chloride"],
  forms: ["Per litre: Na 130, K 4, Ca 3, Cl 109, lactate 28 mEq + dextrose 50 g; 179 kcal; 525 mOsmol/L (hypertonic) [FDA]."],
  moa: "Replaces extracellular fluid and electrolytes; dextrose adds calories; lactate is metabolised to bicarbonate [FDA].",
  pk: ["IV [FDA]."],
  ind: { adult: ["Replacement of extracellular fluid and electrolyte losses, with minimal carbohydrate calories [FDA]."], paed: ["Same; select dextrose rate carefully in neonates and low-birth-weight infants (hyper/hypoglycaemia) [FDA]."] },
  adult: [["Replacement", "Dose by age, weight and clinical condition [FDA]."]],
  paed: { tiers: ["Individualised; monitor glucose in neonates [FDA]."], transition: "Individualised.", calcNote: "No fixed dose." },
  adj: { renal: "Potassium-containing — use with great care in hyperkalaemia, severe renal failure [FDA].", hepatic: "Lactate needs hepatic metabolism — caution in liver failure [UNVERIFIED-KNOWLEDGE].", other: "Calcium: do not give through the same set as blood (clotting); incompatible with ceftriaxone in neonates [FDA] [UNVERIFIED-KNOWLEDGE]." },
  tox: { human: "Fluid overload; hyperglycaemia; metabolic alkalosis [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "Stop; supportive [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Lactic acidosis (lactate-containing solutions) [FDA]."],
  ae: { common: ["Infusion-site reactions [UNVERIFIED-KNOWLEDGE]."], serious: ["Fluid overload, pulmonary oedema [FDA]", "Hyperkalaemia in renal impairment [FDA]", "Hyperglycaemia [UNVERIFIED-KNOWLEDGE]"] },
  monitor: ["Electrolytes, glucose, fluid balance [FDA]."],
  local: notBT("NEML lists compound sodium lactate (without dextrose) [BT-NEML]."),
  calc: [],
  sources: [FDA("Lactated Ringer's and 5% Dextrose Injection, USP — ICU Medical", "d310d170-5eeb-471b-af1a-0e845001d21d", "2025-11-02"), NEML_SRC],
  dose: { tagline: "Ringer's lactate with 5% dextrose — individualised replacement; not in lactic acidosis; not with blood in the same line.",
    adult: [{ ind: "Replacement", text: "Individualised." }],
    child: [{ ind: "Children", text: "Individualised; watch glucose." }] }
});

FDB_M("crrt-replacement-solution", {
  inn: "Bicarbonate-buffered CRRT replacement solutions (PRISMASOL; PHOXILLUM with phosphate)", atc: "B05ZB", cls: "Haemofiltration replacement fluid", risk: "High",
  linked: ["sodium-bicarbonate", "potassium-chloride", "icodextrin", "peritoneal-dialysis-dextrose"],
  forms: ["5 L two-compartment bags (A 250 mL electrolytes + B 4,750 mL bicarbonate buffer), mixed before use; 7 PRISMASOL and 2 PHOXILLUM formulations with different K, Ca, phosphate and dextrose content [FDA]."],
  moa: "Replaces plasma water removed by ultrafiltration and corrects electrolytes and acid–base during CRRT [FDA].",
  pk: ["Extracorporeal use with CRRT equipment only [FDA]."],
  ind: { adult: ["Replacement solution in continuous renal replacement therapy; also in drug poisoning when CRRT is used [FDA]."], paed: ["Children — same [FDA]."] },
  adult: [["CRRT", "Individualise formulation and rate by fluid, electrolyte, acid–base and glucose balance; under an intensive-care physician; mix compartments immediately before use [FDA]."],
    ["Typical dose", "Effluent 20–25 mL/kg/h (KDIGO) [UNVERIFIED-KNOWLEDGE]."]],
  paed: { tiers: ["Individualised by specialist [FDA]."], transition: "Individualised.", calcNote: "No fixed dose." },
  adj: { other: "Choose potassium/phosphate-containing formulations according to serum levels [FDA]." },
  tox: { human: "Electrolyte and acid–base derangement, hypothermia, fluid imbalance [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "Adjust formulation and rate [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Known hypersensitivity to the products [FDA]."],
  ae: { common: ["Electrolyte imbalance [FDA]."], serious: ["Hypo/hyperkalaemia, hypophosphataemia, acid–base disturbance [FDA]", "Hypervolaemia/hypovolaemia [FDA]", "Hyperglycaemia with dextrose-containing formulas [UNVERIFIED-KNOWLEDGE]"] },
  monitor: ["Haemodynamics, fluid balance, potassium, phosphate, other electrolytes, acid–base, glucose [FDA]."],
  local: notBT("NEML haemodialysis section lists bicarbonate dialysis concentrates [BT-NEML]."),
  calc: [],
  sources: [FDA("PRISMASOL and PHOXILLUM replacement solutions — Vantive (Baxter)", "7f675fee-8940-4ece-bb0c-75ac79d8708c", "2025-05-31"), NEML_SRC],
  dose: { tagline: "PRISMASOL/PHOXILLUM — CRRT replacement fluid; formulation and rate individualised (ICU).",
    adult: [{ ind: "CRRT", text: "Individualised; mix bag before use." }],
    child: [{ ind: "Children", text: "Specialist use." }] }
});

FDB_M("peritoneal-dialysis-dextrose", {
  inn: "Dextrose peritoneal dialysis solution (DIANEAL PD-2 / Low Calcium 1.5%, 2.5%, 4.25%)", atc: "B05DB", cls: "Peritoneal dialysis solution", risk: "Moderate",
  linked: ["icodextrin", "crrt-replacement-solution", "heparin"],
  forms: ["Dextrose 1.5%, 2.5% or 4.25%; per litre Na 132, Ca 3.5 (PD-2) or 2.5 (Low Calcium), Mg 0.5, Cl 96/95, lactate 40 mEq; 344–485 mOsmol/L [FDA]."],
  moa: "Dextrose creates an osmotic gradient for ultrafiltration; diffusion removes urea, creatinine and potassium [UNVERIFIED-KNOWLEDGE].",
  pk: ["Intraperitoneal only — not IV or intra-arterial [FDA]."],
  ind: { adult: ["Acute or chronic renal failure (CAPD or APD) [FDA]."], paed: ["Children — fill volume by body size [UNVERIFIED-KNOWLEDGE]."] },
  adult: [["PD", "Mode, frequency, formulation, fill volume, dwell time and length by clinical state; usual adult fill 2.0–2.5 L per 1.73 m² [FDA]."],
    ["Product choice", "Use the lowest dextrose strength that achieves ultrafiltration (avoid dehydration, protein loss) [FDA]."]],
  paed: { tiers: ["Fill volume by body surface area; specialist [UNVERIFIED-KNOWLEDGE]."], transition: "Individualised.", calcNote: "Fill 2.0–2.5 L/1.73 m² (adult label)." },
  adj: { other: "Diabetes: glucose absorption — adjust insulin [UNVERIFIED-KNOWLEDGE]." },
  tox: { human: "Overfill: abdominal distension, respiratory compromise [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "Drain; supportive [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Pre-existing severe lactic acidosis [FDA]."],
  ae: { common: ["Abdominal discomfort, hyperglycaemia, weight gain [UNVERIFIED-KNOWLEDGE]."], serious: ["Peritonitis [FDA]", "Encapsulating peritoneal sclerosis [FDA]", "Lactic acidosis in at-risk patients [FDA]", "Fluid, electrolyte and nutritional imbalance [FDA]"] },
  monitor: ["Electrolytes, glucose, fluid status, protein; effluent clarity (peritonitis) [FDA]."],
  local: notBT(),
  calc: [],
  sources: [FDA("DIANEAL PD-2 and Low Calcium peritoneal dialysis solutions with dextrose — Vantive (Baxter)", "aa268d3f-7389-4f25-801f-5d4825495f08", "2026-04-16"), NEML_SRC],
  dose: { tagline: "Dianeal PD (1.5/2.5/4.25% dextrose) — intraperitoneal; adult fill 2.0–2.5 L per 1.73 m²; lowest effective dextrose.",
    adult: [{ ind: "PD", text: "Fill 2.0–2.5 L/1.73 m²; individualised." }],
    child: [{ ind: "Children", text: "Specialist; by BSA." }] }
});

FDB_M("multivitamin-fluoride", {
  inn: "Multivitamin with sodium fluoride chewable tablets (0.25, 0.5, 1 mg fluoride) / drops", atc: "A11BA", cls: "Paediatric vitamin + fluoride supplement (Rx)", risk: "Standard",
  linked: ["sodium-fluoride", "vitamin-b-complex", "colecalciferol"],
  forms: ["Chewable tablets with fluoride 0.25, 0.5 or 1 mg plus vitamins A, C, D, E, B1, B2, niacin, B6, B12, folate [FDA]."],
  moa: "Fluoride forms caries-resistant fluorapatite in developing enamel; vitamins supplement the diet [FDA].",
  pk: ["Chew or dissolve in the mouth (topical + systemic fluoride) [FDA]."],
  ind: { adult: ["Not for adults."], paed: ["Children in areas with low drinking-water fluoride: caries prevention plus vitamin supplementation [FDA]."] },
  adult: [["Adults", "Not indicated."]],
  paed: { tiers: ["0.5 mg fluoride tablet: 4–6 years if water fluoride < 0.3 ppm; ≥ 6 years if water 0.3–0.6 ppm [FDA].", "1 tablet daily, chewed or dissolved [FDA].", "Not chewable tablets under 4 years [FDA]."], transition: "By age and water fluoride.", calcNote: "Check water fluoride level first [FDA]." },
  adj: { other: "Avoid dairy within 1 hour (reduces fluoride absorption) [FDA]. Do not exceed dose — dental fluorosis [FDA]." },
  tox: { human: "Acute fluoride overdose: GI pain, vomiting, hypocalcaemia; chronic: fluorosis [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "Calcium/milk orally; poison centre [FDA] [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Water fluoride above 0.6 ppm [UNVERIFIED-KNOWLEDGE]."],
  ae: { common: ["Rare rash, GI upset [UNVERIFIED-KNOWLEDGE]."], serious: ["Dental fluorosis with excess [FDA]"] },
  monitor: ["Water fluoride level; total fluoride sources [FDA]."],
  local: notBT(),
  calc: [],
  sources: [FDA("Multivitamin with Fluoride 0.5 mg chewable tablets (unapproved Rx product)", "0800f4ef-1d98-4c0f-a016-501791973f66", "2026-03-27"), NEML_SRC],
  dose: { tagline: "Multivitamin + fluoride — 1 chewable tablet daily by age and water fluoride (e.g. 0.5 mg at 4–6 y if water < 0.3 ppm).",
    adult: [{ ind: "Adults", text: "Not indicated." }],
    child: [{ ind: "4–6 y, water < 0.3 ppm", text: "0.5 mg fluoride tablet daily." }, { ind: "≥ 6 y, water 0.3–0.6 ppm", text: "0.5 mg tablet daily." }] }
});

FDB_M("hydrocortisone-iodoquinol", {
  inn: "Hydrocortisone acetate 1.9% + iodoquinol 1% gel/cream (Alcortin A-type)", atc: "D07BA04", cls: "Topical corticosteroid + antifungal/antibacterial", risk: "Standard",
  linked: ["hydrocortisone", "clioquinol"],
  forms: ["Per gram: hydrocortisone acetate 19 mg + iodoquinol 10 mg [FDA]."],
  moa: "Hydrocortisone is anti-inflammatory; iodoquinol (halogenated hydroxyquinoline) has antifungal and antibacterial activity [UNVERIFIED-KNOWLEDGE].",
  pk: ["Topical [FDA]."],
  ind: { adult: ["'Possibly effective' (DESI): contact/atopic dermatitis, impetiginised eczema, nummular eczema, stasis dermatitis, pyoderma and similar infected dermatoses [FDA]."], paed: ["Use with care — more systemic absorption [UNVERIFIED-KNOWLEDGE]."] },
  adult: [["Dermatoses", "Apply to affected areas 3–4 times daily [FDA]."]],
  paed: { tiers: ["Sparingly, shortest time [UNVERIFIED-KNOWLEDGE]."], transition: "Same.", calcNote: "Topical; no calculator." },
  adj: { other: "External use only; not in eyes, lips or mucosa [FDA]. May stain skin/clothing yellow; may interfere with thyroid function tests [UNVERIFIED-KNOWLEDGE]." },
  tox: { human: "HPA suppression with large-area/occlusive use [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "Stop [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Hypersensitivity to any ingredient [FDA]."],
  ae: { common: ["Irritation — stop if it develops [FDA]."], serious: ["Skin atrophy with prolonged use [UNVERIFIED-KNOWLEDGE]"] },
  monitor: ["Response; irritation [FDA]."],
  local: notBT("NEML lists hydrocortisone 1% cream [BT-NEML]."),
  calc: [],
  sources: [FDA("Hydrocortisone acetate 1.9% / iodoquinol 1% gel (unapproved Rx product) — KMM Pharmaceuticals", "d9170a5e-730e-f7c7-e053-2995a90aa6bc", "2024-11-04"), NEML_SRC],
  dose: { tagline: "Hydrocortisone/iodoquinol — apply 3–4 times daily to infected or inflamed dermatoses; external only.",
    adult: [{ ind: "Dermatoses", text: "3–4 times daily." }],
    child: [{ ind: "Children", text: "Sparingly." }] }
});

/*NEXT*/
})();
