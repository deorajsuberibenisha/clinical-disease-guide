/* Clinical Disease Guide — Drug monograph database, batch CU-49 (10 Dec 2026): tiotixene, levorphanol, metaxalone, clorazepate, tasimelteon.
   US FDA labels (DailyMed).
   Same rules as js/fdb-a2.js. Uses FDB_M from js/fdb-a2.js (must load after it). */
(function () { // CU-49 scope
const NEML_SRC = ["BT-NEML", "National Essential Medicines List 2025 — Ministry of Health, Bhutan", ""];
const ISMP_SRC = ["ISMP", "ISMP list of high-alert medications in acute care settings — ISMP/ECRI", "https://home.ecri.org/blogs/guidance-insights-tools/high-alert-medications-in-acute-care-settings"];
const CU_DM = id => "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=" + id;
const notBT = (alt) => ({ neml: "Not on the Bhutan NEML 2025 [BT-NEML]." + (alt ? " " + alt : ""), strengths: "Not available through the Bhutan formulary.", stg: "Not in Bhutan STG 2024 [BT-STG]." });
const LD = "Animal LD50: Not established in primary source. [NEP]";
const ADULT = { min_age_months: 216, max_age_months: null, min_weight_kg: null, max_weight_kg: null };
const pop = (a, b, w1, w2) => ({ min_age_months: a, max_age_months: b, min_weight_kg: w1, max_weight_kg: w2 });

FDB_M("tiotixene", {
  inn: "Tiotixene (thiothixene)", atc: "N05AF04", cls: "Thioxanthene antipsychotic", risk: "Standard",
  linked: ["fluphenazine", "haloperidol", "chlorpromazine"],
  forms: ["Capsules 1, 2, 5, 10 mg [FDA]."],
  moa: "Dopamine D2 blockade [UNVERIFIED-KNOWLEDGE].",
  pk: ["Some patients manage on once-daily dosing [FDA]."],
  ind: { adult: ["Schizophrenia [FDA]."], paed: ["Not recommended under 12 years [FDA]."] },
  adult: [["Milder illness", "Start 2 mg three times daily; often effective at 15 mg/day [FDA]."], ["More severe illness", "Start 5 mg twice daily; usual 20–30 mg/day; up to 60 mg/day — more rarely helps [FDA]."]],
  paed: { tiers: ["Not recommended under 12 years [FDA]."], transition: "Adult dosing from 12 years.", calcNote: "Fixed." },
  adj: { other: "Start low and titrate [FDA]." },
  tox: { human: "Twitching, drowsiness; severe: CNS depression, rigidity, dysphagia, hypotension, coma [FDA].", animal: LD, manage: "Airway; fluids; noradrenaline or phenylephrine for hypotension — not adrenaline; antiparkinson drugs for EPS; dialysis of little value [FDA]." },
  contra: ["Circulatory collapse, coma, CNS depression [FDA].", "Blood dyscrasias [FDA].", "Hypersensitivity (possible cross-sensitivity with phenothiazines) [FDA]."],
  ae: { common: ["Drowsiness, extrapyramidal effects, dry mouth [UNVERIFIED-KNOWLEDGE]."], serious: ["Increased death in elderly with dementia [FDA]", "Tardive dyskinesia, neuroleptic malignant syndrome [UNVERIFIED-KNOWLEDGE]"] },
  monitor: ["Movement disorders; blood count if infection [UNVERIFIED-KNOWLEDGE]."],
  local: notBT("Haloperidol or chlorpromazine per NEML."),
  calc: [
    { drug: "tiotixene", indication_id: "mild", label: "Schizophrenia, milder — 2 mg three times daily to start", route: "PO", population: pop(144, null, null, null),
      basis: "fixed", dose: { value: 2, unit: "mg", per: "dose" }, interval_h: 8, caps: { max_daily: 60, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "capsule", strength: 2, unit: "mg", whole: true }], rounding: "1 capsule", flags: ["Often effective at 15 mg/day"], sources: ["FDA"] },
    { drug: "tiotixene", indication_id: "severe", label: "Schizophrenia, more severe — 5 mg twice daily to start", route: "PO", population: pop(144, null, null, null),
      basis: "fixed", dose: { value: 5, unit: "mg", per: "dose" }, interval_h: 12, caps: { max_daily: 60, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "capsule", strength: 5, unit: "mg", whole: true }], rounding: "1 capsule", flags: ["Usual 20–30 mg/day; max 60 mg/day"], sources: ["FDA"] }
  ],
  sources: [["FDA", "Thiothixene capsules USP — US prescribing information, label 2025-04-11", CU_DM("9480a406-c85b-ba06-e053-2a95a90a0912")], NEML_SRC],
  dose: { tagline: "Thioxanthene antipsychotic — start 2 mg TDS (mild) or 5 mg BD (severe); usual 20–30 mg/day, max 60 mg/day.",
    boxedTitle: "Increased mortality in elderly patients with dementia-related psychosis",
    boxed: "Elderly patients with dementia-related psychosis treated with antipsychotic drugs are at an increased risk of death. Analyses of seventeen placebo-controlled trials (modal duration of 10 weeks), largely in patients taking atypical antipsychotic drugs, revealed a risk of death in drug-treated patients of between 1.6 to 1.7 times the risk of death in placebo-treated patients. Over the course of a typical 10-week controlled trial, the rate of death in drug-treated patients was about 4.5%, compared to a rate of about 2.6% in the placebo group. Although the causes of death were varied, most of the deaths appeared to be either cardiovascular (e.g., heart failure, sudden death) or infectious (e.g., pneumonia) in nature. Observational studies suggest that, similar to atypical antipsychotic drugs, treatment with conventional antipsychotic drugs may increase mortality. The extent to which the findings of increased mortality in observational studies may be attributed to the antipsychotic drug as opposed to some characteristic(s) of the patients is not clear. Thiothixene is not approved for the treatment of patients with dementia-related psychosis. [FDA]",
    adult: [{ ind: "Schizophrenia (mild)", text: "2 mg TDS.", calc: ["mild"] }, { ind: "Schizophrenia (severe)", text: "5 mg BD.", calc: ["severe"] }],
    child: [{ ind: "≥ 12 y", text: "As adults.", calc: ["mild", "severe"] }] }
});

