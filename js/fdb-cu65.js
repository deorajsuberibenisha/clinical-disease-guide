/* Clinical Disease Guide — Drug monograph database, batch CU-65 (11 Dec 2026): floctafenine, cefalotin, choline theophyllinate (oxtriphylline), buphenine (nylidrin), ancestim.
   Sources: UK SmPC (electronic medicines compendium) and Health Canada product monographs — no current US labels for these products.
   Same rules as js/fdb-a2.js. Uses FDB_M from js/fdb-a2.js (must load after it). */
(function () { // CU-65 scope
const NEML_SRC = ["BT-NEML", "National Essential Medicines List 2025 — Ministry of Health, Bhutan", ""];
const notBT = (alt) => ({ neml: "Not on the Bhutan NEML 2025 [BT-NEML]." + (alt ? " " + alt : ""), strengths: "Not available through the Bhutan formulary.", stg: "Not in Bhutan STG 2024 [BT-STG]." });
const LD = "Animal LD50: Not established in primary source. [NEP]";
const ADULT = { min_age_months: 216, max_age_months: null, min_weight_kg: null, max_weight_kg: null };
const pop = (a, b, w1, w2) => ({ min_age_months: a, max_age_months: b, min_weight_kg: w1, max_weight_kg: w2 });
const UK = (t, id, rev) => ["UK-SmPC", t + " — SmPC, revised " + rev + " (electronic medicines compendium)", "https://www.medicines.org.uk/emc/product/" + id + "/smpc"];
const ISMP_SRC = ["ISMP", "ISMP list of high-alert medications in acute care settings — ISMP/ECRI", "https://home.ecri.org/blogs/guidance-insights-tools/high-alert-medications-in-acute-care-settings"];
const HC = (t, pdf, rev) => ["HC-PM", t + " — Product Monograph, " + rev + " (Health Canada Drug Product Database)", pdf];

const NSAID_BOX = (P) => "Risk of Cardiovascular (CV) Adverse Events: " + P + " is a non-steroidal anti-inflammatory drug (NSAID). Use of some NSAIDs is associated with an increased incidence of cardiovascular adverse events (such as myocardial infarction, stroke or thrombotic events) which can be fatal. The risk may increase with duration of use. Patients with cardiovascular disease or risk factors for cardiovascular disease may be at greater risk. Caution should be exercised in prescribing " + P + " to any patient with ischemic heart disease (including but NOT limited to acute myocardial infarction, history of myocardial infarction and/or angina), cerebrovascular disease (including but NOT limited to stroke, cerebrovascular accident, transient ischemic attacks and/or amaurosis fugax) and/or congestive heart failure (NYHA II-IV). Use of NSAIDs, such as " + P + ", can promote sodium retention in a dose-dependent manner, through a renal mechanism, which can result in increased blood pressure and/or exacerbation of congestive heart failure. Randomized clinical trials with " + P + " have not been designed to detect differences in cardiovascular events in a chronic setting. Therefore, caution should be exercised when prescribing " + P + ". Risk of Gastrointestinal (GI) Adverse Events: Use of NSAIDs, such as " + P + ", is associated with an increased incidence of gastrointestinal adverse events (such as peptic/duodenal ulceration, perforation, obstruction and gastrointestinal bleeding). Risk in Pregnancy: Caution should be exercised in prescribing " + P + " during the first and second trimesters of pregnancy. Use of NSAIDS at approximately 20 weeks of gestation or later may cause fetal renal dysfunction leading to oligohydramnios and neonatal renal impairment or failure. " + P + " is contraindicated for use during the third trimester because of risk of premature closure of the ductus arteriosus and uterine inertia (prolonged parturition). [HC-PM]";

FDB_M("floctafenine", {
  inn: "Floctafenine", atc: "N02BG04", cls: "NSAID analgesic (anthranilic acid derivative)", risk: "Standard",
  linked: ["ibuprofen", "naproxen", "diclofenac", "paracetamol", "tiaprofenic-acid"],
  forms: ["Tablets 200 mg, 400 mg [HC-PM]."],
  moa: "Non-steroidal anti-inflammatory analgesic [HC-PM].",
  pk: ["Serum levels slightly raised in renal insufficiency [HC-PM]."],
  ind: { adult: ["Short-term use in acute pain of mild and moderate severity [HC-PM]."], paed: ["Contraindicated under 18 years [HC-PM]."] },
  adult: [["Acute pain", "200–400 mg every 6–8 h as required; max 1,200 mg/day; short-term [HC-PM]."], ["Elderly, debilitated", "Start lower than usual, adjust under close supervision [HC-PM]."], ["Renal insufficiency", "Dose may be reduced [HC-PM]."], ["How to take", "After a meal or food, with a glass of water [HC-PM]."]],
  paed: { tiers: ["Contraindicated (< 18 years) [HC-PM]."], transition: "Adults only.", calcNote: "Adult fixed dose." },
  adj: { renal: "Consider dose reduction; contraindicated if CrCl < 30 mL/min or deteriorating renal disease [HC-PM].", hepatic: "Contraindicated in severe impairment or active liver disease [HC-PM].", preg: "Caution in 1st–2nd trimester; contraindicated in the 3rd trimester and in breastfeeding [HC-PM].", other: "Contraindicated with beta-blockers and in coronary heart disease (severe hypersensitivity reactions reported) [HC-PM]." },
  tox: { human: "Few overdose cases; no consistent symptoms; all recovered [HC-PM].", animal: LD, manage: "Gastric emptying, maintain urine output, supportive care [HC-PM]." },
  contra: ["Hypersensitivity to floctafenine or other NSAIDs; ASA-intolerance syndrome (asthma, urticaria, nasal polyps) [HC-PM].", "Coronary heart disease; severe cardiac insufficiency; ischaemic cardiomyopathy; severe uncontrolled heart failure; peri-operative CABG [HC-PM].", "Concomitant beta-blockers; other NSAIDs [HC-PM].", "Active peptic ulcer or GI bleeding; IBD; cerebrovascular or other bleeding disorders [HC-PM].", "Severe liver impairment; CrCl < 30 mL/min; hyperkalaemia [HC-PM].", "Third trimester; breastfeeding; age < 18 years [HC-PM]."],
  ae: { common: ["GI upset [UNVERIFIED-KNOWLEDGE]."], serious: ["Severe hypersensitivity reactions; sensitivity may increase with intermittent use [HC-PM]", "MI, stroke, heart failure [HC-PM]", "GI ulceration, perforation, bleeding [HC-PM]"] },
  monitor: ["Renal function, potassium, blood pressure [HC-PM]."],
  local: notBT("Paracetamol and ibuprofen are the NEML analgesics [UNVERIFIED-KNOWLEDGE]."),
  calc: [
    { drug: "floctafenine", indication_id: "adult", label: "Acute pain, adults — 200–400 mg every 6–8 h (max 1,200 mg/day)", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 200, value_max: 400, unit: "mg", per: "dose" }, interval_h: 8, divided_doses: 3, caps: { max_single: 400, max_daily: 1200, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "tablet", strength: 200, unit: "mg", whole: true }], rounding: "Whole 200 mg tablets",
      renal: [{ crcl_min: 0, crcl_max: 29.999, action: "avoid", note: "CrCl under 30: contraindicated" }],
      flags: ["As required, every 6–8 h", "Max 1,200 mg/day", "After food", "Not with beta-blockers"], sources: ["HC-PM"] }
  ],
  sources: [HC("FLOCTAFENINE tablets 200/400 mg, AA Pharma", "https://pdf.hres.ca/dpd_pm/00075245.PDF", "revised 16 Apr 2024"), NEML_SRC],
  dose: { tagline: "Short-term NSAID analgesic for mild–moderate acute pain — 200–400 mg every 6–8 h, max 1,200 mg/day; not with beta-blockers or coronary disease.",
    boxedTitle: "NSAIDs: cardiovascular, GI and pregnancy risks", boxed: NSAID_BOX("FLOCTAFENINE"),
    adult: [{ ind: "Acute pain", text: "200–400 mg every 6–8 h as needed; max 1,200 mg/day.", calc: ["adult"] }],
    child: [{ ind: "—", text: "Contraindicated under 18 years." }] }
});

