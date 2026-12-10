/* Clinical Disease Guide — Drug monograph database, batch OW-2 (10 Dec 2026, owner request "next two batches of drugs"):
   podophyllotoxin (podofilox), risdiplam, mavacamten, sodium-phenylbutyrate, tiopronin.
   US FDA labels (DailyMed). Named OW-2 (not CU-55) so it never clashes with the auto CU run.
   Same rules as js/fdb-a2.js. Uses FDB_M from js/fdb-a2.js (must load after it). */
(function () { // OW-2 scope
const NEML_SRC = ["BT-NEML", "National Essential Medicines List 2025 — Ministry of Health, Bhutan", ""];
const CU_DM = id => "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=" + id;
const notBT = (alt) => ({ neml: "Not on the Bhutan NEML 2025 [BT-NEML]." + (alt ? " " + alt : ""), strengths: "Not available through the Bhutan formulary.", stg: "Not in Bhutan STG 2024 [BT-STG]." });
const LD = "Animal LD50: Not established in primary source. [NEP]";
const ADULT = { min_age_months: 216, max_age_months: null, min_weight_kg: null, max_weight_kg: null };
const pop = (a, b, w1, w2) => ({ min_age_months: a, max_age_months: b, min_weight_kg: w1, max_weight_kg: w2 });

FDB_M("podophyllotoxin", {
  inn: "Podophyllotoxin (podofilox)", atc: "D06BB04", cls: "Topical antimitotic for genital warts", risk: "Standard",
  linked: ["imiquimod", "sinecatechins"],
  forms: ["Topical solution 0.5%, 3.5 mL bottle with applicators [FDA]."],
  moa: "Causes necrosis of visible wart tissue; exact mechanism unknown [FDA].",
  pk: ["0.05 mL on genitals gave no detectable serum level; 0.1–1.5 mL gave peaks 1–17 ng/mL at 1–2 h; half-life 1–4.5 h; no accumulation [FDA]."],
  ind: { adult: ["External genital warts (condyloma acuminatum); not perianal or mucous-membrane warts [FDA]."], paed: ["Not established [FDA]."] },
  adult: [["Cycle", "Apply twice daily (every 12 h) for 3 days, then 4 days off; repeat weekly cycle up to 4 times [FDA]."], ["Limits", "< 10 cm² of wart tissue and ≤ 0.5 mL solution per day [FDA]."], ["No response after 4 weeks", "Use another treatment [FDA]."]],
  paed: { tiers: ["Not established [FDA]."], transition: "Adults.", calcNote: "Topical — no calculator." },
  adj: { preg: "Use only if benefit justifies risk; antimitotics are embryotoxic [FDA].", other: "First application demonstrated by the prescriber; let it dry before skin surfaces touch [FDA]." },
  tox: { human: "Systemic absorption possible; systemic podofilox caused nausea, vomiting, fever, diarrhoea, marrow depression, oral ulcers [FDA].", animal: LD, manage: "Wash skin free of drug; supportive care [FDA]." },
  contra: ["Hypersensitivity or intolerance to any component [FDA]."],
  ae: { common: ["Burning (64% men, 78% women), pain, inflammation, erosion, itching [FDA]."], serious: ["Bleeding, ulceration, scarring (< 5%) [FDA]"] },
  monitor: ["Confirm diagnosis — biopsy if any doubt (exclude squamous cell carcinoma / Bowenoid papulosis) [FDA]."],
  local: { neml: "Podofilox not on the Bhutan NEML 2025; podophyllum resin 25 g is listed [BT-NEML].", strengths: "Podophyllum resin (not podofilox) in Bhutan.", stg: "Podophyllin named in Bhutan STG 2024 for genital warts [BT-STG]." },
  calc: [],
  sources: [["FDA", "Podofilox topical solution 0.5% — Padagis, US prescribing information, label 2023-02-28", CU_DM("6af07697-5203-43e0-ba35-83683af851c3")], NEML_SRC],
  dose: { tagline: "Self-applied wart paint — 0.5% twice daily for 3 days, 4 days off, up to 4 weekly cycles; ≤ 0.5 mL/day.",
    cautionTitle: "Correct diagnosis; skin use only",
    caution: "Correct diagnosis of the lesions to be treated is essential. Podofilox Topical Solution 0.5% is intended for cutaneous use only. Avoid contact with the eye. If eye contact occurs, patient should immediately flush the eye with copious quantities of water and seek medical advice. [FDA]",
    adult: [{ ind: "External genital warts", text: "BD × 3 days, 4 off; ≤ 4 cycles; ≤ 0.5 mL/day, < 10 cm²." }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("risdiplam", {
  inn: "Risdiplam", atc: "M09AX10", cls: "SMN2 splicing modifier", risk: "Standard",
  linked: ["nusinersen", "onasemnogene-abeparvovec"],
  forms: ["Powder for oral solution 60 mg; constituted by a pharmacist to 0.75 mg/mL (80 mL) [FDA].", "Tablets 5 mg (swallow whole or disperse in non-chlorinated water) [FDA]."],
  moa: "Modifies SMN2 splicing to raise functional SMN protein [FDA].",
  pk: ["Once daily, same time, with or without food [FDA].", "May raise levels of MATE1/MATE2-K substrates such as metformin — avoid together [FDA]."],
  ind: { adult: ["Spinal muscular atrophy [FDA]."], paed: ["Spinal muscular atrophy from birth [FDA]."] },
  adult: [["≥ 2 years and ≥ 20 kg", "5 mg once daily (solution or tablet) [FDA]."]],
  paed: { tiers: ["< 2 months: 0.15 mg/kg once daily (solution) [FDA].", "2 months to < 2 years: 0.2 mg/kg once daily [FDA].", "≥ 2 years, < 20 kg: 0.25 mg/kg once daily [FDA].", "≥ 2 years, ≥ 20 kg: 5 mg once daily [FDA]."], transition: "5 mg from 20 kg (age ≥ 2 y).", calcNote: "mg/kg by age; fixed 5 mg from 20 kg." },
  adj: { preg: "May cause fetal harm (animal data); pregnancy registry [FDA].", other: "Solution cannot be mixed with formula or milk; take within 5 min of drawing up; water after [FDA]." },
  tox: { human: "Not described [NEP].", animal: LD, manage: "Supportive [UNVERIFIED-KNOWLEDGE]." },
  contra: ["None [FDA]."],
  ae: { common: ["Later-onset SMA: fever, diarrhoea, rash [FDA].", "Infantile-onset: also upper/lower respiratory infection, constipation, vomiting, cough [FDA]."], serious: ["Embryo-fetal toxicity (animal) [FDA]"] },
  monitor: ["Motor function; pregnancy status [UNVERIFIED-KNOWLEDGE]."],
  local: notBT(""),
  calc: [
    { drug: "risdiplam", indication_id: "u2m", label: "SMA, < 2 months — 0.15 mg/kg once daily", route: "PO", population: pop(0, 2, null, null),
      basis: "mg_per_kg", dose: { value: 0.15, unit: "mg", per: "dose" }, interval_h: 24, caps: { max_single: 5, unit: "mg" }, weight_basis: "actual",
      formulations: [{ form: "oral solution", strength: 0.75, unit: "mg/mL" }], rounding: "Oral syringe, 0.1 mL", flags: ["Not with milk or formula"], sources: ["FDA"] },
    { drug: "risdiplam", indication_id: "m2", label: "SMA, 2 months to < 2 years — 0.2 mg/kg once daily", route: "PO", population: pop(2, 24, null, null),
      basis: "mg_per_kg", dose: { value: 0.2, unit: "mg", per: "dose" }, interval_h: 24, caps: { max_single: 5, unit: "mg" }, weight_basis: "actual",
      formulations: [{ form: "oral solution", strength: 0.75, unit: "mg/mL" }], rounding: "Oral syringe, 0.1 mL", flags: [], sources: ["FDA"] },
    { drug: "risdiplam", indication_id: "c2", label: "SMA, ≥ 2 years and < 20 kg — 0.25 mg/kg once daily", route: "PO", population: pop(24, null, null, 20),
      basis: "mg_per_kg", dose: { value: 0.25, unit: "mg", per: "dose" }, interval_h: 24, caps: { max_single: 5, unit: "mg" }, weight_basis: "actual",
      formulations: [{ form: "oral solution", strength: 0.75, unit: "mg/mL" }], rounding: "Oral syringe, 0.1 mL", flags: [], sources: ["FDA"] },
    { drug: "risdiplam", indication_id: "w20", label: "SMA, ≥ 2 years and ≥ 20 kg — 5 mg once daily", route: "PO", population: pop(24, null, 20, null),
      basis: "fixed", dose: { value: 5, unit: "mg", per: "dose" }, interval_h: 24, caps: { max_single: 5, max_daily: 5, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "tablet", strength: 5, unit: "mg/tab", whole: true }], rounding: "1 tablet or 6.67 mL solution", flags: [], sources: ["FDA"] }
  ],
  sources: [["FDA", "EVRYSDI (risdiplam) — Genentech, US prescribing information, label 2026-11-02", CU_DM("eceb9a99-7191-4be5-87c3-0102707cf98e")], NEML_SRC],
  dose: { tagline: "Oral SMA treatment — 0.15–0.25 mg/kg daily by age, 5 mg daily from 2 years and 20 kg.",
    adult: [{ ind: "SMA", text: "5 mg once daily.", calc: ["w20"] }],
    child: [{ ind: "< 2 months", text: "0.15 mg/kg daily.", calc: ["u2m"] }, { ind: "2 mo–< 2 y", text: "0.2 mg/kg daily.", calc: ["m2"] }, { ind: "≥ 2 y, < 20 kg", text: "0.25 mg/kg daily.", calc: ["c2"] }, { ind: "≥ 2 y, ≥ 20 kg", text: "5 mg daily.", calc: ["w20"] }] }
});

FDB_M("mavacamten", {
  inn: "Mavacamten", atc: "C01EB24", cls: "Cardiac myosin inhibitor", risk: "Standard",
  linked: ["metoprolol", "verapamil", "disopyramide"],
  forms: ["Capsules 1, 2.5, 5, 10, 15 mg (Camzyos) [FDA]."],
  moa: "Inhibits cardiac myosin, reducing hypercontractility and outflow obstruction [UNVERIFIED-KNOWLEDGE].",
  pk: ["Metabolised mainly by CYP2C19, less by CYP3A4 and CYP2C9; weeks to steady state; large genetic and interaction variation [FDA]."],
  ind: { adult: ["Symptomatic obstructive hypertrophic cardiomyopathy, to improve function and symptoms [FDA]."], paed: ["Same, children ≥ 30 kg [FDA]."] },
  adult: [["Start", "5 mg once daily; later doses 2.5, 5, 10 or 15 mg daily; max 15 mg [FDA]."], ["Titration", "By LVEF and Valsalva LVOT gradient per label algorithm; keep LVEF ≥ 50% [FDA]."], ["LVEF < 50%", "Interrupt; if interrupted at 2.5 mg, restart at 2.5 mg or stop [FDA]."]],
  paed: { tiers: ["≥ 45 kg: start 5 mg once daily [FDA].", "30 to < 45 kg: start 2.5 mg once daily [FDA].", "< 30 kg: not studied [FDA]."], transition: "Adult start from 45 kg.", calcNote: "Weight bands, fixed." },
  adj: { preg: "May cause fetal harm; contraception until 4 months after last dose; avoid combined hormonal contraceptives with progestins other than norethindrone [FDA].", other: "Weak CYP2C19 or moderate CYP3A4 inhibitor started: reduce to next lower dose [FDA]. Consider interruption in serious intercurrent illness [FDA]." },
  tox: { human: "Reduced LVEF, heart failure, hypotension, refractory asystole; dizziness, syncope; infant death after 45 mg [FDA].", animal: LD, manage: "Stop; haemodynamic support; LV monitoring; activated charcoal within 2 h [FDA]." },
  contra: ["Strong CYP2C19 inhibitors [FDA].", "Moderate to strong CYP2C19 inducers or moderate to strong CYP3A4 inducers [FDA]."],
  ae: { common: ["Dizziness 27%, syncope 6% [FDA]."], serious: ["Heart failure from systolic dysfunction [FDA]", "Embryo-fetal toxicity [FDA]"] },
  monitor: ["Echocardiographic LVEF and Valsalva LVOT gradient before and during treatment per label schedule [FDA].", "Pregnancy test before start [FDA]."],
  local: notBT("Beta-blockers or verapamil per NEML for obstructive HCM symptoms."),
  calc: [
    { drug: "mavacamten", indication_id: "adult", label: "Obstructive HCM, adults — 5 mg once daily (start)", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 5, unit: "mg", per: "dose" }, interval_h: 24, caps: { max_single: 15, max_daily: 15, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "capsule", strength: 5, unit: "mg", whole: true }], rounding: "1 capsule", flags: ["Echo-guided titration 2.5–15 mg", "Interrupt if LVEF < 50%", "Check CYP interactions"], sources: ["FDA"] },
    { drug: "mavacamten", indication_id: "c45", label: "Children ≥ 45 kg — 5 mg once daily (start)", route: "PO", population: pop(null, 216, 45, null),
      basis: "fixed", dose: { value: 5, unit: "mg", per: "dose" }, interval_h: 24, caps: { max_single: 15, max_daily: 15, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "capsule", strength: 5, unit: "mg", whole: true }], rounding: "1 capsule", flags: ["Echo-guided titration"], sources: ["FDA"] },
    { drug: "mavacamten", indication_id: "c30", label: "Children 30 to < 45 kg — 2.5 mg once daily (start)", route: "PO", population: pop(null, 216, 30, 45),
      basis: "fixed", dose: { value: 2.5, unit: "mg", per: "dose" }, interval_h: 24, caps: { max_single: 15, max_daily: 15, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "capsule", strength: 2.5, unit: "mg", whole: true }], rounding: "1 capsule", flags: ["Echo-guided titration"], sources: ["FDA"] }
  ],
  sources: [["FDA", "CAMZYOS (mavacamten) — Bristol-Myers Squibb, US prescribing information, label 2026-09-30", CU_DM("669c936b-3ee6-4e36-8a22-79dd11b1255b")], NEML_SRC],
  dose: { tagline: "Myosin inhibitor for obstructive HCM — 5 mg daily start, echo-guided 2.5–15 mg; REMS; heart-failure risk.",
    boxedTitle: "Risk of heart failure",
    boxed: "CAMZYOS reduces left ventricular ejection fraction (LVEF) and can cause heart failure due to systolic dysfunction. Echocardiogram assessments of LVEF are required prior to and during treatment with CAMZYOS. Initiation of CAMZYOS in patients with LVEF <55% is not recommended. Interrupt CAMZYOS if LVEF is <50% at any visit or if the patient experiences heart failure symptoms or worsening clinical status. Concomitant use of CAMZYOS with certain cytochrome P450 inhibitors or discontinuation of certain cytochrome P450 inducers may increase the risk of heart failure due to systolic dysfunction; therefore, the use of CAMZYOS is contraindicated with the following: • Strong CYP2C19 inhibitors • Moderate to strong CYP2C19 inducers or moderate to strong CYP3A4 inducers. Because of the risk of heart failure due to systolic dysfunction, CAMZYOS is available only through a restricted program under a Risk Evaluation and Mitigation Strategy (REMS) called CAMZYOS REMS PROGRAM. [FDA]",
    adult: [{ ind: "Obstructive HCM", text: "5 mg daily start; 2.5–15 mg.", calc: ["adult"] }],
    child: [{ ind: "≥ 45 kg", text: "5 mg daily start.", calc: ["c45"] }, { ind: "30–< 45 kg", text: "2.5 mg daily start.", calc: ["c30"] }] }
});

FDB_M("sodium-phenylbutyrate", {
  inn: "Sodium phenylbutyrate", atc: "A16AX03", cls: "Nitrogen-scavenging agent (urea cycle disorders)", risk: "Standard",
  linked: ["glycerol-phenylbutyrate", "sodium-benzoate"],
  forms: ["Tablets 500 mg (Buphenyl; for patients > 20 kg) [FDA].", "Powder: 1 level teaspoon = 3.0 g, 1 level tablespoon = 8.6 g sodium phenylbutyrate [FDA]."],
  moa: "Metabolised to phenylacetate, which conjugates glutamine for urinary nitrogen excretion [UNVERIFIED-KNOWLEDGE].",
  pk: ["Metabolised in liver and kidney; phenylacetylglutamine excreted by kidney [FDA].", "Sodium 124–125 mg per g of drug [FDA]."],
  ind: { adult: ["Adjunct in chronic management of urea cycle disorders (CPS, OTC, AS deficiency), with protein restriction [FDA]."], paed: ["Same; neonatal-onset and late-onset with prior hyperammonaemic encephalopathy [FDA]."] },
  adult: [["> 20 kg", "9.9–13.0 g/m²/day in equal divided doses with each meal (3–6 times daily) [FDA]."], ["Ceiling", "Doses above 20 g/day (40 tablets) not established [FDA]."]],
  paed: { tiers: ["< 20 kg: 450–600 mg/kg/day divided with meals or feeds (3–6 times daily) [FDA].", "> 20 kg: 9.9–13.0 g/m²/day [FDA]."], transition: "BSA dosing from 20 kg.", calcNote: "mg/kg/day under 20 kg; g/m²/day above." },
  adj: { renal: "Severe renal insufficiency: great care, if at all (sodium load); caution [FDA].", hepatic: "Caution [FDA].", other: "Heart failure or oedema: great care, if at all. Corticosteroids may raise ammonia; probenecid may alter excretion [FDA]." },
  tox: { human: "Above ten-fold maximum: emesis, CNS depression, metabolic acidosis, hypernatraemia, hypokalaemia, hypophosphataemia [FDA].", animal: LD, manage: "Stop; monitor phenylacetate and ammonia; haemodialysis, CVVH or ECMO as needed [FDA]." },
  contra: ["Management of acute hyperammonaemia (a medical emergency) [FDA]."],
  ae: { common: ["Amenorrhoea/menstrual irregularity 23% of menstruating patients; decreased appetite 4%; body odour, bad taste 3% [FDA]."], serious: ["Neurotoxicity reported with IV phenylacetate [FDA]", "Aplastic anaemia (single case) [FDA]"] },
  monitor: ["Plasma ammonia, arginine, branched-chain amino acids, serum protein; glutamine < 1,000 µmol/L [FDA].", "Sodium/fluid status [FDA]."],
  local: notBT("Metabolic specialist referral."),
  calc: [
    { drug: "sodium-phenylbutyrate", indication_id: "lt20", label: "UCD, < 20 kg — 450–600 mg/kg/day in 3 doses with feeds", route: "PO", population: pop(null, null, null, 20),
      basis: "mg_per_kg", dose: { value: 450, unit: "mg", per: "day", value_max: 600 }, interval_h: 8, divided_doses: 3, caps: { max_daily: 20000, unit: "mg" }, weight_basis: "actual",
      formulations: [{ form: "powder (level teaspoon)", strength: 3000, unit: "mg" }], rounding: "Measured powder", flags: ["3–6 equal doses with meals/feeds", "Not for acute hyperammonaemia"], sources: ["FDA"] },
    { drug: "sodium-phenylbutyrate", indication_id: "bsa", label: "UCD, ≥ 20 kg — 9.9–13.0 g/m²/day in 3 doses with meals", route: "PO", population: pop(null, null, 20, null),
      basis: "mg_per_m2", dose: { value: 9.9, unit: "g", per: "day", value_max: 13 }, interval_h: 8, divided_doses: 3, caps: { max_daily: 20, unit: "g" }, weight_basis: "actual",
      formulations: [{ form: "tablet", strength: 0.5, unit: "g", whole: true }], rounding: "Whole 500 mg tablets", flags: ["Needs height (BSA)", "> 20 g/day not established", "3–6 doses with meals"], sources: ["FDA"] }
  ],
  sources: [["FDA", "BUPHENYL (sodium phenylbutyrate) tablets and powder — Horizon, US prescribing information, label 2026-11-05", CU_DM("463a36fa-3eb2-4326-8bd0-c8c7a11bca3a")], NEML_SRC],
  dose: { tagline: "Ammonia scavenger for urea cycle disorders — 450–600 mg/kg/day (< 20 kg) or 9.9–13 g/m²/day, divided with meals; max 20 g/day.",
    adult: [{ ind: "Urea cycle disorder", text: "9.9–13.0 g/m²/day ÷ with meals.", calc: ["bsa"] }],
    child: [{ ind: "< 20 kg", text: "450–600 mg/kg/day ÷ with feeds.", calc: ["lt20"] }, { ind: "≥ 20 kg", text: "9.9–13.0 g/m²/day.", calc: ["bsa"] }] }
});

FDB_M("tiopronin", {
  inn: "Tiopronin", atc: "G04BX16", cls: "Thiol cystine-binding agent", risk: "Standard",
  linked: ["penicillamine", "potassium-citrate"],
  forms: ["Tablets 100 mg (Thiola); enteric-coated 100 and 300 mg (Thiola EC) [FDA]."],
  moa: "Reducing and complexing thiol — forms a soluble mixed disulfide with cystine [FDA].",
  pk: ["Give in 3 divided doses at the same times each day, ≥ 1 h before or 2 h after meals [FDA]."],
  ind: { adult: ["Prevention of cystine stones in severe homozygous cystinuria not controlled by fluids, alkali and diet (combined with these) [FDA]."], paed: ["Same, children ≥ 20 kg [FDA]."] },
  adult: [["Start", "800 mg/day in 3 divided doses; average in studies about 1,000 mg/day [FDA]."], ["Target", "Urinary cystine < 250 mg/L [FDA]."]],
  paed: { tiers: ["≥ 20 kg: start 15 mg/kg/day in 3 divided doses; avoid > 50 mg/kg/day [FDA]."], transition: "Adult dose in older adolescents [NEP].", calcNote: "mg/kg/day divided by 3." },
  adj: { renal: "Stop if proteinuria; monitor urinary protein and renal function [FDA].", other: "Consider a lower start after severe d-penicillamine toxicity [FDA]." },
  tox: { human: "No information [FDA].", animal: LD, manage: "Supportive [NEP]." },
  contra: ["Hypersensitivity to tiopronin or components [FDA]."],
  ae: { common: ["Taste disturbance (often self-limited) [FDA]."], serious: ["Proteinuria, nephrotic syndrome, membranous nephropathy [FDA]", "Hypersensitivity: drug fever, rash, arthralgia, lymphadenopathy [FDA]"] },
  monitor: ["Urinary cystine 1 month after start, then every 3 months [FDA].", "Proteinuria before and every 3–6 months [FDA]."],
  local: notBT("Penicillamine where available; high fluid intake and alkali."),
  calc: [
    { drug: "tiopronin", indication_id: "adult", label: "Cystinuria, adults — 800 mg/day in 3 divided doses (start)", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 800, unit: "mg", per: "day" }, interval_h: 8, divided_doses: 3, caps: {}, weight_basis: "NEP",
      formulations: [], rounding: "Give as whole 100 mg tablets, e.g. 300 + 300 + 200 mg (label gives the daily total only)", flags: ["Average ~1,000 mg/day", "Adjust to urine cystine < 250 mg/L", "Empty stomach"], sources: ["FDA"] },
    { drug: "tiopronin", indication_id: "child", label: "Cystinuria, children ≥ 20 kg — 15 mg/kg/day in 3 divided doses (start)", route: "PO", population: pop(null, 216, 20, null),
      basis: "mg_per_kg", dose: { value: 15, unit: "mg", per: "day" }, interval_h: 8, divided_doses: 3, caps: {}, weight_basis: "actual",
      formulations: [], rounding: "Give as whole 100 mg tablets (label gives the daily total only)", flags: ["Avoid > 50 mg/kg/day (proteinuria)"], sources: ["FDA"] }
  ],
  sources: [["FDA", "THIOLA (tiopronin) tablets — Mission Pharmacal, US prescribing information, label 2026-12-02", CU_DM("494a714e-923c-cd57-df6c-12886afb265a")], NEML_SRC],
  dose: { tagline: "Cystine-binding thiol for cystinuria — 800 mg/day (child 15 mg/kg/day) in 3 doses; watch for proteinuria.",
    adult: [{ ind: "Cystinuria", text: "800 mg/day ÷ 3.", calc: ["adult"] }],
    child: [{ ind: "≥ 20 kg", text: "15 mg/kg/day ÷ 3 (≤ 50).", calc: ["child"] }] }
});

})();
