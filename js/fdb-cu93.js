/* Clinical Disease Guide — Drug monograph database, batch CU-93 (13 Dec 2026): see FDB_M records below — current FDA labels (DailyMed set IDs).
   Sources: current FDA labels (DailyMed set IDs) — fixed-dose combination products; shown in the A–Z via fdbExtra.
   Same rules as js/fdb-a2.js. Uses FDB_M from js/fdb-a2.js (must load after it). */
(function () { // CU-93 scope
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

FDB_M("olmesartan-amlodipine-hydrochlorothiazide", {
  inn: "Olmesartan medoxomil + amlodipine + hydrochlorothiazide", atc: "C09DX03", cls: "ARB + CCB + thiazide (fixed-dose combination)", risk: "Standard",
  linked: ["olmesartan-medoxomil", "amlodipine", "hydrochlorothiazide", "amlodipine-olmesartan", "olmesartan-hydrochlorothiazide"],
  forms: ["Tablets (olmesartan/amlodipine/HCTZ) 20/5/12.5, 40/5/12.5, 40/5/25, 40/10/12.5, 40/10/25 mg [FDA]."],
  moa: "AT1 blockade + calcium-channel blockade + thiazide diuresis [FDA].",
  pk: ["Once daily [FDA].", COMBO],
  ind: { adult: ["Hypertension, alone or with other antihypertensives [FDA]."], paed: ["Not established [FDA]."] },
  adult: [["Hypertension", "One tablet once daily, dose chosen from previous therapy; increase at 2-week intervals as needed; max 40/10/25 mg [FDA]."]],
  paed: { tiers: ["Not established [FDA]."], transition: "Adults.", calcNote: "Tablet strengths; no calculator." },
  adj: { renal: "Avoid if CrCl ≤ 30 [FDA].", preg: "Stop as soon as pregnancy is detected [FDA]." },
  tox: { human: "Hypotension, electrolyte loss [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "Supportive [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Anuria [FDA].", "Hypersensitivity to any component or to sulfonamide-derived drugs [FDA].", "Aliskiren in patients with diabetes [FDA]."],
  ae: { common: ["Dizziness, peripheral oedema, headache, fatigue, nasopharyngitis, muscle spasm, nausea, URTI, diarrhoea, UTI, joint swelling (≥ 2%) [FDA]."], serious: ["Hypotension (correct volume first) [FDA]", "Worsening angina/MI on starting or increasing a CCB [FDA]", "SLE flare, electrolyte imbalance (HCTZ) [FDA]"] },
  monitor: ["BP, potassium, sodium, creatinine [FDA]."],
  local: notBT(),
  calc: [],
  sources: [FDA("TRIBENZOR (olmesartan medoxomil, amlodipine, hydrochlorothiazide) tablets — Cosette", "2f56d0bc-236b-41a0-9fc0-21cdfea8d890", "2023-07-12"), NEML_SRC],
  dose: { tagline: "Triple tablet (ARB + CCB + thiazide) — once daily, titrate every 2 weeks to max 40/10/25 mg; avoid if CrCl ≤ 30.",
    boxedTitle: "Fetal toxicity", boxed: "When pregnancy is detected, discontinue Tribenzor as soon as possible. Drugs that act directly on the renin-angiotensin system (RAS) can cause injury and death to the developing fetus. [FDA]",
    adult: [{ ind: "Hypertension", text: "One tablet once daily; max 40/10/25 mg." }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("telmisartan-amlodipine", {
  inn: "Telmisartan + amlodipine", atc: "C09DB04", cls: "ARB + CCB (fixed-dose combination)", risk: "Standard",
  linked: ["telmisartan", "amlodipine", "telmisartan-hydrochlorothiazide"],
  forms: ["Tablets (telmisartan/amlodipine) 40/5, 40/10, 80/5, 80/10 mg [FDA]."],
  moa: "AT1-receptor blockade plus calcium-channel blockade [FDA].",
  pk: ["Most effect within 2 weeks, maximal after 4 weeks [FDA].", COMBO],
  ind: { adult: ["Hypertension, alone or with other antihypertensives, including initial therapy when several drugs are likely needed [FDA]."], paed: ["Not established [FDA]."] },
  adult: [["Hypertension", "Telmisartan 20–80 mg and amlodipine 2.5–10 mg are each effective; one tablet once daily, increase after ≥ 2 weeks; max 80/10 mg [FDA]."], ["Hepatic or severe renal impairment", "Titrate slowly [FDA]."]],
  paed: { tiers: ["Not established [FDA]."], transition: "Adults.", calcNote: "Tablet strengths; no calculator." },
  adj: { renal: "Severe impairment: titrate slowly [FDA].", hepatic: "Titrate slowly [FDA].", preg: "Stop as soon as pregnancy is detected; do not breastfeed [FDA]." },
  tox: { human: "Hypotension [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "Supportive [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Hypersensitivity (e.g. anaphylaxis, angioedema) to telmisartan, amlodipine or components [FDA].", "Aliskiren in patients with diabetes [FDA]."],
  ae: { common: ["Peripheral oedema, dizziness, hypotension (leading reasons for stopping) [FDA]."], serious: ["Symptomatic hypotension, esp. severe aortic stenosis [FDA]", "Worsening heart failure [FDA]", "Fetal toxicity [FDA]"] },
  monitor: ["BP, potassium, creatinine [UNVERIFIED-KNOWLEDGE]."],
  local: notBT(),
  calc: [],
  sources: [FDA("Telmisartan and amlodipine tablets (generic of TWYNSTA) — Alembic", "15b438b4-4874-43f4-a50a-4e6f3e5530ac", "2026-10-26"), NEML_SRC],
  dose: { tagline: "ARB + CCB tablet — once daily, titrate after ≥ 2 weeks to max 80/10 mg; stop in pregnancy.",
    boxedTitle: "Fetal toxicity", boxed: "When pregnancy is detected, discontinue telmisartan and amlodipine tablets as soon as possible. Drugs that act directly on the renin-angiotensin system can cause injury and death to the developing fetus. [FDA]",
    adult: [{ ind: "Hypertension", text: "One tablet once daily; max 80/10 mg." }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("telmisartan-hydrochlorothiazide", {
  inn: "Telmisartan + hydrochlorothiazide", atc: "C09DA07", cls: "ARB + thiazide (fixed-dose combination)", risk: "Standard",
  linked: ["telmisartan", "hydrochlorothiazide", "telmisartan-amlodipine"],
  forms: ["Tablets (telmisartan/HCTZ) 40/12.5, 80/12.5, 80/25 mg [FDA]."],
  moa: "AT1-receptor blockade plus thiazide diuresis [FDA].",
  pk: ["Once daily [FDA].", COMBO],
  ind: { adult: ["Hypertension — not for initial therapy [FDA]."], paed: ["Not established [FDA]."] },
  adult: [["Not controlled on telmisartan 80 mg, or on HCTZ 25 mg (or hypokalaemia on it)", "80/12.5 mg once daily; titrate to 160/25 mg (two tablets) after 2–4 weeks if needed [FDA]."], ["Biliary obstruction or hepatic insufficiency", "Start 40/12.5 mg [FDA]."]],
  paed: { tiers: ["Not established [FDA]."], transition: "Adults.", calcNote: "Tablet strengths; no calculator." },
  adj: { renal: "Severe renal impairment: use not recommended [FDA].", hepatic: "Start 40/12.5 mg [FDA].", preg: "Stop as soon as pregnancy is detected [FDA]." },
  tox: { human: "Hypotension, electrolyte loss [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "Supportive [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Hypersensitivity to any component [FDA].", "Anuria [FDA].", "Aliskiren in patients with diabetes [FDA]."],
  ae: { common: ["URTI, dizziness, sinusitis, diarrhoea, fatigue, flu-like symptoms, nausea (≥ 2%) [FDA]."], serious: ["Hypotension; renal impairment; hyperkalaemia or hypokalaemia [FDA]", "Acute myopia and secondary angle-closure glaucoma [FDA]"] },
  monitor: ["BP, electrolytes, creatinine [FDA]."],
  local: notBT(),
  calc: [],
  sources: [FDA("MICARDIS HCT (telmisartan and hydrochlorothiazide) tablets — Boehringer Ingelheim", "b078dae2-664d-4144-847a-3b9d9b557402", "2026-11-16"), NEML_SRC],
  dose: { tagline: "ARB + thiazide tablet — usually 80/12.5 mg once daily, up to 160/25 mg; 40/12.5 mg in hepatic impairment.",
    boxedTitle: "Fetal toxicity", boxed: "When pregnancy is detected, discontinue MICARDIS HCT as soon as possible. Drugs that act directly on the renin-angiotensin system can cause injury and death to the developing fetus. [FDA]",
    adult: [{ ind: "Hypertension not controlled on one agent", text: "80/12.5 mg once daily → max 160/25 mg." }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("valsartan-hydrochlorothiazide", {
  inn: "Valsartan + hydrochlorothiazide", atc: "C09DA03", cls: "ARB + thiazide (fixed-dose combination)", risk: "Standard",
  linked: ["valsartan", "hydrochlorothiazide", "amlodipine-valsartan", "amlodipine-valsartan-hydrochlorothiazide"],
  forms: ["Tablets (valsartan/HCTZ) 80/12.5, 160/12.5, 160/25, 320/12.5, 320/25 mg [FDA]."],
  moa: "AT1-receptor blockade plus thiazide diuresis [FDA].",
  pk: ["Maximum effect 2–4 weeks after a dose change [FDA].", COMBO],
  ind: { adult: ["Hypertension, including initial therapy when several drugs are likely needed [FDA]."], paed: ["Not established [FDA]."] },
  adult: [["Hypertension", "Usual start 160/12.5 mg once daily; increase after 1–2 weeks to max 320/25 mg [FDA]."], ["Add-on", "Patients not controlled on an ARB or HCTZ alone may switch; re-evaluate after 3–4 weeks [FDA]."]],
  paed: { tiers: ["Not established [FDA]."], transition: "Adults.", calcNote: "Tablet strengths; no calculator." },
  adj: { renal: "CrCl ≤ 30: not established; no change for mild–moderate [FDA].", preg: "Stop as soon as pregnancy is detected [FDA]." },
  tox: { human: "Hypotension [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "Supportive [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Hypersensitivity to any component [FDA].", "Anuria; sulfonamide hypersensitivity [FDA].", "Aliskiren in patients with diabetes [FDA]."],
  ae: { common: ["Nasopharyngitis (2.4%); headache and dizziness led to stopping [FDA]."], serious: ["Hypotension, electrolyte imbalance, renal impairment [FDA]", "SLE flare; acute angle-closure glaucoma [FDA]"] },
  monitor: ["BP, potassium, sodium, creatinine [FDA]."],
  local: notBT(),
  calc: [],
  sources: [FDA("DIOVAN HCT (valsartan and hydrochlorothiazide) tablets — Novartis", "d76a0419-05ee-437e-884c-65807aea9569", "2026-02-13"), NEML_SRC],
  dose: { tagline: "ARB + thiazide tablet — start 160/12.5 mg once daily, up to 320/25 mg after 1–2 weeks.",
    boxedTitle: "Fetal toxicity", boxed: "When pregnancy is detected, discontinue Diovan HCT as soon as possible. Drugs that act directly on the renin-angiotensin system can cause injury and death to the developing fetus. [FDA]",
    adult: [{ ind: "Hypertension", text: "160/12.5 mg once daily → max 320/25 mg." }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("irbesartan-hydrochlorothiazide", {
  inn: "Irbesartan + hydrochlorothiazide", atc: "C09DA04", cls: "ARB + thiazide (fixed-dose combination)", risk: "Standard",
  linked: ["irbesartan", "hydrochlorothiazide"],
  forms: ["Tablets (irbesartan/HCTZ) 150/12.5, 300/12.5 mg (label also gives 300/25 mg as a dose) [FDA]."],
  moa: "AT1-receptor blockade plus thiazide diuresis [FDA].",
  pk: ["With or without food; maximum effect 2–4 weeks after a dose change [FDA].", COMBO],
  ind: { adult: ["Hypertension: uncontrolled on monotherapy, or initial therapy when several drugs are likely needed [FDA]."], paed: ["Not established [FDA]."] },
  adult: [["Add-on", "150/12.5 → 300/12.5 → 300/25 mg once daily [FDA]."], ["Initial therapy", "150/12.5 mg once daily; increase after 1–2 weeks to max 300/25 mg; not in volume depletion [FDA]."]],
  paed: { tiers: ["Not established [FDA]."], transition: "Adults.", calcNote: "Tablet strengths; no calculator." },
  adj: { renal: "Usual regimens if CrCl > 30; not recommended below (loop diuretic preferred) [FDA].", hepatic: "No adjustment [FDA].", preg: "Stop as soon as pregnancy is detected [FDA]." },
  tox: { human: "Hypotension [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "Supportive [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Hypersensitivity to any component [FDA].", "Anuria; sulfonamide hypersensitivity [FDA].", "Aliskiren in patients with diabetes [FDA]."],
  ae: { common: ["Dizziness, fatigue, musculoskeletal pain (≥ 5%) [FDA]."], serious: ["Hypotension; renal impairment [FDA]", "SLE flare; angle-closure glaucoma, acute myopia, choroidal effusion [FDA]"] },
  monitor: ["BP, electrolytes, creatinine [UNVERIFIED-KNOWLEDGE]."],
  local: notBT(),
  calc: [],
  sources: [FDA("AVALIDE (irbesartan and hydrochlorothiazide) tablets — Sanofi", "0d91895e-c869-4b33-9b83-d55c1ad6317e", "2025-10-07"), NEML_SRC],
  dose: { tagline: "ARB + thiazide tablet — 150/12.5 mg once daily, up to 300/25 mg; not if CrCl ≤ 30.",
    boxedTitle: "Fetal toxicity", boxed: "When pregnancy is detected, discontinue AVALIDE as soon as possible. Drugs that act directly on the renin-angiotensin system can cause injury and death to the developing fetus. [FDA]",
    adult: [{ ind: "Hypertension", text: "150/12.5 mg once daily → max 300/25 mg." }],
    child: [{ ind: "—", text: "Not established." }] }
});

/*NEXT*/
})();
