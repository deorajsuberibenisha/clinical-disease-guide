/* Clinical Disease Guide — Drug monograph database, batch CU-9 (9 Dec 2026): statins, sotalol, rizatriptan, primidone, progesterone.
   These were wrongly deferred as "no current FDA label" (network/rate errors in fdb-pack.js; re-checked with _work/tools/fdb-recheck.js).
   Sources: FDA labels (DailyMed set IDs below). Same rules as js/fdb-a2.js. Uses FDB_M from js/fdb-a2.js (must load after it). */
(function () { // CU-9 scope
const NEML_SRC = ["BT-NEML", "National Essential Medicines List 2025 — Ministry of Health, Bhutan", ""];
const CU_DM = id => "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=" + id;
const notBT = (alt) => ({ neml: "Not on the Bhutan NEML 2025 [BT-NEML]." + (alt ? " " + alt : ""), strengths: "Not available through the Bhutan formulary.", stg: "Not in Bhutan STG 2024 [BT-STG]." });
const LD = "Animal LD50: Not established in primary source. [NEP]";
const ADULT = { min_age_months: 216, max_age_months: null, min_weight_kg: null, max_weight_kg: null };
const pop = (a, b, w1, w2) => ({ min_age_months: a, max_age_months: b, min_weight_kg: w1, max_weight_kg: w2 });

FDB_M("rosuvastatin", {
  inn: "Rosuvastatin", atc: "C10AA07", cls: "HMG-CoA reductase inhibitor (statin)",
  linked: ["atorvastatin", "simvastatin", "ezetimibe"],
  forms: ["Tablets 5, 10, 20, 40 mg (as calcium) [FDA]."],
  moa: "Inhibits HMG-CoA reductase, the rate-limiting step of cholesterol synthesis, so the liver takes up more LDL [FDA].",
  pk: ["Half-life about 19 h; any time of day, with or without food [FDA].", "Asian patients have about twice the blood levels — start at 5 mg [FDA].", "Aluminium/magnesium antacids lower absorption — give rosuvastatin at least 2 h before [FDA]."],
  ind: { adult: ["Lower LDL-C in primary hyperlipidaemia; slow atherosclerosis; primary prevention of major CV events in adults with raised hsCRP (≥ 2 mg/L) and one more risk factor; dysbetalipoproteinaemia; hypertriglyceridaemia [FDA]."], paed: ["Heterozygous familial hypercholesterolaemia from 8 years; homozygous FH from 7 years [FDA]."] },
  adult: [["Hyperlipidaemia / CV risk reduction", "5–40 mg once daily; check LDL-C from 4 weeks and adjust [FDA]."], ["Asian patients", "Start 5 mg once daily; weigh risks before going above 20 mg [FDA]."], ["Severe kidney impairment (CrCl < 30, not on dialysis)", "Start 5 mg, max 10 mg once daily [FDA]."]],
  paed: { tiers: ["HeFH 8 to < 10 years: 5–10 mg once daily [FDA].", "HeFH 10 years and over: 5–20 mg once daily [FDA].", "HoFH 7 years and over: 20 mg once daily [FDA]."], transition: "Adult range from 18 years.", calcNote: "Fixed doses by age." },
  adj: { renal: "CrCl < 30 (not on haemodialysis): start 5 mg, max 10 mg daily [FDA]. No change for mild–moderate impairment [FDA].", hepatic: "Contraindicated in acute liver failure or decompensated cirrhosis [FDA].", pregnancy: "May cause fetal harm — stop when pregnancy is recognised (or weigh ongoing need); breastfeeding not recommended [FDA].", other: "Dose caps with other drugs: ciclosporin max 5 mg; darolutamide max 5 mg; teriflunomide, enasidenib, capmatinib, regorafenib max 10 mg; febuxostat, fostamatinib max 20 mg; gemfibrozil avoid (or start 5, max 10 mg); some HCV/HIV protease regimens start 5, max 10 mg [FDA]." },
  tox: { human: "No specific antidote; haemodialysis does not help [FDA].", animal: LD, manage: "Supportive [FDA]." },
  contra: ["Acute liver failure or decompensated cirrhosis [FDA].", "Hypersensitivity (rash, urticaria, angioedema reported) [FDA]."],
  ae: { common: ["Headache, myalgia, abdominal pain, weakness, nausea [FDA]."], serious: ["Myopathy and rhabdomyolysis — higher risk at 65+, hypothyroidism, kidney impairment, Asian patients, 40 mg dose, interacting drugs [FDA]", "Immune-mediated necrotising myopathy; liver enzyme rise; rare liver failure; proteinuria and haematuria; raised HbA1c/glucose [FDA]"] },
  monitor: ["Lipids 4 weeks after starting or changing dose; liver tests before starting and if symptoms; CK if muscle symptoms [FDA]."],
  local: notBT("Atorvastatin 10 mg is the NEML statin [BT-NEML]."),
  calc: [
    { drug: "rosuvastatin", indication_id: "adult", label: "Adult — 5–40 mg once daily", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 5, value_max: 40, unit: "mg", per: "dose" }, interval_h: 24, caps: { max_single: 40, max_daily: 40, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "tab", strength: 5, unit: "mg/tab", whole: true }, { form: "tab", strength: 10, unit: "mg/tab", whole: true }, { form: "tab", strength: 20, unit: "mg/tab", whole: true }, { form: "tab", strength: 40, unit: "mg/tab", whole: true }], rounding: "Whole tablets",
      renal: [{ crcl_min: 0, crcl_max: 29.999, action: "reduce_dose", set_value: 5, note: "CrCl under 30 (not on haemodialysis): start 5 mg, never above 10 mg daily" }],
      flags: ["Asian patients: start 5 mg", "Interacting drugs cap the dose (ciclosporin 5 mg; gemfibrozil 10 mg…)"], sources: ["FDA"] },
    { drug: "rosuvastatin", indication_id: "hefh8", label: "HeFH, 8 to under 10 years — 5–10 mg", route: "PO", population: pop(96, 119.99, null, null),
      basis: "fixed", dose: { value: 5, value_max: 10, unit: "mg", per: "dose" }, interval_h: 24, caps: { max_single: 10, max_daily: 10, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "tab", strength: 5, unit: "mg/tab", whole: true }, { form: "tab", strength: 10, unit: "mg/tab", whole: true }], rounding: "Whole tablets", flags: ["HoFH from 7 years: 20 mg daily"], sources: ["FDA"] },
    { drug: "rosuvastatin", indication_id: "hefh10", label: "HeFH, 10–17 years — 5–20 mg", route: "PO", population: pop(120, 215.99, null, null),
      basis: "fixed", dose: { value: 5, value_max: 20, unit: "mg", per: "dose" }, interval_h: 24, caps: { max_single: 20, max_daily: 20, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "tab", strength: 5, unit: "mg/tab", whole: true }, { form: "tab", strength: 10, unit: "mg/tab", whole: true }, { form: "tab", strength: 20, unit: "mg/tab", whole: true }], rounding: "Whole tablets", flags: ["HoFH: 20 mg daily"], sources: ["FDA"] }
  ],
  sources: [["FDA", "Rosuvastatin calcium tablets — Westminster (ANDA207062), label effective 2026-11-17", CU_DM("02797697-300a-43db-92cf-9b78f08626be")], NEML_SRC],
  dose: { tagline: "High-intensity statin, 5–40 mg once daily; Asian patients start at 5 mg.",
    adult: [{ ind: "Lipids / CV risk", text: "5–40 mg once daily (Asian: start 5 mg).", calc: ["adult"] }, { ind: "CrCl < 30", text: "Start 5 mg; max 10 mg." }],
    child: [{ ind: "HeFH 8–9 y", text: "5–10 mg once daily.", calc: ["hefh8"] }, { ind: "HeFH 10–17 y", text: "5–20 mg once daily.", calc: ["hefh10"] }, { ind: "HoFH ≥ 7 y", text: "20 mg once daily." }] }
});

