/* Clinical Disease Guide — Drug monograph database, batch CU-1 (9 Dec 2026).
   Commonly used medicines that were missing from the A–Z: the pack tool had marked them "no current FDA label",
   but each has a current US label (fetched by name with _work/tools/fdb-label.js):
   pregabalin, sucralfate, tinidazole, terbinafine (oral), tizanidine, solifenacin, tolterodine, torasemide.
   Same rules as js/fdb-a2.js. Uses FDB_M from js/fdb-a2.js (must load after it).
   Boxed text "@LABEL" is filled from the saved FDA label by _work/tools/fdb-boxed-fill.js. */
(function () { // CU-1 scope
const NEML_SRC = ["BT-NEML", "National Essential Medicines List 2025 — Ministry of Health, Bhutan", ""];
const notBT = { neml: "Not on the Bhutan NEML 2025 [BT-NEML].", strengths: "Not available through the Bhutan formulary.", stg: "Not in Bhutan STG 2024 [BT-STG]." };
const LD = "Animal LD50: Not established in primary source. [NEP]";
const ADULT = { min_age_months: 216, max_age_months: null, min_weight_kg: null, max_weight_kg: null };

FDB_M("pregabalin", {
  inn: "Pregabalin", atc: "N03AX16", cls: "Gabapentinoid (α2δ ligand); anticonvulsant and neuropathic-pain agent",
  linked: [],
  forms: ["Capsules 25, 50, 75, 100, 150, 200, 225, 300 mg; oral solution 20 mg/mL [FDA]."],
  moa: "Binds the α2δ subunit of voltage-gated calcium channels in the CNS [FDA].",
  pk: ["Taken with or without food; cleared mainly unchanged by the kidneys, so the dose follows creatinine clearance [FDA]."],
  ind: { adult: ["Neuropathic pain of diabetic neuropathy, postherpetic neuralgia and spinal cord injury; fibromyalgia; adjunctive treatment of partial-onset seizures [FDA]."], paed: ["Partial-onset seizures (adjunct) from 1 month of age [FDA]."] },
  adult: [
    ["Diabetic neuropathic pain", "Start 50 mg three times daily (150 mg/day); increase to 300 mg/day within 1 week [FDA]."],
    ["Postherpetic neuralgia", "Start 75 mg twice daily or 50 mg three times daily (150 mg/day); 300 mg/day within 1 week; maximum 600 mg/day [FDA]."],
    ["Spinal cord injury pain", "75 mg twice daily; 300 mg/day within 1 week; maximum 600 mg/day [FDA]."],
    ["Fibromyalgia", "75 mg twice daily; 300–450 mg/day [FDA]."],
    ["Partial-onset seizures (adjunct)", "150 mg/day in 2–3 doses; maximum 600 mg/day [FDA]."],
    ["Kidney impairment", "Total daily dose by CrCl (from a usual 150–600 mg/day): 30–60 → 75–300 mg/day in 2–3 doses; 15–30 → 25–150 mg/day in 1–2 doses; under 15 → 25–75 mg once daily; a supplement after each haemodialysis [FDA]."]
  ],
  paed: { tiers: ["Partial-onset seizures, under 30 kg: start 3.5 mg/kg/day, maximum 14 mg/kg/day; 1 month to < 4 years in 3 doses, 4 years and older in 2–3 doses [FDA].", "30 kg and over: start 2.5 mg/kg/day, maximum 10 mg/kg/day (not above 600 mg/day), in 2–3 doses [FDA].", "Pain indications: not established in children [FDA]."], transition: "17 years: adult dosing.", calcNote: "Small children need the 20 mg/mL oral solution." },
  adj: { renal: "Reduce by CrCl — see the kidney table [FDA].", hepatic: "No adjustment expected — not metabolised [UNVERIFIED-KNOWLEDGE].", pregnancy: "Use only if the benefit justifies the risk [UNVERIFIED-KNOWLEDGE].", other: "Taper over at least 1 week when stopping [FDA]. Breathing can be suppressed with opioids or other CNS depressants, in the elderly and in lung disease [UNVERIFIED-KNOWLEDGE]." },
  tox: { human: "Overdose up to 15 g: drowsiness, confusion, agitation, restlessness; seizures and heart block reported [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "Supportive care; haemodialysis removes it [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Known hypersensitivity to pregabalin or any component; angioedema has occurred [FDA]."],
  ae: { common: ["Dizziness, somnolence, dry mouth, oedema, blurred vision, weight gain, difficulty concentrating [UNVERIFIED-KNOWLEDGE]."], serious: ["Angioedema and hypersensitivity [FDA]", "Suicidal thoughts or behaviour [FDA]", "Respiratory depression [FDA]", "Misuse and dependence — monitor for drug-seeking [UNVERIFIED-KNOWLEDGE]"] },
  monitor: ["Mood and suicidal thoughts, sedation, swelling, weight; kidney function for dosing [FDA]."],
  local: notBT,
  calc: [
    { drug: "pregabalin", indication_id: "pain", label: "Neuropathic pain — adult start 75 mg twice daily, up to 150 mg twice daily", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 75, unit: "mg", per: "dose", value_max: 150 }, interval_h: 12, caps: { max_daily: 300, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "cap", strength: 75, unit: "mg/cap" }, { form: "cap", strength: 25, unit: "mg/cap" }, { form: "cap", strength: 150, unit: "mg/cap" }], rounding: "Whole capsules",
      renal: [{ crcl_min: 30, crcl_max: 59.999, action: "reduce_dose", set_value: 25, set_value_max: 50, interval_h: 8 }, { crcl_min: 15, crcl_max: 29.999, action: "reduce_dose", set_value: 25, set_value_max: 75, interval_h: 24 }, { crcl_min: 0, crcl_max: 14.999, action: "reduce_dose", set_value: 25, set_value_max: 50, interval_h: 24 }],
      flags: ["Haemodialysis: one extra dose after each session (25–150 mg by regimen; label table)", "Maximum 300 mg/day for diabetic neuropathy; 600 mg/day for postherpetic neuralgia or spinal cord injury", "Taper over at least 1 week when stopping"], sources: ["FDA"] },
    { drug: "pregabalin", indication_id: "sz_lt30", label: "Seizures — child under 30 kg (from 1 month): 3.5 up to 14 mg/kg/day", route: "PO", population: { min_age_months: 1, max_age_months: 204, min_weight_kg: null, max_weight_kg: 30 },
      basis: "mg_per_kg", dose: { value: 3.5, unit: "mg", per: "day", value_max: 14 }, interval_h: 8, divided_doses: 3, caps: {}, weight_basis: "Actual",
      formulations: [{ form: "oral solution", strength: 20, unit: "mg/mL" }], rounding: "0.1 mL", renal_note: "Child kidney dosing not established in primary source [NEP]", flags: ["Start at the low end; increase about weekly", "4 years and older may take it in 2 doses"], sources: ["FDA"] },
    { drug: "pregabalin", indication_id: "sz_ge30", label: "Seizures — child 30 kg and over: 2.5 up to 10 mg/kg/day", route: "PO", population: { min_age_months: 1, max_age_months: 204, min_weight_kg: 30, max_weight_kg: null },
      basis: "mg_per_kg", dose: { value: 2.5, unit: "mg", per: "day", value_max: 10 }, interval_h: 12, divided_doses: 2, caps: { max_daily: 600, unit: "mg" }, weight_basis: "Actual",
      formulations: [{ form: "oral solution", strength: 20, unit: "mg/mL" }, { form: "cap", strength: 25, unit: "mg/cap" }], rounding: "0.1 mL or whole capsules", renal_note: "Child kidney dosing not established in primary source [NEP]", flags: ["Maximum 600 mg/day"], sources: ["FDA"] }
  ],
  sources: [["FDA", "LYRICA (pregabalin) capsules and oral solution — Pfizer (Parke-Davis), label effective 2020-06-15", "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=60185c88-ecfd-46f9-adb9-b97c6b00a553"], NEML_SRC],
  dose: { tagline: "Neuropathic pain and add-on seizure medicine; dose by kidney function.", adult: [{ ind: "Neuropathic pain", text: "75 mg twice daily → 150 mg twice daily (max 300–600 mg/day by indication).", calc: ["pain"] }, { ind: "Fibromyalgia", text: "75 mg twice daily; 300–450 mg/day." }], child: [{ ind: "Seizures (adjunct), from 1 month", text: "< 30 kg 3.5–14 mg/kg/day; ≥ 30 kg 2.5–10 mg/kg/day.", calc: ["sz_lt30", "sz_ge30"] }] }
});

FDB_M("sucralfate", {
  inn: "Sucralfate", atc: "A02BX02", cls: "Mucosal protectant (aluminium sucrose sulfate)",
  linked: [],
  forms: ["Oral suspension 1 g/10 mL [FDA]; tablets 1 g [UNVERIFIED-KNOWLEDGE]."],
  moa: "Forms a protective complex over the ulcer base [UNVERIFIED-KNOWLEDGE].",
  pk: ["Minimal absorption; small amounts of aluminium are absorbed [FDA]."],
  ind: { adult: ["Short-term (up to 8 weeks) treatment of active duodenal ulcer [FDA]."], paed: ["Not established [FDA]."] },
  adult: [["Active duodenal ulcer", "1 g (10 mL) four times daily on an empty stomach for 4–8 weeks [FDA]."]],
  paed: { tiers: ["Stomach or duodenal ulcer: 40–80 mg/kg/day in 4 doses; maximum 1 g per dose (Harriet Lane)", "Mouth sores: 5–10 mL of suspension swished 4 times daily (Harriet Lane)"], transition: "Adults.", calcNote: "Fixed dose." },
  adj: { renal: "Kidney failure and dialysis: aluminium accumulates (osteodystrophy, encephalopathy) — use with caution [FDA].", other: "Keep antacids 30 minutes apart; it binds and lowers absorption of other drugs (e.g. quinolones, digoxin, levothyroxine) — space them 2 hours [UNVERIFIED-KNOWLEDGE]." },
  tox: { human: "Low risk in overdose [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "Supportive." },
  contra: ["Hypersensitivity to sucralfate or any excipient [FDA]."],
  ae: { common: ["Constipation (2%) [FDA].", "Less often diarrhoea, dry mouth, nausea, rash, dizziness [FDA]."], serious: ["Anaphylaxis and angioedema [FDA]", "Bezoars [UNVERIFIED-KNOWLEDGE]", "Hyperglycaemia in diabetes (suspension) [UNVERIFIED-KNOWLEDGE]"] },
  monitor: ["Aluminium exposure in kidney failure [FDA]."],
  local: notBT,
  calc: [
    { drug: "sucralfate", indication_id: "du", label: "Duodenal ulcer — adult", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 1000, unit: "mg", per: "dose" }, interval_h: 6, caps: { max_daily: 4000, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "suspension", strength: 100, unit: "mg/mL" }, { form: "tab", strength: 1000, unit: "mg/tab" }], rounding: "10 mL or 1 tablet",
      renal_note: "Kidney failure or dialysis: aluminium accumulates — use with caution [FDA]", flags: ["Empty stomach", "4–8 weeks"], sources: ["FDA"] }
  ],
  sources: [["Harriet Lane", "The Harriet Lane Handbook, 23rd ed. (Johns Hopkins Hospital; Elsevier 2023) — Chapter 30 Formulary and Chapter 31 Drugs in Kidney Failure; children's doses checked Dec 2026", ""], ["FDA", "CARAFATE (sucralfate) oral suspension — Allergan, label effective 2023-06-08", "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=0fb67b1c-b4c0-46f2-8a81-df1510e006aa"], NEML_SRC],
  dose: { tagline: "Ulcer-coating medicine; 1 g four times a day.", adult: [{ ind: "Duodenal ulcer", text: "1 g four times daily for 4–8 weeks.", calc: ["du"] }], child: [{ ind: "Ulcer", text: "40–80 mg/kg/day in 4 doses; max 1 g per dose (Harriet Lane)." }] }
});

FDB_M("tinidazole", {
  inn: "Tinidazole", atc: "J01XD02 P01AB02", cls: "Nitroimidazole antiprotozoal/antibacterial",
  linked: [],
  forms: ["Tablets 250, 500 mg (scored) [FDA]."],
  moa: "Nitro-group reduction produces radicals that damage microbial DNA [UNVERIFIED-KNOWLEDGE].",
  pk: ["Take with food; long half-life allows single-dose courses [FDA] [UNVERIFIED-KNOWLEDGE]."],
  ind: { adult: ["Trichomoniasis, giardiasis, intestinal amoebiasis and amoebic liver abscess, bacterial vaginosis (non-pregnant women) [FDA]."], paed: ["Giardiasis and amoebiasis in children older than 3 years [FDA]."] },
  adult: [
    ["Trichomoniasis", "2 g once with food; treat partners at the same time [FDA]."],
    ["Giardiasis", "2 g once with food [FDA]."],
    ["Intestinal amoebiasis", "2 g daily for 3 days with food [FDA]."],
    ["Amoebic liver abscess", "2 g daily for 3–5 days with food [FDA]."],
    ["Bacterial vaginosis", "2 g daily for 2 days, or 1 g daily for 5 days [FDA]."]
  ],
  paed: { tiers: ["Older than 3 years — giardiasis: 50 mg/kg once (max 2 g) [FDA].", "Amoebiasis: 50 mg/kg/day (max 2 g) for 3 days; liver abscess 3–5 days [FDA]."], transition: "Adult dose when 50 mg/kg exceeds 2 g.", calcNote: "Tablets may be crushed in syrup [FDA]." },
  adj: { renal: "No adjustment; on haemodialysis days give an extra half dose after the session if dosed before it [FDA].", pregnancy: "Avoid in the first trimester [UNVERIFIED-KNOWLEDGE].", other: "No alcohol during and for 3 days after (disulfiram-like reaction) [UNVERIFIED-KNOWLEDGE]." },
  tox: { human: "No specific antidote [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "Supportive; haemodialysis removes it [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Hypersensitivity to tinidazole or other nitroimidazoles [FDA].", "Cockayne syndrome (liver failure reported with metronidazole) [FDA]."],
  ae: { common: ["Metallic or bitter taste, nausea, anorexia, dyspepsia, fatigue, headache [UNVERIFIED-KNOWLEDGE]."], serious: ["Seizures and peripheral neuropathy [FDA]", "Hypersensitivity including Stevens–Johnson syndrome [FDA]", "Transient neutropenia [FDA]"] },
  monitor: ["Stop if numbness, tingling or seizures [FDA]."],
  local: notBT,
  calc: [
    { drug: "tinidazole", indication_id: "single", label: "Trichomoniasis or giardiasis — adult single dose", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 2000, unit: "mg", per: "dose" }, interval_h: null, divided_doses: 1, caps: { max_single: 2000, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "tab", strength: 500, unit: "mg/tab" }], rounding: "Whole tablets", flags: ["Once only, with food", "Treat sexual partners for trichomoniasis"], sources: ["FDA"] },
    { drug: "tinidazole", indication_id: "giardia_child", label: "Giardiasis — child over 3 years, single dose", route: "PO", population: { min_age_months: 37, max_age_months: 216, min_weight_kg: null, max_weight_kg: null },
      basis: "mg_per_kg", dose: { value: 50, unit: "mg", per: "dose" }, interval_h: null, divided_doses: 1, caps: { max_single: 2000, unit: "mg" }, weight_basis: "Actual",
      formulations: [{ form: "tab", strength: 250, unit: "mg/tab" }, { form: "tab", strength: 500, unit: "mg/tab" }], rounding: "Half tablets (scored); may be crushed", flags: ["Once only, with food"], sources: ["FDA"] },
    { drug: "tinidazole", indication_id: "amoeba_child", label: "Amoebiasis — child over 3 years, daily for 3 days", route: "PO", population: { min_age_months: 37, max_age_months: 216, min_weight_kg: null, max_weight_kg: null },
      basis: "mg_per_kg", dose: { value: 50, unit: "mg", per: "dose" }, interval_h: 24, caps: { max_single: 2000, unit: "mg" }, weight_basis: "Actual",
      formulations: [{ form: "tab", strength: 250, unit: "mg/tab" }, { form: "tab", strength: 500, unit: "mg/tab" }], rounding: "Half tablets (scored); may be crushed", flags: ["3 days (liver abscess 3–5 days)", "With food"], sources: ["FDA"] }
  ],
  sources: [["FDA", "TINDAMAX (tinidazole) tablets — Mission Pharmacal, label effective 2026-12-02", "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=a0d01539-8413-4703-94cc-d221918630a1"], NEML_SRC],
  dose: { tagline: "Single-dose nitroimidazole for trichomonas, giardia and amoebae.", boxedTitle: "Potential risk of carcinogenicity", boxed: "Carcinogenicity has been seen in mice and rats treated chronically with metronidazole, another nitroimidazole agent. Although such data have not been reported for tinidazole, the two drugs are structurally related and have similar biologic effects. Its use should be reserved for the conditions described in INDICATIONS AND USAGE [FDA].",
    adult: [{ ind: "Trichomoniasis / giardiasis", text: "2 g once with food.", calc: ["single"] }, { ind: "Amoebiasis", text: "2 g daily for 3 days (liver abscess 3–5 days)." }],
    child: [{ ind: "Giardiasis, > 3 years", text: "50 mg/kg once (max 2 g).", calc: ["giardia_child"] }, { ind: "Amoebiasis, > 3 years", text: "50 mg/kg daily (max 2 g) for 3 days.", calc: ["amoeba_child"] }] }
});

FDB_M("terbinafine", {
  inn: "Terbinafine", atc: "D01BA02", cls: "Allylamine antifungal (oral)",
  linked: [],
  forms: ["Tablets 250 mg [FDA]; 1% cream (topical, OTC) [UNVERIFIED-KNOWLEDGE]."],
  moa: "Inhibits fungal squalene epoxidase [UNVERIFIED-KNOWLEDGE].",
  pk: ["Concentrates in nail and skin; the nail looks better months after the course ends [FDA]."],
  ind: { adult: ["Onychomycosis of the toenail or fingernail due to dermatophytes, confirmed by KOH, culture or biopsy [FDA]."], paed: ["Not established for onychomycosis [FDA]."] },
  adult: [["Fingernail onychomycosis", "250 mg once daily for 6 weeks [FDA]."], ["Toenail onychomycosis", "250 mg once daily for 12 weeks [FDA]."]],
  paed: { tiers: ["Tinea capitis: 4–6 mg/kg once daily (maximum 250 mg), or by weight: 10–20 kg 62.5 mg; 20–40 kg 125 mg; over 40 kg 250 mg (Harriet Lane)"], transition: "Adults.", calcNote: "Fixed dose." },
  adj: { renal: "CrCl 50 or less: not adequately studied [FDA].", hepatic: "Contraindicated in chronic or active liver disease [FDA].", other: "Check for liver disease before starting [FDA]." },
  tox: { human: "Overdose: nausea, vomiting, abdominal pain, dizziness, rash [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "Supportive." },
  contra: ["Chronic or active liver disease [FDA].", "Previous allergic reaction to oral terbinafine (anaphylaxis risk) [FDA]."],
  ae: { common: ["Headache, diarrhoea, rash, dyspepsia, liver enzyme rise, itch, taste disturbance, nausea, abdominal pain, flatulence [FDA]."], serious: ["Liver failure, sometimes fatal or needing transplant [FDA]", "Taste or smell loss, sometimes lasting [UNVERIFIED-KNOWLEDGE]", "Severe skin reactions; lupus; low blood counts [UNVERIFIED-KNOWLEDGE]"] },
  monitor: ["Liver tests before starting; stop if jaundice, dark urine or fatigue [FDA] [UNVERIFIED-KNOWLEDGE]."],
  local: notBT,
  calc: [
    { drug: "terbinafine", indication_id: "nail", label: "Onychomycosis — adult", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 250, unit: "mg", per: "dose" }, interval_h: 24, caps: { max_single: 250, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "tab", strength: 250, unit: "mg/tab" }], rounding: "Whole tablets",
      renal_note: "CrCl 50 or less: not adequately studied [FDA]", flags: ["Fingernail 6 weeks; toenail 12 weeks", "Check liver first"], sources: ["FDA"] }
  ],
  sources: [["Harriet Lane", "The Harriet Lane Handbook, 23rd ed. (Johns Hopkins Hospital; Elsevier 2023) — Chapter 30 Formulary and Chapter 31 Drugs in Kidney Failure; children's doses checked Dec 2026", ""], ["FDA", "Terbinafine tablets USP 250 mg — Preferred Pharmaceuticals (ANDA078297), label effective 2026-09-30", "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=085e0809-6b7f-447e-976e-8276c29daad6"], NEML_SRC],
  dose: { tagline: "Oral antifungal for fungal nail infection; check the liver first.", adult: [{ ind: "Onychomycosis", text: "250 mg daily — 6 weeks (fingernail) or 12 weeks (toenail).", calc: ["nail"] }], child: [{ ind: "Tinea capitis", text: "4–6 mg/kg daily (max 250 mg): 10–20 kg 62.5 mg, 20–40 kg 125 mg, over 40 kg 250 mg (Harriet Lane)." }] }
});

