/* Clinical Disease Guide — Drug monograph database, batch CU-33 (9 Dec 2026): nalidixic acid, bendroflumethiazide, biperiden, benzocaine, potassium citrate.
   Common drugs, priority list. Sources: FDA labels (DailyMed set IDs).
   Same rules as js/fdb-a2.js. Uses FDB_M from js/fdb-a2.js (must load after it). */
(function () { // CU-33 scope
const NEML_SRC = ["BT-NEML", "National Essential Medicines List 2025 — Ministry of Health, Bhutan", ""];
const CU_DM = id => "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=" + id;
const notBT = (alt) => ({ neml: "Not on the Bhutan NEML 2025 [BT-NEML]." + (alt ? " " + alt : ""), strengths: "Not available through the Bhutan formulary.", stg: "Not in Bhutan STG 2024 [BT-STG]." });
const LD = "Animal LD50: Not established in primary source. [NEP]";
const ADULT = { min_age_months: 216, max_age_months: null, min_weight_kg: null, max_weight_kg: null };
const pop = (a, b, w1, w2) => ({ min_age_months: a, max_age_months: b, min_weight_kg: w1, max_weight_kg: w2 });

FDB_M("nalidixic-acid", {
  inn: "Nalidixic acid", atc: "J01MB02", cls: "First-generation quinolone antibacterial", risk: "Standard",
  linked: ["ciprofloxacin", "norfloxacin"],
  forms: ["Tablets (caplets) 500 mg (NegGram) [FDA].", "250 mg caplets mentioned for children [FDA]."],
  moa: "Inhibits bacterial DNA gyrase [UNVERIFIED-KNOWLEDGE].",
  pk: ["Rapidly excreted — toxic reactions last 2–3 h [FDA].", "Separate by 2 h from antacids, iron, zinc, sucralfate [FDA]."],
  ind: { adult: ["Urinary tract infection by susceptible gram-negative organisms (E. coli, Enterobacter, Klebsiella, Proteus) [FDA]."], paed: ["From 3 months [FDA]."] },
  adult: [["UTI, initial", "1 g four times daily (4 g/day) for 1–2 weeks [FDA]."], ["Prolonged therapy", "May reduce to 2 g/day after the initial period [FDA]."], ["Kidney", "CrCl ≤ 20 mL/min: halve the dose [FDA]."]],
  paed: { tiers: ["3 months to 12 y: 55 mg/kg/day in 4 doses initially; 33 mg/kg/day for prolonged therapy [FDA].", "Under 3 months: contraindicated [FDA]."], transition: "Adult dose above 12 y.", calcNote: "55 mg/kg/day ÷ 4." },
  adj: { renal: "CrCl ≤ 20 mL/min: halve the dose [FDA].", other: "Avoid sun exposure (photosensitivity) [UNVERIFIED-KNOWLEDGE]. Caution in G6PD deficiency [UNVERIFIED-KNOWLEDGE]." },
  tox: { human: "Toxic psychosis, convulsions, raised intracranial pressure, metabolic acidosis, vomiting, lethargy [FDA].", animal: LD, manage: "Fluids to speed excretion; supportive; reactions are short-lived [FDA]." },
  contra: ["Hypersensitivity to nalidixic acid or related compounds [FDA].", "Infants under 3 months [FDA].", "Porphyria; history of convulsions [FDA].", "With melphalan or related alkylating agents [FDA]."],
  ae: { common: ["Drowsiness, headache, dizziness; visual disturbances (bright lights, colour change) [FDA]."], serious: ["Convulsions, raised intracranial pressure, toxic psychosis [FDA]", "Tendinopathy, peripheral neuropathy (quinolone class) [UNVERIFIED-KNOWLEDGE]"] },
  monitor: ["Blood counts and liver/kidney tests if > 2 weeks [UNVERIFIED-KNOWLEDGE]."],
  local: notBT("Use NEML UTI antibiotics (nitrofurantoin, ciprofloxacin)."),
  calc: [
    { drug: "nalidixic-acid", indication_id: "adult", label: "UTI — 1 g four times daily", route: "PO", population: pop(144, null, null, null),
      basis: "fixed", dose: { value: 1000, unit: "mg", per: "dose" }, interval_h: 6, caps: { max_single: 1000, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "tablet", strength: 500, unit: "mg", whole: true }], rounding: "2 × 500 mg",
      renal: [{ crcl_min: 0, crcl_max: 20, action: "reduce_dose", set_value: 500, note: "CrCl ≤ 20 mL/min: halve the dose" }],
      flags: ["1–2 weeks; later 2 g/day", "2 h apart from antacids/iron"], sources: ["FDA"] },
    { drug: "nalidixic-acid", indication_id: "child", label: "Child 3 months–12 y — 55 mg/kg/day in 4 doses", route: "PO", population: pop(3, 143, null, null),
      basis: "mg_per_kg", dose: { value: 55, unit: "mg", per: "day" }, divided_doses: 4, interval_h: 6, caps: { max_daily: 4000, unit: "mg" }, weight_basis: "actual",
      formulations: [{ form: "tablet", strength: 250, unit: "mg" }], rounding: "Nearest 125 mg",
      flags: ["CrCl ≤ 20: halve the dose", "Prolonged: 33 mg/kg/day", "Not under 3 months"], sources: ["FDA"] }
  ],
  sources: [["FDA", "NEGGRAM (nalidixic acid) caplets — Sanofi, label 2013-05-06", CU_DM("d61be7a2-0f54-44c2-9ed0-2316f4cb6128")], NEML_SRC],
  dose: { tagline: "Old urinary quinolone — 1 g four times daily (child 55 mg/kg/day); halve if CrCl ≤ 20.",
    adult: [{ ind: "UTI", text: "1 g QDS for 1–2 weeks.", calc: ["adult"] }],
    child: [{ ind: "3 months–12 y", text: "55 mg/kg/day in 4 doses.", calc: ["child"] }] }
});

FDB_M("bendroflumethiazide", {
  inn: "Bendroflumethiazide", atc: "C03AA01", cls: "Thiazide diuretic", risk: "Standard",
  linked: ["hydrochlorothiazide", "indapamide", "chlortalidone"],
  forms: ["Tablets 5 mg, 10 mg (Naturetin, US) [FDA].", "2.5 mg tablets are the usual UK strength [UNVERIFIED-KNOWLEDGE]."],
  moa: "Blocks Na-Cl reabsorption in the distal convoluted tubule [UNVERIFIED-KNOWLEDGE].",
  pk: ["Take in the morning [FDA]."],
  ind: { adult: ["Oedema (heart failure, cirrhosis, steroid/oestrogen therapy, kidney disease) [FDA].", "Hypertension [FDA]."], paed: ["Not established [FDA]."] },
  adult: [["Oedema", "Usually 5 mg once daily in the morning; up to 20 mg/day to start; maintenance 2.5–5 mg daily or intermittently [FDA]."], ["Hypertension", "Start 5–20 mg daily; maintenance 2.5–15 mg daily [FDA].", ], ["UK practice", "2.5 mg once daily for hypertension [UNVERIFIED-KNOWLEDGE]."]],
  paed: { tiers: ["Not established [FDA]."], transition: "Adults.", calcNote: "Fixed." },
  adj: { renal: "Caution in severe kidney disease — azotaemia and accumulation [FDA].", hepatic: "Caution — electrolyte shifts may precipitate hepatic coma [FDA].", other: "Watch potassium, sodium, glucose and uric acid [UNVERIFIED-KNOWLEDGE]." },
  tox: { human: "Raised BUN, GI irritation, lethargy to coma; electrolyte changes especially with kidney impairment [FDA].", animal: LD, manage: "Supportive; correct fluids and electrolytes [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Anuria [FDA].", "Hypersensitivity to it or other sulfonamide-derived drugs [FDA]."],
  ae: { common: ["Nausea, vomiting, cramps, anorexia, dizziness [FDA]."], serious: ["Hypokalaemia, hyponatraemia [UNVERIFIED-KNOWLEDGE]", "Cholestatic jaundice, pancreatitis [FDA]", "Gout, hyperglycaemia [UNVERIFIED-KNOWLEDGE]"] },
  monitor: ["Electrolytes, creatinine, glucose, uric acid [UNVERIFIED-KNOWLEDGE]."],
  local: notBT("Hydrochlorothiazide is the NEML thiazide."),
  calc: [
    { drug: "bendroflumethiazide", indication_id: "adult", label: "Hypertension / oedema — 2.5–5 mg once daily (morning)", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 2.5, value_max: 5, unit: "mg", per: "dose" }, interval_h: 24, caps: { max_single: 20, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "tablet", strength: 5, unit: "mg" }], rounding: "Half or whole 5 mg tablet",
      flags: ["Severe kidney disease: caution (azotaemia, accumulation)", "US label: start up to 20 mg/day", "Maintenance HTN 2.5–15 mg"], sources: ["FDA"] }
  ],
  sources: [["FDA", "NATURETIN (bendroflumethiazide) tablets — Bristol-Myers Squibb, label 2006-02-22", CU_DM("37e1f22a-1f3d-4ec5-8694-9752a5d85403")], NEML_SRC],
  dose: { tagline: "Thiazide diuretic — 2.5–5 mg each morning (US label allows up to 20 mg to start).",
    adult: [{ ind: "HTN / oedema", text: "2.5–5 mg daily.", calc: ["adult"] }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("biperiden", {
  inn: "Biperiden", atc: "N04AA02", cls: "Central anticholinergic (antiparkinsonian)", risk: "Standard",
  linked: ["trihexyphenidyl", "benztropine", "procyclidine", "physostigmine"],
  forms: ["Tablets 2 mg (as hydrochloride; Akineton) [FDA]."],
  moa: "Blocks central muscarinic receptors, restoring dopamine–acetylcholine balance [UNVERIFIED-KNOWLEDGE].",
  pk: ["Oral tablets [FDA]."],
  ind: { adult: ["Adjunct in all forms of parkinsonism [FDA].", "Drug-induced extrapyramidal disorders (e.g. phenothiazines) [FDA]."], paed: ["Not established [FDA]."] },
  adult: [["Drug-induced EPS", "2 mg one to three times daily [FDA]."], ["Parkinson's disease", "Start 2 mg three or four times daily; titrate to max 16 mg per 24 h [FDA]."]],
  paed: { tiers: ["Not established [FDA]."], transition: "Adults.", calcNote: "Fixed." },
  adj: { other: "Confusion, euphoria and agitation can occur, especially in older people [FDA]. Not for tardive dyskinesia [UNVERIFIED-KNOWLEDGE]." },
  tox: { human: "Central anticholinergic syndrome: dilated sluggish pupils, warm dry skin, flushing, dry secretions, agitation, delirium [FDA].", animal: "LD50 mouse 545 mg/kg oral, 195 mg/kg SC, 56 mg/kg IV; rat 750 mg/kg oral [FDA].", manage: "Supportive; gastric lavage; small dose of diazepam for excitation; physostigmine may be considered [FDA]." },
  contra: ["Hypersensitivity [FDA].", "Narrow-angle glaucoma [FDA].", "Bowel obstruction; megacolon [FDA]."],
  ae: { common: ["Dry mouth, blurred vision, drowsiness, constipation, postural hypotension [FDA]."], serious: ["Urinary retention [FDA]", "Confusion, agitation, disturbed behaviour [FDA]", "Choreic movements with levodopa [FDA]"] },
  monitor: ["Mental state, bladder, eye pressure in glaucoma risk [UNVERIFIED-KNOWLEDGE]."],
  local: notBT("Trihexyphenidyl is the usual NEML anticholinergic."),
  calc: [
    { drug: "biperiden", indication_id: "eps", label: "Drug-induced EPS — 2 mg one to three times daily", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 2, unit: "mg", per: "dose" }, interval_h: 8, caps: { max_single: 2, max_daily: 6, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "tablet", strength: 2, unit: "mg", whole: true }], rounding: "1 tablet", flags: ["1–3 times daily"], sources: ["FDA"] },
    { drug: "biperiden", indication_id: "pd", label: "Parkinson's — 2 mg three or four times daily (max 16 mg/day)", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 2, unit: "mg", per: "dose" }, interval_h: 6, caps: { max_daily: 16, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "tablet", strength: 2, unit: "mg", whole: true }], rounding: "1 tablet", flags: ["Titrate to response", "Max 8 tablets/day"], sources: ["FDA"] }
  ],
  sources: [["FDA", "AKINETON (biperiden HCl) tablets — Par, label 2012-10-16", CU_DM("b4dc473f-fbd3-4ad9-83af-5ed2a33e6eae")], NEML_SRC],
  dose: { tagline: "Anticholinergic for parkinsonism and drug-induced EPS — 2 mg 1–4 times daily (max 16 mg/day).",
    adult: [{ ind: "Drug-induced EPS", text: "2 mg 1–3 times daily.", calc: ["eps"] }, { ind: "Parkinson's", text: "2 mg 3–4 times daily; max 16 mg.", calc: ["pd"] }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("benzocaine", {
  inn: "Benzocaine", atc: "N01BA05", cls: "Ester-type topical local anaesthetic", risk: "Standard",
  linked: ["lidocaine", "tetracaine"],
  forms: ["Oral liquid/gel 20% (OTC, mouth and gums) [FDA].", "Haemorrhoid ointments, lozenges, throat sprays exist [UNVERIFIED-KNOWLEDGE]."],
  moa: "Blocks sodium channels in sensory nerve endings [UNVERIFIED-KNOWLEDGE].",
  pk: ["Topical only [FDA]."],
  ind: { adult: ["Temporary relief of mouth and gum pain: toothache, sore gums, canker sores, braces, dentures, minor dental procedures [FDA]."], paed: ["From 2 years; never for teething under 2 [FDA]."] },
  adult: [["Mouth/gum pain (20%)", "Apply to the affected area up to 4 times daily [FDA]."], ["Haemorrhoids (ointment)", "Apply externally up to 6 times daily [FDA]."]],
  paed: { tiers: ["≥ 2 y: as adults, with adult supervision under 12 [FDA].", "Under 2 y: do not use — not for teething [FDA]."], transition: "As adults.", calcNote: "Topical — no calculator." },
  adj: { other: "Stop if no better in 7 days [FDA]." },
  tox: { human: "Methaemoglobinaemia: grey/blue skin, headache, fast heart rate, breathlessness, dizziness, fatigue [FDA].", animal: LD, manage: "Methylene blue for significant methaemoglobinaemia [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Allergy to procaine, benzocaine or other 'caine' anaesthetics [FDA].", "Teething in children under 2 [FDA]."],
  ae: { common: ["Local stinging, allergic reactions [FDA]."], serious: ["Methaemoglobinaemia — can occur even after previous safe use [FDA]"] },
  monitor: ["Colour and breathing in young children [UNVERIFIED-KNOWLEDGE]."],
  local: notBT("Lidocaine gel is the usual alternative."),
  calc: [],
  sources: [["FDA", "Oral Anesthetic Liquid (benzocaine 20%) — OTC label 2025-08-12", CU_DM("0321c480-e150-421d-e063-6294a90ad687")], ["FDA-2", "Americaine (benzocaine) hemorrhoidal ointment — OTC label 2026-10-13", CU_DM("d13c022f-2f91-40b4-bd66-0cfc0e147a5f")], NEML_SRC],
  dose: { tagline: "Topical anaesthetic for mouth and gum pain — up to 4 times daily; never for teething under 2 (methaemoglobinaemia).",
    cautionTitle: "Methaemoglobinaemia",
    caution: "Use of this product may cause methemoglobinemia, a rare but serious condition that must be treated promptly because it reduces the amount of oxygen carried in blood. This can occur even if you have used this product before [FDA].",
    adult: [{ ind: "Mouth/gum pain", text: "Apply up to 4 times daily." }],
    child: [{ ind: "≥ 2 y", text: "As adults, supervised." }, { ind: "< 2 y", text: "Do not use." }] }
});

FDB_M("potassium-citrate", {
  inn: "Potassium citrate", atc: "A12BA02", cls: "Urinary alkaliniser", risk: "Standard",
  linked: [],
  forms: ["Extended-release tablets 10 mEq, 15 mEq (Urocit-K) [FDA]."],
  moa: "Citrate load raises urinary citrate and pH, inhibiting stone formation [UNVERIFIED-KNOWLEDGE].",
  pk: ["Take with meals or within 30 min after meals or bedtime snack [FDA]."],
  ind: { adult: ["Renal tubular acidosis with calcium stones [FDA].", "Hypocitraturic calcium oxalate stones [FDA].", "Uric acid stones with or without calcium stones [FDA]."], paed: ["Not established [UNVERIFIED-KNOWLEDGE]."] },
  adult: [["Severe hypocitraturia (< 150 mg/day)", "Start 30 mEq/day: 15 mEq twice or 10 mEq three times daily with meals [FDA]."], ["Titration", "Use 24-h urine citrate and pH; target citrate > 320 mg/day and pH 6–7 [FDA]."], ["Maximum", "Avoid > 100 mEq/day [FDA]."], ["Diet", "Limit salt; urine ≥ 2 L/day [FDA]."]],
  paed: { tiers: ["Alkalinising (citrate mixtures): infant and child 2–3 mmol/kg/day in 3–4 doses, after meals (Harriet Lane)"], transition: "Adults.", calcNote: "Fixed (mEq)." },
  adj: { renal: "Contraindicated if GFR < 0.7 mL/kg/min; avoid in chronic renal failure — hyperkalaemia and cardiac arrest [FDA].", other: "Contraindicated with potassium-sparing diuretics [FDA]. Swallow whole [UNVERIFIED-KNOWLEDGE]." },
  tox: { human: "Hyperkalaemia — often silent; ECG peaked T, lost P, ST depression, QT prolongation; late paralysis and cardiac arrest [FDA].", animal: LD, manage: "Stop potassium; treat hyperkalaemia (glucose/insulin, bicarbonate, resins, dialysis) [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Hyperkalaemia or conditions predisposing to it (chronic renal failure, uncontrolled diabetes, acute dehydration, adrenal insufficiency, tissue breakdown, potassium-sparing diuretics) [FDA].", "Delayed tablet passage through the gut (oesophageal compression, delayed gastric emptying, obstruction, stricture) [FDA].", "Peptic ulcer disease [FDA].", "Active urinary tract infection [FDA].", "Renal insufficiency, GFR < 0.7 mL/kg/min [FDA]."],
  ae: { common: ["Abdominal discomfort, nausea, diarrhoea [UNVERIFIED-KNOWLEDGE]."], serious: ["Hyperkalaemia [FDA]", "GI ulceration/stricture with solid potassium forms [FDA]"] },
  monitor: ["Electrolytes, creatinine, blood count every 4 months (more often in heart/kidney disease); periodic ECG [FDA]."],
  local: notBT("Specialist urology/nephrology."),
  calc: [
    { drug: "potassium-citrate", indication_id: "adult", label: "Kidney stones — start 30 mEq/day (15 mEq twice daily)", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 30, unit: "mEq", per: "day" }, divided_doses: 2, interval_h: 12, caps: { max_daily: 100, unit: "mEq" }, weight_basis: "NEP",
      formulations: [{ form: "ER tablet", strength: 15, unit: "mEq", whole: true }], rounding: "1 × 15 mEq tablet",
      renal: [{ crcl_min: 0, crcl_max: 49.999, action: "avoid", note: "Contraindicated: GFR < 0.7 mL/kg/min (about 49 mL/min at 70 kg) — hyperkalaemia, soft-tissue calcification" }],
      flags: ["With meals", "Or 10 mEq three times daily", "Never > 100 mEq/day"], sources: ["FDA"] }
  ],
  sources: [["Harriet Lane", "The Harriet Lane Handbook, 23rd ed. (Johns Hopkins Hospital; Elsevier 2023) — Chapter 30 Formulary and Chapter 31 Drugs in Kidney Failure; children's doses checked Dec 2026", ""], ["FDA", "UROCIT-K (potassium citrate) ER tablets — Mission Pharmacal, label effective 2026-12-02", CU_DM("72cdea1b-2240-41db-987d-86d5c6aaa978")], NEML_SRC],
  dose: { tagline: "Urinary alkaliniser for stones — start 30 mEq/day with meals, max 100 mEq; avoid in kidney failure.",
    adult: [{ ind: "Stones / RTA", text: "30 mEq/day in 2–3 doses.", calc: ["adult"] }],
    child: [{ ind: "Alkalinising (Harriet Lane)", text: "2–3 mmol/kg/day in 3–4 doses after meals." }] }
});

})();
/* Brands (PharmEasy India, MedEx Bangladesh), 2026-12-09 */
(function(){ const B = {"benzocaine":{"IN":[["Mucopain","Icpa Health Products Ltd","Mucopain 20% Gel 15Gm"],["Orasore","Wings Pharmaceuticals Pvt Ltd","Orasore 20% Tube Of 10Gm Dental Gel"]],"BD":[],"src":["https://pharmeasy.in/online-medicine-order/mucopain-20-gel-15gm-13056","https://pharmeasy.in/online-medicine-order/orasore-20-tube-of-10gm-dental-gel-4182748"]}};
  Object.entries(B).forEach(([id,b]) => { if (window.FDB && window.FDB[id] && !((window.FDB[id].brands||{}).IN||[]).length) window.FDB[id].brands = b; }); })();
