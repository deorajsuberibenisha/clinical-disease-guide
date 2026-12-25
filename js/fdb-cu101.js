/* Clinical Disease Guide — Drug monograph database, batch CU-101 (13 Dec 2026): see FDB_M records below — current FDA labels (DailyMed set IDs).
   Sources: current FDA labels (DailyMed set IDs) — fixed-dose combination products; shown in the A–Z via fdbExtra.
   Same rules as js/fdb-a2.js. Uses FDB_M from js/fdb-a2.js (must load after it). */
(function () { // CU-101 scope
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

FDB_M("azelastine-fluticasone", {
  inn: "Azelastine hydrochloride + fluticasone propionate (nasal)", atc: "R01AD58", cls: "H1-antihistamine + corticosteroid nasal spray", risk: "Standard",
  linked: ["azelastine", "fluticasone", "olopatadine-mometasone"],
  forms: ["Nasal spray 137 mcg azelastine / 50 mcg fluticasone propionate per spray [FDA]."],
  moa: "Topical H1 blockade (fast) plus corticosteroid anti-inflammatory effect [FDA].",
  pk: ["Twice daily [FDA]."],
  ind: { adult: ["Seasonal allergic rhinitis symptoms [FDA]."], paed: ["Seasonal allergic rhinitis from 6 years [FDA]."] },
  adult: [["Allergic rhinitis", "1 spray each nostril twice daily [FDA]."], ["Use", "Shake; prime with 6 sprays (re-prime after 14 days unused); avoid eyes [FDA]."]],
  paed: { tiers: ["6 years and over: 1 spray each nostril twice daily [FDA]."], transition: "Same.", calcNote: "Fixed spray dose; no calculator." },
  adj: { other: "Strong CYP3A4 inhibitors (e.g. ritonavir) raise fluticasone levels — avoid [UNVERIFIED-KNOWLEDGE]." },
  tox: { human: "Somnolence [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "Supportive [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Hypersensitivity to azelastine, fluticasone or ingredients (incl. anaphylaxis) [FDA]."],
  ae: { common: ["Dysgeusia, epistaxis, headache (≥ 2%) [FDA]."], serious: ["Somnolence [FDA]", "Nasal septal perforation, Candida infection, impaired healing [FDA]", "Glaucoma/cataract; HPA suppression; growth slowing in children [FDA]"] },
  monitor: ["Nasal mucosa; growth in children [FDA]."],
  local: notBT(),
  calc: [],
  sources: [["Harriet Lane", "The Harriet Lane Handbook, 23rd ed. (Johns Hopkins Hospital; Elsevier 2023) — Chapter 30 Formulary and Chapter 31 Drugs in Kidney Failure; children's doses checked Dec 2026", ""], FDA("DYMISTA (azelastine HCl and fluticasone propionate) nasal spray — Viatris", "4c557ec4-c4cf-11df-851a-0800200c9a66", "2024-12-04"), NEML_SRC],
  dose: { tagline: "Antihistamine + steroid nasal spray — 1 spray each nostril twice daily (≥ 6 years).",
    adult: [{ ind: "Seasonal allergic rhinitis", text: "1 spray/nostril BD." }],
    child: [{ ind: "≥ 6 years", text: "1 spray/nostril BD." }] }
});

FDB_M("olopatadine-mometasone", {
  inn: "Olopatadine hydrochloride + mometasone furoate (nasal)", atc: "R01AD59", cls: "H1-antihistamine + corticosteroid nasal spray", risk: "Standard",
  linked: ["olopatadine", "mometasone", "azelastine-fluticasone"],
  forms: ["Nasal spray 665 mcg olopatadine / 25 mcg mometasone per spray [FDA]."],
  moa: "Topical H1 blockade plus corticosteroid [FDA].",
  pk: ["Twice daily [FDA]."],
  ind: { adult: ["Seasonal allergic rhinitis symptoms [FDA]."], paed: ["From 6 years [FDA]."] },
  adult: [["Adults and ≥ 12 years", "2 sprays each nostril twice daily [FDA]."]],
  paed: { tiers: ["6–11 years: 1 spray each nostril twice daily [FDA].", "≥ 12 years: 2 sprays each nostril twice daily [FDA]."], transition: "Adult dose from 12 years.", calcNote: "Fixed spray dose; no calculator." },
  adj: { other: "None specific [FDA]." },
  tox: { human: "Somnolence [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "Supportive [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Hypersensitivity to any ingredient (wheezing reported with mometasone) [FDA]."],
  ae: { common: ["Dysgeusia, epistaxis, nasal discomfort, headache (≥ 1%) [FDA]."], serious: ["Somnolence [FDA]", "Nasal septal perforation; Candida; glaucoma/cataract; HPA effects [FDA]"] },
  monitor: ["Nasal mucosa; growth in children [FDA]."],
  local: notBT(),
  calc: [],
  sources: [FDA("RYALTRIS (olopatadine HCl and mometasone furoate) nasal spray — Glenmark", "406be932-f00e-4c66-9dd1-c142090fe822", "2026-07-21"), NEML_SRC],
  dose: { tagline: "Antihistamine + steroid nasal spray — 2 sprays/nostril BD (≥ 12 y); 1 spray BD at 6–11 y.",
    adult: [{ ind: "Seasonal allergic rhinitis", text: "2 sprays/nostril BD." }],
    child: [{ ind: "6–11 years", text: "1 spray/nostril BD." }] }
});

FDB_M("fexofenadine-pseudoephedrine", {
  inn: "Fexofenadine + pseudoephedrine (extended-release)", atc: "R01BA52", cls: "Non-sedating H1-antihistamine + decongestant (OTC)", risk: "Standard",
  linked: ["fexofenadine", "pseudoephedrine", "loratadine-pseudoephedrine"],
  forms: ["ER tablets 60 mg fexofenadine / 120 mg pseudoephedrine (12-hour); 180/240 mg (24-hour) also marketed [FDA]."],
  moa: "H1 blockade plus α-agonist nasal decongestion [UNVERIFIED-KNOWLEDGE].",
  pk: ["12-hour tablet: every 12 h on an empty stomach [FDA]."],
  ind: { adult: ["Hay fever / upper respiratory allergy symptoms with nasal congestion [FDA]."], paed: ["12 years and over [FDA]."] },
  adult: [["12-hour tablet", "1 tablet with water every 12 h on an empty stomach; max 2 in 24 h; swallow whole [FDA]."], ["Ask a doctor", "Age ≥ 65 or kidney disease [FDA]."]],
  paed: { tiers: ["≥ 12 years: adult dose [FDA].", "< 12 years: do not use [FDA]."], transition: "Adult dose from 12 years.", calcNote: "Fixed tablet; no calculator." },
  adj: { renal: "Ask a doctor (dose reduction needed) [FDA]." },
  tox: { human: "Agitation, tachycardia, hypertension, insomnia (pseudoephedrine) [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "Supportive; benzodiazepines for agitation [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Allergy to the product [FDA].", "MAOI now or within 2 weeks [FDA]."],
  ae: { common: ["Insomnia, headache, nervousness, dry mouth [UNVERIFIED-KNOWLEDGE]."], serious: ["Hypertension, arrhythmia in susceptible people [UNVERIFIED-KNOWLEDGE]"] },
  monitor: ["BP in hypertension [UNVERIFIED-KNOWLEDGE]."],
  local: notBT(),
  calc: [],
  sources: [FDA("Fexofenadine HCl 60 mg / pseudoephedrine HCl 120 mg ER tablets (12-hour; ALLEGRA-D generic, OTC)", "1400014a-2fa6-4a4f-8eb9-85ac049b4b70", "2026-08-03"), NEML_SRC],
  dose: { tagline: "Antihistamine + decongestant (OTC) — 60/120 mg every 12 h (max 2/day) from 12 years; no MAOIs.",
    adult: [{ ind: "Allergic rhinitis with congestion", text: "1 tablet every 12 h; max 2/day." }],
    child: [{ ind: "≥ 12 years", text: "As adults; < 12 years do not use." }] }
});

FDB_M("loratadine-pseudoephedrine", {
  inn: "Loratadine + pseudoephedrine (extended-release)", atc: "R01BA52", cls: "Non-sedating H1-antihistamine + decongestant (OTC)", risk: "Standard",
  linked: ["loratadine", "pseudoephedrine", "fexofenadine-pseudoephedrine"],
  forms: ["ER tablets 10 mg loratadine / 240 mg pseudoephedrine sulfate (24-hour); 5/120 mg (12-hour) also marketed [FDA]."],
  moa: "H1 blockade plus nasal decongestion [UNVERIFIED-KNOWLEDGE].",
  pk: ["24-hour tablet once daily [FDA]."],
  ind: { adult: ["Hay fever / upper respiratory allergy symptoms with nasal congestion [FDA]."], paed: ["12 years and over [FDA]."] },
  adult: [["24-hour tablet", "1 tablet daily with a full glass of water; max 1 in 24 h; swallow whole [FDA]."], ["Ask a doctor", "Liver or kidney disease [FDA]."]],
  paed: { tiers: ["≥ 12 years: adult dose [FDA].", "< 12 years: ask a doctor [FDA]."], transition: "Adult dose from 12 years.", calcNote: "Fixed tablet; no calculator." },
  adj: { renal: "Ask a doctor [FDA].", hepatic: "Ask a doctor [FDA]." },
  tox: { human: "Agitation, tachycardia, hypertension [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "Supportive [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Allergy to the product [FDA].", "MAOI now or within 2 weeks [FDA]."],
  ae: { common: ["Insomnia, dry mouth, headache, nervousness [UNVERIFIED-KNOWLEDGE]."], serious: ["Hypertension, arrhythmia in susceptible people [UNVERIFIED-KNOWLEDGE]"] },
  monitor: ["BP in hypertension [UNVERIFIED-KNOWLEDGE]."],
  local: notBT(),
  calc: [],
  sources: [FDA("CLARITIN-D 24 HOUR (loratadine and pseudoephedrine sulfate) — Bayer (OTC)", "f046a807-ab8c-0620-e053-2a95a90a9d3c", "2025-12-05"), NEML_SRC],
  dose: { tagline: "Antihistamine + decongestant (OTC) — 10/240 mg once daily from 12 years; no MAOIs.",
    adult: [{ ind: "Allergic rhinitis with congestion", text: "1 tablet daily; max 1/day." }],
    child: [{ ind: "≥ 12 years", text: "As adults." }] }
});

FDB_M("buprenorphine-naloxone", {
  inn: "Buprenorphine + naloxone (sublingual)", atc: "N07BC51", cls: "Partial opioid agonist + opioid antagonist (opioid use disorder)", risk: OPI,
  linked: ["buprenorphine", "naloxone", "methadone"],
  forms: ["Sublingual film (buprenorphine/naloxone) 2/0.5, 4/1, 8/2, 12/3 mg [FDA].", "Sublingual tablets also marketed (generic) [UNVERIFIED-KNOWLEDGE]."],
  moa: "Buprenorphine partial μ-agonism; naloxone (poorly absorbed sublingually) deters injection misuse [FDA].",
  pk: ["Once daily sublingual or buccal [FDA]."],
  ind: { adult: ["Opioid dependence, as part of a complete plan with counselling and psychosocial support [FDA]."], paed: ["Not established < 16 years [UNVERIFIED-KNOWLEDGE]."] },
  adult: [["Induction", "Start only with clear objective withdrawal signs; day 1 up to 8/2 mg (divided); day 2 up to 16/4 mg once [FDA]."], ["Methadone or long-acting opioids", "Induct with buprenorphine alone on days 1–2 [FDA]."], ["Maintenance", "Usually 4/1 to 24/6 mg once daily, by response [FDA]."], ["Overdose kit", "Offer naloxone or nalmefene at start or renewal [FDA]."]],
  paed: { tiers: ["Not established [UNVERIFIED-KNOWLEDGE]."], transition: "Adults.", calcNote: "Clinical titration; no calculator." },
  adj: { hepatic: "Moderate impairment: may not suit induction; severe: avoid [UNVERIFIED-KNOWLEDGE].", preg: "Buprenorphine alone often preferred in pregnancy; neonatal opioid withdrawal possible [UNVERIFIED-KNOWLEDGE]." },
  tox: { human: "Respiratory depression, especially with benzodiazepines or alcohol, and in children [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "Naloxone (higher or repeated doses may be needed); ventilation [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Hypersensitivity to buprenorphine or naloxone [FDA]."],
  ae: { common: ["Oral hypoaesthesia (> 1%); constipation, glossodynia, oral erythema, vomiting, headache, sweating [FDA]."], serious: ["Respiratory depression with CNS depressants [FDA]", "Precipitated withdrawal if started too early [FDA]", "Hepatitis; dental problems [FDA]"] },
  monitor: ["Withdrawal score at induction; liver tests; dental care [UNVERIFIED-KNOWLEDGE]."],
  local: notBT(),
  calc: [],
  sources: [FDA("SUBOXONE (buprenorphine and naloxone) sublingual film — Indivior", "8a5edcf9-828c-4f97-b671-268ab13a8ecd", "2025-12-22"), ISMP_SRC, NEML_SRC],
  dose: { tagline: "Opioid use disorder — induction up to 8/2 mg day 1, 16/4 mg day 2; maintenance 4/1–24/6 mg once daily.",
    adult: [{ ind: "Opioid dependence", text: "Induct by withdrawal signs; maintain 4/1–24/6 mg/day." }],
    child: [{ ind: "—", text: "Not established." }] }
});

/*NEXT*/
})();