FDB_M("pravastatin", {
  inn: "Pravastatin", atc: "C10AA03", cls: "HMG-CoA reductase inhibitor (statin)",
  linked: ["atorvastatin", "simvastatin", "rosuvastatin"],
  forms: ["Tablets 10, 20, 40, 80 mg (as sodium) [FDA]."],
  moa: "Inhibits HMG-CoA reductase and lowers LDL cholesterol [FDA].",
  pk: ["Once daily at any time, with or without food [FDA].", "Bile-acid sequestrants: give pravastatin at least 1 h before or 4 h after [FDA]."],
  ind: { adult: ["Lower LDL-C in primary hyperlipidaemia; reduce MI, revascularisation and CV death in adults at risk [FDA]."], paed: ["Heterozygous familial hypercholesterolaemia from 8 years [FDA]."] },
  adult: [["Hyperlipidaemia", "40–80 mg once daily; if 80 mg is not enough, choose another LDL-lowering treatment [FDA]."], ["Severe kidney impairment", "Start 10 mg once daily; max 40 mg [FDA]."]],
  paed: { tiers: ["8–13 years: 20 mg once daily [FDA].", "14–18 years: start 40 mg once daily [FDA]."], transition: "Adult dosing from 18 years.", calcNote: "Fixed doses by age." },
  adj: { renal: "Severe impairment: start 10 mg, max 40 mg daily [FDA].", hepatic: "Contraindicated in acute liver failure or decompensated cirrhosis [FDA].", pregnancy: "Stop when pregnancy is recognised (or weigh ongoing need); present in breast milk — breastfeeding not recommended [FDA].", other: "Ciclosporin: start 10 mg, max 20 mg; clarithromycin: max 40 mg [FDA]." },
  tox: { human: "No specific antidote [FDA].", animal: "LD50: dog oral > 800 mg/kg; rat (female) IV 440 mg/kg [PubChem].", manage: "Supportive [FDA]." },
  contra: ["Acute liver failure or decompensated cirrhosis [FDA].", "Hypersensitivity [FDA]."],
  ae: { common: ["Musculoskeletal pain, nausea/vomiting, upper respiratory infection, diarrhoea, headache [FDA]."], serious: ["Myopathy and rhabdomyolysis [FDA]", "Immune-mediated necrotising myopathy; liver enzyme rise; raised HbA1c/glucose [FDA]"] },
  monitor: ["Lipids from 4 weeks; liver tests before starting; CK if muscle symptoms [FDA]."],
  local: notBT("Atorvastatin 10 mg is the NEML statin [BT-NEML]."),
  calc: [
    { drug: "pravastatin", indication_id: "adult", label: "Adult — 40–80 mg once daily", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 40, value_max: 80, unit: "mg", per: "dose" }, interval_h: 24, caps: { max_single: 80, max_daily: 80, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "tab", strength: 40, unit: "mg/tab", whole: true }, { form: "tab", strength: 80, unit: "mg/tab", whole: true }, { form: "tab", strength: 20, unit: "mg/tab", whole: true }, { form: "tab", strength: 10, unit: "mg/tab", whole: true }], rounding: "Whole tablets",
      renal: [{ crcl_min: 0, crcl_max: 29.999, action: "reduce_dose", set_value: 10, note: "Severe kidney impairment: start 10 mg once daily, max 40 mg" }],
      flags: ["Ciclosporin: start 10 mg, max 20 mg", "Clarithromycin: max 40 mg"], sources: ["FDA"] },
    { drug: "pravastatin", indication_id: "c8", label: "HeFH, 8–13 years — 20 mg", route: "PO", population: pop(96, 167.99, null, null),
      basis: "fixed", dose: { value: 20, unit: "mg", per: "dose" }, interval_h: 24, caps: { max_single: 20, max_daily: 20, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "tab", strength: 20, unit: "mg/tab", whole: true }, { form: "tab", strength: 10, unit: "mg/tab", whole: true }], rounding: "Whole tablets", flags: [], sources: ["FDA"] },
    { drug: "pravastatin", indication_id: "c14", label: "HeFH, 14–17 years — start 40 mg", route: "PO", population: pop(168, 215.99, null, null),
      basis: "fixed", dose: { value: 40, unit: "mg", per: "dose" }, interval_h: 24, caps: { max_single: 40, max_daily: 40, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "tab", strength: 40, unit: "mg/tab", whole: true }, { form: "tab", strength: 20, unit: "mg/tab", whole: true }], rounding: "Whole tablets", flags: [], sources: ["FDA"] }
  ],
  sources: [["FDA", "Pravastatin sodium tablets — Bryant Ranch repackager (ANDA076341), label effective 2026-11-23", CU_DM("03e27551-b3bf-47dd-b3ec-cd9a66ace3c4")], ["PubChem", "Pravastatin — Non-Human Toxicity Values, PubChem (NLM)", "https://pubchem.ncbi.nlm.nih.gov/compound/Pravastatin"], NEML_SRC],
  dose: { tagline: "Moderate-intensity statin, 40–80 mg once daily; few CYP interactions.",
    adult: [{ ind: "Lipids / CV risk", text: "40–80 mg once daily.", calc: ["adult"] }, { ind: "Severe kidney impairment", text: "Start 10 mg; max 40 mg." }],
    child: [{ ind: "HeFH 8–13 y", text: "20 mg once daily.", calc: ["c8"] }, { ind: "HeFH 14–18 y", text: "Start 40 mg once daily.", calc: ["c14"] }] }
});

