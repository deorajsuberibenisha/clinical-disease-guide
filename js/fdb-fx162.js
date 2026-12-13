/* Clinical Disease Guide — Drug monograph database, batch FX-162 (14 Dec 2026): boric acid, sodium borate, ammonium chloride,
   copper sulfate, fumaric acid. No current label read. Sources: PubChem (DrugBank/HSDB/T3DB/CIR) and Europe PMC abstracts.
   Uses FDB_M from js/fdb-a2.js. */
(function () { // FX-162 scope
const NEML_SRC = ["BT-NEML", "National Essential Medicines List 2025 — Ministry of Health, Bhutan", ""];
const notBT = (alt) => ({ neml: "Not on the Bhutan NEML 2025 [BT-NEML]." + (alt ? " " + alt : ""), strengths: "Not available through the Bhutan formulary.", stg: "Not in Bhutan STG 2024 [BT-STG]." });
const LD = "Animal LD50: Not established in primary source. [NEP]";
const NOLAB = "No current label found in DailyMed, BDPM (France) or CIMA (Spain), searched 13–14 Dec 2026 [NEP].";
const LIT = (cite, id) => ["Lit", cite, /^PMC/.test(id) ? "https://europepmc.org/article/PMC/" + id : "https://europepmc.org/article/MED/" + id];
const PC = (name, cid, what) => ["PubChem", name + " — PubChem CID " + cid + " (" + what + "), accessed 14 Dec 2026", "https://pubchem.ncbi.nlm.nih.gov/compound/" + cid];

FDB_M("boric-acid", {
  inn: "Boric acid", atc: "S02AA03", cls: "Weak antiseptic / eye irrigant",
  linked: ["sodium-borate"],
  forms: [NOLAB, "Ophthalmic irrigating solutions (US OTC eyewash) [PubChem]."],
  moa: "Weak bacteriostatic/antifungal [PubChem].",
  pk: ["Elimination half-life 13–24 h in human poisoning [PubChem]."],
  ind: { adult: ["Eye irrigation to cleanse and soothe, remove loose foreign material [PubChem].", "Formerly mild antiseptic in mouthwashes, burn dressings, nappy powders — efficacy doubtful [PubChem].", "Vaginal capsules for non-albicans/recurrent vulvovaginal candidiasis (no source read here) [UNVERIFIED-KNOWLEDGE]."], paed: ["Never on infant skin/nappy area [PubChem]."] },
  adult: [["Eye irrigation", "Per product label [NEP]."]],
  paed: { tiers: ["Avoid powders/ointments — neonatal deaths [PubChem]."], transition: "—", calcNote: "No calculator." },
  adj: {},
  tox: { human: "Serious poisoning and deaths from powders and ointments; a nursery outbreak of vomiting, diarrhoea, dehydration and exfoliative ('boiled lobster') dermatitis was boric acid, not infection [PubChem]. Chronic rectal/vaginal use risks intoxication [PubChem].", animal: LD, manage: "Supportive; dialysis for severe poisoning [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Broken skin, infants, chronic mucosal use (risk of intoxication) [PubChem]."],
  ae: { common: ["Not established in sources read [NEP]."], serious: ["Systemic boron poisoning [PubChem]"] },
  monitor: ["—"],
  local: notBT(),
  calc: [],
  sources: [PC("Boric acid", 7628, "DrugBank, HSDB"), NEML_SRC],
  dose: { tagline: "Eyewash antiseptic — never on infant skin; powders and ointments have killed babies.",
    adult: [{ ind: "Eye irrigation", text: "As labelled." }],
    child: [{ ind: "Infants", text: "Do not use on skin." }] }
});

FDB_M("sodium-borate", {
  inn: "Sodium borate (borax)", atc: "S01AX07", cls: "Weak antiseptic / astringent (external only)",
  linked: ["boric-acid"],
  forms: [NOLAB],
  moa: "Feeble bacteriostatic like boric acid; mild astringent [PubChem].",
  pk: ["Readily absorbed from the gut; urinary excretion, t½ about 24 h [PubChem]."],
  ind: { adult: ["External only; formerly gargle/mouthwash; borax glycerin/honey for mouth — should not be used [PubChem].", "Skeletal fluorosis: 300–1,100 mg/day over 3 months in 31 patients (study) [PubChem]."], paed: ["Not established [NEP]."] },
  adult: [["—", "Not for internal use [PubChem]."]],
  paed: { tiers: ["Not established [NEP]."], transition: "—", calcNote: "No calculator." },
  adj: {},
  tox: { human: "Serious poisonings and deaths from powders and ointments [PubChem].", animal: LD, manage: "Supportive [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Internal use [PubChem]."],
  ae: { common: ["Not established in sources read [NEP]."], serious: ["Boron poisoning [PubChem]"] },
  monitor: ["—"],
  local: notBT(),
  calc: [],
  sources: [PC("Sodium borate (borax)", 16211214, "DrugBank, HSDB"), NEML_SRC],
  dose: { tagline: "Borax — external only; mouth paints should no longer be used.",
    adult: [{ ind: "—", text: "Not for internal use." }],
    child: [{ ind: "—", text: "Avoid." }] }
});

FDB_M("ammonium-chloride", {
  inn: "Ammonium chloride", atc: "G04BA01", cls: "Systemic/urinary acidifier; expectorant",
  linked: ["sodium-chloride", "potassium-chloride"],
  forms: [NOLAB, "Ingredient in cough syrups [PubChem]."],
  moa: "Ammonium converted to urea in the liver releasing H⁺ and Cl⁻ — acidifies [PubChem].",
  pk: ["Half-life unknown [PubChem]."],
  ind: { adult: ["Metabolic alkalosis from chloride loss (vomiting, gastric suction, fistula, pyloric stenosis) [PubChem].", "Expectorant [PubChem]."], paed: ["Not established [NEP]."] },
  adult: [["Metabolic alkalosis", "Not established — no label read [NEP]."]],
  paed: { tiers: ["Not established [NEP]."], transition: "—", calcNote: "No calculator." },
  adj: { renal: "Contraindicated in renal impairment [PubChem].", hepatic: "Contraindicated in hepatic impairment [PubChem].", other: "In alkalosis from potassium depletion, potassium chloride is needed as well [PubChem]." },
  tox: { human: "Ammonia toxicity: pallor, sweating, irregular breathing, vomiting, bradycardia, arrhythmias, twitching, seizures, coma [PubChem].", animal: LD, manage: "Stop; supportive [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Hepatic or renal impairment [PubChem]."],
  ae: { common: ["Not established in sources read [NEP]."], serious: ["Ammonia toxicity [PubChem]"] },
  monitor: ["Signs of ammonia toxicity; acid–base [PubChem]."],
  local: notBT("Sodium chloride ± potassium chloride for chloride-responsive alkalosis [UNVERIFIED-KNOWLEDGE]."),
  calc: [],
  sources: [PC("Ammonium chloride", 25517, "DrugBank, HSDB"), NEML_SRC],
  dose: { tagline: "Acidifier for chloride-loss alkalosis — never in liver or kidney failure (ammonia toxicity).",
    adult: [{ ind: "—", text: "No current label." }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("copper-sulfate", {
  inn: "Copper sulfate (cupric sulfate)", atc: "V03AB20", cls: "Copper salt — formerly emetic/antidote; trace element",
  linked: ["zinc-sulfate", "penicillamine"],
  forms: [NOLAB, "Trace-element additive in multivitamin products [DailyMed search]."],
  moa: "Copper source; forms insoluble copper phosphide with white phosphorus [PubChem].",
  pk: ["Dietary copper half-life 13–33 days, mainly biliary excretion [PubChem]."],
  ind: { adult: ["Copper deficiency [PubChem].", "Formerly 1% topical for white phosphorus burns and 0.1% gastric lavage in phosphorus poisoning [PubChem]."], paed: ["Not established [NEP]."] },
  adult: [["—", "Not established — no label read [NEP]."]],
  paed: { tiers: ["Not established [NEP]."], transition: "—", calcNote: "No calculator." },
  adj: {},
  tox: { human: "Overdose/ingestion: gastroenteritis, hepatitis, nephritis [PubChem]; neurological impairment and hyperglycaemia in a 2026 case [Lit]. Routine use as an emetic not recommended (corrosive) [PubChem].", animal: LD, manage: "Supportive; chelation (e.g. penicillamine/dimercaprol) [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Use as an emetic [PubChem]."],
  ae: { common: ["Not established in sources read [NEP]."], serious: ["Haemolysis, liver and kidney injury in poisoning [PubChem; UNVERIFIED-KNOWLEDGE]"] },
  monitor: ["—"],
  local: notBT(),
  calc: [],
  sources: [PC("Copper sulfate", 24462, "DrugBank, HSDB"), LIT("Zhu X, Wang H, Su B, Lou Y. Neurological impairment and hyperglycemia after acute copper sulfate poisoning: case report. Front Med 2026 (PMC13008981)", "PMC13008981"), NEML_SRC],
  dose: { tagline: "Blue vitriol — copper source; poisonous when swallowed (gut, liver, kidney).",
    adult: [{ ind: "—", text: "Not established." }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("fumaric-acid", {
  inn: "Fumaric acid (and fumaric acid esters)", atc: "D05BX51", cls: "Antipsoriatic (fumaric acid esters)",
  linked: ["dimethyl-fumarate", "monomethyl-fumarate"],
  forms: [NOLAB, "Excipient in oral formulations and foods [PubChem]."],
  moa: "Fumaric acid esters are immunomodulatory [PubChem].",
  pk: ["Not established in sources read [NEP]."],
  ind: { adult: ["Fumaric acid ester preparations: long-term treatment of psoriasis [PubChem]."], paed: ["Not established [NEP]."] },
  adult: [["Psoriasis", "Use a licensed dimethyl fumarate product [UNVERIFIED-KNOWLEDGE]."]],
  paed: { tiers: ["Not established [NEP]."], transition: "—", calcNote: "No calculator." },
  adj: { renal: "Acute (oliguric) renal failure reported with fumaric acid ester therapy [PubChem]." },
  tox: { human: "As an excipient: relatively non-toxic and non-irritant [PubChem].", animal: LD, manage: "—" },
  contra: ["Not established in sources read [NEP]."],
  ae: { common: ["Not established in sources read [NEP]."], serious: ["Acute renal failure (2 cases; one at 0.8–1.0 g/day, day 24) [PubChem]"] },
  monitor: ["Renal function on ester therapy [PubChem]."],
  local: notBT(),
  calc: [],
  sources: [PC("Fumaric acid", 444972, "HSDB, CIR, T3DB"), NEML_SRC],
  dose: { tagline: "Excipient; its esters treat psoriasis — watch kidneys.",
    adult: [{ ind: "—", text: "Use licensed dimethyl fumarate." }],
    child: [{ ind: "—", text: "Not established." }] }
});

})();
