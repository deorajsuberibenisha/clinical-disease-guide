/* Clinical Disease Guide — Drug monograph database, batch CU-8 (9 Dec 2026): breast cancer, Parkinson's/RLS, dementia, EPS and BPH drugs.
   Sources: FDA labels (DailyMed set IDs below). Boxed text "@LABEL" filled by _work/tools/fdb-boxed-fill.js.
   Same rules as js/fdb-a2.js. Uses FDB_M from js/fdb-a2.js (must load after it). */
(function () { // CU-8 scope
const NEML_SRC = ["BT-NEML", "National Essential Medicines List 2025 — Ministry of Health, Bhutan", ""];
const ISMP_SRC = ["ISMP", "ISMP list of high-alert medications in acute care settings — ISMP/ECRI", "https://home.ecri.org/blogs/guidance-insights-tools/high-alert-medications-in-acute-care-settings"];
const CU_DM = id => "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=" + id;
const notBT = (alt) => ({ neml: "Not on the Bhutan NEML 2025 [BT-NEML]." + (alt ? " " + alt : ""), strengths: "Not available through the Bhutan formulary.", stg: "Not in Bhutan STG 2024 [BT-STG]." });
const LD = "Animal LD50: Not established in primary source. [NEP]";
const ADULT = { min_age_months: 216, max_age_months: null, min_weight_kg: null, max_weight_kg: null };
const pop = (a, b, w1, w2) => ({ min_age_months: a, max_age_months: b, min_weight_kg: w1, max_weight_kg: w2 });

FDB_M("tamoxifen", {
  inn: "Tamoxifen", atc: "L02BA01", cls: "Selective oestrogen receptor modulator (SERM)",
  risk: "High-alert medication (antineoplastic agent) [ISMP]",
  linked: ["letrozole", "anastrozole"],
  forms: ["Tablets 10, 20 mg [FDA]."],
  moa: "Competes with oestrogen at the receptor in breast tissue [FDA].",
  pk: ["Long half-life; CYP2D6 forms the active metabolite endoxifen [UNVERIFIED-KNOWLEDGE]."],
  ind: { adult: ["Metastatic breast cancer (women and men); adjuvant therapy of oestrogen-receptor-positive early breast cancer; DCIS after surgery and radiation; risk reduction in high-risk women [FDA]."], paed: ["Not established [FDA]."] },
  adult: [["Metastatic breast cancer", "20–40 mg daily; doses over 20 mg split morning and evening [FDA]."], ["Adjuvant, DCIS, risk reduction", "20 mg daily for 5 years (adjuvant up to 10 years in newer labels) [FDA]."]],
  paed: { tiers: ["Not established [FDA]."], transition: "Adults.", calcNote: "Fixed dose." },
  adj: { pregnancy: "Can cause fetal harm — effective non-hormonal contraception during and for 2 months after treatment [FDA].", other: "Report abnormal vaginal bleeding, leg swelling, breathlessness or visual change at once [FDA]. Avoid with warfarin in the risk-reduction setting [FDA]." },
  tox: { human: "Tremor, hyperreflexia, unsteadiness, dizziness; QT prolongation at high doses [FDA].", animal: LD, manage: "Supportive [FDA]." },
  contra: ["Hypersensitivity [FDA].", "Risk reduction or DCIS: need for warfarin, or history of DVT or PE [FDA]."],
  ae: { common: ["Hot flushes, vaginal discharge, irregular periods, nausea, fluid retention [FDA]."], serious: ["Uterine cancer (endometrial and sarcoma), stroke, pulmonary embolism [FDA]", "DVT; cataracts; liver changes; hypercalcaemia with bone metastases [FDA]"] },
  monitor: ["Yearly gynaecological exam; investigate abnormal bleeding; eye exam if vision changes; blood count and liver tests [FDA]."],
  local: notBT(),
  calc: [
    { drug: "tamoxifen", indication_id: "adj", label: "Adjuvant / DCIS / risk reduction — 20 mg daily", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 20, unit: "mg", per: "dose" }, interval_h: 24, caps: { max_single: 20, max_daily: 20, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "tab", strength: 20, unit: "mg/tab", whole: true }, { form: "tab", strength: 10, unit: "mg/tab", whole: true }], rounding: "Whole tablets", flags: ["Usually for 5 years"], sources: ["FDA"] },
    { drug: "tamoxifen", indication_id: "met", label: "Metastatic breast cancer — 20–40 mg/day", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 20, value_max: 40, unit: "mg", per: "day" }, interval_h: 24, divided_doses: 1, caps: { max_daily: 40, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "tab", strength: 20, unit: "mg/tab", whole: true }, { form: "tab", strength: 10, unit: "mg/tab", whole: true }], rounding: "Whole tablets", flags: ["Over 20 mg/day: split morning and evening"], sources: ["FDA"] }
  ],
  sources: [["FDA", "Tamoxifen citrate tablets — label effective 2026-04-30 (repackager listing)", CU_DM("509f8ba3-214d-aec8-e063-6294a90af498")], ISMP_SRC, NEML_SRC],
  dose: { tagline: "Oral breast-cancer SERM, 20 mg daily for 5 years; watch for uterine bleeding and clots.", boxedTitle: "Uterine malignancies, stroke and pulmonary embolism", boxed: "For Women with Ductal Carcinoma in Situ (DCIS) and Women at High Risk for Breast Cancer: Serious and life-threatening events associated with tamoxifen citrate in the risk reduction setting (women at high risk for cancer and women with DCIS) include uterine malignancies, stroke and pulmonary embolism. Incidence rates for these events were estimated from the NSABP P-1 trial. Uterine malignancies consist of both endometrial adenocarcinoma (incidence rate per 1,000 women-years of 2.20 for tamoxifen citrate vs 0.71 for placebo) and uterine sarcoma (incidence rate per 1,000 women-years of 0.17 for tamoxifen citrate vs 0.4 for placebo)*. For stroke, the incidence rate per 1,000 women-years was 1.43 for tamoxifen citrate vs 1.00 for placebo**. For pulmonary embolism, the incidence rate per 1,000 women-years was 0.75 for tamoxifen citrate versus 0.25 for placebo**. Some of the strokes, pulmonary emboli, and uterine malignancies were fatal. Health care providers should discuss the potential benefits versus the potential risks of these serious events with women at high risk of breast cancer and women with DCIS considering tamoxifen citrate to reduce their risk of developing breast cancer. The benefits of tamoxifen citrate outweigh its risks in women already diagnosed with breast cancer. [FDA].",
    adult: [{ ind: "Adjuvant / DCIS / prevention", text: "20 mg daily.", calc: ["adj"] }, { ind: "Metastatic", text: "20–40 mg daily.", calc: ["met"] }], child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("ropinirole", {
  inn: "Ropinirole", atc: "N04BC04", cls: "Dopamine agonist (non-ergot)",
  linked: ["pramipexole", "levodopa-carbidopa"],
  forms: ["Tablets 0.25, 0.5, 1, 2, 3, 4, 5 mg [FDA]."],
  moa: "Stimulates D2/D3 dopamine receptors [FDA].",
  pk: ["CYP1A2 — ciprofloxacin raises levels; smoking lowers them [FDA]."],
  ind: { adult: ["Parkinson's disease [FDA].", "Moderate-to-severe primary restless legs syndrome [FDA]."], paed: ["Not established [FDA]."] },
  adult: [["Parkinson's disease", "0.25 mg three times daily in week 1, then 0.5, 0.75, 1 mg three times daily in weeks 2–4; then increase weekly by up to 1.5 mg/day (and later 3 mg/day) to max 24 mg/day [FDA]."], ["Restless legs", "0.25 mg once daily 1–3 h before bedtime; 0.5 mg after 2 days, 1 mg at end of week 1, then titrate to max 4 mg/day [FDA]."], ["Stopping (PD)", "Taper over 7 days [FDA]."]],
  paed: { tiers: ["Not established [FDA]."], transition: "Adults.", calcNote: "Starting doses." },
  adj: { renal: "Haemodialysis: max 18 mg/day (PD), 3 mg/day (RLS) [FDA].", other: "Sudden sleep attacks while driving; impulse-control problems (gambling, shopping, sexual); hallucinations; orthostatic hypotension [FDA]." },
  tox: { human: "Nausea, dizziness, dyskinesia, hallucinations, vomiting [FDA].", animal: LD, manage: "Supportive [FDA]." },
  contra: ["Hypersensitivity [FDA]."],
  ae: { common: ["Nausea, drowsiness, dizziness, vomiting, fatigue, oedema [FDA]."], serious: ["Falling asleep during daily activities [FDA]", "Syncope and hypotension; hallucinations; impulse-control disorders; augmentation and rebound in RLS [FDA]"] },
  monitor: ["Sleepiness, impulse control, blood pressure [FDA]."],
  local: notBT("Trihexyphenidyl 2 mg is on the NEML [BT-NEML]."),
  calc: [
    { drug: "ropinirole", indication_id: "pd", label: "Parkinson's disease — week 1", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 0.25, unit: "mg", per: "dose" }, interval_h: 8, caps: { max_daily: 24, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "tab", strength: 0.25, unit: "mg/tab", whole: true }], rounding: "Whole tablets", flags: ["Weekly titration; max 24 mg/day", "Haemodialysis: max 18 mg/day"], sources: ["FDA"] },
    { drug: "ropinirole", indication_id: "rls", label: "Restless legs — starting dose", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 0.25, unit: "mg", per: "dose" }, interval_h: 24, caps: { max_daily: 4, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "tab", strength: 0.25, unit: "mg/tab", whole: true }], rounding: "Whole tablets", flags: ["1–3 h before bedtime", "Titrate to max 4 mg/day (haemodialysis 3 mg/day)"], sources: ["FDA"] }
  ],
  sources: [["FDA", "Ropinirole tablets — label effective 2024-10-07 (repackager listing)", CU_DM("00c0ab77-914a-4e8a-bcb7-24cecacfebb1")], NEML_SRC],
  dose: { tagline: "Dopamine agonist for Parkinson's and restless legs — slow titration; warn about sleep attacks.", adult: [{ ind: "Parkinson's", text: "0.25 mg three times daily, titrated weekly (max 24 mg/day).", calc: ["pd"] }, { ind: "Restless legs", text: "0.25 mg at night, up to 4 mg.", calc: ["rls"] }], child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("pramipexole", {
  inn: "Pramipexole", atc: "N04BC05", cls: "Dopamine agonist (non-ergot)",
  linked: ["ropinirole", "levodopa-carbidopa"],
  forms: ["Tablets 0.125, 0.25, 0.5, 0.75, 1, 1.5 mg (dihydrochloride) [FDA]; extended-release tablets [FDA]."],
  moa: "Stimulates D2/D3 dopamine receptors [FDA].",
  pk: ["Excreted unchanged by the kidneys — dose by CrCl [FDA]."],
  ind: { adult: ["Parkinson's disease [FDA].", "Moderate-to-severe primary restless legs syndrome [FDA]."], paed: ["Not established [FDA]."] },
  adult: [["Parkinson's disease (CrCl > 50)", "0.125 mg three times daily in week 1, then 0.25, 0.5, 0.75, 1, 1.25, 1.5 mg three times daily — increasing no faster than every 5–7 days; max 1.5 mg three times daily [FDA]."], ["Restless legs", "0.125 mg 2–3 h before bedtime; then 0.25, then 0.5 mg if needed, every 4–7 days [FDA]."]],
  paed: { tiers: ["Not established [FDA]."], transition: "Adults.", calcNote: "Starting doses with the label's CrCl table." },
  adj: { renal: "PD: CrCl 30–50 start 0.125 mg twice daily (max 0.75 mg three times daily); CrCl 15–30 start 0.125 mg once daily (max 1.5 mg once daily); < 15 or dialysis: no data. RLS: titrate every 14 days if CrCl 20–60 [FDA].", other: "Sleep attacks, impulse-control disorders, hallucinations, orthostatic hypotension [FDA]. Taper on stopping [UNVERIFIED-KNOWLEDGE]." },
  tox: { human: "Dopaminergic effects — nausea, hallucinations, hypotension [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "Supportive; an antipsychotic may help if needed [UNVERIFIED-KNOWLEDGE]." },
  contra: ["None [FDA]."],
  ae: { common: ["Nausea, dizziness, drowsiness, insomnia, constipation, weakness, hallucinations [FDA]."], serious: ["Falling asleep during daily activities [FDA]", "Impulse-control disorders; dyskinesia; RLS augmentation [FDA]"] },
  monitor: ["Sleepiness, impulse control, blood pressure; kidney function [FDA]."],
  local: notBT("Trihexyphenidyl 2 mg is on the NEML [BT-NEML]."),
  calc: [
    { drug: "pramipexole", indication_id: "pd", label: "Parkinson's disease — week 1", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 0.125, unit: "mg", per: "dose" }, interval_h: 8, caps: { max_single: 1.5, max_daily: 4.5, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "tab", strength: 0.125, unit: "mg/tab" }], rounding: "Whole tablets",
      renal: [{ crcl_min: 30, crcl_max: 50, action: "reduce_dose", set_value: 0.125, interval_h: 12, note: "CrCl 30–50: start 0.125 mg twice daily (max 0.75 mg three times daily)" }, { crcl_min: 15, crcl_max: 29.999, action: "reduce_dose", set_value: 0.125, interval_h: 24, note: "CrCl 15–30: start 0.125 mg once daily (max 1.5 mg once daily)" }, { crcl_min: 0, crcl_max: 14.999, action: "avoid", note: "CrCl under 15 or haemodialysis: no data" }],
      flags: ["Increase every 5–7 days; max 1.5 mg three times daily"], sources: ["FDA"] },
    { drug: "pramipexole", indication_id: "rls", label: "Restless legs — starting dose", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 0.125, unit: "mg", per: "dose" }, interval_h: 24, caps: { max_daily: 0.5, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "tab", strength: 0.125, unit: "mg/tab" }], rounding: "Whole tablets", flags: ["2–3 h before bedtime; then 0.25, 0.5 mg if needed", "CrCl 20–60: titrate every 14 days"], sources: ["FDA"] }
  ],
  sources: [["FDA", "Pramipexole dihydrochloride tablets — label effective 2026-04-07 (repackager listing)", CU_DM("1ebb3e0b-8fd5-4ac8-ba2f-abfcfc0c91ad")], NEML_SRC],
  dose: { tagline: "Dopamine agonist for Parkinson's and restless legs — dose by CrCl; warn about sleep attacks.", adult: [{ ind: "Parkinson's", text: "0.125 mg three times daily, up to 1.5 mg three times daily.", calc: ["pd"] }, { ind: "Restless legs", text: "0.125–0.5 mg at night.", calc: ["rls"] }], child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("rivastigmine", {
  inn: "Rivastigmine", atc: "N06DA03", cls: "Cholinesterase inhibitor (carbamate)",
  linked: ["donepezil", "memantine"],
  forms: ["Capsules 1.5, 3, 4.5, 6 mg; oral solution 2 mg/mL [FDA]; transdermal patch [UNVERIFIED-KNOWLEDGE]."],
  moa: "Inhibits acetyl- and butyrylcholinesterase, raising brain acetylcholine [FDA].",
  pk: ["Hydrolysed by cholinesterases; little CYP involvement [UNVERIFIED-KNOWLEDGE]."],
  ind: { adult: ["Mild-to-moderate Alzheimer's dementia [FDA].", "Mild-to-moderate Parkinson's disease dementia [FDA]."], paed: ["Not indicated [NEP]."] },
  adult: [["Alzheimer's", "1.5 mg twice daily with meals; increase to 3, 4.5, then 6 mg twice daily at intervals of at least 2 weeks; usual 6–12 mg/day [FDA]."], ["Parkinson's dementia", "Same steps at intervals of at least 4 weeks [FDA]."], ["Missed > 3 days", "Restart at 1.5 mg twice daily and re-titrate [UNVERIFIED-KNOWLEDGE]."]],
  paed: { tiers: ["Not indicated [NEP]."], transition: "Adults.", calcNote: "Starting dose." },
  adj: { renal: "Moderate–severe: may tolerate only lower doses [FDA].", hepatic: "Mild–moderate: may tolerate only lower doses; severe: no data [FDA].", other: "Under 50 kg: titrate carefully [FDA]. If GI side effects occur, pause several doses then restart at the same or lower dose [FDA]." },
  tox: { human: "Cholinergic crisis: severe nausea, vomiting, salivation, sweating, bradycardia, hypotension, convulsions, weakness [FDA].", animal: LD, manage: "Atropine for severe cholinergic effects; supportive [FDA]." },
  contra: ["Hypersensitivity to rivastigmine or other carbamates; previous application-site reaction to the patch [FDA]."],
  ae: { common: ["Nausea, vomiting, loss of appetite, weight loss, dizziness, diarrhoea, abdominal pain, tremor (PD) [FDA]."], serious: ["Severe vomiting with oesophageal rupture (after missed doses restarted high) [FDA]", "Bradycardia, syncope; GI bleeding; worsening parkinsonism [FDA]"] },
  monitor: ["Weight, GI tolerance, heart rate [FDA]."],
  local: notBT(),
  calc: [
    { drug: "rivastigmine", indication_id: "start", label: "Dementia — starting dose", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 1.5, unit: "mg", per: "dose" }, interval_h: 12, caps: { max_single: 6, max_daily: 12, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "cap", strength: 1.5, unit: "mg/cap" }], rounding: "Whole capsules", flags: ["With meals", "Increase every ≥ 2 weeks (AD) or ≥ 4 weeks (PDD) to max 6 mg twice daily"], sources: ["FDA"] }
  ],
  sources: [["FDA", "Rivastigmine tartrate capsules — Alembic, label effective 2022-03-21", CU_DM("0044f1d7-613c-4611-8481-13032c8cb390")], NEML_SRC],
  dose: { tagline: "Dementia cholinesterase inhibitor — slow titration with food; vomiting is the main problem.", adult: [{ ind: "Alzheimer's / PD dementia", text: "1.5 mg twice daily → up to 6 mg twice daily.", calc: ["start"] }], child: [{ ind: "—", text: "Not indicated." }] }
});

