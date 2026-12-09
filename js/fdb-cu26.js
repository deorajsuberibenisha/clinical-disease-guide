/* Clinical Disease Guide — Drug monograph database, batch CU-26 (9 Dec 2026): saquinavir, tipranavir, sodium oxybate, pitolisant, solriamfetol.
   Common drugs, priority list. Sources: FDA labels (DailyMed set IDs).
   Same rules as js/fdb-a2.js. Uses FDB_M from js/fdb-a2.js (must load after it). */
(function () { // CU-26 scope
const NEML_SRC = ["BT-NEML", "National Essential Medicines List 2025 — Ministry of Health, Bhutan", ""];
const CU_DM = id => "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=" + id;
const notBT = (alt) => ({ neml: "Not on the Bhutan NEML 2025 [BT-NEML]." + (alt ? " " + alt : ""), strengths: "Not available through the Bhutan formulary.", stg: "Not in Bhutan STG 2024 [BT-STG]." });
const LD = "Animal LD50: Not established in primary source. [NEP]";
const ADULT = { min_age_months: 216, max_age_months: null, min_weight_kg: null, max_weight_kg: null };
const pop = (a, b, w1, w2) => ({ min_age_months: a, max_age_months: b, min_weight_kg: w1, max_weight_kg: w2 });

FDB_M("saquinavir", {
  inn: "Saquinavir", atc: "J05AE01", cls: "HIV-1 protease inhibitor (ritonavir-boosted)", risk: "Standard",
  linked: ["ritonavir", "atazanavir", "darunavir", "clarithromycin"],
  forms: ["Capsules 200 mg; film-coated tablets 500 mg (Invirase) [FDA]."],
  moa: "Inhibits HIV-1 protease so new virus particles stay immature and non-infectious [UNVERIFIED-KNOWLEDGE].",
  pk: ["Must be boosted: ritonavir strongly inhibits saquinavir metabolism [FDA].", "Take within 2 h after a meal [FDA]."],
  ind: { adult: ["HIV-1 infection in adults (over 16 years), with ritonavir and other antiretrovirals [FDA]."], paed: ["No reliable paediatric dose — QT/PR risk thresholds could not be met [FDA]."] },
  adult: [["HIV-1 (boosted)", "1,000 mg twice daily (2 × 500 mg tablets or 5 × 200 mg capsules) with ritonavir 100 mg twice daily, within 2 h after a meal [FDA]."], ["With lopinavir/ritonavir 400/100 mg", "No extra ritonavir needed [FDA]."], ["Cannot swallow capsules", "Open capsules and mix with 15 mL sugar or sorbitol syrup, or 3 teaspoons jam [FDA]."]],
  paed: { tiers: ["Not recommended — no dose both effective and below QT/PR concern thresholds [FDA]."], transition: "Over 16 years.", calcNote: "Fixed dose." },
  adj: { hepatic: "Contraindicated (boosted) in severe liver impairment [FDA].", other: "ECG before starting; avoid other QT-prolonging drugs; many CYP3A interactions [FDA]." },
  tox: { human: "One patient took 8 g alone without toxicity (emesis induced); limited experience [FDA].", animal: LD, manage: "Supportive [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Congenital long QT; refractory hypokalaemia or hypomagnesaemia; drugs that raise saquinavir levels and prolong QT [FDA].", "Complete AV block without a pacemaker, or high risk of it [FDA].", "Severe hypersensitivity (e.g. anaphylaxis, SJS) [FDA].", "Severe liver impairment (with ritonavir) [FDA].", "CYP3A substrates with serious toxicity at raised levels (see label table) [FDA]."] ,
  ae: { common: ["Nausea, diarrhoea, abdominal pain, fatigue [UNVERIFIED-KNOWLEDGE]."], serious: ["QT and PR prolongation, torsades de pointes [FDA]", "Hepatotoxicity, diabetes, lipid rise, fat redistribution [UNVERIFIED-KNOWLEDGE]"] },
  monitor: ["ECG before starting and during treatment; LFTs; glucose and lipids [UNVERIFIED-KNOWLEDGE]."],
  local: notBT("Bhutan uses dolutegravir-based ART (national programme); saquinavir not supplied."),
  calc: [
    { drug: "saquinavir", indication_id: "adult", label: "HIV-1 — 1,000 mg twice daily + ritonavir 100 mg", route: "PO", population: pop(192, null, null, null),
      basis: "fixed", dose: { value: 1000, unit: "mg", per: "dose" }, interval_h: 12, caps: { max_single: 1000, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "tablet", strength: 500, unit: "mg", whole: true }], rounding: "2 × 500 mg tablets",
      flags: ["Always with ritonavir 100 mg", "Within 2 h after a meal", "ECG before starting"], sources: ["FDA"] }
  ],
  sources: [["FDA", "INVIRASE (saquinavir mesylate) capsules and tablets — Genentech, label 2016-05-10 (last FDA label)", CU_DM("09f4482d-75a8-4c98-bd00-08108da675c8")], NEML_SRC],
  dose: { tagline: "Boosted protease inhibitor — 1,000 mg twice daily with ritonavir 100 mg; QT risk, ECG first.",
    adult: [{ ind: "HIV-1", text: "1,000 mg + ritonavir 100 mg twice daily.", calc: ["adult"] }],
    child: [{ ind: "—", text: "Not recommended." }] }
});

FDB_M("tipranavir", {
  inn: "Tipranavir", atc: "J05AE09", cls: "HIV-1 protease inhibitor (non-peptidic, ritonavir-boosted)", risk: "Standard",
  linked: ["ritonavir", "darunavir"],
  forms: ["Capsules 250 mg (Aptivus) — refrigerate unopened bottles [FDA]."],
  moa: "Non-peptidic inhibitor of HIV-1 protease, active against many PI-resistant strains [UNVERIFIED-KNOWLEDGE].",
  pk: ["Must be given with ritonavir and food for adequate levels [FDA]."],
  ind: { adult: ["Treatment-experienced HIV-1 resistant to more than one protease inhibitor, with ritonavir [FDA]."], paed: ["Same, children weighing ≥ 36 kg [FDA]."] },
  adult: [["HIV-1 (PI-resistant)", "500 mg (2 × 250 mg) with ritonavir 200 mg twice daily, with meals; swallow whole [FDA]."]],
  paed: { tiers: ["≥ 36 kg: 500 mg + ritonavir 200 mg twice daily (as adults) [FDA].", "Check the child can swallow capsules [FDA]."], transition: "Adult dose from 36 kg.", calcNote: "Fixed dose." },
  adj: { hepatic: "Contraindicated in Child-Pugh B or C [FDA]. Stop for clinical hepatitis or ALT/AST > 10 × ULN (or 5–10 × with raised bilirubin) [FDA].", other: "Caution with bleeding risk, antiplatelets or anticoagulants [FDA]." },
  tox: { human: "No known antidote [FDA].", animal: LD, manage: "Supportive; emesis or lavage for unabsorbed drug if indicated [FDA]." },
  contra: ["Moderate or severe liver impairment (Child-Pugh B or C) [FDA].", "With drugs highly dependent on CYP3A for clearance or potent CYP3A inducers (see label table) [FDA]."],
  ae: { common: ["Diarrhoea, nausea, fatigue, headache, vomiting [UNVERIFIED-KNOWLEDGE]."], serious: ["Clinical hepatitis and hepatic decompensation incl. deaths (boxed) [FDA]", "Fatal and non-fatal intracranial haemorrhage (boxed) [FDA]"] },
  monitor: ["LFTs before treatment and often during; extra care with hepatitis B or C [FDA]."],
  local: notBT("Bhutan uses dolutegravir-based ART; tipranavir not supplied."),
  calc: [
    { drug: "tipranavir", indication_id: "adult", label: "PI-resistant HIV-1 — 500 mg + ritonavir 200 mg twice daily", route: "PO", population: pop(24, null, 36, null),
      basis: "fixed", dose: { value: 500, unit: "mg", per: "dose" }, interval_h: 12, caps: { max_single: 500, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "capsule", strength: 250, unit: "mg", whole: true }], rounding: "2 capsules",
      flags: ["Always with ritonavir 200 mg and food", "Swallow whole", "Weight ≥ 36 kg"], sources: ["FDA"] }
  ],
  sources: [["FDA", "APTIVUS (tipranavir) capsules — Boehringer Ingelheim, label effective 2025-06-18", CU_DM("08982e49-d2eb-4b25-b01a-1be52fd669ef")], NEML_SRC],
  dose: { tagline: "Salvage protease inhibitor — 500 mg with ritonavir 200 mg twice daily; liver and brain-bleed warnings.",
    boxedTitle: "Hepatotoxicity and intracranial haemorrhage",
    boxed: "Hepatotoxicity: Clinical hepatitis and hepatic decompensation, including some fatalities, have been reported. Extra vigilance is warranted in patients with chronic hepatitis B or hepatitis C co-infection, as these patients have an increased risk of hepatotoxicity. Intracranial Hemorrhage: Both fatal and non-fatal intracranial hemorrhage have been reported. [FDA].",
    adult: [{ ind: "PI-resistant HIV-1", text: "500 mg + ritonavir 200 mg twice daily.", calc: ["adult"] }],
    child: [{ ind: "≥ 36 kg", text: "500 mg + ritonavir 200 mg twice daily.", calc: ["adult"] }] }
});

