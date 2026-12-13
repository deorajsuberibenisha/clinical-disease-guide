/* Clinical Disease Guide — Drug monograph database, batch CU-105 (13 Dec 2026): see FDB_M records below — current FDA labels (DailyMed set IDs).
   Sources: current FDA labels (DailyMed set IDs) — fixed-dose combination products; shown in the A–Z via fdbExtra.
   Same rules as js/fdb-a2.js. Uses FDB_M from js/fdb-a2.js (must load after it). */
(function () { // CU-105 scope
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

FDB_M("butalbital-paracetamol-caffeine", {
  inn: "Butalbital + paracetamol (acetaminophen) + caffeine", atc: "N02BE51", cls: "Barbiturate + analgesic + caffeine (fixed-dose combination)", risk: "Standard",
  linked: ["paracetamol", "caffeine"],
  forms: ["Tablets/capsules 50 mg butalbital / 325 mg paracetamol / 40 mg caffeine [FDA]."],
  moa: "Barbiturate muscle relaxation/sedation plus analgesia and caffeine [UNVERIFIED-KNOWLEDGE].",
  pk: ["Every 4 h as needed [FDA]."],
  ind: { adult: ["Tension (muscle-contraction) headache symptom complex [FDA]."], paed: ["Not established < 12 years [UNVERIFIED-KNOWLEDGE]."] },
  adult: [["Tension headache", "1–2 tablets every 4 h as needed; max 6 tablets/day [FDA]."], ["Duration", "Avoid extended or repeated use (dependence) [FDA]."]],
  paed: { tiers: ["Not established [UNVERIFIED-KNOWLEDGE]."], transition: "Adults.", calcNote: "Tablets; no calculator." },
  adj: { hepatic: "Paracetamol hepatotoxicity — caution [FDA]." },
  tox: { human: "Barbiturate CNS/respiratory depression; paracetamol hepatotoxicity [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "Supportive; acetylcysteine by paracetamol level [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Hypersensitivity or intolerance to any component [FDA].", "Porphyria [FDA]."],
  ae: { common: ["Drowsiness, light-headedness, dizziness, sedation, dyspnoea, nausea, vomiting, abdominal pain, intoxicated feeling [FDA]."], serious: ["Acute liver failure (paracetamol > 4 g/day) [FDA]", "Dependence; medication-overuse headache [UNVERIFIED-KNOWLEDGE]"] },
  monitor: ["Frequency of use; total paracetamol [UNVERIFIED-KNOWLEDGE]."],
  local: notBT(),
  calc: [],
  sources: [FDA("Butalbital, acetaminophen and caffeine tablets 50/325/40 mg (generic of FIORICET)", "0ca49c3c-f2cb-40e3-a7d5-5f48eca59016", "2026-03-06"), NEML_SRC],
  dose: { tagline: "Butalbital/paracetamol/caffeine for tension headache — 1–2 tablets every 4 h PRN, max 6/day; habit-forming.",
    boxedTitle: "Hepatotoxicity", boxed: "Hepatotoxicity Acetaminophen has been associated with cases of acute liver failure, at times resulting in liver transplant and death. Most of the cases of liver injury are associated with the use of acetaminophen at doses that exceed 4000 milligrams per day, and often involve more than one acetaminophen containing product. [FDA]",
    adult: [{ ind: "Tension headache", text: "1–2 tablets every 4 h PRN; max 6/day." }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("bupivacaine-meloxicam", {
  inn: "Bupivacaine + meloxicam (extended-release, instillation)", atc: "N01BB51", cls: "Amide local anaesthetic + NSAID (surgical-site instillation)", risk: "Standard",
  linked: ["bupivacaine", "meloxicam"],
  forms: ["Extended-release solution 29.25 mg/mL bupivacaine + 0.88 mg/mL meloxicam: kits of 60/1.8, 200/6, 300/9, 400/12 mg [FDA]."],
  moa: "Local sodium-channel blockade with local NSAID reducing acidic inflammation that limits anaesthetic penetration [UNVERIFIED-KNOWLEDGE].",
  pk: ["Single-dose analgesia up to 72 h [FDA]."],
  ind: { adult: ["Postsurgical analgesia up to 72 h after soft-tissue and certain orthopaedic procedures (foot/ankle, joint arthroplasty without direct cartilage exposure) [FDA]."], paed: ["Not established [UNVERIFIED-KNOWLEDGE]."] },
  adult: [["Instillation", "Single dose up to 400 mg/12 mg (14 mL) applied without a needle into the surgical site before suturing; dose per procedure per label table [FDA]."], ["Other local anaesthetics", "Avoid for 96 h after [FDA]."]],
  paed: { tiers: ["Not established [UNVERIFIED-KNOWLEDGE]."], transition: "Adults.", calcNote: "Procedure-based dose; no calculator." },
  adj: { renal: "Not recommended in renal impairment [FDA].", preg: "Avoid NSAID late in pregnancy [UNVERIFIED-KNOWLEDGE]." },
  tox: { human: "Local anaesthetic systemic toxicity (seizures, arrhythmia) [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "Airway, seizure control, lipid emulsion [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Hypersensitivity to amide local anaesthetics, NSAIDs or components [FDA].", "Aspirin/NSAID-induced asthma or urticaria [FDA].", "CABG surgery [FDA]."],
  ae: { common: ["Vomiting (soft tissue); constipation, headache (orthopaedic) (≥ 5%) [FDA]."], serious: ["CV thrombotic and GI events (NSAID) [FDA]", "Local anaesthetic systemic toxicity; chondrolysis if in joints [UNVERIFIED-KNOWLEDGE]"] },
  monitor: ["Neurological and CV signs after instillation [UNVERIFIED-KNOWLEDGE]."],
  local: notBT(),
  calc: [],
  sources: [FDA("ZYNRELEF (bupivacaine and meloxicam) ER solution — Heron", "dab484a7-9353-43ba-9e74-7fab910c712b", "2026-04-20"), NEML_SRC],
  dose: { tagline: "Surgical-site instillation of bupivacaine + meloxicam — single dose up to 400/12 mg; no other local anaesthetic for 96 h.",
    boxedTitle: "Risk of serious cardiovascular and gastrointestinal events", boxed: "Nonsteroidal anti-inflammatory drugs (NSAIDs) cause an increased risk of serious cardiovascular thrombotic events, including myocardial infarction and stroke, which can be fatal. This risk may occur early in treatment and may increase with duration of use ZYNRELEF is contraindicated in the setting of coronary artery bypass graft (CABG) surgery NSAIDs cause an increased risk of serious gastrointestinal (GI) adverse events including bleeding, ulceration, and perforation of the stomach or intestines, which can be fatal. These events can occur at any time during use and without warning symptoms. Elderly patients and patients with a prior history of peptic ulcer disease and/or GI bleeding are at greater risk for serious GI events Cardiovascular Thrombotic Events Nonsteroidal anti-inflammatory drugs (NSAIDs) cause an increased risk of serious cardiovascular thrombotic events, including myocardial infarction and stroke, which can be fatal. This risk may occur early in treatment and may increase with duration of use. ZYNRELEF is contraindicated in the setting of coronary artery bypass graft (CABG) surgery. Gastrointestinal Bleeding, Ulceration, and Perforation NSAIDs cause an increased risk of serious gastrointestinal (GI) adverse events including bleeding, ulceration, and perforation of the stomach or intestines, which can be fatal. These events can occur at any time during use and without warning symptoms. Elderly patients and patients with a prior history of peptic ulcer disease and/or GI bleeding are at greater risk for serious GI events. [FDA]",
    adult: [{ ind: "Postsurgical analgesia", text: "Single instillation up to 400/12 mg." }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("paracetamol-ibuprofen-iv", {
  inn: "Paracetamol (acetaminophen) + ibuprofen (intravenous)", atc: "M01AE51", cls: "Non-opioid analgesic + NSAID (IV fixed-dose combination)", risk: "Standard",
  linked: ["paracetamol", "ibuprofen"],
  forms: ["IV solution 1,000 mg paracetamol + 300 mg ibuprofen in 100 mL (10 mg/mL + 3 mg/mL) [FDA]."],
  moa: "Central analgesia (paracetamol) plus COX inhibition (ibuprofen) [FDA].",
  pk: ["15-minute infusion every 6 h as needed [FDA]."],
  ind: { adult: ["Adults needing IV route: mild–moderate pain, or moderate–severe pain as adjunct to opioids; ≤ 5 days [FDA]."], paed: ["Not established [UNVERIFIED-KNOWLEDGE]."] },
  adult: [["≥ 50 kg", "1 vial (1,000/300 mg) IV over 15 min every 6 h as needed [FDA]."], ["< 50 kg", "Paracetamol 15 mg/kg + ibuprofen 4.5 mg/kg every 6 h; max single 750/225 mg; max daily 3,000/900 mg [FDA]."]],
  paed: { tiers: ["Not established [UNVERIFIED-KNOWLEDGE]."], transition: "Adults.", calcNote: "Calculator gives the paracetamol component; ibuprofen = 0.3 × paracetamol mg." },
  adj: { renal: "Avoid in severe renal impairment or volume depletion [UNVERIFIED-KNOWLEDGE].", hepatic: "Not recommended in hepatic impairment [FDA]." },
  tox: { human: "Paracetamol hepatotoxicity; NSAID renal/GI toxicity [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "Acetylcysteine by level; supportive [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Hypersensitivity to paracetamol, ibuprofen or NSAIDs [FDA].", "Aspirin/NSAID-induced asthma or urticaria [FDA].", "CABG setting; severe hepatic impairment [UNVERIFIED-KNOWLEDGE]."],
  ae: { common: ["Infusion-site pain, nausea, constipation, dizziness, extravasation, vomiting, headache, somnolence (≥ 3%) [FDA]."], serious: ["Hepatotoxicity; dosing errors [FDA]", "CV thrombotic and GI events [FDA]"] },
  monitor: ["Total daily paracetamol from all sources; renal function [FDA]."],
  local: notBT(),
  calc: [
    { drug: "paracetamol-ibuprofen-iv", indication_id: "w50", label: "IV analgesia, adult ≥ 50 kg — 1 vial (paracetamol 1,000 mg / ibuprofen 300 mg) every 6 h", route: "IV", population: pop(216, null, 50, null),
      basis: "fixed", dose: { value: 1000, unit: "mg", per: "dose" }, interval_h: 6, divided_doses: 4, caps: { max_single: 1000, max_daily: 4000, unit: "mg" }, weight_basis: "actual",
      formulations: [{ form: "IV vial", strength: 10, unit: "mg/mL" }], rounding: "Whole vial (100 mL)", flags: ["Dose shown = paracetamol; ibuprofen 300 mg per vial", "Max 4 vials/day", "15-min infusion"], sources: ["FDA"] },
    { drug: "paracetamol-ibuprofen-iv", indication_id: "u50", label: "IV analgesia, adult < 50 kg — paracetamol 15 mg/kg (+ ibuprofen 4.5 mg/kg) every 6 h", route: "IV", population: pop(216, null, null, 49.999),
      basis: "mg_per_kg", dose: { value: 15, unit: "mg", per: "dose" }, interval_h: 6, divided_doses: 4, caps: { max_single: 750, max_daily: 3000, unit: "mg" }, weight_basis: "actual",
      formulations: [{ form: "IV vial", strength: 10, unit: "mg/mL" }], rounding: "Nearest 1 mL", flags: ["Dose shown = paracetamol; ibuprofen = 0.3 × that", "Discard rest of vial"], sources: ["FDA"] }
  ],
  sources: [FDA("COMBOGESIC IV (acetaminophen and ibuprofen) injection — Hikma", "be408a5a-48e4-43c0-9cb1-bbf830b54f5b", "2024-11-25"), NEML_SRC],
  dose: { tagline: "IV paracetamol 1 g + ibuprofen 300 mg every 6 h (≥ 50 kg); 15 + 4.5 mg/kg if < 50 kg; ≤ 5 days.",
    boxedTitle: "Hepatotoxicity, cardiovascular and gastrointestinal risk; risk of medication errors", boxed: "Take care when prescribing, preparing, and administering COMBOGESIC IV to avoid dosing errors which could result in accidental overdose and death. HEPATOTOXICITY: COMBOGESIC IV contains acetaminophen. Acetaminophen has been associated with cases of acute liver failure, at times resulting in liver transplant and death. Most of the cases of liver injury are associated with doses of acetaminophen that exceed 4,000 mg per day, and often involve more than one acetaminophen-containing product. CARDIOVASCULAR RISK: COMBOGESIC IV contains ibuprofen, a nonsteroidal anti-inflammatory drug (NSAID). NSAIDs cause an increased risk of serious cardiovascular thrombotic events, including myocardial infarction and stroke, which can be fatal. This risk may occur early in treatment and may increase with duration of use. COMBOGESIC IV is contraindicated for treatment of peri-operative pain in the setting of coronary artery bypass graft (CABG) surgery. GASTROINTESTINAL RISK: NSAIDs cause an increased risk of serious gastrointestinal adverse events including bleeding, ulceration, and perforation of the stomach or intestines, which can be fatal. These events can occur at any time during use and without warning symptoms. Elderly patients are at greater risk for serious gastrointestinal events. [FDA]",
    adult: [{ ind: "Pain (IV needed), ≥ 50 kg", text: "1 vial every 6 h PRN.", calc: ["w50"] }, { ind: "Pain (IV needed), < 50 kg", text: "15 mg/kg paracetamol (+4.5 mg/kg ibuprofen) every 6 h.", calc: ["u50"] }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("drospirenone-ethinylestradiol", {
  inn: "Drospirenone + ethinylestradiol", atc: "G03AA12", cls: "Combined oral contraceptive (spironolactone-derived progestin)", risk: "Standard",
  linked: ["drospirenone", "ethinylestradiol", "levomefolate-drospirenone-ethinylestradiol", "drospirenone-estetrol"],
  forms: ["Tablets: 24 × drospirenone 3 mg / EE 0.02 mg + 4 inert (Yaz); 21/7 regimen with EE 0.03 mg (Yasmin) also marketed [FDA]."],
  moa: "Suppresses ovulation; drospirenone has antimineralocorticoid and antiandrogenic activity [FDA].",
  pk: ["One tablet daily at the same time [FDA]."],
  ind: { adult: ["Contraception [FDA].", "PMDD in women choosing an oral contraceptive [FDA].", "Moderate acne (from 14 years) in women wanting an oral contraceptive [FDA]."], paed: ["After menarche (acne from 14 years) [FDA]."] },
  adult: [["Contraception", "1 tablet daily in pack order; start day 1 of the period or first Sunday after [FDA]."], ["Missed pill", "Take as soon as remembered; follow label rules for back-up contraception [FDA]."]],
  paed: { tiers: ["Post-menarche: as adults [UNVERIFIED-KNOWLEDGE]."], transition: "Same.", calcNote: "One tablet daily; no calculator." },
  adj: { renal: "Contraindicated in renal impairment (hyperkalaemia) [FDA].", hepatic: "Contraindicated in liver disease or tumours [FDA]." },
  tox: { human: "Nausea, withdrawal bleeding [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "Supportive [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Renal impairment; adrenal insufficiency [FDA].", "High risk of arterial/venous thrombosis (smoker > 35, VTE, cerebrovascular or coronary disease, migraine with aura, etc.) [FDA].", "Breast or other oestrogen/progestin-sensitive cancer; liver tumours or disease; undiagnosed uterine bleeding; pregnancy [FDA].", "Hepatitis C regimens with ombitasvir/paritaprevir/ritonavir [UNVERIFIED-KNOWLEDGE]."],
  ae: { common: ["Headache/migraine, menstrual irregularity, nausea/vomiting, breast tenderness, mood change [FDA]."], serious: ["VTE (higher than some progestins); arterial thrombosis [FDA]", "Hyperkalaemia; hypertension; gallbladder disease; liver tumours [FDA]"] },
  monitor: ["BP; potassium if on potassium-raising drugs [FDA]."],
  local: notBT(),
  calc: [],
  sources: [FDA("YAZ (drospirenone and ethinyl estradiol) tablets — Bayer", "065f33e4-b587-4e66-b896-ca9ab7b7c876", "2025-05-29"), NEML_SRC],
  dose: { tagline: "Combined pill (drospirenone 3 mg + EE 20 mcg, 24/4) — 1 tablet daily; also PMDD and acne; no smoking over 35.",
    boxedTitle: "Cigarette smoking and serious cardiovascular events", boxed: "Cigarette smoking increases the risk of serious cardiovascular events from combination oral contraceptives (COC) use. This risk increases with age, particularly in women over 35 years of age, and with the number of cigarettes smoked. For this reason, COCs should not be used by women who are over 35 years of age and smoke. [FDA]",
    adult: [{ ind: "Contraception / PMDD / acne", text: "1 tablet daily in pack order." }],
    child: [{ ind: "Post-menarche", text: "As adults." }] }
});

FDB_M("norethisterone-ethinylestradiol", {
  inn: "Norethisterone (norethindrone) acetate + ethinylestradiol", atc: "G03AA05", cls: "Combined oral contraceptive", risk: "Standard",
  linked: ["norethisterone", "ethinylestradiol", "norethisterone-ethinylestradiol-iron"],
  forms: ["Tablets norethisterone acetate 1 mg / EE 20 mcg (21-day); 1.5 mg / 30 mcg also marketed [FDA]."],
  moa: "Suppresses ovulation [FDA].",
  pk: ["One tablet daily for 21 days, then 7 tablet-free days [UNVERIFIED-KNOWLEDGE]."],
  ind: { adult: ["Prevention of pregnancy [FDA]."], paed: ["After menarche [UNVERIFIED-KNOWLEDGE]."] },
  adult: [["Contraception", "1 tablet daily for 21 days, 7 days off; Sunday-start or day-1 start [FDA]."]],
  paed: { tiers: ["Post-menarche: as adults [UNVERIFIED-KNOWLEDGE]."], transition: "Same.", calcNote: "One tablet daily; no calculator." },
  adj: { hepatic: "Contraindicated in liver disease or tumours [FDA]." },
  tox: { human: "Nausea, withdrawal bleeding [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "Supportive [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Thrombophlebitis/thromboembolic disorders, current or past [FDA].", "Cerebrovascular or coronary artery disease [FDA].", "Breast cancer; endometrial or other oestrogen-dependent cancer; liver tumours; undiagnosed genital bleeding; pregnancy [FDA].", "Smoker over 35 [UNVERIFIED-KNOWLEDGE]."],
  ae: { common: ["Nausea, breakthrough bleeding, breast tenderness, headache [UNVERIFIED-KNOWLEDGE]."], serious: ["Thrombophlebitis, arterial thromboembolism, PE, MI, stroke [FDA]", "Hypertension, gallbladder disease, hepatic adenoma [FDA]"] },
  monitor: ["BP [UNVERIFIED-KNOWLEDGE]."],
  local: notBT(),
  calc: [],
  sources: [FDA("Norethindrone acetate and ethinyl estradiol tablets 1 mg/20 mcg (generic of LOESTRIN 1/20)", "38924c83-53aa-4279-8f0e-1a5d8f5fd8ad", "2026-03-26"), NEML_SRC],
  dose: { tagline: "Combined pill (norethisterone acetate 1 mg + EE 20 mcg) — 1 tablet daily for 21 days, 7 days off.",
    boxedTitle: "Cigarette smoking and serious cardiovascular events", boxed: "Cigarette smoking increases the risk of serious cardiovascular events from combination oral contraceptive (COC) use. This risk increases with age, particularly in women over 35 years of age, and with the number of cigarettes smoked. For this reason, COCs, including norethindrone acetate and ethinyl estradiol tablets, are contraindicated in women who are over 35 years of age and smoke. [FDA]",
    adult: [{ ind: "Contraception", text: "1 tablet daily × 21, then 7 days off." }],
    child: [{ ind: "Post-menarche", text: "As adults." }] }
});

/*NEXT*/
})();
