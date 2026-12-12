/* Clinical Disease Guide — Drug monograph database, batch FX-85 (12 Dec 2026): roxithromycin, pristinamycin, urapidil, tianeptine, levosimendan.
   No US or UK labels exist. Sources: German Fachinformation (translated, tag EU-SmPC).
   Research copies in _work/research/intl2/. Same rules as js/fdb-a2.js. Uses FDB_M from js/fdb-a2.js (must load after it). */
(function () { // FX-85 scope
const NEML_SRC = ["BT-NEML", "National Essential Medicines List 2025 — Ministry of Health, Bhutan", ""];
const notBT = (alt) => ({ neml: "Not on the Bhutan NEML 2025 [BT-NEML]." + (alt ? " " + alt : ""), strengths: "Not available through the Bhutan formulary.", stg: "Not in Bhutan STG 2024 [BT-STG]." });
const LD = "Animal LD50: Not established in primary source. [NEP]";
const pop = (a, b, w1, w2) => ({ min_age_months: a, max_age_months: b, min_weight_kg: w1, max_weight_kg: w2 });
const ADULT = pop(216, null, null, null);
const EU = (t, url, rev) => ["EU-SmPC", t + " — " + rev, url];
const FI = "Fachinfo-Service (Germany)";
const BD = "BDPM (France), RCP updated 30/11/2026", BU = id => "https://base-donnees-publique.medicaments.gouv.fr/medicament/" + id + "/extrait";

FDB_M("roxithromycin", {
  inn: "Roxithromycin", atc: "J01FA06", cls: "Macrolide antibiotic",
  linked: ["clarithromycin", "azithromycin", "erythromycin"],
  forms: ["Tablets 150 mg (Rulid and generics); paediatric 50 mg dispersible forms exist [EU-SmPC; paediatric form UNVERIFIED-KNOWLEDGE]."],
  moa: "Macrolide — inhibits bacterial protein synthesis (50S) [UNVERIFIED-KNOWLEDGE].",
  pk: ["Renal elimination only ~10% — no renal adjustment; longer half-life in elderly without dose change [EU-SmPC]."],
  ind: { adult: ["Group A strep tonsillitis (when beta-lactams cannot be used); acute sinusitis (beta-lactam impossible); acute bronchitis superinfection; COPD exacerbation; mild community pneumonia without pneumococcal features or atypical pneumonia; mild skin infections (impetigo, erysipelas, erythrasma); non-gonococcal genital infections [EU-SmPC]."], paed: ["150 mg tablet RCP covers adults only [EU-SmPC]."] },
  adult: [["Usual", "150 mg twice daily (300 mg/day), preferably before meals [EU-SmPC]."], ["Tonsillitis", "10 days [EU-SmPC]."]],
  paed: { tiers: ["Not covered by the 150 mg tablet label [EU-SmPC]."], transition: "Adults.", calcNote: "Fixed-dose calculator." },
  adj: { renal: "No adjustment [EU-SmPC].", hepatic: "Severe: not recommended; mild–moderate: caution, LFTs, possibly lower dose [EU-SmPC].", preg: "Preferably avoid (insufficient data); passes into milk [EU-SmPC].", other: "Contraindicated with ergotamine/dihydroergotamine (ergotism), colchicine, cisapride [EU-SmPC]." },
  tox: { human: "Not detailed [NEP].", animal: LD, manage: "Gastric lavage and symptomatic care; no antidote [EU-SmPC]." },
  contra: ["Macrolide allergy; with vasoconstrictor ergots, colchicine or cisapride; breast-feeding an infant on cisapride [EU-SmPC]."],
  ae: { common: ["Nausea, abdominal pain, diarrhoea [UNVERIFIED-KNOWLEDGE]."], serious: ["C. difficile colitis [EU-SmPC]", "Eosinophilia, thrombocytopenia, neutropenia [EU-SmPC]", "QT prolongation [UNVERIFIED-KNOWLEDGE]"] },
  monitor: ["LFTs in hepatic impairment [EU-SmPC]."],
  local: notBT("Azithromycin or erythromycin are the NEML macrolides [UNVERIFIED-KNOWLEDGE]."),
  calc: [
    { drug: "roxithromycin", indication_id: "adult", label: "Respiratory / skin infection — 150 mg twice daily (adult)", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 150, unit: "mg", per: "dose" }, interval_h: 12, caps: { max_single: 150, max_daily: 300, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "tablet", strength: 150, unit: "mg" }], rounding: "Whole tablet", flags: ["Never with ergotamine or colchicine", "Tonsillitis: 10 days"], sources: ["EU-SmPC"] }
  ],
  sources: [EU("Rulid 150 mg, comprimé enrobé (France) — RCP, translated from French", BU("65393957"), BD), NEML_SRC],
  dose: { tagline: "Twice-daily macrolide for respiratory and skin infections — 150 mg BD.",
    cautionTitle: "Ergot and colchicine interactions",
    caution: "Never use with vasoconstrictor ergot alkaloids (dihydroergotamine, ergotamine) — severe vasoconstriction (ergotism) with possible necrosis of the extremities has been reported — or with colchicine or cisapride [EU-SmPC, translated].",
    adult: [{ ind: "Infection", text: "150 mg BD before meals.", calc: ["adult"] }],
    child: [{ ind: "—", text: "Use a paediatric form." }] }
});

