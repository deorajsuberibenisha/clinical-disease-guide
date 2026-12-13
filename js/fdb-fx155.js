/* Clinical Disease Guide — Drug monograph database, batch FX-155 (14 Dec 2026): chlormezanone, clofibrate, hydroflumethiazide,
   methylphenobarbital, piperazine. No current label read. Sources: PubChem (DrugBank/HSDB/LactMed) and Europe PMC abstracts.
   Uses FDB_M from js/fdb-a2.js. */
(function () { // FX-155 scope
const NEML_SRC = ["BT-NEML", "National Essential Medicines List 2025 — Ministry of Health, Bhutan", ""];
const notBT = (alt) => ({ neml: "Not on the Bhutan NEML 2025 [BT-NEML]." + (alt ? " " + alt : ""), strengths: "Not available through the Bhutan formulary.", stg: "Not in Bhutan STG 2024 [BT-STG]." });
const LD = "Animal LD50: Not established in primary source. [NEP]";
const NOLAB = "No current label found in DailyMed, BDPM (France) or CIMA (Spain), searched 13–14 Dec 2026 [NEP].";
const LIT = (cite, id) => ["Lit", cite, /^PMC/.test(id) ? "https://europepmc.org/article/PMC/" + id : "https://europepmc.org/article/MED/" + id];
const PC = (name, cid, what) => ["PubChem", name + " — PubChem CID " + cid + " (" + what + "), accessed 14 Dec 2026", "https://pubchem.ncbi.nlm.nih.gov/compound/" + cid];

FDB_M("chlormezanone", {
  inn: "Chlormezanone (Trancopal — withdrawn in most countries)", atc: "M03BB02", cls: "Centrally acting muscle relaxant / anxiolytic",
  linked: ["baclofen", "diazepam"],
  forms: [NOLAB, "Still used in China (studied with terazosin) [Lit]."],
  moa: "Acts at central benzodiazepine receptors to potentiate GABA; depresses spinal polysynaptic reflexes [PubChem].",
  pk: ["Not established in sources read [NEP]."],
  ind: { adult: ["Anxiety; muscle spasm [PubChem].", "Chronic prostatitis/pelvic pain: with terazosin for 4 weeks improved NIH-CPSI more than either alone (retrospective, 168 men) [Lit]."], paed: ["Not established [NEP]."] },
  adult: [["Muscle spasm / anxiety", "Not established — no label read [NEP]."]],
  paed: { tiers: ["Not established [NEP]."], transition: "—", calcNote: "No calculator." },
  adj: {},
  tox: { human: "Sedation at higher doses (class) [PubChem].", animal: LD, manage: "Supportive [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Not established in sources read [NEP]."],
  ae: { common: ["Generally mild and infrequent; more frequent than chlordiazepoxide in 2 studies; sedation; urine discoloration [PubChem]."], serious: ["Severe skin reactions (SJS/TEN) led to withdrawal [UNVERIFIED-KNOWLEDGE]"] },
  monitor: ["Skin reactions [UNVERIFIED-KNOWLEDGE]."],
  local: notBT("Diazepam or baclofen [UNVERIFIED-KNOWLEDGE]."),
  calc: [],
  sources: [PC("Chlormezanone", 2717, "DrugBank, HSDB"), LIT("Yan S, Li HZ, Zhang XY, Li HJ. Terazosin with chlormezanone for chronic prostatitis/chronic pelvic pain syndrome. Zhonghua Nan Ke Xue 2009 (PMID 19852273)", "19852273"), NEML_SRC],
  dose: { tagline: "Old centrally acting muscle relaxant — withdrawn in most countries; still used with terazosin in China.",
    adult: [{ ind: "—", text: "No current label." }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("clofibrate", {
  inn: "Clofibrate (Atromid-S — discontinued)", atc: "C10AB01", cls: "Fibrate lipid-lowering agent",
  linked: ["gemfibrozil", "fenofibrate"],
  forms: [NOLAB],
  moa: "Fibrate; lowers VLDL/IDL [PubChem].",
  pk: ["Clofibric acid half-life 12–35 h (mean 18–22 h), varies within a person; 29–88 h in renal failure [PubChem]."],
  ind: { adult: ["Type III dysbetalipoproteinaemia not responding to diet, gemfibrozil or nicotinic acid [PubChem].", "Only 6–11% cholesterol reduction in a primary-prevention trial [PubChem]."], paed: ["Not established [NEP]."] },
  adult: [["Type III hyperlipoproteinaemia", "Discontinued — no dose in sources read [NEP]."]],
  paed: { tiers: ["Not established [NEP]."], transition: "—", calcNote: "No calculator." },
  adj: { renal: "Half-life greatly prolonged in renal failure [PubChem]." },
  tox: { human: "Not established in sources read [NEP].", animal: LD, manage: "—" },
  contra: ["Not established in sources read [NEP]."],
  ae: { common: ["Impotence (4th most frequent of > 30 recorded effects) [PubChem]."], serious: ["Myopathy — some monitor CK [PubChem]"] },
  monitor: ["Cholesterol and triglycerides before and every 3–6 months; liver tests and blood counts periodically; CK [PubChem]."],
  local: notBT("Statins first; fenofibrate for severe hypertriglyceridaemia [UNVERIFIED-KNOWLEDGE]."),
  calc: [],
  sources: [PC("Clofibrate", 2796, "DrugBank, HSDB"), NEML_SRC],
  dose: { tagline: "Discontinued first fibrate — modest effect; use statins or fenofibrate.",
    adult: [{ ind: "—", text: "Discontinued." }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("hydroflumethiazide", {
  inn: "Hydroflumethiazide", atc: "C03AA02", cls: "Thiazide diuretic",
  linked: ["hydrochlorothiazide", "bendroflumethiazide"],
  forms: [NOLAB],
  moa: "Thiazide diuretic; like its parent but needs a smaller dose [PubChem].",
  pk: ["Biphasic: about 2 h then about 17 h (12–27 h) [PubChem]."],
  ind: { adult: ["Oedema of heart failure, cirrhosis, corticosteroid/oestrogen therapy; mild–moderate hypertension alone or combined [PubChem]."], paed: ["Not established [NEP]."] },
  adult: [["Oedema / hypertension", "Not established — no label read [NEP]."]],
  paed: { tiers: ["Not established [NEP]."], transition: "—", calcNote: "No calculator." },
  adj: { renal: "Caution in renal disease [PubChem].", preg: "Thiazides contraindicated in otherwise healthy pregnant women with or without mild oedema [PubChem]. Breastfeeding: other diuretics in low doses preferred [NLM].", other: "Potassium depletion can cause arrhythmia, especially with cardiac glycosides [PubChem]." },
  tox: { human: "Electrolyte disturbance (class) [PubChem].", animal: LD, manage: "Fluids and electrolytes [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Anuria [PubChem].", "Hypersensitivity to thiazides or sulfonamides [PubChem].", "Healthy pregnant women (mild oedema) [PubChem]."],
  ae: { common: ["Hypokalaemia (most patients) [PubChem]."], serious: ["Hyponatraemia, hypochloraemic alkalosis [PubChem]", "Phototoxicity reported [Lit]"] },
  monitor: ["Serum electrolytes periodically [PubChem]."],
  local: notBT("Hydrochlorothiazide is listed [UNVERIFIED-KNOWLEDGE]."),
  calc: [],
  sources: [PC("Hydroflumethiazide", 3647, "DrugBank, HSDB, LactMed"), LIT("Selvaag E. Phototoxic effects of oral antidiabetics and diuretics. Arzneimittelforschung 1997 (PMID 9037453)", "9037453"), NEML_SRC],
  dose: { tagline: "Thiazide diuretic like hydrochlorothiazide — watch potassium; no current label read.",
    adult: [{ ind: "—", text: "No current label; use hydrochlorothiazide." }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("methylphenobarbital", {
  inn: "Methylphenobarbital (mephobarbital; Mebaral — discontinued)", atc: "N03AA01", cls: "Barbiturate anticonvulsant / sedative",
  linked: ["phenobarbital", "primidone"],
  forms: [NOLAB],
  moa: "Barbiturate (GABA-A modulator) [PubChem].",
  pk: ["Half-life 34 h (11–67 h); R-enantiomer rapidly hydroxylated (t½ 7.5 h) [PubChem]."],
  ind: { adult: ["Sedation for anxiety; grand mal and petit mal epilepsy (historical) [PubChem]."], paed: ["Not established [NEP]."] },
  adult: [["Epilepsy / sedation", "Discontinued — no dose in sources read [NEP]."]],
  paed: { tiers: ["Not established [NEP]."], transition: "—", calcNote: "No calculator." },
  adj: { other: "Anticonvulsants: warn about increased suicidal thinking and behaviour [PubChem]." },
  tox: { human: "Barbiturate anticonvulsant class toxicity [PubChem].", animal: LD, manage: "Supportive [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Not established in sources read [NEP]."],
  ae: { common: ["Drowsiness, lethargy, vertigo, headache, hangover; myalgic or neuralgic pain [PubChem]."], serious: ["Severe CNS depression, mental depression [PubChem]", "Suicidality (anticonvulsant class) [PubChem]"] },
  monitor: ["Mood/suicidality [PubChem]."],
  local: notBT("Phenobarbital is listed [UNVERIFIED-KNOWLEDGE]."),
  calc: [],
  sources: [PC("Methylphenobarbital", 8271, "DrugBank, HSDB"), NEML_SRC],
  dose: { tagline: "Discontinued N-methyl barbiturate (pro-phenobarbital) — use phenobarbital.",
    adult: [{ ind: "—", text: "Discontinued." }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("piperazine", {
  inn: "Piperazine (citrate/adipate)", atc: "P02CB01", cls: "Anthelmintic (GABA agonist)",
  linked: ["albendazole", "mebendazole", "pyrantel"],
  forms: [NOLAB],
  moa: "GABA agonist at worm muscle membranes, causing flaccid paralysis; worms are expelled by peristalsis [PubChem].",
  pk: ["Rapid absorption; about 40% excreted in urine in 24 h; highly variable half-life [PubChem]."],
  ind: { adult: ["Alternative treatment for ascariasis and enterobiasis (pinworm) [PubChem].", "Especially useful in partial intestinal obstruction by roundworms [PubChem]."], paed: ["As adults (historical) [PubChem]."] },
  adult: [["Ascariasis / enterobiasis", "Not established — no label read [NEP]."]],
  paed: { tiers: ["Not established [NEP]."], transition: "—", calcNote: "No calculator." },
  adj: { renal: "Accumulates in renal dysfunction → neurotoxicity [PubChem].", hepatic: "May accumulate with more side effects [PubChem].", preg: "Used without apparent adverse effects; no malformations in 3 first-trimester cases (no controlled studies) [PubChem]." },
  tox: { human: "Neurotoxicity with accumulation [PubChem].", animal: LD, manage: "Supportive [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Not established in sources read [NEP]."],
  ae: { common: ["Not established in sources read [NEP]."], serious: ["Neurotoxicity in renal impairment [PubChem]"] },
  monitor: ["Renal function [PubChem]."],
  local: notBT("Albendazole or mebendazole per Bhutan STG [UNVERIFIED-KNOWLEDGE]."),
  calc: [],
  sources: [PC("Piperazine", 4837, "DrugBank, HSDB"), NEML_SRC],
  dose: { tagline: "Old roundworm/pinworm drug that paralyses worms — useful in partial roundworm obstruction; neurotoxic in renal failure.",
    adult: [{ ind: "—", text: "No current label; use albendazole/mebendazole." }],
    child: [{ ind: "—", text: "Not established." }] }
});

})();
