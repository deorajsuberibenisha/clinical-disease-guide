/* Clinical Disease Guide — Drug monograph database, batch CU-129 (13 Dec 2026): see FDB_M records below — current FDA labels (DailyMed set IDs).
   Sources: current FDA labels (DailyMed set IDs) — fixed-dose combination products; shown in the A–Z via fdbExtra.
   Same rules as js/fdb-a2.js. Uses FDB_M from js/fdb-a2.js (must load after it). */
(function () { // CU-129 scope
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

FDB_M("paracetamol-diphenhydramine-phenylephrine", {
  inn: "Paracetamol (acetaminophen) + diphenhydramine + phenylephrine (night-time liquid, OTC)", atc: "R05X", cls: "Analgesic + sedating antihistamine + decongestant", risk: "Standard",
  linked: ["paracetamol", "diphenhydramine", "phenylephrine", "paracetamol-dextromethorphan-doxylamine", "diphenhydramine-phenylephrine"],
  forms: ["Liquid per 20 mL: paracetamol 650 mg / diphenhydramine 25 mg / phenylephrine 10 mg [FDA]."],
  moa: "Analgesia/antipyresis, H1 blockade (also cough-suppressant effect) and decongestion [UNVERIFIED-KNOWLEDGE].",
  pk: ["Every 4 h [FDA]."],
  ind: { adult: ["Cold/flu: cough, congestion, aches, sore throat, headache, runny nose, sneezing, fever [FDA]."], paed: ["Not < 12 years [FDA]."] },
  adult: [["Cold / flu (night)", "20 mL every 4 h with the dosing cup; max 6 doses in 24 h [FDA]."]],
  paed: { tiers: ["< 12 years: do not use [FDA]."], transition: "Adult dose from 12 years.", calcNote: "Fixed volume; no calculator." },
  adj: { hepatic: "Liver disease or ≥ 3 drinks/day: ask a doctor [UNVERIFIED-KNOWLEDGE].", other: "Marked drowsiness [UNVERIFIED-KNOWLEDGE]." },
  tox: { human: "Paracetamol hepatotoxicity; anticholinergic toxicity [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "Acetylcysteine by level; supportive [UNVERIFIED-KNOWLEDGE]." },
  contra: ["With any other paracetamol-containing drug [FDA].", "With any other diphenhydramine product [FDA].", "MAOI now or within 2 weeks [UNVERIFIED-KNOWLEDGE]."],
  ae: { common: ["Drowsiness, dry mouth, dizziness [UNVERIFIED-KNOWLEDGE]."], serious: ["Severe liver damage [UNVERIFIED-KNOWLEDGE]"] },
  monitor: ["Total daily paracetamol [UNVERIFIED-KNOWLEDGE]."],
  local: notBT(),
  calc: [],
  sources: [FDA("Maximum Strength Nighttime Cold & Flu liquid (acetaminophen 650 / diphenhydramine 25 / phenylephrine 10 mg per 20 mL; THERAFLU-type) — OTC", "058b2021-8a61-40b0-8a2e-a784d2b847fb", "2026-09-02"), NEML_SRC],
  dose: { tagline: "Night-time cold & flu (paracetamol + diphenhydramine + phenylephrine) — 20 mL every 4 h, max 6 doses, from 12 years.",
    adult: [{ ind: "Cold / flu symptoms (night)", text: "20 mL every 4 h; max 6 doses/day." }],
    child: [{ ind: "< 12 years", text: "Do not use." }] }
});

FDB_M("aspirin-chlorphenamine-phenylephrine", {
  inn: "Aspirin + chlorphenamine + phenylephrine (effervescent, OTC)", atc: "N02BA51", cls: "Salicylate + antihistamine + decongestant", risk: "Standard",
  linked: ["aspirin", "chlorphenamine", "phenylephrine"],
  forms: ["Effervescent tablets aspirin 325 mg / chlorphenamine 2 mg / phenylephrine bitartrate 7.8 mg [FDA]."],
  moa: "Analgesia/antipyresis, H1 blockade and decongestion [UNVERIFIED-KNOWLEDGE].",
  pk: ["Every 4 h, dissolved in water [FDA]."],
  ind: { adult: ["Common cold: sneezing, congestion, sore throat, headache, aches, runny nose, sinus pressure, fever [FDA]."], paed: ["≥ 12 years; < 12 ask a doctor (aspirin — Reye syndrome) [FDA]."] },
  adult: [["Cold", "2 tablets fully dissolved in 120 mL water every 4 h; max 8 tablets in 24 h [FDA]."]],
  paed: { tiers: ["≥ 12 years: adult dose [FDA].", "< 12 years: ask a doctor [FDA]."], transition: "Same.", calcNote: "Fixed dose; no calculator." },
  adj: { other: "High sodium content of effervescent tablets [UNVERIFIED-KNOWLEDGE]. Avoid with anticoagulants [UNVERIFIED-KNOWLEDGE]." },
  tox: { human: "Salicylism (tinnitus, acidosis) [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "Salicylate management [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Allergy to aspirin or any pain reliever [FDA].", "MAOI now or within 2 weeks [FDA]."],
  ae: { common: ["Dyspepsia, drowsiness [UNVERIFIED-KNOWLEDGE]."], serious: ["Stomach bleeding [UNVERIFIED-KNOWLEDGE]", "Reye syndrome in children/teens with viral illness [UNVERIFIED-KNOWLEDGE]"] },
  monitor: ["Bleeding risk [UNVERIFIED-KNOWLEDGE]."],
  local: notBT(),
  calc: [],
  sources: [FDA("Effervescent Cold Relief (aspirin 325 mg / chlorpheniramine 2 mg / phenylephrine 7.8 mg; ALKA-SELTZER PLUS type) — OTC", "1f93c815-63c7-bfe0-e063-6394a90ab4a5", "2026-07-15"), NEML_SRC],
  dose: { tagline: "Effervescent aspirin + chlorphenamine + phenylephrine (OTC) — 2 tablets in water every 4 h, max 8/day, from 12 years.",
    adult: [{ ind: "Common cold", text: "2 tablets every 4 h; max 8/day." }],
    child: [{ ind: "< 12 years", text: "Ask a doctor." }] }
});

FDB_M("paracetamol-dextromethorphan-guaifenesin-phenylephrine", {
  inn: "Paracetamol (acetaminophen) + dextromethorphan + guaifenesin + phenylephrine (OTC)", atc: "R05X", cls: "Four-ingredient cold and flu combination", risk: "Standard",
  linked: ["paracetamol", "dextromethorphan", "guaifenesin", "phenylephrine", "paracetamol-guaifenesin-phenylephrine", "paracetamol-dextromethorphan-phenylephrine"],
  forms: ["Caplets paracetamol 325 mg / dextromethorphan 10 mg / guaifenesin 200 mg / phenylephrine 5 mg [FDA]."],
  moa: "Analgesia, cough suppression, mucus thinning, decongestion [UNVERIFIED-KNOWLEDGE].",
  pk: ["Every 4 h [FDA]."],
  ind: { adult: ["Cold/flu: congestion, headache, cough, aches, sore throat, sinus pressure, fever; loosens phlegm [FDA]."], paed: ["Not < 12 years [FDA]."] },
  adult: [["Cold / flu", "2 caplets every 4 h; max 12 caplets in 24 h [FDA]."]],
  paed: { tiers: ["< 12 years: do not use [FDA]."], transition: "Adult dose from 12 years.", calcNote: "Fixed dose; no calculator." },
  adj: { hepatic: "Liver disease or ≥ 3 drinks/day: ask a doctor [UNVERIFIED-KNOWLEDGE]." },
  tox: { human: "Paracetamol hepatotoxicity [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "Acetylcysteine by level [UNVERIFIED-KNOWLEDGE]." },
  contra: ["With any other paracetamol-containing drug [FDA].", "MAOI now or within 2 weeks [FDA]."],
  ae: { common: ["Nausea, dizziness, nervousness [UNVERIFIED-KNOWLEDGE]."], serious: ["Severe liver damage [UNVERIFIED-KNOWLEDGE]"] },
  monitor: ["Total daily paracetamol [UNVERIFIED-KNOWLEDGE]."],
  local: notBT(),
  calc: [],
  sources: [FDA("Cold & Flu caplets (acetaminophen / dextromethorphan / guaifenesin / phenylephrine; TYLENOL COLD + FLU SEVERE type) — OTC", "01e1ad15-0ef5-4d6a-a9c1-19a5f2b20148", "2026-12-02"), NEML_SRC],
  dose: { tagline: "Four-in-one cold & flu caplets (OTC) — 2 every 4 h, max 12/day, from 12 years.",
    adult: [{ ind: "Cold / flu with cough and mucus", text: "2 caplets every 4 h; max 12/day." }],
    child: [{ ind: "< 12 years", text: "Do not use." }] }
});

FDB_M("paracetamol-guaifenesin-phenylephrine", {
  inn: "Paracetamol (acetaminophen) + guaifenesin + phenylephrine (OTC)", atc: "R05X", cls: "Analgesic + expectorant + decongestant", risk: "Standard",
  linked: ["paracetamol", "guaifenesin", "phenylephrine", "paracetamol-dextromethorphan-guaifenesin-phenylephrine", "paracetamol-phenylephrine"],
  forms: ["Caplets paracetamol 325 mg / guaifenesin 200 mg / phenylephrine 5 mg [FDA]."],
  moa: "Analgesia, mucus thinning, decongestion [UNVERIFIED-KNOWLEDGE].",
  pk: ["Every 4 h [FDA]."],
  ind: { adult: ["Sinus congestion and pressure, headache, aches, nasal congestion with mucus (allergy or cold) [FDA]."], paed: ["≥ 12 years; < 12 ask a doctor [FDA]."] },
  adult: [["Head congestion with mucus", "2 caplets every 4 h; max 10 caplets in 24 h [FDA]."]],
  paed: { tiers: ["≥ 12 years: adult dose [FDA].", "< 12 years: ask a doctor [FDA]."], transition: "Same.", calcNote: "Fixed dose; no calculator." },
  adj: { hepatic: "Liver disease or ≥ 3 drinks/day: ask a doctor [UNVERIFIED-KNOWLEDGE]." },
  tox: { human: "Paracetamol hepatotoxicity [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "Acetylcysteine by level [UNVERIFIED-KNOWLEDGE]." },
  contra: ["With any other paracetamol-containing drug [FDA].", "MAOI now or within 2 weeks [FDA]."],
  ae: { common: ["Nausea, nervousness [UNVERIFIED-KNOWLEDGE]."], serious: ["Severe liver damage [UNVERIFIED-KNOWLEDGE]"] },
  monitor: ["Total daily paracetamol [UNVERIFIED-KNOWLEDGE]."],
  local: notBT(),
  calc: [],
  sources: [FDA("Head Congestion + Mucus PE caplets (acetaminophen / guaifenesin / phenylephrine) — OTC", "0955d856-cc4e-4ef2-8bc0-1a632a5b5f79", "2026-11-10"), NEML_SRC],
  dose: { tagline: "Paracetamol + guaifenesin + phenylephrine (OTC) — 2 caplets every 4 h, max 10/day, from 12 years.",
    adult: [{ ind: "Head congestion with mucus", text: "2 caplets every 4 h; max 10/day." }],
    child: [{ ind: "≥ 12 years", text: "As adults." }] }
});

FDB_M("brompheniramine-phenylephrine", {
  inn: "Brompheniramine + phenylephrine (oral liquid, OTC)", atc: "R01BA53", cls: "Sedating H1-antihistamine + decongestant", risk: "Standard",
  linked: ["brompheniramine", "phenylephrine", "brompheniramine-pseudoephedrine-dextromethorphan"],
  forms: ["Liquid per 10 mL: brompheniramine 2 mg / phenylephrine 5 mg [FDA]."],
  moa: "H1 blockade plus decongestion [UNVERIFIED-KNOWLEDGE].",
  pk: ["Every 4 h [FDA]."],
  ind: { adult: ["Nasal congestion and hay fever symptoms (runny nose, itchy watery eyes, sneezing) [FDA]."], paed: ["From 6 years [FDA]."] },
  adult: [["Allergy / cold", "20 mL every 4 h with the dosing cup; max 6 doses in 24 h [FDA]."]],
  paed: { tiers: ["6–11 years: 10 mL every 4 h; max 6 doses/day [FDA].", "< 6 years: do not use [FDA]."], transition: "Adult dose from 12 years.", calcNote: "Age-band volumes; no calculator." },
  adj: { other: "Drowsiness or excitability in children [UNVERIFIED-KNOWLEDGE]." },
  tox: { human: "Sedation, agitation, hypertension [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "Supportive [UNVERIFIED-KNOWLEDGE]." },
  contra: ["To sedate a child or make a child sleepy [FDA].", "MAOI now or within 2 weeks [FDA]."],
  ae: { common: ["Drowsiness, dry mouth, excitability [UNVERIFIED-KNOWLEDGE]."], serious: ["Hypertension, arrhythmia in susceptible people [UNVERIFIED-KNOWLEDGE]"] },
  monitor: ["Sedation [UNVERIFIED-KNOWLEDGE]."],
  local: notBT(),
  calc: [],
  sources: [FDA("Children's Cold & Allergy Relief (brompheniramine 2 mg / phenylephrine 5 mg per 10 mL; DIMETAPP type) — OTC", "d64fe757-9948-4727-b5dd-1f8e4e4763e2", "2026-09-10"), NEML_SRC],
  dose: { tagline: "Brompheniramine + phenylephrine liquid (OTC) — 20 mL every 4 h (adults), 10 mL at 6–11 years; not under 6.",
    adult: [{ ind: "Allergy / cold congestion", text: "20 mL every 4 h; max 6 doses/day." }],
    child: [{ ind: "6–11 years", text: "10 mL every 4 h; max 6 doses/day." }] }
});

/*NEXT*/
})();
