/* Clinical Disease Guide — Drug monograph database, batch FX-19 (10 Dec 2026): piflufolastat-18f, flotufolastat-18f, fluorodopa-18f, flurpiridaz-18f, ammonia-13n.
   Remaining index drugs with current labels. Sources: FDA labels (DailyMed set IDs) unless tagged otherwise.
   Same rules as js/fdb-a2.js. Uses FDB_M from js/fdb-a2.js (must load after it). */
(function () { // FX-19 scope
const NEML_SRC = ["BT-NEML", "National Essential Medicines List 2025 — Ministry of Health, Bhutan", ""];
const ISMP_SRC = ["ISMP", "ISMP list of high-alert medications in acute care settings — ISMP/ECRI", "https://home.ecri.org/blogs/guidance-insights-tools/high-alert-medications-in-acute-care-settings"];
const CU_DM = id => "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=" + id;
const notBT = (alt) => ({ neml: "Not on the Bhutan NEML 2025 [BT-NEML]." + (alt ? " " + alt : ""), strengths: "Not available through the Bhutan formulary.", stg: "Not in Bhutan STG 2024 [BT-STG]." });
const LD = "Animal LD50: Not established in primary source. [NEP]";
const ADULT = { min_age_months: 216, max_age_months: null, min_weight_kg: null, max_weight_kg: null };
const pop = (a, b, w1, w2) => ({ min_age_months: a, max_age_months: b, min_weight_kg: w1, max_weight_kg: w2 });
FDB_M("piflufolastat-18f", {
  inn: "Piflufolastat (18F)", atc: "V09IX16", cls: "PSMA-targeted PET radiopharmaceutical",
  linked: ["flotufolastat-18f","fluciclovine-18f"],
  forms: ["Injection 37–4,440 MBq/mL (1–120 mCi/mL) at end of synthesis [FDA]."],
  moa: "Binds prostate-specific membrane antigen on prostate cancer cells; F-18 seen on PET [UNVERIFIED-KNOWLEDGE].",
  pk: ["—"],
  ind: { adult: ["PSMA PET in men with prostate cancer: suspected metastasis before initial definitive therapy, or suspected recurrence from raised PSA [FDA]."], paed: ["Not established [FDA]."] },
  adult: [["Dose","333 MBq (9 mCi), range 296–370 MBq (8–10 mCi), IV bolus [FDA]."],["Imaging","Void, then image from ~60 min, mid-thigh to skull vertex [FDA]."]],
  paed: { tiers: ["Not established [FDA]."], transition: "Adults.", calcNote: "Activity in MBq/mCi — no calculator." },
  adj: { other: "Hydrate and void often after injection to cut radiation dose [FDA]." },
  tox: { human: "Radiation exposure [FDA].", animal: LD, manage: "Hydrate and void often [UNVERIFIED-KNOWLEDGE]." },
  contra: ["None [FDA]."],
  ae: { common: ["Headache, dysgeusia, fatigue [FDA]."], serious: ["Image misinterpretation — uptake also in other tumours and benign tissue [FDA]","Hypersensitivity reactions [FDA]","Cumulative radiation exposure [FDA]"] },
  monitor: ["—"],
  local: notBT(),
  calc: [],
  sources: [["FDA", "PYLARIFY TRUVU (piflufolastat F 18) injection (NDA220089), label effective 2026-07-01", CU_DM("121c1cb8-6f60-4644-a775-b81c6f21d812")], NEML_SRC],
  dose: { tagline: "PSMA PET tracer for prostate cancer staging and recurrence — 333 MBq (9 mCi) IV, image at ~60 min.",
    adult: [{ ind: "PSMA PET", text: "333 MBq (296–370) IV." }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("flotufolastat-18f", {
  inn: "Flotufolastat (18F)", atc: "V09IX18", cls: "PSMA-targeted PET radiopharmaceutical",
  linked: ["piflufolastat-18f","fluciclovine-18f"],
  forms: ["Injection 296–5,846 MBq/mL (8–158 mCi/mL) at end of synthesis [FDA]."],
  moa: "Binds prostate-specific membrane antigen on prostate cancer cells; F-18 seen on PET [UNVERIFIED-KNOWLEDGE].",
  pk: ["—"],
  ind: { adult: ["PSMA PET in men with prostate cancer: suspected metastasis before initial definitive therapy, or suspected recurrence from raised PSA [FDA]."], paed: ["Not established [FDA]."] },
  adult: [["Dose","296 MBq (8 mCi) IV bolus [FDA]."],["Imaging","From ~60 min, mid-thigh to skull base [FDA]."],["Reading","Readers may differ in recurrence; consider MDT review and histology [FDA]."]],
  paed: { tiers: ["Not established [FDA]."], transition: "Adults.", calcNote: "Activity in MBq/mCi — no calculator." },
  adj: { other: "Hydrate and void often after injection to cut radiation dose [FDA]." },
  tox: { human: "Radiation exposure [FDA].", animal: LD, manage: "Hydrate and void often [UNVERIFIED-KNOWLEDGE]." },
  contra: ["None [FDA]."],
  ae: { common: ["Diarrhoea, raised blood pressure, injection-site pain [FDA]."], serious: ["Image misinterpretation [FDA]","Cumulative radiation exposure [FDA]"] },
  monitor: ["—"],
  local: notBT(),
  calc: [],
  sources: [["FDA", "POSLUMA (flotufolastat F 18) injection — Blue Earth Diagnostics (NDA216023), label effective 2026-07-25", CU_DM("907ac4a4-a088-4826-ab50-cfc31985c9d4")], NEML_SRC],
  dose: { tagline: "PSMA PET tracer for prostate cancer staging and recurrence — 296 MBq (8 mCi) IV, image at ~60 min.",
    adult: [{ ind: "PSMA PET", text: "296 MBq (8 mCi) IV." }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("fluorodopa-18f", {
  inn: "Fluorodopa (18F)", atc: "V09IX05", cls: "Dopaminergic PET radiopharmaceutical",
  linked: ["levodopa"],
  forms: ["Injection 37–1,480 MBq/mL (1–40 mCi/mL) at calibration [FDA]."],
  moa: "Taken up and decarboxylated in dopaminergic nerve terminals, showing striatal dopamine function on PET [UNVERIFIED-KNOWLEDGE].",
  pk: ["—"],
  ind: { adult: ["PET of striatal dopaminergic nerve terminals in adults with suspected Parkinsonian syndromes, as an adjunct to other evaluation [FDA]."], paed: ["Not established [FDA]."] },
  adult: [["Dose","185 MBq (5 mCi) IV over 1 minute [FDA]."],["Imaging","Void, then image ~80–100 min after injection [FDA]."],["Drug interactions","Decarboxylase inhibitors (carbidopa, benserazide) raise brain uptake; see label for other interfering drugs [FDA]."]],
  paed: { tiers: ["Not established [FDA]."], transition: "Adults.", calcNote: "Activity in MBq/mCi — no calculator." },
  adj: { other: "Hydrate and void often after injection to cut radiation dose [FDA]." },
  tox: { human: "Radiation exposure [FDA].", animal: LD, manage: "Hydrate and void often [UNVERIFIED-KNOWLEDGE]." },
  contra: ["None [FDA]."],
  ae: { common: ["Injection-site pain [FDA]."], serious: ["Cumulative radiation exposure [FDA]"] },
  monitor: ["—"],
  local: notBT(),
  calc: [],
  sources: [["FDA", "FLUORODOPA F 18 injection — Feinstein Institutes (NDA200655), label effective 2021-01-15", CU_DM("37f8c405-ccb6-4fcd-8513-108956bb1674")], NEML_SRC],
  dose: { tagline: "PET tracer for suspected Parkinsonian syndromes — 185 MBq (5 mCi) IV, image at 80–100 min.",
    adult: [{ ind: "Dopamine PET", text: "185 MBq (5 mCi) IV." }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("flurpiridaz-18f", {
  inn: "Flurpiridaz (18F)", atc: "V09GX06", cls: "Myocardial perfusion PET radiopharmaceutical",
  linked: ["ammonia-13n","regadenoson","adenosine","dobutamine"],
  forms: ["Injection 190–2,050 MBq/mL (5–55 mCi/mL) at end of synthesis [FDA]."],
  moa: "Binds mitochondrial complex I in heart muscle in proportion to blood flow [UNVERIFIED-KNOWLEDGE].",
  pk: ["—"],
  ind: { adult: ["PET myocardial perfusion imaging at rest or stress (pharmacological or exercise) in adults with known or suspected coronary disease [FDA]."], paed: ["Not established [FDA]."] },
  adult: [["Same-day rest + stress","Rest 93–111 MBq (2.5–3 mCi); pharmacological stress 222–241 MBq (6–6.5 mCi); exercise stress 333–352 MBq (9–9.5 mCi) [FDA]."],["Two-day protocol","93–111 MBq (2.5–3 mCi) for rest and for stress [FDA]."],["Stress safety","Resuscitation equipment and trained staff at hand [FDA]."]],
  paed: { tiers: ["Not established [FDA]."], transition: "Adults.", calcNote: "Activity in MBq/mCi — no calculator." },
  adj: { other: "Breastfeeding: pump and discard for ≥ 8 h [FDA]." },
  tox: { human: "Radiation exposure [FDA].", animal: LD, manage: "Hydrate and void often [UNVERIFIED-KNOWLEDGE]." },
  contra: ["None [FDA]."],
  ae: { common: ["Dyspnoea, headache, angina, chest pain, fatigue, ST changes, flushing, nausea, abdominal pain, dizziness, arrhythmia (mostly from stress) [FDA]."], serious: ["Stress-related MI, arrhythmia, hypotension, bronchoconstriction, stroke, seizures [FDA]","Cumulative radiation exposure [FDA]"] },
  monitor: ["—"],
  local: notBT(),
  calc: [],
  sources: [["FDA", "FLYRCADO (flurpiridaz F 18) injection (NDA215168), label effective 2026-10-02", CU_DM("3bb6caf8-ac98-46c7-a9f0-961e66032705")], NEML_SRC],
  dose: { tagline: "Cardiac PET perfusion tracer — rest 93–111 MBq; stress 222–352 MBq IV by protocol.",
    adult: [{ ind: "Cardiac PET", text: "Rest 2.5–3 mCi; stress 6–9.5 mCi." }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("ammonia-13n", {
  inn: "Ammonia (13N)", atc: "V09GX05", cls: "Myocardial perfusion PET radiopharmaceutical",
  linked: ["flurpiridaz-18f","regadenoson","adenosine","dipyridamole"],
  forms: ["Injection 0.138–1.387 GBq/mL (3.75–37.5 mCi/mL), ~10 mL vial [FDA]."],
  moa: "Extracted by heart muscle in proportion to blood flow and trapped as glutamine [UNVERIFIED-KNOWLEDGE].",
  pk: ["N-13 half-life about 10 min — made on site [UNVERIFIED-KNOWLEDGE]."],
  ind: { adult: ["PET myocardial perfusion at rest or pharmacological stress in suspected or known coronary disease [FDA]."], paed: ["Effectiveness established in children (from adult data and dosimetry) [FDA]."] },
  adult: [["Rest","10–20 mCi (0.368–0.736 GBq) IV bolus via large peripheral vein; image from 3 min for 10–20 min [FDA]."],["Stress","≥ 40 min after the rest dose; 10–20 mCi 8 min after the stress drug [FDA]."]],
  paed: { tiers: ["Established in children; no separate activity stated — use the smallest dose needed [FDA]."], transition: "Adults.", calcNote: "Activity in MBq/mCi — no calculator." },
  adj: { other: "Hydrate and void often after injection to cut radiation dose [FDA]." },
  tox: { human: "Radiation exposure [FDA].", animal: LD, manage: "Hydrate and void often [UNVERIFIED-KNOWLEDGE]." },
  contra: ["None [FDA]."],
  ae: { common: ["None reported [FDA]."], serious: ["Cumulative radiation exposure [FDA]"] },
  monitor: ["—"],
  local: notBT(),
  calc: [],
  sources: [["FDA", "AMMONIA N 13 injection (ANDA204496), label effective 2026-11-02", CU_DM("1f93d72b-6595-4f5f-8ecc-664a612471e5")], NEML_SRC],
  dose: { tagline: "Cardiac PET perfusion tracer — 10–20 mCi IV at rest and again under pharmacological stress.",
    adult: [{ ind: "Cardiac PET", text: "10–20 mCi IV each study." }],
    child: [{ ind: "Children", text: "Smallest dose needed; no set activity." }] }
});


})();
/* Brands (PharmEasy India, MedEx Bangladesh), 2026-12-10 */
(function(){ const B = {};
  Object.entries(B).forEach(([id,b]) => { if (window.FDB && window.FDB[id] && !((window.FDB[id].brands||{}).IN||[]).length) window.FDB[id].brands = b; }); })();
