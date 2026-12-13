/* Clinical Disease Guide — Drug monograph database, batch CU-123 (13 Dec 2026): see FDB_M records below — current FDA labels (DailyMed set IDs).
   Sources: current FDA labels (DailyMed set IDs) — fixed-dose combination products; shown in the A–Z via fdbExtra.
   Same rules as js/fdb-a2.js. Uses FDB_M from js/fdb-a2.js (must load after it). */
(function () { // CU-123 scope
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

FDB_M("phenylephrine-ibuprofen", {
  inn: "Ibuprofen + phenylephrine (OTC)", atc: "M01AE51", cls: "NSAID + oral decongestant", risk: "Standard",
  linked: ["ibuprofen", "phenylephrine", "ibuprofen-pseudoephedrine", "ibuprofen-chlorphenamine-phenylephrine"],
  forms: ["Tablets ibuprofen 200 mg / phenylephrine 10 mg [FDA]."],
  moa: "COX inhibition plus α1-agonist decongestion (oral phenylephrine efficacy is debated) [UNVERIFIED-KNOWLEDGE].",
  pk: ["Every 4 h [FDA]."],
  ind: { adult: ["Cold/flu: headache, fever, sinus pressure, nasal congestion, aches [FDA]."], paed: ["≥ 12 years [FDA]."] },
  adult: [["Cold / sinus", "1 tablet every 4 h; max 6 in 24 h [FDA]."]],
  paed: { tiers: ["≥ 12 years: adult dose [FDA].", "< 12 years: do not use [FDA]."], transition: "Adult dose from 12 years.", calcNote: "Fixed tablet; no calculator." },
  adj: { renal: "Avoid in kidney disease [UNVERIFIED-KNOWLEDGE].", other: "FDA advisory committee (2023) found oral phenylephrine ineffective as a decongestant [UNVERIFIED-KNOWLEDGE]." },
  tox: { human: "GI upset, hypertension [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "Supportive [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Allergy to any pain reliever/fever reducer; right before or after heart surgery [UNVERIFIED-KNOWLEDGE].", "MAOI now or within 2 weeks [UNVERIFIED-KNOWLEDGE]."],
  ae: { common: ["Dyspepsia, nervousness [UNVERIFIED-KNOWLEDGE]."], serious: ["Stomach bleeding; heart attack/stroke risk (NSAID) [UNVERIFIED-KNOWLEDGE]"] },
  monitor: ["BP [UNVERIFIED-KNOWLEDGE]."],
  local: notBT(),
  calc: [],
  sources: [FDA("ADVIL SINUS CONGESTION AND PAIN (ibuprofen, phenylephrine) — Haleon (OTC)", "b1e29c19-fe03-4d2b-b966-0adf4eb4b4cf", "2025-07-22"), NEML_SRC],
  dose: { tagline: "Ibuprofen + phenylephrine (OTC) — 1 tablet every 4 h, max 6/day, from 12 years.",
    adult: [{ ind: "Cold / sinus symptoms", text: "1 tablet every 4 h; max 6/day." }],
    child: [{ ind: "≥ 12 years", text: "As adults." }] }
});

FDB_M("ibuprofen-diphenhydramine", {
  inn: "Ibuprofen + diphenhydramine (OTC night-time)", atc: "M01AE51", cls: "NSAID + sedating antihistamine (sleep aid)", risk: "Standard",
  linked: ["ibuprofen", "diphenhydramine", "naproxen-diphenhydramine", "paracetamol-diphenhydramine"],
  forms: ["Capsules/caplets ibuprofen 200 mg / diphenhydramine 25 mg [FDA]."],
  moa: "Analgesia plus H1-antihistamine sedation [UNVERIFIED-KNOWLEDGE].",
  pk: ["At bedtime [FDA]."],
  ind: { adult: ["Occasional sleeplessness with minor aches and pains [FDA]."], paed: ["≥ 12 years [FDA]."] },
  adult: [["Night-time pain with sleeplessness", "2 capsules at bedtime; max 2 in 24 h [FDA]."]],
  paed: { tiers: ["≥ 12 years: adult dose [FDA]."], transition: "Same.", calcNote: "Fixed dose; no calculator." },
  adj: { other: "Elderly: anticholinergic burden, falls [UNVERIFIED-KNOWLEDGE]." },
  tox: { human: "Anticholinergic toxicity, seizures, arrhythmia (diphenhydramine) [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "Supportive [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Allergy to pain relievers; right before or after heart surgery; children < 12 [UNVERIFIED-KNOWLEDGE].", "With other diphenhydramine products [UNVERIFIED-KNOWLEDGE]."],
  ae: { common: ["Next-day drowsiness, dry mouth [UNVERIFIED-KNOWLEDGE]."], serious: ["Stomach bleeding; CV risk (NSAID) [UNVERIFIED-KNOWLEDGE]", "Confusion in older adults [UNVERIFIED-KNOWLEDGE]"] },
  monitor: ["Use ≤ 2 weeks without advice [UNVERIFIED-KNOWLEDGE]."],
  local: notBT(),
  calc: [],
  sources: [FDA("ADVIL PM (ibuprofen and diphenhydramine HCl) capsules — Haleon (OTC)", "405afdb4-c157-1d88-f232-848063ba4714", "2026-07-29"), NEML_SRC],
  dose: { tagline: "Ibuprofen + diphenhydramine (OTC) — 2 at bedtime, max 2 per 24 h, from 12 years.",
    adult: [{ ind: "Pain with sleeplessness", text: "2 at bedtime." }],
    child: [{ ind: "≥ 12 years", text: "As adults." }] }
});

FDB_M("naproxen-diphenhydramine", {
  inn: "Naproxen sodium + diphenhydramine (OTC night-time)", atc: "M01AE52", cls: "NSAID + sedating antihistamine (sleep aid)", risk: "Standard",
  linked: ["naproxen", "diphenhydramine", "ibuprofen-diphenhydramine"],
  forms: ["Caplets naproxen sodium 220 mg / diphenhydramine 25 mg [FDA]."],
  moa: "Analgesia plus H1-antihistamine sedation [UNVERIFIED-KNOWLEDGE].",
  pk: ["At bedtime [FDA]."],
  ind: { adult: ["Occasional sleeplessness with minor aches and pains [FDA]."], paed: ["≥ 12 years [FDA]."] },
  adult: [["Night-time pain with sleeplessness", "2 caplets at bedtime with a full glass of water; max 2 in 24 h [FDA]."]],
  paed: { tiers: ["≥ 12 years: adult dose [FDA]."], transition: "Same.", calcNote: "Fixed dose; no calculator." },
  adj: { other: "Elderly: falls, confusion [UNVERIFIED-KNOWLEDGE]." },
  tox: { human: "Anticholinergic toxicity; NSAID toxicity [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "Supportive [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Allergy to pain relievers; right before or after heart surgery; children < 12 [UNVERIFIED-KNOWLEDGE].", "With other diphenhydramine products [UNVERIFIED-KNOWLEDGE]."],
  ae: { common: ["Drowsiness, dry mouth, dyspepsia [UNVERIFIED-KNOWLEDGE]."], serious: ["Stomach bleeding; CV risk (NSAID) [UNVERIFIED-KNOWLEDGE]"] },
  monitor: ["Short-term use [UNVERIFIED-KNOWLEDGE]."],
  local: notBT(),
  calc: [],
  sources: [FDA("ALEVE PM (naproxen sodium and diphenhydramine HCl) caplets — Bayer (OTC)", "82891458-ab0d-459a-8602-dcebd22c3010", "2025-12-04"), NEML_SRC],
  dose: { tagline: "Naproxen + diphenhydramine (OTC) — 2 caplets at bedtime, max 2 per 24 h, from 12 years.",
    adult: [{ ind: "Pain with sleeplessness", text: "2 caplets at bedtime." }],
    child: [{ ind: "≥ 12 years", text: "As adults." }] }
});

FDB_M("paracetamol-diphenhydramine", {
  inn: "Paracetamol (acetaminophen) + diphenhydramine (OTC night-time)", atc: "N02BE51", cls: "Analgesic + sedating antihistamine (sleep aid)", risk: "Standard",
  linked: ["paracetamol", "diphenhydramine", "ibuprofen-diphenhydramine"],
  forms: ["Caplets paracetamol 500 mg / diphenhydramine 25 mg [FDA]."],
  moa: "Analgesia plus H1-antihistamine sedation [UNVERIFIED-KNOWLEDGE].",
  pk: ["At bedtime [FDA]."],
  ind: { adult: ["Occasional headaches and minor aches with sleeplessness [FDA]."], paed: ["≥ 12 years [FDA]."] },
  adult: [["Night-time pain with sleeplessness", "2 caplets at bedtime; max 2 of this product in 24 h [FDA]."], ["Paracetamol limit", "Count all paracetamol sources [FDA]."]],
  paed: { tiers: ["≥ 12 years: adult dose [FDA].", "< 12 years: do not use [FDA]."], transition: "Same.", calcNote: "Fixed dose; no calculator." },
  adj: { hepatic: "Liver disease or heavy alcohol use: ask a doctor [UNVERIFIED-KNOWLEDGE]." },
  tox: { human: "Paracetamol hepatotoxicity; anticholinergic toxicity [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "Acetylcysteine by level; supportive [UNVERIFIED-KNOWLEDGE]." },
  contra: ["With other paracetamol- or diphenhydramine-containing products [UNVERIFIED-KNOWLEDGE].", "Children < 12 years [FDA]."],
  ae: { common: ["Drowsiness, dry mouth [UNVERIFIED-KNOWLEDGE]."], serious: ["Severe liver damage (overdose, alcohol) [UNVERIFIED-KNOWLEDGE]", "Serious skin reactions (paracetamol) [UNVERIFIED-KNOWLEDGE]"] },
  monitor: ["Total daily paracetamol [UNVERIFIED-KNOWLEDGE]."],
  local: notBT(),
  calc: [],
  sources: [FDA("Acetaminophen 500 mg / diphenhydramine HCl 25 mg caplets (TYLENOL PM type, OTC monograph M013)", "a40ea0e3-d666-4605-b5e0-beeaf8f586f2", "2026-12-02"), NEML_SRC],
  dose: { tagline: "Paracetamol + diphenhydramine (OTC) — 2 caplets at bedtime, max 2 per 24 h, from 12 years.",
    adult: [{ ind: "Pain with sleeplessness", text: "2 caplets at bedtime." }],
    child: [{ ind: "≥ 12 years", text: "As adults." }] }
});

FDB_M("ibuprofen-paracetamol", {
  inn: "Ibuprofen + paracetamol (acetaminophen) (oral, OTC)", atc: "M01AE51", cls: "NSAID + non-opioid analgesic", risk: "Standard",
  linked: ["ibuprofen", "paracetamol", "paracetamol-ibuprofen-iv"],
  forms: ["Caplets ibuprofen 125 mg / paracetamol 250 mg [FDA]."],
  moa: "Peripheral COX inhibition plus central paracetamol analgesia [UNVERIFIED-KNOWLEDGE].",
  pk: ["Every 8 h [FDA]."],
  ind: { adult: ["Minor aches and pains: headache, toothache, backache, period pain, muscle aches, arthritis [FDA]."], paed: ["≥ 12 years [FDA]."] },
  adult: [["Pain", "2 caplets every 8 h while symptoms persist; max 6 in 24 h [FDA]."]],
  paed: { tiers: ["≥ 12 years: adult dose [FDA].", "< 12 years: ask a doctor [FDA]."], transition: "Same.", calcNote: "Fixed dose; no calculator." },
  adj: { renal: "Avoid in kidney disease (NSAID) [UNVERIFIED-KNOWLEDGE].", hepatic: "Liver disease: ask a doctor [UNVERIFIED-KNOWLEDGE]." },
  tox: { human: "Paracetamol hepatotoxicity; NSAID GI/renal toxicity [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "Acetylcysteine by level [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Allergy to pain relievers; right before or after heart surgery [UNVERIFIED-KNOWLEDGE].", "With other paracetamol- or NSAID-containing products [UNVERIFIED-KNOWLEDGE]."],
  ae: { common: ["Dyspepsia, nausea [UNVERIFIED-KNOWLEDGE]."], serious: ["Stomach bleeding; liver damage; CV risk [UNVERIFIED-KNOWLEDGE]"] },
  monitor: ["Total paracetamol and NSAID intake [UNVERIFIED-KNOWLEDGE]."],
  local: notBT(),
  calc: [],
  sources: [FDA("ADVIL DUAL ACTION WITH ACETAMINOPHEN (ibuprofen 125 mg / acetaminophen 250 mg) — OTC", "55cd65fc-91bf-4979-e063-6294a90ab9b7", "2026-07-04"), NEML_SRC],
  dose: { tagline: "Ibuprofen 125 mg + paracetamol 250 mg (OTC) — 2 caplets every 8 h, max 6/day, from 12 years.",
    adult: [{ ind: "Minor aches and pains", text: "2 caplets every 8 h; max 6/day." }],
    child: [{ ind: "≥ 12 years", text: "As adults." }] }
});

/*NEXT*/
})();
