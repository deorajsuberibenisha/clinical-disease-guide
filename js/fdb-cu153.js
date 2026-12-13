/* Clinical Disease Guide — Drug monograph database, batch CU-153 (13 Dec 2026): see FDB_M records below — batch CU-153.
   Sources: current FDA labels (DailyMed set IDs) and WHO guidance where no FDA label exists; shown in the A–Z via fdbExtra.
   Same rules as js/fdb-a2.js. Uses FDB_M from js/fdb-a2.js (must load after it). */
(function () { // CU-153 scope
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

FDB_M("paracetamol-chlorphenamine", {
  inn: "Paracetamol 325 mg + chlorphenamine 2 mg tablets (Coricidin HBP Cold & Flu-type)", atc: "N02BE51", cls: "Decongestant-free cold/flu combination (OTC)", risk: "Moderate",
  linked: ["paracetamol", "chlorphenamine", "paracetamol-chlorphenamine-dextromethorphan", "paracetamol-chlorphenamine-phenylephrine"],
  forms: ["Tablet: paracetamol 325 mg + chlorphenamine maleate 2 mg [FDA]."],
  moa: "Analgesic/antipyretic + H1 antihistamine, no decongestant [UNVERIFIED-KNOWLEDGE].",
  pk: ["Every 4–6 hours [FDA]."],
  ind: { adult: ["Cold/flu: headache, sneezing, runny nose, minor aches, sore throat, fever [FDA]."], paed: ["Under 12 years: do not use [FDA]."] },
  adult: [["Cold/flu (≥ 12 years)", "2 tablets with water every 4–6 h; max 10 tablets/24 h [FDA]."]],
  paed: { tiers: ["< 12 years: do not use [FDA]."], transition: "Adult dose from 12 years.", calcNote: "Fixed dose; no calculator." },
  adj: { hepatic: "Liver disease or ≥ 3 drinks/day: ask a doctor [FDA].", other: "Drowsiness — avoid driving, alcohol, sedatives [UNVERIFIED-KNOWLEDGE]. Glaucoma, prostate enlargement, breathing problems: ask a doctor [UNVERIFIED-KNOWLEDGE]." },
  tox: { human: "Paracetamol hepatotoxicity; anticholinergic effects [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "Acetylcysteine by paracetamol level [UNVERIFIED-KNOWLEDGE]." },
  contra: ["With any other paracetamol-containing drug [FDA]."],
  ae: { common: ["Drowsiness, dry mouth [UNVERIFIED-KNOWLEDGE]."], serious: ["Severe liver damage > 4 g/day paracetamol [FDA]", "Severe skin reactions [FDA]"] },
  monitor: ["Total daily paracetamol [FDA]."],
  local: notBT("NEML lists paracetamol; chlorphenamine is not listed (cetirizine is) [BT-NEML]."),
  calc: [],
  sources: [FDA("Cold and Flu HBP tablets (acetaminophen 325 mg, chlorpheniramine 2 mg) — Kroger", "fd41e4a4-330f-4409-8ba3-0b3bb6f45bca", "2026-09-10"), NEML_SRC],
  dose: { tagline: "Paracetamol/chlorphenamine — 2 tablets every 4–6 h; max 10/day (≥ 12 years).",
    adult: [{ ind: "Cold/flu", text: "2 tablets q4–6h; max 10/24 h." }],
    child: [{ ind: "< 12 years", text: "Do not use." }] }
});

FDB_M("paracetamol-dexbrompheniramine", {
  inn: "Paracetamol 500 mg + dexbrompheniramine 1 mg caplets (Dologesic-type)", atc: "N02BE51", cls: "Analgesic + antihistamine (OTC)", risk: "Moderate",
  linked: ["paracetamol", "dexbrompheniramine", "paracetamol-chlorphenamine"],
  forms: ["Caplet: paracetamol 500 mg + dexbrompheniramine maleate 1 mg [FDA]."],
  moa: "Analgesic/antipyretic + H1 antihistamine [UNVERIFIED-KNOWLEDGE].",
  pk: ["Every 4–6 hours [FDA]."],
  ind: { adult: ["Minor aches and pains (headache, muscle, back, arthritis, cold, toothache, period pain), fever, and itchy watery eyes from hay fever [FDA]."], paed: ["Under 12 years: do not use [FDA]."] },
  adult: [["Pain/fever with allergy symptoms (≥ 12 years)", "2 caplets every 4–6 h; max 8 caplets/24 h [FDA]."]],
  paed: { tiers: ["< 12 years: do not use [FDA]."], transition: "Adult dose from 12 years.", calcNote: "Fixed dose; no calculator." },
  adj: { hepatic: "Liver disease or ≥ 3 drinks/day: ask a doctor [FDA].", other: "Drowsiness; avoid alcohol and sedatives [UNVERIFIED-KNOWLEDGE]." },
  tox: { human: "Overdose may cause liver damage — prompt medical attention even without symptoms [FDA].", animal: LD, manage: "Acetylcysteine by paracetamol level [UNVERIFIED-KNOWLEDGE]." },
  contra: ["With other paracetamol-containing drugs [FDA]."],
  ae: { common: ["Drowsiness, dry mouth [UNVERIFIED-KNOWLEDGE]."], serious: ["Liver damage in overdose [FDA]", "Severe skin reactions [UNVERIFIED-KNOWLEDGE]"] },
  monitor: ["Total daily paracetamol (8 caplets = 4 g) [FDA]."],
  local: notBT(),
  calc: [],
  sources: [FDA("Dologesic DF caplets (acetaminophen 500 mg, dexbrompheniramine 1 mg) — Llorens", "55768b45-fd98-4779-85b6-6a50c628677e", "2025-12-31"), NEML_SRC],
  dose: { tagline: "Paracetamol/dexbrompheniramine — 2 caplets every 4–6 h; max 8/day (≥ 12 years).",
    adult: [{ ind: "Pain + allergy", text: "2 caplets q4–6h; max 8/24 h." }],
    child: [{ ind: "< 12 years", text: "Do not use." }] }
});

FDB_M("chlorphenamine-dextromethorphan-phenylephrine", {
  inn: "Chlorphenamine 2 mg + dextromethorphan 10 mg + phenylephrine 5 mg per 5 mL syrup", atc: "R05X", cls: "Cough/cold combination (OTC)", risk: "Moderate",
  linked: ["chlorphenamine", "dextromethorphan", "phenylephrine", "chlorphenamine-dextromethorphan", "brompheniramine-dextromethorphan-phenylephrine"],
  forms: ["Liquid per 5 mL: chlorphenamine maleate 2 mg, dextromethorphan HBr 10 mg, phenylephrine HCl 5 mg [FDA]."],
  moa: "Antihistamine + cough suppressant + nasal decongestant [UNVERIFIED-KNOWLEDGE].",
  pk: ["Every 4–6 hours; max 6 doses/24 h [FDA]."],
  ind: { adult: ["Cough from minor throat/bronchial irritation with cold; nasal congestion; hay-fever symptoms [FDA]."], paed: ["From 2 years per label (not to sedate a child) [FDA]."] },
  adult: [["Cough/cold (≥ 12 years)", "10 mL every 4–6 h; max 6 doses/24 h [FDA]."]],
  paed: { tiers: ["6–< 12 years: 5 mL every 4–6 h [FDA].", "2–< 6 years: 2.5 mL every 4–6 h [FDA].", "Max 6 doses/24 h [FDA].", "Many authorities advise against cough/cold medicines under 6 years [UNVERIFIED-KNOWLEDGE]."], transition: "Age bands.", calcNote: "Age-band doses; no calculator." },
  adj: { other: "Not with an MAOI or within 2 weeks of stopping one [FDA]. Never to sedate a child [FDA]. Heart disease, hypertension, thyroid disease, diabetes, glaucoma, prostate enlargement: ask a doctor [UNVERIFIED-KNOWLEDGE]." },
  tox: { human: "Agitation, hypertension, hallucinations, serotonin toxicity, anticholinergic toxicity; deaths in young children [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "Supportive; poison centre [UNVERIFIED-KNOWLEDGE]." },
  contra: ["MAOI use within 2 weeks [FDA].", "To sedate a child [FDA]."],
  ae: { common: ["Drowsiness or excitability (children), dizziness, nervousness [UNVERIFIED-KNOWLEDGE]."], serious: ["Hypertension, arrhythmia (phenylephrine) [UNVERIFIED-KNOWLEDGE]"] },
  monitor: ["Cough > 7 days or with fever/rash/headache — see a doctor [UNVERIFIED-KNOWLEDGE]."],
  local: notBT(),
  calc: [],
  sources: [FDA("Bio-Rytuss liquid (chlorpheniramine 2 mg, dextromethorphan 10 mg, phenylephrine 5 mg/5 mL) — Advanced Generic", "e48e46e3-d3fa-4b25-8b07-bbecc4f0b64b", "2025-12-30"), NEML_SRC],
  dose: { tagline: "Chlorphenamine/DXM/phenylephrine syrup — 10 mL (≥ 12 y), 5 mL (6–11 y), 2.5 mL (2–5 y) every 4–6 h; max 6 doses/day.",
    adult: [{ ind: "Cough/cold", text: "10 mL q4–6h; max 6 doses/24 h." }],
    child: [{ ind: "6–11 years", text: "5 mL q4–6h." }, { ind: "2–5 years", text: "2.5 mL q4–6h." }] }
});

FDB_M("brompheniramine-dextromethorphan-phenylephrine", {
  inn: "Brompheniramine 2 mg + dextromethorphan 10 mg + phenylephrine 5 mg per 10 mL (children's cold & cough)", atc: "R05X", cls: "Cough/cold combination (OTC)", risk: "Moderate",
  linked: ["brompheniramine-pseudoephedrine", "dextromethorphan", "phenylephrine", "chlorphenamine-dextromethorphan-phenylephrine"],
  forms: ["Liquid per 10 mL: brompheniramine maleate 2 mg, dextromethorphan HBr 10 mg, phenylephrine HCl 5 mg [FDA]."],
  moa: "Antihistamine + cough suppressant + nasal decongestant [UNVERIFIED-KNOWLEDGE].",
  pk: ["Every 4 hours; max 6 doses/24 h [FDA]."],
  ind: { adult: ["Nasal congestion, runny nose, cough, sneezing, itchy watery eyes/nose/throat [FDA]."], paed: ["From 6 years [FDA]."] },
  adult: [["Cold/cough (≥ 12 years)", "20 mL every 4 h; max 6 doses/24 h; use the dosing cup provided [FDA]."]],
  paed: { tiers: ["6–< 12 years: 10 mL every 4 h; max 6 doses/24 h [FDA].", "< 6 years: do not use [FDA]."], transition: "Adult dose from 12 years.", calcNote: "Age-band doses; no calculator." },
  adj: { other: "Not with MAOIs (or within 2 weeks) [FDA]. Never to sedate a child [FDA]." },
  tox: { human: "Agitation, hallucinations, tachycardia, serotonin/anticholinergic toxicity [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "Supportive; poison centre [UNVERIFIED-KNOWLEDGE]." },
  contra: ["MAOI use within 2 weeks [FDA].", "Under 6 years [FDA].", "To sedate a child [FDA]."],
  ae: { common: ["Drowsiness or excitability, nervousness [UNVERIFIED-KNOWLEDGE]."], serious: ["Hypertension (phenylephrine) [UNVERIFIED-KNOWLEDGE]"] },
  monitor: ["Symptoms > 7 days or fever — see a doctor [UNVERIFIED-KNOWLEDGE]."],
  local: notBT(),
  calc: [],
  sources: [FDA("Children's Cold and Cough (brompheniramine 2 mg, dextromethorphan 10 mg, phenylephrine 5 mg/10 mL) — Target", "eb912834-1b14-484d-90f7-a8deb52c0d4e", "2026-11-10"), NEML_SRC],
  dose: { tagline: "Brompheniramine/DXM/phenylephrine liquid — 20 mL (≥ 12 y) or 10 mL (6–11 y) every 4 h; max 6 doses/day; not < 6 y.",
    adult: [{ ind: "Cold/cough", text: "20 mL q4h; max 6 doses/24 h." }],
    child: [{ ind: "6–11 years", text: "10 mL q4h; < 6 y do not use." }] }
});

FDB_M("calcium-carbonate-simethicone", {
  inn: "Calcium carbonate 800 mg + simethicone 80 mg per 10 mL (Mylanta All-Family-type)", atc: "A02AC51", cls: "Antacid + antifoam (OTC)", risk: "Standard",
  linked: ["calcium-carbonate", "calcium-carbonate-magnesium-hydroxide-simethicone", "aluminium-magnesium-hydroxide-simethicone"],
  forms: ["Suspension per 10 mL: calcium carbonate 800 mg + simethicone 80 mg [FDA]."],
  moa: "Neutralises acid; simethicone breaks gas bubbles [UNVERIFIED-KNOWLEDGE].",
  pk: ["Shake well; between meals and at bedtime [FDA]."],
  ind: { adult: ["Heartburn, acid indigestion, sour stomach, gas/bloating, overindulgence [FDA]."], paed: ["From 6 years [FDA]."] },
  adult: [["Heartburn / gas (≥ 12 years)", "10–20 mL as needed; max 60 mL/24 h; max dose not > 2 weeks [FDA]."]],
  paed: { tiers: ["6–11 years: 10 mL; max 30 mL/24 h [FDA]."], transition: "Adult dose from 12 years.", calcNote: "Fixed age doses." },
  adj: { renal: "Kidney disease/stones: ask a doctor [UNVERIFIED-KNOWLEDGE].", other: "Separate from tetracyclines, quinolones, iron, levothyroxine by 2 h [UNVERIFIED-KNOWLEDGE]." },
  tox: { human: "Hypercalcaemia/milk-alkali syndrome with large chronic doses [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "Stop; supportive [UNVERIFIED-KNOWLEDGE]." },
  contra: ["None listed [FDA]."],
  ae: { common: ["Constipation, belching [UNVERIFIED-KNOWLEDGE]."], serious: [] },
  monitor: ["Symptoms > 2 weeks — see a doctor [FDA]."],
  local: notBT("NEML lists calcium carbonate tablets [BT-NEML]."),
  calc: [],
  sources: [FDA("Mylanta All-Family Multi Symptom (calcium carbonate 800 mg, simethicone 80 mg/10 mL) — OTC", "a70f113d-d5a3-44f5-b223-cd1b0e159e1a", "2026-04-24"), NEML_SRC],
  dose: { tagline: "Calcium carbonate/simethicone — 10–20 mL as needed (max 60 mL/day); children 6–11 y 10 mL (max 30 mL/day).",
    adult: [{ ind: "Heartburn / gas", text: "10–20 mL; max 60 mL/24 h." }],
    child: [{ ind: "6–11 years", text: "10 mL; max 30 mL/24 h." }] }
});

/*NEXT*/
})();
