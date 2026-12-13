/* Clinical Disease Guide — Drug monograph database, batch CU-128 (13 Dec 2026): see FDB_M records below — current FDA labels (DailyMed set IDs).
   Sources: current FDA labels (DailyMed set IDs) — fixed-dose combination products; shown in the A–Z via fdbExtra.
   Same rules as js/fdb-a2.js. Uses FDB_M from js/fdb-a2.js (must load after it). */
(function () { // CU-128 scope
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

FDB_M("brompheniramine-pseudoephedrine-dextromethorphan", {
  inn: "Brompheniramine + pseudoephedrine + dextromethorphan (syrup)", atc: "R05X", cls: "Antihistamine + decongestant + antitussive", risk: "Standard",
  linked: ["brompheniramine", "pseudoephedrine", "dextromethorphan", "brompheniramine-phenylephrine"],
  forms: ["Syrup per 5 mL: brompheniramine 2 mg / pseudoephedrine 30 mg / dextromethorphan 10 mg [FDA]."],
  moa: "H1 blockade, nasal decongestion and cough suppression [UNVERIFIED-KNOWLEDGE].",
  pk: ["Every 4 h [FDA]."],
  ind: { adult: ["Cough and upper respiratory symptoms incl. nasal congestion from allergy or the common cold [FDA]."], paed: ["From 2 years (infants 6 months–2 years: physician-set dose) [FDA]."] },
  adult: [["Cough / congestion", "10 mL every 4 h; max 6 doses in 24 h [FDA]."]],
  paed: { tiers: ["6 to < 12 years: 5 mL every 4 h; max 6 doses/day [FDA].", "2 to < 6 years: 2.5 mL every 4 h; max 6 doses/day [FDA].", "6 months to < 2 years: dose set by a physician [FDA]."], transition: "Adult dose from 12 years.", calcNote: "Age-band volumes; no calculator." },
  adj: { other: "Caution in hypertension, heart disease, glaucoma, prostate enlargement, hyperthyroidism, diabetes [UNVERIFIED-KNOWLEDGE]." },
  tox: { human: "Sedation or excitation, tachycardia, hypertension, serotonin toxicity [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "Supportive [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Hypersensitivity to any ingredient [FDA].", "Newborns, premature infants, nursing mothers [FDA].", "Severe hypertension or severe coronary artery disease [FDA].", "MAOIs (dextromethorphan) [FDA]."],
  ae: { common: ["Drowsiness, dizziness, dry mouth, nervousness, insomnia [UNVERIFIED-KNOWLEDGE]."], serious: ["Paradoxical excitation in children; seizures [UNVERIFIED-KNOWLEDGE]", "Hypertension, arrhythmia [UNVERIFIED-KNOWLEDGE]"] },
  monitor: ["Sedation; BP [UNVERIFIED-KNOWLEDGE]."],
  local: notBT(),
  calc: [],
  sources: [FDA("Brompheniramine maleate, pseudoephedrine HCl, dextromethorphan HBr syrup 2/30/10 mg per 5 mL (BROMFED DM generic)", "1045e307-f60d-482d-8e06-40e72b84c651", "2026-03-16"), NEML_SRC],
  dose: { tagline: "Brompheniramine/pseudoephedrine/DXM syrup — adults 10 mL every 4 h (max 6 doses); 5 mL at 6–11 y, 2.5 mL at 2–5 y.",
    adult: [{ ind: "Cough with congestion (allergy/cold)", text: "10 mL every 4 h; max 6 doses/day." }],
    child: [{ ind: "2–11 years", text: "2.5–5 mL every 4 h by age." }] }
});

FDB_M("codeine-chlorphenamine", {
  inn: "Codeine + chlorphenamine (extended-release tablets)", atc: "R05DA04", cls: "Opioid antitussive + antihistamine", risk: OPI,
  linked: ["codeine", "chlorphenamine", "hydrocodone-chlorphenamine", "promethazine-phenylephrine-codeine"],
  forms: ["ER tablets codeine 40 mg (as phosphate 54.3 mg) / chlorphenamine 5.6 mg (as maleate 8 mg) [FDA]."],
  moa: "Central cough suppression plus H1 blockade [UNVERIFIED-KNOWLEDGE].",
  pk: ["Every 12 h [FDA]."],
  ind: { adult: ["Cough and upper respiratory symptoms from allergy or the common cold, adults ≥ 18 years [FDA]."], paed: ["Contraindicated < 12 years; not indicated < 18 [FDA]."] },
  adult: [["Cough", "1 tablet every 12 h as needed; max 2 in 24 h; shortest duration; re-evaluate cough not settling within 5 days [FDA]."]],
  paed: { tiers: ["< 12 years: contraindicated [FDA].", "12–17 years: not indicated [FDA]."], transition: "Adults only.", calcNote: "Fixed tablet; no calculator." },
  adj: { other: "Avoid with benzodiazepines, alcohol, CYP3A4/CYP2D6 interactions [UNVERIFIED-KNOWLEDGE]." },
  tox: { human: "Respiratory depression, sedation [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "Naloxone [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Children < 12 years [FDA].", "Post-tonsillectomy/adenoidectomy < 18 years [FDA].", "Significant respiratory depression; acute severe asthma; GI obstruction [UNVERIFIED-KNOWLEDGE]."],
  ae: { common: ["Somnolence, constipation, nausea, dizziness [UNVERIFIED-KNOWLEDGE]."], serious: ["Addiction; respiratory depression; ultra-rapid CYP2D6 metabolism [FDA]"] },
  monitor: ["Sedation, breathing [UNVERIFIED-KNOWLEDGE]."],
  local: notBT(),
  calc: [],
  sources: [FDA("TUXARIN ER (codeine phosphate and chlorpheniramine maleate) ER tablets", "a7cfab67-6087-4ab4-b7cd-4f9295413180", "2024-01-10"), ISMP_SRC, NEML_SRC],
  dose: { tagline: "Codeine + chlorphenamine ER tablet — 1 every 12 h (max 2/day), adults only; contraindicated < 12 years.",
    boxedTitle: "Addiction, respiratory depression, accidental ingestion, ultra-rapid codeine metabolism and interactions", boxed: "TUXARIN ER exposes users to risks of addiction, abuse, and misuse, which can lead to overdose and death. Assess patient's risk before prescribing and monitor closely for these behaviors and conditions. Serious, life-threatening, or fatal respiratory depression may occur. Monitor closely, especially upon initiation or when used in patients at higher risk. Accidental ingestion of TUXARIN ER, especially by children, can result in a fatal overdose of codeine. Life-threatening respiratory depression and death have occurred in children who received codeine; most cases followed tonsillectomy and/or adenoidectomy, and many of the children had evidence of being an ultra-rapid metabolizer of codeine due to a CYP2D6 polymorphism. TUXARIN ER is contraindicated in children younger than 12 years of age and in children younger than 18 years of age following tonsillectomy and/or adenoidectomy. Avoid the use of TUXARIN ER in adolescents 12 to 18 years of age who have other risk factors that may increase their sensitivity to the respiratory depressant effects of codeine. Ensure accuracy when prescribing, dispensing, and administering TUXARIN ER. Dosing errors can result in accidental overdose and death. The effects of concomitant use or discontinuation of cytochrome P450 3A4 inducers, 3A4 inhibitors, or 2D6 inhibitors with codeine are complex, requiring careful consideration of the effects on the parent drug, codeine, and the active metabolite, morphine. Avoid the use of TUXARIN ER in these patients. Concomitant use of opioids with benzodiazepines or other central nervous system (CNS) depressants, including alcohol, may result in profound sedation, respiratory depression, coma, and death. Avoid the use of TUXARIN ER in patients taking benzodiazepines, other CNS depressants, or alcohol. TUXARIN ER is not recommended for use in pregnant women. Prolonged use of TUXARIN ER during pregnancy can result in neonatal opioid withdrawal syndrome, which may be life-threatening if not recognized and treated. If TUXARIN ER is used for a prolonged period in a pregnant woman, advise the patient of the risk of neonatal opioid withdrawal syndrome and ensure that appropriate treatment will be available. Addiction, Abuse, and Misuse TUXARIN ER exposes patients and other users to the risks of opioid addiction, abuse, and misuse, which can lead to overdose and death. Reserve TUXARIN ER for use in adult patients for whom the benefits of cough suppression are expected to outweigh the risks, and in whom an adequate assessment of the etiology of the cough has been made. Assess each patient's risk prior to prescribing TUXARIN ER, prescribe TUXARIN ER for the shortest duration that is consistent with individual patient treatment goals, monitor all patients regularly for the development of addition or abuse, and refill only after reevaluation of the need for continued treatment. Life-Threatening Respiratory Depression Serious, life-threatening, or fatal respiratory depression may occur with use of TUXARIN ER. Monitor for respiratory depression, especially during initiation of TUXARIN ER therapy or when used in patients at higher risk. Accidental Ingestion Accidental ingestion of even one dose of TUXARIN ER, especially by children, can result in a fatal overdose of codeine. Ultra-Rapid Metabolism of Codeine and Other Risk Factors for Life-Threatening Respiratory Depression in Children Life threatening respiratory depression and death have occurred in children who received codeine. Most of the reported cases occurred following tonsillectomy and/or adenoidectomy, and many of the children had evidence of being an ultra-rapid metabolizer of codeine due to a CYP2D6 polymorphism.. TUXARIN ER is contraindicated in children younger than 12 years of age and in children younger than 18 years of age following tonsillectomy and/or adenoidectomy. Avoid the use of TUXARIN ER in adolescents 12 to 18 years of age who have other risk factors that may increase their sensitivity to the respiratory depressant effects of codeine.. Risk of Medication Errors Ensure accuracy when prescribing, dispensing, and administering TUXARIN ER. Dosing errors can result in accidental overdose and death.. Interactions with Drugs Affecting Cytochrome P450 Isoenzymes The effects of concomitant use or discontinuation of cytochrome P450 3A4 inducers, 3A4 inhibitors, or 2D6 inhibitors with codeine are complex, requiring careful consideration of the effects on the parent drug, codeine, and the active metabolite, morphine. Avoid the use of TUXARIN ER in patients who are taking a CYP3A4 inhibitor, CYP3A4 inducer, or 2D6 inhibitor. Risks from Concomitant Use with Benzodiazepines, CNS Depressants Concomitant use of opioids with benzodiazepines or other central nervous system (CNS) depressants, including alcohol, may result in profound sedation, respiratory depression, coma, and death. Avoid use of TUXARIN ER in patients taking benzodiazepines, other CNS depressants, or alcohol.. Neonatal Opioid Withdrawal Syndrome TUXARIN ER is not recommended for use in pregnant women. Prolonged use of TUXARIN ER during pregnancy can result in neonatal opioid withdrawal syndrome, which may be life-threatening if not recognized and treated, and requires management according to protocols developed by neonatology experts. If TUXARIN ER is used for a prolonged period in a pregnant woman, advise the patient of the risk of neonatal opioid withdrawal syndrome and ensure that appropriate treatment will be available. [FDA]",
    adult: [{ ind: "Cough (cold/allergy)", text: "1 tablet every 12 h; max 2/day." }],
    child: [{ ind: "< 12 years", text: "Contraindicated." }] }
});

FDB_M("promethazine-phenylephrine", {
  inn: "Promethazine + phenylephrine (oral solution)", atc: "R06AD52", cls: "Phenothiazine antihistamine + decongestant", risk: "Standard",
  linked: ["promethazine", "phenylephrine", "promethazine-phenylephrine-codeine", "promethazine-dextromethorphan"],
  forms: ["Oral solution per 5 mL: promethazine 6.25 mg / phenylephrine 5 mg (alcohol 7%) [FDA]."],
  moa: "H1 blockade with sedation plus α1-agonist decongestion [UNVERIFIED-KNOWLEDGE].",
  pk: ["Every 4–6 h [FDA]."],
  ind: { adult: ["Upper respiratory symptoms incl. nasal congestion from allergy or the common cold [FDA]."], paed: ["From 2 years; contraindicated < 2 [FDA]."] },
  adult: [["Allergy / cold congestion", "5 mL every 4–6 h; max 30 mL in 24 h [FDA]."]],
  paed: { tiers: ["6 to < 12 years: 2.5–5 mL every 4–6 h; max 30 mL/day [FDA].", "2 to < 6 years: 1.25–2.5 mL every 4–6 h [FDA].", "< 2 years: contraindicated (fatal respiratory depression) [FDA]."], transition: "Adult dose from 12 years.", calcNote: "Age-band volumes; no calculator." },
  adj: { other: "Avoid with CNS depressants and MAOIs [UNVERIFIED-KNOWLEDGE]." },
  tox: { human: "Sedation, paradoxical excitation, respiratory depression in young children [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "Supportive [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Comatose states; hypersensitivity/idiosyncrasy to phenothiazines [FDA].", "Lower respiratory tract symptoms incl. asthma (antihistamines) [FDA].", "Children < 2 years [FDA]."],
  ae: { common: ["Drowsiness, dry mouth, blurred vision, dizziness [UNVERIFIED-KNOWLEDGE]."], serious: ["Fatal respiratory depression < 2 years [FDA]", "NMS; seizures [UNVERIFIED-KNOWLEDGE]"] },
  monitor: ["Sedation and breathing in children [FDA]."],
  local: notBT(),
  calc: [],
  sources: [FDA("Promethazine HCl and phenylephrine HCl oral solution 6.25/5 mg per 5 mL", "7f8ebc9c-c4e6-4344-95a5-ec25b8c99bc1", "2026-09-11"), NEML_SRC],
  dose: { tagline: "Promethazine + phenylephrine syrup — adults 5 mL every 4–6 h (max 30 mL); age-band doses from 2 years; never < 2.",
    boxedTitle: "Not for children under 2 years — fatal respiratory depression", boxed: "PROMETHAZINE HYDROCHLORIDE SHOULD NOT BE USED IN PEDIATRIC PATIENTS LESS THAN 2 YEARS OF AGE BECAUSE OF THE POTENTIAL FOR FATAL RESPIRATORY DEPRESSION. POSTMARKETING CASES OF RESPIRATORY DEPRESSION, INCLUDING FATALITIES, HAVE BEEN REPORTED WITH USE OF PROMETHAZINE HYDROCHLORIDE IN PEDIATRIC PATIENTS LESS THAN 2 YEARS OF AGE. A WIDE RANGE OF WEIGHT-BASED DOSES OF PROMETHAZINE HYDROCHLORIDE HAVE RESULTED IN RESPIRATORY DEPRESSION IN THESE PATIENTS. CAUTION SHOULD BE EXERCISED WHEN ADMINISTERING PROMETHAZINE HYDROCHLORIDE TO PEDIATRIC PATIENTS 2 YEARS OF AGE AND OLDER. IT IS RECOMMENDED THAT THE LOWEST EFFECTIVE DOSE OF PROMETHAZINE HYDROCHLORIDE BE USED IN PEDIATRIC PATIENTS 2 YEARS OF AGE AND OLDER AND CONCOMITANT ADMINISTRATION OF OTHER DRUGS WITH RESPIRATORY DEPRESSANT EFFECTS BE AVOIDED. [FDA]",
    adult: [{ ind: "Allergy / cold congestion", text: "5 mL every 4–6 h; max 30 mL/day." }],
    child: [{ ind: "2–11 years", text: "1.25–5 mL every 4–6 h by age." }] }
});

FDB_M("promethazine-phenylephrine-codeine", {
  inn: "Promethazine + phenylephrine + codeine (oral solution)", atc: "R05DA04", cls: "Antihistamine + decongestant + opioid antitussive", risk: OPI,
  linked: ["promethazine", "phenylephrine", "codeine", "promethazine-codeine", "promethazine-phenylephrine"],
  forms: ["Oral solution per 5 mL: codeine 10 mg / promethazine 6.25 mg / phenylephrine 5 mg (alcohol 7.15%) [FDA]."],
  moa: "Cough suppression, H1 blockade and decongestion [UNVERIFIED-KNOWLEDGE].",
  pk: ["Every 4–6 h [FDA]."],
  ind: { adult: ["Cough and upper respiratory symptoms incl. nasal congestion from allergy or the common cold, ≥ 18 years [FDA]."], paed: ["Contraindicated < 12; not indicated < 18 [FDA]."] },
  adult: [["Cough with congestion", "5 mL every 4–6 h as needed; max 6 doses (30 mL) in 24 h; accurate mL device; re-evaluate within 5 days [FDA]."]],
  paed: { tiers: ["< 12 years: contraindicated [FDA].", "12–17 years: not indicated [FDA]."], transition: "Adults only.", calcNote: "Fixed volume; no calculator." },
  adj: { other: "Avoid with benzodiazepines, alcohol, MAOIs [UNVERIFIED-KNOWLEDGE]." },
  tox: { human: "Respiratory depression, sedation [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "Naloxone; supportive [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Children < 12 years [FDA].", "Post-tonsillectomy/adenoidectomy pain < 18 years [FDA].", "Significant respiratory depression; acute severe asthma; GI obstruction; comatose states [UNVERIFIED-KNOWLEDGE]."],
  ae: { common: ["Sedation, dizziness, nausea, constipation [UNVERIFIED-KNOWLEDGE]."], serious: ["Addiction; respiratory depression; ultra-rapid CYP2D6 metabolism [FDA]"] },
  monitor: ["Sedation, breathing [FDA]."],
  local: notBT(),
  calc: [],
  sources: [FDA("Promethazine and phenylephrine HCl and codeine phosphate oral solution", "5f23b254-872b-4e88-91be-710c3ea7687b", "2026-01-08"), ISMP_SRC, NEML_SRC],
  dose: { tagline: "Promethazine/phenylephrine/codeine syrup — 5 mL every 4–6 h (max 30 mL/day), adults only; contraindicated < 12 years.",
    boxedTitle: "Addiction, respiratory depression, accidental ingestion, ultra-rapid codeine metabolism, promethazine respiratory depression in children, and interactions", boxed: "Addiction, Abuse, and Misuse Promethazine and Phenylephrine HCl and Codeine Phosphate Oral Solution exposes patients and other users to the risks of opioid addiction, abuse, and misuse, which can lead to overdose and death. Reserve Promethazine and Phenylephrine HCl and Codeine Phosphate Oral Solution for use in adult patients for whom the benefits of cough suppression are expected to outweigh the risks, and in whom an adequate assessment of the etiology of the cough has been made. Assess each patient’s risk prior to prescribing Promethazine and Phenylephrine HCl and Codeine Phosphate Oral Solution, prescribe Promethazine and Phenylephrine HCl and Codeine Phosphate Oral Solution for the shortest duration that is consistent with individual patient treatment goals, monitor all patients regularly for the development of addition or abuse, and refill only after reevaluation of the need for continued treatment. Life-Threatening Respiratory Depression Serious, life-threatening, or fatal respiratory depression may occur with use of Promethazine and Phenylephrine HCl and Codeine Phosphate Oral Solution. Monitor for respiratory depression, especially during initiation of Promethazine and Phenylephrine HCl and Codeine Phosphate Oral Solution therapy or when used in patients at higher risk. Accidental Ingestion Accidental ingestion of even one dose of Promethazine and Phenylephrine HCl and Codeine Phosphate Oral Solution, especially by children, can result in a fatal overdose of codeine. Ultra-Rapid Metabolism of Codeine and Other Risk Factors for Life-Threatening Respiratory Depression in Children Life-threatening respiratory depression and death have occurred in children who received codeine. Most of the reported cases occurred following tonsillectomy and/or adenoidectomy, and many of the children had evidence of being an ultra-rapid metabolizer of codeine due to a CYP2D6 polymorphism. Promethazine and Phenylephrine HCl and Codeine Phosphate Oral Solution is contraindicated in children younger than 12 years of age and in children younger than 18 years of age following tonsillectomy and/or adenoidectomy. Avoid the use of Promethazine and Phenylephrine HCl and Codeine Phosphate Oral Solution in adolescents 12 to 18 years of age who have other risk factors that may increase their sensitivity to the respiratory depressant effects of codeine. Promethazine and Respiratory Depression in Children Postmarketing cases of respiratory depression, including fatalities have been reported with use of promethazine in pediatric patients. Children may be particularly sensitive to the additive respiratory depressant effects when promethazine is combined with other respiratory depressants, including codeine. Risk of Medication Errors Ensure accuracy when prescribing, dispensing, and administering Promethazine and Phenylephrine HCl and Codeine Phosphate Oral Solution. Dosing errors can result in accidental overdose and death. Always use an accurate milliliter measuring device when measuring and administering Promethazine and Phenylephrine HCl and Codeine Phosphate Oral Solution. Interactions with Drugs Affecting Cytochrome P450 Isoenzymes The effects of concomitant use or discontinuation of cytochrome P450 3A4 inducers, 3A4 inhibitors, or 2D6 inhibitors with codeine are complex, requiring careful consideration of the effects on the parent drug, codeine, and the active metabolite, morphine. Avoid the use of Promethazine and Phenylephrine HCl and Codeine Phosphate Oral Solution in patients who are taking a CYP3A4 inhibitor, CYP3A4 inducer, or 2D6 inhibitor. Risks from Concomitant Use with Benzodiazepines or Other CNS Depressants Concomitant use of opioids with benzodiazepines or other central nervous system (CNS) depressants, including alcohol, may result in profound sedation, respiratory depression, coma, and death. Avoid the use of Promethazine and Phenylephrine HCl and Codeine Phosphate Oral Solution in patients taking benzodiazepines, other CNS depressants, or alcohol. Neonatal Opioid Withdrawal Syndrome Promethazine and Phenylephrine HCl and Codeine Phosphate Oral Solution is not recommended for use in pregnant women. Advise pregnant women using opioids for an extended period of time of the risk of Neonatal Opioid Withdrawal Syndrome, which may be life-threatening if not recognized and treated. Ensure that management by neonatology experts will be available at delivery. [FDA]",
    adult: [{ ind: "Cough with congestion", text: "5 mL every 4–6 h; max 30 mL/day." }],
    child: [{ ind: "< 12 years", text: "Contraindicated." }] }
});

FDB_M("triprolidine-pseudoephedrine", {
  inn: "Triprolidine + pseudoephedrine (OTC)", atc: "R01BA52", cls: "Sedating H1-antihistamine + decongestant", risk: "Standard",
  linked: ["triprolidine", "pseudoephedrine", "chlorphenamine"],
  forms: ["Tablets triprolidine 2.5 mg / pseudoephedrine 60 mg [FDA]."],
  moa: "H1 blockade plus nasal decongestion [UNVERIFIED-KNOWLEDGE].",
  pk: ["Every 4–6 h [FDA]."],
  ind: { adult: ["Hay fever / allergy and cold symptoms: runny nose, itchy watery eyes, congestion, sneezing [FDA]."], paed: ["≥ 12 years [FDA]."] },
  adult: [["Allergy / cold", "1 tablet every 4–6 h; max 4 in 24 h [FDA]."]],
  paed: { tiers: ["≥ 12 years: adult dose [FDA].", "< 12 years: do not use [FDA]."], transition: "Same.", calcNote: "Fixed tablet; no calculator." },
  adj: { other: "Drowsiness — no driving or alcohol [UNVERIFIED-KNOWLEDGE]." },
  tox: { human: "Sedation or agitation, tachycardia, hypertension [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "Supportive [UNVERIFIED-KNOWLEDGE]." },
  contra: ["MAOI now or within 2 weeks [FDA]."],
  ae: { common: ["Drowsiness, dry mouth, nervousness, insomnia [UNVERIFIED-KNOWLEDGE]."], serious: ["Hypertension, arrhythmia in susceptible people [UNVERIFIED-KNOWLEDGE]"] },
  monitor: ["BP; sedation [UNVERIFIED-KNOWLEDGE]."],
  local: notBT(),
  calc: [],
  sources: [FDA("APRODINE (triprolidine HCl 2.5 mg / pseudoephedrine HCl 60 mg) tablets — OTC monograph M012", "6612e514-2690-4f5b-8a82-0e54d362758f", "2026-10-07"), NEML_SRC],
  dose: { tagline: "Triprolidine + pseudoephedrine (OTC) — 1 tablet every 4–6 h, max 4/day, from 12 years.",
    adult: [{ ind: "Allergy / cold with congestion", text: "1 tablet every 4–6 h; max 4/day." }],
    child: [{ ind: "≥ 12 years", text: "As adults." }] }
});

/*NEXT*/
})();
