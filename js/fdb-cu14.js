/* Clinical Disease Guide — Drug monograph database, batch CU-14 (9 Dec 2026): ibandronate, risedronate, pamidronate, teriparatide and others.
   Common drugs, priority list. Sources: FDA labels (DailyMed set IDs below).
   Same rules as js/fdb-a2.js. Uses FDB_M from js/fdb-a2.js (must load after it). */
(function () { // CU-14 scope
const NEML_SRC = ["BT-NEML", "National Essential Medicines List 2025 — Ministry of Health, Bhutan", ""];
const ISMP_SRC = ["ISMP", "ISMP list of high-alert medications in acute care settings — ISMP/ECRI", "https://home.ecri.org/blogs/guidance-insights-tools/high-alert-medications-in-acute-care-settings"];
const CU_DM = id => "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=" + id;
const notBT = (alt) => ({ neml: "Not on the Bhutan NEML 2025 [BT-NEML]." + (alt ? " " + alt : ""), strengths: "Not available through the Bhutan formulary.", stg: "Not in Bhutan STG 2024 [BT-STG]." });
const LD = "Animal LD50: Not established in primary source. [NEP]";
const ADULT = { min_age_months: 216, max_age_months: null, min_weight_kg: null, max_weight_kg: null };
const pop = (a, b, w1, w2) => ({ min_age_months: a, max_age_months: b, min_weight_kg: w1, max_weight_kg: w2 });
FDB_M("ibandronic-acid", {
  inn: "Ibandronic acid (ibandronate)", atc: "M05BA06", cls: "Bisphosphonate",
  linked: ["alendronic-acid", "zoledronic-acid", "denosumab", "calcitriol"],
  forms: ["Tablets 150 mg (monthly) [FDA]."],
  moa: "Binds bone hydroxyapatite and inhibits osteoclast bone resorption [FDA].",
  pk: ["Poor oral absorption, abolished by food, calcium or other drugs; unabsorbed drug excreted unchanged by the kidney [FDA]."],
  ind: { adult: ["Treatment and prevention of postmenopausal osteoporosis [FDA]."], paed: ["Not established [FDA]."] },
  adult: [["Postmenopausal osteoporosis", "150 mg once monthly on the same date [FDA]."], ["How to take", "Fasting, with 180–240 mL plain water, upright; nothing else by mouth and no lying down for 60 min [FDA]."], ["Supplements", "Calcium and vitamin D if diet is inadequate [FDA]."]],
  paed: { tiers: ["Not established [FDA]."], transition: "Adults.", calcNote: "Fixed monthly dose." },
  adj: { renal: "CrCl < 30: not recommended [FDA].", pregnancy: "Not indicated for women of reproductive potential [FDA]." },
  tox: { human: "Oral overdose: hypocalcaemia, hypophosphataemia, upper GI upset [FDA].", animal: LD, manage: "Milk or antacids to bind the drug; stay upright; no induced vomiting [FDA]." },
  contra: ["Oesophageal abnormalities delaying emptying (stricture, achalasia) [FDA].", "Cannot stand or sit upright for 60 min [FDA].", "Hypocalcaemia; hypersensitivity [FDA]."],
  ae: { common: ["Back pain, dyspepsia, limb pain, diarrhoea, headache, myalgia [FDA]."], serious: ["Oesophagitis, ulcers [FDA]", "Osteonecrosis of the jaw; atypical femoral fractures; severe bone, joint and muscle pain [FDA]"] },
  monitor: ["Calcium before starting; dental review; thigh or groin pain [FDA]."],
  local: notBT("Alendronic acid is the usual oral bisphosphonate [BT-NEML]."),
  calc: [
    { drug: "ibandronic-acid", indication_id: "monthly", label: "Osteoporosis — 150 mg once a month", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 150, unit: "mg", per: "dose" }, interval_h: null, divided_doses: 1, caps: { max_single: 150, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "tab", strength: 150, unit: "mg/tab", whole: true }], rounding: "Whole tablet",
      renal: [{ crcl_min: 0, crcl_max: 29.999, action: "avoid", note: "CrCl under 30: not recommended" }],
      flags: ["Once a month, same date", "Fasting, plain water, upright 60 min", "Correct low calcium first"], sources: ["FDA"] }
  ],
  sources: [["FDA", "Ibandronate sodium tablets — Bionpharma (ANDA078998), label effective 2026-08-26", CU_DM("6ca94cce-a2bb-421f-bd8f-6b14bc2bd985")], NEML_SRC],
  dose: { tagline: "Monthly bisphosphonate — 150 mg once a month, fasting and upright for 60 min.",
    adult: [{ ind: "Osteoporosis", text: "150 mg once monthly.", calc: ["monthly"] }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("risedronic-acid", {
  inn: "Risedronic acid (risedronate)", atc: "M05BA07", cls: "Bisphosphonate",
  linked: ["alendronic-acid", "zoledronic-acid", "denosumab"],
  forms: ["Tablets 5, 30, 35, 75, 150 mg [FDA]."],
  moa: "Binds bone hydroxyapatite and inhibits osteoclast bone resorption [FDA].",
  pk: ["Terminal half-life about 561 h (bone release); not metabolised; renal excretion [FDA]."],
  ind: { adult: ["Treatment and prevention of postmenopausal osteoporosis [FDA].", "Osteoporosis in men [FDA].", "Glucocorticoid-induced osteoporosis [FDA].", "Paget's disease of bone [FDA]."], paed: ["Not indicated [FDA]."] },
  adult: [["Postmenopausal osteoporosis", "5 mg daily, or 35 mg weekly, or 75 mg on 2 consecutive days monthly, or 150 mg monthly [FDA]."], ["Men", "35 mg weekly [FDA]."], ["Glucocorticoid-induced", "5 mg daily [FDA]."], ["Paget's disease", "30 mg daily for 2 months [FDA]."], ["How to take", "≥ 30 min before first food/drink/medicine, 180–240 mL plain water, upright 30 min [FDA]."]],
  paed: { tiers: ["Not indicated [FDA]."], transition: "Adults.", calcNote: "Fixed dose." },
  adj: { renal: "CrCl < 30: not recommended [FDA].", pregnancy: "Stop when pregnancy is recognised [FDA].", other: "Do not combine with Atelvia (same drug) [FDA]." },
  tox: { human: "Falls in calcium and phosphate; hypocalcaemia symptoms [FDA].", animal: LD, manage: "Calcium-containing milk or antacids to bind; gastric lavage after large overdose; standard hypocalcaemia treatment incl. IV calcium [FDA]." },
  contra: ["Oesophageal abnormalities delaying emptying; cannot sit upright 30 min [FDA].", "Hypocalcaemia; hypersensitivity [FDA]."],
  ae: { common: ["Back pain, arthralgia, abdominal pain, dyspepsia [FDA]."], serious: ["Upper GI ulceration [FDA]", "Osteonecrosis of the jaw; atypical femoral fractures; severe musculoskeletal pain [FDA]"] },
  monitor: ["Calcium and vitamin D status; dental review; thigh or groin pain [FDA]."],
  local: notBT("Alendronic acid is the usual oral bisphosphonate [BT-NEML]."),
  calc: [
    { drug: "risedronic-acid", indication_id: "weekly", label: "Osteoporosis — 35 mg once a week", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 35, unit: "mg", per: "dose" }, interval_h: 168, caps: { max_single: 35, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "tab", strength: 35, unit: "mg/tab", whole: true }], rounding: "Whole tablet",
      renal: [{ crcl_min: 0, crcl_max: 29.999, action: "avoid", note: "CrCl under 30: not recommended" }], flags: ["Fasting, plain water, upright 30 min"], sources: ["FDA"] },
    { drug: "risedronic-acid", indication_id: "daily", label: "Osteoporosis (incl. glucocorticoid) — 5 mg daily", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 5, unit: "mg", per: "dose" }, interval_h: 24, caps: { max_single: 5, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "tab", strength: 5, unit: "mg/tab", whole: true }], rounding: "Whole tablet",
      renal: [{ crcl_min: 0, crcl_max: 29.999, action: "avoid", note: "CrCl under 30: not recommended" }], flags: ["Fasting, plain water, upright 30 min"], sources: ["FDA"] },
    { drug: "risedronic-acid", indication_id: "paget", label: "Paget's disease — 30 mg daily for 2 months", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 30, unit: "mg", per: "dose" }, interval_h: 24, caps: { max_single: 30, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "tab", strength: 30, unit: "mg/tab", whole: true }], rounding: "Whole tablet",
      renal: [{ crcl_min: 0, crcl_max: 29.999, action: "avoid", note: "CrCl under 30: not recommended" }], flags: ["2 months; retreat after 2 months off if relapse"], sources: ["FDA"] }
  ],
  sources: [["FDA", "Risedronate sodium tablets — Mylan (NDA020835), label effective 2026-02-12", CU_DM("f715718a-407d-4e2a-9834-74a8f1361d03")], NEML_SRC],
  dose: { tagline: "Oral bisphosphonate — 35 mg weekly (or 5 mg daily / 150 mg monthly); Paget's 30 mg daily × 2 months.",
    adult: [{ ind: "Osteoporosis", text: "35 mg weekly or 5 mg daily.", calc: ["weekly", "daily"] }, { ind: "Monthly options", text: "150 mg once a month, or 75 mg on 2 consecutive days." }, { ind: "Paget's", text: "30 mg daily × 2 months.", calc: ["paget"] }],
    child: [{ ind: "—", text: "Not indicated." }] }
});