FDB_M("sodium-oxybate", {
  inn: "Sodium oxybate", atc: "N07XX04", cls: "CNS depressant (sodium salt of GHB)", risk: "Standard",
  linked: ["pitolisant", "solriamfetol", "modafinil", "methylphenidate"],
  forms: ["Oral solution 0.5 g/mL (Xyrem; twice nightly) [FDA].", "Extended-release powder for oral suspension 4.5, 6, 7.5, 9 g packets (Lumryz; once nightly) [FDA]."],
  moa: "Sodium salt of gamma-hydroxybutyrate (GHB); exact action in narcolepsy unknown [UNVERIFIED-KNOWLEDGE].",
  pk: ["GHB elimination half-life 0.5–1 h [FDA].", "Liver impairment raises exposure [FDA]."],
  ind: { adult: ["Cataplexy or excessive daytime sleepiness in narcolepsy [FDA]."], paed: ["Same, from 7 years [FDA]."] },
  adult: [["Narcolepsy (Xyrem)", "Start 4.5 g/night in two equal doses — at bedtime and 2.5–4 h later; raise by 1.5 g/night weekly to 6–9 g/night [FDA]."], ["Narcolepsy (Lumryz ER)", "Start 4.5 g once at bedtime; raise by 1.5 g weekly to 6–9 g once nightly [FDA]."], ["Taking it", "2 h after eating; dose in bed, lie down after [FDA]."], ["Liver impairment", "Xyrem: start at half the usual dose; Lumryz: do not start [FDA]."]],
  paed: { tiers: ["Xyrem ≥ 7 years, by weight (each of two nightly doses): 20–< 30 kg start ≤ 1 g, max 3 g; 30–< 45 kg start ≤ 1.5 g, max 3.75 g; ≥ 45 kg start ≤ 2.25 g, max 4.5 g [FDA].", "Under 20 kg: no dosing recommendation [FDA].", "Lumryz < 45 kg: start with another oxybate product [FDA]."], transition: "Adult dosing from 45 kg.", calcNote: "Per-dose weight bands (Xyrem)." },
  adj: { renal: "Not studied; high sodium load [FDA].", hepatic: "Xyrem: start at half dose [FDA].", other: "High sodium — caution in heart failure, hypertension, kidney impairment [FDA]. Controlled drug, restricted programme (REMS) in the US [FDA]." },
  tox: { human: "GHB overdose: reduced consciousness to coma, respiratory depression, seizures, bradycardia, vomiting [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "Airway, breathing, supportive care; no antidote [UNVERIFIED-KNOWLEDGE]." },
  contra: ["With sedative hypnotics [FDA].", "With alcohol [FDA].", "Succinic semialdehyde dehydrogenase deficiency [FDA]."],
  ae: { common: ["Nausea, dizziness, vomiting, enuresis, somnolence, headache [UNVERIFIED-KNOWLEDGE]."], serious: ["CNS and respiratory depression (boxed) [FDA]", "Abuse and misuse (boxed) [FDA]", "Depression and suicidality; confusion; sleepwalking [FDA]"] },
  monitor: ["Mood and suicidality; breathing in sleep apnoea; no driving for 6 h after a dose [FDA]."],
  local: notBT("Specialist sleep-medicine supply only; controlled drug."),
  calc: [
    { drug: "sodium-oxybate", indication_id: "adult", label: "Narcolepsy (Xyrem) — start 4.5 g/night: 2.25 g at bedtime + 2.25 g 2.5–4 h later", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 4.5, unit: "g", per: "day" }, interval_h: null, divided_doses: 2, caps: { max_single: 4.5, unit: "g" }, weight_basis: "NEP",
      formulations: [{ form: "oral solution", strength: 0.5, unit: "g/mL" }], rounding: "Measure in mL (4.5 mL per dose)",
      flags: ["Two doses a night", "Titrate by 0.75 g per dose weekly to 3–4.5 g per dose", "Max 9 g/night", "No alcohol or sedatives"], sources: ["FDA"] },
    { drug: "sodium-oxybate", indication_id: "child", label: "Child ≥ 7 y (Xyrem) — starting dose per dose, by weight", route: "PO", population: pop(84, 215, 20, null),
      basis: "band", bands: [{ min_weight_kg: 20, max_weight_kg: 30, text: "Start ≤ 1 g per dose (twice nightly); max 3 g per dose", daily: 1 }, { min_weight_kg: 30, max_weight_kg: 45, text: "Start ≤ 1.5 g per dose (twice nightly); max 3.75 g per dose", daily: 1.5 }, { min_weight_kg: 45, max_weight_kg: null, text: "Start ≤ 2.25 g per dose (twice nightly); max 4.5 g per dose", daily: 2.25 }],
      dose: { value: 1, unit: "g", per: "dose" }, interval_h: null, caps: { max_single: 4.5, unit: "g" }, weight_basis: "actual",
      formulations: [{ form: "oral solution", strength: 0.5, unit: "g/mL" }], rounding: "Measure in mL",
      flags: ["Under 20 kg: no recommendation", "Weekly increase ≤ 0.5 g per dose (≥ 45 kg: 0.75 g)"], sources: ["FDA"] }
  ],
  sources: [["FDA", "XYREM (sodium oxybate) oral solution — Jazz Pharmaceuticals (NDA021196), label effective 2025-07-01", CU_DM("926eb076-a4a8-45e4-91ef-411f0aa4f3ca")], ["FDA-ER", "LUMRYZ (sodium oxybate) extended-release oral suspension — Alkermes (NDA214755), label effective 2026-09-08", CU_DM("10e5e40c-52f3-4c73-8a34-2c29c690a934")], NEML_SRC],
  dose: { tagline: "GHB salt for narcolepsy with cataplexy — 4.5 g/night in two doses, titrated to 6–9 g; never with alcohol or sedatives.",
    boxedTitle: "CNS depression and abuse and misuse",
    boxed: "Central Nervous System Depression: Xyrem (sodium oxybate) is a CNS depressant. In clinical trials at recommended doses, obtundation and clinically significant respiratory depression occurred in adult patients treated with Xyrem. Many patients who received Xyrem during clinical trials in narcolepsy were receiving central nervous system stimulants. Abuse and Misuse: Xyrem (sodium oxybate) is the sodium salt of gamma-hydroxybutyrate (GHB). Abuse or misuse of illicit GHB, either alone or in combination with other CNS depressants, is associated with CNS adverse reactions, including seizure, respiratory depression, decreases in the level of consciousness, coma, and death. Because of the risks of CNS depression and abuse and misuse, Xyrem is available only through a restricted program under a Risk Evaluation and Mitigation Strategy (REMS) called the XYWAV and XYREM REMS. [FDA].",
    adult: [{ ind: "Narcolepsy", text: "4.5 g/night in two doses → 6–9 g/night.", calc: ["adult"] }],
    child: [{ ind: "Narcolepsy ≥ 7 y", text: "Weight-band start, twice nightly.", calc: ["child"] }] }
});