FDB_M("cefalotin", {
  inn: "Cefalotin (cephalothin)", atc: "J01DB03", cls: "First-generation cephalosporin (parenteral)", risk: "Standard",
  linked: ["cefazolin", "cefalexin", "cloxacillin", "vancomycin"],
  forms: ["Powder for injection 1 g vial (IM reconstitution ~200 mg/mL; IV ~95 mg/mL); contains sodium bicarbonate buffer [HC-PM]."],
  moa: "Bactericidal; inhibits bacterial cell-wall synthesis [HC-PM].",
  pk: ["Renally cleared — usual doses can give excessive levels in renal impairment [HC-PM]."],
  ind: { adult: ["Serious infections by susceptible organisms: respiratory, skin/soft tissue (incl. peritonitis), genitourinary, septicaemia incl. endocarditis, meningitis, bone and joint [HC-PM].", "Perioperative prophylaxis in contaminated or clean (bone, open-heart, gynaecological, urological, head-and-neck) surgery; not for lower-GI surgery [HC-PM]."], paed: ["Infants and children: 100 mg/kg/day (80–160) in divided doses [HC-PM]."] },
  adult: [["Usual", "500 mg to 2 g every 4–6 h [HC-PM]."], ["Uncomplicated pneumonia, furunculosis with cellulitis, most UTIs", "500 mg every 6 h [HC-PM]."], ["Severe", "Give every 4 h or raise to 1 g; life-threatening: up to 2 g every 4 h; IV 4–12 g/day (septicaemia 6–8 g/day at first) [HC-PM]."], ["Surgical prophylaxis", "2 g IV just before surgery, 2 g during long procedures, then 2 g every 6 h for 1–2 days [HC-PM]."], ["Renal impairment", "IV loading 1–2 g, then maximum maintenance: CrCl 50–80: 2 g q6h; 25–50: 1.5 g q6h; 10–25: 1 g q6h; 2–10: 0.5 g q6h; < 2: 0.5 g q8h [HC-PM]."]],
  paed: { tiers: ["100 mg/kg/day (range 80–160) in divided doses [HC-PM].", "Group A strep: treat ≥ 10 days [HC-PM]."], transition: "Adult doses for older children.", calcNote: "mg/kg/day split every 6 h." },
  adj: { renal: "Use the maximum-dose table (CrCl bands) [HC-PM].", preg: "Safety not established [HC-PM].", other: "Partial cross-allergy with penicillins — caution [HC-PM]. False-positive urine glucose with Benedict's/Fehling's/Clinitest [HC-PM]." },
  tox: { human: "Up to 12 g/day used without systemic toxicity; large doses can cause seizures, especially in renal impairment [HC-PM].", animal: LD, manage: "Stop the drug; anticonvulsants if needed; haemodialysis in overwhelming overdose [HC-PM]." },
  contra: ["Hypersensitivity to cephalosporins [HC-PM]."],
  ae: { common: ["Rash, urticaria; eosinophilia; drug fever [HC-PM].", "IM pain and induration; thrombophlebitis with > 6 g/day IV for > 3 days [HC-PM]."], serious: ["Anaphylaxis [HC-PM]", "Neutropenia, thrombocytopenia, haemolytic anaemia; positive Coombs' test [HC-PM]", "Pseudomembranous colitis [HC-PM]", "Nephrotoxicity with aminoglycosides or potent diuretics [HC-PM]"] },
  monitor: ["Renal function, especially at maximum doses or with nephrotoxic drugs [HC-PM].", "Culture and susceptibility [HC-PM]."],
  local: notBT("Cefazolin is the usual first-generation alternative [UNVERIFIED-KNOWLEDGE]."),
  calc: [
    { drug: "cefalotin", indication_id: "adult", label: "Infections, adults — 0.5–2 g IV/IM every 6 h", route: "IV/IM", population: ADULT,
      basis: "fixed", dose: { value: 500, value_max: 2000, unit: "mg", per: "dose" }, interval_h: 6, divided_doses: 4, caps: { max_single: 2000, max_daily: 12000, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "vial (reconstituted IV)", strength: 95, unit: "mg/mL" }], rounding: "Nearest 0.5 mL",
      renal: [{ crcl_min: 25, crcl_max: 49.999, action: "lower_of", abs_dose: 1500, interval_h: 6, note: "CrCl 25–50: max 1.5 g q6h" },
              { crcl_min: 10, crcl_max: 24.999, action: "lower_of", abs_dose: 1000, interval_h: 6, note: "CrCl 10–25: max 1 g q6h" },
              { crcl_min: 2, crcl_max: 9.999, action: "lower_of", abs_dose: 500, interval_h: 6, note: "CrCl 2–10: max 0.5 g q6h" },
              { crcl_min: 0, crcl_max: 1.999, action: "lower_of", abs_dose: 500, interval_h: 8, note: "CrCl under 2: max 0.5 g q8h" }],
      flags: ["Severe: every 4 h; life-threatening up to 2 g every 4 h", "Renal impairment: IV loading 1–2 g first"], sources: ["HC-PM"] },
    { drug: "cefalotin", indication_id: "surg", label: "Surgical prophylaxis — 2 g IV before surgery, then every 6 h for 1–2 days", route: "IV", population: ADULT,
      basis: "fixed", dose: { value: 2000, unit: "mg", per: "dose" }, interval_h: 6, divided_doses: 4, caps: { max_single: 2000, max_daily: 8000, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "vial (reconstituted IV)", strength: 95, unit: "mg/mL" }], rounding: "Nearest 0.5 mL",
      flags: ["2 g during long procedures", "Not for lower-GI surgery"], sources: ["HC-PM"] },
    { drug: "cefalotin", indication_id: "child", label: "Infants and children — 80–160 mg/kg/day every 6 h", route: "IV/IM", population: pop(1, 215, null, null),
      basis: "mg_per_kg", dose: { value: 80, value_max: 160, unit: "mg", per: "day" }, interval_h: 6, divided_doses: 4, caps: { max_single: 2000, max_daily: 12000, unit: "mg" }, weight_basis: "actual",
      formulations: [{ form: "vial (reconstituted IV)", strength: 95, unit: "mg/mL" }], rounding: "Nearest 0.1 mL",
      flags: ["Usual 100 mg/kg/day", "Not above adult doses"], sources: ["HC-PM"] }
  ],
  sources: [HC("CEPORACIN (cephalothin sodium for injection 1 g), Mylan", "https://pdf.hres.ca/dpd_pm/00024603.PDF", "prepared 31 Mar 2014"), NEML_SRC],
  dose: { tagline: "First-generation IV/IM cephalosporin — 0.5–2 g every 4–6 h (up to 12 g/day); children 100 mg/kg/day; cut doses by CrCl.",
    adult: [{ ind: "Serious infections", text: "0.5–2 g every 4–6 h; max 12 g/day; renal maxima by CrCl.", calc: ["adult"] }, { ind: "Surgical prophylaxis", text: "2 g IV pre-op, then 2 g every 6 h for 1–2 days.", calc: ["surg"] }],
    child: [{ ind: "Infections", text: "100 mg/kg/day (80–160) divided every 6 h.", calc: ["child"] }] }
});