FDB_M("pamidronic-acid", {
  inn: "Pamidronic acid (pamidronate)", atc: "M05BA03", cls: "Bisphosphonate (IV)",
  linked: ["zoledronic-acid", "calcitriol", "denosumab"],
  forms: ["Injection 3 mg/mL, 6 mg/mL, 9 mg/mL (10 mL vials) [FDA]."],
  moa: "Inhibits osteoclast bone resorption [FDA].",
  pk: ["Elimination half-life about 28 h; renal excretion unchanged; retained in bone [FDA]."],
  ind: { adult: ["Moderate or severe hypercalcaemia of malignancy (with saline hydration) [FDA].", "Paget's disease [FDA].", "Osteolytic lesions of myeloma and breast-cancer bone metastases [FDA]."], paed: ["Not established [FDA]."] },
  adult: [["Hypercalcaemia, moderate (Ca 12–13.5 mg/dL)", "60–90 mg single IV dose over 2–24 h; retreat no sooner than 7 days [FDA]."], ["Hypercalcaemia, severe (Ca > 13.5)", "90 mg single IV dose over 2–24 h [FDA]."], ["Paget's disease", "30 mg over 4 h daily for 3 days (90 mg total) [FDA]."], ["Myeloma bone lesions", "90 mg over 4 h monthly [FDA]."], ["Breast-cancer bone metastases", "90 mg over 2 h every 3–4 weeks [FDA]."]],
  paed: { tiers: ["Not established [FDA]."], transition: "Adults.", calcNote: "Fixed dose; never > 90 mg." },
  adj: { renal: "Check creatinine before each dose; withhold for renal deterioration (rise of 0.5 mg/dL with normal baseline, 1.0 mg/dL if abnormal) until within 10% of baseline [FDA]. Longer infusions reduce renal risk [FDA].", pregnancy: "Fetal harm possible (animal data) [UNVERIFIED-KNOWLEDGE]." },
  tox: { human: "225–300 mg over 2½–4 days: hypocalcaemia needing IV or oral calcium; all survived [FDA].", animal: LD, manage: "IV calcium gluconate for symptomatic hypocalcaemia [FDA]." },
  contra: ["Hypersensitivity to pamidronate or other bisphosphonates [FDA]."],
  ae: { common: ["Fever (24–48 h after), infusion-site reaction, nausea, bone pain, fatigue [FDA]."], serious: ["Renal deterioration and failure; focal segmental glomerulosclerosis [FDA]", "Osteonecrosis of the jaw; hypocalcaemia, hypophosphataemia, hypomagnesaemia, hypokalaemia [FDA]"] },
  monitor: ["Creatinine before each dose; calcium, phosphate, magnesium, potassium [FDA]."],
  local: notBT("Zoledronic acid is the alternative IV bisphosphonate [BT-NEML]."),
  calc: [
    { drug: "pamidronic-acid", indication_id: "hcm", label: "Hypercalcaemia of malignancy — 60–90 mg single dose", route: "IV", population: ADULT,
      basis: "fixed", dose: { value: 60, value_max: 90, unit: "mg", per: "dose" }, interval_h: null, divided_doses: 1, caps: { max_single: 90, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "vial", strength: 6, unit: "mg/mL" }, { form: "vial", strength: 3, unit: "mg/mL" }], rounding: "To 0.5 mL",
      renal_note: "Check creatinine first; withhold for renal deterioration. Use longer infusions (> 2 h) with kidney disease.", flags: ["Saline hydration first", "Severe (Ca > 13.5 mg/dL): 90 mg", "Over 2–24 h", "Never > 90 mg per dose; retreat ≥ 7 days"], sources: ["FDA"] },
    { drug: "pamidronic-acid", indication_id: "bone", label: "Myeloma / breast-cancer bone lesions — 90 mg", route: "IV", population: ADULT,
      basis: "fixed", dose: { value: 90, unit: "mg", per: "dose" }, interval_h: null, divided_doses: 1, caps: { max_single: 90, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "vial", strength: 9, unit: "mg/mL" }, { form: "vial", strength: 6, unit: "mg/mL" }], rounding: "To 0.5 mL",
      renal_note: "Creatinine before each dose; withhold for renal deterioration.", flags: ["Myeloma: over 4 h monthly", "Breast cancer: over 2 h every 3–4 weeks"], sources: ["FDA"] },
    { drug: "pamidronic-acid", indication_id: "paget", label: "Paget's disease — 30 mg daily × 3 days", route: "IV", population: ADULT,
      basis: "fixed", dose: { value: 30, unit: "mg", per: "dose" }, interval_h: 24, caps: { max_single: 30, max_daily: 30, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "vial", strength: 3, unit: "mg/mL" }], rounding: "To 0.5 mL", flags: ["Each over 4 h", "3 days only (90 mg course)"], sources: ["FDA"] }
  ],
  sources: [["FDA", "Pamidronate disodium injection — Hospira (ANDA075841), label effective 2026-05-14", CU_DM("9b6a9a3b-71c9-4dcb-b857-5d1de25c3a23")], NEML_SRC],
  dose: { tagline: "IV bisphosphonate — hypercalcaemia 60–90 mg once (after saline); never more than 90 mg per dose.",
    adult: [{ ind: "Hypercalcaemia of malignancy", text: "60–90 mg once over 2–24 h.", calc: ["hcm"] }, { ind: "Bone metastases / myeloma", text: "90 mg every 3–4 weeks.", calc: ["bone"] }, { ind: "Paget's", text: "30 mg daily × 3 days.", calc: ["paget"] }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("teriparatide", {
  inn: "Teriparatide", atc: "H05AA02", cls: "Parathyroid hormone analogue (PTH 1-34), bone-forming",
  linked: ["denosumab", "alendronic-acid", "zoledronic-acid"],
  forms: ["Pen 250 mcg/mL (28 daily doses of 20 mcg) [FDA]."],
  moa: "Recombinant PTH(1-34); once-daily pulses stimulate osteoblasts more than osteoclasts, building bone [FDA].",
  pk: ["SC bioavailability about 95%; half-life about 1 h [UNVERIFIED-KNOWLEDGE]."],
  ind: { adult: ["Postmenopausal women with osteoporosis at high fracture risk [FDA].", "Men with primary or hypogonadal osteoporosis at high risk [FDA].", "Glucocorticoid-induced osteoporosis at high risk [FDA]."], paed: ["Avoid — higher baseline osteosarcoma risk (open epiphyses) [FDA]."] },
  adult: [["Osteoporosis", "20 mcg SC once daily into thigh or abdomen [FDA]."], ["Duration", "Beyond 2 years in a lifetime only if fracture risk stays high [FDA]."], ["First doses", "Where the patient can sit or lie down (orthostatic hypotension) [FDA]."]],
  paed: { tiers: ["Avoid (open epiphyses — osteosarcoma risk) [FDA]."], transition: "Adults.", calcNote: "Fixed dose." },
  adj: { pregnancy: "Consider stopping when pregnancy is recognised; breastfeeding not recommended [FDA].", other: "Avoid with Paget's disease, bone metastases, skeletal radiation, open epiphyses, hereditary osteosarcoma risk, hypercalcaemic disorders, active or recent kidney stones [FDA]." },
  tox: { human: "Whole-pen errors (up to 800 mcg, 40 × dose): nausea, weakness, hypotension; possible delayed hypercalcaemia, vomiting, dizziness, headache; no deaths [FDA].", animal: LD, manage: "No antidote: stop, monitor calcium and phosphorus, hydrate [FDA]." },
  contra: ["Severe hypersensitivity (anaphylaxis, angioedema) [FDA]."],
  ae: { common: ["Nausea, arthralgia, pain, dizziness, leg cramps [FDA]."], serious: ["Osteosarcoma (rats; rare in humans) [FDA]", "Hypercalcaemia; cutaneous calcification; urolithiasis; orthostatic hypotension; digoxin toxicity with hypercalcaemia [FDA]"] },
  monitor: ["Calcium; uric acid can rise; kidney-stone history [FDA]."],
  local: notBT("Bisphosphonates are the available osteoporosis drugs [BT-NEML]."),
  calc: [
    { drug: "teriparatide", indication_id: "adult", label: "Osteoporosis — 20 mcg SC daily", route: "SC", population: ADULT,
      basis: "fixed", dose: { value: 20, unit: "mcg", per: "dose" }, interval_h: 24, caps: { max_single: 20, unit: "mcg" }, weight_basis: "NEP",
      formulations: [{ form: "pen", strength: 20, unit: "mcg/dose" }], rounding: "One pen dose",
      flags: ["Thigh or abdomen", "First doses sitting or lying", "Usually ≤ 2 years in a lifetime"], sources: ["FDA"] }
  ],
  sources: [["FDA", "Teriparatide injection — Alvogen (NDA211939), label effective 2026-08-31", CU_DM("1b007339-dd0d-f019-5e0a-9b1b0f75011c")], NEML_SRC],
  dose: { tagline: "Bone-building osteoporosis injection — 20 mcg SC daily, usually up to 2 years.",
    adult: [{ ind: "Osteoporosis", text: "20 mcg SC once daily.", calc: ["adult"] }],
    child: [{ ind: "—", text: "Avoid (osteosarcoma risk)." }] }
});


FDB_M("colestyramine", {
  inn: "Colestyramine (cholestyramine)", atc: "C10AC01", cls: "Bile-acid sequestrant (anion-exchange resin)",
  linked: ["colestipol", "ezetimibe", "pravastatin"],
  forms: ["Powder for oral suspension: 4 g anhydrous resin per 5.5 g pouch or level scoop (light powder) [FDA]."],
  moa: "Binds bile acids in the gut, increasing their loss and lowering LDL cholesterol [FDA].",
  pk: ["Not absorbed [FDA].", "Binds other oral drugs — give them ≥ 1 h before or 4–6 h after [FDA]."],
  ind: { adult: ["Primary hypercholesterolaemia (raised LDL) with diet [FDA].", "Pruritus from partial biliary obstruction [FDA]."], paed: ["No established schedule; standard texts 240 mg/kg/day resin in 2–3 doses, usually ≤ 8 g/day [FDA]."] },
  adult: [["Hypercholesterolaemia", "Start 4 g (1 pouch/scoop) once or twice daily; maintenance 8–16 g/day in 2 doses; max 24 g/day; raise gradually, lipids at ≥ 4-week intervals [FDA]."], ["How to take", "Never dry — mix with water or other fluid; with meals [FDA]."], ["Other drugs", "Give ≥ 1 h before or 4–6 h after [FDA]."]],
  paed: { tiers: ["240 mg/kg/day anhydrous resin in 2–3 doses, usually not above 8 g/day (cited by label from standard texts) [FDA]."], transition: "Adult dosing in adolescents.", calcNote: "Grams of anhydrous resin (4 g per pouch)." },
  adj: { other: "Long use: vitamin K deficiency and bleeding tendency; fat-soluble vitamin and folate deficiency [FDA]. Light powder contains phenylalanine (PKU) [FDA]." },
  tox: { human: "150% of max dose for weeks: no ill effects; main risk is GI obstruction [FDA].", animal: LD, manage: "Assess for obstruction; supportive [FDA]." },
  contra: ["Complete biliary obstruction [FDA].", "Hypersensitivity [FDA]."],
  ae: { common: ["Constipation (more at high dose and over 60), abdominal pain, flatulence, nausea [FDA]."], serious: ["Faecal impaction; hyperchloraemic acidosis in children [FDA]", "Bleeding from vitamin K deficiency [FDA]"] },
  monitor: ["Lipids at ≥ 4-week intervals while titrating; bowel habit [FDA]."],
  local: notBT("Statins are the NEML lipid-lowering drugs [BT-NEML]."),
  calc: [
    { drug: "colestyramine", indication_id: "adult", label: "Hypercholesterolaemia — 4 g once or twice daily (start)", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 4, unit: "g", per: "dose" }, interval_h: 12, caps: { max_daily: 24, unit: "g" }, weight_basis: "NEP",
      formulations: [{ form: "pouch", strength: 4, unit: "g/pouch" }], rounding: "Whole pouches or level scoops",
      flags: ["Maintenance 8–16 g/day in 2 doses; max 24 g/day", "Mix with fluid — never dry", "Other drugs ≥ 1 h before or 4–6 h after"], sources: ["FDA"] },
    { drug: "colestyramine", indication_id: "child", label: "Child — 240 mg/kg/day resin in 2–3 doses", route: "PO", population: pop(12, 215.99, null, null),
      basis: "mg_per_kg", dose: { value: 240, unit: "mg", per: "day" }, interval_h: 12, divided_doses: 2, caps: { max_daily: 8000, unit: "mg" }, weight_basis: "actual",
      formulations: [], rounding: "Fraction of a 4 g pouch",
      flags: ["Usually ≤ 8 g/day", "Mix with fluid", "Watch for hyperchloraemic acidosis"], sources: ["FDA"] }
  ],
  sources: [["Harriet Lane", "The Harriet Lane Handbook, 23rd ed. (Johns Hopkins Hospital; Elsevier 2023) — Chapter 30 Formulary and Chapter 31 Drugs in Kidney Failure; children's doses checked Dec 2026", ""], ["FDA", "Cholestyramine for oral suspension USP light — Zydus (ANDA202902), label effective 2026-10-28", CU_DM("d7c6bc5e-1916-43bf-b943-98f00f41b8de")], NEML_SRC],
  dose: { tagline: "Bile-acid resin — 4 g sachet 1–2 × daily, up to 24 g/day; separate other medicines by 1 h before / 4–6 h after.",
    adult: [{ ind: "Hypercholesterolaemia / cholestatic itch", text: "4 g 1–2 × daily → 8–16 g/day; max 24 g.", calc: ["adult"] }],
    child: [{ ind: "Children", text: "240 mg/kg/day in 2–3 doses (≤ 8 g/day).", calc: ["child"] }] }
});

FDB_M("phenoxybenzamine", {
  inn: "Phenoxybenzamine", atc: "C04AX02", cls: "Irreversible alpha-adrenergic blocker",
  linked: ["prazosin", "propranolol", "labetalol"],
  forms: ["Capsules 10 mg [FDA]."],
  moa: "Long-acting, irreversible non-selective alpha-adrenoceptor blockade [FDA].",
  pk: ["IV half-life about 24 h; effect lasts days (new receptors must be made) [FDA]."],
  ind: { adult: ["Phaeochromocytoma — control of hypertension and sweating (usually before surgery) [FDA]."], paed: ["Not established [FDA]."] },
  adult: [["Phaeochromocytoma", "10 mg twice daily; increase every other day, usually to 20–40 mg 2–3 times daily, by BP response [FDA]."], ["Tachycardia", "Add a beta-blocker only after alpha blockade [FDA]."], ["Duration", "Long-term use not recommended (carcinoma reports) [FDA]."]],
  paed: { tiers: ["Not established [FDA]."], transition: "Adults.", calcNote: "Fixed titration." },
  adj: { other: "Caution with marked cerebral or coronary arteriosclerosis or renal damage [FDA]. Adrenaline gives an exaggerated fall in BP and tachycardia [FDA]." },
  tox: { human: "Postural hypotension, dizziness, fainting, tachycardia, vomiting, lethargy, shock [FDA].", animal: LD, manage: "Lie flat with legs raised (may need 24 h+); shock measures; usual pressors ineffective; adrenaline contraindicated [FDA]." },
  contra: ["Conditions where a fall in BP is undesirable [FDA].", "Hypersensitivity [FDA]."],
  ae: { common: ["Postural hypotension, tachycardia, nasal congestion, miosis, inhibited ejaculation, drowsiness, fatigue [FDA]."], serious: ["Severe hypotension; carcinoma after long-term use (case reports) [FDA]"] },
  monitor: ["Lying and standing BP, heart rate during titration [FDA]."],
  local: notBT("Prazosin is an available alpha blocker [BT-NEML]."),
  calc: [
    { drug: "phenoxybenzamine", indication_id: "adult", label: "Phaeochromocytoma — start 10 mg twice daily", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 10, unit: "mg", per: "dose" }, interval_h: 12, caps: { max_single: 40, max_daily: 120, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "cap", strength: 10, unit: "mg/cap" }], rounding: "Whole capsules",
      flags: ["Increase every other day", "Usual 20–40 mg 2–3 times daily", "Beta-blocker only after alpha blockade"], sources: ["FDA"] }
  ],
  sources: [["FDA", "Phenoxybenzamine hydrochloride capsules — Amneal (ANDA212568), label effective 2026-07-03", CU_DM("0be6a394-cd10-42fc-97cf-ad53d81d8d93")], NEML_SRC],
  dose: { tagline: "Phaeochromocytoma alpha blockade — 10 mg twice daily, build up every other day (usual 20–40 mg 2–3 × daily).",
    adult: [{ ind: "Phaeochromocytoma", text: "10 mg twice daily → 20–40 mg 2–3 × daily.", calc: ["adult"] }],
    child: [{ ind: "—", text: "Not established." }] }
});


})();
/* Brands (PharmEasy India, MedEx Bangladesh), 2026-12-09 */
(function(){ const B = {"teriparatide":{"IN":[["Gemtide","Alkem Laboratories Ltd","Gemtide Pre Filled Pen Of 2.4Ml Injection"],["Gemfrac","Alkem Laboratories Ltd","Gemfrac 600Mcg Pre Filled Pen Of 2.4Ml Injection"],["Bonista","Ranbaxy Laboratories (sun Pharma)","Bonista Pf Pre Filled Pen Of 2.4Ml Solution For Injection"]],"BD":[["Forteo","Healthcare Pharmaceuticals Ltd","250 mcg/ml"],["Teripen","Incepta Pharmaceuticals Ltd","250 mcg/ml"]],"src":["https://pharmeasy.in/online-medicine-order/gemtide-pen-device-1-s-215886","https://pharmeasy.in/online-medicine-order/gemfrac-600-mcg-injection-3-no-s-4261966","https://pharmeasy.in/online-medicine-order/bonista-pf-injection-2-4-ml-4115433","https://medex.com.bd/brands/29206/forteo-250-mcg-sc-injection","https://medex.com.bd/brands/35831/teripen-250-mcg-sc-injection"]},"colestyramine":{"IN":[["Choltran","Ajanta Pharma Limited","Choltran Sachet Of 5Gm Oral Powder"]],"BD":[],"src":["https://pharmeasy.in/online-medicine-order/choltran-sach-5gm-1368"]},"phenoxybenzamine":{"IN":[["Fenoxene","Samarth Life Sciences Pvt Ltd","Fenoxene 10Mg Strip Of 10 Capsules"],["Biophenox","United Biotech (p) Ltd","Biophenox 50Mg Injection 1Ml"]],"BD":[],"src":["https://pharmeasy.in/online-medicine-order/fenoxene-10mg-capsule-46938","https://pharmeasy.in/online-medicine-order/biophenox-50mg-inj-1ml-74991"]}};
  Object.entries(B).forEach(([id,b]) => { if (window.FDB && window.FDB[id] && !((window.FDB[id].brands||{}).IN||[]).length) window.FDB[id].brands = b; }); })();
/* Brands (PharmEasy India, MedEx Bangladesh), 2026-12-09 */
(function(){ const B = {"risedronic-acid":{"IN":[],"BD":[["Risedon","Square Pharmaceuticals PLC","150 mg"],["Salost","UniMed UniHealth Pharmaceuticals Ltd","5 mg"]],"src":["https://medex.com.bd/brands/14936/risedon-150-mg-tablet","https://medex.com.bd/brands/14937/salost-5-mg-tablet"]},"pamidronic-acid":{"IN":[["Biodronate","United Biotech (p) Ltd","Biodronate 60Mg Injection"]],"BD":[],"src":["https://pharmeasy.in/online-medicine-order/biodronate-60mg-inj-28238"]}};
  Object.entries(B).forEach(([id,b]) => { if (window.FDB && window.FDB[id] && !((window.FDB[id].brands||{}).IN||[]).length) window.FDB[id].brands = b; }); })();
