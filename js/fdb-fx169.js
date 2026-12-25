/* Clinical Disease Guide — Drug monograph database, batch FX-169 (14 Dec 2026): South Asia-relevant set — mecobalamin,
   ferrous ascorbate, ferrous succinate, ferrous glycine sulfate, calcium citrate. Sources: Bhutan National Essential Medicines
   Formulary 2022 (mecobalamin entry, as held in js/formulary.js), PubChem (DrugBank/LactMed), Europe PMC abstracts.
   Uses FDB_M from js/fdb-a2.js. */
(function () { // FX-169 scope
const NEML_SRC = ["BT-NEML", "National Essential Medicines List 2025 — Ministry of Health, Bhutan", ""];
const BT_NEMF = ["BT-NEMF", "Bhutan National Essential Medicines Formulary 2022 — 'Vitamin B (Mecobalamin)' entry (section 10.1), as held in this app's drug library", ""];
const notBT = (alt) => ({ neml: "Not on the Bhutan NEML 2025 [BT-NEML]." + (alt ? " " + alt : ""), strengths: "Not available through the Bhutan formulary.", stg: "Not in Bhutan STG 2024 [BT-STG]." });
const LD = "Animal LD50: Not established in primary source. [NEP]";
const IN = "Widely sold in Indian private pharmacies (brand products) [UNVERIFIED-KNOWLEDGE]; no Indian prescribing information read [NEP].";
const LIT = (cite, id) => ["Lit", cite, /^PMC/.test(id) ? "https://europepmc.org/article/PMC/" + id : "https://europepmc.org/article/MED/" + id];
const PC = (name, cid, what) => ["PubChem", name + " — PubChem CID " + cid + " (" + what + "), accessed 14 Dec 2026", "https://pubchem.ncbi.nlm.nih.gov/compound/" + cid];

FDB_M("mecobalamin", {
  inn: "Mecobalamin (methylcobalamin)", atc: "B03BA05", cls: "Vitamin B12 (active coenzyme form)",
  linked: ["cyanocobalamin", "hydroxocobalamin", "folic-acid"],
  forms: ["Injection (IM/SC) and tablets; listed in the Bhutan formulary as 'Vitamin B (Mecobalamin)' for NRH, RRH and DH [BT-NEMF].", IN],
  moa: "Active form of vitamin B12; cofactor for methionine synthase (DNA synthesis, myelin maintenance) [BT-NEMF].",
  pk: ["Not established in sources read [NEP]."],
  ind: { adult: ["Pernicious anaemia; vitamin B12 deficiency [BT-NEMF].", "Japan: high-dose mecobalamin approved (Sept 2024) to slow functional decline in ALS [Lit].", "Peripheral neuropathy and nerve injury (widely used; trials small) [Lit]. Fewer CRPS-1 cases after foot/ankle surgery vs placebo (1.8% vs 9.3%, RCT, 440 patients) [Lit]."], paed: ["B12 deficiency / pernicious anaemia [BT-NEMF]."] },
  adult: [
    ["Pernicious anaemia", "1 mg IM or SC once daily for 7 days, then weekly for 1 month, then monthly [BT-NEMF]."],
    ["Vitamin B12 deficiency", "Formulary text: initial '0.30 mcg' IM daily for 5–10 days, maintenance 0.1–0.2 mg monthly [BT-NEMF]. ⚠ DISCREPANCY — the initial unit appears mis-printed in the source; check the printed formulary before use."]
  ],
  paed: { tiers: ["Pernicious anaemia: 0.03–0.05 mg/day for ≥ 2 weeks (total 1–5 mg), then maintenance [BT-NEMF]. ⚠ DISCREPANCY — maintenance printed as '0.1 mcg/month' and the B12-deficiency child line ('0.2 mcg/kg/day… then 0.1 mcg/week') look mis-printed; confirm in the printed formulary."], transition: "—", calcNote: "No calculator — source units need confirmation." },
  adj: { preg: "Pregnancy category A; excreted in milk — safe in breastfeeding [BT-NEMF]." },
  tox: { human: "Anaphylactic shock has occurred [BT-NEMF].", animal: LD, manage: "Treat anaphylaxis [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Avoid the IV route [BT-NEMF]."],
  ae: { common: ["Arthralgia, dizziness, headache, nasopharyngitis [BT-NEMF]."], serious: ["Anaphylaxis [BT-NEMF]", "Hypokalaemia (during treatment of severe deficiency) [BT-NEMF]"] },
  monitor: ["Haemoglobin, reticulocytes, potassium early in treatment of severe deficiency [UNVERIFIED-KNOWLEDGE]."],
  local: { neml: "Not found on the NEML 2025 text by name [BT-NEML]; listed in the Bhutan formulary data as 'Vitamin B (Mecobalamin)' [BT-NEMF].", strengths: "Levels: NRH, RRH, DH [BT-NEMF].", stg: "Not established [NEP]." },
  calc: [],
  sources: [BT_NEMF, LIT("Arunakul M, Leesakul C, Samornpitakul P, et al. Mecobalamin for prevention of CRPS type 1 after foot and ankle surgery: randomized double-blinded trial. JBJS 2026 (PMC13259568)", "PMC13259568"), LIT("Niidome T, Ishida T. Mechanism and clinical trial results of mecobalamin (Rozebalamin) for ALS. Nihon Yakurigaku Zasshi 2026 (PMID 41765421)", "41765421"), PC("Mecobalamin", 10898559, "PubChem record"), NEML_SRC],
  dose: { tagline: "Active vitamin B12 on the Bhutan formulary — 1 mg IM/SC daily for a week, then weekly, then monthly in pernicious anaemia.",
    cautionTitle: "Not IV",
    caution: "Avoid the IV route; anaphylactic shock has occurred [BT-NEMF].",
    adult: [{ ind: "Pernicious anaemia", text: "1 mg IM/SC daily × 7 d → weekly × 1 month → monthly." }],
    child: [{ ind: "Pernicious anaemia", text: "0.03–0.05 mg/day ≥ 2 weeks (total 1–5 mg) — confirm maintenance in printed formulary." }] }
});

FDB_M("ferrous-ascorbate", {
  inn: "Ferrous ascorbate", atc: "B03AA10", cls: "Oral iron (ferrous salt with ascorbate)",
  linked: ["ferrous-sulfate", "ferrous-fumarate", "folic-acid"],
  forms: [IN, "Doses below are stated as elemental iron [Lit]."],
  moa: "Replaces iron for haemoglobin synthesis [PubChem].",
  pk: ["Not established in sources read [NEP]."],
  ind: { adult: ["Prevention and treatment of iron-deficiency anaemia [PubChem]."], paed: ["Iron-deficiency anaemia in children (trial) [Lit]."] },
  adult: [
    ["IDA in pregnancy (trial comparator)", "100 mg elemental iron daily (2nd trimester, 4 weeks) [Lit]."],
    ["IDA in CKD (trial)", "100 mg once daily was compared with 100 mg twice daily [Lit]."]
  ],
  paed: { tiers: ["IDA (trial): 3 mg/kg/day elemental iron for 1 month [Lit]."], transition: "—", calcNote: "No calculator." },
  adj: { preg: "Used in pregnancy anaemia in Indian trials [Lit]. Ascorbate is a normal milk component [NLM]." },
  tox: { human: "Iron overdose is dangerous in children (class) [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "Iron poisoning protocol (desferrioxamine) [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Not established in sources read [NEP]."],
  ae: { common: ["Nausea, dark stools, hyperacidity (11.1% GI events in a pregnancy trial) [Lit]."], serious: [] },
  monitor: ["Haemoglobin and ferritin response [UNVERIFIED-KNOWLEDGE]."],
  local: notBT("Ferrous sulfate + folic acid is the NEML iron [UNVERIFIED-KNOWLEDGE]."),
  calc: [],
  sources: [PC("Ferrous ascorbate", 86763295, "DrugBank, LactMed"), LIT("Patki A, Jyothi GS, Thobbi V, et al. Emulsified microsomal ferric pyrophosphate vs ferrous ascorbate in pregnancy IDA: randomized study. Sci Rep 2025 (PMC12612138)", "PMC12612138"), LIT("Rangaraj S, Suresh P, Sundar S, Raju P. Liposomal vs conventional iron for IDA in children: RCT. Cureus 2025 (PMC12718472)", "PMC12718472"), LIT("Sood V, Kamboj K, Bhatia P, et al. Once vs twice daily oral iron in CKD: randomized trial. Sci Rep 2023 (PMC9813132)", "PMC9813132"), NEML_SRC],
  dose: { tagline: "Popular Indian oral iron — 100 mg elemental iron daily in adults; 3 mg/kg/day in children (trials).",
    adult: [{ ind: "IDA", text: "100 mg elemental iron daily (trial dose)." }],
    child: [{ ind: "IDA", text: "3 mg/kg/day elemental iron (trial)." }] }
});

FDB_M("ferrous-succinate", {
  inn: "Ferrous succinate", atc: "B03AA06", cls: "Oral iron (ferrous salt)",
  linked: ["ferrous-sulfate", "ferrous-ascorbate"],
  forms: [IN, "Ferrous succinate tablets widely used in China [Lit]."],
  moa: "Replaces iron for haemoglobin synthesis [PubChem].",
  pk: ["Not established in sources read [NEP]."],
  ind: { adult: ["Prevention and treatment of iron-deficiency anaemia [PubChem]."], paed: ["Not established [NEP]."] },
  adult: [["IDA", "Dose: Not established in sources read [NEP]."]],
  paed: { tiers: ["Not established [NEP]."], transition: "—", calcNote: "No calculator." },
  adj: { preg: "Adverse reactions in 19.8% of pregnant women on ferrous succinate tablets (multicentre observational study) [Lit]." },
  tox: { human: "Iron overdose (class) [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "—" },
  contra: ["Not established in sources read [NEP]."],
  ae: { common: ["GI upset (about 1 in 5 pregnant users) [Lit]."], serious: [] },
  monitor: ["Haemoglobin response [UNVERIFIED-KNOWLEDGE]."],
  local: notBT("Ferrous sulfate + folic acid [UNVERIFIED-KNOWLEDGE]."),
  calc: [],
  sources: [PC("Ferrous succinate", 10464762, "DrugBank"), LIT("Liu C, Zhang Q, Hui P, et al. Safety monitoring of oral iron supplements in pregnant women with anemia: multicentre observational study. Ther Adv Drug Saf 2023 (PMC10291403)", "PMC10291403"), NEML_SRC],
  dose: { tagline: "Oral ferrous iron salt — dose by elemental iron as for other ferrous salts.",
    adult: [{ ind: "IDA", text: "Not established here." }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("ferrous-glycine-sulfate", {
  inn: "Ferrous glycine sulfate (ferroglycine sulfate)", atc: "B03AA01", cls: "Oral iron (glycine-chelated ferrous sulfate)",
  linked: ["ferrous-sulfate", "ferrous-ascorbate"],
  forms: [IN, "576 mg ferrous glycine sulfate ≈ 100 mg elemental iron [Lit]."],
  moa: "Replaces iron; absorbed largely independent of gastric pH [Lit].",
  pk: ["Not established in sources read [NEP]."],
  ind: { adult: ["Iron-deficiency anaemia, incl. autoimmune gastritis (fewer failures with duodenal-release form) [Lit]."], paed: ["Autoimmune gastritis-related IDA (comparative study vs ferric hydroxide) [Lit]."] },
  adult: [["IDA (premenopausal women)", "100 mg elemental iron once daily — effective and well tolerated (observational) [Lit]."]],
  paed: { tiers: ["Not established [NEP]."], transition: "—", calcNote: "No calculator." },
  adj: {},
  tox: { human: "Iron overdose (class) [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "—" },
  contra: ["Not established in sources read [NEP]."],
  ae: { common: ["GI upset (class) [UNVERIFIED-KNOWLEDGE]."], serious: [] },
  monitor: ["Haemoglobin, ferritin [UNVERIFIED-KNOWLEDGE]."],
  local: notBT("Ferrous sulfate + folic acid [UNVERIFIED-KNOWLEDGE]."),
  calc: [],
  sources: [PC("Ferrous glycine sulfate", 167159, "DrugBank"), LIT("Caştur L, Torun C. Oral iron therapy regimens in premenopausal women with IDA. Sci Rep 2024 (PMC11681064)", "PMC11681064"), LIT("Hershko C, Ianculovich M, Souroujon M. Duodenal-release ferrous glycine sulfate in IDA with autoimmune gastritis. Acta Haematol 2007 (PMID 17426393)", "17426393"), NEML_SRC],
  dose: { tagline: "Chelated ferrous iron — 100 mg elemental iron once daily; useful when stomach acid is low.",
    adult: [{ ind: "IDA", text: "100 mg elemental iron once daily." }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("calcium-citrate", {
  inn: "Calcium citrate", atc: "A12AA13", cls: "Oral calcium salt (supplement)",
  linked: ["calcium-carbonate", "colecalciferol"],
  forms: ["OTC tablets, often with vitamin D (e.g. Calcemin Advance, US) [DailyMed search].", IN],
  moa: "Raises plasma calcium, reducing PTH secretion [PubChem].",
  pk: ["Absorption does not need stomach acid [UNVERIFIED-KNOWLEDGE]."],
  ind: { adult: ["Calcium supplement (OTC) [PubChem].", "After bariatric surgery: no difference from calcium carbonate in serum calcium or PTH (meta-analysis) [Lit]."], paed: ["Not established [NEP]."] },
  adult: [["Supplement", "Per product label (elemental calcium content varies) [NEP]."]],
  paed: { tiers: ["Low calcium (doses as elemental calcium): newborn 50–150 mg/kg/day in 4–6 doses, maximum 1 g/day; child 45–65 mg/kg/day in 4 doses (Harriet Lane)"], transition: "—", calcNote: "No calculator." },
  adj: { other: "Separates from interacting drugs (e.g. levothyroxine, quinolones, tetracyclines) by a few hours (calcium class) [UNVERIFIED-KNOWLEDGE]." },
  tox: { human: "Hypercalcaemia with excess (class) [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "—" },
  contra: ["Hypercalcaemia (class) [UNVERIFIED-KNOWLEDGE]."],
  ae: { common: ["Constipation, bloating (class) [UNVERIFIED-KNOWLEDGE]."], serious: [] },
  monitor: ["—"],
  local: notBT("Calcium carbonate [UNVERIFIED-KNOWLEDGE]."),
  calc: [],
  sources: [["Harriet Lane", "The Harriet Lane Handbook, 23rd ed. (Johns Hopkins Hospital; Elsevier 2023) — Chapter 30 Formulary and Chapter 31 Drugs in Kidney Failure; children's doses checked Dec 2026", ""], PC("Calcium citrate", 13136, "DrugBank, CIR"), LIT("Rahmani J, Baziar N, Malekpour Alamdari N, et al. Calcium citrate vs calcium carbonate on PTH after bariatric surgery: meta-analysis. Obes Surg 2026 (PMID 41806228)", "41806228"), ["DailyMed", "DailyMed search 'calcium citrate' — Calcemin Advance (Bayer) and prenatal vitamin labels, 14 Dec 2026", "https://dailymed.nlm.nih.gov/dailymed/search.cfm?query=calcium+citrate"], NEML_SRC],
  dose: { tagline: "Calcium supplement absorbed without stomach acid — dose by elemental calcium on the label.",
    adult: [{ ind: "Supplement", text: "As labelled." }],
    child: [{ ind: "Low calcium (elemental calcium)", text: "Newborn 50–150 mg/kg/day; child 45–65 mg/kg/day, in divided doses (Harriet Lane)." }] }
});

})();
