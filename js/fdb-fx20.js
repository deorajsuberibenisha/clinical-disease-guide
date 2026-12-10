/* Clinical Disease Guide — Drug monograph database, batch FX-20 (10 Dec 2026): iodine-ioflupane-123i, technetium-99mtc-sestamibi, technetium-99mtc-exametazime, sodium-iodide-131i, thallium-201tl-chloride.
   Remaining index drugs with current labels. Sources: FDA labels (DailyMed set IDs) unless tagged otherwise.
   Same rules as js/fdb-a2.js. Uses FDB_M from js/fdb-a2.js (must load after it). */
(function () { // FX-20 scope
const NEML_SRC = ["BT-NEML", "National Essential Medicines List 2025 — Ministry of Health, Bhutan", ""];
const ISMP_SRC = ["ISMP", "ISMP list of high-alert medications in acute care settings — ISMP/ECRI", "https://home.ecri.org/blogs/guidance-insights-tools/high-alert-medications-in-acute-care-settings"];
const CU_DM = id => "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=" + id;
const notBT = (alt) => ({ neml: "Not on the Bhutan NEML 2025 [BT-NEML]." + (alt ? " " + alt : ""), strengths: "Not available through the Bhutan formulary.", stg: "Not in Bhutan STG 2024 [BT-STG]." });
const LD = "Animal LD50: Not established in primary source. [NEP]";
const ADULT = { min_age_months: 216, max_age_months: null, min_weight_kg: null, max_weight_kg: null };
const pop = (a, b, w1, w2) => ({ min_age_months: a, max_age_months: b, min_weight_kg: w1, max_weight_kg: w2 });
FDB_M("iodine-ioflupane-123i", {
  inn: "Ioflupane (123I)", atc: "V09AB03", cls: "Dopamine-transporter SPECT radiopharmaceutical",
  linked: ["fluorodopa-18f","potassium-iodide"],
  forms: ["Injection 185 MBq (5 mCi) in 2.5 mL (74 MBq/mL) at calibration [FDA]."],
  moa: "Binds striatal dopamine transporters; loss of uptake shows presynaptic dopaminergic degeneration on SPECT [UNVERIFIED-KNOWLEDGE].",
  pk: ["—"],
  ind: { adult: ["Adjunct striatal dopamine-transporter SPECT in adults with suspected Parkinsonian syndromes or dementia with Lewy bodies [FDA]."], paed: ["Not established [FDA]."] },
  adult: [["Thyroid block first","Potassium iodide or Lugol's iodine equivalent to 100 mg iodide ≥ 1 h before [FDA]."],["Dose","111–185 MBq (3–5 mCi) IV over ≥ 20 seconds [FDA]."],["Imaging","SPECT 3–6 h after injection [FDA]."]],
  paed: { tiers: ["Not established [FDA]."], transition: "Adults.", calcNote: "Activity in MBq/mCi — no calculator." },
  adj: { other: "Hydrate and void often after injection to cut radiation dose [FDA]." },
  tox: { human: "Radiation exposure [FDA].", animal: LD, manage: "Hydrate and void often [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Known serious hypersensitivity to ioflupane I-123 [FDA]."],
  ae: { common: ["Headache, nausea, vertigo, dry mouth, dizziness (≤ 1%) [FDA]."], serious: ["Hypersensitivity: dyspnoea, oedema, rash, erythema, itch [FDA]","Thyroid I-123 uptake — long-term thyroid neoplasia risk without blocking [FDA]","Cumulative radiation exposure [FDA]"] },
  monitor: ["—"],
  local: notBT(),
  calc: [],
  sources: [["FDA", "DATSCAN (ioflupane I 123) injection — GE Healthcare (NDA022454), label effective 2026-04-24", CU_DM("ef7804d7-c691-495b-8aaf-5bc54fd5d9f6")], NEML_SRC],
  dose: { tagline: "DaT-SPECT for suspected Parkinsonism or Lewy body dementia — 111–185 MBq IV after thyroid block.",
    adult: [{ ind: "DaT SPECT", text: "111–185 MBq (3–5 mCi) IV; thyroid block 1 h before." }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("technetium-99mtc-sestamibi", {
  inn: "Technetium (99mTc) sestamibi", atc: "V09GA01", cls: "Myocardial perfusion and breast SPECT radiopharmaceutical (kit)",
  linked: ["thallium-201tl-chloride","regadenoson","adenosine","dipyridamole","dobutamine"],
  forms: ["Kit: lyophilised powder in 10 mL vial for labelling with Tc-99m pertechnetate [FDA]."],
  moa: "Lipophilic cation taken up by heart muscle in proportion to blood flow and held in mitochondria [UNVERIFIED-KNOWLEDGE].",
  pk: ["—"],
  ind: { adult: ["Myocardial perfusion imaging (ischaemia, infarction, function) at rest and stress [FDA].","Planar breast imaging as a second-line test after an abnormal mammogram [FDA]."], paed: ["Not established [FDA]."] },
  adult: [["Myocardial imaging","370–1,110 MBq (10–30 mCi) IV per dose (70 kg patient) [FDA]."],["Breast imaging","740–1,110 MBq (20–30 mCi) IV once [FDA]."],["Stress safety","Resuscitation equipment at hand [FDA]."]],
  paed: { tiers: ["Not established; no diagnostic benefit shown in Kawasaki disease studies [FDA]."], transition: "Adults.", calcNote: "Activity in MBq/mCi — no calculator." },
  adj: { other: "Hydrate and void often after injection to cut radiation dose [FDA]." },
  tox: { human: "Radiation exposure [FDA].", animal: LD, manage: "Hydrate and void often [UNVERIFIED-KNOWLEDGE]." },
  contra: ["None [FDA]."],
  ae: { common: ["Breast pain after breast imaging (1.7%, mostly biopsy-related); other effects ≤ 0.5% [FDA]."], serious: ["Angina, chest pain and death reported [FDA]","Stress-related MI, arrhythmia, hypotension, bronchoconstriction, stroke [FDA]","Severe allergic reactions: angioedema, generalised urticaria — sometimes on the second injection [FDA]"] },
  monitor: ["—"],
  local: notBT(),
  calc: [],
  sources: [["FDA", "TECHNETIUM Tc99m SESTAMIBI kit (ANDA078098), label effective 2022-05-19", CU_DM("4110d0f4-3bcf-4688-a39f-42a81064c796")], NEML_SRC],
  dose: { tagline: "Cardiac SPECT perfusion tracer — 370–1,110 MBq (10–30 mCi) IV; breast imaging 740–1,110 MBq.",
    adult: [{ ind: "Myocardial SPECT", text: "10–30 mCi IV per dose." }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("technetium-99mtc-exametazime", {
  inn: "Technetium (99mTc) exametazime", atc: "V09AA01", cls: "Cerebral perfusion and leukocyte-labelling radiopharmaceutical (kit)",
  linked: ["technetium-99mtc-sestamibi"],
  forms: ["Kit for Tc-99m exametazime (Ceretec) [FDA]."],
  moa: "Lipophilic complex that crosses the blood–brain barrier and is trapped in proportion to blood flow; also labels white cells [UNVERIFIED-KNOWLEDGE].",
  pk: ["—"],
  ind: { adult: ["Adjunct to detect altered regional cerebral perfusion in stroke [FDA].","Leukocyte-labelled scintigraphy to localise intra-abdominal infection and inflammatory bowel disease [FDA]."], paed: ["Not established [FDA]."] },
  adult: [["Cerebral perfusion","370–740 MBq (10–20 mCi) IV (70 kg); dynamic 0–10 min, static 15 min–6 h [FDA]."],["Labelled leukocytes","259–925 MBq (7–25 mCi) as Tc-99m-labelled leukocytes IV; image at 2–4 h [FDA]."]],
  paed: { tiers: ["Not established [FDA]."], transition: "Adults.", calcNote: "Activity in MBq/mCi — no calculator." },
  adj: { other: "Hydrate and void often after injection to cut radiation dose [FDA]." },
  tox: { human: "Radiation exposure [FDA].", animal: LD, manage: "Hydrate and void often [UNVERIFIED-KNOWLEDGE]." },
  contra: ["None [FDA]."],
  ae: { common: ["Transient rise in blood pressure (8%) [FDA]."], serious: ["Rash with generalised erythema, facial oedema and fever (< 1%) [FDA]"] },
  monitor: ["—"],
  local: notBT(),
  calc: [],
  sources: [["FDA", "CERETEC (technetium Tc99m exametazime) kit — GE Healthcare (NDA019829), label effective 2024-01-10", CU_DM("3c1eca7e-57a0-4876-8ed6-cd655ef5e296")], NEML_SRC],
  dose: { tagline: "Tc-99m HMPAO — brain perfusion SPECT (10–20 mCi) and white-cell labelling for abdominal infection/IBD (7–25 mCi).",
    adult: [{ ind: "Brain SPECT / WBC scan", text: "10–20 mCi / 7–25 mCi IV." }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("sodium-iodide-131i", {
  inn: "Sodium iodide (131I)", atc: "V10XA01", cls: "Therapeutic radiopharmaceutical (radioiodine)",
  linked: ["carbimazole","propylthiouracil","levothyroxine","potassium-iodide"],
  forms: ["Concentrated solution 9,250, 18,500 or 37,000 MBq (250, 500 or 1,000 mCi) per 1 mL vial — must be diluted to make capsules or oral solution (HICON) [FDA]."],
  moa: "Taken up by thyroid tissue; beta emission destroys thyroid cells [UNVERIFIED-KNOWLEDGE].",
  pk: ["I-131 physical half-life 8.02 days [FDA]."],
  ind: { adult: ["Hyperthyroidism [FDA].","Selected thyroid carcinomas that take up iodide [FDA]."], paed: ["Not established; higher lifetime cancer risk [FDA]."] },
  adult: [["Hyperthyroidism","148–370 MBq (4–10 mCi) orally, based on thyroid uptake and gland size [FDA]."],["Thyroid carcinoma","1,110–3,700 MBq (30–100 mCi) [FDA]."],["Before treatment","Confirm not pregnant; consider anti-thyroid pre-treatment (stop before dosing) [FDA]."]],
  paed: { tiers: ["Not established; children have higher lifetime cancer risk from radiation [FDA]."], transition: "Adults.", calcNote: "Activity in MBq/mCi — no calculator." },
  adj: { other: "Radiation protection for contacts; contraception for females and males of reproductive potential [FDA]." },
  tox: { human: "Radiation toxicity incl. bone marrow suppression [FDA].", animal: LD, manage: "Hydration and frequent voiding; supportive [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Vomiting and diarrhoea [FDA].","Thyroid cancers without iodide uptake (most medullary and anaplastic) [FDA].","Concurrent anti-thyroid therapy [FDA].","Pregnancy [FDA].","Lactation [FDA]."],
  ae: { common: ["Local swelling, radiation sickness, sialadenitis, salivary and lacrimal gland dysfunction, hypothyroidism [FDA]."], serious: ["Radiation thyroiditis worsening hyperthyroidism; thyrotoxic crisis [FDA]","Bone marrow suppression [FDA]","Severe irreversible neonatal hypothyroidism if given in pregnancy [FDA]","Transient infertility [FDA]","Hypersensitivity [FDA]"] },
  monitor: ["Thyroid function after treatment; blood counts after high doses [FDA]."],
  local: notBT(),
  calc: [],
  sources: [["FDA", "HICON (sodium iodide I 131) solution — Jubilant DraxImage (NDA021305), label effective 2025-01-21", CU_DM("524a0dac-6e2b-2c0c-04b4-76d85dba63c5")], NEML_SRC],
  dose: { tagline: "Radioiodine therapy — 4–10 mCi for hyperthyroidism, 30–100 mCi for thyroid cancer; never in pregnancy or breastfeeding.",
    adult: [{ ind: "Hyperthyroidism / cancer", text: "4–10 mCi / 30–100 mCi orally." }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("thallium-201tl-chloride", {
  inn: "Thallium (201Tl) chloride", atc: "V09GX01", cls: "Myocardial perfusion and parathyroid SPECT radiopharmaceutical",
  linked: ["technetium-99mtc-sestamibi","regadenoson","adenosine","dipyridamole"],
  forms: ["Injection 37 MBq (1 mCi)/mL; 207.2 MBq (5.6 mCi) in 5.6 mL vial at calibration [FDA]."],
  moa: "Potassium analogue taken up by heart muscle in proportion to blood flow [UNVERIFIED-KNOWLEDGE].",
  pk: ["—"],
  ind: { adult: ["Myocardial perfusion imaging in adults for infarction and (with stress) ischaemia [FDA].","Localising parathyroid hyperactivity before and after surgery in adults with raised calcium and PTH [FDA]."], paed: ["Not established [FDA]."] },
  adult: [["Myocardial — planar","37–74 MBq (1–2 mCi) IV [FDA]."],["Myocardial — SPECT","74–111 MBq (2–3 mCi) IV [FDA]."],["Parathyroid","75–130 MBq (2–3.5 mCi) IV [FDA]."]],
  paed: { tiers: ["Not established [FDA]."], transition: "Adults.", calcNote: "Activity in MBq/mCi — no calculator." },
  adj: { other: "Hydrate and void often after injection to cut radiation dose [FDA]." },
  tox: { human: "Radiation exposure [FDA].", animal: LD, manage: "Hydrate and void often [UNVERIFIED-KNOWLEDGE]." },
  contra: ["None [FDA]."],
  ae: { common: ["Injection-site reactions [FDA]."], serious: ["Anaphylaxis [FDA]","Stress-testing complications [FDA]","Injection-site tissue damage [FDA]"] },
  monitor: ["—"],
  local: notBT(),
  calc: [],
  sources: [["FDA", "THALLOUS CHLORIDE Tl 201 injection (NDA018150), label effective 2025-12-22", CU_DM("0da81fc0-a137-46d3-9378-d8053a82e61a")], NEML_SRC],
  dose: { tagline: "Cardiac and parathyroid SPECT tracer — 1–3 mCi IV for heart, 2–3.5 mCi for parathyroid.",
    adult: [{ ind: "Myocardial / parathyroid", text: "1–3 mCi / 2–3.5 mCi IV." }],
    child: [{ ind: "—", text: "Not established." }] }
});


})();
/* Brands (PharmEasy India, MedEx Bangladesh), 2026-12-10 */
(function(){ const B = {};
  Object.entries(B).forEach(([id,b]) => { if (window.FDB && window.FDB[id] && !((window.FDB[id].brands||{}).IN||[]).length) window.FDB[id].brands = b; }); })();
