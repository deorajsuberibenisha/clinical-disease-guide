/* Clinical Disease Guide — Drug monograph database, batch FX-119 (13 Dec 2026): prabotulinumtoxinA (JEUVEAU), daxibotulinumtoxinA
   (DAXXIFY), ferric carboxymaltose (INJECTAFER), sodium ferric gluconate complex (FERRLECIT), iron dextran (INFeD).
   Sources: current FDA package inserts (DailyMed set IDs); research copies in _work/research/labels/. None is on the Bhutan NEML 2025;
   iron sucrose (saccharated iron oxide) is the NEML parenteral iron. Uses FDB_M (load after js/fdb-a2.js). */
(function () { // FX-119 scope
const NEML_SRC = ["BT-NEML", "National Essential Medicines List 2025 — Ministry of Health, Bhutan", ""];
const notBT = (alt) => ({ neml: "Not on the Bhutan NEML 2025 [BT-NEML]." + (alt ? " " + alt : ""), strengths: "Not available through the Bhutan formulary.", stg: "Not in Bhutan STG 2024 [BT-STG]." });
const DM = id => "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=" + id;
const FDA = (t, setid, eff) => ["FDA", t + " — label effective " + eff + " (DailyMed)", DM(setid)];
const POP = (minkg, maxkg) => ({ min_age_months: null, max_age_months: null, min_weight_kg: minkg, max_weight_kg: maxkg });
const IVFE = "Iron sucrose (saccharated iron oxide) is the NEML parenteral iron [BT-NEML].";
const BTXBOX = "Botulinum toxin effects may spread from the injection site — weakness, diplopia, ptosis, dysphagia, breathing difficulty — hours to weeks later; swallowing and breathing problems can be fatal (translated from label).";
const BTXTOX = { human: "Overdose may cause systemic weakness, dysphagia and respiratory compromise [UNVERIFIED-KNOWLEDGE].", animal: "Animal LD50: Not established in primary source. [NEP]", manage: "Observe; ventilatory support as needed [UNVERIFIED-KNOWLEDGE]." };
const FETOX = { human: "Iron overload / haemosiderosis with excess dosing [FDA].", animal: "Animal LD50: Not established in primary source. [NEP]", manage: "Stop iron; supportive care [UNVERIFIED-KNOWLEDGE]." };
const HSR = "Observe for hypersensitivity for at least 30 minutes after each dose, with resuscitation available [FDA].";

FDB_M("prabotulinumtoxina", {
  inn: "PrabotulinumtoxinA-xvfs (JEUVEAU)", atc: "M03AX01", cls: "Acetylcholine-release inhibitor (botulinum toxin type A, aesthetic)", risk: "High",
  linked: ["abobotulinumtoxina", "onabotulinumtoxina", "daxibotulinumtoxina"],
  forms: ["Vacuum-dried powder 100-unit vial [FDA]."],
  moa: "Blocks acetylcholine release at the neuromuscular junction, relaxing the injected muscle [FDA].",
  pk: ["Units not interchangeable with other botulinum toxins [FDA]."],
  ind: { adult: ["Temporary improvement of moderate-to-severe glabellar lines in adults [FDA]."], paed: ["Not established [FDA]."] },
  adult: [["Glabellar lines", "4 units (0.1 mL) IM into each of 5 sites — total 20 units; not more often than every 3 months [FDA]."]],
  paed: { tiers: ["Not established [FDA]."], transition: "Adults only.", calcNote: "Fixed aesthetic dose — no calculator." },
  adj: { other: "Count cumulative botulinum toxin from all products. Not approved for spasticity or any other use [FDA]." },
  tox: BTXTOX,
  contra: ["Hypersensitivity to any botulinum toxin or component [FDA].", "Infection at the injection site [FDA]."],
  ae: { common: ["Headache (12%), URTI (3%), eyelid ptosis (2%) [FDA]."], serious: ["Distant spread of toxin effect [FDA]"] },
  monitor: ["Ptosis, swallowing, breathing [FDA]."],
  local: notBT(),
  calc: [],
  sources: [FDA("JEUVEAU (prabotulinumtoxinA-xvfs) — Evolus", "17a914c1-e54b-4b50-965d-b0fd9111bba4", "2023-04-28"), NEML_SRC],
  dose: { tagline: "Aesthetic botulinum toxin A — 20 units (4 U × 5 sites) for frown lines, no more than every 3 months.",
    boxedTitle: "Distant spread of toxin effect", boxed: BTXBOX,
    adult: [{ ind: "Glabellar lines", text: "4 U IM × 5 sites (20 U)." }],
    child: [{ ind: "Children", text: "Not established." }] }
});

FDB_M("daxibotulinumtoxina", {
  inn: "DaxibotulinumtoxinA-lanm (DAXXIFY)", atc: "M03AX01", cls: "Acetylcholine-release inhibitor (botulinum toxin type A, peptide-stabilised)", risk: "High",
  linked: ["abobotulinumtoxina", "onabotulinumtoxina", "prabotulinumtoxina"],
  forms: ["Lyophilised powder 50-unit and 100-unit vials [FDA]."],
  moa: "Blocks acetylcholine release at the neuromuscular junction [FDA].",
  pk: ["Units not interchangeable with other botulinum toxins [FDA].", "No more often than every 3 months for any indication [FDA]."],
  ind: { adult: ["Glabellar lines [FDA].", "Cervical dystonia [FDA]."], paed: ["Under 18 years: not established [FDA]."] },
  adult: [["Glabellar lines", "8 units (0.1 mL) IM into each of 5 sites — total 40 units [FDA]."], ["Cervical dystonia", "125–250 units IM divided among affected muscles [FDA]."]],
  paed: { tiers: ["Not established [FDA]."], transition: "Adults only.", calcNote: "Muscle-based specialist dosing — no calculator." },
  adj: { other: "Count cumulative botulinum toxin from all products [FDA]." },
  tox: BTXTOX,
  contra: ["Hypersensitivity to any botulinum toxin or component [FDA].", "Infection at the injection site [FDA]."],
  ae: { common: ["Glabellar: headache (6%), ptosis (2%), facial paresis (1%) [FDA].", "Cervical dystonia: headache (9%), injection-site pain (8%), erythema, muscle weakness (5%) [FDA]."], serious: ["Distant spread of toxin effect [FDA]", "Dysphagia [FDA]"] },
  monitor: ["Swallowing and breathing after cervical injections [FDA]."],
  local: notBT(),
  calc: [],
  sources: [FDA("DAXXIFY (daxibotulinumtoxinA-lanm) — Revance", "3aaa6e14-a3f7-4fb2-b9f9-d3a9c3ae1f74", "2026-11-04"), NEML_SRC],
  dose: { tagline: "Longer-acting botulinum toxin A — frown lines 40 U (8 U × 5); cervical dystonia 125–250 U; ≥ 3 months apart.",
    boxedTitle: "Distant spread of toxin effect", boxed: BTXBOX,
    adult: [{ ind: "Glabellar lines", text: "8 U IM × 5 sites (40 U)." }, { ind: "Cervical dystonia", text: "125–250 U IM divided." }],
    child: [{ ind: "Children", text: "Not established." }] }
});

FDB_M("ferric-carboxymaltose", {
  inn: "Ferric carboxymaltose (INJECTAFER)", atc: "B03AC", cls: "Parenteral iron (iron–carbohydrate complex)", risk: "High",
  linked: ["saccharated-iron-oxide", "ferrous-sulfate", "iron-dextran", "ferric-derisomaltose"],
  forms: ["50 mg iron/mL: 100 mg/2 mL, 500 mg/10 mL, 750 mg/15 mL, 1,000 mg/20 mL vials [FDA]."],
  moa: "Iron–carboxymaltose complex releases iron to transferrin and ferritin stores; allows large single doses [UNVERIFIED-KNOWLEDGE].",
  pk: ["Undiluted slow IV push, or infusion diluted to no less than 2 mg iron/mL in ≤ 250 mL NaCl 0.9% over at least 15 minutes [FDA]."],
  ind: { adult: ["Iron deficiency anaemia with intolerance or poor response to oral iron [FDA].", "IDA in non-dialysis CKD [FDA].", "Iron deficiency in heart failure NYHA II–III to improve exercise capacity [FDA]."], paed: ["IDA from 1 year with intolerance or poor response to oral iron [FDA]."] },
  adult: [["IDA, ≥ 50 kg", "750 mg IV ×2, at least 7 days apart (1,500 mg per course); or 15 mg/kg (max 1,000 mg) once per course [FDA]."], ["IDA, < 50 kg", "15 mg/kg IV ×2, at least 7 days apart [FDA]."], ["Heart failure, < 70 kg", "Day 1: 1,000 mg if Hb < 14, 500 mg if Hb 14–15; week 6: 500 mg if Hb < 10 [FDA]."], ["Heart failure, ≥ 70 kg", "Day 1: 1,000 mg if Hb < 14, 500 mg if 14–15; week 6: 1,000 mg if Hb < 10, 500 mg if 10–14 [FDA]."], ["HF maintenance", "500 mg at 12, 24, 36 weeks if ferritin < 100, or 100–300 with TSAT < 20% [FDA]."]],
  paed: { tiers: ["1 year and older, < 50 kg: 15 mg/kg IV ×2, ≥ 7 days apart [FDA]."], transition: "≥ 50 kg: 750 mg ×2.", calcNote: "15 mg/kg per dose for < 50 kg." },
  adj: { other: "Correct low phosphate first. Check phosphate before a repeat course in at-risk patients or any repeat within 3 months [FDA]. " + HSR },
  tox: FETOX,
  contra: ["Hypersensitivity to Injectafer or any component [FDA]."],
  ae: { common: ["Adults: nausea, hypertension, flushing, injection-site reactions, erythema, hypophosphataemia, dizziness (> 2%) [FDA].", "Children: hypophosphataemia, injection-site reactions, rash, headache, vomiting [FDA]."], serious: ["Severe prolonged hypophosphataemia with osteomalacia and fractures [FDA]", "Anaphylaxis [FDA]", "Transient hypertension with flushing [FDA]"] },
  monitor: ["Serum phosphate (repeat courses) [FDA].", "Hb, ferritin, TSAT after 4 weeks [UNVERIFIED-KNOWLEDGE].", "BP during and after infusion [FDA]."],
  local: notBT(IVFE),
  calc: [{ drug: "ferric-carboxymaltose", indication_id: "ida50", label: "IDA under 50 kg — 15 mg/kg, two doses ≥ 7 days apart", route: "IV", population: { min_age_months: 12, max_age_months: null, min_weight_kg: null, max_weight_kg: 50 }, basis: "mg_per_kg", dose: { value: 15, unit: "mg", per: "dose" }, interval_h: null, divided_doses: 1, caps: { max_single: 750, unit: "mg" }, weight_basis: "actual", formulations: [{ form: "inj", strength: 50, unit: "mg/mL" }], rounding: "Nearest 0.1 mL", renal: [], flags: ["Two doses per course", "Check phosphate before repeat course"], sources: ["FDA"] }],
  sources: [["Harriet Lane", "The Harriet Lane Handbook, 23rd ed. (Johns Hopkins Hospital; Elsevier 2023) — Chapter 30 Formulary and Chapter 31 Drugs in Kidney Failure; children's doses checked Dec 2026", ""], FDA("INJECTAFER (ferric carboxymaltose injection) — American Regent", "517b4a19-45b3-4286-9f6a-ced4e10447de", "2026-08-19"), NEML_SRC],
  dose: { tagline: "High-dose IV iron — 750 mg ×2 (≥ 7 days apart) if ≥ 50 kg; 15 mg/kg ×2 if under 50 kg; watch phosphate.",
    boxedTitle: "Symptomatic hypophosphataemia", boxed: "Can cause severe, prolonged hypophosphataemia with hospitalisation, osteomalacia and fractures, even with normal baseline phosphate. Check phosphate before a repeat course in at-risk patients and in anyone re-treated within 3 months (translated from label).",
    adult: [{ ind: "IDA ≥ 50 kg", text: "750 mg IV ×2, ≥ 7 days apart." }, { ind: "Heart failure", text: "1,000 or 500 mg on day 1 by Hb; week-6 dose by Hb and weight." }],
    child: [{ ind: "IDA, 1 year+, < 50 kg", text: "15 mg/kg IV ×2, ≥ 7 days apart.", calc: ["ida50"] }] }
});

FDB_M("sodium-ferric-gluconate-complex", {
  inn: "Sodium ferric gluconate complex in sucrose (FERRLECIT)", atc: "B03AC", cls: "Parenteral iron (iron–carbohydrate complex)", risk: "High",
  linked: ["saccharated-iron-oxide", "epoetin-alfa", "ferric-carboxymaltose"],
  forms: ["62.5 mg elemental iron in 5 mL (12.5 mg/mL) single-dose vial [FDA]."],
  moa: "Replaces iron for haemoglobin synthesis in haemodialysis patients on epoetin [FDA].",
  pk: ["Do not mix with other drugs or add to parenteral nutrition [FDA]."],
  ind: { adult: ["IDA in haemodialysis CKD patients receiving epoetin [FDA]."], paed: ["Same, from 6 years [FDA]."] },
  adult: [["Haemodialysis", "125 mg (10 mL) per dialysis session — in 100 mL NaCl 0.9% over 1 hour, or undiluted slow IV at up to 12.5 mg/min [FDA]."], ["Course", "Typically 1,000 mg over 8 sessions [FDA]."]],
  paed: { tiers: ["6 years and older on haemodialysis: 1.5 mg/kg (0.12 mL/kg) in 25 mL NaCl 0.9% over 1 hour per session; max 125 mg [FDA]."], transition: "Adult dose 125 mg.", calcNote: "1.5 mg/kg, max 125 mg per dose." },
  adj: { other: HSR + " Doses above 125 mg may cause more adverse reactions [FDA]." },
  tox: FETOX,
  contra: ["Hypersensitivity to sodium ferric gluconate or any component [FDA]."],
  ae: { common: ["Nausea, vomiting/diarrhoea, injection-site reaction, hypotension, cramps, hypertension, dizziness, dyspnoea, chest pain (≥ 10%) [FDA]."], serious: ["Hypotension [FDA]", "Anaphylaxis [FDA]", "Iron overload [FDA]"] },
  monitor: ["BP during and after each dose [FDA].", "Hb, ferritin, TSAT regularly [FDA]."],
  local: notBT(IVFE),
  calc: [{ drug: "sodium-ferric-gluconate-complex", indication_id: "hd", label: "Haemodialysis IDA — 1.5 mg/kg per session (max 125 mg)", route: "IV", population: { min_age_months: 72, max_age_months: null, min_weight_kg: null, max_weight_kg: null }, basis: "mg_per_kg", dose: { value: 1.5, unit: "mg", per: "dose" }, interval_h: null, divided_doses: 1, caps: { max_single: 125, unit: "mg" }, weight_basis: "actual", formulations: [{ form: "inj", strength: 12.5, unit: "mg/mL" }], rounding: "Nearest 0.1 mL", renal: [], flags: ["Per dialysis session", "Over 1 hour"], sources: ["FDA"] }],
  sources: [FDA("FERRLECIT (sodium ferric gluconate complex in sucrose injection) — Sanofi", "1fe028ff-42ac-4329-b1a5-a9dadfcb79f6", "2025-10-07"), NEML_SRC],
  dose: { tagline: "Dialysis IV iron — 125 mg per session (adults); 1.5 mg/kg (max 125 mg) for children 6+.",
    adult: [{ ind: "Haemodialysis IDA", text: "125 mg IV per session (over 1 h); usually 8 sessions." }],
    child: [{ ind: "Haemodialysis IDA, 6 years+", text: "1.5 mg/kg per session, max 125 mg.", calc: ["hd"] }] }
});

FDB_M("iron-dextran", {
  inn: "Iron dextran, low molecular weight (INFeD)", atc: "B03AC", cls: "Parenteral iron (iron–dextran complex)", risk: "High",
  linked: ["saccharated-iron-oxide", "ferric-carboxymaltose", "ferrous-sulfate"],
  forms: ["50 mg elemental iron/mL, 2 mL vial [FDA]."],
  moa: "Iron–dextran complex is taken up by the reticuloendothelial system and released to transferrin [UNVERIFIED-KNOWLEDGE].",
  pk: ["Stop oral and other iron before starting [FDA]."],
  ind: { adult: ["Documented iron deficiency with intolerance or poor response to oral iron [FDA]."], paed: ["From 4 months [FDA]."] },
  adult: [["Test dose", "0.5 mL IV over at least 30 seconds (or IM); wait at least 1 hour before the first full dose [FDA]."], ["Total dose (> 15 kg)", "mL = 0.0442 × (desired Hb − observed Hb) × LBW + 0.26 × LBW [FDA]."], ["Daily", "No more than 2 mL (100 mg) a day, undiluted IV at ≤ 50 mg/min, until the total is given [FDA]."]],
  paed: { tiers: ["Over 15 kg: formula using lean body weight [FDA].", "5–15 kg: mL = 0.0442 × (desired Hb − observed Hb) × W + 0.26 × W; target Hb 12 g/dL [FDA].", "IM daily maximum: 0.5 mL under 5 kg, 1 mL under 10 kg, otherwise 2 mL — deep IM upper outer buttock only [FDA].", "Under 4 months: not recommended [FDA].", "Test dose (IV over 5 minutes or IM): under 10 kg 10 mg; 10–20 kg 15 mg; 20 kg and over 25 mg; treatment can start 1 h later (Harriet Lane)"], transition: "Formula-based.", calcNote: "Total-dose formula (Hb deficit × weight) — use the formula in the text." },
  adj: { hepatic: "Monitor for iron toxicity in serious liver impairment [FDA].", other: HSR },
  tox: FETOX,
  contra: ["Previous hypersensitivity to iron dextran [FDA]."],
  ae: { common: ["Delayed reactions 1–2 days after dosing: arthralgia, backache, chills, fever, headache, malaise, myalgia, nausea, vomiting — settle in 3–4 days [FDA]."], serious: ["Fatal anaphylactic-type reactions [FDA]", "Iron overload [FDA]"] },
  monitor: ["Hb, Hct, serum iron, TIBC, TSAT [FDA]."],
  local: notBT(IVFE),
  calc: [],
  sources: [["Harriet Lane", "The Harriet Lane Handbook, 23rd ed. (Johns Hopkins Hospital; Elsevier 2023) — Chapter 30 Formulary and Chapter 31 Drugs in Kidney Failure; children's doses checked Dec 2026", ""], FDA("INFeD (iron dextran injection USP) — Allergan/AbbVie", "99bf34be-cb8a-46d1-9637-5544dc2da287", "2026-04-15"), NEML_SRC],
  dose: { tagline: "Iron dextran — test dose 0.5 mL, then total-dose formula given as ≤ 2 mL (100 mg) a day.",
    boxedTitle: "Anaphylactic-type reactions", boxed: "Fatal anaphylactic-type reactions have followed iron dextran. Have resuscitation ready, give a test dose before the first therapeutic dose, and observe during every dose (translated from label).",
    adult: [{ ind: "Iron deficiency", text: "Test 0.5 mL; then ≤ 2 mL/day to the formula total." }],
    child: [{ ind: "4 months+", text: "Test dose, then formula total at ≤ 2 mL/day." }, { ind: "Test dose by weight", text: "Under 10 kg 10 mg; 10–20 kg 15 mg; 20 kg+ 25 mg, then wait 1 h (Harriet Lane)." }] }
});
})();