FDB_M("sotalol", {
  inn: "Sotalol", atc: "C07AA07", cls: "Antiarrhythmic — beta-blocker with class III action",
  linked: ["amiodarone", "flecainide", "metoprolol"],
  forms: ["Tablets 80, 120, 160 mg (Betapace / Betapace AF) [FDA].", "Oral solution 5 mg/mL (Sotylize) [FDA]."],
  moa: "Non-selective beta-blockade (class II) plus prolongation of the cardiac action potential (class III) [FDA].",
  pk: ["Half-life about 12 h; cleared unchanged by the kidney — the dosing interval follows creatinine clearance [FDA].", "Aluminium/magnesium antacids lower absorption [FDA]."],
  ind: { adult: ["Documented life-threatening ventricular arrhythmias [FDA].", "Keep sinus rhythm in highly symptomatic atrial fibrillation/flutter [FDA]."], paed: ["Same indications; dosing by age in the label (safety and efficacy not formally established) [FDA]."] },
  adult: [["Ventricular arrhythmia", "Start 80 mg twice daily (in hospital with ECG monitoring for at least 3 days); increase by 80 mg/day every 3 days if QTc < 500 ms; usual 160–320 mg/day in 2–3 doses [FDA]."], ["AF/flutter", "Start 80 mg twice daily; most need 120 mg twice daily; max 320 mg/day [FDA]."], ["Kidney (ventricular arrhythmia)", "CrCl > 60: every 12 h; 30–59: every 24 h; 10–29: every 36–48 h; < 10: individualise [FDA]."], ["Kidney (AF)", "CrCl 40–60: every 24 h; < 40: contraindicated [FDA]."]],
  paed: { tiers: ["About 2 years and over: start 1.2 mg/kg three times a day (≈ adult 160 mg/day); titrate to max 2.4 mg/kg three times a day; at least 36 h between increases [FDA].", "Under 2 years: reduce by the label's age factor (nomogram) [FDA]."], transition: "Adult dosing in adolescents of adult size.", calcNote: "mg/kg from about 2 years; in hospital with ECG monitoring." },
  adj: { renal: "Interval by CrCl (see adult dose). AF: CrCl < 40 contraindicated [FDA].", pregnancy: "Untreated arrhythmia and sotalol both carry risk; do not breastfeed [FDA].", other: "Start or restart only in a facility with continuous ECG and resuscitation; baseline QTc, potassium and magnesium; QTc 2–4 h after each increase; stop other class I/III drugs first [FDA]." },
  tox: { human: "Bradycardia, heart failure, hypotension, bronchospasm, hypoglycaemia; massive overdose (2–16 g): asystole, QT prolongation, torsades [FDA].", animal: LD, manage: "Stop the drug, continuous ECG; haemodialysis removes sotalol; pacing, isoproterenol, magnesium for torsades as needed [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Baseline QT > 450 ms; congenital or acquired long QT [FDA].", "Sinus bradycardia, sick sinus, 2nd/3rd-degree AV block without a pacemaker [FDA].", "Cardiogenic shock or decompensated heart failure [FDA].", "Serum potassium < 4 mEq/L; asthma or bronchospasm [FDA].", "AF use: CrCl < 40 mL/min [FDA]."],
  ae: { common: ["Fatigue, bradycardia, dyspnoea, dizziness, weakness [FDA]."], serious: ["Torsades de pointes and VT/VF (proarrhythmia) [FDA]", "AV block, hypotension, worsening heart failure; angina on abrupt stopping; masked hypoglycaemia [FDA]"] },
  monitor: ["ECG (QTc) continuously for ≥ 3 days at start and 2–4 h after each increase; creatinine clearance; potassium and magnesium [FDA]."],
  local: notBT("Amiodarone 200 mg tablets and injection are on the NEML [BT-NEML]."),
  calc: [
    { drug: "sotalol", indication_id: "vt", label: "Ventricular arrhythmia — start 80 mg 12-hourly", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 80, unit: "mg", per: "dose" }, interval_h: 12, caps: { max_daily: 320, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "tab", strength: 80, unit: "mg/tab" }, { form: "soln", strength: 5, unit: "mg/mL" }], rounding: "Whole or half tablets (scored)",
      renal: [{ crcl_min: 30, crcl_max: 59.999, action: "reduce_dose", set_value: 80, interval_h: 24, note: "CrCl 30–59: dose every 24 h" }, { crcl_min: 10, crcl_max: 29.999, action: "reduce_dose", set_value: 80, interval_h: 36, note: "CrCl 10–29: dose every 36–48 h" }, { crcl_min: 0, crcl_max: 9.999, action: "avoid", note: "CrCl under 10: dose must be individualised by a specialist" }],
      flags: ["Start in hospital with continuous ECG for ≥ 3 days", "Increase by 80 mg/day every 3 days only if QTc < 500 ms", "Usual 160–320 mg/day"], sources: ["FDA"] },
    { drug: "sotalol", indication_id: "af", label: "AF/flutter — start 80 mg 12-hourly", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 80, unit: "mg", per: "dose" }, interval_h: 12, caps: { max_daily: 320, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "tab", strength: 80, unit: "mg/tab" }, { form: "soln", strength: 5, unit: "mg/mL" }], rounding: "Whole or half tablets (scored)",
      renal: [{ crcl_min: 40, crcl_max: 60, action: "reduce_dose", set_value: 80, interval_h: 24, note: "CrCl 40–60: dose every 24 h" }, { crcl_min: 0, crcl_max: 39.999, action: "avoid", note: "CrCl under 40: contraindicated for AF" }],
      flags: ["Start in hospital with continuous ECG for ≥ 3 days", "Most need 120 mg twice daily"], sources: ["FDA"] },
    { drug: "sotalol", indication_id: "child", label: "Child about 2 years+ — 1.2 mg/kg 8-hourly", route: "PO", population: pop(24, 215.99, null, null),
      basis: "mg_per_kg", dose: { value: 1.2, unit: "mg", per: "dose" }, interval_h: 8, caps: { max_mg_per_kg_dose: 2.4, unit: "mg" }, weight_basis: "actual",
      formulations: [{ form: "soln", strength: 5, unit: "mg/mL" }], rounding: "To 0.1 mL", flags: ["In hospital with ECG", "Max 2.4 mg/kg three times a day; ≥ 36 h between increases", "Reduce in kidney impairment"], sources: ["FDA"] }
  ],
  sources: [["FDA", "BETAPACE / BETAPACE AF (sotalol) tablets — Legacy Pharma (NDA019865), label effective 2024-12-16", CU_DM("a6a7702f-36c9-45db-b640-453dc324baee")], ["FDA", "SOTYLIZE (sotalol) oral solution — Azurity (NDA205108), label effective 2024-01-24", CU_DM("1f33f900-0777-4a92-a7f7-00cf3d57d95c")], NEML_SRC],
  dose: { tagline: "Class III antiarrhythmic beta-blocker — start in hospital on ECG; interval set by kidney function.", boxedTitle: "Life-threatening proarrhythmia", boxed: "To minimize the risk of drug-induced arrhythmia, initiate or re-initiate oral sotalol in a facility that can provide cardiac resuscitation and continuous electrocardiographic monitoring. Sotalol can cause life-threatening ventricular tachycardia associated with QT interval prolongation. If the QT interval prolongs to 500 msec or greater, reduce the dose, lengthen the dosing interval, or discontinue the drug. Calculate creatinine clearance to determine appropriate dosing. [FDA].",
    adult: [{ ind: "Ventricular arrhythmia", text: "80 mg twice daily → usual 160–320 mg/day.", calc: ["vt"] }, { ind: "AF/flutter", text: "80 mg twice daily → usually 120 mg twice daily.", calc: ["af"] }],
    child: [{ ind: "≥ about 2 y", text: "1.2 mg/kg three times daily (max 2.4 mg/kg).", calc: ["child"] }, { ind: "< 2 y", text: "Label age-factor nomogram — specialist only." }] }
});

