/* Clinical Disease Guide — Drug monograph database, batch CU-121 (13 Dec 2026): see FDB_M records below — current FDA labels (DailyMed set IDs).
   Sources: current FDA labels (DailyMed set IDs) — fixed-dose combination products; shown in the A–Z via fdbExtra.
   Same rules as js/fdb-a2.js. Uses FDB_M from js/fdb-a2.js (must load after it). */
(function () { // CU-121 scope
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

FDB_M("dihydrocodeine-paracetamol-caffeine", {
  inn: "Dihydrocodeine + paracetamol (acetaminophen) + caffeine", atc: "N02AJ", cls: "Opioid + non-opioid analgesic + caffeine", risk: OPI,
  linked: ["dihydrocodeine", "paracetamol", "caffeine", "codeine-paracetamol"],
  forms: ["Capsules paracetamol 320.5 mg / caffeine 30 mg / dihydrocodeine bitartrate 16 mg [FDA]."],
  moa: "Opioid (partly via CYP2D6) plus paracetamol [UNVERIFIED-KNOWLEDGE].",
  pk: ["Every 4 h [FDA]."],
  ind: { adult: ["Moderate to moderately severe pain [FDA]."], paed: ["Not established; contraindicated after tonsillectomy/adenoidectomy [FDA]."] },
  adult: [["Pain", "2 capsules every 4 h as needed; max 2 per 4 h and 10 capsules (5 doses) per 24 h [FDA]."]],
  paed: { tiers: ["Not established [FDA]."], transition: "Adults.", calcNote: "Capsules; no calculator." },
  adj: { hepatic: "Paracetamol hepatotoxicity [UNVERIFIED-KNOWLEDGE]." },
  tox: { human: "Respiratory depression; hepatotoxicity [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "Naloxone; acetylcysteine [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Post-tonsillectomy/adenoidectomy pain in children [FDA].", "Hypersensitivity to dihydrocodeine, codeine, paracetamol or caffeine; situations where opioids are contraindicated [FDA]."],
  ae: { common: ["Light-headedness, dizziness, drowsiness, nausea, vomiting, constipation [UNVERIFIED-KNOWLEDGE]."], serious: ["Respiratory depression; dependence [UNVERIFIED-KNOWLEDGE]", "Hepatotoxicity [UNVERIFIED-KNOWLEDGE]"] },
  monitor: ["Sedation, breathing; total paracetamol [UNVERIFIED-KNOWLEDGE]."],
  local: notBT(),
  calc: [],
  sources: [FDA("TREZIX (acetaminophen, caffeine, dihydrocodeine bitartrate) capsules", "45c3c2a1-6a89-471e-b6d4-5a4cd73b987a", "2022-05-02"), ISMP_SRC, NEML_SRC],
  dose: { tagline: "Dihydrocodeine/paracetamol/caffeine — 2 capsules every 4 h PRN, max 10/day.",
    boxedTitle: "Death related to ultra-rapid metabolism of codeine to morphine", boxed: "Respiratory depression and death have occurred in children who received codeine following tonsillectomy and/or adenoidectomy and had evidence of being ultra-rapid metabolizers of codeine due to a CYP2D6 polymorphism. Hepatotoxicity Acetaminophen has been associated with cases of acute liver failure, at times resulting in liver transplant and death. Most of the cases of liver injury are associated with the use of acetaminophen at doses that exceed 4000 milligrams per day, and often involve more than one acetaminophen containing product. [FDA]",
    adult: [{ ind: "Moderate pain", text: "2 capsules every 4 h PRN; max 10/day." }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("promethazine-dextromethorphan", {
  inn: "Promethazine + dextromethorphan (oral solution)", atc: "R05DA20", cls: "Phenothiazine antihistamine + non-opioid antitussive", risk: "Standard",
  linked: ["promethazine", "dextromethorphan", "promethazine-codeine"],
  forms: ["Oral solution promethazine 6.25 mg + dextromethorphan 15 mg per 5 mL (alcohol 7%) [FDA]."],
  moa: "H1 blockade/sedation plus central cough suppression [UNVERIFIED-KNOWLEDGE].",
  pk: ["Every 4–6 h [FDA]."],
  ind: { adult: ["Temporary relief of cough and upper respiratory symptoms from allergy or the common cold [FDA]."], paed: ["From 2 years (contraindicated < 2) [FDA]."] },
  adult: [["Cough", "5 mL every 4–6 h; max 30 mL in 24 h [FDA]."]],
  paed: { tiers: ["6 to < 12 years: 2.5–5 mL every 4–6 h; max 20 mL/day [FDA].", "2 to < 6 years: 1.25–2.5 mL every 4–6 h; max 10 mL/day [FDA].", "< 2 years: contraindicated (fatal respiratory depression) [FDA]."], transition: "Adult dose from 12 years.", calcNote: "Age-band volumes; no calculator." },
  adj: { other: "Avoid with MAOIs (dextromethorphan) and CNS depressants [FDA]." },
  tox: { human: "Sedation, agitation, serotonin toxicity, respiratory depression in young children [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "Supportive; naloxone may help dextromethorphan toxicity [UNVERIFIED-KNOWLEDGE]." },
  contra: ["MAO inhibitors [FDA].", "Comatose states; hypersensitivity or idiosyncrasy to phenothiazines [FDA].", "Children < 2 years [FDA].", "Lower respiratory tract symptoms incl. asthma (antihistamines) [UNVERIFIED-KNOWLEDGE]."],
  ae: { common: ["Drowsiness, dizziness, dry mouth, blurred vision [UNVERIFIED-KNOWLEDGE]."], serious: ["Fatal respiratory depression in children < 2 [FDA]", "Severe tissue injury if injected (promethazine) — oral only [UNVERIFIED-KNOWLEDGE]", "NMS; seizures [UNVERIFIED-KNOWLEDGE]"] },
  monitor: ["Sedation, breathing in children [FDA]."],
  local: notBT(),
  calc: [],
  sources: [FDA("Promethazine HCl and dextromethorphan HBr oral solution 6.25/15 mg per 5 mL", "3983d6d3-8bf4-4a88-962f-9bf72fd6e685", "2026-07-10"), NEML_SRC],
  dose: { tagline: "Promethazine-DM cough syrup — adults 5 mL every 4–6 h (max 30 mL/day); age-band doses from 2 years; never < 2.",
    boxedTitle: "Not for children under 2 years — fatal respiratory depression", boxed: "PROMETHAZINE HYDROCHLORIDE SHOULD NOT BE USED IN PEDIATRIC PATIENTS LESS THAN 2 YEARS OF AGE BECAUSE OF THE POTENTIAL FOR FATAL RESPIRATORY DEPRESSION. POSTMARKETING CASES OF RESPIRATORY DEPRESSION, INCLUDING FATALITIES, HAVE BEEN REPORTED WITH USE OF PROMETHAZINE HYDROCHLORIDE IN PEDIATRIC PATIENTS LESS THAN 2 YEARS OF AGE. A WIDE RANGE OF WEIGHT-BASED DOSES OF PROMETHAZINE HYDROCHLORIDE HAVE RESULTED IN RESPIRATORY DEPRESSION IN THESE PATIENTS. CAUTION SHOULD BE EXERCISED WHEN ADMINISTERING PROMETHAZINE HYDROCHLORIDE TO PEDIATRIC PATIENTS 2 YEARS OF AGE AND OLDER. IT IS RECOMMENDED THAT THE LOWEST EFFECTIVE DOSE OF PROMETHAZINE HYDROCHLORIDE BE USED IN PEDIATRIC PATIENTS 2 YEARS OF AGE AND OLDER AND CONCOMITANT ADMINISTRATION OF OTHER DRUGS WITH RESPIRATORY DEPRESSANT EFFECTS BE AVOIDED. [FDA]",
    adult: [{ ind: "Cough (cold/allergy)", text: "5 mL every 4–6 h; max 30 mL/day." }],
    child: [{ ind: "2–12 years", text: "1.25–5 mL every 4–6 h by age; < 2 contraindicated." }] }
});

FDB_M("neomycin-polymyxin-gramicidin-eye", {
  inn: "Neomycin + polymyxin B + gramicidin (ophthalmic solution)", atc: "S01AA30", cls: "Ophthalmic triple antibiotic drops", risk: "Standard",
  linked: ["neomycin", "polymyxin-b", "gramicidin", "neomycin-polymyxin-bacitracin-eye", "trimethoprim-polymyxin-b-eye"],
  forms: ["Eye drops: neomycin 1.75 mg, polymyxin B 10,000 units, gramicidin 0.025 mg per mL, 10 mL [UNVERIFIED-KNOWLEDGE]."],
  moa: "Three antibacterials with complementary spectra [UNVERIFIED-KNOWLEDGE].",
  pk: ["Topical [FDA]."],
  ind: { adult: ["Superficial external eye infections: conjunctivitis, keratitis, keratoconjunctivitis, blepharitis, blepharoconjunctivitis [FDA]."], paed: ["Not established [FDA]."] },
  adult: [["Eye infection", "1–2 drops every 4 h for 7–10 days; severe infections up to 2 drops every hour [FDA]."]],
  paed: { tiers: ["Not established [FDA]."], transition: "Adults.", calcNote: "Drops; no calculator." },
  adj: { other: "Neomycin sensitisation possible [UNVERIFIED-KNOWLEDGE]." },
  tox: { human: "Not described [NEP].", animal: LD, manage: "Not applicable [NEP]." },
  contra: ["Hypersensitivity to any component [FDA]."],
  ae: { common: ["Local irritation, allergic sensitisation (itch, lid swelling) [UNVERIFIED-KNOWLEDGE]."], serious: ["Hypersensitivity; fungal overgrowth with prolonged use [UNVERIFIED-KNOWLEDGE]"] },
  monitor: ["Response; stop if sensitisation [UNVERIFIED-KNOWLEDGE]."],
  local: notBT(),
  calc: [],
  sources: [FDA("Neomycin and polymyxin B sulfates and gramicidin ophthalmic solution (generic of NEOSPORIN ophthalmic)", "9691178e-5323-40ce-a8b3-f79e88f02797", "2026-02-04"), NEML_SRC],
  dose: { tagline: "Triple-antibiotic eye drops — 1–2 drops every 4 h for 7–10 days (hourly in severe infection).",
    adult: [{ ind: "External eye infection", text: "1–2 drops every 4 h × 7–10 days." }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("paracetamol-aspirin-caffeine", {
  inn: "Paracetamol (acetaminophen) + aspirin + caffeine (OTC)", atc: "N02BE51", cls: "Non-opioid analgesic combination (migraine)", risk: "Standard",
  linked: ["paracetamol", "aspirin", "caffeine", "sumatriptan-naproxen"],
  forms: ["Caplets/tablets paracetamol 250 mg / aspirin 250 mg / caffeine 65 mg [FDA]."],
  moa: "Additive analgesia; caffeine enhances absorption and effect [UNVERIFIED-KNOWLEDGE].",
  pk: ["Single dose per 24 h [FDA]."],
  ind: { adult: ["Treats migraine (OTC) [FDA]."], paed: ["Under 18: ask a doctor [FDA]."] },
  adult: [["Migraine", "2 caplets with water; no more than 2 caplets in 24 h unless directed by a doctor [FDA]."]],
  paed: { tiers: ["< 18 years: ask a doctor (aspirin — Reye syndrome in children with viral illness) [FDA]."], transition: "Adults.", calcNote: "Fixed dose; no calculator." },
  adj: { hepatic: "Liver disease or ≥ 3 alcoholic drinks a day: ask a doctor [UNVERIFIED-KNOWLEDGE].", other: "Stomach bleeding warning (aspirin) [UNVERIFIED-KNOWLEDGE]." },
  tox: { human: "Paracetamol hepatotoxicity; salicylism [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "Acetylcysteine by level; salicylate management [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Allergic reaction to paracetamol, aspirin or other pain relievers [FDA].", "With any other paracetamol-containing product [FDA]."],
  ae: { common: ["Nervousness, insomnia (caffeine), dyspepsia [UNVERIFIED-KNOWLEDGE]."], serious: ["Severe liver damage (paracetamol) [UNVERIFIED-KNOWLEDGE]", "Stomach bleeding (aspirin) [UNVERIFIED-KNOWLEDGE]"] },
  monitor: ["Frequency of use (medication-overuse headache) [UNVERIFIED-KNOWLEDGE]."],
  local: notBT(),
  calc: [],
  sources: [FDA("EXCEDRIN MIGRAINE (acetaminophen, aspirin, caffeine) — OTC (NDA020802)", "3caa4adf-abe3-67c3-e063-6294a90a87a4", "2026-10-24"), NEML_SRC],
  dose: { tagline: "OTC migraine combination (paracetamol 250 + aspirin 250 + caffeine 65 mg) — 2 caplets once; max 2 in 24 h.",
    adult: [{ ind: "Migraine", text: "2 caplets; max 2/24 h." }],
    child: [{ ind: "< 18 years", text: "Ask a doctor." }] }
});

FDB_M("norgestrel-ethinylestradiol", {
  inn: "Norgestrel + ethinylestradiol", atc: "G03AA06", cls: "Combined oral contraceptive", risk: "Standard",
  linked: ["ethinylestradiol-levonorgestrel", "levonorgestrel", "ethinylestradiol"],
  forms: ["Tablets norgestrel 0.3 mg / EE 0.03 mg (21 active + 7 inert) [FDA]."],
  moa: "Suppresses ovulation [FDA].",
  pk: ["One tablet daily, ≤ 24 h apart [FDA]."],
  ind: { adult: ["Prevention of pregnancy [FDA]."], paed: ["After menarche [UNVERIFIED-KNOWLEDGE]."] },
  adult: [["Contraception", "1 active tablet daily for 21 days, then 1 inert tablet daily for 7 days [FDA]."]],
  paed: { tiers: ["Post-menarche: as adults [UNVERIFIED-KNOWLEDGE]."], transition: "Same.", calcNote: "One tablet daily; no calculator." },
  adj: { hepatic: "Contraindicated in liver disease or tumours [UNVERIFIED-KNOWLEDGE]." },
  tox: { human: "Nausea, withdrawal bleeding [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "Supportive [UNVERIFIED-KNOWLEDGE]." },
  contra: ["High risk of arterial or venous thrombosis (smoker > 35, VTE, coagulopathies, cerebrovascular or coronary disease) [FDA].", "Breast cancer; liver disease; undiagnosed bleeding; pregnancy [UNVERIFIED-KNOWLEDGE]."],
  ae: { common: ["Nausea, breakthrough bleeding, breast tenderness, headache [UNVERIFIED-KNOWLEDGE]."], serious: ["VTE/ATE [FDA]", "Hypertension; gallbladder disease [FDA]"] },
  monitor: ["BP [UNVERIFIED-KNOWLEDGE]."],
  local: notBT(),
  calc: [],
  sources: [FDA("TURQOZ (norgestrel and ethinyl estradiol tablets 0.3/0.03 mg)", "e7a05138-91a5-4c66-a915-614576e0805a", "2026-05-21"), NEML_SRC],
  dose: { tagline: "Combined pill (norgestrel 0.3 mg + EE 30 mcg) — 1 tablet daily (21 active + 7 inert).",
    boxedTitle: "Cigarette smoking and serious cardiovascular events", boxed: "Cigarette smoking increases the risk of serious cardiovascular events from combination oral contraceptive (COC) use. This risk increases with age, particularly in women over 35 years of age, and with the number of cigarettes smoked. For this reason, COCs are contraindicated in women who are over 35 years of age and smoke. [FDA]",
    adult: [{ ind: "Contraception", text: "1 tablet daily." }],
    child: [{ ind: "Post-menarche", text: "As adults." }] }
});

/*NEXT*/
})();
