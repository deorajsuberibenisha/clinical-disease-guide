/* Clinical Disease Guide — Drug monograph database, batch CU-76 (12 Dec 2026): technetium Tc99m tetrofosmin, technetium Tc99m mebrofenin, gadoxetate disodium, gadoterate meglumine, rubidium Rb-82.
   Sources: current FDA labels (DailyMed set IDs) — drugs missing from the WHO/NLM index; shown in the A–Z via fdbExtra.
   Same rules as js/fdb-a2.js. Uses FDB_M from js/fdb-a2.js (must load after it). */
(function () { // CU-76 scope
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
const HC = (t, pdf, rev) => ["HC-PM", t + " — Product Monograph, " + rev + " (Health Canada Drug Product Database)", pdf];

const RADIO = "Radiopharmaceutical — trained staff and radiation safety";
const GBCA_BOX = (P) => "Risk Associated with Intrathecal Use: Intrathecal administration of gadolinium-based contrast agents (GBCAs) can cause serious adverse reactions including death, coma, encephalopathy, and seizures. " + P + " is not approved for intrathecal use. Nephrogenic Systemic Fibrosis: GBCAs increase the risk for nephrogenic systemic fibrosis (NSF) among patients with impaired elimination of the drugs. Avoid use of " + P + " in these patients unless the diagnostic information is essential and not available with non-contrasted MRI or other modalities. NSF may result in fatal or debilitating fibrosis affecting the skin, muscle and internal organs. The risk for NSF appears highest among patients with: chronic, severe kidney disease (GFR < 30 mL/min/1.73 m²), or acute kidney injury. Screen patients for acute kidney injury and other conditions that may reduce renal function. For patients at risk for chronically reduced renal function (for example, age > 60 years, hypertension or diabetes), estimate the glomerular filtration rate (GFR) through laboratory testing. For patients at highest risk for NSF, do not exceed the recommended " + P + " dose and allow a sufficient period of time for elimination of the drug from the body prior to any re-administration. [FDA]";

FDB_M("technetium-99mtc-tetrofosmin", {
  inn: "Technetium (99mTc) tetrofosmin", atc: "V09GA02", cls: "Myocardial perfusion radiopharmaceutical (SPECT)", risk: RADIO,
  linked: ["technetium-99mtc-sestamibi", "regadenoson", "rubidium-82rb-chloride"],
  forms: ["Kit (0.23 mg tetrofosmin) for preparation with Tc-99m pertechnetate [FDA]."],
  moa: "Lipophilic cation taken up by viable myocardium in proportion to coronary flow [UNVERIFIED-KNOWLEDGE].",
  pk: ["Myocardial uptake ~1.2% of injected dose at 5 min; imaging from 15 min [FDA]."],
  ind: { adult: ["Myocardial perfusion imaging at rest and/or exercise or pharmacologic stress [FDA].", "Assessment of LV ejection fraction and wall motion [FDA]."], paed: ["Not established [FDA]."] },
  adult: [["Rest or stress imaging", "185–1,221 MBq (5–33 mCi) IV [FDA]."], ["Same-day rest/stress", "First dose 185–444 MBq (5–12 mCi), second 555–1,221 MBq (15–33 mCi) 1–4 h later [FDA]."], ["LV function", "185–1,221 MBq IV [FDA]."]],
  paed: { tiers: ["Not established [FDA]."], transition: "Adults.", calcNote: "Activity in MBq — no calculator." },
  adj: { preg: "Weigh fetal radiation dose [FDA].", other: "Lactation: pump and discard milk for 60 h [FDA]." },
  tox: { human: "Not described [NEP].", animal: LD, manage: "Hydration and frequent voiding to reduce radiation dose [UNVERIFIED-KNOWLEDGE]." },
  contra: ["None [FDA]."],
  ae: { common: ["Metallic taste, burning mouth, smell change (< 1%) [FDA]."], serious: ["Angina, hypertension, torsade de pointes; hypersensitivity (rare) [FDA]"] },
  monitor: ["Continuous cardiac monitoring during stress testing [FDA]."],
  local: notBT(),
  calc: [],
  sources: [FDA("MYOVIEW (kit for Tc-99m tetrofosmin) — GE Healthcare", "4a8e5ed7-57f4-4d48-93cd-5f307207a3a0", "2024-01-10"), NEML_SRC],
  dose: { tagline: "SPECT perfusion agent — 185–1,221 MBq IV; same-day protocol 185–444 MBq then 555–1,221 MBq.",
    adult: [{ ind: "Myocardial perfusion / LV function", text: "185–1,221 MBq (5–33 mCi) IV." }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("technetium-99mtc-mebrofenin", {
  inn: "Technetium (99mTc) mebrofenin", atc: "V09DA04", cls: "Hepatobiliary (IDA) radiopharmaceutical", risk: RADIO,
  linked: ["technetium-99mtc-sestamibi"],
  forms: ["Kit for preparation of Tc-99m mebrofenin injection [FDA]."],
  moa: "Hepatocyte uptake and biliary excretion of the Tc-99m complex [UNVERIFIED-KNOWLEDGE].",
  pk: ["IV; fasting (≥ 4 h preferred) needed for gallbladder filling [FDA]."],
  ind: { adult: ["Hepatobiliary imaging [FDA]."], paed: ["Safety and effectiveness < 18 years not established [FDA]."] },
  adult: [["Non-jaundiced (70 kg)", "74–185 MBq (2–5 mCi) IV [FDA]."], ["Bilirubin > 1.5 mg/dL", "111–370 MBq (3–10 mCi) IV [FDA]."], ["Repeat study", "Wait ≥ 24 h [FDA]."]],
  paed: { tiers: ["Not established [FDA]."], transition: "Adults.", calcNote: "Activity in MBq — no calculator." },
  adj: { other: "Recent food can empty the gallbladder — false non-visualisation [FDA]." },
  tox: { human: "Not described [NEP].", animal: LD, manage: "Supportive [NEP]." },
  contra: ["Hypersensitivity [FDA]."],
  ae: { common: ["Urticaria, rash (rare) [FDA]."], serious: ["Deaths infrequently reported with this agent class [FDA]"] },
  monitor: ["Measure dose in a calibrator immediately before injection [FDA]."],
  local: notBT(),
  calc: [],
  sources: [FDA("CHOLETEC (kit for Tc-99m mebrofenin) — Bracco", "fd085485-998d-42a3-879a-b2d96cb8aed7", "2025-11-29"), NEML_SRC],
  dose: { tagline: "HIDA scan agent — 74–185 MBq IV (111–370 MBq if bilirubin > 1.5 mg/dL); fast ≥ 4 h.",
    adult: [{ ind: "Hepatobiliary imaging", text: "74–185 MBq; jaundiced 111–370 MBq." }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("gadoxetate-disodium", {
  inn: "Gadoxetic acid (gadoxetate disodium)", atc: "V08CA10", cls: "Liver-specific gadolinium MRI contrast agent", risk: "Standard",
  linked: ["gadoterate-meglumine", "gadobutrol", "gadoteridol"],
  forms: ["Injection 0.25 mmol/mL: 10 mL and 15 mL vials [FDA]."],
  moa: "Extracellular then hepatocyte uptake with biliary excretion [FDA].",
  pk: ["Biphasic distribution; partly removed by haemodialysis [FDA]."],
  ind: { adult: ["Liver MRI to detect and characterise lesions in known or suspected focal liver disease [FDA]."], paed: ["Children incl. term neonates [FDA]."] },
  adult: [["Liver MRI", "0.025 mmol/kg actual body weight (0.1 mL/kg) IV at 1–2 mL/s, then saline flush [FDA]."]],
  paed: { tiers: ["Same dose from term neonates [FDA]."], transition: "Same.", calcNote: "0.025 mmol/kg = 0.1 mL/kg." },
  adj: { renal: "Avoid in GFR < 30 or AKI unless essential (NSF) [FDA].", preg: "Only if imaging is essential and cannot wait [FDA]." },
  tox: { human: "Not described [NEP].", animal: LD, manage: "Partially dialysable [FDA]." },
  contra: ["History of severe hypersensitivity to EOVIST [FDA]."],
  ae: { common: ["Nausea, headache, feeling hot, dizziness, back pain (≥ 0.5%) [FDA]."], serious: ["NSF; anaphylaxis; gadolinium retention [FDA]"] },
  monitor: ["Screen renal function in at-risk patients [FDA]."],
  local: notBT(),
  calc: [
    { drug: "gadoxetate-disodium", indication_id: "all", label: "Liver MRI — 0.025 mmol/kg IV (0.1 mL/kg)", route: "IV", population: pop(null, null, null, null),
      basis: "mg_per_kg", dose: { value: 0.025, unit: "mmol", per: "dose" }, interval_h: null, divided_doses: 1, caps: {}, weight_basis: "actual",
      formulations: [{ form: "vial", strength: 0.25, unit: "mmol/mL" }], rounding: "Nearest 0.1 mL", flags: ["1–2 mL/s, saline flush", "Not intrathecal"], sources: ["FDA"] }
  ],
  sources: [FDA("EOVIST (gadoxetate disodium) injection — Bayer", "6218b1e1-cbc3-4c14-bec7-528ac163a561", "2026-03-02"), NEML_SRC],
  dose: { tagline: "Hepatobiliary MRI contrast — 0.025 mmol/kg (0.1 mL/kg) IV from term neonates; NSF risk in severe kidney disease.",
    boxedTitle: "Risk associated with intrathecal use and nephrogenic systemic fibrosis", boxed: GBCA_BOX("EOVIST"),
    adult: [{ ind: "Liver MRI", text: "0.025 mmol/kg IV.", calc: ["all"] }],
    child: [{ ind: "Liver MRI (incl. term neonates)", text: "0.025 mmol/kg IV.", calc: ["all"] }] }
});

FDB_M("gadoterate-meglumine", {
  inn: "Gadoteric acid (gadoterate meglumine)", atc: "V08CA02", cls: "Macrocyclic ionic gadolinium MRI contrast agent", risk: "Standard",
  linked: ["gadoxetate-disodium", "gadobutrol", "gadoteridol"],
  forms: ["Injection 0.5 mmol/mL (376.9 mg/mL); vials, syringes, pharmacy bulk package [FDA]."],
  moa: "Extracellular paramagnetic contrast [UNVERIFIED-KNOWLEDGE].",
  pk: ["Elimination half-life ~1.4–2 h; dialysable [FDA]."],
  ind: { adult: ["MRI of brain, spine and associated tissues to show blood–brain barrier disruption or abnormal vascularity [FDA]."], paed: ["Children incl. term neonates [FDA]."] },
  adult: [["CNS MRI", "0.1 mmol/kg (0.2 mL/kg) IV bolus at ~2 mL/s (1–2 mL/s in children), then saline flush [FDA]."]],
  paed: { tiers: ["Same 0.1 mmol/kg from term neonates (≥ 37 weeks) [FDA]."], transition: "Same.", calcNote: "0.1 mmol/kg = 0.2 mL/kg." },
  adj: { renal: "Avoid in GFR < 30 or AKI unless essential (NSF) [FDA].", preg: "Only if essential [FDA]." },
  tox: { human: "Up to 0.3 mmol/kg tolerated [FDA].", animal: LD, manage: "Dialysable [FDA]." },
  contra: ["Clinically important hypersensitivity to gadoterate [FDA]."],
  ae: { common: ["Nausea, headache, injection-site pain/coldness, rash (≥ 0.2%) [FDA]."], serious: ["NSF; anaphylaxis incl. death; gadolinium retention [FDA]"] },
  monitor: ["Renal screening in at-risk patients [FDA]."],
  local: notBT(),
  calc: [
    { drug: "gadoterate-meglumine", indication_id: "all", label: "CNS MRI — 0.1 mmol/kg IV (0.2 mL/kg)", route: "IV", population: pop(null, null, null, null),
      basis: "mg_per_kg", dose: { value: 0.1, unit: "mmol", per: "dose" }, interval_h: null, divided_doses: 1, caps: {}, weight_basis: "actual",
      formulations: [{ form: "vial/syringe", strength: 0.5, unit: "mmol/mL" }], rounding: "Nearest 0.1 mL", flags: ["Saline flush", "Not intrathecal"], sources: ["FDA"] }
  ],
  sources: [FDA("CLARISCAN (gadoterate meglumine) injection — GE Healthcare", "c9e273b3-481f-4899-8913-95aaddcc7662", "2026-04-30"), NEML_SRC],
  dose: { tagline: "Macrocyclic MRI contrast — 0.1 mmol/kg (0.2 mL/kg) IV, adults and children from term birth.",
    boxedTitle: "Risk associated with intrathecal use and nephrogenic systemic fibrosis", boxed: GBCA_BOX("Clariscan"),
    adult: [{ ind: "Brain/spine MRI", text: "0.1 mmol/kg IV.", calc: ["all"] }],
    child: [{ ind: "Brain/spine MRI (incl. term neonates)", text: "0.1 mmol/kg IV.", calc: ["all"] }] }
});

FDB_M("rubidium-82rb-chloride", {
  inn: "Rubidium (82Rb) chloride", atc: "V09GX04", cls: "PET myocardial perfusion radiopharmaceutical (generator-produced)", risk: RADIO,
  linked: ["ammonia-13n", "technetium-99mtc-tetrofosmin", "regadenoson"],
  forms: ["Sr-82/Rb-82 generator (3,145–4,255 MBq Sr-82 at calibration), eluted with additive-free 0.9% saline [FDA]."],
  moa: "Potassium analogue taken up by perfused myocardium [UNVERIFIED-KNOWLEDGE].",
  pk: ["Physical half-life 75 s; decays to krypton-82 gas exhaled via lungs [FDA]."],
  ind: { adult: ["PET myocardial perfusion imaging at rest or pharmacologic stress in suspected or known CAD [FDA]."], paed: ["Not established [FDA]."] },
  adult: [["Dose", "10–30 MBq/kg (0.27–0.81 mCi/kg); max 2,220 MBq (60 mCi) per rest or stress component [FDA]."], ["Infusion", "15–30 mL/min into a large peripheral vein; volume ≤ 60 mL; image 60–90 s after the infusion [FDA]."]],
  paed: { tiers: ["Not established [FDA]."], transition: "Adults.", calcNote: "Activity in MBq — calculator shows MBq/kg with cap." },
  adj: { other: "Breastfeeding: resume ≥ 1 h after the infusion [FDA]." },
  tox: { human: "Radiation exposure from strontium breakthrough [FDA].", animal: LD, manage: "Evaluate absorbed dose; monitor bone marrow [FDA]." },
  contra: ["Generator ever eluted with any solution other than additive-free 0.9% saline [FDA]."],
  ae: { common: ["Related to pharmacologic stress agents [FDA]."], serious: ["Unintended radiation from Sr-82/Sr-85 breakthrough [FDA]"] },
  monitor: ["Daily generator quality control; stop at expiry limits (30 L eluate, 60 days, Sr-82 0.01 or Sr-85 0.1 µCi/mCi) [FDA]."],
  local: notBT(),
  calc: [
    { drug: "rubidium-82rb-chloride", indication_id: "pet", label: "Cardiac PET — 10–30 MBq/kg per component (max 2,220 MBq)", route: "IV", population: ADULT,
      basis: "mg_per_kg", dose: { value: 10, value_max: 30, unit: "MBq", per: "dose" }, interval_h: null, divided_doses: 1, caps: { max_single: 2220, unit: "MBq" }, weight_basis: "actual",
      formulations: [], rounding: "Nearest 10 MBq", flags: ["Rest and stress components separately", "Lowest dose for adequate images"], sources: ["FDA"] }
  ],
  sources: [FDA("RUBY-FILL (rubidium Rb 82 generator) — Jubilant DraxImage", "b3c0cc0c-2f4b-4e08-8a84-3cb77473c2e8", "2020-10-20"), NEML_SRC],
  dose: { tagline: "Generator PET perfusion agent — 10–30 MBq/kg (max 2,220 MBq) per rest/stress; saline-only elution and daily QC.",
    boxedTitle: "High-level radiation exposure with incorrect eluent or failed quality control",
    boxed: "High Level Radiation Exposure with Use of Incorrect Eluent: Patients are exposed to high radiation levels when the generator is eluted with the incorrect eluent due to high Sr 82 and Sr 85 breakthrough levels. Use only additive-free 0.9% Sodium Chloride Injection USP to elute the generator. Immediately stop the patient infusion and discontinue the use of the affected RUBY-FILL (Rb 82) generator, if the incorrect solution is used to elute the generator. Evaluate the patient's radiation absorbed dose and monitor for the effects of radiation to critical organs such as bone marrow. Excess Radiation Exposure with Failure to Follow Quality Control Testing Procedure: Excess radiation exposure occurs when the levels of Sr 82 or Sr 85 in the rubidium Rb 82 chloride injection exceed specified limits. The system automatically generates a record and saves the data for each generator eluate volume, including flushing and test volumes. Total cumulative eluate volumes are also recorded and saved for the life of the generator. Strictly adhere to the generator quality control testing procedure, to minimize the risk of excess radiation exposure, including daily testing and additional testing at Alert Limits. Stop use of a generator at any of the following Expiration Limits. Expiry Limits are: 30 L for the generator's cumulative eluate volume, or expiration date of the generator (60 days post-calibration), an eluate Sr 82 level of 0.01 mcCi/mCi (kBq/MBq) Rb 82, or an eluate Sr 85 level of 0.1 mcCi/mCi (kBq/MBq) Rb 82. [FDA]",
    adult: [{ ind: "Myocardial perfusion PET", text: "10–30 MBq/kg per component; max 2,220 MBq.", calc: ["pet"] }],
    child: [{ ind: "—", text: "Not established." }] }
});

/*NEXT*/
})();
