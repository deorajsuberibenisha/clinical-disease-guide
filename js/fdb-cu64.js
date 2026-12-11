/* Clinical Disease Guide — Drug monograph database, batch CU-64 (11 Dec 2026): prednicarbate, tiaprofenic acid, tryptophan, bretylium tosilate, diflucortolone.
   Sources: UK SmPC (electronic medicines compendium) and Health Canada product monographs — no current US labels for these products.
   Same rules as js/fdb-a2.js. Uses FDB_M from js/fdb-a2.js (must load after it). */
(function () { // CU-64 scope
const NEML_SRC = ["BT-NEML", "National Essential Medicines List 2025 — Ministry of Health, Bhutan", ""];
const notBT = (alt) => ({ neml: "Not on the Bhutan NEML 2025 [BT-NEML]." + (alt ? " " + alt : ""), strengths: "Not available through the Bhutan formulary.", stg: "Not in Bhutan STG 2024 [BT-STG]." });
const LD = "Animal LD50: Not established in primary source. [NEP]";
const ADULT = { min_age_months: 216, max_age_months: null, min_weight_kg: null, max_weight_kg: null };
const pop = (a, b, w1, w2) => ({ min_age_months: a, max_age_months: b, min_weight_kg: w1, max_weight_kg: w2 });
const UK = (t, id, rev) => ["UK-SmPC", t + " — SmPC, revised " + rev + " (electronic medicines compendium)", "https://www.medicines.org.uk/emc/product/" + id + "/smpc"];
const ISMP_SRC = ["ISMP", "ISMP list of high-alert medications in acute care settings — ISMP/ECRI", "https://home.ecri.org/blogs/guidance-insights-tools/high-alert-medications-in-acute-care-settings"];
const HC = (t, pdf, rev) => ["HC-PM", t + " — Product Monograph, " + rev + " (Health Canada Drug Product Database)", pdf];

FDB_M("prednicarbate", {
  inn: "Prednicarbate", atc: "D07AC18", cls: "Topical corticosteroid (non-halogenated)", risk: "Standard",
  linked: ["hydrocortisone", "betamethasone", "mometasone"],
  forms: ["Ointment 0.1% w/w (60 g) [HC-PM].", "Emollient cream 0.1% w/w (20 g, 60 g; contains wool alcohols/lanolin) [HC-PM]."],
  moa: "Topical corticosteroid: anti-inflammatory and antipruritic [HC-PM].",
  pk: ["Can be absorbed systemically, more with large areas, high doses, long use or occlusion [HC-PM]."],
  ind: { adult: ["Inflammatory and pruritic manifestations of acute and chronic corticosteroid-responsive dermatoses [HC-PM]."], paed: ["Emollient cream: safe and effective in infants and children ≥ 1 year (with caution); ointment not authorised in children [HC-PM]."] },
  adult: [["Dermatoses", "Apply a thin film to affected skin twice daily and rub in gently [HC-PM]."], ["Duration", "Limit to 2 weeks; stop when lesions heal; re-evaluate if no response within a few days to a week [HC-PM]."], ["Occlusion / large areas", "Not unless directed; avoid sudden stop after prolonged use [HC-PM]."]],
  paed: { tiers: ["≥ 1 year: emollient cream twice daily, with caution; not in the nappy area while nappies/plastic pants are worn [HC-PM].", "Children are at greater risk of HPA-axis suppression [HC-PM]."], transition: "Adult use from adolescence.", calcNote: "Topical — no calculator." },
  adj: { other: "Paraffin in the products can damage latex condoms [HC-PM]." },
  tox: { human: "Hypercorticism and adrenal suppression with heavy or prolonged use [HC-PM].", animal: LD, manage: "Withdraw gradually; consider systemic steroid cover during major stress; symptomatic care [HC-PM]." },
  contra: ["Hypersensitivity; emollient cream in wool/lanolin allergy [HC-PM].", "Bacterial or fungal skin infections, skin tuberculosis, syphilitic lesions, chickenpox, post-vaccination eruptions, viral skin disease [HC-PM].", "Not for ophthalmic use [HC-PM]."],
  ae: { common: ["Local irritation [UNVERIFIED-KNOWLEDGE]."], serious: ["HPA-axis suppression, Cushing's syndrome, hyperglycaemia (systemic absorption) [HC-PM]", "Growth retardation in children [HC-PM]"] },
  monitor: ["HPA axis (e.g. ACTH stimulation) if large areas or occlusion over long periods [HC-PM]."],
  local: notBT("Hydrocortisone and betamethasone creams are the NEML alternatives [UNVERIFIED-KNOWLEDGE]."),
  calc: [],
  sources: [HC("DERMATOP Ointment and Emollient Cream (prednicarbate 0.1%), Bausch Health", "https://pdf.hres.ca/dpd_pm/00065646.PDF", "revised 27 Apr 2022"), NEML_SRC],
  dose: { tagline: "Medium-potency topical steroid — thin film twice daily, max 2 weeks; cream usable from 1 year.",
    adult: [{ ind: "Steroid-responsive dermatoses", text: "Thin film twice daily; up to 2 weeks." }],
    child: [{ ind: "≥ 1 year (cream only)", text: "Thin film twice daily, with caution; not under nappies." }] }
});

FDB_M("tiaprofenic-acid", {
  inn: "Tiaprofenic acid", atc: "M01AE11", cls: "NSAID (propionic acid derivative)", risk: "Standard",
  linked: ["ibuprofen", "naproxen", "ketoprofen", "diclofenac", "celecoxib"],
  forms: ["Tablets 200 mg, 300 mg [HC-PM]."],
  moa: "Non-selective COX inhibitor [UNVERIFIED-KNOWLEDGE].",
  pk: ["Plasma half-life about 2 h after a single 200 mg dose [HC-PM]."],
  ind: { adult: ["Signs and symptoms of rheumatoid arthritis and osteoarthritis [HC-PM]."], paed: ["Contraindicated under 18 years [HC-PM]."] },
  adult: [["Rheumatoid arthritis", "600 mg daily in 3 divided doses; some do well on 300 mg twice daily; max 600 mg/day [HC-PM]."], ["Osteoarthritis", "600 mg daily in 2 or 3 divided doses; rarely 300 mg daily in divided doses; max 600 mg/day [HC-PM]."], ["Elderly, frail", "Reduce to the lowest dose that controls symptoms [HC-PM]."], ["With food", "Take with food [HC-PM]."]],
  paed: { tiers: ["Contraindicated (< 18 years) [HC-PM]."], transition: "Adults only.", calcNote: "Adult fixed dose." },
  adj: { renal: "Consider lower dose in mild–moderate impairment; contraindicated if CrCl < 30 mL/min or deteriorating renal disease [HC-PM].", hepatic: "Consider lower dose in mild–moderate impairment; contraindicated in severe impairment or active liver disease [HC-PM].", preg: "Caution in 1st–2nd trimester (from ~20 weeks: fetal renal dysfunction, oligohydramnios); contraindicated in the 3rd trimester and in breastfeeding [HC-PM]." },
  tox: { human: "No overdose reports [HC-PM].", animal: LD, manage: "No specific antidote; supportive [HC-PM]." },
  contra: ["Peri-operative CABG [HC-PM].", "Third trimester; breastfeeding [HC-PM].", "Severe uncontrolled heart failure [HC-PM].", "Aspirin/NSAID-induced asthma, urticaria or allergic reactions [HC-PM].", "Active peptic ulcer or GI bleeding; inflammatory bowel disease; cerebrovascular or other bleeding disorders [HC-PM].", "Severe liver impairment; CrCl < 30 mL/min; hyperkalaemia [HC-PM].", "Age < 18 years [HC-PM]."],
  ae: { common: ["GI effects — peptic ulcer with or without bleeding is the most severe [HC-PM]."], serious: ["Persistent urinary symptoms, haematuria or cystitis — stop the drug before urological work-up [HC-PM]", "MI, stroke, heart failure [HC-PM]", "GI ulceration, perforation, bleeding [HC-PM]"] },
  monitor: ["Renal function, potassium, blood pressure; GI symptoms [HC-PM].", "Urinary symptoms [HC-PM]."],
  local: notBT("Ibuprofen and diclofenac are the NEML NSAIDs [UNVERIFIED-KNOWLEDGE]."),
  calc: [
    { drug: "tiaprofenic-acid", indication_id: "adult", label: "RA / OA, adults — 200 mg three times daily (600 mg/day)", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 200, unit: "mg", per: "dose" }, interval_h: 8, divided_doses: 3, caps: { max_single: 300, max_daily: 600, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "tablet", strength: 200, unit: "mg", whole: true }], rounding: "Whole tablets",
      renal: [{ crcl_min: 0, crcl_max: 29.999, action: "avoid", note: "CrCl under 30: contraindicated" }],
      flags: ["Or 300 mg twice daily", "With food", "Max 600 mg/day"], sources: ["HC-PM"] }
  ],
  sources: [HC("TEVA-TIAPROFENIC ACID (tiaprofenic acid tablets 200/300 mg), Teva Canada", "https://pdf.hres.ca/dpd_pm/00067067.PDF", "revised 15 Aug 2022"), NEML_SRC],
  dose: { tagline: "NSAID for RA/OA — 600 mg/day in 2–3 doses with food (max 600 mg); stop if bladder symptoms or cystitis appear.",
    boxedTitle: "NSAIDs: cardiovascular, GI and pregnancy risks",
    boxed: "Risk of Cardiovascular (CV) Adverse Events: Ischemic Heart Disease, Cerebrovascular Disease, Congestive Heart Failure (NYHA II-IV): TEVA-TIAPROFENIC ACID is a non-steroidal anti-inflammatory drug (NSAID). Use of some NSAIDs is associated with an increased risk of serious cardiovascular adverse events (such as myocardial infarction, stroke or thrombotic events, which can be fatal). This risk may increase with duration of use. Patients with cardiovascular disease or risk factors for cardiovascular disease may be at greater risk. Caution should be exercised in prescribing TEVA-TIAPROFENIC ACID to any patient with ischemic heart disease (including but NOT limited to acute myocardial infarction, history of myocardial infarction and/or angina), cerebrovascular disease (including but NOT limited to stroke, cerebrovascular accident, transient ischemic attacks and/or amaurosis fugax) and/or congestive heart failure (NYHA II-IV). Use of NSAIDs, such as TEVA-TIAPROFENIC ACID can promote sodium retention in a dose-dependent manner, through a renal mechanism, which can result in increased blood pressure and/or exacerbation of congestive heart failure. Randomized clinical trials with TEVA-TIAPROFENIC ACID have not been designed to detect differences in cardiovascular events in a chronic setting. Therefore, caution should be exercised when prescribing TEVA-TIAPROFENIC ACID. Risk of Gastrointestinal (GI) Adverse Events: Use of NSAIDs, such as TEVA-TIAPROFENIC ACID, is associated with an increased incidence of gastrointestinal adverse events (such as peptic/duodenal ulceration, perforation, obstruction and gastrointestinal bleeding). Risk in Pregnancy: Caution should be exercised in prescribing TEVA-TIAPROFENIC ACID during the first and second trimesters of pregnancy. Use of NSAIDS at approximately 20 weeks of gestation or later may cause fetal renal dysfunction leading to oligohydramnios and neonatal renal impairment or failure. TEVA-TIAPROFENIC ACID is contraindicated for use during the third trimester because of risk of premature closure of the ductus arteriosus and uterine inertia (prolonged parturition). [HC-PM]",
    adult: [{ ind: "Rheumatoid arthritis / osteoarthritis", text: "600 mg/day in 2–3 doses (e.g. 200 mg TDS or 300 mg BD); max 600 mg/day.", calc: ["adult"] }],
    child: [{ ind: "—", text: "Contraindicated under 18 years." }] }
});

