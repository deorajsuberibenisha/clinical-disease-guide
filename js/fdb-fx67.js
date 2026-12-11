/* Clinical Disease Guide — Drug monograph database, batch FX-67 (11 Dec 2026): trovafloxacin, cisapride, pirbuterol.
   Index drugs with no current US label. Sources: last FDA-approved labels kept in Drugs@FDA (scanned, read page by page;
   notes in _work/research/fdaold/NOTES-FX66.md) and, for trovafloxacin, the FDA Public Health Advisory of 9 June 1999 (US government web archive).
   Tacrine was researched but dropped: its Drugs@FDA package has no label text.
   Same rules as js/fdb-a2.js. Uses FDB_M from js/fdb-a2.js (must load after it). */
(function () { // FX-67 scope
const NEML_SRC = ["BT-NEML", "National Essential Medicines List 2025 — Ministry of Health, Bhutan", ""];
const notBT = (alt) => ({ neml: "Not on the Bhutan NEML 2025 [BT-NEML]." + (alt ? " " + alt : ""), strengths: "Not available through the Bhutan formulary.", stg: "Not in Bhutan STG 2024 [BT-STG]." });
const ADULT = { min_age_months: 216, max_age_months: null, min_weight_kg: null, max_weight_kg: null };
const pop = (a0, a1, w0, w1) => ({ min_age_months: a0, max_age_months: a1, min_weight_kg: w0, max_weight_kg: w1 });
const DISC = "Discontinued in the US (Drugs@FDA marketing status) — last FDA label shown; check local availability [FDA].";
const DAF = (t, url) => ["FDA", t + " (Drugs@FDA)", url];

FDB_M("trovafloxacin", {
  inn: "Trovafloxacin (alatrofloxacin IV prodrug)", atc: "J01MA13", cls: "Fluoroquinolone (fluoronaphthyridone) antibacterial", risk: "High",
  linked: ["levofloxacin", "moxifloxacin", "ciprofloxacin", "piperacillin-tazobactam", "meropenem"],
  forms: ["Tablets 100, 200 mg trovafloxacin (Trovan) [FDA].", "IV alatrofloxacin 5 mg/mL trovafloxacin equivalent: 40 mL (200 mg) and 60 mL (300 mg) vials, diluted before infusion (Trovan I.V.) [FDA].", DISC],
  moa: "Fluoroquinolone; alatrofloxacin is rapidly converted to trovafloxacin after IV infusion [FDA].",
  pk: ["Oral bioavailability ~88% — no dose change when switching IV to oral; food has no effect; crushed tablets via NG tube into the stomach give the same exposure [FDA].", "Half-life ~9–12 h; steady state by the third daily dose; ~76% protein bound; bile levels ~15× serum, CSF ~25% of serum [FDA].", "Eliminated mainly by biliary excretion; not efficiently removed by haemodialysis [FDA]."],
  ind: { adult: ["1997 label: nosocomial and community-acquired pneumonia, AECB, sinusitis, intra-abdominal, gynaecological/pelvic and skin infections, surgical prophylaxis, UTI, prostatitis, gonorrhoea, chlamydial cervicitis, PID [FDA].", "From June 1999 FDA restricted use to serious, life- or limb-threatening infections started in hospital or a long-term care facility, where benefit outweighs the liver risk [FDA advisory]."], paed: ["Not established under 18 years [FDA]."] },
  adult: [["Nosocomial pneumonia", "300 mg IV, then 200 mg oral, once daily for 10–14 days; add an aminoglycoside or aztreonam if Pseudomonas is likely [FDA]."], ["Community-acquired pneumonia", "200 mg oral, or 200 mg IV then 200 mg oral, once daily for 7–14 days [FDA]."], ["Complicated intra-abdominal; gynaecological and pelvic", "300 mg IV, then 200 mg oral, once daily for 7–14 days [FDA]."], ["Complicated skin infection incl. diabetic foot", "200 mg oral, or 200 mg IV then oral, once daily for 10–14 days [FDA]."], ["Duration limit (1999)", "Generally not beyond 14 days; stop earlier at any sign of liver dysfunction [FDA advisory]."], ["IV administration", "Infuse over 60 minutes after dilution; never bolus, IM, intrathecal, intraperitoneal or SC [FDA]."]],
  paed: { tiers: ["Not established under 18 years [FDA]."], transition: "Adults (≥ 18 y).", calcNote: "Fixed-dose calculator (200 mg once daily)." },
  adj: { renal: "No adjustment; not removed by haemodialysis [FDA].", hepatic: "Mild–moderate cirrhosis (Child-Pugh A/B): 300 mg IV → 200 mg; 200 mg IV/oral → 100 mg; 100 mg oral unchanged. No data in Child-Pugh C [FDA].", preg: "Category C; excreted in breast milk — stop nursing or the drug [FDA].", other: "Separate oral doses by ≥ 2 h from Mg/Al antacids, sucralfate, citric acid/sodium citrate and iron. IV morphine reduces absorption — give morphine ≥ 2 h after an oral dose (fasted) or ≥ 4 h (fed) [FDA]." },
  tox: { human: "Low acute toxicity in the label [FDA].", animal: "Minimum lethal oral dose ≥ 2000 mg/kg (mice, rats); IV alatrofloxacin 50–125 mg/kg (mice), > 75 mg/kg (rats) [FDA].", manage: "Empty the stomach, observe, supportive care and hydration; not efficiently removed by haemodialysis [FDA]." },
  contra: ["Hypersensitivity to trovafloxacin, alatrofloxacin, quinolones or any component [FDA]."],
  ae: { common: ["Dizziness or light-headedness (11% at 200 mg; more in women < 45 y; less if taken at bedtime or with food) [FDA].", "Nausea, headache, vomiting, diarrhoea, infusion-site reactions [FDA]."], serious: ["Acute liver failure — transplant or death, even after 2 days; higher risk beyond 14 days and on re-exposure [FDA advisory]", "Anaphylaxis, SJS/TEN, vasculitis, interstitial nephritis, blood dyscrasias [FDA]", "Seizures, raised intracranial pressure, psychosis [FDA]", "Tendon rupture; C. difficile colitis; phototoxicity [FDA]"] },
  monitor: ["LFTs and symptoms of liver injury (fatigue, anorexia, jaundice, abdominal pain with vomiting, dark urine) — stop at once [FDA advisory].", "Syphilis serology at gonorrhoea diagnosis [FDA]."],
  local: notBT("Levofloxacin or moxifloxacin are used instead [UNVERIFIED-KNOWLEDGE]."),
  calc: [
    { drug: "trovafloxacin", indication_id: "cap", label: "Community-acquired pneumonia — 200 mg once daily (oral or IV)", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 200, unit: "mg", per: "dose" }, interval_h: 24, caps: { max_daily: 300, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "tablet", strength: 200, unit: "mg" }], rounding: "Whole tablets", renal_note: "No renal adjustment", flags: ["Hospital use only for life-threatening infection (FDA 1999)", "Child-Pugh A/B: 100 mg", "Not beyond 14 days"], sources: ["FDA"] }
  ],
  sources: [DAF("TROVAN tablets / TROVAN I.V. — NDA 20-759/20-760, approval letter and final printed labeling 18 Dec 1997", "https://www.accessdata.fda.gov/drugsatfda_docs/nda/97/020760a_appltr_prntlbl.pdf"), ["FDA", "FDA Public Health Advisory: Trovan (trovafloxacin/alatrofloxacin mesylate) — interim recommendations, 9 June 1999 (US government web archive)", "https://webarchive.library.unt.edu/eot2008/20081006130326/http://www.fda.gov/cder/news/trovan/trovan-advisory.htm"], NEML_SRC],
  dose: { tagline: "Fluoroquinolone restricted in 1999 for liver failure — 200–300 mg once daily, hospital use only, ≤ 14 days (US-discontinued).",
    boxedTitle: "Liver failure — restricted to serious in-patient infections (FDA 1999)",
    boxed: "Trovan should be reserved for use ONLY in the treatment of patients who meet ALL of the following treatment criteria: Have at least one of the following infections that is judged by the treating physician to be serious and life- or limb-threatening: nosocomial pneumonia, community acquired pneumonia, complicated intra-abdominal infections (including post-surgical infections) gynecologic and pelvic infections, or complicated skin and skin structure infections, including diabetic foot infections; Receive their initial therapy in an in-patient health care facility (i.e., hospital or long-term nursing care facility); and The treating physician believes that, even given the new safety information, the benefit of the product for the patient outweighs the potential risk. ... Therapy with Trovan beyond 14 days duration generally should not be used, because the risk of liver injury may increase substantially with exposure beyond 14 days. Trovan should be discontinued prior to 14 days of therapy if the patient experiences any clinical signs or symptoms of liver dysfunction, including fatigue, anorexia, yellowing of the skin and eyes, severe stomach pain with nausea and vomiting, or dark urine [FDA advisory, 9 June 1999].",
    adult: [{ ind: "Community-acquired pneumonia", text: "200 mg once daily, oral or IV.", calc: ["cap"] }, { ind: "Nosocomial pneumonia; complicated abdominal or pelvic", text: "300 mg IV once daily, then 200 mg oral." }],
    child: [{ ind: "< 18 y", text: "Not established." }] }
});

