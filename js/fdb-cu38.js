/* Clinical Disease Guide — Drug monograph database, batch CU-38 (10 Dec 2026): tazarotene, tolmetin, meclofenamic acid, potassium iodide, trometamol.
   US FDA labels (DailyMed / openFDA).
   Same rules as js/fdb-a2.js. Uses FDB_M from js/fdb-a2.js (must load after it). */
(function () { // CU-38 scope
const NEML_SRC = ["BT-NEML", "National Essential Medicines List 2025 — Ministry of Health, Bhutan", ""];
const CU_DM = id => "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=" + id;
const notBT = (alt) => ({ neml: "Not on the Bhutan NEML 2025 [BT-NEML]." + (alt ? " " + alt : ""), strengths: "Not available through the Bhutan formulary.", stg: "Not in Bhutan STG 2024 [BT-STG]." });
const LD = "Animal LD50: Not established in primary source. [NEP]";
const ADULT = { min_age_months: 216, max_age_months: null, min_weight_kg: null, max_weight_kg: null };
const pop = (a, b, w1, w2) => ({ min_age_months: a, max_age_months: b, min_weight_kg: w1, max_weight_kg: w2 });

FDB_M("tazarotene", {
  inn: "Tazarotene", atc: "D05AX05", cls: "Topical retinoid", risk: "Standard",
  linked: ["adapalene", "tretinoin", "calcipotriol", "isotretinoin"],
  forms: ["Cream 0.05%, 0.1% (Tazorac) [FDA].", "Gel, foam and lotion forms exist [UNVERIFIED-KNOWLEDGE]."],
  moa: "Retinoic acid receptor agonist; normalises skin cell turnover [UNVERIFIED-KNOWLEDGE].",
  pk: ["Thin film (2 mg/cm²) once in the evening [FDA]."],
  ind: { adult: ["Plaque psoriasis (0.05%, 0.1%) [FDA].", "Acne vulgaris (0.1%) [FDA]."], paed: ["Acne from 12 years; psoriasis not established under 18 [FDA]."] },
  adult: [["Psoriasis", "Start 0.05%, raise to 0.1% if tolerated; thin film on plaques only, once in the evening; skin dry first [FDA]."], ["Acne", "0.1% thin layer once in the evening to affected areas [FDA]."], ["Before starting (females)", "Negative pregnancy test within 2 weeks; effective contraception [FDA]."]],
  paed: { tiers: ["≥ 12 y: acne as adults [FDA].", "Psoriasis < 18 y: not established [FDA].", "0.045% lotion for acne: over 9 years, thin layer once daily (Harriet Lane)"], transition: "As adults.", calcNote: "Topical — no calculator." },
  adj: { other: "Not on eczematous skin; avoid sun and sunlamps; daily sunscreen [FDA]. Not for eyes, mouth or vagina [FDA]." },
  tox: { human: "Excess topical use: redness, peeling, discomfort [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "Stop until skin recovers [FDA]." },
  contra: ["Pregnancy [FDA].", "Hypersensitivity [FDA]."],
  ae: { common: ["Itching, burning, redness, peeling, dryness [FDA]."], serious: ["Fetal harm [FDA]", "Photosensitivity, sunburn [FDA]"] },
  monitor: ["Pregnancy test before starting; skin irritation [FDA]."],
  local: notBT("Topical tretinoin/benzoyl peroxide per local formulary."),
  calc: [],
  sources: [["Harriet Lane", "The Harriet Lane Handbook, 23rd ed. (Johns Hopkins Hospital; Elsevier 2023) — Chapter 30 Formulary and Chapter 31 Drugs in Kidney Failure; children's doses checked Dec 2026", ""], ["FDA", "TAZORAC (tazarotene) cream 0.05%/0.1% — US prescribing information, label 2026-11-04", CU_DM("021744d1-a6d7-4ad6-99c2-7187c24e64c6")], NEML_SRC],
  dose: { tagline: "Topical retinoid for psoriasis and acne — thin film once nightly; contraindicated in pregnancy.",
    adult: [{ ind: "Psoriasis", text: "0.05% → 0.1% nightly on plaques." }, { ind: "Acne", text: "0.1% nightly." }],
    child: [{ ind: "≥ 12 y acne", text: "As adults." }, { ind: "0.045% lotion", text: "Over 9 years: once daily (Harriet Lane)." }] }
});

FDB_M("tolmetin", {
  inn: "Tolmetin", atc: "M01AB03", cls: "NSAID (pyrrole acetic acid)", risk: "Standard",
  linked: ["naproxen", "ibuprofen", "diclofenac"],
  forms: ["Tablets 200 mg [FDA].", "Capsules 400 mg in some markets [UNVERIFIED-KNOWLEDGE]."],
  moa: "Non-selective COX inhibitor [UNVERIFIED-KNOWLEDGE].",
  pk: ["Adjust after 1–2 weeks by response [FDA]."],
  ind: { adult: ["Rheumatoid arthritis and osteoarthritis — flares and long-term [FDA]."], paed: ["Juvenile rheumatoid arthritis from 2 years [FDA]."] },
  adult: [["RA / OA", "Start 400 mg three times daily (1,200 mg/day), including on rising and at bedtime; usual 600–1,800 mg/day divided TDS; > 1,800 mg/day not studied [FDA]."]],
  paed: { tiers: ["≥ 2 y JRA: start 20 mg/kg/day in 3–4 doses; usual 15–30 mg/kg/day; > 30 mg/kg/day not studied [FDA].", "< 2 y: not established [FDA]."], transition: "Adult dose when child dose exceeds it.", calcNote: "20 mg/kg/day ÷ 3." },
  adj: { renal: "Advanced renal disease: no trial data; avoid unless essential [FDA].", other: "Lowest dose, shortest time [FDA]." },
  tox: { human: "NSAID overdose — GI upset, drowsiness [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "Gastric emptying then activated charcoal [FDA]." },
  contra: ["Hypersensitivity [FDA].", "Asthma, urticaria or allergic reactions after aspirin/NSAIDs [FDA].", "CABG surgery setting [FDA]."],
  ae: { common: ["Dyspepsia, nausea, abdominal pain, headache, oedema [UNVERIFIED-KNOWLEDGE]."], serious: ["MI, stroke [FDA]", "GI bleeding, ulceration, perforation [FDA]", "Anaphylactoid reactions [FDA]"] },
  monitor: ["BP, renal function, blood count, GI symptoms [UNVERIFIED-KNOWLEDGE]."],
  local: notBT("Ibuprofen/diclofenac per NEML."),
  calc: [
    { drug: "tolmetin", indication_id: "adult", label: "RA/OA — 400 mg three times daily to start (max 1,800 mg/day)", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 400, unit: "mg", per: "dose" }, interval_h: 8, caps: { max_single: 600, max_daily: 1800, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "tablet", strength: 200, unit: "mg", whole: true }], rounding: "2 tablets",
      flags: ["Usual 600–1,800 mg/day", "Advanced renal disease: avoid", "Boxed CV and GI warning"], sources: ["FDA"] },
    { drug: "tolmetin", indication_id: "child", label: "JRA (≥ 2 y) — 20 mg/kg/day in 3 doses to start", route: "PO", population: pop(24, 215, null, null),
      basis: "mg_per_kg", dose: { value: 20, unit: "mg", per: "day" }, divided_doses: 3, interval_h: 8, caps: { max_single: 600, max_daily: 1800, unit: "mg" }, weight_basis: "actual",
      formulations: [{ form: "tablet", strength: 200, unit: "mg" }], rounding: "Nearest ½ tablet (100 mg)",
      flags: ["Usual 15–30 mg/kg/day", "Max 30 mg/kg/day (not studied above)", "May give in 4 doses"], sources: ["FDA"] }
  ],
  sources: [["FDA", "Tolmetin sodium tablets 200 mg — US prescribing information, label 2026-07-20", CU_DM("66fa5e73-477c-4bbc-b7d3-f4a69aad4460")], NEML_SRC],
  dose: { tagline: "Older NSAID for RA, OA and juvenile arthritis — 400 mg TDS (child 20 mg/kg/day); boxed CV/GI warning.",
    boxedTitle: "Cardiovascular thrombotic events and gastrointestinal risk",
    boxed: "Nonsteroidal anti-inflammatory drugs (NSAIDs) cause an increased risk of serious cardiovascular thrombotic events, including myocardial infarction and stroke, which can be fatal. This risk may occur early in treatment and may increase with duration of use. Tolmetin sodium tablets are contraindicated in the setting of coronary artery bypass graft (CABG) surgery. NSAIDs cause an increased risk of serious gastrointestinal adverse events including bleeding, ulceration, and perforation of the stomach or intestines, which can be fatal. These events can occur at any time during use and without warning symptoms. Elderly patients are at greater risk for serious gastrointestinal events [FDA].",
    adult: [{ ind: "RA / OA", text: "400 mg TDS; 600–1,800 mg/day.", calc: ["adult"] }],
    child: [{ ind: "JRA ≥ 2 y", text: "20 mg/kg/day ÷ 3–4; 15–30 mg/kg/day.", calc: ["child"] }] }
});

FDB_M("meclofenamic-acid", {
  inn: "Meclofenamic acid", atc: "M01AG04", cls: "NSAID (fenamate)", risk: "Standard",
  linked: ["mefenamic-acid", "naproxen", "ibuprofen", "tranexamic-acid"],
  forms: ["Capsules 50 mg, 100 mg (as sodium salt) [FDA]."],
  moa: "Non-selective COX inhibitor [UNVERIFIED-KNOWLEDGE].",
  pk: ["Optimum effect in arthritis may take 2–3 weeks [FDA]."],
  ind: { adult: ["Fever; mild–moderate pain; dysmenorrhoea; heavy menstrual bleeding [FDA].", "RA, OA, ankylosing spondylitis, acute painful shoulder, acute gout [FDA]."], paed: ["Juvenile arthritis (label lists it; dosing as directed) [FDA]."] },
  adult: [["Pain", "50 mg every 4–6 h; 100 mg if needed; max 400 mg/day [FDA]."], ["Dysmenorrhoea / heavy menstrual bleeding", "100 mg three times daily for up to 6 days from the start of flow [FDA]."], ["RA / OA", "200–400 mg/day in 3–4 equal doses; start low; max 400 mg/day [FDA]."]],
  paed: { tiers: ["Paediatric dose not given in the label extract [NEP]."], transition: "Adults.", calcNote: "Adult only." },
  adj: { renal: "Advanced renal disease: no trial data; avoid unless essential [FDA].", other: "Lowest dose, shortest time [FDA]." },
  tox: { human: "Agitation, irrational behaviour, seizures, then kidney failure (anuria for a week after 6–7 g) [FDA].", animal: LD, manage: "Gastric emptying, activated charcoal; anticonvulsants; dialysis less effective [FDA]." },
  contra: ["Hypersensitivity [FDA].", "Asthma, urticaria or allergic reactions after aspirin/NSAIDs [FDA].", "CABG surgery setting [FDA]."],
  ae: { common: ["Diarrhoea, nausea, abdominal pain, headache, rash [UNVERIFIED-KNOWLEDGE]."], serious: ["MI, stroke [FDA]", "GI bleeding, ulceration, perforation [FDA]", "Kidney injury [UNVERIFIED-KNOWLEDGE]"] },
  monitor: ["BP, renal function, blood count, bowel habit [UNVERIFIED-KNOWLEDGE]."],
  local: notBT("Mefenamic acid / ibuprofen per NEML."),
  calc: [
    { drug: "meclofenamic-acid", indication_id: "adult", label: "Pain — 50 mg every 4–6 h (max 400 mg/day)", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 50, value_max: 100, unit: "mg", per: "dose" }, interval_h: 6, caps: { max_single: 100, max_daily: 400, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "capsule", strength: 50, unit: "mg", whole: true }], rounding: "1–2 capsules",
      flags: ["100 mg only if needed", "Advanced renal disease: avoid", "Boxed CV and GI warning"], sources: ["FDA"] },
    { drug: "meclofenamic-acid", indication_id: "menses", label: "Dysmenorrhoea / heavy menstrual bleeding — 100 mg three times daily (≤ 6 days)", route: "PO", population: pop(144, null, null, null),
      basis: "fixed", dose: { value: 100, unit: "mg", per: "dose" }, interval_h: 8, caps: { max_single: 100, max_daily: 400, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "capsule", strength: 100, unit: "mg", whole: true }], rounding: "1 capsule", flags: ["Start at onset of flow", "Max 6 days"], sources: ["FDA"] }
  ],
  sources: [["FDA", "Meclofenamate sodium capsules 50/100 mg — US prescribing information, label 2026-04-15", CU_DM("96f19af4-de8f-4fd7-90d8-55fe6ebdd81d")], NEML_SRC],
  dose: { tagline: "Fenamate NSAID — pain 50–100 mg 4–6-hourly (max 400 mg/day); periods 100 mg TDS; boxed CV/GI warning.",
    boxedTitle: "Cardiovascular thrombotic events and gastrointestinal risk",
    boxed: "Nonsteroidal anti-inflammatory drugs (NSAIDs) cause an increased risk of serious cardiovascular thrombotic events, including myocardial infarction and stroke, which can be fatal; the risk may occur early and may increase with duration of use. Contraindicated in the setting of coronary artery bypass graft (CABG) surgery. NSAIDs cause an increased risk of serious gastrointestinal adverse events including bleeding, ulceration, and perforation of the stomach or intestines, which can be fatal; these can occur at any time without warning, and elderly patients are at greater risk [FDA].",
    adult: [{ ind: "Pain", text: "50 mg 4–6-hourly; max 400 mg/day.", calc: ["adult"] }, { ind: "Dysmenorrhoea", text: "100 mg TDS ≤ 6 days.", calc: ["menses"] }],
    child: [{ ind: "—", text: "No label dose." }] }
});