FDB_M("rizatriptan", {
  inn: "Rizatriptan", atc: "N02CC04", cls: "Triptan (5-HT1B/1D agonist)",
  linked: ["sumatriptan", "propranolol"],
  forms: ["Tablets 10 mg (5 mg generics) [FDA].", "Orally disintegrating tablets 10 mg (5 mg generics) [FDA]."],
  moa: "5-HT1B/1D agonist — constricts cranial vessels and blocks trigeminal neuropeptide release [FDA].",
  pk: ["Half-life 2–3 h [FDA].", "Propranolol raises rizatriptan AUC by 70% [FDA].", "MAO-A inhibitors raise levels — contraindicated within 2 weeks [FDA]."],
  ind: { adult: ["Acute treatment of migraine with or without aura [FDA]."], paed: ["Acute migraine, 6–17 years [FDA]."] },
  adult: [["Migraine attack", "5 or 10 mg; repeat after at least 2 h if the headache returns; max 30 mg in 24 h [FDA]."], ["On propranolol", "5 mg only; max 3 doses (15 mg) in 24 h [FDA]."]],
  paed: { tiers: ["6–17 years, < 40 kg: 5 mg single dose [FDA].", "6–17 years, ≥ 40 kg: 10 mg single dose [FDA].", "On propranolol: ≥ 40 kg one 5 mg dose (max 5 mg/24 h); < 40 kg do not use [FDA]."], transition: "Adult dosing from 18 years.", calcNote: "Weight bands; more than one dose in 24 h not established." },
  adj: { pregnancy: "Human data insufficient [FDA].", other: "More than 4 attacks treated per 30 days: safety not established; medication-overuse headache with ≥ 10 days/month use [FDA]." },
  tox: { human: "40 mg doses caused dizziness and somnolence; syncope, bradycardia and hypertension reported [FDA].", animal: LD, manage: "Monitor ECG for at least 12 h; supportive [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Ischaemic heart disease, coronary vasospasm, other significant cardiovascular disease [FDA].", "WPW or other accessory-pathway arrhythmias; stroke or TIA; peripheral vascular disease; ischaemic bowel disease [FDA].", "Uncontrolled hypertension; hemiplegic or basilar migraine [FDA].", "Ergot or another triptan within 24 h; MAO-A inhibitor within 2 weeks [FDA].", "Hypersensitivity [FDA]."],
  ae: { common: ["Weakness/fatigue, somnolence, chest/throat/jaw pain or pressure, dizziness [FDA]."], serious: ["Myocardial ischaemia/infarction, Prinzmetal angina, arrhythmia [FDA]", "Stroke and haemorrhage; GI and peripheral ischaemia; serotonin syndrome; BP rise [FDA]"] },
  monitor: ["Cardiac evaluation before first use if several CV risk factors; BP [FDA]."],
  local: notBT("Sumatriptan has a separate monograph; the NEML lists paracetamol and ibuprofen for migraine [BT-NEML]."),
  calc: [
    { drug: "rizatriptan", indication_id: "adult", label: "Migraine attack — adult 5–10 mg", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 5, value_max: 10, unit: "mg", per: "dose" }, interval_h: null, divided_doses: 1, caps: { max_single: 10, max_daily: 30, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "tab", strength: 10, unit: "mg/tab", whole: true }, { form: "tab", strength: 5, unit: "mg/tab", whole: true }], rounding: "Whole tablets",
      flags: ["May repeat after at least 2 h; max 30 mg in 24 h", "On propranolol: 5 mg only, max 15 mg/24 h"], sources: ["FDA"] },
    { drug: "rizatriptan", indication_id: "child", label: "Migraine attack — 6–17 years, by weight", route: "PO", population: pop(72, 215.99, null, null),
      basis: "band", bands: [{ min_weight_kg: 0, max_weight_kg: 39.999, text: "5 mg single dose", daily: 5 }, { min_weight_kg: 40, max_weight_kg: 999, text: "10 mg single dose", daily: 10 }],
      dose: { value: 0, unit: "mg", per: "dose" }, interval_h: null, caps: {}, weight_basis: "actual", formulations: [{ form: "tab", strength: 5, unit: "mg/tab" }, { form: "tab", strength: 10, unit: "mg/tab" }], renal: [],
      flags: ["One dose in 24 h (repeat dosing not established)", "On propranolol: ≥ 40 kg one 5 mg dose; < 40 kg do not use"], sources: ["FDA"] }
  ],
  sources: [["Harriet Lane", "The Harriet Lane Handbook, 23rd ed. (Johns Hopkins Hospital; Elsevier 2023) — Chapter 30 Formulary and Chapter 31 Drugs in Kidney Failure; children's doses checked Dec 2026", ""], ["FDA", "MAXALT / MAXALT-MLT (rizatriptan) — Organon (NDA020864, NDA020865), label effective 2026-01-29", CU_DM("007b4644-e0e7-4863-9ae3-fe09676b3f5f")], NEML_SRC],
  dose: { tagline: "Fast triptan for a migraine attack — 10 mg, may repeat after 2 h (max 30 mg/day); 5 mg with propranolol.",
    adult: [{ ind: "Migraine attack", text: "5–10 mg; repeat ≥ 2 h; max 30 mg/24 h.", calc: ["adult"] }],
    child: [{ ind: "6–17 y", text: "< 40 kg 5 mg; ≥ 40 kg 10 mg — single dose.", calc: ["child"] }] }
});

