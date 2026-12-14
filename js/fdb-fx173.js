/* Clinical Disease Guide — Drug monograph database, batch FX-173 (14 Dec 2026): South Asia-relevant set — magnesium gluconate,
   pyridoxal phosphate, chymotrypsin, trypsin, bromelains. Sources: PubChem (DrugBank), Europe PMC abstracts.
   Uses FDB_M from js/fdb-a2.js. */
(function () { // FX-173 scope
const NEML_SRC = ["BT-NEML", "National Essential Medicines List 2025 — Ministry of Health, Bhutan", ""];
const notBT = (alt) => ({ neml: "Not on the Bhutan NEML 2025 [BT-NEML]." + (alt ? " " + alt : ""), strengths: "Not available through the Bhutan formulary.", stg: "Not in Bhutan STG 2024 [BT-STG]." });
const LD = "Animal LD50: Not established in primary source. [NEP]";
const IN = "Sold in India (brand products, often combinations) [UNVERIFIED-KNOWLEDGE]; no Indian prescribing information read [NEP].";
const LIT = (cite, id) => ["Lit", cite, /^PMC/.test(id) ? "https://europepmc.org/article/PMC/" + id : "https://europepmc.org/article/MED/" + id];
const PC = (name, cid, what) => ["PubChem", name + " — PubChem CID " + cid + " (" + what + "), accessed 14 Dec 2026", "https://pubchem.ncbi.nlm.nih.gov/compound/" + cid];

FDB_M("magnesium-gluconate", {
  inn: "Magnesium gluconate", atc: "A12CC03", cls: "Oral magnesium salt",
  linked: ["magnesium-sulfate", "magnesium-oxide", "magnesium-chloride"],
  forms: [IN],
  moa: "Replaces magnesium; competes with calcium at membranes [PubChem].",
  pk: ["Well absorbed orally [Lit]."],
  ind: { adult: ["Prevention and treatment of low magnesium [PubChem]."], paed: ["Low magnesium [PubChem]."] },
  adult: [["Hypomagnesaemia (oral)", "Dose: Not established in sources read [NEP]."]],
  paed: { tiers: ["Not established [NEP]."], transition: "—", calcNote: "No calculator." },
  adj: { renal: "Risk of magnesium accumulation in renal failure (class) [UNVERIFIED-KNOWLEDGE].", preg: "Not a substitute for IV magnesium sulfate in eclampsia; placental-explant antioxidant data only [Lit]." },
  tox: { human: "Hypermagnesaemia in renal failure (class) [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "—" },
  contra: ["Severe renal impairment (class) [UNVERIFIED-KNOWLEDGE]."],
  ae: { common: ["Diarrhoea (class) [UNVERIFIED-KNOWLEDGE]."], serious: [] },
  monitor: ["Serum magnesium [UNVERIFIED-KNOWLEDGE]."],
  local: notBT("Magnesium sulfate injection [UNVERIFIED-KNOWLEDGE]."),
  calc: [],
  sources: [PC("Magnesium gluconate", 71587201, "DrugBank"), LIT("Rangel H, Piñero S, Rojas D, et al. Magnesium gluconate protects syncytiotrophoblast membranes from hypoxia-induced injury. Placenta 2026 (PMID 42987542)", "42987542"), NEML_SRC],
  dose: { tagline: "Oral magnesium salt for low magnesium — well absorbed; not for eclampsia.",
    adult: [{ ind: "Low Mg", text: "As labelled." }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("pyridoxal-phosphate", {
  inn: "Pyridoxal 5'-phosphate (PLP)", atc: "A11HA06", cls: "Active vitamin B6",
  linked: ["pyridoxine"],
  forms: ["Not an authorised medicine in Europe; given as food supplements [Lit].", IN],
  moa: "Active coenzyme form of vitamin B6 [PubChem].",
  pk: ["Not established in sources read [NEP]."],
  ind: { adult: ["Nutritional supplementation [PubChem]."], paed: ["PNPO-deficiency epileptic encephalopathy (neonatal B6-responsive seizures): 77.6% of 49 treated patients responded; most did not respond to pyridoxine; survival better than untreated siblings (systematic review) [Lit]."] },
  adult: [["Supplement", "As labelled [NEP]."]],
  paed: { tiers: ["PNPO deficiency: specialist metabolic dosing. Dose: Not established in sources read [NEP]."], transition: "—", calcNote: "No calculator." },
  adj: { hepatic: "Liver toxicity in 20.4% on long-term PLP; screen liver regularly [Lit]." },
  tox: { human: "Liver toxicity (20%) with high-dose long-term use; hepatocellular carcinoma reported in two PNPO patients [Lit].", animal: LD, manage: "—" },
  contra: ["Not established in sources read [NEP]."],
  ae: { common: ["Not established in sources read [NEP]."], serious: ["Liver toxicity [Lit]", "Hepatocellular carcinoma (2 case reports) [Lit]"] },
  monitor: ["Liver tests and imaging during long-term therapy [Lit]."],
  local: notBT("Pyridoxine [UNVERIFIED-KNOWLEDGE]."),
  calc: [],
  sources: [LIT("Stolwijk NN, van Dussen L, Reijnhout ND, et al. Effectiveness of pyridoxal-5'-phosphate in PNPO deficiency: systematic review. J Inherit Metab Dis 2025 (PMC12317649)", "PMC12317649"), LIT("De Liso P, Webster R, Plecko B, Vigevano F. Hepatocellular carcinoma in two patients with PNPO deficiency epilepsy. Eur J Paediatr Neurol 2025 (PMID 40349651)", "40349651"), PC("Pyridoxal phosphate", 1051, "DrugBank"), NEML_SRC],
  dose: { tagline: "Active vitamin B6 — life-saving in PNPO-deficiency seizures; watch the liver.",
    cautionTitle: "Liver",
    caution: "Liver toxicity in about 1 in 5 on long-term high-dose PLP; regular liver screening is recommended [Lit].",
    adult: [{ ind: "Supplement", text: "As labelled." }],
    child: [{ ind: "PNPO deficiency", text: "Specialist metabolic dosing." }] }
});

FDB_M("chymotrypsin", {
  inn: "Chymotrypsin", atc: "B06AA04 S01KX01", cls: "Proteolytic enzyme",
  linked: ["trypsin", "bromelains", "dexamethasone"],
  forms: [IN, "Trypsin–chymotrypsin tablets (India); ophthalmic alpha-chymotrypsin for zonulolysis (S01KX01) [UNVERIFIED-KNOWLEDGE]."],
  moa: "Proteolytic enzyme; anti-oedema effect claimed [UNVERIFIED-KNOWLEDGE].",
  pk: ["Not established in sources read [NEP]."],
  ind: { adult: ["Swelling after third-molar surgery: submucosal 5 mg similar to oral serratiopeptidase 10 mg or dexamethasone 8 mg (RCT, 60 patients) [Lit]."], paed: ["Not established [NEP]."] },
  adult: [["Post-extraction swelling", "5 mg submucosal pre-emptively (trial) [Lit]."]],
  paed: { tiers: ["Not established [NEP]."], transition: "—", calcNote: "No calculator." },
  adj: {},
  tox: { human: "No untoward effects in the trial [Lit].", animal: LD, manage: "—" },
  contra: ["Not established in sources read [NEP]."],
  ae: { common: ["None reported in the trial [Lit]."], serious: ["Allergy (protein) [UNVERIFIED-KNOWLEDGE]"] },
  monitor: ["—"],
  local: notBT(),
  calc: [],
  sources: [LIT("Al-Moraissi EA, Al-Zendani EA, Al-Selwi AM. Submucosal chymotrypsin, oral serratiopeptidase or oral dexamethasone after impacted lower third molar surgery: RCT. Front Oral Health 2020 (PMC8757710)", "PMC8757710"), NEML_SRC],
  dose: { tagline: "Proteolytic enzyme for post-surgical swelling — matched dexamethasone in one small dental trial.",
    adult: [{ ind: "Dental swelling", text: "5 mg submucosal (trial)." }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("trypsin", {
  inn: "Trypsin", atc: "B06AA07 D03BA01", cls: "Proteolytic enzyme",
  linked: ["chymotrypsin", "bromelains", "diclofenac"],
  forms: [IN, "e.g. trypsin 48 mg + bromelain 90 mg + rutoside 100 mg (± diclofenac 50 mg) tablets [Lit]. Topical wound-debriding use (D03BA01) [UNVERIFIED-KNOWLEDGE]."],
  moa: "Proteolytic enzyme; anti-inflammatory/anti-oedema claim [UNVERIFIED-KNOWLEDGE].",
  pk: ["Not established in sources read [NEP]."],
  ind: { adult: ["After third-molar surgery: trypsin–bromelain–rutoside–diclofenac twice daily gave less pain than aceclofenac–paracetamol–serratiopeptidase (pilot RCT) [Lit]."], paed: ["Not established [NEP]."] },
  adult: [["Post-surgical swelling (combination)", "1 tablet (trypsin 48 mg) twice daily for 5 days (trial) [Lit]."]],
  paed: { tiers: ["Not established [NEP]."], transition: "—", calcNote: "No calculator." },
  adj: {},
  tox: { human: "Not established in sources read [NEP].", animal: LD, manage: "—" },
  contra: ["Not established in sources read [NEP]."],
  ae: { common: ["Not established in sources read [NEP]."], serious: ["Allergy (protein) [UNVERIFIED-KNOWLEDGE]"] },
  monitor: ["—"],
  local: notBT(),
  calc: [],
  sources: [LIT("Bhuvan Chandra R, Selvarasu K, Krishnan M. Bromelain, rutoside and trypsin vs serratiopeptidase after mandibular third molar surgery: RCT. Cureus 2023 (PMC10712691)", "PMC10712691"), NEML_SRC],
  dose: { tagline: "Proteolytic enzyme in Indian anti-swelling combinations (with bromelain and rutoside).",
    adult: [{ ind: "Swelling", text: "Combination tablet twice daily × 5 d (trial)." }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("bromelains", {
  inn: "Bromelains (pineapple protease)", atc: "D03BA03 M09AB03", cls: "Proteolytic enzyme (plant)",
  linked: ["trypsin", "chymotrypsin"],
  forms: [IN, "Oral capsules; topical debriding enzyme (D03BA03) [UNVERIFIED-KNOWLEDGE]."],
  moa: "Proteolytic, anti-inflammatory and anti-oedema effects [Lit].",
  pk: ["Not established in sources read [NEP]."],
  ind: { adult: ["Swelling after upper blepharoplasty: 200 mg (500 GDU) every 8 h reduced oedema on days 3, 7, 11 (RCT, 46 patients) [Lit].", "Ulcerative colitis adjunct: 600 mg/day for 8 weeks studied vs placebo (RCT, 70 patients) [Lit]."], paed: ["Not established [NEP]."] },
  adult: [["Post-operative swelling", "200 mg every 8 hours (trial) [Lit]."]],
  paed: { tiers: ["Not established [NEP]."], transition: "—", calcNote: "No calculator." },
  adj: { other: "May add to bleeding risk with anticoagulants [UNVERIFIED-KNOWLEDGE]." },
  tox: { human: "Not established in sources read [NEP].", animal: LD, manage: "—" },
  contra: ["Pineapple allergy [UNVERIFIED-KNOWLEDGE]."],
  ae: { common: ["Not established in sources read [NEP]."], serious: [] },
  monitor: ["—"],
  local: notBT(),
  calc: [],
  sources: [LIT("Shamloo M, Rafiei M, Esmaeili A, et al. Oral bromelain reduces postoperative edema after upper blepharoplasty: triple-blind RCT. Aesthet Surg J 2026 (PMID 42728656)", "42728656"), LIT("Samieyan R, Sadeghi A, Pasand MJ, et al. Bromelain in ulcerative colitis with and without PSC: RCT. Eur J Nutr 2026 (PMID 43111620)", "43111620"), NEML_SRC],
  dose: { tagline: "Pineapple enzyme for post-operative swelling — 200 mg every 8 h in a trial.",
    adult: [{ ind: "Swelling", text: "200 mg every 8 h (trial)." }],
    child: [{ ind: "—", text: "Not established." }] }
});

})();