FDB_M("tryptophan", {
  inn: "Tryptophan (L-tryptophan)", atc: "N06AX02", cls: "Amino acid serotonin precursor — adjunct antidepressant", risk: "Standard",
  linked: ["lithium", "fluoxetine", "amitriptyline", "pyridoxine"],
  forms: ["Tablets 250 mg, 500 mg, 750 mg, 1 g; capsules 500 mg [HC-PM]."],
  moa: "Precursor of serotonin; may enhance the effect of antidepressants [HC-PM].",
  pk: ["Oral; metabolised by tryptophan pyrrolase (kynurenine pathway) [HC-PM]."],
  ind: { adult: ["Adjunct to antidepressant treatment of depressive disorders (bipolar affective disorders) [HC-PM]."], paed: ["No paediatric dose in the monograph [HC-PM]."] },
  adult: [["Affective disorders (adjunct)", "8–12 g/day is the most effective range; may start at 12 g/day in 3–4 equal doses; reduce to 8 g/day if 12 g is not tolerated; lower doses can work with other antidepressants [HC-PM]."], ["Sensitive bipolar patients", "Some tolerate only 1–2 g/day [HC-PM]."], ["With lithium", "Lithium side effects and levels may rise — often reduce lithium (especially > 900–1,200 mg/day) and check levels closely for ≥ 2 weeks [HC-PM]."], ["With food", "Give with meals or snacks to reduce nausea [HC-PM]."]],
  paed: { tiers: ["Not established [HC-PM]."], transition: "Adults.", calcNote: "Adult fixed daily range." },
  adj: { other: "Not recommended with MAOIs (including linezolid, methylene blue) or within 14 days; serotonin syndrome risk with serotonergic drugs [HC-PM]. Consider vitamin B6 when doses greatly exceed dietary intake [HC-PM]." },
  tox: { human: "Vomiting; possibly serotonin syndrome [HC-PM].", animal: LD, manage: "Symptomatic, with monitoring and support of vital functions [HC-PM]." },
  contra: ["Known sensitivity to L-tryptophan or any ingredient [HC-PM]."],
  ae: { common: ["< 5 g/day: dry mouth, drowsiness [HC-PM].", "9–12 g/day: nausea, anorexia, dizziness, headache [HC-PM]."], serious: ["Serotonin syndrome (with MAOIs or other serotonergic drugs) [HC-PM]", "Hypersensitivity: myalgia, oedema, rash, wheeze [HC-PM]", "Sexual disinhibition [HC-PM]"] },
  monitor: ["Lithium levels for ≥ 2 weeks after adding [HC-PM].", "Signs of serotonin toxicity at start and dose increases [HC-PM].", "Sedation with sedating antidepressants/neuroleptics [HC-PM]."],
  local: notBT(),
  calc: [
    { drug: "tryptophan", indication_id: "adult", label: "Depression adjunct, adults — 8–12 g/day in 4 doses", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 8, value_max: 12, unit: "g", per: "day" }, interval_h: 6, divided_doses: 4, caps: { max_single: 3, max_daily: 12, unit: "g" }, weight_basis: "NEP",
      formulations: [{ form: "tablet", strength: 1, unit: "g", whole: true }], rounding: "Whole 1 g tablets",
      flags: ["3–4 equal doses with food", "Some bipolar patients: only 1–2 g/day", "Reduce lithium; check levels"], sources: ["HC-PM"] }
  ],
  sources: [HC("TRYPTAN (L-tryptophan tablets/capsules), Bausch Health", "https://pdf.hres.ca/dpd_pm/00061741.PDF", "revised 9 Jun 2021"), NEML_SRC],
  dose: { tagline: "Adjunct for depression/bipolar disorder — 8–12 g/day in 3–4 doses with food; never with MAOIs; watch lithium levels.",
    adult: [{ ind: "Affective disorders (adjunct)", text: "8–12 g/day in 3–4 equal doses.", calc: ["adult"] }],
    child: [{ ind: "—", text: "No paediatric dose." }] }
});

