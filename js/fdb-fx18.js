/* Clinical Disease Guide — Drug monograph database, batch FX-18 (10 Dec 2026): florbetapir-18f, florbetaben-18f, flutemetamol-18f, flortaucipir-18f, fluciclovine-18f.
   Remaining index drugs with current labels. Sources: FDA labels (DailyMed set IDs) unless tagged otherwise.
   Same rules as js/fdb-a2.js. Uses FDB_M from js/fdb-a2.js (must load after it). */
(function () { // FX-18 scope
const NEML_SRC = ["BT-NEML", "National Essential Medicines List 2025 — Ministry of Health, Bhutan", ""];
const ISMP_SRC = ["ISMP", "ISMP list of high-alert medications in acute care settings — ISMP/ECRI", "https://home.ecri.org/blogs/guidance-insights-tools/high-alert-medications-in-acute-care-settings"];
const CU_DM = id => "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=" + id;
const notBT = (alt) => ({ neml: "Not on the Bhutan NEML 2025 [BT-NEML]." + (alt ? " " + alt : ""), strengths: "Not available through the Bhutan formulary.", stg: "Not in Bhutan STG 2024 [BT-STG]." });
const LD = "Animal LD50: Not established in primary source. [NEP]";
const ADULT = { min_age_months: 216, max_age_months: null, min_weight_kg: null, max_weight_kg: null };
const pop = (a, b, w1, w2) => ({ min_age_months: a, max_age_months: b, min_weight_kg: w1, max_weight_kg: w2 });
FDB_M("florbetapir-18f", {
  inn: "Florbetapir (18F)", atc: "V09AX05", cls: "Amyloid PET radiopharmaceutical",
  linked: ["florbetaben-18f","flutemetamol-18f","lecanemab","donanemab"],
  forms: ["Injection 500–1,900 MBq/mL (13.5–51 mCi/mL) at end of synthesis [FDA]."],
  moa: "Binds amyloid-β neuritic plaques; F-18 emits positrons seen on PET [UNVERIFIED-KNOWLEDGE].",
  pk: ["—"],
  ind: { adult: ["Brain amyloid PET in adults with cognitive impairment: evaluating Alzheimer's and other causes of decline; selecting patients for amyloid-β-directed therapy [FDA]."], paed: ["Not established [FDA]."] },
  adult: [["Dose","370 MBq (10 mCi) IV bolus in ≤ 10 mL, then ~10 mL saline flush [FDA]."],["Imaging","10-min PET starting 30–50 min after injection; read by trained readers [FDA]."]],
  paed: { tiers: ["Not established [FDA]."], transition: "Adults.", calcNote: "Activity in MBq/mCi — no calculator." },
  adj: { other: "Hydrate and void often after injection to cut radiation dose [FDA]." },
  tox: { human: "Radiation exposure [FDA].", animal: LD, manage: "Hydrate and void often [UNVERIFIED-KNOWLEDGE]." },
  contra: ["None [FDA]."],
  ae: { common: ["Headache, musculoskeletal pain, raised blood pressure, nausea, fatigue, injection-site reaction [FDA]."], serious: ["Image misinterpretation [FDA]","Cumulative radiation exposure [FDA]"] },
  monitor: ["—"],
  local: notBT(),
  calc: [],
  sources: [["FDA", "AMYVID (florbetapir F 18) injection — Eli Lilly (NDA202008), label effective 2025-12-11", CU_DM("bb5a5043-0f51-11df-8a39-0800200c9a66")], NEML_SRC],
  dose: { tagline: "Amyloid PET tracer for cognitive impairment — 370 MBq (10 mCi) IV, image at 30–50 min.",
    adult: [{ ind: "Amyloid PET", text: "370 MBq (10 mCi) IV." }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("florbetaben-18f", {
  inn: "Florbetaben (18F)", atc: "V09AX06", cls: "Amyloid PET radiopharmaceutical",
  linked: ["florbetapir-18f","flutemetamol-18f","lecanemab","donanemab"],
  forms: ["Injection 50–5,000 MBq/mL (1.4–135 mCi/mL) at end of synthesis [FDA]."],
  moa: "Binds amyloid-β neuritic plaques; F-18 emits positrons seen on PET [UNVERIFIED-KNOWLEDGE].",
  pk: ["—"],
  ind: { adult: ["Brain amyloid PET in adults with cognitive impairment: evaluating Alzheimer's and other causes of decline; selecting patients for amyloid-β-directed therapy [FDA]."], paed: ["Not established [FDA]."] },
  adult: [["Dose","300 MBq (8.1 mCi) slow IV bolus (6 s/mL) in ≤ 10 mL, then ~10 mL saline flush [FDA]."],["Imaging","15–20-min PET starting 45–130 min after injection [FDA]."]],
  paed: { tiers: ["Not established [FDA]."], transition: "Adults.", calcNote: "Activity in MBq/mCi — no calculator." },
  adj: { other: "Hydrate and void often after injection to cut radiation dose [FDA]." },
  tox: { human: "Radiation exposure [FDA].", animal: LD, manage: "Hydrate and void often [UNVERIFIED-KNOWLEDGE]." },
  contra: ["None [FDA]."],
  ae: { common: ["Injection-site pain, erythema and irritation [FDA]."], serious: ["Image misinterpretation [FDA]","Cumulative radiation exposure [FDA]"] },
  monitor: ["—"],
  local: notBT(),
  calc: [],
  sources: [["FDA", "NEURACEQ (florbetaben F 18) injection — Lantheus (NDA204677), label effective 2026-07-24", CU_DM("b0915068-cfd4-4d72-b9f8-7e31fe83cd1e")], NEML_SRC],
  dose: { tagline: "Amyloid PET tracer for cognitive impairment — 300 MBq (8.1 mCi) IV, image at 45–130 min.",
    adult: [{ ind: "Amyloid PET", text: "300 MBq (8.1 mCi) IV." }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("flutemetamol-18f", {
  inn: "Flutemetamol (18F)", atc: "V09AX04", cls: "Amyloid PET radiopharmaceutical",
  linked: ["florbetapir-18f","florbetaben-18f","lecanemab","donanemab"],
  forms: ["Injection 150 MBq/mL (4.05 mCi/mL) at reference time; contains polysorbate 80 [FDA]."],
  moa: "Binds amyloid-β neuritic plaques; F-18 emits positrons seen on PET [UNVERIFIED-KNOWLEDGE].",
  pk: ["—"],
  ind: { adult: ["Brain amyloid PET in adults with cognitive impairment: evaluating Alzheimer's and other causes of decline; selecting patients for amyloid-β-directed therapy [FDA]."], paed: ["Not established [FDA]."] },
  adult: [["Dose","185 MBq (5 mCi) IV bolus within 40 s in ≤ 10 mL, then 5–15 mL saline flush [FDA]."],["Imaging","10–20-min PET starting 60–120 min after injection [FDA]."],["Safety","Resuscitation equipment and staff at hand [FDA]."]],
  paed: { tiers: ["Not established [FDA]."], transition: "Adults.", calcNote: "Activity in MBq/mCi — no calculator." },
  adj: { other: "Hydrate and void often after injection to cut radiation dose [FDA]." },
  tox: { human: "Radiation exposure [FDA].", animal: LD, manage: "Hydrate and void often [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Hypersensitivity to flutemetamol or polysorbate 80 [FDA]."],
  ae: { common: ["Flushing, raised blood pressure, headache, nausea, dizziness [FDA]."], serious: ["Anaphylaxis and serious hypersensitivity [FDA]","Image misinterpretation [FDA]","Cumulative radiation exposure [FDA]"] },
  monitor: ["—"],
  local: notBT(),
  calc: [],
  sources: [["FDA", "VIZAMYL (flutemetamol F 18) injection — GE Healthcare (NDA203137), label effective 2026-04-06", CU_DM("b3558f16-8f9a-4e55-8d9c-836427ebaa57")], NEML_SRC],
  dose: { tagline: "Amyloid PET tracer for cognitive impairment — 185 MBq (5 mCi) IV, image at 60–120 min.",
    adult: [{ ind: "Amyloid PET", text: "185 MBq (5 mCi) IV." }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("flortaucipir-18f", {
  inn: "Flortaucipir (18F)", atc: "V09AX07", cls: "Tau PET radiopharmaceutical",
  linked: ["florbetapir-18f","florbetaben-18f","flutemetamol-18f"],
  forms: ["Injection 300–3,700 MBq/mL (8.1–100 mCi/mL) at end of synthesis [FDA]."],
  moa: "Binds aggregated tau neurofibrillary tangles; F-18 emits positrons seen on PET [UNVERIFIED-KNOWLEDGE].",
  pk: ["—"],
  ind: { adult: ["Tau PET in adults with cognitive impairment being evaluated for Alzheimer's disease [FDA].","Not for evaluating chronic traumatic encephalopathy [FDA]."], paed: ["Not established [FDA]."] },
  adult: [["Dose","370 MBq (10 mCi) IV bolus [FDA]."],["Imaging","Start about 80 min after injection [FDA]."],["Negative scan","Consider further evaluation to confirm absence of AD pathology [FDA]."]],
  paed: { tiers: ["Not established [FDA]."], transition: "Adults.", calcNote: "Activity in MBq/mCi — no calculator." },
  adj: { other: "Hydrate and void often after injection to cut radiation dose [FDA]." },
  tox: { human: "Radiation exposure [FDA].", animal: LD, manage: "Hydrate and void often [UNVERIFIED-KNOWLEDGE]." },
  contra: ["None [FDA]."],
  ae: { common: ["Headache, injection-site pain, raised blood pressure [FDA]."], serious: ["Misdiagnosis risk (AD, CTE) [FDA]","Cumulative radiation exposure [FDA]"] },
  monitor: ["—"],
  local: notBT(),
  calc: [],
  sources: [["FDA", "TAUVID (flortaucipir F 18) injection — Eli Lilly (NDA212123), label effective 2025-12-30", CU_DM("b483abad-5230-462a-adfb-1a65160f01d0")], NEML_SRC],
  dose: { tagline: "Tau PET tracer for Alzheimer's evaluation — 370 MBq (10 mCi) IV, image at ~80 min.",
    adult: [{ ind: "Tau PET", text: "370 MBq (10 mCi) IV." }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("fluciclovine-18f", {
  inn: "Fluciclovine (18F)", atc: "V09IX12", cls: "Amino-acid PET radiopharmaceutical (prostate cancer)",
  linked: ["fludeoxyglucose-18f","piflufolastat-18f"],
  forms: ["Injection 335–8,200 MBq/mL (9–221 mCi/mL) at calibration [FDA]."],
  moa: "Synthetic amino acid taken up by prostate cancer cells via amino-acid transporters [UNVERIFIED-KNOWLEDGE].",
  pk: ["—"],
  ind: { adult: ["PET in men with suspected prostate cancer recurrence based on raised PSA after prior treatment [FDA]."], paed: ["Not established; not indicated in females [FDA]."] },
  adult: [["Dose","370 MBq (10 mCi) IV bolus [FDA]."],["Imaging","Start 3–5 min after injection, mid-thigh to skull base, ~20–30 min scan [FDA]."],["Radiation","Effective dose about 8 mSv [FDA]."]],
  paed: { tiers: ["Not established [FDA]."], transition: "Adults.", calcNote: "Activity in MBq/mCi — no calculator." },
  adj: { other: "Hydrate and void often after injection to cut radiation dose [FDA]." },
  tox: { human: "Radiation exposure [FDA].", animal: LD, manage: "Hydrate and void often [UNVERIFIED-KNOWLEDGE]." },
  contra: ["None [FDA]."],
  ae: { common: ["Injection-site pain, erythema, dysgeusia [FDA]."], serious: ["Image misinterpretation [FDA]","Cumulative radiation exposure [FDA]"] },
  monitor: ["—"],
  local: notBT(),
  calc: [],
  sources: [["FDA", "AXUMIN (fluciclovine F 18) injection — Blue Earth Diagnostics (NDA208054), label effective 2025-03-05", CU_DM("389a502e-a7d5-43dd-b6bf-f022ff23f3b9")], NEML_SRC],
  dose: { tagline: "PET tracer for recurrent prostate cancer (rising PSA) — 370 MBq (10 mCi) IV, scan at 3–5 min.",
    adult: [{ ind: "Prostate PET", text: "370 MBq (10 mCi) IV." }],
    child: [{ ind: "—", text: "Not established." }] }
});


})();
/* Brands (PharmEasy India, MedEx Bangladesh), 2026-12-10 */
(function(){ const B = {};
  Object.entries(B).forEach(([id,b]) => { if (window.FDB && window.FDB[id] && !((window.FDB[id].brands||{}).IN||[]).length) window.FDB[id].brands = b; }); })();
