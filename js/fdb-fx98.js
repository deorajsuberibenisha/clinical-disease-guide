/* Clinical Disease Guide — Drug monograph database, batch FX-98 (12 Dec 2026): triflusal, imidapril, vinpocetine, clenbuterol (with ambroxol), somatorelin.
   No US or UK labels exist. Sources: Spanish CIMA fichas técnicas and German Fachinformation (translated, tag EU-SmPC).
   Research copies in _work/research/intl3/. Same rules as js/fdb-a2.js. Uses FDB_M from js/fdb-a2.js (must load after it). */
(function () { // FX-98 scope
const NEML_SRC = ["BT-NEML", "National Essential Medicines List 2025 — Ministry of Health, Bhutan", ""];
const notBT = (alt) => ({ neml: "Not on the Bhutan NEML 2025 [BT-NEML]." + (alt ? " " + alt : ""), strengths: "Not available through the Bhutan formulary.", stg: "Not in Bhutan STG 2024 [BT-STG]." });
const LD = "Animal LD50: Not established in primary source. [NEP]";
const pop = (a, b, w1, w2) => ({ min_age_months: a, max_age_months: b, min_weight_kg: w1, max_weight_kg: w2 });
const ADULT = pop(216, null, null, null);
const EU = (t, url, rev) => ["EU-SmPC", t + " — " + rev, url];
const FI = "Fachinfo-Service (Germany)";
const CI = "CIMA — AEMPS (Spain)", CU = n => "https://cima.aemps.es/cima/pdfs/ft/" + n + "/FT_" + n + ".pdf";

FDB_M("triflusal", {
  inn: "Triflusal", atc: "B01AC18", cls: "Antiplatelet (fluorinated salicylate)",
  linked: ["aspirin", "clopidogrel", "dipyridamole"],
  forms: ["Capsules 300 mg (Disgren and generics, Spain) [EU-SmPC]."],
  moa: "Irreversible platelet cyclo-oxygenase inhibitor; main metabolite HTB also inhibits phosphodiesterase [UNVERIFIED-KNOWLEDGE].",
  pk: ["Main metabolite HTB has a long half-life and is not removed by haemodialysis [EU-SmPC]."],
  ind: { adult: ["Secondary prevention after a first coronary or cerebrovascular ischaemic event: myocardial infarction, stable or unstable angina, non-haemorrhagic stroke or TIA; reducing graft occlusion after CABG [EU-SmPC]."], paed: ["Not established under 18 [EU-SmPC]."] },
  adult: [["Usual (adults and elderly)", "600 mg daily as one dose or divided, or 900 mg daily divided, preferably with meals [EU-SmPC]."], ["Renal or hepatic impairment", "Limited experience — start with special care; no change on haemodialysis [EU-SmPC]."]],
  paed: { tiers: ["Not established under 18 years [EU-SmPC]."], transition: "Adults.", calcNote: "No child calculator." },
  adj: { renal: "Care at start; no adjustment on haemodialysis [EU-SmPC].", hepatic: "Care at start [EU-SmPC].", preg: "No human data; avoid especially in the third trimester (salicylate class) [UNVERIFIED-KNOWLEDGE].", other: "Anticoagulants, other antiplatelets and NSAIDs raise bleeding risk [EU-SmPC]." },
  tox: { human: "Only with very high doses: salicylate-type toxicity [EU-SmPC].", animal: LD, manage: "Stop drug; symptomatic and supportive [EU-SmPC]." },
  contra: ["Hypersensitivity to triflusal or other salicylates; active peptic ulcer or history of complicated ulcer; active bleeding [EU-SmPC]."],
  ae: { common: ["Dyspepsia, abdominal pain, nausea; headache [EU-SmPC]."], serious: ["Gastrointestinal and other bleeding [EU-SmPC]", "Confusion, seizures (uncommon) [EU-SmPC]"] },
  monitor: ["Caution with bleeding risk from trauma or disease; stop before surgery [EU-SmPC]."],
  local: notBT("Aspirin is the NEML antiplatelet [UNVERIFIED-KNOWLEDGE]."),
  calc: [
    { drug: "triflusal", indication_id: "adult", label: "Secondary prevention — 600 mg daily (300 mg twice) or 900 mg daily divided (adult)", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 300, unit: "mg", per: "dose" }, interval_h: 12, caps: { max_single: 600, max_daily: 900, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "capsule", strength: 300, unit: "mg" }], rounding: "Whole capsule", flags: ["With meals", "Not with active ulcer or bleeding"], sources: ["EU-SmPC"] }
  ],
  sources: [EU("Triflusal Abamed 300 mg cápsulas (Spain) — ficha técnica, translated from Spanish", CU("65246"), "Sep 2014 (" + CI + ")"), NEML_SRC],
  dose: { tagline: "Salicylate-type antiplatelet used in Spain — 600 mg daily (or 900 mg divided) after heart attack or stroke.",
    cautionTitle: "Bleeding",
    caution: "Although triflusal produced a low incidence of bleeding complications in clinical studies, it should be used with caution in patients at risk of bleeding from trauma or other pathological conditions. Contraindicated with active peptic ulcer, a history of complicated ulcer, or active bleeding [EU-SmPC, translated].",
    adult: [{ ind: "Secondary prevention", text: "600 mg/day (single or divided) or 900 mg/day divided.", calc: ["adult"] }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("imidapril", {
  inn: "Imidapril (hydrochloride)", atc: "C09AA16", cls: "ACE inhibitor",
  linked: ["enalapril", "ramipril", "perindopril"],
  forms: ["Tablets 5 mg, 10 mg, 20 mg (Tanatril and generics) [EU-SmPC]."],
  moa: "Prodrug converted to imidaprilat, an ACE inhibitor [EU-SmPC].",
  pk: ["Imidapril and imidaprilat are excreted mainly by the kidneys [EU-SmPC]."],
  ind: { adult: ["Essential hypertension in adults [EU-SmPC]."], paed: ["Not established [NEP]."] },
  adult: [["Start", "5 mg once daily [EU-SmPC]."], ["Titrate", "After ≥ 3 weeks increase to 10 mg (most effective dose); 20 mg maximum, or preferably add a diuretic [EU-SmPC]."], ["Elderly ≥ 65 y", "Start 2.5 mg once daily; max 10 mg [EU-SmPC]."], ["Hepatic impairment or high first-dose risk", "Start 2.5 mg [EU-SmPC]."]],
  paed: { tiers: ["Not established [NEP]."], transition: "Adults.", calcNote: "No child calculator." },
  adj: { renal: "CrCl 30–80: start 2.5 mg; CrCl 10–29: should not be given; CrCl < 10 or dialysis: contraindicated [EU-SmPC].", hepatic: "Start 2.5 mg; caution [EU-SmPC].", preg: "Not recommended in the first trimester; contraindicated in the second and third [EU-SmPC].", other: "Aliskiren contraindicated (and in diabetes/renal impairment); potassium-sparing diuretics, potassium, lithium, NSAIDs [EU-SmPC]." },
  tox: { human: "Severe hypotension, shock, stupor, bradycardia, electrolyte disturbance, renal failure [EU-SmPC].", animal: LD, manage: "ICU monitoring; IV saline; check creatinine and electrolytes [EU-SmPC]." },
  contra: ["Hypersensitivity to imidapril or other ACE inhibitors; history of ACE-inhibitor angioedema; hereditary or idiopathic angioedema; second and third trimester of pregnancy; CrCl < 10 mL/min with or without dialysis; with aliskiren in diabetes or renal impairment [EU-SmPC]."],
  ae: { common: ["Cough, dizziness, fatigue/somnolence, dyspepsia, vomiting [EU-SmPC]."], serious: ["Marked first-dose hypotension, especially with volume depletion or heart failure [EU-SmPC]", "Angioedema [EU-SmPC]", "Hyperkalaemia, renal impairment [UNVERIFIED-KNOWLEDGE]"] },
  monitor: ["Renal function before starting (Cockcroft–Gault) and potassium [EU-SmPC]."],
  local: notBT("Enalapril is the NEML ACE inhibitor [UNVERIFIED-KNOWLEDGE]."),
  calc: [
    { drug: "imidapril", indication_id: "adult", label: "Hypertension — start 5 mg once daily, usual 10 mg (adult; max 20 mg; elderly start 2.5 mg)", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 5, unit: "mg", per: "dose" }, interval_h: 24, caps: { max_single: 20, max_daily: 20, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "tablet", strength: 5, unit: "mg" }, { form: "tablet", strength: 10, unit: "mg" }, { form: "tablet", strength: 20, unit: "mg" }], rounding: "Half tablet", renal_note: "CrCl 30–80: start 2.5 mg; 10–29: do not use; < 10: contraindicated.", flags: ["Elderly max 10 mg", "Not in pregnancy"], sources: ["EU-SmPC"] }
  ],
  sources: [EU("Imidapril Dari Pharma 5/10/20 mg comprimidos (Spain) — ficha técnica, translated from Spanish", CU("83180"), "Jun 2021 (" + CI + ")"), NEML_SRC],
  dose: { tagline: "Once-daily ACE inhibitor for hypertension — start 5 mg (elderly 2.5 mg), usual 10 mg, max 20 mg.",
    cautionTitle: "Pregnancy and first-dose hypotension",
    caution: "Use of ACE inhibitors is not recommended in the first trimester of pregnancy and is contraindicated in the second and third trimesters. Like other ACE inhibitors, imidapril can cause a marked fall in blood pressure, especially after the first dose, most likely in volume-depleted patients (diuretics, salt restriction, dialysis, diarrhoea or vomiting) [EU-SmPC, translated].",
    adult: [{ ind: "Hypertension", text: "5 mg OD → 10 mg after 3 weeks → max 20 mg.", calc: ["adult"] }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("vinpocetine", {
  inn: "Vinpocetine", atc: "N06BX18", cls: "Vinca-alkaloid derivative (cerebral vasoactive)",
  linked: ["piracetam", "cinnarizine"],
  forms: ["Tablets 5 mg, 10 mg (Vinpocetina Covex, Spain) [EU-SmPC]."],
  moa: "Synthetic derivative of vincamine; phosphodiesterase inhibition and cerebral vasodilation [UNVERIFIED-KNOWLEDGE].",
  pk: ["Take with meals [EU-SmPC]."],
  ind: { adult: ["Symptoms of cognitive decline related to cerebrovascular disease, after excluding non-vascular degenerative disease such as Alzheimer's [EU-SmPC]."], paed: ["Not recommended under 18 [EU-SmPC]."] },
  adult: [["Initial", "5–10 mg three times daily for up to 30 days [EU-SmPC]."], ["Then", "5 mg three times daily for 2 months [EU-SmPC]."], ["Longer", "Benefit of longer treatment unknown [EU-SmPC]."]],
  paed: { tiers: ["Not recommended [EU-SmPC]."], transition: "Adults.", calcNote: "No child calculator." },
  adj: { preg: "Contraindicated in pregnancy and breastfeeding [EU-SmPC].", other: "Caution with antihypertensives and QT-prolonging drugs [EU-SmPC]." },
  tox: { human: "No overdose reported [EU-SmPC].", animal: LD, manage: "General elimination measures; support of cardiorespiratory function [EU-SmPC]." },
  contra: ["Hypersensitivity to vinpocetine or other vinca alkaloids; recent cerebral haemorrhage; intracranial hypertension; pregnancy and breastfeeding [EU-SmPC]."],
  ae: { common: ["Tension headache, vertigo (uncommon) [EU-SmPC]."], serious: ["Tachycardia, extrasystoles, QT prolongation (rare) [EU-SmPC]", "Sleep disturbance, anxiety (rare) [EU-SmPC]"] },
  monitor: ["Avoid if possible with prolonged QT or arrhythmia [EU-SmPC]."],
  local: notBT(),
  calc: [
    { drug: "vinpocetine", indication_id: "adult", label: "Vascular cognitive decline — 5–10 mg three times daily with meals (≤ 30 days), then 5 mg three times daily (adult)", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 5, unit: "mg", per: "dose" }, interval_h: 8, caps: { max_single: 10, max_daily: 30, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "tablet", strength: 5, unit: "mg" }, { form: "tablet", strength: 10, unit: "mg" }], rounding: "Half tablet", flags: ["Exclude Alzheimer's first", "Caution with QT prolongation"], sources: ["EU-SmPC"] }
  ],
  sources: [EU("Vinpocetina Covex 5 mg / 10 mg comprimidos (Spain) — ficha técnica, translated from Spanish", CU("85430"), "Sep 2020 (" + CI + ")"), NEML_SRC],
  dose: { tagline: "Cerebral vasoactive drug for vascular cognitive decline — 5–10 mg three times daily for a month, then 5 mg three times daily.",
    cautionTitle: "Heart rhythm",
    caution: "Use with caution in patients with cardiac arrhythmias; use of Vinpocetina Covex should be avoided as far as possible in patients with a prolonged QT interval, in whom the risk of ventricular arrhythmias is greater. Contraindicated in pregnancy, recent cerebral haemorrhage and intracranial hypertension [EU-SmPC, translated].",
    adult: [{ ind: "Vascular cognitive decline", text: "5–10 mg TDS ≤ 30 d → 5 mg TDS × 2 months.", calc: ["adult"] }],
    child: [{ ind: "—", text: "Not recommended." }] }
});

FDB_M("clenbuterol", {
  inn: "Clenbuterol (with ambroxol)", atc: "R03AC14 R03CC13", cls: "Long-acting oral beta-2 agonist (combination with mucolytic)",
  linked: ["ambroxol", "salbutamol", "terbutaline"],
  forms: ["Tablets clenbuterol 0.02 mg + ambroxol 30 mg; syrup (Spasmo-Mucosolvan) [EU-SmPC]."],
  moa: "Clenbuterol is a long-acting beta-2 agonist bronchodilator; ambroxol is a mucolytic [UNVERIFIED-KNOWLEDGE].",
  pk: ["Long half-life [UNVERIFIED-KNOWLEDGE]."],
  ind: { adult: ["Acute and chronic airway disease with bronchospasm and abnormal mucus — spastic bronchitis, emphysematous bronchitis, asthma; not for acute asthma attacks [EU-SmPC]."], paed: ["Tablets from 12 years; syrup for younger children [EU-SmPC]."] },
  adult: [["Usual (adults and ≥ 12 y)", "1 tablet (0.02 mg clenbuterol) morning and evening with meals [EU-SmPC]."], ["Start in severe symptoms", "Up to 1 tablet three times daily for 2–3 days, then reduce [EU-SmPC]."], ["Long term", "Often ½ tablet two to three times daily [EU-SmPC]."], ["Maximum", "4 tablets per day [EU-SmPC]."]],
  paed: { tiers: ["≥ 12 years: adult tablet dosing [EU-SmPC].", "Under 12: syrup — not covered here [NEP]."], transition: "Adult dose from 12 years.", calcNote: "Calculator covers ≥ 12 years (dose as clenbuterol)." },
  adj: { preg: "Teratogenic only at very high animal doses; ambroxol crosses the placenta — avoid in the first trimester; beta-agonists can inhibit labour [EU-SmPC].", other: "Beta-blockers; xanthines, steroids and diuretics (hypokalaemia); caution in recent MI, severe coronary disease, poorly controlled diabetes [EU-SmPC]." },
  tox: { human: "Flushing, tachycardia, palpitations, arrhythmia, hypertension or hypotension to shock, chest pain, agitation, severe tremor, hyperglycaemia; life-threatening and fatal cases reported (especially misuse) [EU-SmPC].", animal: LD, manage: "Sedation; cardioselective beta-blocker with care; correct potassium [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Hypersensitivity; severe hyperthyroidism; tachyarrhythmias; hypertrophic obstructive cardiomyopathy; phaeochromocytoma [EU-SmPC]."],
  ae: { common: ["Tremor, nervousness, palpitations, nausea [UNVERIFIED-KNOWLEDGE]."], serious: ["Myocardial ischaemia (rare) [EU-SmPC]", "Hypokalaemia; arrhythmia [EU-SmPC]", "Severe skin reactions with ambroxol (SJS/TEN reports) [UNVERIFIED-KNOWLEDGE]"] },
  monitor: ["Heart symptoms (chest pain) — seek help [EU-SmPC].", "Not a reliever; asthma needs anti-inflammatory therapy [EU-SmPC]."],
  local: notBT("Salbutamol and theophylline are the usual alternatives [UNVERIFIED-KNOWLEDGE]."),
  calc: [
    { drug: "clenbuterol", indication_id: "adult", label: "Spastic bronchitis / asthma — 0.02 mg (1 combination tablet) twice daily (≥ 12 y; max 4 tablets/day)", route: "PO", population: pop(144, null, null, null),
      basis: "fixed", dose: { value: 0.02, unit: "mg", per: "dose" }, interval_h: 12, caps: { max_single: 0.02, max_daily: 0.08, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "tablet (clenbuterol content)", strength: 0.02, unit: "mg" }], rounding: "Half tablet", flags: ["Not for acute attacks", "Each tablet also has 30 mg ambroxol"], sources: ["EU-SmPC"] }
  ],
  sources: [EU("Spasmo-Mucosolvan Tabletten (Germany) — Fachinformation, translated from German", "https://fachinfo.de/pdf/006124", "Jul 2022 (" + FI + ")"), NEML_SRC],
  dose: { tagline: "Oral beta-2 agonist with ambroxol for spastic bronchitis — 1 tablet twice daily, at most 4 a day; not a reliever.",
    cautionTitle: "Cardiovascular effects",
    caution: "Cardiovascular adverse effects can occur with sympathomimetics including Spasmo-Mucosolvan. There are post-marketing and published reports of rare beta-agonist-associated myocardial ischaemia. Spasmo-Mucosolvan tablets are not suitable for symptom-driven treatment of an acute asthma attack. A total daily dose of 4 tablets should not be exceeded [EU-SmPC, translated].",
    adult: [{ ind: "Spastic bronchitis, asthma", text: "1 tab BD (up to TDS × 2–3 d); max 4/day.", calc: ["adult"] }],
    child: [{ ind: "≥ 12 years", text: "As adults.", calc: ["adult"] }] }
});

FDB_M("somatorelin", {
  inn: "Somatorelin (GHRH)", atc: "V04CD05", cls: "Diagnostic growth-hormone-releasing hormone",
  linked: ["somatropin", "protirelin"],
  forms: ["Powder 50 micrograms somatorelin per ampoule with 1 mL solvent (GHRH Ferring) [EU-SmPC]."],
  moa: "Stimulates pituitary growth hormone release [UNVERIFIED-KNOWLEDGE].",
  pk: ["Rapid action after IV bolus [UNVERIFIED-KNOWLEDGE]."],
  ind: { adult: ["Testing pituitary somatotroph function when growth-hormone deficiency is suspected; distinguishes pituitary from hypothalamic disorders; not a screening test [EU-SmPC]."], paed: ["Children: weight-based dose [EU-SmPC]."] },
  adult: [["Normal-weight adult", "50 mcg (1 ampoule in 1 mL) IV bolus over about 30 s, fasting [EU-SmPC]."], ["Obese adults and children", "1 mcg/kg [EU-SmPC]."], ["Procedure", "Cannula 15–30 min before, patient lying; basal GH sample, then GH samples after injection [EU-SmPC]."]],
  paed: { tiers: ["1 mcg/kg IV bolus, fasting [EU-SmPC]."], transition: "Adult dose for normal-weight adults.", calcNote: "Child calculator uses 1 mcg/kg." },
  adj: { preg: "Generally not indicated [EU-SmPC].", other: "Test at least 1 week after stopping growth hormone; untreated thyroid disease, obesity, hyperglycaemia, high fatty acids or somatostatin can falsify results; positive in doping tests [EU-SmPC]." },
  tox: { human: "No overdose reported [EU-SmPC].", animal: LD, manage: "Have emergency care available (peptide, IV) [EU-SmPC]." },
  contra: ["Hypersensitivity to somatorelin [EU-SmPC]."],
  ae: { common: ["Transient flushing and warmth, transient smell and taste disturbance [EU-SmPC]."], serious: ["Anaphylaxis cannot be excluded [EU-SmPC]", "Headache, nausea, vomiting, minor BP and heart-rate changes (uncommon) [EU-SmPC]"] },
  monitor: ["Emergency care available during the test [EU-SmPC]."],
  local: notBT("Specialist endocrine test [UNVERIFIED-KNOWLEDGE]."),
  calc: [
    { drug: "somatorelin", indication_id: "adult", label: "GHRH test — 50 mcg IV bolus once, fasting (normal-weight adult)", route: "IV", population: ADULT,
      basis: "fixed", dose: { value: 50, unit: "mcg", per: "dose" }, interval_h: null, caps: { max_single: 50, unit: "mcg" }, weight_basis: "NEP",
      formulations: [{ form: "injection (reconstituted)", strength: 50, unit: "mcg/mL" }], rounding: "Whole ampoule", flags: ["Obese adults: 1 mcg/kg", "≥ 1 week after stopping GH"], sources: ["EU-SmPC"] },
    { drug: "somatorelin", indication_id: "child", label: "GHRH test, child — 1 mcg/kg IV bolus once, fasting", route: "IV", population: pop(1, 216, null, null),
      basis: "mg_per_kg", dose: { value: 1, unit: "mcg", per: "kg" }, interval_h: null, caps: { max_single: 50, unit: "mcg" }, weight_basis: "actual",
      formulations: [{ form: "injection (reconstituted)", strength: 50, unit: "mcg/mL" }], rounding: "0.01 mL", flags: ["Single diagnostic dose"], sources: ["EU-SmPC"] }
  ],
  sources: [EU("GHRH Ferring 50 Mikrogramm Pulver und Lösungsmittel (Germany) — Fachinformation, translated from German", "https://fachinfo.de/pdf/005901", "Aug 2020 (" + FI + ")"), NEML_SRC],
  dose: { tagline: "Diagnostic GHRH test — 50 mcg IV bolus (obese adults and children 1 mcg/kg), then serial growth-hormone levels.",
    cautionTitle: "Test conditions",
    caution: "Because human growth hormone may inhibit pituitary somatotroph function, the GHRH FERRING test should be done at the earliest 1 week after stopping hGH therapy. Results may be falsified by untreated hyper- or hypothyroidism, obesity, hyperglycaemia, raised fatty acids and high somatostatin levels [EU-SmPC, translated].",
    adult: [{ ind: "GH deficiency test", text: "50 mcg IV bolus (obese: 1 mcg/kg).", calc: ["adult"] }],
    child: [{ ind: "GH deficiency test", text: "1 mcg/kg IV bolus.", calc: ["child"] }] }
});

})();
/* Brands — not yet checked for this batch; left empty */
(function(){ const B = {};
  Object.entries(B).forEach(([id,b]) => { if (window.FDB && window.FDB[id] && !((window.FDB[id].brands||{}).IN||[]).length) window.FDB[id].brands = b; }); })();
