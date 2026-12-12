/* Clinical Disease Guide — Drug monograph database, batch FX-81 (12 Dec 2026): digitoxin, phenprocoumon, dihydralazine, opipramol, pipamperone.
   No US or UK labels exist. Sources: German Fachinformation (translated, tag EU-SmPC).
   Research copies in _work/research/intl2/. Same rules as js/fdb-a2.js. Uses FDB_M from js/fdb-a2.js (must load after it). */
(function () { // FX-81 scope
const NEML_SRC = ["BT-NEML", "National Essential Medicines List 2025 — Ministry of Health, Bhutan", ""];
const notBT = (alt) => ({ neml: "Not on the Bhutan NEML 2025 [BT-NEML]." + (alt ? " " + alt : ""), strengths: "Not available through the Bhutan formulary.", stg: "Not in Bhutan STG 2024 [BT-STG]." });
const LD = "Animal LD50: Not established in primary source. [NEP]";
const pop = (a, b, w1, w2) => ({ min_age_months: a, max_age_months: b, min_weight_kg: w1, max_weight_kg: w2 });
const ADULT = pop(216, null, null, null);
const EU = (t, url, rev) => ["EU-SmPC", t + " — " + rev, url];
const FI = "Fachinfo-Service (Germany)";

FDB_M("digitoxin", {
  inn: "Digitoxin", atc: "C01AA04", cls: "Cardiac glycoside (long-acting)",
  linked: ["digoxin"],
  forms: ["Tablets 0.07 mg (Digitoxin AWD 0,07), 0.1 mg; injection 0.1 mg/mL (Digimerck) [EU-SmPC]."],
  moa: "Cardiac glycoside: positive inotrope, slows AV conduction [UNVERIFIED-KNOWLEDGE].",
  pk: ["Elimination half-life about 7–8 days; renal impairment alone has little effect (compensated by hepatic metabolism and faecal loss); dialysis removes very little (highly protein-bound) [EU-SmPC].", "Therapeutic steady-state serum level usually 10–30 ng/mL; > 35 ng/mL may be toxic — sample before the daily dose [EU-SmPC]."],
  ind: { adult: ["Manifest chronic heart failure due to systolic dysfunction; atrial fibrillation/flutter with fast ventricular rate; paroxysmal atrial fibrillation/flutter [EU-SmPC]."], paed: ["Not covered here [NEP]."] },
  adult: [["Medium-speed loading", "0.2–0.3 mg a day for 3 days (e.g. > 60 y: 0.07 mg three times daily; < 60 y: 0.1 mg three times daily) [EU-SmPC]."], ["Maintenance (from day 4)", "0.07–0.1 mg once daily (> 60 y usually 0.07 mg; < 60 y 0.1 mg) [EU-SmPC]."], ["Switching from digoxin", "Pause 2 days (3 or more days if renal function is impaired) before starting digitoxin [EU-SmPC]."], ["How", "After a meal, swallowed whole; check need periodically by controlled withdrawal [EU-SmPC]."]],
  paed: { tiers: ["Not covered here [NEP]."], transition: "Adults.", calcNote: "Fixed-dose maintenance calculator." },
  adj: { renal: "Little effect alone; check need and reduce dose if GFR < 10 mL/min, especially at the start [EU-SmPC].", hepatic: "Levels rise in hepatic failure; combined hepatic and renal failure — reduce dose [EU-SmPC].", preg: "No harm signal; monitor closely, needs may rise late in pregnancy and fall after birth; passes into breast milk — stop breast-feeding as a precaution [EU-SmPC].", other: "IV calcium contraindicated; hypokalaemia, hypomagnesaemia, hypercalcaemia raise toxicity; spironolactone and other glycosides interfere with level assays [EU-SmPC]." },
  tox: { human: "Cardiac (any arrhythmia, AV block), GI and CNS toxicity; acute overdose — hyperkalaemia [EU-SmPC].", animal: LD, manage: "Digitalis antidote (digoxin-specific antibody fragments); glucose–insulin for hyperkalaemia; forced diuresis and dialysis ineffective; haemoperfusion can lower body load [EU-SmPC]." },
  contra: ["Hypersensitivity to digitoxin or other glycosides; suspected digitalis toxicity; ventricular tachycardia or fibrillation; 2nd/3rd degree AV block or sick sinus (unless paced); planned electrical cardioversion; accessory pathways (WPW); carotid sinus syndrome; hypokalaemia; hypercalcaemia; hypomagnesaemia; HOCM; thoracic aortic aneurysm; concurrent IV calcium [EU-SmPC]."],
  ae: { common: ["Arrhythmias — ventricular ectopics, bigeminy, AV block [EU-SmPC].", "Nausea, vomiting, anorexia; visual disturbance (colour vision) [UNVERIFIED-KNOWLEDGE]."], serious: ["Life-threatening arrhythmias in toxicity [EU-SmPC]"] },
  monitor: ["Serum digitoxin, potassium, magnesium, calcium, ECG [EU-SmPC].", "Extra care: elderly, thyroid disease (reduce in hypothyroidism), acute MI, myocarditis, cor pulmonale, hypoxaemia, glycoside use in previous 2 weeks [EU-SmPC]."],
  local: notBT("Digoxin is the NEML cardiac glycoside [UNVERIFIED-KNOWLEDGE]."),
  calc: [
    { drug: "digitoxin", indication_id: "maint", label: "Heart failure / AF rate control — maintenance 0.07 mg once daily (> 60 y; < 60 y usually 0.1 mg)", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 0.07, unit: "mg", per: "dose" }, interval_h: 24, caps: { max_single: 0.1, max_daily: 0.1, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "tablet", strength: 0.07, unit: "mg" }], rounding: "Whole tablet", renal_note: "Renal impairment alone changes little; GFR < 10 mL/min — check need, reduce.", flags: ["Half-life 7–8 days — toxicity lasts long", "Keep potassium and magnesium normal; never IV calcium"], sources: ["EU-SmPC"] }
  ],
  sources: [EU("Digitoxin AWD 0,07 Tabletten (Germany) — Fachinformation, translated from German", "https://fachinfo.de/pdf/002799", "Feb 2018 (" + FI + ")"), NEML_SRC],
  dose: { tagline: "Long-acting cardiac glycoside used in Germany instead of digoxin — load 3 days, then 0.07–0.1 mg once daily.",
    cautionTitle: "Narrow therapeutic range",
    caution: "Because of the narrow therapeutic range of digitoxin, careful monitored titration to the individual therapeutic dose is necessary. In digitalised patients any arrhythmia should be regarded as digitalis-induced until disproved by a withdrawal trial or serum level [EU-SmPC, translated].",
    adult: [{ ind: "Maintenance", text: "0.07–0.1 mg OD after 3-day load.", calc: ["maint"] }],
    child: [{ ind: "—", text: "Not covered." }] }
});

