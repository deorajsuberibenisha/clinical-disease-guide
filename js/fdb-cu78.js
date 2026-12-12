/* Clinical Disease Guide — Drug monograph database, batch CU-78 (12 Dec 2026): cupric chloride, chromic chloride, benzphetamine, phendimetrazine, acoltremon.
   Sources: current FDA labels (DailyMed set IDs) — drugs missing from the WHO/NLM index; shown in the A–Z via fdbExtra.
   Same rules as js/fdb-a2.js. Uses FDB_M from js/fdb-a2.js (must load after it). */
(function () { // CU-78 scope
const NEML_SRC = ["BT-NEML", "National Essential Medicines List 2025 — Ministry of Health, Bhutan", ""];
const notBT = (alt) => ({ neml: "Not on the Bhutan NEML 2025 [BT-NEML]." + (alt ? " " + alt : ""), strengths: "Not available through the Bhutan formulary.", stg: "Not in Bhutan STG 2024 [BT-STG]." });
const LD = "Animal LD50: Not established in primary source. [NEP]";
const ADULT = { min_age_months: 216, max_age_months: null, min_weight_kg: null, max_weight_kg: null };
const pop = (a, b, w1, w2) => ({ min_age_months: a, max_age_months: b, min_weight_kg: w1, max_weight_kg: w2 });
const UK = (t, id, rev) => ["UK-SmPC", t + " — SmPC, revised " + rev + " (electronic medicines compendium)", "https://www.medicines.org.uk/emc/product/" + id + "/smpc"];
const ISMP_SRC = ["ISMP", "ISMP list of high-alert medications in acute care settings — ISMP/ECRI", "https://home.ecri.org/blogs/guidance-insights-tools/high-alert-medications-in-acute-care-settings"];
const EMA = (t, slug, rev) => ["EMA", t + " — EU SmPC (EPAR product information), " + rev + " (European Medicines Agency)", "https://www.ema.europa.eu/en/medicines/human/EPAR/" + slug];
const TB = ["WHO-TB", "WHO consolidated operational handbook on tuberculosis, Module 4: treatment and care — WHO, April 2025", "https://iris.who.int/handle/10665/381095"];
const CU_DM = id => "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=" + id;
const FDA = (t, setid, eff) => ["FDA", t + " — label effective " + eff + " (DailyMed)", CU_DM(setid)];
const NEO = pop(0, 1, null, null);
const DISC = "Discontinued in the US — last FDA label shown; check local availability.";
const HC = (t, pdf, rev) => ["HC-PM", t + " — Product Monograph, " + rev + " (Health Canada Drug Product Database)", pdf];

FDB_M("cupric-chloride", {
  inn: "Cupric chloride (copper for parenteral nutrition)", atc: "B05XA", cls: "Trace element additive for PN", risk: "Standard",
  linked: ["selenious-acid", "zinc-chloride", "chromic-chloride"],
  forms: ["Injection 0.4 mg copper/mL (for admixture only) [FDA]."],
  moa: "Copper replacement; cofactor of ceruloplasmin and other cuproenzymes [UNVERIFIED-KNOWLEDGE].",
  pk: ["Eliminated mainly in bile — reduced in cholestasis/cirrhosis [FDA]."],
  ind: { adult: ["Supplement to IV solutions for total parenteral nutrition, to maintain copper levels and prevent deficiency [FDA]."], paed: ["Children ≥ 4 kg [FDA]."] },
  adult: [["Adults on TPN", "0.3–0.5 mg copper/day, diluted in ≥ 100 mL [FDA]."], ["Administration", "IV only after dilution; never IM (acidic) [FDA]."]],
  paed: { tiers: ["20 mcg/kg/day (0.05 mL/kg/day), max 500 mcg/day [FDA].", "Not appropriate < 4 kg (volume cannot be measured) [FDA]."], transition: "Adult dose in adults.", calcNote: "mcg/kg/day in children." },
  adj: { hepatic: "Cholestasis/cirrhosis: hepatic accumulation; Wilson disease: may worsen liver disease [FDA]." },
  tox: { human: "Metallic taste, nausea, vomiting, diarrhoea, abdominal pain, encephalopathy, multi-organ failure [FDA].", animal: LD, manage: "Stop copper; supportive [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Hypersensitivity to copper [FDA]."],
  ae: { common: ["None known [FDA]."], serious: ["Hepatic copper accumulation at high doses [FDA]"] },
  monitor: ["Serum copper and/or ceruloplasmin twice monthly on long-term TPN [FDA]."],
  local: notBT(),
  calc: [
    { drug: "cupric-chloride", indication_id: "adult", label: "TPN, adults — 0.3–0.5 mg copper/day", route: "IV (in PN)", population: ADULT,
      basis: "fixed", dose: { value: 0.3, value_max: 0.5, unit: "mg", per: "day" }, interval_h: 24, divided_doses: 1, caps: { max_single: 0.5, max_daily: 0.5, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "vial", strength: 0.4, unit: "mg/mL" }], rounding: "Nearest 0.05 mL", flags: ["Dilute in ≥ 100 mL; never IM"], sources: ["FDA"] },
    { drug: "cupric-chloride", indication_id: "child", label: "TPN, children ≥ 4 kg — 20 mcg/kg/day (max 500 mcg)", route: "IV (in PN)", population: pop(null, 215, 4, null),
      basis: "mg_per_kg", dose: { value: 20, unit: "mcg", per: "day" }, interval_h: 24, divided_doses: 1, caps: { max_single: 500, max_daily: 500, unit: "mcg" }, weight_basis: "actual",
      formulations: [{ form: "vial", strength: 400, unit: "mcg/mL" }], rounding: "Nearest 0.01 mL", flags: ["= 0.05 mL/kg/day", "Not < 4 kg"], sources: ["FDA"] }
  ],
  sources: [FDA("Cupric chloride injection 0.4 mg/mL — Somerset", "361d30f2-3c97-4a6c-b252-7fa864d0a625", "2026-07-06"), NEML_SRC],
  dose: { tagline: "PN copper — adults 0.3–0.5 mg/day; children 20 mcg/kg/day (max 500 mcg); caution in cholestasis.",
    adult: [{ ind: "TPN", text: "0.3–0.5 mg/day.", calc: ["adult"] }],
    child: [{ ind: "TPN (≥ 4 kg)", text: "20 mcg/kg/day, max 500 mcg.", calc: ["child"] }] }
});

FDB_M("chromic-chloride", {
  inn: "Chromic chloride (chromium for parenteral nutrition)", atc: "B05XA", cls: "Trace element additive for PN", risk: "Standard",
  linked: ["cupric-chloride", "selenious-acid", "zinc-chloride"],
  forms: ["Injection 4 mcg chromium/mL [FDA]."],
  moa: "Trivalent chromium supports normal glucose metabolism [UNVERIFIED-KNOWLEDGE].",
  pk: ["Eliminated mainly in urine [FDA]."],
  ind: { adult: ["Supplement to IV solutions for TPN to maintain chromium levels [FDA]."], paed: ["Suggested paediatric dose; safety/effectiveness not established [FDA]."] },
  adult: [["Adults on TPN", "10–15 mcg chromium/day (2.5–3.75 mL), diluted in ≥ 100 mL [FDA]."], ["Intestinal fluid loss", "May need 20 mcg/day with blood level monitoring [FDA]."]],
  paed: { tiers: ["0.14–0.20 mcg/kg/day (0.035–0.05 mL/kg/day) [FDA]."], transition: "Adult dose in adults.", calcNote: "mcg/kg/day in children." },
  adj: { renal: "Severe kidney disease may need reduced or omitted chromium [FDA].", other: "Contains aluminium [FDA]." },
  tox: { human: "Up to 250 mcg/day IV for 2 weeks non-toxic; toxicity: nausea, vomiting, GI ulcers, renal/hepatic damage, convulsions, coma [FDA].", animal: "Rat IV LD50 10–18 mg/kg (trivalent chromium) [FDA].", manage: "Stop; supportive [UNVERIFIED-KNOWLEDGE]." },
  contra: ["None known [FDA].", "Direct IM or undiluted IV injection (acidic) [FDA]."],
  ae: { common: ["None known [FDA]."], serious: [] },
  monitor: ["Blood chromium levels when higher doses are used [FDA]."],
  local: notBT(),
  calc: [
    { drug: "chromic-chloride", indication_id: "adult", label: "TPN, adults — 10–15 mcg chromium/day", route: "IV (in PN)", population: ADULT,
      basis: "fixed", dose: { value: 10, value_max: 15, unit: "mcg", per: "day" }, interval_h: 24, divided_doses: 1, caps: { max_single: 20, max_daily: 20, unit: "mcg" }, weight_basis: "NEP",
      formulations: [{ form: "vial", strength: 4, unit: "mcg/mL" }], rounding: "Nearest 0.05 mL", flags: ["Intestinal losses: up to 20 mcg/day", "Dilute in ≥ 100 mL"], sources: ["FDA"] },
    { drug: "chromic-chloride", indication_id: "child", label: "TPN, children — 0.14–0.20 mcg/kg/day", route: "IV (in PN)", population: pop(null, 215, null, null),
      basis: "mg_per_kg", dose: { value: 0.14, value_max: 0.2, unit: "mcg", per: "day" }, interval_h: 24, divided_doses: 1, caps: { max_daily: 15, unit: "mcg" }, weight_basis: "actual",
      formulations: [{ form: "vial", strength: 4, unit: "mcg/mL" }], rounding: "Nearest 0.01 mL", flags: ["= 0.035–0.05 mL/kg/day", "Not above the adult dose"], sources: ["FDA"] }
  ],
  sources: [FDA("CHROMIUM 4 mcg/mL (chromic chloride injection) — Hospira", "b4d01ebb-a36e-44b7-028c-43c0ab2d13b4", "2026-06-24"), NEML_SRC],
  dose: { tagline: "PN chromium — adults 10–15 mcg/day (20 with intestinal losses); children 0.14–0.2 mcg/kg/day.",
    adult: [{ ind: "TPN", text: "10–15 mcg/day.", calc: ["adult"] }],
    child: [{ ind: "TPN", text: "0.14–0.20 mcg/kg/day.", calc: ["child"] }] }
});

const ANORECTIC_CONTRA = ["History of cardiovascular disease incl. uncontrolled hypertension, pulmonary hypertension [FDA].", "MAOI use within 14 days (hypertensive crisis) [FDA].", "Hyperthyroidism; glaucoma; agitated states; history of drug abuse [FDA].", "Hypersensitivity to sympathomimetic amines [FDA]."];
FDB_M("benzphetamine", {
  inn: "Benzphetamine (hydrochloride)", atc: "A08AA", cls: "Sympathomimetic anorectic (Schedule III, US)", risk: "Standard",
  linked: ["phendimetrazine", "phentermine", "amfepramone", "mazindol"],
  forms: ["Tablets 50 mg, scored [FDA]."],
  moa: "Amphetamine-like appetite suppressant [UNVERIFIED-KNOWLEDGE].",
  pk: ["Oral [FDA]."],
  ind: { adult: ["Short-term (a few weeks) adjunct to caloric restriction in exogenous obesity, initial BMI ≥ 30 kg/m² [FDA]."], paed: ["Not recommended < 17 years [FDA]."] },
  adult: [["Obesity", "25–50 mg one to three times daily; start 25–50 mg once daily (mid-morning or mid-afternoon), increase by response [FDA]."], ["Timing", "Avoid late-afternoon doses if insomnia [FDA]."]],
  paed: { tiers: ["Not recommended < 17 years [FDA]."], transition: "From 17 years.", calcNote: "Fixed dose range." },
  adj: { preg: "Contraindicated in pregnancy — may cause fetal harm [FDA]." },
  tox: { human: "Restlessness, tremor, tachypnoea, confusion, panic, then fatigue/depression; arrhythmia, BP change, collapse [FDA].", animal: LD, manage: "Supportive; sedation; manage hypertension [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Advanced arteriosclerosis, symptomatic cardiovascular disease, moderate–severe hypertension [FDA].", "Hyperthyroidism; glaucoma; agitated state; history of drug abuse [FDA].", "MAOIs within 14 days [FDA].", "Other CNS stimulants [FDA].", "Hypersensitivity to sympathomimetic amines [FDA]."],
  ae: { common: ["Palpitation, tachycardia, raised BP; insomnia, restlessness; dry mouth [FDA] [UNVERIFIED-KNOWLEDGE]."], serious: ["Valvular heart disease, primary pulmonary hypertension (anorectic class) [FDA]", "Cardiomyopathy and ischaemic events with chronic amphetamine use [FDA]", "Dependence [FDA]"] },
  monitor: ["BP, heart rate, weight [UNVERIFIED-KNOWLEDGE]."],
  local: notBT(),
  calc: [
    { drug: "benzphetamine", indication_id: "adult", label: "Obesity (≥ 17 y) — 25–50 mg up to three times daily", route: "PO", population: pop(204, null, null, null),
      basis: "fixed", dose: { value: 25, value_max: 50, unit: "mg", per: "dose" }, interval_h: null, divided_doses: 1, caps: { max_single: 50, max_daily: 150, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "tablet", strength: 50, unit: "mg" }], rounding: "Half or whole 50 mg tablet", flags: ["Start once daily; up to 3 times daily", "Short-term only"], sources: ["FDA"] }
  ],
  sources: [FDA("Benzphetamine hydrochloride tablets (Didrex generic)", "1c726aa7-3b78-45de-aca0-fd8a5fff9403", "2026-11-09"), NEML_SRC],
  dose: { tagline: "Short-term anorectic for BMI ≥ 30 — 25–50 mg once to three times daily; not under 17 years.",
    adult: [{ ind: "Exogenous obesity", text: "25–50 mg 1–3 times daily.", calc: ["adult"] }],
    child: [{ ind: "—", text: "Not recommended < 17 years." }] }
});

