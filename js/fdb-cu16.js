/* Clinical Disease Guide — Drug monograph database, batch CU-16 (9 Dec 2026): tirzepatide, pramlintide and others.
   Common drugs, priority list. Sources: FDA labels (DailyMed set IDs below).
   Same rules as js/fdb-a2.js. Uses FDB_M from js/fdb-a2.js (must load after it). */
(function () { // CU-16 scope
const NEML_SRC = ["BT-NEML", "National Essential Medicines List 2025 — Ministry of Health, Bhutan", ""];
const ISMP_SRC = ["ISMP", "ISMP list of high-alert medications in acute care settings — ISMP/ECRI", "https://home.ecri.org/blogs/guidance-insights-tools/high-alert-medications-in-acute-care-settings"];
const CU_DM = id => "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=" + id;
const notBT = (alt) => ({ neml: "Not on the Bhutan NEML 2025 [BT-NEML]." + (alt ? " " + alt : ""), strengths: "Not available through the Bhutan formulary.", stg: "Not in Bhutan STG 2024 [BT-STG]." });
const LD = "Animal LD50: Not established in primary source. [NEP]";
const ADULT = { min_age_months: 216, max_age_months: null, min_weight_kg: null, max_weight_kg: null };
const pop = (a, b, w1, w2) => ({ min_age_months: a, max_age_months: b, min_weight_kg: w1, max_weight_kg: w2 });
FDB_M("tirzepatide", {
  inn: "Tirzepatide", atc: "A10BX16", cls: "Dual GIP and GLP-1 receptor agonist",
  linked: ["semaglutide", "liraglutide", "dulaglutide", "insulin-glargine"],
  forms: ["Single-dose pens/vials 2.5, 5, 7.5, 10, 12.5, 15 mg per 0.5 mL; multi-dose vial and KwikPen (4 doses) [FDA]."],
  moa: "Activates GIP and GLP-1 receptors: glucose-dependent insulin release, less glucagon, slower gastric emptying, less appetite [FDA].",
  pk: ["Half-life about 5 days — once weekly [FDA].", "Delays gastric emptying — oral contraceptives: add a barrier or non-oral method for 4 weeks after starting and after each dose increase [FDA]."],
  ind: { adult: ["Type 2 diabetes (Mounjaro) [FDA].", "Chronic weight management and obstructive sleep apnoea with obesity are licensed as Zepbound [UNVERIFIED-KNOWLEDGE]."], paed: ["Type 2 diabetes from 10 years [FDA]."] },
  adult: [["Type 2 diabetes", "2.5 mg SC once weekly for 4 weeks (start-up only), then 5 mg weekly; raise by 2.5 mg after ≥ 4 weeks if needed; max 15 mg weekly [FDA]."], ["Injection", "Abdomen or thigh (upper arm if given by another person); rotate sites [FDA]."]],
  paed: { tiers: ["10 years and over (type 2 diabetes): same escalation; max 10 mg weekly [FDA]."], transition: "Adult maximum 15 mg from 18 years.", calcNote: "Fixed weekly dose." },
  adj: { pregnancy: "May cause fetal harm (animal data) [FDA].", other: "With insulin or sulfonylurea: lower their dose to avoid hypoglycaemia [FDA]." },
  tox: { human: "Expected: severe nausea, vomiting, hypoglycaemia [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "Supportive; prolonged observation — half-life about 5 days; contact poison help or a toxicologist [FDA]." },
  contra: ["Personal or family history of medullary thyroid carcinoma, or MEN 2 [FDA].", "Serious hypersensitivity (anaphylaxis, angioedema) [FDA]."],
  ae: { common: ["Nausea, diarrhoea, decreased appetite, vomiting, constipation, dyspepsia, abdominal pain [FDA]."], serious: ["Thyroid C-cell tumours (rodents; boxed) [FDA]", "Acute pancreatitis; gallbladder disease; acute kidney injury from GI fluid loss; diabetic retinopathy worsening; pulmonary aspiration under anaesthesia [FDA]", "Hypoglycaemia with insulin or secretagogues [FDA]"] },
  monitor: ["HbA1c, weight, GI tolerance, kidney function if vomiting; retinopathy in known disease [FDA]."],
  local: notBT("Not stocked; metformin and insulin are the NEML diabetes drugs [BT-NEML]."),
  calc: [
    { drug: "tirzepatide", indication_id: "start", label: "Type 2 diabetes — 2.5 mg SC once weekly (first 4 weeks)", route: "SC", population: pop(120, null, null, null),
      basis: "fixed", dose: { value: 2.5, unit: "mg", per: "dose" }, interval_h: 168, caps: { max_single: 15, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "pen", strength: 2.5, unit: "mg/dose" }], rounding: "One pen",
      flags: ["Then 5 mg weekly; +2.5 mg steps every ≥ 4 weeks", "Max 15 mg weekly (children 10 mg)", "Lower insulin / sulfonylurea"], sources: ["FDA"] }
  ],
  sources: [["FDA", "MOUNJARO (tirzepatide) injection — Lilly (NDA215866; A-S Medication listing), label effective 2026-07-29", CU_DM("0818426a-53eb-4db7-9609-bbae1e7a3964")], NEML_SRC],
  dose: { tagline: "Weekly GIP/GLP-1 injection for type 2 diabetes — 2.5 mg × 4 weeks, then 5 mg, up to 15 mg weekly.",
    boxedTitle: "Risk of thyroid C-cell tumors",
    boxed: "In both male and female rats, tirzepatide causes dose-dependent and treatment-duration-dependent thyroid C-cell tumors at clinically relevant exposures. It is unknown whether MOUNJARO causes thyroid C-cell tumors, including medullary thyroid carcinoma (MTC), in humans as human relevance of tirzepatide-induced rodent thyroid C-cell tumors has not been determined. MOUNJARO is contraindicated in patients with a personal or family history of MTC or in patients with Multiple Endocrine Neoplasia syndrome type 2 (MEN 2). Counsel patients regarding the potential risk for MTC with the use of MOUNJARO and inform them of symptoms of thyroid tumors (e.g., a mass in the neck, dysphagia, dyspnea, persistent hoarseness). Routine monitoring of serum calcitonin or using thyroid ultrasound is of uncertain value for early detection of MTC in patients treated with MOUNJARO. [FDA].",
    adult: [{ ind: "Type 2 diabetes", text: "2.5 mg weekly × 4 wk → 5 mg → max 15 mg weekly.", calc: ["start"] }],
    child: [{ ind: "≥ 10 y, type 2 diabetes", text: "Same start; max 10 mg weekly.", calc: ["start"] }] }
});

FDB_M("pramlintide", {
  inn: "Pramlintide", atc: "A10BX05", cls: "Amylin analogue",
  linked: ["insulin-lispro", "insulin-aspart", "insulin-glargine"],
  forms: ["SymlinPen 60 (1.5 mL) and SymlinPen 120 (2.7 mL), 1,000 mcg/mL [FDA]."],
  moa: "Amylin analogue: slows gastric emptying, suppresses post-meal glucagon, increases satiety [FDA].",
  pk: ["Half-life about 48 min; given before each major meal [FDA]."],
  ind: { adult: ["Type 1 or type 2 diabetes on mealtime insulin, not controlled despite optimal insulin [FDA]."], paed: ["Not established [FDA]."] },
  adult: [["Starting", "Cut mealtime (incl. premixed) insulin by 50%; check glucose before and after meals and at bedtime [FDA]."], ["Type 1", "15 mcg SC before major meals; raise by 15 mcg (after ≥ 3 nausea-free days) to 30 or 60 mcg [FDA]."], ["Type 2", "60 mcg SC before major meals; raise to 120 mcg as tolerated (after ≥ 3 days) [FDA]."], ["Injection", "Separate injection from insulin — never mix; never share pens [FDA]."]],
  paed: { tiers: ["Not established [FDA]."], transition: "Adults.", calcNote: "Fixed premeal dose." },
  adj: { other: "Give immediately before each major meal (≥ 250 kcal or ≥ 30 g carbohydrate) [FDA]." },
  tox: { human: "10 mg single doses: severe nausea, vomiting, diarrhoea, vasodilatation, dizziness; no hypoglycaemia [FDA].", animal: LD, manage: "Supportive (half-life about 48 min) [FDA]." },
  contra: ["Hypoglycaemia unawareness [FDA].", "Confirmed gastroparesis [FDA].", "Serious hypersensitivity [FDA]."],
  ae: { common: ["Nausea, anorexia, vomiting, headache, abdominal pain [FDA]."], serious: ["Severe insulin-induced hypoglycaemia within 3 h (boxed) [FDA]"] },
  monitor: ["Glucose before and after meals and at bedtime during start and titration [FDA]."],
  local: notBT("Not stocked [BT-NEML]."),
  calc: [
    { drug: "pramlintide", indication_id: "t1", label: "Type 1 — 15 mcg SC before major meals (start)", route: "SC", population: ADULT,
      basis: "fixed", dose: { value: 15, unit: "mcg", per: "dose" }, interval_h: null, divided_doses: 1, caps: { max_single: 60, unit: "mcg" }, weight_basis: "NEP",
      formulations: [], rounding: "Pen setting 15/30/45/60 mcg", flags: ["Before each major meal", "Cut mealtime insulin 50%", "+15 mcg steps after ≥ 3 days; max 60 mcg"], sources: ["FDA"] },
    { drug: "pramlintide", indication_id: "t2", label: "Type 2 — 60 mcg SC before major meals (start)", route: "SC", population: ADULT,
      basis: "fixed", dose: { value: 60, unit: "mcg", per: "dose" }, interval_h: null, divided_doses: 1, caps: { max_single: 120, unit: "mcg" }, weight_basis: "NEP",
      formulations: [], rounding: "Pen setting 60/120 mcg", flags: ["Before each major meal", "Cut mealtime insulin 50%", "Raise to 120 mcg after ≥ 3 days"], sources: ["FDA"] }
  ],
  sources: [["FDA", "SYMLIN (pramlintide acetate) SymlinPen — AstraZeneca (NDA021332), label effective 2019-12-18", CU_DM("4aea30ff-eb0d-45c1-b114-3127966328ff")], NEML_SRC],
  dose: { tagline: "Mealtime amylin add-on to insulin — T1 15 → 60 mcg, T2 60 → 120 mcg before meals; halve mealtime insulin first.",
    boxedTitle: "Severe hypoglycemia",
    boxed: "SYMLIN use with insulin increases the risk of severe hypoglycemia, particularly in patients with type 1 diabetes. When severe hypoglycemia occurs, it is seen within 3 hours following a SYMLIN injection. Serious injuries may occur if severe hypoglycemia occurs while operating a motor vehicle, heavy machinery, or while engaging in other high-risk activities. Appropriate patient selection, careful patient instruction, and insulin dose reduction are critical elements for reducing this risk. [FDA].",
    adult: [{ ind: "Type 1", text: "15 mcg → max 60 mcg before meals.", calc: ["t1"] }, { ind: "Type 2", text: "60 → 120 mcg before meals.", calc: ["t2"] }],
    child: [{ ind: "—", text: "Not established." }] }
});


FDB_M("tetracosactide", {
  inn: "Tetracosactide (cosyntropin)", atc: "H01AA02", cls: "Synthetic ACTH (1-24) — diagnostic",
  linked: ["hydrocortisone"],
  forms: ["Powder for injection 0.25 mg vial (0.25 mg/mL when reconstituted with 1 mL saline) [FDA]."],
  moa: "Stimulates the adrenal cortex to release cortisol; a poor rise suggests adrenal insufficiency [FDA].",
  pk: ["Peak cortisol response within 30–60 min [FDA]."],
  ind: { adult: ["Screening test for adrenocortical insufficiency (short Synacthen test) [FDA]."], paed: ["Same, from birth [FDA]."] },
  adult: [["Short ACTH test", "0.25 mg IV or IM; cortisol at baseline and exactly 30 and 60 min [FDA]."], ["Interpretation", "Stimulated cortisol < 18 mcg/dL (about 500 nmol/L) at 30 or 60 min suggests adrenal insufficiency; cut-offs vary by assay [FDA]."], ["Before the test", "Stop glucocorticoids and spironolactone on the test day (longer for long-acting steroids); stop oestrogens 4–6 weeks before [FDA]."]],
  paed: { tiers: ["Birth to < 2 years: 0.125 mg IV or IM [FDA].", "2–17 years: 0.25 mg IV or IM [FDA]."], transition: "0.25 mg from 2 years.", calcNote: "Fixed test dose." },
  adj: { pregnancy: "Decades of use without signal [FDA].", other: "Oestrogens and any condition changing cortisol-binding globulin can mislead total cortisol [FDA]." },
  tox: { human: "Not expected with single diagnostic doses [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "Supportive [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Hypersensitivity to cosyntropin or excipients (anaphylaxis reported) [FDA]."],
  ae: { common: ["Bradycardia, tachycardia, hypertension, peripheral oedema, rash [FDA]."], serious: ["Anaphylaxis [FDA]"] },
  monitor: ["Observe for hypersensitivity; timed cortisol samples [FDA]."],
  local: notBT("Referral-hospital laboratory test [UNVERIFIED-KNOWLEDGE]."),
  calc: [
    { drug: "tetracosactide", indication_id: "test", label: "Short ACTH test — 0.25 mg IV/IM (≥ 2 years)", route: "IV/IM", population: pop(24, null, null, null),
      basis: "fixed", dose: { value: 0.25, unit: "mg", per: "dose" }, interval_h: null, divided_doses: 1, caps: { max_single: 0.25, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "vial", strength: 0.25, unit: "mg/mL" }], rounding: "Whole vial", flags: ["Cortisol at 0, 30 and 60 min", "< 18 mcg/dL suggests adrenal insufficiency"], sources: ["FDA"] },
    { drug: "tetracosactide", indication_id: "infant", label: "Infant (< 2 years) — 0.125 mg IV/IM", route: "IV/IM", population: pop(0, 24, null, null),
      basis: "fixed", dose: { value: 0.125, unit: "mg", per: "dose" }, interval_h: null, divided_doses: 1, caps: { max_single: 0.125, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "vial", strength: 0.25, unit: "mg/mL" }], rounding: "0.5 mL of reconstituted vial", flags: ["Cortisol at 0, 30 and 60 min"], sources: ["FDA"] }
  ],
  sources: [["FDA", "CORTROSYN (cosyntropin) for injection — Amphastar (NDA016750), label effective 2025-01-30", CU_DM("746856e9-3930-4f6a-b8e6-a03845d6dd0b")], NEML_SRC],
  dose: { tagline: "Short ACTH (Synacthen) test — 0.25 mg IV/IM (0.125 mg under 2 y), cortisol at 0/30/60 min.",
    adult: [{ ind: "Short ACTH test", text: "0.25 mg IV/IM.", calc: ["test"] }],
    child: [{ ind: "< 2 years", text: "0.125 mg.", calc: ["infant"] }, { ind: "2–17 years", text: "0.25 mg.", calc: ["test"] }] }
});

FDB_M("thyrotropin-alfa", {
  inn: "Thyrotropin alfa (recombinant TSH)", atc: "H01AB01", cls: "Recombinant human TSH — diagnostic/adjunct",
  linked: ["levothyroxine"],
  forms: ["Powder for injection 0.9 mg vial (IM only) [FDA]."],
  moa: "Stimulates thyroid tissue (and differentiated cancer) to take up iodine and release thyroglobulin, without stopping thyroxine [FDA].",
  pk: ["Half-life about 25 h; cleared by the kidney — slower in dialysis patients [FDA]."],
  ind: { adult: ["Adjunctive diagnostic tool for thyroglobulin testing ± radioiodine imaging after thyroidectomy for well-differentiated thyroid cancer [FDA].", "Adjunct for radioiodine remnant ablation after thyroidectomy [FDA]."], paed: ["Not established [FDA]."] },
  adult: [["Diagnostic or ablation", "0.9 mg IM into the buttock, then 0.9 mg IM 24 h later; never IV [FDA]."], ["Tumour near vital structures", "Consider glucocorticoid pretreatment [FDA]."]],
  paed: { tiers: ["Not established [FDA]."], transition: "Adults.", calcNote: "Two fixed doses." },
  adj: { renal: "Elimination much slower in dialysis-dependent kidney failure [FDA].", pregnancy: "With radioiodine: contraindicated in pregnancy and lactation [FDA]." },
  tox: { human: "2.7–3.6 mg IM: nausea, vomiting, weakness, dizziness, headache, hot flushes [FDA].", animal: LD, manage: "Supportive; no specific therapy [FDA]." },
  contra: ["Contraindications of radioiodine apply when combined [FDA]."],
  ae: { common: ["Nausea, headache [FDA]."], serious: ["Transient hyperthyroidism (consider admission if at risk) [FDA]", "Stroke (women); neurological events with CNS metastases; sudden painful enlargement of metastases [FDA]"] },
  monitor: ["Thyroglobulin 72 h after the final injection (diagnostic); no routine TSH measurement afterwards [FDA]."],
  local: notBT("Referral for thyroid cancer care [UNVERIFIED-KNOWLEDGE]."),
  calc: [
    { drug: "thyrotropin-alfa", indication_id: "adult", label: "0.9 mg IM, repeat once after 24 h", route: "IM", population: ADULT,
      basis: "fixed", dose: { value: 0.9, unit: "mg", per: "dose" }, interval_h: null, divided_doses: 1, caps: { max_single: 0.9, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "vial", strength: 0.9, unit: "mg/mL" }], rounding: "1 mL (whole vial)", flags: ["Give a second 0.9 mg dose 24 h later — two injections only", "Buttock, IM only — never IV"], sources: ["FDA"] }
  ],
  sources: [["FDA", "THYROGEN (thyrotropin alfa) for injection — Genzyme (BLA020898), label effective 2023-02-24", CU_DM("b52dfa36-f90b-4e19-9b5e-26db9d04df2b")], NEML_SRC],
  dose: { tagline: "Recombinant TSH for thyroid-cancer follow-up or ablation — 0.9 mg IM × 2, 24 h apart.",
    adult: [{ ind: "Diagnosis / ablation", text: "0.9 mg IM, then 0.9 mg 24 h later.", calc: ["adult"] }],
    child: [{ ind: "—", text: "Not established." }] }
});


FDB_M("terconazole", {
  inn: "Terconazole", atc: "G01AG02", cls: "Triazole antifungal (vaginal)",
  linked: ["clotrimazole", "miconazole", "fluconazole"],
  forms: ["Vaginal cream 0.8% (5 g applicator = 40 mg) [FDA].", "Also sold as 0.4% cream (7 days) and 80 mg vaginal suppositories (3 days) [UNVERIFIED-KNOWLEDGE]."],
  moa: "Inhibits fungal ergosterol synthesis [FDA].",
  pk: ["Little systemic absorption after vaginal use [UNVERIFIED-KNOWLEDGE]."],
  ind: { adult: ["Vulvovaginal candidiasis in adult women [FDA]."], paed: ["Not established [FDA]."] },
  adult: [["Vulvovaginal candidiasis", "One applicator (5 g = 40 mg) intravaginally at bedtime for 3 consecutive days [FDA]."]],
  paed: { tiers: ["Not established [FDA]."], transition: "Adults.", calcNote: "Fixed applicator dose." },
  adj: { pregnancy: "Data insufficient [FDA].", other: "Stop and do not retreat if skin irritation, fever, chills or flu-like symptoms occur [FDA]. Not for oral or eye use [FDA]." },
  tox: { human: "No overdose reported [FDA].", animal: LD, manage: "Supportive [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Hypersensitivity to terconazole or cream components [FDA]."],
  ae: { common: ["Headache, dysmenorrhoea, genital burning and itching, abdominal pain [FDA]."], serious: ["Flu-like reaction with fever and chills — stop [FDA]"] },
  monitor: ["Symptom resolution; recurrent infection needs review [UNVERIFIED-KNOWLEDGE]."],
  local: notBT("Clotrimazole pessaries are the NEML option [BT-NEML]."),
  calc: [
    { drug: "terconazole", indication_id: "adult", label: "Vaginal thrush — 40 mg (1 applicator 0.8%) at bedtime × 3 nights", route: "Vaginal", population: ADULT,
      basis: "fixed", dose: { value: 40, unit: "mg", per: "dose" }, interval_h: 24, caps: { max_single: 40, unit: "mg" }, weight_basis: "NEP",
      formulations: [], rounding: "One full applicator (5 g)", flags: ["3 consecutive nights"], sources: ["FDA"] }
  ],
  sources: [["FDA", "Terconazole vaginal cream 0.8% — Fougera (NDA021735), label effective 2026-01-28", CU_DM("f59448bd-f730-46d2-a785-c2d6205579ff")], NEML_SRC],
  dose: { tagline: "Vaginal thrush — one 0.8% applicator at bedtime for 3 nights.",
    adult: [{ ind: "Vulvovaginal candidiasis", text: "40 mg (5 g) at bedtime × 3 nights.", calc: ["adult"] }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("tioconazole", {
  inn: "Tioconazole", atc: "G01AF08", cls: "Imidazole antifungal (vaginal, OTC)",
  linked: ["clotrimazole", "miconazole", "fluconazole"],
  forms: ["Vaginal ointment 6.5% — single prefilled applicator, 300 mg [FDA]."],
  moa: "Imidazole: inhibits fungal ergosterol synthesis [UNVERIFIED-KNOWLEDGE].",
  pk: ["Minimal systemic absorption [UNVERIFIED-KNOWLEDGE]."],
  ind: { adult: ["Vaginal yeast infection (OTC, if previously diagnosed by a doctor) [FDA]."], paed: ["12 years and over [FDA]."] },
  adult: [["Vaginal yeast infection", "One applicator (300 mg) into the vagina once, at bedtime [FDA]."]],
  paed: { tiers: ["12 years and over: as adults; under 12: ask a doctor [FDA]."], transition: "Same from 12 years.", calcNote: "Single dose." },
  adj: { pregnancy: "Ask a health professional before use [FDA].", other: "No tampons, douches, spermicides or intercourse during treatment; may damage condoms and diaphragms [FDA]." },
  tox: { human: "Not expected with one application [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "Supportive [UNVERIFIED-KNOWLEDGE]." },
  contra: ["First-ever symptoms (not previously diagnosed) — see a doctor [FDA].", "Abdominal, back or shoulder pain, fever, chills, nausea, vomiting or foul discharge — see a doctor [FDA]."],
  ae: { common: ["Mild increase in vaginal burning, itching or irritation [FDA]."], serious: ["Rash or hives — stop [FDA]"] },
  monitor: ["See a doctor if no better in 3 days or symptoms last over 7 days; frequent recurrences (monthly or 3 in 6 months) need assessment for diabetes, HIV or pregnancy [FDA]."],
  local: notBT("Clotrimazole pessaries are the NEML option [BT-NEML]."),
  calc: [
    { drug: "tioconazole", indication_id: "single", label: "Vaginal thrush — 300 mg single applicator (12 y +)", route: "Vaginal", population: pop(144, null, null, null),
      basis: "fixed", dose: { value: 300, unit: "mg", per: "dose" }, interval_h: null, divided_doses: 1, caps: { max_single: 300, unit: "mg" }, weight_basis: "NEP",
      formulations: [], rounding: "Whole applicator", flags: ["Once, at bedtime"], sources: ["FDA"] }
  ],
  sources: [["FDA", "Monistat 1 (tioconazole 6.5% ointment) — OTC (ANDA075915), label effective 2026-09-04", CU_DM("587e42b4-cbdc-4a03-afae-f9e5e6605937")], NEML_SRC],
  dose: { tagline: "One-dose vaginal thrush treatment — 300 mg applicator once at bedtime.",
    adult: [{ ind: "Vaginal yeast infection", text: "300 mg once at bedtime.", calc: ["single"] }],
    child: [{ ind: "≥ 12 years", text: "As adults.", calc: ["single"] }] }
});


})();
/* Brands (PharmEasy India, MedEx Bangladesh), 2026-12-09 */
(function(){ const B = {"tirzepatide":{"IN":[["Mounjaro","Eli Lilly And Company","Mounjaro Kwikpen 5Mg Pre Filled Pen Of 2.4Ml Solution For Injection"],["Yurpeak","Cipla Limited","Yurpeak Kwikpen 5Mg Pre Filled Pen Of 2.4Ml Solution For Injection"]],"BD":[["Zepatid","Popular Pharmaceuticals PLC","12.5 mg/0.5 ml"],["Duotir","Opsonin Pharma Ltd","2.5 mg/0.5 ml"],["Tirzepin","NIPRO JMI Pharma Ltd","2.5 mg/0.5 ml"]],"src":["https://pharmeasy.in/online-medicine-order/mounjaro-kwikpen-5mg-pre-filled-pen-of-3ml-solution-for-injection-4507588","https://pharmeasy.in/online-medicine-order/yurpeak-kwikpen-5mg-pre-filled-pen-of-2-4ml-solution-for-injection-4605687","https://medex.com.bd/brands/40010/zepatid-125-mg-sc-injection","https://medex.com.bd/brands/39270/duotir-75-mg-sc-injection","https://medex.com.bd/brands/40023/tirzepin-25-mg-sc-injection"]},"tetracosactide":{"IN":[["Syntropac","Sun Pharma","Syntropac Injection 1 Ml"]],"BD":[],"src":["https://pharmeasy.in/online-medicine-order/syntropac-injection-1-ml-3875861"]},"tioconazole":{"IN":[],"BD":[["Conasyd","Renata PLC","1%"],["Tycon","ACME Laboratories Ltd","1%"],["Tiozol","Incepta Pharmaceuticals Ltd","6.5%"]],"src":["https://medex.com.bd/brands/12450/conasyd-1-cream","https://medex.com.bd/brands/12451/tycon-1-cream","https://medex.com.bd/brands/24997/tiozol-65-ointment"]}};
  Object.entries(B).forEach(([id,b]) => { if (window.FDB && window.FDB[id] && !((window.FDB[id].brands||{}).IN||[]).length) window.FDB[id].brands = b; }); })();