FDB_M("levorphanol", {
  inn: "Levorphanol", atc: "N02AF01", cls: "Opioid analgesic (morphinan)", risk: "High-alert medication (opioid, oral) [ISMP]",
  linked: ["morphine", "hydromorphone", "naloxone"],
  forms: ["Tablets 2 mg [FDA]; 3 mg also marketed [UNVERIFIED-KNOWLEDGE]."],
  moa: "Mu-opioid agonist; also NMDA antagonist [UNVERIFIED-KNOWLEDGE].",
  pk: ["Long half-life — accumulates; respiratory depression can occur at any time, especially after starting or increasing [FDA]."],
  ind: { adult: ["Pain severe enough to need an opioid when alternatives are inadequate [FDA]."], paed: ["Not established [NEP]."] },
  adult: [["First opioid", "1–2 mg every 6–8 h as needed; may increase to 3 mg every 6–8 h after assessment [FDA]."], ["Opioid tolerant", "Higher doses may be appropriate [FDA]."], ["Stopping", "Taper — never stop suddenly in dependent patients [FDA]."]],
  paed: { tiers: ["Not established [NEP]."], transition: "Adults.", calcNote: "Fixed." },
  adj: { other: "Offer naloxone; lowest dose for shortest time [FDA]." },
  tox: { human: "Respiratory depression, coma, pinpoint pupils, flaccidity, pulmonary oedema, bradycardia, hypotension, death [FDA].", animal: LD, manage: "Airway and ventilation; naloxone (long-acting drug — repeat or infuse) [FDA]." },
  contra: ["Significant respiratory depression [FDA].", "Acute or severe asthma without monitoring [FDA].", "GI obstruction including paralytic ileus [FDA].", "Hypersensitivity [FDA]."],
  ae: { common: ["Nausea, constipation, drowsiness, dizziness [UNVERIFIED-KNOWLEDGE]."], serious: ["Respiratory depression [FDA]", "Addiction, abuse, misuse [FDA]", "Neonatal opioid withdrawal [FDA]"] },
  monitor: ["Respiratory rate and sedation, especially in the first days and after increases [FDA]."],
  local: notBT("Morphine per NEML."),
  calc: [
    { drug: "levorphanol", indication_id: "adult", label: "Severe pain, opioid-naive — 1–2 mg every 6–8 h as needed", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 1, value_max: 2, unit: "mg", per: "dose" }, interval_h: 6, caps: { max_single: 3, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "tablet", strength: 2, unit: "mg" }], rounding: "Half or whole tablet",
      flags: ["Every 6–8 h as needed", "May increase to 3 mg after assessment", "Long-acting — accumulates", "Have naloxone available"], sources: ["FDA"] }
  ],
  sources: [["FDA", "Levorphanol tartrate tablets — US prescribing information, label 2026-11-04", CU_DM("113a713f-830b-481c-bfa6-d44e3ac27f80")], ISMP_SRC, NEML_SRC],
  dose: { tagline: "Long-acting oral opioid — 1–2 mg every 6–8 h as needed (up to 3 mg); accumulates, so watch breathing.",
    boxedTitle: "Serious and life-threatening risks",
    boxed: "Addiction, Abuse, and Misuse Because the use of Levorphanol Tartrate Tablets exposes patients and other users to the risks of opioid addiction, abuse, and misuse, which can lead to overdose and death, assess each patient’s risk prior to prescribing and reassess all patients regularly for the development of these behaviors and conditions. Life-Threatening Respiratory Depression Serious, life-threatening, or fatal respiratory depression may occur with use of Levorphanol Tartrate Tablets, especially during initiation or following a dosage increase. To reduce the risk of respiratory depression, proper dosing and titration of Levorphanol Tartrate Tablets are essential. Accidental Ingestion Accidental ingestion of even one dose of Levorphanol Tartrate Tablets, especially by children, can result in a fatal overdose of levorphanol. Risks from Concomitant Use with Benzodiazepines or Other CNS Depressants Concomitant use of opioids with benzodiazepines or other central nervous system (CNS) depressants, including alcohol, may result in profound sedation, respiratory depression, coma, and death. Reserve concomitant prescribing of Levorphanol Tartrate Tablets and benzodiazepines or other CNS depressants for use in patients for whom alternative treatment options are inadequate . Neonatal Opioid Withdrawal Syndrome (NOWS) Advise pregnant women using opioids for an extended period of time of the risk of Neonatal Opioid Withdrawal Syndrome, which may be life-threatening if not recognized and treated. Ensure that management by neonatology experts will be available at delivery . Opioid Analgesic Risk Evaluation and Mitigation Strategy (REMS) Healthcare providers are strongly encouraged to complete a REMS-compliant education program and to counsel patients and caregivers on serious risks, safe use, and the importance of reading the Medication Guide with each prescription. [FDA]",
    adult: [{ ind: "Severe pain", text: "1–2 mg every 6–8 h PRN.", calc: ["adult"] }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("metaxalone", {
  inn: "Metaxalone", atc: "", cls: "Centrally acting muscle relaxant", risk: "Standard",
  linked: ["methocarbamol", "cyclobenzaprine"],
  forms: ["Tablets 800 mg [FDA].", "640 mg tablets elsewhere [UNVERIFIED-KNOWLEDGE]."],
  moa: "Unclear; probably sedative — does not relax muscle directly [FDA].",
  pk: ["Food increases absorption [UNVERIFIED-KNOWLEDGE]."],
  ind: { adult: ["Adjunct for acute painful musculoskeletal conditions [FDA]."], paed: ["Over 12 years [FDA]."] },
  adult: [["Musculoskeletal pain", "800 mg three to four times daily [FDA]."]],
  paed: { tiers: ["Over 12 years: as adults [FDA]."], transition: "Adult dose from 12 years.", calcNote: "Fixed." },
  adj: { renal: "Contraindicated in significant impairment [FDA].", hepatic: "Contraindicated in significant impairment [FDA]." },
  tox: { human: "Deaths in overdose, especially with antidepressants or alcohol; serotonin syndrome above recommended doses [FDA].", animal: "Rodents: progressive sedation then respiratory failure [FDA].", manage: "Supportive; poison centre [FDA]." },
  contra: ["Hypersensitivity [FDA].", "Tendency to drug-induced haemolytic or other anaemias [FDA].", "Significant renal or hepatic impairment [FDA]."],
  ae: { common: ["Drowsiness, dizziness, headache, nausea [UNVERIFIED-KNOWLEDGE]."], serious: ["Serotonin syndrome [FDA]", "Haemolytic anaemia, jaundice [UNVERIFIED-KNOWLEDGE]"] },
  monitor: ["Liver tests in pre-existing liver damage [UNVERIFIED-KNOWLEDGE]."],
  local: notBT("Paracetamol/NSAIDs per NEML."),
  calc: [
    { drug: "metaxalone", indication_id: "adult", label: "Musculoskeletal pain — 800 mg three to four times daily", route: "PO", population: pop(144, null, null, null),
      basis: "fixed", dose: { value: 800, unit: "mg", per: "dose" }, interval_h: 6, caps: { max_single: 800, max_daily: 3200, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "tablet", strength: 800, unit: "mg", whole: true }], rounding: "1 tablet",
      flags: ["Label allows three or four times daily", "Not with significant kidney or liver disease", "Sedating — care with alcohol"], sources: ["FDA"] }
  ],
  sources: [["FDA", "Metaxalone tablets USP 800 mg — US prescribing information, label 2026-10-02", CU_DM("19d1604b-f05b-4e22-b008-8a27f0dd342e")], NEML_SRC],
  dose: { tagline: "Sedating muscle relaxant — 800 mg three to four times daily for acute back and muscle pain.",
    adult: [{ ind: "Musculoskeletal pain", text: "800 mg TDS–QDS.", calc: ["adult"] }],
    child: [{ ind: "> 12 y", text: "As adults.", calc: ["adult"] }] }
});

FDB_M("clorazepate", {
  inn: "Clorazepate (dipotassium)", atc: "N05BA05", cls: "Long-acting benzodiazepine", risk: "Standard",
  linked: ["diazepam", "clonazepam"],
  forms: ["Tablets 15 mg [FDA]; 3.75 mg and 7.5 mg also exist [UNVERIFIED-KNOWLEDGE]."],
  moa: "Prodrug of nordazepam; enhances GABA-A activity [UNVERIFIED-KNOWLEDGE].",
  pk: ["Long-acting active metabolite [UNVERIFIED-KNOWLEDGE]."],
  ind: { adult: ["Anxiety disorders [FDA].", "Adjunct for partial seizures [FDA].", "Acute alcohol withdrawal [FDA]."], paed: ["Partial seizures from 9 years [FDA]."] },
  adult: [["Anxiety", "Usual 30 mg/day in divided doses (15–60 mg); or 15 mg at bedtime; elderly start 7.5–15 mg/day [FDA]."], ["Alcohol withdrawal", "Day 1: 30 mg then 30–60 mg divided; day 2: 45–90; day 3: 22.5–45; day 4: 15–30; then 7.5–15 mg/day; max 90 mg/day [FDA]."], ["Seizures (> 12 y)", "Start max 7.5 mg three times daily; increase ≤ 7.5 mg/week; max 90 mg/day [FDA]."]],
  paed: { tiers: ["Seizures 9–12 years: start max 7.5 mg twice daily; increase ≤ 7.5 mg/week; max 60 mg/day [FDA]."], transition: "Adult seizure dosing from 13 years.", calcNote: "Fixed." },
  adj: { other: "Taper gradually to stop [FDA]." },
  tox: { human: "CNS depression to coma; fatal with opioids or alcohol [FDA].", animal: LD, manage: "Supportive; flumazenil with caution [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Hypersensitivity [FDA].", "Acute narrow-angle glaucoma [FDA]."],
  ae: { common: ["Drowsiness, dizziness [FDA]."], serious: ["Dependence and withdrawal [FDA]", "Respiratory depression with opioids [FDA]"] },
  monitor: ["Sedation; need for continued use after 4 months [FDA]."],
  local: notBT("Diazepam per NEML."),
  calc: [
    { drug: "clorazepate", indication_id: "anxiety", label: "Anxiety — 30 mg/day in divided doses (15–60 mg)", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 30, unit: "mg", per: "day" }, divided_doses: 2, interval_h: 12, caps: { max_daily: 60, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "tablet", strength: 15, unit: "mg" }], rounding: "Whole tablets",
      flags: ["Label: divided doses", "Elderly: start 7.5–15 mg/day", "Or 15 mg at bedtime"], sources: ["FDA"] },
    { drug: "clorazepate", indication_id: "seizure_adult", label: "Seizures (over 12 y) — start up to 7.5 mg three times daily", route: "PO", population: pop(144, null, null, null),
      basis: "fixed", dose: { value: 7.5, unit: "mg", per: "dose" }, interval_h: 8, caps: { max_daily: 90, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "tablet", strength: 15, unit: "mg" }], rounding: "Half tablet", flags: ["Increase ≤ 7.5 mg/week", "Max 90 mg/day"], sources: ["FDA"] },
    { drug: "clorazepate", indication_id: "seizure_child", label: "Seizures (9–12 y) — start up to 7.5 mg twice daily", route: "PO", population: pop(108, 155.999, null, null),
      basis: "fixed", dose: { value: 7.5, unit: "mg", per: "dose" }, interval_h: 12, caps: { max_daily: 60, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "tablet", strength: 15, unit: "mg" }], rounding: "Half tablet", flags: ["Increase ≤ 7.5 mg/week", "Max 60 mg/day"], sources: ["FDA"] }
  ],
  sources: [["FDA", "Clorazepate dipotassium tablets USP — US prescribing information, label 2026-09-14", CU_DM("7b59a3ab-3dff-4458-a63a-ef0d9e0d996d")], NEML_SRC],
  dose: { tagline: "Long-acting benzodiazepine — anxiety 15–60 mg/day; seizure add-on from 7.5 mg TDS; alcohol withdrawal schedule up to 90 mg/day.",
    boxedTitle: "Opioids; abuse, misuse and addiction; dependence and withdrawal",
    boxed: "Concomitant use of benzodiazepines and opioids may result in profound sedation, respiratory depression, coma, and death. Reserve concomitant prescribing of these drugs in patients for whom alternative treatment options are inadequate. Limit dosages and durations to the minimum required. Follow patients for signs and symptoms of respiratory depression and sedation. The use of benzodiazepines, including clorazepate dipotassium, exposes users to risks of abuse, misuse, and addiction, which can lead to overdose or death. Abuse and misuse of benzodiazepines commonly involve concomitant use of other medications, alcohol, and/or illicit substances, which is associated with an increased frequency of serious adverse outcomes. Before prescribing clorazepate dipotassium and throughout out treatment, assess each patient's risk for abuse, misuse, and addiction. The continued use of benzodiazepines, including clorazepate dipotassium, may lead to clinically significant physical dependence. The risks of dependence and withdrawal increase with longer treatment duration and higher daily dose. Abrupt discontinuation or rapid dosage reduction of clorazepate dipotassium after continued use may precipitate acute withdrawal reactions, which can be life-threatening. To reduce the risk of withdrawal reactions, use a gradual taper to discontinue clorazepate dipotassium or reduce the dosage. [FDA]",
    adult: [{ ind: "Anxiety", text: "30 mg/day divided.", calc: ["anxiety"] }, { ind: "Seizures", text: "7.5 mg TDS start.", calc: ["seizure_adult"] }, { ind: "Alcohol withdrawal", text: "30 mg then taper over days; max 90 mg/day." }],
    child: [{ ind: "Seizures 9–12 y", text: "7.5 mg BD start.", calc: ["seizure_child"] }] }
});