FDB_M("bretylium-tosilate", {
  inn: "Bretylium tosilate", atc: "C01BD02", cls: "Class III antiarrhythmic; adrenergic neuron blocker", risk: "High-alert — IV antiarrhythmics are on the ISMP list of high-alert medications [ISMP]",
  linked: ["amiodarone", "lidocaine", "procainamide"],
  forms: ["Injection 50 mg/mL, 10 mL vial (500 mg) [HC-PM]."],
  moa: "Accumulates in adrenergic neurons; initial noradrenaline release, then blocks its release; antifibrillatory mechanism not established [HC-PM].",
  pk: ["Half-life 5–10 h (mean 7.8 h after 4 mg/kg IV) [HC-PM].", "Excreted unchanged by the kidneys: 70–80% in 24 h [HC-PM].", "Onset 20 min to 6 h after dosing [HC-PM]."],
  ind: { adult: ["Last resort in life-threatening ventricular arrhythmias (VT, VF) resistant to conventional antiarrhythmics — ICU only, with continuous ECG monitoring; short-term [HC-PM]."], paed: ["Safety and efficacy in children not established [HC-PM]."] },
  adult: [["VF (immediately life-threatening)", "5 mg/kg undiluted by rapid IV injection with CPR/defibrillation; if VF persists, 10 mg/kg repeated every 15–30 min to a total of not more than 30 mg/kg [HC-PM]."], ["Other ventricular arrhythmias, IV", "Dilute 500 mg to ≥ 50 mL (dextrose or saline); 5–10 mg/kg over > 8 min; second dose in 1–2 h if needed [HC-PM]."], ["IM", "5–10 mg/kg undiluted; repeat in 1–2 h, then every 6–8 h; ≤ 5 mL per site, rotate sites [HC-PM]."], ["Maintenance", "5–10 mg/kg over > 8 min every 6 h, or constant infusion 1–2 mg/min; reduce and stop within 3–5 days under ECG monitoring [HC-PM]."]],
  paed: { tiers: ["Not established [HC-PM]."], transition: "Adults.", calcNote: "Adult mg/kg calculators; infusion 1–2 mg/min in text." },
  adj: { renal: "Excreted by the kidney — reduce dose in renal impairment (no figures given) [HC-PM].", preg: "Safety not established; may be used in life-threatening situations if benefit outweighs risk [HC-PM].", other: "Elderly may need dose modification (renal clearance) [HC-PM]." },
  tox: { human: "Blurred vision, headache, nausea, hypotension, circulatory failure [HC-PM].", animal: LD, manage: "Symptomatic [HC-PM]." },
  contra: ["Prophylaxis of arrhythmias after recent uncomplicated myocardial infarction [HC-PM]."],
  ae: { common: ["Postural and supine hypotension (≈ 50% supine), usually within the first hour [HC-PM].", "Nausea and vomiting with rapid IV injection (~3%) [HC-PM]."], serious: ["Transient hypertension and initial increase in arrhythmias (noradrenaline release) [HC-PM]", "Aggravated digitalis toxicity; worse sinus bradycardia; AV block with quinidine, procainamide, propranolol [HC-PM]", "Severe hypotension with fixed cardiac output (aortic stenosis, pulmonary hypertension) [HC-PM]"] },
  monitor: ["Continuous ECG; blood pressure (keep supine) [HC-PM].", "If supine SBP < 75 mmHg: dilute dopamine or norepinephrine (pressor effect enhanced) [HC-PM]."],
  local: notBT("Amiodarone and lidocaine are the usual alternatives [UNVERIFIED-KNOWLEDGE]."),
  calc: [
    { drug: "bretylium-tosilate", indication_id: "vf", label: "VF, adults — 5 mg/kg rapid IV (first dose)", route: "IV", population: ADULT,
      basis: "mg_per_kg", dose: { value: 5, unit: "mg", per: "dose" }, interval_h: null, divided_doses: 1, caps: {}, weight_basis: "actual",
      formulations: [{ form: "injection", strength: 50, unit: "mg/mL" }], rounding: "Nearest 0.5 mL",
      flags: ["Undiluted, rapid IV with CPR", "Persistent VF: 10 mg/kg every 15–30 min", "Total not more than 30 mg/kg"], sources: ["HC-PM"] },
    { drug: "bretylium-tosilate", indication_id: "iv", label: "Other ventricular arrhythmias / maintenance — 5–10 mg/kg IV over > 8 min every 6 h", route: "IV", population: ADULT,
      basis: "mg_per_kg", dose: { value: 5, value_max: 10, unit: "mg", per: "dose" }, interval_h: 6, divided_doses: 4, caps: {}, weight_basis: "actual",
      formulations: [{ form: "injection", strength: 50, unit: "mg/mL" }], rounding: "Nearest 0.5 mL",
      renal_note: "Reduce dose in renal impairment (label gives no figures) [HC-PM].",
      flags: ["Dilute 500 mg to ≥ 50 mL", "Infuse over > 8 min", "Stop within 3–5 days"], sources: ["HC-PM"] }
  ],
  sources: [HC("BRETYLIUM TOSYLATE INJECTION USP 50 mg/mL, Sandoz Canada", "https://pdf.hres.ca/dpd_pm/00004078.PDF", "prepared 4 Jul 2007"), ISMP_SRC, NEML_SRC],
  dose: { tagline: "Last-resort antiarrhythmic for refractory VT/VF — VF 5 mg/kg rapid IV, then 10 mg/kg (total ≤ 30 mg/kg); expect hypotension.",
    adult: [{ ind: "Ventricular fibrillation", text: "5 mg/kg rapid IV; then 10 mg/kg every 15–30 min; total ≤ 30 mg/kg.", calc: ["vf"] }, { ind: "Other ventricular arrhythmias / maintenance", text: "5–10 mg/kg IV over > 8 min every 6 h, or 1–2 mg/min infusion; IM 5–10 mg/kg every 6–8 h.", calc: ["iv"] }],
    child: [{ ind: "—", text: "Not established in children." }] }
});