FDB_M("potassium-iodide", {
  inn: "Potassium iodide", atc: "V03AB21", cls: "Iodide — thyroid blocker (radiation emergency); expectorant", risk: "Standard",
  linked: ["propylthiouracil", "carbimazole", "methimazole"],
  forms: ["Tablets 130 mg (ThyroSafe) [FDA-KI].", "Saturated solution (SSKI) 1 g/mL [FDA-SSKI]."],
  moa: "Saturates the thyroid with stable iodine so radioactive iodine is not taken up [UNVERIFIED-KNOWLEDGE].",
  pk: ["One dose covers 24 h; more does not help [FDA-KI]."],
  ind: { adult: ["Thyroid blocking in a nuclear radiation emergency — only when public officials say [FDA-KI].", "Expectorant in chronic lung disease with thick mucus (SSKI) [FDA-SSKI].", "Pre-thyroidectomy and thyroid storm use is specialist practice [UNVERIFIED-KNOWLEDGE]."], paed: ["Radiation emergency: age/weight doses down to birth [FDA-KI]."] },
  adult: [["Radiation emergency", "130 mg once every 24 h as directed by officials [FDA-KI]."], ["Expectorant (SSKI)", "300–600 mg (0.3–0.6 mL) diluted in water, juice or milk, 3–4 times daily with food [FDA-SSKI]."]],
  paed: { tiers: ["12–18 y ≥ 68 kg (150 lb): 130 mg [FDA-KI].", "12–18 y < 68 kg and 3–12 y: 65 mg [FDA-KI].", "1 month–3 y: 32.5 mg [FDA-KI].", "Birth–1 month: 16.25 mg [FDA-KI]."], transition: "130 mg from 18 y or ≥ 68 kg.", calcNote: "Fixed age/weight bands; once daily." },
  adj: { other: "Pregnancy: fetal goitre and thyroid dysfunction with prolonged use [FDA-SSKI]. Nodular thyroid disease with heart disease: avoid [FDA-KI]." },
  tox: { human: "Angioedema, laryngeal oedema, skin haemorrhages; iodism with long or high-dose use [FDA-SSKI].", animal: LD, manage: "Stop; plenty of fluid and salt speeds iodide loss [FDA-SSKI]." },
  contra: ["Iodine allergy; dermatitis herpetiformis; hypocomplementaemic vasculitis; nodular thyroid disease with heart disease [FDA-KI].", "Known iodide sensitivity [FDA-SSKI]."],
  ae: { common: ["Stomach upset, metallic taste, rash [UNVERIFIED-KNOWLEDGE]."], serious: ["Allergic reactions [FDA-KI]", "Thyroid dysfunction, goitre [FDA-SSKI]", "Iodism [FDA-SSKI]"] },
  monitor: ["Neonates: thyroid function after a dose [UNVERIFIED-KNOWLEDGE]."],
  local: notBT("Lugol's iodine where stocked."),
  calc: [
    { drug: "potassium-iodide", indication_id: "adult", label: "Radiation emergency — 130 mg once daily", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 130, unit: "mg", per: "dose" }, interval_h: 24, caps: { max_single: 130, max_daily: 130, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "tablet", strength: 130, unit: "mg", whole: true }], rounding: "1 tablet", flags: ["Only when officials advise", "1 dose per 24 h"], sources: ["FDA-KI"] },
    { drug: "potassium-iodide", indication_id: "teen_big", label: "12–18 y ≥ 68 kg — 130 mg once daily", route: "PO", population: pop(144, 215, 68, null),
      basis: "fixed", dose: { value: 130, unit: "mg", per: "dose" }, interval_h: 24, caps: { max_single: 130, max_daily: 130, unit: "mg" }, weight_basis: "actual",
      formulations: [{ form: "tablet", strength: 130, unit: "mg", whole: true }], rounding: "1 tablet", flags: ["Only when officials advise"], sources: ["FDA-KI"] },
    { drug: "potassium-iodide", indication_id: "child", label: "3–18 y (< 68 kg if 12–18 y) — 65 mg once daily", route: "PO", population: pop(36, 215, null, 67.999),
      basis: "fixed", dose: { value: 65, unit: "mg", per: "dose" }, interval_h: 24, caps: { max_single: 65, max_daily: 65, unit: "mg" }, weight_basis: "actual",
      formulations: [{ form: "tablet", strength: 130, unit: "mg" }], rounding: "½ tablet", flags: ["Only when officials advise"], sources: ["FDA-KI"] },
    { drug: "potassium-iodide", indication_id: "infant", label: "1 month–3 y — 32.5 mg once daily", route: "PO", population: pop(1, 35.999, null, null),
      basis: "fixed", dose: { value: 32.5, unit: "mg", per: "dose" }, interval_h: 24, caps: { max_single: 32.5, max_daily: 32.5, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "liquid mixture", strength: 3.25, unit: "mg/mL" }], rounding: "2 teaspoons (10 mL) of the home mixture", flags: ["Crushed tablet mixed per label", "Only when officials advise"], sources: ["FDA-KI"] },
    { drug: "potassium-iodide", indication_id: "neonate", label: "Birth–1 month — 16.25 mg once", route: "PO", population: pop(0, 0.999, null, null),
      basis: "fixed", dose: { value: 16.25, unit: "mg", per: "dose" }, interval_h: 24, caps: { max_single: 16.25, max_daily: 16.25, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "liquid mixture", strength: 3.25, unit: "mg/mL" }], rounding: "1 teaspoon (5 mL) of the home mixture", flags: ["Check thyroid function afterwards", "Only when officials advise"], sources: ["FDA-KI"] }
  ],
  sources: [["FDA-KI", "ThyroSafe (potassium iodide) 130 mg tablets — US OTC label, 2026-08-19", CU_DM("30387dc3-da14-1964-e063-6394a90afa4e")], ["FDA-SSKI", "Potassium iodide oral solution USP (saturated, 1 g/mL) — US label, 2026-08-25", CU_DM("0bdf305f-ed4a-49d1-8901-edaed8d67850")], NEML_SRC],
  dose: { tagline: "Thyroid blocker for nuclear emergencies — 130 mg once daily (children 16.25–65 mg by age); SSKI as expectorant.",
    adult: [{ ind: "Radiation emergency", text: "130 mg daily.", calc: ["adult"] }, { ind: "Expectorant (SSKI)", text: "300–600 mg TDS–QDS diluted." }],
    child: [{ ind: "12–18 y ≥ 68 kg", text: "130 mg.", calc: ["teen_big"] }, { ind: "3–18 y", text: "65 mg.", calc: ["child"] }, { ind: "1 mo–3 y", text: "32.5 mg.", calc: ["infant"] }, { ind: "< 1 mo", text: "16.25 mg.", calc: ["neonate"] }] }
});

