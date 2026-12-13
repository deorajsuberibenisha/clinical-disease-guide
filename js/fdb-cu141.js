/* Clinical Disease Guide — Drug monograph database, batch CU-141 (13 Dec 2026): see FDB_M records below — OTC topical analgesics, itch products and oral analgesic combinations.
   Sources: current FDA labels (DailyMed set IDs) and WHO guidance where no FDA label exists; shown in the A–Z via fdbExtra.
   Same rules as js/fdb-a2.js. Uses FDB_M from js/fdb-a2.js (must load after it). */
(function () { // CU-141 scope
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

FDB_M("methyl-salicylate-menthol-camphor", {
  inn: "Methyl salicylate + menthol + camphor rub (e.g. 10% / 1.9% / 6%)", atc: "M02AC", cls: "Counter-irritant external analgesic (OTC)", risk: "Moderate",
  linked: ["methyl-salicylate-menthol", "camphor-menthol", "methyl-salicylate", "menthol"],
  forms: ["Cream/balm: e.g. camphor 6% + menthol 1.9% + methyl salicylate 10% [FDA]; other ratios exist (camphor ≤ 11%) [UNVERIFIED-KNOWLEDGE]."],
  moa: "Counter-irritation (cooling/warming) with local salicylate [UNVERIFIED-KNOWLEDGE].",
  pk: ["Methyl salicylate and camphor are absorbed through skin [UNVERIFIED-KNOWLEDGE]."],
  ind: { adult: ["Temporary relief of minor muscle and joint aches (backache, arthritis, strains, bruises, sprains) [FDA]."], paed: ["Not < 12 years (this product); ask a doctor [FDA]."] },
  adult: [["Aches (> 12 years)", "Apply not more than 3–4 times daily [FDA]."]],
  paed: { tiers: ["< 12 years: do not use / ask a doctor [FDA]."], transition: "Adult use from 12 years.", calcNote: "Topical; no calculator." },
  adj: { other: "Pregnancy, breastfeeding, sensitive skin: ask a health professional [FDA]. Warfarin: INR may rise [UNVERIFIED-KNOWLEDGE]." },
  tox: { human: "Ingestion: salicylism and camphor seizures [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "Salicylate management; benzodiazepines for seizures [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Wounds or damaged skin; with a heating pad; children < 12 years [FDA]."],
  ae: { common: ["Skin irritation [UNVERIFIED-KNOWLEDGE]."], serious: ["Burns with heat or occlusion [UNVERIFIED-KNOWLEDGE]"] },
  monitor: ["Doctor if worse or > 7 days [FDA]."],
  local: notBT(),
  calc: [],
  sources: [FDA("Calmadol arthritis cream (camphor 6%, menthol 1.9%, methyl salicylate 10%) — OTC", "31b7f84e-8b66-4d31-8e9c-279d0af2fe64", "2026-11-10"), NEML_SRC],
  dose: { tagline: "Methyl salicylate/menthol/camphor rub — up to 3–4 times daily (> 12 years); no heating pad.",
    adult: [{ ind: "Aches", text: "Up to 3–4 times daily." }],
    child: [{ ind: "< 12 years", text: "Do not use." }] }
});

FDB_M("aspirin-caffeine", {
  inn: "Aspirin 845 mg + caffeine 65 mg powder (BC-type)", atc: "N02BA51", cls: "Salicylate analgesic + methylxanthine (OTC)", risk: "Moderate",
  linked: ["aspirin", "caffeine", "paracetamol-aspirin-caffeine"],
  forms: ["Oral powder sachet: aspirin 845 mg + caffeine 65 mg [FDA]."],
  moa: "COX inhibition (analgesia) plus caffeine as an analgesic adjuvant [UNVERIFIED-KNOWLEDGE].",
  pk: ["Every 6 h [FDA]."],
  ind: { adult: ["Minor aches and pains: headache, backache, minor arthritis pain, cold, muscle aches, toothache, menstrual cramps [FDA]."], paed: ["< 12 years: ask a doctor; not in children/teenagers with chickenpox or flu-like illness (Reye) [FDA]."] },
  adult: [["Pain (≥ 12 years)", "1 powder on the tongue (or stirred in water) with a full glass of water every 6 h while symptoms persist; max 4 powders in 24 h [FDA]."]],
  paed: { tiers: ["< 12 years: ask a doctor [FDA].", "Viral illness in children/teenagers: do not use (Reye syndrome) [FDA]."], transition: "Adult dose from 12 years.", calcNote: "Fixed dose; no calculator." },
  adj: { renal: "Avoid in significant renal impairment [UNVERIFIED-KNOWLEDGE].", other: "Stomach-bleeding risk: age ≥ 60, ulcers, anticoagulants/steroids, other NSAIDs, ≥ 3 drinks/day [FDA]." },
  tox: { human: "Salicylism: tinnitus, vomiting, hyperventilation, metabolic acidosis [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "Charcoal, urinary alkalinisation, haemodialysis for severe cases [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Allergic reaction to aspirin or any other pain reliever/fever reducer [FDA]."],
  ae: { common: ["Dyspepsia, nausea, nervousness, insomnia (caffeine) [UNVERIFIED-KNOWLEDGE]."], serious: ["Severe allergic reaction (hives, facial swelling, asthma, shock) [FDA]", "Stomach bleeding [FDA]", "Reye syndrome [FDA]"] },
  monitor: ["Doctor if pain > 10 days or fever > 3 days [UNVERIFIED-KNOWLEDGE]."],
  local: notBT(),
  calc: [],
  sources: [FDA("BC powder (aspirin 845 mg, caffeine 65 mg) — OTC", "c5fa6660-a549-49ff-ac2b-5799afa22ec5", "2026-04-24"), NEML_SRC],
  dose: { tagline: "Aspirin/caffeine 845/65 mg powder — 1 every 6 h with water; max 4/24 h (≥ 12 years).",
    adult: [{ ind: "Pain", text: "1 powder every 6 h; max 4/day." }],
    child: [{ ind: "< 12 years", text: "Ask a doctor; avoid with viral illness." }] }
});

FDB_M("diphenhydramine-zinc-acetate", {
  inn: "Diphenhydramine 2% + zinc acetate 0.1% topical (Benadryl Itch-type)", atc: "D04AA32", cls: "Topical antihistamine/analgesic + skin protectant (OTC)", risk: "Standard",
  linked: ["diphenhydramine", "zinc-acetate", "pramocaine-zinc-acetate", "calamine"],
  forms: ["Cream/gel/spray/stick: diphenhydramine HCl 2% + zinc acetate 0.1% [FDA]."],
  moa: "Local H1 blockade and anaesthetic effect; zinc acetate astringent [UNVERIFIED-KNOWLEDGE].",
  pk: ["Topical; absorbed through broken skin (toxicity reported with large areas) [UNVERIFIED-KNOWLEDGE]."],
  ind: { adult: ["Pain and itch of insect bites, minor burns, cuts, sunburn, scrapes, minor irritation; dries oozing of poison ivy/oak/sumac [FDA]."], paed: ["From 2 years [FDA]."] },
  adult: [["Itch / minor skin pain", "Apply to the affected area not more than 3–4 times daily [FDA]."]],
  paed: { tiers: ["≥ 2 years: as adults [FDA].", "< 2 years: ask a doctor [FDA]."], transition: "Same.", calcNote: "Topical; no calculator." },
  adj: { other: "Chickenpox or measles: ask a doctor first (systemic absorption, delirium in children) [FDA]." },
  tox: { human: "Anticholinergic toxicity with large areas or combined oral diphenhydramine [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "Supportive [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Large areas of the body [FDA].", "With any other diphenhydramine product, even oral [FDA]."],
  ae: { common: ["Local irritation; contact sensitisation [UNVERIFIED-KNOWLEDGE]."], serious: ["Anticholinergic delirium in children (large area use) [UNVERIFIED-KNOWLEDGE]"] },
  monitor: ["Doctor if worse or > 7 days [FDA]."],
  local: notBT(),
  calc: [],
  sources: [FDA("Itch and pain relief stick (diphenhydramine HCl 2%, zinc acetate 0.1%) — OTC", "236415fc-f923-4a82-b54a-ecaf666dd2e0", "2026-11-06"), NEML_SRC],
  dose: { tagline: "Diphenhydramine 2% / zinc acetate 0.1% — up to 3–4 times daily on small areas (≥ 2 years); no other diphenhydramine.",
    adult: [{ ind: "Itch", text: "Up to 3–4 times daily." }],
    child: [{ ind: "≥ 2 years", text: "Up to 3–4 times daily." }] }
});

FDB_M("pramocaine-zinc-acetate", {
  inn: "Pramocaine (pramoxine) 1% + zinc acetate 0.1–0.12% topical", atc: "D04AB07", cls: "Topical anaesthetic + skin protectant (OTC)", risk: "Standard",
  linked: ["pramocaine", "zinc-acetate", "diphenhydramine-zinc-acetate", "calamine"],
  forms: ["Spray/lotion/cream: pramoxine HCl 1% + zinc acetate 0.12% (or 0.1%) [FDA]."],
  moa: "Pramocaine is a non-ester, non-amide surface anaesthetic; zinc acetate dries weeping skin [UNVERIFIED-KNOWLEDGE].",
  pk: ["Topical [FDA]."],
  ind: { adult: ["Pain and itch of poison ivy/oak/sumac, insect bites, minor skin irritation; dries oozing and weeping [FDA]."], paed: ["From 2 years [FDA]."] },
  adult: [["Itch / weeping rash", "Wash and pat dry; apply liberally not more than 3–4 times daily [FDA]."]],
  paed: { tiers: ["≥ 2 years: as adults [FDA].", "< 2 years: consult a doctor [FDA]."], transition: "Same.", calcNote: "Topical; no calculator." },
  adj: { other: "Not on large areas [FDA]." },
  tox: { human: "Low toxicity; if swallowed get medical help [FDA].", animal: LD, manage: "Supportive [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Large areas of the body [FDA].", "Eyes [FDA]."],
  ae: { common: ["Stinging, irritation [UNVERIFIED-KNOWLEDGE]."], serious: [] },
  monitor: ["Doctor if worse or > 7 days [FDA]."],
  local: notBT(),
  calc: [],
  sources: [FDA("Ivarest Poison Ivy Itch spray (pramoxine HCl 1%, zinc acetate 0.12%) — OTC", "e1eaa3e7-12ab-4b7b-b1b0-77ab07b76a2a", "2024-12-11"), NEML_SRC],
  dose: { tagline: "Pramocaine 1% / zinc acetate — up to 3–4 times daily for poison ivy, bites, itch (≥ 2 years).",
    adult: [{ ind: "Itch", text: "Up to 3–4 times daily." }],
    child: [{ ind: "≥ 2 years", text: "Up to 3–4 times daily." }] }
});

FDB_M("paracetamol-pamabrom-mepyramine", {
  inn: "Paracetamol 500 mg + pamabrom 25 mg + mepyramine (pyrilamine) 15 mg (menstrual relief)", atc: "N02BE51", cls: "Analgesic + mild diuretic + antihistamine (OTC)", risk: "Standard",
  linked: ["paracetamol", "mepyramine", "paracetamol-caffeine-mepyramine", "ibuprofen", "mefenamic-acid"],
  forms: ["Caplets: paracetamol 500 mg + pamabrom 25 mg + pyrilamine maleate 15 mg [FDA]."],
  moa: "Paracetamol analgesia; pamabrom (theophylline derivative) mild diuretic for bloating; mepyramine H1 blocker (mild sedation) [UNVERIFIED-KNOWLEDGE].",
  pk: ["Every 6 h [FDA]."],
  ind: { adult: ["Menstrual symptoms: headache, bloating, cramps, backache, muscle aches, irritability, water-weight gain [FDA]."], paed: ["From 12 years; < 12 ask a doctor [FDA]."] },
  adult: [["Menstrual symptoms (≥ 12 years)", "2 caplets with water every 6 h as needed; max 6 caplets in 24 h [FDA]."]],
  paed: { tiers: ["< 12 years: ask a doctor [FDA]."], transition: "Adult dose from 12 years.", calcNote: "Fixed dose; no calculator." },
  adj: { hepatic: "Liver disease or ≥ 3 drinks/day: ask a doctor; total paracetamol ≤ 4 g/day [FDA].", other: "Drowsiness — avoid driving if affected [UNVERIFIED-KNOWLEDGE]." },
  tox: { human: "Paracetamol hepatotoxicity [FDA].", animal: LD, manage: "Acetylcysteine according to paracetamol level [UNVERIFIED-KNOWLEDGE]." },
  contra: ["With any other paracetamol-containing drug [FDA].", "Previous allergy to any ingredient [FDA]."],
  ae: { common: ["Drowsiness, dry mouth [UNVERIFIED-KNOWLEDGE]."], serious: ["Severe liver damage with overdose [FDA]", "Severe skin reactions (paracetamol) [FDA]"] },
  monitor: ["Total daily paracetamol [FDA]."],
  local: notBT(),
  calc: [],
  sources: [FDA("Menstrual pain relief caplets (acetaminophen 500 mg, pamabrom 25 mg, pyrilamine maleate 15 mg) — OTC", "6a945066-7714-45c0-9225-a921879f6a45", "2026-09-29"), NEML_SRC],
  dose: { tagline: "Paracetamol/pamabrom/mepyramine — 2 caplets every 6 h; max 6/24 h (≥ 12 years).",
    adult: [{ ind: "Menstrual symptoms", text: "2 caplets every 6 h; max 6/day." }],
    child: [{ ind: "< 12 years", text: "Ask a doctor." }] }
});

/*NEXT*/
})();
