/* Clinical Disease Guide — Drug monograph database, batch CU-44 (10 Dec 2026): flucloxacillin, clobetasone, xylometazoline, ergometrine, diamorphine.
   Deferred "no current FDA label" drugs sourced from UK SmPCs (eMC).
   Same rules as js/fdb-a2.js. Uses FDB_M from js/fdb-a2.js (must load after it). */
(function () { // CU-44 scope
const NEML_SRC = ["BT-NEML", "National Essential Medicines List 2025 — Ministry of Health, Bhutan", ""];
const ISMP_SRC = ["ISMP", "ISMP list of high-alert medications in acute care settings — ISMP/ECRI", "https://home.ecri.org/blogs/guidance-insights-tools/high-alert-medications-in-acute-care-settings"];
const EMC = id => "https://www.medicines.org.uk/emc/product/" + id + "/smpc";
const notBT = (alt) => ({ neml: "Not on the Bhutan NEML 2025 [BT-NEML]." + (alt ? " " + alt : ""), strengths: "Not available through the Bhutan formulary.", stg: "Not in Bhutan STG 2024 [BT-STG]." });
const LD = "Animal LD50: Not established in primary source. [NEP]";
const ADULT = { min_age_months: 216, max_age_months: null, min_weight_kg: null, max_weight_kg: null };
const pop = (a, b, w1, w2) => ({ min_age_months: a, max_age_months: b, min_weight_kg: w1, max_weight_kg: w2 });

FDB_M("flucloxacillin", {
  inn: "Flucloxacillin", atc: "J01CF05", cls: "Penicillinase-resistant (isoxazolyl) penicillin", risk: "Standard",
  linked: ["cloxacillin", "dicloxacillin", "cefalexin"],
  forms: ["Capsules 250 mg, 500 mg [UNVERIFIED-KNOWLEDGE].", "Oral solution 125 mg/5 mL [UK-SmPC].", "Powder for injection 250 mg, 500 mg, 1 g [UK-SmPC-2]."],
  moa: "Beta-lactam that resists staphylococcal penicillinase; kills staphylococci and streptococci (not group D) [UK-SmPC].",
  pk: ["Oral doses 1 h before or 2 h after meals, then a full glass of water; do not lie down straight after [UK-SmPC].", "Not removed by dialysis [UK-SmPC]."],
  ind: { adult: ["Skin and soft tissue infections — boils, abscesses, cellulitis, impetigo, infected wounds and burns [UK-SmPC].", "Respiratory, ear, urinary infections, osteomyelitis, endocarditis, septicaemia from sensitive Gram-positive organisms [UK-SmPC] [UK-SmPC-2].", "Surgical prophylaxis [UK-SmPC-2]."], paed: ["Same infections in children [UK-SmPC]."] },
  adult: [["Oral", "250 mg four times daily; may be doubled in serious infections [UK-SmPC]."], ["IV/IM", "250 mg–1 g every 6 h; may be doubled in severe infection; max 12 g/day; no single dose > 2 g [UK-SmPC-2]."], ["Osteomyelitis", "Up to 8 g/day in 3–4 doses [UK-SmPC-2]."], ["Endocarditis", "8 g/day in 4 doses (≤ 85 kg); 12 g/day in 6 doses if heavier [UK-SmPC-2]."], ["Surgical prophylaxis", "1–2 g IV at induction, then 500 mg every 6 h for up to 48 h [UK-SmPC-2]."]],
  paed: { tiers: ["Oral: under 2 years 62.5 mg four times daily; 2–10 years 125 mg four times daily [UK-SmPC].", "IV/IM under 14 years: 25–50 mg/kg/day in 3–4 doses; severe infection up to 100 mg/kg/day; no single dose > 33 mg/kg [UK-SmPC-2]."], transition: "Adult oral dose from about 10 years; adult IV dose from 14 years.", calcNote: "Age bands (oral) and mg/kg/day (IV)." },
  adj: { renal: "CrCl < 10: reduce dose or extend interval — max 1 g every 8–12 h; no extra dose for dialysis [UK-SmPC].", hepatic: "No dose change, but caution — see liver warning [UK-SmPC]." },
  tox: { human: "High (mainly IV) doses: neurotoxicity; nausea, vomiting, diarrhoea [UK-SmPC].", animal: LD, manage: "Symptomatic; not removed by haemodialysis [UK-SmPC]." },
  contra: ["Hypersensitivity to beta-lactams (penicillins, cephalosporins) [UK-SmPC-2].", "Previous flucloxacillin-associated jaundice or liver dysfunction [UK-SmPC-2].", "Ocular or subconjunctival use [UK-SmPC-2]."],
  ae: { common: ["Diarrhoea, nausea, indigestion [UNVERIFIED-KNOWLEDGE]."], serious: ["Cholestatic hepatitis and jaundice — may appear up to 2 months after stopping; rarely fatal [UK-SmPC]", "Anaphylaxis [UNVERIFIED-KNOWLEDGE]", "C. difficile colitis [UNVERIFIED-KNOWLEDGE]"] },
  monitor: ["Liver function in long courses, age ≥ 50 or liver disease [UK-SmPC]."],
  local: notBT("NEML has cloxacillin 250 mg capsules and injection."),
  calc: [
    { drug: "flucloxacillin", indication_id: "adult_po", label: "Oral — 250 mg four times daily", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 250, unit: "mg", per: "dose" }, interval_h: 6, caps: { max_single: 500, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "capsule", strength: 250, unit: "mg", whole: true }], rounding: "1 capsule",
      flags: ["May double to 500 mg in serious infection", "1 h before or 2 h after food, with a full glass of water"], sources: ["UK-SmPC"] },
    { drug: "flucloxacillin", indication_id: "adult_iv", label: "IV/IM — 250 mg–1 g every 6 h", route: "IV", population: ADULT,
      basis: "fixed", dose: { value: 250, value_max: 1000, unit: "mg", per: "dose" }, interval_h: 6, caps: { max_single: 2000, max_daily: 12000, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "vial", strength: 1000, unit: "mg" }], rounding: "250 mg steps",
      renal: [{ crcl_min: 0, crcl_max: 9.999, action: "cap_daily", max_daily: 3000, note: "CrCl < 10: max 1 g every 8–12 h" }],
      flags: ["Severe infection: may double", "Endocarditis 8–12 g/day", "Slow IV over 3–4 min"], sources: ["UK-SmPC-2"] },
    { drug: "flucloxacillin", indication_id: "child_u2", label: "Oral — under 2 years: 62.5 mg four times daily", route: "PO", population: pop(1, 23.999, null, null),
      basis: "fixed", dose: { value: 62.5, unit: "mg", per: "dose" }, interval_h: 6, caps: { max_single: 62.5, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "oral solution", strength: 25, unit: "mg/mL" }], rounding: "0.1 mL", flags: ["125 mg/5 mL solution"], sources: ["UK-SmPC"] },
    { drug: "flucloxacillin", indication_id: "child_2_10", label: "Oral — 2–10 years: 125 mg four times daily", route: "PO", population: pop(24, 131.999, null, null),
      basis: "fixed", dose: { value: 125, unit: "mg", per: "dose" }, interval_h: 6, caps: { max_single: 125, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "oral solution", strength: 25, unit: "mg/mL" }], rounding: "0.1 mL", flags: ["125 mg/5 mL solution"], sources: ["UK-SmPC"] },
    { drug: "flucloxacillin", indication_id: "child_iv", label: "IV/IM — under 14 years: 25–50 mg/kg/day in 4 doses", route: "IV", population: pop(1, 167.999, null, null),
      basis: "mg_per_kg", dose: { value: 25, value_max: 50, unit: "mg", per: "day" }, divided_doses: 4, interval_h: 6, caps: { max_single: 2000, unit: "mg" }, weight_basis: "actual",
      formulations: [{ form: "vial", strength: 250, unit: "mg" }], rounding: "Nearest 5 mg",
      flags: ["Severe infection: up to 100 mg/kg/day", "No single dose > 33 mg/kg", "Neonates: specialist dosing"], sources: ["UK-SmPC-2"] }
  ],
  sources: [["UK-SmPC", "Flucloxacillin 125 mg/5 mL powder for oral solution — SmPC, eMC product 15274, revised 4 Oct 2023", EMC(15274)], ["UK-SmPC-2", "Flucloxacillin 1000 mg powder for solution for injection or infusion — SmPC, eMC product 12396", EMC(12396)], NEML_SRC],
  dose: { tagline: "Anti-staphylococcal penicillin — 250–500 mg orally four times daily; IV 250 mg–2 g every 6 h; watch for delayed cholestatic jaundice.",
    cautionTitle: "Liver injury",
    caution: "Hepatitis and cholestatic jaundice have been reported, not related to dose or route; risk is higher at age ≥ 50 or with serious underlying disease, onset may be delayed up to two months after treatment, and very rarely it is fatal [UK-SmPC].",
    adult: [{ ind: "Oral", text: "250 mg QDS (500 mg in serious infection).", calc: ["adult_po"] }, { ind: "IV/IM", text: "250 mg–1 g every 6 h.", calc: ["adult_iv"] }],
    child: [{ ind: "Oral < 2 y", text: "62.5 mg QDS.", calc: ["child_u2"] }, { ind: "Oral 2–10 y", text: "125 mg QDS.", calc: ["child_2_10"] }, { ind: "IV/IM < 14 y", text: "25–50 mg/kg/day ÷ 4.", calc: ["child_iv"] }] }
});