FDB_M("phenprocoumon", {
  inn: "Phenprocoumon", atc: "B01AA04", cls: "Vitamin K antagonist (coumarin)",
  linked: ["warfarin", "acenocoumarol", "heparin", "phytomenadione"],
  forms: ["Tablets 3 mg (Marcumar and generics) [EU-SmPC]."],
  moa: "Vitamin K antagonist; anticoagulant effect starts after about 36–72 h [EU-SmPC].",
  pk: ["High bioavailability; metabolised by CYP2C9 and CYP3A4; very long half-life (days) [EU-SmPC; half-life figure UNVERIFIED-KNOWLEDGE].", "Crosses the placenta and passes into breast milk [EU-SmPC]."],
  ind: { adult: ["Treatment and prophylaxis of thrombosis and embolism; long-term treatment after MI when thromboembolic risk is high [EU-SmPC]."], paed: ["Under 14: little experience — caution and frequent INR [EU-SmPC]."] },
  adult: [["Start (normal INR)", "Day 1: 6–9 mg (2–3 tablets); day 2: 6 mg (2 tablets); INR from day 3 [EU-SmPC]."], ["From day 3 by INR", "INR below range: 4.5 mg; in range: 3 mg; INR > 3.5: 1.5 mg; INR > 4.5: no dose [EU-SmPC]."], ["Maintenance", "Usually 1.5–4.5 mg a day; check INR at least every 3–4 weeks when stable, more often with medication changes [EU-SmPC]."], ["Targets", "INR 2.0–3.0 for most indications (VTE, AF, MI, bioprosthetic valve); 2.0–3.5 for mechanical valves [EU-SmPC]."], ["Acute VTE", "Start with heparin; overlap until INR in range [EU-SmPC]."], ["Elderly (> 75 y)", "Usually need lower doses [EU-SmPC]."]],
  paed: { tiers: ["Insufficient experience under 14 [EU-SmPC]."], transition: "—", calcNote: "INR-guided — no fixed calculator." },
  adj: { renal: "Manifest renal insufficiency: contraindicated [EU-SmPC].", hepatic: "Severe liver parenchymal disease: contraindicated [EU-SmPC].", preg: "Contraindicated in pregnancy (birth defects, fetal death) except absolute need with life-threatening heparin intolerance; effective contraception during and for 3 months after [EU-SmPC].", other: "Very many interactions — check INR more often when any drug is started, changed or stopped [EU-SmPC]." },
  tox: { human: "Over-anticoagulation and bleeding; massive acute ingestion — capillary toxicity with cerebral oedema in first 24 h, then bleeding [EU-SmPC].", animal: LD, manage: "Reduce dose for mild excess (avoid vitamin K for minor bleeding); vitamin K1 for significant overdose; replace factors for serious bleeding [EU-SmPC; factor replacement UNVERIFIED-KNOWLEDGE]." },
  contra: ["Hypersensitivity; bleeding risk outweighing benefit (haemorrhagic diathesis, severe liver disease, manifest renal failure, severe thrombocytopenia); recent stroke, endocarditis, pericarditis, cerebral aneurysm, dissecting aortic aneurysm, GI ulcers, eye surgery, bleeding-risk retinopathy, CNS trauma or surgery; purple toes on treatment; cavernous lung TB; after urological surgery while haematuria persists; extensive open wounds; pregnancy (with one exception) [EU-SmPC]."],
  ae: { common: ["Bleeding (gums, nose, haematuria, bruising) [UNVERIFIED-KNOWLEDGE]."], serious: ["Major bleeding [EU-SmPC]", "Skin necrosis at the start of therapy — stop and switch to heparin [EU-SmPC]", "Calciphylaxis (mainly dialysis patients) [EU-SmPC]", "Hepatitis [EU-SmPC]"] },
  monitor: ["INR daily or alternate days at the start; then at least every 3–4 weeks [EU-SmPC]."],
  local: notBT("Warfarin is the NEML vitamin K antagonist [UNVERIFIED-KNOWLEDGE]."),
  calc: [],
  sources: [EU("Marcumar 3 mg Tabletten (Germany) — Fachinformation, translated from German", "https://www.fachinfo.de/pdf/003056", "Jun 2026 (" + FI + ")"), NEML_SRC],
  dose: { tagline: "Long-acting coumarin used in Germany, Austria and Switzerland — INR-guided, usually 1.5–4.5 mg a day.",
    cautionTitle: "Pregnancy",
    caution: "Based on human experience, phenprocoumon given during pregnancy can cause birth defects and fetal death. Women of childbearing potential taking Marcumar must use effective contraception during treatment and for three months after the last dose; women planning pregnancy should be switched to a safer alternative beforehand [EU-SmPC, translated].",
    adult: [{ ind: "Anticoagulation", text: "Day 1 6–9 mg, day 2 6 mg, then by INR (1.5–4.5 mg/day)." }],
    child: [{ ind: "< 14 y", text: "Little experience." }] }
});

