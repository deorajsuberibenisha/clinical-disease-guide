/* Clinical Disease Guide — Drug monograph database, batch FX-107 (12 Dec 2026): rutoside (with ascorbic acid), bencyclane, canrenone, cefamandole, clopamide.
   No US or UK labels exist. Sources: Czech SÚKL and Polish URPL SmPCs (translated, tag EU-SmPC).
   Research copies in _work/research/intl4/. Same rules as js/fdb-a2.js. Uses FDB_M from js/fdb-a2.js (must load after it). */
(function () { // FX-107 scope
const NEML_SRC = ["BT-NEML", "National Essential Medicines List 2025 — Ministry of Health, Bhutan", ""];
const notBT = (alt) => ({ neml: "Not on the Bhutan NEML 2025 [BT-NEML]." + (alt ? " " + alt : ""), strengths: "Not available through the Bhutan formulary.", stg: "Not in Bhutan STG 2024 [BT-STG]." });
const LD = "Animal LD50: Not established in primary source. [NEP]";
const pop = (a, b, w1, w2) => ({ min_age_months: a, max_age_months: b, min_weight_kg: w1, max_weight_kg: w2 });
const ADULT = pop(216, null, null, null);
const EU = (t, url, rev) => ["EU-SmPC", t + " — " + rev, url];
const FI = "Fachinfo-Service (Germany)";
const PLR = "URPL (Poland)", PU = id => "https://rejestry.ezdrowie.gov.pl/api/rpl/medicinal-products/" + id + "/characteristic";
const CZ = "SÚKL (Czech Republic)", SU = id => "https://prehledy.sukl.cz/prehledy/v1/dokumenty/" + id;

FDB_M("rutoside", {
  inn: "Rutoside (rutin) with ascorbic acid", atc: "C05CA01", cls: "Capillary-stabilising flavonoid (with vitamin C)",
  linked: ["ascorbic-acid", "troxerutin", "diosmin"],
  forms: ["Film-coated tablet: ascorbic acid 100 mg + rutoside trihydrate 20 mg (Ascorutin) [EU-SmPC]."],
  moa: "Reduces capillary fragility and permeability; ascorbic acid corrects vitamin C deficiency [EU-SmPC].",
  pk: ["High-dose vitamin C removed by haemodialysis [EU-SmPC]."],
  ind: { adult: ["Increased capillary fragility and permeability in vitamin C deficiency [EU-SmPC]."], paed: ["From 3 years [EU-SmPC]."] },
  adult: [["Usual", "1–2 tablets three times daily; severe cases up to 5–8 tablets daily [EU-SmPC]."], ["Prevention", "About 1 week [EU-SmPC]."]],
  paed: { tiers: ["From 3 years: 1–2 tablets daily by weight or age [EU-SmPC]."], transition: "Adult dose for adults.", calcNote: "Adult calculator counts tablets (rutoside 20 mg each)." },
  adj: { renal: "Severe renal dysfunction/dialysis: risk of hyperoxalaemia [EU-SmPC].", preg: "Contraindicated in pregnancy [EU-SmPC].", other: "Kidney-stone formers: oxalate stone risk with high vitamin C; G6PD deficiency: rare haemolysis [EU-SmPC]." },
  tox: { human: "Massive vitamin C overdose: osmotic diarrhoea; urine acidification, possible cystine or urate stones [EU-SmPC].", animal: LD, manage: "Symptomatic; haemodialysis removes vitamin C [EU-SmPC]." },
  contra: ["Hypersensitivity; pregnancy [EU-SmPC]."],
  ae: { common: ["GI upset [UNVERIFIED-KNOWLEDGE]."], serious: ["Oxalate kidney stones with high doses [EU-SmPC]", "Haemolysis in G6PD deficiency [EU-SmPC]"] },
  monitor: ["Renal function in kidney disease [EU-SmPC]."],
  local: notBT("Ascorbic acid tablets alone are the usual option [UNVERIFIED-KNOWLEDGE]."),
  calc: [
    { drug: "rutoside", indication_id: "adult", label: "Capillary fragility — 1–2 tablets (20–40 mg rutoside) three times daily (max 8 tablets/day)", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 20, value_max: 40, unit: "mg", per: "dose" }, interval_h: 8, caps: { max_single: 40, max_daily: 160, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "film-coated tablet (rutoside content)", strength: 20, unit: "mg", whole: true }], rounding: "Whole tablets", flags: ["Not in pregnancy", "Kidney stones: caution"], sources: ["EU-SmPC"] }
  ],
  sources: [EU("Ascorutin potahované tablety (Czech Republic) — SPC, translated from Czech", SU(12056), "11 Nov 2020 (" + CZ + ")"), NEML_SRC],
  dose: { tagline: "Vitamin C + rutoside tablet for capillary fragility — 1–2 tablets three times daily; not in pregnancy.",
    cautionTitle: "Pregnancy and kidney stones",
    caution: "Contraindicated in pregnant women. In people prone to kidney stones, high doses of ascorbic acid carry a risk of oxalate stones; in severe renal dysfunction (including haemodialysis) regular use may cause hyperoxalaemia. Rare haemolysis in G6PD deficiency [EU-SmPC, translated].",
    adult: [{ ind: "Capillary fragility", text: "1–2 tab TDS.", calc: ["adult"] }],
    child: [{ ind: "≥ 3 y", text: "1–2 tab daily." }] }
});

