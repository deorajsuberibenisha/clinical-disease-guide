/* Clinical Disease Guide — Drug monograph database, batch CU-46 (10 Dec 2026): pirfenidone, nabilone, toremifene, naphazoline, prilocaine.
   Deferred-list drugs: US FDA labels, Health Canada product monograph and UK SmPC.
   Same rules as js/fdb-a2.js. Uses FDB_M from js/fdb-a2.js (must load after it). */
(function () { // CU-46 scope
const NEML_SRC = ["BT-NEML", "National Essential Medicines List 2025 — Ministry of Health, Bhutan", ""];
const CU_DM = id => "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=" + id;
const HC = id => "https://pdf.hres.ca/dpd_pm/" + id + ".PDF";
const EMC = id => "https://www.medicines.org.uk/emc/product/" + id + "/smpc";
const notBT = (alt) => ({ neml: "Not on the Bhutan NEML 2025 [BT-NEML]." + (alt ? " " + alt : ""), strengths: "Not available through the Bhutan formulary.", stg: "Not in Bhutan STG 2024 [BT-STG]." });
const LD = "Animal LD50: Not established in primary source. [NEP]";
const ADULT = { min_age_months: 216, max_age_months: null, min_weight_kg: null, max_weight_kg: null };
const pop = (a, b, w1, w2) => ({ min_age_months: a, max_age_months: b, min_weight_kg: w1, max_weight_kg: w2 });

FDB_M("pirfenidone", {
  inn: "Pirfenidone", atc: "L04AX05", cls: "Antifibrotic (pyridone)", risk: "Standard",
  linked: ["nintedanib"],
  forms: ["Tablets 267 mg, 801 mg [FDA].", "Capsules 267 mg [UNVERIFIED-KNOWLEDGE]."],
  moa: "Antifibrotic and anti-inflammatory; exact mechanism not established [UNVERIFIED-KNOWLEDGE].",
  pk: ["Take with food at the same times daily [FDA].", "CYP1A2 substrate; smokers have lower exposure [FDA]."],
  ind: { adult: ["Idiopathic pulmonary fibrosis [FDA]."], paed: ["Not established [NEP]."] },
  adult: [["Titration", "Days 1–7: 267 mg three times daily; days 8–14: 534 mg three times daily; day 15 on: 801 mg three times daily (2,403 mg/day) [FDA]."], ["Maximum", "Above 2,403 mg/day not recommended; no more than 3 doses a day [FDA]."], ["Missed ≥ 14 days", "Restart the 2-week titration [FDA]."], ["CYP1A2 inhibitors", "Fluvoxamine/enoxacin: 267 mg three times daily; ciprofloxacin 750 mg BD: 534 mg three times daily [FDA]."]],
  paed: { tiers: ["Not established [NEP]."], transition: "Adults.", calcNote: "Fixed with titration." },
  adj: { renal: "Monitor; not recommended in ESRD on dialysis [FDA].", hepatic: "ALT/AST > 3–5× ULN with symptoms or bilirubin, or > 5× ULN: stop permanently; > 3–5× without symptoms: monitor, reduce or interrupt [FDA]." },
  tox: { human: "Up to 4,005 mg/day tolerated in volunteers [FDA].", animal: LD, manage: "Supportive [FDA]." },
  contra: ["None [FDA]."],
  ae: { common: ["Nausea, dyspepsia, anorexia, rash, photosensitivity, fatigue [UNVERIFIED-KNOWLEDGE]."], serious: ["Liver injury [FDA]", "Severe cutaneous adverse reactions — stop permanently [FDA]", "Photosensitivity [FDA]"] },
  monitor: ["LFTs before starting and during treatment [FDA]."],
  local: notBT("Specialist respiratory referral."),
  calc: [
    { drug: "pirfenidone", indication_id: "adult", label: "IPF maintenance — 801 mg three times daily (after titration)", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 801, unit: "mg", per: "dose" }, interval_h: 8, caps: { max_single: 801, max_daily: 2403, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "tablet", strength: 801, unit: "mg", whole: true }], rounding: "1 tablet with food",
      renal: [{ crcl_min: 0, crcl_max: 14.999, action: "avoid", note: "ESRD on dialysis: not recommended" }],
      flags: ["Titrate: 267 mg TDS week 1, 534 mg TDS week 2", "LFTs first", "Sun protection"], sources: ["FDA"] }
  ],
  sources: [["FDA", "Pirfenidone tablets — US prescribing information, label 2026-09-24", CU_DM("1b3261fe-c066-6e86-e063-6294a90a675c")], NEML_SRC],
  dose: { tagline: "Antifibrotic for IPF — titrate over 2 weeks to 801 mg three times daily with food; check liver tests.",
    adult: [{ ind: "IPF", text: "801 mg TDS after titration.", calc: ["adult"] }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("nabilone", {
  inn: "Nabilone", atc: "A04AD11", cls: "Synthetic cannabinoid antiemetic", risk: "Standard",
  linked: ["dronabinol", "ondansetron"],
  forms: ["Capsules 0.25 mg, 0.5 mg, 1 mg (Cesamet) [HC-PM]."],
  moa: "Cannabinoid receptor agonist [UNVERIFIED-KNOWLEDGE].",
  pk: ["Oral only [HC-PM]."],
  ind: { adult: ["Severe nausea and vomiting from cancer chemotherapy [HC-PM]."], paed: ["Not recommended under 18 years [HC-PM]."] },
  adult: [["Chemotherapy", "1–2 mg twice daily: first dose the night before, second 1–3 h before chemotherapy; may continue up to 24 h after; max 6 mg/day in divided doses [HC-PM]."]],
  paed: { tiers: ["Not recommended [HC-PM]."], transition: "Adults.", calcNote: "Fixed." },
  adj: { hepatic: "Extreme caution in severe liver dysfunction [HC-PM].", other: "Caution in the elderly [HC-PM]." },
  tox: { human: "Psychotic episodes, hallucinations, anxiety, respiratory depression, coma [HC-PM].", animal: LD, manage: "Quiet setting and reassurance; withhold doses until mental state returns to baseline; antipsychotics for severe psychosis; airway support [HC-PM]." },
  contra: ["Sensitivity to marijuana or other cannabinoids [HC-PM].", "History of psychotic reactions [HC-PM]."],
  ae: { common: ["Drowsiness, vertigo, dry mouth, euphoria [UNVERIFIED-KNOWLEDGE]."], serious: ["Psychiatric reactions [HC-PM]", "Impaired driving ability [HC-PM]"] },
  monitor: ["Mental state; no driving [HC-PM]."],
  local: notBT("Ondansetron per NEML."),
  calc: [
    { drug: "nabilone", indication_id: "adult", label: "Chemotherapy nausea — 1–2 mg twice daily (max 6 mg/day)", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 1, value_max: 2, unit: "mg", per: "dose" }, interval_h: 12, caps: { max_single: 2, max_daily: 6, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "capsule", strength: 1, unit: "mg", whole: true }], rounding: "Whole capsules",
      flags: ["First dose the night before chemo", "Not with alcohol or sedatives", "No driving"], sources: ["HC-PM"] }
  ],
  sources: [["HC-PM", "CESAMET (nabilone) capsules — Health Canada product monograph, revised 24 May 2019", HC("00051389")], NEML_SRC],
  dose: { tagline: "Cannabinoid antiemetic for chemotherapy — 1–2 mg twice daily starting the night before; max 6 mg/day.",
    adult: [{ ind: "Chemo nausea", text: "1–2 mg BD.", calc: ["adult"] }],
    child: [{ ind: "—", text: "Not recommended." }] }
});

FDB_M("toremifene", {
  inn: "Toremifene", atc: "L02BA02", cls: "Selective oestrogen receptor modulator (antioestrogen)", risk: "Standard",
  linked: ["tamoxifen", "letrozole", "anastrozole"],
  forms: ["Tablets 60 mg (Fareston) [FDA]."],
  moa: "Oestrogen agonist/antagonist [FDA].",
  pk: ["CYP3A4 substrate [FDA]."],
  ind: { adult: ["Metastatic breast cancer in postmenopausal women with ER-positive or unknown tumours [FDA]."], paed: ["Not indicated [NEP]."] },
  adult: [["Breast cancer", "60 mg once daily until progression [FDA]."]],
  paed: { tiers: ["Not indicated [NEP]."], transition: "Adults.", calcNote: "Fixed." },
  adj: { other: "Correct potassium and magnesium first; avoid QT-prolonging drugs and strong CYP3A4 inhibitors [FDA]." },
  tox: { human: "680 mg/day: vertigo, headache, dizziness; 400 mg/m²/day: nausea, vomiting, hallucinations, ataxia [FDA].", animal: "Rats: lethal at single oral doses ≥ 1,000 mg/kg [FDA].", manage: "Supportive; ECG [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Hypersensitivity [FDA].", "Congenital or acquired QT prolongation; uncorrected hypokalaemia or hypomagnesaemia [FDA]."],
  ae: { common: ["Hot flushes, sweating, nausea, vaginal discharge [UNVERIFIED-KNOWLEDGE]."], serious: ["QT prolongation, torsade de pointes [FDA]", "Hypercalcaemia with bone metastases; endometrial changes [UNVERIFIED-KNOWLEDGE]"] },
  monitor: ["ECG, potassium and magnesium [FDA]."],
  local: notBT("Tamoxifen or aromatase inhibitors per oncology."),
  calc: [
    { drug: "toremifene", indication_id: "adult", label: "Metastatic breast cancer — 60 mg once daily", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 60, unit: "mg", per: "dose" }, interval_h: 24, caps: { max_single: 60, max_daily: 60, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "tablet", strength: 60, unit: "mg", whole: true }], rounding: "1 tablet",
      flags: ["ECG and electrolytes", "Avoid QT drugs"], sources: ["FDA"] }
  ],
  sources: [["FDA", "FARESTON (toremifene citrate) — US prescribing information, label 2024-11-13", CU_DM("2cab8dd1-3a10-48e6-86ce-0e5275ed49e5")], NEML_SRC],
  dose: { tagline: "Antioestrogen for metastatic breast cancer — 60 mg once daily; prolongs QT.",
    boxedTitle: "QT prolongation",
    boxed: "FARESTON has been shown to prolong the QTc interval in a dose- and concentration-related manner. Prolongation of the QT interval can result in a type of ventricular tachycardia called Torsade de pointes, which may result in syncope, seizure, and/or death. Toremifene should not be prescribed to patients with congenital/acquired QT prolongation, uncorrected hypokalemia or uncorrected hypomagnesemia. Drugs known to prolong the QT interval and strong CYP3A4 inhibitors should be avoided [FDA].",
    adult: [{ ind: "Breast cancer", text: "60 mg daily.", calc: ["adult"] }],
    child: [{ ind: "—", text: "Not indicated." }] }
});

