/* Clinical Disease Guide — Drug monograph database, batch CU-32 (9 Dec 2026): tolbutamide, chlorpropamide, rosiglitazone, tinzaparin, metaraminol.
   Common drugs, priority list. Sources: FDA labels (DailyMed set IDs).
   Same rules as js/fdb-a2.js. Uses FDB_M from js/fdb-a2.js (must load after it). */
(function () { // CU-32 scope
const NEML_SRC = ["BT-NEML", "National Essential Medicines List 2025 — Ministry of Health, Bhutan", ""];
const ISMP_SRC = ["ISMP", "ISMP list of high-alert medications in acute care settings — ISMP/ECRI", "https://home.ecri.org/blogs/guidance-insights-tools/high-alert-medications-in-acute-care-settings"];
const CU_DM = id => "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=" + id;
const notBT = (alt) => ({ neml: "Not on the Bhutan NEML 2025 [BT-NEML]." + (alt ? " " + alt : ""), strengths: "Not available through the Bhutan formulary.", stg: "Not in Bhutan STG 2024 [BT-STG]." });
const LD = "Animal LD50: Not established in primary source. [NEP]";
const ADULT = { min_age_months: 216, max_age_months: null, min_weight_kg: null, max_weight_kg: null };
const SU = "High-alert medication (oral sulfonylurea hypoglycaemic) [ISMP]";
const CVM = "Oral hypoglycaemic drugs have been reported to be associated with increased cardiovascular mortality compared with diet alone or diet plus insulin (UGDP study) [FDA].";
const HYPO_MANAGE = "Mild: oral glucose and adjust dose/meals. Severe (coma, seizure): IV concentrated glucose, then 10% dextrose infusion; monitor for at least 24–48 h — hypoglycaemia may recur [FDA].";

FDB_M("tolbutamide", {
  inn: "Tolbutamide", atc: "A10BB03", cls: "First-generation sulfonylurea", risk: SU,
  linked: ["gliclazide", "glimepiride", "glipizide", "glibenclamide", "metformin"],
  forms: ["Tablets 500 mg [FDA]."],
  moa: "Stimulates insulin release from pancreatic beta cells [UNVERIFIED-KNOWLEDGE].",
  pk: ["Short-acting sulfonylurea; may be split through the day [FDA]."],
  ind: { adult: ["Type 2 diabetes, adjunct to diet [FDA]."], paed: ["Not established [FDA]."] },
  adult: [["Start", "1–2 g daily, once in the morning or divided [FDA]."], ["Maintenance", "0.25–3 g daily; above 2 g seldom needed [FDA]."], ["From chlorpropamide", "Watch closely for 2 weeks — overlap can cause hypoglycaemia [FDA]."], ["From insulin", "≤ 20 units/day: stop insulin; 20–40 units: cut insulin 30–50%; > 40 units: cut 20% on day 1, then gradually [FDA]."], ["Elderly, frail, kidney/liver impairment", "Conservative dosing [FDA]."]],
  paed: { tiers: ["Not established [FDA]."], transition: "Adults.", calcNote: "Fixed." },
  adj: { renal: "Conservative dosing [FDA].", hepatic: "Conservative dosing [FDA].", other: CVM },
  tox: { human: "Hypoglycaemia [FDA].", animal: LD, manage: HYPO_MANAGE },
  contra: ["Hypersensitivity [FDA].", "Diabetic ketoacidosis [FDA].", "Type 1 diabetes as sole therapy [FDA]."],
  ae: { common: ["Nausea, epigastric fullness, heartburn [UNVERIFIED-KNOWLEDGE]."], serious: ["Hypoglycaemia [FDA]", "Haemolytic anaemia in G6PD deficiency [UNVERIFIED-KNOWLEDGE]", "Increased cardiovascular mortality warning [FDA]"] },
  monitor: ["Blood glucose, HbA1c [FDA]."],
  local: notBT("Gliclazide/glibenclamide are NEML sulfonylureas."),
  calc: [
    { drug: "tolbutamide", indication_id: "adult", label: "Type 2 diabetes — start 1–2 g daily", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 1000, value_max: 2000, unit: "mg", per: "day" }, divided_doses: 2, interval_h: 12, caps: { max_daily: 3000, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "tablet", strength: 500, unit: "mg" }], rounding: "Whole 500 mg tablets", flags: ["Once daily or divided", "Maintenance 0.25–3 g/day", "Elderly: start low"], sources: ["FDA"] }
  ],
  sources: [["FDA", "Tolbutamide tablets USP 500 mg — Mylan (relabel), label 2013-03-29", CU_DM("ab67b484-d611-4f2f-b7fd-872d446c312a")], ISMP_SRC, NEML_SRC],
  dose: { tagline: "Short-acting first-generation sulfonylurea — 1–2 g daily to start, maintenance 0.25–3 g.",
    adult: [{ ind: "Type 2 diabetes", text: "1–2 g/day; max 3 g.", calc: ["adult"] }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("chlorpropamide", {
  inn: "Chlorpropamide", atc: "A10BB02", cls: "First-generation sulfonylurea (long-acting)", risk: SU,
  linked: ["gliclazide", "glimepiride", "glipizide", "glibenclamide", "metformin"],
  forms: ["Tablets 100 mg, 250 mg (Diabinese) [FDA]."],
  moa: "Stimulates insulin release [UNVERIFIED-KNOWLEDGE].",
  pk: ["Half-life about 36 h; 80–90% excreted in urine within 96 h [FDA].", "Long action — prolonged hypoglycaemia [UNVERIFIED-KNOWLEDGE]."],
  ind: { adult: ["Type 2 diabetes in adults, with diet and exercise [FDA]."], paed: ["Not established [UNVERIFIED-KNOWLEDGE]."] },
  adult: [["Start", "250 mg once daily with breakfast; no loading dose [FDA]."], ["Elderly, frail, kidney/liver impairment", "100–125 mg daily [FDA]."], ["Maintenance", "Usually 250 mg; some need ≤ 100 mg; severe cases 500 mg; avoid above 750 mg daily [FDA]."], ["From insulin > 40 units/day", "Cut insulin by 50% for the first few days [FDA]."]],
  paed: { tiers: ["Not established [UNVERIFIED-KNOWLEDGE]."], transition: "Adults.", calcNote: "Fixed." },
  adj: { renal: "Conservative dosing; mostly renally excreted [FDA].", hepatic: "Conservative dosing [FDA].", other: CVM + " Disulfiram-like reaction with alcohol and hyponatraemia (SIADH) are recognised [UNVERIFIED-KNOWLEDGE]." },
  tox: { human: "Hypoglycaemia, may be prolonged [FDA].", animal: LD, manage: HYPO_MANAGE },
  contra: ["Hypersensitivity [FDA].", "Type 1 diabetes; diabetic ketoacidosis [FDA]."],
  ae: { common: ["GI upset [UNVERIFIED-KNOWLEDGE]."], serious: ["Prolonged hypoglycaemia (elderly, kidney impairment) [UNVERIFIED-KNOWLEDGE]", "Hyponatraemia [UNVERIFIED-KNOWLEDGE]", "Increased cardiovascular mortality warning [FDA]"] },
  monitor: ["Blood glucose, HbA1c, sodium [UNVERIFIED-KNOWLEDGE]."],
  local: notBT("Prefer gliclazide (NEML); chlorpropamide is largely obsolete."),
  calc: [
    { drug: "chlorpropamide", indication_id: "adult", label: "Type 2 diabetes — 250 mg once daily (elderly 100–125 mg)", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 250, unit: "mg", per: "dose" }, interval_h: 24, caps: { max_daily: 750, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "tablet", strength: 250, unit: "mg", whole: true }], rounding: "1 tablet",
      renal: [{ crcl_min: 0, crcl_max: 59.999, action: "reduce_dose", set_value: 100, note: "Impaired kidney function: conservative start 100–125 mg" }],
      flags: ["With breakfast", "No loading dose", "Avoid > 750 mg/day"], sources: ["FDA"] }
  ],
  sources: [["FDA", "DIABINESE (chlorpropamide) tablets — Pfizer, label effective 2023-08-31", CU_DM("3847fea9-5a00-4fb4-93ad-44a434b6f21a")], ISMP_SRC, NEML_SRC],
  dose: { tagline: "Long-acting first-generation sulfonylurea — 250 mg daily (elderly 100–125 mg); avoid above 750 mg.",
    adult: [{ ind: "Type 2 diabetes", text: "250 mg daily; max 750 mg.", calc: ["adult"] }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("rosiglitazone", {
  inn: "Rosiglitazone", atc: "A10BG02", cls: "Thiazolidinedione (PPAR-gamma agonist)", risk: "Standard",
  linked: ["pioglitazone", "metformin", "glimepiride"],
  forms: ["Tablets 2 mg, 4 mg, 8 mg (Avandia) [FDA]."],
  moa: "Improves insulin sensitivity in muscle, fat and liver [UNVERIFIED-KNOWLEDGE].",
  pk: ["With or without food [FDA].", "Single oral doses up to 20 mg tolerated in volunteers [FDA]."],
  ind: { adult: ["Type 2 diabetes in adults, with diet and exercise [FDA]."], paed: ["Not established [UNVERIFIED-KNOWLEDGE]."] },
  adult: [["Start", "4 mg daily, once or in two doses [FDA]."], ["After 8–12 weeks", "May increase to 8 mg daily; do not exceed 8 mg [FDA]."], ["Liver", "Do not start with active liver disease or raised transaminases [FDA]."]],
  paed: { tiers: ["Not established [UNVERIFIED-KNOWLEDGE]."], transition: "Adults.", calcNote: "Fixed." },
  adj: { hepatic: "Do not start with active liver disease or raised ALT [FDA].", other: "Not with insulin (more heart failure/oedema) [UNVERIFIED-KNOWLEDGE]. Fluid retention — watch weight and oedema after each dose rise [FDA]." },
  tox: { human: "Limited data; 20 mg single dose tolerated [FDA].", animal: LD, manage: "Supportive [FDA]." },
  contra: ["Starting in NYHA class III or IV heart failure [FDA]."],
  ae: { common: ["Weight gain, oedema, upper respiratory infection, headache [UNVERIFIED-KNOWLEDGE]."], serious: ["Heart failure (boxed) [FDA]", "Myocardial ischaemia signal (boxed) [FDA]", "Fractures in women, macular oedema [UNVERIFIED-KNOWLEDGE]"] },
  monitor: ["Weight, oedema, heart-failure symptoms; liver enzymes [FDA]."],
  local: notBT("Pioglitazone if a glitazone is needed."),
  calc: [
    { drug: "rosiglitazone", indication_id: "adult", label: "Type 2 diabetes — 4 mg daily (max 8 mg)", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 4, unit: "mg", per: "day" }, divided_doses: 1, interval_h: 24, caps: { max_daily: 8, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "tablet", strength: 4, unit: "mg", whole: true }], rounding: "1 tablet", flags: ["Once daily or 2 mg twice daily", "8 mg after 8–12 weeks if needed", "Never start in NYHA III–IV"], sources: ["FDA"] }
  ],
  sources: [["FDA", "AVANDIA (rosiglitazone maleate) tablets — GSK, label effective 2018-04-10", CU_DM("28c31e58-0b27-43e2-bae0-9bbb21420e9f")], NEML_SRC],
  dose: { tagline: "Thiazolidinedione — 4 mg daily, max 8 mg; can cause or worsen heart failure.",
    boxedTitle: "Congestive heart failure and myocardial ischaemia",
    boxed: "Thiazolidinediones, including rosiglitazone, cause or exacerbate congestive heart failure in some patients. After initiation of AVANDIA, and after dose increases, observe patients carefully for signs and symptoms of heart failure (including excessive, rapid weight gain, dyspnea, and/or edema). If these signs and symptoms develop, the heart failure should be managed according to current standards of care. Furthermore, discontinuation or dose reduction of AVANDIA must be considered. AVANDIA is not recommended in patients with symptomatic heart failure. Initiation of AVANDIA in patients with established NYHA Class III or IV heart failure is contraindicated. A meta-analysis of 42 clinical studies (mean duration 6 months; 14,237 total patients), most of which compared AVANDIA to placebo, showed AVANDIA to be associated with an increased risk of myocardial ischemic events such as angina or myocardial infarction. Three other studies (mean duration 41 months; 14,067 total patients), comparing AVANDIA to some other approved oral antidiabetic agents or placebo, have not confirmed or excluded this risk. In their entirety, the available data on the risk of myocardial ischemia are inconclusive. [FDA].",
    adult: [{ ind: "Type 2 diabetes", text: "4 mg/day; max 8 mg.", calc: ["adult"] }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("tinzaparin", {
  inn: "Tinzaparin", atc: "B01AB10", cls: "Low-molecular-weight heparin", risk: "High-alert medication (anticoagulant) [ISMP]",
  linked: ["enoxaparin", "dalteparin", "heparin", "warfarin"],
  forms: ["Injection 20,000 anti-Xa IU/mL, 2 mL multi-dose vial (Innohep; contains benzyl alcohol and sulfite) [FDA]."],
  moa: "Enhances antithrombin inhibition of factor Xa (and IIa) [UNVERIFIED-KNOWLEDGE].",
  pk: ["Half-life about 3–4 h after SC dose [FDA].", "Routine clotting tests are not useful for monitoring [FDA]."],
  ind: { adult: ["Acute symptomatic DVT with or without PE, together with warfarin [FDA]."], paed: ["Not established [FDA]."] },
  adult: [["DVT ± PE", "175 anti-Xa IU/kg SC once daily for at least 6 days and until INR ≥ 2.0 on two consecutive days [FDA]."], ["Warfarin", "Start within 1–3 days; draw INR just before the next tinzaparin dose [FDA]."], ["Pregnancy", "No dose change needed [FDA]."]],
  paed: { tiers: ["Not established [FDA]."], transition: "Adults.", calcNote: "175 IU/kg." },
  adj: { renal: "May increase mortality versus UFH in elderly patients with renal insufficiency [FDA].", other: "Screen for bleeding disorders first [FDA]." },
  tox: { human: "Bleeding — nosebleeds, haematuria, tarry stools, bruising [FDA].", animal: LD, manage: "Protamine sulfate partially reverses [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Active major bleeding [FDA].", "Heparin-induced thrombocytopenia (current or past) [FDA].", "Hypersensitivity to tinzaparin, heparin, sulfites, benzyl alcohol or pork products [FDA]."],
  ae: { common: ["Injection-site haematoma, raised ALT [UNVERIFIED-KNOWLEDGE]."], serious: ["Bleeding [FDA]", "Spinal/epidural haematoma (boxed) [FDA]", "Thrombocytopenia [UNVERIFIED-KNOWLEDGE]"] },
  monitor: ["Platelets, haemoglobin, bleeding; INR when on warfarin [FDA]."],
  local: notBT("Enoxaparin/heparin per NEML."),
  calc: [
    { drug: "tinzaparin", indication_id: "adult", label: "DVT/PE — 175 anti-Xa IU/kg SC once daily", route: "SC", population: ADULT,
      basis: "mg_per_kg", dose: { value: 175, unit: "units", per: "dose" }, interval_h: 24, caps: {}, weight_basis: "actual",
      formulations: [{ form: "vial", strength: 20000, unit: "units/mL" }], rounding: "Calibrated syringe, 0.05 mL",
      flags: ["≥ 6 days and until INR ≥ 2 twice", "Elderly with kidney impairment: higher mortality vs UFH"], sources: ["FDA"] }
  ],
  sources: [["FDA", "INNOHEP (tinzaparin sodium) injection — LEO Pharma, label 2017-07-24", CU_DM("1513b960-d9d1-11de-8a1e-0002a5d5c51b")], ISMP_SRC, NEML_SRC],
  dose: { tagline: "Once-daily LMWH for DVT/PE — 175 IU/kg SC, overlapping warfarin until INR ≥ 2.",
    boxedTitle: "Spinal/epidural haematomas",
    boxed: "Epidural or spinal hematomas may occur in patients who are anticoagulated with low molecular weight heparins (LMWH) or heparinoids and are receiving neuraxial anesthesia or undergoing spinal puncture. These hematomas may result in long-term or permanent paralysis. Consider these risks when scheduling patients for spinal procedures. Factors that can increase the risk of developing epidural or spinal hematomas in these patients include: use of indwelling epidural catheters; concomitant use of other drugs that affect hemostasis, such as non-steroidal anti-inflammatory drugs (NSAIDs), platelet inhibitors, other anticoagulants; a history of traumatic or repeated epidural or spinal punctures; a history of spinal deformity or spinal surgery. Monitor patients frequently for signs and symptoms of neurological impairment. If neurological compromise is noted, urgent treatment is necessary. [FDA].",
    adult: [{ ind: "DVT/PE", text: "175 IU/kg SC daily.", calc: ["adult"] }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("metaraminol", {
  inn: "Metaraminol", atc: "C01CA09", cls: "Sympathomimetic vasopressor (alpha > beta)", risk: "High-alert medication (adrenergic agonist, IV) [ISMP]",
  linked: ["phenylephrine", "ephedrine", "norepinephrine"],
  forms: ["Injection 10 mg/mL (1%), 10 mL multi-dose vial (contains sodium metabisulfite) [FDA]."],
  moa: "Direct alpha-agonist and indirect noradrenaline release, raising BP [UNVERIFIED-KNOWLEDGE].",
  pk: ["Allow at least 10 min before increasing the dose — peak effect is delayed [FDA]."],
  ind: { adult: ["Prevention and treatment of acute hypotension with spinal anaesthesia [FDA].", "Adjunct for hypotension from haemorrhage, drug reactions, surgical complications, shock from brain injury or tumour [FDA]."], paed: ["Not established [FDA]."] },
  adult: [["Prevention (IM/SC)", "2–10 mg [FDA]."], ["Severe shock (direct IV)", "0.5–5 mg, then infusion [FDA]."], ["Infusion", "15–100 mg in 500 mL saline or 5% dextrose, titrated to BP [FDA]."], ["Stopping", "Observe — restart promptly if BP falls too fast [FDA]."]],
  paed: { tiers: ["Not established [FDA]."], transition: "Adults.", calcNote: "Fixed." },
  adj: { other: "Correct volume and acidosis — response poor in acidosis [FDA]. MAOIs/tricyclics potentiate pressor effect [FDA]. Avoid with cyclopropane/halothane [FDA]." },
  tox: { human: "Severe hypertension, headache, chest tightness, pulmonary oedema, arrhythmias, cerebral haemorrhage, MI, cardiac arrest, convulsions [FDA].", animal: LD, manage: "Alpha-blocker such as phentolamine for severe hypertension [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Cyclopropane or halothane anaesthesia (unless essential) [FDA].", "Hypersensitivity, including to sulfites [FDA]."],
  ae: { common: ["Hypertension, reflex bradycardia, headache [UNVERIFIED-KNOWLEDGE]."], serious: ["Arrhythmias [FDA]", "Acute pulmonary oedema with rapid BP rise [FDA]", "Sulfite allergy, asthma attacks [FDA]", "Tissue necrosis with extravasation [UNVERIFIED-KNOWLEDGE]"] },
  monitor: ["Frequent BP and ECG [UNVERIFIED-KNOWLEDGE]."],
  local: notBT("Phenylephrine/ephedrine for spinal hypotension."),
  calc: [
    { drug: "metaraminol", indication_id: "ivbolus", label: "Severe shock — 0.5–5 mg direct IV", route: "IV", population: ADULT,
      basis: "fixed", dose: { value: 0.5, value_max: 5, unit: "mg", per: "dose" }, interval_h: null, caps: { max_single: 5, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "vial", strength: 10, unit: "mg/mL" }], rounding: "0.05–0.5 mL", flags: ["Then infusion 15–100 mg in 500 mL", "Wait ≥ 10 min before increasing"], sources: ["FDA"] },
    { drug: "metaraminol", indication_id: "im", label: "Spinal hypotension prevention — 2–10 mg IM/SC", route: "IM", population: ADULT,
      basis: "fixed", dose: { value: 2, value_max: 10, unit: "mg", per: "dose" }, interval_h: null, caps: { max_single: 10, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "vial", strength: 10, unit: "mg/mL" }], rounding: "0.2–1 mL", flags: ["Wait ≥ 10 min before repeating"], sources: ["FDA"] }
  ],
  sources: [["FDA", "Metaraminol bitartrate injection USP 1% — label effective 2024-07-30", CU_DM("696bf471-98df-4db4-9465-c2189c9d3e65")], ISMP_SRC, NEML_SRC],
  dose: { tagline: "Vasopressor for spinal-anaesthesia hypotension and shock — 2–10 mg IM/SC, 0.5–5 mg IV bolus, or infusion.",
    adult: [{ ind: "Severe shock", text: "0.5–5 mg IV, then infusion.", calc: ["ivbolus"] }, { ind: "Prevention", text: "2–10 mg IM/SC.", calc: ["im"] }],
    child: [{ ind: "—", text: "Not established." }] }
});

})();
/* Brands (PharmEasy India, MedEx Bangladesh), 2026-12-09 */
(function(){ const B = {"tolbutamide":{"IN":[["Rastinon","Sanofi","Rastinone 500Mg Strip Of 10 Tablets"]],"BD":[],"src":["https://pharmeasy.in/online-medicine-order/rastinone-500mg-tab-24098"]},"tinzaparin":{"IN":[["Innohep","Ranbaxy Laboratories (sun Pharma)","Innohep 3500Iu Injection 0.35Ml"]],"BD":[],"src":["https://pharmeasy.in/online-medicine-order/innohep-3500iu-inj-0-35ml-51061"]}};
  Object.entries(B).forEach(([id,b]) => { if (window.FDB && window.FDB[id] && !((window.FDB[id].brands||{}).IN||[]).length) window.FDB[id].brands = b; }); })();