FDB_M("dihydralazine", {
  inn: "Dihydralazine", atc: "C02DB01", cls: "Direct arteriolar vasodilator (hydrazinophthalazine)",
  linked: ["hydralazine", "labetalol", "methyldopa"],
  forms: ["Tablets 25 mg (Nepresol) and 50 mg (forte) as sulfate; powder for injection 25 mg as mesilate (Nepresol Inject) [EU-SmPC]."],
  moa: "Direct arteriolar vasodilator; reflex tachycardia and renin activation [EU-SmPC].",
  pk: ["Metabolised by acetylation — slow acetylators have higher levels and more lupus risk [EU-SmPC]."],
  ind: { adult: ["Hypertension, especially with renal involvement or malignant course, preferably combined [EU-SmPC].", "Hypertensive disorders of pregnancy (pre-eclampsia, eclampsia), preferably with a beta-blocker [EU-SmPC]."], paed: ["Not suitable for children [EU-SmPC]."] },
  adult: [["Oral", "Start 12.5 mg twice daily; slowly increase to 25 mg twice daily; lowest effective maintenance dose. Max 100 mg/day; without acetylator status do not exceed 50 mg/day [EU-SmPC]."], ["IM", "12.5–25 mg per dose [EU-SmPC]."], ["IV", "6.25–12.5 mg slowly over 2 min; repeat no sooner than 20–30 min with BP and pulse monitoring; or infusion up to 100 mg/24 h (PVC-free set; dilute in saline or 5% sorbitol, not glucose) [EU-SmPC]."]],
  paed: { tiers: ["Not suitable [EU-SmPC]."], transition: "Adults.", calcNote: "Fixed-dose calculators." },
  adj: { renal: "Severe renal impairment: special caution [EU-SmPC].", hepatic: "Severe hepatic impairment: special caution [EU-SmPC].", preg: "Contraindicated in the first trimester; later only if compelling; passes into breast milk — do not breast-feed [EU-SmPC].", other: "Additive hypotension with other antihypertensives, diazoxide, hypnotics, tricyclics, MAOIs, neuroleptics, alcohol [EU-SmPC]." },
  tox: { human: "Marked tachycardia, hypotension, nausea, dizziness, sweating, oliguria to collapse; myocardial ischaemia, arrhythmias; reduced consciousness, tremor, seizures, hypothermia [EU-SmPC].", animal: LD, manage: "No specific antidote; supportive care [EU-SmPC]." },
  contra: ["Hypersensitivity to dihydralazine or hydralazine; idiopathic or drug-induced lupus; aortic aneurysm; heart valve stenosis; hypertrophic cardiomyopathy; isolated right heart failure from pulmonary hypertension; first trimester [EU-SmPC]."],
  ae: { common: ["Orthostatic hypotension, oedema from salt and water retention, GI upset, flushing [EU-SmPC].", "Tachycardia, palpitations, angina — especially at start and as monotherapy [EU-SmPC]."], serious: ["Lupus-like syndrome after long-term use (slow acetylators, renal failure) [EU-SmPC]", "Agranulocytosis (very rare); hepatitis [EU-SmPC]"] },
  monitor: ["Give a beta-blocker with or before dihydralazine; obligatory in CHD or tachycardia [EU-SmPC].", "HLA-DR4 before, ANA during long-term therapy; regular blood counts [EU-SmPC]."],
  local: notBT("Hydralazine is the NEML equivalent [UNVERIFIED-KNOWLEDGE]."),
  calc: [
    { drug: "dihydralazine", indication_id: "po", label: "Hypertension — 12.5 mg twice daily to start, up to 25 mg twice daily (max 50 mg/day without acetylator status)", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 12.5, unit: "mg", per: "dose" }, interval_h: 12, caps: { max_single: 50, max_daily: 100, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "tablet", strength: 25, unit: "mg" }, { form: "tablet", strength: 50, unit: "mg" }], rounding: "Half tablet", flags: ["Combine with a beta-blocker", "> 50 mg/day only if acetylator status known (lupus risk)"], sources: ["EU-SmPC"] },
    { drug: "dihydralazine", indication_id: "iv", label: "Severe hypertension / pre-eclampsia — 6.25–12.5 mg slow IV over 2 min, repeat ≥ 20–30 min", route: "IV", population: ADULT,
      basis: "fixed", dose: { value: 6.25, unit: "mg", per: "dose" }, interval_h: 0.5, caps: { max_single: 12.5, max_daily: 100, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "powder for injection", strength: 25, unit: "mg" }], rounding: "Quarter to half ampoule", flags: ["Continuous BP and pulse monitoring", "Max 50 mg/day without acetylator status"], sources: ["EU-SmPC"] }
  ],
  sources: [EU("Nepresol / Nepresol forte Tabletten (Germany) — Fachinformation, translated from German", "https://www.teofarmasrl.it/wp-content/uploads/2021/01/DE_NepresolN.-forte-spcde-06_2015.pdf", "Jun 2015 (Teofarma)"), EU("Nepresol Inject (Germany) — Fachinformation, translated from German", "https://www.teofarmasrl.it/wp-content/uploads/2021/01/DE_Nepresol-inject_spcde-06_2015.pdf", "Jun 2015 (Teofarma)"), NEML_SRC],
  dose: { tagline: "Hydralazine relative for hypertension and pre-eclampsia — 12.5–25 mg twice daily orally, or small slow IV doses.",
    cautionTitle: "Acetylator status and lupus",
    caution: "The maximum daily dose is 100 mg dihydralazine. Without determining acetylator status, daily doses of 50 mg should not be exceeded. After long-term therapy a lupus-erythematosus-like syndrome can occur, especially in slow acetylators and advanced renal failure [EU-SmPC, translated].",
    adult: [{ ind: "Hypertension", text: "12.5 mg BD → 25 mg BD.", calc: ["po"] }, { ind: "Severe HTN / pre-eclampsia", text: "6.25–12.5 mg slow IV.", calc: ["iv"] }],
    child: [{ ind: "—", text: "Not suitable." }] }
});

