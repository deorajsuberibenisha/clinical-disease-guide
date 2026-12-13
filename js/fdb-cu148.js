/* Clinical Disease Guide — Drug monograph database, batch CU-148 (13 Dec 2026): see FDB_M records below — batch CU-148.
   Sources: current FDA labels (DailyMed set IDs) and WHO guidance where no FDA label exists; shown in the A–Z via fdbExtra.
   Same rules as js/fdb-a2.js. Uses FDB_M from js/fdb-a2.js (must load after it). */
(function () { // CU-148 scope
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

FDB_M("dextrose-sodium-chloride", {
  inn: "Dextrose + sodium chloride IV infusion (e.g. 5% dextrose with 0.2%, 0.45% or 0.9% NaCl; 2.5% dextrose/0.45% NaCl)", atc: "B05BB02", cls: "IV maintenance fluid (water, electrolytes, calories)", risk: "Moderate",
  linked: ["dextrose", "sodium-chloride", "dextrose-sodium-chloride-potassium-chloride", "compound-sodium-lactate"],
  forms: ["Bags 250, 500, 1000 mL: 5% dextrose + 0.2%, 0.45% or 0.9% NaCl; 2.5% dextrose + 0.45% NaCl [FDA].", "Osmolarity 280–560 mOsmol/L [FDA]."],
  moa: "Provides free water, sodium, chloride and glucose calories [FDA].",
  pk: ["IV only; peripheral usually acceptable — use a central vein if phlebitis [FDA]."],
  ind: { adult: ["Source of water, electrolytes and calories [FDA]."], paed: ["Same; rate by tolerance to dextrose, especially premature/low-birth-weight infants [FDA]."] },
  adult: [["Maintenance / replacement", "Concentration, rate and volume by age, weight, clinical and metabolic state; increase rate gradually with glucose monitoring [FDA]."]],
  paed: { tiers: ["Volume by weight-based maintenance formula and losses; isotonic (0.9% NaCl-containing) fluid preferred in sick children to avoid hyponatraemia [UNVERIFIED-KNOWLEDGE]."], transition: "Individualised.", calcNote: "No fixed dose — use fluid calculator/maintenance formula." },
  adj: { renal: "Risk of fluid and sodium overload — monitor [FDA].", other: "Do not run with blood through the same set (pseudoagglutination/haemolysis) [FDA]. Air embolism precautions with flexible bags [FDA]." },
  tox: { human: "Fluid overload, hyperglycaemia, hyponatraemic encephalopathy (hypotonic solutions) [FDA].", animal: LD, manage: "Stop/slow infusion; correct electrolytes; insulin for hyperglycaemia [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Hypersensitivity to dextrose or sodium chloride (e.g. corn allergy) [FDA].", "Clinically significant hyperglycaemia [FDA]."],
  ae: { common: ["Infusion-site reactions, phlebitis [UNVERIFIED-KNOWLEDGE]."], serious: ["Hyperglycaemia / hyperosmolar state [FDA]", "Hyponatraemia (encephalopathy), hypernatraemia, hypokalaemia, hyperchloraemia [FDA]", "Fluid overload, pulmonary oedema [FDA]", "Refeeding syndrome [FDA]"] },
  monitor: ["Blood glucose, sodium, potassium, fluid balance [FDA]."],
  local: { neml: "On the Bhutan NEML 2025: dextrose 5% + sodium chloride 0.45% and dextrose 5% + sodium chloride 0.9% [BT-NEML].", strengths: "D5 ½NS; D5NS [BT-NEML].", stg: "" },
  calc: [],
  sources: [FDA("Dextrose and Sodium Chloride Injection, USP — Baxter", "dcbf1907-1841-4afc-ab5d-a9893a2d7256", "2025-08-26"), NEML_SRC],
  dose: { tagline: "Dextrose–saline IV — rate and volume individualised; monitor glucose, sodium and fluid balance.",
    adult: [{ ind: "Maintenance", text: "Individualised volume/rate." }],
    child: [{ ind: "Children", text: "Weight-based maintenance; watch glucose and sodium." }] }
});

FDB_M("dextrose-sodium-chloride-potassium-chloride", {
  inn: "Potassium chloride in dextrose and sodium chloride IV (e.g. KCl 20 mEq/L in 5% dextrose + 0.45% NaCl)", atc: "B05BB02", cls: "IV maintenance fluid with potassium", risk: "High",
  linked: ["dextrose-sodium-chloride", "potassium-chloride", "dextrose-potassium-chloride", "sodium-chloride-potassium-chloride"],
  forms: ["500 mL: KCl 10 mEq in 5% dextrose + 0.2%, 0.33% or 0.45% NaCl [FDA].", "1000 mL: KCl 10, 20, 30 or 40 mEq/L in 5% dextrose + 0.2%, 0.45% or 0.9% NaCl [FDA].", "Osmolarity 361–641 mOsmol/L [FDA]."],
  moa: "Provides water, sodium, potassium, chloride and glucose calories [FDA].",
  pk: ["IV only; higher potassium concentrations irritate peripheral veins [FDA]."],
  ind: { adult: ["Source of water, electrolytes and calories [FDA]."], paed: ["Same; rate guided by dextrose tolerance in neonates [FDA]."] },
  adult: [["Maintenance", "Choose potassium, sodium and dextrose content, rate and volume by age, weight, clinical/metabolic state and concomitant drugs [FDA]."], ["Above maintenance rate", "Check serum potassium often and do serial ECGs [FDA]."]],
  paed: { tiers: ["Individualised; check potassium and glucose frequently [FDA]."], transition: "Individualised.", calcNote: "No fixed dose." },
  adj: { renal: "Renal impairment: high hyperkalaemia risk — avoid or monitor closely [FDA].", other: "Caution with potassium-sparing diuretics, ACE inhibitors/ARBs, ciclosporin, tacrolimus [UNVERIFIED-KNOWLEDGE]." },
  tox: { human: "Hyperkalaemia → arrhythmias, cardiac arrest [FDA].", animal: LD, manage: "Stop; calcium gluconate, insulin–glucose, salbutamol, potassium removal [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Hypersensitivity to components [FDA].", "Clinically significant hyperkalaemia [FDA].", "Clinically significant hyperglycaemia [FDA]."],
  ae: { common: ["Infusion-site pain, phlebitis [UNVERIFIED-KNOWLEDGE]."], serious: ["Hyperkalaemia, arrhythmias [FDA]", "Hyperglycaemia; hyponatraemia; fluid overload [FDA]"] },
  monitor: ["Serum potassium, sodium, glucose, fluid balance; ECG at above-maintenance rates [FDA]."],
  local: notBT("NEML lists dextrose 5% + sodium chloride and potassium chloride 15% concentrate for adding [BT-NEML]."),
  calc: [],
  sources: [FDA("Potassium Chloride in Dextrose and Sodium Chloride Injection, USP — Baxter", "c553fed1-3de5-4826-8eff-633b5923bf0b", "2019-02-21"), ISMP_SRC, NEML_SRC],
  dose: { tagline: "KCl in dextrose–saline IV — individualised rate; monitor potassium (ECG if above maintenance rate).",
    adult: [{ ind: "Maintenance", text: "Individualised; monitor K+." }],
    child: [{ ind: "Children", text: "Individualised; monitor K+ and glucose." }] }
});

FDB_M("dextrose-potassium-chloride", {
  inn: "Potassium chloride 20 mEq/L in 5% dextrose IV", atc: "B05BB02", cls: "IV fluid with potassium (no sodium)", risk: "High",
  linked: ["dextrose", "potassium-chloride", "dextrose-sodium-chloride-potassium-chloride"],
  forms: ["1000 mL bag: potassium chloride 20 mEq in 5% dextrose [FDA]."],
  moa: "Free water, potassium and glucose calories [FDA].",
  pk: ["IV only [FDA]."],
  ind: { adult: ["Source of water, electrolytes and calories [FDA]."], paed: ["Same; rate by dextrose tolerance in neonates [FDA]."] },
  adult: [["Use", "Rate and volume by age, weight, clinical and metabolic state; frequent potassium checks and serial ECGs if given above maintenance rates [FDA]."]],
  paed: { tiers: ["Individualised [FDA]."], transition: "Individualised.", calcNote: "No fixed dose." },
  adj: { renal: "Hyperkalaemia risk in renal impairment [FDA].", other: "Sodium-free and hypotonic once glucose is metabolised — hyponatraemia risk [UNVERIFIED-KNOWLEDGE]." },
  tox: { human: "Hyperkalaemia; hyponatraemia; hyperglycaemia [FDA].", animal: LD, manage: "Stop; treat hyperkalaemia [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Hypersensitivity to potassium chloride or dextrose [FDA].", "Clinically significant hyperkalaemia or hyperglycaemia [FDA]."],
  ae: { common: ["Phlebitis [UNVERIFIED-KNOWLEDGE]."], serious: ["Hyperkalaemia [FDA]", "Hyponatraemia [FDA]", "Hyperglycaemia [FDA]"] },
  monitor: ["Potassium, sodium, glucose, fluid balance [FDA]."],
  local: notBT(),
  calc: [],
  sources: [FDA("Potassium Chloride in Dextrose Injection, USP — Baxter", "45de5402-5e61-4bbd-8bbc-5e3392c9920e", "2019-07-15"), ISMP_SRC, NEML_SRC],
  dose: { tagline: "KCl 20 mEq/L in 5% dextrose IV — individualised; monitor potassium and sodium.",
    adult: [{ ind: "Use", text: "Individualised rate." }],
    child: [{ ind: "Children", text: "Individualised." }] }
});

FDB_M("sodium-chloride-potassium-chloride", {
  inn: "Potassium chloride in 0.9% sodium chloride IV (e.g. 20 or 40 mEq/L)", atc: "B05BB01", cls: "IV electrolyte replacement fluid with potassium", risk: "High",
  linked: ["sodium-chloride", "potassium-chloride", "dextrose-sodium-chloride-potassium-chloride"],
  forms: ["e.g. KCl 20 mEq/L in 0.9% NaCl: Na 154, K 20, Cl 174 mEq/L; 350 mOsmol/L [FDA].", "Also 10, 30, 40 mEq/L presentations [UNVERIFIED-KNOWLEDGE]."],
  moa: "Replaces sodium, chloride, potassium and water [FDA].",
  pk: ["IV only [FDA]."],
  ind: { adult: ["Source of electrolytes and water for hydration [FDA]."], paed: ["Same; no specific paediatric dose [FDA]."] },
  adult: [["Hydration with potassium", "Up to 40 mEq potassium per litre daily usually replaces normal losses; do not exceed 10 mEq/hour or 120 mEq/day; a litre containing 40 mEq should run over 8 hours [FDA]."]],
  paed: { tiers: ["No specific dose — by weight, condition and laboratory values [FDA]."], transition: "Individualised.", calcNote: "Potassium rate ≤ 10 mEq/h (adult label)." },
  adj: { renal: "Renal impairment: hyperkalaemia risk [FDA]." },
  tox: { human: "Hyperkalaemia; fluid/sodium overload [FDA].", animal: LD, manage: "Stop; treat hyperkalaemia [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Conditions where added sodium, potassium or chloride would be harmful [FDA]."],
  ae: { common: ["Infusion-site pain, phlebitis [FDA]."], serious: ["Hyperkalaemia and arrhythmias [FDA]", "Fluid overload, pulmonary oedema [FDA]"] },
  monitor: ["Electrolytes, fluid balance [FDA]."],
  local: notBT("NEML lists sodium chloride 0.9% and potassium chloride 15% concentrate [BT-NEML]."),
  calc: [],
  sources: [FDA("Potassium Chloride in 0.9% Sodium Chloride Injection — B. Braun", "ecc38772-246a-46c4-b42a-b9b81124f27f", "2026-11-13"), ISMP_SRC, NEML_SRC],
  dose: { tagline: "KCl in 0.9% NaCl IV — potassium no faster than 10 mEq/h or 120 mEq/day (adult).",
    adult: [{ ind: "Hydration + K+", text: "≤ 10 mEq K+/h; 40 mEq/L over 8 h." }],
    child: [{ ind: "Children", text: "Individualised." }] }
});

FDB_M("multiple-electrolytes-injection", {
  inn: "Multiple electrolytes injection type 1 (Plasma-Lyte A pH 7.4)", atc: "B05BB01", cls: "Balanced crystalloid IV fluid", risk: "Moderate",
  linked: ["compound-sodium-lactate", "sodium-chloride", "albumin-human"],
  forms: ["Per litre: Na 140, K 5, Mg 3, Cl 98, acetate 27, gluconate 23 mEq; 294 mOsmol/L; pH 7.4 [FDA]."],
  moa: "Isotonic balanced crystalloid; acetate and gluconate are metabolised to bicarbonate [FDA].",
  pk: ["IV; isotonic [FDA]."],
  ind: { adult: ["Source of water and electrolytes, or as an alkalinising agent [FDA]."], paed: ["Use with monitoring [UNVERIFIED-KNOWLEDGE]."] },
  adult: [["Resuscitation / replacement", "Volume and rate by clinical state (age, weight, losses, labs) [UNVERIFIED-KNOWLEDGE]."], ["Administration", "Do not connect bags in series, close vents, do not pressurise bags (air embolism) [FDA]."]],
  paed: { tiers: ["Individualised [UNVERIFIED-KNOWLEDGE]."], transition: "Individualised.", calcNote: "No fixed dose." },
  adj: { renal: "Severe renal impairment: potassium and magnesium accumulation, fluid overload [UNVERIFIED-KNOWLEDGE].", other: "Compatible with blood (no calcium) [UNVERIFIED-KNOWLEDGE]." },
  tox: { human: "Fluid overload; metabolic alkalosis with excess [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "Stop; supportive [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Known hypersensitivity to the product [FDA]."],
  ae: { common: ["Infusion-site reactions [UNVERIFIED-KNOWLEDGE]."], serious: ["Hypersensitivity and infusion reactions [FDA]", "Fluid/electrolyte overload, hyperkalaemia in renal impairment [UNVERIFIED-KNOWLEDGE]"] },
  monitor: ["Electrolytes, acid–base, fluid balance [UNVERIFIED-KNOWLEDGE]."],
  local: notBT("NEML lists compound sodium lactate (Ringer's lactate) and 0.9% sodium chloride [BT-NEML]."),
  calc: [],
  sources: [FDA("PLASMA-LYTE A Injection pH 7.4 (Multiple Electrolytes Injection, Type 1, USP) — Baxter", "6ec9e61c-2c26-402f-8604-f446b2e34058", "2019-08-05"), NEML_SRC],
  dose: { tagline: "Plasma-Lyte A — balanced isotonic crystalloid (Na 140, K 5, Mg 3, Cl 98 mEq/L); volume by clinical need.",
    adult: [{ ind: "Fluid replacement", text: "Individualised volume/rate." }],
    child: [{ ind: "Children", text: "Individualised." }] }
});

/*NEXT*/
})();
