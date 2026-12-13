/* Clinical Disease Guide — Drug monograph database, batch CU-117 (13 Dec 2026): see FDB_M records below — current FDA labels (DailyMed set IDs).
   Sources: current FDA labels (DailyMed set IDs) — fixed-dose combination products; shown in the A–Z via fdbExtra.
   Same rules as js/fdb-a2.js. Uses FDB_M from js/fdb-a2.js (must load after it). */
(function () { // CU-117 scope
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

FDB_M("sodium-sulfate-magnesium-potassium-chloride-tablets", {
  inn: "Sodium sulfate + magnesium sulfate + potassium chloride (tablets)", atc: "A06AD10", cls: "Osmotic bowel-preparation tablets", risk: "Standard",
  linked: ["sodium-sulfate-potassium-magnesium", "peg-3350-electrolytes-ascorbate"],
  forms: ["Tablets sodium sulfate 1.479 g / magnesium sulfate 0.225 g / potassium chloride 0.188 g; 2 bottles of 12 [FDA]."],
  moa: "Osmotic catharsis [FDA].",
  pk: ["Split dose over 2 days [FDA]."],
  ind: { adult: ["Colon cleansing before colonoscopy in adults [FDA]."], paed: ["Not established [UNVERIFIED-KNOWLEDGE]."] },
  adult: [["Evening before", "12 tablets, each with a sip from 16 oz water, over 15–20 min; then two further 16-oz waters over the next hours [FDA]."], ["Morning of procedure", "Repeat with the second bottle of 12 tablets and water [FDA]."]],
  paed: { tiers: ["Not established [UNVERIFIED-KNOWLEDGE]."], transition: "Adults.", calcNote: "Fixed kit; no calculator." },
  adj: { renal: "Caution; ensure hydration [UNVERIFIED-KNOWLEDGE]." },
  tox: { human: "Dehydration, electrolyte disturbance [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "Fluids, electrolyte correction [UNVERIFIED-KNOWLEDGE]." },
  contra: ["GI obstruction or ileus; bowel perforation; toxic colitis/megacolon; gastric retention [FDA].", "Hypersensitivity [FDA]."],
  ae: { common: ["Nausea, abdominal distension, vomiting, upper abdominal pain [UNVERIFIED-KNOWLEDGE]."], serious: ["Fluid/electrolyte abnormalities, arrhythmia, seizures [FDA]", "Ischaemic colitis; mucosal ulceration [FDA]"] },
  monitor: ["Electrolytes in at-risk patients [UNVERIFIED-KNOWLEDGE]."],
  local: notBT(),
  calc: [],
  sources: [FDA("SUTAB (sodium sulfate, magnesium sulfate, potassium chloride) tablets — Braintree", "dddd2701-4d46-44de-a9f8-303d4dcceef7", "2026-10-08"), NEML_SRC],
  dose: { tagline: "Tablet bowel prep — 12 tablets with 16 oz water the evening before and 12 the morning of colonoscopy, plus extra water.",
    adult: [{ ind: "Colonoscopy preparation", text: "2 × 12 tablets (split) + water." }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("hydrocodone-chlorphenamine", {
  inn: "Hydrocodone + chlorphenamine (extended-release suspension)", atc: "R05DA03", cls: "Opioid antitussive + antihistamine", risk: OPI,
  linked: ["hydrocodone", "chlorphenamine", "hydrocodone-homatropine", "promethazine-codeine"],
  forms: ["ER oral suspension: per 5 mL hydrocodone 10 mg (bitartrate equiv.) + chlorphenamine 8 mg (maleate equiv.) [FDA]."],
  moa: "Central cough suppression plus H1 blockade [UNVERIFIED-KNOWLEDGE].",
  pk: ["Every 12 h [FDA]."],
  ind: { adult: ["Temporary relief of cough and upper respiratory allergy or cold symptoms, ≥ 18 years [FDA]."], paed: ["Not indicated < 18 years; contraindicated < 6 years [FDA]."] },
  adult: [["Cough", "5 mL every 12 h as needed; max 10 mL in 24 h; use an accurate measuring device [FDA]."], ["Duration", "Shortest possible [FDA]."]],
  paed: { tiers: ["< 6 years: contraindicated [FDA].", "6–17 years: not indicated [FDA]."], transition: "Adults only.", calcNote: "Fixed volume; no calculator." },
  adj: { other: "Avoid with benzodiazepines, alcohol, CYP3A4 inhibitors [FDA]." },
  tox: { human: "Respiratory depression, sedation [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "Naloxone; supportive [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Children < 6 years [FDA].", "Significant respiratory depression; acute severe asthma without monitoring; GI obstruction [FDA].", "Hypersensitivity [UNVERIFIED-KNOWLEDGE]."],
  ae: { common: ["Sedation, dizziness, nausea, constipation, dry mouth [UNVERIFIED-KNOWLEDGE]."], serious: ["Addiction; respiratory depression; accidental ingestion deaths [FDA]", "Dosing errors with household spoons [FDA]"] },
  monitor: ["Sedation, breathing [FDA]."],
  local: notBT(),
  calc: [],
  sources: [FDA("Hydrocodone polistirex and chlorpheniramine polistirex ER suspension (generic of TUSSIONEX)", "e0010aac-2d7e-4dd3-8024-ff0c7f668b77", "2025-06-26"), ISMP_SRC, NEML_SRC],
  dose: { tagline: "Opioid cough suspension — 5 mL every 12 h (max 10 mL/day), adults only; contraindicated < 6 years.",
    boxedTitle: "Addiction, respiratory depression, accidental ingestion, medication errors, CYP3A4 and CNS-depressant interactions, neonatal withdrawal", boxed: "Addiction, Abuse, and Misuse Hydrocodone Polistirex and Chlorpheniramine Polistirex exposes patients and other users to the risks of opioid addiction, abuse, and misuse, which can lead to overdose and death. Reserve Hydrocodone Polistirex and Chlorpheniramine Polistirex for use in adult patients for whom the benefits of cough suppression are expected to outweigh the risks, and in whom an adequate assessment of the etiology of the cough has been made. Assess each patient’s risk prior to prescribing Hydrocodone Polistirex and Chlorpheniramine Polistirex, prescribe Hydrocodone Polistirex and Chlorpheniramine Polistirex for the shortest duration that is consistent with individual patient treatment goals, monitor all patients regularly for the development of addition or abuse, and refill only after reevaluation of the need for continued treatment. Life-Threatening Respiratory Depression Serious, life-threatening, or fatal respiratory depression may occur with use of Hydrocodone Polistirex and Chlorpheniramine Polistirex. Monitor for respiratory depression, especially during initiation of Hydrocodone Polistirex and Chlorpheniramine Polistirex therapy or when used in patients at higher risk. Accidental Ingestion Accidental ingestion of even one dose of Hydrocodone Polistirex and Chlorpheniramine Polistirex, especially by children, can result in a fatal overdose of hydrocodone. Risk of Medication Errors Ensure accuracy when prescribing, dispensing, and administering Hydrocodone Polistirex and Chlorpheniramine Polistirex. Dosing errors can result in accidental overdose and death. Always use an accurate milliliter measuring device when measuring and administering Hydrocodone Polistirex and Chlorpheniramine Polistirex. Cytochrome P450 3A4 Interaction The concomitant use of Hydrocodone Polistirex and Chlorpheniramine Polistirex with all cytochrome P450 3A4 inhibitors may result in an increase in hydrocodone plasma concentrations, which could increase or prolong adverse drug effects and may cause potentially fatal respiratory depression. In addition, discontinuation of a concomitantly used cytochrome P450 3A4 inducer may result in an increase in hydrocodone plasma concentration. Avoid the use of Hydrocodone Polistirex and Chlorpheniramine Polistirex in patients taking a CYP3A4 inhibitor or inducer. Risks from Concomitant Use with Benzodiazepines or Other CNS Depressants Concomitant use of opioids with benzodiazepines or other central nervous system (CNS) depressants, including alcohol, may result in profound sedation, respiratory depression, coma, and death. Avoid the use of Hydrocodone Polistirex and Chlorpheniramine Polistirex in patients taking benzodiazepines, other CNS depressants, or alcohol. Interaction with Alcohol Instruct patients not to consume alcoholic beverages or use prescription or non-prescription products that contain alcohol while taking Hydrocodone Polistirex and Chlorpheniramine Polistirex. The co-ingestion of alcohol with Hydrocodone Polistirex and Chlorpheniramine Polistirex may result in increased plasma levels and a potentially fatal overdose of hydrocodone. Neonatal Opioid Withdrawal Syndrome Hydrocodone Polistirex and Chlorpheniramine Polistirex is not recommended for use in pregnant women. Prolonged use of Hydrocodone Polistirex and Chlorpheniramine Polistirex during pregnancy can result in neonatal opioid withdrawal syndrome, which may be life-threatening if not recognized and treated, and requires management according to protocols developed by neonatology experts. If Hydrocodone Polistirex and Chlorpheniramine Polistirex is used for a prolonged period in a pregnant woman, advise the patient of the risk of neonatal opioid withdrawal syndrome and ensure that appropriate treatment will be available. [FDA]",
    adult: [{ ind: "Cough (cold/allergy)", text: "5 mL every 12 h; max 10 mL/day." }],
    child: [{ ind: "< 18 years", text: "Not indicated (< 6 contraindicated)." }] }
});

FDB_M("benzhydrocodone-paracetamol", {
  inn: "Benzhydrocodone + paracetamol (acetaminophen)", atc: "N02AJ", cls: "Opioid prodrug + non-opioid analgesic", risk: OPI,
  linked: ["hydrocodone", "paracetamol", "hydrocodone-paracetamol"],
  forms: ["Tablets benzhydrocodone 4.08/325, 6.12/325, 8.16/325 mg (with paracetamol) [UNVERIFIED-KNOWLEDGE]."],
  moa: "Benzhydrocodone is converted to hydrocodone [UNVERIFIED-KNOWLEDGE].",
  pk: ["Every 4–6 h [FDA]."],
  ind: { adult: ["Short-term (≤ 14 days) acute pain severe enough to need an opioid when alternatives are inadequate [FDA]."], paed: ["Not established < 18 years [FDA]."] },
  adult: [["First opioid", "1–2 tablets every 4–6 h as needed; max 12 tablets in 24 h [FDA]."]],
  paed: { tiers: ["Not established [FDA]."], transition: "Adults.", calcNote: "Tablets; no calculator." },
  adj: { hepatic: "Paracetamol hepatotoxicity [FDA]." },
  tox: { human: "Respiratory depression; hepatotoxicity [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "Naloxone; acetylcysteine [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Significant respiratory depression; acute severe asthma without monitoring; GI obstruction [FDA].", "Hypersensitivity to hydrocodone or paracetamol [FDA]."],
  ae: { common: ["Nausea, somnolence, vomiting, constipation, pruritus, dizziness, headache [UNVERIFIED-KNOWLEDGE]."], serious: ["Addiction; respiratory depression [FDA]", "Hepatotoxicity [FDA]"] },
  monitor: ["Sedation, breathing; total paracetamol [FDA]."],
  local: notBT(),
  calc: [],
  sources: [FDA("APADAZ (benzhydrocodone and acetaminophen) tablets — Zevra", "0590d4e5-7107-4015-a6a8-deac14265aa2", "2025-01-07"), ISMP_SRC, NEML_SRC],
  dose: { tagline: "Benzhydrocodone + paracetamol — 1–2 tablets every 4–6 h PRN (max 12/day), ≤ 14 days.",
    boxedTitle: "Serious and life-threatening risks from use (addiction, respiratory depression, hepatotoxicity and others)", boxed: "Addiction, Abuse, and Misuse Because the use of APADAZ exposes patients and other users to the risks of opioid addiction, abuse, and misuse, which can lead to overdose and death, assess each patient’s risk prior to prescribing and reassess all patients regularly for the development of these behaviors and conditions. Life-Threatening Respiratory Depression Serious, life-threatening, or fatal respiratory depression may occur with use of APADAZ, especially during initiation or following a dosage increase. To reduce the risk of respiratory depression, proper dosing and titration of APADAZ are essential. Accidental Ingestion Accidental ingestion of even one dose of APADAZ, especially by children, can result in a fatal overdose of hydrocodone. Risks From Concomitant Use With Benzodiazepines Or Other CNS Depressants Concomitant use of opioids with benzodiazepines or other central nervous system (CNS) depressants, including alcohol, may result in profound sedation, respiratory depression, coma, and death. Reserve concomitant prescribing of APADAZ and benzodiazepines or other CNS depressants for use in patients for whom alternative treatment options are inadequate. Neonatal Opioid Withdrawal Syndrome (NOWS) If opioid use is required for an extended period of time in a pregnant woman, advise the patient of the risk of NOWS, which may be life-threatening if not recognized and treated. Ensure that management by neonatology experts will be available at delivery. Opioid Analgesic Risk Evaluation and Mitigation Strategy (REMS) Healthcare providers are strongly encouraged to complete a REMS-compliant education program and to counsel patients and caregivers on serious risks, safe use, and the importance of reading the Medication Guide with each prescription. Cytochrome P450 3A4 Interaction The concomitant use of APADAZ with all cytochrome P450 3A4 inhibitors may result in an increase in hydrocodone plasma concentrations, which could increase or prolong adverse reactions and may cause potentially fatal respiratory depression. In addition, discontinuation of a concomitantly used cytochrome P450 3A4 inducer may result in an increase in hydrocodone plasma concentration. Regularly evaluate patients receiving APADAZ and any CYP3A4 inhibitor or inducer. Hepatotoxicity APADAZ contains acetaminophen. Acetaminophen has been associated with cases of acute liver failure, at times resulting in liver transplant and death. Most of the cases of liver injury are associated with the use of acetaminophen at doses that exceed 4000 milligrams per day, and often involve more than one acetaminophen-containing product. [FDA]",
    adult: [{ ind: "Acute pain (short term)", text: "1–2 tablets every 4–6 h PRN; max 12/day." }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("phentermine-topiramate", {
  inn: "Phentermine + topiramate (extended-release)", atc: "A08AA51", cls: "Sympathomimetic anorectic + antiepileptic (weight management)", risk: "Standard",
  linked: ["phentermine", "topiramate", "orlistat"],
  forms: ["ER capsules phentermine/topiramate 3.75/23, 7.5/46, 11.25/69, 15/92 mg [FDA]."],
  moa: "Appetite suppression (noradrenergic) plus topiramate satiety effects [UNVERIFIED-KNOWLEDGE].",
  pk: ["Once daily in the morning [UNVERIFIED-KNOWLEDGE]."],
  ind: { adult: ["Chronic weight management with diet and exercise: obesity, or overweight with a weight-related comorbidity [FDA]."], paed: ["Obesity from 12 years [FDA]."] },
  adult: [["Start", "3.75/23 mg daily for 14 days, then 7.5/46 mg daily [FDA]."], ["Escalate", "By weight response to 11.25/69 then 15/92 mg; stop 15/92 gradually (seizure risk) [FDA]."], ["Before / during", "Negative pregnancy test before and monthly; check bicarbonate, creatinine, potassium [FDA]."]],
  paed: { tiers: ["≥ 12 years: same titration, judged by BMI reduction [FDA]."], transition: "Same.", calcNote: "Titrated capsules; no calculator." },
  adj: { renal: "Moderate–severe: max 7.5/46 mg [FDA].", hepatic: "Moderate: max 7.5/46 mg [FDA].", preg: "Contraindicated [FDA]." },
  tox: { human: "Agitation, tachycardia, metabolic acidosis [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "Supportive [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Pregnancy [FDA].", "Glaucoma [FDA].", "Hyperthyroidism [FDA].", "MAOI within 14 days; hypersensitivity [FDA]."],
  ae: { common: ["Paraesthesia, dizziness, dysgeusia, insomnia, constipation, dry mouth [UNVERIFIED-KNOWLEDGE]."], serious: ["Embryo-fetal toxicity (oral clefts) [FDA]", "Raised heart rate; suicidality; acute myopia/glaucoma; metabolic acidosis; kidney stones [FDA]"] },
  monitor: ["Pregnancy tests monthly; heart rate; bicarbonate, creatinine [FDA]."],
  local: notBT(),
  calc: [],
  sources: [FDA("QSYMIA (phentermine and topiramate ER) capsules — Vivus", "40dd5602-53da-45ac-bb4b-15789aba40f9", "2026-04-22"), NEML_SRC],
  dose: { tagline: "Phentermine/topiramate ER for weight management — 3.75/23 mg × 14 days, then 7.5/46 mg; contraindicated in pregnancy.",
    adult: [{ ind: "Obesity / overweight + comorbidity", text: "3.75/23 → 7.5/46 mg daily; escalate by response." }],
    child: [{ ind: "Obesity ≥ 12 years", text: "Same titration." }] }
});

FDB_M("levonorgestrel-ethinylestradiol-extended", {
  inn: "Levonorgestrel + ethinylestradiol (91-day extended cycle)", atc: "G03AA07", cls: "Extended-cycle combined oral contraceptive", risk: "Standard",
  linked: ["ethinylestradiol-levonorgestrel", "levonorgestrel", "ethinylestradiol"],
  forms: ["91-day pack: 84 × levonorgestrel 0.15 mg / EE 0.03 mg + 7 × EE 0.01 mg [FDA]."],
  moa: "Suppresses ovulation; 4 withdrawal bleeds a year [UNVERIFIED-KNOWLEDGE].",
  pk: ["One tablet daily for 91 days [FDA]."],
  ind: { adult: ["Prevention of pregnancy [FDA]."], paed: ["Post-pubertal adolescents as adults [FDA]."] },
  adult: [["Contraception", "Start first Sunday after menses; 1 tablet daily in pack order for 91 days, then start next pack [FDA]."]],
  paed: { tiers: ["Post-pubertal: as adults [FDA]."], transition: "Same.", calcNote: "One tablet daily; no calculator." },
  adj: { hepatic: "Contraindicated in liver disease or tumours [UNVERIFIED-KNOWLEDGE]." },
  tox: { human: "Nausea, withdrawal bleeding [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "Supportive [UNVERIFIED-KNOWLEDGE]." },
  contra: ["High risk of arterial or venous thrombosis (smoker > 35, VTE, cerebrovascular/coronary disease, etc.) [FDA].", "Breast cancer; liver disease; undiagnosed bleeding; pregnancy [UNVERIFIED-KNOWLEDGE]."],
  ae: { common: ["Irregular/breakthrough bleeding, headache, nausea, breast tenderness [UNVERIFIED-KNOWLEDGE]."], serious: ["VTE/ATE [FDA]", "Hypertension; gallbladder disease [FDA]"] },
  monitor: ["BP [UNVERIFIED-KNOWLEDGE]."],
  local: notBT(),
  calc: [],
  sources: [FDA("CAMRESE (levonorgestrel/EE and EE) extended-cycle tablets — Teva", "0e198d28-4986-4b93-833f-17c7ed4ce13e", "2024-10-31"), NEML_SRC],
  dose: { tagline: "Extended-cycle pill (84 active + 7 low-dose EE) — 1 tablet daily, 4 periods a year.",
    boxedTitle: "Cigarette smoking and serious cardiovascular events", boxed: "Cigarette smoking increases the risk of serious cardiovascular events from combination oral contraceptives (COC) use. This risk increases with age, particularly in women over 35 years of age, and with the number of cigarettes smoked. For this reason, COCs, including CAMRESE, are contraindicated in women who are over 35 years of age and smoke.. [FDA]",
    adult: [{ ind: "Contraception", text: "1 tablet daily × 91 days, repeat." }],
    child: [{ ind: "Post-pubertal", text: "As adults." }] }
});

/*NEXT*/
})();
