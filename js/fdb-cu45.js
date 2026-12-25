/* Clinical Disease Guide — Drug monograph database, batch CU-45 (10 Dec 2026): roflumilast, ruxolitinib, pindolol, triazolam, flutamide.
   Deferred-list drugs with current US FDA labels (DailyMed).
   Same rules as js/fdb-a2.js. Uses FDB_M from js/fdb-a2.js (must load after it). */
(function () { // CU-45 scope
const NEML_SRC = ["BT-NEML", "National Essential Medicines List 2025 — Ministry of Health, Bhutan", ""];
const CU_DM = id => "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=" + id;
const notBT = (alt) => ({ neml: "Not on the Bhutan NEML 2025 [BT-NEML]." + (alt ? " " + alt : ""), strengths: "Not available through the Bhutan formulary.", stg: "Not in Bhutan STG 2024 [BT-STG]." });
const LD = "Animal LD50: Not established in primary source. [NEP]";
const ADULT = { min_age_months: 216, max_age_months: null, min_weight_kg: null, max_weight_kg: null };
const pop = (a, b, w1, w2) => ({ min_age_months: a, max_age_months: b, min_weight_kg: w1, max_weight_kg: w2 });

FDB_M("roflumilast", {
  inn: "Roflumilast", atc: "R03DX07", cls: "Phosphodiesterase-4 inhibitor (oral, COPD)", risk: "Standard",
  linked: ["tiotropium", "salmeterol", "theophylline"],
  forms: ["Tablets 250 micrograms, 500 micrograms [FDA].", "Topical cream/foam for psoriasis and dermatitis in some markets [UNVERIFIED-KNOWLEDGE]."],
  moa: "Inhibits PDE4, raising cAMP in inflammatory cells [FDA].",
  pk: ["With or without food [FDA].", "Highly protein bound; dialysis unlikely to help [FDA]."],
  ind: { adult: ["Reduce exacerbations in severe COPD with chronic bronchitis and a history of exacerbations [FDA]."], paed: ["Not indicated [NEP]."] },
  adult: [["Maintenance", "500 micrograms once daily [FDA]."], ["Optional start", "250 micrograms once daily for 4 weeks, then 500 micrograms — 250 is not a therapeutic dose [FDA]."], ["Not for", "Acute bronchospasm — it is not a bronchodilator [FDA]."]],
  paed: { tiers: ["Not indicated [NEP]."], transition: "Adults.", calcNote: "Fixed." },
  adj: { hepatic: "Contraindicated in Child-Pugh B or C [FDA].", other: "Avoid with strong CYP inducers (rifampicin, phenobarbital, carbamazepine, phenytoin) [FDA]." },
  tox: { human: "2.5–5 mg single doses: headache, GI upset, dizziness, palpitations, hypotension [FDA].", animal: LD, manage: "Supportive [FDA]." },
  contra: ["Moderate to severe liver impairment (Child-Pugh B or C) [FDA]."],
  ae: { common: ["Diarrhoea, weight loss, nausea, headache, insomnia [UNVERIFIED-KNOWLEDGE]."], serious: ["Psychiatric events including suicidality [FDA]", "Clinically significant weight loss [FDA]"] },
  monitor: ["Weight regularly; mood and sleep [FDA]."],
  local: notBT("Inhaled bronchodilators per NEML."),
  calc: [
    { drug: "roflumilast", indication_id: "adult", label: "COPD — 500 micrograms once daily", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 0.5, unit: "mg", per: "dose" }, interval_h: 24, caps: { max_single: 0.5, max_daily: 0.5, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "tablet", strength: 0.5, unit: "mg", whole: true }], rounding: "1 tablet",
      flags: ["May start 250 micrograms daily for 4 weeks", "Not for acute bronchospasm", "Watch mood and weight"], sources: ["FDA"] }
  ],
  sources: [["FDA", "Roflumilast tablets — US prescribing information, label 2026-06-24", CU_DM("55009549-3f0c-1f58-e063-6294a90a6c03")], NEML_SRC],
  dose: { tagline: "Oral PDE4 inhibitor for severe COPD with bronchitis — 500 micrograms once daily; watch mood and weight.",
    adult: [{ ind: "Severe COPD", text: "500 micrograms daily.", calc: ["adult"] }],
    child: [{ ind: "—", text: "Not indicated." }] }
});