FDB_M("tizanidine", {
  inn: "Tizanidine", atc: "M03BX02", cls: "Central α2-adrenergic agonist (muscle relaxant)",
  linked: [],
  forms: ["Tablets 2, 4 mg (scored); capsules 2, 4, 6 mg [FDA]."],
  moa: "Central α2-agonist; reduces spasticity through presynaptic inhibition of motor neurons [FDA] [UNVERIFIED-KNOWLEDGE].",
  pk: ["Short action; food changes absorption differently for tablets and capsules — keep the same form and the same fed or fasting state [FDA]."],
  ind: { adult: ["Spasticity (use for the times when relief matters most) [FDA]."], paed: ["Not established [FDA]."] },
  adult: [["Spasticity", "Start 2 mg; repeat every 6–8 h as needed, at most 3 doses in 24 h. Increase by 2–4 mg per dose every 1–4 days; maximum 36 mg/day [FDA]."], ["Stopping", "Reduce slowly — rebound hypertension, tachycardia and hypertonia [FDA]."]],
  paed: { tiers: ["Not established [FDA]."], transition: "Adults.", calcNote: "Starting dose only." },
  adj: { renal: "CrCl under 25: clearance falls by about half — use with caution and lower individual doses [FDA].", hepatic: "Not recommended — extensively metabolised by the liver [FDA].", pregnancy: "May cause fetal harm (animal data) [FDA].", other: "Elderly: clearance falls four-fold — use with caution [FDA]." },
  tox: { human: "Drowsiness, hypotension, bradycardia, respiratory depression, coma [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "Supportive [UNVERIFIED-KNOWLEDGE]." },
  contra: ["With potent CYP1A2 inhibitors such as fluvoxamine or ciprofloxacin [FDA].", "Hypersensitivity to tizanidine or the tablet ingredients [FDA]."],
  ae: { common: ["Dry mouth (49%), somnolence (48%), asthenia (41%), dizziness (16%), urinary infection, constipation, abnormal liver tests [FDA]."], serious: ["Hypotension [UNVERIFIED-KNOWLEDGE]", "Liver injury [UNVERIFIED-KNOWLEDGE]", "Withdrawal rebound hypertension and tachycardia [FDA]"] },
  monitor: ["Blood pressure; liver tests (baseline, then periodically) [UNVERIFIED-KNOWLEDGE]."],
  local: notBT,
  calc: [
    { drug: "tizanidine", indication_id: "spast", label: "Spasticity — adult starting dose", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 2, unit: "mg", per: "dose" }, interval_h: 8, caps: { max_daily: 36, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "tab", strength: 2, unit: "mg/tab" }, { form: "tab", strength: 4, unit: "mg/tab" }], rounding: "Half tablets (4 mg scored)",
      renal_note: "CrCl under 25: lower individual doses during titration [FDA]", flags: ["At most 3 doses in 24 h", "Increase by 2–4 mg per dose every 1–4 days; maximum 36 mg/day", "Contraindicated with ciprofloxacin or fluvoxamine"], sources: ["FDA"] }
  ],
  sources: [["FDA", "ZANAFLEX (tizanidine) tablets and capsules — Covis Pharma, label effective 2025-05-05", "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=043d9e51-bfa2-4add-9058-5ece332f7e99"], NEML_SRC],
  dose: { tagline: "Short-acting muscle relaxant for spasticity; not with ciprofloxacin.", adult: [{ ind: "Spasticity", text: "2 mg up to 3 times daily; titrate to max 36 mg/day.", calc: ["spast"] }], child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("solifenacin", {
  inn: "Solifenacin", atc: "G04BD08", cls: "Antimuscarinic (overactive bladder)",
  linked: [],
  forms: ["Tablets 5, 10 mg [FDA]."],
  moa: "Muscarinic receptor antagonist; relaxes the bladder detrusor [FDA] [UNVERIFIED-KNOWLEDGE].",
  pk: ["Once daily, swallowed whole with water [FDA]."],
  ind: { adult: ["Overactive bladder with urge incontinence, urgency and frequency [FDA]."], paed: ["Not established for these tablets [UNVERIFIED-KNOWLEDGE]."] },
  adult: [["Overactive bladder", "5 mg once daily; 10 mg if well tolerated [FDA]."], ["Limits", "Maximum 5 mg: CrCl under 30, moderate liver impairment, strong CYP3A4 inhibitors; avoid in severe liver impairment [FDA]."]],
  paed: { tiers: ["Not established [UNVERIFIED-KNOWLEDGE]."], transition: "Adults.", calcNote: "Fixed dose." },
  adj: { renal: "CrCl under 30 mL/min/1.73 m²: do not exceed 5 mg [FDA].", hepatic: "Child-Pugh B: max 5 mg; Child-Pugh C: not recommended [FDA].", other: "Strong CYP3A4 inhibitors: max 5 mg [FDA]." },
  tox: { human: "Anticholinergic effects; QT prolongation possible [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "Supportive; ECG [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Urinary retention, gastric retention, uncontrolled narrow-angle glaucoma, hypersensitivity [FDA]."],
  ae: { common: ["Dry mouth (11% at 5 mg, 28% at 10 mg), constipation (5–13%), dyspepsia, nausea, urinary infection, blurred vision [FDA]."], serious: ["Angioedema and anaphylaxis [FDA]", "Urinary retention [FDA]", "Heat prostration; CNS effects in the elderly [UNVERIFIED-KNOWLEDGE]"] },
  monitor: ["Bladder emptying, bowel habit, confusion in the elderly [UNVERIFIED-KNOWLEDGE]."],
  local: notBT,
  calc: [
    { drug: "solifenacin", indication_id: "oab", label: "Overactive bladder — adult", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 5, unit: "mg", per: "dose", value_max: 10 }, interval_h: 24, caps: { max_single: 10, max_daily: 10, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "tab", strength: 5, unit: "mg/tab", whole: true }, { form: "tab", strength: 10, unit: "mg/tab", whole: true }], rounding: "Whole tablets",
      renal: [{ crcl_min: 0, crcl_max: 29.999, action: "reduce_dose", set_value: 5 }], flags: ["Max 5 mg with moderate liver impairment or strong CYP3A4 inhibitors"], sources: ["FDA"] }
  ],
  sources: [["FDA", "Solifenacin succinate tablets — Glenmark (ANDA209239), label effective 2026-01-28", "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=010c0657-c907-477f-8bd7-5d455a5f50eb"], NEML_SRC],
  dose: { tagline: "Once-daily bladder antimuscarinic; max 5 mg in kidney or liver impairment.", adult: [{ ind: "Overactive bladder", text: "5 mg daily; 10 mg if tolerated.", calc: ["oab"] }], child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("tolterodine", {
  inn: "Tolterodine", atc: "G04BD07", cls: "Antimuscarinic (overactive bladder)",
  linked: [],
  forms: ["Tablets 1, 2 mg [FDA]; extended-release capsules 2, 4 mg [UNVERIFIED-KNOWLEDGE]."],
  moa: "Muscarinic receptor antagonist [FDA] [UNVERIFIED-KNOWLEDGE].",
  pk: ["Metabolised by CYP2D6 and CYP3A4 [UNVERIFIED-KNOWLEDGE]."],
  ind: { adult: ["Overactive bladder with urge incontinence, urgency and frequency [FDA]."], paed: ["Efficacy not shown in children [FDA]."] },
  adult: [["Overactive bladder", "2 mg twice daily; may lower to 1 mg twice daily [FDA]."], ["Reduced dose", "1 mg twice daily with significantly reduced liver or kidney function, or with potent CYP3A4 inhibitors [FDA]."]],
  paed: { tiers: ["Efficacy not demonstrated [FDA]."], transition: "Adults.", calcNote: "Fixed dose." },
  adj: { renal: "Significantly reduced kidney function: 1 mg twice daily [FDA].", hepatic: "Significantly reduced liver function: 1 mg twice daily [FDA]." },
  tox: { human: "Anticholinergic toxicity; QT prolongation at high doses [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "Supportive; ECG [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Urinary retention, gastric retention, uncontrolled narrow-angle glaucoma [FDA].", "Hypersensitivity to tolterodine or fesoterodine [FDA]."],
  ae: { common: ["Dry mouth, headache, constipation, dizziness, dyspepsia, dry eyes [UNVERIFIED-KNOWLEDGE]."], serious: ["Angioedema [UNVERIFIED-KNOWLEDGE]", "Urinary retention [UNVERIFIED-KNOWLEDGE]", "QT prolongation [UNVERIFIED-KNOWLEDGE]"] },
  monitor: ["Bladder emptying; confusion in the elderly [UNVERIFIED-KNOWLEDGE]."],
  local: notBT,
  calc: [
    { drug: "tolterodine", indication_id: "oab", label: "Overactive bladder — adult", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 2, unit: "mg", per: "dose" }, interval_h: 12, caps: { max_single: 2, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "tab", strength: 2, unit: "mg/tab" }, { form: "tab", strength: 1, unit: "mg/tab" }], rounding: "Whole tablets",
      renal_note: "Significantly reduced kidney function: 1 mg twice daily [FDA]", flags: ["1 mg twice daily with liver impairment or potent CYP3A4 inhibitors"], sources: ["FDA"] }
  ],
  sources: [["FDA", "DETROL (tolterodine tartrate) tablets — Viatris, label effective 2023-02-15", "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=41eb00d2-64e3-4ec9-8732-4bfc81b04180"], NEML_SRC],
  dose: { tagline: "Twice-daily bladder antimuscarinic.", adult: [{ ind: "Overactive bladder", text: "2 mg twice daily (1 mg twice daily in liver or kidney impairment).", calc: ["oab"] }], child: [{ ind: "—", text: "Not shown to work." }] }
});

FDB_M("torasemide", {
  inn: "Torasemide (torsemide)", atc: "C03CA04", cls: "Loop diuretic",
  linked: [],
  forms: ["Tablets 5, 10, 20, 100 mg [FDA] [UNVERIFIED-KNOWLEDGE]."],
  moa: "Inhibits the Na-K-2Cl co-transporter in the thick ascending limb [UNVERIFIED-KNOWLEDGE].",
  pk: ["Once daily; well absorbed orally [UNVERIFIED-KNOWLEDGE]."],
  ind: { adult: ["Oedema of heart failure, kidney disease or liver disease; hypertension [FDA]."], paed: ["Not established [FDA]."] },
  adult: [
    ["Heart failure oedema", "10–20 mg once daily; double until effect; doses above 200 mg not studied [FDA]."],
    ["Chronic kidney failure oedema", "20 mg once daily; double until effect; above 200 mg not studied [FDA]."],
    ["Cirrhosis oedema", "5–10 mg once daily with an aldosterone antagonist or K-sparing diuretic; above 40 mg not studied [FDA]."],
    ["Hypertension", "5 mg once daily; 10 mg after 4–6 weeks if needed [FDA]."]
  ],
  paed: { tiers: ["Not established [FDA]."], transition: "Adults.", calcNote: "Starting doses." },
  adj: { renal: "Contraindicated in anuria [FDA].", hepatic: "Hepatic coma: contraindicated; cirrhosis: start low with a K-sparing diuretic [FDA].", other: "Watch for hypotension, worsening kidney function, low K/Na/Mg, ototoxicity [FDA]." },
  tox: { human: "Dehydration, hypovolaemia, hypotension, electrolyte loss [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "Fluid and electrolyte replacement [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Hypersensitivity to torsemide or povidone [FDA].", "Anuria [FDA].", "Hepatic coma [FDA]."],
  ae: { common: ["Excessive urination (6.7%) [FDA]."], serious: ["Hypotension and worsening kidney function [FDA]", "Electrolyte and metabolic abnormalities [FDA]", "Ototoxicity [FDA]"] },
  monitor: ["Weight, BP, creatinine, potassium, sodium, magnesium [FDA] [UNVERIFIED-KNOWLEDGE]."],
  local: notBT,
  calc: [
    { drug: "torasemide", indication_id: "hf", label: "Heart failure oedema — adult starting dose", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 10, unit: "mg", per: "dose", value_max: 20 }, interval_h: 24, caps: {}, weight_basis: "NEP",
      formulations: [{ form: "tab", strength: 10, unit: "mg/tab" }, { form: "tab", strength: 20, unit: "mg/tab" }], rounding: "Whole tablets",
      renal_note: "Anuria: contraindicated; kidney-failure oedema starts at 20 mg [FDA]", flags: ["Double the dose until the diuretic response is adequate", "Doses above 200 mg not studied"], sources: ["FDA"] },
    { drug: "torasemide", indication_id: "htn", label: "Hypertension — adult", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 5, unit: "mg", per: "dose", value_max: 10 }, interval_h: 24, caps: { max_single: 10, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "tab", strength: 5, unit: "mg/tab" }, { form: "tab", strength: 10, unit: "mg/tab" }], rounding: "Whole tablets", flags: ["Increase to 10 mg after 4–6 weeks if needed; then add another agent"], sources: ["FDA"] }
  ],
  sources: [["FDA", "Torsemide tablets USP — Avet Pharmaceuticals (ANDA076894), label effective 2023-06-30", "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=03fbbb85-4e0f-4f3b-b4b0-87f84cb33d47"], NEML_SRC],
  dose: { tagline: "Once-daily loop diuretic for oedema and hypertension.", adult: [{ ind: "Heart failure oedema", text: "10–20 mg daily; double until effect.", calc: ["hf"] }, { ind: "Hypertension", text: "5 mg daily, then 10 mg.", calc: ["htn"] }], child: [{ ind: "—", text: "Not established." }] }
});

})();

/* brands — PharmEasy (India) and MedEx (Bangladesh), fetched 9 Dec 2026 */
(function(){ const B = {"pregabalin":{"IN":[["Pregnerv","Avighna Medicare Pvt Ltd","Pregnerv 75Mg Strip Of 10 Capsules"],["Pregabanyl","Leeford Healthcare Ltd","Pregabanyl 75Mg Strip Of 10 Capsules"],["Maxgalin","Sun Pharma","Maxgalin 150Mg Strip Of 10 Capsules"]],"BD":[["Nervalin CR","Beximco Pharmaceuticals PLC","82.5 mg"],["Pegalin ER","Popular Pharmaceuticals PLC","82.5 mg"],["Pregan ER","Navana Pharmaceuticals Ltd","82.5 mg"]],"src":["https://pharmeasy.in/online-medicine-order/pregnerv-75mg-strip-of-10-capsules-3493751","https://pharmeasy.in/online-medicine-order/pregabanyl-75mg-capsule-10-s-222175","https://pharmeasy.in/online-medicine-order/maxgalin-150mg-capsule-25040","https://medex.com.bd/brands/32597/nervalin-cr-825-mg-xr-tablet","https://medex.com.bd/brands/32650/pegalin-er-825-mg-xr-tablet","https://medex.com.bd/brands/32684/pregan-er-825-mg-xr-tablet"]},"sucralfate":{"IN":[["Sucrafil","Fourrts India Laboratories Pvt Ltd","Sucrafil 1000Mg Sugar Free Bottle Of 200Ml Suspension"],["Sr Fil","Fourrts India Laboratories Pvt Ltd","Sr Fil Enema Rectal Suspension 60Ml"],["Sparacid","Dr Reddy's Laboratories Ltd","Sparacid Ds Bottle Of 100Ml Suspension"]],"BD":[["Sucramax","Everest Pharmaceuticals Ltd","1 gm/5 ml"],["Ralfate","Opsonin Pharma Ltd","1 gm/5 ml"],["Ulfix","Renata PLC","1 gm/5 ml"]],"src":["https://pharmeasy.in/online-medicine-order/sucrafil-1000mg-bottle-of-200ml-syrup-3597746","https://pharmeasy.in/online-medicine-order/sr-fil-enema-rectal-suspension-60ml-193510","https://pharmeasy.in/online-medicine-order/sparacid-ds-bottle-of-100ml-syrup-8269","https://medex.com.bd/brands/33839/sucramax-1-gm-oral-suspension","https://medex.com.bd/brands/38412/ralfate-1-gm-oral-suspension","https://medex.com.bd/brands/37165/ulfix-1-gm-oral-suspension"]},"tinidazole":{"IN":[["Tiniba","Zydus Healthcare Limited","Tiniba 500Mg Strip Of 10 Tablets"]],"BD":[["Tinizol DS","Beacon Pharmaceuticals PLC","1 gm"],["T-zol","Popular Pharmaceuticals PLC","500 mg"]],"src":["https://pharmeasy.in/online-medicine-order/tiniba-500mg-tablet-30470","https://medex.com.bd/brands/10253/tinizol-ds-1-gm-tablet","https://medex.com.bd/brands/10254/t-zol-500-mg-tablet"]},"terbinafine":{"IN":[["Texifen","Leeford Healthcare Ltd","Texifen 250Mg Strip Of 7 Tablets"],["Terbinaforce","Mankind Pharmaceuticals Ltd","Terbinaforce 1% Tube Of 10Gm Cream"],["Terbifibe","Mederon Pharma Private Limited","Terbifibe 250Mg Strip Of 10 Tablets"]],"BD":[["Terbicare","Goodman Pharmaceuticals Ltd","250 mg"],["Terbikill","ACME Laboratories Ltd","250 mg"],["Terbosis","Euro Pharma Ltd","1%"]],"src":["https://pharmeasy.in/online-medicine-order/texifen-250mg-strip-of-7-tablets-16402","https://pharmeasy.in/online-medicine-order/terbinaforce-1-cream-10gm-18468","https://pharmeasy.in/online-medicine-order/terbifibe-250mg-strip-of-10-tablets-4911445","https://medex.com.bd/brands/33628/terbicare-250-mg-tablet","https://medex.com.bd/brands/31052/terbikill-1-cream","https://medex.com.bd/brands/38859/terbosis-1-cream"]},"tizanidine":{"IN":[["Tizan","Sun Pharma","Tizan 2Mg Strip Of 10 Tablets"],["Azin","Intas Pharmaceuticals Ltd","Azin 2Mg Strip Of 10 Tablets"]],"BD":[["Relentus","Beximco Pharmaceuticals PLC","2 mg"],["Sirdalud","Nevian Lifescience PLC","2 mg"],["Tizadin","Advanced Chemical Industries PLC","2 mg"]],"src":["https://pharmeasy.in/online-medicine-order/tizan-2mg-tablet-25277","https://pharmeasy.in/online-medicine-order/azin-2mg-strip-of-10-tablets-4661116","https://medex.com.bd/brands/11788/relentus-2-mg-tablet","https://medex.com.bd/brands/11789/sirdalud-2-mg-tablet","https://medex.com.bd/brands/11790/tizadin-2-mg-tablet"]},"solifenacin":{"IN":[["Solinol","Knoll Healthcare Pvt Ltd","Solinol 5Mg Strip Of 10 Tablets"],["Soliten","Ranbaxy Laboratories (sun Pharma)","Soliten 10Mg Strip Of 10 Tablets"],["Solifenac","Steris Healthcare","Solifenac 5Mg Strip Of 15 Tablets"]],"BD":[["Solurin","Popular Pharmaceuticals PLC","10 mg"],["Vesifen","Nuvista Pharma PLC","10 mg"],["Vesinac","Beximco Pharmaceuticals PLC","10 mg"]],"src":["https://pharmeasy.in/online-medicine-order/solinol-5mg-strip-of-10-tablets-2954031","https://pharmeasy.in/online-medicine-order/soliten-10mg-tablet-22825","https://pharmeasy.in/online-medicine-order/solifenac-5mg-strip-of-15-tablets-4488618","https://medex.com.bd/brands/28983/solurin-10-mg-tablet","https://medex.com.bd/brands/36478/vesifen-10-mg-tablet","https://medex.com.bd/brands/32305/vesinac-10-mg-tablet"]},"tolterodine":{"IN":[["Roliten Od","Ranbaxy Laboratories (sun Pharma)","Roliten Od 4Mg Strip Of 10 Capsules"],["Roliten","Ranbaxy Laboratories (sun Pharma)","Roliten 1Mg Strip Of 10 Tablets"],["Terol","Cipla Limited","Terol La 2Mg Strip Of 10 Capsules"]],"BD":[["Detrusin LA","UniMed UniHealth Pharmaceuticals Ltd","2 mg"],["Tolorin","General Pharmaceuticals Ltd","2 mg"],["Tolter","Renata PLC","2 mg"]],"src":["https://pharmeasy.in/online-medicine-order/roliten-od-4mg-cap-22642","https://pharmeasy.in/online-medicine-order/roliten-1mg-tablet-22639","https://pharmeasy.in/online-medicine-order/terol-la-2mg-capsule-6377","https://medex.com.bd/brands/15615/detrusin-la-2-mg-xr-capsule","https://medex.com.bd/brands/15620/tolorin-2-mg-tablet","https://medex.com.bd/brands/15622/tolter-2-mg-tablet"]},"torasemide":{"IN":[["Torsinol","Knoll Healthcare Pvt Ltd","Torsinol 10Mg Strip Of 10 Tablets"]],"BD":[["Dytor","UniMed UniHealth Pharmaceuticals Ltd","2.5 mg"],["Luretic","Drug International Ltd","2.5 mg"],["Tomide","ACME Laboratories Ltd","2.5 mg"]],"src":["https://pharmeasy.in/online-medicine-order/torsinol-10mg-tab-109975","https://medex.com.bd/brands/2850/dytor-25-mg-tablet","https://medex.com.bd/brands/2852/luretic-25-mg-tablet","https://medex.com.bd/brands/25042/tomide-25-mg-tablet"]}};
  Object.entries(B).forEach(([id,b]) => { if (window.FDB && window.FDB[id] && !((window.FDB[id].brands||{}).IN||[]).length) window.FDB[id].brands = b; }); })();