FDB_M("opipramol", {
  inn: "Opipramol (dihydrochloride)", atc: "N06AA05", cls: "Tricyclic anxiolytic",
  linked: ["amitriptyline", "pregabalin", "sertraline"],
  forms: ["Film-coated tablets 50, 100, 150 mg (Insidon and generics) [EU-SmPC]."],
  moa: "Tricyclic with sigma-receptor and antihistamine activity; anxiolytic rather than antidepressant [UNVERIFIED-KNOWLEDGE].",
  pk: ["Effect builds gradually — take regularly for at least 2 weeks [EU-SmPC]."],
  ind: { adult: ["Generalised anxiety disorder; somatoform disorders [EU-SmPC]."], paed: ["Not recommended under 18 [EU-SmPC]."] },
  adult: [["Usual", "50 mg morning, 50 mg midday and 100 mg evening [EU-SmPC]."], ["Range", "Reduce to 50–100 mg once daily in the evening, or increase up to 100 mg three times daily [EU-SmPC]."], ["Duration", "At least 2 weeks; average 1–2 months; do not stop abruptly [EU-SmPC]."]],
  paed: { tiers: ["Not recommended under 18 [EU-SmPC]."], transition: "Adults.", calcNote: "Fixed-dose calculator." },
  adj: { renal: "Manifest kidney disease: should not be used [EU-SmPC].", hepatic: "Manifest liver disease: should not be used [EU-SmPC].", preg: "Isolated reports of fetal developmental disorders — caution, especially first trimester [EU-SmPC].", other: "Never with MAOIs; QT-prolonging and hypokalaemia-causing drugs; CNS depressants, alcohol; thyroid hormones [EU-SmPC]." },
  tox: { human: "Drowsiness or agitation, coma, seizures, arrhythmia, AV block, hypotension, shock, respiratory depression, rarely cardiac arrest [EU-SmPC].", animal: LD, manage: "No antidote; decontaminate, hospital care with cardiac monitoring for at least 72 h [EU-SmPC]." },
  contra: ["Hypersensitivity; acute alcohol, hypnotic, analgesic or psychotropic intoxication; acute urinary retention; acute delirium; untreated angle-closure glaucoma; prostatic hyperplasia with residual urine; paralytic ileus; high-grade AV block or diffuse conduction disorders; MAOIs [EU-SmPC]."],
  ae: { common: ["Tiredness, dry mouth, dizziness, orthostatic hypotension [UNVERIFIED-KNOWLEDGE]."], serious: ["Neutropenia, agranulocytosis (very rare) [EU-SmPC]", "QT prolongation, conduction disorders [EU-SmPC]", "Seizures [EU-SmPC]"] },
  monitor: ["ECG in first-degree AV block or conduction disease; potassium [EU-SmPC].", "Blood count, especially with fever or sore throat [EU-SmPC].", "Avoid in epilepsy or lowered seizure threshold [EU-SmPC]."],
  local: notBT("Sertraline (SSRI) is a first-line NEML-type alternative for generalised anxiety [UNVERIFIED-KNOWLEDGE]."),
  calc: [
    { drug: "opipramol", indication_id: "adult", label: "Generalised anxiety / somatoform disorder — 50 mg morning and midday, 100 mg evening (adult)", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 50, unit: "mg", per: "dose" }, interval_h: 8, caps: { max_single: 100, max_daily: 300, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "tablet", strength: 50, unit: "mg" }, { form: "tablet", strength: 100, unit: "mg" }], rounding: "Whole tablet", flags: ["Evening dose usually 100 mg", "Never with MAOIs; not in high-grade AV block"], sources: ["EU-SmPC"] }
  ],
  sources: [EU("Opipramol-neuraxpharm 50/100/150 mg Filmtabletten (Germany) — Fachinformation, translated from German", "https://fachinfo.de/pdf/021390", "Jun 2024 (" + FI + ")"), NEML_SRC],
  dose: { tagline: "Tricyclic anxiolytic widely used in Germany for generalised anxiety and somatoform disorders — 200 mg a day in three doses.",
    cautionTitle: "Cardiac conduction",
    caution: "Do not use with pre-existing higher-grade AV block or diffuse supraventricular or ventricular conduction disorders, or with MAO inhibitors. Patients with first-degree AV block or other conduction disorders should only be treated under close ECG monitoring [EU-SmPC, translated].",
    adult: [{ ind: "Anxiety / somatoform", text: "50–50–100 mg; range 50–300 mg/day.", calc: ["adult"] }],
    child: [{ ind: "< 18 y", text: "Not recommended." }] }
});

