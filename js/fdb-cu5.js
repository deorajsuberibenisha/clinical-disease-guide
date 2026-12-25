/* Clinical Disease Guide — Drug monograph database, batch CU-5 (9 Dec 2026): CNS, endocrine and steroid drugs in wide use.
   Sources: FDA labels (DailyMed set IDs below). Boxed text "@LABEL" filled by _work/tools/fdb-boxed-fill.js.
   Same rules as js/fdb-a2.js. Uses FDB_M from js/fdb-a2.js (must load after it). */
(function () { // CU-5 scope
const NEML_SRC = ["BT-NEML", "National Essential Medicines List 2025 — Ministry of Health, Bhutan", ""];
const ISMP_SRC = ["ISMP", "ISMP list of high-alert medications in acute care settings — ISMP/ECRI", "https://home.ecri.org/blogs/guidance-insights-tools/high-alert-medications-in-acute-care-settings"];
const CU_DM = id => "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=" + id;
const notBT = (alt) => ({ neml: "Not on the Bhutan NEML 2025 [BT-NEML]." + (alt ? " " + alt : ""), strengths: "Not available through the Bhutan formulary.", stg: "Not in Bhutan STG 2024 [BT-STG]." });
const LD = "Animal LD50: Not established in primary source. [NEP]";
const ADULT = { min_age_months: 216, max_age_months: null, min_weight_kg: null, max_weight_kg: null };
const pop = (a, b, w1, w2) => ({ min_age_months: a, max_age_months: b, min_weight_kg: w1, max_weight_kg: w2 });

FDB_M("trazodone", {
  inn: "Trazodone", atc: "N06AX05", cls: "Antidepressant (serotonin antagonist and reuptake inhibitor)",
  linked: ["mirtazapine", "sertraline"],
  forms: ["Tablets 50, 100, 150, 300 mg (scored) [FDA]."],
  moa: "Inhibits serotonin reuptake and blocks 5-HT2A receptors [FDA].",
  pk: ["CYP3A4 substrate — strong inhibitors raise levels; take after food [FDA]."],
  ind: { adult: ["Major depressive disorder [FDA].", "Low-dose use for insomnia is off-label [UNVERIFIED-KNOWLEDGE]."], paed: ["Not approved in children [FDA]."] },
  adult: [["Depression", "150 mg/day in divided doses after food; increase by 50 mg/day every 3–4 days; outpatients max 400 mg/day, inpatients max 600 mg/day [FDA]."], ["Stopping", "Reduce gradually [FDA]."]],
  paed: { tiers: ["Not approved [FDA].", "Sleep problems with a psychiatric condition (limited data, specialist): 18 months to under 3 years start 1–2 mg/kg at bedtime (max 25 mg), up to 100 mg/day; 3–5 years start 1–2 mg/kg (max 50 mg), up to 150 mg/day; over 5 years 25–50 mg, up to 200 mg/day; increase by 12.5–25 mg every 2 weeks (Harriet Lane)"], transition: "Adults.", calcNote: "Starting dose." },
  adj: { hepatic: "Not specified in label [NEP].", other: "QT prolongation — avoid with other QT-prolonging drugs or known long QT [FDA]. Priapism — seek care if an erection lasts over 4 hours [FDA]. Serotonin syndrome with other serotonergic drugs [FDA]." },
  tox: { human: "Drowsiness, vomiting; priapism, respiratory arrest, seizures and ECG changes reported; fatal with other CNS depressants [FDA].", animal: LD, manage: "Supportive; ECG monitoring; no antidote [FDA]." },
  contra: ["MAOIs now or within 14 days, including linezolid or IV methylene blue [FDA]."],
  ae: { common: ["Drowsiness, dizziness, dry mouth, headache, blurred vision, nausea, oedema [FDA]."], serious: ["Suicidal thoughts in young people [FDA]", "Serotonin syndrome; QT prolongation and arrhythmia; priapism; orthostatic hypotension; hyponatraemia; angle-closure glaucoma; bleeding with antiplatelets [FDA]"] },
  monitor: ["Mood and suicidal thoughts early in treatment; ECG if cardiac risk [FDA]."],
  local: notBT(),
  calc: [
    { drug: "trazodone", indication_id: "mdd", label: "Depression — adult starting dose", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 150, unit: "mg", per: "day" }, interval_h: 8, divided_doses: 3, caps: { max_daily: 400, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "tab", strength: 50, unit: "mg/tab" }], rounding: "Whole or half tablets", flags: ["After food", "Increase by 50 mg/day every 3–4 days; outpatient max 400 mg/day"], sources: ["FDA"] }
  ],
  sources: [["Harriet Lane", "The Harriet Lane Handbook, 23rd ed. (Johns Hopkins Hospital; Elsevier 2023) — Chapter 30 Formulary and Chapter 31 Drugs in Kidney Failure; children's doses checked Dec 2026", ""], ["FDA", "Trazodone hydrochloride tablets — label effective 2026-07-14 (repackager listing)", CU_DM("007f38e0-653b-43e4-a1c1-b59997b2762a")], NEML_SRC],
  dose: { tagline: "Sedating antidepressant; watch for priapism, QT and serotonin syndrome.", boxedTitle: "Suicidal thoughts and behaviors", boxed: "Antidepressants increased the risk of suicidal thoughts and behaviors in pediatric and young adult patients in short-term studies. Closely monitor all antidepressant-treated patients for clinical worsening, and for emergence of suicidal thoughts and behaviors. Trazodone is not approved for use in pediatric patients [FDA].",
    adult: [{ ind: "Depression", text: "150 mg/day divided, up to 400 mg/day.", calc: ["mdd"] }], child: [{ ind: "—", text: "Not approved." }, { ind: "Insomnia (specialist, limited data)", text: "Start 1–2 mg/kg at bedtime (over 5 years 25–50 mg); max 100–200 mg/day by age (Harriet Lane)." }] }
});

