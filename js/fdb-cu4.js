/* Clinical Disease Guide — Drug monograph database, batch CU-4 (9 Dec 2026): cardiovascular drugs in wide South Asian use.
   Sources: FDA labels (DailyMed set IDs below). Boxed text "@LABEL" filled by _work/tools/fdb-boxed-fill.js.
   Same rules as js/fdb-a2.js. Uses FDB_M from js/fdb-a2.js (must load after it). */
(function () { // CU-4 scope
const NEML_SRC = ["BT-NEML", "National Essential Medicines List 2025 — Ministry of Health, Bhutan", ""];
const ISMP_SRC = ["ISMP", "ISMP list of high-alert medications in acute care settings — ISMP/ECRI", "https://home.ecri.org/blogs/guidance-insights-tools/high-alert-medications-in-acute-care-settings"];
const CU_DM = id => "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=" + id;
const notBT = (alt) => ({ neml: "Not on the Bhutan NEML 2025 [BT-NEML]." + (alt ? " " + alt : ""), strengths: "Not available through the Bhutan formulary.", stg: "Not in Bhutan STG 2024 [BT-STG]." });
const LD = "Animal LD50: Not established in primary source. [NEP]";
const ADULT = { min_age_months: 216, max_age_months: null, min_weight_kg: null, max_weight_kg: null };
const pop = (a, b, w1, w2) => ({ min_age_months: a, max_age_months: b, min_weight_kg: w1, max_weight_kg: w2 });

FDB_M("telmisartan", {
  inn: "Telmisartan", atc: "C09CA07", cls: "Angiotensin II receptor blocker (ARB)",
  linked: ["losartan", "olmesartan"],
  forms: ["Tablets 20, 40, 80 mg [FDA]."],
  moa: "Blocks the angiotensin II AT1 receptor [FDA].",
  pk: ["Long half-life; mainly biliary excretion — no starting-dose change for kidney impairment or dialysis [FDA]."],
  ind: { adult: ["Hypertension [FDA].", "Cardiovascular risk reduction in people aged 55 or over at high risk who cannot take an ACE inhibitor [FDA]."], paed: ["Not established [FDA]."] },
  adult: [["Hypertension", "Start 40 mg once daily; range 20–80 mg once daily; most effect within 2–4 weeks [FDA]."], ["CV risk reduction", "80 mg once daily [FDA]."]],
  paed: { tiers: ["Not established [FDA]."], transition: "Adults.", calcNote: "Fixed dose." },
  adj: { renal: "No starting-dose change, including dialysis; dialysis patients can get orthostatic hypotension [FDA].", hepatic: "Biliary obstruction or liver impairment: start low and titrate slowly [FDA].", pregnancy: "Stop as soon as pregnancy is found — fetal injury and death [FDA]." },
  tox: { human: "Hypotension, tachycardia (or bradycardia) [FDA].", animal: LD, manage: "Supportive; not removed by haemodialysis [FDA]." },
  contra: ["Hypersensitivity, including angioedema [FDA].", "With aliskiren in diabetes [FDA]."],
  ae: { common: ["Back pain, sinusitis, diarrhoea [FDA]."], serious: ["Hyperkalaemia, worsening kidney function (especially with renal artery stenosis or volume depletion) [FDA]", "Hypotension in volume-depleted patients; angioedema [FDA]"] },
  monitor: ["Blood pressure, potassium and creatinine [FDA]."],
  local: notBT(),
  calc: [
    { drug: "telmisartan", indication_id: "htn", label: "Hypertension — adult", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 40, value_max: 80, unit: "mg", per: "dose" }, interval_h: 24, caps: { max_single: 80, max_daily: 80, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "tab", strength: 20, unit: "mg/tab", whole: true }, { form: "tab", strength: 40, unit: "mg/tab", whole: true }, { form: "tab", strength: 80, unit: "mg/tab", whole: true }], rounding: "Whole tablets", flags: ["Start 40 mg; range 20–80 mg", "Stop in pregnancy"], sources: ["FDA"] },
    { drug: "telmisartan", indication_id: "cv", label: "Cardiovascular risk reduction — adult", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 80, unit: "mg", per: "dose" }, interval_h: 24, caps: { max_single: 80, max_daily: 80, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "tab", strength: 80, unit: "mg/tab", whole: true }, { form: "tab", strength: 40, unit: "mg/tab", whole: true }], rounding: "Whole tablets", flags: [], sources: ["FDA"] }
  ],
  sources: [["FDA", "Telmisartan tablets — Amneal, label effective 2023-09-30", CU_DM("20a60231-64f0-4751-aa81-6c0e64334179")], NEML_SRC],
  dose: { tagline: "Once-daily ARB; no starting change for kidney disease; never in pregnancy.", boxedTitle: "Fetal toxicity", boxed: "When pregnancy is detected, discontinue telmisartan as soon as possible. Drugs that act directly on the renin-angiotensin system can cause injury and death to the developing fetus [FDA].",
    adult: [{ ind: "Hypertension", text: "40 mg once daily (20–80 mg).", calc: ["htn"] }, { ind: "CV risk reduction", text: "80 mg once daily.", calc: ["cv"] }], child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("prazosin", {
  inn: "Prazosin", atc: "C02CA01", cls: "Alpha-1 blocker (quinazoline)",
  linked: ["terazosin", "doxazosin"],
  forms: ["Capsules 1, 2, 5 mg [FDA]."],
  moa: "Blocks post-synaptic alpha-1 receptors, relaxing arterioles and veins [FDA].",
  pk: ["Hepatic metabolism; short half-life — given 2–3 times a day [FDA]."],
  ind: { adult: ["Hypertension [FDA]."], paed: ["Not established [FDA]."] },
  adult: [["Hypertension", "Start 1 mg two or three times a day; increase slowly; usual 6–15 mg/day in divided doses; up to 20 mg/day (a few patients 40 mg/day) [FDA]."], ["Adding a diuretic or other antihypertensive", "Drop to 1–2 mg three times a day, then re-titrate [FDA]."]],
  paed: { tiers: ["Not established [FDA]."], transition: "Adults.", calcNote: "Starting dose." },
  adj: { other: "First-dose syncope: start with 1 mg (often at bedtime) and warn about standing up quickly [FDA]. With PDE-5 inhibitors start those at the lowest dose [FDA]. Intra-operative floppy iris syndrome during cataract surgery [FDA]." },
  tox: { human: "Severe hypotension, drowsiness [FDA].", animal: LD, manage: "Lie flat; fluids, then vasopressors; not dialysable [FDA]." },
  contra: ["Sensitivity to quinazolines or prazosin [FDA]."],
  ae: { common: ["Dizziness, headache, drowsiness, lack of energy, weakness, palpitations, nausea [FDA]."], serious: ["Syncope with sudden loss of consciousness, mostly after the first dose or a dose increase [FDA]", "Priapism [FDA]"] },
  monitor: ["Standing blood pressure after the first dose and each increase [FDA]."],
  local: notBT(),
  calc: [
    { drug: "prazosin", indication_id: "htn", label: "Hypertension — adult starting dose", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 1, unit: "mg", per: "dose" }, interval_h: 8, caps: { max_single: 1, max_daily: 3, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "cap", strength: 1, unit: "mg/cap" }], rounding: "Whole capsules", flags: ["Starting dose — titrate slowly to 6–15 mg/day; max usually 20 mg/day", "First dose at bedtime: risk of fainting"], sources: ["FDA"] }
  ],
  sources: [["FDA", "Prazosin hydrochloride capsules — Aurobindo, label effective 2023-04-04", CU_DM("08114092-fa12-4f58-b08e-03cadf9f726b")], NEML_SRC],
  dose: { tagline: "Alpha-blocker; first dose can cause fainting — start 1 mg at bedtime.", adult: [{ ind: "Hypertension", text: "1 mg 2–3 times a day, slowly up to 6–15 mg/day.", calc: ["htn"] }], child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("prasugrel", {
  inn: "Prasugrel", atc: "B01AC22", cls: "P2Y12 inhibitor (thienopyridine)",
  linked: ["clopidogrel", "ticagrelor", "aspirin"],
  forms: ["Tablets 5, 10 mg [FDA]."],
  moa: "Active metabolite irreversibly blocks the platelet P2Y12 ADP receptor [FDA].",
  pk: ["Prodrug; effect lasts the life of the platelet [FDA]."],
  ind: { adult: ["Acute coronary syndrome managed with PCI — to reduce thrombotic events, including stent thrombosis [FDA]."], paed: ["Not established [FDA]."] },
  adult: [["ACS with PCI", "60 mg loading dose once, then 10 mg once daily, with aspirin 75–325 mg daily [FDA]."], ["Weight under 60 kg", "Consider 5 mg once daily [FDA]."], ["Age 75 or over", "Generally not recommended except in high-risk patients (diabetes or previous MI) [FDA]."]],
  paed: { tiers: ["Not established [FDA]."], transition: "Adults.", calcNote: "Maintenance dose by weight." },
  adj: { renal: "No change [FDA].", hepatic: "No change in mild–moderate [FDA].", other: "Stop at least 7 days before surgery, including CABG [FDA]. Do not start in patients likely to need urgent CABG [FDA]." },
  tox: { human: "Bleeding [FDA].", animal: LD, manage: "Platelet transfusion may restore clotting [FDA]." },
  contra: ["Active pathological bleeding [FDA].", "Previous TIA or stroke [FDA].", "Serious hypersensitivity [FDA]."],
  ae: { common: ["Bleeding, hypertension, raised lipids, headache, back pain, dyspnoea, nausea [FDA]."], serious: ["Major and fatal bleeding, including intracranial [FDA]", "Thrombotic thrombocytopenic purpura [FDA]"] },
  monitor: ["Signs of bleeding [FDA]."],
  local: notBT("Clopidogrel 75 mg is the P2Y12 inhibitor on the NEML [BT-NEML]."),
  calc: [
    { drug: "prasugrel", indication_id: "load", label: "ACS with PCI — loading dose", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 60, unit: "mg", per: "dose" }, interval_h: null, divided_doses: 1, caps: { max_single: 60, max_daily: 60, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "tab", strength: 10, unit: "mg/tab", whole: true }], rounding: "Whole tablets", flags: ["Once only, then 10 mg daily (5 mg if under 60 kg)", "Not with previous stroke or TIA"], sources: ["FDA"] },
    { drug: "prasugrel", indication_id: "maint", label: "ACS with PCI — maintenance, 60 kg or more", route: "PO", population: pop(216, null, 60, null),
      basis: "fixed", dose: { value: 10, unit: "mg", per: "dose" }, interval_h: 24, caps: { max_single: 10, max_daily: 10, unit: "mg" }, weight_basis: "Actual body weight",
      formulations: [{ form: "tab", strength: 10, unit: "mg/tab", whole: true }], rounding: "Whole tablets", flags: ["With aspirin 75–325 mg daily", "Age 75+: generally not recommended"], sources: ["FDA"] },
    { drug: "prasugrel", indication_id: "maint_lt60", label: "ACS with PCI — maintenance, under 60 kg", route: "PO", population: pop(216, null, null, 60),
      basis: "fixed", dose: { value: 5, unit: "mg", per: "dose" }, interval_h: 24, caps: { max_single: 5, max_daily: 5, unit: "mg" }, weight_basis: "Actual body weight",
      formulations: [{ form: "tab", strength: 5, unit: "mg/tab", whole: true }], rounding: "Whole tablets", flags: ["Label: consider 5 mg under 60 kg", "With aspirin 75–325 mg daily"], sources: ["FDA"] }
  ],
  sources: [["FDA", "EFFIENT (prasugrel) tablets — Cosette, label effective 2022-09-07", CU_DM("69ea2d58-5353-4222-b61f-cab976fa7e5e")], NEML_SRC],
  dose: { tagline: "Potent antiplatelet after PCI; never after stroke/TIA; 5 mg if under 60 kg.", boxedTitle: "Bleeding risk", boxed: "Effient can cause significant, sometimes fatal, bleeding. Do not use Effient in patients with active pathological bleeding or a history of transient ischemic attack (TIA) or stroke. In patients ≥75 years of age, Effient is generally not recommended, because of the increased risk of fatal and intracranial bleeding and uncertain benefit, except in high-risk situations (patients with diabetes or a history of prior myocardial infarction [MI]) where its effect appears to be greater and its use may be considered. Do not start Effient in patients likely to undergo urgent coronary artery bypass graft surgery (CABG). When possible, discontinue Effient at least 7 days prior to any surgery. Additional risk factors for bleeding include: body weight <60 kg, propensity to bleed, concomitant use of medications that increase the risk of bleeding (e.g., warfarin, heparin, fibrinolytic therapy, chronic use of nonsteroidal anti-inflammatory drugs [NSAIDs]). Suspect bleeding in any patient who is hypotensive and has recently undergone coronary angiography, percutaneous coronary intervention (PCI), CABG, or other surgical procedures in the setting of Effient. If possible, manage bleeding without discontinuing Effient. Discontinuing Effient, particularly in the first few weeks after acute coronary syndrome, increases the risk of subsequent cardiovascular (CV) events [FDA].",
    adult: [{ ind: "ACS with PCI", text: "60 mg once, then 10 mg daily (5 mg if < 60 kg).", calc: ["load", "maint", "maint_lt60"] }], child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("ticagrelor", {
  inn: "Ticagrelor", atc: "B01AC24", cls: "P2Y12 inhibitor (reversible, cyclopentyltriazolopyrimidine)",
  linked: ["clopidogrel", "prasugrel", "aspirin"],
  forms: ["Tablets 60, 90 mg [FDA]."],
  moa: "Reversibly blocks the platelet P2Y12 ADP receptor; not a prodrug [FDA].",
  pk: ["CYP3A metabolism — avoid strong CYP3A inhibitors and inducers [FDA]."],
  ind: { adult: ["ACS or history of MI — to reduce CV death, MI and stroke [FDA].", "Coronary artery disease at high risk, no previous stroke or MI [FDA].", "Acute ischaemic stroke (NIHSS ≤ 5) or high-risk TIA [FDA]."], paed: ["Not established [FDA]."] },
  adult: [["ACS or previous MI", "180 mg loading dose, then 90 mg twice daily for the first year; after 1 year 60 mg twice daily [FDA]."], ["CAD, no previous stroke or MI", "60 mg twice daily [FDA]."], ["Acute ischaemic stroke / TIA", "180 mg loading dose, then 90 mg twice daily for up to 30 days [FDA]."], ["Aspirin", "Maintenance aspirin 75–100 mg daily; higher aspirin doses reduce effectiveness [FDA]."]],
  paed: { tiers: ["Not established [FDA]."], transition: "Adults.", calcNote: "Fixed dose." },
  adj: { renal: "No change; not studied on dialysis [UNVERIFIED-KNOWLEDGE].", hepatic: "Avoid in severe hepatic impairment [FDA].", other: "Stop 5 days before surgery when possible [FDA]. Tablets may be crushed in water or given by NG tube [FDA]." },
  tox: { human: "Bleeding [FDA].", animal: LD, manage: "Not dialysable; supportive; platelet transfusion is unlikely to help [UNVERIFIED-KNOWLEDGE]." },
  contra: ["History of intracranial haemorrhage [FDA].", "Active pathological bleeding [FDA].", "Hypersensitivity [FDA]."],
  ae: { common: ["Bleeding, dyspnoea [FDA]."], serious: ["Major and fatal bleeding [FDA]", "Bradyarrhythmia, ventricular pauses; central sleep apnoea [FDA]"] },
  monitor: ["Bleeding; breathlessness; heart rhythm if symptomatic [FDA]."],
  local: notBT("Clopidogrel 75 mg is the P2Y12 inhibitor on the NEML [BT-NEML]."),
  calc: [
    { drug: "ticagrelor", indication_id: "load", label: "ACS, MI or stroke — loading dose", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 180, unit: "mg", per: "dose" }, interval_h: null, divided_doses: 1, caps: { max_single: 180, max_daily: 180, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "tab", strength: 90, unit: "mg/tab", whole: true }], rounding: "Whole tablets", flags: ["Once only, then 90 mg twice daily (first dose 6–12 h later)"], sources: ["FDA"] },
    { drug: "ticagrelor", indication_id: "acs", label: "ACS or MI — first year", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 90, unit: "mg", per: "dose" }, interval_h: 12, caps: { max_single: 90, max_daily: 180, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "tab", strength: 90, unit: "mg/tab", whole: true }], rounding: "Whole tablets", flags: ["Aspirin 75–100 mg daily only", "Stroke/TIA: up to 30 days"], sources: ["FDA"] },
    { drug: "ticagrelor", indication_id: "long", label: "After 1 year, or CAD without previous MI/stroke", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 60, unit: "mg", per: "dose" }, interval_h: 12, caps: { max_single: 60, max_daily: 120, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "tab", strength: 60, unit: "mg/tab", whole: true }], rounding: "Whole tablets", flags: ["Aspirin 75–100 mg daily only"], sources: ["FDA"] }
  ],
  sources: [["FDA", "BRILINTA (ticagrelor) tablets — AstraZeneca (repackager listing), label effective 2024-04-08", CU_DM("1547e2b6-8858-178e-e063-6394a90abb23")], NEML_SRC],
  dose: { tagline: "Twice-daily antiplatelet; keep aspirin at 75–100 mg.", boxedTitle: "Bleeding risk", boxed: "BRILINTA, like other antiplatelet agents, can cause significant, sometimes fatal bleeding. Do not use BRILINTA in patients with active pathological bleeding or a history of intracranial hemorrhage. Do not start BRILINTA in patients undergoing urgent coronary artery bypass graft surgery (CABG). If possible, manage bleeding without discontinuing BRILINTA. Stopping BRILINTA increases the risk of subsequent cardiovascular events [FDA].",
    adult: [{ ind: "ACS / MI / stroke", text: "180 mg once, then 90 mg twice daily.", calc: ["load", "acs"] }, { ind: "After 1 year or stable CAD", text: "60 mg twice daily.", calc: ["long"] }], child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("rivaroxaban", {
  inn: "Rivaroxaban", atc: "B01AF01", cls: "Direct factor Xa inhibitor (DOAC)",
  risk: "High-alert — anticoagulants are on the ISMP list of high-alert medications [ISMP]",
  linked: ["apixaban", "dabigatran", "warfarin"],
  forms: ["Tablets 2.5, 10, 15, 20 mg; oral suspension 1 mg/mL [FDA]."],
  moa: "Directly inhibits free and clot-bound factor Xa [FDA].",
  pk: ["15 and 20 mg doses must be taken with food; about one-third excreted unchanged by the kidneys [FDA]."],
  ind: { adult: ["Stroke prevention in non-valvular AF; treatment of DVT/PE; reducing recurrence; prophylaxis after hip or knee replacement and in acutely ill medical patients; CAD or PAD (with aspirin) [FDA]."], paed: ["VTE treatment from birth (weight-based suspension/tablets); thromboprophylaxis after Fontan from 2 years [FDA]."] },
  adult: [["Non-valvular AF", "20 mg once daily with the evening meal; CrCl ≤ 50: 15 mg once daily [FDA]."], ["DVT/PE treatment", "15 mg twice daily with food for 21 days, then 20 mg once daily; avoid if CrCl < 15 [FDA]."], ["Recurrence reduction", "10 mg once daily after at least 6 months of treatment [FDA]."], ["Hip/knee replacement", "10 mg once daily (hip 35 days, knee 12 days), starting 6–10 h after surgery [FDA]."], ["Medical inpatients", "10 mg once daily for 31–39 days in total [FDA]."], ["CAD or PAD", "2.5 mg twice daily plus aspirin 75–100 mg [FDA]."]],
  paed: { tiers: ["Weight-based dosing from the label table — use the full prescribing information [FDA]."], transition: "Adult doses from 18 years.", calcNote: "Adult calculators only; child dosing is a weight table in the label." },
  adj: { renal: "AF: CrCl ≤ 50 → 15 mg daily. VTE and prophylaxis: avoid if CrCl < 15 [FDA].", hepatic: "Avoid in Child-Pugh B or C, or liver disease with coagulopathy [FDA].", other: "Avoid with combined strong CYP3A and P-gp inhibitors or inducers [FDA]. Not for prosthetic heart valves or triple-positive antiphospholipid syndrome [FDA]." },
  tox: { human: "Bleeding [FDA].", animal: LD, manage: "Andexanet alfa reverses it; activated charcoal soon after ingestion; not dialysable [FDA]." },
  contra: ["Active pathological bleeding [FDA].", "Severe hypersensitivity [FDA]."],
  ae: { common: ["Bleeding [FDA]."], serious: ["Major and fatal bleeding [FDA]", "Spinal/epidural haematoma with neuraxial anaesthesia [FDA]"] },
  monitor: ["Kidney function, haemoglobin, signs of bleeding [FDA]."],
  local: notBT("Apixaban 2.5 mg tablet is the only DOAC on the NEML [BT-NEML]."),
  calc: [
    { drug: "rivaroxaban", indication_id: "af", label: "Non-valvular AF — stroke prevention", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 20, unit: "mg", per: "dose" }, interval_h: 24, caps: { max_single: 20, max_daily: 20, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "tab", strength: 20, unit: "mg/tab", whole: true }, { form: "tab", strength: 15, unit: "mg/tab", whole: true }], rounding: "Whole tablets",
      renal: [{ crcl_min: 0, crcl_max: 50, action: "reduce_dose", set_value: 15, interval_h: 24, note: "CrCl 50 or less: 15 mg once daily" }],
      flags: ["With the evening meal", "CrCl from actual body weight"], sources: ["FDA"] },
    { drug: "rivaroxaban", indication_id: "vte", label: "DVT/PE treatment — first 21 days", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 15, unit: "mg", per: "dose" }, interval_h: 12, caps: { max_single: 15, max_daily: 30, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "tab", strength: 15, unit: "mg/tab", whole: true }], rounding: "Whole tablets",
      renal: [{ crcl_min: 0, crcl_max: 14.999, action: "avoid", note: "CrCl under 15: avoid" }],
      flags: ["Then 20 mg once daily with food", "With food"], sources: ["FDA"] },
    { drug: "rivaroxaban", indication_id: "vte_maint", label: "DVT/PE treatment — after day 21", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 20, unit: "mg", per: "dose" }, interval_h: 24, caps: { max_single: 20, max_daily: 20, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "tab", strength: 20, unit: "mg/tab", whole: true }], rounding: "Whole tablets",
      renal: [{ crcl_min: 0, crcl_max: 14.999, action: "avoid", note: "CrCl under 15: avoid" }],
      flags: ["With food; after 6 months 10 mg daily may be used to reduce recurrence"], sources: ["FDA"] },
    { drug: "rivaroxaban", indication_id: "proph", label: "VTE prophylaxis (hip/knee surgery, medical inpatients)", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 10, unit: "mg", per: "dose" }, interval_h: 24, caps: { max_single: 10, max_daily: 10, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "tab", strength: 10, unit: "mg/tab", whole: true }], rounding: "Whole tablets",
      renal: [{ crcl_min: 0, crcl_max: 14.999, action: "avoid", note: "CrCl under 15: avoid" }],
      flags: ["Hip 35 days, knee 12 days, medical 31–39 days", "Start 6–10 h after surgery"], sources: ["FDA"] },
    { drug: "rivaroxaban", indication_id: "cad", label: "CAD or PAD (with aspirin)", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 2.5, unit: "mg", per: "dose" }, interval_h: 12, caps: { max_single: 2.5, max_daily: 5, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "tab", strength: 2.5, unit: "mg/tab", whole: true }], rounding: "Whole tablets", flags: ["Plus aspirin 75–100 mg daily", "No kidney adjustment"], sources: ["FDA"] }
  ],
  sources: [["Harriet Lane", "The Harriet Lane Handbook, 23rd ed. (Johns Hopkins Hospital; Elsevier 2023) — Chapter 30 Formulary and Chapter 31 Drugs in Kidney Failure; children's doses checked Dec 2026", ""], ["FDA", "XARELTO (rivaroxaban) tablets and oral suspension — Janssen, label effective 2026-09-10", CU_DM("10db92f9-2300-4a80-836b-673e1ae91610")], ISMP_SRC, NEML_SRC],
  dose: { tagline: "Once-daily DOAC — 15/20 mg with food; dose by indication and CrCl.", boxedTitle: "Premature discontinuation increases thrombotic risk; spinal/epidural haematoma", boxed: "A. Premature discontinuation of XARELTO increases the risk of thrombotic events Premature discontinuation of any oral anticoagulant, including XARELTO, increases the risk of thrombotic events. If anticoagulation with XARELTO is discontinued for a reason other than pathological bleeding or completion of a course of therapy, consider coverage with another anticoagulant. B. Spinal/epidural hematoma Epidural or spinal hematomas have occurred in patients treated with XARELTO who are receiving neuraxial anesthesia or undergoing spinal puncture. These hematomas may result in long-term or permanent paralysis. Consider these risks when scheduling patients for spinal procedures. Factors that can increase the risk of developing epidural or spinal hematomas in these patients include: use of indwelling epidural catheters concomitant use of other drugs that affect hemostasis, such as non-steroidal anti-inflammatory drugs (NSAIDs), platelet inhibitors, other anticoagulants a history of traumatic or repeated epidural or spinal punctures a history of spinal deformity or spinal surgery optimal timing between the administration of XARELTO and neuraxial procedures is not known. Monitor patients frequently for signs and symptoms of neurological impairment. If neurological compromise is noted, urgent treatment is necessary. Consider the benefits and risks before neuraxial intervention in patients anticoagulated or to be anticoagulated for thromboprophylaxis [FDA].",
    adult: [{ ind: "AF", text: "20 mg daily (CrCl ≤ 50: 15 mg).", calc: ["af"] }, { ind: "DVT/PE", text: "15 mg twice daily × 21 days, then 20 mg daily.", calc: ["vte", "vte_maint"] }, { ind: "Prophylaxis", text: "10 mg daily.", calc: ["proph"] }, { ind: "CAD/PAD", text: "2.5 mg twice daily with aspirin.", calc: ["cad"] }],
    child: [{ ind: "VTE", text: "Weight-based — see the FDA label table." }] }
});