FDB_M("ruxolitinib", {
  inn: "Ruxolitinib", atc: "L01EJ01", cls: "JAK1/JAK2 kinase inhibitor", risk: "Standard",
  linked: ["hydroxycarbamide"],
  forms: ["Tablets 5, 10, 15, 20, 25 mg (Jakafi) [FDA].", "XR tablets 11, 22, 33, 44 mg once daily [FDA].", "1.5% cream (Opzelura) for atopic dermatitis and vitiligo [UNVERIFIED-KNOWLEDGE]."],
  moa: "Inhibits JAK1 and JAK2 signalling [FDA].",
  pk: ["Oral; haemodialysis not expected to remove it [FDA]."],
  ind: { adult: ["Intermediate or high-risk myelofibrosis [FDA].", "Polycythaemia vera after hydroxyurea failure or intolerance [FDA].", "Steroid-refractory acute GVHD; chronic GVHD after 1–2 lines [FDA]."], paed: ["Acute and chronic GVHD from 12 years [FDA]."] },
  adult: [["Myelofibrosis", "By platelets: > 200 → 20 mg twice daily; 100–200 → 15 mg twice daily; 50–< 100 → 5 mg twice daily [FDA]."], ["Polycythaemia vera", "10 mg twice daily [FDA]."], ["Acute GVHD", "5 mg twice daily [FDA]."], ["Chronic GVHD", "10 mg twice daily [FDA]."]],
  paed: { tiers: ["GVHD from 12 years: as adults [FDA]."], transition: "Adult dosing from 12 years (GVHD).", calcNote: "Fixed; platelet-guided for MF." },
  adj: { renal: "CrCl 15–59: PV 5 mg twice daily; aGVHD 5 mg once daily; MF by platelets (100–150: 10 mg twice daily; 50–< 100: 5 mg once daily). CrCl < 15 not on dialysis: avoid. Dialysis: single dose after each session [FDA].", other: "Reduce or hold for thrombocytopenia per label tables [FDA]." },
  tox: { human: "Single doses to 200 mg tolerated; repeat overdose causes myelosuppression [FDA].", animal: LD, manage: "Supportive; no antidote [FDA]." },
  contra: ["None listed in the US label [NEP]."],
  ae: { common: ["Thrombocytopenia, anaemia, bruising, dizziness, headache [UNVERIFIED-KNOWLEDGE]."], serious: ["Myelosuppression [FDA]", "Serious infections incl. TB, zoster, hepatitis B [FDA]", "Raised lipids [FDA]", "MACE, thrombosis, malignancy (JAK class) [UNVERIFIED-KNOWLEDGE]"] },
  monitor: ["CBC before and every 2–4 weeks until stable [FDA].", "Lipids at 8–12 weeks; screen TB, zoster, hepatitis B history [FDA]."],
  local: notBT("Haematology referral."),
  calc: [
    { drug: "ruxolitinib", indication_id: "mf_200", label: "Myelofibrosis, platelets > 200 × 10⁹/L — 20 mg twice daily", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 20, unit: "mg", per: "dose" }, interval_h: 12, caps: { max_single: 25, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "tablet", strength: 20, unit: "mg", whole: true }], rounding: "1 tablet",
      renal: [{ crcl_min: 0, crcl_max: 14.999, action: "avoid", note: "CrCl < 15 not on dialysis: avoid. On dialysis: 20 mg once after each session" }],
      flags: ["Only if platelets > 200 × 10⁹/L", "CBC every 2–4 weeks"], sources: ["FDA"] },
    { drug: "ruxolitinib", indication_id: "mf_100", label: "Myelofibrosis, platelets 100–200 × 10⁹/L — 15 mg twice daily", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 15, unit: "mg", per: "dose" }, interval_h: 12, caps: { max_single: 25, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "tablet", strength: 15, unit: "mg", whole: true }], rounding: "1 tablet",
      renal: [{ crcl_min: 15, crcl_max: 59.999, action: "reduce_dose", set_value: 10, note: "CrCl 15–59 with platelets 100–150: 10 mg twice daily (platelets > 150: no change)" }, { crcl_min: 0, crcl_max: 14.999, action: "avoid", note: "CrCl < 15 not on dialysis: avoid. On dialysis: 15 mg once after each session" }],
      flags: ["Only if platelets 100–200 × 10⁹/L", "Platelets 50–< 100: 5 mg twice daily"], sources: ["FDA"] },
    { drug: "ruxolitinib", indication_id: "pv", label: "Polycythaemia vera — 10 mg twice daily", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 10, unit: "mg", per: "dose" }, interval_h: 12, caps: { max_single: 25, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "tablet", strength: 10, unit: "mg", whole: true }], rounding: "1 tablet",
      renal: [{ crcl_min: 15, crcl_max: 59.999, action: "reduce_dose", set_value: 5, note: "CrCl 15–59: 5 mg twice daily" }, { crcl_min: 0, crcl_max: 14.999, action: "avoid", note: "CrCl < 15 not on dialysis: avoid. On dialysis: 10 mg once after each session" }],
      flags: ["After hydroxyurea failure"], sources: ["FDA"] },
    { drug: "ruxolitinib", indication_id: "agvhd", label: "Acute GVHD (≥ 12 y) — 5 mg twice daily", route: "PO", population: pop(144, null, null, null),
      basis: "fixed", dose: { value: 5, unit: "mg", per: "dose" }, interval_h: 12, caps: { max_single: 10, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "tablet", strength: 5, unit: "mg", whole: true }], rounding: "1 tablet",
      renal: [{ crcl_min: 15, crcl_max: 59.999, action: "reduce_dose", set_value: 5, interval_h: 24, note: "CrCl 15–59: 5 mg once daily" }, { crcl_min: 0, crcl_max: 14.999, action: "avoid", note: "CrCl < 15 not on dialysis: avoid. On dialysis: 5 mg once after each session" }],
      flags: ["Chronic GVHD: 10 mg twice daily"], sources: ["FDA"] }
  ],
  sources: [["FDA", "JAKAFI / JAKAFI XR (ruxolitinib) — US prescribing information, label 2026-07-20", CU_DM("f1c82580-87ae-11e0-bc84-0002a5d5c51b")], NEML_SRC],
  dose: { tagline: "JAK inhibitor — myelofibrosis 5–20 mg twice daily by platelet count; PV 10 mg BD; GVHD 5–10 mg BD; adjust for kidneys and platelets.",
    boxedTitle: "Cream (Opzelura): JAK-inhibitor class warning", boxed: "The ruxolitinib cream label carries the JAK-inhibitor class boxed warning: serious infections (including TB, fungal and opportunistic), higher mortality, lymphoma and other cancers, major cardiovascular events and thrombosis, seen with oral JAK inhibitors in inflammatory conditions. Do not use in active serious infection. The Jakafi tablet label has no boxed warning [FDA].",
    adult: [{ ind: "Myelofibrosis", text: "15–20 mg BD by platelets.", calc: ["mf_200", "mf_100"] }, { ind: "PV", text: "10 mg BD.", calc: ["pv"] }, { ind: "Acute GVHD", text: "5 mg BD.", calc: ["agvhd"] }],
    child: [{ ind: "GVHD ≥ 12 y", text: "As adults.", calc: ["agvhd"] }] }
});