FDB_M("cisapride", {
  inn: "Cisapride", atc: "A03FA02", cls: "Prokinetic (serotonin 5-HT4 agonist)", risk: "High",
  linked: ["metoclopramide", "domperidone", "prucalopride", "omeprazole", "famotidine"],
  forms: ["Tablets 10 mg (white) and 20 mg (blue); suspension 1 mg/mL (Propulsid) [FDA].", DISC],
  moa: "Increases release of acetylcholine at the myenteric plexus (5-HT4 agonist); no antidopaminergic or cholinergic receptor action; does not change acid secretion [FDA].",
  pk: ["Peak 1–1.5 h; bioavailability 35–40%; absorption lower when gastric acid is suppressed [FDA].", "97.5–98% protein bound; extensively metabolised by CYP3A4 to norcisapride; < 10% excreted unchanged [FDA].", "Onset of action 30–60 min after oral dose [FDA]."],
  ind: { adult: ["Symptomatic treatment of nocturnal heartburn due to GORD in adults, generally reserved for those not helped by lifestyle measures, antacids and acid-reducing drugs [FDA]."], paed: ["Not established under 16 years for any indication; deaths reported in infants and children [FDA]."] },
  adult: [["Nocturnal heartburn (GORD)", "10 mg four times daily, at least 15 minutes before meals and at bedtime; some patients need 20 mg four times daily [FDA]."], ["Before starting", "12-lead ECG — do not start if QTc > 450 ms; check potassium, calcium, magnesium and creatinine [FDA]."], ["Stop", "If nocturnal heartburn is not relieved; use the minimum effective dose and never exceed the recommended dose [FDA]."]],
  paed: { tiers: ["Not established under 16 years [FDA]."], transition: "Adults.", calcNote: "Fixed-dose calculator (10 mg four times daily)." },
  adj: { renal: "Contraindicated in renal failure (arrhythmia risk) [FDA].", hepatic: "Halve the daily dose in hepatic insufficiency [FDA].", preg: "Category C. Excreted in breast milk at ~1/20 of plasma levels — caution [FDA].", other: "Elderly: higher steady-state levels; ECG and electrolytes before starting [FDA]. Avoid grapefruit juice [FDA]." },
  tox: { human: "QT prolongation and ventricular arrhythmia; a 1-month-old infant given 2 mg/kg four times daily for 5 days developed third-degree heart block and died. An adult taking 540 mg had retching, borborygmi, flatulence and stool/urinary frequency [FDA].", animal: "Lethal single oral doses: 4000 mg/kg (adult rats), 160 mg/kg (neonatal rats), 1280 mg/kg (mice), 640 mg/kg (dogs) [FDA].", manage: "Evaluate for QT prolongation and torsade; gastric lavage and/or activated charcoal, close observation and supportive care [FDA]." },
  contra: ["With drugs that inhibit CYP3A4 or prolong QT: clarithromycin, erythromycin, troleandomycin; fluconazole, itraconazole, ketoconazole; indinavir, ritonavir; phenothiazines; class IA/III antiarrhythmics; TCAs; nefazodone, maprotiline; sertindole; bepridil, sparfloxacin; grapefruit juice — list not comprehensive [FDA].", "Long QT (or family history), ventricular arrhythmia, ischaemic or valvular heart disease, cardiomyopathy, heart failure, bradycardia, sinus node disease, 2nd/3rd-degree AV block, respiratory failure [FDA].", "Low K, Ca or Mg (dehydration, vomiting, malnutrition, eating disorders), renal failure, potassium-wasting diuretics or insulin in acute settings [FDA].", "GI haemorrhage, mechanical obstruction or perforation; known sensitivity to cisapride [FDA]."],
  ae: { common: ["Headache 19%, diarrhoea 14%, abdominal pain 10%, nausea, constipation, flatulence, rhinitis [FDA]."], serious: ["QT prolongation, torsade de pointes, VT/VF, sudden death — boxed [FDA]", "Extrapyramidal effects, gynaecomastia, hyperprolactinaemia (post-marketing) [FDA]", "Paediatric deaths, seizures, heart block [FDA]"] },
  monitor: ["ECG (QTc) before treatment; electrolytes and creatinine before and whenever they may change [FDA].", "Stop at once with syncope or fast/irregular heartbeat [FDA]."],
  local: notBT("Proton pump inhibitors are used for GORD [UNVERIFIED-KNOWLEDGE]."),
  calc: [
    { drug: "cisapride", indication_id: "adult", label: "Nocturnal heartburn (GORD) — 10 mg four times daily", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 10, unit: "mg", per: "dose" }, interval_h: 6, caps: { max_single: 20, max_daily: 80, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "tablet", strength: 10, unit: "mg" }], rounding: "Whole tablets", flags: ["ECG first — not if QTc > 450 ms", "Hepatic insufficiency: halve the daily dose", "Many contraindicated co-drugs (CYP3A4)"], sources: ["FDA"] }
  ],
  sources: [DAF("PROPULSID (cisapride) tablets, suspension, Quicksolv — NDA 20-210/S-030, 20-398/S-020, 20-767/S-009, labeling approved 2000", "https://www.accessdata.fda.gov/drugsatfda_docs/nda/2000/20210-S030_Propulsid.pdf"), NEML_SRC],
  dose: { tagline: "Prokinetic for night-time reflux heartburn, withdrawn for fatal arrhythmias — 10 mg four times daily after an ECG (US-discontinued).",
    boxedTitle: "Fatal arrhythmias — ECG first; many drug interactions",
    boxed: "Serious cardiac arrhythmias including ventricular tachycardia, ventricular fibrillation, torsades de pointes, and QT prolongation have been reported in patients taking PROPULSID®. From July 1993 through May 1999, more than 270 such cases have been spontaneously reported, including 70 fatalities. In approximately 85% of these cases the events occurred when PROPULSID® was used in patients with known risk factors. ... A 12-lead ECG should be performed prior to administration of PROPULSID®. Treatment with PROPULSID® should not be initiated if the QTc value exceeds 450 milliseconds. Serum electrolytes (potassium, calcium, and magnesium) and creatinine should be assessed prior to administration of PROPULSID® and whenever conditions develop that may affect electrolyte balance or renal function. ... If syncope, rapid or irregular heartbeat develop, patients should immediately stop taking PROPULSID® and seek the attention of a physician. Recommended doses of PROPULSID® should not be exceeded [FDA].",
    adult: [{ ind: "Nocturnal heartburn (GORD)", text: "10 mg four times daily before meals and at bedtime; max 20 mg four times daily.", calc: ["adult"] }],
    child: [{ ind: "< 16 y", text: "Not established; deaths reported." }] }
});

