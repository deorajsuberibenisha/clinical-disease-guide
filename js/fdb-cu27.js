/* Clinical Disease Guide — Drug monograph database, batch CU-27 (9 Dec 2026): pimavanserin, tranylcypromine, maprotiline, amfetamine, doxylamine.
   Common drugs, priority list. Sources: FDA labels (DailyMed set IDs).
   Same rules as js/fdb-a2.js. Uses FDB_M from js/fdb-a2.js (must load after it). */
(function () { // CU-27 scope
const NEML_SRC = ["BT-NEML", "National Essential Medicines List 2025 — Ministry of Health, Bhutan", ""];
const CU_DM = id => "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=" + id;
const notBT = (alt) => ({ neml: "Not on the Bhutan NEML 2025 [BT-NEML]." + (alt ? " " + alt : ""), strengths: "Not available through the Bhutan formulary.", stg: "Not in Bhutan STG 2024 [BT-STG]." });
const LD = "Animal LD50: Not established in primary source. [NEP]";
const ADULT = { min_age_months: 216, max_age_months: null, min_weight_kg: null, max_weight_kg: null };
const pop = (a, b, w1, w2) => ({ min_age_months: a, max_age_months: b, min_weight_kg: w1, max_weight_kg: w2 });

FDB_M("pimavanserin", {
  inn: "Pimavanserin", atc: "N05AX17", cls: "Atypical antipsychotic (5-HT2A inverse agonist; no dopamine blockade)", risk: "Standard",
  linked: ["quetiapine", "clozapine"],
  forms: ["Capsules 34 mg; tablets 10 mg (Nuplazid) [FDA]."],
  moa: "Inverse agonist/antagonist at serotonin 5-HT2A (and 5-HT2C) receptors, with no meaningful dopamine D2 blockade, so it does not worsen parkinsonism [UNVERIFIED-KNOWLEDGE].",
  pk: ["Long half-life about 57 h [FDA].", "Strong CYP3A4 inhibitors raise levels — use 10 mg [FDA]."],
  ind: { adult: ["Hallucinations and delusions of Parkinson's disease psychosis [FDA]."], paed: ["Not established [FDA]."] },
  adult: [["Parkinson's disease psychosis", "34 mg once daily, no titration, with or without food [FDA]."], ["With a strong CYP3A4 inhibitor", "10 mg once daily [FDA]."], ["Strong or moderate CYP3A4 inducers", "Avoid [FDA]."], ["Cannot swallow", "Open capsule and sprinkle on 1 tablespoon of soft food; eat at once [FDA]."]],
  paed: { tiers: ["Not established [FDA]."], transition: "Adults.", calcNote: "Fixed dose." },
  adj: { renal: "No adjustment, including ESRD (higher exposure in severe impairment) [FDA].", other: "QT prolongation — avoid with other QT-prolonging drugs or QT risk factors [FDA]." },
  tox: { human: "Dose-limiting nausea and vomiting in healthy volunteers [FDA].", animal: LD, manage: "No antidote; ECG monitoring; remember the 57-h half-life [FDA]." },
  contra: ["Hypersensitivity to pimavanserin (rash, urticaria, angioedema reported) [FDA]."],
  ae: { common: ["Peripheral oedema, confusion, nausea, gait disturbance [UNVERIFIED-KNOWLEDGE]."], serious: ["Increased mortality in elderly with dementia-related psychosis (boxed) [FDA]", "QT prolongation [FDA]"] },
  monitor: ["ECG if QT risk factors [FDA]."],
  local: notBT("Specialist neurology supply only; quetiapine is the usual alternative."),
  calc: [
    { drug: "pimavanserin", indication_id: "adult", label: "PD psychosis — 34 mg once daily", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 34, unit: "mg", per: "dose" }, interval_h: 24, caps: { max_single: 34, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "capsule", strength: 34, unit: "mg", whole: true }], rounding: "1 capsule",
      flags: ["No titration", "Strong CYP3A4 inhibitor: 10 mg", "Avoid CYP3A4 inducers"], sources: ["FDA"] }
  ],
  sources: [["FDA", "NUPLAZID (pimavanserin) capsules and tablets — Acadia (NDA207318/NDA210793), label effective 2026-06-18", CU_DM("1e6bea44-57d6-4bac-9328-46e1ee59f83b")], NEML_SRC],
  dose: { tagline: "Non-dopamine antipsychotic for Parkinson's psychosis — 34 mg once daily without titration.",
    boxedTitle: "Increased mortality in elderly patients with dementia-related psychosis",
    boxed: "Elderly patients with dementia-related psychosis treated with antipsychotic drugs are at an increased risk of death. NUPLAZID is not approved for the treatment of patients with dementia who experience psychosis unless their hallucinations and delusions are related to Parkinson's disease. [FDA].",
    adult: [{ ind: "PD psychosis", text: "34 mg once daily.", calc: ["adult"] }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("tranylcypromine", {
  inn: "Tranylcypromine", atc: "N06AF04", cls: "Monoamine oxidase inhibitor (irreversible, non-selective)", risk: "Standard",
  linked: ["phenelzine", "isocarboxazid", "moclobemide", "selegiline"],
  forms: ["Tablets 10 mg (as sulfate; Parnate) [FDA]."],
  moa: "Irreversibly inhibits MAO-A and MAO-B, raising brain serotonin, noradrenaline and dopamine [UNVERIFIED-KNOWLEDGE].",
  pk: ["Effect lasts long after stopping because enzyme must be re-made — keep washout periods [UNVERIFIED-KNOWLEDGE]."],
  ind: { adult: ["Major depressive disorder not responding adequately to other antidepressants; not for first-line use [FDA]."], paed: ["Not approved for children [FDA]."] },
  adult: [["MDD (resistant)", "30 mg/day in divided doses; if needed increase by 10 mg/day every 1–3 weeks to max 30 mg twice daily (60 mg/day) [FDA]."], ["Hypotension risk / elderly", "Increase more gradually [FDA]."], ["Switching", "Allow 4–5 half-lives of the previous antidepressant (≥ 5 weeks after fluoxetine) before starting [FDA]."], ["Stopping", "Taper gradually — withdrawal effects [FDA]."]],
  paed: { tiers: ["Not approved [FDA]."], transition: "Adults.", calcNote: "Fixed dose." },
  adj: { other: "Tyramine-restricted diet during and after use [FDA]. Stop before elective surgery if possible [FDA]. Monitor liver enzymes [FDA]." },
  tox: { human: "Overdose causes exaggerated adverse effects; can include hypertensive crisis, serotonin syndrome, hyperthermia, seizures [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "Supportive; control BP and temperature; poison centre advice [UNVERIFIED-KNOWLEDGE]." },
  contra: ["With or in rapid succession after other MAOIs, SSRIs, SNRIs, tricyclics, sympathomimetics and many other drugs (see label table) [FDA].", "Phaeochromocytoma or other catecholamine-releasing paraganglioma [FDA]."],
  ae: { common: ["Dizziness, insomnia, dry mouth, orthostatic hypotension [UNVERIFIED-KNOWLEDGE]."], serious: ["Hypertensive crisis with tyramine or interacting drugs (boxed) [FDA]", "Suicidal thoughts in young people (boxed) [FDA]", "Serotonin syndrome; mania; hypotension/syncope; hepatitis [FDA]"] },
  monitor: ["BP; mood and suicidality; liver enzymes [FDA]."],
  local: notBT("Specialist psychiatry only."),
  calc: [
    { drug: "tranylcypromine", indication_id: "adult", label: "Resistant MDD — 30 mg/day in divided doses (max 60 mg/day)", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 30, value_max: 60, unit: "mg", per: "day" }, interval_h: 12, caps: { max_single: 30, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "tablet", strength: 10, unit: "mg", whole: true }], rounding: "Whole 10 mg tablets",
      flags: ["Steps of 10 mg/day every 1–3 weeks", "Tyramine-free diet", "Many contraindicated drugs"], sources: ["FDA"] }
  ],
  sources: [["FDA", "Tranylcypromine sulfate tablets — Actavis (NDA012342), label effective 2025-07-25", CU_DM("6a0b609b-0625-4c26-91a1-59ee3ece3ddf")], NEML_SRC],
  dose: { tagline: "Irreversible MAOI for treatment-resistant depression — 30 mg/day split, up to 60 mg; strict diet and drug rules.",
    boxedTitle: "Suicidal thoughts and behaviours; hypertensive crisis with significant tyramine use",
    boxed: "Antidepressants increased the risk of suicidal thoughts and behaviors in pediatric and young adult patients in short-term studies. Closely monitor all antidepressant-treated patients for clinical worsening, and for emergence of suicidal thoughts and behaviors. Tranylcypromine sulfate tablets are not approved for use in pediatric patients. Excessive consumption of foods or beverages with significant tyramine content or the use of certain drugs with tranylcypromine sulfate tablets or after tranylcypromine sulfate tablets discontinuation can precipitate hypertensive crisis. Monitor blood pressure and allow for medication-free intervals between administration of tranylcypromine sulfate tablets and interacting drugs. Instruct patients to avoid ingestion of foods and beverages with high tyramine content. [FDA].",
    adult: [{ ind: "Resistant MDD", text: "30 mg/day divided → max 60 mg/day.", calc: ["adult"] }],
    child: [{ ind: "—", text: "Not approved." }] }
});

FDB_M("maprotiline", {
  inn: "Maprotiline", atc: "N06AA21", cls: "Tetracyclic antidepressant (noradrenaline reuptake inhibitor)", risk: "Standard",
  linked: ["amitriptyline", "imipramine", "nortriptyline"],
  forms: ["Tablets 25 mg, 50 mg, 75 mg (as hydrochloride) [FDA]."],
  moa: "Blocks noradrenaline reuptake; little effect on serotonin [UNVERIFIED-KNOWLEDGE].",
  pk: ["Long half-life — keep the starting dose for 2 weeks before increasing [FDA]."],
  ind: { adult: ["Depressive illness (dysthymia, major depression) and anxiety with depression [FDA]."], paed: ["Not established [UNVERIFIED-KNOWLEDGE]."] },
  adult: [["Outpatients, mild–moderate", "Start 75 mg/day (25 mg in some, especially elderly); hold 2 weeks, then rise by 25 mg steps; usually ≤ 150 mg/day [FDA]."], ["Severe / inpatients", "Start 100–150 mg/day; max 225 mg/day [FDA]."], ["Over 60 years", "Lower doses; 50–75 mg/day maintenance often enough [FDA]."], ["Maintenance", "Lowest effective dose, 75–150 mg/day [FDA]."], ["Schedule", "Once daily or divided [FDA]."]],
  paed: { tiers: ["Not established [UNVERIFIED-KNOWLEDGE]."], transition: "Adults.", calcNote: "Fixed dose." },
  adj: { other: "Seizure risk rises with phenothiazines or rapid benzodiazepine taper [FDA]. Not in acute myocardial infarction [FDA]." },
  tox: { human: "Deaths occur with overdose of this class; toxicity develops rapidly — hospital monitoring [FDA].", animal: "Oral LD50 600–750 mg/kg (mice), 760–900 mg/kg (rats) [FDA].", manage: "Poison centre advice; cardiac monitoring; supportive [FDA]." },
  contra: ["Hypersensitivity to maprotiline [FDA].", "Known or suspected seizure disorder [FDA].", "With MAO inhibitors, or within 14 days of stopping one [FDA].", "Acute phase of myocardial infarction (not recommended) [FDA]."],
  ae: { common: ["Dry mouth, drowsiness, dizziness, constipation, blurred vision [UNVERIFIED-KNOWLEDGE]."], serious: ["Seizures [FDA]", "Suicidality in young people (boxed) [FDA]", "Arrhythmia in overdose [UNVERIFIED-KNOWLEDGE]"] },
  monitor: ["Mood and suicidality, especially early and after dose change [FDA]."],
  local: notBT("Amitriptyline is on the Bhutan NEML as the tricyclic option."),
  calc: [
    { drug: "maprotiline", indication_id: "adult", label: "Depression — start 75 mg/day (max 150; severe 225)", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 75, value_max: 150, unit: "mg", per: "day" }, interval_h: 24, caps: { max_single: 225, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "tablet", strength: 75, unit: "mg", whole: true }, { form: "tablet", strength: 25, unit: "mg", whole: true }], rounding: "Whole tablets",
      flags: ["Hold starting dose 2 weeks", "Elderly: start 25 mg", "Max 225 mg/day", "Seizure risk"], sources: ["FDA"] }
  ],
  sources: [["FDA", "Maprotiline hydrochloride tablets — Mylan, label 2014-12-25 (last FDA label)", CU_DM("c3ca69e6-1ea0-4c2c-abcb-7264b2e79a87")], NEML_SRC],
  dose: { tagline: "Tetracyclic antidepressant — 75 mg/day, held 2 weeks, then up to 150 mg (225 mg in severe cases); seizure risk.",
    boxedTitle: "Suicidality and antidepressant drugs",
    boxed: "Antidepressants increased the risk compared to placebo of suicidal thinking and behavior (suicidality) in children, adolescents and young adults in short-term studies of major depressive disorder (MDD) and other psychiatric disorders. Anyone considering the use of maprotiline or any other antidepressant in a child, adolescent, or young adult must balance this risk with the clinical need. Short-term studies did not show an increase in the risk of suicidality with antidepressants compared to placebo in adults beyond age 24; there was a reduction in risk with antidepressants compared to placebo in adults aged 65 and older. [FDA].",
    adult: [{ ind: "Depression", text: "75 mg/day → max 150 (225) mg/day.", calc: ["adult"] }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("amfetamine", {
  inn: "Amfetamine (amphetamine sulfate, racemic)", atc: "N06BA01", cls: "CNS stimulant (sympathomimetic amine)", risk: "Standard",
  linked: ["dexamfetamine", "lisdexamfetamine", "methylphenidate", "atomoxetine"],
  forms: ["Tablets 5 mg and 10 mg, scored (Evekeo) [FDA].", "Extended-release and mixed-salt products also exist [UNVERIFIED-KNOWLEDGE]."],
  moa: "Releases noradrenaline and dopamine from nerve endings and blocks their reuptake [UNVERIFIED-KNOWLEDGE].",
  pk: ["Avoid late-evening doses — insomnia [FDA]."],
  ind: { adult: ["Narcolepsy [FDA].", "Exogenous obesity (short-term adjunct) — limited value [FDA]."], paed: ["ADHD from 3 years [FDA].", "Narcolepsy from 6 years [FDA]."] },
  adult: [["Narcolepsy (≥ 12 y and adults)", "Start 10 mg/day; raise by 10 mg weekly; usual 5–60 mg/day in divided doses; first dose on waking, then every 4–6 h [FDA]."]],
  paed: { tiers: ["ADHD 3–5 years: start 2.5 mg/day; raise by 2.5 mg weekly [FDA].", "ADHD ≥ 6 years: start 5 mg once or twice daily; raise by 5 mg weekly; rarely > 40 mg/day [FDA].", "Narcolepsy 6–12 years: start 5 mg/day; raise by 5 mg weekly [FDA].", "Not for under 3 years [FDA]."], transition: "Adult narcolepsy dosing from 12.", calcNote: "Fixed starting doses by age." },
  adj: { other: "Interrupt occasionally to check ongoing need; monitor growth in children [FDA]. Not with MAOIs (within 14 days) [FDA]." },
  tox: { human: "Sympathomimetic toxicity: tachyarrhythmia, hypertension or hypotension, vasospasm, MI, aortic dissection, Takotsubo; agitation, hallucinations, hyperthermia, seizures [FDA].", animal: LD, manage: "Supportive; poison centre; cool, sedate with benzodiazepines [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Known hypersensitivity to amphetamine products [FDA].", "During or within 14 days of MAO inhibitors [FDA]."],
  ae: { common: ["Insomnia, reduced appetite, weight loss, tachycardia, dry mouth [UNVERIFIED-KNOWLEDGE]."], serious: ["Abuse, misuse, addiction (boxed) [FDA]", "Sudden death and cardiovascular events in heart disease [UNVERIFIED-KNOWLEDGE]", "Growth suppression in children [FDA]"] },
  monitor: ["BP, pulse, growth and weight in children, signs of misuse [FDA]."],
  local: notBT("Controlled stimulant; methylphenidate is the usual ADHD stimulant."),
  calc: [
    { drug: "amfetamine", indication_id: "narc", label: "Narcolepsy ≥ 12 y — start 10 mg/day", route: "PO", population: pop(144, null, null, null),
      basis: "fixed", dose: { value: 10, unit: "mg", per: "day" }, interval_h: 24, caps: { max_single: 60, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "tablet", strength: 10, unit: "mg", whole: true }], rounding: "Whole or half tablets",
      flags: ["Raise 10 mg weekly", "Usual 5–60 mg/day divided, every 4–6 h", "No late-evening doses"], sources: ["FDA"] },
    { drug: "amfetamine", indication_id: "adhd35", label: "ADHD 3–5 y — start 2.5 mg daily", route: "PO", population: pop(36, 71, null, null),
      basis: "fixed", dose: { value: 2.5, unit: "mg", per: "day" }, interval_h: 24, caps: { max_single: 40, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "tablet", strength: 5, unit: "mg" }], rounding: "Half a 5 mg tablet", flags: ["Raise by 2.5 mg weekly", "Not under 3 years", "Monitor growth"], sources: ["FDA"] },
    { drug: "amfetamine", indication_id: "adhd6", label: "ADHD ≥ 6 y — start 5 mg once or twice daily", route: "PO", population: pop(72, 215, null, null),
      basis: "fixed", dose: { value: 5, unit: "mg", per: "dose" }, interval_h: 24, caps: { max_single: 40, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "tablet", strength: 5, unit: "mg", whole: true }], rounding: "1 tablet", flags: ["Once or twice daily", "Raise by 5 mg weekly", "Rarely > 40 mg/day", "Monitor growth"], sources: ["FDA"] }
  ],
  sources: [["FDA", "EVEKEO (amphetamine sulfate tablets USP) — Azurity Pharmaceuticals (ANDA200166), label effective 2025-10-10", CU_DM("f469fb38-0380-4621-9db3-a4f429126156")], NEML_SRC],
  dose: { tagline: "Racemic amphetamine stimulant — ADHD from 3 years (2.5–5 mg start) and narcolepsy (10 mg start); controlled drug.",
    boxedTitle: "Abuse, misuse and addiction",
    boxed: "Evekeo has a high potential for abuse and misuse, which can lead to the development of a substance use disorder, including addiction. Misuse and abuse of CNS stimulants, including amphetamine sulfate, can result in overdose and death, and this risk is increased with higher doses or unapproved methods of administration, such as snorting or injection. Before prescribing Evekeo, assess each patient's risk for abuse, misuse, and addiction. Educate patients and their families about these risks, proper storage of the drug, and proper disposal of any unused drug. Throughout Evekeo treatment, reassess each patient's risk of abuse, misuse, and addiction and frequently monitor for signs and symptoms of abuse, misuse, and addiction. [FDA].",
    adult: [{ ind: "Narcolepsy", text: "10 mg/day → 5–60 mg/day divided.", calc: ["narc"] }],
    child: [{ ind: "ADHD 3–5 y", text: "2.5 mg/day start.", calc: ["adhd35"] }, { ind: "ADHD ≥ 6 y", text: "5 mg once or twice daily start.", calc: ["adhd6"] }, { ind: "Narcolepsy 6–12 y", text: "5 mg/day start, +5 mg weekly." }] }
});

FDB_M("doxylamine", {
  inn: "Doxylamine", atc: "R06AA09", cls: "First-generation antihistamine (ethanolamine)", risk: "Standard",
  linked: ["pyridoxine", "diphenhydramine", "promethazine", "ondansetron"],
  forms: ["Tablets 25 mg doxylamine succinate (OTC sleep aid) [FDA-OTC].", "Delayed-release tablets doxylamine 10 mg + pyridoxine 10 mg (nausea of pregnancy) [FDA]."],
  moa: "Blocks histamine H1 receptors with sedative and anticholinergic effects [UNVERIFIED-KNOWLEDGE].",
  pk: ["Terminal half-life about 12.5 h (doxylamine, combination product) [FDA].", "No studies in kidney or liver impairment [FDA]."],
  ind: { adult: ["Nausea and vomiting of pregnancy not responding to conservative care (with pyridoxine) [FDA].", "Short-term difficulty falling asleep (OTC) [FDA-OTC]."], paed: ["Sleep aid: not under 12 years [FDA-OTC].", "Combination product not established under 18 [FDA]."] },
  adult: [["Nausea of pregnancy (10/10 mg DR)", "Day 1: 2 tablets at bedtime; if symptoms persist add 1 in the morning (3/day), then 1 mid-afternoon (max 4/day); empty stomach, swallow whole, daily not as needed [FDA]."], ["Sleep aid (≥ 12 y)", "25 mg 30 minutes before bed, once daily [FDA-OTC]."]],
  paed: { tiers: ["Sleep aid ≥ 12 years: 25 mg at bedtime; under 12: do not use [FDA-OTC]."], transition: "Adult dose from 12.", calcNote: "Fixed dose." },
  adj: { other: "Avoid alcohol and other CNS depressants; no driving until known effect [FDA]. Caution in glaucoma, prostate enlargement, stenosing peptic ulcer [FDA]. False-positive urine screens for methadone, opiates and PCP reported [FDA]." },
  tox: { human: "Restlessness, dry mouth, dilated pupils, sleepiness, vertigo, confusion, tachycardia; delayed with DR product [FDA].", animal: LD, manage: "Supportive; poison centre [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Hypersensitivity to doxylamine, other ethanolamine antihistamines or pyridoxine [FDA].", "With MAO inhibitors [FDA]."],
  ae: { common: ["Somnolence [UNVERIFIED-KNOWLEDGE]."], serious: ["Severe drowsiness with alcohol or sedatives [FDA]"] },
  monitor: ["Reassess need for continued use as pregnancy progresses [FDA]."],
  local: notBT("Promethazine or ondansetron are the usual NEML anti-emetics."),
  calc: [
    { drug: "doxylamine", indication_id: "nvp", label: "Nausea of pregnancy — doxylamine/pyridoxine 10/10 mg DR, start 2 tablets (20 mg) at bedtime", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 20, unit: "mg", per: "dose" }, interval_h: 24, caps: { max_single: 20, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "DR tablet", strength: 10, unit: "mg", whole: true }], rounding: "Whole tablets; do not crush or split",
      flags: ["2 → 3 → 4 tablets/day", "Max 4 tablets (40 mg doxylamine)", "Daily, not as needed"], sources: ["FDA"] },
    { drug: "doxylamine", indication_id: "sleep", label: "Sleep aid ≥ 12 y — 25 mg at bedtime", route: "PO", population: pop(144, null, null, null),
      basis: "fixed", dose: { value: 25, unit: "mg", per: "dose" }, interval_h: 24, caps: { max_single: 25, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "tablet", strength: 25, unit: "mg", whole: true }], rounding: "1 tablet", flags: ["30 min before bed", "No alcohol"], sources: ["FDA-OTC"] }
  ],
  sources: [["FDA", "Doxylamine succinate and pyridoxine hydrochloride delayed-release tablets 10/10 mg — Bionpharma (ANDA217000), label effective 2025-12-04", CU_DM("0c410285-0ad6-aabc-e063-6294a90abcd8")], ["FDA-OTC", "Sleep Aid (doxylamine succinate 25 mg) tablets — ANDA040564, label effective 2026-05-18", CU_DM("009df4c9-a524-4b8f-be7a-52c521e68ff1")], NEML_SRC],
  dose: { tagline: "Sedating antihistamine — with pyridoxine for morning sickness (2–4 tablets/day) or 25 mg OTC sleep aid.",
    adult: [{ ind: "Nausea of pregnancy", text: "10/10 mg DR: 2 at bedtime → max 4/day.", calc: ["nvp"] }, { ind: "Sleep aid", text: "25 mg at bedtime.", calc: ["sleep"] }],
    child: [{ ind: "Sleep aid ≥ 12 y", text: "25 mg at bedtime.", calc: ["sleep"] }] }
});

})();
/* Brands (PharmEasy India, MedEx Bangladesh), 2026-12-09 */
(function(){ const B = {"pimavanserin":{"IN":[],"BD":[["Serivan","Incepta Pharmaceuticals Ltd","17 mg"]],"src":["https://medex.com.bd/brands/30182/serivan-17-mg-tablet"]},"maprotiline":{"IN":[],"BD":[["Ludiomil","Nevian Lifescience PLC","25 mg"]],"src":["https://medex.com.bd/brands/4457/ludiomil-25-mg-tablet"]}};
  Object.entries(B).forEach(([id,b]) => { if (window.FDB && window.FDB[id] && !((window.FDB[id].brands||{}).IN||[]).length) window.FDB[id].brands = b; }); })();
