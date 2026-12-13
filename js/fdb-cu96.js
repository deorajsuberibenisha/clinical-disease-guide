/* Clinical Disease Guide — Drug monograph database, batch CU-96 (13 Dec 2026): see FDB_M records below — current FDA labels (DailyMed set IDs).
   Sources: current FDA labels (DailyMed set IDs) — fixed-dose combination products; shown in the A–Z via fdbExtra.
   Same rules as js/fdb-a2.js. Uses FDB_M from js/fdb-a2.js (must load after it). */
(function () { // CU-96 scope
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

FDB_M("spironolactone-hydrochlorothiazide", {
  inn: "Spironolactone + hydrochlorothiazide", atc: "C03EA01", cls: "Aldosterone antagonist + thiazide (fixed-dose combination)", risk: "Standard",
  linked: ["spironolactone", "hydrochlorothiazide", "triamterene-hydrochlorothiazide", "amiloride-hydrochlorothiazide"],
  forms: ["Tablets (spironolactone/HCTZ) 25/25 mg [FDA]."],
  moa: "Thiazide natriuresis with aldosterone antagonism limiting potassium loss [FDA].",
  pk: ["Single or divided daily doses [FDA].", COMBO],
  ind: { adult: ["Oedema (heart failure, cirrhosis, nephrotic syndrome) and hypertension, when the fixed ratio suits the patient [FDA]."], paed: ["Not established for the fixed combination [UNVERIFIED-KNOWLEDGE]."] },
  adult: [["Oedema", "Usual maintenance 100 mg of each component daily (single or divided); range 25–200 mg of each, after titration of the components [FDA]."], ["Hypertension", "Usually 50–100 mg of each component daily after titration [UNVERIFIED-KNOWLEDGE]."]],
  paed: { tiers: ["Not established [UNVERIFIED-KNOWLEDGE]."], transition: "Adults.", calcNote: "Tablet strengths; no calculator." },
  adj: { renal: "Contraindicated in anuria, acute renal insufficiency or significant renal impairment [FDA]." },
  tox: { human: "Electrolyte imbalance, dehydration, hyperkalaemia [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "Supportive; treat hyperkalaemia [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Anuria, acute renal insufficiency, significant renal impairment [FDA].", "Hypercalcaemia, hyperkalaemia, Addison's disease [FDA].", "Allergy to thiazides or sulfonamides [FDA]."],
  ae: { common: ["Gynaecomastia, GI upset, weakness, orthostatic hypotension [FDA]."], serious: ["Hyperkalaemia with potassium supplements or diet [FDA]", "Electrolyte and fluid imbalance [FDA]"] },
  monitor: ["Potassium, sodium, creatinine [FDA]."],
  local: notBT(),
  calc: [],
  sources: [FDA("Spironolactone and hydrochlorothiazide tablets (generic of ALDACTAZIDE) — Advagen", "9c6c8815-50d8-4a3c-b348-98d5084c1408", "2026-09-11"), NEML_SRC],
  dose: { tagline: "Spironolactone + HCTZ (25/25 mg) — usual 100 mg of each daily for oedema after titration; no potassium supplements.",
    adult: [{ ind: "Oedema / hypertension", text: "25–200 mg of each component daily (usual 100 mg)." }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("amiloride-hydrochlorothiazide", {
  inn: "Amiloride + hydrochlorothiazide", atc: "C03EA01", cls: "Potassium-sparing diuretic + thiazide (fixed-dose combination)", risk: "Standard",
  linked: ["amiloride", "hydrochlorothiazide", "triamterene-hydrochlorothiazide", "spironolactone-hydrochlorothiazide"],
  forms: ["Tablets (amiloride/HCTZ) 5/50 mg [FDA]."],
  moa: "Thiazide natriuresis with amiloride blocking distal sodium channels to conserve potassium [FDA].",
  pk: ["Give with food; usually once daily [FDA].", COMBO],
  ind: { adult: ["Hypertension or heart failure with hypokalaemia on a thiazide, or where hypokalaemia is a particular risk [UNVERIFIED-KNOWLEDGE]."], paed: ["Not established [UNVERIFIED-KNOWLEDGE]."] },
  adult: [["Usual dose", "1 tablet daily with food; may increase to 2 tablets daily; more is rarely needed [FDA]."]],
  paed: { tiers: ["Not established [UNVERIFIED-KNOWLEDGE]."], transition: "Adults.", calcNote: "Tablet strength; no calculator." },
  adj: { renal: "Hyperkalaemia risk rises with renal impairment — avoid in significant impairment [FDA]." },
  tox: { human: "Dehydration, electrolyte imbalance, hyperkalaemia [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "Supportive [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Serum potassium > 5.5 mEq/L [FDA].", "Other potassium-conserving agents or potassium supplements [FDA].", "Anuria, acute or chronic renal insufficiency, diabetic nephropathy [UNVERIFIED-KNOWLEDGE]."],
  ae: { common: ["Usually well tolerated; nausea, headache, dizziness [FDA]."], serious: ["Hyperkalaemia (1–2% without renal impairment or diabetes; higher with them) [FDA]"] },
  monitor: ["Serum potassium regularly; creatinine [FDA]."],
  local: notBT(),
  calc: [],
  sources: [FDA("Amiloride hydrochloride and hydrochlorothiazide tablets (generic of MODURETIC) — Teva", "8b2c581a-f955-4a8e-bf85-e768e903fd10", "2022-12-27"), NEML_SRC],
  dose: { tagline: "Amiloride + HCTZ (5/50 mg) — 1 tablet daily with food, up to 2; watch potassium.",
    boxedTitle: "Hyperkalaemia", boxed: "Like other potassium-conserving diuretic combinations, amiloride and hydrochlorothiazide may cause hyperkalemia (serum potassium levels greater than 5.5 mEq per liter). In patients without renal impairment or diabetes mellitus, the risk of hyperkalemia with this combination product is about 1 to 2 percent. This risk is higher in patients with renal impairment or diabetes mellitus (even without recognized diabetic nephropathy). Since hyperkalemia, if uncorrected, is potentially fatal, it is essential to monitor serum potassium levels carefully in any patient receiving amiloride hydrochloride and hydrochlorothiazide, particularly when it is first introduced, at the time of dosage adjustments, and during any illness that could affect renal function. [FDA]",
    adult: [{ ind: "Hypertension / heart failure with hypokalaemia risk", text: "1–2 tablets daily with food." }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("isosorbide-dinitrate-hydralazine", {
  inn: "Isosorbide dinitrate + hydralazine", atc: "C01DA58", cls: "Nitrate + arterial vasodilator (fixed-dose combination)", risk: "Standard",
  linked: ["isosorbide-dinitrate", "hydralazine"],
  forms: ["Tablets (scored) isosorbide dinitrate 20 mg / hydralazine 37.5 mg [FDA]."],
  moa: "Nitrate venodilation plus hydralazine arteriolar dilatation; may improve nitric oxide availability [FDA].",
  pk: ["Three times daily [FDA].", COMBO],
  ind: { adult: ["Heart failure, as an add-on to standard therapy, in self-identified Black patients — to improve survival, prolong time to HF hospitalisation and improve function [FDA]."], paed: ["Not established [FDA]."] },
  adult: [["Heart failure", "1 tablet three times daily; titrate (often over 3–5 days) to max 2 tablets three times daily; may drop to ½ tablet three times daily if not tolerated [FDA]."]],
  paed: { tiers: ["Not established [FDA]."], transition: "Adults.", calcNote: "Tablet-based; no calculator." },
  adj: { renal: "No adjustment [FDA]." },
  tox: { human: "Hypotension, tachycardia, headache, methaemoglobinaemia [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "Supportive; IV fluids [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Allergy to organic nitrates [FDA].", "PDE-5 inhibitors (sildenafil, tadalafil, vardenafil, avanafil) or riociguat [FDA]."],
  ae: { common: ["Headache, dizziness [FDA]."], serious: ["Symptomatic hypotension [FDA]", "Drug-induced lupus syndrome [FDA]", "Myocardial ischaemia; peripheral neuritis [FDA]"] },
  monitor: ["BP (standing); lupus symptoms [FDA]."],
  local: notBT(),
  calc: [],
  sources: [FDA("BIDIL (isosorbide dinitrate and hydralazine hydrochloride) tablets — Azurity", "e1e63cd5-d1e4-4af5-bad5-1ad41ea46b00", "2025-11-30"), NEML_SRC],
  dose: { tagline: "Nitrate + hydralazine (BiDil) for heart failure in Black patients — 1 tablet TDS, titrate to 2 tablets TDS.",
    adult: [{ ind: "Heart failure (add-on)", text: "1 tablet TDS → max 2 tablets TDS." }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("trandolapril-verapamil", {
  inn: "Trandolapril + verapamil (extended-release)", atc: "C09BB10", cls: "ACE inhibitor + non-dihydropyridine CCB (fixed-dose combination)", risk: "Standard",
  linked: ["trandolapril", "verapamil"],
  forms: ["Extended-release tablets (trandolapril/verapamil ER) 1/240, 2/180, 2/240, 4/240 mg [FDA]."],
  moa: "ACE inhibition plus calcium-channel blockade (rate-slowing) [FDA].",
  pk: ["Take with food; swallow whole [UNVERIFIED-KNOWLEDGE].", COMBO],
  ind: { adult: ["Hypertension — not for initial therapy [FDA]."], paed: ["Not established [FDA]."] },
  adult: [["Hypertension", "Replace the titrated components, or one tablet daily when monotherapy fails; trandolapril range 1–4 mg/day, verapamil SR 120–480 mg/day [FDA]."]],
  paed: { tiers: ["Not established [FDA]."], transition: "Adults.", calcNote: "Tablet strengths; no calculator." },
  adj: { renal: "Caution; start with lower trandolapril [UNVERIFIED-KNOWLEDGE].", hepatic: "Verapamil clearance falls — caution [UNVERIFIED-KNOWLEDGE].", preg: "Stop as soon as pregnancy is detected [FDA]." },
  tox: { human: "Hypotension, bradycardia, AV block [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "Calcium, atropine, vasopressors, pacing [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Hypersensitivity to any ACE inhibitor or verapamil [FDA].", "Severe LV dysfunction; hypotension (SBP < 90) or cardiogenic shock [FDA].", "Sick sinus syndrome or 2nd/3rd-degree AV block without pacemaker; AF/flutter with an accessory pathway [FDA].", "Angioedema history [FDA]."],
  ae: { common: ["AV block (1st degree), constipation, cough, dizziness, headache [UNVERIFIED-KNOWLEDGE]."], serious: ["Heart failure/pulmonary oedema (1.8% with verapamil) [FDA]", "Angioedema; hypotension; AV block [FDA]"] },
  monitor: ["Pulse, ECG (PR), BP, potassium, liver tests [UNVERIFIED-KNOWLEDGE]."],
  local: notBT(),
  calc: [],
  sources: [FDA("Trandolapril and verapamil hydrochloride ER tablets (generic of TARKA) — Glenmark", "39bad727-af4c-4d20-933b-7f287e88099a", "2026-01-29"), NEML_SRC],
  dose: { tagline: "ACE inhibitor + ER verapamil — once-daily tablet replacing the titrated components; watch for AV block.",
    boxedTitle: "Fetal toxicity", boxed: "When pregnancy is detected, discontinue trandolapril and verapamil hydrochloride extended-release tablets as soon as possible. • Drugs that act directly on the renin-angiotensin system can cause injury and death to the developing fetus ( [FDA]",
    adult: [{ ind: "Hypertension", text: "One tablet daily (1/240 to 4/240 mg)." }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("aspirin-dipyridamole", {
  inn: "Aspirin + extended-release dipyridamole", atc: "B01AC30", cls: "Antiplatelet combination", risk: "Standard",
  linked: ["aspirin", "dipyridamole", "clopidogrel"],
  forms: ["Capsules aspirin 25 mg (immediate release) / dipyridamole 200 mg (extended release) [FDA]."],
  moa: "COX-1 inhibition by aspirin plus phosphodiesterase/adenosine-uptake inhibition by dipyridamole [FDA].",
  pk: ["Twice daily [FDA].", COMBO],
  ind: { adult: ["Reduce the risk of stroke after a TIA or completed ischaemic stroke due to thrombosis [FDA]."], paed: ["Not recommended (Reye syndrome risk with aspirin) [UNVERIFIED-KNOWLEDGE]."] },
  adult: [["Secondary stroke prevention", "1 capsule twice daily (morning and evening), swallowed whole, with or without food [FDA]."], ["Intolerable headache at start", "1 capsule at bedtime plus low-dose aspirin in the morning; return to twice daily within a week [FDA]."], ["Not interchangeable", "Do not substitute the separate components [FDA]."]],
  paed: { tiers: ["Not recommended [UNVERIFIED-KNOWLEDGE]."], transition: "Adults.", calcNote: "Fixed capsule; no calculator." },
  adj: { renal: "Avoid in severe renal insufficiency [FDA].", hepatic: "Avoid in severe hepatic insufficiency [FDA]." },
  tox: { human: "Salicylate toxicity; hypotension and flushing from dipyridamole [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "Supportive; manage salicylate toxicity [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Hypersensitivity to any ingredient [FDA].", "Allergy to NSAIDs [FDA].", "Asthma, rhinitis and nasal polyps syndrome [FDA]."],
  ae: { common: ["Headache, dyspepsia, abdominal pain, nausea, diarrhoea (> 10%) [FDA]."], serious: ["Bleeding including GI and intracranial [FDA]", "Chest pain in coronary disease (dipyridamole) [UNVERIFIED-KNOWLEDGE]"] },
  monitor: ["Bleeding; stop 48 h before IV dipyridamole/adenosine stress tests [FDA]."],
  local: notBT(),
  calc: [],
  sources: [FDA("Aspirin and extended-release dipyridamole capsules 25/200 mg (generic of AGGRENOX)", "a6e652e1-b2e4-47ba-bed2-c5e902f8b8f1", "2026-08-19"), NEML_SRC],
  dose: { tagline: "Aspirin 25 mg + ER dipyridamole 200 mg — 1 capsule twice daily after TIA/ischaemic stroke; headache common early.",
    adult: [{ ind: "Secondary stroke prevention", text: "1 capsule twice daily." }],
    child: [{ ind: "—", text: "Not recommended." }] }
});

/*NEXT*/
})();