FDB_M("pipamperone", {
  inn: "Pipamperone", atc: "N05AD05", cls: "Low-potency butyrophenone antipsychotic",
  linked: ["melperone", "haloperidol", "quetiapine"],
  forms: ["Tablets 40 mg and 120 mg; oral solution 20 mg/5 mL (Dipiperon, Pipamperon-neuraxpharm) [EU-SmPC]."],
  moa: "Low-potency butyrophenone with strong 5-HT2 antagonism; sedating [UNVERIFIED-KNOWLEDGE].",
  pk: ["Not detailed here [NEP]."],
  ind: { adult: ["Low-potency neuroleptic for sleep disturbance, especially in geriatric patients, and psychomotor agitation [EU-SmPC]."], paed: ["Children: weight-based; limited data [EU-SmPC]."] },
  adult: [["Sleep disturbance", "Often 40 mg is enough [EU-SmPC]."], ["Agitation", "Start 40 mg three times daily; up to 120 mg three times daily (do not exceed) [EU-SmPC]."], ["Elderly", "Start at half the adult dose; usual 20–40 mg three times daily with BP checks [EU-SmPC]."]],
  paed: { tiers: ["Under 14: start 1 mg/kg/day, increase by 1 mg/kg/day; usually 2–4 mg/kg/day, max 6 mg/kg/day, in 3 divided doses (use the solution) [EU-SmPC].", "Adolescents: reduced doses as for elderly [EU-SmPC].", "Usually no longer than 6 weeks within an overall treatment plan [EU-SmPC]."], transition: "Adult dosing from 18.", calcNote: "Child calculator uses 1 mg/kg/day starting dose divided three times daily." },
  adj: { preg: "Contraindicated in pregnancy and breast-feeding [EU-SmPC].", other: "QT-prolonging and hypokalaemia-causing drugs; CNS depressants and alcohol [EU-SmPC]." },
  tox: { human: "EPS, agitation to seizures, hypotension, tachycardia, somnolence; torsades de pointes, cardiorespiratory arrest, coma, cerebral oedema [EU-SmPC].", animal: LD, manage: "Supportive with ECG monitoring [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Hypersensitivity to pipamperone or other butyrophenones; CNS depression (coma, intoxication with alcohol, hypnotics, analgesics, psychotropics); basal-ganglia disease such as Parkinson disease; pregnancy and breast-feeding [EU-SmPC]."],
  ae: { common: ["Somnolence, EPS, hypotension [UNVERIFIED-KNOWLEDGE]."], serious: ["Sudden unexplained death with antipsychotics [EU-SmPC]", "QT prolongation [EU-SmPC]", "Neuroleptic malignant syndrome [EU-SmPC]", "Higher mortality in elderly people with dementia — not licensed for dementia-related behaviour [EU-SmPC]"] },
  monitor: ["ECG, potassium, magnesium; caution in cardiac disease, bradycardia, orthostasis [EU-SmPC].", "Review the need regularly [EU-SmPC]."],
  local: notBT(),
  calc: [
    { drug: "pipamperone", indication_id: "adult", label: "Agitation — 40 mg three times daily to start (adult; max 120 mg three times daily)", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 40, unit: "mg", per: "dose" }, interval_h: 8, caps: { max_single: 120, max_daily: 360, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "tablet", strength: 40, unit: "mg" }, { form: "oral solution", strength: 4, unit: "mg/mL" }], rounding: "Whole tablet", flags: ["Elderly: half dose, check BP", "Not for dementia-related behaviour"], sources: ["EU-SmPC"] },
    { drug: "pipamperone", indication_id: "child", label: "Child < 14 y — start 1 mg/kg/day in 3 doses (≈ 0.33 mg/kg per dose), increase by 1 mg/kg/day; max 6 mg/kg/day", route: "PO", population: pop(36, 168, 10, null),
      basis: "mg_per_kg", dose: { value: 0.33, unit: "mg", per: "kg" }, interval_h: 8, caps: { max_single: 40, max_daily: 120, unit: "mg" }, weight_basis: "actual",
      formulations: [{ form: "oral solution", strength: 4, unit: "mg/mL" }], rounding: "0.5 mL", flags: ["Use the 20 mg/5 mL solution", "Usually ≤ 6 weeks"], sources: ["EU-SmPC"] }
  ],
  sources: [EU("Pipamperon-neuraxpharm 40 mg / 120 mg Tabletten (Germany) — Fachinformation, translated from German", "https://fachinfo.de/pdf/021396", "Apr 2018 (" + FI + ")"), EU("Pipamperon-neuraxpharm Saft 20 mg/5 ml (Germany) — Fachinformation, translated from German", "https://www.fachinfo.de/fi/pdf/023913/pipamperon-neuraxpharm-saft", "Jul 2022 (" + FI + ")"), NEML_SRC],
  dose: { tagline: "Sedating low-potency butyrophenone for sleep disturbance and agitation — 40 mg up to three times daily.",
    cautionTitle: "Elderly with dementia",
    caution: "Data from two large observational studies showed that elderly people with dementia treated with conventional (typical) antipsychotics have a slightly increased risk of death. Pipamperone is not licensed for behavioural disturbances associated with dementia [EU-SmPC, translated].",
    adult: [{ ind: "Agitation / insomnia", text: "40 mg (sleep) to 40 mg TDS; max 360 mg/day.", calc: ["adult"] }],
    child: [{ ind: "< 14 y", text: "1 → 2–4 mg/kg/day in 3 doses (max 6).", calc: ["child"] }] }
});

})();
/* Brands — not yet checked for this batch; left empty */
(function(){ const B = {};
  Object.entries(B).forEach(([id,b]) => { if (window.FDB && window.FDB[id] && !((window.FDB[id].brands||{}).IN||[]).length) window.FDB[id].brands = b; }); })();
