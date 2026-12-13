/* Clinical Disease Guide — Drug monograph database, batch FX-167 (14 Dec 2026): emetine, dihydrotachysterol, triflupromazine,
   cefradine, methaqualone. No current label read. Sources: PubChem (DrugBank/HSDB/LactMed) and Europe PMC abstracts.
   Uses FDB_M from js/fdb-a2.js. */
(function () { // FX-167 scope
const NEML_SRC = ["BT-NEML", "National Essential Medicines List 2025 — Ministry of Health, Bhutan", ""];
const notBT = (alt) => ({ neml: "Not on the Bhutan NEML 2025 [BT-NEML]." + (alt ? " " + alt : ""), strengths: "Not available through the Bhutan formulary.", stg: "Not in Bhutan STG 2024 [BT-STG]." });
const LD = "Animal LD50: Not established in primary source. [NEP]";
const NOLAB = "No current label found in DailyMed, BDPM (France) or CIMA (Spain), searched 13–14 Dec 2026 [NEP].";
const LIT = (cite, id) => ["Lit", cite, /^PMC/.test(id) ? "https://europepmc.org/article/PMC/" + id : "https://europepmc.org/article/MED/" + id];
const PC = (name, cid, what) => ["PubChem", name + " — PubChem CID " + cid + " (" + what + "), accessed 14 Dec 2026", "https://pubchem.ncbi.nlm.nih.gov/compound/" + cid];

FDB_M("emetine", {
  inn: "Emetine (hydrochloride)", atc: "P01AX02", cls: "Ipecac alkaloid tissue amoebicide (cardiotoxic)",
  linked: ["metronidazole", "diloxanide"],
  forms: [NOLAB],
  moa: "Blocks ribosomal translocation (protein synthesis); direct myotoxin to skeletal and cardiac muscle [PubChem].",
  pk: ["Not established in sources read [NEP]."],
  ind: { adult: ["Acute amoebic dysentery, amoebic hepatitis and liver/organ abscess; no effect on cysts (historical) [PubChem]."], paed: ["Not established [NEP]."] },
  adult: [["Amoebiasis", "Historical — metronidazole is standard [UNVERIFIED-KNOWLEDGE]."]],
  paed: { tiers: ["Not established [NEP]."], transition: "—", calcNote: "No calculator." },
  adj: { other: "Patients should stay sedentary under close supervision with ECG monitoring [PubChem]." },
  tox: { human: "Cardiotoxicity: tachycardia often precedes ECG changes; precordial pain can mimic coronary thrombosis; skeletal and cardiac myopathy [PubChem]. Drug diarrhoea can mimic dysentery relapse (an improvement period usually comes first) [PubChem].", animal: LD, manage: "Stop drug; ECG monitoring [PubChem]." },
  contra: ["Not established in sources read [NEP]."],
  ae: { common: ["Diarrhoea [PubChem]."], serious: ["Cardiac toxicity [PubChem]", "Myopathy [PubChem]"] },
  monitor: ["ECG, heart rate throughout [PubChem]."],
  local: notBT("Metronidazole is listed [UNVERIFIED-KNOWLEDGE]."),
  calc: [],
  sources: [PC("Emetine", 10219, "HSDB"), NEML_SRC],
  dose: { tagline: "Old amoebicide — cardiotoxic; needs bed rest and ECG monitoring. Use metronidazole.",
    adult: [{ ind: "—", text: "Historical." }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("dihydrotachysterol", {
  inn: "Dihydrotachysterol (DHT; AT-10)", atc: "A11CC02", cls: "Synthetic vitamin D analogue",
  linked: ["calcitriol", "alfacalcidol", "calcium-carbonate"],
  forms: [NOLAB, "Still used in some European countries for hypoparathyroidism (German cohort) [Lit]."],
  moa: "Vitamin D analogue raising serum calcium [PubChem].",
  pk: ["Not established in sources read [NEP]."],
  ind: { adult: ["Hypocalcaemia of hypoparathyroidism/pseudohypoparathyroidism; postoperative and idiopathic tetany (former US label); rickets, osteomalacia, vitamin D-dependent rickets [PubChem].", "Chronic postsurgical hypoparathyroidism with calcitriol or alfacalcidol as alternatives (cohort) [Lit]."], paed: ["Rickets (indication) [PubChem]; dose Not established [NEP]."] },
  adult: [["Hypoparathyroidism", "Not established — no label read [NEP]."]],
  paed: { tiers: ["Not established [NEP]."], transition: "—", calcNote: "No calculator." },
  adj: { renal: "Should not be used with renal insufficiency [PubChem].", other: "Infants, sarcoidosis and hypoparathyroidism may be more sensitive [PubChem]." },
  tox: { human: "Hypervitaminosis D/hypercalcaemia with excess — extreme care to prevent overdosage [PubChem]. Severe hypercalcaemia case (2018) [Lit].", animal: LD, manage: "Stop; fluids; treat hypercalcaemia [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Renal insufficiency; hyperphosphataemia [PubChem]."],
  ae: { common: ["Not established in sources read [NEP]."], serious: ["Hypercalcaemia [PubChem; Lit]"] },
  monitor: ["Serum calcium, phosphate, renal function [UNVERIFIED-KNOWLEDGE]."],
  local: notBT("Calcitriol/alfacalcidol where available [UNVERIFIED-KNOWLEDGE]."),
  calc: [],
  sources: [PC("Dihydrotachysterol", 5311071, "DrugBank, HSDB"), LIT("Stamm B, Blaschke M, Wilken L, et al. Conventional treatment and symptoms in chronic postsurgical hypoparathyroidism. JBMR Plus 2022 (PMC8861984)", "PMC8861984"), LIT("Jalbert M, Mignot A, Gauchez AS, et al. Severe hypercalcemia of unusual cause: case report and review. Nephrol Ther 2018 (PMID 29709532)", "29709532"), NEML_SRC],
  dose: { tagline: "Vitamin D analogue for hypoparathyroidism — watch calcium closely.",
    adult: [{ ind: "—", text: "No current label read." }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("triflupromazine", {
  inn: "Triflupromazine (Vesprin — discontinued)", atc: "N05AA05", cls: "Phenothiazine antipsychotic/antiemetic",
  linked: ["chlorpromazine", "prochlorperazine"],
  forms: [NOLAB],
  moa: "D1/D2 dopamine antagonist; antiemetic via D2 block [PubChem].",
  pk: ["Not established in sources read [NEP]."],
  ind: { adult: ["Psychoses; postoperative, radiation and toxin-induced nausea and vomiting (historical) [PubChem]."], paed: ["Not established [NEP]."] },
  adult: [["—", "Discontinued [NEP]."]],
  paed: { tiers: ["Not established [NEP]."], transition: "—", calcNote: "No calculator." },
  adj: { other: "Antiemetic use can mask acute surgical or neurological conditions; best for short-duration nausea [PubChem]." },
  tox: { human: "Less sedating than promazine but prolongs post-anaesthetic sleep; extrapyramidal reactions [PubChem].", animal: LD, manage: "Anticholinergic for dystonia [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Not established in sources read [NEP]."],
  ae: { common: ["Extrapyramidal reactions [PubChem]."], serious: ["Phenothiazine class effects (NMS, agranulocytosis) [UNVERIFIED-KNOWLEDGE]"] },
  monitor: ["—"],
  local: notBT("Chlorpromazine/haloperidol; metoclopramide/ondansetron [UNVERIFIED-KNOWLEDGE]."),
  calc: [],
  sources: [PC("Triflupromazine", 5568, "DrugBank, HSDB"), NEML_SRC],
  dose: { tagline: "Discontinued phenothiazine antiemetic/antipsychotic.",
    adult: [{ ind: "—", text: "Discontinued." }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("cefradine", {
  inn: "Cefradine (cephradine)", atc: "J01DB09", cls: "First-generation cephalosporin (oral/parenteral)",
  linked: ["cefalexin", "cefazolin"],
  forms: [NOLAB, "Still manufactured in China (pellets) [Lit]."],
  moa: "Binds penicillin-binding proteins; spectrum like cefalexin [PubChem].",
  pk: ["Not established in sources read [NEP]."],
  ind: { adult: ["UTI and bacterial pharyngitis (former US label) [PubChem]."], paed: ["Not established [NEP]."] },
  adult: [["UTI / pharyngitis", "No current label dose read [NEP]."]],
  paed: { tiers: ["Not established [NEP]."], transition: "—", calcNote: "No calculator." },
  adj: { other: "Caution with history of GI disease/colitis (C. difficile colitis) [PubChem]." },
  tox: { human: "Superinfection with Enterobacter, Pseudomonas, enterococci, Candida on prolonged use [PubChem].", animal: LD, manage: "—" },
  contra: ["Cephalosporin allergy (class) [UNVERIFIED-KNOWLEDGE]."],
  ae: { common: ["Not established in sources read [NEP]."], serious: ["Pseudomembranous colitis [PubChem]", "Superinfection [PubChem]"] },
  monitor: ["—"],
  local: notBT("Cefalexin [UNVERIFIED-KNOWLEDGE]."),
  calc: [],
  sources: [PC("Cefradine", 38103, "DrugBank, HSDB, LactMed"), NEML_SRC],
  dose: { tagline: "First-generation cephalosporin like cefalexin.",
    adult: [{ ind: "—", text: "No current label read." }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("methaqualone", {
  inn: "Methaqualone (Quaalude, Mandrax — controlled/withdrawn)", atc: "N05CM01", cls: "Quinazolinone sedative-hypnotic (drug of abuse)",
  linked: ["zolpidem", "diazepam"],
  forms: [NOLAB, "Designer analogues are emerging new psychoactive substances [Lit]."],
  moa: "Positive allosteric modulator of GABA-A receptors [Lit].",
  pk: ["Half-life 2–3 h [PubChem]."],
  ind: { adult: ["Formerly insomnia, sedation, muscle relaxant; may lose effect by the 2nd week [PubChem]."], paed: ["Safety not established [PubChem]."] },
  adult: [["—", "Withdrawn/controlled [NEP]."]],
  paed: { tiers: ["Not established [PubChem]."], transition: "—", calcNote: "No calculator." },
  adj: { hepatic: "Caution in liver dysfunction [PubChem].", preg: "Contraindicated in women who are or may become pregnant [PubChem].", other: "No driving; caution with depression/suicidality [PubChem]." },
  tox: { human: "Coma after 2.4 g; coma 4–90 h after 3–7.5 g; death after 8 g; most deaths with alcohol. Abusers take 75 mg–2 g/day. Psychological and physical dependence [PubChem].", animal: LD, manage: "Supportive [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Pregnancy [PubChem]."],
  ae: { common: ["Sedation [PubChem]."], serious: ["Dependence [PubChem]", "Coma, death in overdose (esp. with alcohol) [PubChem]"] },
  monitor: ["—"],
  local: notBT(),
  calc: [],
  sources: [PC("Methaqualone", 6292, "DrugBank, HSDB"), LIT("Chojnacka W, Teng J, Kim JJ, et al. Structural insights into GABA-A receptor potentiation by Quaalude. Nat Commun 2024 (PMC11187190)", "PMC11187190"), LIT("Wachełko O, Tusiewicz K, Zawadzki M, Szpot P. Designer methaqualone analogs — review. Forensic Toxicol 2026 (PMID 42289025)", "42289025"), NEML_SRC],
  dose: { tagline: "Withdrawn hypnotic of abuse (Quaalude/Mandrax) — dependence; overdose fatal with alcohol.",
    adult: [{ ind: "—", text: "Withdrawn." }],
    child: [{ ind: "—", text: "Not established." }] }
});

})();