FDB_M("pristinamycin", {
  inn: "Pristinamycin", atc: "J01FG01", cls: "Streptogramin (synergistin) antibiotic",
  linked: ["amoxicillin", "clarithromycin"],
  forms: ["Film-coated tablets 250 and 500 mg (Pyostacine) [EU-SmPC]."],
  moa: "Streptogramin A+B synergy on the bacterial ribosome [UNVERIFIED-KNOWLEDGE].",
  pk: ["Little renal elimination [EU-SmPC]."],
  ind: { adult: ["Acute maxillary sinusitis; acute exacerbation of chronic bronchitis; mild–moderate community pneumonia; skin and soft-tissue infections [EU-SmPC]."], paed: ["Same indications [EU-SmPC]."] },
  adult: [["Acute maxillary sinusitis", "1 g twice daily for 4 days [EU-SmPC]."], ["COPD exacerbation", "1 g three times daily for 4 days [EU-SmPC]."], ["Community pneumonia", "1 g three times daily for 7–14 days [EU-SmPC]."], ["Skin / soft tissue", "1 g two to three times daily for 8–14 days [EU-SmPC]."], ["Severe", "Up to 4 g a day [EU-SmPC]."], ["How", "With meals [EU-SmPC]."]],
  paed: { tiers: ["50 mg/kg/day in 2–3 doses; up to 100 mg/kg/day if severe; never above the adult dose [EU-SmPC].", "Young children: tablets can be crushed in milk or jam [EU-SmPC]."], transition: "Adult dose for adults.", calcNote: "Child calculator 25 mg/kg twice daily (50 mg/kg/day)." },
  adj: { renal: "No adjustment [EU-SmPC].", preg: "May be considered if needed; breast-feeding possible in healthy term infants without alternative [EU-SmPC].", other: "Contraindicated with colchicine [EU-SmPC]." },
  tox: { human: "Not detailed [NEP].", animal: LD, manage: "Symptomatic [EU-SmPC]." },
  contra: ["Hypersensitivity to pristinamycin or other synergistins; previous severe rash (AGEP, TEN, SJS, DRESS) or vasculitis with pristinamycin; wheat allergy (not coeliac); with colchicine [EU-SmPC]."],
  ae: { common: ["Gastric heaviness, vomiting (very common), diarrhoea, nausea [EU-SmPC]."], serious: ["Acute haemorrhagic colitis; C. difficile colitis [EU-SmPC]", "AGEP, SJS/TEN, DRESS, vasculitis [EU-SmPC]", "Cytopenias, anaphylaxis, hepatitis [EU-SmPC]"] },
  monitor: ["Not suitable for streptococcal tonsillitis [EU-SmPC].", "Stop at the first severe skin sign [UNVERIFIED-KNOWLEDGE]."],
  local: notBT("Amoxicillin or a NEML macrolide instead [UNVERIFIED-KNOWLEDGE]."),
  calc: [
    { drug: "pristinamycin", indication_id: "adult", label: "Pneumonia / COPD exacerbation — 1 g three times daily (adult; sinusitis 1 g twice)", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 1000, unit: "mg", per: "dose" }, interval_h: 8, caps: { max_single: 1000, max_daily: 4000, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "tablet", strength: 500, unit: "mg" }], rounding: "Whole tablet", flags: ["With meals", "Not for tonsillitis"], sources: ["EU-SmPC"] },
    { drug: "pristinamycin", indication_id: "child", label: "Child — 25 mg/kg twice daily (50 mg/kg/day; severe up to 100)", route: "PO", population: pop(1, 216, null, null),
      basis: "mg_per_kg", dose: { value: 25, unit: "mg", per: "kg" }, interval_h: 12, caps: { max_single: 1000, max_daily: 3000, unit: "mg" }, weight_basis: "actual",
      formulations: [{ form: "tablet", strength: 250, unit: "mg" }, { form: "tablet", strength: 500, unit: "mg" }], rounding: "Nearest half 250 mg tablet (crushed)", flags: ["Never above adult dose"], sources: ["EU-SmPC"] }
  ],
  sources: [EU("Pyostacine 500 mg, comprimé pelliculé (France) — RCP, translated from French", BU("63728481"), BD), NEML_SRC],
  dose: { tagline: "Oral streptogramin used in France for sinusitis, pneumonia and skin infections — 1 g two to three times daily.",
    cautionTitle: "Severe skin reactions",
    caution: "Contraindicated after a previous serious eruption — acute generalised exanthematous pustulosis, toxic epidermal necrolysis, Stevens–Johnson syndrome, DRESS — or vasculitis following pristinamycin; also with wheat allergy and with colchicine [EU-SmPC, translated].",
    adult: [{ ind: "Infection", text: "1 g BD–TDS; 4–14 days by indication.", calc: ["adult"] }],
    child: [{ ind: "Child", text: "50 mg/kg/day in 2–3 doses.", calc: ["child"] }] }
});

