/* Clinical Disease Guide — Drug monograph database, batch CU-122 (13 Dec 2026): see FDB_M records below — current FDA labels (DailyMed set IDs).
   Sources: current FDA labels (DailyMed set IDs) — fixed-dose combination products; shown in the A–Z via fdbExtra.
   Same rules as js/fdb-a2.js. Uses FDB_M from js/fdb-a2.js (must load after it). */
(function () { // CU-122 scope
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

FDB_M("cetirizine-pseudoephedrine", {
  inn: "Cetirizine + pseudoephedrine (extended-release, OTC)", atc: "R01BA52", cls: "Non-sedating H1-antihistamine + decongestant", risk: "Standard",
  linked: ["cetirizine", "pseudoephedrine", "loratadine-pseudoephedrine", "fexofenadine-pseudoephedrine"],
  forms: ["ER tablets cetirizine 5 mg / pseudoephedrine 120 mg [FDA]."],
  moa: "H1 blockade plus α-agonist nasal decongestion [UNVERIFIED-KNOWLEDGE].",
  pk: ["Every 12 h; swallow whole [FDA]."],
  ind: { adult: ["Hay fever / upper respiratory allergy symptoms with nasal and sinus congestion [FDA]."], paed: ["≥ 12 years [FDA]."] },
  adult: [["Allergic rhinitis with congestion", "1 tablet every 12 h; max 2 in 24 h; do not break or chew [FDA]."], ["Ask a doctor", "Age ≥ 65, liver or kidney disease [FDA]."]],
  paed: { tiers: ["≥ 12 years: adult dose [FDA].", "< 12 years: ask a doctor [FDA]."], transition: "Adult dose from 12 years.", calcNote: "Fixed tablet; no calculator." },
  adj: { renal: "Ask a doctor (dose reduction) [FDA].", hepatic: "Ask a doctor [FDA]." },
  tox: { human: "Agitation, tachycardia, hypertension, drowsiness [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "Supportive [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Allergy to the product or to hydroxyzine-containing antihistamines [FDA].", "MAOI now or within 2 weeks [FDA]."],
  ae: { common: ["Insomnia, dry mouth, fatigue, somnolence [UNVERIFIED-KNOWLEDGE]."], serious: ["Hypertension, arrhythmia in susceptible people [UNVERIFIED-KNOWLEDGE]"] },
  monitor: ["BP in hypertension [UNVERIFIED-KNOWLEDGE]."],
  local: notBT(),
  calc: [],
  sources: [FDA("ZYRTEC-D (cetirizine HCl 5 mg / pseudoephedrine HCl 120 mg) ER tablets — Kenvue (OTC)", "f1ecf9ba-1c03-7fb7-e053-2a95a90a875a", "2026-04-06"), NEML_SRC],
  dose: { tagline: "Cetirizine + pseudoephedrine (OTC) — 1 tablet every 12 h, max 2/day, from 12 years; no MAOIs.",
    adult: [{ ind: "Allergic rhinitis with congestion", text: "1 tablet every 12 h; max 2/day." }],
    child: [{ ind: "≥ 12 years", text: "As adults." }] }
});

FDB_M("desloratadine-pseudoephedrine", {
  inn: "Desloratadine + pseudoephedrine (extended-release)", atc: "R01BA52", cls: "Non-sedating H1-antihistamine + decongestant", risk: "Standard",
  linked: ["desloratadine", "pseudoephedrine", "loratadine-pseudoephedrine", "cetirizine-pseudoephedrine"],
  forms: ["ER tablets (12-hour) desloratadine 2.5 mg / pseudoephedrine sulfate 120 mg; 24-hour 5/240 mg also approved [FDA]."],
  moa: "H1 blockade plus nasal decongestion [FDA].",
  pk: ["Every 12 h with or without food [FDA]."],
  ind: { adult: ["Nasal and non-nasal symptoms of seasonal allergic rhinitis incl. congestion, adults and adolescents ≥ 12 years [FDA]."], paed: ["≥ 12 years [FDA]."] },
  adult: [["Seasonal allergic rhinitis", "1 tablet (12-hour) twice daily ~12 h apart; higher doses add no benefit [FDA]."]],
  paed: { tiers: ["≥ 12 years: adult dose [FDA]."], transition: "Same.", calcNote: "Fixed tablet; no calculator." },
  adj: { renal: "Avoid 12-hour tablet in renal impairment [UNVERIFIED-KNOWLEDGE].", hepatic: "Avoid in hepatic impairment [UNVERIFIED-KNOWLEDGE]." },
  tox: { human: "CNS stimulation, tachycardia, hypertension [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "Supportive [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Hypersensitivity to ingredients or loratadine [FDA].", "Narrow-angle glaucoma; urinary retention [FDA].", "MAOI within 14 days; severe hypertension or coronary artery disease [FDA]."],
  ae: { common: ["Insomnia, dry mouth, headache, fatigue, pharyngitis [UNVERIFIED-KNOWLEDGE]."], serious: ["Cardiovascular and CNS stimulation [FDA]"] },
  monitor: ["BP; caution with raised IOP, prostatic hypertrophy, diabetes, hyperthyroidism [FDA]."],
  local: notBT(),
  calc: [],
  sources: [FDA("CLARINEX-D 12 HOUR (desloratadine and pseudoephedrine sulfate) ER tablets — Organon", "1af66b7a-4ab8-40d8-abdd-22d3310228a8", "2025-11-12"), NEML_SRC],
  dose: { tagline: "Desloratadine + pseudoephedrine (Rx) — 1 tablet twice daily from 12 years; not in severe hypertension or glaucoma.",
    adult: [{ ind: "Seasonal allergic rhinitis", text: "1 tablet BD." }],
    child: [{ ind: "≥ 12 years", text: "As adults." }] }
});

FDB_M("naproxen-pseudoephedrine", {
  inn: "Naproxen sodium + pseudoephedrine (extended-release, OTC)", atc: "M01AE52", cls: "NSAID + decongestant", risk: "Standard",
  linked: ["naproxen", "pseudoephedrine", "ibuprofen-pseudoephedrine"],
  forms: ["Caplets naproxen sodium 220 mg / pseudoephedrine 120 mg (ER) [FDA]."],
  moa: "COX inhibition plus nasal decongestion [UNVERIFIED-KNOWLEDGE].",
  pk: ["Every 12 h; swallow whole [FDA]."],
  ind: { adult: ["Cold, sinus and flu symptoms: sinus pressure, aches, headache, congestion, fever [FDA]."], paed: ["≥ 12 years [FDA]."] },
  adult: [["Cold / sinus", "1 caplet every 12 h with a full glass of water; max 2 in 24 h; smallest effective dose [FDA]."]],
  paed: { tiers: ["≥ 12 years: adult dose [FDA].", "< 12 years: do not use [FDA]."], transition: "Adult dose from 12 years.", calcNote: "Fixed caplet; no calculator." },
  adj: { renal: "Avoid in kidney disease (NSAID) [UNVERIFIED-KNOWLEDGE].", preg: "Avoid in late pregnancy [UNVERIFIED-KNOWLEDGE]." },
  tox: { human: "GI upset, agitation, tachycardia [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "Supportive [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Allergic reaction to any pain reliever/fever reducer [FDA].", "Right before or after heart surgery [FDA].", "MAOI now or within 2 weeks [FDA]."],
  ae: { common: ["Dyspepsia, insomnia, nervousness [UNVERIFIED-KNOWLEDGE]."], serious: ["Severe allergic reaction [FDA]", "Stomach bleeding; heart attack and stroke risk (NSAID) [FDA]"] },
  monitor: ["BP; GI symptoms [UNVERIFIED-KNOWLEDGE]."],
  local: notBT(),
  calc: [],
  sources: [FDA("Naproxen sodium 220 mg / pseudoephedrine HCl 120 mg ER caplets (ALEVE-D generic, OTC)", "9e142ac7-c8b1-449b-a224-c7db0fc0e4cf", "2026-09-24"), NEML_SRC],
  dose: { tagline: "Naproxen + pseudoephedrine (OTC) — 1 caplet every 12 h, max 2/day, from 12 years.",
    adult: [{ ind: "Cold / sinus symptoms", text: "1 caplet every 12 h; max 2/day." }],
    child: [{ ind: "≥ 12 years", text: "As adults." }] }
});

FDB_M("ibuprofen-pseudoephedrine", {
  inn: "Ibuprofen + pseudoephedrine (OTC)", atc: "M01AE51", cls: "NSAID + decongestant", risk: "Standard",
  linked: ["ibuprofen", "pseudoephedrine", "naproxen-pseudoephedrine", "ibuprofen-chlorphenamine-pseudoephedrine", "phenylephrine-ibuprofen"],
  forms: ["Capsules/tablets ibuprofen 200 mg / pseudoephedrine 30 mg [FDA]."],
  moa: "COX inhibition plus nasal decongestion [UNVERIFIED-KNOWLEDGE].",
  pk: ["Every 4–6 h [FDA]."],
  ind: { adult: ["Common cold/flu: headache, sinus pressure, congestion, aches, fever [FDA]."], paed: ["≥ 12 years [FDA]."] },
  adult: [["Cold / sinus", "1 capsule every 4–6 h; 2 if needed; max 6 in 24 h [FDA]."]],
  paed: { tiers: ["≥ 12 years: adult dose [FDA].", "< 12 years: do not use [FDA]."], transition: "Adult dose from 12 years.", calcNote: "Fixed dose; no calculator." },
  adj: { renal: "Avoid in kidney disease [UNVERIFIED-KNOWLEDGE]." },
  tox: { human: "GI upset, agitation [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "Supportive [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Children < 12 years [FDA].", "Allergy to any pain reliever/fever reducer; right before or after heart surgery [FDA].", "MAOI now or within 2 weeks [FDA]."],
  ae: { common: ["Dyspepsia, insomnia, nervousness [UNVERIFIED-KNOWLEDGE]."], serious: ["Severe allergic reaction; stomach bleeding; heart attack/stroke risk [FDA]"] },
  monitor: ["BP [UNVERIFIED-KNOWLEDGE]."],
  local: notBT(),
  calc: [],
  sources: [FDA("Ibuprofen 200 mg / pseudoephedrine HCl 30 mg capsules (ADVIL COLD & SINUS generic, OTC)", "06dd551b-6e13-425c-8d64-8d3177adc6bc", "2026-10-08"), NEML_SRC],
  dose: { tagline: "Ibuprofen + pseudoephedrine (OTC) — 1–2 capsules every 4–6 h, max 6/day, from 12 years.",
    adult: [{ ind: "Cold / sinus symptoms", text: "1–2 every 4–6 h; max 6/day." }],
    child: [{ ind: "≥ 12 years", text: "As adults." }] }
});

FDB_M("ibuprofen-chlorphenamine-pseudoephedrine", {
  inn: "Ibuprofen + chlorphenamine + pseudoephedrine (OTC)", atc: "M01AE51", cls: "NSAID + sedating antihistamine + decongestant", risk: "Standard",
  linked: ["ibuprofen", "chlorphenamine", "pseudoephedrine", "ibuprofen-pseudoephedrine", "ibuprofen-chlorphenamine-phenylephrine"],
  forms: ["Caplets ibuprofen 200 mg / chlorphenamine 2 mg / pseudoephedrine 30 mg [FDA]."],
  moa: "Analgesia, H1 blockade and decongestion [UNVERIFIED-KNOWLEDGE].",
  pk: ["Every 4–6 h [FDA]."],
  ind: { adult: ["Hay fever, upper respiratory allergy and cold symptoms incl. congestion, sinus pressure, headache, aches, fever [FDA]."], paed: ["Not < 12 years [FDA]."] },
  adult: [["Allergy / cold", "1 caplet every 4–6 h; max 6 in 24 h [FDA]."]],
  paed: { tiers: ["< 12 years: do not use [FDA]."], transition: "Adults.", calcNote: "Fixed caplet; no calculator." },
  adj: { other: "Drowsiness — avoid driving and alcohol [UNVERIFIED-KNOWLEDGE]." },
  tox: { human: "Sedation or agitation; GI upset [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "Supportive [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Children < 12 years [FDA].", "Allergy to any pain reliever/fever reducer; right before or after heart surgery [FDA].", "MAOI now or within 2 weeks [FDA]."],
  ae: { common: ["Drowsiness, dry mouth, dyspepsia, nervousness [UNVERIFIED-KNOWLEDGE]."], serious: ["Severe allergic reaction; stomach bleeding; heart attack/stroke risk [FDA]"] },
  monitor: ["BP; sedation [UNVERIFIED-KNOWLEDGE]."],
  local: notBT(),
  calc: [],
  sources: [FDA("ADVIL ALLERGY SINUS (ibuprofen, chlorpheniramine, pseudoephedrine) caplets — Haleon (OTC)", "ecd6ea11-8b34-01b4-cbd9-901ba7a8f6e2", "2026-03-23"), NEML_SRC],
  dose: { tagline: "Ibuprofen + chlorphenamine + pseudoephedrine (OTC) — 1 caplet every 4–6 h, max 6/day; causes drowsiness.",
    adult: [{ ind: "Allergy / cold with congestion", text: "1 caplet every 4–6 h; max 6/day." }],
    child: [{ ind: "< 12 years", text: "Do not use." }] }
});

/*NEXT*/
})();
