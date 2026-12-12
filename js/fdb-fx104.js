/* Clinical Disease Guide — Drug monograph database, batch FX-104 (12 Dec 2026): bromperidol (decanoate), fluspirilene, penfluridol, flumetasone, lynestrenol.
   No US or UK labels exist. Sources: Dutch CBG SmPCs (translated, tag EU-SmPC).
   Research copies in _work/research/intl4/. Same rules as js/fdb-a2.js. Uses FDB_M from js/fdb-a2.js (must load after it). */
(function () { // FX-104 scope
const NEML_SRC = ["BT-NEML", "National Essential Medicines List 2025 — Ministry of Health, Bhutan", ""];
const notBT = (alt) => ({ neml: "Not on the Bhutan NEML 2025 [BT-NEML]." + (alt ? " " + alt : ""), strengths: "Not available through the Bhutan formulary.", stg: "Not in Bhutan STG 2024 [BT-STG]." });
const LD = "Animal LD50: Not established in primary source. [NEP]";
const pop = (a, b, w1, w2) => ({ min_age_months: a, max_age_months: b, min_weight_kg: w1, max_weight_kg: w2 });
const ADULT = pop(216, null, null, null);
const EU = (t, url, rev) => ["EU-SmPC", t + " — " + rev, url];
const FI = "Fachinfo-Service (Germany)";
const NL = "CBG (Netherlands)", NU = h => "https://www.geneesmiddeleninformatiebank.nl/smpc/h" + h + "_smpc.pdf";

FDB_M("bromperidol", {
  inn: "Bromperidol (decanoate depot)", atc: "N05AD06", cls: "Butyrophenone antipsychotic (long-acting injection)",
  linked: ["haloperidol", "fluphenazine", "procyclidine"],
  forms: ["Depot injection 50 mg/mL bromperidol as decanoate in sesame oil (Impromen decanoas) [EU-SmPC]."],
  moa: "Butyrophenone dopamine D2 antagonist with a haloperidol-like profile [UNVERIFIED-KNOWLEDGE].",
  pk: ["Decanoate ester released slowly from oil depot; given every 4 weeks [EU-SmPC]."],
  ind: { adult: ["Maintenance treatment of chronic or recurrent psychoses in adults 18 years and over [EU-SmPC]."], paed: ["Not established under 18 [EU-SmPC]."] },
  adult: [["Conversion", "After ≥ 4 weeks stable on the lowest oral dose: 10–20 × the daily oral bromperidol dose (mg) every 4 weeks, deep IM gluteal; never IV [EU-SmPC]."], ["Mild–moderate", "50–150 mg every 4 weeks [EU-SmPC]."], ["Severe", "Up to 300 mg every 4 weeks; above that consider shorter interval [EU-SmPC]."], ["Elderly / frail", "Start 12.5–25 mg every 4 weeks [EU-SmPC]."]],
  paed: { tiers: ["Not established under 18 [EU-SmPC]."], transition: "Adults.", calcNote: "No child calculator." },
  adj: { preg: "Weigh risk; neonatal extrapyramidal/withdrawal symptoms after third-trimester exposure; contains benzyl alcohol [EU-SmPC].", other: "Test oral bromperidol first to exclude hypersensitivity [EU-SmPC]." },
  tox: { human: "Extrapyramidal effects (oculogyric crisis, salivation, rigidity, akinesia, akathisia), drowsiness, arrhythmia risk [EU-SmPC].", animal: LD, manage: "No antidote; supportive, ventilation if needed, ECG until normal; volume and dopamine for hypotension — not adrenaline; anticholinergic for EPS [EU-SmPC]." },
  contra: ["Hypersensitivity incl. other butyrophenones; CNS depression; coma; depression [EU-SmPC]."],
  ae: { common: ["Agitation, insomnia, somnolence, dizziness, akathisia, extrapyramidal disorder, tremor, dystonia, blurred vision, tachycardia, dry mouth, constipation [EU-SmPC]."], serious: ["Hyperprolactinaemia [EU-SmPC]", "Sudden death reported with antipsychotics [EU-SmPC]", "Venous thromboembolism [EU-SmPC]", "Increased mortality in elderly with dementia [EU-SmPC]"] },
  monitor: ["Extrapyramidal signs, ECG if cardiac risk, VTE risk [EU-SmPC]."],
  local: notBT("Fluphenazine decanoate or haloperidol decanoate are alternatives [UNVERIFIED-KNOWLEDGE]."),
  calc: [
    { drug: "bromperidol", indication_id: "adult", label: "Depot maintenance — 50 mg deep IM every 4 weeks (range 50–150 mg; max 300 mg)", route: "IM", population: ADULT,
      basis: "fixed", dose: { value: 50, value_max: 150, unit: "mg", per: "dose" }, interval_h: 672, caps: { max_single: 300, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "ampoule", strength: 50, unit: "mg/mL" }], rounding: "Nearest 0.25 mL", flags: ["Never IV", "Elderly start 12.5–25 mg"], sources: ["EU-SmPC"] }
  ],
  sources: [EU("Impromen decanoas 50 mg/ml, oplossing voor injectie (Netherlands) — SmPC, translated from Dutch", NU("10194"), "8 Jan 2019 (" + NL + ")"), NEML_SRC],
  dose: { tagline: "Monthly depot antipsychotic — 50–150 mg deep IM every 4 weeks (10–20 × oral daily dose); never IV.",
    cautionTitle: "Elderly with dementia",
    caution: "Elderly patients with dementia treated with antipsychotics have a slightly increased risk of death; Impromen decanoas is not approved for behavioural disturbances in dementia. Sudden unexplained death has been reported in psychiatric patients on antipsychotics. Venous thromboembolism has been reported. Treat first with oral bromperidol to exclude unexpected hypersensitivity [EU-SmPC, translated].",
    adult: [{ ind: "Maintenance psychosis", text: "50–150 mg IM q4w (max 300 mg).", calc: ["adult"] }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("fluspirilene", {
  inn: "Fluspirilene", atc: "N05AG01", cls: "Diphenylbutylpiperidine antipsychotic (weekly injection)",
  linked: ["pimozide", "haloperidol", "biperiden"],
  forms: ["Aqueous microcrystalline suspension for injection 2 mg/mL (Imap); benzyl alcohol 12 mg/mL [EU-SmPC]."],
  moa: "Potent dopamine D2 antagonist; lesser 5-HT and weak alpha-1 blockade [EU-SmPC].",
  pk: ["Slow IM absorption; peak within 24 h; weekly dosing [EU-SmPC]."],
  ind: { adult: ["Maintenance treatment of chronic or recurrent psychoses [EU-SmPC]."], paed: ["Contraindicated under 12 years [EU-SmPC]."] },
  adult: [["Weekly", "Usually 1–12 mg (0.5–6 mL) IM once a week, individually set [EU-SmPC]."], ["Outpatients", "2–4 mg IM weekly [EU-SmPC]."], ["Inpatients", "4–8 mg IM weekly [EU-SmPC]."]],
  paed: { tiers: ["Under 12 y: contraindicated (no data) [EU-SmPC]."], transition: "Adults.", calcNote: "No child calculator." },
  adj: { preg: "Not unless strictly necessary; neonatal EPS/withdrawal; do not breastfeed [EU-SmPC].", other: "Shake before use [EU-SmPC]." },
  tox: { human: "Extrapyramidal effects predominate: oculogyric crisis, salivation, rigidity, akinesia, akathisia; drowsiness or excitation [EU-SmPC].", animal: LD, manage: "No antidote; supportive; anticholinergic antiparkinson drug for EPS, remembering long duration [EU-SmPC]." },
  contra: ["Hypersensitivity incl. other diphenylbutylpiperidines; CNS depression by alcohol or drugs, coma; children under 12; significant cardiovascular disease (recent MI, uncompensated heart failure, arrhythmias on class IA/III drugs); QTc prolongation; history of ventricular arrhythmia or torsades; uncorrected hypokalaemia; QT-prolonging drugs [EU-SmPC]."],
  ae: { common: ["Hypokinesia, extrapyramidal disorder, akathisia, parkinsonism, tremor, nausea, depression, restlessness [EU-SmPC]."], serious: ["Neuroleptic malignant syndrome [EU-SmPC]", "QT prolongation [EU-SmPC]", "Increased mortality in elderly with dementia [EU-SmPC]"] },
  monitor: ["ECG and potassium before and during treatment [EU-SmPC]."],
  local: notBT("Fluphenazine decanoate is the usual depot alternative [UNVERIFIED-KNOWLEDGE]."),
  calc: [
    { drug: "fluspirilene", indication_id: "adult", label: "Maintenance psychosis — 2–8 mg IM once weekly (usual range 1–12 mg)", route: "IM", population: ADULT,
      basis: "fixed", dose: { value: 2, value_max: 8, unit: "mg", per: "dose" }, interval_h: 168, caps: { max_single: 12, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "vial", strength: 2, unit: "mg/mL" }], rounding: "Nearest 0.5 mL", flags: ["Shake before use", "Check QTc and potassium"], sources: ["EU-SmPC"] }
  ],
  sources: [EU("Imap 2 mg/ml, suspensie voor injectie (Netherlands) — SmPC, translated from Dutch", NU("06151"), "8 Jan 2019 (" + NL + ")"), NEML_SRC],
  dose: { tagline: "Weekly IM antipsychotic — 2–4 mg (outpatients) or 4–8 mg (inpatients) once a week; QT contraindications.",
    cautionTitle: "NMS and QT",
    caution: "Be alert for neuroleptic malignant syndrome: hyperthermia, extreme muscle rigidity and autonomic instability, with raised CK, leucocytosis and altered consciousness; rhabdomyolysis and renal failure are usually life-threatening — stop the antipsychotic immediately. Contraindicated with QTc prolongation, ventricular arrhythmia or torsades history, uncorrected hypokalaemia and QT-prolonging drugs. Increased mortality in elderly dementia patients [EU-SmPC, translated].",
    adult: [{ ind: "Maintenance psychosis", text: "2–8 mg IM weekly.", calc: ["adult"] }],
    child: [{ ind: "< 12 y", text: "Contraindicated." }] }
});

FDB_M("penfluridol", {
  inn: "Penfluridol", atc: "N05AG03", cls: "Diphenylbutylpiperidine antipsychotic (weekly oral)",
  linked: ["pimozide", "fluspirilene", "haloperidol"],
  forms: ["Tablets 20 mg, scored (Acemap; formerly Semap) [EU-SmPC]."],
  moa: "Long-acting dopamine D2 antagonist [UNVERIFIED-KNOWLEDGE].",
  pk: ["Mainly hepatic elimination; very long action allows once-weekly dosing; take consistently with or without food [EU-SmPC]."],
  ind: { adult: ["Maintenance treatment of schizophrenia in adults [EU-SmPC]."], paed: ["Not established under 18 [EU-SmPC]."] },
  adult: [["Start", "10–20 mg once a week, titrated weekly [EU-SmPC]."], ["Maintenance", "Usually 20–60 mg once a week (range 5–160 mg); above 100 mg/week only under close supervision [EU-SmPC]."], ["Elderly", "Start 10 mg weekly [EU-SmPC]."]],
  paed: { tiers: ["Not established [EU-SmPC]."], transition: "Adults.", calcNote: "No child calculator." },
  adj: { renal: "Caution (limited data) [EU-SmPC].", hepatic: "Caution — mainly hepatic elimination [EU-SmPC].", preg: "Not recommended; neonatal EPS/withdrawal after third-trimester exposure [EU-SmPC].", other: "Withdraw gradually (nausea, vomiting, sweating, insomnia, dyskinesia on abrupt stop); lowers seizure threshold [EU-SmPC]." },
  tox: { human: "Severe extrapyramidal symptoms, hypotension, sedation; QT prolongation and torsades possible [EU-SmPC].", animal: LD, manage: "No antidote; gastric emptying, activated charcoal, sodium sulfate; ICU; continuous ECG; volume, dopamine for hypotension; remember long action [EU-SmPC]." },
  contra: ["Hypersensitivity incl. other diphenylbutylpiperidines; CNS depression; coma; Parkinson's disease or parkinsonism [EU-SmPC]."],
  ae: { common: ["Dose-related extrapyramidal reactions: parkinsonism, acute dystonia, akathisia, mainly early in treatment [EU-SmPC]."], serious: ["Tardive dyskinesia [EU-SmPC]", "QT prolongation, ventricular arrhythmia [EU-SmPC]", "Neuroleptic malignant syndrome [UNVERIFIED-KNOWLEDGE]"] },
  monitor: ["EPS; ECG if cardiac risk or high dose [EU-SmPC]."],
  local: notBT("Oral haloperidol or a depot antipsychotic are alternatives [UNVERIFIED-KNOWLEDGE]."),
  calc: [
    { drug: "penfluridol", indication_id: "adult", label: "Schizophrenia maintenance — 20–60 mg once a week (start 10–20 mg)", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 20, value_max: 60, unit: "mg", per: "dose" }, interval_h: 168, caps: { max_single: 160, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "tablet", strength: 20, unit: "mg" }], rounding: "Half tablet", flags: ["Once WEEKLY", "> 100 mg/week only under close supervision"], sources: ["EU-SmPC"] }
  ],
  sources: [EU("Acemap 20 mg tabletten (Netherlands) — SmPC, translated from Dutch", "https://www.geneesmiddeleninformatiebank.nl/smpc/h129179_smpc.pdf", "2024 (" + NL + ")"), NEML_SRC],
  dose: { tagline: "Once-weekly oral antipsychotic — start 10–20 mg weekly, usual 20–60 mg weekly; withdraw gradually.",
    cautionTitle: "Weekly dosing, EPS, QT",
    caution: "Dosing is ONCE A WEEK. Doses above 100 mg per week only under close medical supervision. Caution in epilepsy (lowered seizure threshold). Abrupt stopping can cause withdrawal (nausea, vomiting, sweating, insomnia) and movement disorders — withdraw gradually. Overdose risks arrhythmia with QT prolongation and torsades de pointes [EU-SmPC, translated].",
    adult: [{ ind: "Schizophrenia", text: "20–60 mg once weekly.", calc: ["adult"] }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("flumetasone", {
  inn: "Flumetasone (pivalate) 0.02% cream", atc: "D07AB03 D07XB01", cls: "Topical corticosteroid, moderately potent (class 2)",
  linked: ["betamethasone", "clobetasol", "hydrocortisone"],
  forms: ["Cream 0.02% (Locacorten); ointment with salicylic acid (Locasalen) [EU-SmPC]."],
  moa: "Anti-inflammatory, antiallergic, vasoconstrictive and antiproliferative corticosteroid [EU-SmPC].",
  pk: ["Low systemic absorption; more with occlusion or damaged skin [EU-SmPC]."],
  ind: { adult: ["Superficial non-infective steroid-responsive dermatoses not responding to weak steroids: psoriasis, lichen ruber, lichen sclerosus, granuloma annulare, palmoplantar pustulosis [EU-SmPC]."], paed: ["No studies 2–17 y [EU-SmPC]."] },
  adult: [["Apply", "Thin layer twice daily, rubbed in gently [EU-SmPC]."]],
  paed: { tiers: ["Not studied; long use risks adrenal suppression, Cushing's, growth suppression [EU-SmPC]."], transition: "Adults.", calcNote: "Topical — no calculator." },
  adj: { preg: "Short use on small areas acceptable; not on breasts when breastfeeding [EU-SmPC].", other: "Avoid eyelids (glaucoma, cataract); face, scalp and genitals are sensitive [EU-SmPC]." },
  tox: { human: "Long use: adrenal suppression and Cushing's syndrome [EU-SmPC].", animal: LD, manage: "Withdraw gradually [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Bacterial, viral, fungal or parasitic skin infections; rosacea, perioral dermatitis; hypersensitivity [EU-SmPC]."],
  ae: { common: ["Skin atrophy, telangiectasia, striae, perioral dermatitis [EU-SmPC]."], serious: ["Adrenal suppression [EU-SmPC]", "Raised intraocular pressure, cataract, blurred vision [EU-SmPC]"] },
  monitor: ["Growth and cortisol in children on long use [EU-SmPC]."],
  local: notBT("Betamethasone valerate cream is the usual alternative [UNVERIFIED-KNOWLEDGE]."),
  calc: [],
  sources: [EU("Locacorten 0,02% crème (Netherlands) — SmPC, translated from Dutch", NU("04475"), "3 Feb 2026 (" + NL + ")"), NEML_SRC],
  dose: { tagline: "Moderately potent steroid cream — thin layer twice daily for psoriasis and similar non-infective dermatoses.",
    cautionTitle: "Eyes, face and children",
    caution: "Do not use on the eyelids because of conjunctival contamination with risk of glaucoma or cataract. Facial, hairy and genital skin are particularly sensitive. In children long-term topical corticosteroids can cause adrenal suppression and Cushing's syndrome and suppress growth hormone; check height, weight and plasma cortisol with prolonged use. Occlusion only briefly and on small areas [EU-SmPC, translated].",
    adult: [{ ind: "Dermatoses", text: "Thin layer BD." }],
    child: [{ ind: "—", text: "Not studied." }] }
});

FDB_M("lynestrenol", {
  inn: "Lynestrenol", atc: "G03AC02 G03DC03", cls: "Progestogen (19-nortestosterone derivative)",
  linked: ["norethisterone", "medroxyprogesterone"],
  forms: ["Tablets 5 mg (Orgametril) [EU-SmPC]."],
  moa: "Strong progestogenic effect on the endometrium; continuous use suppresses ovulation and menstruation [EU-SmPC].",
  pk: ["Oral prodrug [UNVERIFIED-KNOWLEDGE]."],
  ind: { adult: ["Polymenorrhoea, menorrhagia, metrorrhagia; amenorrhoea/oligomenorrhoea (with oestrogen); endometriosis; some endometrial cancers; suppression of ovulation and menstruation; postponing menstruation; endometrial protection with oestrogen therapy [EU-SmPC]."], paed: ["Not applicable [NEP]."] },
  adult: [["Polymenorrhoea", "5 mg daily from day 14 to 25 of the cycle [EU-SmPC]."], ["Menorrhagia/metrorrhagia", "10 mg daily for 10 days, then 5 mg daily day 14–25 for the next 3 cycles [EU-SmPC]."], ["Amenorrhoea", "Oestrogen (e.g. ethinylestradiol 0.02–0.05 mg) days 1–25 plus 5 mg lynestrenol days 14–25 [EU-SmPC]."], ["Endometriosis", "5–10 mg daily for at least 6 months [EU-SmPC]."], ["Endometrial cancer", "30–50 mg daily long term [EU-SmPC]."], ["Suppress menstruation", "5 mg daily from day 1–5 continuously; breakthrough bleeding: 10–15 mg for 3–5 days [EU-SmPC]."], ["Postpone period", "5 mg daily starting 2 weeks before; if < 1 week before, 10–15 mg daily (start ≥ 3 days before) [EU-SmPC]."]],
  paed: { tiers: ["Not applicable [NEP]."], transition: "Adults.", calcNote: "Adult calculator only." },
  adj: { hepatic: "Contraindicated in severe liver disease; stop if liver tests abnormal [EU-SmPC].", preg: "Contraindicated in pregnancy [EU-SmPC].", other: "Raises LDL, lowers HDL; chloasma [EU-SmPC]." },
  tox: { human: "Very low toxicity; nausea, vomiting possible [EU-SmPC].", animal: LD, manage: "Symptomatic if needed [EU-SmPC]." },
  contra: ["Pregnancy or suspected pregnancy; severe liver disease or tumours, Rotor/Dubin-Johnson; undiagnosed vaginal bleeding; pregnancy-related pruritus, cholestatic jaundice, herpes gestationis, porphyria, otosclerosis; active VTE; hypersensitivity [EU-SmPC]."],
  ae: { common: ["Breakthrough bleeding, weight gain, fluid retention, headache, nervousness, low mood, acne [EU-SmPC]."], serious: ["Abnormal liver function [EU-SmPC]"] },
  monitor: ["Investigate persistent bleeding [EU-SmPC].", "Liver tests if symptoms [EU-SmPC]."],
  local: notBT("Norethisterone or medroxyprogesterone are the usual progestogens [UNVERIFIED-KNOWLEDGE]."),
  calc: [
    { drug: "lynestrenol", indication_id: "adult", label: "Endometriosis / menstrual disorders — 5 mg once daily (up to 10 mg; cancer 30–50 mg)", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 5, unit: "mg", per: "dose" }, interval_h: 24, caps: { max_single: 50, max_daily: 50, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "tablet", strength: 5, unit: "mg" }], rounding: "Whole tablet", flags: ["Exclude pregnancy", "Cycle-day schedules vary by indication"], sources: ["EU-SmPC"] }
  ],
  sources: [EU("Orgametril 5 mg tabletten (Netherlands) — SmPC, translated from Dutch", NU("00278"), "Jan 2018 (" + NL + ")"), NEML_SRC],
  dose: { tagline: "Progestogen tablet for menstrual disorders and endometriosis — 5 mg on set cycle days or daily; 5–10 mg for endometriosis.",
    cautionTitle: "Pregnancy and liver",
    caution: "Contraindicated in pregnancy or suspected pregnancy, severe liver disease, undiagnosed vaginal bleeding and active venous thromboembolism. Stop treatment if liver function tests become abnormal. LDL rises and HDL falls in many patients [EU-SmPC, translated].",
    adult: [{ ind: "Endometriosis", text: "5–10 mg daily ≥ 6 months.", calc: ["adult"] }, { ind: "Menorrhagia", text: "10 mg × 10 d, then 5 mg d14–25." }],
    child: [{ ind: "—", text: "Not applicable." }] }
});

})();
/* Brands — not yet checked for this batch; left empty */
(function(){ const B = {};
  Object.entries(B).forEach(([id,b]) => { if (window.FDB && window.FDB[id] && !((window.FDB[id].brands||{}).IN||[]).length) window.FDB[id].brands = b; }); })();
