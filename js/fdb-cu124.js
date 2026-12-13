/* Clinical Disease Guide — Drug monograph database, batch CU-124 (13 Dec 2026): see FDB_M records below — current FDA labels (DailyMed set IDs).
   Sources: current FDA labels (DailyMed set IDs) — fixed-dose combination products; shown in the A–Z via fdbExtra.
   Same rules as js/fdb-a2.js. Uses FDB_M from js/fdb-a2.js (must load after it). */
(function () { // CU-124 scope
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

FDB_M("paracetamol-caffeine", {
  inn: "Paracetamol (acetaminophen) + caffeine (OTC)", atc: "N02BE51", cls: "Non-opioid analgesic + caffeine", risk: "Standard",
  linked: ["paracetamol", "caffeine", "paracetamol-aspirin-caffeine"],
  forms: ["Caplets paracetamol 500 mg / caffeine 65 mg [FDA]."],
  moa: "Central analgesia; caffeine adds analgesic effect [UNVERIFIED-KNOWLEDGE].",
  pk: ["Every 6 h [FDA]."],
  ind: { adult: ["Minor aches and pains incl. tension headache and muscular aches [FDA]."], paed: ["≥ 12 years [FDA]."] },
  adult: [["Headache / aches", "2 caplets every 6 h; max 6 caplets in 24 h [FDA]."]],
  paed: { tiers: ["≥ 12 years: adult dose [FDA].", "< 12 years: ask a doctor [FDA]."], transition: "Same.", calcNote: "Fixed dose; no calculator." },
  adj: { hepatic: "Liver disease or ≥ 3 drinks/day: ask a doctor [UNVERIFIED-KNOWLEDGE].", other: "Limit other caffeine [UNVERIFIED-KNOWLEDGE]." },
  tox: { human: "Paracetamol hepatotoxicity; caffeine tachycardia [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "Acetylcysteine by level [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Allergy to paracetamol [FDA].", "With any other paracetamol-containing product [FDA]."],
  ae: { common: ["Nervousness, insomnia, palpitations (caffeine) [UNVERIFIED-KNOWLEDGE]."], serious: ["Severe liver damage [UNVERIFIED-KNOWLEDGE]", "Serious skin reactions [UNVERIFIED-KNOWLEDGE]"] },
  monitor: ["Frequency (medication-overuse headache) [UNVERIFIED-KNOWLEDGE]."],
  local: notBT(),
  calc: [],
  sources: [FDA("EXCEDRIN TENSION HEADACHE (acetaminophen 500 mg / caffeine 65 mg) — Haleon (OTC monograph M013)", "2c8df1c7-7864-48df-939c-d9ae22e0f52c", "2026-02-23"), NEML_SRC],
  dose: { tagline: "Paracetamol 500 mg + caffeine 65 mg (OTC) — 2 caplets every 6 h, max 6/day, from 12 years.",
    adult: [{ ind: "Tension headache / aches", text: "2 caplets every 6 h; max 6/day." }],
    child: [{ ind: "≥ 12 years", text: "As adults." }] }
});

FDB_M("ergotamine-caffeine", {
  inn: "Ergotamine tartrate + caffeine", atc: "N02CA72", cls: "Ergot alkaloid + caffeine (migraine)", risk: "Standard",
  linked: ["ergotamine", "caffeine", "sumatriptan"],
  forms: ["Tablets ergotamine 1 mg / caffeine 100 mg [FDA]."],
  moa: "Vasoconstriction and 5-HT/α-receptor agonism; caffeine aids absorption [UNVERIFIED-KNOWLEDGE].",
  pk: ["Start at first sign of attack [FDA]."],
  ind: { adult: ["Abort or prevent vascular headache, e.g. migraine, migraine variants, cluster headache [FDA]."], paed: ["Not established [UNVERIFIED-KNOWLEDGE]."] },
  adult: [["Migraine attack", "2 tablets at onset, then 1 every 30 min if needed; max 6 per attack and 10 per week [FDA]."]],
  paed: { tiers: ["Not established [UNVERIFIED-KNOWLEDGE]."], transition: "Adults.", calcNote: "Tablets; no calculator." },
  adj: { renal: "Contraindicated in renal impairment [UNVERIFIED-KNOWLEDGE].", hepatic: "Contraindicated in hepatic impairment [UNVERIFIED-KNOWLEDGE].", preg: "Contraindicated in pregnancy [UNVERIFIED-KNOWLEDGE]." },
  tox: { human: "Ergotism: vasospasm, limb ischaemia, gangrene [FDA].", animal: LD, manage: "Stop; vasodilators; heparin; specialist care [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Potent CYP3A4 inhibitors (ritonavir, nelfinavir, indinavir, erythromycin, clarithromycin, troleandomycin) [FDA].", "Pregnancy; peripheral vascular disease; coronary heart disease; uncontrolled hypertension; hepatic or renal impairment; sepsis [UNVERIFIED-KNOWLEDGE]."],
  ae: { common: ["Nausea, vomiting, paraesthesia, leg weakness [UNVERIFIED-KNOWLEDGE]."], serious: ["Peripheral ischaemia with CYP3A4 inhibitors [FDA]", "Fibrotic complications with long-term use; rebound headache [UNVERIFIED-KNOWLEDGE]"] },
  monitor: ["Weekly dose; circulation in limbs [UNVERIFIED-KNOWLEDGE]."],
  local: notBT(),
  calc: [],
  sources: [FDA("Ergotamine tartrate and caffeine tablets 1/100 mg (generic of CAFERGOT)", "41f88ae7-c124-5b9c-e054-00144ff88e88", "2026-11-24"), NEML_SRC],
  dose: { tagline: "Ergotamine 1 mg + caffeine 100 mg — 2 at onset, then 1 every 30 min (max 6/attack, 10/week); never with strong CYP3A4 inhibitors.",
    boxedTitle: "Serious peripheral ischaemia with potent CYP3A4 inhibitors", boxed: "Serious and/or life-threatening peripheral ischemia has been associated with the coadministration of ergotamine tartrate and caffeine tablets with potent CYP 3A4 inhibitors including protease inhibitors and macrolide antibiotics. Because CYP 3A4 inhibition elevates the serum levels of ergotamine tartrate and caffeine tablets, the risk for vasospasm leading to cerebral ischemia and/or ischemia of the extremities is increased. Hence, concomitant use of these medications is contraindicated. [FDA]",
    adult: [{ ind: "Migraine / cluster headache", text: "2 at onset, +1 every 30 min; max 6/attack, 10/week." }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("dextromethorphan-guaifenesin", {
  inn: "Dextromethorphan + guaifenesin (extended-release, OTC)", atc: "R05FA02", cls: "Non-opioid antitussive + expectorant", risk: "Standard",
  linked: ["dextromethorphan", "guaifenesin", "guaifenesin-pseudoephedrine", "guaifenesin-codeine"],
  forms: ["ER tablets dextromethorphan 30 mg / guaifenesin 600 mg (max-strength 60/1200 mg also) [FDA]."],
  moa: "Central cough suppression plus mucus thinning [UNVERIFIED-KNOWLEDGE].",
  pk: ["Every 12 h; swallow whole [FDA]."],
  ind: { adult: ["Cough from minor throat/bronchial irritation (cold, irritants); loosens phlegm [FDA]."], paed: ["≥ 12 years [FDA]."] },
  adult: [["Cough", "1–2 ER tablets every 12 h with a full glass of water; max 4 in 24 h [FDA]."]],
  paed: { tiers: ["≥ 12 years: adult dose [FDA].", "< 12 years: do not use [FDA]."], transition: "Same.", calcNote: "Fixed dose; no calculator." },
  adj: { other: "Serotonergic interactions (SSRIs) [UNVERIFIED-KNOWLEDGE]." },
  tox: { human: "Agitation, ataxia, serotonin toxicity, dissociation in overdose [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "Supportive [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Children < 12 years [FDA].", "MAOI now or within 2 weeks [FDA]."],
  ae: { common: ["Nausea, dizziness, drowsiness [UNVERIFIED-KNOWLEDGE]."], serious: ["Serotonin syndrome with interacting drugs [UNVERIFIED-KNOWLEDGE]"] },
  monitor: ["Cough > 7 days or with fever/rash: see a doctor [UNVERIFIED-KNOWLEDGE]."],
  local: notBT(),
  calc: [],
  sources: [FDA("MUCINEX DM (dextromethorphan HBr 30 mg / guaifenesin 600 mg) ER tablets (OTC)", "3c9c8fb0-8a00-4b0f-e063-6394a90af632", "2026-08-30"), NEML_SRC],
  dose: { tagline: "Dextromethorphan + guaifenesin ER (OTC) — 1–2 tablets every 12 h, max 4/day, from 12 years.",
    adult: [{ ind: "Cough with mucus", text: "1–2 tablets every 12 h; max 4/day." }],
    child: [{ ind: "< 12 years", text: "Do not use." }] }
});

FDB_M("guaifenesin-pseudoephedrine", {
  inn: "Guaifenesin + pseudoephedrine (extended-release, OTC)", atc: "R05FB", cls: "Expectorant + decongestant", risk: "Standard",
  linked: ["guaifenesin", "pseudoephedrine", "dextromethorphan-guaifenesin"],
  forms: ["ER tablets guaifenesin 600 mg / pseudoephedrine 60 mg (max-strength 1200/120 mg also) [FDA]."],
  moa: "Mucus thinning plus nasal decongestion [UNVERIFIED-KNOWLEDGE].",
  pk: ["Every 12 h; swallow whole [FDA]."],
  ind: { adult: ["Loosens phlegm; relieves nasal and sinus congestion from cold, hay fever, allergies [FDA]."], paed: ["≥ 12 years [FDA]."] },
  adult: [["Chest and nasal congestion", "2 ER tablets (600/60) every 12 h; max 4 in 24 h [FDA]."]],
  paed: { tiers: ["≥ 12 years: adult dose [FDA].", "< 12 years: do not use [FDA]."], transition: "Same.", calcNote: "Fixed dose; no calculator." },
  adj: { other: "Caution in hypertension, heart disease, thyroid disease, diabetes, prostate enlargement [UNVERIFIED-KNOWLEDGE]." },
  tox: { human: "Agitation, tachycardia, hypertension [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "Supportive [UNVERIFIED-KNOWLEDGE]." },
  contra: ["MAOI now or within 2 weeks [FDA]."],
  ae: { common: ["Insomnia, nervousness, nausea [UNVERIFIED-KNOWLEDGE]."], serious: ["Hypertension, arrhythmia in susceptible people [UNVERIFIED-KNOWLEDGE]"] },
  monitor: ["BP [UNVERIFIED-KNOWLEDGE]."],
  local: notBT(),
  calc: [],
  sources: [FDA("MUCINEX D (guaifenesin 600 mg / pseudoephedrine HCl 60 mg) ER tablets — Reckitt (OTC)", "d5f046c0-66b9-4cdc-9a1e-8e2cb5ece84f", "2026-05-27"), NEML_SRC],
  dose: { tagline: "Guaifenesin + pseudoephedrine ER (OTC) — 2 tablets every 12 h, max 4/day, from 12 years.",
    adult: [{ ind: "Chest and nasal congestion", text: "2 tablets every 12 h; max 4/day." }],
    child: [{ ind: "< 12 years", text: "Do not use." }] }
});

FDB_M("benzocaine-menthol", {
  inn: "Benzocaine + menthol (lozenge, OTC)", atc: "R02AD01", cls: "Oral topical anaesthetic", risk: "Standard",
  linked: ["benzocaine", "lidocaine"],
  forms: ["Lozenges benzocaine 15 mg / menthol 2.6 mg [FDA]."],
  moa: "Local sodium-channel blockade of oral mucosa; menthol cooling [UNVERIFIED-KNOWLEDGE].",
  pk: ["Dissolve slowly; every 2 h as needed [FDA]."],
  ind: { adult: ["Temporary relief of sore throat, sore mouth, minor mouth irritation, canker-sore pain [FDA]."], paed: ["≥ 5 years [FDA]."] },
  adult: [["Sore throat", "1 lozenge dissolved slowly; repeat every 2 h as needed [FDA]."], ["See a doctor", "Sore throat > 2 days, or with high fever, headache, rash, nausea [UNVERIFIED-KNOWLEDGE]."]],
  paed: { tiers: ["≥ 5 years: as adults [FDA].", "< 5 years: do not use [FDA]."], transition: "Same.", calcNote: "Lozenge; no calculator." },
  adj: { other: "Benzocaine can cause methaemoglobinaemia, especially in young children [UNVERIFIED-KNOWLEDGE]." },
  tox: { human: "Methaemoglobinaemia (cyanosis, breathlessness) [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "Methylene blue [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Allergy to 'caine' local anaesthetics (procaine, butacaine, benzocaine) [FDA]."],
  ae: { common: ["Numbness, local irritation [UNVERIFIED-KNOWLEDGE]."], serious: ["Methaemoglobinaemia [UNVERIFIED-KNOWLEDGE]", "Allergic reactions [FDA]"] },
  monitor: ["Cyanosis — seek care [UNVERIFIED-KNOWLEDGE]."],
  local: notBT(),
  calc: [],
  sources: [FDA("CEPACOL EXTRA STRENGTH sore throat lozenges (benzocaine 15 mg / menthol 2.6 mg) — OTC monograph", "08160ced-e19b-443e-ab16-0d3e4ae8a8ab", "2026-10-23"), NEML_SRC],
  dose: { tagline: "Benzocaine + menthol lozenge (OTC) — 1 every 2 h as needed from 5 years; caine allergy contraindicated.",
    adult: [{ ind: "Sore throat / mouth", text: "1 lozenge every 2 h PRN." }],
    child: [{ ind: "≥ 5 years", text: "As adults." }] }
});

/*NEXT*/
})();
