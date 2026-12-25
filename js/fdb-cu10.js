/* Clinical Disease Guide — Drug monograph database, batch CU-10 (9 Dec 2026): terbutaline, testosterone, timolol, ritonavir, rituximab.
   Wrongly deferred earlier ("no current FDA label" was a lookup failure). Sources: FDA labels (DailyMed set IDs below).
   Same rules as js/fdb-a2.js. Uses FDB_M from js/fdb-a2.js (must load after it). */
(function () { // CU-10 scope
const NEML_SRC = ["BT-NEML", "National Essential Medicines List 2025 — Ministry of Health, Bhutan", ""];
const ISMP_SRC = ["ISMP", "ISMP list of high-alert medications in acute care settings — ISMP/ECRI", "https://home.ecri.org/blogs/guidance-insights-tools/high-alert-medications-in-acute-care-settings"];
const CU_DM = id => "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=" + id;
const notBT = (alt) => ({ neml: "Not on the Bhutan NEML 2025 [BT-NEML]." + (alt ? " " + alt : ""), strengths: "Not available through the Bhutan formulary.", stg: "Not in Bhutan STG 2024 [BT-STG]." });
const LD = "Animal LD50: Not established in primary source. [NEP]";
const ADULT = { min_age_months: 216, max_age_months: null, min_weight_kg: null, max_weight_kg: null };
const pop = (a, b, w1, w2) => ({ min_age_months: a, max_age_months: b, min_weight_kg: w1, max_weight_kg: w2 });

FDB_M("terbutaline", {
  inn: "Terbutaline", atc: "R03CC03", cls: "Beta-2 adrenergic agonist (bronchodilator)",
  linked: ["salbutamol", "aminophylline", "ipratropium-bromide"],
  forms: ["Tablets 2.5, 5 mg [FDA].", "Injection 1 mg/mL (1 mL vial), subcutaneous only [FDA]."],
  moa: "Stimulates beta-2 receptors, relaxing bronchial smooth muscle [FDA].",
  pk: ["Oral elimination half-life about 3–5 h [FDA]."],
  ind: { adult: ["Prevention and reversal of bronchospasm in asthma, bronchitis and emphysema — tablets age 12+ [FDA].", "Injection: reversal of bronchospasm [FDA]."], paed: ["Tablets: 12–15 years at a lower dose; not recommended under 12 years [FDA]."] },
  adult: [["Bronchospasm (oral)", "5 mg three times daily at about 6-hourly intervals while awake; 2.5 mg three times daily if side effects; max 15 mg/24 h [FDA]."], ["Acute bronchospasm (SC)", "0.25 mg subcutaneously into the lateral deltoid; repeat 0.25 mg after 15–30 min if needed; max 0.5 mg in 4 h [FDA]."]],
  paed: { tiers: ["12–15 years: 2.5 mg three times daily, max 7.5 mg/24 h (oral) [FDA].", "Under 12 years: not recommended [FDA].", "12 years and under, oral: start 0.05 mg/kg every 8 h, up to 0.15 mg/kg every 8 h or 5 mg/day (Harriet Lane)", "Severe asthma, SC: 0.005–0.01 mg/kg (maximum 0.4 mg) every 15–20 min for 3 doses (Harriet Lane)"], transition: "Adult dose from 15 years.", calcNote: "Fixed doses." },
  adj: { pregnancy: "Must not be used for tocolysis — oral never; injection never beyond 48–72 h (boxed) [FDA].", other: "Needing more doses than usual signals worsening asthma — reassess and consider corticosteroids [FDA]. Caution in heart disease, hypertension, diabetes, hyperthyroidism, seizures [FDA]." },
  tox: { human: "Tachycardia, arrhythmia, tremor, hypokalaemia, hyperglycaemia, seizures [UNVERIFIED-KNOWLEDGE].", animal: "Median subcutaneous lethal dose in adult rats about 165 mg/kg [FDA].", manage: "Supportive; a cardioselective beta-blocker may be considered with great caution in asthma [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Tocolysis (oral, any; injection, prolonged beyond 48–72 h) [FDA].", "Hypersensitivity to sympathomimetic amines [FDA]."],
  ae: { common: ["Tremor, nervousness, palpitations, tachycardia, headache, dizziness, nausea [FDA]."], serious: ["Arrhythmia, myocardial ischaemia, pulmonary oedema (especially in pregnancy) [FDA]", "Hypokalaemia; hyperglycaemia; paradoxical bronchospasm [FDA]"] },
  monitor: ["Heart rate, potassium and glucose with repeated or parenteral doses; asthma control [FDA]."],
  local: notBT("Salbutamol inhaler, nebuliser solution and tablets are the NEML beta-agonists [BT-NEML]."),
  calc: [
    { drug: "terbutaline", indication_id: "po", label: "Bronchospasm — adult 5 mg three times daily", route: "PO", population: pop(180, null, null, null),
      basis: "fixed", dose: { value: 5, unit: "mg", per: "dose" }, interval_h: 6, divided_doses: 3, caps: { max_single: 5, max_daily: 15, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "tab", strength: 5, unit: "mg/tab" }, { form: "tab", strength: 2.5, unit: "mg/tab" }], rounding: "Whole tablets", flags: ["Three doses while awake, about 6 h apart", "2.5 mg three times daily if side effects"], sources: ["FDA"] },
    { drug: "terbutaline", indication_id: "po12", label: "Bronchospasm — 12–15 years 2.5 mg three times daily", route: "PO", population: pop(144, 179.99, null, null),
      basis: "fixed", dose: { value: 2.5, unit: "mg", per: "dose" }, interval_h: 6, divided_doses: 3, caps: { max_single: 2.5, max_daily: 7.5, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "tab", strength: 2.5, unit: "mg/tab" }], rounding: "Whole tablets", flags: ["Max 7.5 mg in 24 h"], sources: ["FDA"] },
    { drug: "terbutaline", indication_id: "sc", label: "Acute bronchospasm — 0.25 mg SC", route: "SC", population: pop(144, null, null, null),
      basis: "fixed", dose: { value: 0.25, unit: "mg", per: "dose" }, interval_h: null, divided_doses: 1, caps: { max_single: 0.25, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "inj", strength: 1, unit: "mg/mL" }], rounding: "To 0.05 mL", flags: ["Repeat once after 15–30 min if needed; max 0.5 mg in 4 h", "Subcutaneous only — not IV", "Never for prolonged tocolysis"], sources: ["FDA"] }
  ],
  sources: [["Harriet Lane", "The Harriet Lane Handbook, 23rd ed. (Johns Hopkins Hospital; Elsevier 2023) — Chapter 30 Formulary and Chapter 31 Drugs in Kidney Failure; children's doses checked Dec 2026", ""], ["FDA", "Terbutaline sulfate tablets — ANI (NDA017849), label effective 2026-12-04", CU_DM("d810a15b-3e10-4f6c-a36e-8ddecbaba9c3")], ["FDA", "Terbutaline sulfate injection 1 mg/mL — Hikma (ANDA078630), label effective 2020-10-01", CU_DM("0f4d3249-e022-40b6-b93d-f605e8522207")], NEML_SRC],
  dose: { tagline: "Beta-2 agonist — 0.25 mg SC for acute bronchospasm; 5 mg tablets three times daily; never for tocolysis.",
    boxedTitle: "Not for tocolysis (oral) / prolonged tocolysis (injection)",
    boxed: "Oral terbutaline sulfate has not been approved for and should not be used for acute or maintenance tocolysis. In particular, terbutaline sulfate should not be used for maintenance tocolysis in the outpatient or home setting. Terbutaline sulfate injection has not been approved and should not be used for prolonged tocolysis (beyond 48-72 hours). Serious adverse reactions, including death, have been reported after administration of terbutaline sulfate to pregnant women. In the mother, these adverse reactions include increased heart rate, transient hyperglycemia, hypokalemia, cardiac arrhythmias, pulmonary edema and myocardial ischemia. Increased fetal heart rate and neonatal hypoglycemia may occur as a result of maternal administration. [FDA].",
    adult: [{ ind: "Acute bronchospasm", text: "0.25 mg SC; repeat once in 15–30 min (max 0.5 mg/4 h).", calc: ["sc"] }, { ind: "Maintenance (oral)", text: "5 mg three times daily (max 15 mg/day).", calc: ["po"] }],
    child: [{ ind: "12–15 y (oral)", text: "2.5 mg three times daily (max 7.5 mg/day).", calc: ["po12"] }, { ind: "< 12 y", text: "Not recommended." }, { ind: "Oral, 12 years and under (Harriet Lane)", text: "0.05 mg/kg every 8 h, up to 0.15 mg/kg (max 5 mg/day) (Harriet Lane)." }, { ind: "Severe asthma, SC", text: "0.005–0.01 mg/kg (max 0.4 mg) every 15–20 min × 3 (Harriet Lane)." }] }
});

