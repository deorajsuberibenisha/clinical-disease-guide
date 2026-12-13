/* Clinical Disease Guide — Drug monograph database, batch CU-127 (13 Dec 2026): see FDB_M records below — current FDA labels (DailyMed set IDs).
   Sources: current FDA labels (DailyMed set IDs) — fixed-dose combination products; shown in the A–Z via fdbExtra.
   Same rules as js/fdb-a2.js. Uses FDB_M from js/fdb-a2.js (must load after it). */
(function () { // CU-127 scope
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

FDB_M("paracetamol-dextromethorphan-doxylamine", {
  inn: "Paracetamol (acetaminophen) + dextromethorphan + doxylamine (night-time liquid, OTC)", atc: "R05X", cls: "Analgesic + antitussive + sedating antihistamine (cold/flu night-time)", risk: "Standard",
  linked: ["paracetamol", "dextromethorphan", "doxylamine", "paracetamol-dextromethorphan-phenylephrine"],
  forms: ["Liquid per 30 mL: paracetamol 650 mg / dextromethorphan 30 mg / doxylamine 12.5 mg [FDA]."],
  moa: "Analgesia/antipyresis, cough suppression and H1 blockade with sedation [UNVERIFIED-KNOWLEDGE].",
  pk: ["Every 6 h [FDA]."],
  ind: { adult: ["Common cold/flu: cough, sore throat, headache, aches, fever, runny nose and sneezing [FDA]."], paed: ["≥ 12 years; 4–11 ask a doctor; < 4 do not use [FDA]."] },
  adult: [["Cold / flu (night)", "30 mL every 6 h with the dose cup; max 4 doses in 24 h [FDA]."]],
  paed: { tiers: ["≥ 12 years: adult dose [FDA].", "4 to < 12 years: ask a doctor [FDA].", "< 4 years: do not use [FDA]."], transition: "Adult dose from 12 years.", calcNote: "Fixed volume; no calculator." },
  adj: { hepatic: "Liver disease or ≥ 3 drinks/day: ask a doctor [UNVERIFIED-KNOWLEDGE].", other: "Drowsiness — no driving or alcohol [UNVERIFIED-KNOWLEDGE]." },
  tox: { human: "Paracetamol hepatotoxicity; anticholinergic and serotonergic toxicity [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "Acetylcysteine by level; supportive [UNVERIFIED-KNOWLEDGE]." },
  contra: ["With any other paracetamol-containing drug [FDA].", "MAOI now or within 2 weeks [FDA]."],
  ae: { common: ["Drowsiness, dizziness, dry mouth [UNVERIFIED-KNOWLEDGE]."], serious: ["Severe liver damage with overdose or alcohol [UNVERIFIED-KNOWLEDGE]", "Excitability in children; confusion in elderly [UNVERIFIED-KNOWLEDGE]"] },
  monitor: ["Total daily paracetamol [UNVERIFIED-KNOWLEDGE]."],
  local: notBT(),
  calc: [],
  sources: [FDA("VICKS NYQUIL COLD & FLU liquid (acetaminophen, dextromethorphan, doxylamine) — OTC monograph M012", "04dc3835-64be-d9e4-e063-6394a90a8599", "2026-10-05"), NEML_SRC],
  dose: { tagline: "Night-time cold & flu liquid (paracetamol 650 + DXM 30 + doxylamine 12.5 mg per 30 mL) — 30 mL every 6 h, max 4 doses, from 12 years.",
    adult: [{ ind: "Cold / flu symptoms (night)", text: "30 mL every 6 h; max 4 doses/day." }],
    child: [{ ind: "≥ 12 years", text: "As adults; < 4 years do not use." }] }
});

FDB_M("paracetamol-dextromethorphan-phenylephrine", {
  inn: "Paracetamol (acetaminophen) + dextromethorphan + phenylephrine (day-time liquid, OTC)", atc: "R05X", cls: "Analgesic + antitussive + decongestant (cold/flu day-time)", risk: "Standard",
  linked: ["paracetamol", "dextromethorphan", "phenylephrine", "paracetamol-dextromethorphan-doxylamine", "paracetamol-phenylephrine"],
  forms: ["Liquid per 15 mL: paracetamol 325 mg / dextromethorphan 10 mg / phenylephrine 5 mg [FDA]."],
  moa: "Analgesia/antipyresis, cough suppression and α1-agonist decongestion [UNVERIFIED-KNOWLEDGE].",
  pk: ["Every 4 h [FDA]."],
  ind: { adult: ["Common cold/flu: nasal congestion, cough, sore throat, headache, aches, fever [FDA]."], paed: ["From 6 years [FDA]."] },
  adult: [["Cold / flu (day)", "30 mL every 4 h with the dose cup; max 4 doses in 24 h [FDA]."]],
  paed: { tiers: ["6 to < 12 years: 15 mL every 4 h; max 4 doses/day [FDA].", "4 to < 6 years: ask a doctor [FDA].", "< 4 years: do not use [FDA]."], transition: "Adult dose from 12 years.", calcNote: "Age-band volumes; no calculator." },
  adj: { hepatic: "Liver disease or ≥ 3 drinks/day: ask a doctor [UNVERIFIED-KNOWLEDGE].", other: "Oral phenylephrine decongestant efficacy is doubted (FDA advisory committee 2023) [UNVERIFIED-KNOWLEDGE]." },
  tox: { human: "Paracetamol hepatotoxicity [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "Acetylcysteine by level [UNVERIFIED-KNOWLEDGE]." },
  contra: ["With any other paracetamol-containing drug [FDA].", "MAOI now or within 2 weeks [FDA]."],
  ae: { common: ["Nervousness, dizziness, nausea [UNVERIFIED-KNOWLEDGE]."], serious: ["Severe liver damage with overdose or alcohol [UNVERIFIED-KNOWLEDGE]"] },
  monitor: ["Total daily paracetamol [UNVERIFIED-KNOWLEDGE]."],
  local: notBT(),
  calc: [],
  sources: [FDA("VICKS DAYQUIL COLD & FLU liquid (acetaminophen, dextromethorphan, phenylephrine) — OTC monograph M012", "1d5fee81-6509-0b87-e063-6394a90a3469", "2026-10-05"), NEML_SRC],
  dose: { tagline: "Day-time cold & flu liquid — adults 30 mL every 4 h (max 4 doses); 6–11 years 15 mL; < 4 years do not use.",
    adult: [{ ind: "Cold / flu symptoms (day)", text: "30 mL every 4 h; max 4 doses/day." }],
    child: [{ ind: "6–11 years", text: "15 mL every 4 h; max 4 doses/day." }] }
});

FDB_M("diphenhydramine-phenylephrine", {
  inn: "Diphenhydramine + phenylephrine (OTC)", atc: "R01BA53", cls: "Sedating H1-antihistamine + oral decongestant", risk: "Standard",
  linked: ["diphenhydramine", "phenylephrine", "chlorphenamine-dextromethorphan"],
  forms: ["Tablets diphenhydramine 25 mg / phenylephrine 10 mg [FDA]."],
  moa: "H1 blockade plus α1-agonist decongestion [UNVERIFIED-KNOWLEDGE].",
  pk: ["Every 4 h [FDA]."],
  ind: { adult: ["Allergy and cold symptoms: runny nose, sneezing, itchy watery eyes, itchy nose/throat, nasal congestion [FDA]."], paed: ["≥ 12 years; < 12 ask a doctor [FDA]."] },
  adult: [["Allergy / cold", "1 tablet every 4 h; max 6 in 24 h [FDA]."]],
  paed: { tiers: ["≥ 12 years: adult dose [FDA].", "< 12 years: ask a doctor [FDA]."], transition: "Same.", calcNote: "Fixed tablet; no calculator." },
  adj: { other: "Marked drowsiness — no driving or alcohol; caution in elderly [UNVERIFIED-KNOWLEDGE]." },
  tox: { human: "Anticholinergic toxicity, seizures, arrhythmia [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "Supportive [UNVERIFIED-KNOWLEDGE]." },
  contra: ["To make a child sleepy [FDA].", "With any other diphenhydramine product, including topical [FDA].", "MAOI now or within 2 weeks [FDA]."],
  ae: { common: ["Drowsiness, dry mouth, dizziness [UNVERIFIED-KNOWLEDGE]."], serious: ["Excitability in children; confusion and falls in elderly [UNVERIFIED-KNOWLEDGE]"] },
  monitor: ["Sedation [UNVERIFIED-KNOWLEDGE]."],
  local: notBT(),
  calc: [],
  sources: [FDA("BENADRYL ALLERGY PLUS CONGESTION (diphenhydramine 25 mg / phenylephrine 10 mg) — OTC monograph M012", "685b51d3-cc25-47b2-ac8a-368924f43137", "2024-11-08"), NEML_SRC],
  dose: { tagline: "Diphenhydramine + phenylephrine (OTC) — 1 tablet every 4 h, max 6/day, from 12 years; sedating.",
    adult: [{ ind: "Allergy / cold with congestion", text: "1 tablet every 4 h; max 6/day." }],
    child: [{ ind: "≥ 12 years", text: "As adults." }] }
});

FDB_M("chlorphenamine-dextromethorphan", {
  inn: "Chlorphenamine + dextromethorphan (decongestant-free, OTC)", atc: "R05FA02", cls: "Sedating H1-antihistamine + antitussive", risk: "Standard",
  linked: ["chlorphenamine", "dextromethorphan", "dextromethorphan-guaifenesin"],
  forms: ["Tablets chlorphenamine 4 mg / dextromethorphan 30 mg [FDA]."],
  moa: "H1 blockade plus central cough suppression; no decongestant (suits high blood pressure) [UNVERIFIED-KNOWLEDGE].",
  pk: ["Every 6 h [FDA]."],
  ind: { adult: ["Cough from minor throat/bronchial irritation with a cold; runny nose and sneezing [FDA]."], paed: ["≥ 12 years; < 12 ask a doctor [FDA]."] },
  adult: [["Cold with cough", "1 tablet every 6 h; max 4 in 24 h [FDA]."]],
  paed: { tiers: ["≥ 12 years: adult dose [FDA].", "< 12 years: ask a doctor [FDA]."], transition: "Same.", calcNote: "Fixed tablet; no calculator." },
  adj: { other: "Decongestant-free — option for people with hypertension [UNVERIFIED-KNOWLEDGE]." },
  tox: { human: "Sedation, agitation, serotonin toxicity [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "Supportive [UNVERIFIED-KNOWLEDGE]." },
  contra: ["MAOI now or within 2 weeks [FDA]."],
  ae: { common: ["Drowsiness, dizziness, dry mouth [UNVERIFIED-KNOWLEDGE]."], serious: ["Serotonin syndrome with SSRIs (dextromethorphan) [UNVERIFIED-KNOWLEDGE]"] },
  monitor: ["Cough > 7 days: see a doctor [UNVERIFIED-KNOWLEDGE]."],
  local: notBT(),
  calc: [],
  sources: [FDA("CORICIDIN HBP COUGH & COLD (chlorpheniramine 4 mg / dextromethorphan 30 mg) — OTC monograph M012", "ee666963-e686-4374-b52b-a677f1cd4114", "2025-12-05"), NEML_SRC],
  dose: { tagline: "Chlorphenamine + dextromethorphan (OTC, no decongestant) — 1 tablet every 6 h, max 4/day, from 12 years.",
    adult: [{ ind: "Cold with cough", text: "1 tablet every 6 h; max 4/day." }],
    child: [{ ind: "≥ 12 years", text: "As adults." }] }
});

FDB_M("paracetamol-phenylephrine", {
  inn: "Paracetamol (acetaminophen) + phenylephrine (OTC)", atc: "N02BE51", cls: "Analgesic + oral decongestant", risk: "Standard",
  linked: ["paracetamol", "phenylephrine", "paracetamol-dextromethorphan-phenylephrine", "phenylephrine-ibuprofen"],
  forms: ["Caplets paracetamol 325 mg / phenylephrine 5 mg [FDA]."],
  moa: "Analgesia/antipyresis plus α1-agonist decongestion [UNVERIFIED-KNOWLEDGE].",
  pk: ["Every 4 h [FDA]."],
  ind: { adult: ["Sinus congestion and pressure, headache, aches, nasal congestion, fever (allergy or cold) [FDA]."], paed: ["≥ 12 years; < 12 ask a doctor [FDA]."] },
  adult: [["Sinus pressure / cold", "2 caplets every 4 h; max 10 caplets in 24 h [FDA]."]],
  paed: { tiers: ["≥ 12 years: adult dose [FDA].", "< 12 years: ask a doctor [FDA]."], transition: "Same.", calcNote: "Fixed dose; no calculator." },
  adj: { hepatic: "Liver disease or ≥ 3 drinks/day: ask a doctor [UNVERIFIED-KNOWLEDGE]." },
  tox: { human: "Paracetamol hepatotoxicity [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "Acetylcysteine by level [UNVERIFIED-KNOWLEDGE]." },
  contra: ["With any other paracetamol-containing drug [FDA].", "MAOI now or within 2 weeks [FDA]."],
  ae: { common: ["Nervousness, insomnia [UNVERIFIED-KNOWLEDGE]."], serious: ["Severe liver damage with overdose or alcohol [UNVERIFIED-KNOWLEDGE]"] },
  monitor: ["Total daily paracetamol [UNVERIFIED-KNOWLEDGE]."],
  local: notBT(),
  calc: [],
  sources: [FDA("SUDAFED PE PRESSURE + PAIN (acetaminophen 325 mg / phenylephrine 5 mg) — OTC monograph M012", "8538c291-9ce9-4866-b268-f4cbdb52f5bd", "2024-11-08"), NEML_SRC],
  dose: { tagline: "Paracetamol + phenylephrine (OTC) — 2 caplets every 4 h, max 10/day, from 12 years.",
    adult: [{ ind: "Sinus pressure / cold", text: "2 caplets every 4 h; max 10/day." }],
    child: [{ ind: "≥ 12 years", text: "As adults." }] }
});

/*NEXT*/
})();
