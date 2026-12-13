/* Clinical Disease Guide — Drug monograph database, batch FX-157 (14 Dec 2026): anileridine, methysergide, metrifonate,
   sodium aurothiomalate, trichlormethiazide. No current label read. Sources: PubChem (DrugBank/HSDB — HSDB quotes older US labels,
   incl. methysergide boxed warning; LactMed) and Europe PMC abstracts. Uses FDB_M from js/fdb-a2.js. */
(function () { // FX-157 scope
const NEML_SRC = ["BT-NEML", "National Essential Medicines List 2025 — Ministry of Health, Bhutan", ""];
const notBT = (alt) => ({ neml: "Not on the Bhutan NEML 2025 [BT-NEML]." + (alt ? " " + alt : ""), strengths: "Not available through the Bhutan formulary.", stg: "Not in Bhutan STG 2024 [BT-STG]." });
const LD = "Animal LD50: Not established in primary source. [NEP]";
const NOLAB = "No current label found in DailyMed, BDPM (France) or CIMA (Spain), searched 13–14 Dec 2026 [NEP].";
const LIT = (cite, id) => ["Lit", cite, /^PMC/.test(id) ? "https://europepmc.org/article/PMC/" + id : "https://europepmc.org/article/MED/" + id];
const PC = (name, cid, what) => ["PubChem", name + " — PubChem CID " + cid + " (" + what + "), accessed 14 Dec 2026", "https://pubchem.ncbi.nlm.nih.gov/compound/" + cid];

FDB_M("anileridine", {
  inn: "Anileridine (Leritine — discontinued)", atc: "N01AH05", cls: "Pethidine-related opioid analgesic",
  linked: ["pethidine", "morphine", "naloxone"],
  forms: [NOLAB],
  moa: "Opioid receptor agonist (G-protein coupled) [PubChem].",
  pk: ["Duration 2–4 h, slightly shorter than pethidine; reasonably effective orally [PubChem]."],
  ind: { adult: ["Moderate to severe pain (medical, surgical, obstetric, dental); anaesthesia adjunct (historical) [PubChem]."], paed: ["Not established [NEP]."] },
  adult: [["Equianalgesia", "IV 40 mg anileridine ≈ 100 mg pethidine [PubChem]. No current label dose [NEP]."]],
  paed: { tiers: ["Not established [NEP]."], transition: "—", calcNote: "No calculator." },
  adj: { hepatic: "Opioids: longer action in hepatic insufficiency — caution [PubChem].", other: "Hypoventilation → hypercapnia → raised intracranial pressure: caution with head injury or intracranial lesions [PubChem]." },
  tox: { human: "Adverse effects and interactions similar to pethidine [PubChem].", animal: LD, manage: "Naloxone [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Not established in sources read [NEP]."],
  ae: { common: ["As pethidine [PubChem]."], serious: ["Respiratory depression [PubChem]"] },
  monitor: ["Respiration, sedation [UNVERIFIED-KNOWLEDGE]."],
  local: notBT("Morphine or pethidine [UNVERIFIED-KNOWLEDGE]."),
  calc: [],
  sources: [PC("Anileridine", 8944, "DrugBank, HSDB"), NEML_SRC],
  dose: { tagline: "Discontinued pethidine-like opioid — 40 mg IV ≈ 100 mg pethidine; lasts 2–4 h.",
    adult: [{ ind: "—", text: "Discontinued." }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("methysergide", {
  inn: "Methysergide (maleate; Sansert/Deseril — discontinued)", atc: "N02CA04", cls: "Ergot serotonin antagonist — migraine prophylaxis",
  linked: ["propranolol", "ergotamine", "pizotifen"],
  forms: [NOLAB],
  moa: "Serotonin antagonist; some vasoconstrictor and α-blocking activity [PubChem].",
  pk: ["Partly converted to methylergometrine, which has a longer half-life than methysergide [PubChem]."],
  ind: { adult: ["Prevention of vascular headache in patients with ≥ 1 severe attack weekly or uncontrollable headaches (former US label) [PubChem].", "Sometimes carcinoid GI hypermotility [PubChem]."], paed: ["Not established [NEP]."] },
  adult: [["Migraine prophylaxis", "Discontinued — no dose in sources read [NEP]."]],
  paed: { tiers: ["Not established [NEP]."], transition: "—", calcNote: "No calculator." },
  adj: { preg: "Contraindicated in pregnancy and lactation [PubChem]." },
  tox: { human: "Retroperitoneal, pleuropulmonary and cardiac-valve fibrosis with long-term uninterrupted use [PubChem].", animal: LD, manage: "Stop; fibrosis may regress [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Hypersensitivity incl. tartrazine [PubChem].", "Pregnancy, lactation [PubChem].", "Peripheral vascular disease, severe arteriosclerosis (and other conditions listed in the label) [PubChem]."],
  ae: { common: ["Not established in sources read [NEP]."], serious: ["Retroperitoneal fibrosis [PubChem]", "Pleuropulmonary fibrosis [PubChem]", "Fibrotic cardiac valve thickening, murmurs, bruits [PubChem]"] },
  monitor: ["Patients must report symptoms of fibrosis immediately [PubChem]."],
  local: notBT("Propranolol or amitriptyline for migraine prevention [UNVERIFIED-KNOWLEDGE]."),
  calc: [],
  sources: [PC("Methysergide", 9681, "DrugBank, HSDB (former US label)"), NEML_SRC],
  dose: { tagline: "Discontinued migraine preventer — long use causes retroperitoneal, lung and valve fibrosis.",
    cautionTitle: "Fibrosis (former boxed warning)",
    caution: "Retroperitoneal fibrosis, pleuropulmonary fibrosis and fibrotic thickening of cardiac valves may occur with long-term methysergide maleate therapy; it must be reserved for prophylaxis in patients with severe, uncontrollable vascular headache [PubChem, from the former US boxed warning].",
    adult: [{ ind: "—", text: "Discontinued." }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("metrifonate", {
  inn: "Metrifonate (trichlorfon)", atc: "P02BB01", cls: "Organophosphate anthelmintic (cholinesterase inhibitor)",
  linked: ["praziquantel", "atropine", "pralidoxime"],
  forms: [NOLAB],
  moa: "Organophosphate acetylcholinesterase inhibitor (via dichlorvos) [PubChem].",
  pk: ["Plasma half-time about 2 h in humans [PubChem]."],
  ind: { adult: ["Formerly Schistosoma haematobium and other helminths (hookworm, ascaris, trichuris, creeping eruption); trialled then withdrawn for Alzheimer's disease [PubChem]."], paed: ["Not established [NEP]."] },
  adult: [["—", "No dose in sources read; praziquantel is standard [NEP]."]],
  paed: { tiers: ["Not established [NEP]."], transition: "—", calcNote: "No calculator." },
  adj: { other: "Avoid recent insecticide exposure; no depolarising neuromuscular blockers (suxamethonium) for ≥ 48 h after treatment [PubChem]." },
  tox: { human: "Organophosphate poisoning in overdose; 60% RBC and 80% plasma cholinesterase depression caused only minor nausea, vomiting, diarrhoea at treatment doses [PubChem].", animal: LD, manage: "Atropine ± oxime (organophosphate) [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Recent cholinesterase-inhibitor/insecticide exposure [PubChem]."],
  ae: { common: ["Nausea, vomiting, diarrhoea [PubChem]."], serious: ["Cholinergic toxicity [PubChem]"] },
  monitor: ["Cholinesterase (historical) [UNVERIFIED-KNOWLEDGE]."],
  local: notBT("Praziquantel for schistosomiasis [UNVERIFIED-KNOWLEDGE]."),
  calc: [],
  sources: [PC("Metrifonate (trichlorfon)", 5853, "HSDB"), NEML_SRC],
  dose: { tagline: "Organophosphate schistosomicide (former WHO choice) — avoid suxamethonium for 48 h; praziquantel replaced it.",
    adult: [{ ind: "—", text: "No current label." }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("sodium-aurothiomalate", {
  inn: "Sodium aurothiomalate (gold sodium thiomalate; Myochrysine)", atc: "M01CB01", cls: "Injectable gold DMARD",
  linked: ["auranofin", "methotrexate", "hydroxychloroquine"],
  forms: [NOLAB, "IM injection (historical) [PubChem]."],
  moa: "Gold compound DMARD [PubChem].",
  pk: ["Biphasic: early t½ about 43 h, late about 6 days; mean disposition half-life up to 25 days [PubChem]."],
  ind: { adult: ["Adult rheumatoid arthritis with continued activity despite conservative therapy; psoriatic arthritis, Felty's syndrome (not in US label) [PubChem]."], paed: ["Juvenile rheumatoid arthritis (former US label) [PubChem]."] },
  adult: [["Rheumatoid arthritis", "No current label dose read [NEP]."]],
  paed: { tiers: ["Not established [NEP]."], transition: "—", calcNote: "No calculator." },
  adj: { other: "Impaired sulfoxidation may predispose to toxicity [PubChem]." },
  tox: { human: "Gold toxicity: dermatitis, blood dyscrasias, nephrotoxicity (class) [PubChem; UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "Stop; dimercaprol for severe gold toxicity [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Not established in sources read [NEP]."],
  ae: { common: ["Dermatitis — the most common reaction; any (pruritic) eruption is gold until proven otherwise [PubChem]."], serious: ["Nitritoid/vasomotor reactions within minutes–hours: weakness, dizziness, nausea, sweating, flushing, hypotension [PubChem]", "Delayed flare of joint pain [PubChem]"] },
  monitor: ["Skin, blood counts, urine protein (class) [UNVERIFIED-KNOWLEDGE]."],
  local: notBT("Methotrexate is the first DMARD [UNVERIFIED-KNOWLEDGE]."),
  calc: [],
  sources: [PC("Sodium aurothiomalate", 22318, "DrugBank, HSDB, LactMed"), NEML_SRC],
  dose: { tagline: "Injectable gold for rheumatoid arthritis — dermatitis and nitritoid reactions common; largely abandoned.",
    adult: [{ ind: "—", text: "No current label." }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("trichlormethiazide", {
  inn: "Trichlormethiazide", atc: "C03AA06", cls: "Long-acting thiazide diuretic",
  linked: ["hydrochlorothiazide", "hydroflumethiazide"],
  forms: [NOLAB, "Still used in Japan [Lit]."],
  moa: "Thiazide; inhibits chloride (and sodium) reabsorption; about 250 times as active as chlorothiazide per mg [PubChem].",
  pk: ["Half-life 2–7 h but action > 24 h, allowing less frequent dosing [PubChem]."],
  ind: { adult: ["Oedema (incl. heart failure) and hypertension [PubChem].", "Comparator to esaxerenone in Japanese uncontrolled hypertension (EXCITE-HT, 585 patients, 12 weeks) [Lit]."], paed: ["Not established [NEP]."] },
  adult: [["Hypertension / oedema", "Not established — no label read [NEP]."]],
  paed: { tiers: ["Not established [NEP]."], transition: "—", calcNote: "No calculator." },
  adj: { renal: "Caution in renal disease [PubChem].", preg: "Thiazides contraindicated in healthy pregnant women with mild oedema [PubChem]." },
  tox: { human: "Electrolyte disturbance (class) [PubChem].", animal: LD, manage: "—" },
  contra: ["Anuria; thiazide/sulfonamide hypersensitivity [PubChem]."],
  ae: { common: ["Hypokalaemia [PubChem]."], serious: ["Hyponatraemia, hypochloraemic alkalosis [PubChem]"] },
  monitor: ["Serum electrolytes periodically [PubChem]."],
  local: notBT("Hydrochlorothiazide [UNVERIFIED-KNOWLEDGE]."),
  calc: [],
  sources: [PC("Trichlormethiazide", 5560, "DrugBank, HSDB, LactMed"), LIT("Katsuya T, Kario K, Ohishi M, et al. BMI and esaxerenone vs trichlormethiazide in Japanese uncontrolled hypertension (EXCITE-HT). J Clin Hypertens 2026 (PMC13279341)", "PMC13279341"), NEML_SRC],
  dose: { tagline: "Potent long-acting thiazide (Japan) — once-daily or less often; check potassium.",
    adult: [{ ind: "—", text: "No current label read." }],
    child: [{ ind: "—", text: "Not established." }] }
});

})();