FDB_M("bencyclane", {
  inn: "Bencyclane (fumarate)", atc: "C04AX11", cls: "Peripheral vasodilator (calcium-channel and ganglion blocking)",
  linked: ["pentoxifylline", "cilostazol", "naftidrofuryl"],
  forms: ["Tablets 100 mg (Halidor) [EU-SmPC]."],
  moa: "Vasodilation mainly via calcium-channel blockade, less via sympathetic ganglion blockade; inhibits platelet aggregation [EU-SmPC].",
  pk: ["Dialysability unknown [EU-SmPC]."],
  ind: { adult: ["Symptomatic treatment of obliterative atherosclerosis of the lower limb arteries [EU-SmPC]."], paed: ["Not stated [NEP]."] },
  adult: [["Usual", "200 mg (2 tablets) twice daily [EU-SmPC]."]],
  paed: { tiers: ["Not stated [NEP]."], transition: "Adults.", calcNote: "No child calculator." },
  adj: { renal: "Contraindicated in severe renal failure [EU-SmPC].", hepatic: "Contraindicated in severe hepatic failure [EU-SmPC].", preg: "Avoid in first trimester; relative contraindication in pregnancy and breastfeeding [EU-SmPC].", other: "Lab checks about every 2 months on long-term use [EU-SmPC]." },
  tox: { human: "Tachycardia, hypotension, collapse tendency, urinary incontinence, drowsiness, restlessness; seizures in severe cases [EU-SmPC].", animal: LD, manage: "No antidote; gastric lavage, symptomatic; benzodiazepines for seizures [EU-SmPC]." },
  contra: ["Hypersensitivity; severe respiratory failure; severe renal or hepatic failure; decompensated heart failure, acute MI, AV block; epilepsy or seizure tendency; recent stroke; head injury within 12 months; pregnancy and breastfeeding (relative) [EU-SmPC]."],
  ae: { common: ["Restlessness, headache, dizziness, gait disturbance, tremor, drowsiness, sleep and memory disturbance [EU-SmPC]."], serious: ["Transient confusion, hallucinations (rare) [EU-SmPC]", "Atrial or ventricular tachyarrhythmia [EU-SmPC]", "Tonic-clonic seizures with overdose [EU-SmPC]"] },
  monitor: ["Laboratory tests every ~2 months on long-term treatment [EU-SmPC]."],
  local: notBT("Cilostazol or exercise therapy for claudication [UNVERIFIED-KNOWLEDGE]."),
  calc: [
    { drug: "bencyclane", indication_id: "adult", label: "Peripheral arterial disease — 200 mg twice daily", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 200, unit: "mg", per: "dose" }, interval_h: 12, caps: { max_single: 200, max_daily: 400, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "tablet", strength: 100, unit: "mg" }], rounding: "Whole tablets", flags: ["Not in epilepsy", "Not after recent stroke/MI"], sources: ["EU-SmPC"] }
  ],
  sources: [EU("Halidor 100 mg tabletki (Poland) — ChPL, translated from Polish", PU(2816), "31 Dec 2024 (" + PLR + ")"), NEML_SRC],
  dose: { tagline: "Vasodilator for leg arterial disease — 200 mg twice daily; not in epilepsy, heart block or recent stroke.",
    cautionTitle: "Seizures and heart",
    caution: "Contraindicated in epilepsy or seizure tendency, recent stroke, head injury in the past 12 months, decompensated heart failure, acute myocardial infarction and AV block, severe respiratory failure and severe renal or hepatic failure. Overdose can cause tachycardia, hypotension and seizures. Regular laboratory tests (about every two months) are recommended during long-term use [EU-SmPC, translated].",
    adult: [{ ind: "Leg PAD", text: "200 mg BD.", calc: ["adult"] }],
    child: [{ ind: "—", text: "Not stated." }] }
});

