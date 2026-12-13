/* Clinical Disease Guide — Drug monograph database, batch FX-159 (14 Dec 2026): guanethidine, mephentermine, metandienone,
   methyprylon, pentaerithrityl tetranitrate. No current label read. Sources: PubChem (DrugBank/HSDB) and Europe PMC abstracts.
   Uses FDB_M from js/fdb-a2.js. */
(function () { // FX-159 scope
const NEML_SRC = ["BT-NEML", "National Essential Medicines List 2025 — Ministry of Health, Bhutan", ""];
const notBT = (alt) => ({ neml: "Not on the Bhutan NEML 2025 [BT-NEML]." + (alt ? " " + alt : ""), strengths: "Not available through the Bhutan formulary.", stg: "Not in Bhutan STG 2024 [BT-STG]." });
const LD = "Animal LD50: Not established in primary source. [NEP]";
const NOLAB = "No current label found in DailyMed, BDPM (France) or CIMA (Spain), searched 13–14 Dec 2026 [NEP].";
const LIT = (cite, id) => ["Lit", cite, /^PMC/.test(id) ? "https://europepmc.org/article/PMC/" + id : "https://europepmc.org/article/MED/" + id];
const PC = (name, cid, what) => ["PubChem", name + " — PubChem CID " + cid + " (" + what + "), accessed 14 Dec 2026", "https://pubchem.ncbi.nlm.nih.gov/compound/" + cid];

FDB_M("guanethidine", {
  inn: "Guanethidine (Ismelin — discontinued)", atc: "C02CC02", cls: "Adrenergic neurone blocker (antihypertensive)",
  linked: ["methyldopa", "reserpine"],
  forms: [NOLAB],
  moa: "Taken up into sympathetic nerve endings; blocks release and depletes stores of noradrenaline [PubChem].",
  pk: ["Tissue/protein binding gives a long half-life of about 1.5 days (≈ 30 h) [PubChem]."],
  ind: { adult: ["Moderate–severe and renal hypertension (historical) [PubChem].", "Pressor episodes of autonomic hyperreflexia in high spinal lesions; adjunct in hyperthyroidism/thyroid storm [PubChem].", "Regional IV sympathetic blocks for complex regional pain (no supporting source read) [UNVERIFIED-KNOWLEDGE]."], paed: ["Not established [NEP]."] },
  adult: [["Hypertension", "Discontinued — no dose in sources read [NEP]."]],
  paed: { tiers: ["Not established [NEP]."], transition: "—", calcNote: "No calculator." },
  adj: { other: "Sensitises to sympathomimetics in cold remedies → hypertensive crisis [PubChem]." },
  tox: { human: "Blunted cardiovascular reflexes (postural hypotension), increased GI motility (diarrhoea), salt and water retention [PubChem].", animal: "Single high-dose IP injection gives reversible chemical sympathectomy in rats [Lit].", manage: "Supportive [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Not established in sources read [NEP]."],
  ae: { common: ["Postural hypotension, diarrhoea, fluid retention [PubChem]."], serious: ["Hypertensive crisis with sympathomimetics [PubChem]"] },
  monitor: ["Standing BP [UNVERIFIED-KNOWLEDGE]."],
  local: notBT(),
  calc: [],
  sources: [PC("Guanethidine", 3518, "DrugBank, HSDB"), LIT("Han X, Jiang X, Liu Y, Chen G. Guanethidine sympathectomy and satellite glial cell activation in neuropathic pain (rat). Neurosci Lett 2026 (PMID 41344494)", "41344494"), NEML_SRC],
  dose: { tagline: "Old noradrenaline-depleting antihypertensive — postural hypotension and diarrhoea; cold remedies can cause crisis.",
    adult: [{ ind: "—", text: "Discontinued." }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("mephentermine", {
  inn: "Mephentermine (sulfate)", atc: "C01CA11", cls: "Indirect/mixed sympathomimetic vasopressor",
  linked: ["ephedrine", "phenylephrine", "norepinephrine"],
  forms: [NOLAB, "Widely used in India and other developing countries [Lit]."],
  moa: "Sympathomimetic amine (α/β, mainly via noradrenaline release); amphetamine-like [PubChem; Lit].",
  pk: ["Half-life 17–18 h [PubChem]."],
  ind: { adult: ["Hypotension, especially with spinal anaesthesia [PubChem].", "Interim only in shock while fluids are prepared — not routine (esp. hypovolaemic) [PubChem]."], paed: ["Not established [NEP]."] },
  adult: [["Spinal hypotension at caesarean (study)", "Bolus ED95 1.59 mg (ED50 1.39 mg) vs norepinephrine ED95 7.2 µg (up-down study, 100 women) [Lit]."]],
  paed: { tiers: ["Not established [NEP]."], transition: "—", calcNote: "No calculator." },
  adj: { other: "Arrhythmia more likely with heart disease or other drugs raising cardiac irritability [PubChem]." },
  tox: { human: "Arrhythmias (extrasystoles, AV block), hypertension; CNS stimulation — nervousness, anxiety, seizures; large overdose: coloured geometric hallucinations, paranoid psychosis [PubChem]. Misused IV by athletes/bodybuilders; withdrawal insomnia, anxiety, craving [Lit].", animal: LD, manage: "Supportive; mirtazapine helped withdrawal in 2 cases [Lit]." },
  contra: ["Not established in sources read [NEP]."],
  ae: { common: ["Very uncommon at usual doses [PubChem]."], serious: ["Arrhythmia, hypertension [PubChem]", "Psychosis, seizures in overdose [PubChem]", "Misuse/dependence [Lit]"] },
  monitor: ["BP, ECG [UNVERIFIED-KNOWLEDGE]."],
  local: notBT("Ephedrine or phenylephrine for spinal hypotension [UNVERIFIED-KNOWLEDGE]."),
  calc: [],
  sources: [PC("Mephentermine", 3677, "DrugBank, HSDB"), LIT("Mohta M, Kumar R, Salhotra R, et al. Relative potency of norepinephrine and mephentermine bolus for spinal hypotension at caesarean delivery. Int J Obstet Anesth 2025 (PMID 40701126)", "40701126"), LIT("Dcruz R, Karunakaran A, Sasikumar A, et al. Mephentermine misuse and mirtazapine — case report. J Addict Dis 2026 (PMID 40543054)", "40543054"), NEML_SRC],
  dose: { tagline: "Vasopressor for spinal hypotension (India) — bolus ED95 about 1.6 mg; also misused like amphetamine.",
    adult: [{ ind: "Spinal hypotension (study)", text: "Bolus ED95 1.59 mg." }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("metandienone", {
  inn: "Metandienone (methandrostenolone; Dianabol)", atc: "A14AA03", cls: "17α-alkylated anabolic steroid",
  linked: ["stanozolol", "oxandrolone", "nandrolone"],
  forms: [NOLAB],
  moa: "Reverses catabolism and negative nitrogen balance by promoting protein anabolism (with adequate calories and protein) [PubChem].",
  pk: ["Not established in sources read [NEP]."],
  ind: { adult: ["Osteoporosis (24-month RCT vs placebo) [PubChem].", "Vet: nitrogen retention after surgery, burns, debility [PubChem]."], paed: ["Not established [NEP]."] },
  adult: [["—", "No current label [NEP]."]],
  paed: { tiers: ["Not established [NEP]."], transition: "—", calcNote: "No calculator." },
  adj: { other: "Not recommended for athletes [PubChem]." },
  tox: { human: "Rare hepatocellular carcinoma and liver tumours with long-term high doses (class) [PubChem]. Abuse-related hepatotoxicity (mouse model) [Lit].", animal: "Mice 0.1 mg/g/day by gavage for 14 days: liver injury [Lit].", manage: "Stop; supportive [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Not established in sources read [NEP]."],
  ae: { common: ["Not established in sources read [NEP]."], serious: ["Liver neoplasms [PubChem]", "Hepatotoxicity [Lit]"] },
  monitor: ["Liver function (class) [UNVERIFIED-KNOWLEDGE]."],
  local: notBT(),
  calc: [],
  sources: [PC("Metandienone", 6300, "HSDB"), LIT("Ye Y, Li J, Chen Z, Xue X, Xi J. Metandienone abuse induces hepatotoxicity. J Int Med Res 2026 (PMC13263487)", "PMC13263487"), NEML_SRC],
  dose: { tagline: "Oral anabolic steroid of abuse — liver injury and tumours.",
    adult: [{ ind: "—", text: "No current label." }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("methyprylon", {
  inn: "Methyprylon (Noludar — discontinued)", atc: "N05CE02", cls: "Piperidinedione non-barbiturate hypnotic",
  linked: ["glutethimide", "zolpidem"],
  forms: [NOLAB],
  moa: "CNS depressant hypnotic; 300 mg suppresses REM sleep as much as pentobarbital 100 mg [PubChem].",
  pk: ["Plasma half-life about 4 h (6–16 h quoted; longer in acute intoxication) [PubChem]."],
  ind: { adult: ["Insomnia — sleep within 45 min lasting 5–8 h (historical) [PubChem]."], paed: ["Safety < 3 years not established [PubChem]."] },
  adult: [["Insomnia", "Discontinued — 300 mg was the comparison dose [PubChem]."]],
  paed: { tiers: ["Not established [NEP]."], transition: "—", calcNote: "No calculator." },
  adj: { preg: "Safety not established [PubChem].", other: "Avoid alcohol and other CNS depressants [PubChem]." },
  tox: { human: "Habit forming; barbiturate-like withdrawal: insomnia, confusion, hallucinations, convulsions [PubChem].", animal: LD, manage: "Supportive; taper [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Not established in sources read [NEP]."],
  ae: { common: ["Not established in sources read [NEP]."], serious: ["Dependence and withdrawal seizures [PubChem]"] },
  monitor: ["—"],
  local: notBT(),
  calc: [],
  sources: [PC("Methyprylon", 4162, "DrugBank, HSDB"), NEML_SRC],
  dose: { tagline: "Discontinued barbiturate-like hypnotic — dependence and withdrawal seizures.",
    adult: [{ ind: "—", text: "Discontinued." }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("pentaerithrityl-tetranitrate", {
  inn: "Pentaerithrityl tetranitrate (PETN; Pentalong)", atc: "C01DA05", cls: "Long-acting organic nitrate",
  linked: ["isosorbide-mononitrate", "isosorbide-dinitrate"],
  forms: [NOLAB, "Marketed in Germany (Pentalong) [UNVERIFIED-KNOWLEDGE]."],
  moa: "Organic nitrate vasodilator; ancillary properties said to limit tolerance and endothelial dysfunction [Lit].",
  pk: ["Not absorbed sublingually; erratic oral absorption [PubChem]. After 100 mg: dinitrate t½ 4–5 h, mononitrate 10–11 h [PubChem]."],
  ind: { adult: ["Prophylaxis of angina — FDA 'possibly effective'; not for acute attacks [PubChem]."], paed: ["Not established [NEP]."] },
  adult: [["Stable angina (CLEOPATRA RCT)", "80 mg twice daily (morning and midday) added to beta-blocker: no gain in exercise time overall (655 patients); benefit only in patients limited at low exercise levels [Lit]."]],
  paed: { tiers: ["Not established [NEP]."], transition: "—", calcNote: "No calculator." },
  adj: { renal: "Caution with renal impairment in elderly [PubChem].", other: "Elderly more sensitive to hypotension [PubChem]. Stop if blurred vision or dry mouth persists [PubChem]." },
  tox: { human: "Nitrate class: headache, hypotension [PubChem].", animal: LD, manage: "—" },
  contra: ["Not established in sources read [NEP]."],
  ae: { common: ["Transient headache, nausea [PubChem]. Tolerability like placebo at 80 mg twice daily [Lit]."], serious: ["Hypotension in elderly [PubChem]"] },
  monitor: ["BP [UNVERIFIED-KNOWLEDGE]."],
  local: notBT("Isosorbide dinitrate is listed [UNVERIFIED-KNOWLEDGE]."),
  calc: [],
  sources: [PC("Pentaerithrityl tetranitrate", 6518, "DrugBank, HSDB"), LIT("Münzel T, Meinertz T, Tebbe U, et al. Pentaerithrityl tetranitrate in chronic stable angina on beta-blockers (CLEOPATRA). Eur Heart J 2014 (PMC3977134)", "PMC3977134"), NEML_SRC],
  dose: { tagline: "Long-acting nitrate for angina prophylaxis — 80 mg twice daily in trial; not for acute attacks.",
    adult: [{ ind: "Stable angina (trial)", text: "80 mg twice daily." }],
    child: [{ ind: "—", text: "Not established." }] }
});

})();
