/* Clinical Disease Guide — Drug monograph database, batch CU-13 (9 Dec 2026): rotigotine, stiripentol, trandolapril, triamterene, procainamide, pitavastatin.
   Common drugs, priority list. Sources: FDA labels (DailyMed set IDs below).
   Same rules as js/fdb-a2.js. Uses FDB_M from js/fdb-a2.js (must load after it). */
(function () { // CU-13 scope
const NEML_SRC = ["BT-NEML", "National Essential Medicines List 2025 — Ministry of Health, Bhutan", ""];
const ISMP_SRC = ["ISMP", "ISMP list of high-alert medications in acute care settings — ISMP/ECRI", "https://home.ecri.org/blogs/guidance-insights-tools/high-alert-medications-in-acute-care-settings"];
const CU_DM = id => "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=" + id;
const notBT = (alt) => ({ neml: "Not on the Bhutan NEML 2025 [BT-NEML]." + (alt ? " " + alt : ""), strengths: "Not available through the Bhutan formulary.", stg: "Not in Bhutan STG 2024 [BT-STG]." });
const LD = "Animal LD50: Not established in primary source. [NEP]";
const ADULT = { min_age_months: 216, max_age_months: null, min_weight_kg: null, max_weight_kg: null };
const pop = (a, b, w1, w2) => ({ min_age_months: a, max_age_months: b, min_weight_kg: w1, max_weight_kg: w2 });
FDB_M("rotigotine", {
  inn: "Rotigotine", atc: "N04BC09", cls: "Dopamine agonist (non-ergoline), transdermal",
  linked: ["ropinirole", "pramipexole", "levodopa"],
  forms: ["Transdermal patch 1, 2, 3, 4, 6, 8 mg/24 h [FDA]."],
  moa: "Non-ergoline dopamine agonist (D3/D2/D1) [FDA].",
  pk: ["Continuous delivery over 24 h; half-life after patch removal about 5–7 h [FDA].", "Patch contains sodium metabisulfite (sulfite allergy) [FDA]."],
  ind: { adult: ["Parkinson's disease (early and advanced) [FDA].", "Moderate-to-severe primary restless legs syndrome [FDA]."], paed: ["Not established [FDA]."] },
  adult: [["Early Parkinson's", "Start 2 mg/24 h; raise by 2 mg/24 h weekly; lowest effective 4 mg/24 h; max 6 mg/24 h [FDA]."], ["Advanced Parkinson's", "Start 4 mg/24 h; raise by 2 mg/24 h weekly; max 8 mg/24 h [FDA]."], ["Restless legs", "Start 1 mg/24 h; raise by 1 mg/24 h weekly; max 3 mg/24 h [FDA]."], ["Application", "Once daily to clean, dry, intact skin; press 30 s; same site not more often than every 14 days; taper to stop [FDA]."]],
  paed: { tiers: ["Not established [FDA]."], transition: "Adults.", calcNote: "Patch strength." },
  adj: { pregnancy: "May cause fetal harm (animal data) [FDA].", other: "Remove before MRI or cardioversion (aluminium backing) [FDA]. Heat over the patch raises absorption [FDA]." },
  tox: { human: "Nausea, vomiting, hypotension, involuntary movements, hallucinations, confusion, seizures [FDA].", animal: LD, manage: "Remove patch(es); supportive; dialysis not useful [FDA]." },
  contra: ["Hypersensitivity to rotigotine or patch components [FDA]."],
  ae: { common: ["Application-site reactions, nausea, vomiting, somnolence, dizziness, insomnia, headache [FDA]."], serious: ["Falling asleep during daily activities (including driving) [FDA]", "Hallucinations/psychosis; impulse-control disorders (gambling, binge eating); orthostatic hypotension and syncope; RLS augmentation [FDA]", "Sulfite allergic reactions [FDA]"] },
  monitor: ["Sleepiness, impulse control, BP lying and standing, skin sites [FDA]."],
  local: notBT("Levodopa–carbidopa is the NEML Parkinson's drug [BT-NEML]."),
  calc: [
    { drug: "rotigotine", indication_id: "pd_early", label: "Early Parkinson's — start 2 mg/24 h patch", route: "Transdermal", population: ADULT,
      basis: "fixed", dose: { value: 2, unit: "mg", per: "dose" }, interval_h: 24, caps: { max_single: 8, max_daily: 8, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "patch", strength: 2, unit: "mg/patch" }], rounding: "Whole patches", flags: ["+2 mg/24 h weekly; max 6 mg/24 h (early)", "Rotate sites; taper to stop"], sources: ["FDA"] },
    { drug: "rotigotine", indication_id: "pd_adv", label: "Advanced Parkinson's — start 4 mg/24 h patch", route: "Transdermal", population: ADULT,
      basis: "fixed", dose: { value: 4, unit: "mg", per: "dose" }, interval_h: 24, caps: { max_single: 8, max_daily: 8, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "patch", strength: 4, unit: "mg/patch" }], rounding: "Whole patches", flags: ["+2 mg/24 h weekly; max 8 mg/24 h"], sources: ["FDA"] },
    { drug: "rotigotine", indication_id: "rls", label: "Restless legs — start 1 mg/24 h patch", route: "Transdermal", population: ADULT,
      basis: "fixed", dose: { value: 1, unit: "mg", per: "dose" }, interval_h: 24, caps: { max_single: 3, max_daily: 3, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "patch", strength: 1, unit: "mg/patch" }], rounding: "Whole patches", flags: ["+1 mg/24 h weekly; max 3 mg/24 h"], sources: ["FDA"] }
  ],
  sources: [["FDA", "NEUPRO (rotigotine transdermal system) — UCB (NDA021829), label effective 2026-11-11", CU_DM("939e28c5-f3a9-42c0-9a2d-8d471d82a6e0")], NEML_SRC],
  dose: { tagline: "Once-daily dopamine-agonist patch — Parkinson's 2–8 mg/24 h, restless legs 1–3 mg/24 h.",
    adult: [{ ind: "Early Parkinson's", text: "2 → max 6 mg/24 h.", calc: ["pd_early"] }, { ind: "Advanced Parkinson's", text: "4 → max 8 mg/24 h.", calc: ["pd_adv"] }, { ind: "Restless legs", text: "1 → max 3 mg/24 h.", calc: ["rls"] }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("stiripentol", {
  inn: "Stiripentol", atc: "N03AX17", cls: "Antiepileptic (aromatic allylic alcohol)",
  linked: ["clobazam", "valproic-acid"],
  forms: ["Capsules 250, 500 mg; powder for oral suspension 250, 500 mg sachets [FDA]."],
  moa: "Unknown; may enhance GABA-A transmission and raises clobazam levels (CYP3A4/2C19 inhibition) [FDA].",
  pk: ["Half-life 4.5–13 h, rising with dose (non-linear) [FDA].", "Raises clobazam and norclobazam — reduce clobazam 25% if drowsy [FDA]."],
  ind: { adult: ["Dravet syndrome seizures, with clobazam [FDA]."], paed: ["Dravet syndrome with clobazam, from 6 months and ≥ 7 kg [FDA]."] },
  adult: [["Dravet syndrome", "50 mg/kg/day in 2 or 3 doses with a meal; max 3,000 mg/day [FDA]."]],
  paed: { tiers: ["6 months–<1 year, ≥ 7 kg: 25 mg/kg twice daily (no more than twice daily) [FDA].", "≥ 1 year, 7–<10 kg: 25 mg/kg twice daily [FDA].", "≥ 1 year, ≥ 10 kg: 25 mg/kg twice daily or 16.67 mg/kg three times daily; max 3,000 mg/day [FDA].", "Round to available strengths — usually within 50–150 mg of 50 mg/kg/day [FDA]."], transition: "Same mg/kg at all ages.", calcNote: "50 mg/kg/day." },
  adj: { renal: "Moderate or severe impairment: not recommended [FDA].", hepatic: "Moderate or severe impairment: not recommended [FDA].", pregnancy: "May cause fetal harm (animal data); registry [FDA].", other: "Powder contains phenylalanine (PKU) [FDA]." },
  tox: { human: "No human overdose data [FDA].", animal: "Mice 600–1,800 mg/kg IP: reduced activity and breathing [FDA].", manage: "Supportive [FDA]." },
  contra: ["None [FDA]."],
  ae: { common: ["Somnolence (67%), decreased appetite, agitation, ataxia, weight loss, hypotonia, nausea, tremor [FDA]."], serious: ["Neutropenia and thrombocytopenia [FDA]", "Suicidal thoughts; status epilepticus on abrupt withdrawal [FDA]"] },
  monitor: ["CBC before starting and every 6 months; weight and growth [FDA]."],
  local: notBT("Valproate and clobazam are the NEML options [BT-NEML]."),
  calc: [
    { drug: "stiripentol", indication_id: "bd", label: "Dravet — 25 mg/kg twice daily (50 mg/kg/day)", route: "PO", population: pop(6, null, 7, null),
      basis: "mg_per_kg", dose: { value: 50, unit: "mg", per: "day" }, interval_h: 12, divided_doses: 2, caps: { max_daily: 3000, unit: "mg" }, weight_basis: "actual",
      formulations: [{ form: "cap", strength: 250, unit: "mg/cap" }, { form: "cap", strength: 500, unit: "mg/cap" }], rounding: "Nearest 250 mg (sachet or capsule)",
      flags: ["With a meal; capsules swallowed whole", "Under 1 year or under 10 kg: twice daily only", "With clobazam (reduce clobazam 25% if drowsy)", "CBC first"], sources: ["FDA"] },
    { drug: "stiripentol", indication_id: "tds", label: "Dravet ≥ 1 y and ≥ 10 kg — 16.67 mg/kg three times daily", route: "PO", population: pop(12, null, 10, null),
      basis: "mg_per_kg", dose: { value: 50, unit: "mg", per: "day" }, interval_h: 8, divided_doses: 3, caps: { max_daily: 3000, unit: "mg" }, weight_basis: "actual",
      formulations: [{ form: "cap", strength: 250, unit: "mg/cap" }, { form: "cap", strength: 500, unit: "mg/cap" }], rounding: "Nearest 250 mg", flags: ["With a meal"], sources: ["FDA"] }
  ],
  sources: [["FDA", "DIACOMIT (stiripentol) capsules and powder — Biocodex (NDA206709), label effective 2026-04-27", CU_DM("58304ba8-9779-4658-811e-94ffe08c3f16")], NEML_SRC],
  dose: { tagline: "Dravet syndrome with clobazam — 50 mg/kg/day in 2–3 doses with meals (max 3 g).",
    adult: [{ ind: "Dravet", text: "50 mg/kg/day; max 3,000 mg/day.", calc: ["bd"] }],
    child: [{ ind: "≥ 6 months, ≥ 7 kg", text: "25 mg/kg twice daily.", calc: ["bd"] }, { ind: "≥ 1 y, ≥ 10 kg", text: "Or 16.67 mg/kg three times daily.", calc: ["tds"] }] }
});

FDB_M("trandolapril", {
  inn: "Trandolapril", atc: "C09AA10", cls: "ACE inhibitor",
  linked: ["enalapril", "lisinopril", "ramipril"],
  forms: ["Tablets 1, 2, 4 mg [FDA]."],
  moa: "Prodrug of trandolaprilat, which inhibits angiotensin-converting enzyme [FDA].",
  pk: ["Trandolapril half-life about 6 h; trandolaprilat long effective half-life allows once-daily dosing [FDA]."],
  ind: { adult: ["Hypertension [FDA].", "Heart failure or LV dysfunction after myocardial infarction [FDA]."], paed: ["Not established [FDA]."] },
  adult: [["Hypertension", "Start 1 mg once daily (2 mg in Black patients); adjust at ≥ 1-week intervals; usual 2–4 mg daily; little experience above 8 mg [FDA]."], ["On a diuretic", "Stop diuretic 2–3 days before if possible; otherwise start 0.5 mg under supervision [FDA]."], ["Post-MI LV dysfunction", "1 mg daily → target 4 mg daily [FDA]."]],
  paed: { tiers: ["Not established [FDA]."], transition: "Adults.", calcNote: "Fixed dose." },
  adj: { renal: "CrCl < 30: start 0.5 mg daily [FDA].", hepatic: "Cirrhosis: start 0.5 mg daily [FDA].", pregnancy: "Stop as soon as pregnancy is detected (boxed) [FDA]." },
  tox: { human: "Expected: hypotension [FDA].", animal: "LD50 oral mouse 4,875 mg/kg (male), 3,990 mg/kg (female) [FDA].", manage: "IV saline; trandolaprilat removed by haemodialysis [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Hereditary/idiopathic angioedema or ACE-inhibitor angioedema [FDA].", "With aliskiren in diabetes; within 36 h of sacubitril/valsartan [FDA]."],
  ae: { common: ["Cough, dizziness, diarrhoea, hypotension [FDA]."], serious: ["Angioedema (including intestinal) [FDA]", "Hyperkalaemia; renal function decline; neutropenia; hepatic failure (rare) [FDA]"] },
  monitor: ["BP, creatinine and potassium 1–2 weeks after start or dose change [UNVERIFIED-KNOWLEDGE]."],
  local: notBT("Enalapril is the NEML ACE inhibitor [BT-NEML]."),
  calc: [
    { drug: "trandolapril", indication_id: "htn", label: "Hypertension — start 1 mg daily", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 1, unit: "mg", per: "dose" }, interval_h: 24, caps: { max_single: 8, max_daily: 8, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "tab", strength: 1, unit: "mg/tab" }, { form: "tab", strength: 2, unit: "mg/tab" }, { form: "tab", strength: 4, unit: "mg/tab" }], rounding: "Whole or half tablets",
      renal: [{ crcl_min: 0, crcl_max: 29.999, action: "reduce_dose", set_value: 0.5, interval_h: 24, note: "CrCl under 30: start 0.5 mg daily" }],
      flags: ["Black patients: start 2 mg", "On diuretic: start 0.5 mg", "Usual 2–4 mg daily", "Stop if pregnant"], sources: ["FDA"] },
    { drug: "trandolapril", indication_id: "mi", label: "Post-MI LV dysfunction — 1 mg daily → 4 mg", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 1, unit: "mg", per: "dose" }, interval_h: 24, caps: { max_single: 4, max_daily: 4, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "tab", strength: 1, unit: "mg/tab" }], rounding: "Whole or half tablets",
      renal: [{ crcl_min: 0, crcl_max: 29.999, action: "reduce_dose", set_value: 0.5, interval_h: 24, note: "CrCl under 30: start 0.5 mg daily" }], flags: ["Titrate to 4 mg daily as tolerated"], sources: ["FDA"] }
  ],
  sources: [["FDA", "Trandolapril tablets — Lupin (ANDA077522), label effective 2025-10-31", CU_DM("8143a6cf-dadc-4ef7-a8db-d16d7150ad34")], NEML_SRC],
  dose: { tagline: "Once-daily ACE inhibitor — 1 mg start (0.5 mg if CrCl < 30), usual 2–4 mg.",
    boxedTitle: "Fetal toxicity",
    boxed: "When pregnancy is detected, discontinue trandolapril tablets as soon as possible. Drugs that act directly on the renin-angiotensin system can cause injury and death to the developing fetus. [FDA].",
    adult: [{ ind: "Hypertension", text: "1 mg daily → 2–4 mg.", calc: ["htn"] }, { ind: "Post-MI", text: "1 → 4 mg daily.", calc: ["mi"] }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("triamterene", {
  inn: "Triamterene", atc: "C03DB02", cls: "Potassium-sparing diuretic",
  linked: ["amiloride", "spironolactone", "hydrochlorothiazide"],
  forms: ["Capsules 50, 100 mg [FDA]."],
  moa: "Blocks epithelial sodium channels in the distal tubule and collecting duct, sparing potassium [FDA].",
  pk: ["Onset 2–4 h; effect lasts 7–9 h [UNVERIFIED-KNOWLEDGE]."],
  ind: { adult: ["Oedema of heart failure, cirrhosis, nephrotic syndrome; steroid-induced, idiopathic oedema; oedema from secondary hyperaldosteronism [FDA]."], paed: ["Not established [FDA]."] },
  adult: [["Oedema", "100 mg twice daily after meals; lower when combined with other diuretics; max 300 mg/day [FDA]."], ["Potassium", "Stop all potassium supplements when starting [FDA]."]],
  paed: { tiers: ["Hypertension: 1–2 mg/kg/day in 2 doses; up to 3–4 mg/kg/day, maximum 300 mg/day (Harriet Lane)"], transition: "Adults.", calcNote: "Fixed dose." },
  adj: { renal: "Contraindicated in anuria and severe or progressive kidney disease [FDA].", hepatic: "Contraindicated in severe hepatic disease [FDA]." },
  tox: { human: "Electrolyte imbalance, especially hyperkalaemia; nausea, vomiting, weakness, hypotension [FDA].", animal: LD, manage: "Treat hyperkalaemia; supportive [FDA]." },
  contra: ["Anuria; severe or progressive kidney disease; severe hepatic disease [FDA].", "Pre-existing hyperkalaemia; other potassium-sparing drugs or potassium supplements [FDA]."],
  ae: { common: ["Nausea, vomiting, diarrhoea, dizziness, headache, rash [FDA]."], serious: ["Hyperkalaemia (boxed) [FDA]", "Blood dyscrasias (megaloblastic anaemia — folate antagonist); kidney stones; acute kidney injury with NSAIDs [FDA]"] },
  monitor: ["Potassium frequently, BUN/creatinine; CBC [FDA]."],
  local: notBT("Spironolactone is the NEML potassium-sparing diuretic [BT-NEML]."),
  calc: [
    { drug: "triamterene", indication_id: "adult", label: "Oedema — 100 mg twice daily", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 100, unit: "mg", per: "dose" }, interval_h: 12, caps: { max_daily: 300, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "cap", strength: 100, unit: "mg/cap" }, { form: "cap", strength: 50, unit: "mg/cap" }], rounding: "Whole capsules",
      renal_note: "Contraindicated in anuria and severe or progressive kidney disease.", flags: ["After meals", "Lower dose with other diuretics", "Stop potassium supplements", "Max 300 mg/day"], sources: ["FDA"] }
  ],
  sources: [["Harriet Lane", "The Harriet Lane Handbook, 23rd ed. (Johns Hopkins Hospital; Elsevier 2023) — Chapter 30 Formulary and Chapter 31 Drugs in Kidney Failure; children's doses checked Dec 2026", ""], ["FDA", "Triamterene capsules — Prasco (NDA013174), label effective 2023-07-03", CU_DM("a09c2212-1dd5-4fbe-ad09-2a57aeabcaea")], NEML_SRC],
  dose: { tagline: "Potassium-sparing diuretic — 100 mg twice daily (max 300 mg); check potassium often.",
    boxedTitle: "Hyperkalaemia",
    boxed: "Abnormal elevation of serum potassium levels (greater than or equal to 5.5 mEq/liter) can occur with all potassium-sparing agents, including triamterene capsules. Hyperkalemia is more likely to occur in patients with renal impairment and diabetes (even without evidence of renal impairment), and in the elderly or severely ill. Since uncorrected hyperkalemia may be fatal, serum potassium levels must be monitored at frequent intervals especially in patients receiving triamterene capsules, when dosages are changed or with any illness that may influence renal function. [FDA].",
    adult: [{ ind: "Oedema", text: "100 mg twice daily; max 300 mg/day.", calc: ["adult"] }],
    child: [{ ind: "Hypertension", text: "1–2 mg/kg/day in 2 doses; max 3–4 mg/kg/day (300 mg) (Harriet Lane)." }] }
});

FDB_M("procainamide", {
  inn: "Procainamide", atc: "C01BA02", cls: "Class IA antiarrhythmic",
  risk: "High-alert medication (antiarrhythmics, IV) [ISMP]",
  linked: ["amiodarone", "lidocaine"],
  forms: ["Injection 100 mg/mL (10 mL) [FDA]."],
  moa: "Sodium-channel blocker; its metabolite NAPA prolongs repolarisation (class III) [FDA].",
  pk: ["Half-life about 3 h with normal kidneys; PA and NAPA accumulate in kidney failure [FDA].", "Hepatic acetylation to NAPA — slow and fast acetylators [FDA]."],
  ind: { adult: ["Documented life-threatening ventricular arrhythmias (e.g. sustained VT) [FDA]."], paed: ["Not established [FDA]."] },
  adult: [["IV bolus", "100 mg every 5 min, no faster than 50 mg/min, until arrhythmia stops or 500 mg given; wait ≥ 10 min; max total 1 g [FDA]."], ["IV loading infusion", "20 mg/mL at 1 mL/min for 25–30 min (500–600 mg); max 1 g [FDA]."], ["Maintenance infusion", "2–6 mg/min (2 mg/mL at 1–3 mL/min, or 4 mg/mL at 0.5–1.5 mL/min) [FDA]."], ["IM", "50 mg/kg/day in divided doses every 3–6 h until oral possible; surgery-related arrhythmias 100–500 mg IM [FDA]."]],
  paed: { tiers: ["Not established in the label [FDA].", "Resuscitation guidelines use 15 mg/kg IV over 30–60 min [UNVERIFIED-KNOWLEDGE]."], transition: "Adults.", calcNote: "Fixed bolus steps." },
  adj: { renal: "Reduce maintenance rate; PA and NAPA accumulate [FDA].", other: "Stop if QRS widens > 50% or hypotension occurs [UNVERIFIED-KNOWLEDGE]. Monitor BP supine during IV dosing [FDA]." },
  tox: { human: "QRS widening, QT and PR prolongation, AV block, ventricular tachycardia or fibrillation, hypotension [FDA].", animal: LD, manage: "Stop drug; supportive; haemodialysis removes PA and NAPA [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Complete heart block; second-degree AV block or hemiblock unless a pacemaker controls the rate [FDA].", "Established systemic lupus erythematosus; torsades de pointes [FDA].", "Acute allergic reaction (dermatitis, asthma, anaphylaxis) to procainamide [FDA]."],
  ae: { common: ["Hypotension (IV), nausea, rash, positive ANA [FDA]."], serious: ["Lupus-like syndrome (boxed) [FDA]", "Agranulocytosis and marrow suppression, sometimes fatal (boxed) [FDA]", "Proarrhythmia, asystole, ventricular fibrillation [FDA]"] },
  monitor: ["Continuous ECG and supine BP during IV dosing; CBC weekly for 3 months then periodically; ANA; PA and NAPA levels if available [FDA]."],
  local: notBT("Amiodarone and lidocaine are the NEML IV antiarrhythmics [BT-NEML]."),
  calc: [
    { drug: "procainamide", indication_id: "bolus", label: "IV bolus — 100 mg every 5 min (max 1 g)", route: "IV", population: ADULT,
      basis: "fixed", dose: { value: 100, unit: "mg", per: "dose" }, interval_h: null, divided_doses: 1, caps: { max_single: 100, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "inj", strength: 100, unit: "mg/mL" }], rounding: "To 0.1 mL",
      flags: ["No faster than 50 mg/min — dilute first", "Pause ≥ 10 min after 500 mg", "Max total 1 g", "ECG and supine BP throughout"], sources: ["FDA"] },
    { drug: "procainamide", indication_id: "im", label: "IM — 50 mg/kg/day in divided doses every 3–6 h", route: "IM", population: ADULT,
      basis: "mg_per_kg", dose: { value: 50, unit: "mg", per: "day" }, interval_h: 6, divided_doses: 4, caps: {}, weight_basis: "actual",
      formulations: [{ form: "inj", strength: 100, unit: "mg/mL" }], rounding: "To 0.1 mL", flags: ["Each dose ⅛–¼ of the daily total, every 3–6 h", "Review after 3 injections (age, kidneys, levels)"], sources: ["FDA"] }
  ],
  sources: [["FDA", "Procainamide hydrochloride injection 100 mg/mL (ANDA088636), label effective 2026-08-31", CU_DM("1ec3b767-66bb-4634-877e-71f70d501da0")], ISMP_SRC, NEML_SRC],
  dose: { tagline: "IV antiarrhythmic for life-threatening VT — 100 mg every 5 min (≤ 50 mg/min) to max 1 g, then 2–6 mg/min.",
    boxedTitle: "Positive ANA/lupus, mortality (CAST), blood dyscrasias",
    boxed: "The prolonged administration of procainamide often leads to the development of a positive anti-nuclear antibody (ANA) test, with or without symptoms of a lupus erythematosus-like syndrome. If a positive ANA titer develops, the benefits versus risks of continued procainamide therapy should be assessed. Mortality: In the National Heart, Lung and Blood Institute’s Cardiac Arrhythmia Suppression Trial (CAST), a long-term, multicentered, randomized, double-blind study in patients with asymptomatic non-life-threatening ventricular arrhythmias who had a myocardial infarction more than six days but less than two years previously, an excessive mortality or non-fatal cardiac arrest rate (7.7%) was seen in patients treated with encainide or flecainide compared with that seen in patients assigned to matched placebo-treated group (3.0%). The average duration of treatment with encainide or flecainide in this study was ten months. The applicability of the CAST results to other populations (e.g., those without recent myocardial infarctions) is uncertain. Considering the known proarrhythmic properties of procainamide and the lack of evidence of improved survival for any antiarrhythmic drug in patients without life-threatening arrhythmias, the use of procainamide as well as other antiarrhythmic agents should be reserved for patients with life-threatening ventricular arrhythmias. Blood Dyscrasias: Agranulocytosis, bone marrow depression, neutropenia, hypoplastic anemia and thrombocytopenia in patients receiving procainamide hydrochloride have been reported at a rate of approximately 0.5%. Most of these patients received procainamide within the recommended dosage range. Fatalities have occurred (with approximately 20–25 percent mortality in reported cases of agranulocytosis). Since most of these events have been noted during the first 12 weeks of therapy, it is recommended that complete blood counts including white cell, differential and platelet counts be performed at weekly intervals for the first three months of therapy, and periodically thereafter. Complete blood counts should be performed promptly if the patient develops any signs of infection (such as fever, chills, sore throat or stomatitis), bruising or bleeding. If any of these hematologic disorders are identified, procainamide therapy should be discontinued. Blood counts usually return to normal within one month of discontinuation. Caution should be used in patients with pre-existing marrow failure or cytopenia of any type. [FDA].",
    adult: [{ ind: "IV loading", text: "100 mg every 5 min (≤ 50 mg/min); max 1 g.", calc: ["bolus"] }, { ind: "Maintenance", text: "2–6 mg/min infusion." }, { ind: "IM", text: "50 mg/kg/day divided every 3–6 h.", calc: ["im"] }],
    child: [{ ind: "—", text: "Not established in the label." }] }
});