FDB_M("testosterone", {
  inn: "Testosterone", atc: "G03BA03", cls: "Androgen",
  linked: ["nandrolone"],
  forms: ["Testosterone cypionate injection 100 mg/mL (Depo-Testosterone), 200 mg/mL (Azmiro prefilled syringe) [FDA].", "Testosterone gel 1%: pump 12.5 mg per actuation; packets 25 mg and 50 mg [FDA]."],
  moa: "Replaces endogenous testosterone, the main male androgen [FDA].",
  pk: ["Cypionate IM half-life about 8 days [FDA].", "Injectable testosterone products are not interchangeable mg for mg [FDA]."],
  ind: { adult: ["Testosterone replacement in males with primary or hypogonadotropic hypogonadism (congenital or acquired) [FDA]."], paed: ["Cypionate: delayed puberty / induction of puberty in hypogonadal males (specialist) [FDA]. Gel: not for under 18 [FDA]."] },
  adult: [["Hypogonadism — cypionate IM", "50–400 mg deep IM (gluteal) every 2–4 weeks, individualised [FDA]."], ["Hypogonadism — 1% gel", "50 mg once daily in the morning to shoulders/upper arms/abdomen; adjust by serum testosterone to 75 or 100 mg (or down to 25 mg) [FDA]."], ["Before starting", "Confirm low morning testosterone on at least 2 separate days [FDA]."]],
  paed: { tiers: ["Puberty induction: dose by specialist according to chronological and bone age [FDA].", "Gel: safety in under 18 not established [FDA]."], transition: "Adult dosing in adult males.", calcNote: "Fixed doses." },
  adj: { pregnancy: "Contraindicated in pregnancy; can virilise a female fetus [FDA].", other: "Can reduce sperm count; diabetics may need less insulin; raises warfarin effect — check INR [FDA]." },
  tox: { human: "One reported acute overdose (testosterone up to 11,400 ng/dL) caused a stroke [FDA].", animal: LD, manage: "Stop; supportive; treat polycythaemia [FDA]." },
  contra: ["Breast cancer in men; known or suspected prostate cancer [FDA].", "Pregnancy [FDA].", "Hypersensitivity [FDA].", "Cypionate: serious cardiac, liver or kidney disease [FDA]."],
  ae: { common: ["Acne, injection-site pain, raised haematocrit, raised PSA, gynaecomastia [FDA]."], serious: ["Polycythaemia; venous thromboembolism; BP rise [FDA]", "Worsening BPH; possible prostate cancer growth; sleep apnoea; oedema in heart, kidney or liver disease; abuse and dependence [FDA]", "Children: early bone maturation; secondary virilisation from contact with gel [FDA]"] },
  monitor: ["Serum testosterone; haematocrit (withhold if raised); PSA and prostate check; BP; lipids [FDA]."],
  local: notBT(),
  calc: [
    { drug: "testosterone", indication_id: "cyp", label: "Hypogonadism — cypionate 50–400 mg IM every 2–4 weeks", route: "IM", population: ADULT,
      basis: "fixed", dose: { value: 50, value_max: 400, unit: "mg", per: "dose" }, interval_h: null, divided_doses: 1, caps: { max_single: 400, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "inj", strength: 100, unit: "mg/mL" }, { form: "inj", strength: 200, unit: "mg/mL" }], rounding: "To 0.1 mL", flags: ["Every 2–4 weeks, deep gluteal IM", "Products not interchangeable mg for mg"], sources: ["FDA"] },
    { drug: "testosterone", indication_id: "gel", label: "Hypogonadism — 1% gel 50 mg daily", route: "Topical", population: ADULT,
      basis: "fixed", dose: { value: 50, unit: "mg", per: "dose" }, interval_h: 24, caps: { max_single: 100, max_daily: 100, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "gel pump", strength: 12.5, unit: "mg/actuation" }, { form: "gel packet", strength: 50, unit: "mg/packet" }], rounding: "Whole actuations or packets", flags: ["Each morning; wash hands, cover site", "Titrate 25–100 mg by serum testosterone"], sources: ["FDA"] }
  ],
  sources: [["FDA", "DEPO-TESTOSTERONE (testosterone cypionate) injection — relabeller listing (ANDA085635), label effective 2025-08-27", CU_DM("2f72be32-ede6-44d9-88a0-0653b53a3e47")], ["FDA", "AZMIRO (testosterone cypionate) injection — Azurity (NDA216318), label effective 2025-07-25", CU_DM("235b5625-570d-3fba-e063-6394a90aa2d1")], ["FDA", "Testosterone gel 1% — Bryant Ranch repackager (ANDA212984), label effective 2026-04-07", CU_DM("353de205-d642-4f26-875b-b9ea4707a755")], NEML_SRC],
  dose: { tagline: "Male hypogonadism only after two low morning levels — cypionate 50–400 mg IM every 2–4 weeks or 1% gel 50 mg daily.",
    boxedTitle: "Gel: secondary exposure of children",
    boxed: "Virilization has been reported in children who were secondarily exposed to testosterone gel. Children should avoid contact with unwashed or unclothed application sites in men using testosterone gel. Healthcare providers should advise patients to strictly adhere to recommended instructions for use. [FDA].",
    adult: [{ ind: "Cypionate IM", text: "50–400 mg every 2–4 weeks.", calc: ["cyp"] }, { ind: "1% gel", text: "50 mg each morning; titrate 25–100 mg.", calc: ["gel"] }],
    child: [{ ind: "Delayed puberty", text: "Specialist dosing by age and bone age." }] }
});

