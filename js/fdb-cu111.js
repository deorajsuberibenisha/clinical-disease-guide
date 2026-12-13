/* Clinical Disease Guide — Drug monograph database, batch CU-111 (13 Dec 2026): see FDB_M records below — current FDA labels (DailyMed set IDs).
   Sources: current FDA labels (DailyMed set IDs) — fixed-dose combination products; shown in the A–Z via fdbExtra.
   Same rules as js/fdb-a2.js. Uses FDB_M from js/fdb-a2.js (must load after it). */
(function () { // CU-111 scope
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

FDB_M("ciprofloxacin-dexamethasone-ear", {
  inn: "Ciprofloxacin + dexamethasone (otic)", atc: "S02CA06", cls: "Otic fluoroquinolone + corticosteroid", risk: "Standard",
  linked: ["ciprofloxacin", "dexamethasone", "ciprofloxacin-hydrocortisone-ear", "neomycin-polymyxin-hydrocortisone-ear"],
  forms: ["Otic suspension ciprofloxacin 0.3% / dexamethasone 0.1% [FDA]."],
  moa: "Fluoroquinolone antibacterial with corticosteroid [FDA].",
  pk: ["Topical [FDA]."],
  ind: { adult: ["Acute otitis externa [FDA]."], paed: ["Acute otitis media with tympanostomy tubes, and acute otitis externa, from 6 months [FDA]."] },
  adult: [["Otitis externa", "4 drops into the affected ear twice daily for 7 days; warm the bottle in the hand first [FDA]."]],
  paed: { tiers: ["≥ 6 months, AOM with tubes: 4 drops twice daily for 7 days, pump tragus 5 times [FDA].", "≥ 6 months, otitis externa: 4 drops twice daily for 7 days [FDA]."], transition: "Same dose.", calcNote: "Drops; no calculator." },
  adj: { other: "Stop at first rash [UNVERIFIED-KNOWLEDGE]." },
  tox: { human: "Not described [NEP].", animal: LD, manage: "Not applicable [NEP]." },
  contra: ["Hypersensitivity to ciprofloxacin, other quinolones or components [FDA].", "Viral (herpes) or fungal infections of the ear canal [FDA]."],
  ae: { common: ["Ear discomfort/pain, ear pruritus, debris, taste perversion [UNVERIFIED-KNOWLEDGE]."], serious: ["Hypersensitivity; fungal overgrowth with prolonged use [UNVERIFIED-KNOWLEDGE]"] },
  monitor: ["Re-evaluate if no improvement after 1 week [UNVERIFIED-KNOWLEDGE]."],
  local: notBT(),
  calc: [],
  sources: [FDA("Ciprofloxacin and dexamethasone otic suspension (generic of CIPRODEX) — Alembic", "5f69b7b6-6fb8-417a-bc0e-995419b952b7", "2026-10-21"), NEML_SRC],
  dose: { tagline: "Cipro-dex ear drops — 4 drops twice daily for 7 days (otitis externa, or AOM with grommets from 6 months).",
    adult: [{ ind: "Otitis externa", text: "4 drops BD × 7 days." }],
    child: [{ ind: "≥ 6 months (AOM with tubes / AOE)", text: "4 drops BD × 7 days." }] }
});

FDB_M("ciprofloxacin-hydrocortisone-ear", {
  inn: "Ciprofloxacin + hydrocortisone (otic)", atc: "S02CA03", cls: "Otic fluoroquinolone + corticosteroid", risk: "Standard",
  linked: ["ciprofloxacin", "hydrocortisone", "ciprofloxacin-dexamethasone-ear"],
  forms: ["Otic suspension ciprofloxacin 0.2% / hydrocortisone 1% [UNVERIFIED-KNOWLEDGE]."],
  moa: "Fluoroquinolone with corticosteroid [FDA].",
  pk: ["Topical [FDA]."],
  ind: { adult: ["Acute otitis externa (P. aeruginosa, S. aureus, P. mirabilis) [FDA]."], paed: ["From 1 year [FDA]."] },
  adult: [["Otitis externa", "Shake well; 3 drops into the affected ear twice daily for 7 days, ear upward for 30–60 s [FDA]."]],
  paed: { tiers: ["≥ 1 year: 3 drops twice daily for 7 days [FDA]."], transition: "Same dose.", calcNote: "Drops; no calculator." },
  adj: { other: "Non-sterile: do not use with perforated eardrum [FDA]." },
  tox: { human: "Not described [NEP].", animal: LD, manage: "Not applicable [NEP]." },
  contra: ["Hypersensitivity to hydrocortisone, ciprofloxacin or quinolones [FDA].", "Known or suspected tympanic membrane perforation [FDA].", "Viral infections of the ear canal (varicella, herpes simplex) [FDA]."],
  ae: { common: ["Headache, pruritus [UNVERIFIED-KNOWLEDGE]."], serious: ["Hypersensitivity [UNVERIFIED-KNOWLEDGE]"] },
  monitor: ["Re-evaluate if no improvement [UNVERIFIED-KNOWLEDGE]."],
  local: notBT(),
  calc: [],
  sources: [FDA("CIPRO HC OTIC (ciprofloxacin and hydrocortisone) otic suspension", "d2c40b07-dc39-46c6-8ea1-b288589a46d1", "2025-08-18"), NEML_SRC],
  dose: { tagline: "Cipro HC ear drops — 3 drops twice daily for 7 days from 1 year; not with a perforated eardrum.",
    adult: [{ ind: "Acute otitis externa", text: "3 drops BD × 7 days." }],
    child: [{ ind: "≥ 1 year", text: "3 drops BD × 7 days." }] }
});

FDB_M("neomycin-polymyxin-hydrocortisone-ear", {
  inn: "Neomycin + polymyxin B + hydrocortisone (otic)", atc: "S02CA03", cls: "Otic antibiotic + corticosteroid", risk: "Standard",
  linked: ["neomycin", "polymyxin-b", "hydrocortisone", "ciprofloxacin-hydrocortisone-ear"],
  forms: ["Otic solution or suspension: neomycin 3.5 mg + polymyxin B 10,000 units + hydrocortisone 10 mg per mL, 10 mL [UNVERIFIED-KNOWLEDGE]."],
  moa: "Two antibiotics with corticosteroid [FDA].",
  pk: ["Topical, ≤ 10 days [FDA]."],
  ind: { adult: ["Superficial bacterial infections of the external auditory canal [FDA]."], paed: ["Children: 3 drops per dose [FDA]."] },
  adult: [["Otitis externa", "Clean and dry the canal; 4 drops 3–4 times daily; max 10 consecutive days [FDA]."]],
  paed: { tiers: ["Infants and children: 3 drops 3–4 times daily [FDA]."], transition: "4 drops in adults.", calcNote: "Drops; no calculator." },
  adj: { other: "Avoid with perforated eardrum (ototoxicity) [UNVERIFIED-KNOWLEDGE]." },
  tox: { human: "Ototoxicity if it reaches the middle ear [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "Stop [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Hypersensitivity to any component [FDA].", "Viral infection of the canal (herpes simplex, varicella zoster) [FDA]."],
  ae: { common: ["Neomycin contact sensitisation, local irritation [UNVERIFIED-KNOWLEDGE]."], serious: ["Ototoxicity with perforation; secondary fungal infection [UNVERIFIED-KNOWLEDGE]"] },
  monitor: ["Response; stop if sensitisation [UNVERIFIED-KNOWLEDGE]."],
  local: notBT(),
  calc: [],
  sources: [FDA("Neomycin and polymyxin B sulfates and hydrocortisone otic solution (generic of CORTISPORIN OTIC)", "5eae31aa-ec63-4b93-9859-8d718a8ac8ef", "2026-10-14"), NEML_SRC],
  dose: { tagline: "Antibiotic-steroid ear drops — 4 drops (children 3) 3–4 times daily, ≤ 10 days.",
    adult: [{ ind: "Otitis externa", text: "4 drops TDS–QDS, ≤ 10 days." }],
    child: [{ ind: "Children", text: "3 drops TDS–QDS." }] }
});

FDB_M("sulfacetamide-prednisolone-eye", {
  inn: "Sulfacetamide sodium + prednisolone (ophthalmic)", atc: "S01CA02", cls: "Ophthalmic sulfonamide + corticosteroid", risk: "Standard",
  linked: ["prednisolone", "neomycin-polymyxin-dexamethasone-eye", "tobramycin-dexamethasone-eye"],
  forms: ["Eye solution sulfacetamide 10% / prednisolone sodium phosphate 0.23% [FDA]."],
  moa: "Sulfonamide antibacterial with corticosteroid [FDA].",
  pk: ["Topical [FDA]."],
  ind: { adult: ["Steroid-responsive inflammatory eye conditions with superficial bacterial infection or its risk [FDA]."], paed: ["Not established < 6 years [FDA]."] },
  adult: [["Dosing", "2 drops every 4 h; re-evaluate if not improved after 2 days; taper in chronic conditions [FDA]."], ["Prescribing", "No more than 20 mL initially [FDA]."]],
  paed: { tiers: ["≥ 6 years: as adults [UNVERIFIED-KNOWLEDGE]."], transition: "Same.", calcNote: "Drops; no calculator." },
  adj: { other: "Prolonged use: IOP, cataract [UNVERIFIED-KNOWLEDGE]." },
  tox: { human: "Not described [NEP].", animal: LD, manage: "Stop [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Viral corneal/conjunctival disease incl. herpes simplex keratitis, vaccinia, varicella [FDA].", "Mycobacterial or fungal eye infection [FDA].", "Sulfonamide hypersensitivity [UNVERIFIED-KNOWLEDGE]."],
  ae: { common: ["Stinging, burning [UNVERIFIED-KNOWLEDGE]."], serious: ["Raised IOP, cataract, secondary infection [UNVERIFIED-KNOWLEDGE]", "Stevens–Johnson syndrome (sulfonamide, rare) [UNVERIFIED-KNOWLEDGE]"] },
  monitor: ["IOP if prolonged [UNVERIFIED-KNOWLEDGE]."],
  local: notBT(),
  calc: [],
  sources: [FDA("Sulfacetamide sodium and prednisolone sodium phosphate ophthalmic solution 10%/0.23%", "835def0b-ed5a-61a0-e053-2a91aa0ae7ae", "2024-07-15"), NEML_SRC],
  dose: { tagline: "Sulfacetamide-prednisolone eye drops — 2 drops every 4 h; reassess after 2 days.",
    adult: [{ ind: "Inflamed eye with bacterial infection risk", text: "2 drops every 4 h." }],
    child: [{ ind: "≥ 6 years", text: "As adults." }] }
});

FDB_M("betamethasone-clotrimazole", {
  inn: "Clotrimazole + betamethasone dipropionate (topical)", atc: "D01AC20", cls: "Topical azole antifungal + potent corticosteroid", risk: "Standard",
  linked: ["clotrimazole", "betamethasone", "nystatin-triamcinolone"],
  forms: ["Cream and lotion: clotrimazole 1% / betamethasone 0.05% [FDA]."],
  moa: "Antifungal plus anti-inflammatory steroid [FDA].",
  pk: ["Topical twice daily [FDA]."],
  ind: { adult: ["Symptomatic inflammatory tinea pedis, cruris and corporis in patients ≥ 17 years [FDA]."], paed: ["Not recommended < 17 years [FDA]."] },
  adult: [["Tinea corporis / cruris", "Thin film twice daily for 1 week; max 2 weeks; ≤ 45 g/week; no occlusion [FDA]."], ["Tinea pedis", "Massage in twice daily for 2 weeks; ≤ 45 g/week; no occlusion [FDA]."]],
  paed: { tiers: ["< 17 years: not recommended (HPA suppression, Cushing's) [FDA]."], transition: "From 17 years.", calcNote: "Topical; no calculator." },
  adj: { other: "Not for nappy rash or under occlusion [UNVERIFIED-KNOWLEDGE]." },
  tox: { human: "Systemic corticosteroid effects with overuse [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "Withdraw gradually [UNVERIFIED-KNOWLEDGE]." },
  contra: ["None [FDA]."],
  ae: { common: ["Burning, paraesthesia, rash, oedema [UNVERIFIED-KNOWLEDGE]."], serious: ["HPA-axis suppression; skin atrophy; striae [FDA]"] },
  monitor: ["Review diagnosis if no improvement after 1 week (cruris/corporis) or 2 weeks (pedis) [FDA]."],
  local: notBT(),
  calc: [],
  sources: [FDA("Clotrimazole and betamethasone dipropionate cream 1%/0.05% (generic of LOTRISONE)", "55365ba2-9cc4-4f99-a7dd-d66f588e7107", "2026-11-04"), NEML_SRC],
  dose: { tagline: "Clotrimazole + potent steroid cream — twice daily, short course (1–2 weeks), ≤ 45 g/week; not under 17.",
    adult: [{ ind: "Inflammatory tinea (≥ 17 y)", text: "BD × 1 week (cruris/corporis) or 2 weeks (pedis)." }],
    child: [{ ind: "< 17 years", text: "Not recommended." }] }
});

/*NEXT*/
})();