FDB_M("urapidil", {
  inn: "Urapidil", atc: "C02CA06", cls: "Alpha-1 blocker with central 5-HT1A action (antihypertensive)",
  linked: ["labetalol", "nicardipine", "prazosin", "doxazosin"],
  forms: ["Prolonged-release capsules 30, 60 mg; injection 25 mg/5 mL and 50 mg/10 mL (Eupressyl, Mediatensyl) [EU-SmPC]."],
  moa: "Peripheral alpha-1 blockade plus central serotonergic action [UNVERIFIED-KNOWLEDGE].",
  pk: ["No first-dose effect or rebound on stopping (oral) [EU-SmPC]."],
  ind: { adult: ["Oral: hypertension [EU-SmPC].", "IV: hypertensive emergency (malignant hypertension, encephalopathy, aortic dissection, LV failure with pulmonary oedema); controlled hypotension and perioperative hypertension [EU-SmPC]."], paed: ["Do not use (no data) [EU-SmPC]."] },
  adult: [["Oral", "120 mg a day in 2 doses (60 mg can suffice); max 180 mg a day; with breakfast and evening meal [EU-SmPC]."], ["Elderly (oral)", "60 mg a day in 2 doses, up to 120 mg [EU-SmPC]."], ["IV emergency", "25 mg bolus over 20 s; repeat 25 mg after 5 min if needed, then 50 mg; or infusion 120 mg/h; maintenance 9–60 mg/h [EU-SmPC]."], ["Target", "BP fall ≤ 25% in the first hour [EU-SmPC]."]],
  paed: { tiers: ["Not used [EU-SmPC]."], transition: "Adults.", calcNote: "Oral fixed-dose calculator; IV dosing in text." },
  adj: { renal: "Moderate–severe: consider lower long-term dose [EU-SmPC].", hepatic: "Severe: lower dose [EU-SmPC].", preg: "Not recommended; avoid breast-feeding [EU-SmPC].", other: "Avoid with urological alpha-blockers; caution with baclofen, PDE-5 inhibitors, nitrates, tricyclics, neuroleptics [EU-SmPC]." },
  tox: { human: "Dizziness, orthostatic hypotension, collapse, fatigue [EU-SmPC].", animal: LD, manage: "Lie flat; fluids, catecholamines if needed [EU-SmPC]." },
  contra: ["Hypersensitivity [EU-SmPC]."],
  ae: { common: ["Nausea, dizziness, headache [EU-SmPC]."], serious: ["Palpitations, tachycardia; orthostatic hypotension [EU-SmPC]", "Angioedema; thrombocytopenia (very rare) [EU-SmPC]"] },
  monitor: ["Mechanical heart failure (aortic/mitral stenosis, PE, pericardial disease) — close monitoring [EU-SmPC].", "Hypovolaemia: start low [EU-SmPC]."],
  local: notBT("Labetalol or nifedipine/amlodipine for hypertension [UNVERIFIED-KNOWLEDGE]."),
  calc: [
    { drug: "urapidil", indication_id: "po", label: "Hypertension — 60 mg PR twice daily (adult; 30–90 mg twice daily)", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 60, unit: "mg", per: "dose" }, interval_h: 12, caps: { max_single: 90, max_daily: 180, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "PR capsule", strength: 30, unit: "mg" }, { form: "PR capsule", strength: 60, unit: "mg" }], rounding: "Whole capsule", flags: ["Elderly: start 30 mg twice daily"], sources: ["EU-SmPC"] }
  ],
  sources: [EU("Eupressyl LP 30 mg, gélule (France) — RCP, translated from French", BU("68140336"), BD), EU("Eupressyl 25 mg, solution injectable IV (France) — RCP, translated", BU("64008230"), BD), NEML_SRC],
  dose: { tagline: "Alpha-blocker used IV for hypertensive emergencies and orally for hypertension — 25 mg IV bolus; 60–180 mg/day PO.",
    cautionTitle: "Do not drop BP too fast",
    caution: "In hypertensive emergency adjust the dose so that blood pressure falls no more than 25% from baseline within the first hour of injectable treatment; too abrupt a fall can cause myocardial, cerebral or renal ischaemia [EU-SmPC, translated].",
    adult: [{ ind: "Hypertension (PO)", text: "60 mg BD (max 180 mg/day).", calc: ["po"] }, { ind: "Emergency (IV)", text: "25 mg over 20 s, repeat at 5 min, then 50 mg; maintenance 9–60 mg/h." }],
    child: [{ ind: "—", text: "Not used." }] }
});