FDB_M("naphazoline", {
  inn: "Naphazoline", atc: "R01AA08", cls: "Topical alpha-agonist decongestant (nose and eye)", risk: "Standard",
  linked: ["xylometazoline", "oxymetazoline"],
  forms: ["Nasal drops 0.05% [FDA].", "Eye drops 0.03% with glycerin 0.5% [FDA-2]; combinations with pheniramine exist [UNVERIFIED-KNOWLEDGE]."],
  moa: "Alpha-adrenergic vasoconstriction [UNVERIFIED-KNOWLEDGE].",
  pk: ["Local action [UNVERIFIED-KNOWLEDGE]."],
  ind: { adult: ["Nasal congestion from colds, hay fever, sinusitis [FDA].", "Eye redness relief [FDA-2]."], paed: ["Nasal drops from 12 years [FDA]."] },
  adult: [["Nasal 0.05%", "1–2 drops each nostril no more often than every 6 h; max 3 days [FDA]."], ["Eye", "1–2 drops up to 4 times daily; stop if not better in 72 h [FDA-2]."]],
  paed: { tiers: ["Nasal: not under 12 years unless a doctor directs [FDA]."], transition: "Adult dose from 12 years.", calcNote: "Drops — no calculator." },
  adj: { other: "Overuse causes rebound nasal congestion or more eye redness [FDA] [FDA-2]." },
  tox: { human: "Ingestion by small children can cause CNS depression, bradycardia and hypothermia [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "Poison centre; supportive [FDA]." },
  contra: ["MAOI now or within 2 weeks [FDA].", "Narrow-angle glaucoma — ask a doctor (eye drops) [FDA-2]."],
  ae: { common: ["Stinging, sneezing, dilated pupils (eye) [FDA] [FDA-2]."], serious: ["Rebound congestion [FDA]"] },
  monitor: ["Stop after 3 days (nose) or 72 h (eye) [FDA] [FDA-2]."],
  local: notBT("Saline; xylometazoline where stocked."),
  calc: [],
  sources: [["FDA", "Naphazoline hydrochloride 0.05% nasal drops — US OTC label, 2025-12-18", CU_DM("30cade3d-208f-8594-e063-6394a90ad2a0")], ["FDA-2", "Maximum redness relief eye drops (glycerin 0.5%, naphazoline 0.03%) — US OTC label, 2023-12-20", CU_DM("1b26cd3b-4a05-4623-b320-01f22b3106ff")], NEML_SRC],
  dose: { tagline: "Decongestant drops — nose 0.05% 1–2 drops 6-hourly for ≤ 3 days; eye 1–2 drops up to 4×/day for ≤ 72 h.",
    adult: [{ ind: "Nose", text: "1–2 drops each nostril ≥ 6 h apart; ≤ 3 days." }, { ind: "Eye redness", text: "1–2 drops up to 4×/day." }],
    child: [{ ind: "< 12 y", text: "Nasal drops only if a doctor directs." }] }
});

FDB_M("prilocaine", {
  inn: "Prilocaine", atc: "N01BB04", cls: "Amide local anaesthetic", risk: "Standard",
  linked: ["lidocaine", "bupivacaine"],
  forms: ["Injection 1% (10 mg/mL) [UK-SmPC].", "Dental cartridges with felypressin; EMLA cream with lidocaine [UNVERIFIED-KNOWLEDGE]."],
  moa: "Blocks sodium channels in nerve membranes [UNVERIFIED-KNOWLEDGE].",
  pk: ["Systemic toxicity may appear 15–60 min after overdose [UK-SmPC]."],
  ind: { adult: ["Infiltration anaesthesia and nerve blocks [UK-SmPC]."], paed: ["From 6 months [UK-SmPC]."] },
  adult: [["Maximum", "Healthy adults: not more than 400 mg; lowest effective dose; aspirate to avoid intravascular injection [UK-SmPC]."], ["Elderly / debilitated", "Smaller doses [UK-SmPC]."]],
  paed: { tiers: ["Over 6 months: up to 5 mg/kg [UK-SmPC].", "Not under 6 months; not for obstetric paracervical or pudendal block [UK-SmPC]."], transition: "Adult maximum 400 mg.", calcNote: "Maximum dose, mg/kg." },
  adj: { other: "Multi-dose vials (with preservative) not for spinal, epidural, eye blocks or > 15 mL [UK-SmPC]." },
  tox: { human: "Local anaesthetic systemic toxicity; methaemoglobinaemia [UK-SmPC].", animal: LD, manage: "Resuscitation; methylene blue 1 mg/kg IV over 5 min for methaemoglobinaemia — do not repeat [UK-SmPC]." },
  contra: ["Hypersensitivity to amide local anaesthetics or parabens/PABA [UK-SmPC].", "Anaemia; congenital or acquired methaemoglobinaemia [UK-SmPC]."],
  ae: { common: ["Dizziness, perioral tingling [UNVERIFIED-KNOWLEDGE]."], serious: ["Methaemoglobinaemia (higher risk in infants) [UK-SmPC]", "Seizures, arrhythmia from systemic toxicity [UNVERIFIED-KNOWLEDGE]"] },
  monitor: ["ECG, oxygen saturation and consciousness during major blocks [UNVERIFIED-KNOWLEDGE]."],
  local: notBT("Lidocaine per NEML."),
  calc: [
    { drug: "prilocaine", indication_id: "adult", label: "Maximum dose, healthy adult — 400 mg", route: "SC", population: ADULT,
      basis: "fixed", dose: { value: 400, unit: "mg", per: "dose" }, interval_h: null, divided_doses: 1, caps: { max_single: 400, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "injection", strength: 10, unit: "mg/mL" }], rounding: "Maximum — use the lowest effective dose",
      flags: ["This is a ceiling, not a target", "Aspirate before injecting"], sources: ["UK-SmPC"] },
    { drug: "prilocaine", indication_id: "child", label: "Maximum dose, child over 6 months — 5 mg/kg", route: "SC", population: pop(6, 215.999, null, null),
      basis: "mg_per_kg", dose: { value: 5, unit: "mg", per: "dose" }, interval_h: null, divided_doses: 1, caps: { max_single: 400, unit: "mg" }, weight_basis: "actual",
      formulations: [{ form: "injection", strength: 10, unit: "mg/mL" }], rounding: "Maximum — use the lowest effective dose",
      flags: ["This is a ceiling, not a target", "Methaemoglobinaemia risk"], sources: ["UK-SmPC"] }
  ],
  sources: [["UK-SmPC", "Prilocaine hydrochloride 1% solution for injection — SmPC, eMC product 870, revised Apr 2022", EMC(870)], NEML_SRC],
  dose: { tagline: "Amide local anaesthetic — max 400 mg in adults, 5 mg/kg in children over 6 months; can cause methaemoglobinaemia.",
    adult: [{ ind: "Maximum", text: "400 mg.", calc: ["adult"] }],
    child: [{ ind: "> 6 months", text: "Up to 5 mg/kg.", calc: ["child"] }] }
});

})();
/* Brands (PharmEasy India, MedEx Bangladesh), 2026-12-09 */
(function(){ const B = {"pirfenidone":{"IN":[["Pirfib","Chemo Healthcare Pvt Ltd","Pirfib 801Mg Strip Of 10 Tablets"],["Pirfenex","Cipla Limited","Pirfenex 200Mg Strip Of 15 Tablets"],["Pirmax","Johnlee Pharmaceuticals Pvt Ltd","Pirmax 200Mg Strip Of 10 Tablets"]],"BD":[["Pulmofib","Beacon Pharmaceuticals PLC","534 mg"],["Pulfibro","UniMed UniHealth Pharmaceuticals Ltd","267 mg"],["Pulmova","NIPRO JMI Pharma Ltd","267 mg"]],"src":["https://pharmeasy.in/online-medicine-order/pirfib-801mg-strip-of-10-tablets-4489927","https://pharmeasy.in/online-medicine-order/pirfenex-200mg-strip-of-15-tablets-222425","https://pharmeasy.in/online-medicine-order/pirmax-200mg-strip-of-10-tablets-237443","https://medex.com.bd/brands/33454/pulmofib-534-mg-tablet","https://medex.com.bd/brands/35433/pulmova-267-mg-tablet"]}};
  Object.entries(B).forEach(([id,b]) => { if (window.FDB && window.FDB[id] && !((window.FDB[id].brands||{}).IN||[]).length) window.FDB[id].brands = b; }); })();