FDB_M("benztropine", {
  inn: "Benzatropine (benztropine)", atc: "N04AC01", cls: "Anticholinergic antiparkinson agent",
  linked: ["trihexyphenidyl", "haloperidol"],
  forms: ["Tablets 0.5, 1, 2 mg; injection 1 mg/mL [FDA] [UNVERIFIED-KNOWLEDGE]."],
  moa: "Central anticholinergic and antihistamine action [UNVERIFIED-KNOWLEDGE].",
  pk: ["Cumulative action — start low and increase every 5–6 days [FDA]."],
  ind: { adult: ["Adjunct for all forms of parkinsonism [FDA].", "Extrapyramidal disorders caused by antipsychotics (not tardive dyskinesia) [FDA]."], paed: ["Contraindicated under 3 years; caution in older children [FDA]."] },
  adult: [["Parkinsonism", "Usual 1–2 mg/day (range 0.5–6 mg); idiopathic: start 0.5–1 mg at bedtime; increase by 0.5 mg every 5–6 days; max 6 mg/day [FDA]."], ["Drug-induced EPS", "1–4 mg once or twice a day; early EPS: 1–2 mg two or three times a day [FDA]."], ["Acute dystonia", "1–2 mL of the injection (1–2 mg), then 1–2 mg tablets twice a day [FDA]."]],
  paed: { tiers: ["Under 3 years: contraindicated [FDA].", "Older children: caution; no label dose [FDA].", "Drug-induced movement problems, over 3 years: 0.02–0.05 mg/kg once or twice daily (Harriet Lane)", "Acute dystonia: 0.02 mg/kg IM/IV once (maximum 1 mg) (Harriet Lane)"], transition: "Adults.", calcNote: "Adult doses only." },
  adj: { other: "Elderly and thin patients tolerate large doses poorly [FDA]. Heat illness (reduced sweating) [FDA]. Can worsen tardive dyskinesia [FDA]." },
  tox: { human: "Anticholinergic toxicity: confusion, hallucinations, hyperthermia, dry flushed skin, dilated pupils, tachycardia, urinary retention [FDA].", animal: LD, manage: "Supportive; physostigmine in severe cases [FDA]." },
  contra: ["Hypersensitivity [FDA].", "Children under 3 years [FDA]."],
  ae: { common: ["Dry mouth, blurred vision, constipation, urinary retention, nausea [FDA]."], serious: ["Confusion, psychosis, hyperthermia/heat stroke [FDA]", "Angle-closure glaucoma; paralytic ileus [FDA]"] },
  monitor: ["Mental state, bowel and bladder, temperature in hot weather [FDA]."],
  local: notBT("Trihexyphenidyl 2 mg is the anticholinergic on the NEML [BT-NEML]."),
  calc: [
    { drug: "benztropine", indication_id: "eps", label: "Drug-induced EPS — adult", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 1, value_max: 2, unit: "mg", per: "dose" }, interval_h: 12, caps: { max_single: 4, max_daily: 6, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "tab", strength: 1, unit: "mg/tab" }, { form: "tab", strength: 2, unit: "mg/tab" }], rounding: "Whole or half tablets", flags: ["Label range 1–4 mg once or twice a day; max 6 mg/day", "Review need after 1–2 weeks"], sources: ["FDA"] },
    { drug: "benztropine", indication_id: "pd", label: "Idiopathic parkinsonism — start at bedtime", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 0.5, value_max: 1, unit: "mg", per: "dose" }, interval_h: 24, caps: { max_daily: 6, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "tab", strength: 0.5, unit: "mg/tab" }, { form: "tab", strength: 1, unit: "mg/tab" }], rounding: "Whole tablets", flags: ["Increase by 0.5 mg every 5–6 days; usual 1–2 mg/day, max 6 mg"], sources: ["FDA"] }
  ],
  sources: [["Harriet Lane", "The Harriet Lane Handbook, 23rd ed. (Johns Hopkins Hospital; Elsevier 2023) — Chapter 30 Formulary and Chapter 31 Drugs in Kidney Failure; children's doses checked Dec 2026", ""], ["FDA", "Benztropine mesylate tablets — label effective 2026-11-11 (repackager listing)", CU_DM("01688e6f-7b22-41bf-9a85-1c88d90f99b6")], NEML_SRC],
  dose: { tagline: "Anticholinergic for antipsychotic EPS and parkinsonism; not under 3 years.", adult: [{ ind: "Drug-induced EPS", text: "1–2 mg twice daily (max 6 mg/day).", calc: ["eps"] }, { ind: "Parkinsonism", text: "0.5–1 mg at bedtime, slowly up to 1–2 mg/day.", calc: ["pd"] }], child: [{ ind: "< 3 y", text: "Contraindicated." }, { ind: "Drug-induced movement problems, over 3 years", text: "0.02–0.05 mg/kg once or twice daily (Harriet Lane)." }, { ind: "Acute dystonia", text: "0.02 mg/kg IM/IV once, max 1 mg (Harriet Lane)." }] }
});