FDB_M("tianeptine", {
  inn: "Tianeptine (sodium)", atc: "N06AX14", cls: "Atypical antidepressant",
  linked: ["amitriptyline", "fluoxetine", "sertraline"],
  forms: ["Coated tablets 12.5 mg (Stablon and generics) [EU-SmPC]."],
  moa: "Atypical antidepressant; mu-opioid agonist activity [UNVERIFIED-KNOWLEDGE].",
  pk: ["Reduced dose in severe renal impairment, frail elderly and severe cirrhosis [EU-SmPC]."],
  ind: { adult: ["Major depressive episodes [EU-SmPC]."], paed: ["Contraindicated under 15; not established under 18 [EU-SmPC]."] },
  adult: [["Usual", "12.5 mg three times daily at the start of main meals [EU-SmPC]."], ["Frail elderly < 55 kg, CrCl < 19 mL/min, Child–Pugh C cirrhosis", "Max 2 tablets (25 mg) a day [EU-SmPC]."], ["Stopping", "Taper over 7–14 days [EU-SmPC]."]],
  paed: { tiers: ["Under 15: contraindicated [EU-SmPC]."], transition: "Adults.", calcNote: "Fixed-dose calculator." },
  adj: { renal: "CrCl < 19 mL/min: max 25 mg/day [EU-SmPC].", hepatic: "Severe cirrhosis: max 25 mg/day; chronic alcohol use without severe cirrhosis — no change [EU-SmPC].", preg: "Preferably avoid at any stage [EU-SmPC]." },
  tox: { human: "Reduced alertness to coma, especially in mixed overdoses (up to 2250 mg reported) [EU-SmPC].", animal: LD, manage: "Symptomatic; no antidote [EU-SmPC]." },
  contra: ["Hypersensitivity; under 15 years [EU-SmPC]."],
  ae: { common: ["Nausea, constipation, abdominal pain, drowsiness, headache, dry mouth, dizziness, insomnia, nightmares, anorexia [EU-SmPC]."], serious: ["Abuse and dependence, especially under 50 with prior drug or alcohol dependence [EU-SmPC]", "Suicidal ideation [EU-SmPC]", "Hyponatraemia; confusion, hallucinations [EU-SmPC]"] },
  monitor: ["Suicidality early in treatment and at dose changes, especially under 25 [EU-SmPC].", "Signs of misuse or dose escalation [EU-SmPC]."],
  local: notBT("Fluoxetine or amitriptyline from the NEML [UNVERIFIED-KNOWLEDGE]."),
  calc: [
    { drug: "tianeptine", indication_id: "adult", label: "Depression — 12.5 mg three times daily with meals (adult)", route: "PO", population: pop(216, null, null, null),
      basis: "fixed", dose: { value: 12.5, unit: "mg", per: "dose" }, interval_h: 8, caps: { max_single: 12.5, max_daily: 37.5, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "tablet", strength: 12.5, unit: "mg" }], rounding: "Whole tablet", renal_note: "CrCl < 19 mL/min: max 25 mg/day.", flags: ["Abuse/dependence risk", "Taper over 7–14 days"], sources: ["EU-SmPC"] }
  ],
  sources: [EU("Stablon 12,5 mg, comprimé enrobé (France) — RCP, translated from French", BU("65411280"), BD), NEML_SRC],
  dose: { tagline: "Atypical antidepressant with known abuse potential — 12.5 mg three times daily.",
    cautionTitle: "Abuse and suicidality",
    caution: "Abuse and dependence have been reported, particularly in people under 50 with a history of drug or alcohol dependence. Depression carries a risk of suicidal thoughts that persists until significant remission; monitor closely, especially at the start and at dose changes [EU-SmPC, translated].",
    adult: [{ ind: "Depression", text: "12.5 mg TDS with meals.", calc: ["adult"] }],
    child: [{ ind: "< 15 y", text: "Contraindicated." }] }
});