FDB_M("tasimelteon", {
  inn: "Tasimelteon", atc: "N05CH03", cls: "Melatonin receptor agonist", risk: "Standard",
  linked: ["melatonin", "ramelteon"],
  forms: ["Capsules 20 mg [FDA].", "Oral suspension (not interchangeable with capsules) [FDA]."],
  moa: "MT1/MT2 agonist that resets the circadian clock [UNVERIFIED-KNOWLEDGE].",
  pk: ["Take without food [FDA].", "Effect may take weeks to months [FDA]."],
  ind: { adult: ["Non-24-hour sleep-wake disorder [FDA]."], paed: ["Capsules: adults only [FDA]."] },
  adult: [["Non-24", "20 mg one hour before bedtime, same time nightly; skip if it cannot be taken on time [FDA]."]],
  paed: { tiers: ["Not for capsules [FDA]."], transition: "Adults.", calcNote: "Fixed." },
  adj: { other: "Capsules and suspension are not substitutable [FDA]." },
  tox: { human: "Limited experience [FDA].", animal: LD, manage: "Supportive [FDA]." },
  contra: ["None [FDA]."],
  ae: { common: ["Headache, abnormal dreams, raised ALT [UNVERIFIED-KNOWLEDGE]."], serious: ["Next-day somnolence [UNVERIFIED-KNOWLEDGE]"] },
  monitor: ["Response over weeks to months [FDA]."],
  local: notBT(""),
  calc: [
    { drug: "tasimelteon", indication_id: "adult", label: "Non-24 — 20 mg one hour before bedtime", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 20, unit: "mg", per: "dose" }, interval_h: 24, caps: { max_single: 20, max_daily: 20, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "capsule", strength: 20, unit: "mg", whole: true }], rounding: "1 capsule", flags: ["Without food", "Same time each night"], sources: ["FDA"] }
  ],
  sources: [["FDA", "Tasimelteon capsules — US prescribing information, label 2026-09-18", CU_DM("46b09064-a675-92d5-24a7-dac0410f77ae")], NEML_SRC],
  dose: { tagline: "Melatonin agonist for non-24-hour sleep-wake disorder — 20 mg one hour before bed, without food.",
    adult: [{ ind: "Non-24", text: "20 mg nightly.", calc: ["adult"] }],
    child: [{ ind: "—", text: "Capsules not for children." }] }
});

})();
/* Brands (PharmEasy India, MedEx Bangladesh), 2026-12-10 */
(function(){ const B = {"metaxalone":{"IN":[["Flexura","Sun Pharma","Flexura 400Mg Strip Of 10 Tablets"]],"BD":[],"src":["https://pharmeasy.in/online-medicine-order/flexura-400mg-tablet-47408"]}};
  Object.entries(B).forEach(([id,b]) => { if (window.FDB && window.FDB[id] && !((window.FDB[id].brands||{}).IN||[]).length) window.FDB[id].brands = b; }); })();