FDB_M("diflucortolone", {
  inn: "Diflucortolone (valerate)", atc: "D07AC06 D07XC04", cls: "Topical corticosteroid (fluorinated)", risk: "Standard",
  linked: ["prednicarbate", "betamethasone", "mometasone", "hydrocortisone"],
  forms: ["Oily cream 0.1% w/w; cream 0.1% w/w [HC-PM]."],
  moa: "Topical corticosteroid: anti-inflammatory, anti-allergic, antipruritic [HC-PM].",
  pk: ["Systemic absorption rises with large areas, skin folds, thin or broken skin, frequent or prolonged use, occlusion [HC-PM]."],
  ind: { adult: ["Corticosteroid-responsive acute and chronic skin diseases needing anti-inflammatory, anti-allergic and antipruritic action — maximum 4 weeks [HC-PM]."], paed: ["Contraindicated under 1 year; safety under 18 years not established [HC-PM]."] },
  adult: [["Dermatoses", "Thin layer rubbed in once or twice daily, max 4 weeks; once daily may suffice for mild–moderate eczema [HC-PM]."], ["Resistant lesions", "Twice daily to start, tapering to once daily, up to 4 weeks [HC-PM]."], ["Review", "Reassess treatment and diagnosis if worse or not better within 2–4 weeks [HC-PM]."], ["Occlusion", "Do not use under occlusion [HC-PM]."]],
  paed: { tiers: ["< 1 year: contraindicated [HC-PM].", "1–17 years: least amount, shortest time — not established [HC-PM]."], transition: "Adults.", calcNote: "Topical — no calculator." },
  adj: { preg: "Teratogenic after dermal use in animals; use only if benefit outweighs risk, minimum amount and time [HC-PM].", other: "Breastfeeding: do not apply to the breasts [HC-PM]." },
  tox: { human: "Hypercortisolism; HPA-axis suppression with excessive or prolonged use [HC-PM].", animal: LD, manage: "Withdraw gradually by reducing frequency [HC-PM]." },
  contra: ["Hypersensitivity, including to other corticosteroids [HC-PM].", "Skin disease in infants < 1 year [HC-PM].", "Viral, bacterial, fungal or parasitic skin infections; skin TB or syphilis; post-vaccination eruptions [HC-PM].", "Rosacea, perioral dermatitis, acne vulgaris; pruritus without inflammation; perianal and genital pruritus [HC-PM].", "Application to the eye [HC-PM]."],
  ae: { common: ["Local irritation or hypersensitivity [HC-PM]."], serious: ["Skin atrophy, striae (face, groin, axillae) [HC-PM]", "HPA-axis suppression, Cushing's syndrome, hyperglycaemia [HC-PM]", "Raised IOP, cataract near the eye; pustular psoriasis flare [HC-PM]"] },
  monitor: ["HPA axis if large areas are treated [HC-PM].", "Skin atrophy [HC-PM]."],
  local: notBT("Betamethasone and hydrocortisone creams are the NEML alternatives [UNVERIFIED-KNOWLEDGE]."),
  calc: [],
  sources: [HC("NERISONE Oily Cream (diflucortolone valerate 0.1%), GlaxoSmithKline", "https://pdf.hres.ca/dpd_pm/00037898.PDF", "revised 26 Jan 2017"), NEML_SRC],
  dose: { tagline: "Potent fluorinated topical steroid — thin layer once or twice daily, max 4 weeks; never under 1 year or under occlusion.",
    adult: [{ ind: "Steroid-responsive dermatoses", text: "Thin layer once or twice daily; max 4 weeks." }],
    child: [{ ind: "—", text: "Contraindicated < 1 year; not established in children." }] }
});

})();
/* Brands (PharmEasy India, MedEx Bangladesh), 2026-12-11 */
(function(){ const B = {"prednicarbate":{"IN":[["Dermatop","Sanofi","Dermatop Cream 5Gm"]],"BD":[],"src":["https://pharmeasy.in/online-medicine-order/dermatop-cream-5gm-43200"]}};
  Object.entries(B).forEach(([id,b]) => { if (window.FDB && window.FDB[id] && !((window.FDB[id].brands||{}).IN||[]).length) window.FDB[id].brands = b; }); })();