FDB_M("choline-theophyllinate", {
  inn: "Choline theophyllinate (oxtriphylline)", atc: "R03DA02", cls: "Xanthine bronchodilator (choline salt of theophylline)", risk: "Standard",
  linked: ["theophylline", "aminophylline", "salbutamol"],
  forms: ["Oral solution 100 mg/5 mL (= 64 mg theophylline per 5 mL); contains 20% alcohol and sugar [HC-PM]."],
  moa: "Same actions as theophylline: bronchial smooth-muscle relaxation, respiratory stimulation [HC-PM].",
  pk: ["Theophylline half-life ~4.5 h in adults (3–9.5 h), ~3.6 h in children; steady state in 1–2 days [HC-PM].", "Hepatic metabolism; ~10% excreted unchanged [HC-PM]."],
  ind: { adult: ["Reversible bronchoconstriction in asthma, COPD/emphysema, chronic bronchitis [HC-PM]."], paed: ["Children ≥ 10 years; not recommended under 10 years [HC-PM]."] },
  adult: [["Start", "10 mL (200 mg oxtriphylline = 128 mg theophylline) four times daily [HC-PM]."], ["Maintenance", "Titrate to response and serum theophylline 10–20 mg/L (55–110 µmol/L); usual 40–60 mL/day (800–1,200 mg oxtriphylline) every 6–8 h [HC-PM]."], ["How to take", "Preferably before meals with water [HC-PM]."]],
  paed: { tiers: ["10–14 years and older: start 5–10 mL; usual 5–10 mL per 10 kg per day (10–20 mg oxtriphylline/kg/day), every 6–8 h [HC-PM].", "Under 10 years: not recommended — small safety margin [HC-PM]."], transition: "Adult doses in adults.", calcNote: "Doses in mg oxtriphylline; 5 mL = 100 mg." },
  adj: { other: "Many interactions alter theophylline levels; propranolol is antagonised [HC-PM]. Do not combine with rectal xanthines in children [HC-PM]." },
  tox: { human: "Fatalities reported; peripheral vascular collapse [HC-PM].", animal: LD, manage: "Check serum theophylline; supportive care [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Hypersensitivity to theophylline derivatives [HC-PM].", "Coronary artery disease where myocardial stimulation may harm [HC-PM].", "Seizure disorder unless on anticonvulsants [HC-PM].", "Peptic ulcer [HC-PM]."],
  ae: { common: ["Nausea, GI upset, CNS stimulation [UNVERIFIED-KNOWLEDGE]."], serious: ["Toxicity with levels > 20 mg/L: arrhythmia, seizures [UNVERIFIED-KNOWLEDGE]", "Peripheral vascular collapse in overdose [HC-PM]"] },
  monitor: ["Serum theophylline 10–20 mg/L [HC-PM]."],
  local: notBT("Theophylline and aminophylline are the usual xanthines [UNVERIFIED-KNOWLEDGE]."),
  calc: [
    { drug: "choline-theophyllinate", indication_id: "adult", label: "Bronchospasm, adults — start 200 mg (10 mL) four times daily", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 200, unit: "mg", per: "dose" }, interval_h: 6, divided_doses: 4, caps: { max_single: 200, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "oral solution", strength: 20, unit: "mg/mL" }], rounding: "Nearest 1 mL",
      flags: ["Then titrate to serum theophylline 10–20 mg/L", "Usual 800–1,200 mg/day"], sources: ["HC-PM"] },
    { drug: "choline-theophyllinate", indication_id: "child", label: "Children ≥ 10 years — 10–20 mg/kg/day in 4 doses", route: "PO", population: pop(120, 215, null, null),
      basis: "mg_per_kg", dose: { value: 10, value_max: 20, unit: "mg", per: "day" }, interval_h: 6, divided_doses: 4, caps: { max_daily: 1200, unit: "mg" }, weight_basis: "actual",
      formulations: [{ form: "oral solution", strength: 20, unit: "mg/mL" }], rounding: "Nearest 0.5 mL",
      flags: ["= 5–10 mL per 10 kg per day", "Not under 10 years", "Capped at the usual adult total (1,200 mg/day)"], sources: ["HC-PM"] }
  ],
  sources: [HC("CHOLEDYL (oxtriphylline oral solution 100 mg/5 mL), Searchlight Pharma", "https://pdf.hres.ca/dpd_pm/00067902.PDF", "prepared 18 Oct 2022"), NEML_SRC],
  dose: { tagline: "Theophylline salt (5 mL = 100 mg = 64 mg theophylline) — adults start 10 mL QDS; children ≥ 10 y 5–10 mL per 10 kg/day; check levels.",
    adult: [{ ind: "Asthma / COPD", text: "Start 200 mg (10 mL) QDS; usual 800–1,200 mg/day; levels 10–20 mg/L.", calc: ["adult"] }],
    child: [{ ind: "≥ 10 years", text: "10–20 mg/kg/day in 3–4 doses.", calc: ["child"] }] }
});

