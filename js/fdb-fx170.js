/* Clinical Disease Guide — Drug monograph database, batch FX-170 (14 Dec 2026): South Asia-relevant set — calcium lactate,
   calcium phosphate, menatetrenone, isoxsuprine, allylestrenol. Sources: PubChem (DrugBank/HSDB), Europe PMC abstracts.
   Uses FDB_M from js/fdb-a2.js. */
(function () { // FX-170 scope
const NEML_SRC = ["BT-NEML", "National Essential Medicines List 2025 — Ministry of Health, Bhutan", ""];
const notBT = (alt) => ({ neml: "Not on the Bhutan NEML 2025 [BT-NEML]." + (alt ? " " + alt : ""), strengths: "Not available through the Bhutan formulary.", stg: "Not in Bhutan STG 2024 [BT-STG]." });
const LD = "Animal LD50: Not established in primary source. [NEP]";
const IN = "Sold in Indian private pharmacies (brand products) [UNVERIFIED-KNOWLEDGE]; no Indian prescribing information read [NEP].";
const LIT = (cite, id) => ["Lit", cite, /^PMC/.test(id) ? "https://europepmc.org/article/PMC/" + id : "https://europepmc.org/article/MED/" + id];
const PC = (name, cid, what) => ["PubChem", name + " — PubChem CID " + cid + " (" + what + "), accessed 14 Dec 2026", "https://pubchem.ncbi.nlm.nih.gov/compound/" + cid];

FDB_M("calcium-lactate", {
  inn: "Calcium lactate", atc: "A12AA05", cls: "Oral calcium salt",
  linked: ["calcium-carbonate", "calcium-citrate", "calcium-gluconate"],
  forms: [IN],
  moa: "Dissociates to calcium and lactate in the gut; calcium source [PubChem].",
  pk: ["No pharmacokinetic data available [PubChem]."],
  ind: { adult: ["Nutritional calcium supplement; mild hypocalcaemia and maintenance therapy [PubChem]."], paed: ["Not established [NEP]."] },
  adult: [["Supplement / mild hypocalcaemia", "Dose: Not established in sources read [NEP]."]],
  paed: { tiers: ["Low calcium (doses as calcium lactate salt): newborn and infant 400–500 mg/kg/day in 4–6 doses; child 500 mg/kg/day in 3–4 doses (Harriet Lane)"], transition: "—", calcNote: "No calculator." },
  adj: { other: "Calcium gluconate is considered less toxic than the lactate or chloride (parenteral context) [PubChem]." },
  tox: { human: "Hypercalcaemia with excess (class) [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "—" },
  contra: ["Hypercalcaemia (class) [UNVERIFIED-KNOWLEDGE]."],
  ae: { common: ["Constipation (class) [UNVERIFIED-KNOWLEDGE]."], serious: [] },
  monitor: ["—"],
  local: notBT("Calcium carbonate [UNVERIFIED-KNOWLEDGE]."),
  calc: [],
  sources: [["Harriet Lane", "The Harriet Lane Handbook, 23rd ed. (Johns Hopkins Hospital; Elsevier 2023) — Chapter 30 Formulary and Chapter 31 Drugs in Kidney Failure; children's doses checked Dec 2026", ""], PC("Calcium lactate", 13144, "DrugBank, HSDB, CIR"), NEML_SRC],
  dose: { tagline: "Oral calcium salt for supplementation and mild hypocalcaemia.",
    adult: [{ ind: "—", text: "As labelled." }],
    child: [{ ind: "Low calcium (as salt)", text: "Infant 400–500 mg/kg/day; child 500 mg/kg/day, divided (Harriet Lane)." }] }
});

FDB_M("calcium-phosphate", {
  inn: "Calcium phosphate (tribasic / tricalcium phosphate)", atc: "A12AA01", cls: "Oral calcium + phosphate supplement",
  linked: ["calcium-carbonate", "calcium-lactate"],
  forms: [IN, "Also an antacid and toothpaste ingredient; tricalcium phosphate bone-graft material [PubChem]."],
  moa: "Supplies calcium and phosphate; neutralises gastric acid [PubChem].",
  pk: ["Not established in sources read [NEP]."],
  ind: { adult: ["Calcium and phosphorus supplement, e.g. in pregnancy and lactation; mild/latent hypocalcaemic tetany and maintenance [PubChem]."], paed: ["Not established [NEP]."] },
  adult: [["Supplement", "As labelled [NEP]."]],
  paed: { tiers: ["Not established [NEP]."], transition: "—", calcNote: "No calculator." },
  adj: { renal: "Contraindicated for hypocalcaemia with hyperphosphataemia (renal failure) [PubChem]." },
  tox: { human: "Not established in sources read [NEP].", animal: LD, manage: "—" },
  contra: ["Hypocalcaemia with hyperphosphataemia (hypoparathyroidism, renal failure) [PubChem]."],
  ae: { common: ["Not established in sources read [NEP]."], serious: [] },
  monitor: ["Calcium and phosphate in renal disease [UNVERIFIED-KNOWLEDGE]."],
  local: notBT(),
  calc: [],
  sources: [PC("Calcium phosphate", 24456, "DrugBank, HSDB"), NEML_SRC],
  dose: { tagline: "Calcium-plus-phosphate supplement — not when phosphate is high (renal failure, hypoparathyroidism).",
    adult: [{ ind: "—", text: "As labelled." }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("menatetrenone", {
  inn: "Menatetrenone (vitamin K2, MK-4)", atc: "M05BX08", cls: "Vitamin K2 (bone agent)",
  linked: ["phytomenadione", "alendronic-acid"],
  forms: ["Approved for osteoporosis in Japan [UNVERIFIED-KNOWLEDGE]. Vitamin K2 in calcium combinations in India [UNVERIFIED-KNOWLEDGE]."],
  moa: "Carboxylates osteocalcin (lowers undercarboxylated osteocalcin) [Lit].",
  pk: ["Not established in sources read [NEP]."],
  ind: { adult: ["Osteoporosis: raises lumbar BMD vs placebo; fracture benefit uncertain (meta-analysis, 18 RCTs, 8,882 patients) [Lit].", "Coagulopathy: 20 mg reversed coagulation abnormality in a salicylate overdose case [Lit]."], paed: ["Not established [NEP]."] },
  adult: [["Osteoporosis", "Dose: Not established in sources read [NEP]."]],
  paed: { tiers: ["Not established [NEP]."], transition: "—", calcNote: "No calculator." },
  adj: { other: "Opposes warfarin (vitamin K) [UNVERIFIED-KNOWLEDGE]." },
  tox: { human: "Not established in sources read [NEP].", animal: LD, manage: "—" },
  contra: ["Warfarin therapy (class) [UNVERIFIED-KNOWLEDGE]."],
  ae: { common: ["More adverse events than placebo (RR 1.47) [Lit]."], serious: [] },
  monitor: ["INR if on warfarin [UNVERIFIED-KNOWLEDGE]."],
  local: notBT(),
  calc: [],
  sources: [LIT("Su S, He N, Men P, Song C, Zhai S. Menatetrenone in osteoporosis: systematic review and meta-analysis of RCTs. Osteoporos Int 2019 (PMID 30734066)", "30734066"), LIT("Kohara S, Kamijo Y, Kyan R, et al. Rare presentation of acetylsalicylate overdose. Ther Drug Monit 2024 (PMID 38321600)", "38321600"), PC("Menatetrenone", 5282367, "PubChem record"), NEML_SRC],
  dose: { tagline: "Vitamin K2 for bone — raises BMD but fracture benefit unproven; counteracts warfarin.",
    adult: [{ ind: "—", text: "Not established here." }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("isoxsuprine", {
  inn: "Isoxsuprine (hydrochloride; Duvadilan)", atc: "C04AA01", cls: "β-adrenergic vasodilator / uterine relaxant",
  linked: ["nifedipine", "progesterone"],
  forms: [IN, "US DailyMed: bulk powder and veterinary tablets only [DailyMed search]."],
  moa: "β-agonist-type vasodilator and uterine relaxant [UNVERIFIED-KNOWLEDGE]. Short half-life with first-pass metabolism orally [Lit].",
  pk: ["Short half-life; extensive first-pass metabolism [Lit]."],
  ind: { adult: ["Preterm labour (tocolysis): parenteral isoxsuprine was slightly less effective than oral nifedipine, with more fall in BP and more maternal/fetal tachycardia (80 women, 28–37 weeks) [Lit].", "Peripheral vascular disease (historical) [UNVERIFIED-KNOWLEDGE]."], paed: ["Not established [NEP]."] },
  adult: [["Preterm labour", "Dose: Not established in sources read [NEP]. Nifedipine is the usual tocolytic [UNVERIFIED-KNOWLEDGE]."]],
  paed: { tiers: ["Not established [NEP]."], transition: "—", calcNote: "No calculator." },
  adj: { other: "Hypotension and tachycardia [Lit]." },
  tox: { human: "Hypotension, tachycardia [Lit].", animal: "Sheep 0.5 mg/kg IM (fertility study) [Lit].", manage: "Supportive [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Not established in sources read [NEP]."],
  ae: { common: ["Lower BP, maternal tachycardia, higher fetal heart rate [Lit]."], serious: ["Hypotension [Lit]"] },
  monitor: ["Maternal BP and pulse, fetal heart rate [Lit]."],
  local: notBT("Nifedipine for tocolysis [UNVERIFIED-KNOWLEDGE]."),
  calc: [],
  sources: [LIT("Ray N, Kshirsagar N. Oral nifedipine and parenteral isoxsuprine in arresting preterm labor. J Family Med Prim Care 2022 (PMC9254824)", "PMC9254824"), LIT("Abou-Taleb HA, Aldosari BN, Zaki RM, et al. Isoxsuprine-loaded nanoparticles against diabetes-associated stroke. Pharmaceutics 2023 (PMC10536800)", "PMC10536800"), ["DailyMed", "DailyMed search 'isoxsuprine' — bulk powder and veterinary tablet labels only, 14 Dec 2026", "https://dailymed.nlm.nih.gov/dailymed/search.cfm?query=isoxsuprine"], PC("Isoxsuprine", 11779629, "PubChem record"), NEML_SRC],
  dose: { tagline: "Old tocolytic still common in India — less effective than nifedipine, more hypotension and tachycardia.",
    adult: [{ ind: "Preterm labour", text: "Dose not established here; nifedipine preferred." }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("allylestrenol", {
  inn: "Allylestrenol (Gestanin)", atc: "G03DC01", cls: "Oral progestogen",
  linked: ["progesterone", "dydrogesterone"],
  forms: [IN, "Used in China and India [Lit; UNVERIFIED-KNOWLEDGE]."],
  moa: "Progesterone-receptor agonist [PubChem; Lit].",
  pk: ["Not established in sources read [NEP]."],
  ind: { adult: ["Threatened and recurrent miscarriage; preterm labour prevention [PubChem].", "Recurrent miscarriage: pregnancy and live-birth rates similar to progesterone and better than no treatment (480 women, randomised) [Lit].", "Threatened abortion (retrospective, 149 women vs progesterone capsules) [Lit]."], paed: ["Not applicable [NEP]."] },
  adult: [["Threatened / recurrent miscarriage", "Dose: Not established in sources read [NEP]."]],
  paed: { tiers: ["Not applicable [NEP]."], transition: "—", calcNote: "No calculator." },
  adj: { preg: "Used in pregnancy for miscarriage; rat developmental study at several doses (estradiol lower at high dose; offspring indices not different) [Lit]." },
  tox: { human: "No significant adverse reactions in the 480-woman study [Lit].", animal: LD, manage: "—" },
  contra: ["Not established in sources read [NEP]."],
  ae: { common: ["None significant reported [Lit]."], serious: [] },
  monitor: ["Pregnancy ultrasound follow-up [UNVERIFIED-KNOWLEDGE]."],
  local: notBT("Progesterone/dydrogesterone [UNVERIFIED-KNOWLEDGE]."),
  calc: [],
  sources: [PC("Allylestrenol", 235905, "DrugBank"), LIT("Wang J, Li L, Zhou J, et al. Oral allylestrenol in recurrent spontaneous abortion. Glob Health Med 2024 (PMC11680454)", "PMC11680454"), LIT("Li Q, Zhou C, Fei J, Chen Y. Allylestrenol on hormone levels and delivery outcomes in threatened abortion. Am J Transl Res 2024 (PMC11733371)", "PMC11733371"), LIT("Jiang L, Zhuan S, Jin W, et al. Developmental safety of allylestrenol in pregnant rats. Drug Des Devel Ther 2025 (PMC12751335)", "PMC12751335"), NEML_SRC],
  dose: { tagline: "Oral progestogen for threatened or recurrent miscarriage — results similar to progesterone.",
    adult: [{ ind: "Miscarriage", text: "Dose not established here." }],
    child: [{ ind: "—", text: "Not applicable." }] }
});

})();