FDB_M("clobetasone", {
  inn: "Clobetasone", atc: "D07AB01", cls: "Moderately potent topical corticosteroid", risk: "Standard",
  linked: ["hydrocortisone", "betamethasone", "clobetasol"],
  forms: ["Cream and ointment 0.05% clobetasone butyrate (Eumovate) [UK-SmPC]."],
  moa: "Topical glucocorticoid; anti-inflammatory and antipruritic [UK-SmPC].",
  pk: ["Systemic absorption possible with large areas, occlusion or misuse [UK-SmPC]."],
  ind: { adult: ["Steroid-responsive dermatoses: atopic, contact and seborrhoeic dermatitis, nappy rash, photodermatitis, otitis externa, prurigo nodularis, insect bites [UK-SmPC].", "Maintenance between courses of more potent steroids [UK-SmPC]."], paed: ["Children and infants, with caution [UK-SmPC]."] },
  adult: [["Use", "Apply thinly once or twice daily until improvement, then reduce frequency or step down [UK-SmPC]."], ["Duration", "Not more than 4 weeks continuously; re-evaluate if no better [UK-SmPC]."]],
  paed: { tiers: ["Under 12 years on a doctor's advice; minimum amount; normally ≤ 7 days [UK-SmPC]."], transition: "Adults.", calcNote: "Topical — no calculator." },
  adj: { other: "Stop gradually once controlled; continue an emollient [UK-SmPC]." },
  tox: { human: "Chronic misuse: hypercortisolism [UK-SmPC].", animal: LD, manage: "Withdraw gradually or switch to a weaker steroid (adrenal insufficiency risk) [UK-SmPC]." },
  contra: ["Hypersensitivity [UK-SmPC].", "Untreated skin infections, rosacea, acne, perioral dermatitis [UNVERIFIED-KNOWLEDGE]."],
  ae: { common: ["Local itching or burning [UNVERIFIED-KNOWLEDGE]."], serious: ["Skin thinning, striae [UNVERIFIED-KNOWLEDGE]", "Rebound flare on abrupt stopping [UK-SmPC]"] },
  monitor: ["Response by 4 weeks (adults) or 7 days (children) [UK-SmPC]."],
  local: notBT("Hydrocortisone or betamethasone per NEML."),
  calc: [],
  sources: [["UK-SmPC", "Eumovate (clobetasone butyrate 0.05%) cream — SmPC, eMC product 3807, revised 28 Feb 2025", EMC(3807)], NEML_SRC],
  dose: { tagline: "Moderate-strength steroid cream — thin layer once or twice daily, up to 4 weeks in adults and usually ≤ 7 days in children.",
    adult: [{ ind: "Dermatitis", text: "Thinly once or twice daily; ≤ 4 weeks." }],
    child: [{ ind: "Dermatitis", text: "Minimum amount; usually ≤ 7 days." }] }
});

