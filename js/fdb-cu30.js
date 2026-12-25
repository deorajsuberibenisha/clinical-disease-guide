/* Clinical Disease Guide — Drug monograph database, batch CU-30 (9 Dec 2026): secukinumab, somatropin, obeticholic acid, dolasetron, indacaterol.
   Common drugs, priority list. Sources: FDA labels (DailyMed set IDs).
   Same rules as js/fdb-a2.js. Uses FDB_M from js/fdb-a2.js (must load after it). */
(function () { // CU-30 scope
const NEML_SRC = ["BT-NEML", "National Essential Medicines List 2025 — Ministry of Health, Bhutan", ""];
const CU_DM = id => "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=" + id;
const notBT = (alt) => ({ neml: "Not on the Bhutan NEML 2025 [BT-NEML]." + (alt ? " " + alt : ""), strengths: "Not available through the Bhutan formulary.", stg: "Not in Bhutan STG 2024 [BT-STG]." });
const LD = "Animal LD50: Not established in primary source. [NEP]";
const ADULT = { min_age_months: 216, max_age_months: null, min_weight_kg: null, max_weight_kg: null };
const pop = (a, b, w1, w2) => ({ min_age_months: a, max_age_months: b, min_weight_kg: w1, max_weight_kg: w2 });

FDB_M("secukinumab", {
  inn: "Secukinumab", atc: "L04AC10", cls: "Interleukin-17A antagonist (human monoclonal antibody)", risk: "Standard",
  linked: ["ixekizumab", "ustekinumab", "adalimumab"],
  forms: ["Injection 150 mg/mL pen or prefilled syringe; 300 mg/2 mL pen; 75 mg/0.5 mL prefilled syringe (Cosentyx) [FDA].", "IV infusion vial also exists [FDA]."],
  moa: "Binds IL-17A and blocks its pro-inflammatory signalling [FDA].",
  pk: ["Half-life 22–31 days [FDA]."],
  ind: { adult: ["Moderate–severe plaque psoriasis; psoriatic arthritis; ankylosing spondylitis; non-radiographic axial spondyloarthritis; hidradenitis suppurativa [FDA]."], paed: ["Plaque psoriasis from 6 y; psoriatic arthritis from 2 y; enthesitis-related arthritis from 4 y [FDA]."] },
  adult: [["Plaque psoriasis", "300 mg SC at weeks 0, 1, 2, 3, 4 then every 4 weeks; 150 mg may be enough for some [FDA]."], ["PsA / AS / nr-axSpA", "150 mg SC weeks 0–4 then every 4 weeks (or 150 mg every 4 weeks without loading); may raise to 300 mg (PsA, AS) [FDA]."], ["IV option (PsA, AS, nr-axSpA)", "6 mg/kg at week 0, then 1.75 mg/kg every 4 weeks (max 300 mg per infusion) [FDA]."], ["Before starting", "Finish vaccines; screen for TB [FDA]."]],
  paed: { tiers: ["Psoriasis ≥ 6 y: < 50 kg 75 mg; ≥ 50 kg 150 mg, weeks 0–4 then every 4 weeks [FDA].", "PsA ≥ 2 y and ERA: 15 to < 50 kg 75 mg; ≥ 50 kg 150 mg [FDA]."], transition: "Adult dose from 18 y.", calcNote: "Weight bands at 50 kg." },
  adj: { renal: "Not studied [UNVERIFIED-KNOWLEDGE].", other: "Avoid live vaccines [UNVERIFIED-KNOWLEDGE]. Crohn's disease / IBD may flare [UNVERIFIED-KNOWLEDGE]." },
  tox: { human: "No dose-limiting toxicity reported [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "Observe for adverse reactions [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Serious hypersensitivity to secukinumab or excipients (anaphylaxis and angioedema reported) [FDA]."],
  ae: { common: ["Nasopharyngitis, upper respiratory infection, diarrhoea [UNVERIFIED-KNOWLEDGE]."], serious: ["Serious infections — stop until resolved [FDA]", "Anaphylaxis [FDA]", "Inflammatory bowel disease [UNVERIFIED-KNOWLEDGE]"] },
  monitor: ["TB screen before; infection signs [FDA]."],
  local: notBT("Specialist biologic."),
  calc: [
    { drug: "secukinumab", indication_id: "pso", label: "Psoriasis — 300 mg SC weeks 0–4, then every 4 weeks", route: "SC", population: ADULT,
      basis: "fixed", dose: { value: 300, unit: "mg", per: "dose" }, interval_h: 672, caps: { max_single: 300, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "pen", strength: 300, unit: "mg", whole: true }], rounding: "1 pen", flags: ["Weekly × 5 loading, then 4-weekly", "150 mg may suffice for some"], sources: ["FDA"] },
    { drug: "secukinumab", indication_id: "spa", label: "PsA / AS — 150 mg SC every 4 weeks", route: "SC", population: ADULT,
      basis: "fixed", dose: { value: 150, unit: "mg", per: "dose" }, interval_h: 672, caps: { max_single: 150, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "pen", strength: 150, unit: "mg", whole: true }], rounding: "1 pen", flags: ["Optional weekly loading weeks 0–4", "May raise to 300 mg if still active"], sources: ["FDA"] },
    { drug: "secukinumab", indication_id: "child", label: "Child psoriasis (≥ 6 y) — 75 or 150 mg by weight", route: "SC", population: pop(72, 215, null, null),
      basis: "band", bands: [{ min_weight_kg: 0, max_weight_kg: 50, text: "75 mg SC weeks 0–4, then every 4 weeks", daily: 75 }, { min_weight_kg: 50, max_weight_kg: null, text: "150 mg SC weeks 0–4, then every 4 weeks", daily: 150 }],
      dose: { value: 75, unit: "mg", per: "dose" }, interval_h: 672, caps: { max_single: 150, unit: "mg" }, weight_basis: "actual",
      formulations: [{ form: "prefilled syringe", strength: 75, unit: "mg", whole: true }], rounding: "1 syringe", flags: ["Band edge 50 kg", "PsA/ERA: same doses from 15 kg"], sources: ["FDA"] }
  ],
  sources: [["FDA", "COSENTYX (secukinumab) — Novartis, label effective 2026-10-15", CU_DM("77c4b13e-7df3-42d4-81db-3d0cddb7f67a")], NEML_SRC],
  dose: { tagline: "IL-17A biologic — psoriasis 300 mg SC weekly × 5 then monthly; arthritis 150 mg; children 75/150 mg by weight.",
    adult: [{ ind: "Plaque psoriasis", text: "300 mg SC weeks 0–4, then every 4 weeks.", calc: ["pso"] }, { ind: "PsA / AS", text: "150 mg SC every 4 weeks.", calc: ["spa"] }],
    child: [{ ind: "Psoriasis ≥ 6 y", text: "< 50 kg 75 mg; ≥ 50 kg 150 mg.", calc: ["child"] }] }
});

FDB_M("somatropin", {
  inn: "Somatropin", atc: "H01AC01", cls: "Recombinant human growth hormone", risk: "Standard",
  linked: [],
  forms: ["Powder for injection 5 mg and 12 mg two-chamber cartridges; 0.2–2 mg single-dose MiniQuick devices (Genotropin) [FDA]."],
  moa: "Acts on growth hormone receptors; stimulates IGF-1 and linear growth [UNVERIFIED-KNOWLEDGE].",
  pk: ["SC only — must not be given IV [FDA]."],
  ind: { adult: ["Adult-onset or childhood-onset growth hormone deficiency [FDA]."], paed: ["Growth failure from GH deficiency, Prader-Willi syndrome, small for gestational age, Turner syndrome, idiopathic short stature [FDA]."] },
  adult: [["Adult GHD, non-weight-based", "Start about 0.2 mg/day (0.15–0.3); raise by 0.1–0.2 mg/day every 1–2 months by IGF-1 [FDA]."], ["Adult GHD, weight-based", "Start ≤ 0.04 mg/kg/week; raise to ≤ 0.08 mg/kg/week at 4–8 week intervals [FDA]."]],
  paed: { tiers: ["GHD: 0.16–0.24 mg/kg/week [FDA].", "Prader-Willi: 0.24 mg/kg/week [FDA].", "SGA: up to 0.48 mg/kg/week [FDA].", "Turner: 0.33 mg/kg/week [FDA].", "Idiopathic short stature: up to 0.47 mg/kg/week [FDA].", "Weekly dose split into 6–7 daily SC injections [FDA]."], transition: "Stop when epiphyses close; retest for adult GHD.", calcNote: "Weekly total in mg/kg, divided over 6–7 days." },
  adj: { other: "Rotate injection sites [FDA]. Prader-Willi: check airway and sleep apnoea first [FDA]." },
  tox: { human: "Acute overdose: low then high blood glucose; long-term excess: gigantism/acromegaly [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "Stop; supportive [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Acute critical illness [FDA].", "Prader-Willi children who are severely obese or have severe respiratory impairment — sudden deaths [FDA].", "Active malignancy [FDA].", "Active proliferative or severe non-proliferative diabetic retinopathy [FDA].", "Children with closed epiphyses [FDA].", "Hypersensitivity [FDA]."],
  ae: { common: ["Injection-site reactions, oedema, joint pain, headache [UNVERIFIED-KNOWLEDGE]."], serious: ["Intracranial hypertension [UNVERIFIED-KNOWLEDGE]", "Slipped capital femoral epiphysis, scoliosis progression [UNVERIFIED-KNOWLEDGE]", "Glucose intolerance [UNVERIFIED-KNOWLEDGE]", "Second neoplasm in childhood cancer survivors [FDA]"] },
  monitor: ["Height velocity, IGF-1, glucose, thyroid function, fundi if headache [UNVERIFIED-KNOWLEDGE]."],
  local: notBT("Paediatric endocrinology referral."),
  calc: [
    { drug: "somatropin", indication_id: "ghd", label: "Child GHD — 0.16–0.24 mg/kg per WEEK (total), split over 6–7 days", route: "SC", population: pop(0, 215, null, null),
      basis: "mg_per_kg", dose: { value: 0.16, value_max: 0.24, unit: "mg", per: "dose" }, interval_h: 168, caps: {}, weight_basis: "actual",
      formulations: [{ form: "cartridge", strength: 5, unit: "mg" }], rounding: "Pen dial steps",
      flags: ["This is the WEEKLY total — divide by 6 or 7 for each daily injection", "Turner 0.33; Prader-Willi 0.24; SGA ≤ 0.48 mg/kg/week"], sources: ["FDA"] },
    { drug: "somatropin", indication_id: "adult", label: "Adult GHD — start about 0.2 mg SC daily", route: "SC", population: ADULT,
      basis: "fixed", dose: { value: 0.15, value_max: 0.3, unit: "mg", per: "dose" }, interval_h: 24, caps: { max_single: 0.3, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "cartridge", strength: 5, unit: "mg" }], rounding: "Pen dial steps", flags: ["Usual start 0.2 mg/day", "Titrate by IGF-1 every 1–2 months"], sources: ["FDA"] }
  ],
  sources: [["FDA", "GENOTROPIN (somatropin) — Pfizer, label effective 2026-08-04", CU_DM("ffebf88b-d257-4542-9808-74d9b7167765")], NEML_SRC],
  dose: { tagline: "Growth hormone — children 0.16–0.24 mg/kg per week (GHD) split into daily SC doses; adults start about 0.2 mg/day.",
    adult: [{ ind: "Adult GHD", text: "Start 0.15–0.3 mg/day SC.", calc: ["adult"] }],
    child: [{ ind: "GHD", text: "0.16–0.24 mg/kg/week in 6–7 daily SC doses.", calc: ["ghd"] }] }
});

FDB_M("obeticholic-acid", {
  inn: "Obeticholic acid", atc: "A05AA04", cls: "Farnesoid X receptor (FXR) agonist", risk: "Standard",
  linked: ["ursodeoxycholic-acid"],
  forms: ["Tablets 5 mg, 10 mg (Ocaliva) [FDA]."],
  moa: "FXR agonist that lowers bile acid synthesis [UNVERIFIED-KNOWLEDGE].",
  pk: ["Take 4 h apart from bile-acid binding resins [FDA]."],
  ind: { adult: ["Primary biliary cholangitis without cirrhosis or with compensated cirrhosis without portal hypertension — with UDCA after inadequate response, or alone if UDCA not tolerated (accelerated approval) [FDA]."], paed: ["Not established [UNVERIFIED-KNOWLEDGE]."] },
  adult: [["PBC", "5 mg once daily for 3 months; if ALP/bilirubin not adequately lowered and tolerated, raise to max 10 mg once daily [FDA]."], ["Before starting", "Exclude decompensated cirrhosis, prior decompensation and portal hypertension [FDA]."]],
  paed: { tiers: ["Not established [UNVERIFIED-KNOWLEDGE]."], transition: "Adults.", calcNote: "Fixed." },
  adj: { hepatic: "Contraindicated in decompensated cirrhosis (Child-Pugh B/C) or compensated cirrhosis with portal hypertension [FDA].", other: "Severe pruritus may need dose changes [FDA]." },
  tox: { human: "Liver-related adverse reactions at higher than recommended doses [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "Monitor liver; supportive [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Decompensated cirrhosis or prior decompensation [FDA].", "Compensated cirrhosis with portal hypertension (ascites, varices, persistent low platelets) [FDA].", "Complete biliary obstruction [FDA]."],
  ae: { common: ["Pruritus, fatigue, abdominal pain [FDA]."], serious: ["Hepatic decompensation and failure (boxed) [FDA]", "Severe pruritus [FDA]", "Lower HDL-C [FDA]"] },
  monitor: ["ALP, bilirubin, liver tests; signs of decompensation and portal hypertension [FDA]."],
  local: notBT("Ursodeoxycholic acid is first line."),
  calc: [
    { drug: "obeticholic-acid", indication_id: "adult", label: "PBC — 5 mg once daily (max 10 mg)", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 5, unit: "mg", per: "dose" }, interval_h: 24, caps: { max_single: 10, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "tablet", strength: 5, unit: "mg", whole: true }], rounding: "1 tablet", flags: ["After 3 months may go to 10 mg", "Never with decompensated cirrhosis"], sources: ["FDA"] }
  ],
  sources: [["FDA", "OCALIVA (obeticholic acid) tablets — Intercept, label effective 2025-11-14", CU_DM("cdfbe0cd-eb15-45a1-ac17-531bcda21aec")], NEML_SRC],
  dose: { tagline: "Second-line drug for primary biliary cholangitis — 5 mg daily, up to 10 mg; never in decompensated cirrhosis.",
    boxedTitle: "Hepatic decompensation and failure in PBC patients with cirrhosis",
    boxed: "Hepatic decompensation and failure, sometimes fatal or resulting in liver transplant, have been reported with OCALIVA treatment in primary biliary cholangitis (PBC) patients with either compensated or decompensated cirrhosis. OCALIVA is contraindicated in PBC patients with decompensated cirrhosis, a prior decompensation event, or with compensated cirrhosis who have evidence of portal hypertension. Permanently discontinue OCALIVA in patients who develop laboratory or clinical evidence of hepatic decompensation; have compensated cirrhosis and develop evidence of portal hypertension; or experience clinically significant hepatic adverse reactions while on treatment. [FDA].",
    adult: [{ ind: "PBC", text: "5 mg daily; max 10 mg.", calc: ["adult"] }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("dolasetron", {
  inn: "Dolasetron", atc: "A04AA04", cls: "5-HT3 receptor antagonist (antiemetic)", risk: "Standard",
  linked: ["ondansetron", "granisetron", "palonosetron"],
  forms: ["Tablets 50 mg (as mesylate; Anzemet, current US pack) [FDA]."],
  moa: "Blocks 5-HT3 receptors in the gut and chemoreceptor trigger zone [UNVERIFIED-KNOWLEDGE].",
  pk: ["Active metabolite half-life 8.1 h [FDA]."],
  ind: { adult: ["Prevent nausea and vomiting with moderately emetogenic chemotherapy [FDA]."], paed: ["Same, from 2 years [FDA]."] },
  adult: [["Chemotherapy", "100 mg orally within 1 h before chemotherapy; do not exceed [FDA]."]],
  paed: { tiers: ["2–16 y: 1.8 mg/kg orally within 1 h before chemotherapy, max 100 mg [FDA].", "Injection may be mixed in apple juice for oral use [FDA].", "Under 2 y: not established [FDA]."], transition: "Adult dose from 17 y.", calcNote: "mg/kg, max 100 mg." },
  adj: { renal: "No dose change; ECG monitoring advised [FDA].", hepatic: "No dose change [FDA].", other: "IV dolasetron is contraindicated for chemotherapy nausea (QT) [FDA]. Correct K and Mg first [FDA]." },
  tox: { human: "QT prolongation, arrhythmia [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "ECG monitoring; supportive [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Hypersensitivity [FDA]."],
  ae: { common: ["Headache, fatigue, diarrhoea [UNVERIFIED-KNOWLEDGE]."], serious: ["Dose-dependent QT prolongation; torsade de pointes [FDA]", "Serotonin syndrome [UNVERIFIED-KNOWLEDGE]"] },
  monitor: ["ECG in heart failure, bradycardia, kidney impairment, elderly; K and Mg [FDA]."],
  local: notBT("Ondansetron is the NEML 5-HT3 antagonist."),
  calc: [
    { drug: "dolasetron", indication_id: "adult", label: "Chemotherapy nausea — 100 mg PO 1 h before", route: "PO", population: pop(204, null, null, null),
      basis: "fixed", dose: { value: 100, unit: "mg", per: "dose" }, interval_h: null, caps: { max_single: 100, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "tablet", strength: 50, unit: "mg", whole: true }], rounding: "2 × 50 mg tablets", flags: ["Do not exceed", "Correct K/Mg first"], sources: ["FDA"] },
    { drug: "dolasetron", indication_id: "child", label: "Child 2–16 y — 1.8 mg/kg PO (max 100 mg)", route: "PO", population: pop(24, 203, null, null),
      basis: "mg_per_kg", dose: { value: 1.8, unit: "mg", per: "dose" }, interval_h: null, caps: { max_single: 100, unit: "mg" }, weight_basis: "actual",
      formulations: [{ form: "tablet", strength: 50, unit: "mg" }], rounding: "Nearest 25 mg or oral solution from injection", flags: ["Within 1 h before chemotherapy", "Max 100 mg"], sources: ["FDA"] }
  ],
  sources: [["Harriet Lane", "The Harriet Lane Handbook, 23rd ed. (Johns Hopkins Hospital; Elsevier 2023) — Chapter 30 Formulary and Chapter 31 Drugs in Kidney Failure; children's doses checked Dec 2026", ""], ["FDA", "ANZEMET (dolasetron mesylate) tablets — Validus, label effective 2023-12-12", CU_DM("201b0eb8-4a1e-4e22-ab4b-addb642710d6")], NEML_SRC],
  dose: { tagline: "5-HT3 antiemetic before chemotherapy — 100 mg orally (child 1.8 mg/kg, max 100 mg); watch QT.",
    adult: [{ ind: "Chemotherapy", text: "100 mg PO 1 h before.", calc: ["adult"] }],
    child: [{ ind: "2–16 y", text: "1.8 mg/kg PO, max 100 mg.", calc: ["child"] }] }
});

FDB_M("indacaterol", {
  inn: "Indacaterol", atc: "R03AC18", cls: "Ultra-long-acting beta-2 agonist (LABA), once daily", risk: "Standard",
  linked: ["salmeterol", "formoterol", "olodaterol", "tiotropium"],
  forms: ["Inhalation powder capsules 75 micrograms for the Neohaler device (Arcapta) [FDA]."],
  moa: "Stimulates beta-2 receptors, relaxing airway smooth muscle for 24 h [UNVERIFIED-KNOWLEDGE].",
  pk: ["Capsules are for inhalation only — never swallow [FDA]."],
  ind: { adult: ["Long-term once-daily maintenance bronchodilator in COPD [FDA]."], paed: ["Not indicated [FDA]."] },
  adult: [["COPD", "75 micrograms (1 capsule) inhaled once daily at the same time; not more than once every 24 h [FDA]."], ["Not for", "Acute symptoms or asthma [FDA]."]],
  paed: { tiers: ["Not indicated (COPD only) [FDA]."], transition: "Adults.", calcNote: "Fixed." },
  adj: { other: "Do not start in acutely deteriorating COPD [FDA]. Not with other LABA-containing medicines [FDA]." },
  tox: { human: "Beta-agonist excess: tachycardia, arrhythmia, tremor, hypokalaemia, hyperglycaemia [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "Supportive; cautious cardioselective beta-blocker [UNVERIFIED-KNOWLEDGE]." },
  contra: ["LABA without inhaled corticosteroid in asthma [FDA].", "Hypersensitivity to indacaterol or ingredients [FDA]."],
  ae: { common: ["Cough after inhalation, nasopharyngitis, headache, nausea [UNVERIFIED-KNOWLEDGE]."], serious: ["Serious asthma-related events when used alone in asthma [FDA]", "Paradoxical bronchospasm [UNVERIFIED-KNOWLEDGE]", "Cardiovascular effects with excess use [FDA]"] },
  monitor: ["Symptoms, reliever use, heart rate [UNVERIFIED-KNOWLEDGE]."],
  local: notBT("Salmeterol/formoterol inhalers per availability."),
  calc: [
    { drug: "indacaterol", indication_id: "adult", label: "COPD — 75 micrograms inhaled once daily", route: "INH", population: ADULT,
      basis: "fixed", dose: { value: 75, unit: "microgram", per: "dose" }, interval_h: 24, caps: { max_single: 75, unit: "microgram" }, weight_basis: "NEP",
      formulations: [{ form: "inhalation capsule", strength: 75, unit: "microgram", whole: true }], rounding: "1 capsule", flags: ["Never swallow the capsule", "Not for asthma or acute relief"], sources: ["FDA"] }
  ],
  sources: [["FDA", "ARCAPTA NEOHALER (indacaterol) — label effective 2021-07-30", CU_DM("e82416ba-23b9-4d40-a41d-baba8e11751b")], NEML_SRC],
  dose: { tagline: "Once-daily LABA for COPD — 75 micrograms inhaled; never alone in asthma.",
    adult: [{ ind: "COPD", text: "75 micrograms inhaled once daily.", calc: ["adult"] }],
    child: [{ ind: "—", text: "Not indicated." }] }
});

})();
/* Brands (PharmEasy India, MedEx Bangladesh), 2026-12-09 */
(function(){ const B = {"secukinumab":{"IN":[],"BD":[["Cosentyx","Nevian Lifescience PLC","150 mg/ml"]],"src":["https://medex.com.bd/brands/26678/cosentyx-150-mg-injection"]},"somatropin":{"IN":[["Eutropin","Cipla Limited","Eutropin 4Iu Dry Vial Of 1 Powder For Injection"],["Norditropin","Novo Nordisk India Pvt Ltd","Norditropin Nordiflex 10Mg Pre Filled Pen Of 1.5Ml Solution For Injection"],["Headon","Ranbaxy Laboratories (sun Pharma)","Headon 4Iu Vial Of 1 Powder For Injection"]],"BD":[["Omnitrope","Nevian Lifescience PLC","5 mg/1.5 ml"],["Norditropin Simplex","Novo Nordisk Pharma (Pvt","5 mg/1.5 ml"]],"src":["https://pharmeasy.in/online-medicine-order/eutropin-vial-of-4iu-injection-69738","https://pharmeasy.in/online-medicine-order/norditropin-nordiflex-10mg-pre-filled-pen-of-1-5ml-solution-for-injection-3095253","https://pharmeasy.in/online-medicine-order/headon-4iu-vial-of-1-powder-for-injection-3542197","https://medex.com.bd/brands/5971/omnitrope-5-mg-sc-injection","https://medex.com.bd/brands/28406/norditropin-simplex-5-mg-sc-injection"]},"indacaterol":{"IN":[],"BD":[["Dilinda","UniMed UniHealth Pharmaceuticals Ltd","150 mcg"],["Onbrez","Nevian Lifescience PLC","300 mcg"],["Indarol","Healthcare Pharmaceuticals Ltd","300 mcg"]],"src":["https://medex.com.bd/brands/30083/dilinda-150-mcg-inhalation-capsule","https://medex.com.bd/brands/34828/onbrez-300-mcg-inhalation-capsule","https://medex.com.bd/brands/36522/indarol-plus-110-mcg-inhalation-capsule"]}};
  Object.entries(B).forEach(([id,b]) => { if (window.FDB && window.FDB[id] && !((window.FDB[id].brands||{}).IN||[]).length) window.FDB[id].brands = b; }); })();
