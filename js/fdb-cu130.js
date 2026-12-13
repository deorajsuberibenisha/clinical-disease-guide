/* Clinical Disease Guide — Drug monograph database, batch CU-130 (13 Dec 2026): see FDB_M records below — amfetamine mixed salts and butalbital combinations.
   Sources: current FDA labels (DailyMed set IDs) and WHO guidance where no FDA label exists; shown in the A–Z via fdbExtra.
   Same rules as js/fdb-a2.js. Uses FDB_M from js/fdb-a2.js (must load after it). */
(function () { // CU-130 scope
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

const WHO_MAL = ["WHO-GL", "WHO guidelines for malaria — WHO, 2025 (MAGICapp; incl. Annex: dosing of ACTs by body weight)", "https://www.who.int/publications/i/item/guidelines-for-malaria"];
const WHO_HIV = ["WHO-GL", "Consolidated guidelines on HIV prevention, testing, treatment, service delivery and monitoring — WHO, 2021 (with 2025 updates)", "https://www.who.int/publications/i/item/9789240031593"];
const OTC = "OTC monograph product — label 'Drug Facts'; many brands.";

FDB_M("amfetamine-mixed-salts", {
  inn: "Mixed amfetamine salts (dexamfetamine saccharate + amfetamine aspartate + dexamfetamine sulfate + amfetamine sulfate; Adderall-type IR tablets)", atc: "N06BA01", cls: "CNS stimulant (Schedule II)", risk: "High",
  linked: ["dexamfetamine", "amfetamine", "lisdexamfetamine", "methylphenidate", "atomoxetine"],
  forms: ["Immediate-release tablets 5, 7.5, 10, 15, 20, 30 mg (total mixed salts, equal parts of the four salts) [FDA]."],
  moa: "Releases noradrenaline and dopamine from presynaptic terminals and blocks their reuptake [FDA].",
  pk: ["Give first dose on waking, further doses at 4–6 h intervals; avoid late-evening doses (insomnia) [FDA]."],
  ind: { adult: ["ADHD [FDA].", "Narcolepsy [FDA]."], paed: ["ADHD from 3 years; narcolepsy from 6 years [FDA]."] },
  adult: [["ADHD (≥ 6 years incl. adults)", "Start 5 mg once or twice daily; increase by 5 mg/day at weekly intervals to response; only rarely > 40 mg/day. First dose on waking, 1–2 further doses at 4–6 h intervals [FDA]."],
    ["Narcolepsy (≥ 12 years)", "Start 10 mg daily; increase by 10 mg/day at weekly intervals; usual 5–60 mg/day in divided doses [FDA]."]],
  paed: { tiers: ["< 3 years: not recommended [FDA].", "3–5 years (ADHD): start 2.5 mg daily; increase by 2.5 mg at weekly intervals [FDA].", "≥ 6 years (ADHD): start 5 mg once or twice daily; increase by 5 mg weekly [FDA].", "6–12 years (narcolepsy): start 5 mg daily; increase by 5 mg weekly [FDA]."], transition: "Adult regimen from 12 years for narcolepsy.", calcNote: "Fixed-step titration; no weight calculator." },
  adj: { renal: "Severe renal impairment: lower doses may be needed [UNVERIFIED-KNOWLEDGE].", other: "Check BP and heart rate; assess cardiac risk (history, family history of sudden death) before starting [FDA]." },
  tox: { human: "Restlessness, tremor, hyperreflexia, tachypnoea, confusion, aggression, hallucinations, panic, hyperpyrexia, rhabdomyolysis; arrhythmias, hypertension or hypotension, circulatory collapse; convulsions, coma [FDA].", animal: LD, manage: "Supportive; benzodiazepines for agitation/seizures, active cooling; poison-centre advice [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Hypersensitivity to amfetamine products [FDA].", "MAOI use now or within 14 days (hypertensive crisis) [FDA]."],
  ae: { common: ["Insomnia, reduced appetite, weight loss, headache, dry mouth, abdominal pain, nervousness [FDA]."], serious: ["Abuse, misuse, addiction (boxed warning) [FDA]", "Sudden death / MI / stroke in those with heart disease [FDA]", "Psychosis or mania [FDA]", "Growth suppression in children [FDA]", "Peripheral vasculopathy incl. Raynaud [FDA]", "Serotonin syndrome with serotonergic drugs [FDA]"] },
  monitor: ["BP, pulse; height and weight in children; signs of misuse; psychiatric symptoms [FDA]."],
  local: notBT("No ADHD stimulant is on the Bhutan NEML 2025 [BT-NEML]."),
  calc: [],
  sources: [FDA("Dextroamphetamine saccharate, amphetamine aspartate, dextroamphetamine sulfate and amphetamine sulfate tablets (generic Adderall IR) — Rx", "acd27181-a3f3-4c38-85d8-029a4a82e7c2", "2026-11-30"), NEML_SRC],
  boxed: "Dextroamphetamine saccharate, amphetamine aspartate, dextroamphetamine sulfate and amphetamine sulfate tablets has a high potential for abuse and misuse, which can lead to the development of a substance use disorder, including addiction. Misuse and abuse of CNS stimulants, including Dextroamphetamine saccharate, amphetamine aspartate, dextroamphetamine sulfate and amphetamine sulfate tablets, can result in overdose and death, and this risk is increased with higher doses or unapproved methods of administration, such as snorting or injection. Before prescribing Dextroamphetamine saccharate, amphetamine aspartate, dextroamphetamine sulfate and amphetamine sulfate tablets, assess each patient’s risk for abuse, misuse, and addiction. Educate patients and their families about these risks, proper storage of the drug, and proper disposal of any unused drug. Throughout Dextroamphetamine saccharate, amphetamine aspartate, dextroamphetamine sulfate and amphetamine sulfate tablets treatment, reassess each patient’s risk of abuse, misuse, and addiction and frequently monitor for signs and symptoms of abuse, misuse, and addiction. [FDA]",
  dose: { tagline: "Mixed amfetamine salts (Adderall IR) — ADHD 5 mg once/twice daily, +5 mg weekly (rarely > 40 mg/day); narcolepsy 5–60 mg/day.",
    adult: [{ ind: "ADHD", text: "5 mg once or twice daily; +5 mg/day weekly; rarely > 40 mg/day." }, { ind: "Narcolepsy", text: "10 mg daily; +10 mg/day weekly; usual 5–60 mg/day divided." }],
    child: [{ ind: "ADHD 3–5 years", text: "2.5 mg daily; +2.5 mg weekly." }, { ind: "ADHD ≥ 6 years", text: "5 mg once or twice daily; +5 mg weekly." }] }
});

FDB_M("butalbital-paracetamol", {
  inn: "Butalbital + paracetamol (acetaminophen) 50/300 mg", atc: "N02BE51", cls: "Barbiturate + analgesic", risk: "High",
  linked: ["paracetamol", "butalbital-paracetamol-caffeine", "butalbital-aspirin-caffeine", "phenobarbital"],
  forms: ["Capsules butalbital 50 mg / paracetamol 300 mg [FDA]."],
  moa: "Butalbital is a short- to intermediate-acting barbiturate (sedative, muscle-relaxing); paracetamol is analgesic/antipyretic [FDA].",
  pk: ["Butalbital half-life about 35 h — accumulates with repeated dosing [UNVERIFIED-KNOWLEDGE]."],
  ind: { adult: ["Relief of the symptom complex of tension (muscle-contraction) headache [FDA]."], paed: ["Safety and effectiveness < 12 years not established [FDA]."] },
  adult: [["Tension headache", "1–2 capsules every 4 h; max 6 capsules/day. Extended and repeated use not recommended (dependence) [FDA]."]],
  paed: { tiers: ["< 12 years: not established [FDA]."], transition: "Adult dose from 12 years (label silent; use with caution) [UNVERIFIED-KNOWLEDGE].", calcNote: "Fixed dose; no calculator." },
  adj: { hepatic: "Avoid in significant liver disease; keep total paracetamol ≤ 4 g/day from all sources [FDA].", other: "Elderly: sedation and falls [UNVERIFIED-KNOWLEDGE]. Medication-overuse headache is common with butalbital [UNVERIFIED-KNOWLEDGE]." },
  tox: { human: "Barbiturate: drowsiness, confusion, coma, respiratory depression, hypotension, hypovolaemic shock. Paracetamol: hepatic necrosis (may not appear for 48–72 h) [FDA].", animal: LD, manage: "Airway and ventilation; acetylcysteine according to paracetamol level [FDA]." },
  contra: ["Hypersensitivity or intolerance to any component [FDA].", "Porphyria [FDA]."],
  ae: { common: ["Drowsiness, light-headedness, dizziness, sedation, shortness of breath, nausea, vomiting, abdominal pain, intoxicated feeling [FDA]."], serious: ["Acute liver failure (boxed warning) [FDA]", "Serious skin reactions (SJS/TEN/AGEP) [FDA]", "Dependence and withdrawal seizures after long use [FDA]"] },
  monitor: ["Frequency of use (dependence, overuse headache); total paracetamol intake [UNVERIFIED-KNOWLEDGE]."],
  local: notBT("For tension headache, paracetamol and ibuprofen are on the NEML [BT-NEML]."),
  calc: [],
  sources: [FDA("Butalbital and acetaminophen capsules 50/300 mg — Rx", "2091c292-b77b-4ce6-8bba-436c74eee3d7", "2026-10-08"), NEML_SRC],
  boxed: "HEPATOTOXICITY Acetaminophen has been associated with cases of acute liver failure, at times resulting in liver transplant and death. Most of the cases of liver injury are associated with the use of acetaminophen at doses that exceed 4000 milligrams per day, and often involve more than one acetaminophen containing product. [FDA]",
  dose: { tagline: "Butalbital/paracetamol 50/300 mg — 1–2 capsules every 4 h, max 6/day; avoid repeated use.",
    adult: [{ ind: "Tension headache", text: "1–2 capsules every 4 h; max 6/day." }],
    child: [{ ind: "< 12 years", text: "Not established." }] }
});

FDB_M("butalbital-aspirin-caffeine", {
  inn: "Butalbital + aspirin + caffeine 50/325/40 mg (Fiorinal-type)", atc: "N02BA71", cls: "Barbiturate + salicylate + methylxanthine (Schedule III)", risk: "High",
  linked: ["aspirin", "caffeine", "butalbital-paracetamol-caffeine", "butalbital-aspirin-caffeine-codeine"],
  forms: ["Capsules butalbital 50 mg / aspirin 325 mg / caffeine 40 mg [FDA]."],
  moa: "Barbiturate sedation plus aspirin analgesia (COX inhibition) and caffeine [FDA].",
  pk: ["Butalbital half-life about 35 h [UNVERIFIED-KNOWLEDGE]."],
  ind: { adult: ["Tension (muscle-contraction) headache [FDA]."], paed: ["Not established; aspirin — Reye syndrome risk [UNVERIFIED-KNOWLEDGE]."] },
  adult: [["Tension headache", "1–2 capsules every 4 h; max 6 capsules/day; extended and repeated use not recommended [FDA]."]],
  paed: { tiers: ["Children and teenagers: avoid (aspirin) [UNVERIFIED-KNOWLEDGE]."], transition: "Adults only.", calcNote: "Fixed dose; no calculator." },
  adj: { renal: "Avoid in severe renal impairment (aspirin) [UNVERIFIED-KNOWLEDGE].", other: "Avoid with anticoagulants; peptic ulcer [FDA]." },
  tox: { human: "Barbiturate CNS/respiratory depression plus salicylism (tinnitus, vomiting, metabolic acidosis, hyperthermia) [FDA].", animal: LD, manage: "Airway support; salicylate level, urinary alkalinisation or haemodialysis as indicated [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Hypersensitivity or intolerance to aspirin, caffeine or butalbital [FDA].", "Bleeding disorders (haemophilia, von Willebrand disease, thrombocytopenia, etc.) [FDA].", "Nasal polyps, angioedema or bronchospasm with NSAIDs [FDA].", "Peptic ulcer or other serious GI lesions [FDA].", "Porphyria [FDA]."],
  ae: { common: ["Drowsiness, dizziness; light-headedness, nausea, vomiting, flatulence [FDA]."], serious: ["Anaphylaxis to aspirin [FDA]", "GI bleeding [FDA]", "Dependence [FDA]"] },
  monitor: ["Use frequency; bleeding signs [UNVERIFIED-KNOWLEDGE]."],
  local: notBT("For tension headache, paracetamol and ibuprofen are on the NEML [BT-NEML]."),
  calc: [],
  sources: [FDA("Butalbital, aspirin, and caffeine capsules 50/325/40 mg — Rx", "e69d8bb1-ba09-42e2-8372-7f5e0a906174", "2026-09-01"), NEML_SRC],
  dose: { tagline: "Butalbital/aspirin/caffeine 50/325/40 mg — 1–2 capsules every 4 h, max 6/day.",
    adult: [{ ind: "Tension headache", text: "1–2 capsules every 4 h; max 6/day." }],
    child: [{ ind: "Children/teenagers", text: "Avoid (aspirin, Reye syndrome)." }] }
});

FDB_M("butalbital-paracetamol-caffeine-codeine", {
  inn: "Butalbital + paracetamol + caffeine + codeine 50/325/40/30 mg (Fioricet with Codeine-type)", atc: "N02AJ06", cls: "Barbiturate + analgesic + methylxanthine + opioid (Schedule III)", risk: "High",
  linked: ["codeine", "paracetamol", "butalbital-paracetamol-caffeine", "codeine-paracetamol"],
  forms: ["Capsules butalbital 50 mg / paracetamol 325 mg / caffeine 40 mg / codeine phosphate 30 mg [FDA]."],
  moa: "Barbiturate sedation, paracetamol analgesia, caffeine, and codeine (a µ-opioid prodrug converted to morphine by CYP2D6) [FDA].",
  pk: ["Codeine → morphine via CYP2D6; ultra-rapid metabolisers can get dangerous morphine levels [FDA]."],
  ind: { adult: ["Tension (muscle-contraction) headache when non-opioid analgesics and other treatments are inadequate [FDA]."], paed: ["Contraindicated < 12 years [FDA]."] },
  adult: [["Tension headache", "1–2 capsules every 4 h as needed; max 6 capsules/day. Lowest dose, shortest duration [FDA]."]],
  paed: { tiers: ["< 12 years: contraindicated [FDA].", "< 18 years after tonsillectomy/adenoidectomy: contraindicated [FDA].", "12–18 years: avoid if obese, obstructive sleep apnoea or severe lung disease [FDA]."], transition: "Adult dose only after 12 years with these limits.", calcNote: "Fixed dose; no calculator." },
  adj: { renal: "Codeine metabolites may accumulate in renal failure — use lower doses with caution [FDA].", hepatic: "Paracetamol — avoid in significant liver disease [UNVERIFIED-KNOWLEDGE].", other: "Do not use with benzodiazepines or other CNS depressants unless no alternative [FDA]." },
  tox: { human: "Opioid toxicity (respiratory depression, miosis, coma), barbiturate depression and paracetamol hepatotoxicity [FDA].", animal: LD, manage: "Naloxone; ventilation; acetylcysteine according to paracetamol level [FDA]." },
  contra: ["Children < 12 years; < 18 years after tonsillectomy/adenoidectomy [FDA].", "Significant respiratory depression; acute or severe asthma unmonitored [FDA].", "GI obstruction including paralytic ileus [FDA].", "MAOI use now or within 14 days [FDA].", "Porphyria; hypersensitivity to any component [FDA]."],
  ae: { common: ["Drowsiness, light-headedness, dizziness, sedation, shortness of breath, nausea, vomiting, abdominal pain [FDA]."], serious: ["Addiction, abuse, misuse (boxed warning) [FDA]", "Life-threatening respiratory depression [FDA]", "Ultra-rapid CYP2D6 metabolism — deaths in children [FDA]", "Neonatal opioid withdrawal syndrome [FDA]", "Hepatotoxicity [FDA]"] },
  monitor: ["Respiratory status at start and dose changes; misuse; total paracetamol [FDA]."],
  local: notBT(),
  calc: [],
  sources: [FDA("Butalbital, acetaminophen, caffeine, and codeine phosphate capsules 50/325/40/30 mg — Rx", "a58819b8-a52c-44a7-9ab0-c74480d98506", "2026-01-09"), ISMP_SRC, NEML_SRC],
  boxed: "Addiction, Abuse, and Misuse Because the use of Butalbital, Acetaminophen, Caffeine, and Codeine Phosphate Capsules exposes patients and other users to the risks of opioid addiction, abuse, and misuse, which can lead to overdose and death, assess each patient’s risk prior to prescribing and reassess all patients regularly for the development of these behaviors and conditions. Life-Threatening Respiratory Depression Serious, life-threatening, or fatal respiratory depression may occur with use of Butalbital, Acetaminophen, Caffeine, and Codeine Phosphate Capsules, especially during initiation or following a dosage increase. To reduce the risk of respiratory depression, proper dosing and titration of Butalbital, Acetaminophen, Caffeine, and Codeine Phosphate Capsules are essential. Accidental Ingestion Accidental ingestion of even one dose of Butalbital, Acetaminophen, Caffeine, and Codeine Phosphate Capsules, especially by children, can result in a fatal overdose of codeine. Risks From Concomitant Use With Benzodiazepines Or Other CNS Depressants Concomitant use of opioids with benzodiazepines or other central nervous system (CNS) depressants, including alcohol, may result in profound sedation, respiratory depression, coma, and death. Reserve concomitant prescribing of Butalbital, Acetaminophen, Caffeine, and Codeine Phosphate Capsules and benzodiazepines or other CNS depressants for use in patients for whom alternative treatment options are inadequate. Neonatal Opioid Withdrawal Syndrome (NOWS) Advise pregnant women using opioids for an extended period of time of the risk of Neonatal Opioid Withdrawal Syndrome, which may be life-threatening if not recognized and treated. Ensure that management by neonatology experts will be available at delivery. Opioid Analgesic Risk Evaluation and Mitigation Strategy (REMS) Healthcare providers are strongly encouraged to complete a REMS-compliant education program and to counsel patients and caregivers on serious risks, safe use, and the importance of reading the Medication Guide with each prescription. Ultra-Rapid Metabolism of Codeine and Other Risk Factors for Life-threatening Respiratory Depression in Children Life-threatening respiratory depression and death have occurred in children who received codeine. Most of the reported cases occurred following tonsillectomy and/or adenoidectomy, and many of the children had evidence of being an ultra-rapid metabolizer of codeine due to a CYP2D6 polymorphism. Butalbital, Acetaminophen, Caffeine, and Codeine Phosphate Capsules are contraindicated in children younger than 12 years of age and in children younger than 18 years of age following tonsillectomy and/or adenoidectomy. Avoid the use of Butalbital, Acetaminophen, Caffeine, and Codeine Phosphate Capsules in adolescents 12 to 18 years of age who have other risk factors that may increase their sensitivity to the respiratory depressant effects of codeine. Interactions with Drugs Affecting Cytochrome P450 Isoenzymes The effects of concomitant use or discontinuation of cytochrome P450 3A4 inducers, 3A4 inhibitors, or 2D6 inhibitors with codeine are complex. Use of cytochrome P450 3A4 inducers, 3A4 inhibitors, or 2D6 inhibitors with Butalbital, Acetaminophen, Caffeine, and Codeine Phosphate Capsules requires careful consideration of the effects on codeine, and the active metabolite, morphine. Hepatotoxicity Butalbital, Acetaminophen, Caffeine, and Codeine Phosphate Capsules contain acetaminophen. Acetaminophen has been associated with cases of acute liver failure, at times resulting in liver transplant and death. Most of the cases of liver injury are associated with the use of acetaminophen at doses that exceed 4,000 milligrams per day, and often involve more than one acetaminophen-containing product. [FDA]",
  dose: { tagline: "Butalbital/paracetamol/caffeine/codeine — 1–2 capsules every 4 h as needed, max 6/day; not < 12 years.",
    adult: [{ ind: "Tension headache", text: "1–2 capsules every 4 h as needed; max 6/day." }],
    child: [{ ind: "< 12 years", text: "Contraindicated." }] }
});

FDB_M("butalbital-aspirin-caffeine-codeine", {
  inn: "Butalbital + aspirin + caffeine + codeine 50/325/40/30 mg (Fiorinal with Codeine-type)", atc: "N02AJ09", cls: "Barbiturate + salicylate + methylxanthine + opioid (Schedule III)", risk: "High",
  linked: ["codeine", "aspirin", "butalbital-aspirin-caffeine", "butalbital-paracetamol-caffeine-codeine"],
  forms: ["Capsules butalbital 50 mg / aspirin 325 mg / caffeine 40 mg / codeine phosphate 30 mg [FDA]."],
  moa: "Barbiturate + NSAID (aspirin) + caffeine + codeine (opioid prodrug, CYP2D6) [FDA].",
  pk: ["Codeine → morphine via CYP2D6 [FDA]."],
  ind: { adult: ["Tension (muscle-contraction) headache when non-opioid analgesics and other treatments are inadequate [FDA]."], paed: ["Contraindicated < 12 years [FDA]."] },
  adult: [["Tension headache", "1–2 capsules every 4 h as needed; max 6 capsules/day [FDA]."]],
  paed: { tiers: ["< 12 years: contraindicated [FDA].", "< 18 years after tonsillectomy/adenoidectomy: contraindicated [FDA]."], transition: "Adults only in practice (aspirin — Reye syndrome) [UNVERIFIED-KNOWLEDGE].", calcNote: "Fixed dose; no calculator." },
  adj: { renal: "Avoid in severe renal impairment (NSAID) [UNVERIFIED-KNOWLEDGE].", other: "Pregnancy: limit use at 20–30 weeks and avoid from 30 weeks (NSAID — oligohydramnios, ductus closure) [FDA]." },
  tox: { human: "Opioid and barbiturate depression plus salicylism [FDA].", animal: LD, manage: "Naloxone, ventilation; salicylate management [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Children < 12 years; < 18 years after tonsillectomy/adenoidectomy [FDA].", "Significant respiratory depression; acute or severe asthma unmonitored [FDA].", "GI obstruction; MAOI within 14 days [FDA].", "Bleeding disorders; aspirin/NSAID allergy; porphyria [FDA]."],
  ae: { common: ["Nausea and/or abdominal pain, drowsiness, dizziness [FDA]."], serious: ["Addiction, abuse, misuse (boxed warning) [FDA]", "Respiratory depression [FDA]", "GI bleeding [FDA]", "Reye syndrome in children [FDA]"] },
  monitor: ["Respiration; misuse; bleeding [FDA]."],
  local: notBT(),
  calc: [],
  sources: [FDA("Butalbital, aspirin, caffeine and codeine phosphate capsules 50/325/40/30 mg (ASCOMP with Codeine) — Rx", "95a33c9b-79a6-47c7-8433-fc217950b88f", "2026-05-27"), ISMP_SRC, NEML_SRC],
  boxed: "WARNING: SERIOUS AND LIFE-THREATENING RISKS FROM USE OF ASCOMP WITH CODEINE [FDA]",
  dose: { tagline: "Butalbital/aspirin/caffeine/codeine — 1–2 capsules every 4 h as needed, max 6/day; not < 12 years.",
    adult: [{ ind: "Tension headache", text: "1–2 capsules every 4 h as needed; max 6/day." }],
    child: [{ ind: "< 12 years", text: "Contraindicated." }] }
});

/*NEXT*/
})();