FDB_M("buphenine", {
  inn: "Buphenine (nylidrin)", atc: "C04AA02 G02CA02", cls: "Beta-adrenergic peripheral vasodilator", risk: "Standard",
  linked: ["pentoxifylline", "cilostazol"],
  forms: ["Tablets 6 mg nylidrin hydrochloride, scored [HC-PM]."],
  moa: "Beta-receptor stimulation; dilates skeletal-muscle arterioles and raises cardiac output [HC-PM].",
  pk: ["Oral [HC-PM]."],
  ind: { adult: ["Possible benefit in peripheral vascular disorders: arteriosclerosis obliterans, Buerger's disease, diabetic vascular disease, night cramps, Raynaud's, ischaemic ulcers, frostbite, thrombophlebitis [HC-PM].", "Elderly with mild–moderate symptoms of organic mental disorders (not Alzheimer's or normal ageing) [HC-PM]."], paed: ["No paediatric use in the monograph [HC-PM]."] },
  adult: [["Peripheral vascular disorders", "12–48 mg/day in 3–4 divided doses [HC-PM]."], ["Organic mental disorders", "12–24 mg/day in 3–4 divided doses [HC-PM]."]],
  paed: { tiers: ["Not studied [HC-PM]."], transition: "Adults.", calcNote: "Adult fixed daily range." },
  adj: { preg: "Safety not established; avoid in women of child-bearing potential unless benefit outweighs risk [HC-PM].", other: "Weigh risks in tachyarrhythmia or uncompensated heart failure [HC-PM]." },
  tox: { human: "Headache, flushing, palpitation, sinus tachycardia, fall in diastolic pressure, chest pain [HC-PM].", animal: LD, manage: "Mild sedative or beta-blocker titrated to cardiovascular response [HC-PM]." },
  contra: ["Acute myocardial infarction; paroxysmal tachycardia; progressive angina; thyrotoxicosis [HC-PM]."],
  ae: { common: ["Tremor, nervousness, weakness, dizziness, palpitations, nausea, vomiting [HC-PM]."], serious: ["Postural hypotension; allergic reactions [HC-PM]"] },
  monitor: ["Heart rate and blood pressure [UNVERIFIED-KNOWLEDGE]."],
  local: notBT(),
  calc: [
    { drug: "buphenine", indication_id: "pvd", label: "Peripheral vascular disorders, adults — 12–48 mg/day in 4 doses", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 12, value_max: 48, unit: "mg", per: "day" }, interval_h: 6, divided_doses: 4, caps: { max_single: 12, max_daily: 48, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "tablet", strength: 6, unit: "mg" }], rounding: "Half (3 mg) or whole 6 mg tablets",
      flags: ["3–4 divided doses"], sources: ["HC-PM"] },
    { drug: "buphenine", indication_id: "omd", label: "Organic mental disorders (elderly) — 12–24 mg/day in 4 doses", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 12, value_max: 24, unit: "mg", per: "day" }, interval_h: 6, divided_doses: 4, caps: { max_single: 6, max_daily: 24, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "tablet", strength: 6, unit: "mg" }], rounding: "Half (3 mg) or whole 6 mg tablets",
      flags: ["Exclude treatable causes first", "Not for Alzheimer's disease"], sources: ["HC-PM"] }
  ],
  sources: [HC("ARLIDIN (nylidrin hydrochloride tablets 6 mg), Searchlight Pharma", "https://pdf.hres.ca/dpd_pm/00069334.PDF", "prepared 27 Jan 2023"), NEML_SRC],
  dose: { tagline: "Beta-agonist vasodilator — 12–48 mg/day in 3–4 doses for peripheral vascular disease; 12–24 mg/day for organic mental symptoms.",
    adult: [{ ind: "Peripheral vascular disorders", text: "12–48 mg/day in 3–4 doses.", calc: ["pvd"] }, { ind: "Organic mental disorders (elderly)", text: "12–24 mg/day in 3–4 doses.", calc: ["omd"] }],
    child: [{ ind: "—", text: "No paediatric use." }] }
});