FDB_M("topiramate", {
  inn: "Topiramate", atc: "N03AX11", cls: "Antiepileptic (sulfamate-substituted monosaccharide)",
  linked: ["levetiracetam", "valproate", "propranolol"],
  forms: ["Tablets 25, 50, 100, 200 mg; sprinkle capsules 15, 25 mg [FDA]."],
  moa: "Blocks sodium channels, enhances GABA-A activity, antagonises AMPA/kainate receptors, weak carbonic anhydrase inhibitor [FDA].",
  pk: ["Mostly excreted unchanged by the kidneys; removed by haemodialysis [FDA]."],
  ind: { adult: ["Epilepsy: monotherapy or adjunct for focal or primary generalised tonic-clonic seizures; Lennox-Gastaut syndrome [FDA].", "Migraine prevention from 12 years [FDA]."], paed: ["Monotherapy from 2 years; adjunct from 2 years [FDA]."] },
  adult: [["Epilepsy monotherapy (≥ 10 y)", "25 mg twice daily in week 1, rising weekly (50, 75, 100, 150, 200 mg twice daily) to 200 mg twice daily (400 mg/day) [FDA]."], ["Epilepsy adjunct (≥ 17 y)", "Start 25–50 mg/day; increase 25–50 mg/day each week to 200–400 mg/day in two doses [FDA]."], ["Migraine prevention (≥ 12 y)", "25 mg at night in week 1, then 25 mg twice daily, 25/50 mg, then 50 mg twice daily (100 mg/day) [FDA]."]],
  paed: { tiers: ["2–9 years monotherapy: 25 mg nightly in week 1, then up by 25–50 mg/day weekly over 5–7 weeks to a weight-based maintenance dose in two doses [FDA].", "Maintenance (mg/day): ≤ 11 kg 150–250; 12–22 kg 200–300; 23–31 kg 200–350; 32–38 kg 250–350; > 38 kg 250–400 [FDA]."], transition: "From 10 years: adult monotherapy schedule.", calcNote: "Maintenance targets; titrate up over weeks." },
  adj: { renal: "CrCl under 70 mL/min/1.73 m²: half the usual dose; haemodialysis may need a supplemental dose [FDA].", hepatic: "Clearance may fall — use with caution [FDA].", pregnancy: "Cleft lip/palate risk in the first trimester; reduces effectiveness of oestrogen contraceptives [FDA].", other: "Taper on stopping — abrupt withdrawal can cause seizures [FDA]." },
  tox: { human: "Convulsions, drowsiness, speech and visual disturbance, metabolic acidosis, hypotension, agitation; deaths reported with mixed overdoses [FDA].", animal: LD, manage: "Supportive; haemodialysis removes it [FDA]." },
  contra: ["Hypersensitivity, including anaphylaxis or angioedema [FDA]."],
  ae: { common: ["Paraesthesia, weight loss, fatigue, dizziness, drowsiness, slowed thinking, word-finding problems, taste change [FDA]."], serious: ["Acute myopia with secondary angle-closure glaucoma [FDA]", "Reduced sweating and hyperthermia (children) [FDA]", "Metabolic acidosis, kidney stones, hyperammonaemia (with valproate) [FDA]", "Suicidal thoughts; serious skin reactions [FDA]"] },
  monitor: ["Bicarbonate at baseline and during treatment; eye symptoms; hydration [FDA]."],
  local: notBT(),
  calc: [
    { drug: "topiramate", indication_id: "mono", label: "Epilepsy monotherapy — target, 10 years and older", route: "PO", population: pop(120, null, null, null),
      basis: "fixed", dose: { value: 200, unit: "mg", per: "dose" }, interval_h: 12, caps: { max_single: 200, max_daily: 400, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "tab", strength: 100, unit: "mg/tab", whole: true }, { form: "tab", strength: 200, unit: "mg/tab", whole: true }, { form: "tab", strength: 25, unit: "mg/tab", whole: true }], rounding: "Whole tablets",
      renal: [{ crcl_min: 0, crcl_max: 69.999, action: "reduce_dose", set_value: 100, interval_h: 12, note: "CrCl under 70: half the usual dose" }],
      flags: ["Target after 6-week titration from 25 mg twice daily", "Taper on stopping"], sources: ["FDA"] },
    { drug: "topiramate", indication_id: "migraine", label: "Migraine prevention — target, 12 years and older", route: "PO", population: pop(144, null, null, null),
      basis: "fixed", dose: { value: 50, unit: "mg", per: "dose" }, interval_h: 12, caps: { max_single: 50, max_daily: 100, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "tab", strength: 25, unit: "mg/tab", whole: true }, { form: "tab", strength: 50, unit: "mg/tab", whole: true }], rounding: "Whole tablets",
      renal: [{ crcl_min: 0, crcl_max: 69.999, action: "reduce_dose", set_value: 25, interval_h: 12, note: "CrCl under 70: half the usual dose" }],
      flags: ["Week 1: 25 mg at night; reach 50 mg twice daily by week 4"], sources: ["FDA"] },
    { drug: "topiramate", indication_id: "child", label: "Epilepsy monotherapy, 2–9 years — maintenance by weight", route: "PO", population: pop(24, 120, null, null),
      basis: "band", bands: [{ min_weight_kg: 0, max_weight_kg: 12, text: "150–250 mg/day in two doses", daily: 250 }, { min_weight_kg: 12, max_weight_kg: 23, text: "200–300 mg/day in two doses", daily: 300 }, { min_weight_kg: 23, max_weight_kg: 32, text: "200–350 mg/day in two doses", daily: 350 }, { min_weight_kg: 32, max_weight_kg: 38.001, text: "250–350 mg/day in two doses", daily: 350 }, { min_weight_kg: 38.001, max_weight_kg: null, text: "250–400 mg/day in two doses", daily: 400 }],
      weight_basis: "Actual body weight", rounding: "Sprinkle capsules or tablets", flags: ["Start 25 mg nightly; increase by 25–50 mg/day each week over 5–7 weeks", "Label table: up to 11, 12–22, 23–31, 32–38, over 38 kg"], sources: ["FDA"] }
  ],
  sources: [["Harriet Lane", "The Harriet Lane Handbook, 23rd ed. (Johns Hopkins Hospital; Elsevier 2023) — Chapter 30 Formulary and Chapter 31 Drugs in Kidney Failure; children's doses checked Dec 2026", ""], ["FDA", "Topiramate tablets — label effective 2026-06-08 (repackager listing)", CU_DM("021005ab-6a00-40d8-9aee-20c91613b4d5")], NEML_SRC],
  dose: { tagline: "Slow-titration antiepileptic and migraine preventer; halve if CrCl < 70.", adult: [{ ind: "Epilepsy", text: "Titrate from 25 mg twice daily to 200 mg twice daily.", calc: ["mono"] }, { ind: "Migraine prevention", text: "Titrate to 50 mg twice daily.", calc: ["migraine"] }], child: [{ ind: "Epilepsy 2–9 y", text: "Weight-based maintenance 150–400 mg/day.", calc: ["child"] }] }
});

