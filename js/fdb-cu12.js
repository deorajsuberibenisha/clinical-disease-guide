/* Clinical Disease Guide — Drug monograph database, batch CU-12 (9 Dec 2026): sugammadex and others.
   Wrongly deferred earlier (lookup failure). Sources: FDA labels (DailyMed set IDs below).
   Same rules as js/fdb-a2.js. Uses FDB_M from js/fdb-a2.js (must load after it). */
(function () { // CU-12 scope
const NEML_SRC = ["BT-NEML", "National Essential Medicines List 2025 — Ministry of Health, Bhutan", ""];
const ISMP_SRC = ["ISMP", "ISMP list of high-alert medications in acute care settings — ISMP/ECRI", "https://home.ecri.org/blogs/guidance-insights-tools/high-alert-medications-in-acute-care-settings"];
const CU_DM = id => "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=" + id;
const notBT = (alt) => ({ neml: "Not on the Bhutan NEML 2025 [BT-NEML]." + (alt ? " " + alt : ""), strengths: "Not available through the Bhutan formulary.", stg: "Not in Bhutan STG 2024 [BT-STG]." });
const LD = "Animal LD50: Not established in primary source. [NEP]";
const ADULT = { min_age_months: 216, max_age_months: null, min_weight_kg: null, max_weight_kg: null };
const pop = (a, b, w1, w2) => ({ min_age_months: a, max_age_months: b, min_weight_kg: w1, max_weight_kg: w2 });

FDB_M("sugammadex", {
  inn: "Sugammadex", atc: "V03AB35", cls: "Selective relaxant binding agent (reverses rocuronium/vecuronium)",
  linked: ["rocuronium", "vecuronium", "neostigmine", "atropine"],
  forms: ["Injection 100 mg/mL: 200 mg/2 mL and 500 mg/5 mL vials [FDA]."],
  moa: "A modified gamma-cyclodextrin that encapsulates rocuronium or vecuronium, ending the block [FDA].",
  pk: ["Dosed on actual body weight [FDA].", "Binds progestogen — hormonal contraceptives need a non-hormonal back-up for 7 days [FDA].", "Toremifene can delay recovery [FDA]."],
  ind: { adult: ["Reversal of rocuronium- or vecuronium-induced neuromuscular block after surgery [FDA]."], paed: ["Same, from birth [FDA]."] },
  adult: [["Moderate block (2nd twitch of TOF reappeared)", "2 mg/kg single IV bolus [FDA]."], ["Deep block (1–2 post-tetanic counts, no TOF twitch)", "4 mg/kg single IV bolus [FDA]."], ["Immediate reversal after rocuronium 1.2 mg/kg (rocuronium only)", "16 mg/kg about 3 min after the rocuronium dose [FDA]."]],
  paed: { tiers: ["From birth: 2 mg/kg or 4 mg/kg by twitch response, as for adults; may dilute to 10 mg/mL [FDA].", "Immediate (16 mg/kg) reversal not studied in children [FDA]."], transition: "Same mg/kg at all ages.", calcNote: "mg/kg actual weight." },
  adj: { renal: "Severe kidney impairment (CrCl < 30, incl. dialysis): not recommended [FDA].", pregnancy: "Insufficient data [FDA].", other: "Ventilate until spontaneous breathing and airway are secure; watch for recurrence of block after extubation [FDA]. Re-dosing rocuronium soon after needs waiting times or a non-steroidal blocker [FDA]." },
  tox: { human: "Accidental 40 mg/kg caused no significant effects [FDA].", animal: LD, manage: "Supportive; high-flux haemodialysis removes about 70% [FDA]." },
  contra: ["Known hypersensitivity, including anaphylaxis (has occurred without prior exposure) [FDA]."],
  ae: { common: ["Vomiting, pain, nausea, hypotension, headache [FDA]."], serious: ["Anaphylaxis [FDA]", "Marked bradycardia, some with cardiac arrest, within minutes [FDA]", "Recurrence of block (under-dosing); coagulopathy-related bleeding signals (aPTT/PT rise) [FDA]"] },
  monitor: ["Twitch (TOF/PTC) monitoring to choose dose; heart rate; ventilation until full recovery [FDA]."],
  local: notBT("Neostigmine with atropine is the NEML reversal [BT-NEML]."),
  calc: [
    { drug: "sugammadex", indication_id: "mod", label: "Moderate block — 2 mg/kg", route: "IV", population: pop(0, null, null, null),
      basis: "mg_per_kg", dose: { value: 2, unit: "mg", per: "dose" }, interval_h: null, divided_doses: 1, caps: {}, weight_basis: "actual",
      formulations: [{ form: "vial", strength: 100, unit: "mg/mL" }], rounding: "To 0.1 mL (children: dilute to 10 mg/mL)",
      renal: [{ crcl_min: 0, crcl_max: 29.999, action: "avoid", note: "CrCl under 30 (incl. dialysis): not recommended" }], flags: ["Single bolus over 10 s", "When the 2nd TOF twitch has reappeared"], sources: ["FDA"] },
    { drug: "sugammadex", indication_id: "deep", label: "Deep block — 4 mg/kg", route: "IV", population: pop(0, null, null, null),
      basis: "mg_per_kg", dose: { value: 4, unit: "mg", per: "dose" }, interval_h: null, divided_doses: 1, caps: {}, weight_basis: "actual",
      formulations: [{ form: "vial", strength: 100, unit: "mg/mL" }], rounding: "To 0.1 mL",
      renal: [{ crcl_min: 0, crcl_max: 29.999, action: "avoid", note: "CrCl under 30 (incl. dialysis): not recommended" }], flags: ["1–2 post-tetanic counts, no TOF response"], sources: ["FDA"] },
    { drug: "sugammadex", indication_id: "imm", label: "Immediate reversal (rocuronium 1.2 mg/kg) — 16 mg/kg", route: "IV", population: ADULT,
      basis: "mg_per_kg", dose: { value: 16, unit: "mg", per: "dose" }, interval_h: null, divided_doses: 1, caps: {}, weight_basis: "actual",
      formulations: [{ form: "vial", strength: 100, unit: "mg/mL" }], rounding: "To 0.1 mL",
      renal: [{ crcl_min: 0, crcl_max: 29.999, action: "avoid", note: "CrCl under 30 (incl. dialysis): not recommended" }], flags: ["Rocuronium only — not vecuronium", "Not studied in children"], sources: ["FDA"] }
  ],
  sources: [["Harriet Lane", "The Harriet Lane Handbook, 23rd ed. (Johns Hopkins Hospital; Elsevier 2023) — Chapter 30 Formulary and Chapter 31 Drugs in Kidney Failure; children's doses checked Dec 2026", ""], ["FDA", "BRIDION (sugammadex) injection — Merck (NDA022225), label effective 2026-03-13", CU_DM("5171d883-fe8f-482c-97ab-40b00975b64a")], NEML_SRC],
  dose: { tagline: "Reverses rocuronium/vecuronium — 2 mg/kg (moderate), 4 mg/kg (deep), 16 mg/kg (immediate, rocuronium).",
    adult: [{ ind: "Moderate block", text: "2 mg/kg IV bolus.", calc: ["mod"] }, { ind: "Deep block", text: "4 mg/kg IV bolus.", calc: ["deep"] }, { ind: "Immediate reversal", text: "16 mg/kg (rocuronium only).", calc: ["imm"] }],
    child: [{ ind: "From birth", text: "2 or 4 mg/kg by twitch response.", calc: ["mod", "deep"] }] }
});

FDB_M("temazepam", {
  inn: "Temazepam", atc: "N05CD07", cls: "Benzodiazepine hypnotic",
  linked: ["diazepam", "lorazepam", "zolpidem"],
  forms: ["Capsules 7.5, 15, 22.5, 30 mg [FDA]."],
  moa: "Enhances GABA-A receptor inhibition [FDA].",
  pk: ["Terminal half-life about 3.5–18 h; glucuronidated, no active metabolites [FDA]."],
  ind: { adult: ["Short-term treatment of insomnia (generally 7–10 days) [FDA]."], paed: ["Not established [FDA]."] },
  adult: [["Insomnia", "15 mg at bedtime; 7.5 mg may be enough (transient insomnia); some need 30 mg [FDA]."], ["Elderly or debilitated", "Start 7.5 mg [FDA]."], ["Stopping", "Taper gradually after continued use [FDA]."]],
  paed: { tiers: ["Not established [FDA]."], transition: "Adults.", calcNote: "Fixed dose." },
  adj: { pregnancy: "Neonatal sedation and withdrawal with late-pregnancy use; pregnancy registry [FDA]. Present in breast milk — sedation and poor feeding reported [FDA].", other: "Elderly: start 7.5 mg — falls and confusion [FDA]." },
  tox: { human: "Somnolence, confusion, coma, reduced reflexes, respiratory depression, hypotension [FDA].", animal: LD, manage: "Supportive airway care; flumazenil only with caution (seizure risk) [FDA]." },
  contra: ["Pregnancy (older labels) — benzodiazepines may cause fetal harm [FDA]."],
  ae: { common: ["Drowsiness, headache, fatigue, nervousness, lethargy, dizziness, nausea [FDA]."], serious: ["Profound sedation and respiratory depression with opioids (boxed) [FDA]", "Abuse, dependence and life-threatening withdrawal (boxed) [FDA]", "Complex sleep behaviours (sleep-driving); anterograde amnesia; worsening depression [FDA]"] },
  monitor: ["Use for the shortest time; review need at 7–10 days; respiratory status with opioids [FDA]."],
  local: notBT("Diazepam and lorazepam are the NEML benzodiazepines [BT-NEML]."),
  calc: [
    { drug: "temazepam", indication_id: "adult", label: "Insomnia — 7.5–30 mg at bedtime", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 15, unit: "mg", per: "dose" }, interval_h: 24, caps: { max_single: 30, max_daily: 30, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "cap", strength: 15, unit: "mg/cap" }, { form: "cap", strength: 7.5, unit: "mg/cap" }, { form: "cap", strength: 30, unit: "mg/cap" }], rounding: "Whole capsules",
      flags: ["Elderly or debilitated: start 7.5 mg", "Usually 7–10 days only", "Avoid with opioids"], sources: ["FDA"] }
  ],
  sources: [["FDA", "Temazepam capsules (NDA018163) — PD-Rx listing, label effective 2026-10-06", CU_DM("97afda58-4daf-4192-bd87-3ccbb000ee52")], NEML_SRC],
  dose: { tagline: "Short-term hypnotic — 15 mg at bedtime (7.5 mg in the elderly) for 7–10 days.",
    boxedTitle: "Opioid co-use; abuse, misuse and addiction; dependence and withdrawal",
    boxed: "Concomitant use of benzodiazepines and opioids may result in profound sedation, respiratory depression, coma, and death. Reserve concomitant prescribing of these drugs in patients for whom alternative treatment options are inadequate. Limit dosages and durations to the minimum required. Follow patients for signs and symptoms of respiratory depression and sedation. The use of benzodiazepines, including temazepam capsules, exposes users to risks of abuse, misuse, and addiction, which can lead to overdose or death. Abuse and misuse of benzodiazepines commonly involve concomitant use of other medications, alcohol, and/or illicit substances, which is associated with an increased frequency of serious adverse outcomes. Before prescribing temazepam capsules and throughout treatment, assess each patient's risk for abuse, misuse, and addiction. The continued use of benzodiazepines, including temazepam capsules, may lead to clinically significant physical dependence. The risks of dependence and withdrawal increase with longer treatment duration and higher daily dose. Abrupt discontinuation or rapid dosage reduction of temazepam capsules after continued use may precipitate acute withdrawal reactions, which can be life-threatening. To reduce the risk of withdrawal reactions, use a gradual taper to discontinue temazepam capsules or reduce the dosage. [FDA].",
    adult: [{ ind: "Insomnia", text: "15 mg at bedtime (7.5–30 mg).", calc: ["adult"] }, { ind: "Elderly", text: "Start 7.5 mg." }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("pimozide", {
  inn: "Pimozide", atc: "N05AG02", cls: "Antipsychotic (diphenylbutylpiperidine)",
  linked: ["haloperidol", "aripiprazole", "clonidine"],
  forms: ["Tablets 1, 2 mg (scored) [FDA]."],
  moa: "Blocks central dopamine D2 receptors [FDA].",
  pk: ["Half-life about 55 h [FDA].", "CYP3A4 and CYP2D6 substrate — poor 2D6 metabolisers need lower doses [FDA]."],
  ind: { adult: ["Suppression of motor and phonic tics in Tourette's disorder after failure of standard treatment [FDA]."], paed: ["Tourette's disorder from 12 years; limited data under 12 [FDA]."] },
  adult: [["Tourette's (adult)", "1–2 mg/day in divided doses; increase every other day; most need < 0.2 mg/kg/day or 10 mg/day, whichever is less [FDA]."], ["CYP2D6", "Genotype above 4 mg/day; poor metabolisers max 4 mg/day, increases no sooner than every 14 days [FDA]."]],
  paed: { tiers: ["Children: start 0.05 mg/kg at bedtime; increase every 3rd day to max 0.2 mg/kg/day, never > 10 mg/day [FDA].", "Above 0.05 mg/kg/day: CYP2D6 genotype; poor metabolisers max 0.05 mg/kg/day [FDA]."], transition: "Adult schedule from 12 years.", calcNote: "mg/kg in children." },
  adj: { other: "Baseline and periodic ECG; stop if QTc > 0.47 s (children) or > 0.52 s (adults), or rises > 25% [UNVERIFIED-KNOWLEDGE]. Reduce dose periodically to check that tics persist; withdraw gradually [FDA]." },
  tox: { human: "ECG changes (QT prolongation, ventricular arrhythmia), severe extrapyramidal reactions, hypotension, respiratory depression [FDA].", animal: LD, manage: "ECG monitoring for at least 4 days (long half-life); supportive [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Simple tics or tics not due to Tourette's; drugs that cause tics (methylphenidate, amphetamines) [FDA].", "Congenital long QT, history of arrhythmia, other QT-prolonging drugs, hypokalaemia or hypomagnesaemia [FDA].", "Macrolides (clarithromycin, erythromycin), azole antifungals, protease inhibitors, nefazodone, zileuton, SSRIs such as sertraline, paroxetine, citalopram, escitalopram [FDA].", "Severe CNS depression or coma; hypersensitivity [FDA]."],
  ae: { common: ["Sedation, dry mouth, constipation, akathisia, extrapyramidal reactions, visual disturbance [FDA]."], serious: ["Sudden death and ventricular arrhythmia (QT prolongation) [FDA]", "Tardive dyskinesia; neuroleptic malignant syndrome; neutropenia/agranulocytosis; increased mortality in elderly dementia patients [FDA]"] },
  monitor: ["ECG at baseline and during titration; potassium and magnesium; CBC if risk of neutropenia [FDA]."],
  local: notBT("Haloperidol is the NEML option for tics [BT-NEML]."),
  calc: [
    { drug: "pimozide", indication_id: "adult", label: "Tourette's — start 1–2 mg/day (12 years and over)", route: "PO", population: pop(144, null, null, null),
      basis: "fixed", dose: { value: 1, value_max: 2, unit: "mg", per: "day" }, interval_h: 12, divided_doses: 2, caps: { max_daily: 10, unit: "mg" }, weight_basis: "actual",
      formulations: [{ form: "tab", strength: 1, unit: "mg/tab" }, { form: "tab", strength: 2, unit: "mg/tab" }], rounding: "Whole or half tablets",
      flags: ["Increase every other day", "Max 0.2 mg/kg/day or 10 mg/day, whichever is less", "> 4 mg/day: CYP2D6 genotype first", "ECG at baseline"], sources: ["FDA"] },
    { drug: "pimozide", indication_id: "child", label: "Child — start 0.05 mg/kg at bedtime", route: "PO", population: pop(24, 143.99, null, null),
      basis: "mg_per_kg", dose: { value: 0.05, unit: "mg", per: "dose" }, interval_h: 24, caps: { max_daily: 10, unit: "mg" }, weight_basis: "actual",
      formulations: [{ form: "tab", strength: 1, unit: "mg/tab" }], rounding: "Nearest half tablet",
      flags: ["Increase every 3rd day to max 0.2 mg/kg/day (≤ 10 mg/day)", "> 0.05 mg/kg/day: CYP2D6 genotype first", "ECG at baseline"], sources: ["FDA"] }
  ],
  sources: [["FDA", "Pimozide tablets — Par (ANDA204521), label effective 2026-08-12", CU_DM("70b079e2-a1f7-4a93-8685-d60a4d7c1280")], NEML_SRC],
  dose: { tagline: "Second-line drug for Tourette's tics — tiny doses, ECG first, many contraindicated co-drugs (QT).",
    adult: [{ ind: "Tourette's", text: "1–2 mg/day divided; max 10 mg/day (0.2 mg/kg/day).", calc: ["adult"] }],
    child: [{ ind: "Tourette's", text: "0.05 mg/kg at bedtime; max 0.2 mg/kg/day.", calc: ["child"] }] }
});

FDB_M("tetrabenazine", {
  inn: "Tetrabenazine", atc: "N07XX06", cls: "VMAT2 inhibitor (anti-chorea)",
  linked: ["haloperidol"],
  forms: ["Tablets 12.5, 25 mg [FDA]."],
  moa: "Reversibly depletes monoamines (dopamine) from nerve terminals by inhibiting VMAT2 [FDA].",
  pk: ["Active metabolites (α- and β-HTBZ) are CYP2D6 substrates — strong 2D6 inhibitors (fluoxetine, paroxetine, quinidine) cap the dose [FDA]."],
  ind: { adult: ["Chorea in Huntington's disease [FDA]."], paed: ["Not established [FDA]."] },
  adult: [["Huntington's chorea", "Week 1: 12.5 mg each morning; week 2: 12.5 mg twice daily; then raise by 12.5 mg weekly to a tolerated effective dose [FDA]."], ["Dose splitting", "37.5–50 mg/day in 3 doses, max single dose 25 mg [FDA]."], ["Above 50 mg/day", "CYP2D6 genotype first: poor metabolisers max 50 mg/day (25 mg/dose); others max 100 mg/day (37.5 mg/dose) [FDA]."]],
  paed: { tiers: ["Not established [FDA]."], transition: "Adults.", calcNote: "Weekly titration." },
  adj: { hepatic: "Contraindicated in hepatic impairment [FDA].", pregnancy: "May cause fetal harm (animal data) [FDA].", other: "With strong CYP2D6 inhibitors: max 50 mg/day, 25 mg/dose [FDA]. Re-evaluate mood, cognition, rigidity and function regularly [FDA]." },
  tox: { human: "Acute dystonia, oculogyric crisis, nausea, vomiting, sweating, sedation, hypotension, confusion, hallucinations [FDA].", animal: LD, manage: "Supportive [FDA]." },
  contra: ["Actively suicidal; untreated or inadequately treated depression [FDA].", "Hepatic impairment [FDA].", "MAOI use or within 14 days; reserpine within 20 days; deutetrabenazine or valbenazine [FDA]."],
  ae: { common: ["Sedation, insomnia, depression, fatigue, anxiety, akathisia, nausea, parkinsonism [FDA]."], serious: ["Depression and suicidality (boxed) [FDA]", "Neuroleptic malignant syndrome; QT prolongation; dysphagia; orthostatic hypotension [FDA]"] },
  monitor: ["Mood and suicidality at every visit; parkinsonism and swallowing; QTc with QT drugs [FDA]."],
  local: notBT("Haloperidol is the NEML option for chorea [BT-NEML]."),
  calc: [
    { drug: "tetrabenazine", indication_id: "start", label: "Week 1 — 12.5 mg each morning", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 12.5, unit: "mg", per: "dose" }, interval_h: 24, caps: { max_single: 37.5, max_daily: 100, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "tab", strength: 12.5, unit: "mg/tab" }, { form: "tab", strength: 25, unit: "mg/tab" }], rounding: "Whole tablets",
      flags: ["Week 2: 12.5 mg twice daily; then +12.5 mg/day each week", "37.5–50 mg/day: three doses (≤ 25 mg each)", "> 50 mg/day: CYP2D6 genotype first"], sources: ["FDA"] }
  ],
  sources: [["FDA", "XENAZINE (tetrabenazine) tablets — Lundbeck (NDA021894), label effective 2026-11-06", CU_DM("ac768bab-8afa-4446-bc7f-caeeffec0cda")], NEML_SRC],
  dose: { tagline: "Huntington's chorea — start 12.5 mg daily, build up weekly; watch for depression and suicidality.",
    boxedTitle: "Depression and suicidality",
    boxed: "XENAZINE can increase the risk of depression and suicidal thoughts and behavior (suicidality) in patients with Huntington's disease. Anyone considering the use of XENAZINE must balance the risks of depression and suicidality with the clinical need for control of chorea. Close observation of patients for the emergence or worsening of depression, suicidality, or unusual changes in behavior should accompany therapy. Patients, their caregivers, and families should be informed of the risk of depression and suicidality and should be instructed to report behaviors of concern promptly to the treating physician. Particular caution should be exercised in treating patients with a history of depression or prior suicide attempts or ideation, which are increased in frequency in Huntington's disease. XENAZINE is contraindicated in patients who are actively suicidal, and in patients with untreated or inadequately treated depression. [FDA].",
    adult: [{ ind: "Huntington's chorea", text: "12.5 mg daily → weekly +12.5 mg; usual max 50 mg/day (100 mg if genotyped EM).", calc: ["start"] }],
    child: [{ ind: "—", text: "Not established." }] }
});


FDB_M("rufinamide", {
  inn: "Rufinamide", atc: "N03AF03", cls: "Antiepileptic (triazole derivative)",
  linked: ["clobazam", "valproic-acid", "lamotrigine"],
  forms: ["Tablets 200, 400 mg (scored; may be halved or crushed); oral suspension 40 mg/mL [FDA]."],
  moa: "Thought to prolong the inactive state of sodium channels [FDA].",
  pk: ["Half-life about 6–10 h; take with food [FDA].", "Valproate raises levels — start lower [FDA]; reduces hormonal contraceptive effect [FDA]."],
  ind: { adult: ["Adjunct for seizures of Lennox–Gastaut syndrome [FDA]."], paed: ["Lennox–Gastaut syndrome from 1 year [FDA]."] },
  adult: [["Lennox–Gastaut (17 y +)", "Start 400–800 mg/day in 2 doses; raise by 400–800 mg every other day to max 3,200 mg/day [FDA]."], ["On valproate", "Start below 400 mg/day [FDA]."]],
  paed: { tiers: ["1–<17 years: start about 10 mg/kg/day in 2 doses; raise by 10 mg/kg every other day to 45 mg/kg/day, max 3,200 mg/day [FDA].", "On valproate: start below 10 mg/kg/day [FDA]."], transition: "Adult dosing from 17 years.", calcNote: "mg/kg/day in 2 doses." },
  adj: { renal: "No change; haemodialysis removes about 30% — consider supplementing [FDA].", hepatic: "Severe impairment: not recommended; mild–moderate: caution [FDA].", pregnancy: "May cause fetal harm (animal data); pregnancy registry [FDA]." },
  tox: { human: "Expected: somnolence, ataxia, vomiting [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "Supportive; haemodialysis partly removes [FDA]." },
  contra: ["Familial short QT syndrome [FDA]."],
  ae: { common: ["Somnolence, vomiting, headache, fatigue, dizziness, nausea [FDA]."], serious: ["QT shortening [FDA]", "Multi-organ hypersensitivity (DRESS) [FDA]", "Suicidal thoughts; status epilepticus on abrupt withdrawal [FDA]"] },
  monitor: ["Seizure diary; mood; rash and fever (hypersensitivity) [FDA]."],
  local: notBT("Valproate, lamotrigine and clobazam are the NEML options for LGS [BT-NEML]."),
  calc: [
    { drug: "rufinamide", indication_id: "adult", label: "Adult — start 400–800 mg/day in 2 doses", route: "PO", population: pop(204, null, null, null),
      basis: "fixed", dose: { value: 400, value_max: 800, unit: "mg", per: "day" }, interval_h: 12, divided_doses: 2, caps: { max_daily: 3200, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "tab", strength: 200, unit: "mg/tab" }, { form: "tab", strength: 400, unit: "mg/tab" }], rounding: "Whole or half tablets",
      flags: ["With food", "Raise by 400–800 mg every other day to 3,200 mg/day", "On valproate: start lower than 400 mg/day"], sources: ["FDA"] },
    { drug: "rufinamide", indication_id: "child", label: "Child 1–<17 y — start 10 mg/kg/day in 2 doses", route: "PO", population: pop(12, 203.99, null, null),
      basis: "mg_per_kg", dose: { value: 10, unit: "mg", per: "day" }, interval_h: 12, divided_doses: 2, caps: { max_daily: 3200, unit: "mg" }, weight_basis: "actual",
      formulations: [{ form: "susp", strength: 40, unit: "mg/mL" }, { form: "tab", strength: 200, unit: "mg/tab" }], rounding: "To 0.5 mL",
      flags: ["With food", "Raise by 10 mg/kg/day every other day to 45 mg/kg/day (max 3,200 mg)", "On valproate: start lower"], sources: ["FDA"] },
    { drug: "rufinamide", indication_id: "child_max", label: "Child — target max 45 mg/kg/day", route: "PO", population: pop(12, 203.99, null, null),
      basis: "mg_per_kg", dose: { value: 45, unit: "mg", per: "day" }, interval_h: 12, divided_doses: 2, caps: { max_daily: 3200, unit: "mg" }, weight_basis: "actual",
      formulations: [{ form: "susp", strength: 40, unit: "mg/mL" }, { form: "tab", strength: 200, unit: "mg/tab" }, { form: "tab", strength: 400, unit: "mg/tab" }], rounding: "To 0.5 mL", flags: ["Never above 3,200 mg/day"], sources: ["FDA"] }
  ],
  sources: [["Harriet Lane", "The Harriet Lane Handbook, 23rd ed. (Johns Hopkins Hospital; Elsevier 2023) — Chapter 30 Formulary and Chapter 31 Drugs in Kidney Failure; children's doses checked Dec 2026", ""], ["FDA", "BANZEL (rufinamide) tablets and suspension — Eisai (NDA021911), label effective 2022-12-15", CU_DM("0a3fa925-1abd-458a-bd57-4ae780a1ef2d")], NEML_SRC],
  dose: { tagline: "Lennox–Gastaut add-on — child 10 → 45 mg/kg/day, adult up to 3,200 mg/day, in 2 doses with food.",
    adult: [{ ind: "Lennox–Gastaut", text: "400–800 mg/day → max 3,200 mg/day, 2 doses.", calc: ["adult"] }],
    child: [{ ind: "Lennox–Gastaut (≥ 1 y)", text: "10 mg/kg/day → 45 mg/kg/day, 2 doses.", calc: ["child", "child_max"] }] }
});

FDB_M("tiagabine", {
  inn: "Tiagabine", atc: "N03AG06", cls: "Antiepileptic (GABA reuptake inhibitor)",
  linked: ["carbamazepine", "levetiracetam", "lamotrigine"],
  forms: ["Tablets 2, 4, 12, 16 mg [FDA]."],
  moa: "Blocks GABA reuptake into neurons and glia (GAT-1), raising synaptic GABA [FDA].",
  pk: ["Half-life 7–9 h; 2–5 h with enzyme inducers (carbamazepine, phenytoin, primidone, phenobarbital) [FDA].", "Doses are based on induced patients; non-induced patients need lower doses and slower titration [FDA]."],
  ind: { adult: ["Adjunct for partial seizures [FDA]."], paed: ["Adjunct for partial seizures from 12 years [FDA]."] },
  adult: [["Partial seizures (on enzyme inducers)", "4 mg once daily; raise by 4–8 mg/day weekly to response, up to 56 mg/day in 2–4 doses [FDA]."], ["Not on inducers", "Lower doses and slower titration [FDA]."], ["Rules", "With food; no loading dose; no rapid escalation; don't double a missed dose [FDA]."]],
  paed: { tiers: ["12–18 years (induced): 4 mg once daily; +4 mg at week 2; then +4–8 mg weekly to 32 mg/day in 2–4 doses [FDA].", "Under 12: not established [FDA].", "2 years and over (limited data): start 0.25 mg/kg/day in 3 doses; raise every 4 weeks to 0.5, 1, then 1.5 mg/kg/day (Harriet Lane)"], transition: "Adult maximum 56 mg/day.", calcNote: "Fixed titration." },
  adj: { hepatic: "Reduce dose or lengthen interval in hepatic impairment [FDA].", pregnancy: "Teratogenic in animals [FDA].", other: "Off-label use in people without epilepsy caused new seizures and status epilepticus [FDA]." },
  tox: { human: "Up to 800 mg: somnolence, confusion, agitation, myoclonus, status epilepticus, coma [FDA].", animal: LD, manage: "Supportive; seizure control [FDA]." },
  contra: ["Hypersensitivity [FDA]."],
  ae: { common: ["Dizziness, asthenia, somnolence, nervousness, tremor, poor concentration, nausea [FDA]."], serious: ["New-onset seizures/status epilepticus in people without epilepsy [FDA]", "Non-convulsive status epilepticus (spike-wave stupor); suicidal thoughts; serious rash [FDA]"] },
  monitor: ["Seizure control; confusion or stupor (EEG if suspected) [FDA]."],
  local: notBT("Carbamazepine and valproate are the NEML focal-seizure drugs [BT-NEML]."),
  calc: [
    { drug: "tiagabine", indication_id: "start", label: "Start — 4 mg once daily (12 years +, on inducers)", route: "PO", population: pop(144, null, null, null),
      basis: "fixed", dose: { value: 4, unit: "mg", per: "dose" }, interval_h: 24, caps: { max_daily: 56, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "tab", strength: 4, unit: "mg/tab" }, { form: "tab", strength: 2, unit: "mg/tab" }], rounding: "Whole tablets",
      flags: ["With food", "Raise by 4–8 mg/day weekly; total in 2–4 doses", "Max 56 mg/day adults, 32 mg/day ages 12–18", "Not on inducers: lower doses, slower"], sources: ["FDA"] }
  ],
  sources: [["Harriet Lane", "The Harriet Lane Handbook, 23rd ed. (Johns Hopkins Hospital; Elsevier 2023) — Chapter 30 Formulary and Chapter 31 Drugs in Kidney Failure; children's doses checked Dec 2026", ""], ["FDA", "Tiagabine hydrochloride tablets — Novadoz (ANDA214816), label effective 2021-03-01", CU_DM("7c034fe0-cdac-49e1-8e39-592846ea3bec")], NEML_SRC],
  dose: { tagline: "Add-on for partial seizures (12 y +) — start 4 mg daily, build slowly; never used off-label.",
    adult: [{ ind: "Partial seizures", text: "4 mg daily → max 56 mg/day in 2–4 doses.", calc: ["start"] }],
    child: [{ ind: "12–18 years", text: "4 mg daily → max 32 mg/day.", calc: ["start"] }, { ind: "2–11 years (Harriet Lane, limited data)", text: "Start 0.25 mg/kg/day in 3 doses; step up every 4 weeks (Harriet Lane)." }] }
});


})();
/* Brands (PharmEasy India, MedEx Bangladesh), 2026-12-09 */
(function(){ const B = {};
  Object.entries(B).forEach(([id,b]) => { if (window.FDB && window.FDB[id] && !((window.FDB[id].brands||{}).IN||[]).length) window.FDB[id].brands = b; }); })();