FDB_M("canrenone", {
  inn: "Canrenone (as potassium canrenoate)", atc: "C03DA03", cls: "Aldosterone antagonist (IV potassium-sparing diuretic)",
  linked: ["spironolactone", "eplerenone", "furosemide"],
  forms: ["Injection potassium canrenoate 200 mg/10 mL ampoule (Aldactone) [EU-SmPC]."],
  moa: "Active metabolite of spironolactone; competitive aldosterone antagonist [UNVERIFIED-KNOWLEDGE].",
  pk: ["IV; long-acting metabolite [UNVERIFIED-KNOWLEDGE]."],
  ind: { adult: ["Primary hyperaldosteronism; secondary hyperaldosteronism in severe chronic liver disease with oedema and ascites, or chronic heart failure with oedema — when oral aldosterone antagonists are not possible and other diuretics are insufficient [EU-SmPC]."], paed: ["Neonates, infants and children — weight-based [EU-SmPC]."] },
  adult: [["Usual", "200–400 mg (1–2 ampoules) a day by slow IV injection or infusion; exceptionally up to 800 mg/day; usually 200 mg as a single dose [EU-SmPC]."]],
  paed: { tiers: ["Children up to 50 kg: initial max 4–5 mg/kg/day, then max 2–3 mg/kg/day, in 3 divided slow IV doses [EU-SmPC].", "Infants: initial max 2–3 mg/kg/day, then lower [EU-SmPC]."], transition: "Adult dose for adults.", calcNote: "Adult calculator only; child doses specialist." },
  adj: { renal: "Contraindicated if creatinine > 1.8 mg/dL or CrCl < 30, acute renal failure, anuria; close supervision at CrCl 30–60 [EU-SmPC].", preg: "Contraindicated in pregnancy and breastfeeding [EU-SmPC].", other: "Monitor fluid and electrolytes, especially elderly with renal or hepatic disease [EU-SmPC]." },
  tox: { human: "Drowsiness, impaired consciousness, electrolyte disturbance (hyperkalaemia) [EU-SmPC].", animal: LD, manage: "Reduce or stop; potassium > 6.5 mmol/L dangerous: 20–40 mL 1 molar NaCl IV, sodium bicarbonate in acidosis, standard hyperkalaemia care [EU-SmPC]." },
  contra: ["Hypersensitivity to potassium canrenoate or spironolactone; hyperkalaemia or hyponatraemia; creatinine > 1.8 mg/dL or CrCl < 30 mL/min; acute renal failure, anuria; pregnancy and breastfeeding [EU-SmPC]."],
  ae: { common: ["Hyperkalaemia (uncommon) [EU-SmPC]."], serious: ["Hyperkalaemia with fatal arrhythmia [EU-SmPC]", "Hyperchloraemic metabolic acidosis, hyponatraemia [EU-SmPC]", "Hypotension, vasculitis [EU-SmPC]", "Gynaecomastia [UNVERIFIED-KNOWLEDGE]"] },
  monitor: ["Potassium, sodium, creatinine regularly [EU-SmPC]."],
  local: notBT("Oral spironolactone is the NEML option [UNVERIFIED-KNOWLEDGE]."),
  calc: [
    { drug: "canrenone", indication_id: "adult", label: "Hyperaldosteronism / oedema — potassium canrenoate 200 mg slow IV daily (200–400 mg; max 800 mg)", route: "IV", population: ADULT,
      basis: "fixed", dose: { value: 200, value_max: 400, unit: "mg", per: "dose" }, interval_h: 24, caps: { max_single: 800, max_daily: 800, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "ampoule", strength: 20, unit: "mg/mL" }], rounding: "Whole ampoule (10 mL)", flags: ["Check potassium", "Not if CrCl < 30"], sources: ["EU-SmPC"] }
  ],
  sources: [EU("Aldactone 20 mg/ml roztwór do wstrzykiwań (Poland) — ChPL, translated from Polish", PU(367), "Jan 2022 (" + PLR + ")"), NEML_SRC],
  dose: { tagline: "IV aldosterone antagonist — potassium canrenoate 200–400 mg a day (max 800 mg) when oral spironolactone is impossible.",
    cautionTitle: "Hyperkalaemia",
    caution: "Hyperkalaemia may occur in patients with impaired renal function or excessive potassium intake and may cause arrhythmias that can be fatal. Close supervision is required in renal impairment (creatinine 1.2–1.8 mg/dL or CrCl 30–60 mL/min), acidosis- or hyperkalaemia-prone patients (e.g. diabetes), hypotension and hypovolaemia; monitor fluid and electrolytes regularly [EU-SmPC, translated].",
    adult: [{ ind: "Hyperaldosteronism", text: "200–400 mg IV/day.", calc: ["adult"] }],
    child: [{ ind: "≤ 50 kg", text: "Max 4–5 then 2–3 mg/kg/day ÷ 3." }] }
});

