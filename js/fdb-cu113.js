/* Clinical Disease Guide — Drug monograph database, batch CU-113 (13 Dec 2026): see FDB_M records below — current FDA labels (DailyMed set IDs).
   Sources: current FDA labels (DailyMed set IDs) — fixed-dose combination products; shown in the A–Z via fdbExtra.
   Same rules as js/fdb-a2.js. Uses FDB_M from js/fdb-a2.js (must load after it). */
(function () { // CU-113 scope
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

FDB_M("clindamycin-tretinoin", {
  inn: "Clindamycin phosphate + tretinoin (topical)", atc: "D10AF51", cls: "Topical lincosamide + retinoid (acne)", risk: "Standard",
  linked: ["clindamycin", "tretinoin", "clindamycin-benzoyl-peroxide"],
  forms: ["Gel clindamycin phosphate 1.2% / tretinoin 0.025% [FDA]."],
  moa: "Antibacterial plus retinoid comedolysis [UNVERIFIED-KNOWLEDGE].",
  pk: ["Once daily at bedtime [FDA]."],
  ind: { adult: ["Acne vulgaris (≥ 12 years) [FDA]."], paed: ["From 12 years [FDA]."] },
  adult: [["Acne", "At bedtime, pea-sized amount dotted on chin, cheeks, nose and forehead, then rubbed over the whole face; avoid eyes, mouth, nasal angles [FDA]."]],
  paed: { tiers: ["≥ 12 years: as adults [FDA]."], transition: "Same.", calcNote: "Topical; no calculator." },
  adj: { other: "Sun protection [UNVERIFIED-KNOWLEDGE]." },
  tox: { human: "Not described [NEP].", animal: LD, manage: "Wash off [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Regional enteritis, ulcerative colitis, or antibiotic-associated colitis [FDA]."],
  ae: { common: ["Dryness, peeling, erythema, burning [UNVERIFIED-KNOWLEDGE]."], serious: ["Colitis incl. C. difficile [FDA]"] },
  monitor: ["Diarrhoea; skin tolerance [UNVERIFIED-KNOWLEDGE]."],
  local: notBT(),
  calc: [],
  sources: [FDA("ZIANA (clindamycin phosphate and tretinoin) gel 1.2%/0.025% — Bausch Health", "78c329f9-f0c9-486d-9e54-0123699fb9e1", "2026-05-15"), NEML_SRC],
  dose: { tagline: "Clindamycin + tretinoin acne gel — pea-sized amount to the whole face at bedtime (≥ 12 years).",
    adult: [{ ind: "Acne vulgaris", text: "Once nightly." }],
    child: [{ ind: "≥ 12 years", text: "Once nightly." }] }
});

FDB_M("halobetasol-tazarotene", {
  inn: "Halobetasol propionate + tazarotene (lotion)", atc: "D05AX", cls: "Super-potent corticosteroid + topical retinoid", risk: "Standard",
  linked: ["tazarotene", "calcipotriol-betamethasone"],
  forms: ["Lotion halobetasol 0.01% / tazarotene 0.045% [FDA]."],
  moa: "Anti-inflammatory steroid plus retinoid normalising keratinocyte differentiation [UNVERIFIED-KNOWLEDGE].",
  pk: ["Once daily [FDA]."],
  ind: { adult: ["Plaque psoriasis in adults [FDA]."], paed: ["Not evaluated < 18 years [FDA]."] },
  adult: [["Plaque psoriasis", "Thin layer once daily to affected areas only; ≤ ~50 g/week; no occlusion [FDA]."]],
  paed: { tiers: ["Not evaluated [FDA]."], transition: "Adults.", calcNote: "Topical; no calculator." },
  adj: { preg: "Contraindicated in pregnancy — negative test before, contraception during [FDA]." },
  tox: { human: "HPA suppression with overuse [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "Stop [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Pregnancy [FDA]."],
  ae: { common: ["Contact dermatitis, application-site pain, folliculitis, skin atrophy, excoriation [UNVERIFIED-KNOWLEDGE]."], serious: ["Embryo-fetal toxicity (tazarotene) [FDA]", "HPA-axis suppression [FDA]"] },
  monitor: ["Pregnancy test; HPA if large areas [UNVERIFIED-KNOWLEDGE]."],
  local: notBT(),
  calc: [],
  sources: [FDA("DUOBRII (halobetasol propionate and tazarotene) lotion — Bausch Health", "b3f0cdc0-69fd-43d1-baf2-d776a3a20715", "2020-01-01"), NEML_SRC],
  dose: { tagline: "Halobetasol + tazarotene lotion for psoriasis — once daily, ≤ 50 g/week; contraindicated in pregnancy.",
    adult: [{ ind: "Plaque psoriasis", text: "Once daily; ≤ 50 g/week." }],
    child: [{ ind: "—", text: "Not evaluated." }] }
});

FDB_M("fluocinolone-hydroquinone-tretinoin", {
  inn: "Fluocinolone acetonide + hydroquinone + tretinoin (triple cream)", atc: "D11AX", cls: "Corticosteroid + depigmenting agent + retinoid", risk: "Standard",
  linked: ["fluocinolone-acetonide", "hydroquinone", "tretinoin"],
  forms: ["Cream fluocinolone 0.01% / hydroquinone 4% / tretinoin 0.05% [FDA]."],
  moa: "Hydroquinone blocks melanin synthesis; tretinoin and steroid enhance effect and limit irritation [UNVERIFIED-KNOWLEDGE].",
  pk: ["Once nightly [FDA]."],
  ind: { adult: ["Short-term treatment of moderate–severe facial melasma, with sun avoidance and sunscreen [FDA]."], paed: ["Not established [FDA]."] },
  adult: [["Melasma", "Thin film once daily ≥ 30 min before bedtime to patches plus ~½ inch of surrounding skin; stop when controlled (studied to 8 weeks) [FDA]."], ["Daytime", "Broad-spectrum sunscreen and sun avoidance [FDA]."]],
  paed: { tiers: ["Not established [FDA]."], transition: "Adults.", calcNote: "Topical; no calculator." },
  adj: { preg: "Avoid in pregnancy (tretinoin) [UNVERIFIED-KNOWLEDGE]." },
  tox: { human: "Not described [NEP].", animal: LD, manage: "Stop [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Hypersensitivity to the product or components [FDA]."],
  ae: { common: ["Erythema, desquamation, burning, dryness, pruritus [UNVERIFIED-KNOWLEDGE]."], serious: ["Exogenous ochronosis (hydroquinone) [FDA]", "Skin atrophy, telangiectasia; sulfite allergy [FDA]"] },
  monitor: ["Skin for ochronosis; limit course length [UNVERIFIED-KNOWLEDGE]."],
  local: notBT(),
  calc: [],
  sources: [FDA("TRI-LUMA (fluocinolone acetonide, hydroquinone, tretinoin) cream — Galderma", "a35fa709-5eb5-4429-b38f-f1e0019bf0ee", "2024-10-24"), NEML_SRC],
  dose: { tagline: "Triple cream for facial melasma — thin film nightly, short courses, with strict sun protection.",
    adult: [{ ind: "Melasma (face)", text: "Once nightly, short-term." }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("erythromycin-benzoyl-peroxide", {
  inn: "Erythromycin + benzoyl peroxide (topical gel)", atc: "D10AF52", cls: "Topical macrolide + benzoyl peroxide (acne)", risk: "Standard",
  linked: ["erythromycin", "benzoyl-peroxide", "clindamycin-benzoyl-peroxide"],
  forms: ["Gel erythromycin 3% / benzoyl peroxide 5% (pharmacist-compounded kit; refrigerate) [UNVERIFIED-KNOWLEDGE]."],
  moa: "Antibacterial plus benzoyl peroxide [UNVERIFIED-KNOWLEDGE].",
  pk: ["Twice daily [FDA]."],
  ind: { adult: ["Acne vulgaris [FDA]."], paed: ["Not established < 12 years [FDA]."] },
  adult: [["Acne", "Apply twice daily (morning and evening) to washed, dried affected skin [FDA]."]],
  paed: { tiers: ["≥ 12 years: as adults [UNVERIFIED-KNOWLEDGE]."], transition: "Same.", calcNote: "Topical; no calculator." },
  adj: { other: "Bleaches fabric and hair [UNVERIFIED-KNOWLEDGE]." },
  tox: { human: "Not described [NEP].", animal: LD, manage: "Wash off [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Hypersensitivity to any component [FDA]."],
  ae: { common: ["Dryness, erythema, burning, peeling [UNVERIFIED-KNOWLEDGE]."], serious: ["Colitis (rare with topical) [UNVERIFIED-KNOWLEDGE]"] },
  monitor: ["Skin tolerance [UNVERIFIED-KNOWLEDGE]."],
  local: notBT(),
  calc: [],
  sources: [FDA("Erythromycin and benzoyl peroxide topical gel USP (generic of BENZAMYCIN) — Rising", "d449d7e2-5c25-406d-87ab-30809d292476", "2025-09-05"), NEML_SRC],
  dose: { tagline: "Erythromycin + benzoyl peroxide acne gel — twice daily to washed skin.",
    adult: [{ ind: "Acne vulgaris", text: "BD." }],
    child: [{ ind: "≥ 12 years", text: "BD." }] }
});

FDB_M("clindamycin-adapalene-benzoyl-peroxide", {
  inn: "Clindamycin phosphate + adapalene + benzoyl peroxide (topical gel)", atc: "D10AD", cls: "Triple-combination acne gel", risk: "Standard",
  linked: ["clindamycin", "adapalene", "benzoyl-peroxide", "adapalene-benzoyl-peroxide", "clindamycin-benzoyl-peroxide"],
  forms: ["Gel clindamycin phosphate 1.2% / adapalene 0.15% / benzoyl peroxide 3.1% [FDA]."],
  moa: "Antibacterial + retinoid + benzoyl peroxide [FDA].",
  pk: ["Once daily [FDA]."],
  ind: { adult: ["Acne vulgaris (≥ 12 years) [FDA]."], paed: ["From 12 years [FDA]."] },
  adult: [["Acne", "Thin layer once daily to clean dry skin; avoid eyes, mouth, nasal creases, broken or sunburnt skin [FDA]."]],
  paed: { tiers: ["≥ 12 years: as adults [FDA]."], transition: "Same.", calcNote: "Topical; no calculator." },
  adj: { other: "Sun protection [UNVERIFIED-KNOWLEDGE]." },
  tox: { human: "Not described [NEP].", animal: LD, manage: "Wash off [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Hypersensitivity to clindamycin, adapalene, benzoyl peroxide, lincomycin [FDA].", "Regional enteritis, ulcerative colitis, antibiotic-associated colitis [FDA]."],
  ae: { common: ["Application-site pain, dryness, irritation, erythema [UNVERIFIED-KNOWLEDGE]."], serious: ["Colitis incl. C. difficile [FDA]", "Hypersensitivity [FDA]"] },
  monitor: ["Diarrhoea; skin tolerance [UNVERIFIED-KNOWLEDGE]."],
  local: notBT(),
  calc: [],
  sources: [FDA("CABTREO (clindamycin phosphate, adapalene, benzoyl peroxide) gel — Bausch Health", "9468da0f-9978-4c58-8135-0274c3415084", "2025-04-24"), NEML_SRC],
  dose: { tagline: "Triple acne gel (clindamycin + adapalene + benzoyl peroxide) — thin layer once daily (≥ 12 years).",
    adult: [{ ind: "Acne vulgaris", text: "Once daily." }],
    child: [{ ind: "≥ 12 years", text: "Once daily." }] }
});

/*NEXT*/
})();
