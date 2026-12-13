/* Clinical Disease Guide — Drug monograph database, batch FX-129 (13 Dec 2026): oral penem, antiemetic and CNS combinations —
   sulopenem etzadroxil + probenecid (ORLYNVAH), netupitant + palonosetron (AKYNZEO), olanzapine + samidorphan (LYBALVI),
   dextromethorphan + bupropion (AUVELITY), naltrexone + bupropion (CONTRAVE).
   Sources: current FDA package inserts (DailyMed set IDs); research copies in _work/research/labels/; Bhutan NEML 2025. ATC groups via NLM RxClass.
   Uses FDB_M (load after js/fdb-a2.js). */
(function () { // FX-129 scope
const NEML_SRC = ["BT-NEML", "National Essential Medicines List 2025 — Ministry of Health, Bhutan", ""];
const notBT = (alt) => ({ neml: "Not on the Bhutan NEML 2025 [BT-NEML]." + (alt ? " " + alt : ""), strengths: "Not available through the Bhutan formulary.", stg: "Not in Bhutan STG 2024 [BT-STG]." });
const DM = id => "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=" + id;
const FDA = (t, setid, eff) => ["FDA", t + " — label effective " + eff + " (DailyMed)", DM(setid)];
const NOLD = "Animal LD50: Not established in primary source. [NEP]";
const SUIBOX = "Antidepressants increased suicidal thoughts and behaviours in children, adolescents and young adults in short-term studies — monitor all patients closely for worsening and emergence of suicidal thoughts; not approved in children (translated from label).";
const BUPCI = ["Seizure disorder or history of seizures [FDA].", "Current or past bulimia or anorexia nervosa [FDA].", "Abrupt withdrawal of alcohol, benzodiazepines, barbiturates or antiepileptics [FDA].", "MAOIs now or within 14 days; do not start in patients on linezolid or IV methylene blue [FDA]."];

FDB_M("sulopenem-etzadroxil-probenecid", {
  inn: "Sulopenem etzadroxil + probenecid (ORLYNVAH)", atc: "J01DI", cls: "Oral penem antibacterial + renal tubular transport inhibitor", risk: "Moderate",
  linked: ["probenecid", "nitrofurantoin", "fosfomycin", "ketorolac", "ceftazidime-avibactam"],
  forms: ["Bilayer tablet sulopenem etzadroxil 500 mg / probenecid 500 mg [FDA]."],
  moa: "Sulopenem (a penem) inhibits bacterial cell-wall synthesis; probenecid slows its renal excretion to raise levels [FDA].",
  pk: ["Take with food [FDA]."],
  ind: { adult: ["Uncomplicated UTI due to E. coli, K. pneumoniae or P. mirabilis in adult women with limited or no alternative oral options [FDA].", "Not for complicated UTI or IV step-down [FDA]."], paed: ["Not established [FDA]."] },
  adult: [["Uncomplicated UTI (women)", "One tablet orally twice daily with food for 5 days [FDA]."]],
  paed: { tiers: ["Not established [FDA]."], transition: "Adult women only.", calcNote: "Fixed tablet — no calculator." },
  adj: { renal: "Not recommended if CrCl < 15 mL/min or on haemodialysis; no change for CrCl ≥ 15 [FDA].", other: "Probenecid raises levels of OAT1/3-cleared drugs; ketoprofen not recommended; ketorolac contraindicated [FDA]." },
  tox: { human: "No overdose data [FDA].", animal: NOLD, manage: "Supportive care [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Hypersensitivity to sulopenem, probenecid or other β-lactams [FDA].", "Known uric acid kidney stones [FDA].", "Ketorolac [FDA]."],
  ae: { common: ["Diarrhoea, nausea, vulvovaginal candidiasis, headache, vomiting (≥ 2%) [FDA]."], serious: ["Serious hypersensitivity including anaphylaxis [FDA]", "C. difficile diarrhoea [FDA]", "Gout flare (probenecid) [FDA]", "Uric acid nephropathy in tumour lysis risk [FDA]"] },
  monitor: ["Urine culture and susceptibility [UNVERIFIED-KNOWLEDGE]."],
  local: notBT("Reserve oral option — nitrofurantoin or fosfomycin first where susceptible [UNVERIFIED-KNOWLEDGE]."),
  calc: [],
  sources: [FDA("ORLYNVAH (sulopenem etzadroxil and probenecid) tablets — Iterum Therapeutics", "24c451c0-4cfb-37f3-e063-6394a90a895e", "2025-12-06"), NEML_SRC],
  dose: { tagline: "Oral penem for uncomplicated UTI in women with resistant organisms — one tablet twice daily with food for 5 days.",
    adult: [{ ind: "Uncomplicated UTI", text: "One tablet twice daily with food for 5 days." }],
    child: [{ ind: "Children", text: "Not established." }] }
});

FDB_M("netupitant-palonosetron", {
  inn: "Netupitant + palonosetron (AKYNZEO); fosnetupitant + palonosetron IV", atc: "A04AA", cls: "Antiemetic combination — NK1 antagonist + 5-HT3 antagonist", risk: "Low",
  linked: ["palonosetron", "aprepitant", "fosaprepitant", "dexamethasone", "ondansetron"],
  forms: ["Capsule netupitant 300 mg / palonosetron 0.5 mg [FDA].", "Injection fosnetupitant 235 mg / palonosetron 0.25 mg (powder or solution) [FDA]."],
  moa: "Palonosetron blocks 5-HT3 receptors (acute phase); netupitant blocks substance P/NK1 receptors (acute and delayed phases) [FDA].",
  pk: ["Single dose per chemotherapy cycle [FDA]."],
  ind: { adult: ["With dexamethasone, prevention of acute and delayed chemotherapy-induced nausea and vomiting, including highly emetogenic regimens [FDA]."], paed: ["Under 18 years: not established [FDA]."] },
  adult: [["Highly emetogenic (incl. cisplatin)", "Day 1: one capsule 1 h before chemotherapy (or one vial IV over 30 min starting 30 min before) + dexamethasone 12 mg; days 2–4: dexamethasone 8 mg daily [FDA]."], ["Anthracycline/cyclophosphamide or not highly emetogenic", "Day 1: one capsule + dexamethasone 12 mg; no dexamethasone days 2–4 [FDA]."]],
  paed: { tiers: ["Not established [FDA]."], transition: "Adults only.", calcNote: "Fixed dose — no calculator." },
  adj: { other: "Netupitant inhibits CYP3A4 for about 6 days — avoid CYP3A4 substrates for a week if feasible or reduce their dose; avoid CYP3A4 inducers such as rifampicin [FDA]." },
  tox: { human: "Overdose: stop and give supportive care; induced emesis may not work [FDA].", animal: NOLD, manage: "Dialysis unlikely to help (large volume of distribution) [FDA]." },
  contra: ["None in label [FDA]."],
  ae: { common: ["Headache, asthenia, dyspepsia, fatigue, constipation, erythema (≥ 3%) [FDA]."], serious: ["Hypersensitivity including anaphylaxis [FDA]", "Serotonin syndrome, especially with serotonergic drugs [FDA]"] },
  monitor: ["Serotonin-syndrome signs with other serotonergic drugs [FDA]."],
  local: notBT("Ondansetron + dexamethasone are the usual listed antiemetics [UNVERIFIED-KNOWLEDGE]."),
  calc: [],
  sources: [FDA("AKYNZEO (netupitant/palonosetron) capsules; (fosnetupitant/palonosetron) injection — Helsinn/Pharmacosmos", "d53aad46-1dc6-4b09-a44c-8c175ffa53e6", "2026-11-16"), NEML_SRC],
  dose: { tagline: "Single-dose NK1 + 5-HT3 antiemetic for chemotherapy — one capsule 1 h before chemo with dexamethasone.",
    adult: [{ ind: "Chemotherapy nausea prevention", text: "One capsule 1 h before chemotherapy (or IV vial) + dexamethasone." }],
    child: [{ ind: "Children", text: "Not established." }] }
});

FDB_M("olanzapine-samidorphan", {
  inn: "Olanzapine + samidorphan (LYBALVI)", atc: "N05AH", cls: "Atypical antipsychotic + opioid antagonist (limits weight gain)", risk: "High",
  linked: ["olanzapine", "naltrexone", "lithium", "valproic-acid"],
  forms: ["Tablets olanzapine/samidorphan 5/10, 10/10, 15/10, 20/10 mg [FDA]."],
  moa: "Olanzapine blocks dopamine and serotonin receptors; samidorphan is an opioid antagonist added to reduce olanzapine-associated weight gain [FDA].",
  pk: ["Once daily with or without food; do not split tablets or combine strengths [FDA]."],
  ind: { adult: ["Schizophrenia [FDA].", "Bipolar I: acute manic or mixed episodes (alone or with lithium/valproate) and maintenance [FDA]."], paed: ["Under 18 years: not established [FDA]."] },
  adult: [["Schizophrenia", "Start 5/10 or 10/10 mg once daily; usual 10/10–20/10 mg [FDA]."], ["Bipolar I mania", "Start 10/10 or 15/10 mg; with lithium/valproate start 10/10 mg; range 5/10–20/10 mg [FDA]."], ["Sensitive patients", "Start 5/10 mg (hypotension risk, slow metabolism) [FDA]."], ["Maximum", "20/10 mg once daily [FDA]."]],
  paed: { tiers: ["Not established [FDA]."], transition: "Adults only.", calcNote: "Fixed tablets — no calculator." },
  adj: { other: "Opioid-free for at least 7 days (short-acting) or 14 days (long-acting) before starting; strong CYP3A4 inducers not recommended; adjust for CYP1A2 inhibitors/inducers [FDA]." },
  tox: { human: "7 overdoses in trials; olanzapine overdose features expected [FDA].", animal: NOLD, manage: "Supportive care [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Current opioid use [FDA].", "Acute opioid withdrawal [FDA]."],
  ae: { common: ["Schizophrenia (≥ 5%, twice placebo): weight gain, somnolence, dry mouth, headache [FDA]."], serious: ["Increased death in elderly with dementia-related psychosis [FDA]", "Stroke/TIA in elderly with dementia [FDA]", "Precipitated opioid withdrawal; fatal opioid overdose if blockade is overcome [FDA]", "Hyperglycaemia, dyslipidaemia and weight gain [FDA]", "Neuroleptic malignant syndrome, tardive dyskinesia [FDA]"] },
  monitor: ["Weight, glucose, lipids [UNVERIFIED-KNOWLEDGE].", "Opioid use history before each start [FDA]."],
  local: notBT("Olanzapine alone is the listed option [UNVERIFIED-KNOWLEDGE]."),
  calc: [],
  sources: [FDA("LYBALVI (olanzapine and samidorphan) tablets — Alkermes", "32ffddd1-4e2b-45d9-9b36-bb730167ec80", "2026-01-31"), NEML_SRC],
  dose: { tagline: "Olanzapine with an opioid antagonist to limit weight gain — once daily 10/10–20/10 mg; never with opioids.",
    boxedTitle: "Increased mortality in elderly patients with dementia-related psychosis", boxed: "Elderly patients with dementia-related psychosis treated with antipsychotics have an increased risk of death; LYBALVI is not approved for dementia-related psychosis (translated from label).",
    adult: [{ ind: "Schizophrenia / bipolar I", text: "Start 5/10–15/10 mg once daily; maximum 20/10 mg." }],
    child: [{ ind: "Children", text: "Not established." }] }
});

FDB_M("dextromethorphan-bupropion", {
  inn: "Dextromethorphan + bupropion (AUVELITY)", atc: "N06AX", cls: "Antidepressant combination — NMDA antagonist/sigma-1 agonist + aminoketone (CYP2D6 inhibitor)", risk: "High",
  linked: ["dextromethorphan", "bupropion", "naltrexone-bupropion", "dextromethorphan-quinidine", "linezolid"],
  forms: ["Extended-release tablets dextromethorphan HBr 45 mg / bupropion HCl 105 mg, and 30/105 mg [FDA]."],
  moa: "Dextromethorphan is an NMDA-receptor antagonist and sigma-1 agonist; bupropion inhibits CYP2D6 to raise dextromethorphan levels and has its own antidepressant action [FDA].",
  pk: ["Swallow whole; doses at least 8 hours apart [FDA]."],
  ind: { adult: ["Major depressive disorder [FDA].", "Agitation in Alzheimer's dementia (not for as-needed use) [FDA]."], paed: ["Not approved in children [FDA]."] },
  adult: [["Depression", "45/105 mg each morning; on day 4 increase to 45/105 mg twice daily [FDA]."], ["Alzheimer's agitation", "30/105 mg daily; day 8 30/105 mg twice daily; day 15 45/105 mg twice daily as tolerated [FDA]."], ["Moderate renal impairment, CYP2D6 poor metabolisers or strong CYP2D6 inhibitors", "Maximum 45/105 mg once daily [FDA]."]],
  paed: { tiers: ["Not approved [FDA]."], transition: "Adults only.", calcNote: "Fixed tablets — no calculator." },
  adj: { renal: "Moderate impairment: maximum one tablet daily [FDA].", other: "Avoid strong CYP2B6 inducers; raises levels of CYP2D6 substrates; serotonin syndrome risk with SSRIs/TCAs [FDA]." },
  tox: { human: "Limited data; features of bupropion (seizures) and dextromethorphan overdose expected [FDA].", animal: NOLD, manage: "Supportive care; manage seizures [UNVERIFIED-KNOWLEDGE]." },
  contra: BUPCI,
  ae: { common: ["Depression (≥ 5%, twice placebo): dizziness, headache, diarrhoea, somnolence, dry mouth, sexual dysfunction, sweating [FDA]."], serious: ["Suicidal thoughts in young people [FDA]", "Dose-related seizures [FDA]", "Raised blood pressure [FDA]", "Mania in bipolar disorder [FDA]", "Psychosis [FDA]", "Angle-closure glaucoma [FDA]", "Serotonin syndrome [FDA]"] },
  monitor: ["Blood pressure before and during [FDA].", "Screen for bipolar disorder [FDA].", "Mood and suicidality [FDA]."],
  local: notBT(),
  calc: [],
  sources: [FDA("AUVELITY (dextromethorphan HBr and bupropion HCl) extended-release tablets — Axsome", "dcefda7c-9a68-278e-e053-2995a90aec79", "2026-08-17"), NEML_SRC],
  dose: { tagline: "Rapid-acting oral antidepressant (and Alzheimer's agitation) — 45/105 mg daily, then twice daily from day 4; seizure and BP risks.",
    boxedTitle: "Suicidal thoughts and behaviours", boxed: SUIBOX,
    adult: [{ ind: "Depression", text: "45/105 mg each morning, then twice daily from day 4." }],
    child: [{ ind: "Children", text: "Not approved." }] }
});

FDB_M("naltrexone-bupropion", {
  inn: "Naltrexone + bupropion (CONTRAVE)", atc: "A08AA", cls: "Centrally acting anti-obesity combination — opioid antagonist + aminoketone", risk: "High",
  linked: ["naltrexone", "bupropion", "dextromethorphan-bupropion", "orlistat", "semaglutide"],
  forms: ["Extended-release tablet naltrexone HCl 8 mg / bupropion HCl 90 mg [FDA]."],
  moa: "Naltrexone (opioid antagonist) and bupropion (weak dopamine/noradrenaline reuptake inhibitor) act on the hypothalamic appetite centre and the mesolimbic reward system [FDA].",
  pk: ["Do not take with a high-fat meal (exposure and seizure risk rise) [FDA]."],
  ind: { adult: ["Weight management with diet and exercise in adults with obesity, or overweight with at least one weight-related condition [FDA]."], paed: ["Under 18 years: not established [FDA]."] },
  adult: [["Titration", "Week 1: 1 tablet morning; week 2: 1 morning + 1 evening; week 3: 2 morning + 1 evening; week 4 on: 2 twice daily (32/360 mg/day) [FDA]."], ["Review", "Stop if < 5% weight loss after 12 weeks at maintenance dose [FDA]."]],
  paed: { tiers: ["Not established [FDA]."], transition: "Adults only.", calcNote: "Fixed titration — no calculator." },
  adj: { other: "Bupropion inhibits CYP2D6 — raises some antidepressants, antipsychotics, metoprolol, type 1C antiarrhythmics; hypertensive reactions with MAOIs [FDA]." },
  tox: { human: "Bupropion overdoses up to 30 g: seizures in about a third; hallucinations and other serious effects [FDA].", animal: NOLD, manage: "Supportive care; manage seizures [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Uncontrolled hypertension [FDA].", "Other bupropion products [FDA].", "Chronic opioid or partial agonist (methadone, buprenorphine) use, or acute opiate withdrawal [FDA]."].concat(BUPCI),
  ae: { common: ["≥ 5%: nausea, constipation, headache, vomiting, dizziness, insomnia, dry mouth, diarrhoea [FDA]."], serious: ["Suicidal thoughts [FDA]", "Neuropsychiatric events [FDA]", "Seizures [FDA]", "Raised blood pressure and heart rate [FDA]", "Vulnerability to opioid overdose (naltrexone blockade) [FDA]"] },
  monitor: ["Blood pressure and heart rate in all patients [FDA].", "Mood and suicidality [FDA].", "Weight at 12 weeks of maintenance [FDA]."],
  local: notBT(),
  calc: [],
  sources: [FDA("CONTRAVE (naltrexone HCl and bupropion HCl) extended-release tablets — Currax", "485ff360-32c8-11df-928b-0002a5d5c51b", "2025-11-10"), NEML_SRC],
  dose: { tagline: "Oral weight-loss combination — titrate over 4 weeks to 2 tablets twice daily; stop if < 5% loss at 12 weeks.",
    boxedTitle: "Suicidal thoughts and behaviours", boxed: "Antidepressants increased suicidal thinking and behaviour in children, adolescents and young adults — monitor for worsening and emergence of suicidal thoughts; CONTRAVE is not approved in children (translated from label).",
    adult: [{ ind: "Weight management", text: "Titrate weekly to 2 tablets twice daily (32/360 mg/day)." }],
    child: [{ ind: "Children", text: "Not established." }] }
});
})();
