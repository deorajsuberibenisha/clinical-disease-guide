/* Clinical Disease Guide — Drug monograph database, batch CU-97 (13 Dec 2026): see FDB_M records below — current FDA labels (DailyMed set IDs).
   Sources: current FDA labels (DailyMed set IDs) — fixed-dose combination products; shown in the A–Z via fdbExtra.
   Same rules as js/fdb-a2.js. Uses FDB_M from js/fdb-a2.js (must load after it). */
(function () { // CU-97 scope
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
const ONC = "High-alert — antineoplastic agents are on the ISMP list of high-alert medications [ISMP]";
const RADIO = "Radiopharmaceutical — trained staff and radiation safety";
const HC = (t, pdf, rev) => ["HC-PM", t + " — Product Monograph, " + rev + " (Health Canada Drug Product Database)", pdf];

const OPI = "High-alert — opioids are on the ISMP list of high-alert medications [ISMP]";
const INS = "High-alert — insulin is on the ISMP list of high-alert medications [ISMP]";
const COMBO = "Fixed-dose combination — see the single-ingredient monographs for full detail of each component.";

FDB_M("metformin-glipizide", {
  inn: "Glipizide + metformin", atc: "A10BD02", cls: "Sulfonylurea + biguanide (fixed-dose combination)", risk: "Standard",
  linked: ["metformin", "glipizide", "metformin-glibenclamide"],
  forms: ["Tablets (glipizide/metformin) 2.5/250, 2.5/500, 5/500 mg [FDA]."],
  moa: "Sulfonylurea insulin secretion plus metformin reduction of hepatic glucose output [FDA].",
  pk: ["Give with meals; start low and escalate [FDA].", COMBO],
  ind: { adult: ["Type 2 diabetes, with diet and exercise [FDA]."], paed: ["Not established [FDA]."] },
  adult: [["Initial therapy (diet failed)", "2.5/250 mg once daily with a meal; 2.5/500 mg twice daily if FPG 280–320 mg/dL [FDA]."], ["Not controlled on SU or metformin alone", "2.5/500 or 5/500 mg twice daily with morning and evening meals, not above current doses [FDA]."], ["Maximum", "20 mg glipizide / 2,000 mg metformin daily [FDA]."]],
  paed: { tiers: ["Not established [FDA]."], transition: "Adults.", calcNote: "Tablet strengths; no calculator." },
  adj: { renal: "Contraindicated if eGFR < 30 [FDA].", hepatic: "Avoid (lactic acidosis, hypoglycaemia) [UNVERIFIED-KNOWLEDGE].", other: "Hold for iodinated contrast in at-risk patients [UNVERIFIED-KNOWLEDGE]." },
  tox: { human: "Hypoglycaemia; lactic acidosis [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "Glucose; haemodialysis for metformin lactic acidosis [UNVERIFIED-KNOWLEDGE]." },
  contra: ["eGFR < 30 [FDA].", "Hypersensitivity to glipizide or metformin [FDA].", "Acute or chronic metabolic acidosis incl. DKA [FDA]."],
  ae: { common: ["Diarrhoea, nausea, hypoglycaemia, headache, URTI [FDA]."], serious: ["Lactic acidosis [FDA]", "Severe hypoglycaemia [FDA]", "Possible increased CV mortality with oral hypoglycaemics (UGDP warning) [FDA]"] },
  monitor: ["HbA1c, glucose, eGFR, B12 [UNVERIFIED-KNOWLEDGE]."],
  local: notBT(),
  calc: [],
  sources: [FDA("Glipizide and metformin hydrochloride tablets (generic of METAGLIP)", "3f2599c6-9e33-487e-9379-6477bb121461", "2026-09-22"), NEML_SRC],
  dose: { tagline: "Sulfonylurea + metformin — start 2.5/250 mg daily (new) or 2.5–5/500 mg BD (switch), with meals; max 20/2000 mg.",
    adult: [{ ind: "Type 2 diabetes", text: "2.5/250 mg daily or 2.5–5/500 mg BD; max 20/2000 mg/day." }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("metformin-glibenclamide", {
  inn: "Glibenclamide (glyburide) + metformin", atc: "A10BD02", cls: "Sulfonylurea + biguanide (fixed-dose combination)", risk: "Standard",
  linked: ["metformin", "glibenclamide", "metformin-glipizide"],
  forms: ["Tablets (glibenclamide/metformin) 1.25/250, 2.5/500, 5/500 mg [FDA]."],
  moa: "Sulfonylurea insulin secretion plus metformin [FDA].",
  pk: ["Twice daily with meals [FDA].", COMBO],
  ind: { adult: ["Type 2 diabetes, with diet and exercise [FDA]."], paed: ["Not established [FDA]."] },
  adult: [["Treatment-naive", "1.25/250 mg once or twice daily with meals [FDA]."], ["Not controlled on SU or metformin", "2.5/500 or 5/500 mg twice daily with meals [FDA]."], ["Switching from both", "Do not exceed current daily doses; max 20 mg glibenclamide / 2,000 mg metformin [FDA]."]],
  paed: { tiers: ["Not established [FDA]."], transition: "Adults.", calcNote: "Tablet strengths; no calculator." },
  adj: { renal: "Contraindicated if eGFR < 30 [FDA].", other: "Elderly and renally impaired: higher hypoglycaemia risk [FDA]." },
  tox: { human: "Prolonged hypoglycaemia; lactic acidosis [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "Glucose (± octreotide); dialysis for lactic acidosis [UNVERIFIED-KNOWLEDGE]." },
  contra: ["eGFR < 30 [FDA].", "Hypersensitivity to metformin or glibenclamide [FDA].", "Metabolic acidosis incl. DKA [FDA].", "Bosentan [FDA]."],
  ae: { common: ["Diarrhoea, headache, nausea/vomiting, abdominal pain, dizziness (> 5%) [FDA]."], serious: ["Lactic acidosis [FDA]", "Severe hypoglycaemia [FDA]", "Possible increased CV mortality with sulfonylureas [FDA]"] },
  monitor: ["HbA1c, glucose, eGFR, B12 [UNVERIFIED-KNOWLEDGE]."],
  local: notBT(),
  calc: [],
  sources: [FDA("Glyburide and metformin hydrochloride tablets (generic of GLUCOVANCE)", "4dcef36f-000e-43f5-8d67-0e2a079ab2c6", "2026-08-18"), NEML_SRC],
  dose: { tagline: "Glibenclamide + metformin — 1.25/250 mg (new) or 2.5–5/500 mg BD with meals; max 20/2000 mg; hypoglycaemia risk.",
    boxedTitle: "Lactic acidosis", boxed: "Postmarketing cases of metformin-associated lactic acidosis have resulted in death, hypothermia, hypotension, and resistant bradyarrhythmias. The onset of metformin-associated lactic acidosis is often subtle, accompanied only by nonspecific symptoms such as malaise, myalgias, respiratory distress, somnolence, and abdominal pain. Metformin-associated lactic acidosis was characterized by elevated blood lactate levels (>5 mmol/Liter), anion gap acidosis (without evidence of ketonuria or ketonemia), an increased lactate/pyruvate ratio; and metformin plasma levels generally >5 mcg/mL. Risk factors for metformin-associated lactic acidosis include renal impairment, concomitant use of certain drugs (e.g., carbonic anhydrase inhibitors such as topir ama te), age 65 years old or greater, having a radiological study with contrast, surgery and other procedures, hypoxic states (e.g., acute congestive heart failure), excessive alcohol intake, hepatic impairment, and mitochondrial diseases. Steps to reduce the risk of and manage metformin-associated lactic acidosis in these high risk groups are provided. If metformin-associated lactic acidosis is suspected, immediately discontinue glyburide and metformin hydrochloride and institute general supportive measures in a hospital setting. Prompt hemodialysis is recommended. [FDA]",
    adult: [{ ind: "Type 2 diabetes", text: "1.25/250 mg 1–2× daily or 2.5–5/500 mg BD; max 20/2000 mg/day." }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("pioglitazone-metformin", {
  inn: "Pioglitazone + metformin", atc: "A10BD05", cls: "Thiazolidinedione + biguanide (fixed-dose combination)", risk: "Standard",
  linked: ["pioglitazone", "metformin", "pioglitazone-glimepiride", "alogliptin-pioglitazone"],
  forms: ["Tablets (pioglitazone/metformin) 15/850 mg [FDA]."],
  moa: "PPAR-γ insulin sensitisation plus metformin [FDA].",
  pk: ["Once or twice daily with food [FDA].", COMBO],
  ind: { adult: ["Type 2 diabetes, with diet and exercise [FDA]."], paed: ["Not established [FDA]."] },
  adult: [["Starting dose", "One 15/850 mg tablet once (or twice) daily, chosen to match the current regimen [FDA]."], ["Heart failure NYHA I–II", "15/850 mg once daily to start [FDA]."], ["Maximum", "Pioglitazone 45 mg and metformin 2,550 mg daily [FDA]."]],
  paed: { tiers: ["Not established [FDA]."], transition: "Adults.", calcNote: "Tablet-based; no calculator." },
  adj: { renal: "Contraindicated if eGFR < 30 [FDA].", hepatic: "Avoid in active liver disease [UNVERIFIED-KNOWLEDGE]." },
  tox: { human: "Lactic acidosis [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "Haemodialysis for lactic acidosis [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Starting in NYHA III–IV heart failure [FDA].", "eGFR < 30 [FDA].", "Serious hypersensitivity to either component [FDA].", "Metabolic acidosis incl. DKA [FDA]."],
  ae: { common: ["URTI, oedema, diarrhoea, headache, weight gain (> 5%) [FDA]."], serious: ["Heart failure [FDA]", "Lactic acidosis [FDA]", "Fractures, macular oedema, bladder cancer (pioglitazone) [FDA]"] },
  monitor: ["Heart failure signs, weight, liver tests, eGFR [FDA]."],
  local: notBT(),
  calc: [],
  sources: [FDA("ACTOPLUS MET (pioglitazone and metformin) tablets — Takeda", "42e49120-6f3f-11db-9fe1-0800200c9a66", "2026-08-21"), NEML_SRC],
  dose: { tagline: "Pioglitazone + metformin (15/850 mg) — once or twice daily with food; max 45/2550 mg; avoid in NYHA III–IV.",
    boxedTitle: "Congestive heart failure and lactic acidosis", boxed: "Congestive Heart Failure Thiazolidinediones, including pioglitazone, which is a component of ACTOPLUS MET ®, cause or exacerbate congestive heart failure in some patients. After initiation of ACTOPLUS MET, and after dose increases, monitor patients carefully for signs and symptoms of heart failure (e.g., excessive, rapid weight gain, dyspnea, and/or edema). If congestive heart failure develops while taking ACTOPLUS MET, consider discontinuation of ACTOPLUS MET or dosage reduction of pioglitazone in ACTOPLUS MET. ACTOPLUS MET is not recommended in patients with symptomatic heart failure. Initiation of ACTOPLUS MET in patients with established New York Heart Association (NYHA) Class III or IV heart failure is contraindicated. Lactic Acidosis Postmarketing cases of metformin-associated lactic acidosis have resulted in death, hypothermia, hypotension, and resistant bradyarrhythmias. The onset of metformin-associated lactic acidosis is often subtle, accompanied only by nonspecific symptoms such as malaise, myalgias, respiratory distress, somnolence, and abdominal pain. Metformin-associated lactic acidosis was characterized by elevated blood lactate levels (greater than 5 mmol/L), anion gap acidosis (without evidence of ketonuria or ketonemia), an increased lactate/pyruvate ratio; and metformin plasma levels generally greater than 5 mcg/mL. Risk factors for metformin-associated lactic acidosis include renal impairment, concomitant use of certain drugs (e.g., carbonic anhydrase inhibitors such as topiramate), age 65 years old or greater, having a radiological study with contrast, surgery and other procedures, hypoxic states (e.g., acute congestive heart failure), excessive alcohol intake, hepatic impairment, and mitochondrial diseases. Steps to reduce the risk of and manage metformin-associated lactic acidosis in these high-risk groups are provided in the Full Prescribing Information. If metformin-associated lactic acidosis is suspected, immediately discontinue ACTOPLUS MET and institute general supportive measures in a hospital setting. Prompt hemodialysis is recommended. [FDA]",
    adult: [{ ind: "Type 2 diabetes", text: "15/850 mg once or twice daily; max 45/2550 mg/day." }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("pioglitazone-glimepiride", {
  inn: "Pioglitazone + glimepiride", atc: "A10BD06", cls: "Thiazolidinedione + sulfonylurea (fixed-dose combination)", risk: "Standard",
  linked: ["pioglitazone", "glimepiride", "pioglitazone-metformin"],
  forms: ["Tablets (pioglitazone/glimepiride) 30/2, 30/4 mg [FDA]."],
  moa: "PPAR-γ insulin sensitisation plus sulfonylurea insulin secretion [FDA].",
  pk: ["Once daily with the first main meal [FDA].", COMBO],
  ind: { adult: ["Type 2 diabetes, with diet and exercise [FDA]."], paed: ["Not established [FDA]."] },
  adult: [["Starting dose", "30/2 or 30/4 mg once daily with the first main meal; titrate gradually [FDA]."], ["Maximum", "Pioglitazone 45 mg and glimepiride 8 mg daily [FDA]."], ["Liver tests", "Check before starting [FDA]."]],
  paed: { tiers: ["Not established [FDA]."], transition: "Adults.", calcNote: "Tablet strengths; no calculator." },
  adj: { renal: "Start low to limit hypoglycaemia [FDA].", hepatic: "Investigate abnormal liver tests before use [FDA]." },
  tox: { human: "Hypoglycaemia [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "Glucose; observe [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Starting in NYHA III–IV heart failure [FDA].", "Hypersensitivity to pioglitazone, glimepiride or sulfonamides [FDA]."],
  ae: { common: ["URTI, accidental injury, oedema (≥ 5%) [FDA]."], serious: ["Heart failure [FDA]", "Severe hypoglycaemia [FDA]", "Fractures, macular oedema, bladder cancer [FDA]"] },
  monitor: ["Heart failure signs, weight, glucose, liver tests [FDA]."],
  local: notBT(),
  calc: [],
  sources: [FDA("DUETACT (pioglitazone and glimepiride) tablets — Takeda", "f8b0c917-3fdd-4a28-a47d-6225b8195458", "2025-03-27"), NEML_SRC],
  dose: { tagline: "Pioglitazone + glimepiride — 30/2 or 30/4 mg once daily with breakfast; max 45/8 mg; heart failure warning.",
    boxedTitle: "Congestive heart failure", boxed: "Thiazolidinediones, including pioglitazone, which is a component of DUETACT ®, cause or exacerbate congestive heart failure in some patients. • After initiation of DUETACT and after dose increases, monitor patients carefully for signs and symptoms of heart failure (e.g., excessive, rapid weight gain, dyspnea, and/or edema). If heart failure develops, it should be managed according to current standards of care and discontinuation or dose reduction of DUETACT must be considered. • DUETACT is not recommended in patients with symptomatic heart failure. • Initiation of DUETACT in patients with established New York Heart Association (NYHA) Class III or IV heart failure is contraindicated. [FDA]",
    adult: [{ ind: "Type 2 diabetes", text: "30/2 or 30/4 mg once daily; max 45/8 mg." }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("alogliptin-metformin", {
  inn: "Alogliptin + metformin", atc: "A10BD13", cls: "DPP-4 inhibitor + biguanide (fixed-dose combination)", risk: "Standard",
  linked: ["alogliptin", "metformin", "alogliptin-pioglitazone"],
  forms: ["Tablets (alogliptin/metformin) 12.5/500, 12.5/1000 mg [FDA]."],
  moa: "DPP-4 inhibition (incretin enhancement) plus metformin [FDA].",
  pk: ["Twice daily with food; do not split [FDA].", COMBO],
  ind: { adult: ["Type 2 diabetes, with diet and exercise [FDA]."], paed: ["Not established [FDA]."] },
  adult: [["Dosing", "Individualise to current regimen; twice daily with food, escalating gradually; max alogliptin 25 mg and metformin 2,000 mg daily [FDA]."]],
  paed: { tiers: ["Not established [FDA]."], transition: "Adults.", calcNote: "Tablet strengths; no calculator." },
  adj: { renal: "Contraindicated if eGFR < 30; not recommended at eGFR 30–59 (alogliptin needs a lower dose) [FDA]." },
  tox: { human: "Lactic acidosis [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "Haemodialysis for lactic acidosis [UNVERIFIED-KNOWLEDGE]." },
  contra: ["eGFR < 30 [FDA].", "Metabolic acidosis incl. DKA [FDA].", "Serious hypersensitivity to alogliptin or metformin [FDA]."],
  ae: { common: ["URTI, nasopharyngitis, diarrhoea, hypertension, headache, back pain, UTI (≥ 4%) [FDA]."], serious: ["Lactic acidosis [FDA]", "Pancreatitis; heart failure; hepatic injury [FDA]", "Bullous pemphigoid; severe arthralgia [UNVERIFIED-KNOWLEDGE]"] },
  monitor: ["eGFR before and periodically; liver tests; B12 [FDA]."],
  local: notBT(),
  calc: [],
  sources: [FDA("KAZANO (alogliptin and metformin) tablets — Takeda", "83cb7914-a683-47bb-a713-f2bc6a596bd2", "2026-11-30"), NEML_SRC],
  dose: { tagline: "DPP-4 inhibitor + metformin — twice daily with food; max 25/2000 mg; not if eGFR < 60.",
    boxedTitle: "Lactic acidosis", boxed: "Postmarketing cases of metformin-associated lactic acidosis have resulted in death, hypothermia, hypotension, and resistant bradyarrhythmia's. The onset of metformin-associated lactic acidosis is often subtle, accompanied only by nonspecific symptoms such as malaise, myalgias, respiratory distress, somnolence, and abdominal pain. Metformin-associated lactic acidosis was characterized by elevated blood lactate levels (greater than 5 mmol/L), anion gap acidosis (without evidence of ketonuria or ketonemia), an increased lactate/pyruvate ratio; and metformin plasma levels generally greater than 5 mcg/mL. Risk factors for metformin-associated lactic acidosis include renal impairment, concomitant use of certain drugs (e.g., carbonic anhydrase inhibitors such as topiramate), age 65 years old or greater, having a radiological study with contrast, surgery and other procedures, hypoxic states (e.g., acute congestive heart failure), excessive alcohol intake, hepatic impairment, and mitochondrial diseases. Steps to reduce the risk of and manage metformin-associated lactic acidosis in these high risk groups are provided in the Full Prescribing Information. If metformin-associated lactic acidosis is suspected, immediately discontinue KAZANO ® and institute general supportive measures in a hospital setting. Prompt hemodialysis is recommended. [FDA]",
    adult: [{ ind: "Type 2 diabetes", text: "12.5/500 or 12.5/1000 mg twice daily; max 25/2000 mg/day." }],
    child: [{ ind: "—", text: "Not established." }] }
});

/*NEXT*/
})();