FDB_M("pindolol", {
  inn: "Pindolol", atc: "C07AA03", cls: "Non-selective beta-blocker with intrinsic sympathomimetic activity", risk: "Standard",
  linked: ["propranolol", "atenolol"],
  forms: ["Tablets 5 mg, 10 mg [FDA]."],
  moa: "Non-selective beta-blockade with partial agonist activity [UNVERIFIED-KNOWLEDGE].",
  pk: ["Response within 1 week; maximal by 2 weeks or longer [FDA]."],
  ind: { adult: ["Hypertension, alone or with a thiazide [FDA]."], paed: ["Not established [NEP]."] },
  adult: [["Hypertension", "Start 5 mg twice daily; increase by 10 mg/day every 3–4 weeks; max 60 mg/day [FDA]."]],
  paed: { tiers: ["Not established [NEP]."], transition: "Adults.", calcNote: "Fixed." },
  adj: { other: "Do not stop abruptly in coronary disease — taper [FDA]." },
  tox: { human: "Bradycardia, heart failure, hypotension, bronchospasm [FDA].", animal: LD, manage: "Atropine then isoprenaline for bradycardia; glucagon; vasopressors (adrenaline); beta-2 agonist for bronchospasm [FDA]." },
  contra: ["Bronchial asthma [FDA].", "Overt cardiac failure; cardiogenic shock [FDA].", "Second or third degree heart block; severe bradycardia [FDA]."],
  ae: { common: ["Fatigue, dizziness, muscle cramps, sleep disturbance [UNVERIFIED-KNOWLEDGE]."], serious: ["Worsening heart failure [FDA]", "Angina, MI or arrhythmia after abrupt withdrawal [FDA]"] },
  monitor: ["BP, heart rate [UNVERIFIED-KNOWLEDGE]."],
  local: notBT("Atenolol or propranolol per NEML."),
  calc: [
    { drug: "pindolol", indication_id: "adult", label: "Hypertension — 5 mg twice daily to start (max 60 mg/day)", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 5, unit: "mg", per: "dose" }, interval_h: 12, caps: { max_daily: 60, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "tablet", strength: 5, unit: "mg", whole: true }], rounding: "1 tablet",
      flags: ["Step up 10 mg/day every 3–4 weeks", "Not in asthma", "Taper — do not stop suddenly"], sources: ["FDA"] }
  ],
  sources: [["FDA", "Pindolol tablets — US prescribing information, label 2026-12-04", CU_DM("611be921-e9b6-4800-80b2-c2d4f677cdb2")], NEML_SRC],
  dose: { tagline: "Beta-blocker with partial agonist activity — 5 mg twice daily, up to 60 mg/day; not in asthma.",
    adult: [{ ind: "Hypertension", text: "5 mg BD; max 60 mg/day.", calc: ["adult"] }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("triazolam", {
  inn: "Triazolam", atc: "N05CD05", cls: "Short-acting benzodiazepine hypnotic", risk: "Standard",
  linked: ["temazepam", "zolpidem", "flumazenil"],
  forms: ["Tablets 0.125 mg, 0.25 mg [FDA]."],
  moa: "Enhances GABA-A receptor activity [UNVERIFIED-KNOWLEDGE].",
  pk: ["Take at bedtime; CYP3A4 substrate [FDA]."],
  ind: { adult: ["Short-term insomnia, generally 7–10 days [FDA]."], paed: ["Not indicated [FDA]."] },
  adult: [["Adults", "0.25 mg at bedtime; 0.125 mg may suffice; max 0.5 mg [FDA]."], ["Elderly", "Start 0.125 mg; max 0.25 mg [FDA]."], ["Limits", "Prescribe ≤ 1 month's supply; re-evaluate if needed beyond 3 weeks [FDA]."]],
  paed: { tiers: ["Not indicated [FDA]."], transition: "Adults.", calcNote: "Fixed." },
  adj: { other: "Taper gradually after continued use [FDA]." },
  tox: { human: "CNS depression to coma; fatal with alcohol or opioids [FDA].", animal: LD, manage: "Supportive; flumazenil with caution — seizure risk in mixed overdose or dependence [FDA]." },
  contra: ["Hypersensitivity to benzodiazepines (angioedema reported) [FDA].", "Strong CYP3A inhibitors — ketoconazole, itraconazole, nefazodone, HIV protease inhibitors [FDA]."],
  ae: { common: ["Drowsiness, dizziness, light-headedness [UNVERIFIED-KNOWLEDGE]."], serious: ["Complex sleep behaviours, amnesia [UNVERIFIED-KNOWLEDGE]", "Dependence and withdrawal [FDA]"] },
  monitor: ["Duration of use [FDA]."],
  local: notBT("Short courses of NEML hypnotics."),
  calc: [
    { drug: "triazolam", indication_id: "adult", label: "Insomnia — 0.25 mg at bedtime (max 0.5 mg)", route: "PO", population: pop(216, 779.999, null, null),
      basis: "fixed", dose: { value: 0.25, unit: "mg", per: "dose" }, interval_h: 24, caps: { max_single: 0.5, max_daily: 0.5, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "tablet", strength: 0.25, unit: "mg", whole: true }], rounding: "1 tablet",
      flags: ["0.125 mg may suffice", "7–10 days", "Not with opioids or alcohol"], sources: ["FDA"] },
    { drug: "triazolam", indication_id: "elderly", label: "Insomnia, 65 y and over — 0.125 mg at bedtime (max 0.25 mg)", route: "PO", population: pop(780, null, null, null),
      basis: "fixed", dose: { value: 0.125, unit: "mg", per: "dose" }, interval_h: 24, caps: { max_single: 0.25, max_daily: 0.25, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "tablet", strength: 0.125, unit: "mg", whole: true }], rounding: "1 tablet", flags: ["Falls risk"], sources: ["FDA"] }
  ],
  sources: [["FDA", "Triazolam tablets — US prescribing information, label 2026-07-10", CU_DM("5add318e-11b9-42f8-b052-0d8cebb32fcf")], NEML_SRC],
  dose: { tagline: "Short-acting sleeping tablet — 0.25 mg at bedtime (elderly 0.125 mg) for 7–10 days.",
    boxedTitle: "Opioids; abuse, misuse and addiction; dependence and withdrawal",
    boxed: "Concomitant use of benzodiazepines and opioids may result in profound sedation, respiratory depression, coma, and death. Reserve concomitant prescribing of these drugs in patients for whom alternative treatment options are inadequate. Limit dosages and durations to the minimum required. Follow patients for signs and symptoms of respiratory depression and sedation. The use of benzodiazepines, including triazolam, exposes users to risks of abuse, misuse, and addiction, which can lead to overdose or death. Abuse and misuse of benzodiazepines commonly involve concomitant use of other medications, alcohol, and/or illicit substances, which is associated with an increased frequency of serious adverse outcomes. Before prescribing triazolam and throughout treatment, assess each patient's risk for abuse, misuse, and addiction. The continued use of benzodiazepines, including triazolam, may lead to clinically significant physical dependence. The risks of dependence and withdrawal increase with longer treatment duration and higher daily dose. Abrupt discontinuation or rapid dosage reduction of triazolam after continued use may precipitate acute withdrawal reactions, which can be life-threatening. To reduce the risk of withdrawal reactions, use a gradual taper to discontinue triazolam or reduce the dosage [FDA].",
    adult: [{ ind: "Insomnia", text: "0.25 mg nocte.", calc: ["adult"] }, { ind: "≥ 65 y", text: "0.125 mg nocte.", calc: ["elderly"] }],
    child: [{ ind: "—", text: "Not indicated." }] }
});