FDB_M("cefamandole", {
  inn: "Cefamandole (nafate)", atc: "J01DC03", cls: "Second-generation cephalosporin",
  linked: ["cefuroxime", "cefoxitin", "cefazolin"],
  forms: ["Powder for injection 1 g (Tarcefandol) [EU-SmPC]."],
  moa: "Bactericidal cephalosporin; stable to many plasmid beta-lactamases [EU-SmPC].",
  pk: ["Renal excretion — adjust in renal impairment [EU-SmPC]."],
  ind: { adult: ["Lower respiratory, urinary, peritoneal, bloodstream, skin/soft-tissue and bone/joint infections; perioperative prophylaxis [EU-SmPC]."], paed: ["Infants and children [EU-SmPC]."] },
  adult: [["Usual", "500 mg–1 g IV or IM every 4–8 h [EU-SmPC]."], ["Severe", "Up to 2 g every 4 h (max 12 g/day) [EU-SmPC]."], ["Prophylaxis", "1–2 g IV/IM 30–60 min before surgery, then 1–2 g every 6 h for 24–48 h [EU-SmPC]."], ["Duration", "At least 2–3 days after symptoms resolve [EU-SmPC]."]],
  paed: { tiers: ["Infants and children: 50–100 mg/kg/day divided every 4–8 h; severe up to 150 mg/kg/day, not above adult maximum [EU-SmPC]."], transition: "Adult dose for adults.", calcNote: "Child 25 mg/kg every 6 h (100 mg/kg/day)." },
  adj: { renal: "Severe infection: CrCl 50–80: 0.75–1.5 g q6h; 25–50: 0.75–1.5 g q8h; 10–25: 0.5–1 g q8h; < 10: 250–500 mg q12h [EU-SmPC].", preg: "Only if clearly needed; caution in breastfeeding [EU-SmPC].", other: "Ask about penicillin/cephalosporin allergy [EU-SmPC]." },
  tox: { human: "CNS irritation and seizures, especially in renal failure [EU-SmPC].", animal: LD, manage: "Stop; monitor vital signs; anticonvulsants; consider haemodialysis [EU-SmPC]." },
  contra: ["Hypersensitivity to penicillins and cephalosporins [EU-SmPC]."],
  ae: { common: ["Rash, itch, urticaria, nausea, vomiting [EU-SmPC]."], serious: ["Anaphylactic shock [EU-SmPC]", "Stevens-Johnson syndrome [EU-SmPC]", "Thrombocytopenia, neutropenia [EU-SmPC]", "Pseudomembranous colitis [EU-SmPC]"] },
  monitor: ["Renal function; blood counts on long courses [EU-SmPC]."],
  local: notBT("Ceftriaxone or cefuroxime per STG [UNVERIFIED-KNOWLEDGE]."),
  calc: [
    { drug: "cefamandole", indication_id: "adult", label: "Infection — 1 g IV/IM every 6 h (range 0.5–1 g q4–8h; severe 2 g q4h, max 12 g/day)", route: "IV", population: ADULT,
      basis: "fixed", dose: { value: 1000, unit: "mg", per: "dose" }, interval_h: 6, caps: { max_single: 2000, max_daily: 12000, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "vial", strength: 1000, unit: "mg" }], rounding: "Whole vial", flags: ["Adjust in renal impairment", "Beta-lactam allergy"], sources: ["EU-SmPC"] },
    { drug: "cefamandole", indication_id: "child", label: "Child — 25 mg/kg every 6 h (50–100 mg/kg/day; severe up to 150)", route: "IV", population: pop(1, 216, null, null),
      basis: "mg_per_kg", dose: { value: 25, unit: "mg", per: "kg" }, interval_h: 6, caps: { max_single: 2000, max_daily: 12000, unit: "mg" }, weight_basis: "actual",
      formulations: [{ form: "vial", strength: 1000, unit: "mg" }], rounding: "Nearest 10 mg", flags: ["Not above adult maximum"], sources: ["EU-SmPC"] }
  ],
  sources: [EU("Tarcefandol 1 g proszek do sporządzania roztworu do wstrzykiwań (Poland) — ChPL, translated from Polish", PU(6565), "date not printed (" + PLR + ")"), NEML_SRC],
  dose: { tagline: "Second-generation cephalosporin injection — 0.5–1 g every 4–8 h (severe 2 g q4h, max 12 g); child 50–100 mg/kg/day.",
    cautionTitle: "Beta-lactam allergy",
    caution: "Before giving cefamandole take a careful history of previous hypersensitivity to penicillins, cephalosporins or other allergens; patients allergic to these may also react to cefamandole (cross-allergy). The risk is higher with other hypersensitivity reactions or asthma. Overdose can cause CNS irritation and seizures, especially in renal failure [EU-SmPC, translated].",
    adult: [{ ind: "Infection", text: "0.5–1 g q4–8h.", calc: ["adult"] }],
    child: [{ ind: "Infection", text: "50–100 mg/kg/day ÷ q4–8h.", calc: ["child"] }] }
});

