/* Clinical Disease Guide — Drug monograph database, batch FX-138 (14 Dec 2026): aceneuramic acid, acepromazine, acetohexamide,
   acetophenazine, acetoxolone. WHO ATC master-list medicines with NO current US/UK/EU label. Sources: PubChem compound records
   (HSDB, DrugBank, LactMed, MeSH, WHO ATC sections — copies in _work/research/pubchem/), Europe PMC open-access review where named.
   Doses are given only where a source states them; otherwise "Not established" [NEP]. Uses FDB_M from js/fdb-a2.js. */
(function () { // FX-138 scope
const NEML_SRC = ["BT-NEML", "National Essential Medicines List 2025 — Ministry of Health, Bhutan", ""];
const notBT = (alt) => ({ neml: "Not on the Bhutan NEML 2025 [BT-NEML]." + (alt ? " " + alt : ""), strengths: "Not available through the Bhutan formulary.", stg: "Not in Bhutan STG 2024 [BT-STG]." });
const PC = (name, cid, what) => ["PubChem", name + " — PubChem CID " + cid + " (" + what + "), accessed 14 Dec 2026", "https://pubchem.ncbi.nlm.nih.gov/compound/" + cid];
const LD = "Animal LD50: Not established in sources read. [NEP]";
const NOLABEL = "No current US, UK or EU product label found (DailyMed, BDPM, CIMA searched 13–14 Dec 2026) [NEP].";
const NODOSE = "Not established — no current label; no dose stated in the sources read [NEP].";
const PAEDNONE = { tiers: ["Not established [NEP]."], transition: "—", calcNote: "No calculator — no sourced dose." };

FDB_M("aceneuramic-acid", {
  inn: "Aceneuramic acid (N-acetylneuraminic acid, sialic acid)", atc: "M09AX05", cls: "Sialic acid replacement for GNE myopathy",
  linked: [],
  forms: ["Extended-release oral formulation (approved in Japan, March 2024) [Lit]."],
  moa: "Replaces sialic acid, which is deficient because GNE gene mutations impair sialic acid biosynthesis in GNE myopathy [Lit].",
  pk: [NOLABEL],
  ind: { adult: ["GNE myopathy (distal myopathy with rimmed vacuoles; hereditary inclusion body myopathy) — approved in Japan in 2024 [Lit]."], paed: ["Not established [NEP]."] },
  adult: [["GNE myopathy", "Dose not stated in the review read; follow the Japanese product label [NEP]."]],
  paed: PAEDNONE,
  adj: { other: "GNE myopathy: screen for thrombocytopenia, reduced vital capacity, sleep apnoea and arrhythmia (yearly ECG) — disease features, not drug effects [Lit]." },
  tox: { human: "Not established in sources read [NEP].", animal: LD, manage: "Supportive [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Not established in sources read [NEP]."],
  ae: { common: ["Not established in sources read [NEP]."], serious: ["Not established in sources read [NEP]."] },
  monitor: ["Muscle strength (upper and lower limbs), %FVC [Lit]."],
  local: notBT("Not available; ultra-orphan therapy [UNVERIFIED-KNOWLEDGE]."),
  calc: [],
  sources: [["Lit", "Suzuki N, Mori-Yoshimura M, Nishino I, Aoki M. Ultra-orphan drug development for GNE myopathy: a synthetic literature review and meta-analysis. J Neuromuscul Dis 2024 (PMC13142860)", "https://europepmc.org/article/PMC/PMC13142860"], PC("Aceneuramic acid", 14017587, "WHO ATC"), NEML_SRC],
  dose: { tagline: "Sialic acid replacement for GNE myopathy — extended-release tablets approved in Japan (2024).",
    adult: [{ ind: "GNE myopathy", text: "Per Japanese label (dose not in sources read)." }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("acepromazine", {
  inn: "Acepromazine (acetylpromazine; maleate)", atc: "N05AA04", cls: "Phenothiazine (aliphatic) — now a veterinary sedative",
  linked: ["chlorpromazine", "promazine"],
  forms: ["Human products: none current. Veterinary tablets, injection and powder (US) [PubChem]."],
  moa: "Antagonist at dopamine D1–D4, serotonin 5-HT1/5-HT2, histamine H1, α1-adrenergic and muscarinic receptors; strong antiadrenergic, weaker anticholinergic effects [PubChem].",
  pk: ["Half-life about 3 hours in horses; human data not established [PubChem]."],
  ind: { adult: ["First used in humans in the 1950s as an antipsychotic; now rarely used in humans [PubChem].", "Veterinary: sedation and antiemesis in animals [PubChem]."], paed: ["Not established [NEP]."] },
  adult: [["Human use", NODOSE]],
  paed: PAEDNONE,
  adj: { other: "Class effects of phenothiazines (hypotension, extrapyramidal effects, sedation) expected [UNVERIFIED-KNOWLEDGE]." },
  tox: { human: "Accidental human exposure to veterinary products: sedation and hypotension expected (phenothiazine class) [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "Supportive; fluids for hypotension; treat dystonia [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Not established for humans [NEP]."],
  ae: { common: ["Not established for humans [NEP]."], serious: ["Not established for humans [NEP]."] },
  monitor: ["Not applicable — no current human use [NEP]."],
  local: notBT("Human sedation: use listed agents (e.g. chlorpromazine, haloperidol, diazepam) [UNVERIFIED-KNOWLEDGE]."),
  calc: [],
  sources: [PC("Acepromazine", 6077, "DrugBank, MeSH, WHO ATC"), NEML_SRC],
  dose: { tagline: "Old phenothiazine antipsychotic; today used only as a veterinary sedative.",
    adult: [{ ind: "Human use", text: "None current — no sourced dose." }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("acetohexamide", {
  inn: "Acetohexamide", atc: "A10BB31", cls: "First-generation sulfonylurea (intermediate-acting)",
  linked: ["tolbutamide", "chlorpropamide", "glibenclamide", "gliclazide"],
  forms: ["Tablets formerly marketed (Dymelor); no longer marketed in the United States [NLM]."],
  moa: "Binds the ATP-dependent K⁺ channel of pancreatic β-cells, depolarising the membrane and releasing insulin; effective only with functioning β-cells [PubChem].",
  pk: ["Rapidly absorbed; peak hypoglycaemic effect about 3 h; duration 12–24 h [PubChem].", "Liver metabolism to hydroxyhexamide, more potent than the parent and responsible for prolonged hypoglycaemia; parent t½ 1.3 h, metabolite 5–6 h [PubChem].", "> 80% excreted, mainly as metabolites, within 24 h with normal kidney and liver function [PubChem]."],
  ind: { adult: ["Historical: type 2 (maturity-onset, non-ketotic) diabetes not controlled by diet alone [PubChem]."], paed: ["Ineffective in juvenile-onset (type 1) diabetes [PubChem]."] },
  adult: [["Type 2 diabetes", NODOSE + " Use a current sulfonylurea instead."]],
  paed: PAEDNONE,
  adj: { renal: "Active metabolite is renally excreted — prolonged hypoglycaemia expected in kidney failure [UNVERIFIED-KNOWLEDGE].", hepatic: "Not established [NEP].", preg: "Not established; insulin preferred [UNVERIFIED-KNOWLEDGE].", other: "Breastfeeding: no information; an alternative drug is preferred (LactMed) [NLM]." },
  tox: { human: "Hypoglycaemia including coma; several fatalities reported; coma or altered mental status is the main presenting sign in about 90% of sulfonylurea overdoses [PubChem].", animal: LD, manage: "IV glucose and prolonged monitoring (long-acting metabolite); octreotide is used for sulfonylurea-induced hypoglycaemia [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Diabetes complicated by acidosis, ketosis, severe infection, coma, severe trauma or major surgery [PubChem].", "Juvenile-onset, unstable or brittle diabetes [PubChem]."],
  ae: { common: ["Rashes, photosensitivity, nausea, vomiting [PubChem]."], serious: ["Hypoglycaemia [PubChem]", "Leucopenia, agranulocytosis, thrombocytopenia, pancytopenia, haemolytic anaemia [PubChem]", "Cholestatic jaundice [PubChem]"] },
  monitor: ["Blood glucose [UNVERIFIED-KNOWLEDGE]."],
  local: notBT("Gliclazide, glibenclamide or metformin per Bhutan STG [UNVERIFIED-KNOWLEDGE]."),
  calc: [],
  sources: [PC("Acetohexamide", 1989, "HSDB, DrugBank, LactMed, WHO ATC"), NEML_SRC],
  dose: { tagline: "Obsolete first-generation sulfonylurea — active metabolite gives long hypoglycaemia; not marketed in the US.",
    cautionTitle: "Prolonged hypoglycaemia",
    caution: "The active metabolite hydroxyhexamide is more potent than the parent and prolongs hypoglycaemia; fatal hypoglycaemic coma has been reported [PubChem].",
    adult: [{ ind: "Type 2 diabetes", text: "Obsolete — use a current agent." }],
    child: [{ ind: "—", text: "Not indicated (ineffective in type 1)." }] }
});

FDB_M("acetophenazine", {
  inn: "Acetophenazine (maleate)", atc: "N05AB07", cls: "Phenothiazine antipsychotic (piperazine type)",
  linked: ["perphenazine", "fluphenazine", "trifluoperazine"],
  forms: [NOLABEL],
  moa: "Blocks postsynaptic mesolimbic dopamine D1 and D2 receptors; depresses hypothalamic and pituitary hormone release and the reticular activating system [PubChem].",
  pk: ["Not established in sources read [NEP]."],
  ind: { adult: ["Historical: schizophrenia and other psychotic disorders [PubChem]."], paed: ["Not established [NEP]."] },
  adult: [["Psychosis", NODOSE]],
  paed: PAEDNONE,
  adj: { other: "Class warnings of piperazine phenothiazines (extrapyramidal effects, tardive dyskinesia, neuroleptic malignant syndrome) expected [UNVERIFIED-KNOWLEDGE]." },
  tox: { human: "Not established in sources read [NEP].", animal: LD, manage: "Supportive; treat dystonia and hypotension [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Not established in sources read [NEP]."],
  ae: { common: ["Not established in sources read [NEP]."], serious: ["Not established in sources read [NEP]."] },
  monitor: ["Not applicable — not marketed [NEP]."],
  local: notBT("Use listed antipsychotics (e.g. haloperidol, risperidone, chlorpromazine) [UNVERIFIED-KNOWLEDGE]."),
  calc: [],
  sources: [PC("Acetophenazine", 17676, "DrugBank, WHO ATC"), NEML_SRC],
  dose: { tagline: "Discontinued piperazine phenothiazine antipsychotic.",
    adult: [{ ind: "Psychosis", text: "Not marketed — use a current antipsychotic." }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("acetoxolone", {
  inn: "Acetoxolone (acetylglycyrrhetinic acid)", atc: "A02BX09", cls: "Other drug for peptic ulcer (glycyrrhetinic acid derivative)",
  linked: [],
  forms: [NOLABEL],
  moa: "Not established in sources read [NEP].",
  pk: ["Not established in sources read [NEP]."],
  ind: { adult: ["Classified by WHO ATC among other drugs for peptic ulcer and GORD (A02BX) [PubChem]."], paed: ["Not established [NEP]."] },
  adult: [["Peptic ulcer", NODOSE]],
  paed: PAEDNONE,
  adj: {},
  tox: { human: "Not established in sources read [NEP].", animal: LD, manage: "Not established [NEP]." },
  contra: ["Not established in sources read [NEP]."],
  ae: { common: ["Not established in sources read [NEP]."], serious: ["Not established in sources read [NEP]."] },
  monitor: ["Not applicable — not marketed [NEP]."],
  local: notBT("Omeprazole and H. pylori eradication per Bhutan STG [UNVERIFIED-KNOWLEDGE]."),
  calc: [],
  sources: [PC("Acetoxolone", 94320, "WHO ATC"), NEML_SRC],
  dose: { tagline: "Obscure glycyrrhetinic-acid ulcer drug — no current product or sourced dose.",
    adult: [{ ind: "Peptic ulcer", text: "Not marketed — use a PPI." }],
    child: [{ ind: "—", text: "Not established." }] }
});

})();
