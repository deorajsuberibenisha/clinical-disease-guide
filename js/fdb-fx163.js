/* Clinical Disease Guide — Drug monograph database, batch FX-163 (14 Dec 2026): carbon monoxide, trichloroethylene, chloroform,
   diethyl ether, ioxaglic acid. No current label read. Sources: PubChem (DrugBank/HSDB/Haz-Map; HSDB quotes the former US Hexabrix
   boxed warning) and Europe PMC abstracts. Uses FDB_M from js/fdb-a2.js. */
(function () { // FX-163 scope
const NEML_SRC = ["BT-NEML", "National Essential Medicines List 2025 — Ministry of Health, Bhutan", ""];
const notBT = (alt) => ({ neml: "Not on the Bhutan NEML 2025 [BT-NEML]." + (alt ? " " + alt : ""), strengths: "Not available through the Bhutan formulary.", stg: "Not in Bhutan STG 2024 [BT-STG]." });
const LD = "Animal LD50: Not established in primary source. [NEP]";
const NOLAB = "No current label found in DailyMed, BDPM (France) or CIMA (Spain), searched 13–14 Dec 2026 [NEP].";
const LIT = (cite, id) => ["Lit", cite, /^PMC/.test(id) ? "https://europepmc.org/article/PMC/" + id : "https://europepmc.org/article/MED/" + id];
const PC = (name, cid, what) => ["PubChem", name + " — PubChem CID " + cid + " (" + what + "), accessed 14 Dec 2026", "https://pubchem.ncbi.nlm.nih.gov/compound/" + cid];

FDB_M("carbon-monoxide", {
  inn: "Carbon monoxide (diagnostic gas)", atc: "V04CX08", cls: "Diagnostic gas — lung diffusing capacity (DLCO)",
  linked: ["oxygen"],
  forms: ["Low-concentration test gas mixtures for DLCO testing [PubChem]."],
  moa: "Binds haemoglobin with high affinity; uptake measures alveolar–capillary gas transfer (DLCO) [PubChem].",
  pk: ["Carboxyhaemoglobin half-life 3–4 h breathing air (5–6 h also quoted); 30–90 min on 100% O₂; 15–23 min with hyperbaric O₂ at 2.5 atm [PubChem]."],
  ind: { adult: ["Diffusing capacity (DLCO) test in spirometry [PubChem].", "Low-dose inhaled CO for organ protection is experimental (narrow therapeutic window) [Lit]."], paed: ["DLCO testing [UNVERIFIED-KNOWLEDGE]."] },
  adult: [["DLCO", "Single-breath test gas as per lab protocol [NEP]."]],
  paed: { tiers: ["Not established [NEP]."], transition: "—", calcNote: "No calculator." },
  adj: {},
  tox: { human: "CO poisoning: tissue hypoxia (headache, confusion, coma, myocardial injury) [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "100% oxygen (t½ 30–90 min); hyperbaric oxygen (t½ 15–23 min) [PubChem]." },
  contra: ["Not established in sources read [NEP]."],
  ae: { common: ["None at DLCO test concentrations [UNVERIFIED-KNOWLEDGE]."], serious: [] },
  monitor: ["Carboxyhaemoglobin in poisoning [UNVERIFIED-KNOWLEDGE]."],
  local: notBT("Oxygen is the antidote [UNVERIFIED-KNOWLEDGE]."),
  calc: [],
  sources: [PC("Carbon monoxide", 281, "DrugBank, HSDB, Haz-Map"), LIT("Zou J, Wang J, Wang T, et al. Low-dose carbon monoxide in cardiovascular surgery. Med Gas Res 2027 (PMID 43061997)", "43061997"), NEML_SRC],
  dose: { tagline: "Test gas for DLCO; in poisoning, 100% oxygen shortens its half-life from 3–4 h to 30–90 min.",
    adult: [{ ind: "DLCO", text: "Lab test gas." }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("trichloroethylene", {
  inn: "Trichloroethylene (Trilene — obsolete)", atc: "N01AB05", cls: "Halogenated inhalational anaesthetic/analgesic (obsolete); industrial solvent",
  linked: ["halothane", "sevoflurane"],
  forms: [NOLAB],
  moa: "Weak volatile anaesthetic (low volatility) [PubChem].",
  pk: ["Whole-body t½ 53 h; trichloroethanol 12 h; urinary trichloroacetic acid 75 h [PubChem]."],
  ind: { adult: ["Former inhalational anaesthetic/obstetric analgesic [PubChem]."], paed: ["Not established [NEP]."] },
  adult: [["—", "Obsolete [PubChem]."]],
  paed: { tiers: ["Not established [NEP]."], transition: "—", calcNote: "No calculator." },
  adj: { other: "Warn exposed people about alcohol ('degreaser's flush') [PubChem]." },
  tox: { human: "Poor muscle relaxation [PubChem]. Occupational: idiosyncratic hypersensitivity syndrome with liver injury [Lit]; pulmonary fibrosis (animal mechanism) [Lit].", animal: LD, manage: "Remove from exposure; supportive [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Not established in sources read [NEP]."],
  ae: { common: ["Not established in sources read [NEP]."], serious: ["Hypersensitivity syndrome with hepatitis [Lit]"] },
  monitor: ["Liver tests after occupational exposure [UNVERIFIED-KNOWLEDGE]."],
  local: notBT(),
  calc: [],
  sources: [PC("Trichloroethylene", 6575, "HSDB, Haz-Map"), LIT("Kang YJ, Lee W, Jo S, et al. Trichloroethylene-associated hypersensitivity: idiosyncratic solvent-induced liver injury. Regul Toxicol Pharmacol 2027 (PMID 42815841)", "42815841"), NEML_SRC],
  dose: { tagline: "Obsolete anaesthetic; now a solvent causing hypersensitivity hepatitis in workers.",
    adult: [{ ind: "—", text: "Obsolete." }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("chloroform", {
  inn: "Chloroform (trichloromethane)", atc: "N01AB02", cls: "Halogenated inhalational anaesthetic (obsolete); solvent",
  linked: ["halothane"],
  forms: [NOLAB],
  moa: "Volatile general anaesthetic [PubChem].",
  pk: ["Whole-body t½ about 1.5 h; about 50% of a 0.5 g oral dose absorbed and almost all metabolised to CO₂ [PubChem]."],
  ind: { adult: ["Formerly anaesthetic and in pharmaceutical preparations [PubChem]."], paed: ["Not established [NEP]."] },
  adult: [["—", "Obsolete [PubChem]."]],
  paed: { tiers: ["Not established [NEP]."], transition: "—", calcNote: "No calculator." },
  adj: { preg: "Breastfeeding: listed as usually compatible (old table) [PubChem]." },
  tox: { human: "More cardiac arrhythmias under chloroform anaesthesia than other agents [PubChem]. Fatal workplace poisoning combined with THF and triazolam (2026) [Lit]. Hepatotoxicity [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "Supportive [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Not established in sources read [NEP]."],
  ae: { common: ["Not established in sources read [NEP]."], serious: ["Arrhythmias [PubChem]", "Liver injury [UNVERIFIED-KNOWLEDGE]"] },
  monitor: ["—"],
  local: notBT(),
  calc: [],
  sources: [PC("Chloroform", 6212, "HSDB, Haz-Map"), LIT("Yamamoto H, Ishigami A, Takayasu T, et al. Fatal combined chloroform, THF and triazolam poisoning in an industrial workplace. Forensic Sci Med Pathol 2026 (PMID 42998184)", "42998184"), NEML_SRC],
  dose: { tagline: "Obsolete anaesthetic — arrhythmias and liver toxicity.",
    adult: [{ ind: "—", text: "Obsolete." }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("diethyl-ether", {
  inn: "Diethyl ether (ether)", atc: "N01AA01", cls: "Inhalational general anaesthetic (historical)",
  linked: ["halothane", "ketamine"],
  forms: [NOLAB],
  moa: "Reversible CNS depression; mechanism unclear; raises adrenaline/noradrenaline in rats [PubChem].",
  pk: ["Induction needs 100,000–150,000 ppm (10–15%) [PubChem]."],
  ind: { adult: ["General anaesthesia (historical; slow induction without premedication) [PubChem].", "Formerly IV circulation-time test; ether spirit for flatulence [PubChem]."], paed: ["Not established [NEP]."] },
  adult: [["—", "Historical [PubChem]."]],
  paed: { tiers: ["Not established [NEP]."], transition: "—", calcNote: "No calculator." },
  adj: {},
  tox: { human: "CNS depression; irritates mucous membranes [PubChem]. Highly flammable/explosive [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "Supportive [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Acute and chronic respiratory disease; advanced renal disease [PubChem]."],
  ae: { common: ["Airway irritation, slow induction [PubChem]."], serious: [] },
  monitor: ["—"],
  local: notBT(),
  calc: [],
  sources: [PC("Diethyl ether", 3283, "HSDB"), NEML_SRC],
  dose: { tagline: "Historic anaesthetic — slow irritant induction; explosive.",
    adult: [{ ind: "—", text: "Historical." }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("ioxaglic-acid", {
  inn: "Ioxaglic acid (ioxaglate; Hexabrix — discontinued)", atc: "V08AB03", cls: "Ionic dimeric low-osmolality iodinated contrast medium",
  linked: ["iohexol"],
  forms: [NOLAB, "Hexabrix 320 (meglumine/sodium ioxaglate) — former product [PubChem]."],
  moa: "Iodine opacifies vessels/organs on X-ray [PubChem].",
  pk: ["Renal elimination; α t½ 12 min, β t½ about 92 min (61–140) [PubChem]."],
  ind: { adult: ["Diagnostic intravascular imaging (angiography, urography, CT) in adults and children (former label) [PubChem]."], paed: ["As adults (former label) [PubChem]."] },
  adult: [["—", "Discontinued [NEP]."]],
  paed: { tiers: ["Not established [NEP]."], transition: "—", calcNote: "No calculator." },
  adj: { other: "Ionic media inhibit coagulation more than non-ionic in vitro — avoid prolonged blood contact in syringes [PubChem]." },
  tox: { human: "Inadvertent intrathecal use: death, convulsions, cerebral haemorrhage, coma, paralysis, arachnoiditis, acute renal failure, cardiac arrest, rhabdomyolysis [PubChem]. Permanent paralysis possible after cerebral/spinal arteriography [PubChem].", animal: LD, manage: "Supportive [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Intrathecal use [PubChem]."],
  ae: { common: ["Not established in sources read [NEP]."], serious: ["Neurological injury after arteriography [PubChem]", "Contrast hypersensitivity (class) [UNVERIFIED-KNOWLEDGE]"] },
  monitor: ["—"],
  local: notBT("Iohexol [UNVERIFIED-KNOWLEDGE]."),
  calc: [],
  sources: [PC("Ioxaglic acid", 3742, "DrugBank, HSDB, LactMed"), NEML_SRC],
  dose: { tagline: "Discontinued ionic contrast medium — never intrathecal.",
    cautionTitle: "Not for intrathecal use (former boxed warning)",
    caution: "Serious adverse reactions — death, convulsions, cerebral haemorrhage, coma, paralysis, arachnoiditis, acute renal failure, cardiac arrest, seizures, rhabdomyolysis — have been reported after inadvertent intrathecal administration of iodinated contrast media not indicated for intrathecal use [PubChem, from the former US boxed warning].",
    adult: [{ ind: "—", text: "Discontinued." }],
    child: [{ ind: "—", text: "Discontinued." }] }
});

})();
