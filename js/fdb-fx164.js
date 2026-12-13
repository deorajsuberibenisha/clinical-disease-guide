/* Clinical Disease Guide — Drug monograph database, batch FX-164 (14 Dec 2026): silver, lithium chloride, phenothrin,
   g-strophanthin (ouabain), calcium carbimide. No current label read. Sources: PubChem (DrugBank/HSDB/T3DB/LactMed) and
   Europe PMC abstracts. Uses FDB_M from js/fdb-a2.js. */
(function () { // FX-164 scope
const NEML_SRC = ["BT-NEML", "National Essential Medicines List 2025 — Ministry of Health, Bhutan", ""];
const notBT = (alt) => ({ neml: "Not on the Bhutan NEML 2025 [BT-NEML]." + (alt ? " " + alt : ""), strengths: "Not available through the Bhutan formulary.", stg: "Not in Bhutan STG 2024 [BT-STG]." });
const LD = "Animal LD50: Not established in primary source. [NEP]";
const NOLAB = "No current label found in DailyMed, BDPM (France) or CIMA (Spain), searched 13–14 Dec 2026 [NEP].";
const LIT = (cite, id) => ["Lit", cite, /^PMC/.test(id) ? "https://europepmc.org/article/PMC/" + id : "https://europepmc.org/article/MED/" + id];
const PC = (name, cid, what) => ["PubChem", name + " — PubChem CID " + cid + " (" + what + "), accessed 14 Dec 2026", "https://pubchem.ncbi.nlm.nih.gov/compound/" + cid];

FDB_M("silver", {
  inn: "Silver (metallic / nanocrystalline)", atc: "D08AL30", cls: "Topical antimicrobial metal",
  linked: ["silver-sulfadiazine"],
  forms: ["Nanocrystalline silver wound dressings (e.g. Acticoat 7) [PubChem]. Topical acne and dental-caries products [PubChem]."],
  moa: "Silver ions are antimicrobial; dressings form an antimicrobial barrier [PubChem].",
  pk: ["Biological half-life up to 50 days in human liver; 1–52 days in lung [PubChem]."],
  ind: { adult: ["Antimicrobial wound dressings (burns, surgical wounds) [PubChem].", "Topical acne; dental caries management [PubChem]."], paed: ["Not established [NEP]."] },
  adult: [["Wound dressing", "Per dressing instructions [NEP]."]],
  paed: { tiers: ["Not established [NEP]."], transition: "—", calcNote: "Topical." },
  adj: {},
  tox: { human: "Argyria (blue-grey skin) with chronic exposure [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "—" },
  contra: ["Not established in sources read [NEP]."],
  ae: { common: ["Not established in sources read [NEP]."], serious: ["Argyria [UNVERIFIED-KNOWLEDGE]"] },
  monitor: ["—"],
  local: notBT("Silver sulfadiazine cream for burns [UNVERIFIED-KNOWLEDGE]."),
  calc: [],
  sources: [PC("Silver", 23954, "DrugBank, HSDB, LactMed"), NEML_SRC],
  dose: { tagline: "Silver dressings for infected or burn wounds.",
    adult: [{ ind: "Dressing", text: "As per product." }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("lithium-chloride", {
  inn: "Lithium chloride", atc: "N05AN01", cls: "Lithium salt (experimental; LiDCO indicator)",
  linked: ["lithium"],
  forms: [NOLAB, "Lithium carbonate is the usual therapeutic salt [UNVERIFIED-KNOWLEDGE]."],
  moa: "Lithium ion [PubChem].",
  pk: ["T½ about 19.8 h after 24 mmol oral solution; range 5–40 h (mostly 15–30 h), longer with duration and poor renal function [PubChem]."],
  ind: { adult: ["Experimental immunomodulator [PubChem].", "Indicator for lithium-dilution cardiac output monitoring (no source read) [UNVERIFIED-KNOWLEDGE]."], paed: ["Not established [NEP]."] },
  adult: [["—", "Not established [NEP]."]],
  paed: { tiers: ["Not established [NEP]."], transition: "—", calcNote: "No calculator." },
  adj: { preg: "Lithium passes into milk — do not breastfeed [PubChem].", other: "Sodium loss (illness, fluid restriction, heavy sweating) can raise lithium levels [PubChem]." },
  tox: { human: "Lithium absorbed via lungs from LiCl-coated heat-moisture exchangers in 27 ventilated ICU patients [PubChem]. Lithium toxicity (class) [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "Fluids; haemodialysis for severe lithium toxicity [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Breastfeeding [PubChem]."],
  ae: { common: ["Not established in sources read [NEP]."], serious: ["Lithium toxicity [UNVERIFIED-KNOWLEDGE]"] },
  monitor: ["Lithium level if systemic exposure [UNVERIFIED-KNOWLEDGE]."],
  local: notBT("Lithium carbonate for bipolar disorder [UNVERIFIED-KNOWLEDGE]."),
  calc: [],
  sources: [PC("Lithium chloride", 433294, "HSDB"), NEML_SRC],
  dose: { tagline: "Lithium salt used mostly experimentally — treatment uses lithium carbonate.",
    adult: [{ ind: "—", text: "Not established." }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("phenothrin", {
  inn: "Phenothrin (d-phenothrin)", atc: "P03AC03", cls: "Synthetic pyrethroid pediculicide",
  linked: ["permethrin", "malathion"],
  forms: [NOLAB, "Head-lice lotions/shampoos in Europe and Japan [UNVERIFIED-KNOWLEDGE]. 3% 'jigger lotion' (Kenya trials) [Lit]."],
  moa: "Prolongs sodium-channel opening in insect nerves [PubChem].",
  pk: ["Not established in sources read [NEP]."],
  ind: { adult: ["Head lice (aqueous/alcoholic lotion vs carbaryl/malathion; 101 subjects) [PubChem].", "Tungiasis: single 3% application improved early cure vs potassium permanganate (not by day 10–14) [Lit]."], paed: ["Tungiasis trial included children ≥ 2 years [Lit]."] },
  adult: [["Tungiasis (trial)", "3% lotion, single application [Lit]."]],
  paed: { tiers: ["≥ 2 years: 3% lotion single dose (trial) [Lit]."], transition: "—", calcNote: "Topical." },
  adj: {},
  tox: { human: "Not established in sources read [NEP].", animal: "LD50 rat and mouse oral > 500 mg/kg; d-phenothrin > 600 mg/kg IV did not cause T or CS syndrome in rats [PubChem].", manage: "—" },
  contra: ["Not established in sources read [NEP]."],
  ae: { common: ["Not established in sources read [NEP]."], serious: [] },
  monitor: ["—"],
  local: notBT("Permethrin [UNVERIFIED-KNOWLEDGE]."),
  calc: [],
  sources: [PC("Phenothrin", 4767, "HSDB, T3DB"), LIT("Suzuki K, Ongaya A, Amukoye E, Kamiya Y. 3% phenothrin jigger lotion vs potassium permanganate for tungiasis, Kenya. Trop Med Infect Dis 2026 (PMC12944936)", "PMC12944936"), NEML_SRC],
  dose: { tagline: "Pyrethroid for head lice and jiggers (tungiasis).",
    adult: [{ ind: "Tungiasis", text: "3% lotion once." }],
    child: [{ ind: "≥ 2 y tungiasis", text: "3% lotion once." }] }
});

FDB_M("g-strophanthin", {
  inn: "g-Strophanthin (ouabain)", atc: "C01AC01", cls: "Fast-acting cardiac glycoside (IV)",
  linked: ["digoxin"],
  forms: [NOLAB],
  moa: "Inhibits Na⁺/K⁺-ATPase, raising intracellular Na⁺ and Ca²⁺ (positive inotropy) [PubChem].",
  pk: ["Almost entirely renal; t½ about 21 h in normal adults, longer in elderly and much longer in renal failure [PubChem]. Sublingual absorption studied (1979) [Lit]."],
  ind: { adult: ["Atrial fibrillation/flutter and heart failure (historical) [PubChem]."], paed: ["Not established [NEP]."] },
  adult: [["—", "No current label [NEP]."]],
  paed: { tiers: ["Not established [NEP]."], transition: "—", calcNote: "No calculator." },
  adj: { renal: "Much longer half-life in renal failure [PubChem]." },
  tox: { human: "Cardiac glycoside toxicity (arrhythmia, hyperkalaemia) [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "Digoxin-specific Fab may cross-react (unclear) [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Not established in sources read [NEP]."],
  ae: { common: ["Not established in sources read [NEP]."], serious: ["Glycoside toxicity [UNVERIFIED-KNOWLEDGE]"] },
  monitor: ["ECG, potassium, renal function [UNVERIFIED-KNOWLEDGE]."],
  local: notBT("Digoxin is listed [UNVERIFIED-KNOWLEDGE]."),
  calc: [],
  sources: [PC("Ouabain", 439501, "DrugBank, HSDB"), LIT("Erdle HP, Schultz KD, Wetzel E, Gross F. Absorption and excretion of g-strophanthin after IV or sublingual administration. Dtsch Med Wochenschr 1979 (PMID 456272)", "456272"), NEML_SRC],
  dose: { tagline: "IV cardiac glycoside (ouabain) — renal excretion; no current label.",
    adult: [{ ind: "—", text: "No current label." }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("calcium-carbimide", {
  inn: "Calcium carbimide (citrated calcium cyanamide; Temposil)", atc: "N07BB02", cls: "Aldehyde dehydrogenase inhibitor — alcohol deterrent",
  linked: ["disulfiram", "naltrexone", "acamprosate"],
  forms: [NOLAB, "Formerly Temposil (Canada, UK, Europe); never FDA-approved [PubChem]."],
  moa: "Potent aldehyde dehydrogenase inhibitor; drinking alcohol makes acetaldehyde build up (unpleasant reaction) [PubChem].",
  pk: ["Rapid metabolism; apparent half-life 92.4 min [PubChem]."],
  ind: { adult: ["Alcohol dependence (deterrent) [PubChem]."], paed: ["Not established [NEP]."] },
  adult: [["Alcohol dependence", "Discontinued — no dose in sources read [NEP]."]],
  paed: { tiers: ["Not established [NEP]."], transition: "—", calcNote: "No calculator." },
  adj: {},
  tox: { human: "Carbimide–ethanol reaction: hypotension and tachycardia as acetaldehyde rises — potentially serious in alcoholics [PubChem]. Liver damage (4 registry cases) [Lit].", animal: LD, manage: "Supportive [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Not established in sources read [NEP]."],
  ae: { common: ["Not established in sources read [NEP]."], serious: ["Hypotension/tachycardia with alcohol [PubChem]", "Hepatotoxicity [Lit]"] },
  monitor: ["Liver function [Lit]."],
  local: notBT("Psychosocial treatment; naltrexone/acamprosate where available [UNVERIFIED-KNOWLEDGE]."),
  calc: [],
  sources: [PC("Calcium carbimide", 56955933, "DrugBank, HSDB"), LIT("Verge C, Lucena MI, López-Torres E, et al. Adverse hepatic reactions associated with calcium carbimide and disulfiram therapy. World J Gastroenterol 2006 (PMC4087419)", "PMC4087419"), NEML_SRC],
  dose: { tagline: "Short-acting disulfiram-like alcohol deterrent — hepatotoxicity reported.",
    adult: [{ ind: "—", text: "Discontinued." }],
    child: [{ ind: "—", text: "Not established." }] }
});

})();