FDB_M("flutamide", {
  inn: "Flutamide", atc: "L02BB01", cls: "Non-steroidal antiandrogen", risk: "Standard",
  linked: ["bicalutamide", "goserelin", "cyproterone"],
  forms: ["Capsules 125 mg (Eulexin) [FDA].", "250 mg tablets elsewhere [UNVERIFIED-KNOWLEDGE]."],
  moa: "Blocks androgen receptors [UNVERIFIED-KNOWLEDGE].",
  pk: ["Highly protein bound; not removed by haemodialysis [FDA]."],
  ind: { adult: ["With an LHRH agonist for stage B2–C prostate cancer (with radiotherapy) and stage D2 metastatic prostate cancer [FDA]."], paed: ["Not indicated [NEP]."] },
  adult: [["Prostate cancer", "250 mg (2 × 125 mg) three times daily, every 8 h — 750 mg/day [FDA]."]],
  paed: { tiers: ["Not indicated [NEP]."], transition: "Adults.", calcNote: "Fixed." },
  adj: { hepatic: "Not recommended if ALT > 2× ULN; contraindicated in severe hepatic impairment [FDA]." },
  tox: { human: "Up to 1,500 mg/day for 36 weeks without serious effects [FDA].", animal: "Animal overdose: hypoactivity, ataxia, methaemoglobinaemia [FDA].", manage: "Supportive; not removed by haemodialysis [FDA]." },
  contra: ["Hypersensitivity [FDA].", "Severe hepatic impairment [FDA]."],
  ae: { common: ["Hot flushes, gynaecomastia, diarrhoea, loss of libido [UNVERIFIED-KNOWLEDGE]."], serious: ["Liver failure and death [FDA]", "Methaemoglobinaemia [UNVERIFIED-KNOWLEDGE]"] },
  monitor: ["ALT before, monthly for 4 months, then periodically [FDA]."],
  local: notBT("Oncology referral."),
  calc: [
    { drug: "flutamide", indication_id: "adult", label: "Prostate cancer — 250 mg every 8 h", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 250, unit: "mg", per: "dose" }, interval_h: 8, caps: { max_single: 250, max_daily: 750, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "capsule", strength: 125, unit: "mg", whole: true }], rounding: "2 capsules",
      flags: ["With an LHRH agonist", "ALT monthly × 4 months", "Stop if jaundice or ALT > 2× ULN"], sources: ["FDA"] }
  ],
  sources: [["FDA", "EULEXIN (flutamide) capsules — US prescribing information, label 2025-02-04", CU_DM("0a905e25-42b6-4937-a689-f01a8f22e644")], NEML_SRC],
  dose: { tagline: "Antiandrogen with an LHRH agonist for prostate cancer — 250 mg every 8 h; serious liver toxicity.",
    boxedTitle: "Hepatic injury",
    boxed: "There have been postmarketing reports of hospitalization and rarely death due to liver failure in patients taking Eulexin. Evidence of hepatic injury included elevated serum transaminase levels, jaundice, hepatic encephalopathy and death related to acute hepatic failure. The hepatic injury was reversible after discontinuation of therapy in some patients. Approximately half of the reported cases occurred within the initial 3 months of treatment with Eulexin. Serum transaminase levels should be measured prior to starting treatment with Eulexin. Eulexin is not recommended in patients whose ALT values exceed twice the upper limit of normal. Serum transaminase levels should then be measured monthly for the first 4 months of therapy, and periodically thereafter. Liver function tests also should be obtained at the first signs and symptoms suggestive of liver dysfunction, e.g., nausea, vomiting, abdominal pain, fatigue, anorexia, \"flu-like\" symptoms, hyperbilirubinuria, jaundice or right upper quadrant tenderness. If at any time, a patient has jaundice, or their ALT rises above 2 times the upper limit of normal, Eulexin should be immediately discontinued with close follow-up of liver function tests until resolution [FDA].",
    adult: [{ ind: "Prostate cancer", text: "250 mg every 8 h.", calc: ["adult"] }],
    child: [{ ind: "—", text: "Not indicated." }] }
});

})();
/* Brands (PharmEasy India, MedEx Bangladesh), 2026-12-09 */
(function(){ const B = {"roflumilast":{"IN":[["Rofaday","Lupin","Rofaday 500Mcg Strip Of 10 Tablets"]],"BD":[],"src":["https://pharmeasy.in/online-medicine-order/rofaday-500mcg-strip-of-10-tablets-16624"]},"ruxolitinib":{"IN":[["Jakavi","Novartis Healthcare Pvt Ltd","Jakavi 5Mg Strip Of 10 Tablets"]],"BD":[],"src":["https://pharmeasy.in/online-medicine-order/jakavi-5mg-strip-of-10-tablets-3994799"]},"pindolol":{"IN":[["Visken","Novartis India Ltd","Visken 10Mg Strip Of 10 Tablets"]],"BD":[],"src":["https://pharmeasy.in/online-medicine-order/visken-10mg-tablet-20724"]},"flutamide":{"IN":[["Cytomid","Cipla Limited","Cytomid 250Mg Strip Of 10 Tablets"]],"BD":[["Proscan","Renata PLC","250 mg"]],"src":["https://pharmeasy.in/online-medicine-order/cytomid-250mg-tablet-42596","https://medex.com.bd/brands/15193/proscan-250-mg-tablet"]}};
  Object.entries(B).forEach(([id,b]) => { if (window.FDB && window.FDB[id] && !((window.FDB[id].brands||{}).IN||[]).length) window.FDB[id].brands = b; }); })();
