/* Clinical Disease Guide — Drug monograph database, batch FX-154 (14 Dec 2026): dicoumarol, stanozolol, phenacetin,
   phenylpropanolamine, mephenytoin. No current label read. Sources: PubChem (DrugBank/HSDB/T3DB/Haz-Map) and Europe PMC abstracts.
   Uses FDB_M from js/fdb-a2.js. */
(function () { // FX-154 scope
const NEML_SRC = ["BT-NEML", "National Essential Medicines List 2025 — Ministry of Health, Bhutan", ""];
const notBT = (alt) => ({ neml: "Not on the Bhutan NEML 2025 [BT-NEML]." + (alt ? " " + alt : ""), strengths: "Not available through the Bhutan formulary.", stg: "Not in Bhutan STG 2024 [BT-STG]." });
const LD = "Animal LD50: Not established in primary source. [NEP]";
const NOLAB = "No current label found in DailyMed, BDPM (France) or CIMA (Spain), searched 13–14 Dec 2026 [NEP].";
const LIT = (cite, id) => ["Lit", cite, /^PMC/.test(id) ? "https://europepmc.org/article/PMC/" + id : "https://europepmc.org/article/MED/" + id];
const PC = (name, cid, what) => ["PubChem", name + " — PubChem CID " + cid + " (" + what + "), accessed 14 Dec 2026", "https://pubchem.ncbi.nlm.nih.gov/compound/" + cid];

FDB_M("dicoumarol", {
  inn: "Dicoumarol (dicumarol)", atc: "B01AA01", cls: "Coumarin oral anticoagulant (vitamin K antagonist)",
  linked: ["warfarin", "phytomenadione", "heparin"],
  forms: [NOLAB],
  moa: "Inhibits vitamin K reductase (vitamin K epoxide cycle), lowering hepatic synthesis of factors II, VII, IX and X [PubChem].",
  pk: ["Dose-dependent half-life: about 10 h at low dose to 30 h at high dose (1–2 days) — hard to control; frequent monitoring needed [PubChem]."],
  ind: { adult: ["Prophylaxis and treatment of venous thrombosis and pulmonary embolism; often started with heparin (historical) [PubChem]."], paed: ["Not established [NEP]."] },
  adult: [["Anticoagulation", "Not established — no label read; warfarin is the standard VKA [NEP]."]],
  paed: { tiers: ["Not established [NEP]."], transition: "—", calcNote: "No calculator." },
  adj: { other: "Many interactions (class); reduced response when given with ethchlorvynol [PubChem]." },
  tox: { human: "Bleeding: usually minor (bruising, haematuria, epistaxis, GI or vaginal bleeding); major/fatal bleeding risk rises with anticoagulation intensity [PubChem].", animal: LD, manage: "Vitamin K1; clotting-factor replacement for major bleeding (class) [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Coagulation disorders, active bleeding, recent or planned CNS/eye surgery, procedures with uncontrollable bleeding risk (oral anticoagulant class) [PubChem]."],
  ae: { common: ["Minor bleeding [PubChem]."], serious: ["Major or fatal haemorrhage [PubChem]"] },
  monitor: ["INR/prothrombin time frequently [PubChem]."],
  local: notBT("Warfarin is the listed VKA [UNVERIFIED-KNOWLEDGE]."),
  calc: [],
  sources: [PC("Dicoumarol", 54676038, "DrugBank, HSDB, T3DB, Haz-Map"), NEML_SRC],
  dose: { tagline: "First coumarin anticoagulant — erratic dose-dependent half-life; replaced by warfarin.",
    adult: [{ ind: "—", text: "No current label; use warfarin." }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("stanozolol", {
  inn: "Stanozolol (Winstrol)", atc: "A14AA02", cls: "17α-alkylated anabolic steroid",
  linked: ["danazol", "oxandrolone", "nandrolone"],
  forms: [NOLAB],
  moa: "Binds androgen receptors and non-classical steroid-binding proteins; modulates connective-tissue breakdown [PubChem].",
  pk: ["Half-life about 24 h [PubChem]."],
  ind: { adult: ["C1-inhibitor-deficient hereditary angioedema [PubChem].", "Catabolic states (chronic infection, major surgery, burns, severe trauma, decubitus ulcers) [PubChem].", "Raises haemoglobin in some aplastic anaemia (not in US label) [PubChem]; with avatrombopag in chemoradiotherapy-associated aplastic anaemia (retrospective) [Lit]."], paed: ["Not established [NEP]."] },
  adult: [["Hereditary angioedema / aplastic anaemia", "Not established — no label read [NEP]."]],
  paed: { tiers: ["Not established [NEP]."], transition: "—", calcNote: "No calculator." },
  adj: { preg: "Not recommended — anabolic steroids masculinise the fetus in animals [PubChem].", other: "Not recommended to athletes [PubChem]." },
  tox: { human: "Anabolic steroid class: liver tumours with long-term high doses [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "—" },
  contra: ["Pregnancy (not recommended) [PubChem]."],
  ae: { common: ["Not established in sources read [NEP]."], serious: ["Virilisation, hepatotoxicity (class) [UNVERIFIED-KNOWLEDGE]"] },
  monitor: ["Liver function, lipids (class) [UNVERIFIED-KNOWLEDGE]."],
  local: notBT("Refer HAE and aplastic anaemia to specialists [UNVERIFIED-KNOWLEDGE]."),
  calc: [],
  sources: [PC("Stanozolol", 25249, "DrugBank, HSDB"), LIT("Zeng F, He Y, Ling Y, et al. Stanozolol plus avatrombopag for chemoradiotherapy-associated secondary aplastic anemia. Ther Adv Hematol 2026 (PMC13830830)", "PMC13830830"), NEML_SRC],
  dose: { tagline: "Oral anabolic steroid — hereditary angioedema and aplastic anaemia use; no current label read.",
    adult: [{ ind: "—", text: "No current label." }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("phenacetin", {
  inn: "Phenacetin (acetophenetidin — withdrawn)", atc: "N02BE03", cls: "Para-aminophenol analgesic (withdrawn; prodrug of paracetamol)",
  linked: ["paracetamol"],
  forms: [NOLAB, "Still found in some combination tablets (e.g. compound aminopyrine–phenacetin) [Lit]."],
  moa: "Mainly converted to paracetamol; the metabolite p-phenetidine is nephrotoxic [PubChem].",
  pk: ["Elimination half-life 37–74 minutes [PubChem]."],
  ind: { adult: ["Formerly mild–moderate musculoskeletal pain and fever [PubChem]."], paed: ["Not established [NEP]."] },
  adult: [["—", "Withdrawn — use paracetamol [PubChem]."]],
  paed: { tiers: ["Not established [NEP]."], transition: "—", calcNote: "No calculator." },
  adj: { other: "Repeated use contraindicated with anaemia or cardiac, pulmonary, renal or hepatic disease [PubChem]. Poor metabolisers form more toxic metabolites (methaemoglobin, haemolysis) [PubChem]." },
  tox: { human: "Analgesic nephropathy (renal papillary necrosis, chronic interstitial nephritis) with excessive combination-analgesic use [PubChem]. Methaemoglobinaemia in overdose or chronic abuse (therapeutic 2 g converts only 1–3% of haemoglobin) [PubChem; Lit].", animal: LD, manage: "Methylene blue for significant methaemoglobinaemia [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Repeated use in anaemia or cardiac, pulmonary, renal, hepatic disease [PubChem]."],
  ae: { common: ["Not established in sources read [NEP]."], serious: ["Analgesic nephropathy [PubChem]", "Methaemoglobinaemia, haemolysis [PubChem]"] },
  monitor: ["Not applicable — withdrawn [NEP]."],
  local: notBT("Paracetamol [UNVERIFIED-KNOWLEDGE]."),
  calc: [],
  sources: [PC("Phenacetin", 4754, "DrugBank, HSDB, T3DB"), LIT("Liu Y, Zhao X, Li W, et al. Methemoglobinemia associated with compound aminopyrine-phenacetin tablets. Front Pharmacol 2026 (PMC13500310)", "PMC13500310"), NEML_SRC],
  dose: { tagline: "Withdrawn analgesic — causes analgesic nephropathy and methaemoglobinaemia; use paracetamol.",
    adult: [{ ind: "—", text: "Withdrawn." }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("phenylpropanolamine", {
  inn: "Phenylpropanolamine (norephedrine)", atc: "R01BA01", cls: "Sympathomimetic decongestant/anorectic (withdrawn for human use in the US)",
  linked: ["pseudoephedrine", "phenylephrine"],
  forms: [NOLAB, "FDA public health advisory on phenylpropanolamine in OTC decongestant and weight-control products [PubChem]. Veterinary use (Proin) for urinary incontinence in dogs [Lit]."],
  moa: "Directly and indirectly (noradrenaline release) stimulates α- and to a lesser degree β-adrenergic receptors; nasal vasoconstriction [PubChem].",
  pk: ["Half-life about 2.1–4 hours [PubChem]."],
  ind: { adult: ["Formerly nasal congestion, weight control, urinary incontinence [PubChem]."], paed: ["Not established [NEP]."] },
  adult: [["—", "Not for human use — FDA advisory [PubChem]."]],
  paed: { tiers: ["Not established [NEP]."], transition: "—", calcNote: "No calculator." },
  adj: { other: "Postpartum women may be at higher risk of psychiatric reactions [PubChem]. FDA advisory concerned haemorrhagic stroke risk [UNVERIFIED-KNOWLEDGE]." },
  tox: { human: "Myocardial injury reported with abuse/overdose and once at recommended weight-loss doses [PubChem].", animal: "Dogs: raised intraocular pressure and altered tear production [Lit].", manage: "Supportive; BP control [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Not applicable — withdrawn for human use [NEP]."],
  ae: { common: ["Not established in sources read [NEP]."], serious: ["Myocardial injury [PubChem]", "Psychiatric reactions [PubChem]", "Haemorrhagic stroke [UNVERIFIED-KNOWLEDGE]"] },
  monitor: ["Not applicable [NEP]."],
  local: notBT("Saline nasal drops; pseudoephedrine where available [UNVERIFIED-KNOWLEDGE]."),
  calc: [],
  sources: [PC("Phenylpropanolamine", 10297, "DrugBank, HSDB"), LIT("Jung S, Harris K, Ra H, et al. Phenylpropanolamine (Proin) increases intraocular pressure and alters tear production in dogs. Am J Vet Res 2026 (PMID 41370945)", "41370945"), NEML_SRC],
  dose: { tagline: "Removed from US human medicines after an FDA advisory — myocardial injury and stroke concerns.",
    adult: [{ ind: "—", text: "Not for human use." }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("mephenytoin", {
  inn: "Mephenytoin (Mesantoin — discontinued)", atc: "N03AB04", cls: "Hydantoin anticonvulsant",
  linked: ["phenytoin", "fosphenytoin"],
  forms: [NOLAB, "Now mainly a CYP2C19 phenotyping probe [Lit]."],
  moa: "Probably blocks frequency-, use- and voltage-dependent neuronal sodium channels [PubChem].",
  pk: ["Tmax 1 h; half-life about 7 h; active metabolite nirvanol 95–144 h [PubChem]."],
  ind: { adult: ["Refractory partial and tonic-clonic seizures (historical); not for absence, febrile or metabolic seizures [PubChem]."], paed: ["Not established [NEP]."] },
  adult: [["Epilepsy", "Discontinued — no dose in sources read [NEP]."]],
  paed: { tiers: ["Not established [NEP]."], transition: "—", calcNote: "No calculator." },
  adj: {},
  tox: { human: "Hydantoin class: drowsiness (dose-related), ataxia, diplopia, nystagmus, dysarthria [PubChem].", animal: LD, manage: "Supportive [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Not established in sources read [NEP]."],
  ae: { common: ["Drowsiness, ataxia, diplopia, nystagmus, dysarthria, fatigue, irritability, tremor, nausea, insomnia, dizziness [PubChem]."], serious: ["Blood dyscrasias: leucopenia, agranulocytosis, thrombocytopenia, pancytopenia, aplastic anaemia [PubChem]", "Exfoliative dermatitis, SJS, TEN, fatal dermatitis [PubChem]"] },
  monitor: ["Blood counts (historical) [PubChem]."],
  local: notBT("Phenytoin, carbamazepine or valproate per Bhutan STG [UNVERIFIED-KNOWLEDGE]."),
  calc: [],
  sources: [PC("Mephenytoin", 4060, "DrugBank, HSDB"), LIT("Baumann P, Bertschy G, Ramseier F, Nil R. Citalopram enantiomers in dextromethorphan–mephenytoin-phenotyped patients. Ther Drug Monit 2021 (PMID 33060488)", "33060488"), NEML_SRC],
  dose: { tagline: "Discontinued hydantoin anticonvulsant (blood dyscrasias); now a CYP2C19 probe drug.",
    adult: [{ ind: "—", text: "Discontinued." }],
    child: [{ ind: "—", text: "Not established." }] }
});

})();