FDB_M("sumatriptan", {
  inn: "Sumatriptan", atc: "N02CC01", cls: "Triptan (5-HT1B/1D agonist)",
  linked: ["paracetamol", "ibuprofen"],
  forms: ["Tablets 25, 50, 100 mg [FDA]; injection, nasal spray [UNVERIFIED-KNOWLEDGE]."],
  moa: "5-HT1B/1D agonist — constricts cranial vessels and blocks trigeminal neuropeptide release [FDA].",
  pk: ["Low oral bioavailability; MAO-A metabolism [FDA]."],
  ind: { adult: ["Acute treatment of migraine with or without aura — not for prevention or cluster headache (tablets) [FDA]."], paed: ["Tablets not established under 18 [FDA]."] },
  adult: [["Migraine attack", "25, 50 or 100 mg once; a second dose after at least 2 hours if partial response; max 200 mg in 24 hours [FDA]."], ["Mild–moderate liver impairment", "Max single dose 50 mg [FDA]."]],
  paed: { tiers: ["Not established [FDA]."], transition: "Adults.", calcNote: "Single attack dose." },
  adj: { hepatic: "Mild–moderate: max 50 mg per dose; severe: contraindicated [FDA].", other: "Medication-overuse headache with use on 10 or more days a month [FDA]." },
  tox: { human: "Overdose up to 400 mg oral without significant effects in trials [FDA].", animal: LD, manage: "Monitor at least 10 hours; supportive [FDA]." },
  contra: ["Ischaemic heart disease or coronary vasospasm; WPW or accessory-pathway arrhythmias; stroke or TIA; hemiplegic or basilar migraine; peripheral vascular disease; ischaemic bowel disease [FDA].", "Uncontrolled hypertension [FDA].", "Ergotamine or another triptan within 24 hours; MAO-A inhibitor within 2 weeks [FDA].", "Severe hepatic impairment [FDA]."],
  ae: { common: ["Tingling, warmth, chest/neck/jaw tightness or pressure, dizziness, malaise [FDA]."], serious: ["Myocardial ischaemia and infarction, arrhythmias [FDA]", "Stroke, serotonin syndrome, seizures, hypertensive crisis [FDA]"] },
  monitor: ["Cardiovascular assessment before first use in those with risk factors [FDA]."],
  local: notBT(),
  calc: [
    { drug: "sumatriptan", indication_id: "migraine", label: "Migraine attack — adult", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 50, value_max: 100, unit: "mg", per: "dose" }, interval_h: null, divided_doses: 1, caps: { max_single: 100, max_daily: 200, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "tab", strength: 50, unit: "mg/tab", whole: true }, { form: "tab", strength: 100, unit: "mg/tab", whole: true }, { form: "tab", strength: 25, unit: "mg/tab", whole: true }], rounding: "Whole tablets",
      flags: ["25 mg is also a label dose", "Second dose only if some response, at least 2 h later; max 200 mg/24 h", "Liver impairment: max 50 mg per dose"], sources: ["FDA"] }
  ],
  sources: [["Harriet Lane", "The Harriet Lane Handbook, 23rd ed. (Johns Hopkins Hospital; Elsevier 2023) — Chapter 30 Formulary and Chapter 31 Drugs in Kidney Failure; children's doses checked Dec 2026", ""], ["FDA", "IMITREX (sumatriptan) tablets — GlaxoSmithKline, label effective 2025-12-09", CU_DM("584abe73-8290-4484-ff8e-5890831c095e")], NEML_SRC],
  dose: { tagline: "Migraine attack triptan — never with heart disease, stroke or uncontrolled BP.", adult: [{ ind: "Migraine attack", text: "50–100 mg; repeat after ≥ 2 h; max 200 mg/day.", calc: ["migraine"] }], child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("tapentadol", {
  inn: "Tapentadol", atc: "N02AX06", cls: "Opioid agonist with noradrenaline reuptake inhibition",
  risk: "High-alert — opioids are on the ISMP list of high-alert medications [ISMP]",
  linked: ["tramadol", "morphine"],
  forms: ["Tablets 50, 75, 100 mg [FDA]; extended-release tablets [UNVERIFIED-KNOWLEDGE]."],
  moa: "Mu-opioid agonist and noradrenaline reuptake inhibitor [FDA].",
  pk: ["Glucuronidation; inactive metabolites excreted by the kidneys [FDA]."],
  ind: { adult: ["Acute pain severe enough to need an opioid when alternatives are inadequate [FDA]."], paed: ["From 6 years and at least 40 kg, able to swallow tablets — per label [FDA]."] },
  adult: [["Acute pain", "50, 75 or 100 mg every 4–6 hours; day 1 a second dose may be given 1 hour after the first; max 700 mg on day 1 and 600 mg/day after [FDA]."], ["Moderate liver impairment", "50 mg no more than every 8 hours (max 3 doses in 24 h) [FDA]."]],
  paed: { tiers: ["≥ 6 years and ≥ 40 kg: follow the full prescribing information [FDA]."], transition: "Adults.", calcNote: "Adult dose only." },
  adj: { renal: "Severe kidney impairment: not recommended [FDA].", hepatic: "Moderate: 50 mg every 8 h max; severe: not recommended [FDA].", other: "Serotonin syndrome with SSRIs/SNRIs/MAOIs; no MAOI within 14 days [FDA]. Seizure risk [FDA]." },
  tox: { human: "Respiratory depression, sedation, miosis, hypotension, seizures [FDA].", animal: LD, manage: "Airway and ventilation; naloxone [FDA]." },
  contra: ["Significant respiratory depression; acute or severe asthma without monitoring; GI obstruction or paralytic ileus [FDA].", "Hypersensitivity [FDA].", "MAOIs now or within 14 days [FDA]."],
  ae: { common: ["Nausea, dizziness, vomiting, drowsiness [FDA]."], serious: ["Life-threatening respiratory depression [FDA]", "Addiction, abuse, misuse; neonatal opioid withdrawal; serotonin syndrome; seizures [FDA]", "Fatal interaction with benzodiazepines or other CNS depressants [FDA]"] },
  monitor: ["Breathing and sedation, especially in the first 24–72 hours and after increases [FDA]."],
  local: notBT(),
  calc: [
    { drug: "tapentadol", indication_id: "pain", label: "Acute pain — adult", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 50, value_max: 100, unit: "mg", per: "dose" }, interval_h: 4, caps: { max_single: 100, max_daily: 600, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "tab", strength: 50, unit: "mg/tab", whole: true }, { form: "tab", strength: 75, unit: "mg/tab", whole: true }, { form: "tab", strength: 100, unit: "mg/tab", whole: true }], rounding: "Whole tablets",
      renal: [{ crcl_min: 0, crcl_max: 29.999, action: "avoid", note: "Severe kidney impairment: not recommended" }],
      flags: ["Every 4–6 h; max 600 mg/day (700 mg on day 1)", "Moderate liver impairment: 50 mg every 8 h max", "Shortest course; naloxone available"], sources: ["FDA"] }
  ],
  sources: [["FDA", "NUCYNTA (tapentadol) tablets — Collegium, label effective 2025-12-30", CU_DM("80938c30-9fe3-4c7d-9d9c-5476638cfb2d")], ISMP_SRC, NEML_SRC],
  dose: { tagline: "Opioid for acute pain — max 600 mg/day; avoid in severe kidney or liver disease.", boxedTitle: "Serious and life-threatening risks", boxed: "NUCYNTA tablets expose users to risks of addiction, abuse, and misuse, which can lead to overdose and death. Assess patient's risk before prescribing and reassess regularly for these behaviors and conditions. Serious, life-threatening, or fatal respiratory depression may occur, especially upon initiation or following a dosage increase. To reduce the risk of respiratory depression, proper dosing and titration of NUCYNTA tablets are essential. Concomitant use of opioids with benzodiazepines or other central nervous system (CNS) depressants, including alcohol, may result in profound sedation, respiratory depression, coma, and death. Reserve concomitant prescribing for use in patients for whom alternative treatment options are inadequate. Accidental ingestion of NUCYNTA tablets, especially by children, can result in a fatal overdose of tapentadol. Advise pregnant women using opioids for an extended period of time of the risk of Neonatal Opioid Withdrawal Syndrome, which may be life-threatening if not recognized and treated. Ensure that management by neonatology experts will be available at delivery. Healthcare providers are strongly encouraged to complete a REMS-compliant education program and to counsel patients and caregivers on serious risks, safe use, and the importance of reading the Medication Guide with each prescription. [FDA].",
    adult: [{ ind: "Acute pain", text: "50–100 mg every 4–6 h (max 600 mg/day).", calc: ["pain"] }], child: [{ ind: "≥ 6 y and ≥ 40 kg", text: "See the FDA label." }] }
});