FDB_M("pitolisant", {
  inn: "Pitolisant", atc: "N07XX11", cls: "Histamine H3 receptor antagonist / inverse agonist", risk: "Standard",
  linked: ["sodium-oxybate", "solriamfetol", "modafinil"],
  forms: ["Tablets 4.45 mg and 17.8 mg (Wakix) [FDA]."],
  moa: "Blocks H3 autoreceptors, increasing histamine release in the brain and promoting wakefulness (exact mechanism unclear) [FDA].",
  pk: ["Median half-life about 20 h [FDA].", "Extensive liver metabolism (CYP2D6, CYP3A4) [UNVERIFIED-KNOWLEDGE]."],
  ind: { adult: ["Excessive daytime sleepiness or cataplexy in narcolepsy [FDA]."], paed: ["Same, from 6 years [FDA]."] },
  adult: [["Narcolepsy", "Week 1: 8.9 mg once daily on waking; week 2: 17.8 mg; week 3: may increase to max 35.6 mg [FDA]."], ["Moderate liver impairment (Child-Pugh B)", "Start 8.9 mg; max 17.8 mg after 14 days [FDA]."], ["eGFR < 60", "Start 8.9 mg; max 17.8 mg after 7 days; ESRD not recommended [FDA]."], ["CYP2D6 poor metabolisers", "Max 17.8 mg [FDA]."]],
  paed: { tiers: ["≥ 6 years: week 1 4.45 mg; week 2 8.9 mg; week 3 17.8 mg (max if < 40 kg); week 4 ≥ 40 kg may increase to 35.6 mg [FDA]."], transition: "Same max from 40 kg.", calcNote: "Weight band for the maximum." },
  adj: { renal: "eGFR < 60: max 17.8 mg (adult); ESRD not recommended [FDA].", hepatic: "Child-Pugh B: max 17.8 mg (adult); C contraindicated [FDA].", other: "Avoid other QT-prolonging drugs [FDA]." },
  tox: { human: "Not described [NEP].", animal: LD, manage: "Supportive; ECG for QT [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Known hypersensitivity (anaphylaxis reported) [FDA].", "Severe liver impairment [FDA]."],
  ae: { common: ["Insomnia, nausea, anxiety (adults); headache, insomnia (children) [FDA]."], serious: ["QT prolongation [FDA]"] },
  monitor: ["QTc in liver or kidney impairment [FDA]."],
  local: notBT("Specialist sleep-medicine supply only."),
  calc: [
    { drug: "pitolisant", indication_id: "adult", label: "Narcolepsy — target 17.8–35.6 mg once daily (after titration)", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 17.8, value_max: 35.6, unit: "mg", per: "dose" }, interval_h: 24, caps: { max_single: 35.6, unit: "mg" }, weight_basis: "NEP",
      renal: [{ crcl_min: 15, crcl_max: 59.999, action: "reduce_dose", set_value: 8.9, set_value_max: 17.8, note: "eGFR < 60: 8.9 mg, max 17.8 mg" }, { crcl_min: 0, crcl_max: 14.999, action: "avoid", note: "ESRD: not recommended" }],
      formulations: [{ form: "tablet", strength: 17.8, unit: "mg", whole: true }], rounding: "Whole tablets",
      flags: ["Start 8.9 mg week 1", "Take on waking", "Child-Pugh B or CYP2D6 PM: max 17.8 mg"], sources: ["FDA"] },
    { drug: "pitolisant", indication_id: "child", label: "Child ≥ 6 y — maximum dose by weight", route: "PO", population: pop(72, 215, null, null),
      basis: "band", bands: [{ min_weight_kg: 0, max_weight_kg: 40, text: "Titrate 4.45 → 8.9 → 17.8 mg once daily; max 17.8 mg", daily: 17.8 }, { min_weight_kg: 40, max_weight_kg: null, text: "Titrate 4.45 → 8.9 → 17.8 mg; may reach 35.6 mg from week 4", daily: 35.6 }],
      dose: { value: 17.8, unit: "mg", per: "dose" }, interval_h: 24, caps: { max_single: 35.6, unit: "mg" }, weight_basis: "actual",
      formulations: [{ form: "tablet", strength: 4.45, unit: "mg", whole: true }], rounding: "Whole tablets", flags: ["Weekly steps", "Band edge 40 kg"], sources: ["FDA"] }
  ],
  sources: [["FDA", "WAKIX (pitolisant) tablets — Harmony Biosciences (NDA211150), label effective 2026-02-13", CU_DM("8daa5562-824e-476c-9652-26ceef3d4b0e")], NEML_SRC],
  dose: { tagline: "Non-scheduled H3 blocker for narcolepsy — titrate weekly from 8.9 mg to 17.8–35.6 mg once daily on waking.",
    adult: [{ ind: "Narcolepsy", text: "8.9 → 17.8 → max 35.6 mg once daily.", calc: ["adult"] }],
    child: [{ ind: "Narcolepsy ≥ 6 y", text: "4.45 mg → weekly steps; max 17.8 mg (< 40 kg) or 35.6 mg.", calc: ["child"] }] }
});