FDB_M("trometamol", {
  inn: "Trometamol (tromethamine, THAM)", atc: "B05BB03", cls: "Amine buffer (IV alkalinising agent)", risk: "Standard",
  linked: ["sodium-bicarbonate"],
  forms: ["Injection 0.3 M, 500 mL (150 mEq; 36 mg/mL) [FDA]."],
  moa: "Accepts hydrogen ions without raising CO₂ [UNVERIFIED-KNOWLEDGE].",
  pk: ["Renally excreted — retained in renal impairment [FDA]."],
  ind: { adult: ["Prevention and correction of metabolic acidosis: cardiac bypass surgery, priming ACD blood, cardiac arrest [FDA]."], paed: ["Used in neonates with restrictions [FDA]."] },
  adult: [["Dose estimate", "mL of 0.3 M = body weight (kg) × base deficit (mEq/L) × 1.1; e.g. 70 kg, deficit 5 → 385 mL [FDA]."], ["Bypass surgery", "~9 mL/kg (324 mg/kg) used; 500 mL adequate for most adults; up to 1,000 mL in severe cases [FDA]."], ["Rate limit", "≤ 500 mg/kg over not less than 1 h [FDA]."], ["Target", "Blood pH 7.35–7.45 only; slow infusion through a large vein [FDA]."]],
  paed: { tiers: ["Same weight × base-deficit formula [FDA].", "Neonates: contraindicated in chronic respiratory acidosis and salicylate poisoning [FDA]."], transition: "Same formula.", calcNote: "Needs base deficit — use the formula; no auto-calculator." },
  adj: { renal: "Contraindicated in uraemia and anuria; extreme care in renal disease — hyperkalaemia, retention [FDA].", other: "Can depress breathing — ventilate if needed [FDA]." },
  tox: { human: "Alkalosis, prolonged hypoglycaemia, fluid/solute overload [FDA].", animal: "IV LD50: mice 3,500 mg/kg; rats 2,300 mg/kg [FDA].", manage: "Stop the infusion; check glucose, pH, potassium [FDA]." },
  contra: ["Uraemia, anuria [FDA].", "Neonates: chronic respiratory acidosis, salicylate intoxication [FDA]."],
  ae: { common: ["Infusion-site irritation, venospasm [FDA]."], serious: ["Respiratory depression [FDA]", "Hypoglycaemia [FDA]", "Extravasation necrosis [FDA]", "Hyperkalaemia [FDA]"] },
  monitor: ["pH, PCO₂, PO₂, glucose, electrolytes, urine output before and during [FDA]."],
  local: notBT("Sodium bicarbonate per NEML."),
  calc: [],
  sources: [["FDA", "THAM solution (tromethamine injection) 0.3 M — US prescribing information, label 2026-05-27", CU_DM("4af52118-c12b-4ad5-30bb-959848357e8a")], NEML_SRC],
  dose: { tagline: "IV buffer for metabolic acidosis — mL of 0.3 M = kg × base deficit × 1.1, slowly, to pH 7.35–7.45.",
    adult: [{ ind: "Metabolic acidosis", text: "kg × base deficit × 1.1 mL; ≤ 500 mg/kg per hour." }],
    child: [{ ind: "All ages", text: "Same formula; neonatal limits." }] }
});

})();
/* Brands (PharmEasy India, MedEx Bangladesh), 2026-12-09 */
(function(){ const B = {"tazarotene":{"IN":[["Tazret","Glenmark Pharmaceuticals","Tazret Forte 0.1% Tube Of 20Gm Cream"],["Tazret Forte","Glenmark Pharmaceuticals","Tazret Forte 0.1% Tube Of 15Gm Cream"]],"BD":[["Soritene","Beximco Pharmaceuticals PLC","0.1%"],["Tazoskin","Incepta Pharmaceuticals Ltd","0.1%"]],"src":["https://pharmeasy.in/online-medicine-order/tazret-forte-0-1-tube-of-20gm-cream-191639","https://pharmeasy.in/online-medicine-order/tazret-forte-0-1-tube-of-15gm-cream-11649","https://medex.com.bd/brands/12737/soritene-01-cream","https://medex.com.bd/brands/12738/tazoskin-01-cream"]}};
  Object.entries(B).forEach(([id,b]) => { if (window.FDB && window.FDB[id] && !((window.FDB[id].brands||{}).IN||[]).length) window.FDB[id].brands = b; }); })();