FDB_M("pirbuterol", {
  inn: "Pirbuterol acetate", atc: "R03AC08", cls: "Short-acting beta-2 agonist bronchodilator (inhaled)",
  linked: ["salbutamol", "levalbuterol", "terbutaline", "formoterol"],
  forms: ["Pressurised metered-dose inhaler (CFC): 200 mcg pirbuterol per actuation from the mouthpiece, 300 actuations (Maxair Inhaler) [FDA].", DISC],
  moa: "Preferential beta-2 adrenergic agonist; raises cyclic AMP, relaxing bronchial smooth muscle and inhibiting mediator release [FDA].",
  pk: ["Onset within 5 minutes; peak 30–60 minutes; duration ~5 hours [FDA].", "Systemic levels below assay limits after inhaled doses up to 800 mcg; 51% of the dose recovered in urine; plasma half-life ~2 h after oral dosing [FDA]."],
  ind: { adult: ["Prevention and reversal of bronchospasm in reversible bronchospasm including asthma, with or without theophylline and/or corticosteroids [FDA]."], paed: ["Age 12 years and older as adults; not recommended under 12 years (insufficient data) [FDA]."] },
  adult: [["Bronchospasm", "2 inhalations (400 mcg) every 4–6 hours; 1 inhalation (200 mcg) every 4–6 hours may be enough [FDA]."], ["Maximum", "Do not exceed 12 inhalations a day [FDA]."], ["Priming", "Release 3 test sprays before first use or if unused for more than 2 weeks [FDA]."]],
  paed: { tiers: ["≥ 12 years: as adults [FDA].", "< 12 years: not recommended [FDA]."], transition: "From 12 years.", calcNote: "Fixed-dose calculator (puffs)." },
  adj: { preg: "Category C; restrict use during labour to clear benefit; unknown if excreted in milk [FDA].", other: "Needing more doses than usual signals worsening asthma — reassess and add anti-inflammatory treatment [FDA]." },
  tox: { human: "Excess beta-stimulation: seizures, angina, hyper- or hypotension, tachycardia up to 200/min, arrhythmias, tremor, nervousness, headache, dry mouth, hypokalaemia; cardiac arrest and death possible [FDA].", animal: "Oral median lethal dose > 2000 mg/kg (mice and rats) [FDA].", manage: "Stop pirbuterol; symptomatic care; a cardioselective beta-blocker may be considered with care (bronchospasm risk); dialysis benefit unknown [FDA]." },
  contra: ["Hypersensitivity to pirbuterol or any ingredient [FDA]."],
  ae: { common: ["Nervousness 6.9%, tremor 6.0%, headache 2.0%, palpitations 1.7%, nausea 1.7%, tachycardia, dizziness, cough [FDA]."], serious: ["Paradoxical bronchospasm — stop immediately [FDA]", "Cardiovascular effects: ECG changes (T-wave flattening, QTc prolongation, ST depression) [FDA]", "Hypokalaemia [FDA]"] },
  monitor: ["Symptom control and how often the reliever is needed [FDA].", "Heart rate and BP in cardiovascular disease [FDA]."],
  local: notBT("Salbutamol inhaler is the reliever used [UNVERIFIED-KNOWLEDGE]."),
  calc: [
    { drug: "pirbuterol", indication_id: "mdi", label: "Bronchospasm — inhaler, 12 years and older", route: "INH", population: pop(144, null, null, null),
      basis: "fixed", dose: { value: 400, unit: "mcg", per: "dose" }, interval_h: 4, caps: { max_single: 400, max_daily: 2400, unit: "mcg" }, weight_basis: "NEP",
      formulations: [{ form: "puff", strength: 200, unit: "mcg/puff" }], rounding: "Whole puffs", flags: ["Every 4–6 h; 1 puff may be enough", "Max 12 puffs a day"], sources: ["FDA"] }
  ],
  sources: [DAF("MAXAIR Inhaler (pirbuterol acetate inhalation aerosol) — NDA 19-009/S-006, label Sept 2000, approved Aug 2001", "https://www.accessdata.fda.gov/drugsatfda_docs/label/2001/19009s6lbl.pdf"), NEML_SRC],
  dose: { tagline: "Short-acting reliever inhaler — 1–2 puffs every 4–6 h, max 12 puffs a day (US-discontinued CFC inhaler).",
    cautionTitle: "Cardiovascular effects",
    caution: "MAXAIR Inhaler, like other inhaled beta adrenergic agonists, can produce a clinically significant cardiovascular effect in some patients, as measured by pulse rate, blood pressure, and/or symptoms. Although such effects are uncommon after administration of MAXAIR Inhaler at recommended doses, if they occur, the drug may need to be discontinued [FDA].",
    adult: [{ ind: "Bronchospasm", text: "2 puffs (400 mcg) every 4–6 h; max 12 puffs/day.", calc: ["mdi"] }],
    child: [{ ind: "≥ 12 y", text: "As adults.", calc: ["mdi"] }, { ind: "< 12 y", text: "Not recommended." }] }
});

})();
/* Brands (PharmEasy India, MedEx Bangladesh), 2026-12-11 — not yet checked for these three; left empty */
(function(){ const B = {};
  Object.entries(B).forEach(([id,b]) => { if (window.FDB && window.FDB[id] && !((window.FDB[id].brands||{}).IN||[]).length) window.FDB[id].brands = b; }); })();
