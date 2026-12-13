/* Clinical Disease Guide — Drug monograph database, batch CU-134 (13 Dec 2026): see FDB_M records below — topical skin, anorectal, eye and mucosal anaesthetic combinations.
   Sources: current FDA labels (DailyMed set IDs) and WHO guidance where no FDA label exists; shown in the A–Z via fdbExtra.
   Same rules as js/fdb-a2.js. Uses FDB_M from js/fdb-a2.js (must load after it). */
(function () { // CU-134 scope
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

const WHO_MAL = ["WHO-GL", "WHO guidelines for malaria — WHO, 2025 (MAGICapp; incl. Annex: dosing of ACTs by body weight)", "https://www.who.int/publications/i/item/guidelines-for-malaria"];
const WHO_HIV = ["WHO-GL", "Consolidated guidelines on HIV prevention, testing, treatment, service delivery and monitoring — WHO, 2021 (with 2025 updates)", "https://www.who.int/publications/i/item/9789240031593"];
const OTC = "OTC monograph product — label 'Drug Facts'; many brands.";

FDB_M("ammonium-lactate", {
  inn: "Ammonium lactate 12% (lactic acid 12% as ammonium lactate; Lac-Hydrin-type)", atc: "D02AE", cls: "Emollient / humectant (alpha-hydroxy acid)", risk: "Standard",
  linked: ["salicylic-acid", "white-soft-paraffin"],
  forms: ["Cream and lotion 12% (pH 4.5–5.5) [FDA]."],
  moa: "Alpha-hydroxy acid humectant; reduces corneocyte cohesion and hydrates the stratum corneum [UNVERIFIED-KNOWLEDGE].",
  pk: ["Topical [FDA]."],
  ind: { adult: ["Ichthyosis vulgaris and xerosis (dry, scaly skin) [FDA]."], paed: ["Established from 2 years [FDA]."] },
  adult: [["Ichthyosis / xerosis", "Apply to affected areas and rub in thoroughly twice daily [FDA]."]],
  paed: { tiers: ["≥ 2 years: as adults [FDA].", "< 2 years: not established [FDA]."], transition: "Same.", calcNote: "Topical; no calculator." },
  adj: { other: "Minimise sun exposure of treated skin [FDA]." },
  tox: { human: "Local irritation [FDA].", animal: LD, manage: "Wash off [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Hypersensitivity to any ingredient [FDA]."],
  ae: { common: ["Rash, erythema, irritation, burning/stinging (10–15%); itching [FDA]."], serious: [] },
  monitor: ["Skin irritation [UNVERIFIED-KNOWLEDGE]."],
  local: notBT(),
  calc: [],
  sources: [FDA("Ammonium lactate cream 12% — Rx", "030e8bd1-0ff3-479f-aa77-16fab701a111", "2026-10-14"), NEML_SRC],
  dose: { tagline: "Ammonium lactate 12% — rub in twice daily for ichthyosis / xerosis (from 2 years).",
    adult: [{ ind: "Ichthyosis / xerosis", text: "Twice daily." }],
    child: [{ ind: "≥ 2 years", text: "Twice daily." }] }
});

FDB_M("aciclovir-hydrocortisone", {
  inn: "Aciclovir 5% + hydrocortisone 1% cream (Xerese)", atc: "D06BB53", cls: "Topical antiviral + corticosteroid", risk: "Standard",
  linked: ["aciclovir", "hydrocortisone", "penciclovir", "docosanol"],
  forms: ["Cream: aciclovir 50 mg + hydrocortisone 10 mg per g [FDA]."],
  moa: "Aciclovir inhibits herpes simplex DNA polymerase; hydrocortisone reduces the inflammatory component [FDA].",
  pk: ["Topical; start in the prodrome [FDA]."],
  ind: { adult: ["Early treatment of recurrent herpes labialis (cold sores) — reduces ulcerative lesions and shortens healing [FDA]."], paed: ["From 6 years [FDA]."] },
  adult: [["Recurrent herpes labialis", "Apply enough to cover the lesion and its margin 5 times daily for 5 days, starting at the first symptoms [FDA]."]],
  paed: { tiers: ["≥ 6 years: as adults [FDA].", "< 6 years: not established [FDA]."], transition: "Same.", calcNote: "Topical; no calculator." },
  adj: { other: "Lips and around the mouth only — not eyes, inside the mouth or nose, or genitals [FDA]. Immunocompromised patients: consider oral antiviral [UNVERIFIED-KNOWLEDGE]." },
  tox: { human: "Not expected topically [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "—" },
  contra: ["None [FDA]."],
  ae: { common: ["Local reactions (< 1%): drying/flaking, burning/tingling, erythema, pigment change [FDA]."], serious: ["Contact sensitisation [FDA]"] },
  monitor: ["Healing; bacterial superinfection [UNVERIFIED-KNOWLEDGE]."],
  local: notBT("The NEML lists aciclovir 3% eye ointment and oral aciclovir [BT-NEML]."),
  calc: [],
  sources: [FDA("XERESE (acyclovir 5% and hydrocortisone 1%) cream — Rx", "3b6ac164-0f1e-4f36-94a1-1fdb07d710f5", "2020-08-03"), NEML_SRC],
  dose: { tagline: "Aciclovir/hydrocortisone cream — 5 times daily for 5 days for cold sores (from 6 years).",
    adult: [{ ind: "Herpes labialis", text: "5 times daily × 5 days." }],
    child: [{ ind: "≥ 6 years", text: "As adults." }] }
});

FDB_M("lidocaine-hydrocortisone", {
  inn: "Lidocaine 3% + hydrocortisone acetate 0.5% (rectal cream kit)", atc: "C05AA01", cls: "Local anaesthetic + corticosteroid (anorectal)", risk: "Standard",
  linked: ["lidocaine", "hydrocortisone", "hydrocortisone-pramoxine", "anti-haemorrhoidal-ointment"],
  forms: ["Cream kit: lidocaine 3% / hydrocortisone acetate 0.5% (7 g tubes with applicators) [FDA]. Other strengths (e.g. 2%/2%, 2.8%/0.55% gel) exist [UNVERIFIED-KNOWLEDGE]."],
  moa: "Sodium-channel block (surface anaesthesia) plus local anti-inflammatory effect [UNVERIFIED-KNOWLEDGE].",
  pk: ["Topical/rectal [FDA]."],
  ind: { adult: ["Itching, pain, soreness and discomfort from haemorrhoids, anal fissures, pruritus ani [FDA]."], paed: ["Not established [FDA]."] },
  adult: [["Haemorrhoids / fissure / pruritus ani", "Apply to the area (externally or with applicator) twice daily; do not use in excess or for prolonged periods in the anal canal [FDA]."]],
  paed: { tiers: ["Not established [FDA]."], transition: "Adults.", calcNote: "Topical; no calculator." },
  adj: { other: "Stop if no response to repeated courses or worsening [FDA]." },
  tox: { human: "Methaemoglobinaemia (local anaesthetic); lidocaine systemic toxicity if swallowed by a child [FDA].", animal: LD, manage: "Methylthioninium chloride for methaemoglobinaemia [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Sensitivity to any ingredient or to amide local anaesthetics [FDA]."],
  ae: { common: ["Transient stinging or burning, blanching, erythema [FDA]."], serious: ["Methaemoglobinaemia [FDA]", "Skin atrophy with prolonged steroid use [UNVERIFIED-KNOWLEDGE]"] },
  monitor: ["Response within 1–2 weeks; rectal bleeding needs assessment [UNVERIFIED-KNOWLEDGE]."],
  local: notBT("The NEML lists an anti-haemorrhoidal ointment with steroid and lidocaine [BT-NEML]."),
  calc: [],
  sources: [FDA("Lidocaine 3% – hydrocortisone 0.5% cream kit (unapproved drug) — Rx", "6aa284d6-0212-4fb5-809d-c721aa6fe2ba", "2026-11-25"), NEML_SRC],
  dose: { tagline: "Lidocaine 3% / hydrocortisone 0.5% — apply twice daily for haemorrhoids/fissure; short courses.",
    adult: [{ ind: "Anorectal symptoms", text: "Twice daily." }],
    child: [{ ind: "Children", text: "Not established." }] }
});

FDB_M("fluorescein-oxybuprocaine", {
  inn: "Fluorescein sodium 0.3% + oxybuprocaine (benoxinate) 0.4% eye drops", atc: "S01JA51", cls: "Diagnostic dye + topical ester anaesthetic", risk: "Standard",
  linked: ["fluorescein", "oxybuprocaine", "proxymetacaine", "tetracaine"],
  forms: ["Ophthalmic solution: fluorescein sodium 2.6 mg/mL (0.3%) + benoxinate hydrochloride 4.4 mg/mL (0.4%) [FDA]."],
  moa: "Fluorescein stains epithelial defects and tear film (disclosing agent); oxybuprocaine blocks corneal nerve conduction [FDA].",
  pk: ["Onset within seconds; anaesthesia lasts about 15–20 min [UNVERIFIED-KNOWLEDGE]."],
  ind: { adult: ["Eye procedures needing a disclosing agent plus topical anaesthesia (e.g. applanation tonometry, corneal foreign body) [FDA]."], paed: ["Established in children [FDA]."] },
  adult: [["Procedure", "1–2 drops in the eye as needed for adequate anaesthesia [FDA]."]],
  paed: { tiers: ["All ages: 1–2 drops as needed [FDA]."], transition: "Same.", calcNote: "Drops; no calculator." },
  adj: { other: "Do not touch or rub the eye for about 20 min after (insensitive cornea) [FDA]. Not for patient self-use [UNVERIFIED-KNOWLEDGE]." },
  tox: { human: "Repeated use/abuse → corneal epithelial toxicity and permanent damage [FDA].", animal: LD, manage: "Stop; protect eye; ophthalmology review [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Hypersensitivity to any component [FDA]."],
  ae: { common: ["Stinging, burning, conjunctival redness [FDA]."], serious: ["Corneal toxicity with prolonged use [FDA]"] },
  monitor: ["Not for repeated dispensing [UNVERIFIED-KNOWLEDGE]."],
  local: notBT(),
  calc: [],
  sources: [FDA("Fluorescein sodium and benoxinate hydrochloride ophthalmic solution 0.3%/0.4% — Rx", "1797c5ef-66c4-4cf8-b62d-b484242be2ee", "2025-05-12"), NEML_SRC],
  dose: { tagline: "Fluorescein/oxybuprocaine drops — 1–2 drops for tonometry or corneal procedures; no rubbing for 20 min.",
    adult: [{ ind: "Eye procedure", text: "1–2 drops as needed." }],
    child: [{ ind: "Eye procedure", text: "1–2 drops as needed." }] }
});

FDB_M("benzocaine-butamben-tetracaine", {
  inn: "Benzocaine 14% + butamben 2% + tetracaine 2% topical spray/liquid/gel (Cetacaine)", atc: "N01BA52", cls: "Topical ester local anaesthetics", risk: "Moderate",
  linked: ["benzocaine", "tetracaine", "lidocaine", "methylthioninium-chloride"],
  forms: ["Spray (about 200 mg product per 1-second spray), liquid and gel: benzocaine 14% / butamben 2% / tetracaine hydrochloride 2% [FDA]."],
  moa: "Ester local anaesthetics block sodium channels; benzocaine acts fast, tetracaine lasts longer [UNVERIFIED-KNOWLEDGE].",
  pk: ["Onset about 30 s; duration about 30–60 min [UNVERIFIED-KNOWLEDGE]."],
  ind: { adult: ["Topical anaesthesia of accessible mucous membranes (not eyes) — pain or gag control for procedures in ear, nose, mouth, pharynx, larynx, trachea, bronchi, oesophagus; vaginal/rectal procedures [FDA]."], paed: ["Contraindicated < 2 years [FDA]."] },
  adult: [["Spray", "Spray for about 1 second or less (≈ 200 mg); spraying > 2 seconds is contraindicated [FDA]."],
    ["Liquid", "200 mg (≈ 0.2 mL) applied directly; > 400 mg (≈ 0.4 mL) contraindicated [FDA]."]],
  paed: { tiers: ["< 2 years: contraindicated [FDA].", "≥ 2 years: use reduced amounts [UNVERIFIED-KNOWLEDGE]."], transition: "Adult amount in adults.", calcNote: "Fixed amount; no calculator." },
  adj: { other: "Higher methaemoglobinaemia risk: G6PD deficiency, congenital methaemoglobinaemia, cardiac/lung disease, infants < 6 months, oxidising drugs [FDA]." },
  tox: { human: "Methaemoglobinaemia (cyanosis, low SpO2 not corrected by oxygen); systemic local-anaesthetic toxicity [FDA].", animal: LD, manage: "Methylthioninium chloride 1–2 mg/kg IV for symptomatic methaemoglobinaemia [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Children < 2 years [FDA].", "Injection; use on the eyes [FDA].", "Large areas of denuded or inflamed tissue [FDA].", "Hypersensitivity; cholinesterase deficiency [FDA].", "Under dentures or cotton rolls (escharotic) [FDA]."],
  ae: { common: ["Local irritation, sensitisation [UNVERIFIED-KNOWLEDGE]."], serious: ["Methaemoglobinaemia [FDA]", "Anaphylaxis to esters [UNVERIFIED-KNOWLEDGE]"] },
  monitor: ["SpO2 and colour after use [UNVERIFIED-KNOWLEDGE]."],
  local: notBT("The NEML lists lidocaine (lignocaine) 10% spray and 4% solution for topical anaesthesia [BT-NEML]."),
  calc: [],
  sources: [FDA("Cetacaine (benzocaine 14%, butamben 2%, tetracaine hydrochloride 2%) topical anesthetic — Rx", "89f262a4-a41b-41d7-806b-61b9b89542f0", "2025-01-10"), NEML_SRC],
  dose: { tagline: "Cetacaine — ≤ 1-second spray (≈ 200 mg) or 0.2 mL liquid; never > 2 s spray or > 0.4 mL; not < 2 years.",
    adult: [{ ind: "Spray", text: "≤ 1 second; max 2 seconds." }, { ind: "Liquid", text: "0.2 mL; max 0.4 mL." }],
    child: [{ ind: "< 2 years", text: "Contraindicated." }] }
});

/*NEXT*/
})();
