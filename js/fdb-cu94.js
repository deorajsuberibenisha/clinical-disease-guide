/* Clinical Disease Guide — Drug monograph database, batch CU-94 (13 Dec 2026): see FDB_M records below — current FDA labels (DailyMed set IDs).
   Sources: current FDA labels (DailyMed set IDs) — fixed-dose combination products; shown in the A–Z via fdbExtra.
   Same rules as js/fdb-a2.js. Uses FDB_M from js/fdb-a2.js (must load after it). */
(function () { // CU-94 scope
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

FDB_M("candesartan-hydrochlorothiazide", {
  inn: "Candesartan cilexetil + hydrochlorothiazide", atc: "C09DA06", cls: "ARB + thiazide (fixed-dose combination)", risk: "Standard",
  linked: ["candesartan", "hydrochlorothiazide"],
  forms: ["Tablets (candesartan/HCTZ) 16/12.5, 32/12.5, 32/25 mg [FDA]."],
  moa: "AT1-receptor blockade plus thiazide diuresis [FDA].",
  pk: ["Maximal effect within 4 weeks of a dose [FDA].", COMBO],
  ind: { adult: ["Hypertension — not for initial therapy [FDA]."], paed: ["Not established [FDA]."] },
  adult: [["Not controlled on HCTZ 25 mg (or hypokalaemia on it)", "16/12.5 mg once daily [FDA]."], ["Not controlled on candesartan 32 mg", "32/12.5 mg, then 32/25 mg once daily [FDA]."], ["Hepatic impairment (moderate–severe)", "Not recommended for initiation [FDA]."]],
  paed: { tiers: ["Not established [FDA]."], transition: "Adults.", calcNote: "Tablet strengths; no calculator." },
  adj: { renal: "CrCl < 30: no dosing recommendation can be given [FDA].", hepatic: "Not for initiation in moderate–severe impairment [FDA].", preg: "Stop as soon as pregnancy is detected [FDA]." },
  tox: { human: "Hypotension, electrolyte loss [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "Supportive [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Hypersensitivity to candesartan, HCTZ or sulfonamide-derived drugs [FDA].", "Anuria [FDA].", "Aliskiren in patients with diabetes [FDA]."],
  ae: { common: ["URTI, back pain, dizziness, headache (older label) [UNVERIFIED-KNOWLEDGE]."], serious: ["Hypotension in volume depletion; renal impairment; hyperkalaemia [FDA]", "Fetal toxicity [FDA]"] },
  monitor: ["BP, electrolytes, creatinine [UNVERIFIED-KNOWLEDGE]."],
  local: notBT(),
  calc: [],
  sources: [FDA("ATACAND HCT (candesartan cilexetil-hydrochlorothiazide) tablets — ANI", "d91152c4-66ba-466f-b4f9-0da628d42b1d", "2025-12-22"), NEML_SRC],
  dose: { tagline: "ARB + thiazide tablet — 16/12.5, 32/12.5 or 32/25 mg once daily after failure of one agent.",
    boxedTitle: "Fetal toxicity", boxed: "When pregnancy is detected, discontinue ATACAND HCT as soon as possible. • Drugs that act directly on the renin-angiotensin system can cause injury and death to the developing fetus. [FDA]",
    adult: [{ ind: "Hypertension", text: "16/12.5 → 32/12.5 → 32/25 mg once daily." }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("azilsartan-chlorthalidone", {
  inn: "Azilsartan medoxomil + chlortalidone", atc: "C09DA09", cls: "ARB + thiazide-like diuretic (fixed-dose combination)", risk: "Standard",
  linked: ["azilsartan-medoxomil", "chlortalidone"],
  forms: ["Tablets (azilsartan/chlortalidone) 40/12.5, 40/25 mg [FDA]."],
  moa: "AT1-receptor blockade plus thiazide-like diuresis [FDA].",
  pk: ["Most effect within 1–2 weeks [FDA].", COMBO],
  ind: { adult: ["Hypertension, including initial therapy when several drugs are likely needed [FDA]."], paed: ["Not established < 18 years [FDA]."] },
  adult: [["Hypertension", "40/12.5 mg once daily; increase to 40/25 mg after 2–4 weeks if needed (max) [FDA]."], ["Before starting", "Replace volume in volume-depleted patients [FDA]."]],
  paed: { tiers: ["Not established [FDA]."], transition: "Adults.", calcNote: "Tablet strengths; no calculator." },
  adj: { renal: "eGFR < 30: safety not established; no change for mild–moderate [FDA].", preg: "Stop as soon as pregnancy is detected [FDA]." },
  tox: { human: "Hypotension [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "Supportive [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Anuria [FDA].", "Aliskiren-containing products in patients with diabetes [FDA]."],
  ae: { common: ["Dizziness, fatigue (older label summary) [UNVERIFIED-KNOWLEDGE]."], serious: ["Excess hypotension in volume/salt depletion [FDA]", "Renal failure with renal artery stenosis [FDA]", "Hypokalaemia, hyperuricaemia [FDA]"] },
  monitor: ["Renal function, electrolytes [FDA]."],
  local: notBT(),
  calc: [],
  sources: [FDA("EDARBYCLOR (azilsartan medoxomil and chlorthalidone) tablets — Azurity", "e60f795b-fce3-4361-aa03-f143451689d1", "2022-07-01"), NEML_SRC],
  dose: { tagline: "ARB + chlortalidone tablet — 40/12.5 mg once daily, max 40/25 mg; stop in pregnancy.",
    boxedTitle: "Fetal toxicity", boxed: "When pregnancy is detected, discontinue Edarbyclor as soon as possible. Drugs that act directly on the renin-angiotensin system can cause injury and death to the developing fetus. [FDA]",
    adult: [{ ind: "Hypertension", text: "40/12.5 mg once daily → max 40/25 mg." }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("bisoprolol-hydrochlorothiazide", {
  inn: "Bisoprolol fumarate + hydrochlorothiazide", atc: "C07BB07", cls: "β1-selective blocker + thiazide (fixed-dose combination)", risk: "Standard",
  linked: ["bisoprolol", "hydrochlorothiazide"],
  forms: ["Tablets (bisoprolol/HCTZ) 2.5/6.25, 5/6.25, 10/6.25 mg [FDA]."],
  moa: "β1-blockade plus thiazide diuresis; low-dose pairing limits dose-dependent effects [FDA].",
  pk: ["Once daily [FDA].", COMBO],
  ind: { adult: ["Hypertension, including initial therapy [FDA]."], paed: ["Not established [FDA]."] },
  adult: [["Initial therapy", "2.5/6.25 mg once daily; titrate at 14-day intervals up to 20/12.5 mg (two 10/6.25 tablets) once daily [FDA]."], ["Switch", "If not controlled on bisoprolol 2.5–20 mg, or controlled on HCTZ 50 mg with potassium loss [FDA]."], ["Stopping", "Withdraw gradually over about 2 weeks [UNVERIFIED-KNOWLEDGE]."]],
  paed: { tiers: ["Not established [FDA]."], transition: "Adults.", calcNote: "Tablet strengths; no calculator." },
  adj: { renal: "Caution in renal impairment (both components accumulate) [UNVERIFIED-KNOWLEDGE].", preg: "Avoid unless needed [UNVERIFIED-KNOWLEDGE]." },
  tox: { human: "Bradycardia, hypotension, bronchospasm, hypoglycaemia [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "Atropine, glucagon, supportive [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Cardiogenic shock, overt cardiac failure, 2nd/3rd-degree AV block, marked sinus bradycardia [FDA].", "Anuria; hypersensitivity to either component or sulfonamide-derived drugs [FDA]."],
  ae: { common: ["Dizziness, fatigue (dose-dependent bradycardia, diarrhoea, asthenia with bisoprolol) [FDA]."], serious: ["Heart failure; exacerbation of angina on abrupt stopping [FDA]", "Bronchospasm; masked hypoglycaemia; electrolyte loss [FDA]"] },
  monitor: ["Pulse, BP, electrolytes [UNVERIFIED-KNOWLEDGE]."],
  local: notBT(),
  calc: [],
  sources: [FDA("Bisoprolol fumarate and hydrochlorothiazide tablets (generic of ZIAC)", "53221419-204c-40a2-9ec3-8e4b994dd39d", "2026-12-01"), NEML_SRC],
  dose: { tagline: "Low-dose β-blocker + thiazide — start 2.5/6.25 mg once daily, titrate every 14 days to max 20/12.5 mg.",
    adult: [{ ind: "Hypertension (incl. first-line)", text: "2.5/6.25 mg once daily → max two 10/6.25 tablets." }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("lisinopril-hydrochlorothiazide", {
  inn: "Lisinopril + hydrochlorothiazide", atc: "C09BA03", cls: "ACE inhibitor + thiazide (fixed-dose combination)", risk: "Standard",
  linked: ["lisinopril", "hydrochlorothiazide"],
  forms: ["Tablets (lisinopril/HCTZ) 10/12.5, 20/12.5, 20/25 mg [FDA]."],
  moa: "ACE inhibition plus thiazide diuresis; lisinopril blunts thiazide hypokalaemia [FDA].",
  pk: ["Once daily [FDA].", COMBO],
  ind: { adult: ["Hypertension — not for initial therapy [FDA]."], paed: ["Not established [FDA]."] },
  adult: [["Switch from monotherapy", "10/12.5 or 20/12.5 mg once daily depending on current dose; raise HCTZ only after 2–3 weeks [FDA]."], ["Controlled on HCTZ 25 mg with potassium loss", "May switch to the combination [FDA]."]],
  paed: { tiers: ["Not established [FDA]."], transition: "Adults.", calcNote: "Tablet strengths; no calculator." },
  adj: { renal: "Usual regimens if CrCl > 30; loop diuretics preferred below [UNVERIFIED-KNOWLEDGE].", preg: "Stop as soon as pregnancy is detected [FDA]." },
  tox: { human: "Hypotension, electrolyte loss [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "Supportive [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Hypersensitivity to the product [FDA].", "Angioedema with previous ACE inhibitor; hereditary or idiopathic angioedema [FDA].", "Anuria; sulfonamide hypersensitivity [FDA].", "Aliskiren in diabetes; within 36 h of sacubitril/valsartan [FDA]."],
  ae: { common: ["Dizziness, headache, cough, fatigue [UNVERIFIED-KNOWLEDGE]."], serious: ["Head-and-neck and intestinal angioedema; anaphylactoid reactions [FDA]", "Hypotension, hyperkalaemia, renal impairment [FDA]"] },
  monitor: ["BP, potassium, creatinine [UNVERIFIED-KNOWLEDGE]."],
  local: notBT(),
  calc: [],
  sources: [FDA("ZESTORETIC (lisinopril and hydrochlorothiazide) tablets — Almatica", "0d3a966f-f937-05a8-a90f-5aa52ebbd613", "2025-03-31"), NEML_SRC],
  dose: { tagline: "ACE inhibitor + thiazide tablet — 10/12.5 or 20/12.5 mg once daily after failure of one agent; stop in pregnancy.",
    boxedTitle: "Fetal toxicity", boxed: "When pregnancy is detected, discontinue ZESTORETIC as soon as possible. Drugs that act directly on the renin-angiotensin system can cause injury and death to the developing fetus. [FDA]",
    adult: [{ ind: "Hypertension", text: "10/12.5 or 20/12.5 mg once daily; titrate by response." }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("enalapril-hydrochlorothiazide", {
  inn: "Enalapril maleate + hydrochlorothiazide", atc: "C09BA02", cls: "ACE inhibitor + thiazide (fixed-dose combination)", risk: "Standard",
  linked: ["enalapril", "hydrochlorothiazide"],
  forms: ["Tablets (enalapril/HCTZ) 5/12.5, 10/25 mg [FDA]."],
  moa: "ACE inhibition plus thiazide diuresis [FDA].",
  pk: ["Once daily [FDA].", COMBO],
  ind: { adult: ["Hypertension — not for initial therapy [FDA]."], paed: ["Not established [FDA]."] },
  adult: [["Switch from monotherapy", "5/12.5 or 10/25 mg once daily; raise HCTZ only after 2–3 weeks [FDA]."], ["Maximum", "Not more than four 5/12.5 tablets or two 10/25 tablets daily [FDA]."]],
  paed: { tiers: ["Not established [FDA]."], transition: "Adults.", calcNote: "Tablet strengths; no calculator." },
  adj: { renal: "Usual regimens if CrCl > 30 [UNVERIFIED-KNOWLEDGE].", preg: "Stop as soon as pregnancy is detected [FDA]." },
  tox: { human: "Hypotension [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "Supportive [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Hypersensitivity to any component [FDA].", "Angioedema with previous ACE inhibitor; hereditary or idiopathic angioedema [FDA].", "Anuria; sulfonamide hypersensitivity [FDA].", "Aliskiren in diabetes; within 36 h of sacubitril/valsartan [FDA]."],
  ae: { common: ["Dizziness, headache, fatigue, cough [UNVERIFIED-KNOWLEDGE]."], serious: ["Syncope (1.3%); hypotension in salt/volume depletion [FDA]", "Angioedema [FDA]"] },
  monitor: ["BP, potassium, creatinine [UNVERIFIED-KNOWLEDGE]."],
  local: notBT(),
  calc: [],
  sources: [FDA("Enalapril maleate and hydrochlorothiazide tablets (generic of VASERETIC) — Sun", "7cb92cf2-46f2-4379-937c-168d230e43a4", "2026-11-11"), NEML_SRC],
  dose: { tagline: "ACE inhibitor + thiazide tablet — 5/12.5 or 10/25 mg once daily; max enalapril 20 mg / HCTZ 50 mg a day.",
    boxedTitle: "Fetal toxicity", boxed: "When pregnancy is detected, discontinue enalapril maleate and hydrochlorothiazide as soon as possible. Drugs that act directly on the renin-angiotensin system can cause injury and death to the developing fetus. [FDA]",
    adult: [{ ind: "Hypertension", text: "5/12.5 or 10/25 mg once daily; max 20/50 mg daily." }],
    child: [{ ind: "—", text: "Not established." }] }
});

/*NEXT*/
})();