FDB_M("timolol", {
  inn: "Timolol", atc: "S01ED01", cls: "Non-selective beta-blocker (eye drops; oral tablets)",
  linked: ["timolol-eye", "latanoprost", "propranolol", "atenolol"],
  forms: ["Eye drops 0.25%, 0.5% [FDA].", "Tablets 5, 10, 20 mg (timolol maleate) [FDA]."],
  moa: "Lowers aqueous humour production (eye); blocks beta-1 and beta-2 receptors (systemic) [FDA].",
  pk: ["Plasma half-life about 4 h [FDA].", "Eye drops are absorbed systemically — same adverse effects as oral beta-blockers can occur [FDA]."],
  ind: { adult: ["Raised intraocular pressure: ocular hypertension, open-angle glaucoma (drops) [FDA].", "Hypertension; reduce death and reinfarction after MI; migraine prevention (tablets) [FDA]."], paed: ["Not established [FDA]."] },
  adult: [["Glaucoma / ocular hypertension", "1 drop 0.25% twice daily; increase to 0.5% twice daily if needed; once daily if pressure controlled; more than 0.5% twice daily adds nothing [FDA]."], ["Hypertension", "10 mg twice daily; usual 20–40 mg/day; max 60 mg/day in 2 doses; at least 7 days between increases [FDA]."], ["After MI", "10 mg twice daily long term [FDA]."], ["Migraine prevention", "10 mg twice daily; may give 20 mg once daily; range 10–30 mg/day; stop if no benefit after 6–8 weeks at max dose [FDA]."]],
  paed: { tiers: ["Not established [FDA]."], transition: "Adults.", calcNote: "Drops are not weight-based." },
  adj: { pregnancy: "Weigh benefit; breastfeeding: potential for serious infant reactions [FDA].", other: "Can mask hypoglycaemia and thyrotoxicosis; withdraw oral therapy gradually [FDA]." },
  tox: { human: "Bronchospasm, hypotension, bradycardia, acute heart failure [FDA].", animal: "LD50: female mouse 1,190 mg/kg; female rat 900 mg/kg (as maleate) [PubChem].", manage: "Supportive; atropine for bradycardia; bronchodilators [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Asthma or history of asthma; severe COPD [FDA].", "Sinus bradycardia; 2nd/3rd-degree AV block; overt heart failure; cardiogenic shock [FDA].", "Hypersensitivity [FDA]."],
  ae: { common: ["Eye burning or stinging; blurred vision [FDA].", "Tablets: fatigue, bradycardia, dizziness [FDA]."], serious: ["Bronchospasm (deaths in asthma) and cardiac failure even from eye drops [FDA]", "Heart block; masked hypoglycaemia; worsening myasthenia [FDA]"] },
  monitor: ["Intraocular pressure about 4 weeks after starting; pulse and BP; breathing in COPD [FDA]."],
  local: { neml: "Timolol maleate 0.5% eye drops (5 mL) — NEML 2025, ophthalmologist [BT-NEML].", strengths: "0.5% eye drops.", stg: "Not in Bhutan STG 2024 [BT-STG]." },
  calc: [
    { drug: "timolol", indication_id: "htn", label: "Hypertension / post-MI — 10 mg twice daily", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 10, unit: "mg", per: "dose" }, interval_h: 12, caps: { max_daily: 60, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "tab", strength: 10, unit: "mg/tab" }, { form: "tab", strength: 5, unit: "mg/tab" }, { form: "tab", strength: 20, unit: "mg/tab" }], rounding: "Whole or half tablets (scored)", flags: ["HTN: usual 20–40 mg/day, max 60 mg/day; ≥ 7 days between increases", "Migraine: 10–30 mg/day"], sources: ["FDA"] }
  ],
  sources: [["FDA", "BETIMOL (timolol) ophthalmic solution — Thea (NDA020439), label effective 2025-06-27", CU_DM("3ae775f4-340c-4bf4-aa49-8a31daba0f8b")], ["FDA", "Timolol maleate tablets — Rising (ANDA207556), label effective 2024-06-11", CU_DM("0bc40b2c-65eb-4095-87e6-4752d5b19a3a")], ["PubChem", "Timolol — Non-Human Toxicity Values, PubChem (NLM)", "https://pubchem.ncbi.nlm.nih.gov/compound/Timolol"], NEML_SRC],
  dose: { tagline: "Non-selective beta-blocker — tablets 10 mg twice daily for BP, post-MI and migraine; eye drops for glaucoma (see Timolol eye drops).",
    adult: [{ ind: "Glaucoma", text: "1 drop 0.25–0.5% twice daily; press inner corner of eye 1–2 min." }, { ind: "Hypertension / post-MI", text: "10 mg twice daily (max 60 mg/day).", calc: ["htn"] }, { ind: "Migraine prevention", text: "10 mg twice daily (10–30 mg/day)." }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("ritonavir", {
  inn: "Ritonavir", atc: "J05AE03", cls: "HIV protease inhibitor; CYP3A pharmacokinetic booster",
  linked: ["lopinavir-ritonavir", "atazanavir", "darunavir"],
  forms: ["Tablets 100 mg (swallow whole) [FDA].", "Oral powder 100 mg packets [FDA]."],
  moa: "Inhibits HIV-1 protease; strongly inhibits CYP3A, so low doses raise levels of other protease inhibitors [FDA].",
  pk: ["Half-life 3–5 h [FDA].", "Take with meals [FDA].", "Strong CYP3A inhibitor — many dangerous interactions (sedatives, antiarrhythmics, ergots, statins, some steroids) [FDA]."],
  ind: { adult: ["HIV-1 infection with other antiretrovirals — mainly at low dose as a booster [FDA]."], paed: ["HIV-1 infection, older than 1 month [FDA]."] },
  adult: [["Full-dose treatment (rare)", "Start ≥ 300 mg twice daily, increase by 100 mg twice daily every 2–3 days to 600 mg twice daily with meals [FDA]."], ["As a booster", "Reduced dose as stated in the partner protease inhibitor's label (atazanavir, darunavir, fosamprenavir, saquinavir, tipranavir) [FDA]."]],
  paed: { tiers: ["Older than 1 month: start 250 mg/m² twice daily, increase by 50 mg/m² every 2–3 days to 350–400 mg/m² twice daily; never above 600 mg twice daily [FDA].", "Oral powder only for 100 mg steps [FDA]."], transition: "Adult dose when the BSA dose reaches 600 mg.", calcNote: "mg/m² — needs height." },
  adj: { hepatic: "Hepatotoxicity — fatalities; caution in hepatitis or raised enzymes [FDA].", pregnancy: "Pregnancy registry; do not breastfeed (HIV) [FDA].", other: "Pancreatitis, lipid rise, PR prolongation, diabetes onset [FDA]." },
  tox: { human: "Limited data; paraesthesia reported at 1,500 mg/day [FDA].", animal: LD, manage: "Supportive; not removed by dialysis [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Co-administration with drugs highly dependent on CYP3A for clearance or strong CYP3A inducers (see label list) [FDA].", "Hypersensitivity (TEN, SJS, anaphylaxis) [FDA]."],
  ae: { common: ["Nausea, vomiting, diarrhoea, abdominal pain, taste change, circumoral and peripheral paraesthesia, fatigue, rash [FDA]."], serious: ["Life-threatening drug interactions [FDA]", "Hepatotoxicity; pancreatitis; allergic reactions; PR prolongation and heart block; hyperlipidaemia; diabetes; fat redistribution; immune reconstitution [FDA]"] },
  monitor: ["Liver tests, lipids, glucose; review all co-medications at every visit [FDA]."],
  local: { neml: "Lopinavir 200 mg + ritonavir 50 mg tablets and lopinavir/ritonavir oral solution are on the NEML; ritonavir alone is not [BT-NEML].", strengths: "Fixed-dose lopinavir/ritonavir only.", stg: "Not in Bhutan STG 2024 [BT-STG]." },
  calc: [
    { drug: "ritonavir", indication_id: "adult", label: "Full-dose HIV treatment — target 600 mg twice daily", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 600, unit: "mg", per: "dose" }, interval_h: 12, caps: { max_single: 600, max_daily: 1200, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "tab", strength: 100, unit: "mg/tab", whole: true }], rounding: "Whole tablets", flags: ["Start ≥ 300 mg twice daily, +100 mg twice daily every 2–3 days", "Booster doses are lower — see the partner drug", "With meals"], sources: ["FDA"] },
    { drug: "ritonavir", indication_id: "child", label: "Child > 1 month — 350–400 mg/m² twice daily", route: "PO", population: pop(1, 215.99, null, null),
      basis: "mg_per_m2", dose: { value: 350, value_max: 400, unit: "mg", per: "dose" }, interval_h: 12, caps: { max_single: 600, unit: "mg" }, weight_basis: "actual",
      formulations: [{ form: "oral powder", strength: 100, unit: "mg/packet" }, { form: "tab", strength: 100, unit: "mg/tab", whole: true }], rounding: "Round to 100 mg steps (powder)", flags: ["Start 250 mg/m² twice daily, +50 mg/m² every 2–3 days", "Max 600 mg twice daily"], sources: ["FDA"] }
  ],
  sources: [["FDA", "NORVIR (ritonavir) tablets and oral powder — AbbVie (NDA022417, NDA209512), label effective 2026-07-23", CU_DM("2849298e-de6e-47bb-8194-56e075b33fc3")], NEML_SRC],
  dose: { tagline: "Mostly a low-dose booster for other HIV protease inhibitors — check every co-medication.",
    boxedTitle: "Drug–drug interactions leading to serious or life-threatening reactions",
    boxed: "Co-administration of NORVIR with several classes of drugs including sedative hypnotics, antiarrhythmics, or ergot alkaloid preparations may result in potentially serious and/or life-threatening adverse events due to possible effects of NORVIR on the hepatic metabolism of certain drugs. Review medications taken by patients prior to prescribing NORVIR or when prescribing other medications to patients already taking NORVIR. [FDA].",
    adult: [{ ind: "Booster", text: "Dose per partner protease inhibitor label." }, { ind: "Full dose", text: "Titrate to 600 mg twice daily.", calc: ["adult"] }],
    child: [{ ind: "> 1 month", text: "350–400 mg/m² twice daily (max 600 mg).", calc: ["child"] }] }
});

