/* Clinical Disease Guide — Drug monograph database, batch CU-152 (13 Dec 2026): see FDB_M records below — batch CU-152.
   Sources: current FDA labels (DailyMed set IDs) and WHO guidance where no FDA label exists; shown in the A–Z via fdbExtra.
   Same rules as js/fdb-a2.js. Uses FDB_M from js/fdb-a2.js (must load after it). */
(function () { // CU-152 scope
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

FDB_M("paracetamol-chlorphenamine-dextromethorphan", {
  inn: "Paracetamol 325 mg + chlorphenamine 2 mg + dextromethorphan 10 mg (Coricidin HBP Cold & Flu-type)", atc: "N02BE51", cls: "Decongestant-free cold/flu combination (OTC)", risk: "Moderate",
  linked: ["paracetamol", "chlorphenamine", "dextromethorphan", "chlorphenamine-dextromethorphan", "paracetamol-chlorphenamine-phenylephrine"],
  forms: ["Caplet: paracetamol 325 mg + chlorphenamine maleate 2 mg + dextromethorphan HBr 10 mg [FDA]."],
  moa: "Analgesic/antipyretic + H1 antihistamine + cough suppressant; no decongestant (suitable with high blood pressure) [UNVERIFIED-KNOWLEDGE].",
  pk: ["Every 4 hours [FDA]."],
  ind: { adult: ["Cold and flu: aches, sore throat, sneezing, headache, runny nose, cough, fever [FDA]."], paed: ["< 12 years: ask a doctor [FDA]."] },
  adult: [["Cold/flu (≥ 12 years)", "2 caplets every 4 h while symptoms persist; max 10 caplets/24 h [FDA]."]],
  paed: { tiers: ["< 12 years: ask a doctor [FDA]."], transition: "Adult dose from 12 years.", calcNote: "Fixed dose; no calculator." },
  adj: { hepatic: "Liver disease or ≥ 3 drinks/day: ask a doctor (paracetamol) [FDA].", other: "Not with MAOIs or within 2 weeks of stopping (dextromethorphan) [UNVERIFIED-KNOWLEDGE]. Drowsiness — avoid driving, alcohol, sedatives [UNVERIFIED-KNOWLEDGE]." },
  tox: { human: "Paracetamol hepatotoxicity; dextromethorphan serotonin toxicity/dissociation; anticholinergic effects [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "Acetylcysteine by paracetamol level; supportive [UNVERIFIED-KNOWLEDGE]." },
  contra: ["With other paracetamol-containing products [FDA].", "MAOI use within 2 weeks [UNVERIFIED-KNOWLEDGE]."],
  ae: { common: ["Drowsiness, dizziness, dry mouth [UNVERIFIED-KNOWLEDGE]."], serious: ["Severe liver damage > 4 g/day paracetamol [FDA]", "Severe skin reactions [FDA]"] },
  monitor: ["Total daily paracetamol [FDA]."],
  local: notBT(),
  calc: [],
  sources: [FDA("Multi-Symptom Flu HBP caplets (acetaminophen 325 mg, chlorpheniramine 2 mg, dextromethorphan 10 mg) — OTC", "50f3157b-5788-4b63-835a-e60c8dc33df9", "2026-11-10"), NEML_SRC],
  dose: { tagline: "Paracetamol/chlorphenamine/DXM — 2 caplets every 4 h; max 10/day (≥ 12 years); decongestant-free.",
    adult: [{ ind: "Cold/flu", text: "2 caplets q4h; max 10/24 h." }],
    child: [{ ind: "< 12 years", text: "Ask a doctor." }] }
});

FDB_M("paracetamol-chlorphenamine-phenylephrine", {
  inn: "Paracetamol 500 mg + chlorphenamine 4 mg + phenylephrine 10 mg tablets (sinus/allergy)", atc: "N02BE51", cls: "Allergy/sinus combination (OTC)", risk: "Moderate",
  linked: ["paracetamol", "chlorphenamine", "phenylephrine", "paracetamol-chlorphenamine-dextromethorphan", "paracetamol-phenylephrine"],
  forms: ["Tablet: paracetamol 500 mg + chlorphenamine maleate 4 mg + phenylephrine HCl 10 mg [FDA]."],
  moa: "Analgesic + H1 antihistamine + α-agonist nasal decongestant [UNVERIFIED-KNOWLEDGE].",
  pk: ["Every 4–6 hours [FDA]."],
  ind: { adult: ["Hay fever/respiratory allergy: headache, sinus congestion and pressure, nasal congestion, runny nose, sneezing, minor aches [FDA]."], paed: ["4–12 years: ask a doctor; < 4 years: do not use [FDA]."] },
  adult: [["Allergy/sinus (≥ 12 years)", "1 tablet with water every 4–6 h as needed; swallow whole; max 6 tablets/24 h [FDA]."]],
  paed: { tiers: ["4–< 12 years: ask a doctor [FDA].", "< 4 years: do not use [FDA]."], transition: "Adult dose from 12 years.", calcNote: "Fixed dose; no calculator." },
  adj: { hepatic: "Liver disease or ≥ 3 drinks/day: ask a doctor [FDA].", other: "Heart disease, hypertension, thyroid disease, diabetes, prostate enlargement, glaucoma: ask a doctor [UNVERIFIED-KNOWLEDGE]. Not with MAOIs [UNVERIFIED-KNOWLEDGE]." },
  tox: { human: "Paracetamol hepatotoxicity; hypertension (phenylephrine) [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "Acetylcysteine by level; supportive [UNVERIFIED-KNOWLEDGE]." },
  contra: ["With other paracetamol products [FDA].", "MAOI within 2 weeks [UNVERIFIED-KNOWLEDGE].", "Children < 4 years [FDA]."],
  ae: { common: ["Drowsiness, nervousness, dry mouth [UNVERIFIED-KNOWLEDGE]."], serious: ["Severe liver damage if > 6 tablets/day or with other paracetamol [FDA]", "Severe skin reactions [FDA]"] },
  monitor: ["Total daily paracetamol; blood pressure if hypertensive [UNVERIFIED-KNOWLEDGE]."],
  local: notBT(),
  calc: [],
  sources: [FDA("Resfriol D tablets (acetaminophen 500 mg, chlorpheniramine 4 mg, phenylephrine 10 mg) — OTC", "0e9c96b9-41ac-0faf-e063-6294a90a8ab5", "2026-11-04"), NEML_SRC],
  dose: { tagline: "Paracetamol/chlorphenamine/phenylephrine — 1 tablet every 4–6 h; max 6/day (≥ 12 years).",
    adult: [{ ind: "Allergy/sinus", text: "1 tablet q4–6h; max 6/24 h." }],
    child: [{ ind: "< 12 years", text: "Ask a doctor (< 4 y: do not use)." }] }
});

FDB_M("sodium-bicarbonate-sodium-chloride-nasal", {
  inn: "Sodium chloride + sodium bicarbonate saline nasal rinse packets (buffered isotonic)", atc: "R01AX10", cls: "Nasal irrigation (OTC)", risk: "Standard",
  linked: ["sodium-chloride", "sodium-bicarbonate", "fluticasone"],
  forms: ["Powder packets/mix (e.g. 49.5 g NaCl + 16.5 g NaHCO₃ per jar; single packets) to dissolve in water [FDA]."],
  moa: "Rinses mucus, allergens and irritants from the nasal cavity [UNVERIFIED-KNOWLEDGE].",
  pk: ["Nasal irrigation [FDA]."],
  ind: { adult: ["Symptoms of allergies, post-nasal drip, common cold, nasal congestion [FDA]."], paed: ["From 4 years [FDA]."] },
  adult: [["Nasal rinse (≥ 4 years)", "1–2 packets per 8 oz (≈ 240 mL) bottle every 2 hours as needed (1 packet per 200 mL) [FDA]."], ["Water safety", "Use distilled, sterile or previously boiled (cooled) water [UNVERIFIED-KNOWLEDGE]."]],
  paed: { tiers: ["≥ 4 years: as labelled [FDA].", "< 4 years: consult a physician [FDA]."], transition: "Same from 4 years.", calcNote: "No calculator." },
  adj: { other: "Tap water not boiled risks amoebic (Naegleria) infection [UNVERIFIED-KNOWLEDGE]." },
  tox: { human: "Minimal [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "None needed [UNVERIFIED-KNOWLEDGE]." },
  contra: ["None listed [FDA]."],
  ae: { common: ["Nasal stinging, ear fullness [UNVERIFIED-KNOWLEDGE]."], serious: [] },
  monitor: ["Stop if uncomfortable, or fever, nosebleed or headache [FDA]."],
  local: notBT(),
  calc: [],
  sources: [FDA("Saline rinse mix (sodium chloride 49.5 g, sodium bicarbonate 16.5 g) — OTC", "776f417e-e443-4918-8c7a-1913b7dddcd4", "2026-09-01"), NEML_SRC],
  dose: { tagline: "Saline–bicarbonate nasal rinse — 1–2 packets per 240 mL safe water, every 2 h as needed (≥ 4 years).",
    adult: [{ ind: "Nasal rinse", text: "1–2 packets/240 mL q2h prn." }],
    child: [{ ind: "≥ 4 years", text: "As adults; < 4 y ask a doctor." }] }
});

FDB_M("polyvinyl-alcohol-povidone-eye", {
  inn: "Polyvinyl alcohol 1.4% + povidone 0.6% eye drops (Refresh Classic-type)", atc: "S01XA20", cls: "Artificial tears (OTC)", risk: "Standard",
  linked: ["carboxymethylcellulose", "hypromellose", "carboxymethylcellulose-glycerin-eye", "peg400-propylene-glycol-eye"],
  forms: ["Preservative-free single-use vials: polyvinyl alcohol 1.4% + povidone 0.6% [FDA]."],
  moa: "Polymer lubricants stabilise the tear film [UNVERIFIED-KNOWLEDGE].",
  pk: ["As needed [FDA]."],
  ind: { adult: ["Burning, irritation and discomfort from dry eye, wind or sun; protectant against further irritation [FDA]."], paed: ["Generally safe [UNVERIFIED-KNOWLEDGE]."] },
  adult: [["Dry eye", "1–2 drops in the affected eye(s) as needed; discard the vial after use [FDA]."]],
  paed: { tiers: ["As adults [UNVERIFIED-KNOWLEDGE]."], transition: "Same.", calcNote: "Topical; no calculator." },
  adj: {},
  tox: { human: "None significant [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "None needed [UNVERIFIED-KNOWLEDGE]." },
  contra: ["None listed [FDA]."],
  ae: { common: ["Brief blurring [UNVERIFIED-KNOWLEDGE]."], serious: [] },
  monitor: ["Eye pain, vision change, persistent redness or > 72 h — see a doctor [FDA]."],
  local: notBT("NEML lists carboxymethylcellulose 1% eye drops [BT-NEML]."),
  calc: [],
  sources: [FDA("REFRESH Classic lubricant eye drops (polyvinyl alcohol 1.4%, povidone 0.6%) — Allergan", "31bf1d6c-9719-4060-b6a3-409a2fe7b560", "2026-09-15"), NEML_SRC],
  dose: { tagline: "PVA/povidone artificial tears — 1–2 drops as needed; single-use vials.",
    adult: [{ ind: "Dry eye", text: "1–2 drops prn." }],
    child: [{ ind: "Children", text: "As adults." }] }
});

FDB_M("carboxymethylcellulose-glycerin-eye", {
  inn: "Carboxymethylcellulose 0.5% + glycerin 1% (± polysorbate 80 0.5%) eye drops (Refresh Optive-type)", atc: "S01XA20", cls: "Artificial tears (OTC)", risk: "Standard",
  linked: ["carboxymethylcellulose", "polyvinyl-alcohol-povidone-eye", "peg400-propylene-glycol-eye"],
  forms: ["Eye drops: carboxymethylcellulose sodium 0.5%, glycerin 1%, polysorbate 80 0.5% [FDA]."],
  moa: "Viscous polymer and humectant lubricate and protect the ocular surface [UNVERIFIED-KNOWLEDGE].",
  pk: ["As needed [FDA]."],
  ind: { adult: ["Discomfort from minor eye irritation or wind/sun; protectant [FDA]."], paed: ["Generally safe [UNVERIFIED-KNOWLEDGE]."] },
  adult: [["Dry eye", "1–2 drops in the affected eye(s) as needed [FDA]."]],
  paed: { tiers: ["As adults [UNVERIFIED-KNOWLEDGE]."], transition: "Same.", calcNote: "Topical; no calculator." },
  adj: { other: "Multi-dose bottles may contain preservative — remove soft contact lenses [UNVERIFIED-KNOWLEDGE]." },
  tox: { human: "None significant [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "None needed [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Do not use if solution changes colour [FDA]."],
  ae: { common: ["Brief blurring, stinging [UNVERIFIED-KNOWLEDGE]."], serious: [] },
  monitor: ["Eye pain, vision change, redness or > 72 h — see a doctor [FDA]."],
  local: notBT("NEML lists carboxymethylcellulose 1% eye drops [BT-NEML]."),
  calc: [],
  sources: [FDA("Dry Eye Relief drops (carboxymethylcellulose 0.5%, glycerin 1%, polysorbate 80 0.5%) — OTC", "29d7614b-f4b7-48e2-97c5-d1bff27731d2", "2026-07-22"), NEML_SRC],
  dose: { tagline: "CMC/glycerin artificial tears — 1–2 drops as needed.",
    adult: [{ ind: "Dry eye", text: "1–2 drops prn." }],
    child: [{ ind: "Children", text: "As adults." }] }
});

/*NEXT*/
})();