FDB_M("xylometazoline", {
  inn: "Xylometazoline", atc: "R01AA07", cls: "Topical nasal decongestant (alpha-agonist)", risk: "Standard",
  linked: ["oxymetazoline", "phenylephrine"],
  forms: ["Nasal drops/spray 0.1% (adults and ≥ 12 y) [UK-SmPC].", "0.05% paediatric strength [UNVERIFIED-KNOWLEDGE]."],
  moa: "Alpha-adrenergic vasoconstriction of nasal mucosa [UNVERIFIED-KNOWLEDGE].",
  pk: ["Local; leave ≥ 8 h between doses [UK-SmPC]."],
  ind: { adult: ["Nasal congestion, perennial and allergic rhinitis, sinusitis [UK-SmPC]."], paed: ["0.1% from 12 years [UK-SmPC]."] },
  adult: [["0.1% drops", "2–3 drops each nostril 1–3 times daily; max 3 doses in 24 h; max 5 days [UK-SmPC]."]],
  paed: { tiers: ["0.1% contraindicated under 12 years [UK-SmPC]."], transition: "Adult dose from 12 years.", calcNote: "Drops — no calculator." },
  adj: { other: "More than 5 days raises the risk of rebound congestion [UK-SmPC]." },
  tox: { human: "Dizziness, sweating, hypothermia, bradycardia, hypertension then hypotension, respiratory depression, coma, convulsions; small children most sensitive [UK-SmPC].", animal: LD, manage: "Supportive; observe several hours [UK-SmPC]." },
  contra: ["Other sympathomimetic decongestants; MAOI within 2 weeks [UK-SmPC].", "Trans-sphenoidal hypophysectomy or dura-exposing surgery [UK-SmPC].", "Narrow-angle glaucoma; rhinitis sicca or atrophic rhinitis [UK-SmPC].", "Phaeochromocytoma; prostatic hypertrophy [UK-SmPC].", "0.1% under 12 years [UK-SmPC]."],
  ae: { common: ["Nasal stinging, dryness [UNVERIFIED-KNOWLEDGE]."], serious: ["Rebound congestion with prolonged use [UK-SmPC]"] },
  monitor: ["Stop after 5 days [UK-SmPC]."],
  local: notBT("Saline drops; oxymetazoline where stocked."),
  calc: [],
  sources: [["UK-SmPC", "Otrivine Adult Nasal Drops (xylometazoline 0.1%) — SmPC, eMC product 1412, revised 10 Nov 2026", EMC(1412)], NEML_SRC],
  dose: { tagline: "Nasal decongestant — 0.1% 2–3 drops each nostril up to 3 times a day for at most 5 days; not under 12 years.",
    adult: [{ ind: "Congestion", text: "2–3 drops each nostril 1–3×/day; ≤ 5 days." }],
    child: [{ ind: "< 12 y", text: "0.1% contraindicated." }] }
});