FDB_M("methimazole", {
  inn: "Methimazole (thiamazole)", atc: "H03BB02", cls: "Antithyroid drug (thionamide)",
  linked: ["carbimazole", "propylthiouracil", "propranolol"],
  forms: ["Tablets 5, 10 mg [FDA]."],
  moa: "Blocks thyroid peroxidase, stopping thyroid hormone synthesis [FDA].",
  pk: ["Active metabolite of carbimazole [UNVERIFIED-KNOWLEDGE]."],
  ind: { adult: ["Graves' hyperthyroidism or toxic multinodular goitre when surgery or radio-iodine are not suitable; to control symptoms before thyroidectomy or radio-iodine [FDA]."], paed: ["Preferred antithyroid drug in children (PTU causes severe liver injury) [FDA]."] },
  adult: [["Hyperthyroidism — start", "Mild 15 mg/day; moderately severe 30–40 mg/day; severe 60 mg/day — in 3 doses about 8 hours apart [FDA]."], ["Maintenance", "5–15 mg daily [FDA]."]],
  paed: { tiers: ["Start 0.4 mg/kg/day in 3 doses every 8 hours; maintenance about half the starting dose [FDA]."], transition: "Adult doses at adult size.", calcNote: "0.4 mg/kg/day, capped at the adult severe dose." },
  adj: { pregnancy: "Avoid in the first trimester (aplasia cutis and other defects) — PTU preferred then; methimazole may be preferred in the 2nd–3rd trimesters [FDA].", other: "Stop for agranulocytosis, aplastic anaemia, hepatitis or vasculitis [FDA]." },
  tox: { human: "Nausea, vomiting, headache, joint pain, itching; agranulocytosis [FDA].", animal: LD, manage: "Supportive; blood count [FDA]." },
  contra: ["Hypersensitivity [FDA]."],
  ae: { common: ["Rash, itching, urticaria, nausea, taste loss, joint pain, hair loss [FDA]."], serious: ["Agranulocytosis — report fever or sore throat at once [FDA]", "Aplastic anaemia; hepatitis and cholestatic jaundice; vasculitis (ANCA); hypoprothrombinaemia [FDA]"] },
  monitor: ["Thyroid function; blood count if fever or sore throat; prothrombin time before surgery [FDA]."],
  local: notBT("Carbimazole 5 mg (converted to methimazole in the body) is on the NEML [BT-NEML]."),
  calc: [
    { drug: "methimazole", indication_id: "mild", label: "Hyperthyroidism, mild — adult start", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 15, unit: "mg", per: "day" }, interval_h: 8, divided_doses: 3, caps: { max_daily: 60, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "tab", strength: 5, unit: "mg/tab" }], rounding: "Whole tablets", flags: ["Maintenance 5–15 mg daily", "Fever or sore throat: check blood count"], sources: ["FDA"] },
    { drug: "methimazole", indication_id: "mod", label: "Hyperthyroidism, moderately severe — adult start", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 30, value_max: 40, unit: "mg", per: "day" }, interval_h: 8, divided_doses: 3, caps: { max_daily: 60, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "tab", strength: 5, unit: "mg/tab" }, { form: "tab", strength: 10, unit: "mg/tab" }], rounding: "Whole tablets", flags: ["Severe: 60 mg/day"], sources: ["FDA"] },
    { drug: "methimazole", indication_id: "child", label: "Hyperthyroidism — child start", route: "PO", population: pop(1, 216, null, null),
      basis: "mg_per_kg", dose: { value: 0.4, unit: "mg", per: "day" }, interval_h: 8, divided_doses: 3, caps: { max_daily: 60, unit: "mg" }, weight_basis: "Actual body weight",
      formulations: [{ form: "tab", strength: 5, unit: "mg/tab" }], rounding: "Half or whole tablets", flags: ["Maintenance about half the starting dose", "Cap = adult severe dose (60 mg/day)"], sources: ["FDA"] }
  ],
  sources: [["Harriet Lane", "The Harriet Lane Handbook, 23rd ed. (Johns Hopkins Hospital; Elsevier 2023) — Chapter 30 Formulary and Chapter 31 Drugs in Kidney Failure; children's doses checked Dec 2026", ""], ["FDA", "Methimazole tablets — Upsher-Smith, label effective 2024-03-22", CU_DM("2185e6e0-7c21-4348-a7b4-d898f50a0184")], NEML_SRC],
  dose: { tagline: "First-choice antithyroid drug (not in 1st trimester); watch for agranulocytosis.", adult: [{ ind: "Hyperthyroidism", text: "15–60 mg/day in 3 doses; maintenance 5–15 mg/day.", calc: ["mild", "mod"] }], child: [{ ind: "Hyperthyroidism", text: "0.4 mg/kg/day in 3 doses.", calc: ["child"] }] }
});

