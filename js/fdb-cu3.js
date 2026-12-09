/* Clinical Disease Guide — Drug monograph database, batch CU-3 (9 Dec 2026).
   Commonly used in South Asia, no US label. Sources: EU Article 31 referral outcomes (EMA) — the annex text sets the
   EU-wide indication, dose and contraindications (trimetazidine and diacerein Annex III saved in _work/research/ema/);
   UK SmPCs from the electronic medicines compendium (piracetam = Nootropil, dexketoprofen = Keral).
   Thiocolchicoside and nimesulide: dose limits from the EMA referral pages (annex text not retrieved — other details marked).
   Same rules as js/fdb-a2.js. Uses FDB_M from js/fdb-a2.js (must load after it). */
(function () { // CU-3 scope
const NEML_SRC = ["BT-NEML", "National Essential Medicines List 2025 — Ministry of Health, Bhutan", ""];
const notBT = { neml: "Not on the Bhutan NEML 2025 [BT-NEML].", strengths: "Not available through the Bhutan formulary.", stg: "Not in Bhutan STG 2024 [BT-STG]." };
const LD = "Animal LD50: Not established in primary source. [NEP]";
const ADULT = { min_age_months: 216, max_age_months: null, min_weight_kg: null, max_weight_kg: null };
const pop = (a, b, w1, w2) => ({ min_age_months: a, max_age_months: b, min_weight_kg: w1, max_weight_kg: w2 });

FDB_M("trimetazidine", {
  inn: "Trimetazidine", atc: "C01EB15", cls: "Metabolic anti-anginal (fatty-acid oxidation inhibitor)",
  linked: [],
  forms: ["Tablets 20 mg; modified-release tablets 35 mg; oral drops 20 mg/mL [EMA]."],
  moa: "Blocks long-chain 3-ketoacyl-CoA thiolase, shifting ischaemic heart muscle from fatty-acid to glucose oxidation [EMA].",
  pk: ["Exposure rises with kidney impairment and age [EMA]."],
  ind: { adult: ["Add-on treatment of stable angina in adults not controlled by, or intolerant of, first-line anti-anginal drugs [EMA].", "No longer authorised in the EU for tinnitus, vertigo or visual-field disturbance [EMA]."], paed: ["Not established under 18 years [EMA]."] },
  adult: [["Stable angina (add-on)", "35 mg MR twice daily with meals, or 20 mg three times daily with meals [EMA]."], ["CrCl 30–60 or elderly with CrCl 30–60", "35 mg MR once daily at breakfast, or 20 mg twice daily [EMA]."], ["CrCl under 30", "Contraindicated [EMA]."]],
  paed: { tiers: ["Not established under 18 years [EMA]."], transition: "Adults.", calcNote: "Fixed dose; kidney bands from the EU annex." },
  adj: { renal: "CrCl 30–60: 35 mg MR once daily (or 20 mg twice daily); under 30: contraindicated [EMA].", other: "Can cause or worsen parkinsonism, tremor, restless legs and gait instability — stop permanently if they occur; refer to a neurologist if they last over 4 months [EMA]. Falls, especially with antihypertensives [EMA]. Caution over 75 years [EMA]." },
  tox: { human: "No specific data [NEP].", animal: LD, manage: "Supportive." },
  contra: ["Hypersensitivity [EMA].", "Parkinson disease, parkinsonian symptoms, tremor, restless legs syndrome and related movement disorders [EMA].", "Severe kidney impairment (CrCl under 30) [EMA]."],
  ae: { common: ["Dizziness, headache, abdominal pain, diarrhoea, dyspepsia, nausea, vomiting, rash, itch, asthenia [EMA]."], serious: ["Parkinsonian symptoms, gait instability, restless legs — usually reversible after stopping [EMA]", "Orthostatic hypotension and falls [EMA]", "AGEP, angioedema; agranulocytosis, thrombocytopenia; hepatitis [EMA]"] },
  monitor: ["Tremor, gait and falls, especially in the elderly; kidney function [EMA]."],
  local: notBT,
  calc: [
    { drug: "trimetazidine", indication_id: "angina", label: "Stable angina (add-on) — 35 mg MR", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 35, unit: "mg", per: "dose" }, interval_h: 12, caps: { max_single: 35, max_daily: 70, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "MR tab", strength: 35, unit: "mg/tab", whole: true }], rounding: "Whole MR tablets",
      renal: [{ crcl_min: 30, crcl_max: 60, action: "reduce_dose", set_value: 35, interval_h: 24, note: "CrCl 30–60: 35 mg MR once daily at breakfast" }, { crcl_min: 0, crcl_max: 29.999, action: "avoid", note: "CrCl under 30: contraindicated" }],
      flags: ["With meals", "Stop permanently if tremor, parkinsonism or gait problems appear"], sources: ["EMA"] }
  ],
  sources: [["EMA", "Trimetazidine — Article 31 referral, Annex III (amended SmPC: indication, posology, contraindications); EC decision 3 Sep 2012 — European Medicines Agency", "https://www.ema.europa.eu/en/medicines/human/referrals/trimetazidine"], NEML_SRC],
  dose: { tagline: "Add-on anti-anginal; stop if tremor or gait problems; avoid if CrCl < 30.", adult: [{ ind: "Stable angina (add-on)", text: "35 mg MR twice daily (CrCl 30–60: once daily).", calc: ["angina"] }], child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("diacerein", {
  inn: "Diacerein", atc: "M01AX21", cls: "Interleukin-1 inhibitor (slow-acting osteoarthritis drug)",
  linked: [],
  forms: ["Capsules 50 mg [EMA]."],
  moa: "Its metabolite rhein inhibits interleukin-1 [UNVERIFIED-KNOWLEDGE].",
  pk: ["Delayed effect; take with food [EMA]."],
  ind: { adult: ["Symptoms of osteoarthritis of the hip or knee (delayed effect); not recommended in rapidly progressive hip osteoarthritis; to be started by specialists [EMA]."], paed: ["Not established [NEP]."] },
  adult: [["Hip or knee osteoarthritis", "50 mg once daily with the evening meal for 2–4 weeks, then 50 mg twice daily (breakfast and evening meal); swallow capsules whole [EMA]."], ["Age over 65", "Not recommended [EMA]."]],
  paed: { tiers: ["Not established [NEP]."], transition: "Adults.", calcNote: "Starting dose only." },
  adj: { hepatic: "Contraindicated with current or past liver disease [EMA].", other: "Stop if diarrhoea occurs (dehydration, low potassium); caution with diuretics and digoxin; avoid laxatives; limit alcohol [EMA]." },
  tox: { human: "Diarrhoea, dehydration, hypokalaemia [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "Fluids and potassium [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Current or past liver disease [EMA].", "Hypersensitivity [UNVERIFIED-KNOWLEDGE]."],
  ae: { common: ["Diarrhoea and abdominal pain (very common); frequent stools, flatulence; itch, rash, eczema [EMA].", "Dark yellow urine [UNVERIFIED-KNOWLEDGE]."], serious: ["Severe diarrhoea with dehydration and electrolyte disturbance [EMA]", "Acute liver injury, hepatitis — mostly in the first months [EMA]"] },
  monitor: ["Liver tests and symptoms; bowel habit; potassium if on diuretics [EMA]."],
  local: notBT,
  calc: [
    { drug: "diacerein", indication_id: "oa", label: "Hip or knee osteoarthritis — adult under 65", route: "PO", population: pop(216, 780, null, null),
      basis: "fixed", dose: { value: 50, unit: "mg", per: "dose" }, interval_h: 24, caps: { max_single: 50, max_daily: 100, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "cap", strength: 50, unit: "mg/cap" }], rounding: "Whole capsules",
      flags: ["Weeks 1–4: 50 mg once daily with the evening meal; then 50 mg twice daily", "Stop if diarrhoea", "Not with liver disease; not over 65"], sources: ["EMA"] }
  ],
  sources: [["EMA", "Diacerein — Article 31 referral, Annex III (amended SmPC); EC decision 4 Sep 2014 — European Medicines Agency", "https://www.ema.europa.eu/en/medicines/human/referrals/diacerein-containing-medicines-oral-administration"], NEML_SRC],
  dose: { tagline: "Slow-acting osteoarthritis capsule; stop if diarrhoea; never with liver disease.", adult: [{ ind: "Hip/knee osteoarthritis", text: "50 mg daily for 2–4 weeks, then 50 mg twice daily.", calc: ["oa"] }], child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("thiocolchicoside", {
  inn: "Thiocolchicoside", atc: "M03BX05", cls: "Muscle relaxant (colchicoside derivative)",
  linked: [],
  forms: ["Tablets/capsules 4, 8 mg; injection 4 mg/2 mL; topical forms [UNVERIFIED-KNOWLEDGE]."],
  moa: "GABA-A and glycine receptor effects [UNVERIFIED-KNOWLEDGE].",
  pk: ["A metabolite (M2, 3-demethylcolchicine) can damage dividing cells (aneuploidy) [EMA]."],
  ind: { adult: ["Only as add-on treatment of painful muscle contractures from acute spinal conditions, in adults and adolescents 16 years and older [EMA]."], paed: ["Not under 16 years [EMA]."] },
  adult: [["Oral", "Maximum 8 mg every 12 hours, for no more than 7 consecutive days [EMA]."], ["IM", "Maximum 4 mg every 12 hours, for no more than 5 days [EMA]."]],
  paed: { tiers: ["Under 16 years: not to be used [EMA]."], transition: "16 years: adult limits.", calcNote: "Maximum doses only." },
  adj: { pregnancy: "Not in pregnancy or breastfeeding, nor in women who could become pregnant without contraception [UNVERIFIED-KNOWLEDGE].", other: "Restricted in the EU (2014) because the M2 metabolite may cause aneuploidy — a risk for the fetus and male fertility [EMA]. Topical forms are not affected [EMA]." },
  tox: { human: "Diarrhoea and GI upset [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "Supportive." },
  contra: ["Pregnancy, breastfeeding, women of childbearing potential without contraception [UNVERIFIED-KNOWLEDGE].", "Children under 16 [EMA]."],
  ae: { common: ["Diarrhoea, gastralgia, nausea, drowsiness [UNVERIFIED-KNOWLEDGE]."], serious: ["Seizures (especially IM, in predisposed people); vasovagal syncope after IM injection [UNVERIFIED-KNOWLEDGE]", "Hepatitis; allergic reactions [UNVERIFIED-KNOWLEDGE]"] },
  monitor: ["Duration of treatment — do not exceed 7 days oral, 5 days IM [EMA]."],
  local: notBT,
  calc: [
    { drug: "thiocolchicoside", indication_id: "po", label: "Muscle spasm (add-on) — oral, 16 years and older", route: "PO", population: pop(192, null, null, null),
      basis: "fixed", dose: { value: 8, unit: "mg", per: "dose" }, interval_h: 12, caps: { max_single: 8, max_daily: 16, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "tab", strength: 4, unit: "mg/tab" }, { form: "cap", strength: 8, unit: "mg/cap" }], rounding: "Whole tablets", flags: ["Maximum 7 consecutive days", "Avoid in pregnancy; contraception needed"], sources: ["EMA"] },
    { drug: "thiocolchicoside", indication_id: "im", label: "Muscle spasm (add-on) — IM, 16 years and older", route: "IM", population: pop(192, null, null, null),
      basis: "fixed", dose: { value: 4, unit: "mg", per: "dose" }, interval_h: 12, caps: { max_single: 4, max_daily: 8, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "inj", strength: 2, unit: "mg/mL" }], rounding: "0.1 mL", flags: ["Maximum 5 days"], sources: ["EMA"] }
  ],
  sources: [["EMA", "Thiocolchicoside-containing medicines — Article 31 referral (restricted use, maximum dose and duration); EC decision 17 Jan 2014 — European Medicines Agency", "https://www.ema.europa.eu/en/medicines/human/referrals/thiocolchicoside-containing-medicines"], NEML_SRC],
  dose: { tagline: "Short-course muscle relaxant — max 7 days oral; never in pregnancy.", adult: [{ ind: "Painful spinal muscle spasm (add-on)", text: "Up to 8 mg every 12 h for ≤ 7 days.", calc: ["po"] }, { ind: "IM", text: "Up to 4 mg every 12 h for ≤ 5 days.", calc: ["im"] }], child: [{ ind: "Under 16", text: "Do not use." }] }
});

FDB_M("nimesulide", {
  inn: "Nimesulide", atc: "M01AX17", cls: "NSAID (preferential COX-2, sulfonanilide)",
  linked: [],
  forms: ["Tablets 100 mg; granules 100 mg per sachet [UNVERIFIED-KNOWLEDGE]."],
  moa: "Cyclo-oxygenase inhibition, mainly COX-2 [UNVERIFIED-KNOWLEDGE].",
  pk: ["Short courses only [EMA]."],
  ind: { adult: ["Second-choice treatment of acute pain and primary dysmenorrhoea only — no longer for painful osteoarthritis [EMA]."], paed: ["Not under 12 years [UNVERIFIED-KNOWLEDGE]."] },
  adult: [["Acute pain, primary dysmenorrhoea", "100 mg twice daily; maximum 15 days; lowest effective dose for the shortest time [EMA]."]],
  paed: { tiers: ["Under 12 years: contraindicated (also banned for children in India) [UNVERIFIED-KNOWLEDGE]."], transition: "Adults.", calcNote: "Fixed dose." },
  adj: { hepatic: "Contraindicated in liver disease; stop at any sign of liver injury [UNVERIFIED-KNOWLEDGE].", renal: "Contraindicated in severe kidney impairment [UNVERIFIED-KNOWLEDGE].", other: "Withdrawn or never licensed in several countries because of fulminant liver failure [EMA]. Avoid other hepatotoxic drugs and alcohol [UNVERIFIED-KNOWLEDGE]." },
  tox: { human: "GI symptoms; liver and kidney injury [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "Supportive [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Liver disease or previous liver reaction to nimesulide; alcohol or drug abuse [UNVERIFIED-KNOWLEDGE].", "Usual NSAID contraindications: active GI ulcer or bleeding, severe heart failure, severe kidney impairment, third trimester [UNVERIFIED-KNOWLEDGE].", "Children under 12 [UNVERIFIED-KNOWLEDGE]."],
  ae: { common: ["Diarrhoea, nausea, vomiting, raised liver enzymes [UNVERIFIED-KNOWLEDGE]."], serious: ["Fulminant hepatic failure, sometimes needing transplant or fatal [EMA]", "GI bleeding; kidney injury; severe skin reactions [UNVERIFIED-KNOWLEDGE]"] },
  monitor: ["Liver symptoms; stop if jaundice, dark urine, nausea or fatigue [UNVERIFIED-KNOWLEDGE]."],
  local: notBT,
  calc: [
    { drug: "nimesulide", indication_id: "pain", label: "Acute pain or dysmenorrhoea — adult, second choice", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 100, unit: "mg", per: "dose" }, interval_h: 12, caps: { max_single: 100, max_daily: 200, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "tab", strength: 100, unit: "mg/tab" }], rounding: "Whole tablets", flags: ["Maximum 15 days", "Second choice only — liver failure risk"], sources: ["EMA"] }
  ],
  sources: [["EMA", "Nimesulide (systemic) — Article 31 referral: restricted to second-line acute pain and primary dysmenorrhoea; EC decision 20 Jan 2012 — European Medicines Agency", "https://www.ema.europa.eu/en/medicines/human/referrals/nimesulide-1"],
    ["EMA", "Nimesulide — Article 31 referral assessment report (dose 100 mg twice daily, maximum 15 days) — European Medicines Agency", "https://www.ema.europa.eu/en/documents/referral/nimesulide-article-31-referral-assessment-report_en.pdf"], NEML_SRC],
  dose: { tagline: "Second-choice NSAID for short courses only — serious liver risk.", adult: [{ ind: "Acute pain, dysmenorrhoea", text: "100 mg twice daily, max 15 days.", calc: ["pain"] }], child: [{ ind: "Under 12", text: "Do not use." }] }
});

FDB_M("piracetam", {
  inn: "Piracetam", atc: "N06BX03", cls: "Pyrrolidone derivative (anti-myoclonic)",
  linked: [],
  forms: ["Tablets 800 mg, 1200 mg; oral solution 333 mg/mL [UK-SmPC] [UNVERIFIED-KNOWLEDGE]."],
  moa: "Not fully known [UNVERIFIED-KNOWLEDGE].",
  pk: ["Excreted unchanged by the kidneys — dose by creatinine clearance [UK-SmPC]."],
  ind: { adult: ["Cortical myoclonus, added to other anti-myoclonic drugs (UK licence) [UK-SmPC].", "Use for memory, dementia, stroke recovery or learning problems is not supported by this licence [UNVERIFIED-KNOWLEDGE]."], paed: ["Not covered by this SmPC [NEP]."] },
  adult: [["Cortical myoclonus", "Start 7.2 g/day in 2–3 doses; increase by 4.8 g/day every 3–4 days to a maximum of 24 g/day [UK-SmPC]."], ["Kidney impairment", "CrCl 50–79: 2/3 of the dose in 2–3 doses; 30–49: 1/3 in 2 doses; under 30: 1/6 once daily; under 20 or end-stage: contraindicated [UK-SmPC]."], ["Stopping", "Reduce by 1.2 g every 2 days (risk of relapse or withdrawal seizures) [UK-SmPC]."]],
  paed: { tiers: ["Not covered by this SmPC [NEP]."], transition: "Adults.", calcNote: "Starting dose with the label's kidney table." },
  adj: { renal: "See the CrCl table; contraindicated under 20 [UK-SmPC].", hepatic: "No change unless kidney function is also reduced [UK-SmPC].", other: "Affects platelet aggregation — caution with bleeding risk or anticoagulants [UNVERIFIED-KNOWLEDGE]." },
  tox: { human: "Low toxicity; bloody diarrhoea reported at very high doses [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "Supportive; haemodialysis removes it [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Hypersensitivity to piracetam or pyrrolidone derivatives [UK-SmPC].", "CrCl under 20 [UK-SmPC].", "Cerebral haemorrhage; Huntington's chorea [UK-SmPC]."],
  ae: { common: ["Nervousness, hyperkinesia, weight gain [UK-SmPC]."], serious: ["Haemorrhagic disorder [UK-SmPC]", "Anaphylactoid reactions, angioedema [UK-SmPC]", "Worsening epilepsy, confusion, hallucinations [UK-SmPC]"] },
  monitor: ["Creatinine clearance in long-term use, especially in the elderly [UK-SmPC]."],
  local: notBT,
  calc: [
    { drug: "piracetam", indication_id: "myoclonus", label: "Cortical myoclonus — adult starting dose 7.2 g/day", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 7200, unit: "mg", per: "day" }, interval_h: 8, divided_doses: 3, caps: { max_daily: 24000, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "tab", strength: 800, unit: "mg/tab", whole: true }, { form: "tab", strength: 1200, unit: "mg/tab", whole: true }], rounding: "Whole tablets",
      renal: [{ crcl_min: 50, crcl_max: 79.999, action: "reduce_dose", set_value: 4800, interval_h: 8, note: "CrCl 50–79: 2/3 of the dose" }, { crcl_min: 30, crcl_max: 49.999, action: "reduce_dose", set_value: 2400, interval_h: 12, note: "CrCl 30–49: 1/3 of the dose in 2 doses" }, { crcl_min: 20, crcl_max: 29.999, action: "reduce_dose", set_value: 1200, interval_h: 24, note: "CrCl under 30: 1/6 of the dose once daily" }, { crcl_min: 0, crcl_max: 19.999, action: "avoid", note: "CrCl under 20 or end-stage kidney disease: contraindicated" }],
      flags: ["Increase by 4.8 g/day every 3–4 days; maximum 24 g/day", "Add-on to other anti-myoclonic drugs", "Stop gradually (1.2 g every 2 days)"], sources: ["UK-SmPC"] }
  ],
  sources: [["UK-SmPC", "Nootropil 800 mg film-coated tablets (piracetam) — SmPC, UCB Pharma, revised Jul 2025 (electronic medicines compendium)", "https://www.medicines.org.uk/emc/product/101129/smpc"], NEML_SRC],
  dose: { tagline: "Licensed (UK) only for cortical myoclonus; high doses, adjusted to kidney function.", adult: [{ ind: "Cortical myoclonus", text: "7.2 g/day in 2–3 doses, rising to max 24 g/day.", calc: ["myoclonus"] }], child: [{ ind: "—", text: "Not covered." }] }
});

FDB_M("dexketoprofen", {
  inn: "Dexketoprofen", atc: "M01AE17", cls: "NSAID (propionic acid; active enantiomer of ketoprofen)",
  linked: [],
  forms: ["Tablets 25 mg [UK-SmPC]; injection 50 mg/2 mL [UNVERIFIED-KNOWLEDGE]."],
  moa: "Cyclo-oxygenase inhibition [UNVERIFIED-KNOWLEDGE].",
  pk: ["Take at least 30 minutes before meals for acute pain (food slows absorption) [UK-SmPC]."],
  ind: { adult: ["Short-term treatment of mild to moderate pain: musculoskeletal pain, dysmenorrhoea, dental pain [UK-SmPC]."], paed: ["Not to be used in children and adolescents [UK-SmPC]."] },
  adult: [["Pain", "12.5 mg every 4–6 h or 25 mg every 8 h; maximum 75 mg/day [UK-SmPC]."], ["Elderly, mild liver or kidney impairment", "Start with a total of 50 mg/day [UK-SmPC]."]],
  paed: { tiers: ["Not to be used [UK-SmPC]."], transition: "Adults.", calcNote: "Fixed dose." },
  adj: { renal: "CrCl 60–89: start 50 mg/day; CrCl 59 or less: contraindicated [UK-SmPC].", hepatic: "Mild–moderate: start 50 mg/day; severe: contraindicated [UK-SmPC].", pregnancy: "Contraindicated in the third trimester and breastfeeding [UK-SmPC]." },
  tox: { human: "GI pain, nausea, vomiting, bleeding [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "Supportive [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Hypersensitivity to dexketoprofen or any NSAID; aspirin/NSAID-induced asthma, rhinitis, polyps, urticaria or angioedema [UK-SmPC].", "Photoallergy with ketoprofen or fibrates [UK-SmPC].", "Past NSAID GI bleeding; active or past peptic ulcer; chronic dyspepsia; Crohn's or ulcerative colitis [UK-SmPC].", "Severe heart failure; CrCl 59 or less; Child-Pugh 10–15; bleeding disorders; severe dehydration [UK-SmPC].", "Third trimester and breastfeeding; children [UK-SmPC]."],
  ae: { common: ["Nausea, vomiting, abdominal pain, diarrhoea, dyspepsia [UNVERIFIED-KNOWLEDGE]."], serious: ["GI bleeding, ulcer, perforation [UNVERIFIED-KNOWLEDGE]", "Kidney injury; severe skin reactions; anaphylaxis [UNVERIFIED-KNOWLEDGE]"] },
  monitor: ["Short-term use only; kidney function in the elderly [UK-SmPC] [UNVERIFIED-KNOWLEDGE]."],
  local: notBT,
  calc: [
    { drug: "dexketoprofen", indication_id: "pain", label: "Pain — adult", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 25, unit: "mg", per: "dose" }, interval_h: 8, caps: { max_single: 25, max_daily: 75, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "tab", strength: 25, unit: "mg/tab" }], rounding: "Half or whole tablets",
      renal: [{ crcl_min: 60, crcl_max: 89.999, action: "reduce_dose", set_value: 25, interval_h: 12, note: "CrCl 60–89: start with 50 mg a day in total" }, { crcl_min: 0, crcl_max: 59.999, action: "avoid", note: "CrCl 59 or less: contraindicated" }],
      flags: ["Or 12.5 mg every 4–6 h; maximum 75 mg/day", "Elderly or liver impairment: start 50 mg/day", "30 minutes before meals for acute pain"], sources: ["UK-SmPC"] }
  ],
  sources: [["UK-SmPC", "Keral 25 mg film-coated tablets (dexketoprofen) — SmPC, Menarini, revised Sep 2025 (electronic medicines compendium)", "https://www.medicines.org.uk/emc/product/159/smpc"], NEML_SRC],
  dose: { tagline: "Short-term NSAID for acute pain; not with reduced kidney function (CrCl ≤ 59).", adult: [{ ind: "Pain", text: "25 mg every 8 h (max 75 mg/day).", calc: ["pain"] }], child: [{ ind: "—", text: "Do not use." }] }
});

})();
/* Brands (PharmEasy India, MedEx Bangladesh), 9 Dec */
(function(){ const B = {"trimetazidine":{"IN":[["Trinol","Knoll Healthcare Pvt Ltd","Trinol Mr 35Mg Strip Of 10 Tablets"],["Flavedon","Servier India Private Limited (formerly Known As Serdia Pharmaceuticals (india) Pvt Ltd)","Flavedon Od 80Mg Strip Of 10 Capsules"],["Timzid","Lupin","Timzid Od 80 Mg Strip Of 10 Capsules"]],"BD":[["Angirest","DBL Pharmaceuticals Ltd","35 mg"],["Tricard MR","Advanced Chemical Industries PLC","35 mg"],["Zivent MR","The IBN SINA Pharmaceutical PLC","35 mg"]],"src":["https://pharmeasy.in/online-medicine-order/trinol-mr-35mg-tablet-10-s-229215","https://pharmeasy.in/online-medicine-order/flavedon-od-80mg-strip-of-10-capsules-3120146","https://pharmeasy.in/online-medicine-order/timzid-od-80-mg-capsule-10-no-s-3875938","https://medex.com.bd/brands/39486/angirest-35-mg-mr-tablet","https://medex.com.bd/brands/35546/tricard-mr-35-mg-mr-tablet","https://medex.com.bd/brands/33448/zivent-mr-35-mg-mr-tablet"]},"diacerein":{"IN":[["Dserin","Knoll Healthcare Pvt Ltd","Dserin 50Mg Strip Of 10 Capsules"]],"BD":[],"src":["https://pharmeasy.in/online-medicine-order/dserin-50mg-capsule-15982"]},"thiocolchicoside":{"IN":[["Myoril","Corona Remedies Pvt Ltd","Myoril 4Mg Strip Of 10 Capsules"]],"BD":[],"src":["https://pharmeasy.in/online-medicine-order/myoril-4mg-capsule-31004"]},"nimesulide":{"IN":[["Nimstru","Avighna Medicare Pvt Ltd","Nimstru 100Mg Strip Of 10 Tablets"],["Nicip","Cipla Gx","Nicip 100Mg Strip Of 10 Tablets"],["Nodard","Cipla Gx","Nodard 100Mg Strip Of 15 Tablets"]],"BD":[],"src":["https://pharmeasy.in/online-medicine-order/nimstru-100mg-strip-of-10-tablets-3624598","https://pharmeasy.in/online-medicine-order/nicip-100mg-tab-10-s-6217","https://pharmeasy.in/online-medicine-order/nodard-100mg-tab-6870"]},"piracetam":{"IN":[["Nootropil","Dr Reddy's Laboratories Ltd","Nootropil 800Mg Strip Of 30 Tablets"]],"BD":[["Juvain","Opsonin Pharma Ltd","800 mg"],["Lucetam","City Overseas Ltd","1200 mg"],["Memopil","Advanced Chemical Industries PLC","800 mg"]],"src":["https://pharmeasy.in/online-medicine-order/nootropil-800mg-tablet-27549","https://medex.com.bd/brands/5148/juvain-800-mg-tablet","https://medex.com.bd/brands/5150/lucetam-1200-mg-tablet","https://medex.com.bd/brands/5151/memopil-800-mg-tablet"]},"dexketoprofen":{"IN":[["Infen","Emcure Pharmaceuticals Ltd","Infen Tube Of 30Gm Gel"],["Puron","Zuventus Health Care Ltd","Puron 25Mg Strip Of 10 Tablets"]],"BD":[["Keto-D","ACME Laboratories Ltd","25 mg"],["Kitex","Square Pharmaceuticals PLC","25 mg"],["Actidex","Incepta Pharmaceuticals Ltd","25 mg"]],"src":["https://pharmeasy.in/online-medicine-order/infen-gel-30gm-9348","https://pharmeasy.in/online-medicine-order/puron-25mg-tab-86651","https://medex.com.bd/brands/10922/keto-d-25-mg-tablet","https://medex.com.bd/brands/30474/kitex-25-mg-tablet","https://medex.com.bd/brands/31092/actidex-25-mg-tablet"]}};
  Object.entries(B).forEach(([id,b]) => { if (window.FDB && window.FDB[id] && !((window.FDB[id].brands||{}).IN||[]).length) window.FDB[id].brands = b; }); })();