FDB_M("ergometrine", {
  inn: "Ergometrine", atc: "G02AB03", cls: "Ergot alkaloid uterotonic", risk: "Standard",
  linked: ["oxytocin", "methylergometrine", "misoprostol", "carboprost"],
  forms: ["Injection 500 micrograms/mL ergometrine maleate (0.05%) [UK-SmPC].", "Combined with oxytocin 5 units (Syntometrine) [UNVERIFIED-KNOWLEDGE]."],
  moa: "Sustained uterine contraction via alpha-adrenergic, dopamine and 5-HT receptors [UNVERIFIED-KNOWLEDGE].",
  pk: ["IM preferred; IV only for severe atonic haemorrhage [UK-SmPC]."],
  ind: { adult: ["Active management of the third stage of labour [UK-SmPC].", "Prevention and treatment of postpartum haemorrhage [UK-SmPC]."], paed: ["No data [UK-SmPC]."] },
  adult: [["Third stage", "500 micrograms IM (often with oxytocin 5 units) after the anterior shoulder or at the latest straight after delivery [UK-SmPC]."], ["PPH", "200–500 micrograms IM after the placenta or when bleeding occurs [UK-SmPC]."], ["Emergency", "250–500 micrograms slow IV [UK-SmPC]."]],
  paed: { tiers: ["No data [UK-SmPC]."], transition: "Obstetric use only.", calcNote: "Fixed micrograms." },
  adj: { renal: "Severe impairment contraindicated; caution if mild–moderate [UK-SmPC].", hepatic: "Severe impairment contraindicated; caution if mild–moderate [UK-SmPC]." },
  tox: { human: "Nausea, vomiting, thirst, cold tingling skin, vasospasm, angina, respiratory depression, convulsions, coma; neonatal accidental dosing has been fatal [UK-SmPC].", animal: LD, manage: "Maintain circulation to limbs; IV nitroprusside for severe vasospasm; respiratory and cardiovascular support [UK-SmPC]." },
  contra: ["Before delivery of the anterior shoulder (induction, first or second stage) [UK-SmPC].", "Uterine inertia [UK-SmPC].", "Severe hypertension, pre-eclampsia, eclampsia; severe cardiac disease [UK-SmPC].", "Severe hepatic or renal impairment; occlusive vascular disease (Raynaud's); sepsis [UK-SmPC]."],
  ae: { common: ["Nausea, vomiting, headache, raised BP [UNVERIFIED-KNOWLEDGE]."], serious: ["Widespread vasoconstriction [UK-SmPC]", "Acute pulmonary oedema (rare) [UK-SmPC]", "Coronary spasm [UNVERIFIED-KNOWLEDGE]"] },
  monitor: ["BP, uterine tone, blood loss [UNVERIFIED-KNOWLEDGE]."],
  local: notBT("NEML has methylergometrine 200 micrograms/mL injection and oxytocin."),
  calc: [
    { drug: "ergometrine", indication_id: "third", label: "Third stage — 500 micrograms IM", route: "IM", population: ADULT,
      basis: "fixed", dose: { value: 0.5, unit: "mg", per: "dose" }, interval_h: null, divided_doses: 1, caps: { max_single: 0.5, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "ampoule", strength: 0.5, unit: "mg/mL" }], rounding: "1 mL ampoule",
      flags: ["Only after delivery of the anterior shoulder", "Not with pre-eclampsia or hypertension"], sources: ["UK-SmPC"] },
    { drug: "ergometrine", indication_id: "pph", label: "PPH — 200–500 micrograms IM", route: "IM", population: ADULT,
      basis: "fixed", dose: { value: 0.2, value_max: 0.5, unit: "mg", per: "dose" }, interval_h: null, divided_doses: 1, caps: { max_single: 0.5, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "ampoule", strength: 0.5, unit: "mg/mL" }], rounding: "0.1 mL",
      flags: ["Emergency: 250–500 micrograms slow IV", "Not with pre-eclampsia or hypertension"], sources: ["UK-SmPC"] }
  ],
  sources: [["UK-SmPC", "Ergometrine Injection BP 0.05% w/v — SmPC, eMC product 6265, revised 22 Apr 2026", EMC(6265)], NEML_SRC],
  dose: { tagline: "Uterotonic for the third stage and postpartum haemorrhage — 500 micrograms IM; never before the baby's anterior shoulder; not with hypertension.",
    adult: [{ ind: "Third stage", text: "500 micrograms IM.", calc: ["third"] }, { ind: "PPH", text: "200–500 micrograms IM.", calc: ["pph"] }],
    child: [{ ind: "—", text: "Not applicable." }] }
});