FDB_M("primidone", {
  inn: "Primidone", atc: "N03AA03", cls: "Antiepileptic (barbiturate-related; metabolised to phenobarbital)",
  linked: ["phenobarbital", "carbamazepine", "levetiracetam", "propranolol"],
  forms: ["Tablets 50 mg and 250 mg (scored) [FDA]."],
  moa: "Primidone and its active metabolites phenobarbital and PEMA raise the seizure threshold [FDA].",
  pk: ["Converted to phenobarbital and PEMA; therapeutic primidone level 5–12 mcg/mL [FDA].", "Strong enzyme inducer through phenobarbital — lowers levels of many drugs (warfarin, hormonal contraceptives, other AEDs) [UNVERIFIED-KNOWLEDGE]."],
  ind: { adult: ["Grand mal (tonic-clonic), psychomotor and focal seizures, alone or with other AEDs [FDA]."], paed: ["Same, all ages (separate schedule under 8 years) [FDA]."] },
  adult: [["Epilepsy, no previous treatment (8 years and over)", "Days 1–3: 100–125 mg at bedtime; days 4–6: 100–125 mg twice daily; days 7–9: 100–125 mg three times daily; day 10 on: 250 mg three times daily [FDA]."], ["Maintenance", "250 mg three or four times daily; up to 5–6 tablets of 250 mg; never more than 500 mg four times daily (2 g/day) [FDA]."], ["Already on other AEDs", "Start 100–125 mg at bedtime and increase gradually as the other drug is withdrawn over at least 2 weeks [FDA]."]],
  paed: { tiers: ["Under 8 years: days 1–3 50 mg at bedtime; days 4–6 50 mg twice daily; days 7–9 100 mg twice daily; then 125–250 mg three times daily [FDA].", "Usual maintenance under 8 years: 10–25 mg/kg/day in divided doses [FDA].", "8 years and over: adult schedule [FDA]."], transition: "Adult schedule from 8 years.", calcNote: "mg/kg/day under 8 years." },
  adj: { pregnancy: "Enrol in the NAAED pregnancy registry; weigh seizure control against fetal risk [FDA].", other: "Do not stop abruptly — status epilepticus; suicidal thoughts (all AEDs) [FDA]. Blood count and chemistry every 6 months [FDA]." },
  tox: { human: "Overdose behaves like phenobarbital poisoning: CNS and respiratory depression [UNVERIFIED-KNOWLEDGE].", animal: "LD50: rat oral 1,500 mg/kg; mouse oral 280 mg/kg [PubChem].", manage: "Supportive airway care; multiple-dose activated charcoal and urinary alkalinisation are used for phenobarbital [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Porphyria [FDA].", "Hypersensitivity to phenobarbital [FDA]."],
  ae: { common: ["Ataxia and vertigo (often settle); nausea, anorexia, vomiting, fatigue, irritability, drowsiness, diplopia, nystagmus [FDA]."], serious: ["Megaloblastic anaemia (responds to folic acid) [FDA]", "Suicidal ideation; morbilliform rash; withdrawal seizures [FDA]"] },
  monitor: ["Complete blood count and SMA-12 every 6 months; seizure diary; mood; primidone and phenobarbital levels if needed [FDA]."],
  local: notBT("Phenobarbital 30 mg tablets and injection are on the NEML [BT-NEML]."),
  calc: [
    { drug: "primidone", indication_id: "start", label: "Start (8 years and over) — 100–125 mg at bedtime", route: "PO", population: pop(96, null, null, null),
      basis: "fixed", dose: { value: 100, value_max: 125, unit: "mg", per: "dose" }, interval_h: 24, caps: { max_single: 125, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "tab", strength: 50, unit: "mg/tab" }, { form: "tab", strength: 250, unit: "mg/tab" }], rounding: "Whole or half tablets",
      flags: ["Days 4–6 twice daily, days 7–9 three times daily, then 250 mg three times daily"], sources: ["FDA"] },
    { drug: "primidone", indication_id: "maint", label: "Maintenance (8 years and over) — 250 mg 8-hourly", route: "PO", population: pop(96, null, null, null),
      basis: "fixed", dose: { value: 250, unit: "mg", per: "dose" }, interval_h: 8, caps: { max_single: 500, max_daily: 2000, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "tab", strength: 250, unit: "mg/tab" }], rounding: "Whole tablets", flags: ["Usual 250 mg three or four times daily", "Max 500 mg four times daily (2 g/day)"], sources: ["FDA"] },
    { drug: "primidone", indication_id: "child", label: "Maintenance under 8 years — 10–25 mg/kg/day", route: "PO", population: pop(0, 95.99, null, null),
      basis: "mg_per_kg", dose: { value: 10, value_max: 25, unit: "mg", per: "day" }, interval_h: 8, divided_doses: 3, caps: { max_daily: 750, unit: "mg" }, weight_basis: "actual",
      formulations: [{ form: "tab", strength: 50, unit: "mg/tab" }, { form: "tab", strength: 250, unit: "mg/tab" }], rounding: "Nearest half tablet",
      flags: ["Start 50 mg at bedtime and build up over 10 days", "Label range 125–250 mg three times daily"], sources: ["FDA"] }
  ],
  sources: [["Harriet Lane", "The Harriet Lane Handbook, 23rd ed. (Johns Hopkins Hospital; Elsevier 2023) — Chapter 30 Formulary and Chapter 31 Drugs in Kidney Failure; children's doses checked Dec 2026", ""], ["FDA", "MYSOLINE (primidone) tablets — Bausch Health (NDA009170), label effective 2026-09-10", CU_DM("af593171-dabb-4ea3-b44c-89ed457b2c46")], ["PubChem", "Primidone — Non-Human Toxicity Values, PubChem (NLM)", "https://pubchem.ncbi.nlm.nih.gov/compound/Primidone"], NEML_SRC],
  dose: { tagline: "Older antiepileptic (and essential-tremor option) — start low at bedtime, build to 250 mg three times daily.",
    adult: [{ ind: "Start", text: "100–125 mg at bedtime, build up over 10 days.", calc: ["start"] }, { ind: "Maintenance", text: "250 mg 3–4 times daily (max 2 g/day).", calc: ["maint"] }],
    child: [{ ind: "< 8 y", text: "Start 50 mg at bedtime; maintenance 10–25 mg/kg/day divided.", calc: ["child"] }, { ind: "≥ 8 y", text: "Adult schedule." }] }
});