FDB_M("ancestim", {
  inn: "Ancestim (recombinant stem cell factor)", atc: "L03AA12", cls: "Haematopoietic growth factor — stem-cell mobiliser", risk: "Standard",
  linked: ["filgrastim", "lenograstim", "plerixafor"],
  forms: ["Lyophilised powder 1,875 mcg/vial; reconstitute with 1.2 mL water → 1,500 mcg/mL (1.0 mL withdrawable) [HC-PM]."],
  moa: "Stem cell factor; with filgrastim gives a sustained rise in peripheral-blood progenitor cells (PBPC) [HC-PM].",
  pk: ["SC only [HC-PM]."],
  ind: { adult: ["With filgrastim to mobilise PBPC for collection (with or without mobilising chemotherapy) and reduce the number of aphereses [HC-PM]."], paed: ["Safety and efficacy in paediatric cancer patients not established [HC-PM]."] },
  adult: [["PBPC mobilisation", "20 mcg/kg/day SC with filgrastim, as separate injections at different sites; never above the recommended dose [HC-PM]."], ["Cytokine-alone regimen", "Daily with apheresis from day 5; check WBC after 4 days [HC-PM]."], ["After chemotherapy", "Start 24 h after cytotoxic chemotherapy; begin apheresis when WBC rises through 4 × 10⁹/L [HC-PM]."], ["Premedication", "H1 + H2 antihistamines and a beta-agonist bronchodilator from 24 h before the first to 48 h after the last dose [HC-PM]."]],
  paed: { tiers: ["Not established [HC-PM]."], transition: "Adults.", calcNote: "20 mcg/kg/day SC." },
  adj: { other: "Not within 24 h before or after cytotoxic chemo-radiotherapy [HC-PM]. Hospital setting; observe ≥ 1 h after each dose; no self-administration [HC-PM]." },
  tox: { human: "Maximum tolerated dose not determined; allergic reactions rise with dose (10/37 at 30–100 mcg/kg/day) [HC-PM].", animal: LD, manage: "Treat allergic reactions (antihistamines, steroids, adrenaline) [HC-PM]." },
  contra: ["Hypersensitivity to E. coli-derived proteins or ancestim [HC-PM].", "IV injection or infusion — SC only [HC-PM]."],
  ae: { common: ["Injection-site reactions [UNVERIFIED-KNOWLEDGE]."], serious: ["Systemic allergic (anaphylactoid) reactions in ~5%: urticaria, dyspnoea, throat tightness, angioedema, hypotension [HC-PM]", "Leukocytosis ≥ 100 × 10⁹/L (~13%) [HC-PM]"] },
  monitor: ["Observe ≥ 1 h after each dose [HC-PM].", "WBC after 4 days [HC-PM]."],
  local: notBT(),
  calc: [
    { drug: "ancestim", indication_id: "pbpc", label: "PBPC mobilisation — 20 mcg/kg/day SC (with filgrastim)", route: "SC", population: ADULT,
      basis: "mg_per_kg", dose: { value: 20, unit: "mcg", per: "dose" }, interval_h: 24, divided_doses: 1, caps: {}, weight_basis: "actual",
      formulations: [{ form: "vial (reconstituted)", strength: 1500, unit: "mcg/mL" }], rounding: "Nearest 0.05 mL",
      flags: ["Never above 20 mcg/kg/day", "Premedicate H1 + H2 + bronchodilator", "SC only — never IV"], sources: ["HC-PM"] }
  ],
  sources: [HC("STEMGEN (ancestim 1,875 mcg/vial), BioVitrum", "https://pdf.hres.ca/dpd_pm/00007290.PDF", "approved 26 Jan 2009"), NEML_SRC],
  dose: { tagline: "Stem cell factor for PBPC mobilisation with filgrastim — 20 mcg/kg/day SC; premedicate; anaphylactoid risk.",
    adult: [{ ind: "PBPC mobilisation", text: "20 mcg/kg/day SC with filgrastim.", calc: ["pbpc"] }],
    child: [{ ind: "—", text: "Not established." }] }
});

/*NEXT*/
})();
/* Brands (PharmEasy India, MedEx Bangladesh), 2026-12-11 */
(function(){ const B = {"buphenine":{"IN":[["Arlidin","Usv Pvt Ltd","Arlidin 6Mg Strip Of 10 Tablets"]],"BD":[],"src":["https://pharmeasy.in/online-medicine-order/arlidin-6mg-tab-35379"]}};
  Object.entries(B).forEach(([id,b]) => { if (window.FDB && window.FDB[id] && !((window.FDB[id].brands||{}).IN||[]).length) window.FDB[id].brands = b; }); })();
