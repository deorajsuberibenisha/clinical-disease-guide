/* Clinical Disease Guide — Drug monograph database, batch FX-171 (14 Dec 2026): South Asia-relevant set — ethacridine lactate,
   camylofin, mosapride, flupirtine, ethyl chloride. Sources: PubChem (DrugBank), Europe PMC abstracts.
   Uses FDB_M from js/fdb-a2.js. */
(function () { // FX-171 scope
const NEML_SRC = ["BT-NEML", "National Essential Medicines List 2025 — Ministry of Health, Bhutan", ""];
const notBT = (alt) => ({ neml: "Not on the Bhutan NEML 2025 [BT-NEML]." + (alt ? " " + alt : ""), strengths: "Not available through the Bhutan formulary.", stg: "Not in Bhutan STG 2024 [BT-STG]." });
const LD = "Animal LD50: Not established in primary source. [NEP]";
const IN = "Sold in India (brand products) [UNVERIFIED-KNOWLEDGE]; no Indian prescribing information read [NEP].";
const LIT = (cite, id) => ["Lit", cite, /^PMC/.test(id) ? "https://europepmc.org/article/PMC/" + id : "https://europepmc.org/article/MED/" + id];
const PC = (name, cid, what) => ["PubChem", name + " — PubChem CID " + cid + " (" + what + "), accessed 14 Dec 2026", "https://pubchem.ncbi.nlm.nih.gov/compound/" + cid];

FDB_M("ethacridine-lactate", {
  inn: "Ethacridine lactate (Rivanol)", atc: "B05CA08 D08AA01", cls: "Acridine antiseptic; intra-amniotic abortifacient",
  linked: ["mifepristone", "misoprostol", "dinoprostone"],
  forms: ["Topical antiseptic solution; intra-amniotic/extra-amniotic instillation for second-trimester termination (China, India) [Lit; UNVERIFIED-KNOWLEDGE]."],
  moa: "Intra-amniotic instillation induces uterine contractions [UNVERIFIED-KNOWLEDGE]; acridine antiseptic topically [UNVERIFIED-KNOWLEDGE].",
  pk: ["Not established in sources read [NEP]."],
  ind: { adult: ["Second-trimester termination (intra-amniotic), incl. after previous caesarean; adding a Foley balloon shortened induction–abortion interval (1.38 vs 1.71 days) but may increase 24-h blood loss [Lit].", "Third-trimester stillbirth: with mifepristone, 47/49 successful inductions; complications not higher than other methods (6.1% vs 12.1%) [Lit]."], paed: ["Not applicable [NEP]."] },
  adult: [["Termination / stillbirth induction", "Intra-amniotic, specialist use. Dose: Not established in sources read [NEP]."]],
  paed: { tiers: ["Not applicable [NEP]."], transition: "—", calcNote: "No calculator." },
  adj: { other: "Scarred uterus: higher-risk group; used with balloon in the cited series [Lit]." },
  tox: { human: "Not established in sources read [NEP].", animal: LD, manage: "—" },
  contra: ["Not established in sources read [NEP]."],
  ae: { common: ["Not established in sources read [NEP]."], serious: ["Haemorrhage (blood loss, induction context) [Lit]"] },
  monitor: ["Blood loss, uterine activity, scar integrity [UNVERIFIED-KNOWLEDGE]."],
  local: notBT("Mifepristone + misoprostol [UNVERIFIED-KNOWLEDGE]."),
  calc: [],
  sources: [["Lit", "Feng C, Sun C. Ethacridine lactate plus Foley balloon for second-trimester termination after previous caesarean: retrospective case-control study. 2025 (Europe PMC record)", "https://europepmc.org/search?query=ethacridine%20lactate%20Foley%20caesarean"], LIT("Xue RH, Li J, Yao YL, et al. Mifepristone combined with ethacridine lactate for third-trimester stillbirth induction. BMC Pregnancy Childbirth 2022 (PMC9597990)", "PMC9597990"), PC("Ethacridine lactate", 15789, "PubChem record"), NEML_SRC],
  dose: { tagline: "Intra-amniotic agent for second-trimester termination and stillbirth induction — specialist use only.",
    adult: [{ ind: "Induction", text: "Specialist intra-amniotic use; dose not established here." }],
    child: [{ ind: "—", text: "Not applicable." }] }
});

FDB_M("camylofin", {
  inn: "Camylofin (dihydrochloride)", atc: "A03AA03", cls: "Antispasmodic (antimuscarinic + direct smooth-muscle relaxant)",
  linked: ["drotaverine", "nortriptyline"],
  forms: [IN, "Also in combinations (e.g. with metoclopramide; an anti-migraine product with ergotamine, propyphenazone, caffeine) [Lit]."],
  moa: "Smooth-muscle antispasmodic [UNVERIFIED-KNOWLEDGE].",
  pk: ["Not established in sources read [NEP]."],
  ind: { adult: ["Labour augmentation: faster cervical dilatation (+0.38 cm/h) and shorter first stage (−41 min) than other antispasmodics (meta-analysis, 39 studies) [Lit].", "GI, biliary and renal colic (antispasmodic) [UNVERIFIED-KNOWLEDGE]."], paed: ["Not established [NEP]."] },
  adult: [["Labour augmentation / colic", "Dose: Not established in sources read [NEP]."]],
  paed: { tiers: ["Not established [NEP]."], transition: "—", calcNote: "No calculator." },
  adj: {},
  tox: { human: "Not established in sources read [NEP].", animal: LD, manage: "—" },
  contra: ["Not established in sources read [NEP]."],
  ae: { common: ["Not established in sources read [NEP]."], serious: [] },
  monitor: ["Labour progress, fetal heart rate when used in labour [UNVERIFIED-KNOWLEDGE]."],
  local: notBT("Hyoscine butylbromide/drotaverine [UNVERIFIED-KNOWLEDGE]."),
  calc: [],
  sources: [LIT("Palshetkar N, Purandare A, Mehta H, Palshetkar R. Effectiveness and safety of camylofin in augmentation of labor: systematic review and meta-analysis. J Obstet Gynaecol India 2020 (PMC7758393)", "PMC7758393"), LIT("Jawhari AH, Mohamed ZH. RP-HPLC method for metoclopramide and camylofin. Int J Anal Chem 2025 (PMC12543500)", "PMC12543500"), PC("Camylofin", 5902, "PubChem record"), NEML_SRC],
  dose: { tagline: "Indian antispasmodic used to speed labour and for colic — shortens first stage vs other antispasmodics.",
    adult: [{ ind: "Labour / colic", text: "Dose not established here." }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("mosapride", {
  inn: "Mosapride (citrate)", atc: "A03FA09", cls: "Prokinetic (5-HT4 agonist)",
  linked: ["domperidone", "cisapride", "nortriptyline"],
  forms: ["Licensed in Japan, Korea, Thailand and India [UNVERIFIED-KNOWLEDGE]. Controlled-release 15 mg tablet (Korea) [Lit]."],
  moa: "5-HT4 agonist that increases GI motility [Lit; UNVERIFIED-KNOWLEDGE].",
  pk: ["Not established in sources read [NEP]."],
  ind: { adult: ["Functional dyspepsia: mosapride CR 15 mg improved symptoms as much as nortriptyline 10 mg after 4 weeks (53.7% vs 54.0%, RCT) [Lit].", "Postoperative ileus after colorectal surgery (RCT, 44 patients) [Lit]."], paed: ["Not established [NEP]. (A paediatric dyspepsia trial was retracted [Lit].)"] },
  adult: [["Functional dyspepsia", "Mosapride CR 15 mg daily for 4 weeks (trial) [Lit]."]],
  paed: { tiers: ["Not established [NEP]."], transition: "—", calcNote: "No calculator." },
  adj: {},
  tox: { human: "Not established in sources read [NEP].", animal: LD, manage: "—" },
  contra: ["Not established in sources read [NEP]."],
  ae: { common: ["Not established in sources read [NEP]."], serious: [] },
  monitor: ["Symptom response [UNVERIFIED-KNOWLEDGE]."],
  local: notBT("Domperidone/metoclopramide [UNVERIFIED-KNOWLEDGE]."),
  calc: [],
  sources: [LIT("Tae CH, Cha RR, Oh JH, et al. Mosapride controlled-release vs nortriptyline in functional dyspepsia: multicentre RCT. J Neurogastroenterol Motil 2024 (PMC10774802)", "PMC10774802"), LIT("Thampongsa T, Saengsawang B, Supsamutchai C, et al. Mosapride on recovery of intestinal motility after colorectal cancer surgery: RCT. Ann Coloproctol 2025 (PMC12215320)", "PMC12215320"), LIT("Retraction: Mosapride citrate with oral liquid for children functional dyspepsia. J Healthc Eng 2023 (PMC10432071)", "PMC10432071"), PC("Mosapride", 119584, "PubChem record"), NEML_SRC],
  dose: { tagline: "5-HT4 prokinetic for functional dyspepsia — CR 15 mg daily matched nortriptyline in a trial.",
    adult: [{ ind: "Functional dyspepsia", text: "CR 15 mg once daily (trial)." }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("flupirtine", {
  inn: "Flupirtine (maleate)", atc: "N02BG07", cls: "Non-opioid centrally acting analgesic (Kv7 potassium-channel opener)",
  linked: ["retigabine", "tramadol", "paracetamol"],
  forms: ["Withdrawn from the European market in 2018 (liver injury) [Lit]. Still sold in India [UNVERIFIED-KNOWLEDGE]."],
  moa: "Opens Kv7 (inwardly rectifying) potassium channels; NMDA-indirect antagonism [PubChem].",
  pk: ["Half-life 6.5 h (average); 11.2–16.8 h (mean 14 h) in the elderly; 8.7–10.9 h in moderate renal impairment [PubChem]."],
  ind: { adult: ["Acute pain (historic EU use) [UNVERIFIED-KNOWLEDGE]. Investigated in fibromyalgia [PubChem]."], paed: ["Not established [NEP]."] },
  adult: [["Pain", "Dose: Not established in sources read [NEP]. Hepatotoxicity should limit its use [Lit]."]],
  paed: { tiers: ["Not established [NEP]."], transition: "—", calcNote: "No calculator." },
  adj: { hepatic: "Hepatotoxic — avoid in liver disease [Lit; UNVERIFIED-KNOWLEDGE].", renal: "Half-life longer in moderate renal impairment [PubChem].", other: "Elderly: half-life about doubled [PubChem]." },
  tox: { human: "Serious liver injury led to EU withdrawal (2018); published RCTs (35 trials, 1,408 patients) seldom reported liver tests — only transient abnormalities [Lit].", animal: LD, manage: "Stop the drug; liver-injury care [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Liver disease [UNVERIFIED-KNOWLEDGE]."],
  ae: { common: ["Not established in sources read [NEP]."], serious: ["Hepatotoxicity [Lit]"] },
  monitor: ["Liver function tests if used [UNVERIFIED-KNOWLEDGE]."],
  local: notBT("Paracetamol/NSAIDs/tramadol [UNVERIFIED-KNOWLEDGE]."),
  calc: [],
  sources: [LIT("Fidahic M, Lozo Vukovac E, Balkowiec-Iskra E, et al. Signals from RCTs predicting hepatotoxicity of flupirtine: systematic review. Eur J Clin Pharmacol 2025 (PMID 40268782)", "40268782"), LIT("Puljak L. Flupirtine, an effective analgesic, but hepatotoxicity should limit its use. Anesth Analg 2018 (PMID 29596091)", "29596091"), PC("Flupirtine", 53276, "DrugBank"), NEML_SRC],
  dose: { tagline: "Non-opioid analgesic withdrawn in Europe for liver injury — avoid; still sold in India.",
    cautionTitle: "Liver injury",
    caution: "Withdrawn from the European market in 2018 because of hepatotoxicity [Lit].",
    adult: [{ ind: "Pain", text: "Avoid; use alternatives." }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("ethyl-chloride", {
  inn: "Ethyl chloride (chloroethane)", atc: "N01BX01", cls: "Vapocoolant topical anaesthetic spray",
  linked: ["lidocaine", "lidocaine-prilocaine"],
  forms: ["Pressurised topical spray [Lit]."],
  moa: "Rapid evaporation cools and numbs the skin [UNVERIFIED-KNOWLEDGE].",
  pk: ["Onset within seconds; short-lived [UNVERIFIED-KNOWLEDGE]."],
  ind: { adult: ["Pain of IV cannulation: less pain than placebo spray (RCT, 404 adults, India) [Lit]."], paed: ["IV cannulation in children 8–17 y: compared with 10% lignocaine spray (RCT, 60 children) [Lit]."] },
  adult: [["IV cannulation pain", "Spray over the site just before cannulation (trial use) [Lit]. Exact spray duration: Not established [NEP]."]],
  paed: { tiers: ["Children 8–17 y: spray before cannulation (trial) [Lit]."], transition: "—", calcNote: "No calculator." },
  adj: {},
  tox: { human: "Flammable; inhaled vapour is a general anaesthetic (historical) [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "—" },
  contra: ["Broken skin; near flames [UNVERIFIED-KNOWLEDGE]."],
  ae: { common: ["Few adverse effects in trials [Lit]."], serious: ["Frostbite with prolonged spraying [UNVERIFIED-KNOWLEDGE]"] },
  monitor: ["Skin at site [UNVERIFIED-KNOWLEDGE]."],
  local: notBT("Lidocaine [UNVERIFIED-KNOWLEDGE]."),
  calc: [],
  sources: [LIT("Jelly P, Sharma R, Kumar P, et al. Ethyl chloride spray on pain and satisfaction during IV cannulation: RCT. Pain Manag 2026 (PMC12867424)", "PMC12867424"), LIT("Vellanki S, Kulkarni M, Kumar HDA, et al. Ethyl chloride vs 10% lignocaine spray for paediatric IV cannulation pain. Clin Exp Pediatr 2026 (PMC12790892)", "PMC12790892"), NEML_SRC],
  dose: { tagline: "Cold spray that numbs skin in seconds — reduces IV cannulation pain.",
    adult: [{ ind: "Cannulation pain", text: "Short spray over site just before the needle." }],
    child: [{ ind: "Cannulation (8–17 y)", text: "Short spray over site before the needle." }] }
});

})();