FDB_M("solriamfetol", {
  inn: "Solriamfetol", atc: "N06BA14", cls: "Dopamine and noradrenaline reuptake inhibitor (wake-promoting)", risk: "Standard",
  linked: ["modafinil", "armodafinil", "pitolisant", "sodium-oxybate"],
  forms: ["Tablets 75 mg (scored) and 150 mg (Sunosi) [FDA]."],
  moa: "Dopamine and noradrenaline reuptake inhibitor; exact wake-promoting mechanism unclear [FDA].",
  pk: ["Exposure and half-life rise markedly in ESRD [FDA]."],
  ind: { adult: ["Excessive daytime sleepiness in narcolepsy or obstructive sleep apnoea (OSA) [FDA].", "Does not treat the airway obstruction — keep CPAP going [FDA]."], paed: ["Not established [FDA]."] },
  adult: [["Narcolepsy", "Start 75 mg once daily on waking; may increase at ≥ 3-day intervals; max 150 mg [FDA]."], ["OSA", "Start 37.5 mg once daily; may increase at ≥ 3-day intervals; max 150 mg [FDA]."], ["Timing", "Not within 9 h of bedtime [FDA]."], ["Kidney impairment", "Moderate: start 37.5 mg, max 75 mg after ≥ 7 days; severe: 37.5 mg max; ESRD: not recommended [FDA]."]],
  paed: { tiers: ["Not established [FDA]."], transition: "Adults.", calcNote: "Fixed dose." },
  adj: { renal: "eGFR 30–59: 37.5 → max 75 mg; 15–29: 37.5 mg max; < 15: not recommended [FDA].", other: "Control BP before starting; avoid in unstable cardiovascular disease or serious arrhythmia [FDA]." },
  tox: { human: "No reversal agent; haemodialysis removed about 21% of a 75 mg dose in ESRD [FDA].", animal: LD, manage: "Supportive with cardiovascular monitoring [FDA]." },
  contra: ["With an MAO inhibitor or within 14 days of stopping one (hypertensive reaction) [FDA]."],
  ae: { common: ["Headache, nausea, decreased appetite, insomnia, anxiety [FDA]."], serious: ["Dose-related rise in BP and heart rate [FDA]", "Psychiatric symptoms — caution in psychosis or bipolar disorder [FDA]"] },
  monitor: ["BP and heart rate before and during treatment [FDA]."],
  local: notBT("Specialist sleep-medicine supply only."),
  calc: [
    { drug: "solriamfetol", indication_id: "narc", label: "Narcolepsy — 75 mg once daily (max 150 mg)", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 75, value_max: 150, unit: "mg", per: "dose" }, interval_h: 24, caps: { max_single: 150, unit: "mg" }, weight_basis: "NEP",
      renal: [{ crcl_min: 30, crcl_max: 59.999, action: "reduce_dose", set_value: 37.5, set_value_max: 75, note: "Moderate: start 37.5, max 75 mg" }, { crcl_min: 15, crcl_max: 29.999, action: "reduce_dose", set_value: 37.5, set_value_max: 37.5, note: "Severe: 37.5 mg max" }, { crcl_min: 0, crcl_max: 14.999, action: "avoid", note: "ESRD: not recommended" }],
      formulations: [{ form: "tablet", strength: 75, unit: "mg" }], rounding: "75 mg tablet splits to 37.5 mg", flags: ["On waking; not within 9 h of bedtime", "Steps ≥ 3 days apart", "BP controlled first"], sources: ["FDA"] },
    { drug: "solriamfetol", indication_id: "osa", label: "OSA — 37.5 mg once daily (max 150 mg)", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 37.5, value_max: 150, unit: "mg", per: "dose" }, interval_h: 24, caps: { max_single: 150, unit: "mg" }, weight_basis: "NEP",
      renal: [{ crcl_min: 30, crcl_max: 59.999, action: "reduce_dose", set_value: 37.5, set_value_max: 75, note: "Moderate: start 37.5, max 75 mg" }, { crcl_min: 15, crcl_max: 29.999, action: "reduce_dose", set_value: 37.5, set_value_max: 37.5, note: "Severe: 37.5 mg max" }, { crcl_min: 0, crcl_max: 14.999, action: "avoid", note: "ESRD: not recommended" }],
      formulations: [{ form: "tablet", strength: 75, unit: "mg" }], rounding: "Half a 75 mg tablet", flags: ["Keep using CPAP", "Steps ≥ 3 days apart"], sources: ["FDA"] }
  ],
  sources: [["FDA", "SUNOSI (solriamfetol) tablets — Axsome Therapeutics (NDA211230), label effective 2026-05-05", CU_DM("362f206b-73e7-4009-8c34-5a9df55679ab")], NEML_SRC],
  dose: { tagline: "Wake-promoting DNRI — narcolepsy 75 mg, OSA 37.5 mg once daily on waking, max 150 mg; cut for kidney impairment.",
    adult: [{ ind: "Narcolepsy", text: "75 mg once daily → max 150 mg.", calc: ["narc"] }, { ind: "OSA", text: "37.5 mg once daily → max 150 mg.", calc: ["osa"] }],
    child: [{ ind: "—", text: "Not established." }] }
});

})();
/* Brands (PharmEasy India, MedEx Bangladesh), 2026-12-09 */
(function(){ const B = {"saquinavir":{"IN":[["Saquin","Hetero Healthcare Limited","Saquin 500Mg Strip Of 10 Tablets"]],"BD":[],"src":["https://pharmeasy.in/online-medicine-order/saquin-500mg-tab-75032"]},"pitolisant":{"IN":[["Wakelix","Msn Laboratories","Wakelix 4.45Mg Strip Of 10 Tablets"]],"BD":[],"src":["https://pharmeasy.in/online-medicine-order/wakelix-4-45mg-strip-of-10-tablets-4840574"]}};
  Object.entries(B).forEach(([id,b]) => { if (window.FDB && window.FDB[id] && !((window.FDB[id].brands||{}).IN||[]).length) window.FDB[id].brands = b; }); })();
