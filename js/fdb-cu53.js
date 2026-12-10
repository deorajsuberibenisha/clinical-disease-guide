/* Clinical Disease Guide — Drug monograph database, batch CU-53 (11 Dec 2026): sotagliflozin, romosozumab, telotristat, prasterone, patiromer.
   US FDA labels (DailyMed).
   Same rules as js/fdb-a2.js. Uses FDB_M from js/fdb-a2.js (must load after it). */
(function () { // CU-53 scope
const NEML_SRC = ["BT-NEML", "National Essential Medicines List 2025 — Ministry of Health, Bhutan", ""];
const CU_DM = id => "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=" + id;
const notBT = (alt) => ({ neml: "Not on the Bhutan NEML 2025 [BT-NEML]." + (alt ? " " + alt : ""), strengths: "Not available through the Bhutan formulary.", stg: "Not in Bhutan STG 2024 [BT-STG]." });
const LD = "Animal LD50: Not established in primary source. [NEP]";
const ADULT = { min_age_months: 216, max_age_months: null, min_weight_kg: null, max_weight_kg: null };
const pop = (a, b, w1, w2) => ({ min_age_months: a, max_age_months: b, min_weight_kg: w1, max_weight_kg: w2 });

FDB_M("sotagliflozin", {
  inn: "Sotagliflozin", atc: "A10BK06", cls: "SGLT2 (and SGLT1) inhibitor for heart failure risk reduction", risk: "Standard",
  linked: ["empagliflozin", "dapagliflozin"],
  forms: ["Tablets 200 mg, 400 mg (Inpefa) [FDA]."],
  moa: "Inhibits SGLT2 in the kidney and SGLT1 in the gut [UNVERIFIED-KNOWLEDGE].",
  pk: ["Take not more than 1 h before the first meal; swallow whole [FDA].", "Small early fall in eGFR is expected [FDA]."],
  ind: { adult: ["Reduce CV death, HF hospitalisation and urgent HF visits in adults with heart failure, or with type 2 diabetes + CKD + other CV risk factors [FDA]."], paed: ["Not established [NEP]."] },
  adult: [["HF / T2DM with CKD", "Correct volume first; 200 mg once daily, increase after ≥ 2 weeks to 400 mg as tolerated; reduce to 200 mg if needed [FDA]."], ["Decompensated HF", "Start once haemodynamically stable, including in hospital [FDA]."], ["Surgery", "Withhold ≥ 3 days before major surgery or prolonged fasting [FDA]."]],
  paed: { tiers: ["Not established [NEP]."], transition: "Adults.", calcNote: "Fixed." },
  adj: { renal: "Studied down to eGFR 25; trials did not enrol eGFR < 25 or dialysis; more volume-related events at eGFR < 30 [FDA]." },
  tox: { human: "No confirmed symptomatic overdose [FDA].", animal: LD, manage: "Supportive; poison centre [FDA]." },
  contra: ["Serious hypersensitivity to sotagliflozin [FDA]."],
  ae: { common: ["Genital fungal infection, diarrhoea, urinary infection, hypotension, dizziness [UNVERIFIED-KNOWLEDGE]."], serious: ["Ketoacidosis (check even if glucose normal) [FDA]", "Volume depletion, AKI [FDA]", "Fournier's gangrene, urosepsis [FDA]", "Hypoglycaemia with insulin or sulfonylureas [FDA]"] },
  monitor: ["Volume status, kidney function, ketones if at risk [FDA]."],
  local: notBT("Empagliflozin or dapagliflozin if available."),
  calc: [
    { drug: "sotagliflozin", indication_id: "adult", label: "Heart failure risk reduction — 200 mg daily, then 400 mg", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 200, value_max: 400, unit: "mg", per: "dose" }, interval_h: 24, caps: { max_single: 400, max_daily: 400, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "tablet", strength: 200, unit: "mg", whole: true }], rounding: "Whole tablets",
      flags: ["Start 200 mg; 400 mg after ≥ 2 weeks", "≤ 1 h before first meal", "Stop ≥ 3 days before major surgery", "Not studied below eGFR 25"], sources: ["FDA"] }
  ],
  sources: [["FDA", "INPEFA (sotagliflozin) tablets — US prescribing information, label 2026-11-13", CU_DM("1a46614e-05f6-421a-b6f4-d6f8760d643a")], NEML_SRC],
  dose: { tagline: "SGLT2/1 inhibitor for heart failure — 200 mg once daily before breakfast, up to 400 mg.",
    adult: [{ ind: "Heart failure / T2DM + CKD", text: "200 → 400 mg daily.", calc: ["adult"] }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("romosozumab", {
  inn: "Romosozumab", atc: "M05BX06", cls: "Anti-sclerostin monoclonal antibody (bone-forming)", risk: "Standard",
  linked: ["denosumab", "teriparatide", "alendronic-acid", "zoledronic-acid"],
  forms: ["Prefilled syringe 105 mg/1.17 mL; a dose needs two syringes (Evenity) [FDA]."],
  moa: "Blocks sclerostin, increasing bone formation and reducing resorption [UNVERIFIED-KNOWLEDGE].",
  pk: ["Anabolic effect wanes after 12 monthly doses [FDA]."],
  ind: { adult: ["Postmenopausal osteoporosis at high fracture risk, or failure/intolerance of other treatment [FDA]."], paed: ["Not established [NEP]."] },
  adult: [["Osteoporosis", "210 mg SC (two 105 mg injections, one after the other) once monthly for 12 doses, given by a health professional; then an antiresorptive [FDA]."], ["Supplements", "Adequate calcium and vitamin D [FDA]."]],
  paed: { tiers: ["Not established [NEP]."], transition: "Adults.", calcNote: "Fixed monthly." },
  adj: { other: "Missed dose: give when possible, then monthly from that date [FDA]." },
  tox: { human: "Not described [NEP].", animal: LD, manage: "Supportive [NEP]." },
  contra: ["Hypocalcaemia (correct first) [FDA].", "Systemic hypersensitivity (angioedema, erythema multiforme, urticaria) [FDA]."],
  ae: { common: ["Joint pain, headache, injection-site reactions [UNVERIFIED-KNOWLEDGE]."], serious: ["MI, stroke, CV death [FDA]", "Hypocalcaemia [FDA]", "Osteonecrosis of the jaw, atypical femoral fracture [UNVERIFIED-KNOWLEDGE]"] },
  monitor: ["Calcium; CV symptoms [FDA]."],
  local: notBT("Alendronic acid per NEML."),
  calc: [
    { drug: "romosozumab", indication_id: "adult", label: "Osteoporosis — 210 mg SC once monthly × 12", route: "SC", population: ADULT,
      basis: "fixed", dose: { value: 210, unit: "mg", per: "dose" }, interval_h: 672, caps: { max_single: 210, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "prefilled syringe", strength: 105, unit: "mg" }], rounding: "2 syringes",
      flags: ["Monthly (shown as every 4 weeks)", "12 doses only, then an antiresorptive", "Not within 1 year of MI or stroke"], sources: ["FDA"] }
  ],
  sources: [["FDA", "EVENITY (romosozumab-aqqg) injection — US prescribing information, label 2026-07-16", CU_DM("471baba2-7154-4488-9891-0db2f46791e7")], NEML_SRC],
  dose: { tagline: "Bone-building antibody — 210 mg SC monthly for 12 months only; not within a year of MI or stroke.",
    boxedTitle: "Potential risk of myocardial infarction, stroke and cardiovascular death",
    boxed: "EVENITY may increase the risk of myocardial infarction, stroke, and cardiovascular death. EVENITY should not be initiated in patients who have had a myocardial infarction or stroke within the preceding year. Consider whether the benefits outweigh the risks in patients with other cardiovascular risk factors. If a patient experiences a myocardial infarction or stroke during therapy, EVENITY should be discontinued. [FDA]",
    adult: [{ ind: "Osteoporosis", text: "210 mg monthly × 12.", calc: ["adult"] }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("telotristat", {
  inn: "Telotristat ethyl", atc: "A16AX15", cls: "Tryptophan hydroxylase inhibitor (reduces serotonin)", risk: "Standard",
  linked: ["octreotide", "lanreotide", "loperamide"],
  forms: ["Tablets 250 mg (Xermelo) [FDA]."],
  moa: "Inhibits tryptophan hydroxylase, lowering serotonin production by tumour cells [FDA].",
  pk: ["Take with food [FDA].", "Give short-acting octreotide ≥ 30 min after telotristat [FDA]."],
  ind: { adult: ["Carcinoid syndrome diarrhoea not controlled by somatostatin analogue, added to it [FDA]."], paed: ["Not established [NEP]."] },
  adult: [["Carcinoid diarrhoea", "250 mg three times daily with food; skip a missed dose; stop if severe constipation [FDA]."]],
  paed: { tiers: ["Not established [NEP]."], transition: "Adults.", calcNote: "Fixed." },
  adj: { other: "Stop if constipation or worsening abdominal pain [FDA]." },
  tox: { human: "Not described [NEP].", animal: LD, manage: "Supportive [NEP]." },
  contra: ["Hypersensitivity (angioedema, rash, pruritus) [FDA]."],
  ae: { common: ["Nausea, headache, raised GGT, depression, flatulence, reduced appetite [UNVERIFIED-KNOWLEDGE]."], serious: ["Constipation with serious complications [FDA]"] },
  monitor: ["Bowel frequency, abdominal pain [FDA]."],
  local: notBT("Octreotide per NEML if listed."),
  calc: [
    { drug: "telotristat", indication_id: "adult", label: "Carcinoid syndrome diarrhoea — 250 mg three times daily", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 250, unit: "mg", per: "dose" }, interval_h: 8, caps: { max_single: 250, max_daily: 750, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "tablet", strength: 250, unit: "mg", whole: true }], rounding: "1 tablet", flags: ["With food", "Add-on to somatostatin analogue", "Stop if severe constipation"], sources: ["FDA"] }
  ],
  sources: [["FDA", "XERMELO (telotristat ethyl) tablets — US prescribing information, label 2026-08-06", CU_DM("a4ac9d62-887c-4c8f-b04d-a5f31cec7c86")], NEML_SRC],
  dose: { tagline: "Serotonin-lowering add-on for carcinoid diarrhoea — 250 mg TDS with food.",
    adult: [{ ind: "Carcinoid diarrhoea", text: "250 mg TDS.", calc: ["adult"] }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("prasterone", {
  inn: "Prasterone (DHEA), vaginal", atc: "G03XX01", cls: "Vaginal steroid (DHEA) for menopausal dyspareunia", risk: "Standard",
  linked: ["estradiol", "ospemifene"],
  forms: ["Vaginal insert 6.5 mg (Intrarosa) [FDA]."],
  moa: "Inactive precursor converted locally to oestrogens and androgens in vaginal cells [UNVERIFIED-KNOWLEDGE].",
  pk: ["Local action; oestrogen is a metabolite [FDA]."],
  ind: { adult: ["Moderate to severe dyspareunia from menopausal vulvovaginal atrophy [FDA]."], paed: ["Not applicable [NEP]."] },
  adult: [["Dyspareunia", "1 vaginal insert (6.5 mg) at bedtime once daily with the applicator [FDA]."]],
  paed: { tiers: ["Not applicable [NEP]."], transition: "Postmenopausal women.", calcNote: "Vaginal insert — no calculator." },
  adj: { other: "Not studied after breast cancer [FDA]." },
  tox: { human: "Not described [NEP].", animal: LD, manage: "Supportive [NEP]." },
  contra: ["Undiagnosed abnormal genital bleeding — investigate first [FDA]."],
  ae: { common: ["Vaginal discharge [UNVERIFIED-KNOWLEDGE]."], serious: ["Caution with current or past breast cancer (oestrogen metabolite) [FDA]"] },
  monitor: ["Abnormal bleeding needs investigation [FDA]."],
  local: notBT(""),
  calc: [],
  sources: [["FDA", "INTRAROSA (prasterone) vaginal inserts — US prescribing information, label 2026-07-17", CU_DM("ada639d4-bac0-2ad0-e053-2a95a90afce7")], NEML_SRC],
  dose: { tagline: "Vaginal DHEA for painful sex after menopause — one 6.5 mg insert nightly.",
    adult: [{ ind: "Menopausal dyspareunia", text: "6.5 mg insert nightly." }],
    child: [{ ind: "—", text: "Not applicable." }] }
});

FDB_M("patiromer", {
  inn: "Patiromer", atc: "V03AE09", cls: "Oral potassium binder (non-absorbed polymer)", risk: "Standard",
  linked: ["calcium-polystyrene-sulfonate"],
  forms: ["Powder for oral suspension: 1 g, 8.4 g, 16.8 g, 25.2 g packets (Veltassa) [FDA]."],
  moa: "Exchanges calcium for potassium in the colon, increasing faecal potassium loss [UNVERIFIED-KNOWLEDGE].",
  pk: ["Slow onset — not for emergency treatment of life-threatening hyperkalaemia [FDA].", "Separate other oral medicines by ≥ 3 h [FDA].", "Mix with water; do not heat or take dry [FDA]."],
  ind: { adult: ["Hyperkalaemia (not as emergency treatment) [FDA]."], paed: ["From 12 years [FDA]."] },
  adult: [["Hyperkalaemia", "8.4 g once daily; adjust by 8.4 g at ≥ 1-week intervals to target potassium; max 25.2 g daily [FDA]."]],
  paed: { tiers: ["12–17 years: 4 g once daily; adjust by 4 g at ≥ 1-week intervals; max 25.2 g daily [FDA]."], transition: "Adult dosing from 18 years.", calcNote: "Fixed." },
  adj: { other: "Avoid in severe constipation, bowel obstruction or impaction [FDA]." },
  tox: { human: "Excess doses can cause hypokalaemia; > 50.4 g/day not tested [FDA].", animal: LD, manage: "Restore potassium [FDA]." },
  contra: ["Hypersensitivity to patiromer or its components [FDA]."],
  ae: { common: ["Constipation, hypomagnesaemia, diarrhoea, nausea, flatulence [UNVERIFIED-KNOWLEDGE]."], serious: ["Worsened GI motility [FDA]", "Hypomagnesaemia [FDA]"] },
  monitor: ["Serum potassium and magnesium [FDA]."],
  local: notBT("Calcium polystyrene sulfonate or emergency measures per local protocol."),
  calc: [
    { drug: "patiromer", indication_id: "adult", label: "Hyperkalaemia, adults — 8.4 g once daily (start)", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 8.4, unit: "g", per: "dose" }, interval_h: 24, caps: { max_single: 25.2, max_daily: 25.2, unit: "g" }, weight_basis: "NEP",
      formulations: [{ form: "packet", strength: 8.4, unit: "g", whole: true }], rounding: "1 packet",
      flags: ["Adjust by 8.4 g weekly; max 25.2 g", "Other oral drugs ≥ 3 h apart", "Not for emergencies"], sources: ["FDA"] },
    { drug: "patiromer", indication_id: "teen", label: "Hyperkalaemia, 12–17 years — 4 g once daily (start)", route: "PO", population: pop(144, 215.999, null, null),
      basis: "fixed", dose: { value: 4, unit: "g", per: "dose" }, interval_h: 24, caps: { max_single: 25.2, max_daily: 25.2, unit: "g" }, weight_basis: "NEP",
      formulations: [{ form: "packet", strength: 1, unit: "g", whole: true }], rounding: "Whole 1 g packets",
      flags: ["Adjust by 4 g weekly; max 25.2 g", "Other oral drugs ≥ 3 h apart"], sources: ["FDA"] }
  ],
  sources: [["FDA", "VELTASSA (patiromer) for oral suspension — US prescribing information, label 2025-01-31", CU_DM("bf002984-d6c9-46df-aecb-a07733f763c1")], NEML_SRC],
  dose: { tagline: "Slow oral potassium binder — 8.4 g once daily (teens 4 g), titrate weekly to max 25.2 g; not for emergencies.",
    adult: [{ ind: "Hyperkalaemia", text: "8.4 g daily.", calc: ["adult"] }],
    child: [{ ind: "12–17 y", text: "4 g daily.", calc: ["teen"] }] }
});

})();
/* Brands (PharmEasy India, MedEx Bangladesh), 2026-12-10 */
(function(){ const B = {"sotagliflozin":{"IN":[],"BD":[["Elpida","Incepta Pharmaceuticals Ltd","200 mg"],["Duport","Advanced Chemical Industries PLC","200 mg"]],"src":["https://medex.com.bd/brands/34934/elpida-200-mg-tablet","https://medex.com.bd/brands/39454/duport-200-mg-tablet"]},"romosozumab":{"IN":[["Evenity","Dr Reddy's Laboratories Ltd","Evenity 105Mg Pre Filled Syringe Of 1.17Ml Solution For Injection (Pack Of 2)"]],"BD":[],"src":["https://pharmeasy.in/online-medicine-order/evenity-105mg-pre-filled-syringe-of-1-17ml-solution-for-injection-pack-of-2--4743600"]}};
  Object.entries(B).forEach(([id,b]) => { if (window.FDB && window.FDB[id] && !((window.FDB[id].brands||{}).IN||[]).length) window.FDB[id].brands = b; }); })();
