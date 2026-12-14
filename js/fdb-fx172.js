/* Clinical Disease Guide — Drug monograph database, batch FX-172 (14 Dec 2026): South Asia-relevant set — inositol,
   ubidecarenone (CoQ10), pidotimod, choline alfoscerate, zinc gluconate. Sources: PubChem (DrugBank/HSDB/StatPearls), Europe PMC abstracts.
   Uses FDB_M from js/fdb-a2.js. */
(function () { // FX-172 scope
const NEML_SRC = ["BT-NEML", "National Essential Medicines List 2025 — Ministry of Health, Bhutan", ""];
const notBT = (alt) => ({ neml: "Not on the Bhutan NEML 2025 [BT-NEML]." + (alt ? " " + alt : ""), strengths: "Not available through the Bhutan formulary.", stg: "Not in Bhutan STG 2024 [BT-STG]." });
const LD = "Animal LD50: Not established in primary source. [NEP]";
const IN = "Sold in India (brand products/supplements) [UNVERIFIED-KNOWLEDGE]; no Indian prescribing information read [NEP].";
const LIT = (cite, id) => ["Lit", cite, /^PMC/.test(id) ? "https://europepmc.org/article/PMC/" + id : "https://europepmc.org/article/MED/" + id];
const PC = (name, cid, what) => ["PubChem", name + " — PubChem CID " + cid + " (" + what + "), accessed 14 Dec 2026", "https://pubchem.ncbi.nlm.nih.gov/compound/" + cid];

FDB_M("inositol", {
  inn: "Inositol (myo-inositol)", atc: "A11HA07", cls: "Vitamin-like nutrient (insulin-sensitising second messenger precursor)",
  linked: ["metformin", "folic-acid"],
  forms: [IN, "Food ingredient without limitation; nutrient in special dietary foods and infant formula [PubChem]."],
  moa: "Precursor of the phosphatidylinositol cycle; role in oocyte quality and insulin signalling [PubChem].",
  pk: ["Half-life 5.22 h in preterm infants [PubChem]."],
  ind: { adult: ["PCOS: lowers total and free testosterone and FAI, raises SHBG (meta-analysis, 9 RCTs, 440 women); largest effect in normal-weight women [Lit].", "Fertility (oocyte quality) [PubChem]."], paed: ["Nutrient in infant formula [PubChem]."] },
  adult: [["PCOS", "Dose: Not established in sources read [NEP]."]],
  paed: { tiers: ["Not established [NEP]."], transition: "—", calcNote: "No calculator." },
  adj: {},
  tox: { human: "Food-grade; no limit on food use [PubChem].", animal: LD, manage: "—" },
  contra: ["Not established in sources read [NEP]."],
  ae: { common: ["Not established in sources read [NEP]."], serious: [] },
  monitor: ["Cycle regularity, androgen markers [UNVERIFIED-KNOWLEDGE]."],
  local: notBT("Metformin [UNVERIFIED-KNOWLEDGE]."),
  calc: [],
  sources: [PC("Inositol", 892, "DrugBank"), LIT("Tienforti D, Puocci G, Venditti C, et al. Metabolic phenotype and biochemical response to inositol in PCOS: systematic review and meta-analysis. Clin Endocrinol 2026 (PMC13326987)", "PMC13326987"), NEML_SRC],
  dose: { tagline: "Myo-inositol supplement for PCOS — lowers androgens in trials, best in normal-weight women.",
    adult: [{ ind: "PCOS", text: "Dose not established here." }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("ubidecarenone", {
  inn: "Ubidecarenone (coenzyme Q10)", atc: "C01EB09", cls: "Mitochondrial cofactor (supplement)",
  linked: ["atorvastatin"],
  forms: [IN, "Dietary supplement [PubChem]."],
  moa: "Electron carrier from complexes I and II in the mitochondrial respiratory chain; ATP production [PubChem].",
  pk: ["Half-life about 21.7 h; varies by brand [PubChem]."],
  ind: { adult: ["Heart failure (add-on): lower all-cause mortality (RR 0.64) and HF hospitalisation (RR 0.50), better EF (meta-analysis, 33 RCTs; moderate quality) [Lit].", "Supplement for cardiovascular complaints (label claims) [PubChem]."], paed: ["Not established [NEP]."] },
  adult: [["Supplement", "Typical 100–200 mg/day [PubChem (StatPearls)]."]],
  paed: { tiers: ["Not established [NEP]."], transition: "—", calcNote: "No calculator." },
  adj: {},
  tox: { human: "Safe as a supplement; toxicity unlikely up to 1,200 mg/day [PubChem (StatPearls)].", animal: LD, manage: "—" },
  contra: ["Not established in sources read [NEP]."],
  ae: { common: ["No major adverse effects in HF trials [Lit]."], serious: [] },
  monitor: ["INR if on warfarin (possible interaction) [UNVERIFIED-KNOWLEDGE]."],
  local: notBT(),
  calc: [],
  sources: [PC("Ubidecarenone", 5281915, "DrugBank, StatPearls"), LIT("Xu J, Xiang L, Yin X, et al. Coenzyme Q10 in heart failure: meta-analysis of RCTs. BMC Cardiovasc Disord 2024 (PMC11515203)", "PMC11515203"), NEML_SRC],
  dose: { tagline: "CoQ10 supplement — 100–200 mg/day typical; may help heart failure as add-on (moderate evidence).",
    adult: [{ ind: "Supplement", text: "100–200 mg/day." }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("pidotimod", {
  inn: "Pidotimod", atc: "L03AX05", cls: "Synthetic immunostimulant",
  linked: [],
  forms: [IN, "Oral sachets/tablets (Italy, China, India) [UNVERIFIED-KNOWLEDGE]."],
  moa: "Modulates innate and cell-mediated immunity (NF-κB, ERK signalling) [PubChem].",
  pk: ["Half-life 4 h [PubChem]."],
  ind: { adult: ["Cell-mediated immunosuppression with respiratory or urinary infections [PubChem]."], paed: ["Recurrent respiratory tract infections in children: added to usual care in a 132-child randomised study [Lit].", "Children 2–16 y with rhinitis/asthma: 400 mg twice daily used (open study) [Lit]."] },
  adult: [["Recurrent infections", "Dose: Not established in sources read [NEP]."]],
  paed: { tiers: ["400 mg twice daily (children 2–16 y, open study) [Lit]. Evidence low quality."], transition: "—", calcNote: "No calculator." },
  adj: {},
  tox: { human: "Not established in sources read [NEP].", animal: LD, manage: "—" },
  contra: ["Not established in sources read [NEP]."],
  ae: { common: ["Not established in sources read [NEP]."], serious: [] },
  monitor: ["Infection frequency [UNVERIFIED-KNOWLEDGE]."],
  local: notBT(),
  calc: [],
  sources: [PC("Pidotimod", 65944, "DrugBank"), LIT("Li X, Li Q, Wang X, et al. Pidotimod in paediatric recurrent respiratory tract infection. Pak J Med Sci 2019 (PMC6659081)", "PMC6659081"), LIT("Vargas Correa JB, Espinosa Morales S, Bolaños Ancona JC, et al. Pidotimod in recurring respiratory infection in children with allergic rhinitis/asthma. Rev Alerg Mex 2002 (PMID 12092522)", "12092522"), NEML_SRC],
  dose: { tagline: "Immunostimulant sold for recurrent childhood chest infections — evidence weak.",
    adult: [{ ind: "—", text: "Not established." }],
    child: [{ ind: "Recurrent RTI (2–16 y)", text: "400 mg twice daily (open study)." }] }
});

FDB_M("choline-alfoscerate", {
  inn: "Choline alfoscerate (α-GPC)", atc: "N07AX02", cls: "Cholinergic precursor (nootropic)",
  linked: ["citicoline", "donepezil"],
  forms: [IN, "Widely prescribed in Korea [Lit]."],
  moa: "Acetylcholine precursor [Lit].",
  pk: ["Not established in sources read [NEP]."],
  ind: { adult: ["Cognitive impairment / dementia — limited evidence [Lit].", "MCI: no reduction in progression to dementia (HR 0.93) or Alzheimer's (HR 1.05) (3,062 matched pairs, Korea) [Lit]."], paed: ["Not established [NEP]."] },
  adult: [["Cognitive impairment", "Dose: Not established in sources read [NEP]."]],
  paed: { tiers: ["Not established [NEP]."], transition: "—", calcNote: "No calculator." },
  adj: {},
  tox: { human: "Not established in sources read [NEP].", animal: LD, manage: "—" },
  contra: ["Not established in sources read [NEP]."],
  ae: { common: ["Not established in sources read [NEP]."], serious: [] },
  monitor: ["—"],
  local: notBT("Donepezil [UNVERIFIED-KNOWLEDGE]."),
  calc: [],
  sources: [LIT("Pyun JM, Lee I, Lee K, et al. Choline alfoscerate and progression from MCI to dementia: multicentre Korean CDM analysis. Dement Neurocogn Disord 2024 (PMC11538851)", "PMC11538851"), LIT("Duong KL, Jung H, Lee HK, et al. Choline alfoscerate in older adults with dementia: national claims study. BMC Geriatr 2024 (PMC11566286)", "PMC11566286"), PC("Choline alfoscerate", 657272, "PubChem record"), NEML_SRC],
  dose: { tagline: "Nootropic acetylcholine precursor — no proven slowing of MCI to dementia.",
    adult: [{ ind: "—", text: "Not established." }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("zinc-gluconate", {
  inn: "Zinc gluconate", atc: "A12CB02", cls: "Zinc salt (mineral supplement)",
  linked: ["zinc-sulfate", "zinc-acetate"],
  forms: [IN, "Lozenges, tablets, syrups; zinc injection (benzyl-alcohol preserved forms not for neonates) [PubChem]."],
  moa: "Replaces zinc [PubChem].",
  pk: ["Body zinc half-life about 280 days [PubChem]."],
  ind: { adult: ["Zinc deficiency; adjunct in diarrhoea [PubChem].", "Common cold: zinc lozenges (> 75 mg zinc/day) shorten colds; gluconate by 28% (4 trials) [Lit]."], paed: ["Zinc deficiency; adjunct in diarrhoea [PubChem]."] },
  adult: [["Common cold (lozenges)", "Total zinc > 75 mg/day in trials [Lit]."]],
  paed: { tiers: ["Diarrhoea: dose as elemental zinc per zinc sulfate page [UNVERIFIED-KNOWLEDGE]."], transition: "—", calcNote: "No calculator." },
  adj: { other: "Zinc does not help macular degeneration (unproven) [PubChem]." },
  tox: { human: "Benzyl-alcohol preserved zinc injection — fatal toxicity in neonates [PubChem].", animal: LD, manage: "—" },
  contra: ["Benzyl-alcohol preserved injection in newborns [PubChem]."],
  ae: { common: ["Bad taste, nausea (lozenges) [UNVERIFIED-KNOWLEDGE]."], serious: [] },
  monitor: ["Copper status with long-term high-dose zinc [UNVERIFIED-KNOWLEDGE]."],
  local: notBT("Zinc sulfate dispersible tablets [UNVERIFIED-KNOWLEDGE]."),
  calc: [],
  sources: [PC("Zinc gluconate", 443445, "DrugBank, HSDB"), LIT("Hemilä H. Zinc lozenges and the common cold: meta-analysis of zinc acetate vs gluconate. JRSM Open 2017 (PMC5418896)", "PMC5418896"), NEML_SRC],
  dose: { tagline: "Zinc salt — deficiency, diarrhoea adjunct, and cold lozenges (> 75 mg zinc/day shortens colds).",
    adult: [{ ind: "Cold lozenges", text: "> 75 mg elemental zinc/day total." }],
    child: [{ ind: "Diarrhoea", text: "See zinc sulfate page." }] }
});

})();