FDB_M("levosimendan", {
  inn: "Levosimendan", atc: "C01CX08", cls: "Calcium sensitiser inotrope",
  linked: ["dobutamine", "milrinone"],
  forms: ["Concentrate 2.5 mg/mL for infusion (Simdax and generics) [EU-SmPC]."],
  moa: "Calcium sensitiser and K-ATP opener (inotrope and vasodilator) [UNVERIFIED-KNOWLEDGE].",
  pk: ["Active metabolites OR-1896/OR-1855 — effects last ≥ 24 h and up to 9 days after a 24-h infusion [EU-SmPC]."],
  ind: { adult: ["Short-term treatment of severe acutely decompensated chronic heart failure not responding to conventional treatment when inotropes are appropriate [EU-SmPC]."], paed: ["Adults only [EU-SmPC]."] },
  adult: [["Loading", "6–12 micrograms/kg over 10 min (6 micrograms/kg if on IV vasodilators or inotropes) [EU-SmPC]."], ["Infusion", "0.1 microgram/kg/min for 24 h; reduce to 0.05 or stop if hypotension/tachycardia; may increase to 0.2 [EU-SmPC]."], ["Setting", "Hospital only, with monitoring [EU-SmPC]."]],
  paed: { tiers: ["Not indicated [EU-SmPC]."], transition: "Adults.", calcNote: "Infusion rates are per kg per minute — no calculator block; use the protocol text." },
  adj: { renal: "CrCl < 30 mL/min contraindicated; mild–moderate caution [EU-SmPC].", hepatic: "Severe impairment contraindicated [EU-SmPC].", preg: "Only if benefit outweighs risk; metabolites in breast milk [EU-SmPC]." },
  tox: { human: "Hypotension, tachycardia [EU-SmPC].", animal: LD, manage: "Vasopressors (dopamine, adrenaline used in trials) [EU-SmPC]." },
  contra: ["Hypersensitivity; severe hypotension or tachycardia; significant mechanical obstruction to filling or ejection; severe renal (CrCl < 30) or hepatic impairment; history of torsades de pointes [EU-SmPC]."],
  ae: { common: ["Headache, hypotension [EU-SmPC]."], serious: ["Ventricular tachycardia, atrial fibrillation, ventricular ectopics [EU-SmPC]"] },
  monitor: ["ECG, BP, heart rate, urine output during and for ≥ 3 days after (≥ 5 days in renal or hepatic impairment) [EU-SmPC].", "Correct hypokalaemia and hypovolaemia first [UNVERIFIED-KNOWLEDGE]."],
  local: notBT("Dobutamine is the usual inotrope [UNVERIFIED-KNOWLEDGE]."),
  calc: [],
  sources: [EU("Levosimendan Altan 2,5 mg/mL (France) — RCP, translated from French", BU("63232460"), BD), NEML_SRC],
  dose: { tagline: "24-hour inotrope infusion for severe decompensated heart failure — load 6–12 mcg/kg, then 0.1 mcg/kg/min.",
    cautionTitle: "Hypotension and arrhythmia",
    caution: "An initial haemodynamic effect may be a fall in systolic and diastolic blood pressure, so use with caution in patients with low baseline blood pressure. ECG, blood pressure, heart rate and urine output must be monitored during treatment and for at least 3 days after the infusion [EU-SmPC, translated].",
    adult: [{ ind: "Acute heart failure", text: "Load 6–12 mcg/kg over 10 min → 0.1 mcg/kg/min (0.05–0.2) for 24 h." }],
    child: [{ ind: "—", text: "Adults only." }] }
});

})();
(function(){ const B = {};
  Object.entries(B).forEach(([id,b]) => { if (window.FDB && window.FDB[id] && !((window.FDB[id].brands||{}).IN||[]).length) window.FDB[id].brands = b; }); })();