FDB_M("diamorphine", {
  inn: "Diamorphine", atc: "N02AA09", cls: "Opioid analgesic (diacetylmorphine)", risk: "High-alert medication (opioid, parenteral) [ISMP]",
  linked: ["morphine", "naloxone"],
  forms: ["Powder for injection 100 mg diamorphine hydrochloride [UK-SmPC]; other strengths exist [UNVERIFIED-KNOWLEDGE]."],
  moa: "Prodrug of morphine; mu-opioid agonist [UNVERIFIED-KNOWLEDGE].",
  pk: ["IM, IV or SC; glucose preferred diluent for 24–48 h pumps [UK-SmPC]."],
  ind: { adult: ["Severe pain — surgical, myocardial infarction, terminal illness [UK-SmPC].", "Dyspnoea in acute pulmonary oedema [UK-SmPC]."], paed: ["Lower starting dose in the very young [UK-SmPC]."] },
  adult: [["Acute pain", "5 mg SC/IM every 4 h if needed (up to 10 mg in heavier patients); IV ¼–½ of the IM dose [UK-SmPC]."], ["Chronic pain", "5–10 mg SC/IM every 4 h, titrated [UK-SmPC]."], ["Myocardial infarction", "5 mg slow IV (1 mg/min), then 2.5–5 mg if needed [UK-SmPC]."], ["Acute pulmonary oedema", "2.5–5 mg slow IV (1 mg/min) [UK-SmPC]."]],
  paed: { tiers: ["Lower starting dose; care with respiratory depression [UK-SmPC]."], transition: "Adults.", calcNote: "Adult doses only." },
  adj: { renal: "Reduce in moderate–severe impairment [UK-SmPC].", hepatic: "Consider reduction [UK-SmPC].", other: "Lower start in elderly and debilitated [UK-SmPC]." },
  tox: { human: "Respiratory depression, coma, pinpoint pupils; pulmonary oedema; hypotension, bradycardia; convulsions in children [UK-SmPC].", animal: LD, manage: "Airway, ventilation, naloxone for coma or bradypnoea [UK-SmPC]." },
  contra: ["Acute respiratory depression; coma; raised ICP or head injury [UK-SmPC].", "Phaeochromocytoma; biliary colic [UK-SmPC].", "Acute alcoholism; risk of paralytic ileus; toxic or antibiotic-associated diarrhoea [UK-SmPC]."],
  ae: { common: ["Nausea, vomiting, constipation, drowsiness [UNVERIFIED-KNOWLEDGE]."], serious: ["Respiratory depression [UK-SmPC]", "Dependence, opioid use disorder, withdrawal [UK-SmPC]", "Sleep apnoea, hyperalgesia [UK-SmPC]"] },
  monitor: ["Respiratory rate, sedation, pain score [UNVERIFIED-KNOWLEDGE]."],
  local: notBT("Morphine injection per NEML."),
  calc: [
    { drug: "diamorphine", indication_id: "acute", label: "Acute pain — 5 mg SC/IM every 4 h", route: "SC", population: ADULT,
      basis: "fixed", dose: { value: 5, unit: "mg", per: "dose" }, interval_h: 4, caps: { max_single: 10, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "vial", strength: 5, unit: "mg" }], rounding: "Reconstitute per local practice",
      flags: ["Up to 10 mg in heavier patients", "IV: ¼–½ of IM dose", "Have naloxone ready"], sources: ["UK-SmPC"] },
    { drug: "diamorphine", indication_id: "mi", label: "Myocardial infarction — 5 mg slow IV", route: "IV", population: ADULT,
      basis: "fixed", dose: { value: 5, unit: "mg", per: "dose" }, interval_h: null, divided_doses: 1, caps: { max_single: 5, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "vial", strength: 5, unit: "mg" }], rounding: "Give at 1 mg/min",
      flags: ["Further 2.5–5 mg if needed", "Pulmonary oedema: 2.5–5 mg"], sources: ["UK-SmPC"] }
  ],
  sources: [["UK-SmPC", "Diamorphine hydrochloride 100 mg for injection — SmPC, eMC product 1468, revised 5 Nov 2025", EMC(1468)], ISMP_SRC, NEML_SRC],
  dose: { tagline: "Strong opioid injection — 5 mg SC/IM 4-hourly (IV ¼–½ that dose); MI 5 mg slow IV.",
    cautionTitle: "Opioid risks",
    caution: "Respiratory depression; tolerance, dependence and opioid use disorder may develop on repeated use, and misuse can cause overdose and death. Taper gradually on stopping to avoid withdrawal [UK-SmPC].",
    adult: [{ ind: "Acute pain", text: "5 mg SC/IM 4-hourly.", calc: ["acute"] }, { ind: "MI", text: "5 mg slow IV.", calc: ["mi"] }],
    child: [{ ind: "—", text: "Lower starting dose; specialist." }] }
});

})();
/* Brands (PharmEasy India, MedEx Bangladesh), 2026-12-09 */
(function(){ const B = {"flucloxacillin":{"IN":[],"BD":[["Flox R","Rangs Pharmaceuticals Ltd","250 mg"],["Orgaflu","Novatek Pharmaceuticals Ltd","500 mg"],["Phylopen","Square Pharmaceuticals PLC","250 mg"]],"src":["https://medex.com.bd/brands/6371/flox-r-250-mg-capsule","https://medex.com.bd/brands/6368/orgaflu-500-mg-capsule","https://medex.com.bd/brands/6374/phylopen-250-mg-capsule"]},"clobetasone":{"IN":[["Eumosone","Glaxosmithkline","Eumosone 0.05% Tube Of 15Gm Cream"]],"BD":[["Amobet","Ad-din Pharmaceuticals Ltd","0.05%"],["Ezex","Square Pharmaceuticals PLC","0.05%"],["Miclo","General Pharmaceuticals Ltd","0.05%"]],"src":["https://pharmeasy.in/online-medicine-order/eumosone-0-05-cream-46187","https://medex.com.bd/brands/12604/amobet-005-cream","https://medex.com.bd/brands/12607/ezex-005-cream","https://medex.com.bd/brands/12609/miclo-005-cream"]},"xylometazoline":{"IN":[["Xylomist","Zydus Cadila Healthcare Ltd","Xylomist 0.1% Bottle Of 10Ml Nasal Drops"],["Nosikind","Mankind Pharmaceuticals Ltd","Nosikind 0.1% Bottle Of 10Ml Nasal Spray"],["Nasocan","Leeford Healthcare Ltd","Nasocan Adult 0.1% Bottle Of 10Ml Nasal Drops"]],"BD":[["Antazol","Square Pharmaceuticals PLC","0.05%"],["Novin","Gaco Pharmaceuticals Ltd","0.05%"],["Rhinozol","ACME Laboratories Ltd","0.05%"]],"src":["https://pharmeasy.in/online-medicine-order/xylomist-0-1-nasal-drops-10ml-11310","https://pharmeasy.in/online-medicine-order/nosikind-0-1-nasal-spray-10ml-18325","https://pharmeasy.in/online-medicine-order/nasocan-0-1-bottle-of-10ml-nasal-drops-3017670","https://medex.com.bd/brands/16256/antazol-005-nasal-drop","https://medex.com.bd/brands/16259/novin-005-nasal-drop","https://medex.com.bd/brands/16261/rhinozol-005-nasal-drop"]},"ergometrine":{"IN":[],"BD":[["G-Ergometrine","Gonoshasthaya Pharma Ltd","0.125 mg"],["Urgotin","Chemist Laboratories Ltd","0.2 mg/ml"]],"src":["https://medex.com.bd/brands/16482/g-ergometrine-0125-mg-tablet","https://medex.com.bd/brands/27570/urgotin-02-mg-injection"]}};
  Object.entries(B).forEach(([id,b]) => { if (window.FDB && window.FDB[id] && !((window.FDB[id].brands||{}).IN||[]).length) window.FDB[id].brands = b; }); })();