/* Brands (PharmEasy India, MedEx Bangladesh), 2026-12-09 */
(function(){ const B = {"temazepam":{"IN":[],"BD":[["Temixil","Renata PLC","10 mg"]],"src":["https://medex.com.bd/brands/31419/temixil-10-mg-tablet"]},"tetrabenazine":{"IN":[["Ticrest","Chemo Healthcare Pvt Ltd","Ticrest 25Mg Strip Of 10 Tablets"],["Atrest","Centaur Pharmaceuticals Pvt Ltd","Atrest 25Mg Strip Of 10 Tablets"]],"BD":[["Ticfree","Everest Pharmaceuticals Ltd","12.5 mg"],["Tetrazin","Beacon Pharmaceuticals PLC","12.5 mg"],["Ticstop","Square Pharmaceuticals PLC","25 mg"]],"src":["https://pharmeasy.in/online-medicine-order/ticrest-25mg-strip-of-10-tablets-4486808","https://pharmeasy.in/online-medicine-order/atrest-25mg-strip-of-10-tablets-184359","https://medex.com.bd/brands/35809/ticfree-125-mg-tablet","https://medex.com.bd/brands/16710/tetrazin-125-mg-tablet","https://medex.com.bd/brands/34168/ticstop-25-mg-tablet"]}};
  Object.entries(B).forEach(([id,b]) => { if (window.FDB && window.FDB[id] && !((window.FDB[id].brands||{}).IN||[]).length) window.FDB[id].brands = b; }); })();
/* Brands (PharmEasy India, MedEx Bangladesh), 2026-12-09 */
(function(){ const B = {"tiagabine":{"IN":[["Tigatel","Sun Pharma","Tigatel 2Mg Strip Of 10 Tablets"]],"BD":[],"src":["https://pharmeasy.in/online-medicine-order/tigatel-2mg-tablet-66921"]}};
  Object.entries(B).forEach(([id,b]) => { if (window.FDB && window.FDB[id] && !((window.FDB[id].brands||{}).IN||[]).length) window.FDB[id].brands = b; }); })();
