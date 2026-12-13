/* Clinical Disease Guide — Drug monograph database, batch CU-95 (13 Dec 2026): see FDB_M records below — current FDA labels (DailyMed set IDs).
   Sources: current FDA labels (DailyMed set IDs) — fixed-dose combination products; shown in the A–Z via fdbExtra.
   Same rules as js/fdb-a2.js. Uses FDB_M from js/fdb-a2.js (must load after it). */
(function () { // CU-95 scope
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

FDB_M("benazepril-hydrochlorothiazide", {
  inn: "Benazepril + hydrochlorothiazide", atc: "C09BA07", cls: "ACE inhibitor + thiazide (fixed-dose combination)", risk: "Standard",
  linked: ["benazepril", "hydrochlorothiazide", "amlodipine-benazepril"],
  forms: ["Tablets (benazepril/HCTZ) 5/6.25, 10/12.5, 20/12.5, 20/25 mg [FDA]."],
  moa: "ACE inhibition plus thiazide diuresis [FDA].",
  pk: ["Once daily [FDA].", COMBO],
  ind: { adult: ["Hypertension — not for initial therapy [FDA]."], paed: ["Not established [FDA]."] },
  adult: [["Switch therapy", "Usual start 10/12.5 mg once daily if not controlled on benazepril or HCTZ alone; increase after 2–3 weeks; max 20/25 mg [FDA]."], ["Replacement", "May substitute for the titrated components [FDA]."]],
  paed: { tiers: ["Not established [FDA]."], transition: "Adults.", calcNote: "Tablet strengths; no calculator." },
  adj: { renal: "CrCl ≤ 30: not established; no change for mild–moderate [FDA].", preg: "Stop as soon as pregnancy is detected [FDA]." },
  tox: { human: "Hypotension [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "Supportive [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Anuria [FDA].", "Hypersensitivity to benazepril, any ACE inhibitor, HCTZ or sulfonamides [FDA].", "History of angioedema; aliskiren in diabetes; within 36 h of sacubitril/valsartan [FDA]."],
  ae: { common: ["Cough (1%), dizziness (1%), headache, fatigue (reasons for stopping) [FDA]."], serious: ["Head-and-neck and intestinal angioedema; anaphylactoid reactions [FDA]", "Hypotension, hyperkalaemia, renal impairment [FDA]"] },
  monitor: ["BP, potassium, creatinine [UNVERIFIED-KNOWLEDGE]."],
  local: notBT(),
  calc: [],
  sources: [FDA("Benazepril hydrochloride and hydrochlorothiazide tablets (generic of LOTENSIN HCT) — Aurobindo", "57da293d-3b09-4498-bafa-9e0b1bbb5c4f", "2026-11-27"), NEML_SRC],
  dose: { tagline: "ACE inhibitor + thiazide — usually 10/12.5 mg once daily, max 20/25 mg; stop in pregnancy.",
    boxedTitle: "Fetal toxicity", boxed: "When pregnancy is detected, discontinue benazepril hydrochloride and hydrochlorothiazide as soon as possible. Drugs that act directly on the renin-angiotensin system can cause injury and death to the developing fetus ( [FDA]",
    adult: [{ ind: "Hypertension", text: "10/12.5 mg once daily → max 20/25 mg." }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("quinapril-hydrochlorothiazide", {
  inn: "Quinapril + hydrochlorothiazide", atc: "C09BA06", cls: "ACE inhibitor + thiazide (fixed-dose combination)", risk: "Standard",
  linked: ["quinapril", "hydrochlorothiazide"],
  forms: ["Tablets (quinapril/HCTZ) 10/12.5, 20/12.5, 20/25 mg [FDA]."],
  moa: "ACE inhibition plus thiazide diuresis [FDA].",
  pk: ["Once daily [FDA].", COMBO],
  ind: { adult: ["Hypertension — not for initial therapy [FDA]."], paed: ["Not established [FDA]."] },
  adult: [["Switch from monotherapy", "10/12.5 or 20/12.5 mg once daily; adjust by response; raise HCTZ only after 2–3 weeks [FDA]."], ["Controlled on HCTZ 25 mg with potassium loss", "May switch to 10/12.5 or 20/12.5 mg [FDA]."]],
  paed: { tiers: ["Not established [FDA]."], transition: "Adults.", calcNote: "Tablet strengths; no calculator." },
  adj: { renal: "Not recommended if CrCl < 30 (thiazide ineffective) [UNVERIFIED-KNOWLEDGE].", preg: "Stop as soon as pregnancy is detected [FDA]." },
  tox: { human: "Hypotension [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "Supportive [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Hypersensitivity to quinapril or HCTZ [FDA].", "Angioedema with previous ACE inhibitor [FDA].", "With a neprilysin inhibitor (e.g. sacubitril); aliskiren in diabetes; anuria [FDA]."],
  ae: { common: ["Cough (1%), headache (0.7%) led to stopping [FDA]."], serious: ["Angioedema; anaphylactoid reactions [FDA]", "Hypotension, hyperkalaemia [FDA]"] },
  monitor: ["BP, potassium, creatinine [UNVERIFIED-KNOWLEDGE]."],
  local: notBT(),
  calc: [],
  sources: [FDA("Quinapril and hydrochlorothiazide tablets (generic of ACCURETIC) — Aurobindo", "50a58159-9572-4445-9859-b392632597da", "2024-04-28"), NEML_SRC],
  dose: { tagline: "ACE inhibitor + thiazide — 10/12.5 or 20/12.5 mg once daily after failure of one agent.",
    boxedTitle: "Fetal toxicity", boxed: "When pregnancy is detected, discontinue quinapril and hydrochlorothiazide as soon as possible. Drugs that act directly on the renin-angiotensin system can cause injury and death to the developing fetus. [FDA]",
    adult: [{ ind: "Hypertension", text: "10/12.5 or 20/12.5 mg once daily; max 20/25 mg tablet." }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("metoprolol-hydrochlorothiazide", {
  inn: "Metoprolol tartrate + hydrochlorothiazide", atc: "C07BB02", cls: "β1-selective blocker + thiazide (fixed-dose combination)", risk: "Standard",
  linked: ["metoprolol", "hydrochlorothiazide"],
  forms: ["Tablets (metoprolol tartrate/HCTZ) 50/25, 100/25, 100/50 mg [FDA]."],
  moa: "β1-blockade plus thiazide diuresis [FDA].",
  pk: ["Take with or right after meals; once-daily dosing may not cover the full interval — divide if needed [FDA].", COMBO],
  ind: { adult: ["Hypertension — not for initial therapy (titrate the components first) [FDA]."], paed: ["Not established [FDA]."] },
  adult: [["Hypertension", "After titrating the components: metoprolol usually 100 mg/day (single or divided), HCTZ 12.5–50 mg/day; do not exceed HCTZ 50 mg/day [FDA]."], ["Stopping", "Avoid abrupt cessation (angina/MI risk) [FDA]."]],
  paed: { tiers: ["Not established [FDA]."], transition: "Adults.", calcNote: "Tablet strengths; no calculator." },
  adj: { renal: "Monitor electrolytes and creatinine [FDA].", hepatic: "Metoprolol accumulates — caution [UNVERIFIED-KNOWLEDGE]." },
  tox: { human: "Bradycardia, hypotension, bronchospasm, heart failure [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "Atropine, glucagon, supportive [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Cardiogenic shock or decompensated heart failure [FDA].", "Sinus bradycardia, sick sinus syndrome, > 1st-degree block without pacemaker [FDA].", "Anuria; hypersensitivity to components or sulfonamides [FDA]."],
  ae: { common: ["Fatigue, dizziness [UNVERIFIED-KNOWLEDGE]."], serious: ["Worsening angina/MI on abrupt stopping [FDA]", "Worsening heart failure or AV block [FDA]", "Bronchospasm; masked hypoglycaemia [FDA]"] },
  monitor: ["Pulse, BP, electrolytes, creatinine, glucose [FDA]."],
  local: notBT(),
  calc: [],
  sources: [FDA("Metoprolol tartrate and hydrochlorothiazide tablets (generic of LOPRESSOR HCT) — Mylan", "b6cf0f43-8dc3-4535-b651-daf1f9e0336c", "2026-09-15"), NEML_SRC],
  dose: { tagline: "β-blocker + thiazide tablet for patients already titrated on both — with meals; HCTZ max 50 mg/day; do not stop abruptly.",
    adult: [{ ind: "Hypertension", text: "50/25 to 100/50 mg daily (single or divided)." }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("atenolol-chlorthalidone", {
  inn: "Atenolol + chlortalidone", atc: "C07CB03", cls: "β1-selective blocker + thiazide-like diuretic (fixed-dose combination)", risk: "Standard",
  linked: ["atenolol", "chlortalidone"],
  forms: ["Tablets (atenolol/chlortalidone) 50/25, 100/25 mg [FDA]."],
  moa: "β1-blockade plus thiazide-like diuresis [FDA].",
  pk: ["Once daily; atenolol is renally excreted [FDA].", COMBO],
  ind: { adult: ["Hypertension — not for initial therapy [FDA]."], paed: ["Not established [FDA]."] },
  adult: [["Hypertension", "One 50/25 mg tablet once daily; increase to 100/25 mg once daily if needed [FDA]."], ["Adding another agent", "Start it at 50% of its usual dose [FDA]."]],
  paed: { tiers: ["Not established [FDA]."], transition: "Adults.", calcNote: "Tablet strengths; no calculator." },
  adj: { renal: "Adjust in severe renal impairment (atenolol): CrCl 15–35 max atenolol 50 mg/day; < 15 max 50 mg every other day [UNVERIFIED-KNOWLEDGE]." },
  tox: { human: "Bradycardia, hypotension, heart failure, bronchospasm [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "Atropine, glucagon; haemodialysis removes atenolol [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Sinus bradycardia; heart block > 1st degree; cardiogenic shock; overt cardiac failure [FDA].", "Anuria; hypersensitivity to the product or sulfonamides [FDA]."],
  ae: { common: ["Usually mild and transient; as for each component (bradycardia, cold extremities, dizziness, fatigue) [FDA]."], serious: ["Heart failure; angina/MI on abrupt stopping [FDA]", "Hypokalaemia, hyperuricaemia [UNVERIFIED-KNOWLEDGE]"] },
  monitor: ["Pulse, BP, electrolytes, creatinine [UNVERIFIED-KNOWLEDGE]."],
  local: notBT(),
  calc: [],
  sources: [FDA("Atenolol and chlorthalidone tablets (generic of TENORETIC) — Marlex", "db22ff31-52f6-9024-e053-2995a90af8b3", "2026-10-27"), NEML_SRC],
  dose: { tagline: "β-blocker + chlortalidone — 50/25 mg once daily, then 100/25 mg; reduce in severe renal impairment.",
    adult: [{ ind: "Hypertension", text: "50/25 mg once daily → 100/25 mg." }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("triamterene-hydrochlorothiazide", {
  inn: "Triamterene + hydrochlorothiazide", atc: "C03EA01", cls: "Potassium-sparing diuretic + thiazide (fixed-dose combination)", risk: "Standard",
  linked: ["triamterene", "hydrochlorothiazide", "amiloride-hydrochlorothiazide", "spironolactone-hydrochlorothiazide"],
  forms: ["Capsules (triamterene/HCTZ) 37.5/25, 50/25 mg; tablets 37.5/25, 75/50 mg [FDA]."],
  moa: "Thiazide natriuresis with triamterene blocking distal sodium channels to limit potassium loss [FDA].",
  pk: ["Once daily [FDA].", COMBO],
  ind: { adult: ["Hypertension or oedema in patients who develop hypokalaemia on HCTZ alone, or where hypokalaemia must be avoided [FDA]."], paed: ["Not established [UNVERIFIED-KNOWLEDGE]."] },
  adult: [["Usual dose", "1–2 capsules (37.5/25 mg) once daily with potassium monitoring [FDA]."]],
  paed: { tiers: ["Not established [UNVERIFIED-KNOWLEDGE]."], transition: "Adults.", calcNote: "Capsule/tablet strengths; no calculator." },
  adj: { renal: "Contraindicated in anuria, acute or chronic renal insufficiency or significant impairment [FDA].", preg: "Use only if clearly needed [UNVERIFIED-KNOWLEDGE]." },
  tox: { human: "Electrolyte imbalance, hyperkalaemia, hypotension [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "Treat hyperkalaemia; supportive [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Other potassium-sparing agents (spironolactone, amiloride, triamterene) or potassium supplements/salt substitutes [FDA].", "Hyperkalaemia; anuria; renal insufficiency [FDA].", "Hypersensitivity to either component or sulfonamides [FDA]."],
  ae: { common: ["Muscle cramps, nausea, dizziness, rash, photosensitivity [FDA]."], serious: ["Hyperkalaemia ≥ 5.5 mEq/L [FDA]", "Anaphylaxis, arrhythmia, renal stones [FDA]"] },
  monitor: ["Serum potassium before and regularly; creatinine [FDA]."],
  local: notBT(),
  calc: [],
  sources: [FDA("Triamterene and hydrochlorothiazide capsules (generic of DYAZIDE)", "1fff8245-2b65-4ab1-aaa2-6bbbc6ac5fe8", "2026-10-19"), NEML_SRC],
  dose: { tagline: "Potassium-sparing diuretic combination — 1–2 capsules (37.5/25 mg) once daily; watch potassium closely.",
    boxedTitle: "Hyperkalaemia", boxed: "Hyperkalemia Abnormal elevation of serum potassium levels (greater than or equal to 5.5 mEq/liter) can occur with all potassium-sparing diuretic combinations, including triamterene and hydrochlorothiazide capsules. Hyperkalemia is more likely to occur in patients with renal impairment and diabetes (even without evidence of renal impairment) and in the elderly or severely ill. Since uncorrected hyperkalemia may be fatal, serum potassium levels must be monitored at frequent intervals especially in patients first receiving triamterene and hydrochlorothiazide capsules, when dosages are changed, or with any illness that may influence renal function. [FDA]",
    adult: [{ ind: "Hypertension / oedema with hypokalaemia risk", text: "1–2 capsules once daily." }],
    child: [{ ind: "—", text: "Not established." }] }
});

/*NEXT*/
})();