FDB_M("clopamide", {
  inn: "Clopamide", atc: "C03BA03", cls: "Thiazide-like sulfonamide diuretic",
  linked: ["indapamide", "hydrochlorothiazide", "furosemide"],
  forms: ["Tablets 20 mg (Clopamid VP) [EU-SmPC]."],
  moa: "Inhibits sodium and chloride reabsorption in the renal tubule [EU-SmPC].",
  pk: ["Crosses placenta [EU-SmPC]."],
  ind: { adult: ["Oedema from heart, renal or hepatic failure [EU-SmPC]."], paed: ["Not recommended [EU-SmPC]."] },
  adult: [["Start", "20–40 mg daily in the morning after food; up to 60 mg/day if needed [EU-SmPC]."], ["Maintenance", "10–20 mg daily or on alternate days, reducing as oedema settles [EU-SmPC]."]],
  paed: { tiers: ["Not recommended [EU-SmPC]."], transition: "Adults.", calcNote: "No child calculator." },
  adj: { renal: "Contraindicated if CrCl < 30, acute glomerulonephritis, anuria [EU-SmPC].", hepatic: "Contraindicated in severe hepatic failure and hepatic coma [EU-SmPC].", preg: "Contraindicated in pregnancy and breastfeeding (neonatal thrombocytopenia) [EU-SmPC].", other: "Elderly: no change [EU-SmPC]." },
  tox: { human: "Orthostatic hypotension, nausea, vomiting, dizziness, electrolyte disturbance (hypokalaemia) [EU-SmPC].", animal: LD, manage: "Emesis/lavage, activated charcoal; monitor fluids and electrolytes; symptomatic [EU-SmPC]." },
  contra: ["Hypersensitivity incl. other sulfonamides; CrCl < 30, acute glomerulonephritis, anuria; severe hepatic failure, hepatic coma; refractory hypokalaemia, hypercalcaemia, severe hyponatraemia, hypovolaemia, hyperuricaemia and gout; Addison's disease; porphyria; pregnancy and breastfeeding [EU-SmPC]."],
  ae: { common: ["Hypokalaemia, hyponatraemia, hypomagnesaemia, hyperuricaemia, hyperglycaemia, raised cholesterol [EU-SmPC]."], serious: ["Gout attack [EU-SmPC]", "Unmasking of diabetes [EU-SmPC]"] },
  monitor: ["Electrolytes, uric acid, glucose [EU-SmPC]."],
  local: notBT("Hydrochlorothiazide or furosemide are NEML diuretics [UNVERIFIED-KNOWLEDGE]."),
  calc: [
    { drug: "clopamide", indication_id: "adult", label: "Oedema — 20–40 mg once daily in the morning (max 60 mg; maintenance 10–20 mg)", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 20, value_max: 40, unit: "mg", per: "dose" }, interval_h: 24, caps: { max_single: 60, max_daily: 60, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "tablet", strength: 20, unit: "mg" }], rounding: "Half tablet", flags: ["Check potassium", "Not in pregnancy"], sources: ["EU-SmPC"] }
  ],
  sources: [EU("Clopamid VP 20 mg tabletki (Poland) — ChPL, translated from Polish", PU(1502), "date not printed (" + PLR + ")"), NEML_SRC],
  dose: { tagline: "Thiazide-like diuretic for oedema — 20–40 mg each morning (max 60 mg), then 10–20 mg daily or alternate days.",
    cautionTitle: "Electrolytes",
    caution: "Contraindicated in severe renal failure (CrCl < 30 mL/min), anuria, severe hepatic failure, refractory hypokalaemia, hypercalcaemia, severe hyponatraemia, hypovolaemia, gout, Addison's disease, porphyria, pregnancy and breastfeeding. Hypokalaemia and other electrolyte disturbances, hyperuricaemia and hyperglycaemia can occur [EU-SmPC, translated].",
    adult: [{ ind: "Oedema", text: "20–40 mg mane (max 60).", calc: ["adult"] }],
    child: [{ ind: "—", text: "Not recommended." }] }
});

})();
/* Brands — not yet checked for this batch; left empty */
(function(){ const B = {};
  Object.entries(B).forEach(([id,b]) => { if (window.FDB && window.FDB[id] && !((window.FDB[id].brands||{}).IN||[]).length) window.FDB[id].brands = b; }); })();