FDB_M("progesterone", {
  inn: "Progesterone", atc: "G03DA04", cls: "Progestogen (natural progesterone)",
  linked: ["medroxyprogesterone", "estradiol"],
  forms: ["Oral capsules 100, 200 mg (micronised, in peanut oil; Prometrium) [FDA].", "Vaginal insert 100 mg (Endometrin) [FDA]."],
  moa: "Transforms oestrogen-primed endometrium to secretory endometrium; supports the corpus luteum and early pregnancy [FDA].",
  pk: ["Oral capsules: take at bedtime (drowsiness, dizziness) [FDA]."],
  ind: { adult: ["Prevent endometrial hyperplasia in postmenopausal women with a uterus taking oestrogen (oral) [FDA].", "Secondary amenorrhoea (oral) [FDA].", "Luteal support in assisted reproduction, women under 35 (vaginal) [FDA]."], paed: ["Not established [FDA]."] },
  adult: [["Endometrial protection with oestrogen", "200 mg orally at bedtime for 12 days of each 28-day cycle [FDA]."], ["Secondary amenorrhoea", "400 mg orally at bedtime for 10 days [FDA]."], ["ART luteal support", "Vaginal insert 100 mg two or three times daily from the day after oocyte retrieval, up to 10 weeks [FDA]."]],
  paed: { tiers: ["Not established [FDA]."], transition: "Adults.", calcNote: "Fixed doses." },
  adj: { hepatic: "Contraindicated in liver dysfunction or disease (oral) [FDA].", pregnancy: "Vaginal product is used to support early pregnancy in ART [FDA].", other: "Capsules contain peanut oil — contraindicated in peanut allergy [FDA]. Swallow with water standing up if hard to swallow [FDA]." },
  tox: { human: "No specific overdose syndrome described [FDA].", animal: LD, manage: "Stop the drug; supportive care [FDA]." },
  contra: ["Peanut allergy (oral capsules); hypersensitivity [FDA].", "Undiagnosed abnormal genital bleeding [FDA].", "Known, suspected or past breast cancer [FDA].", "Active or past DVT/PE; active or past arterial thrombosis (stroke, MI) [FDA].", "Liver dysfunction or disease [FDA]."],
  ae: { common: ["Dizziness, drowsiness, headache, breast pain, abdominal pain or bloating, nausea [FDA]."], serious: ["Venous and arterial thromboembolism [FDA]", "Depression; visual loss (retinal thrombosis) — stop and evaluate [FDA]"] },
  monitor: ["Investigate any abnormal vaginal bleeding; yearly breast exam; mood [FDA]."],
  local: notBT("Medroxyprogesterone acetate 10 mg tablets are on the NEML [BT-NEML]."),
  calc: [
    { drug: "progesterone", indication_id: "hrt", label: "Endometrial protection — 200 mg at bedtime, days 1–12", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 200, unit: "mg", per: "dose" }, interval_h: 24, caps: { max_single: 200, max_daily: 200, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "cap", strength: 200, unit: "mg/cap" }, { form: "cap", strength: 100, unit: "mg/cap" }], rounding: "Whole capsules", flags: ["12 days of each 28-day cycle, with oestrogen", "Contains peanut oil"], sources: ["FDA"] },
    { drug: "progesterone", indication_id: "amen", label: "Secondary amenorrhoea — 400 mg at bedtime × 10 days", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 400, unit: "mg", per: "dose" }, interval_h: 24, caps: { max_single: 400, max_daily: 400, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "cap", strength: 200, unit: "mg/cap" }, { form: "cap", strength: 100, unit: "mg/cap" }], rounding: "Whole capsules", flags: ["For 10 days", "Contains peanut oil"], sources: ["FDA"] },
    { drug: "progesterone", indication_id: "art", label: "ART luteal support — vaginal 100 mg 2–3 times daily", route: "Vaginal", population: ADULT,
      basis: "fixed", dose: { value: 100, unit: "mg", per: "dose" }, interval_h: 8, caps: { max_daily: 300, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "vaginal insert", strength: 100, unit: "mg/insert" }], rounding: "Whole inserts", flags: ["Two or three times daily from the day after egg retrieval, up to 10 weeks", "Efficacy not established at 35 years and over"], sources: ["FDA"] }
  ],
  sources: [["FDA", "PROMETRIUM (progesterone) capsules — Acertis (NDA019781), label effective 2026-07-23", CU_DM("1cf237ff-c4f8-4faa-a7aa-77599c856889")], ["FDA", "ENDOMETRIN (progesterone) vaginal insert — Ferring (NDA022057), label effective 2026-07-29", CU_DM("2ba50fa9-b349-40cb-9a4b-1af8faa4ec09")], NEML_SRC],
  dose: { tagline: "Natural progesterone — 200 mg at night for 12 days/cycle with HRT; 400 mg × 10 days for amenorrhoea.",
    adult: [{ ind: "HRT endometrial protection", text: "200 mg at bedtime, 12 days per 28-day cycle.", calc: ["hrt"] }, { ind: "Secondary amenorrhoea", text: "400 mg at bedtime for 10 days.", calc: ["amen"] }, { ind: "ART luteal support", text: "100 mg vaginally 2–3 times daily.", calc: ["art"] }],
    child: [{ ind: "—", text: "Not established." }] }
});

})();
/* Brands (PharmEasy India, MedEx Bangladesh), 2026-12-09 */
(function(){ const B = {"rosuvastatin":{"IN":[["Rozutin","Knoll Healthcare Pvt Ltd","Rozutin 10Mg Strip Of 10 Tablets"],["Rosugard","Cipla Gx","Rosugard 20Mg Strip Of 10 Tablets"],["Rosubest","Cadila Pharmaceuticals Limited","Rosubest 10Mg Strip Of 10 Tablets"]],"BD":[["RoZenon","Synovia Pharma PLC","10 mg"],["Rosunaaf","Naafco Pharma PLC","10 mg"]],"src":["https://pharmeasy.in/online-medicine-order/rozutin-10mg-tablet-109961","https://pharmeasy.in/online-medicine-order/rosugard-20mg-strip-of-10-tablets-3683505","https://pharmeasy.in/online-medicine-order/rosubest-10mg-tablet-5654","https://medex.com.bd/brands/37357/rozenon-20-mg-tablet","https://medex.com.bd/brands/36495/rosunaaf-10-mg-tablet"]},"sotalol":{"IN":[["Sotalar","Cipla Limited","Sotalar 40Mg Strip Of 10 Tablets"],["Sotar","Chemo Healthcare Pvt Ltd","Sotar 40Mg Strip Of 10 Tablets"]],"BD":[["Sotalex","UniMed UniHealth Pharmaceuticals Ltd","80 mg"]],"src":["https://pharmeasy.in/online-medicine-order/sotalar-40mg-tablet-6582","https://pharmeasy.in/online-medicine-order/sotar-40mg-strip-of-10-tablets-4505379","https://medex.com.bd/brands/2452/sotalex-80-mg-tablet"]},"pravastatin":{"IN":[],"BD":[["Pravalip","Navana Pharmaceuticals Ltd","10 mg"]],"src":["https://medex.com.bd/brands/33749/pravalip-10-mg-tablet"]},"rizatriptan":{"IN":[["Rizatop","Healing Pharma India Pvt Ltd","Rizatop 10Mg Strip Of 10 Tablets"],["Rizact","Cipla Limited","Rizact 5Mg Strip Of 4 Tablets"],["Rizanet","Sun Pharma","Rizanet 10Mg Orally Disintegrating Strip"]],"BD":[["Rizamig","Healthcare Pharmaceuticals Ltd","5 mg"],["Rizat","ACME Laboratories Ltd","5 mg"]],"src":["https://pharmeasy.in/online-medicine-order/rizatop-10mg-strip-of-10-tablets-3554211","https://pharmeasy.in/online-medicine-order/rizact-5mg-tablet-6336","https://pharmeasy.in/online-medicine-order/rizanet-10mg-oral-disinte-strips-1-s-210756","https://medex.com.bd/brands/10787/rizamig-5-mg-tablet","https://medex.com.bd/brands/10788/rizat-5-mg-tablet"]},"primidone":{"IN":[["Prolet","Alteus Biogenics Pvt Ltd","Prolet 25Mg Strip Of 15 Tablets"],["Mysoline","Abbott Healthcare Pvt Ltd","Mysoline 250Mg Strip Of 10 Tablets"],["Tremidon","Intas Pharmaceuticals Ltd","Tremidon 50Mg Strip Of 10 Tablets"]],"BD":[["Rimidon","Beacon Pharmaceuticals PLC","50 mg"]],"src":["https://pharmeasy.in/online-medicine-order/prolet-25mg-strip-of-15-tablets-3046513","https://pharmeasy.in/online-medicine-order/mysoline-250mg-tablet-217","https://pharmeasy.in/online-medicine-order/tremidon-50mg-strip-of-10-tablets-3055481","https://medex.com.bd/brands/33233/rimidon-50-mg-tablet"]},"progesterone":{"IN":[["Gestcure","Avighna Medicare Pvt Ltd","Gestcure 200Mg Sr Strip Of 10 Tablets"],["Gestoford","Leeford Healthcare Ltd","Gestoford 200Mg Strip Of 10 Oral/Vaginal/Rectal Capsules"],["Susten","Sun Pharma","Susten 8% Tube Of 1.35Gm Vaginal Gel"]],"BD":[],"src":["https://pharmeasy.in/online-medicine-order/gestcure-200mg-strip-of-10-tablets-3553906","https://pharmeasy.in/online-medicine-order/gestoford-200mg-capsule-16370","https://pharmeasy.in/online-medicine-order/susten-8-gel-1-35gm-169380"]}};
  Object.entries(B).forEach(([id,b]) => { if (window.FDB && window.FDB[id] && !((window.FDB[id].brands||{}).IN||[]).length) window.FDB[id].brands = b; }); })();