FDB_M("sacubitril-valsartan", {
  inn: "Sacubitril + valsartan", atc: "C09DX04", cls: "Angiotensin receptor–neprilysin inhibitor (ARNI)",
  linked: ["valsartan", "enalapril"],
  forms: ["Tablets 24/26 mg, 49/51 mg, 97/103 mg (sacubitril/valsartan); oral pellets [FDA]."],
  moa: "Sacubitril blocks neprilysin (raising natriuretic peptides); valsartan blocks the AT1 receptor [FDA].",
  pk: ["Twice daily [FDA]."],
  ind: { adult: ["Chronic heart failure — to reduce CV death and HF hospitalisation; most benefit with reduced ejection fraction [FDA]."], paed: ["Symptomatic HF with systemic left ventricular systolic dysfunction from 1 year [FDA]."] },
  adult: [["Heart failure", "Start 49/51 mg twice daily; double every 2–4 weeks to the target 97/103 mg twice daily as tolerated [FDA]."], ["Start at 24/26 mg twice daily", "Not on an ACE inhibitor/ARB or on low doses; severe kidney impairment (eGFR < 30); moderate liver impairment [FDA]."], ["Switching from an ACE inhibitor", "Allow 36 hours between the last ACE-inhibitor dose and the first dose [FDA]."]],
  paed: { tiers: ["From 1 year: weight-based dosing from the label table [FDA]."], transition: "Adult doses at adult weight per label.", calcNote: "No calculator — tablet strengths are paired doses; use the text." },
  adj: { renal: "eGFR < 30: start 24/26 mg twice daily [FDA].", hepatic: "Moderate: start 24/26 mg twice daily; severe: not recommended [FDA].", pregnancy: "Stop as soon as pregnancy is found [FDA]." },
  tox: { human: "Hypotension [FDA].", animal: LD, manage: "Supportive; unlikely to be dialysed (protein-bound) [FDA]." },
  contra: ["Hypersensitivity; history of angioedema with an ACE inhibitor or ARB [FDA].", "Within 36 hours of an ACE inhibitor [FDA].", "With aliskiren in diabetes [FDA]."],
  ae: { common: ["Hypotension, hyperkalaemia, cough, dizziness, kidney failure [FDA]."], serious: ["Angioedema (more in Black patients) [FDA]", "Hyperkalaemia, worsening kidney function [FDA]"] },
  monitor: ["Blood pressure, potassium, creatinine [FDA]."],
  local: notBT(),
  calc: [],
  sources: [["FDA", "ENTRESTO (sacubitril and valsartan) tablets and pellets — Novartis, label effective 2026-11-20", CU_DM("000dc81d-ab91-450c-8eae-8eb74e72296f")], NEML_SRC],
  dose: { tagline: "Heart failure ARNI — start 49/51 mg twice daily; 36 h gap after an ACE inhibitor.", boxedTitle: "Fetal toxicity", boxed: "When pregnancy is detected, discontinue ENTRESTO as soon as possible. Drugs that act directly on the renin-angiotensin system can cause injury and death to the developing fetus [FDA].",
    adult: [{ ind: "Heart failure", text: "49/51 mg twice daily → target 97/103 mg twice daily (start 24/26 mg if ACE-i/ARB-naive, eGFR < 30 or moderate liver disease)." }], child: [{ ind: "Heart failure ≥ 1 y", text: "Weight-based — see the FDA label table." }] }
});

})();
/* Brands (PharmEasy India, MedEx Bangladesh), 9 Dec */
(function(){ const B = {"telmisartan":{"IN":[["Truetel","Avighna Medicare Pvt Ltd","Truetel 40Mg Strip Of 15 Tablets"],["Telma","Glenmark Pharmaceuticals","Telma 40Mg Strip Of 30 Tablets"],["Telmikind","Mankind Pharmaceuticals Ltd","Telmikind 40Mg Strip Of 15 Tablets"]],"BD":[],"src":["https://pharmeasy.in/online-medicine-order/truetel-40mg-strip-of-15-tablets-3024032","https://pharmeasy.in/online-medicine-order/telma-40mg-strip-of-30-tablets-12024","https://pharmeasy.in/online-medicine-order/telmikind-40mg-strip-of-15-tablets-4710128"]},"prazosin":{"IN":[["Prazopress","Sun Pharma","Prazopress Xl 5Mg Strip Of 30 Tablets"],["Renopress Xl","La Renon Healthcare Pvt Ltd","Renopress Xl 5Mg Strip Of 10 Tablets"],["Prazopill","Intas Pharmaceuticals Ltd","Prazopill Xl 5Mg Strip Of 30 Tablets"]],"BD":[["Razosin ER","Popular Pharmaceuticals PLC","5 mg"],["Alphalok XR","Opsonin Pharma Ltd","5 mg"],["Alphalok","Opsonin Pharma Ltd","2 mg"]],"src":["https://pharmeasy.in/online-medicine-order/prazopress-xl-5mg-strip-of-30-tablets-174427","https://pharmeasy.in/online-medicine-order/renopress-xl-5mg-16115","https://pharmeasy.in/online-medicine-order/prazopill-xl-5mg-tablet-30-s-232175","https://medex.com.bd/brands/34305/razosin-er-5-mg-xr-tablet","https://medex.com.bd/brands/31618/alphalok-xr-5-mg-xr-tablet"]},"prasugrel":{"IN":[["Prasunol","Knoll Healthcare Pvt Ltd","Prasunol 10Mg Strip Of 10 Tablets"],["Prax","Torrent Pharmaceuticals Ltd","Prax 5Mg Strip Of 10 Tablets"],["Prasusafe","Msn Laboratories","Prasusafe 10Mg Strip Of 10 Tablets"]],"BD":[["Efirel","Opsonin Pharma Ltd","5 mg"],["Prapid","Drug International Ltd","5 mg"],["Prasulet","Beacon Pharmaceuticals PLC","5 mg"]],"src":["https://pharmeasy.in/online-medicine-order/prasunol-10mg-strip-of-10-tablets-191836","https://pharmeasy.in/online-medicine-order/prax-5mg-tablet-27090","https://pharmeasy.in/online-medicine-order/prasusafe-10mg-tablet-20371","https://medex.com.bd/brands/3254/efirel-5-mg-tablet","https://medex.com.bd/brands/3260/prapid-5-mg-tablet","https://medex.com.bd/brands/3262/prasulet-5-mg-tablet"]},"ticagrelor":{"IN":[["Ticasmart","Healing Pharma India Pvt Ltd","Ticasmart 90Mg Strip Of 10 Tablets"],["Ticaford","Leeford Healthcare Ltd","Ticaford 90Mg Strip Of 14 Tablets"],["Axcer","Sun Pharma","Axcer 90Mg Bottle Of 180 Tablets"]],"BD":[["Ticarel","Incepta Pharmaceuticals Ltd","60 mg"],["Ticalet","Popular Pharmaceuticals PLC","90 mg"],["Axcer","Sun Pharmaceutical (Bangladesh) Ltd","90 mg"]],"src":["https://pharmeasy.in/online-medicine-order/ticasmart-90mg-strip-of-10-tablets-3784300","https://pharmeasy.in/online-medicine-order/ticaford-90mg-strip-of-14-tablets-3827164","https://pharmeasy.in/online-medicine-order/axcer-90mg-bottle-of-120-60-free-tablets-215968","https://medex.com.bd/brands/32258/ticarel-60-mg-tablet","https://medex.com.bd/brands/40043/ticalet-90-mg-tablet","https://medex.com.bd/brands/39783/axcer-90-mg-tablet"]},"rivaroxaban":{"IN":[["Rivaban","Lupin","Rivaban 10Mg Strip Of 10 Tablets"],["Xarelto","Bayer Zydus Pharma","Xarelto 2.5Mg Strip Of 14 Tablets"],["Ricosprin","Usv Pvt Ltd","Ricosprin 2.5Mg Strip Of 15 Tablets"]],"BD":[["Xarelta","Opsonin Pharma Ltd","10 mg"],["Rivosis","Beacon Pharmaceuticals PLC","10 mg"],["Varox","Drug International Ltd","10 mg"]],"src":["https://pharmeasy.in/online-medicine-order/rivaban-10mg-strip-of-10-tablets-4027458","https://pharmeasy.in/online-medicine-order/xarelto-2-5mg-tab-14-s-222758","https://pharmeasy.in/online-medicine-order/ricosprin-2-5mg-strip-of-15-tablets-3509448","https://medex.com.bd/brands/30972/xarelta-10-mg-tablet","https://medex.com.bd/brands/30980/rivosis-10-mg-tablet","https://medex.com.bd/brands/31164/varox-10-mg-tablet"]}};
  Object.entries(B).forEach(([id,b]) => { if (window.FDB && window.FDB[id] && !((window.FDB[id].brands||{}).IN||[]).length) window.FDB[id].brands = b; }); })();
