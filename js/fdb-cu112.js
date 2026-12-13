/* Clinical Disease Guide — Drug monograph database, batch CU-112 (13 Dec 2026): see FDB_M records below — current FDA labels (DailyMed set IDs).
   Sources: current FDA labels (DailyMed set IDs) — fixed-dose combination products; shown in the A–Z via fdbExtra.
   Same rules as js/fdb-a2.js. Uses FDB_M from js/fdb-a2.js (must load after it). */
(function () { // CU-112 scope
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

FDB_M("nystatin-triamcinolone", {
  inn: "Nystatin + triamcinolone acetonide (topical)", atc: "D01AA51", cls: "Topical polyene antifungal + corticosteroid", risk: "Standard",
  linked: ["nystatin", "triamcinolone", "betamethasone-clotrimazole"],
  forms: ["Cream and ointment: nystatin 100,000 units + triamcinolone 0.1% per g [UNVERIFIED-KNOWLEDGE]."],
  moa: "Antifungal against Candida plus anti-inflammatory steroid [FDA].",
  pk: ["Topical twice daily [FDA]."],
  ind: { adult: ["Cutaneous candidiasis [FDA]."], paed: ["Studied in children 2 months–12 years [FDA]."] },
  adult: [["Cutaneous candidiasis", "Massage gently into affected areas twice daily; stop if not better after 25 days; no occlusive dressings [FDA]."]],
  paed: { tiers: ["Children: as adults, shortest course; avoid occlusion incl. tight nappies [UNVERIFIED-KNOWLEDGE]."], transition: "Same.", calcNote: "Topical; no calculator." },
  adj: { other: "Avoid prolonged use on face and skin folds (atrophy) [UNVERIFIED-KNOWLEDGE]." },
  tox: { human: "Systemic steroid effects with overuse [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "Stop [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Hypersensitivity to any component [FDA]."],
  ae: { common: ["Burning, itching, irritation, dryness [UNVERIFIED-KNOWLEDGE]."], serious: ["Skin atrophy, striae; HPA suppression in children [UNVERIFIED-KNOWLEDGE]"] },
  monitor: ["Response; stop at 25 days if not improved [FDA]."],
  local: notBT(),
  calc: [],
  sources: [FDA("Nystatin and triamcinolone acetonide cream USP (generic of MYCOLOG-II)", "4c122a83-a66a-15d6-e063-6294a90acfaa", "2026-03-02"), NEML_SRC],
  dose: { tagline: "Nystatin + triamcinolone cream for cutaneous candidiasis — twice daily, stop if not better by 25 days; no occlusion.",
    adult: [{ ind: "Cutaneous candidiasis", text: "Apply BD." }],
    child: [{ ind: "Children", text: "Apply BD, short course." }] }
});

FDB_M("calcipotriol-betamethasone", {
  inn: "Calcipotriol (calcipotriene) + betamethasone dipropionate (topical)", atc: "D05AX52", cls: "Topical vitamin D analogue + potent corticosteroid", risk: "Standard",
  linked: ["calcipotriol", "betamethasone"],
  forms: ["Foam 0.005%/0.064%; ointment, gel and suspension also marketed [FDA]."],
  moa: "Vitamin D-receptor-mediated keratinocyte normalisation plus anti-inflammatory steroid [UNVERIFIED-KNOWLEDGE].",
  pk: ["Once daily [FDA]."],
  ind: { adult: ["Plaque psoriasis [FDA]."], paed: ["Plaque psoriasis 12–17 years [FDA]."] },
  adult: [["Plaque psoriasis (foam)", "Shake; apply once daily to affected areas for up to 4 weeks; max 60 g every 4 days; stop when controlled [FDA]."], ["Avoid", "Face, axillae, groin, atrophic skin; occlusion unless directed [FDA]."]],
  paed: { tiers: ["12–17 years: once daily up to 4 weeks; max 60 g every 4 days [FDA]."], transition: "Same.", calcNote: "Topical; no calculator." },
  adj: { other: "Hypercalcaemia risk if limits exceeded [UNVERIFIED-KNOWLEDGE]." },
  tox: { human: "Hypercalcaemia; HPA suppression [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "Stop; check calcium [UNVERIFIED-KNOWLEDGE]." },
  contra: ["None [FDA]."],
  ae: { common: ["Application-site irritation, pruritus, folliculitis [UNVERIFIED-KNOWLEDGE]."], serious: ["Hypercalcaemia/hypercalciuria [FDA]", "HPA-axis suppression; skin atrophy [FDA]"] },
  monitor: ["Calcium if large areas treated [UNVERIFIED-KNOWLEDGE]."],
  local: notBT(),
  calc: [],
  sources: [FDA("ENSTILAR (calcipotriene and betamethasone dipropionate) foam — LEO", "d1193df2-d53f-4342-bd9d-d9cba7c89709", "2021-10-18"), NEML_SRC],
  dose: { tagline: "Calcipotriol + betamethasone for plaque psoriasis — once daily up to 4 weeks; max 60 g foam per 4 days; ≥ 12 years.",
    adult: [{ ind: "Plaque psoriasis", text: "Once daily ≤ 4 weeks." }],
    child: [{ ind: "12–17 years", text: "As adults." }] }
});

FDB_M("clindamycin-benzoyl-peroxide", {
  inn: "Clindamycin phosphate + benzoyl peroxide (topical)", atc: "D10AF51", cls: "Topical lincosamide + benzoyl peroxide (acne)", risk: "Standard",
  linked: ["clindamycin", "benzoyl-peroxide", "adapalene-benzoyl-peroxide", "clindamycin-adapalene-benzoyl-peroxide"],
  forms: ["Gel clindamycin 1.2% / benzoyl peroxide 3.75% (2.5% and 5% versions also marketed) [FDA]."],
  moa: "Antibacterial against C. acnes; benzoyl peroxide limits resistance [UNVERIFIED-KNOWLEDGE].",
  pk: ["Once daily [FDA]."],
  ind: { adult: ["Acne vulgaris (≥ 12 years) [FDA]."], paed: ["From 12 years [FDA]."] },
  adult: [["Acne", "Wash, dry; pea-sized amount to the face once daily; avoid eyes, mouth, broken skin; > 12 weeks not studied [FDA]."]],
  paed: { tiers: ["≥ 12 years: as adults [FDA]."], transition: "Same.", calcNote: "Topical; no calculator." },
  adj: { other: "Benzoyl peroxide bleaches hair and fabric [UNVERIFIED-KNOWLEDGE]." },
  tox: { human: "Not described [NEP].", animal: LD, manage: "Wash off [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Hypersensitivity to clindamycin, lincomycin, benzoyl peroxide [FDA].", "Regional enteritis, ulcerative colitis or antibiotic-associated colitis [FDA]."],
  ae: { common: ["Erythema, scaling, dryness, burning [UNVERIFIED-KNOWLEDGE]."], serious: ["Colitis incl. C. difficile [FDA]", "Hypersensitivity [FDA]"] },
  monitor: ["Diarrhoea; skin tolerance [FDA]."],
  local: notBT(),
  calc: [],
  sources: [FDA("ONEXTON (clindamycin phosphate and benzoyl peroxide) gel 1.2%/3.75% — Bausch Health", "697e760a-c206-4565-8f4e-a8085e215827", "2025-07-23"), NEML_SRC],
  dose: { tagline: "Clindamycin + benzoyl peroxide acne gel — pea-sized amount once daily to the face (≥ 12 years).",
    adult: [{ ind: "Acne vulgaris", text: "Once daily." }],
    child: [{ ind: "≥ 12 years", text: "Once daily." }] }
});

FDB_M("adapalene-benzoyl-peroxide", {
  inn: "Adapalene + benzoyl peroxide (topical)", atc: "D10AD53", cls: "Topical retinoid + benzoyl peroxide (acne)", risk: "Standard",
  linked: ["adapalene", "benzoyl-peroxide", "clindamycin-benzoyl-peroxide", "clindamycin-adapalene-benzoyl-peroxide"],
  forms: ["Gel adapalene 0.3% / benzoyl peroxide 2.5% (also 0.1%/2.5%) [FDA]."],
  moa: "Retinoid comedolysis plus antibacterial/keratolytic benzoyl peroxide [UNVERIFIED-KNOWLEDGE].",
  pk: ["Once daily [FDA]."],
  ind: { adult: ["Acne vulgaris (≥ 12 years for 0.3%/2.5%) [FDA]."], paed: ["From 12 years (0.3%/2.5%) [FDA]."] },
  adult: [["Acne", "Thin layer to affected face/trunk once daily after washing (pea-sized per facial area); wash hands after [FDA]."]],
  paed: { tiers: ["≥ 12 years: as adults [FDA]."], transition: "Same.", calcNote: "Topical; no calculator." },
  adj: { other: "Avoid sun/UV and waxing on treated skin [UNVERIFIED-KNOWLEDGE]." },
  tox: { human: "Not described [NEP].", animal: LD, manage: "Wash off [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Hypersensitivity to benzoyl peroxide or components [FDA]."],
  ae: { common: ["Dryness, scaling, erythema, burning/stinging [UNVERIFIED-KNOWLEDGE]."], serious: ["Hypersensitivity incl. anaphylaxis (rare) [FDA]"] },
  monitor: ["Skin tolerance [UNVERIFIED-KNOWLEDGE]."],
  local: notBT(),
  calc: [],
  sources: [FDA("Adapalene and benzoyl peroxide gel 0.3%/2.5% (generic of EPIDUO FORTE) — Aurobindo", "25e4ee12-f43a-4c87-9e34-64e91d06a368", "2026-10-21"), NEML_SRC],
  dose: { tagline: "Adapalene + benzoyl peroxide acne gel — thin layer once daily (≥ 12 years).",
    adult: [{ ind: "Acne vulgaris", text: "Once daily." }],
    child: [{ ind: "≥ 12 years", text: "Once daily." }] }
});

FDB_M("tretinoin-benzoyl-peroxide", {
  inn: "Tretinoin + benzoyl peroxide (microencapsulated cream)", atc: "D10AD51", cls: "Topical retinoid + benzoyl peroxide (acne)", risk: "Standard",
  linked: ["tretinoin", "benzoyl-peroxide", "adapalene-benzoyl-peroxide"],
  forms: ["Cream tretinoin 0.1% / benzoyl peroxide 3%, 30 g pump [FDA]."],
  moa: "Microencapsulation lets tretinoin and benzoyl peroxide coexist [UNVERIFIED-KNOWLEDGE].",
  pk: ["Once daily [FDA]."],
  ind: { adult: ["Acne vulgaris [FDA]."], paed: ["From 9 years [FDA]."] },
  adult: [["Acne", "Thin layer once daily to clean dry skin; avoid eyes, lips, nasal creases, mucosa [FDA]."]],
  paed: { tiers: ["≥ 9 years: as adults [FDA]."], transition: "Same.", calcNote: "Topical; no calculator." },
  adj: { other: "Photosensitivity — sun protection [UNVERIFIED-KNOWLEDGE]." },
  tox: { human: "Not described [NEP].", animal: LD, manage: "Wash off [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Serious hypersensitivity to benzoyl peroxide or components [FDA]."],
  ae: { common: ["Application-site pain, dryness, exfoliation, erythema, irritation [UNVERIFIED-KNOWLEDGE]."], serious: ["Hypersensitivity [FDA]"] },
  monitor: ["Skin tolerance [UNVERIFIED-KNOWLEDGE]."],
  local: notBT(),
  calc: [],
  sources: [FDA("TWYNEO (tretinoin and benzoyl peroxide) cream 0.1%/3% — Mayne", "654ae869-5bc0-40b3-a423-dcc3270c05d8", "2025-08-11"), NEML_SRC],
  dose: { tagline: "Tretinoin + benzoyl peroxide acne cream — thin layer once daily (≥ 9 years).",
    adult: [{ ind: "Acne vulgaris", text: "Once daily." }],
    child: [{ ind: "≥ 9 years", text: "Once daily." }] }
});

/*NEXT*/
})();
