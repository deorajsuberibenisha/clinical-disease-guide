/* Clinical Disease Guide — Drug monograph database, batch CU-154 (13 Dec 2026): see FDB_M records below — batch CU-154.
   Sources: current FDA labels (DailyMed set IDs) and WHO guidance where no FDA label exists; shown in the A–Z via fdbExtra.
   Same rules as js/fdb-a2.js. Uses FDB_M from js/fdb-a2.js (must load after it). */
(function () { // CU-154 scope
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

const WHO_MAL = ["WHO-MAL", "WHO guidelines for malaria — World Health Organization, 10 September 2026", "https://iris.who.int/handle/10665/387504"];
const BT_HIV = ["BT-HIV", "National Guidelines on Treatment and Management of HIV & AIDS 2024 — Ministry of Health, Bhutan", ""];
const BT_TB = ["BT-TB", "Integrated National Guidelines for Management of TB in Bhutan, 8th ed. (March 2024 update) and National Guidelines for Management of Pediatric TB, 2024 update — NTCP, Ministry of Health", ""];
const NOFDA = "No current US FDA label; WHO and Bhutan sources used.";
const OTC = "OTC monograph product — label 'Drug Facts'; many brands.";

FDB_M("mineral-oil-white-petrolatum-eye", {
  inn: "Light mineral oil 42.5% + white petrolatum 57.3% eye ointment (Refresh PM / Lacri-Lube-type)", atc: "S01XA20", cls: "Ocular lubricant ointment (OTC)", risk: "Standard",
  linked: ["white-soft-paraffin", "liquid-paraffin", "carboxymethylcellulose-glycerin-eye", "polyvinyl-alcohol-povidone-eye"],
  forms: ["Eye ointment: light mineral oil 42.5% + white petrolatum 57.3% (preservative-free) [FDA]."],
  moa: "Occlusive lubricant film protects the ocular surface, especially overnight [UNVERIFIED-KNOWLEDGE].",
  pk: ["Topical; blurs vision — best at bedtime [UNVERIFIED-KNOWLEDGE]."],
  ind: { adult: ["Burning, irritation and discomfort from dry eye, wind or sun; protectant [FDA]."], paed: ["Use under doctor's advice [UNVERIFIED-KNOWLEDGE]."] },
  adult: [["Dry eye", "Pull down the lower lid and apply a small amount (¼ inch) inside the lid [FDA]."]],
  paed: { tiers: ["Under medical advice [UNVERIFIED-KNOWLEDGE]."], transition: "Same.", calcNote: "Topical; no calculator." },
  adj: { other: "Remove contact lenses [UNVERIFIED-KNOWLEDGE]." },
  tox: { human: "None significant [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "None needed [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Label: certain uses only under the advice and supervision of a doctor [FDA]."],
  ae: { common: ["Blurred vision after application [UNVERIFIED-KNOWLEDGE]."], serious: [] },
  monitor: ["Eye pain, vision change, persistent redness or > 72 h — see a doctor [UNVERIFIED-KNOWLEDGE]."],
  local: notBT("NEML lists white soft paraffin and carboxymethylcellulose 1% eye drops [BT-NEML]."),
  calc: [],
  sources: [FDA("Nighttime Relief lubricant eye ointment (light mineral oil 42.5%, white petrolatum 57.3%) — Walmart/Equate", "152171db-2f2a-9d36-e063-6394a90a7225", "2025-12-30"), NEML_SRC],
  dose: { tagline: "Mineral oil/petrolatum eye ointment — ¼ inch inside the lower lid (usually at night).",
    adult: [{ ind: "Dry eye", text: "¼ inch ribbon prn/at night." }],
    child: [{ ind: "Children", text: "Doctor's advice." }] }
});

FDB_M("glycerin-hypromellose-peg400-eye", {
  inn: "Glycerin 0.2% + hypromellose 0.2% + polyethylene glycol 400 1% eye drops (Visine Tears-type)", atc: "S01XA20", cls: "Artificial tears (OTC)", risk: "Standard",
  linked: ["hypromellose", "peg400-propylene-glycol-eye", "carboxymethylcellulose-glycerin-eye"],
  forms: ["Eye drops: glycerin 0.2%, hypromellose 0.2%, PEG 400 1% [FDA]."],
  moa: "Polymer lubricants and humectant support the tear film [UNVERIFIED-KNOWLEDGE].",
  pk: ["As needed [FDA]."],
  ind: { adult: ["Burning and irritation from dry eye; protectant [FDA]."], paed: ["Generally safe [UNVERIFIED-KNOWLEDGE]."] },
  adult: [["Dry eye", "1–2 drops in the affected eye(s) as needed [FDA]."]],
  paed: { tiers: ["As adults [UNVERIFIED-KNOWLEDGE]."], transition: "Same.", calcNote: "Topical; no calculator." },
  adj: {},
  tox: { human: "None significant [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "None needed [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Do not use if the solution changes colour or is cloudy [UNVERIFIED-KNOWLEDGE]."],
  ae: { common: ["Brief blurring [UNVERIFIED-KNOWLEDGE]."], serious: [] },
  monitor: ["Eye pain, vision change, redness or > 72 h — see a doctor [UNVERIFIED-KNOWLEDGE]."],
  local: notBT("NEML lists carboxymethylcellulose 1% eye drops [BT-NEML]."),
  calc: [],
  sources: [FDA("Lubricant eye drops (glycerin 0.2%, hypromellose 0.2%, PEG 400 1%) — Crocodile Tears", "4df29336-ea0c-0484-e063-6294a90a685a", "2026-03-26"), NEML_SRC],
  dose: { tagline: "Glycerin/hypromellose/PEG 400 tears — 1–2 drops as needed.",
    adult: [{ ind: "Dry eye", text: "1–2 drops prn." }],
    child: [{ ind: "Children", text: "As adults." }] }
});

FDB_M("glycerin-povidone-eye", {
  inn: "Glycerin 0.63% + povidone 0.25% eye drops", atc: "S01XA20", cls: "Artificial tears (OTC)", risk: "Standard",
  linked: ["polyvinyl-alcohol-povidone-eye", "carboxymethylcellulose-glycerin-eye", "glycerin-hypromellose-peg400-eye"],
  forms: ["Eye drops: glycerin 0.63% + povidone 0.25% [FDA]."],
  moa: "Humectant + polymer lubricant [UNVERIFIED-KNOWLEDGE].",
  pk: ["As needed [FDA]."],
  ind: { adult: ["Burning, irritation or dryness of the eye; minor irritation from wind or sun; protectant [FDA]."], paed: ["Generally safe [UNVERIFIED-KNOWLEDGE]."] },
  adult: [["Dry eye", "1–2 drops in the affected eye(s) as needed [FDA]."]],
  paed: { tiers: ["As adults [UNVERIFIED-KNOWLEDGE]."], transition: "Same.", calcNote: "Topical; no calculator." },
  adj: {},
  tox: { human: "None significant [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "None needed [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Sensitivity to any ingredient; solution discoloured or cloudy [FDA]."],
  ae: { common: ["Brief blurring [UNVERIFIED-KNOWLEDGE]."], serious: [] },
  monitor: ["Eye pain, vision change, redness or > 72 h — see a doctor [UNVERIFIED-KNOWLEDGE]."],
  local: notBT("NEML lists carboxymethylcellulose 1% eye drops [BT-NEML]."),
  calc: [],
  sources: [FDA("Lubricant eye drops (glycerin 0.63%, povidone 0.25%) — Caring Mill", "2f735cdf-6530-1adf-e063-6394a90ab16a", "2026-08-16"), NEML_SRC],
  dose: { tagline: "Glycerin/povidone tears — 1–2 drops as needed.",
    adult: [{ ind: "Dry eye", text: "1–2 drops prn." }],
    child: [{ ind: "Children", text: "As adults." }] }
});

FDB_M("dextran-peg400-povidone-tetrahydrozoline-eye", {
  inn: "Tetrahydrozoline 0.05% + dextran 70 0.1% + PEG 400 1% + povidone 1% eye drops (Visine Advanced Relief-type)", atc: "S01GA52", cls: "Ocular decongestant + lubricants (OTC)", risk: "Standard",
  linked: ["tetrahydrozoline-zinc-sulfate-eye", "naphazoline-glycerin-eye", "dextran"],
  forms: ["Eye drops: dextran 70 0.1%, PEG 400 1%, povidone 1%, tetrahydrozoline HCl 0.05% [FDA]."],
  moa: "α-agonist vasoconstriction plus lubricant polymers [UNVERIFIED-KNOWLEDGE].",
  pk: ["Up to 4 times daily [FDA]."],
  ind: { adult: ["Redness from minor eye irritation; lubricant against further irritation or dryness [FDA]."], paed: ["Children: ask a doctor [UNVERIFIED-KNOWLEDGE]."] },
  adult: [["Red, dry eye", "1–2 drops in the affected eye(s) up to 4 times daily [FDA]."]],
  paed: { tiers: ["Ask a doctor; ingestion is dangerous in young children [UNVERIFIED-KNOWLEDGE]."], transition: "Adult use.", calcNote: "Topical; no calculator." },
  adj: { other: "Narrow-angle glaucoma: ask a doctor [UNVERIFIED-KNOWLEDGE]. Overuse causes rebound redness [UNVERIFIED-KNOWLEDGE]." },
  tox: { human: "Ingestion by children: CNS depression, bradycardia, hypotension [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "Supportive; poison centre [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Narrow-angle glaucoma unless advised by a doctor [UNVERIFIED-KNOWLEDGE]."],
  ae: { common: ["Stinging, pupil dilation [UNVERIFIED-KNOWLEDGE]."], serious: ["Rebound redness with overuse [UNVERIFIED-KNOWLEDGE]"] },
  monitor: ["Eye pain, vision change or redness > 72 h — see a doctor [UNVERIFIED-KNOWLEDGE]."],
  local: notBT(),
  calc: [],
  sources: [FDA("Moisturizing Relief eye drops (dextran 70 0.1%, PEG 400 1%, povidone 1%, tetrahydrozoline 0.05%) — Quality Choice", "1fb81759-5931-59c8-e063-6294a90a2277", "2025-12-30"), NEML_SRC],
  dose: { tagline: "Tetrahydrozoline + lubricants eye drops — 1–2 drops up to 4 times daily.",
    adult: [{ ind: "Red, dry eye", text: "1–2 drops up to 4×/day." }],
    child: [{ ind: "Children", text: "Ask a doctor." }] }
});

FDB_M("paracetamol-dextromethorphan-triprolidine", {
  inn: "Paracetamol 325 mg + dextromethorphan 10 mg + triprolidine 1.25 mg caplets (Mucinex Nightshift-type)", atc: "N02BE51", cls: "Night-time cold/flu combination (OTC)", risk: "Moderate",
  linked: ["paracetamol", "dextromethorphan", "triprolidine", "paracetamol-dextromethorphan-doxylamine"],
  forms: ["Caplet: paracetamol 325 mg + dextromethorphan HBr 10 mg + triprolidine HCl 1.25 mg [FDA]."],
  moa: "Analgesic/antipyretic + cough suppressant + sedating H1 antihistamine [UNVERIFIED-KNOWLEDGE].",
  pk: ["Every 4 hours [FDA]."],
  ind: { adult: ["Cold/flu: cough, aches, sore throat, headache, runny nose, sneezing, itchy eyes/nose/throat, fever; helps sleep by controlling cough [FDA]."], paed: ["Under 12 years: do not use [FDA]."] },
  adult: [["Night-time cold/flu (≥ 12 years)", "2 caplets every 4 h; max 8 caplets/24 h [FDA]."]],
  paed: { tiers: ["< 12 years: do not use [FDA]."], transition: "Adult dose from 12 years.", calcNote: "Fixed dose; no calculator." },
  adj: { hepatic: "Liver disease or ≥ 3 drinks/day: ask a doctor [FDA].", other: "Not with MAOIs or within 2 weeks [FDA]. Marked drowsiness — no driving or alcohol [UNVERIFIED-KNOWLEDGE]." },
  tox: { human: "Paracetamol hepatotoxicity; serotonin/anticholinergic toxicity [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "Acetylcysteine by level; supportive [UNVERIFIED-KNOWLEDGE]." },
  contra: ["With other paracetamol-containing drugs [FDA].", "MAOI use within 2 weeks [FDA]."],
  ae: { common: ["Drowsiness, dizziness, dry mouth [UNVERIFIED-KNOWLEDGE]."], serious: ["Severe liver damage > 4 g/day paracetamol [FDA]", "Severe skin reactions [FDA]"] },
  monitor: ["Total daily paracetamol [FDA]."],
  local: notBT(),
  calc: [],
  sources: [FDA("Mucinex Nightshift Cold & Flu caplets (acetaminophen 325 mg, dextromethorphan 10 mg, triprolidine 1.25 mg) — Reckitt", "316b5569-b66f-f30c-e063-6394a90ae147", "2026-10-25"), NEML_SRC],
  dose: { tagline: "Paracetamol/DXM/triprolidine — 2 caplets every 4 h; max 8/day (≥ 12 years); sedating.",
    adult: [{ ind: "Night-time cold/flu", text: "2 caplets q4h; max 8/24 h." }],
    child: [{ ind: "< 12 years", text: "Do not use." }] }
});

/*NEXT*/
})();
