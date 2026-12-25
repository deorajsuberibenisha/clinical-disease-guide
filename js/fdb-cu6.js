/* Clinical Disease Guide — Drug monograph database, batch CU-6 (9 Dec 2026): respiratory, anthelmintic and carbapenem.
   Sources: FDA labels (DailyMed set IDs below). Same rules as js/fdb-a2.js. Uses FDB_M from js/fdb-a2.js (must load after it). */
(function () { // CU-6 scope
const NEML_SRC = ["BT-NEML", "National Essential Medicines List 2025 — Ministry of Health, Bhutan", ""];
const CU_DM = id => "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=" + id;
const notBT = (alt) => ({ neml: "Not on the Bhutan NEML 2025 [BT-NEML]." + (alt ? " " + alt : ""), strengths: "Not available through the Bhutan formulary.", stg: "Not in Bhutan STG 2024 [BT-STG]." });
const LD = "Animal LD50: Not established in primary source. [NEP]";
const ADULT = { min_age_months: 216, max_age_months: null, min_weight_kg: null, max_weight_kg: null };
const pop = (a, b, w1, w2) => ({ min_age_months: a, max_age_months: b, min_weight_kg: w1, max_weight_kg: w2 });

FDB_M("theophylline", {
  inn: "Theophylline", atc: "R03DA04", cls: "Methylxanthine bronchodilator",
  linked: ["aminophylline", "salbutamol"],
  forms: ["Extended-release tablets 300, 450 mg, functionally scored [FDA]."],
  moa: "Phosphodiesterase inhibition and adenosine receptor antagonism — relaxes bronchial smooth muscle [FDA].",
  pk: ["Narrow therapeutic range (peak 10–20 mcg/mL); clearance varies widely; CYP1A2 — many interactions; dose on ideal body weight [FDA]."],
  ind: { adult: ["Long-term treatment of chronic asthma and other chronic lung disease (emphysema, chronic bronchitis) — not for acute symptoms [FDA]."], paed: ["Children 6–15 years per label titration [FDA]."] },
  adult: [["Adults 16–60 and children over 45 kg", "Start 300 mg/day in two doses (every 12 h); after 3 days, if tolerated, 400 mg/day; after 3 more days 600 mg/day — guided by serum levels [FDA]."], ["Elderly over 60, reduced clearance or no level monitoring", "Do not exceed 400 mg/day [FDA]."]],
  paed: { tiers: ["Children under 45 kg (6–15 y): 12–14 mg/kg/day (max 300 mg/day) every 12 h; after 3 days 16 mg/kg/day (max 400); then 20 mg/kg/day (max 600) [FDA].", "With risk factors or no monitoring: max 16 mg/kg/day up to 400 mg/day [FDA]."], transition: "Over 45 kg: adult schedule.", calcNote: "Starting dose; titrate by levels every 3 days." },
  adj: { hepatic: "Clearance falls in liver disease, heart failure, fever, hypothyroidism and the elderly — lower doses and monitor levels [FDA].", other: "Levels rise with ciprofloxacin, erythromycin/clarithromycin, cimetidine, fluvoxamine, allopurinol; fall with smoking, rifampicin, carbamazepine, phenytoin [FDA]." },
  tox: { human: "Over 20 mcg/mL: nausea, vomiting, tachycardia; over 30 mcg/mL: seizures and life-threatening arrhythmias, which may occur without earlier symptoms [FDA].", animal: LD, manage: "Stop the drug; repeated activated charcoal; treat seizures; extracorporeal removal in severe cases [FDA]." },
  contra: ["Hypersensitivity to theophylline [FDA]."],
  ae: { common: ["Nausea, vomiting, headache, insomnia, irritability, tremor, diuresis [FDA]."], serious: ["Seizures and cardiac arrhythmias at toxic levels [FDA]"] },
  monitor: ["Serum theophylline at start, after dose changes and yearly (6-monthly in growing children); interacting drugs [FDA]."],
  local: notBT("A theophylline + etofylline combination appears on the NEML deletion list [BT-NEML]."),
  calc: [
    { drug: "theophylline", indication_id: "adult", label: "Chronic asthma/COPD — adult starting dose", route: "PO", population: pop(192, null, null, null),
      basis: "fixed", dose: { value: 300, unit: "mg", per: "day" }, interval_h: 12, divided_doses: 2, caps: { max_daily: 300, unit: "mg" }, weight_basis: "Ideal body weight",
      formulations: [{ form: "ER tab", strength: 300, unit: "mg/tab" }], rounding: "Half tablets (functionally scored)", flags: ["Then 400 mg/day after 3 days, 600 mg/day after 3 more — by levels", "Over 60 or risk factors: max 400 mg/day"], sources: ["FDA"] },
    { drug: "theophylline", indication_id: "child", label: "Child 6–15 years under 45 kg — starting dose", route: "PO", population: pop(72, 192, null, 45),
      basis: "mg_per_kg", dose: { value: 12, value_max: 14, unit: "mg", per: "day" }, interval_h: 12, divided_doses: 2, caps: { max_daily: 300, unit: "mg" }, weight_basis: "Ideal body weight",
      formulations: [{ form: "ER tab", strength: 300, unit: "mg/tab" }], rounding: "Nearest practical ER dose", flags: ["Use ideal body weight", "Titrate to 16 then 20 mg/kg/day every 3 days by levels"], sources: ["FDA"] }
  ],
  sources: [["Harriet Lane", "The Harriet Lane Handbook, 23rd ed. (Johns Hopkins Hospital; Elsevier 2023) — Chapter 30 Formulary and Chapter 31 Drugs in Kidney Failure; children's doses checked Dec 2026", ""], ["FDA", "Theophylline extended-release tablets — Harman Finochem, label effective 2024-04-27", CU_DM("098db8bb-fa9a-4577-b7d9-86caaefc168a")], NEML_SRC],
  dose: { tagline: "Narrow-range bronchodilator — titrate slowly and check levels; many interactions.", adult: [{ ind: "Chronic asthma/COPD", text: "300 → 400 → 600 mg/day in two doses.", calc: ["adult"] }], child: [{ ind: "6–15 y, < 45 kg", text: "12–14 mg/kg/day, titrated.", calc: ["child"] }] }
});

FDB_M("levalbuterol", {
  inn: "Levosalbutamol (levalbuterol)", atc: "R03AC02", cls: "Short-acting beta-2 agonist (R-enantiomer of salbutamol)",
  linked: ["salbutamol", "ipratropium"],
  forms: ["Inhaler 45 mcg per actuation [FDA]; nebuliser solution [UNVERIFIED-KNOWLEDGE]."],
  moa: "Beta-2 agonist — relaxes bronchial smooth muscle [FDA].",
  pk: ["Onset within minutes [UNVERIFIED-KNOWLEDGE]."],
  ind: { adult: ["Treatment or prevention of bronchospasm in reversible obstructive airway disease, from 4 years [FDA]."], paed: ["From 4 years (inhaler) [FDA]."] },
  adult: [["Bronchospasm", "2 puffs (90 mcg) every 4–6 hours; 1 puff every 4 hours may be enough [FDA]."]],
  paed: { tiers: ["4 years and older: as adults [FDA].", "Nebuliser: 4 years and under (limited data) start 0.31 mg every 4–6 h as needed, up to 1.25 mg; 5–11 years start 0.31 mg every 8 h, up to 0.63 mg (Harriet Lane)"], transition: "—", calcNote: "Puffs." },
  adj: { other: "Needing more than usual is a sign of worsening asthma — review controller treatment [FDA]. Caution in heart disease, seizures, hyperthyroidism, diabetes [FDA]." },
  tox: { human: "Tachycardia, tremor, hypokalaemia, chest pain, seizures [FDA].", animal: LD, manage: "Stop; consider a cardioselective beta-blocker with care [FDA]." },
  contra: ["Hypersensitivity to levalbuterol or racemic salbutamol [FDA]."],
  ae: { common: ["Tremor, nervousness, headache, tachycardia, pharyngitis [FDA]."], serious: ["Paradoxical bronchospasm [FDA]", "Hypokalaemia; arrhythmia; hypersensitivity [FDA]"] },
  monitor: ["Frequency of use as a marker of control [FDA]."],
  local: notBT("Salbutamol (racemic) is on the NEML [BT-NEML]."),
  calc: [
    { drug: "levalbuterol", indication_id: "hfa", label: "Bronchospasm — inhaler, 4 years and older", route: "INH", population: pop(48, null, null, null),
      basis: "fixed", dose: { value: 90, unit: "mcg", per: "dose" }, interval_h: 4, caps: { max_single: 90, max_daily: 540, unit: "mcg" }, weight_basis: "NEP",
      formulations: [{ form: "puff", strength: 45, unit: "mcg/puff" }], rounding: "Whole puffs", flags: ["Every 4–6 h; 1 puff may be enough", "Shake; prime with 4 sprays if unused > 3 days"], sources: ["FDA"] }
  ],
  sources: [["Harriet Lane", "The Harriet Lane Handbook, 23rd ed. (Johns Hopkins Hospital; Elsevier 2023) — Chapter 30 Formulary and Chapter 31 Drugs in Kidney Failure; children's doses checked Dec 2026", ""], ["FDA", "XOPENEX HFA (levalbuterol tartrate) inhalation aerosol — Lupin, label effective 2025-06-02", CU_DM("70a35706-d7a8-4a48-98c6-1cab1c42fe8d")], NEML_SRC],
  dose: { tagline: "Reliever inhaler (R-salbutamol): 2 puffs every 4–6 h.", adult: [{ ind: "Bronchospasm", text: "2 puffs (90 mcg) every 4–6 h.", calc: ["hfa"] }], child: [{ ind: "≥ 4 y", text: "As adults.", calc: ["hfa"] }, { ind: "Nebuliser, under 12 years (Harriet Lane)", text: "Start 0.31 mg (4 y and under every 4–6 h, up to 1.25 mg; 5–11 y every 8 h, up to 0.63 mg) (Harriet Lane)." }] }
});

FDB_M("dextromethorphan", {
  inn: "Dextromethorphan", atc: "R05DA09", cls: "Antitussive (NMDA antagonist, sigma agonist)",
  linked: ["chlorphenamine", "guaifenesin"],
  forms: ["Caplets 15 mg; syrups (strengths vary by product) [FDA]."],
  moa: "Acts on the cough centre in the medulla [UNVERIFIED-KNOWLEDGE].",
  pk: ["CYP2D6 metabolism [UNVERIFIED-KNOWLEDGE]."],
  ind: { adult: ["Temporary relief of cough from minor throat and bronchial irritation (cold) [FDA]."], paed: ["This product: not under 12 years [FDA]."] },
  adult: [["Cough (12 years and older)", "30 mg (2 × 15 mg caplets) every 6–8 hours as needed; max 120 mg (8 caplets) in 24 hours [FDA]."]],
  paed: { tiers: ["Under 12 years: do not use this product [FDA]."], transition: "From 12 years: adult dose.", calcNote: "Fixed dose." },
  adj: { other: "Not with an MAOI or within 2 weeks of stopping one [FDA]. Ask a doctor for chronic cough (smoking, asthma, COPD) or cough with much phlegm [FDA]. Stop and see a doctor if cough lasts over 7 days or comes with fever, rash or headache [FDA]." },
  tox: { human: "Agitation, ataxia, nystagmus, hallucinations, serotonin toxicity; misuse at high doses [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "Supportive; naloxone may help in some children [UNVERIFIED-KNOWLEDGE]." },
  contra: ["MAOI now or within 2 weeks [FDA]."],
  ae: { common: ["Drowsiness, dizziness, nausea [UNVERIFIED-KNOWLEDGE]."], serious: ["Serotonin syndrome with SSRIs/MAOIs [UNVERIFIED-KNOWLEDGE]"] },
  monitor: ["Cough duration [FDA]."],
  local: notBT(),
  calc: [
    { drug: "dextromethorphan", indication_id: "cough", label: "Cough — 12 years and older", route: "PO", population: pop(144, null, null, null),
      basis: "fixed", dose: { value: 30, unit: "mg", per: "dose" }, interval_h: 6, caps: { max_single: 30, max_daily: 120, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "caplet", strength: 15, unit: "mg/caplet" }], rounding: "Whole caplets", flags: ["Every 6–8 h as needed; max 120 mg/24 h", "Not with MAOIs"], sources: ["FDA"] }
  ],
  sources: [["FDA", "Delsym Cough (dextromethorphan HBr 15 mg caplets) — OTC Drug Facts, Reckitt Benckiser, effective 2026-05-27", CU_DM("a43d59f9-3a6c-4a7c-b98d-b86d6035f716")], NEML_SRC],
  dose: { tagline: "OTC cough suppressant — not under 12 (this product); never with MAOIs.", adult: [{ ind: "Dry cough", text: "30 mg every 6–8 h (max 120 mg/day).", calc: ["cough"] }], child: [{ ind: "Under 12", text: "Do not use this product." }] }
});

FDB_M("praziquantel", {
  inn: "Praziquantel", atc: "P02BA01", cls: "Anthelmintic (pyrazinoisoquinoline)",
  linked: ["albendazole"],
  forms: ["Tablets 600 mg, triple-scored into 4 × 150 mg segments [FDA]."],
  moa: "Increases worm cell-membrane calcium permeability, causing paralysis and tegument damage [FDA].",
  pk: ["Large first-pass effect; CYP3A — strong inducers (rifampicin) make it ineffective [FDA]."],
  ind: { adult: ["Schistosomiasis (all species); clonorchiasis and opisthorchiasis (liver flukes) [FDA]."], paed: ["From 1 year [FDA]."] },
  adult: [["Schistosomiasis", "20 mg/kg three times in one day, doses 4–6 hours apart [FDA]."], ["Clonorchiasis/opisthorchiasis", "25 mg/kg three times in one day, doses 4–6 hours apart [FDA]."], ["Taking", "With water during meals; swallow without chewing (bitter) [FDA]."]],
  paed: { tiers: ["From 1 year: same mg/kg; under 6 years tablets may be crushed into semi-solid food [FDA]."], transition: "—", calcNote: "mg/kg per dose; 150 mg segments." },
  adj: { other: "Stop rifampicin 4 weeks before; restart 1 day after [FDA]. Avoid driving on the treatment day and the next day [FDA]. Neurocysticercosis may flare (seizures) — treat in hospital [FDA]." },
  tox: { human: "No specific data [FDA].", animal: LD, manage: "Fast-acting laxative; supportive [FDA]." },
  contra: ["Hypersensitivity [FDA].", "Ocular cysticercosis [FDA].", "With strong CYP3A inducers such as rifampicin [FDA]."],
  ae: { common: ["Abdominal pain, headache, dizziness, malaise, nausea, fever, urticaria [FDA]."], serious: ["CNS reactions in cysticercosis (seizures, raised intracranial pressure) [FDA]", "Arrhythmias [FDA]"] },
  monitor: ["Patients with cysticercosis in hospital [FDA]."],
  local: notBT("Albendazole is the NEML anthelmintic [BT-NEML]."),
  calc: [
    { drug: "praziquantel", indication_id: "schisto", label: "Schistosomiasis — 20 mg/kg × 3 in one day", route: "PO", population: pop(12, null, null, null),
      basis: "mg_per_kg", dose: { value: 60, unit: "mg", per: "day" }, interval_h: 4, divided_doses: 3, weight_basis: "Actual body weight",
      formulations: [{ form: "tab", strength: 600, unit: "mg/tab (4 × 150 mg segments)", whole: true }], rounding: "Nearest 150 mg segment", flags: ["3 doses 4–6 h apart, one day only", "With meals; do not chew"], sources: ["FDA"] },
    { drug: "praziquantel", indication_id: "fluke", label: "Liver flukes — 25 mg/kg × 3 in one day", route: "PO", population: pop(12, null, null, null),
      basis: "mg_per_kg", dose: { value: 75, unit: "mg", per: "day" }, interval_h: 4, divided_doses: 3, weight_basis: "Actual body weight",
      formulations: [{ form: "tab", strength: 600, unit: "mg/tab (4 × 150 mg segments)", whole: true }], rounding: "Nearest 150 mg segment", flags: ["3 doses 4–6 h apart, one day only"], sources: ["FDA"] }
  ],
  sources: [["FDA", "Praziquantel tablets 600 mg — Par Health, label effective 2026-08-12", CU_DM("16f2b9c4-a260-4a31-bd52-e5945913246c")], NEML_SRC],
  dose: { tagline: "One-day treatment for schistosomes and liver flukes; no rifampicin.", adult: [{ ind: "Schistosomiasis", text: "20 mg/kg × 3 doses in 1 day.", calc: ["schisto"] }, { ind: "Liver flukes", text: "25 mg/kg × 3 doses in 1 day.", calc: ["fluke"] }], child: [{ ind: "≥ 1 y", text: "Same mg/kg.", calc: ["schisto", "fluke"] }] }
});

FDB_M("pyrantel", {
  inn: "Pyrantel", atc: "P02CC01", cls: "Anthelmintic (tetrahydropyrimidine)",
  linked: ["albendazole", "mebendazole"],
  forms: ["Tablets 62.5 mg pyrantel base (as pamoate 180 mg) [FDA]."],
  moa: "Depolarising neuromuscular block — paralyses worms [UNVERIFIED-KNOWLEDGE].",
  pk: ["Poorly absorbed [UNVERIFIED-KNOWLEDGE]."],
  ind: { adult: ["Pinworm (OTC) [FDA]."], paed: ["From 2 years and 25 lb (11.3 kg) [FDA]."] },
  adult: [["Pinworm", "Single dose of 11 mg/kg pyrantel base (5 mg per lb), max 1 g; treat the whole household [FDA]."]],
  paed: { tiers: ["Under 2 years or under 25 lb: only if a doctor directs [FDA].", "Label weight table (tablets of 62.5 mg): 25–37 lb 125 mg; 38–62 lb 250 mg; 63–87 lb 375 mg; 88–112 lb 500 mg; 113–137 lb 625 mg; 138–162 lb 750 mg; 163–187 lb 875 mg; 188 lb or more 1 g [FDA].", "2 years and over: 11 mg/kg once (pyrantel base); pinworm — repeat after 2 weeks; hookworm — once daily for 3 days (Harriet Lane)"], transition: "—", calcNote: "Label weight table." },
  adj: { other: "One dose only — do not repeat unless a doctor advises [FDA]. Ask a doctor first in liver disease or pregnancy [UNVERIFIED-KNOWLEDGE]." },
  tox: { human: "GI upset [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "Supportive." },
  contra: ["Hypersensitivity [UNVERIFIED-KNOWLEDGE]."],
  ae: { common: ["Nausea, vomiting, abdominal cramps, diarrhoea, headache, dizziness [UNVERIFIED-KNOWLEDGE]."], serious: ["Raised liver enzymes (rare) [UNVERIFIED-KNOWLEDGE]"] },
  monitor: ["None routinely."],
  local: notBT("Albendazole is the NEML anthelmintic [BT-NEML]."),
  calc: [
    { drug: "pyrantel", indication_id: "pinworm", label: "Pinworm — single dose (label weight table)", route: "PO", population: pop(24, null, 11.34, null),
      basis: "band", bands: [{ min_weight_kg: 11.34, max_weight_kg: 17.24, text: "125 mg once (2 tablets of 62.5 mg)", daily: 125 }, { min_weight_kg: 17.24, max_weight_kg: 28.58, text: "250 mg once (4 tablets)", daily: 250 }, { min_weight_kg: 28.58, max_weight_kg: 39.92, text: "375 mg once (6 tablets)", daily: 375 }, { min_weight_kg: 39.92, max_weight_kg: 51.26, text: "500 mg once (8 tablets)", daily: 500 }, { min_weight_kg: 51.26, max_weight_kg: 62.6, text: "625 mg once (10 tablets)", daily: 625 }, { min_weight_kg: 62.6, max_weight_kg: 73.94, text: "750 mg once (12 tablets)", daily: 750 }, { min_weight_kg: 73.94, max_weight_kg: 85.28, text: "875 mg once (14 tablets)", daily: 875 }, { min_weight_kg: 85.28, max_weight_kg: null, text: "1,000 mg once (16 tablets)", daily: 1000 }],
      weight_basis: "Actual body weight", rounding: "Label table", flags: ["One dose only; treat the household", "Under 2 years or 11.3 kg: doctor's advice only"], sources: ["FDA"] }
  ],
  sources: [["Harriet Lane", "The Harriet Lane Handbook, 23rd ed. (Johns Hopkins Hospital; Elsevier 2023) — Chapter 30 Formulary and Chapter 31 Drugs in Kidney Failure; children's doses checked Dec 2026", ""], ["FDA", "Pyrantel pamoate tablets (OTC pinworm treatment) — YYBA Corp, effective 2026-12-03", CU_DM("5dbc74dd-8f25-2c7f-e063-6294a90afcc6")], NEML_SRC],
  dose: { tagline: "Single-dose pinworm treatment — 11 mg/kg base, max 1 g; treat everyone at home.", adult: [{ ind: "Pinworm", text: "11 mg/kg once (max 1 g).", calc: ["pinworm"] }], child: [{ ind: "≥ 2 y and ≥ 11.3 kg", text: "Label weight table.", calc: ["pinworm"] }, { ind: "By weight (Harriet Lane)", text: "11 mg/kg once; repeat in 2 weeks for pinworm (Harriet Lane)." }] }
});

FDB_M("imipenem-cilastatin", {
  inn: "Imipenem + cilastatin", atc: "J01DH51", cls: "Carbapenem with renal dehydropeptidase inhibitor",
  linked: ["meropenem", "ertapenem"],
  forms: ["Powder for IV infusion 250/250 mg, 500/500 mg [FDA]."],
  moa: "Imipenem binds penicillin-binding proteins; cilastatin stops its breakdown in the kidney [FDA].",
  pk: ["Renal excretion — dose by CrCl; doses are mg of imipenem [FDA]."],
  ind: { adult: ["Lower respiratory, urinary, intra-abdominal, gynaecological, bone/joint, skin infections, septicaemia and endocarditis caused by susceptible bacteria [FDA]."], paed: ["Non-CNS infections from birth (≥ 1,500 g) [FDA]."] },
  adult: [["Susceptible organisms (CrCl ≥ 90)", "500 mg every 6 h or 1 g every 8 h [FDA]."], ["Intermediate susceptibility", "1 g every 6 h; max 4 g/day [FDA]."], ["Infusion", "≤ 500 mg over 20–30 min; > 500 mg over 40–60 min [FDA]."]],
  paed: { tiers: ["≥ 3 months: 15–25 mg/kg every 6 h [FDA].", "4 weeks–3 months (≥ 1,500 g): 25 mg/kg every 6 h; 1–4 weeks: every 8 h; under 1 week: every 12 h [FDA].", "Not for CNS infections (seizures); not for children under 30 kg with kidney impairment [FDA].", "Max 4 g/day [FDA]."], transition: "Adult doses at adult size.", calcNote: "mg imipenem per kg." },
  adj: { renal: "500 mg q6h regimen → CrCl 60–89: 400 mg q6h; 30–59: 300 mg q6h; 15–29: 200 mg q6h. 1 g q6h regimen → 750 mg q8h; 500 mg q6h; 500 mg q12h. CrCl < 15: only if haemodialysis starts within 48 h [FDA].", other: "Seizures, especially with CNS disease or kidney impairment [FDA]. Lowers valproate levels — avoid together [FDA]." },
  tox: { human: "Seizures [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "Supportive; haemodialysis removes it [FDA]." },
  contra: ["Hypersensitivity to any component [FDA]."],
  ae: { common: ["Nausea, diarrhoea, vomiting, rash, phlebitis, fever [FDA]."], serious: ["Seizures and other CNS effects [FDA]", "Anaphylaxis (cross-reactivity with penicillins) [FDA]", "C. difficile diarrhoea [FDA]"] },
  monitor: ["Kidney function; seizures [FDA]."],
  local: notBT(),
  calc: [
    { drug: "imipenem-cilastatin", indication_id: "adult", label: "Adult — susceptible organisms, 500 mg q6h", route: "IV", population: pop(216, null, 30, null),
      basis: "fixed", dose: { value: 500, unit: "mg", per: "dose" }, interval_h: 6, caps: { max_single: 500, max_daily: 2000, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "vial", strength: 500, unit: "mg/vial" }], rounding: "Vial fraction",
      renal: [{ crcl_min: 60, crcl_max: 89.999, action: "reduce_dose", set_value: 400, interval_h: 6, note: "CrCl 60–89: 400 mg every 6 h" }, { crcl_min: 30, crcl_max: 59.999, action: "reduce_dose", set_value: 300, interval_h: 6, note: "CrCl 30–59: 300 mg every 6 h" }, { crcl_min: 15, crcl_max: 29.999, action: "reduce_dose", set_value: 200, interval_h: 6, note: "CrCl 15–29: 200 mg every 6 h" }, { crcl_min: 0, crcl_max: 14.999, action: "avoid", note: "CrCl under 15: not unless haemodialysis starts within 48 h" }],
      flags: ["Or 1 g every 8 h (renal: 500 mg q6h / q8h / q12h)", "Infuse over 20–30 min"], sources: ["FDA"] },
    { drug: "imipenem-cilastatin", indication_id: "adult_int", label: "Adult — intermediate susceptibility, 1 g q6h", route: "IV", population: pop(216, null, 30, null),
      basis: "fixed", dose: { value: 1000, unit: "mg", per: "dose" }, interval_h: 6, caps: { max_single: 1000, max_daily: 4000, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "vial", strength: 500, unit: "mg/vial" }], rounding: "Whole vials",
      renal: [{ crcl_min: 60, crcl_max: 89.999, action: "reduce_dose", set_value: 750, interval_h: 8, note: "CrCl 60–89: 750 mg every 8 h" }, { crcl_min: 30, crcl_max: 59.999, action: "reduce_dose", set_value: 500, interval_h: 6, note: "CrCl 30–59: 500 mg every 6 h" }, { crcl_min: 15, crcl_max: 29.999, action: "reduce_dose", set_value: 500, interval_h: 12, note: "CrCl 15–29: 500 mg every 12 h" }, { crcl_min: 0, crcl_max: 14.999, action: "avoid", note: "CrCl under 15: not unless haemodialysis starts within 48 h" }],
      flags: ["Infuse over 40–60 min", "Max 4 g/day"], sources: ["FDA"] },
    { drug: "imipenem-cilastatin", indication_id: "child", label: "Child 3 months and older — non-CNS infection", route: "IV", population: pop(3, 216, null, null),
      basis: "mg_per_kg", dose: { value: 15, value_max: 25, unit: "mg", per: "dose" }, interval_h: 6, caps: { max_single: 1000, max_daily: 4000, unit: "mg" }, weight_basis: "Actual body weight",
      formulations: [{ form: "vial", strength: 500, unit: "mg/vial" }], rounding: "Nearest 10 mg",
      flags: ["Not for CNS infections (seizures)", "Max 4 g/day", "Under 30 kg with kidney impairment: not recommended (no data)"], sources: ["FDA"] }
  ],
  sources: [["Harriet Lane", "The Harriet Lane Handbook, 23rd ed. (Johns Hopkins Hospital; Elsevier 2023) — Chapter 30 Formulary and Chapter 31 Drugs in Kidney Failure; children's doses checked Dec 2026", ""], ["FDA", "Imipenem and cilastatin for injection (IV) — Fresenius Kabi, label effective 2022-10-10", CU_DM("0a1dd9b9-ada1-4bff-9dcb-18961254e9e8")], NEML_SRC],
  dose: { tagline: "Broad carbapenem — dose by CrCl; seizure risk; not with valproate.", adult: [{ ind: "Susceptible", text: "500 mg q6h or 1 g q8h.", calc: ["adult"] }, { ind: "Intermediate", text: "1 g q6h (max 4 g/day).", calc: ["adult_int"] }], child: [{ ind: "≥ 3 months", text: "15–25 mg/kg q6h.", calc: ["child"] }, { ind: "Neonates ≥ 1,500 g", text: "25 mg/kg q12h (< 1 wk), q8h (1–4 wk), q6h (4 wk–3 mo)." }] }
});

})();
/* Brands (PharmEasy India, MedEx Bangladesh), 9 Dec */
(function(){ const B = {"theophylline":{"IN":[["Unicontin","Modi Mundi Pharma Pvt Ltd","Unicontin E 400Mg Strip Of 10 Tablets"]],"BD":[["Unicontin","Mundipharma (BD) Pvt","200 mg"],["Asmaloc SR","Sharif Pharmaceuticals Ltd","400 mg"],["Asmaloc","Sharif Pharmaceuticals Ltd","120 mg/5 ml"]],"src":["https://pharmeasy.in/online-medicine-order/unicontin-e-400mg-tablet-20192","https://medex.com.bd/brands/3669/unicontin-200-mg-cr-tablet","https://medex.com.bd/brands/27952/asmaloc-sr-400-mg-sr-tablet"]},"levalbuterol":{"IN":[["Levolin","Cipla Limited","Levolin 0.63Mg 2.5Ml Packet Of 6 Respules"]],"BD":[],"src":["https://pharmeasy.in/online-medicine-order/levolin-0-63mg-2-5ml-packet-of-6-respules-4542994"]},"dextromethorphan":{"IN":[["Alex","Glenmark Pharmaceuticals","Alex 5Mg Sugar Free Strip Of 10 Cough Lozenges"],["Benadryl","Johnson \\u0026 Johnson Private Limited","Benadryl Dr Menthol Lemon Flavour Sugar Free Bottle Of 100Ml Syrup"]],"BD":[],"src":["https://pharmeasy.in/online-medicine-order/alex-sugar-free-strip-of-10-cough-lozenges-172863","https://pharmeasy.in/online-medicine-order/benadryl-dr-menthol-lemon-flavour-sugar-free-bottle-of-100ml-syrup-3011775","https://medex.com.bd/brands/3993/dextromethorphan-10-mg-syrup"]},"praziquantel":{"IN":[["Cest","Samarth Life Sciences Pvt Ltd","Cest 600Mg Strip Of 20 Tablets"]],"BD":[],"src":["https://pharmeasy.in/online-medicine-order/praziquantel-tablet-20511","https://pharmeasy.in/online-medicine-order/cest-600mg-tab-79074"]},"pyrantel":{"IN":[["Nemocid","Ipca Laboratories","Nemocid 250Mg Strip Of 3 Tablets"],["Papa","Euphoric Pharmaceuticals (p) Ltd","Papa Suspension 10 Ml"],["Helmapar","Vostok \\u0026 Wilcure Remedies","Helmapar 250Mg Strip Of 3 Tablets"]],"BD":[["Delentin","Renata PLC","50 mg/ml"],["Melphin","Beximco Pharmaceuticals PLC","50 mg/ml"],["Wormex","Hallmark Pharmaceuticals Ltd","50 mg/ml"]],"src":["https://pharmeasy.in/online-medicine-order/nemocid-250mg-strip-of-3-tablets-54826","https://pharmeasy.in/online-medicine-order/papa-suspension-10-ml-3006879","https://pharmeasy.in/online-medicine-order/helmapar-250mg-strip-of-3-tablets-3113696","https://medex.com.bd/brands/10348/delentin-50-mg-oral-suspension","https://medex.com.bd/brands/10350/melphin-50-mg-oral-suspension","https://medex.com.bd/brands/10354/wormex-50-mg-oral-suspension"]}};
  Object.entries(B).forEach(([id,b]) => { if (window.FDB && window.FDB[id] && !((window.FDB[id].brands||{}).IN||[]).length) window.FDB[id].brands = b; }); })();
