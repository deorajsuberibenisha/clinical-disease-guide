/* Clinical Disease Guide — Drug monograph database, batch FX-152 (14 Dec 2026): oxantel, oxiracetam, oxolinic acid, oxyquinoline,
   febarbamate. No current US/FR/ES label found. Sources: PubChem (DrugBank/HSDB/CIR) and Europe PMC abstracts
   (_work/research/pubchem, _work/research/epmc). Uses FDB_M from js/fdb-a2.js. */
(function () { // FX-152 scope
const NEML_SRC = ["BT-NEML", "National Essential Medicines List 2025 — Ministry of Health, Bhutan", ""];
const notBT = (alt) => ({ neml: "Not on the Bhutan NEML 2025 [BT-NEML]." + (alt ? " " + alt : ""), strengths: "Not available through the Bhutan formulary.", stg: "Not in Bhutan STG 2024 [BT-STG]." });
const LD = "Animal LD50: Not established in primary source. [NEP]";
const NOLAB = "No current label found in DailyMed, BDPM (France) or CIMA (Spain), searched 13–14 Dec 2026 [NEP].";
const LIT = (cite, id) => ["Lit", cite, /^PMC/.test(id) ? "https://europepmc.org/article/PMC/" + id : "https://europepmc.org/article/MED/" + id];
const PC = (name, cid, what) => ["PubChem", name + " — PubChem CID " + cid + " (" + what + "), accessed 14 Dec 2026", "https://pubchem.ncbi.nlm.nih.gov/compound/" + cid];

FDB_M("oxantel", {
  inn: "Oxantel (oxantel pamoate)", atc: "P02CC02", cls: "Tetrahydropyrimidine anthelmintic — trichuricidal",
  linked: ["mebendazole", "albendazole", "pyrantel"],
  forms: [NOLAB, "Chewable 250 mg tablets (child-friendly formulation, trial product) [Lit]."],
  moa: "Potent agonist of a whipworm-specific (ACR-16-type, N-subtype) nicotinic acetylcholine receptor [PubChem; Lit].",
  pk: ["Not established in sources read [NEP]."],
  ind: { adult: ["Trichuriasis (Trichuris trichiura) — estimated 76% cure and 85% egg reduction at 20 mg/kg; more effective than current recommended drugs [Lit]."], paed: ["Children 2–12 years with Trichuris (phase 2 trial) [Lit]."] },
  adult: [["Trichuriasis (studies)", "20 mg/kg single dose [Lit]."]],
  paed: { tiers: ["2–12 years (Tanzania RCT, 163 children): 20 mg/kg daily for 3 days cured 64.2% vs 18.2% with a single 20 mg/kg dose and 7.4% with mebendazole 500 mg [Lit]."], transition: "—", calcNote: "No calculator — trial regimen, not a label." },
  adj: {},
  tox: { human: "Safe in humans with few mild adverse events [Lit].", animal: LD, manage: "—" },
  contra: ["Not established in sources read [NEP]."],
  ae: { common: ["Few, mild [Lit]."], serious: [] },
  monitor: ["Stool microscopy (Kato-Katz) 14–21 days after treatment [Lit]."],
  local: notBT("Albendazole or mebendazole per Bhutan STG; cure rates for Trichuris are low [Lit; UNVERIFIED-KNOWLEDGE]."),
  calc: [],
  sources: [PC("Oxantel", 5281087, "DrugBank"), LIT("Jeanguenat H, Schnoz A, Amour AK, et al. Child-friendly chewable oxantel pamoate vs mebendazole for Trichuris in children 2–12 years, Tanzania: randomised phase 2 trial. Lancet Infect Dis 2026 (PMID 42486129)", "42486129"), LIT("Palmeirim MS, Specht S, Scandale I, et al. Preclinical and clinical characteristics of oxantel pamoate: a review. Drugs 2021 (PMC8144136)", "PMC8144136"), LIT("Hansen TVA, Cirera S, Neveu C, et al. Oxantel is a potent agonist of a novel acetylcholine receptor subtype in whipworms. PLoS Pathog 2021 (PMC7891710)", "PMC7891710"), NEML_SRC],
  dose: { tagline: "Whipworm-specific anthelmintic — 20 mg/kg; 3 daily doses cured 64% of children vs 7% with mebendazole.",
    adult: [{ ind: "Trichuriasis", text: "20 mg/kg (studies)." }],
    child: [{ ind: "Trichuriasis 2–12 y", text: "20 mg/kg daily × 3 days (trial)." }] }
});

FDB_M("oxiracetam", {
  inn: "Oxiracetam", atc: "N06BX07", cls: "Racetam nootropic",
  linked: ["piracetam"],
  forms: [NOLAB, "Used in China; use suspended in South Korea [Lit]."],
  moa: "Racetam nootropic; mechanism not established [Lit].",
  pk: ["Not established in sources read [NEP]."],
  ind: { adult: ["Cognitive dysfunction after traumatic brain injury (China) [Lit]."], paed: ["Not established [NEP]."] },
  adult: [["TBI cognition (phase 3 RCT, 590 patients)", "Oxiracetam 6 g/day: LOTCA change 15.90 vs 11.47 placebo at 90 days; L-oxiracetam 4 g/day did better (20.45) [Lit]."], ["Post-stroke cognitive decline (RCT, 500 patients, 36 weeks)", "No benefit on MMSE or CDR-SB vs placebo [Lit]."]],
  paed: { tiers: ["Not established [NEP]."], transition: "—", calcNote: "No calculator." },
  adj: {},
  tox: { human: "Not established in sources read [NEP].", animal: LD, manage: "—" },
  contra: ["Not established in sources read [NEP]."],
  ae: { common: ["Not established in sources read [NEP]."], serious: [] },
  monitor: ["—"],
  local: notBT("Rehabilitation; no listed nootropic [UNVERIFIED-KNOWLEDGE]."),
  calc: [],
  sources: [PC("Oxiracetam", 4626, "WHO ATC"), LIT("Liu T, Wang J, Zhao Z, et al. L-oxiracetam on cognitive function in traumatic brain injury: multicentre randomised phase 3 trial. Signal Transduct Target Ther 2025 (PMC12698704)", "PMC12698704"), LIT("Lim JS, Rha JH, Park JH, et al. Oxiracetam and physical activity in preventing cognitive decline after stroke: multicenter RCT. Eur Stroke J 2026 (PMC12866270)", "PMC12866270"), NEML_SRC],
  dose: { tagline: "Racetam nootropic — 6 g/day modest benefit after TBI; no benefit after stroke (Korea suspended it).",
    adult: [{ ind: "TBI cognition (trial)", text: "6 g/day." }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("oxolinic-acid", {
  inn: "Oxolinic acid", atc: "J01MB05", cls: "First-generation quinolone (urinary antiseptic)",
  linked: ["nalidixic-acid", "nitrofurantoin"],
  forms: [NOLAB, "Mainly veterinary/aquaculture use now [Lit]."],
  moa: "Quinolone resembling nalidixic acid in structure, action, spectrum and toxicity [PubChem].",
  pk: ["Biphasic excretion after repeated dosing: rapid phase t½ about 1.5 h, slow phase about 15 h [PubChem]."],
  ind: { adult: ["Recurrent UTI from susceptible E. coli or Proteus mirabilis in adults sensitive to penicillins or cephalosporins (historical) [PubChem]."], paed: ["Not established [NEP]."] },
  adult: [["Recurrent UTI", "Historical — dose not given in sources read [NEP]."]],
  paed: { tiers: ["Not established [NEP]."], transition: "—", calcNote: "No calculator." },
  adj: { other: "CNS stimulant — do not use with known seizure disorders [PubChem]." },
  tox: { human: "Resembles nalidixic acid [PubChem].", animal: "Lowest single-dose NOAEL 6 mg/kg (rat acute neurotoxicity); testicular interstitial-cell hyperplasia in rats [Lit].", manage: "—" },
  contra: ["Seizure disorders [PubChem]."],
  ae: { common: ["Not established in sources read [NEP]."], serious: ["CNS stimulation [PubChem]"] },
  monitor: ["Urine sterile by 48–72 h, else treat as failure (resistance develops rapidly) [PubChem]."],
  local: notBT("Nitrofurantoin or per Bhutan STG [UNVERIFIED-KNOWLEDGE]."),
  calc: [],
  sources: [PC("Oxolinic acid", 4628, "HSDB"), LIT("Food Safety Commission of Japan. Oxolinic acid (pesticides/veterinary medicinal products). Food Saf (Tokyo) 2026 (PMC13310602)", "PMC13310602"), NEML_SRC],
  dose: { tagline: "Old nalidixic-acid-like urinary quinolone — Pseudomonas resistant; rapid resistance; avoid in epilepsy.",
    adult: [{ ind: "—", text: "Historical." }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("oxyquinoline", {
  inn: "Oxyquinoline (8-hydroxyquinoline; sulfate)", atc: "A01AB07", cls: "Topical bacteriostatic/fungistatic antiseptic",
  linked: ["clioquinol", "chlorhexidine"],
  forms: ["OTC topical/vaginal products (US OTC) [PubChem]."],
  moa: "Biocidal; mechanism unknown [PubChem].",
  pk: ["Topical use [PubChem]."],
  ind: { adult: ["Minor burns, haemorrhoids; athlete's foot, vaginitis, gargle, eyewash, nasal douche (sulfate); vaginal pH products [PubChem]."], paed: ["Listed as one of four OTC antifungals for fungus with nappy rash and prickly heat in babies [PubChem]."] },
  adult: [["Topical", "Not established — per OTC product label [NEP]."]],
  paed: { tiers: ["Not established [NEP]."], transition: "—", calcNote: "Topical." },
  adj: {},
  tox: { human: "Safe as used in cosmetics with qualifications (CIR) [PubChem]. 100 mg only slightly irritating to the eye [Lit].", animal: LD, manage: "—" },
  contra: ["Not established in sources read [NEP]."],
  ae: { common: ["Not established in sources read [NEP]."], serious: [] },
  monitor: ["—"],
  local: notBT("Clotrimazole for nappy candidiasis [UNVERIFIED-KNOWLEDGE]."),
  calc: [],
  sources: [PC("Oxyquinoline", 1923, "DrugBank, HSDB, CIR"), LIT("Andersen A. Final amended report on the safety assessment of oxyquinoline and oxyquinoline sulfate in cosmetics. Int J Toxicol 2006 (PMID 16835127)", "16835127"), NEML_SRC],
  dose: { tagline: "Topical 8-hydroxyquinoline antiseptic in OTC skin, vaginal and haemorrhoid products.",
    adult: [{ ind: "Topical", text: "Per OTC label." }],
    child: [{ ind: "—", text: "Per OTC label." }] }
});

FDB_M("febarbamate", {
  inn: "Febarbamate (component of ATRIUM with phenobarbital and difebarbamate — withdrawn)", atc: "N05CM14", cls: "Barbiturate-carbamate sedative",
  linked: ["phenobarbital"],
  forms: [NOLAB],
  moa: "Sedative (barbiturate-related) [UNVERIFIED-KNOWLEDGE].",
  pk: ["Metabolism studied after a single 15 mg/kg oral dose in volunteers [Lit]."],
  ind: { adult: ["The Atrium combination was used for tremor and prevention of alcohol-withdrawal symptoms (France) [Lit]."], paed: ["Not established [NEP]."] },
  adult: [["—", "Withdrawn — no dose in sources read [NEP]."]],
  paed: { tiers: ["Not established [NEP]."], transition: "—", calcNote: "No calculator." },
  adj: { hepatic: "Hepatitis reported with the combination [Lit]." },
  tox: { human: "Acute hepatitis 1–3 months after starting Atrium (4 cases), with marked transaminase and GGT rise and necrosis; recovery 6–12 weeks after stopping; possible link to poor mephenytoin metabolism [Lit].", animal: "Mice: no change in ambulatory activity up to very high oral doses [Lit].", manage: "Stop the drug [Lit]." },
  contra: ["Not established in sources read [NEP]."],
  ae: { common: ["Not established in sources read [NEP]."], serious: ["Hepatitis (combination product) [Lit]"] },
  monitor: ["Liver tests (historical) [Lit]."],
  local: notBT("Diazepam for alcohol withdrawal [UNVERIFIED-KNOWLEDGE]."),
  calc: [],
  sources: [PC("Febarbamate", 25803, "WHO ATC"), LIT("Horsmans Y, Larrey D, Pessayre D, et al. Atrium-related hepatitis: four cases. Gastroenterol Clin Biol 1991 (PMID 1684328)", "1684328"), LIT("Horsmans Y, Lannes D, Pessayre D, Larrey D. Poor mephenytoin metabolism and hepatotoxicity of Atrium. J Hepatol 1994 (PMID 7699230)", "7699230"), LIT("Vachta J, Valter K, Gold-Aubert P. Febarbamate: metabolism in man. Eur J Drug Metab Pharmacokinet 1983 (PMID 6653620)", "6653620"), NEML_SRC],
  dose: { tagline: "Withdrawn sedative in the Atrium combination — caused hepatitis 1–3 months after starting.",
    adult: [{ ind: "—", text: "Withdrawn." }],
    child: [{ ind: "—", text: "Not established." }] }
});

})();
