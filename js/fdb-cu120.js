/* Clinical Disease Guide — Drug monograph database, batch CU-120 (13 Dec 2026): see FDB_M records below — current FDA labels (DailyMed set IDs).
   Sources: current FDA labels (DailyMed set IDs) — fixed-dose combination products; shown in the A–Z via fdbExtra.
   Same rules as js/fdb-a2.js. Uses FDB_M from js/fdb-a2.js (must load after it). */
(function () { // CU-120 scope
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

FDB_M("promethazine-codeine", {
  inn: "Promethazine + codeine (oral solution)", atc: "R05DA04", cls: "Phenothiazine antihistamine + opioid antitussive", risk: OPI,
  linked: ["promethazine", "codeine", "guaifenesin-codeine", "hydrocodone-homatropine"],
  forms: ["Oral solution codeine phosphate 10 mg + promethazine 6.25 mg per 5 mL [FDA]."],
  moa: "Central cough suppression with H1 blockade and sedation [UNVERIFIED-KNOWLEDGE].",
  pk: ["Every 4–6 h [FDA]."],
  ind: { adult: ["Temporary relief of cough and upper respiratory symptoms from allergy or the common cold, ≥ 18 years [FDA]."], paed: ["Not indicated < 18; contraindicated < 12 years [FDA]."] },
  adult: [["Cough", "5 mL every 4–6 h as needed; max 6 doses (30 mL) in 24 h; accurate measuring device [FDA]."]],
  paed: { tiers: ["< 12 years: contraindicated (codeine ultra-rapid metabolism; promethazine fatal respiratory depression < 2 years) [FDA].", "12–17 years: not indicated [FDA]."], transition: "Adults only.", calcNote: "Fixed volume; no calculator." },
  adj: { other: "Avoid with benzodiazepines, alcohol, CYP3A4/CYP2D6 interactions [FDA]." },
  tox: { human: "Respiratory depression, sedation, paradoxical excitation [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "Naloxone; supportive [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Children < 12 years; post-tonsillectomy < 18 years [FDA].", "Significant respiratory depression; acute severe asthma; GI obstruction [FDA].", "Comatose states; hypersensitivity to phenothiazines [UNVERIFIED-KNOWLEDGE]."],
  ae: { common: ["Sedation, dizziness, nausea, constipation, dry mouth [UNVERIFIED-KNOWLEDGE]."], serious: ["Addiction; respiratory depression [FDA]", "NMS, seizures (promethazine) [UNVERIFIED-KNOWLEDGE]"] },
  monitor: ["Sedation, breathing [FDA]."],
  local: notBT(),
  calc: [],
  sources: [FDA("Promethazine HCl and codeine phosphate oral solution — Cosette", "3b02cda4-9b24-79c9-e063-6294a90af5b9", "2025-12-18"), ISMP_SRC, NEML_SRC],
  dose: { tagline: "Promethazine-codeine cough syrup — 5 mL every 4–6 h (max 30 mL/day), adults only; contraindicated < 12 years.",
    boxedTitle: "Addiction, respiratory depression, accidental ingestion, ultra-rapid codeine metabolism and promethazine respiratory depression in children, and interactions", boxed: "Addiction, Abuse, and Misuse Promethazine HCl and Codeine Phosphate Oral Solution exposes patients and other users to the risks of opioid addiction, abuse, and misuse, which can lead to overdose and death. Reserve Promethazine HCl and Codeine Phosphate Oral Solution for use in adult patients for whom the benefits of cough suppression are expected to outweigh the risks, and in whom an adequate assessment of the etiology of the cough has been made. Assess each patient’s risk prior to prescribing Promethazine HCl and Codeine Phosphate Oral Solution, prescribe Promethazine HCl and Codeine Phosphate Oral Solution for the shortest duration that is consistent with individual patient treatment goals, monitor all patients regularly for the development of addiction or abuse, and refill only after reevaluation of the need for continued treatment.. Life-Threatening Respiratory Depression Serious, life-threatening, or fatal respiratory depression may occur with use of Promethazine HCl and Codeine Phosphate Oral Solution. Monitor for respiratory depression, especially during initiation of Promethazine HCl and Codeine Phosphate Oral Solution therapy or when used in patients at higher risk. Accidental Ingestion Accidental ingestion of even one dose of Promethazine HCl and Codeine Phosphate Oral Solution, especially by children, can result in a fatal overdose of codeine. Ultra-Rapid Metabolism of Codeine and Other Risk Factors for Life-Threatening Respiratory Depression in Children Life-threatening respiratory depression and death have occurred in children who received codeine. Most of the reported cases occurred following tonsillectomy and/or adenoidectomy, and many of the children had evidence of being an ultra-rapid metabolizer of codeine due to a CYP2D6 polymorphism. Promethazine HCl and Codeine Phosphate Oral Solution is contraindicated in children younger than 12 years of age and in children younger than 18 years of age following tonsillectomy and/or adenoidectomy. Avoid the use of Promethazine HCl and Codeine Phosphate Oral Solution in adolescents 12 to 18 years of age who have other risk factors that may increase their sensitivity to the respiratory depressant effects of codeine. Promethazine and Respiratory Depression in Children Postmarketing cases of respiratory depression, including fatalities have been reported with use of promethazine in pediatric patients. Children may be particularly sensitive to the additive respiratory depressant effects when promethazine is combined with other respiratory depressants, including codeine. Risk of Medication Errors Ensure accuracy when prescribing, dispensing, and administering Promethazine HCl and Codeine Phosphate Oral Solution. Dosing errors can result in accidental overdose and death. Always use an accurate milliliter measuring device when measuring and administering Promethazine HCl and Codeine Phosphate Oral Solution. Interactions with Drugs Affecting Cytochrome P450 Isoenzymes The effects of concomitant use or discontinuation of cytochrome P450 3A4 inducers, 3A4 inhibitors, or 2D6 inhibitors with codeine are complex, requiring careful consideration of the effects on the parent drug, codeine, and the active metabolite, morphine. Avoid the use of Promethazine HCl and Codeine Phosphate Oral Solution in patients who are taking a CYP3A4 inhibitor, CYP3A4 inducer, or 2D6 inhibitor. Risks from Concomitant Use with Benzodiazepines or Other CNS Depressants Concomitant use of opioids with benzodiazepines or other central nervous system (CNS) depressants, including alcohol, may result in profound sedation, respiratory depression, coma, and death. Avoid the use of Promethazine HCl and Codeine Phosphate Oral Solution in patients taking benzodiazepines, other CNS depressants, or alcohol. Neonatal Opioid Withdrawal Syndrome Promethazine HCl and Codeine Phosphate Oral Solution is not recommended for use in pregnant women. Prolonged use of Promethazine HCl and Codeine Phosphate Oral Solution during pregnancy can result in neonatal opioid withdrawal syndrome, which may be life-threatening if not recognized and treated, and requires management according to protocols developed by neonatology experts. If Promethazine HCl and Codeine Phosphate Oral Solution is used for a prolonged period in a pregnant woman, advise the patient of the risk of neonatal opioid withdrawal syndrome and ensure that appropriate treatment will be available. [FDA]",
    adult: [{ ind: "Cough (cold/allergy)", text: "5 mL every 4–6 h; max 30 mL/day." }],
    child: [{ ind: "< 12 years", text: "Contraindicated." }] }
});

FDB_M("naphazoline-pheniramine-eye", {
  inn: "Naphazoline + pheniramine (ophthalmic, OTC)", atc: "S01GA51", cls: "Ocular decongestant + antihistamine", risk: "Standard",
  linked: ["naphazoline", "olopatadine"],
  forms: ["Eye drops naphazoline 0.02675% / pheniramine 0.315% [FDA]."],
  moa: "α-agonist vasoconstriction plus H1 blockade [UNVERIFIED-KNOWLEDGE].",
  pk: ["Up to four times daily [FDA]."],
  ind: { adult: ["Temporary relief of eye itching and redness from pollen, ragweed, grass, animal hair/dander [FDA]."], paed: ["From 6 years [FDA]."] },
  adult: [["Allergic eye", "1–2 drops in affected eye(s) up to 4 times daily [FDA]."], ["Duration", "Stop and see a doctor if symptoms last > 72 h [UNVERIFIED-KNOWLEDGE]."]],
  paed: { tiers: ["≥ 6 years: as adults [FDA].", "< 6 years: ask a doctor [FDA]."], transition: "Same.", calcNote: "Drops; no calculator." },
  adj: { other: "Avoid in narrow-angle glaucoma; caution with heart disease, hypertension [UNVERIFIED-KNOWLEDGE]." },
  tox: { human: "Swallowed naphazoline in children: CNS depression, bradycardia [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "Supportive [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Sensitivity to any ingredient; discoloured/cloudy solution [FDA]."],
  ae: { common: ["Stinging, pupil dilation, rebound redness with overuse [UNVERIFIED-KNOWLEDGE]."], serious: ["Angle-closure glaucoma [UNVERIFIED-KNOWLEDGE]"] },
  monitor: ["Symptom duration [UNVERIFIED-KNOWLEDGE]."],
  local: notBT(),
  calc: [],
  sources: [FDA("Eye allergy relief (naphazoline HCl and pheniramine maleate) eye drops — OTC (NDA020065)", "253130b4-a23b-43a0-b125-0fa5bd01b2b6", "2026-09-28"), NEML_SRC],
  dose: { tagline: "OTC allergy eye drops (naphazoline + pheniramine) — 1–2 drops up to four times daily (≥ 6 years).",
    adult: [{ ind: "Allergic itchy red eyes", text: "1–2 drops up to QDS." }],
    child: [{ ind: "≥ 6 years", text: "As adults." }] }
});

FDB_M("hydrocortisone-pramoxine", {
  inn: "Hydrocortisone acetate + pramocaine (pramoxine) (topical/rectal)", atc: "C05AA01", cls: "Corticosteroid + topical anaesthetic", risk: "Standard",
  linked: ["hydrocortisone", "lidocaine"],
  forms: ["Cream hydrocortisone acetate 1% or 2.5% / pramoxine 1% (4 g and 1 oz tubes) [FDA]."],
  moa: "Anti-inflammatory steroid plus surface anaesthesia [UNVERIFIED-KNOWLEDGE].",
  pk: ["Three to four times daily [FDA]."],
  ind: { adult: ["Inflammatory and pruritic corticosteroid-responsive dermatoses (incl. anal/perianal) [FDA]."], paed: ["Use with caution (HPA suppression) [FDA]."] },
  adult: [["Dermatoses / anorectal itching", "Thin film to affected area 3–4 times daily [FDA]."], ["Occlusion", "Only for psoriasis or recalcitrant disease; stop if infection [FDA]."]],
  paed: { tiers: ["Children: least amount, short courses [FDA]."], transition: "Same.", calcNote: "Topical; no calculator." },
  adj: { other: "Limit to short courses on thin or perianal skin [UNVERIFIED-KNOWLEDGE]." },
  tox: { human: "HPA suppression with extensive use [FDA].", animal: LD, manage: "Withdraw gradually [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Hypersensitivity to any component [FDA]."],
  ae: { common: ["Burning, itching, irritation, dryness [UNVERIFIED-KNOWLEDGE]."], serious: ["HPA-axis suppression, Cushing's (esp. children) [FDA]", "Skin atrophy, secondary infection [FDA]"] },
  monitor: ["Response; stop if irritation [UNVERIFIED-KNOWLEDGE]."],
  local: notBT(),
  calc: [],
  sources: [FDA("ANALPRAM HC (hydrocortisone acetate and pramoxine HCl) cream 2.5% — Legacy", "3e5c6728-ece3-40f7-9e36-cff71f168cd8", "2026-03-24"), NEML_SRC],
  dose: { tagline: "Hydrocortisone + pramoxine cream — thin film 3–4 times daily for itchy inflamed (incl. perianal) skin.",
    adult: [{ ind: "Steroid-responsive dermatosis / perianal itch", text: "TDS–QDS." }],
    child: [{ ind: "Children", text: "Least amount, short course." }] }
});

FDB_M("pentazocine-naloxone", {
  inn: "Pentazocine + naloxone (oral)", atc: "N02AD51", cls: "Mixed agonist-antagonist opioid + abuse-deterrent antagonist", risk: OPI,
  linked: ["pentazocine", "naloxone", "buprenorphine-naloxone"],
  forms: ["Tablets pentazocine 50 mg / naloxone 0.5 mg [FDA]."],
  moa: "κ-agonist/partial μ activity; naloxone blocks effect if injected [UNVERIFIED-KNOWLEDGE].",
  pk: ["Every 3–4 h [FDA]."],
  ind: { adult: ["Pain severe enough to need an opioid when alternatives are inadequate [FDA]."], paed: ["Not established < 12 years [FDA]."] },
  adult: [["First opioid", "1 tablet every 3–4 h; may increase to 2 tablets; max 12 tablets/day [FDA]."]],
  paed: { tiers: ["< 12 years: not established [FDA]."], transition: "Adult dosing from 12 years.", calcNote: "Tablets; no calculator." },
  adj: { other: "May precipitate withdrawal in patients on full opioid agonists [UNVERIFIED-KNOWLEDGE]." },
  tox: { human: "Respiratory depression, hallucinations, hypertension [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "Naloxone; supportive [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Significant respiratory depression; acute severe asthma without monitoring; GI obstruction [FDA].", "Hypersensitivity to pentazocine or naloxone [FDA]."],
  ae: { common: ["Nausea, dizziness, light-headedness, sedation, euphoria [UNVERIFIED-KNOWLEDGE]."], serious: ["Addiction; respiratory depression [FDA]", "Hallucinations, disorientation; raised BP [UNVERIFIED-KNOWLEDGE]"] },
  monitor: ["Sedation, breathing [FDA]."],
  local: notBT(),
  calc: [],
  sources: [FDA("Pentazocine and naloxone HCl tablets USP 50/0.5 mg — Sun", "41ebdaaf-3bbc-419f-b996-0341efc14623", "2026-10-29"), ISMP_SRC, NEML_SRC],
  dose: { tagline: "Pentazocine 50 mg + naloxone — 1 tablet every 3–4 h (up to 2), max 12/day.",
    boxedTitle: "Addiction, abuse and misuse (REMS); respiratory depression; accidental ingestion; neonatal withdrawal; benzodiazepine/CNS-depressant risks", boxed: "Addiction, Abuse, and Misuse Pentazocine and Naloxone Tablets exposes patients and other users to the risks of opioid addiction, abuse, and misuse, which can lead to overdose and death. Assess each patient’s risk prior to prescribing Pentazocine and Naloxone Tablets, and monitor all patients regularly for the development of these behaviors and conditions. Opioid Analgesic Risk Evaluation and Mitigation Strategy (REMS): To ensure that the benefits of opioid analgesics outweigh the risks of addiction, abuse, and misuse, the Food and Drug Administration (FDA) has required a REMS for these products. Under the requirements of the REMS, drug companies with approved opioid analgesic products must make REMS-compliant education programs available to healthcare providers. Healthcare providers are strongly encouraged to complete a REMS-compliant education program, counsel patients and/or their caregivers, with every prescription, on safe use, serious risks, storage, and disposal of these products, emphasize to patients and their caregivers the importance of reading the Medication Guide every time it is provided by their pharmacist, and consider other tools to improve patient, household, and community safety. Life-Threatening Respiratory Depression Serious, life-threatening, or fatal respiratory depression may occur with use of Pentazocine and Naloxone Tablets. Monitor for respiratory depression, especially during initiation of Pentazocine and Naloxone Tablets or following a dose increase. Accidental Ingestion Accidental ingestion of even one dose of Pentazocine and Naloxone Tablets, especially by children, can result in a fatal overdose of Pentazocine. Neonatal Opioid Withdrawal Syndrome Prolonged use of Pentazocine and Naloxone Tablets during pregnancy can result in neonatal opioid withdrawal syndrome, which may be life-threatening if not recognized and treated, and requires management according to protocols developed by neonatology experts. If opioid use is required for a prolonged period in a pregnant woman, advise the patient of the risk of neonatal opioid withdrawal syndrome and ensure that appropriate treatment will be available. Risks From Concomitant Use With Benzodiazepines Or Other CNS Depressants Concomitant use of opioids with benzodiazepines or other central nervous system (CNS) depressants, including alcohol, may result in profound sedation, respiratory depression, coma, and death. Reserve concomitant prescribing of Pentazocine and Naloxone Tablets and benzodiazepines or other CNS depressants for use in patients for whom alternative treatment options are inadequate. Limit dosages and durations to the minimum required. Follow patients for signs and symptoms of respiratory depression and sedation. [FDA]",
    adult: [{ ind: "Pain needing an opioid", text: "1–2 tablets every 3–4 h; max 12/day." }],
    child: [{ ind: "< 12 years", text: "Not established." }] }
});

FDB_M("bacitracin-polymyxin-eye", {
  inn: "Bacitracin zinc + polymyxin B (ophthalmic ointment)", atc: "S01AA30", cls: "Ophthalmic antibacterial ointment", risk: "Standard",
  linked: ["bacitracin", "polymyxin-b", "trimethoprim-polymyxin-b-eye", "neomycin-polymyxin-bacitracin-eye"],
  forms: ["Eye ointment bacitracin 500 units + polymyxin B 10,000 units per g, 3.5 g [UNVERIFIED-KNOWLEDGE]."],
  moa: "Gram-positive cell-wall plus Gram-negative membrane activity [UNVERIFIED-KNOWLEDGE].",
  pk: ["Topical [FDA]."],
  ind: { adult: ["Superficial conjunctival and corneal infections due to susceptible organisms [FDA]."], paed: ["Used in children [UNVERIFIED-KNOWLEDGE]."] },
  adult: [["Eye infection", "Apply every 3–4 h for 7–10 days, by severity [FDA]."]],
  paed: { tiers: ["As adults [UNVERIFIED-KNOWLEDGE]."], transition: "Same.", calcNote: "Ointment; no calculator." },
  adj: { other: "Ophthalmic use only [FDA]." },
  tox: { human: "Not described [NEP].", animal: LD, manage: "Not applicable [NEP]." },
  contra: ["Hypersensitivity to any component [FDA]."],
  ae: { common: ["Blurred vision after application, irritation [UNVERIFIED-KNOWLEDGE]."], serious: ["Hypersensitivity [UNVERIFIED-KNOWLEDGE]"] },
  monitor: ["Response [UNVERIFIED-KNOWLEDGE]."],
  local: notBT(),
  calc: [],
  sources: [FDA("Bacitracin zinc and polymyxin B sulfate ophthalmic ointment (generic of POLYSPORIN ophthalmic)", "51f6eac3-205e-4beb-8522-6ba2c593f350", "2026-03-17"), NEML_SRC],
  dose: { tagline: "Bacitracin-polymyxin eye ointment — every 3–4 h for 7–10 days.",
    adult: [{ ind: "Superficial eye infection", text: "Every 3–4 h × 7–10 days." }],
    child: [{ ind: "Children", text: "As adults." }] }
});

/*NEXT*/
})();