FDB_M("terazosin", {
  inn: "Terazosin", atc: "G04CA03", cls: "Alpha-1 blocker (quinazoline)",
  linked: ["prazosin", "tamsulosin", "doxazosin"],
  forms: ["Capsules 1, 2, 5, 10 mg [FDA]."],
  moa: "Blocks alpha-1 receptors in prostate, bladder neck and blood vessels [FDA].",
  pk: ["Once daily; long half-life [UNVERIFIED-KNOWLEDGE]."],
  ind: { adult: ["Symptomatic benign prostatic hyperplasia [FDA].", "Hypertension [FDA]."], paed: ["Not established [FDA]."] },
  adult: [["BPH", "1 mg at bedtime to start (never more); step up to 2, 5, then 10 mg once daily; 10 mg usually needed for 4–6 weeks to judge response [FDA]."], ["Hypertension", "1 mg at bedtime to start; usual 1–5 mg once daily; some need up to 20 mg/day [FDA]."], ["Restarting after several days off", "Start again at 1 mg [FDA]."]],
  paed: { tiers: ["Not established [FDA]."], transition: "Adults.", calcNote: "Starting dose." },
  adj: { other: "First-dose syncope — start 1 mg at bedtime [FDA]. Floppy iris syndrome during cataract surgery [FDA]. Priapism [FDA]." },
  tox: { human: "Hypotension [FDA].", animal: LD, manage: "Lie flat; fluids then vasopressors; not dialysable [FDA]." },
  contra: ["Hypersensitivity to terazosin [FDA]."],
  ae: { common: ["Dizziness, weakness, nasal congestion, drowsiness, postural hypotension, impotence [FDA]."], serious: ["Syncope [FDA]", "Priapism; anaphylaxis [FDA]"] },
  monitor: ["Standing blood pressure after the first dose and each increase [FDA]."],
  local: notBT("Tamsulosin 0.4 mg (BPH) is on the NEML [BT-NEML]."),
  calc: [
    { drug: "terazosin", indication_id: "start", label: "BPH or hypertension — starting dose", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 1, unit: "mg", per: "dose" }, interval_h: 24, caps: { max_single: 1, max_daily: 1, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "cap", strength: 1, unit: "mg/cap" }], rounding: "Whole capsules", flags: ["At bedtime — never more than 1 mg to start", "BPH: step up to 10 mg daily; HTN: usual 1–5 mg"], sources: ["FDA"] }
  ],
  sources: [["FDA", "Terazosin capsules — label effective 2023-07-20 (repackager listing)", CU_DM("0574d9ae-04da-4cb2-b124-9d920012c411")], NEML_SRC],
  dose: { tagline: "Alpha-blocker for BPH and BP — start 1 mg at bedtime.", adult: [{ ind: "BPH", text: "1 mg → 2 → 5 → 10 mg daily.", calc: ["start"] }, { ind: "Hypertension", text: "1 mg, usually 1–5 mg daily.", calc: ["start"] }], child: [{ ind: "—", text: "Not established." }] }
});

})();
/* Brands (PharmEasy India, MedEx Bangladesh), 9 Dec */
(function(){ const B = {"tamoxifen":{"IN":[["Mamofen","Khandelwal Laboratories Ltd","Mamofen 10Mg Strip Of 10 Tablets"],["Tamimex","Zee Laboratories Ltd","Tamimex 40Mg Strip Of 10 Tablets"],["Nolvatam","Rmpl Pharma Llp","Nolvatam 20Mg Strip Of 10 Tablets"]],"BD":[["Tamona","Beximco Pharmaceuticals PLC","10 mg"],["Tamoral","Techno Drugs Ltd","20 mg"],["Tamoxen","General Pharmaceuticals Ltd","20 mg"]],"src":["https://pharmeasy.in/online-medicine-order/mamofen-10mg-tablet-53375","https://pharmeasy.in/online-medicine-order/tamimex-40mg-tab-96680","https://pharmeasy.in/online-medicine-order/nolvatam-20mg-strip-of-10-tablets-4819609","https://medex.com.bd/brands/15186/tamona-10-mg-tablet","https://medex.com.bd/brands/15189/tamoral-20-mg-tablet","https://medex.com.bd/brands/15191/tamoxen-20-mg-tablet"]},"ropinirole":{"IN":[["Ropinprime","Steris Healthcare","Ropinprime 0.5Mg Strip Of 10 Tablets"],["Ropark","Sun Pharma","Ropark 0.25Mg Strip Of 10 Tablets"],["Ropikem","Chemo Healthcare Pvt Ltd","Ropikem 1Mg Strip Of 10 Tablets"]],"BD":[["Perkirol","Square Pharmaceuticals PLC","0.25 mg"],["Ropinol","Incepta Pharmaceuticals Ltd","0.25 mg"]],"src":["https://pharmeasy.in/online-medicine-order/ropinprime-0-5mg-strip-of-10-tablets-4505380","https://pharmeasy.in/online-medicine-order/ropark-0-25mg-tablet-25208","https://pharmeasy.in/online-medicine-order/ropikem-1mg-strip-of-10-tablets-4505378","https://medex.com.bd/brands/5117/perkirol-025-mg-tablet","https://medex.com.bd/brands/30183/ropinol-025-mg-tablet"]},"pramipexole":{"IN":[["Pimapexole","Steris Healthcare","Pimapexole 0.5Mg Strip Of 10 Tablets"],["Pramipex","Sun Pharma","Pramipex 0.25Mg Strip Of 10 Tablets"],["Pramirol","Intas Pharmaceuticals Ltd","Pramirol 0.25Mg Strip Of 10 Tablets"]],"BD":[["Parixol","Advanced Chemical Industries PLC","88 mcg"]],"src":["https://pharmeasy.in/online-medicine-order/pimapexole-0-5mg-strip-of-10-tablets-4488617","https://pharmeasy.in/online-medicine-order/pramipex-0-25mg-tablet-25163","https://pharmeasy.in/online-medicine-order/pramirol-0-25mg-tablet-13792","https://medex.com.bd/brands/5115/parixol-88-mcg-tablet"]},"rivastigmine":{"IN":[["Rivamer","Sun Pharma","Rivamer 1.5Mg Strip Of 10 Capsules"],["Rifania","Intas Pharmaceuticals Ltd","Rifania 1.5Mg Strip Of 10 Capsules"],["Rivazin","Chemo Healthcare Pvt Ltd","Rivazin 1.5Mg Strip Of 10 Capsules"]],"BD":[["Rivamer","Sun Pharmaceutical (Bangladesh) Ltd","3 mg"],["Rivaren","Renata PLC","1.5 mg"],["Rebiact","Genvio Pharma Ltd","1.5 mg"]],"src":["https://pharmeasy.in/online-medicine-order/rivamer-1-5mg-capsule-25799","https://pharmeasy.in/online-medicine-order/rifania-1-5mg-strip-of-10-capsules-4795046","https://pharmeasy.in/online-medicine-order/rivazin-1-5mg-strip-of-10-capsules-4497848","https://medex.com.bd/brands/31950/rivamer-3-mg-capsule","https://medex.com.bd/brands/31207/rivaren-15-mg-capsule","https://medex.com.bd/brands/32880/rebiact-15-mg-capsule"]},"terazosin":{"IN":[["Hytrin","Abbott India Ltd","Hytrin 1Mg Strip Of 10 Tablets"],["Terapress","Intas Pharmaceuticals Ltd","Terapress 2Mg Strip Of 7 Tablets"]],"BD":[["Prostol","Drug International Ltd","1 mg"],["Terazon","Incepta Pharmaceuticals Ltd","2 mg"]],"src":["https://pharmeasy.in/online-medicine-order/hytrin-1mg-tablet-50659","https://pharmeasy.in/online-medicine-order/terapress-2mg-tablet-13678","https://medex.com.bd/brands/2590/prostol-1-mg-capsule","https://medex.com.bd/brands/2592/terazon-2-mg-tablet"]}};
  Object.entries(B).forEach(([id,b]) => { if (window.FDB && window.FDB[id] && !((window.FDB[id].brands||{}).IN||[]).length) window.FDB[id].brands = b; }); })();
