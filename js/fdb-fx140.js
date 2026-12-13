/* Clinical Disease Guide — Drug monograph database, batch FX-140 (14 Dec 2026): acriflavinium chloride, adrafinil, adrenalone,
   ajmaline, alcuronium. WHO ATC master-list medicines with no current US/UK label. Sources: PubChem compound records (DrugBank, MeSH,
   T3DB, WHO ATC — _work/research/pubchem/), Europe PMC abstracts/full texts (_work/research/epmc/). Doses only where a source states
   them; otherwise "Not established" [NEP]. Uses FDB_M from js/fdb-a2.js. */
(function () { // FX-140 scope
const NEML_SRC = ["BT-NEML", "National Essential Medicines List 2025 — Ministry of Health, Bhutan", ""];
const notBT = (alt) => ({ neml: "Not on the Bhutan NEML 2025 [BT-NEML]." + (alt ? " " + alt : ""), strengths: "Not available through the Bhutan formulary.", stg: "Not in Bhutan STG 2024 [BT-STG]." });
const PC = (name, cid, what) => ["PubChem", name + " — PubChem CID " + cid + " (" + what + "), accessed 14 Dec 2026", "https://pubchem.ncbi.nlm.nih.gov/compound/" + cid];
const LIT = (cite, id) => ["Lit", cite, /^PMC/.test(id) ? "https://europepmc.org/article/PMC/" + id : "https://europepmc.org/article/MED/" + id];
const LD = "Animal LD50: Not established in sources read. [NEP]";
const NOLABEL = "No current US or UK product label found (DailyMed, BDPM, CIMA searched 13–14 Dec 2026) [NEP].";
const NODOSE = "Not established — no dose stated in the sources read [NEP].";
const PAEDNONE = { tiers: ["Not established [NEP]."], transition: "—", calcNote: "No calculator — no sourced dose." };
const NE = "Not established in sources read [NEP].";

FDB_M("acriflavinium-chloride", {
  inn: "Acriflavinium chloride (acriflavine)", atc: "R02AA13", cls: "Acridine antiseptic (throat preparations)",
  linked: ["aminoacridine"],
  forms: [NOLABEL],
  moa: "Acridine dye antiseptic; also studied experimentally as a HIF-1α inhibitor (intravitreal nanocapsules in rats) [Lit].",
  pk: [NE],
  ind: { adult: ["Classified by WHO ATC as a throat antiseptic (R02AA) [PubChem].", "Experimental only: choroidal neovascularisation (animal study) [Lit]."], paed: [NE] },
  adult: [["Throat antiseptic", NODOSE]],
  paed: PAEDNONE,
  adj: {},
  tox: { human: NE, animal: LD, manage: "Not established [NEP]." },
  contra: [NE],
  ae: { common: [NE], serious: [NE] },
  monitor: ["Not applicable [NEP]."],
  local: notBT("Chlorhexidine or povidone-iodine gargles are listed alternatives [UNVERIFIED-KNOWLEDGE]."),
  calc: [],
  sources: [PC("Acriflavinium chloride", 6842, "WHO ATC"), LIT("Pandala N, et al. Sustained delivery of the HIF1α inhibitor acriflavine via polyurethane nanocapsules enables long-term suppression of choroidal neovascularization. ACS Nano Med 2026 (PMC13859089)", "PMC13859089"), NEML_SRC],
  dose: { tagline: "Old acridine dye antiseptic — no current product; now an experimental HIF-1α inhibitor.",
    adult: [{ ind: "Antiseptic", text: "No current product — use chlorhexidine." }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("adrafinil", {
  inn: "Adrafinil (CRL 40028)", atc: "N06BX17", cls: "Wake-promoting agent — prodrug of modafinil",
  linked: ["modafinil"],
  forms: ["Formerly tablets in France (approved 1981); no current US/UK label [Lit]."],
  moa: "Prodrug metabolised mainly to modafinil, with nearly identical effects; the active metabolite must accumulate before it acts [PubChem].",
  pk: ["Converted in vivo to modafinil [PubChem]."],
  ind: { adult: ["France 1981: deficits in alertness and cognitive decline in elderly patients; 1985: narcolepsy [Lit].", "DrugBank: excessive sleepiness and inattention in the elderly [PubChem]."], paed: [NE] },
  adult: [["Alertness disorders", NODOSE]],
  paed: PAEDNONE,
  adj: { other: "Sold online as a 'nootropic'; modafinil-related doping substance (fluorinated analogues detected in supplements) [Lit]." },
  tox: { human: NE, animal: "Mice and rats: excitation and hyper-reactivity, 'virtual absence of specific toxicity' in original documentation [Lit].", manage: "Supportive [UNVERIFIED-KNOWLEDGE]." },
  contra: [NE],
  ae: { common: [NE], serious: ["Expected to share modafinil's risks once converted (rash, psychiatric effects) [UNVERIFIED-KNOWLEDGE]"] },
  monitor: ["Not applicable — not marketed [NEP]."],
  local: notBT(),
  calc: [],
  sources: [PC("Adrafinil", 3033226, "DrugBank, MeSH, WHO ATC"), LIT("Scholte SJ, Yaqub O. Making modafinil: classification and serendipity in drug development. Soc Stud Sci 2025 (PMC12675832)", "PMC12675832"), NEML_SRC],
  dose: { tagline: "Modafinil prodrug approved in France in 1981 for elderly alertness problems; no current label.",
    adult: [{ ind: "Alertness", text: "Not marketed — modafinil is the licensed drug." }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("adrenalone", {
  inn: "Adrenalone", atc: "A01AD06", cls: "Topical vasoconstrictor / local haemostatic (ketone analogue of adrenaline)",
  linked: ["epinephrine"],
  forms: [NOLABEL],
  moa: "Vasoconstrictor used as a local haemostatic (MeSH: haemostatics, vasoconstrictor agents) [PubChem].",
  pk: [NE],
  ind: { adult: ["Local oral treatment (A01AD06) and local haemostasis (B02BC05) per WHO ATC [PubChem]."], paed: [NE] },
  adult: [["Local haemostasis", NODOSE]],
  paed: PAEDNONE,
  adj: {},
  tox: { human: NE, animal: "Mice: much less toxic than adrenaline (about 136-fold) in a radioprotection study [Lit].", manage: "Not established [NEP]." },
  contra: [NE],
  ae: { common: [NE], serious: [NE] },
  monitor: ["Not applicable [NEP]."],
  local: notBT("Local adrenaline-soaked gauze or tranexamic acid are usual alternatives [UNVERIFIED-KNOWLEDGE]."),
  calc: [],
  sources: [PC("Adrenalone", 7436, "MeSH, WHO ATC"), LIT("Kulinskiĭ VI, et al. Radiation protective effect of β-ketoanalogs of hydroxyphenyl ethanolamines. Radiats Biol Radioecol 1997 (PMID 9467647)", "9467647"), NEML_SRC],
  dose: { tagline: "Old topical vasoconstrictor/haemostatic related to adrenaline — no current product.",
    adult: [{ ind: "Local haemostasis", text: "No current product." }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("ajmaline", {
  inn: "Ajmaline", atc: "C01BA05", cls: "Class Ia antiarrhythmic (sodium-channel blocker) — diagnostic use",
  linked: ["flecainide", "procainamide"],
  forms: ["IV injection — used in Europe for drug-challenge testing; no US/UK label [NEP]."],
  moa: "Sodium-channel blocker; unmasks the type 1 Brugada ECG pattern in susceptible people [Lit].",
  pk: [NE],
  ind: { adult: ["Ajmaline challenge to diagnose Brugada syndrome (concealed type 1 pattern) [Lit]."], paed: ["Used in children in a German multicentre paediatric Brugada study (positive in 19/25) [Lit]."] },
  adult: [["Brugada challenge", "1 mg/kg IV over 5 minutes with continuous 12-lead ECG including high precordial leads, as used in a 2026 case report [Lit]. Follow local protocol for stopping rules."]],
  paed: { tiers: ["Paediatric challenge reported (COGIA study); dose per protocol — not in sources read [NEP]."], transition: "—", calcNote: "Weight-based test dose; no calculator." },
  adj: { other: "Test only where resuscitation and pacing are available (class Ia proarrhythmia) [UNVERIFIED-KNOWLEDGE]." },
  tox: { human: "Ventricular arrhythmia and conduction block during challenge (class effect) [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "Stop infusion; isoprenaline for Brugada-related arrhythmic storm [UNVERIFIED-KNOWLEDGE]." },
  contra: [NE],
  ae: { common: [NE], serious: ["Coved ST elevation (diagnostic endpoint), conduction delay, ventricular arrhythmia [Lit]"] },
  monitor: ["Continuous 12-lead ECG with high precordial leads (V1–V2 in 2nd–4th intercostal spaces) [Lit]."],
  local: notBT("Refer suspected Brugada syndrome to a cardiac electrophysiology centre [UNVERIFIED-KNOWLEDGE]."),
  calc: [],
  sources: [PC("Ajmaline", 6100671, "WHO ATC"), LIT("Pastori P, Balla C, Vitali F, et al. Unmasking type 1 Brugada pattern during ajmaline challenge despite left bundle branch pacing. JACC Case Rep 2026 (PMC13554877)", "PMC13554877"), LIT("Lippert L, et al. Brugada syndrome in the pediatric population: German multicenter study COGIA. J Cardiovasc Electrophysiol 2026 (PMC13768784)", "PMC13768784"), NEML_SRC],
  dose: { tagline: "Class Ia sodium-channel blocker used IV to unmask Brugada syndrome — 1 mg/kg over 5 min under ECG.",
    cautionTitle: "Proarrhythmia",
    caution: "Give only with continuous 12-lead ECG, a defibrillator and staff able to treat ventricular arrhythmia [UNVERIFIED-KNOWLEDGE].",
    adult: [{ ind: "Brugada challenge", text: "1 mg/kg IV over 5 min (protocol)." }],
    child: [{ ind: "Brugada challenge", text: "Specialist protocol only." }] }
});

FDB_M("alcuronium", {
  inn: "Alcuronium (chloride)", atc: "M03AA01", cls: "Non-depolarising neuromuscular blocker (curare alkaloid derivative)",
  linked: ["atracurium", "pancuronium", "rocuronium", "neostigmine"],
  forms: [NOLABEL],
  moa: "Competitive antagonist at muscle nicotinic acetylcholine receptors; also a positive allosteric modulator at muscarinic receptors (laboratory studies) [PubChem; Lit].",
  pk: ["ED95 0.25 mg/kg; long plasma half-life with slow excretion — < 25% of the dose recovered in urine at 2 h; it is not intermediate-acting as first thought [Lit].", "Elimination half-life about 234 min in cardiac surgery patients [Lit]."],
  ind: { adult: ["Muscle relaxation during general anaesthesia (historical) [Lit]."], paed: [NE] },
  adult: [["Intubation / relaxation (historical)", "0.25 mg/kg IV (ED95) single bolus [Lit]; 0.3 mg/kg gave onset 2.4 min and duration 63 min in a 1995 trial [Lit]."]],
  paed: PAEDNONE,
  adj: { renal: "Mainly renal excretion expected — prolonged block (class) [UNVERIFIED-KNOWLEDGE].", other: "Long-acting: monitor neuromuscular function and reverse fully [Lit; UNVERIFIED-KNOWLEDGE]." },
  tox: { human: "Prolonged paralysis and apnoea (class) [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "Ventilate until recovery; neostigmine with an anticholinergic once some recovery is present [UNVERIFIED-KNOWLEDGE]." },
  contra: [NE],
  ae: { common: [NE], serious: ["Residual neuromuscular block (long half-life) [Lit]"] },
  monitor: ["Train-of-four neuromuscular monitoring [UNVERIFIED-KNOWLEDGE]."],
  local: notBT("Atracurium, vecuronium or rocuronium are the usual choices [UNVERIFIED-KNOWLEDGE]."),
  calc: [],
  sources: [PC("Alcuronium", 21158560, "MeSH, T3DB, WHO ATC"), LIT("Diefenbach C, Künzer T, Buzello W, Theisohn M. Alcuronium: a pharmacodynamic and pharmacokinetic update. Anesth Analg 1995 (PMID 7818127)", "7818127"), LIT("Miller RS, et al. Effect of cardiopulmonary bypass on plasma concentrations of fentanyl and alcuronium. J Clin Pharm Ther 1997 (PMID 9447475)", "9447475"), LIT("Gong Z, et al. Clinical research of muscular relaxation induced by alcuronium and pancuronium. 1995 (PMID 8575054)", "8575054"), NEML_SRC],
  dose: { tagline: "Old long-acting non-depolarising relaxant — 0.25 mg/kg; slow excretion causes residual block.",
    adult: [{ ind: "Muscle relaxation", text: "0.25–0.3 mg/kg IV (historical)." }],
    child: [{ ind: "—", text: "Not established." }] }
});

})();
