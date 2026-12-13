/* Clinical Disease Guide — Drug monograph database, batch FX-150 (14 Dec 2026): oxitropium bromide, ethylestrenol, etidocaine,
   oxolamine, etamivan. No current US/UK/FR/ES labels found. Sources: PubChem (DrugBank/HSDB) and Europe PMC abstracts
   (_work/research/pubchem, _work/research/epmc). Uses FDB_M from js/fdb-a2.js. */
(function () { // FX-150 scope
const NEML_SRC = ["BT-NEML", "National Essential Medicines List 2025 — Ministry of Health, Bhutan", ""];
const notBT = (alt) => ({ neml: "Not on the Bhutan NEML 2025 [BT-NEML]." + (alt ? " " + alt : ""), strengths: "Not available through the Bhutan formulary.", stg: "Not in Bhutan STG 2024 [BT-STG]." });
const LD = "Animal LD50: Not established in primary source. [NEP]";
const NOLAB = "No current label found in DailyMed, BDPM (France) or CIMA (Spain), searched 13–14 Dec 2026 [NEP].";
const LIT = (cite, id) => ["Lit", cite, /^PMC/.test(id) ? "https://europepmc.org/article/PMC/" + id : "https://europepmc.org/article/MED/" + id];
const PC = (name, cid, what) => ["PubChem", name + " — PubChem CID " + cid + " (" + what + "), accessed 14 Dec 2026", "https://pubchem.ncbi.nlm.nih.gov/compound/" + cid];

FDB_M("oxitropium-bromide", {
  inn: "Oxitropium bromide", atc: "R03BB02", cls: "Inhaled short-acting antimuscarinic bronchodilator",
  linked: ["ipratropium-bromide", "tiotropium", "formoterol"],
  forms: [NOLAB, "Metered-dose inhaler products (with or without formoterol) are described in the literature [Lit]."],
  moa: "Muscarinic acetylcholine receptor antagonist in the airways [Lit].",
  pk: ["Slower onset than formoterol [Lit]."],
  ind: { adult: ["Stable COPD (bronchodilator); asthma studies exist [Lit]."], paed: ["Not established [NEP]."] },
  adult: [["COPD (study dose)", "200 µg inhaled; adding it to formoterol 12–24 µg gave extra bronchodilation (max FEV1 rise 18.2% alone vs 28.8% with formoterol 24 µg first) [Lit]."]],
  paed: { tiers: ["Not established [NEP]."], transition: "—", calcNote: "No calculator." },
  adj: {},
  tox: { human: "Not established in sources read [NEP].", animal: LD, manage: "—" },
  contra: ["Not established in sources read [NEP]."],
  ae: { common: ["Not established in sources read [NEP]."], serious: [] },
  monitor: ["FEV1/symptoms [UNVERIFIED-KNOWLEDGE]."],
  local: notBT("Ipratropium and salbutamol inhalers are the listed options [UNVERIFIED-KNOWLEDGE]."),
  calc: [],
  sources: [PC("Oxitropium bromide", 6917865, "WHO ATC"), LIT("Cazzola M, Di Perna F, Califano C, et al. Incremental benefit of adding oxitropium bromide to formoterol in stable COPD. Pulm Pharmacol Ther 1999 (PMID 10501652)", "10501652"), LIT("Kanazawa H, Hirata K, Yoshikawa J. Increased responses to inhaled oxitropium bromide in asthmatic patients with active HCV infection. Chest 2004 (PMID 15078747)", "15078747"), NEML_SRC],
  dose: { tagline: "Ipratropium-like inhaled antimuscarinic — 200 µg studied in COPD; adds to formoterol.",
    adult: [{ ind: "COPD", text: "200 µg inhaled (study dose)." }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("ethylestrenol", {
  inn: "Ethylestrenol (Orgabolin/Maxibolin — discontinued)", atc: "A14AB02", cls: "Anabolic steroid",
  linked: ["nandrolone", "oxandrolone"],
  forms: [NOLAB],
  moa: "Anabolic steroids reverse catabolism and negative nitrogen balance by promoting protein anabolism and appetite, given adequate calories and protein [PubChem].",
  pk: ["Not established in sources read [NEP]."],
  ind: { adult: ["Historically: anabolic use; raised fibrinolytic activity in recurrent venous thrombosis [PubChem; Lit]."], paed: ["Formerly used to promote growth in boys with short stature or delayed bone growth [PubChem]."] },
  adult: [["Recurrent DVT (study)", "6 mg daily improved fibrinolytic activity and lowered thrombosis incidence over up to 56 months in 21 patients [Lit]."]],
  paed: { tiers: ["Not established [NEP]."], transition: "—", calcNote: "No calculator." },
  adj: { other: "Not recommended for athletic performance [PubChem]." },
  tox: { human: "Rare hepatocellular carcinoma and other liver tumours with long-term high-dose anabolic steroids (class) [PubChem].", animal: "Pretreatment protected rats against organophosphate poisoning [Lit].", manage: "—" },
  contra: ["Not established in sources read [NEP]."],
  ae: { common: ["Not established in sources read [NEP]."], serious: ["Liver tumours (class, long-term high dose) [PubChem]"] },
  monitor: ["Liver function (class) [UNVERIFIED-KNOWLEDGE]."],
  local: notBT(),
  calc: [],
  sources: [PC("Ethylestrenol", 13765, "HSDB"), LIT("Nilsson B, Nilsson IM, Hedner U. Delta-4-ethylestrenol in recurrent deep venous thrombosis. Acta Med Scand 1981 (PMID 7193965)", "7193965"), LIT("Robinson CP, et al. Protective effects of ethylestrenol against acute organophosphate poisoning in rats. Arch Int Pharmacodyn Ther 1978 (PMID 637620)", "637620"), NEML_SRC],
  dose: { tagline: "Discontinued oral anabolic steroid — 6 mg/day raised fibrinolysis in recurrent DVT (1981 study).",
    adult: [{ ind: "—", text: "Discontinued (study 6 mg/day)." }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("etidocaine", {
  inn: "Etidocaine (Duranest — discontinued)", atc: "N01BB07", cls: "Long-acting amide local anaesthetic",
  linked: ["bupivacaine", "lidocaine", "hyaluronidase"],
  forms: [NOLAB, "Studied as 1.5% with epinephrine 1:200,000 (dental) and 15 mg/mL (retrobulbar) [Lit]."],
  moa: "Amide local anaesthetic (sodium-channel block) [UNVERIFIED-KNOWLEDGE].",
  pk: ["Long-acting: akinesia after retrobulbar block outlasted bupivacaine–lidocaine (normal eye movement at 14 h in 69% vs 100%) [Lit]."],
  ind: { adult: ["Retrobulbar/regional ophthalmic anaesthesia; dental supplemental intraosseous injection [Lit]."], paed: ["Not established [NEP]."] },
  adult: [["Dental intraosseous (study)", "1.8 mL of 1.5% with epinephrine 1:200,000 after an inferior alveolar block raised first-molar anaesthetic success from 81% to 100% [Lit]."], ["Retrobulbar (study)", "15 mg/mL; supplemental anaesthesia needed in 41% vs 32% with bupivacaine–lidocaine [Lit]."]],
  paed: { tiers: ["Not established [NEP]."], transition: "—", calcNote: "No calculator." },
  adj: {},
  tox: { human: "Numerous severe systemic toxic reactions reported with bupivacaine and etidocaine; long-acting agents' properties enhance adverse effects [Lit].", animal: LD, manage: "Local anaesthetic toxicity protocol incl. lipid emulsion [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Not established in sources read [NEP]."],
  ae: { common: ["Heart-rate rise with epinephrine-containing intraosseous injection [Lit]."], serious: ["Systemic toxicity (CNS, cardiac) [Lit]"] },
  monitor: ["ECG, neurological signs during regional block [UNVERIFIED-KNOWLEDGE]."],
  local: notBT("Lidocaine and bupivacaine are listed [UNVERIFIED-KNOWLEDGE]."),
  calc: [],
  sources: [LIT("Ruusuvaara P, Setälä K, et al. Comparison of etidocaine and bupivacaine + lidocaine in retrobulbar anaesthesia. Acta Ophthalmol Scand 1995 (PMID 9019387)", "9019387"), LIT("Stabile P, Reader A, Gallatin E, Beck M, Weaver J. Intraosseous 1.5% etidocaine with epinephrine after IAN block. Oral Surg Oral Med Oral Pathol 2000 (PMID 10760722)", "10760722"), LIT("Bacsik CJ, Swift JQ, Hargreaves KM. Toxic systemic reactions of bupivacaine and etidocaine. Oral Surg Oral Med Oral Pathol 1995 (PMID 7614153)", "7614153"), NEML_SRC],
  dose: { tagline: "Discontinued long-acting amide anaesthetic — 1.5% with adrenaline (dental), 15 mg/mL retrobulbar.",
    adult: [{ ind: "Dental IO (study)", text: "1.8 mL 1.5% + epi 1:200,000." }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("oxolamine", {
  inn: "Oxolamine (oxolamine citrate)", atc: "R05DB07", cls: "Peripherally acting antitussive",
  linked: ["dextromethorphan", "butamirate"],
  forms: [NOLAB],
  moa: "Antitussive with a mainly peripheral mechanism; also analgesic-anti-inflammatory, local anaesthetic and antispasmodic in animals [Lit].",
  pk: ["Not established in sources read [NEP]."],
  ind: { adult: ["Cough (antitussive) [Lit]."], paed: ["Not established [NEP]."] },
  adult: [["Cough", "Not established in sources read [NEP]."]],
  paed: { tiers: ["Not established [NEP]."], transition: "—", calcNote: "No calculator." },
  adj: { other: "In rats oxolamine inhibited CYP2B1 and raised warfarin and phenytoin exposure (male rats) — human relevance unknown [Lit]." },
  tox: { human: "Not established in sources read [NEP].", animal: "Low acute and chronic toxicity in 1961 animal studies [Lit].", manage: "—" },
  contra: ["Not established in sources read [NEP]."],
  ae: { common: ["Not established in sources read [NEP]."], serious: [] },
  monitor: ["Warfarin/phenytoin effect if combined (animal data) [Lit]."],
  local: notBT("Treat the cause; honey for children > 1 year [UNVERIFIED-KNOWLEDGE]."),
  calc: [],
  sources: [PC("Oxolamine", 13738, "WHO ATC"), LIT("Silvestrini B, Pozzatti C. Pharmacological properties of 3-phenyl-5β-diethylaminoethyl-1,2,4-oxadiazole (oxolamine). Br J Pharmacol 1961 (PMC1482017)", "PMC1482017"), LIT("Zhu X, Lee DY, Shin WG. Gender difference in warfarin–oxolamine interaction in rats: CYP2B1 inhibition. Biopharm Drug Dispos 2007 (PMID 17295362)", "17295362"), NEML_SRC],
  dose: { tagline: "Peripheral antitussive (oxadiazole) — no label dose read; may raise warfarin/phenytoin levels (rats).",
    adult: [{ ind: "Cough", text: "No label dose read." }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("etamivan", {
  inn: "Etamivan (vanillic acid diethylamide)", atc: "R07AB04", cls: "Respiratory stimulant (analeptic)",
  linked: ["doxapram"],
  forms: [NOLAB, "Component of the combination INSTENON (hexobendine + etamivan + etofylline) [Lit]."],
  moa: "Respiratory stimulant (ATC R07AB) [PubChem].",
  pk: ["Not established in sources read [NEP]."],
  ind: { adult: ["Combination (Instenon) studied in acute cerebrovascular disorders [Lit]."], paed: ["Not established [NEP]."] },
  adult: [["—", "Not established in sources read [NEP]."]],
  paed: { tiers: ["Not established [NEP]."], transition: "—", calcNote: "No calculator." },
  adj: {},
  tox: { human: "Not established in sources read [NEP].", animal: LD, manage: "—" },
  contra: ["Not established in sources read [NEP]."],
  ae: { common: ["Not established in sources read [NEP]."], serious: [] },
  monitor: ["—"],
  local: notBT(),
  calc: [],
  sources: [PC("Etamivan", 9363, "WHO ATC"), LIT("Ignatenko AV, Danilov AB. Instenon in the treatment of acute disorders of the cerebral circulation. Zh Nevrol Psikhiatr Im S S Korsakova 1997 (PMID 9214189)", "9214189"), NEML_SRC],
  dose: { tagline: "Old analeptic respiratory stimulant — only in the Instenon combination; no label dose.",
    adult: [{ ind: "—", text: "Not established." }],
    child: [{ ind: "—", text: "Not established." }] }
});

})();