FDB_M("prednisone", {
  inn: "Prednisone", atc: "H02AB07", cls: "Corticosteroid (glucocorticoid; prodrug of prednisolone)",
  linked: ["prednisolone", "methylprednisolone", "dexamethasone"],
  forms: ["Tablets 1, 2.5, 5, 10, 20, 50 mg [FDA] [UNVERIFIED-KNOWLEDGE]."],
  moa: "Converted in the liver to prednisolone; anti-inflammatory and immunosuppressive glucocorticoid [FDA].",
  pk: ["Equivalent mg for mg to prednisolone [UNVERIFIED-KNOWLEDGE]."],
  ind: { adult: ["Endocrine, rheumatic, collagen, skin, allergic, eye, respiratory, blood, cancer, oedematous, GI and nervous-system conditions that respond to glucocorticoids [FDA]."], paed: ["Same range of uses; dose by disease [FDA]."] },
  adult: [["General", "5–60 mg/day depending on the disease; reduce in small steps to the lowest dose that controls it [FDA]."], ["Stopping after long use", "Withdraw gradually [FDA]."]],
  paed: { tiers: ["Acute asthma: 1–2 mg/kg/day orally in 1–2 doses for 3–10 days, maximum 60 mg/day (12 years and under) (Harriet Lane)."], transition: "—", calcNote: "Range only — dose depends on the disease." },
  adj: { hepatic: "Not specified [NEP].", pregnancy: "Use only if needed [FDA].", other: "Adrenal suppression after prolonged use — taper; extra cover for stress [FDA]. Avoid live vaccines on immunosuppressive doses [FDA]." },
  tox: { human: "Acute overdose rarely serious; chronic excess gives Cushingoid features [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "Supportive [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Systemic fungal infections [FDA].", "Hypersensitivity [FDA]."],
  ae: { common: ["Fluid retention, raised blood pressure and glucose, appetite and mood change, insomnia [FDA]."], serious: ["Infection (including reactivation of TB and strongyloides hyperinfection) [FDA]", "Adrenal suppression; osteoporosis; peptic ulcer; cataract and glaucoma; psychosis; growth suppression in children [FDA]"] },
  monitor: ["Blood pressure, glucose, weight; growth in children; eyes with long use [FDA]."],
  local: notBT("Prednisolone 5 and 20 mg tablets (dose-equivalent) are on the NEML [BT-NEML]."),
  calc: [
    { drug: "prednisone", indication_id: "asthma_child", label: "Asthma — child 1–2 mg/kg/day (max 60 mg)", route: "PO", population: { min_age_months: 12, max_age_months: 216, min_weight_kg: null, max_weight_kg: null }, basis: "mg_per_kg", dose: { value: 1, value_max: 2, unit: "mg", per: "day" }, interval_h: 24, divided_doses: 1, caps: { unit: "mg", max_daily: 60 }, weight_basis: "actual", formulations: [], rounding: "Exact mL", renal: [], flags: [], sources: ["Harriet Lane"] },
    { drug: "prednisone", indication_id: "range", label: "General adult range", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 5, value_max: 60, unit: "mg", per: "dose" }, interval_h: 24, caps: { max_single: 60, max_daily: 60, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "tab", strength: 5, unit: "mg/tab" }, { form: "tab", strength: 20, unit: "mg/tab" }], rounding: "Whole tablets", flags: ["Dose depends on the disease — check the disease page", "Taper after more than a short course"], sources: ["FDA"] }
  ],
  sources: [["Harriet Lane", "The Harriet Lane Handbook, 23rd ed. (Johns Hopkins Hospital; Elsevier 2023) — Chapter 30 Formulary and Chapter 31 Drugs in Kidney Failure; children's doses checked Dec 2026", ""], ["FDA", "Prednisone tablets — label effective 2023-08-31 (repackager listing)", CU_DM("0060b86b-0b79-4c54-a7be-97683a933a05")], NEML_SRC],
  dose: { tagline: "Oral glucocorticoid, dose = prednisolone; taper after long courses.", adult: [{ ind: "Steroid-responsive disease", text: "5–60 mg/day by disease.", calc: ["range"] }], child: [{ ind: "Acute asthma", text: "1–2 mg/kg/day in 1–2 doses for 3–10 days (maximum 60 mg/day).", calc: ["asthma_child"] }] }
});

})();
/* Brands (PharmEasy India, MedEx Bangladesh), 9 Dec */
(function(){ const B = {"trazodone":{"IN":[["Trazonil","Intas Pharmaceuticals Ltd","Trazonil 50Mg Strip Of 10 Tablets"]],"BD":[["Trazzo","Beacon Pharmaceuticals PLC","50 mg"]],"src":["https://pharmeasy.in/online-medicine-order/trazonil-50mg-tablet-13695","https://medex.com.bd/brands/39856/trazzo-50-mg-tablet"]},"topiramate":{"IN":[["Topaz","Intas Pharmaceuticals Ltd","Topaz 50Mg Strip Of 15 Tablets"],["Topiranol","Knoll Healthcare Pvt Ltd","Topiranol 25Mg Strip Of 10 Tablets"],["Topamac","Johnson \\u0026 Johnson Private Limited","Topamac 50Mg Strip Of 10 Tablets"]],"BD":[["Etopira","UniMed UniHealth Pharmaceuticals Ltd","25 mg"],["Topmate","Renata PLC","25 mg"],["Topirva","Incepta Pharmaceuticals Ltd","25 mg"]],"src":["https://pharmeasy.in/online-medicine-order/topaz-50mg-strip-of-15-tablets-178479","https://pharmeasy.in/online-medicine-order/topiranol-25-mg-tablet-10-3004503","https://pharmeasy.in/online-medicine-order/topamac-50mg-tablet-15412","https://medex.com.bd/brands/5090/etopira-25-mg-tablet","https://medex.com.bd/brands/5094/topmate-25-mg-tablet","https://medex.com.bd/brands/5096/topirva-25-mg-tablet"]},"sumatriptan":{"IN":[["Suminat","Sun Pharma","Suminat 50Mg Strip Of 1 Tablet"]],"BD":[["Suma","ACME Laboratories Ltd","10 mg/spray"],["Nomigran","Ambee Pharmaceuticals PLC","50 mg"],["Sumatrex","Incepta Pharmaceuticals Ltd","10 mg/spray"]],"src":["https://pharmeasy.in/online-medicine-order/suminat-50mg-tablet-25238","https://medex.com.bd/brands/29459/suma-10-mg-nasal-spray","https://medex.com.bd/brands/33916/nomigran-50-mg-tablet","https://medex.com.bd/brands/38391/sumatrex-10-mg-nasal-spray"]},"tapentadol":{"IN":[["Tapenta","Zuventus Health Care Ltd","Tapenta 100Mg Strip Of 10 Tablets"]],"BD":[["Centradol","Incepta Pharmaceuticals Ltd","100 mg"],["Cynta","Healthcare Pharmaceuticals Ltd","50 mg"],["Centradol ER","Incepta Pharmaceuticals Ltd","100 mg"]],"src":["https://pharmeasy.in/online-medicine-order/tapenta-100mg-tab-88280","https://medex.com.bd/brands/33465/centradol-100-mg-tablet","https://medex.com.bd/brands/10752/cynta-50-mg-tablet","https://medex.com.bd/brands/30139/centradol-er-100-mg-xr-tablet"]},"methimazole":{"IN":[["Methimez","Sun Pharma","Methimez 10Mg Strip Of 30 Tablets"],["Methimercazole","Abbott Healthcare Pvt Ltd","Methimercazole 10Mg Strip Of 30 Tablets"],["Methirox","Orris Pharmaceuticals","Methirox 10Mg Strip Of 30 Tablets"]],"BD":[["Tapazol","Renata PLC","5 mg"],["Thyzol","Nuvista Pharma PLC","5 mg"],["Methiroid","The White Horse Pharmaceuticals Ltd","10 mg"]],"src":["https://pharmeasy.in/online-medicine-order/methimez-10mg-tablet-30-s-225882","https://pharmeasy.in/online-medicine-order/methimercazole-10mg-tab-30-s-221846","https://pharmeasy.in/online-medicine-order/methirox-10mg-strip-of-30-tablets-4802931","https://medex.com.bd/brands/30954/tapazol-5-mg-tablet","https://medex.com.bd/brands/36712/thyzol-5-mg-tablet","https://medex.com.bd/brands/39156/methiroid-10-mg-tablet"]}};
  Object.entries(B).forEach(([id,b]) => { if (window.FDB && window.FDB[id] && !((window.FDB[id].brands||{}).IN||[]).length) window.FDB[id].brands = b; }); })();