FDB_M("phendimetrazine", {
  inn: "Phendimetrazine (tartrate)", atc: "A08AA", cls: "Sympathomimetic anorectic (Schedule III, US)", risk: "Standard",
  linked: ["benzphetamine", "phentermine", "amfepramone"],
  forms: ["Extended-release capsules 105 mg [FDA]."],
  moa: "Amphetamine-like appetite suppressant [UNVERIFIED-KNOWLEDGE].",
  pk: ["Extended release [FDA]."],
  ind: { adult: ["Short-term adjunct to caloric restriction in obesity: BMI ≥ 30, or ≥ 27 with risk factors [FDA]."], paed: ["Not recommended < 17 years [FDA]."] },
  adult: [["Obesity", "One 105 mg ER capsule in the morning, 30–60 min before breakfast [FDA]."]],
  paed: { tiers: ["Not recommended < 17 years [FDA]."], transition: "From 17 years.", calcNote: "Fixed 105 mg." },
  adj: { preg: "Contraindicated in pregnancy and nursing [FDA]." },
  tox: { human: "Restlessness, confusion, belligerence, hallucinations, panic; then fatigue/depression [FDA].", animal: LD, manage: "Supportive [UNVERIFIED-KNOWLEDGE]." },
  contra: ANORECTIC_CONTRA.concat(["Pregnancy; nursing; combination with other anorectics or CNS stimulants [FDA]."]),
  ae: { common: ["Insomnia, nervousness, dry mouth, tachycardia [UNVERIFIED-KNOWLEDGE]."], serious: ["Primary pulmonary hypertension; valvular heart disease [FDA]", "Withdrawal after prolonged high doses [FDA]"] },
  monitor: ["BP, heart rate, weight [UNVERIFIED-KNOWLEDGE]."],
  local: notBT(),
  calc: [
    { drug: "phendimetrazine", indication_id: "adult", label: "Obesity (≥ 17 y) — 105 mg ER once daily", route: "PO", population: pop(204, null, null, null),
      basis: "fixed", dose: { value: 105, unit: "mg", per: "dose" }, interval_h: 24, divided_doses: 1, caps: { max_single: 105, max_daily: 105, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "ER capsule", strength: 105, unit: "mg", whole: true }], rounding: "1 capsule", flags: ["30–60 min before breakfast", "Short-term only"], sources: ["FDA"] }
  ],
  sources: [FDA("Phendimetrazine tartrate ER capsules 105 mg", "162140d3-b833-4633-9759-95821a46a690", "2025-12-19"), NEML_SRC],
  dose: { tagline: "Short-term anorectic — 105 mg ER capsule each morning; BMI ≥ 30 (≥ 27 with risk factors).",
    adult: [{ ind: "Exogenous obesity", text: "105 mg ER once daily before breakfast.", calc: ["adult"] }],
    child: [{ ind: "—", text: "Not recommended < 17 years." }] }
});

