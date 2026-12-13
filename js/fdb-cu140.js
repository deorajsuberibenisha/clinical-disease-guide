/* Clinical Disease Guide — Drug monograph database, batch CU-140 (13 Dec 2026): see FDB_M records below — astringent, lozenge, skin protectant and topical analgesics.
   Sources: current FDA labels (DailyMed set IDs) and WHO guidance where no FDA label exists; shown in the A–Z via fdbExtra.
   Same rules as js/fdb-a2.js. Uses FDB_M from js/fdb-a2.js (must load after it). */
(function () { // CU-140 scope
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

FDB_M("aluminium-acetate", {
  inn: "Aluminium acetate (Burow's solution) — from aluminium sulfate + calcium acetate powder packets (Domeboro-type)", atc: "D11AX", cls: "Astringent wet dressing (OTC)", risk: "Standard",
  linked: ["calamine", "potassium-permanganate", "colloidal-oatmeal"],
  forms: ["Powder packet: aluminium sulfate tetradecahydrate 1347 mg + calcium acetate monohydrate 952 mg; dissolved in water they form aluminium acetate [FDA]."],
  moa: "Astringent — precipitates proteins, dries weeping lesions, soothes [UNVERIFIED-KNOWLEDGE].",
  pk: ["Topical [FDA]."],
  ind: { adult: ["Minor skin irritation from poison ivy/oak/sumac, insect bites, athlete's foot, rashes from soaps, detergents, cosmetics or jewellery (weeping dermatitis) [FDA]."], paed: ["Used in children [UNVERIFIED-KNOWLEDGE]."] },
  adult: [["Soak", "Dissolve 1–3 packets in a pint (≈ 470 mL) of cool or warm water (= 0.16%, 0.32%, 0.48% aluminium acetate). Soak 15–30 min, up to 3 times daily; discard after each use [FDA]."],
    ["Compress / wet dressing", "Soak a soft cloth; apply loosely 15–30 min; repeat as needed; do not cover with plastic [FDA]."]],
  paed: { tiers: ["As adults [UNVERIFIED-KNOWLEDGE]."], transition: "Same.", calcNote: "Dilution by packets; no calculator." },
  adj: { other: "Long soaking may over-dry the skin [FDA]." },
  tox: { human: "If swallowed get medical help [FDA].", animal: LD, manage: "Supportive [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Eyes (rinse if contact) [FDA]."],
  ae: { common: ["Dryness [FDA]."], serious: [] },
  monitor: ["Stop if worse or lasting > 7 days [FDA]."],
  local: notBT(),
  calc: [],
  sources: [FDA("Domeboro soothing soak (aluminum sulfate tetradecahydrate + calcium acetate monohydrate) — OTC", "28c39200-2f7c-954b-3ce7-7349b2738812", "2024-12-12"), NEML_SRC],
  dose: { tagline: "Burow's (aluminium acetate) — 1–3 packets per pint of water; soak or compress 15–30 min up to 3 times daily.",
    adult: [{ ind: "Weeping dermatitis", text: "Soak/compress 15–30 min, up to 3×/day." }],
    child: [{ ind: "Weeping dermatitis", text: "As adults." }] }
});

FDB_M("menthol", {
  inn: "Menthol (lozenges / cough drops)", atc: "R05X", cls: "Oral anaesthetic / antitussive (OTC)", risk: "Standard",
  linked: ["camphor-menthol", "benzocaine-menthol", "dextromethorphan", "lidocaine-menthol"],
  forms: ["Lozenges/cough drops menthol 1–10 mg (e.g. 7.5 mg); also topical gels and rubs [FDA]."],
  moa: "Activates TRPM8 cold receptors — cooling, mild local anaesthetic and cough-reflex damping [UNVERIFIED-KNOWLEDGE].",
  pk: ["Dissolve slowly in the mouth [FDA]."],
  ind: { adult: ["Temporary relief of cough from a cold and minor sore throat irritation [FDA]."], paed: ["From 5 years [FDA]."] },
  adult: [["Cough / sore throat (≥ 5 years)", "Dissolve 1 lozenge (e.g. 7.5 mg) slowly in the mouth every 2 h as needed [FDA]."]],
  paed: { tiers: ["≥ 5 years: as adults [FDA].", "< 5 years: ask a doctor (choking risk) [FDA]."], transition: "Same.", calcNote: "Fixed lozenge; no calculator." },
  adj: { other: "Sugar-containing lozenges: diabetes [UNVERIFIED-KNOWLEDGE]." },
  tox: { human: "Large ingestions: GI upset, drowsiness; ataxia rarely [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "Supportive [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Children < 5 years without medical advice [FDA]."],
  ae: { common: ["Mouth irritation [UNVERIFIED-KNOWLEDGE]."], serious: [] },
  monitor: ["See a doctor if sore throat is severe, lasts > 2 days, or comes with fever, headache, rash, swelling, nausea or vomiting; cough > 7 days [FDA]."],
  local: notBT(),
  calc: [],
  sources: [FDA("Honey lemon cough drops (menthol 7.5 mg) — OTC", "0028be18-5162-ff51-e063-6294a90ae517", "2026-12-03"), NEML_SRC],
  dose: { tagline: "Menthol lozenge — 1 dissolved slowly every 2 h as needed (≥ 5 years).",
    adult: [{ ind: "Cough / sore throat", text: "1 lozenge every 2 h as needed." }],
    child: [{ ind: "≥ 5 years", text: "As adults." }, { ind: "< 5 years", text: "Ask a doctor." }] }
});

FDB_M("zinc-oxide", {
  inn: "Zinc oxide 10–40% paste/ointment (nappy-rash skin protectant)", atc: "D02AB", cls: "Skin protectant (OTC)", risk: "Standard",
  linked: ["calamine", "white-soft-paraffin", "lanolin", "miconazole-zinc-oxide", "colloidal-oatmeal"],
  forms: ["Paste/ointment zinc oxide 10–40% (e.g. 40% maximum-strength paste) [FDA]."],
  moa: "Occlusive barrier with mild astringent/antiseptic action [UNVERIFIED-KNOWLEDGE].",
  pk: ["Topical [FDA]."],
  ind: { adult: ["Treatment and prevention of nappy (diaper) rash; protects chafed skin and seals out wetness [FDA]."], paed: ["Infants — main use [FDA]."] },
  adult: [["Chafed / macerated skin", "Clean, dry, then apply liberally as often as needed [FDA]."]],
  paed: { tiers: ["Nappy rash: change wet nappies promptly, clean and dry, apply liberally at each change, especially at bedtime [FDA]."], transition: "Same.", calcNote: "Topical; no calculator." },
  adj: { other: "Candida nappy rash (satellite lesions) needs an antifungal [UNVERIFIED-KNOWLEDGE]." },
  tox: { human: "If swallowed get medical help [FDA].", animal: LD, manage: "Supportive [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Eyes [FDA]."],
  ae: { common: ["Rare irritation [UNVERIFIED-KNOWLEDGE]."], serious: [] },
  monitor: ["Stop and see a doctor if worse, lasting > 7 days, or recurring [FDA]."],
  local: notBT(),
  calc: [],
  sources: [FDA("Desitin Maximum Strength (zinc oxide 40%) diaper rash paste — OTC", "1590101a-c968-fca5-e063-6394a90a7ccc", "2025-02-28"), NEML_SRC],
  dose: { tagline: "Zinc oxide paste — apply liberally at every nappy change for nappy rash.",
    adult: [{ ind: "Chafed skin", text: "Apply as often as needed." }],
    child: [{ ind: "Nappy rash", text: "Each nappy change." }] }
});

FDB_M("lidocaine-menthol", {
  inn: "Lidocaine 4% + menthol 1% patch (OTC)", atc: "N01BB52", cls: "Topical local anaesthetic + counter-irritant", risk: "Standard",
  linked: ["lidocaine", "menthol", "methyl-salicylate-menthol"],
  forms: ["Patch: lidocaine 4% + menthol 1% (also creams/roll-ons with similar strengths) [FDA]."],
  moa: "Lidocaine blocks sodium channels in skin nerve endings; menthol gives cooling counter-irritation [UNVERIFIED-KNOWLEDGE].",
  pk: ["Topical; low systemic absorption from one patch [UNVERIFIED-KNOWLEDGE]."],
  ind: { adult: ["Temporary relief of local pain [FDA]."], paed: ["Children: consult a doctor [FDA]."] },
  adult: [["Local pain", "Apply 1 patch to intact skin for up to 12 h; not more than 1 patch every 24 h [FDA]."]],
  paed: { tiers: ["Children: consult a doctor [FDA]."], transition: "Adults.", calcNote: "Fixed patch; no calculator." },
  adj: { other: "Intact skin only; no heat pads [UNVERIFIED-KNOWLEDGE]." },
  tox: { human: "Lidocaine systemic toxicity if many patches or chewed by a child [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "Remove patches; supportive; lipid emulsion for severe LA toxicity [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Allergy or sensitivity to lidocaine or menthol [FDA].", "Broken skin; reuse of patches [FDA]."],
  ae: { common: ["Local redness, irritation [UNVERIFIED-KNOWLEDGE]."], serious: ["Rare burns [UNVERIFIED-KNOWLEDGE]"] },
  monitor: ["Wash hands after handling; avoid eyes [FDA]."],
  local: notBT(),
  calc: [],
  sources: [FDA("LidoPatch Pain Relief (lidocaine 4%, menthol 1%) — OTC", "07289aa1-43ed-df31-e063-6394a90a764a", "2026-11-30"), NEML_SRC],
  dose: { tagline: "Lidocaine 4% / menthol 1% patch — 1 patch up to 12 h; max 1 per 24 h.",
    adult: [{ ind: "Local pain", text: "1 patch ≤ 12 h; max 1/24 h." }],
    child: [{ ind: "Children", text: "Consult a doctor." }] }
});

FDB_M("methyl-salicylate-menthol", {
  inn: "Methyl salicylate + menthol rub (e.g. 29.95% / 13.5%; Bengay-type)", atc: "M02AC", cls: "Counter-irritant external analgesic (OTC)", risk: "Moderate",
  linked: ["methyl-salicylate", "menthol", "camphor-menthol", "methyl-salicylate-menthol-camphor"],
  forms: ["Balm/cream: methyl salicylate 10–30% + menthol up to 16% (e.g. 29.95% / 13.5%) [FDA]."],
  moa: "Counter-irritation (menthol cooling, methyl salicylate warming) with some local salicylate effect [UNVERIFIED-KNOWLEDGE].",
  pk: ["Methyl salicylate is absorbed through skin [UNVERIFIED-KNOWLEDGE]."],
  ind: { adult: ["Temporary relief of minor muscle and joint aches (backache, arthritis, strains, bruises, sprains) [FDA]."], paed: ["From 2 years [FDA]."] },
  adult: [["Aches", "Apply to the affected area not more than 3–4 times daily [FDA]."]],
  paed: { tiers: ["≥ 2 years: as adults [FDA].", "< 2 years: do not use [FDA]."], transition: "Same.", calcNote: "Topical; no calculator." },
  adj: { other: "Anticoagulants (warfarin): extensive use can raise INR [UNVERIFIED-KNOWLEDGE]. Aspirin allergy: ask a doctor [UNVERIFIED-KNOWLEDGE]." },
  tox: { human: "Methyl salicylate ingestion is very toxic (1 teaspoon of oil of wintergreen ≈ 7 g aspirin) — salicylism, death in children [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "Salicylate management: charcoal, alkalinisation, haemodialysis [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Children < 2 years [FDA].", "Eyes, mucous membranes, wounds, damaged skin; tight bandaging [FDA]."],
  ae: { common: ["Skin irritation [FDA]."], serious: ["Chemical burns with heat or occlusion [UNVERIFIED-KNOWLEDGE]", "Salicylate toxicity if ingested [UNVERIFIED-KNOWLEDGE]"] },
  monitor: ["Stop if excessive irritation; doctor if > 7 days [FDA]."],
  local: notBT(),
  calc: [],
  sources: [FDA("Eagle Brand Muscular Balm (menthol 13.5%, methyl salicylate 29.95%) — OTC", "0822bcde-a8ad-be95-e063-6294a90ad208", "2026-08-19"), NEML_SRC],
  dose: { tagline: "Methyl salicylate/menthol rub — up to 3–4 times daily; not < 2 years; never swallow.",
    adult: [{ ind: "Aches", text: "Up to 3–4 times daily." }],
    child: [{ ind: "≥ 2 years", text: "Up to 3–4 times daily." }] }
});

/*NEXT*/
})();
