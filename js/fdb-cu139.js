/* Clinical Disease Guide — Drug monograph database, batch CU-139 (13 Dec 2026): see FDB_M records below — OTC skin, anorectal, counter-irritant and lice products.
   Sources: current FDA labels (DailyMed set IDs) and WHO guidance where no FDA label exists; shown in the A–Z via fdbExtra.
   Same rules as js/fdb-a2.js. Uses FDB_M from js/fdb-a2.js (must load after it). */
(function () { // CU-139 scope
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

FDB_M("witch-hazel", {
  inn: "Witch hazel (Hamamelis water) 50% pads/solution", atc: "C05AX", cls: "Astringent (anorectal OTC)", risk: "Standard",
  linked: ["anti-haemorrhoidal-ointment", "hydrocortisone", "lidocaine-hydrocortisone"],
  forms: ["Medicated pads/solution witch hazel 50% w/w (also 14% in some products) [FDA]."],
  moa: "Tannin astringent — tightens tissue, reduces weeping and itch [UNVERIFIED-KNOWLEDGE].",
  pk: ["Topical [FDA]."],
  ind: { adult: ["Temporary relief of local itching, irritation and burning of haemorrhoids; protects irritated anorectal areas [FDA]."], paed: ["< 12 years: ask a doctor [FDA]."] },
  adult: [["Haemorrhoids", "Clean and pat dry; apply externally up to 6 times daily or after each bowel movement [FDA]."]],
  paed: { tiers: ["< 12 years: ask a doctor [FDA]."], transition: "Adult use from 12 years.", calcNote: "Topical; no calculator." },
  adj: { other: "External use only — not inserted into the rectum [FDA]." },
  tox: { human: "If swallowed, get medical help [FDA].", animal: LD, manage: "Supportive [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Internal rectal use with fingers or devices [FDA]."],
  ae: { common: ["Local stinging [UNVERIFIED-KNOWLEDGE]."], serious: [] },
  monitor: ["Stop and see a doctor if rectal bleeding, or worse or not better in 7 days [FDA]."],
  local: notBT(),
  calc: [],
  sources: [FDA("Medicated cooling pads (witch hazel 50%) — OTC", "0b3f382f-a5e8-430c-a1e9-f33f0799c0cf", "2026-12-07"), NEML_SRC],
  dose: { tagline: "Witch hazel 50% pads — apply externally up to 6 times daily for haemorrhoid itch/irritation (≥ 12 years).",
    adult: [{ ind: "Haemorrhoids", text: "Up to 6 times daily." }],
    child: [{ ind: "< 12 years", text: "Ask a doctor." }] }
});

FDB_M("camphor-menthol", {
  inn: "Camphor + menthol topical balm (e.g. camphor 4% / menthol 15.5%)", atc: "M02AX10", cls: "Counter-irritant external analgesic (OTC)", risk: "Moderate",
  linked: ["menthol", "methyl-salicylate", "methyl-salicylate-menthol", "capsaicin"],
  forms: ["Balm/ointment: camphor 4% + menthol 15.5% (other ratios exist; camphor max 11% in OTC products) [FDA]."],
  moa: "Counter-irritants: menthol activates TRPM8 (cooling), camphor TRPV1/TRPA1 (warming), masking deeper pain [UNVERIFIED-KNOWLEDGE].",
  pk: ["Topical; camphor is well absorbed through skin and mucosa [UNVERIFIED-KNOWLEDGE]."],
  ind: { adult: ["Temporary relief of minor muscle and joint aches (backache, arthritis, strains, bruises, sprains) [FDA]."], paed: ["From 2 years [FDA]."] },
  adult: [["Muscle / joint aches", "Apply to the affected area not more than 3–4 times daily [FDA]."]],
  paed: { tiers: ["≥ 2 years: as adults [FDA].", "< 2 years: do not use [FDA]."], transition: "Same.", calcNote: "Topical; no calculator." },
  adj: { other: "Do not apply to wounds or damaged skin; do not bandage tightly; no heating pad [FDA]." },
  tox: { human: "Camphor ingestion is dangerous for children: seizures within 1–2 h even from small amounts (about 1 teaspoon of camphorated oil) [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "Benzodiazepines for seizures; supportive; no emesis [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Children < 2 years [FDA].", "Eyes, mucous membranes, wounds, damaged skin [FDA]."],
  ae: { common: ["Skin irritation, burning [FDA]."], serious: ["Seizures if ingested (camphor) [UNVERIFIED-KNOWLEDGE]", "Rare chemical burns [UNVERIFIED-KNOWLEDGE]"] },
  monitor: ["Stop if excessive irritation; see a doctor if symptoms persist > 7 days or recur [FDA]."],
  local: notBT(),
  calc: [],
  sources: [FDA("Eagle Balm (camphor 4%, menthol 15.5%) — OTC", "0ba74dba-ec98-09d7-e063-6394a90a22db", "2026-09-30"), NEML_SRC],
  dose: { tagline: "Camphor/menthol balm — rub on up to 3–4 times daily for muscle/joint aches; not < 2 years; keep away from children (camphor ingestion → seizures).",
    adult: [{ ind: "Aches", text: "Up to 3–4 times daily." }],
    child: [{ ind: "≥ 2 years", text: "Up to 3–4 times daily." }, { ind: "< 2 years", text: "Do not use." }] }
});

FDB_M("allantoin", {
  inn: "Allantoin 0.5–2% (skin protectant)", atc: "D03AX", cls: "Skin protectant (OTC)", risk: "Standard",
  linked: ["dexpanthenol", "white-soft-paraffin", "lanolin"],
  forms: ["Creams, balms, lotions 0.5–2% [FDA]."],
  moa: "Keratolytic/moisturising; promotes epithelial cell turnover [UNVERIFIED-KNOWLEDGE].",
  pk: ["Topical [FDA]."],
  ind: { adult: ["Temporary protection of minor cuts, scrapes and burns [FDA]."], paed: ["Used in children [UNVERIFIED-KNOWLEDGE]."] },
  adult: [["Minor skin injuries", "Apply as needed [FDA]."]],
  paed: { tiers: ["As adults [UNVERIFIED-KNOWLEDGE]."], transition: "Same.", calcNote: "Topical; no calculator." },
  adj: { other: "Avoid eyes [FDA]." },
  tox: { human: "Low toxicity; if swallowed get medical help [FDA].", animal: LD, manage: "Supportive [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Eyes [FDA]."],
  ae: { common: ["Rare irritation [UNVERIFIED-KNOWLEDGE]."], serious: [] },
  monitor: ["See a doctor if no improvement in 7 days [UNVERIFIED-KNOWLEDGE]."],
  local: notBT(),
  calc: [],
  sources: [FDA("Scar Treatment Balm (allantoin 0.5%) — OTC", "2cdc76f9-0044-fd07-e063-6294a90a680e", "2026-10-14"), NEML_SRC],
  dose: { tagline: "Allantoin — apply as needed to protect minor cuts, scrapes, burns.",
    adult: [{ ind: "Minor wounds", text: "Apply as needed." }],
    child: [{ ind: "Minor wounds", text: "Apply as needed." }] }
});

FDB_M("lanolin", {
  inn: "Lanolin (wool fat) 12.5–50% skin protectant", atc: "D02AC", cls: "Emollient / skin protectant (OTC)", risk: "Standard",
  linked: ["white-soft-paraffin", "allantoin", "zinc-oxide"],
  forms: ["Ointment/cream lanolin up to 50% (also purified lanolin for nipples) [FDA]."],
  moa: "Occlusive emollient — reduces water loss and protects the skin [UNVERIFIED-KNOWLEDGE].",
  pk: ["Topical [FDA]."],
  ind: { adult: ["Protection of minor cuts, scrapes, burns; chafed, chapped or cracked skin and lips; protection against wind and cold [FDA]."], paed: ["Used in infants (nappy area) [UNVERIFIED-KNOWLEDGE]."] },
  adult: [["Dry / chapped skin", "Apply as needed [FDA]."]],
  paed: { tiers: ["As adults [UNVERIFIED-KNOWLEDGE]."], transition: "Same.", calcNote: "Topical; no calculator." },
  adj: { other: "Wool-alcohol allergy is a recognised contact allergen [UNVERIFIED-KNOWLEDGE]." },
  tox: { human: "Low toxicity; if swallowed get medical help [FDA].", animal: LD, manage: "Supportive [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Deep or puncture wounds, animal bites, serious burns [FDA]."],
  ae: { common: ["Contact dermatitis (lanolin allergy) [UNVERIFIED-KNOWLEDGE]."], serious: [] },
  monitor: ["Stop if worse or lasting > 7 days [FDA]."],
  local: notBT("The NEML lists white soft paraffin as the emollient [BT-NEML]."),
  calc: [],
  sources: [FDA("Lanolin 50% ointment — OTC", "513a5bb2-7879-f007-e063-6394a90a94ff", "2026-09-25"), NEML_SRC],
  dose: { tagline: "Lanolin — apply as needed for chapped/cracked skin and minor wounds.",
    adult: [{ ind: "Dry skin", text: "Apply as needed." }],
    child: [{ ind: "Dry skin", text: "Apply as needed." }] }
});

FDB_M("pyrethrins-piperonyl-butoxide", {
  inn: "Pyrethrins 0.33% + piperonyl butoxide 4% (lice shampoo; RID-type)", atc: "P03AC51", cls: "Pediculicide (OTC)", risk: "Standard",
  linked: ["permethrin", "malathion", "ivermectin", "spinosad", "dimeticone"],
  forms: ["Shampoo/mousse: pyrethrum extract (0.33% pyrethrins) + piperonyl butoxide 4% [FDA]."],
  moa: "Pyrethrins block insect sodium channels (paralysis); piperonyl butoxide inhibits the insect's detoxifying enzymes [UNVERIFIED-KNOWLEDGE].",
  pk: ["Topical; poorly ovicidal — second treatment needed [UNVERIFIED-KNOWLEDGE]."],
  ind: { adult: ["Head, pubic (crab) and body lice [FDA]."], paed: ["From 2 years [FDA]."] },
  adult: [["Lice", "Apply thoroughly to DRY hair/affected area; leave 10 min (no longer); lather with warm water, rinse; comb out nits with a fine-tooth comb. Repeat once in 7–10 days [FDA]."]],
  paed: { tiers: ["≥ 2 years: as adults [FDA].", "< 2 years: ask a doctor [FDA]."], transition: "Same.", calcNote: "Topical; no calculator." },
  adj: { other: "Ragweed/chrysanthemum allergy: ask a doctor — may trigger breathing difficulty or asthma [FDA]." },
  tox: { human: "Low toxicity; allergic/asthmatic reactions [FDA].", animal: LD, manage: "Wash off; treat bronchospasm [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Near eyes; inside nose, mouth or vagina; lice in eyebrows/eyelashes (see a doctor) [FDA].", "Previous allergy to the product [FDA]."],
  ae: { common: ["Scalp itch, redness [UNVERIFIED-KNOWLEDGE]."], serious: ["Breathing difficulty / asthma attack in ragweed-allergic people [FDA]"] },
  monitor: ["Check daily for lice/nits; see a doctor if infestation continues [FDA]."],
  local: notBT("The NEML lists permethrin 5% cream [BT-NEML]."),
  calc: [],
  sources: [FDA("Lice killing shampoo (piperonyl butoxide 4%, pyrethrum extract = pyrethrins 0.33%) — OTC", "0bc94e0e-6772-425e-e063-6394a90a6bf1", "2026-11-20"), NEML_SRC],
  dose: { tagline: "Pyrethrins/piperonyl butoxide — apply to dry hair 10 min, rinse, comb nits; repeat in 7–10 days (≥ 2 years).",
    adult: [{ ind: "Lice", text: "10 min on dry hair; repeat in 7–10 days." }],
    child: [{ ind: "≥ 2 years", text: "As adults." }, { ind: "< 2 years", text: "Ask a doctor." }] }
});

/*NEXT*/
})();