FDB_M("acoltremon", {
  inn: "Acoltremon", atc: "S01XA", cls: "TRPM8 thermoreceptor agonist eye drop", risk: "Standard",
  linked: ["perfluorohexyloctane", "ciclosporin", "lifitegrast"],
  forms: ["Ophthalmic solution 0.003% single-dose vials [FDA]."],
  moa: "Activates corneal cold receptors (TRPM8), stimulating tear production [UNVERIFIED-KNOWLEDGE].",
  pk: ["Negligible systemic exposure [FDA]."],
  ind: { adult: ["Signs and symptoms of dry eye disease [FDA]."], paed: ["Not established [FDA]."] },
  adult: [["Dry eye disease", "1 drop in each eye twice daily (~12 h apart); one vial can treat both eyes [FDA]."], ["Other eye drops", "Separate by ≥ 5 min; remove contact lenses, reinsert after 15 min [FDA]."]],
  paed: { tiers: ["Not established [FDA]."], transition: "Adults.", calcNote: "Eye drops — no calculator." },
  adj: { preg: "Negligible systemic exposure [FDA]." },
  tox: { human: "Not described [NEP].", animal: LD, manage: "Not applicable [NEP]." },
  contra: ["None [FDA]."],
  ae: { common: ["Instillation-site pain (50%) [FDA]."], serious: [] },
  monitor: ["Symptom response [UNVERIFIED-KNOWLEDGE]."],
  local: notBT(),
  calc: [],
  sources: [FDA("TRYPTYR (acoltremon ophthalmic solution 0.003%) — Alcon", "2b7715a1-035c-4002-b582-5238efee5d58", "2025-12-18"), NEML_SRC],
  dose: { tagline: "Cold-receptor agonist dry-eye drop — 1 drop each eye twice daily; stinging common.",
    adult: [{ ind: "Dry eye disease", text: "1 drop each eye BD." }],
    child: [{ ind: "—", text: "Not established." }] }
});

/*NEXT*/
})();
