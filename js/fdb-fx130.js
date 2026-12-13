/* Clinical Disease Guide — Drug monograph database, batch FX-130 (13 Dec 2026): CNS and diabetes combinations —
   xanomeline + trospium (COBENFY), foscarbidopa + foslevodopa SC infusion (VYALEV), insulin degludec + liraglutide (XULTOPHY 100/3.6),
   insulin glargine + lixisenatide (SOLIQUA 100/33), dextromethorphan + quinidine (NUEDEXTA).
   Sources: current FDA package inserts (DailyMed set IDs); research copies in _work/research/labels/; Bhutan NEML 2025. ATC groups via NLM RxClass.
   Uses FDB_M (load after js/fdb-a2.js). */
(function () { // FX-130 scope
const NEML_SRC = ["BT-NEML", "National Essential Medicines List 2025 — Ministry of Health, Bhutan", ""];
const notBT = (alt) => ({ neml: "Not on the Bhutan NEML 2025 [BT-NEML]." + (alt ? " " + alt : ""), strengths: "Not available through the Bhutan formulary.", stg: "Not in Bhutan STG 2024 [BT-STG]." });
const DM = id => "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=" + id;
const FDA = (t, setid, eff) => ["FDA", t + " — label effective " + eff + " (DailyMed)", DM(setid)];
const NOLD = "Animal LD50: Not established in primary source. [NEP]";
const PENS = "Never share a pen between patients, even with a new needle [FDA].";
const HYPO = "Hypoglycaemia — may be life-threatening [FDA]";
const PANC = "Acute pancreatitis (GLP-1 agonist) — stop if suspected [FDA]";
const MIXUP = "Overdose from mix-ups with other insulin products — check the label before each injection; do not use with another GLP-1 agonist [FDA]";

FDB_M("xanomeline-trospium", {
  inn: "Xanomeline + trospium chloride (COBENFY)", atc: "N05AX", cls: "Antipsychotic — central muscarinic agonist + peripheral muscarinic antagonist", risk: "Moderate",
  linked: ["trospium", "olanzapine", "risperidone", "olanzapine-samidorphan"],
  forms: ["Capsules xanomeline/trospium 50/20, 100/20 and 125/30 mg [FDA]."],
  moa: "Xanomeline stimulates central muscarinic (M1/M4) receptors; trospium blocks peripheral muscarinic receptors to limit cholinergic side effects [FDA].",
  pk: ["Take at least 1 hour before or 2 hours after a meal; do not open capsules [FDA]."],
  ind: { adult: ["Schizophrenia in adults [FDA]."], paed: ["Not established [FDA]."] },
  adult: [["Schizophrenia", "50/20 mg twice daily for at least 2 days, then 100/20 mg twice daily for at least 5 days; may increase to 125/30 mg twice daily [FDA]."], ["Elderly", "Start 50/20 mg twice daily, titrate slowly; maximum 100/20 mg twice daily [FDA]."]],
  paed: { tiers: ["Not established [FDA]."], transition: "Adults only.", calcNote: "Fixed capsules — no calculator." },
  adj: { renal: "Not recommended in moderate or severe renal impairment (more anticholinergic effects) [FDA].", hepatic: "Contraindicated in moderate or severe impairment; not recommended in mild [FDA].", other: "Monitor with strong CYP2D6 inhibitors, sensitive CYP3A4/P-gp substrates and drugs cleared by tubular secretion [FDA]." },
  tox: { human: "Overdose may cause cholinergic (seizures, vomiting, diarrhoea, sweating, salivation, hypotension) and/or anticholinergic features [FDA].", animal: NOLD, manage: "Supportive care guided by the dominant syndrome [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Urinary retention [FDA].", "Moderate or severe hepatic impairment [FDA].", "Gastric retention [FDA].", "Hypersensitivity to COBENFY or trospium (angioedema reported) [FDA].", "Untreated narrow-angle glaucoma [FDA]."],
  ae: { common: ["≥ 5% and twice placebo: nausea, dyspepsia, constipation, vomiting, hypertension, abdominal pain, diarrhoea, tachycardia, dizziness, reflux [FDA]."], serious: ["Urinary retention (elderly, outlet obstruction) [FDA]", "Liver injury, biliary disease [FDA]", "Decreased GI motility [FDA]", "Raised heart rate [FDA]", "CNS effects — avoid driving until known [FDA]"] },
  monitor: ["Liver enzymes and bilirubin before starting and as indicated [FDA].", "Heart rate at baseline and during [FDA].", "Urinary symptoms [FDA]."],
  local: notBT(),
  calc: [],
  sources: [FDA("COBENFY (xanomeline and trospium chloride) capsules — Bristol-Myers Squibb", "8f0e73bf-6025-44f6-ab64-0983322de0df", "2026-11-25"), NEML_SRC],
  dose: { tagline: "First muscarinic-agonist antipsychotic — titrate to 100/20 mg twice daily on an empty stomach; no dopamine blockade.",
    adult: [{ ind: "Schizophrenia", text: "50/20 mg BD × 2 days, then 100/20 mg BD; max 125/30 mg BD." }],
    child: [{ ind: "Children", text: "Not established." }] }
});

FDB_M("foscarbidopa-foslevodopa", {
  inn: "Foscarbidopa + foslevodopa continuous subcutaneous infusion (VYALEV)", atc: "N04BA", cls: "Levodopa prodrug + decarboxylase-inhibitor prodrug for 24-hour SC infusion", risk: "High",
  linked: ["levodopa", "carbidopa", "entacapone", "rasagiline"],
  forms: ["Injection foscarbidopa 120 mg + foslevodopa 2,400 mg per 10 mL vial (12/240 mg per mL) [FDA]."],
  moa: "Both prodrugs are converted in the body to carbidopa and levodopa; continuous delivery smooths levodopa levels and motor fluctuations [FDA].",
  pk: ["Delivered by the VYAFUSER pump, preferably into the abdomen [FDA]."],
  ind: { adult: ["Motor fluctuations in adults with advanced Parkinson's disease [FDA]."], paed: ["Not established [FDA]."] },
  adult: [["Advanced Parkinson's", "Calculate the continuous hourly rate from the current levodopa intake (label formula), with optional loading and extra doses [FDA]."], ["Maximum", "3,525 mg foslevodopa a day (about 2,500 mg levodopa) [FDA]."]],
  paed: { tiers: ["Not established [FDA]."], transition: "Adults only.", calcNote: "Pump rate set by specialist formula — no calculator." },
  adj: { other: "Check vitamin B6 before and during (supplement if low); selective MAO-B inhibitors may cause orthostatic hypotension; dopamine antagonists and isoniazid reduce effect [FDA]." },
  tox: { human: "Overdose: stop the infusion immediately [FDA].", animal: NOLD, manage: "IV fluids, airway, ECG monitoring for arrhythmias [FDA]." },
  contra: ["Non-selective MAO inhibitor now or within 2 weeks (hypertension) [FDA]."],
  ae: { common: ["≥ 10%: infusion/catheter-site reactions and infections, hallucinations, dyskinesia [FDA]."], serious: ["Falling asleep during daily activities [FDA]", "Hallucinations and psychosis [FDA]", "Impulse-control disorders [FDA]", "Infusion-site infections [FDA]", "Withdrawal-emergent hyperpyrexia and confusion if stopped suddenly [FDA]", "Vitamin B6 deficiency [FDA]"] },
  monitor: ["Vitamin B6 before starting and periodically [FDA].", "Infusion sites daily [FDA].", "Sleepiness, hallucinations, impulse control [FDA]."],
  local: notBT("Oral carbidopa-levodopa is the listed option [UNVERIFIED-KNOWLEDGE]."),
  calc: [],
  sources: [FDA("VYALEV (foscarbidopa and foslevodopa) injection — AbbVie", "28e806e4-951c-40a9-9f0c-d0929caf054c", "2026-03-19"), NEML_SRC],
  dose: { tagline: "24-hour subcutaneous levodopa pump for advanced Parkinson's fluctuations — rate set from current levodopa dose; max 3,525 mg foslevodopa/day.",
    adult: [{ ind: "Advanced Parkinson's", text: "Continuous SC infusion at a calculated hourly rate (specialist)." }],
    child: [{ ind: "Children", text: "Not established." }] }
});

FDB_M("insulin-degludec-liraglutide", {
  inn: "Insulin degludec + liraglutide (XULTOPHY 100/3.6)", atc: "A10AE", cls: "Basal insulin + GLP-1 receptor agonist fixed-ratio combination", risk: "High",
  linked: ["insulin-degludec", "liraglutide", "insulin-glargine-lixisenatide", "metformin", "semaglutide"],
  forms: ["Prefilled pen 3 mL: insulin degludec 100 units/mL + liraglutide 3.6 mg/mL; each dose unit = 1 unit degludec + 0.036 mg liraglutide [FDA]."],
  moa: "Long-acting basal insulin plus liraglutide, a GLP-1 agonist that increases glucose-dependent insulin release, lowers glucagon and slows gastric emptying [FDA].",
  pk: ["Once daily at the same time, with or without food; pen delivers 10–50 units [FDA]."],
  ind: { adult: ["Type 2 diabetes in adults, with diet and exercise [FDA].", "Not for type 1 diabetes or DKA; not with other GLP-1 agonists [FDA]."], paed: ["Not established [FDA]."] },
  adult: [["Naive to basal insulin/GLP-1 agonist", "10 units once daily SC [FDA]."], ["Switching from basal insulin or GLP-1 agonist", "Stop the previous agent; start 16 units once daily [FDA]."], ["Titration", "Adjust by 2 units once or twice weekly to fasting glucose target [FDA]."], ["Maximum", "50 units/day (50 units degludec + 1.8 mg liraglutide) [FDA]."]],
  paed: { tiers: ["Not established [FDA]."], transition: "Adults only.", calcNote: "Dose in pen units titrated to glucose — no calculator." },
  adj: { other: "Beta-blockers can mask hypoglycaemia; delayed gastric emptying may alter absorption of oral drugs [FDA]." },
  tox: { human: "Excess causes hypoglycaemia (insulin and liraglutide) and GI effects [FDA].", animal: NOLD, manage: "Oral glucose for mild; glucagon or IV glucose for severe; observe — hypoglycaemia may recur [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Personal or family history of medullary thyroid carcinoma, or MEN 2 [FDA].", "During hypoglycaemia [FDA].", "Hypersensitivity to insulin degludec, liraglutide or excipients [FDA]."],
  ae: { common: ["≥ 5%: nasopharyngitis, headache, nausea, diarrhoea, raised lipase, URTI [FDA]."], serious: ["Thyroid C-cell tumours (rodents) [FDA]", PANC, HYPO, MIXUP] },
  monitor: ["Blood glucose, HbA1c [FDA].", "Symptoms of pancreatitis or thyroid mass [FDA].", PENS],
  local: notBT("Bhutan lists human insulins; GLP-1 agonists are not listed [UNVERIFIED-KNOWLEDGE]."),
  calc: [],
  sources: [FDA("XULTOPHY 100/3.6 (insulin degludec and liraglutide) injection — Novo Nordisk", "21335fe4-d395-4501-ac2a-2f20d7520da9", "2025-10-14"), NEML_SRC],
  dose: { tagline: "Once-daily basal insulin + GLP-1 pen for type 2 diabetes — start 10 or 16 units, titrate by 2 units; max 50 units.",
    boxedTitle: "Risk of thyroid C-cell tumours", boxed: "Liraglutide causes dose- and duration-dependent thyroid C-cell tumours in rodents; human relevance is unknown. Contraindicated with personal or family history of medullary thyroid carcinoma or MEN 2; counsel about neck mass, dysphagia, dyspnoea or persistent hoarseness (translated from label).",
    adult: [{ ind: "Type 2 diabetes", text: "Start 10 units (16 if switching) once daily SC; titrate by 2 units; max 50." }],
    child: [{ ind: "Children", text: "Not established." }] }
});

FDB_M("insulin-glargine-lixisenatide", {
  inn: "Insulin glargine + lixisenatide (SOLIQUA 100/33)", atc: "A10AE", cls: "Basal insulin + GLP-1 receptor agonist fixed-ratio combination", risk: "High",
  linked: ["insulin-glargine", "lixisenatide", "insulin-degludec-liraglutide", "metformin"],
  forms: ["Prefilled SoloStar pen 3 mL: insulin glargine 100 units/mL + lixisenatide 33 mcg/mL [FDA]."],
  moa: "Basal insulin glargine plus lixisenatide, a GLP-1 agonist that increases glucose-dependent insulin release, lowers glucagon and slows gastric emptying [FDA].",
  pk: ["Once daily within the hour before the first meal; pen delivers 15–60 units [FDA]."],
  ind: { adult: ["Type 2 diabetes in adults, with diet and exercise [FDA]."], paed: ["Not established [FDA]."] },
  adult: [["Naive, on < 30 units basal insulin, or on a GLP-1 agonist", "15 units once daily SC [FDA]."], ["On 30–60 units basal insulin", "30 units once daily [FDA]."], ["Titration", "Adjust by 2–4 units weekly to fasting glucose target [FDA]."], ["Maximum", "60 units/day (60 units glargine + 20 mcg lixisenatide) [FDA]."]],
  paed: { tiers: ["Not established [FDA]."], transition: "Adults only.", calcNote: "Dose in pen units titrated to glucose — no calculator." },
  adj: { other: "Beta-blockers can mask hypoglycaemia; lixisenatide delays gastric emptying — may alter oral drug absorption [FDA]." },
  tox: { human: "Excess insulin causes hypoglycaemia and hypokalaemia [FDA].", animal: NOLD, manage: "Oral carbohydrate for mild; glucagon or IV glucose for severe; observe [FDA]." },
  contra: ["During hypoglycaemia [FDA].", "Serious hypersensitivity to insulin glargine, lixisenatide or excipients [FDA]."],
  ae: { common: ["≥ 5%: hypoglycaemia, nausea, nasopharyngitis, diarrhoea, URTI, headache [FDA]."], serious: ["Anaphylaxis [FDA]", PANC, HYPO, "Hypokalaemia [FDA]", MIXUP] },
  monitor: ["Blood glucose, HbA1c, potassium if at risk [FDA].", PENS],
  local: notBT("Insulin glargine alone may be available; lixisenatide is not listed [UNVERIFIED-KNOWLEDGE]."),
  calc: [],
  sources: [FDA("SOLIQUA 100/33 (insulin glargine and lixisenatide) injection — Sanofi", "4bba538b-cf7c-4310-ae8f-cb711ed21bcc", "2026-03-18"), NEML_SRC],
  dose: { tagline: "Once-daily basal insulin + lixisenatide pen before breakfast — start 15 or 30 units, titrate 2–4 units weekly; max 60 units.",
    adult: [{ ind: "Type 2 diabetes", text: "Start 15 units (30 if on 30–60 units basal) before first meal; max 60." }],
    child: [{ ind: "Children", text: "Not established." }] }
});

FDB_M("dextromethorphan-quinidine", {
  inn: "Dextromethorphan + quinidine (NUEDEXTA)", atc: "R05DA + C01BA (components; no combination code in NLM RxClass)", cls: "Pseudobulbar affect treatment — sigma-1/NMDA agent + CYP2D6 inhibitor", risk: "High",
  linked: ["dextromethorphan", "quinidine", "dextromethorphan-bupropion", "mefloquine"],
  forms: ["Capsule dextromethorphan HBr 20 mg / quinidine sulfate 10 mg [FDA]."],
  moa: "Dextromethorphan is a sigma-1 agonist and uncompetitive NMDA antagonist; quinidine competitively inhibits CYP2D6 to raise dextromethorphan levels [FDA].",
  pk: ["Quinidine inhibits CYP2D6 — affects other CYP2D6 drugs [FDA]."],
  ind: { adult: ["Pseudobulbar affect (involuntary laughing or crying) from neurological disease [FDA]."], paed: ["Under 18 years: not established [FDA]."] },
  adult: [["Start", "One capsule daily for 7 days [FDA]."], ["Maintenance", "One capsule every 12 hours from day 8; reassess need periodically [FDA]."]],
  paed: { tiers: ["Not established [FDA]."], transition: "Adults only.", calcNote: "Fixed capsules — no calculator." },
  adj: { other: "Raises desipramine 8-fold and paroxetine 2-fold (reduce their doses); may raise digoxin; serotonin syndrome with SSRIs/TCAs [FDA]." },
  tox: { human: "Overdose effects of both drugs; quinidine inhibition may make dextromethorphan toxicity worse or longer [FDA].", animal: NOLD, manage: "Supportive care with ECG monitoring [UNVERIFIED-KNOWLEDGE]." },
  contra: ["With quinidine, quinine or mefloquine [FDA].", "Past quinidine/quinine/mefloquine-induced thrombocytopenia, hepatitis or hypersensitivity; dextromethorphan hypersensitivity [FDA].", "MAOI now or within 14 days [FDA].", "Prolonged QT, congenital long QT, torsades history or heart failure [FDA].", "Complete AV block without pacemaker or high risk of it [FDA].", "Drugs that prolong QT and are CYP2D6 substrates (e.g. thioridazine, pimozide) [FDA]."],
  ae: { common: ["≥ 3% and twice placebo: diarrhoea, dizziness, cough, vomiting, asthenia, peripheral oedema, UTI, influenza, raised GGT, flatulence [FDA]."], serious: ["Thrombocytopenia and hypersensitivity [FDA]", "Hepatitis [FDA]", "QT prolongation [FDA]", "Serotonin syndrome [FDA]", "Dizziness and falls [FDA]"] },
  monitor: ["ECG at baseline and on treatment in LVH/LV dysfunction or with QT/CYP3A4 drugs [FDA].", "Platelets if bleeding or bruising [UNVERIFIED-KNOWLEDGE]."],
  local: notBT(),
  calc: [],
  sources: [FDA("NUEDEXTA (dextromethorphan HBr and quinidine sulfate) capsules — Otsuka", "c8cce784-8c5f-415b-8068-76e5d481d159", "2026-01-22"), NEML_SRC],
  dose: { tagline: "Pseudobulbar affect treatment — one capsule daily for a week, then twice daily; QT and CYP2D6 interactions.",
    adult: [{ ind: "Pseudobulbar affect", text: "1 capsule daily × 7 days, then 1 capsule every 12 h." }],
    child: [{ ind: "Children", text: "Not established." }] }
});
})();