FDB_M("rituximab", {
  inn: "Rituximab", atc: "L01FA01", cls: "Anti-CD20 monoclonal antibody",
  risk: "High-alert medication (antineoplastic agent) [ISMP]",
  linked: ["cyclophosphamide", "bendamustine", "methotrexate", "prednisolone", "ocrelizumab"],
  forms: ["Concentrate for IV infusion 10 mg/mL — 100 mg/10 mL and 500 mg/50 mL vials (Rituxan and biosimilars) [FDA]."],
  moa: "Binds CD20 on B lymphocytes and kills them by complement and antibody-dependent cytotoxicity [FDA].",
  pk: ["Median terminal half-life about 22 days (NHL) [FDA].", "No formal interaction studies [FDA]."],
  ind: { adult: ["CD20+ B-cell non-Hodgkin lymphoma; CLL (with fludarabine–cyclophosphamide) [FDA].", "Rheumatoid arthritis (with methotrexate); GPA and MPA; pemphigus vulgaris [FDA]."], paed: ["Mature B-cell NHL / B-AL (≥ 6 months, with chemotherapy); GPA and MPA (≥ 2 years) [FDA]."] },
  adult: [["NHL", "375 mg/m² IV per dose (weekly × 4 or 8, or day 1 of each chemotherapy cycle, per regimen) [FDA]."], ["CLL", "375 mg/m² cycle 1, then 500 mg/m² cycles 2–6, every 28 days with FC [FDA]."], ["Rheumatoid arthritis", "1,000 mg IV twice, 2 weeks apart; repeat every 24 weeks (not sooner than 16) [FDA]."], ["GPA / MPA", "Induction 375 mg/m² weekly × 4; follow-up 500 mg twice 2 weeks apart, then 500 mg every 6 months [FDA]."], ["Pemphigus vulgaris", "1,000 mg twice, 2 weeks apart, then 500 mg at month 12 and every 6 months [FDA]."]],
  paed: { tiers: ["GPA/MPA ≥ 2 years: induction 375 mg/m² weekly × 4; follow-up 250 mg/m² twice 2 weeks apart, then every 6 months [FDA].", "Mature B-cell NHL: 375 mg/m² with chemotherapy (specialist protocol) [FDA]."], transition: "Adult dosing at adult size.", calcNote: "mg/m² — needs height." },
  adj: { pregnancy: "Can cause B-cell depletion in the newborn — contraception during and for 12 months after; do not breastfeed (until 6 months after last dose) [FDA].", other: "Screen HBsAg and anti-HBc before starting; CBC before first dose [FDA]. Premedicate: paracetamol and antihistamine; methylprednisolone 100 mg IV for RA, GPA/MPA, PV [FDA]. Avoid live vaccines [FDA]." },
  tox: { human: "No overdose syndrome beyond infusion reactions and B-cell depletion [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "Stop infusion; treat reactions [FDA]." },
  contra: ["None in the label [FDA]."],
  ae: { common: ["Infusion reactions, fever, chills, lymphopenia, infections, weakness [FDA]."], serious: ["Fatal infusion reactions (80% with the first infusion) [FDA]", "Severe mucocutaneous reactions (SJS/TEN); hepatitis B reactivation; PML [FDA]", "Tumour lysis syndrome; serious infections; arrhythmia; kidney toxicity; bowel obstruction/perforation; prolonged cytopenias [FDA]"] },
  monitor: ["Vital signs during infusion; CBC before each course (NHL) or every 2–4 months (RA, GPA); HBV markers; neurological signs (PML) [FDA]."],
  local: notBT("Specialist oncology/rheumatology supply only [BT-NEML]."),
  calc: [
    { drug: "rituximab", indication_id: "nhl", label: "NHL / GPA induction — 375 mg/m² IV", route: "IV", population: pop(24, null, null, null),
      basis: "mg_per_m2", dose: { value: 375, unit: "mg", per: "dose" }, interval_h: 168, caps: {}, weight_basis: "actual",
      formulations: [{ form: "vial", strength: 10, unit: "mg/mL" }], rounding: "To nearest 10 mg", flags: ["Weekly × 4 (NHL × 4–8; or day 1 of each chemo cycle)", "First infusion 50 mg/h, +50 mg/h every 30 min to max 400 mg/h", "Premedicate; never IV push"], sources: ["FDA"] },
    { drug: "rituximab", indication_id: "ra", label: "RA / pemphigus — 1,000 mg IV", route: "IV", population: ADULT,
      basis: "fixed", dose: { value: 1000, unit: "mg", per: "dose" }, interval_h: 336, caps: { max_single: 1000, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "vial", strength: 10, unit: "mg/mL" }], rounding: "Whole vials", flags: ["Two infusions 2 weeks apart", "Methylprednisolone 100 mg IV 30 min before each"], sources: ["FDA"] }
  ],
  sources: [["FDA", "RITUXAN (rituximab) injection — Genentech (BLA103705), label effective 2025-01-06", CU_DM("b172773b-3905-4a1c-ad95-bab4b6126563")], ["FDA", "RUXIENCE (rituximab-pvvr) — Pfizer (BLA761103), label effective 2026-10-02", CU_DM("f941fc61-f7a3-4e4a-ab7c-87c1667fa05b")], ISMP_SRC, NEML_SRC],
  dose: { tagline: "Anti-CD20 antibody — 375 mg/m² IV for lymphoma and vasculitis, 1 g × 2 for RA; screen hepatitis B first.",
    boxedTitle: "Fatal infusion reactions, severe mucocutaneous reactions, HBV reactivation and PML",
    boxed: "Fatal infusion-related reactions within 24 hours of RITUXAN infusion; approximately 80% of fatal reactions occurred with first infusion. Monitor patients and discontinue RITUXAN infusion for severe reactions. Severe mucocutaneous reactions, some with fatal outcomes. Hepatitis B virus (HBV) reactivation, in some cases resulting in fulminant hepatitis, hepatic failure, and death. Screen all patients for HBV infection before treatment initiation, and monitor patients during and after treatment with RITUXAN. Discontinue RITUXAN and concomitant medications in the event of HBV reactivation. Progressive multifocal leukoencephalopathy (PML), including fatal PML, can occur in patients receiving RITUXAN. [FDA].",
    adult: [{ ind: "NHL / GPA / MPA", text: "375 mg/m² IV (weekly × 4 for GPA).", calc: ["nhl"] }, { ind: "CLL", text: "375 mg/m² then 500 mg/m² every 28 days." }, { ind: "RA / pemphigus", text: "1,000 mg × 2, two weeks apart.", calc: ["ra"] }],
    child: [{ ind: "GPA/MPA ≥ 2 y", text: "375 mg/m² weekly × 4.", calc: ["nhl"] }] }
});

})();
/* Brands (PharmEasy India, MedEx Bangladesh), 2026-12-09 */
(function(){ const B = {"terbutaline":{"IN":[],"BD":[["Terbulin","The IBN SINA Pharmaceutical PLC","1.5 mg/5 ml"],["Tervent","UniMed UniHealth Pharmaceuticals Ltd","5 mg/2 ml"]],"src":["https://medex.com.bd/brands/3602/terbulin-15-mg-syrup","https://medex.com.bd/brands/35750/tervent-5-mg-nebuliser-solution"]},"testosterone":{"IN":[["Testoviron","Zydus Healthcare Limited","Testoviron Depot 250Mg Ampoule Of 1Ml Injection"],["Cernos","Ranbaxy Laboratories (sun Pharma)","Cernos 40Mg Strip Of 10 Softgel Capsules"]],"BD":[["Androcap","Renata PLC","40 mg"],["Testanon","Nuvista Pharma PLC","250 mg/ml"],["Testoren","Advanced Chemical Industries PLC","250 mg/ml"]],"src":["https://pharmeasy.in/online-medicine-order/testoviron-depot-250mg-injection-30291","https://pharmeasy.in/online-medicine-order/cernos-40mg-strip-of-10-capsules-40048","https://medex.com.bd/brands/5942/androcap-40-mg-capsule","https://medex.com.bd/brands/5945/testanon-250-mg-im-injection","https://medex.com.bd/brands/26385/testoren-250-mg-im-injection"]},"timolol":{"IN":[["Iotim","Fdc Limited","Iotim 0.5% Bottle Of 5Ml Eye Drops"],["Glucomol","Allergan India Pvt Ltd","Glucomol 0.5% Bottle Of 5Ml Eye Drops"],["Timolet","Sun Pharma","Timolet 0.5% Bottle Of 5Ml Eye Drops"]],"BD":[["Intramol","Beximco Pharmaceuticals PLC","0.5%"],["Ocupres","Popular Pharmaceuticals PLC","0.5%"],["Ticoma DS","Opsonin Pharma Ltd","0.5%"]],"src":["https://pharmeasy.in/online-medicine-order/iotim-0-5-eye-drops-51212","https://pharmeasy.in/online-medicine-order/glucomol-0-5-eye-drops-5ml-49027","https://pharmeasy.in/online-medicine-order/timolet-0-5-eye-drops-5ml-25272","https://medex.com.bd/brands/29105/intramol-05-eye-drop","https://medex.com.bd/brands/24990/ocupres-05-eye-drop","https://medex.com.bd/brands/24988/ticoma-ds-05-eye-drop"]},"rituximab":{"IN":[["Maball","Hetero Healthcare Limited","Maball 500Mg Injection 50Ml"],["Rituxirel","Reliance Life Science","Rituxirel 500Mg Vial Of 50Ml Injection"],["Mabtas","Intas Pharmaceuticals Ltd","Mabtas 500Mg Vial Of 50Ml Solution For Infusion"]],"BD":[["Mabthera","Roche Bangladesh Ltd","10 mg/ml"],["Rituxim","Beacon Pharmaceuticals PLC","10 mg/ml"],["Relyto","Incepta Pharmaceuticals Ltd","10 mg/ml"]],"src":["https://pharmeasy.in/online-medicine-order/maball-500mg-injection-50ml-199320","https://pharmeasy.in/online-medicine-order/rituxirel-500mg-inj-155563","https://pharmeasy.in/online-medicine-order/mabtas-500mg-injection-50ml-114595","https://medex.com.bd/brands/15167/mabthera-10-mg-iv-infusion","https://medex.com.bd/brands/15169/rituxim-10-mg-iv-infusion","https://medex.com.bd/brands/17315/relyto-10-mg-iv-infusion"]}};
  Object.entries(B).forEach(([id,b]) => { if (window.FDB && window.FDB[id] && !((window.FDB[id].brands||{}).IN||[]).length) window.FDB[id].brands = b; }); })();