FDB_M("pitavastatin", {
  inn: "Pitavastatin", atc: "C10AA08", cls: "HMG-CoA reductase inhibitor (statin)",
  linked: ["atorvastatin", "rosuvastatin", "simvastatin", "pravastatin"],
  forms: ["Tablets 1, 2, 4 mg [FDA]."],
  moa: "Inhibits HMG-CoA reductase, lowering LDL cholesterol [FDA].",
  pk: ["Half-life about 12 h; little CYP metabolism (mainly glucuronidation) [FDA]."],
  ind: { adult: ["Primary hyperlipidaemia — adjunct to diet to lower LDL-C [FDA]."], paed: ["Heterozygous familial hypercholesterolaemia from 8 years [FDA]."] },
  adult: [["Hyperlipidaemia", "2–4 mg once daily; max 4 mg [FDA]."], ["Interactions", "With erythromycin max 1 mg daily; with rifampicin max 2 mg daily [FDA]."], ["Not enough?", "If a high-intensity statin is needed, use another drug [FDA]."]],
  paed: { tiers: ["8 years and over (HeFH): 2–4 mg once daily [FDA]."], transition: "Same as adults.", calcNote: "Fixed dose." },
  adj: { renal: "eGFR 15–59 or haemodialysis: start 1 mg, max 2 mg daily [FDA].", pregnancy: "Stop when pregnancy is recognised; breastfeeding not recommended [FDA]." },
  tox: { human: "No specific treatment; haemodialysis unlikely to help [FDA].", animal: LD, manage: "Supportive [FDA]." },
  contra: ["Ciclosporin [FDA].", "Acute liver failure or decompensated cirrhosis [FDA].", "Hypersensitivity [FDA]."],
  ae: { common: ["Myalgia, back pain, constipation, diarrhoea, limb pain [FDA]."], serious: ["Myopathy and rhabdomyolysis [FDA]", "Immune-mediated necrotising myopathy; liver injury; raised HbA1c [FDA]"] },
  monitor: ["Lipids from 4 weeks; LFTs at baseline; CK if muscle symptoms [FDA]."],
  local: notBT("Atorvastatin is the NEML statin [BT-NEML]."),
  calc: [
    { drug: "pitavastatin", indication_id: "adult", label: "Hyperlipidaemia — 2 mg daily (2–4 mg)", route: "PO", population: pop(96, null, null, null),
      basis: "fixed", dose: { value: 2, value_max: 4, unit: "mg", per: "dose" }, interval_h: 24, caps: { max_single: 4, max_daily: 4, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "tab", strength: 2, unit: "mg/tab" }, { form: "tab", strength: 4, unit: "mg/tab" }, { form: "tab", strength: 1, unit: "mg/tab" }], rounding: "Whole tablets",
      renal: [{ crcl_min: 0, crcl_max: 59.999, action: "reduce_dose", set_value: 1, interval_h: 24, note: "eGFR under 60 or dialysis: start 1 mg daily, max 2 mg" }],
      flags: ["Children: 8 years and over (HeFH)", "Erythromycin: max 1 mg; rifampicin: max 2 mg", "Not with ciclosporin"], sources: ["FDA"] }
  ],
  sources: [["FDA", "LIVALO (pitavastatin) tablets — Kowa (NDA022363), label effective 2026-03-31", CU_DM("44dcbf97-99ec-427c-ba50-207e0069d6d2")], NEML_SRC],
  dose: { tagline: "Moderate-intensity statin — 2–4 mg daily (1–2 mg if eGFR < 60); children with HeFH from 8 years.",
    adult: [{ ind: "Hyperlipidaemia", text: "2–4 mg once daily.", calc: ["adult"] }],
    child: [{ ind: "HeFH ≥ 8 y", text: "2–4 mg once daily.", calc: ["adult"] }] }
});


})();
/* Brands (PharmEasy India, MedEx Bangladesh), 2026-12-09 */
(function(){ const B = {"pitavastatin":{"IN":[["Pivasta","Zydus Healthcare Limited","Pivasta 2Mg Strip Of 10 Tablets"]],"BD":[["Liploss","Drug International Ltd","2 mg"],["Pavigard","ACME Laboratories Ltd","2 mg"],["Pitavas","Aristopharma Ltd","2 mg"]],"src":["https://pharmeasy.in/online-medicine-order/pivasta-2mg-tablet-30403","https://medex.com.bd/brands/3380/liploss-2-mg-tablet","https://medex.com.bd/brands/3381/pavigard-2-mg-tablet","https://medex.com.bd/brands/3382/pitavas-2-mg-tablet"]}};
  Object.entries(B).forEach(([id,b]) => { if (window.FDB && window.FDB[id] && !((window.FDB[id].brands||{}).IN||[]).length) window.FDB[id].brands = b; }); })();
