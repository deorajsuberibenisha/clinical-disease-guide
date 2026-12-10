/* Clinical Disease Guide — Drug monograph database, batch FX-16 (10 Dec 2026): gadobutrol, gadoteridol, gadopiclenol, gadodiamide, iopromide.
   Remaining index drugs with current labels. Sources: FDA labels (DailyMed set IDs) unless tagged otherwise.
   Same rules as js/fdb-a2.js. Uses FDB_M from js/fdb-a2.js (must load after it). */
(function () { // FX-16 scope
const NEML_SRC = ["BT-NEML", "National Essential Medicines List 2025 — Ministry of Health, Bhutan", ""];
const ISMP_SRC = ["ISMP", "ISMP list of high-alert medications in acute care settings — ISMP/ECRI", "https://home.ecri.org/blogs/guidance-insights-tools/high-alert-medications-in-acute-care-settings"];
const CU_DM = id => "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=" + id;
const notBT = (alt) => ({ neml: "Not on the Bhutan NEML 2025 [BT-NEML]." + (alt ? " " + alt : ""), strengths: "Not available through the Bhutan formulary.", stg: "Not in Bhutan STG 2024 [BT-STG]." });
const LD = "Animal LD50: Not established in primary source. [NEP]";
const ADULT = { min_age_months: 216, max_age_months: null, min_weight_kg: null, max_weight_kg: null };
const pop = (a, b, w1, w2) => ({ min_age_months: a, max_age_months: b, min_weight_kg: w1, max_weight_kg: w2 });
FDB_M("gadobutrol", {
  inn: "Gadobutrol", atc: "V08CA09", cls: "Macrocyclic gadolinium-based MRI contrast agent (1 mmol/mL)",
  linked: ["gadoteridol","gadopiclenol","iohexol"],
  forms: ["Injection 1 mmol/mL [FDA]."],
  moa: "Paramagnetic gadolinium shortens T1 relaxation, brightening tissues where it collects [UNVERIFIED-KNOWLEDGE].",
  pk: ["Renal excretion; elimination is slower with reduced kidney function [UNVERIFIED-KNOWLEDGE]."],
  ind: { adult: ["MRI of the CNS, breast (malignancy), MR angiography (supra-aortic/renal), cardiac MRI (perfusion and late enhancement) [FDA]."], paed: ["CNS MRI and MRA including term neonates [FDA]."] },
  adult: [["All indications","0.1 mmol/kg (= 0.1 mL/kg) IV bolus; cardiac MRI split into two equal injections [FDA]."]],
  paed: { tiers: ["Term neonates and children: 0.1 mmol/kg (0.1 mL/kg) [FDA]."], transition: "Same mmol/kg.", calcNote: "0.1 mL/kg." },
  adj: { renal: "GFR < 30 or AKI: avoid unless essential (NSF) [FDA].", other: "Gadolinium retention in brain, bone and skin; minimise repeat doses [UNVERIFIED-KNOWLEDGE]." },
  tox: { human: "No specific overdose data [NEP].", animal: LD, manage: "Haemodialysis removes gadolinium [UNVERIFIED-KNOWLEDGE]." },
  contra: ["History of severe hypersensitivity to gadobutrol [FDA]."],
  ae: { common: ["Headache, nausea, dizziness [FDA]."], serious: ["Nephrogenic systemic fibrosis (boxed) [FDA]", "Serious harm if given intrathecally (boxed) [FDA]", "Hypersensitivity incl. anaphylaxis [FDA]"] },
  monitor: ["Check eGFR in at-risk patients before use [FDA]."],
  local: notBT(),
  calc: [
    { drug: "gadobutrol", indication_id: "all", label: "MRI — 0.1 mmol/kg IV (0.1 mL/kg)", route: "IV", population: pop(null, null, null, null),
      basis: "mg_per_kg", dose: { value: 0.1, unit: "mmol", per: "dose" }, interval_h: null, divided_doses: 1, caps: {}, weight_basis: "actual",
      formulations: [{ form: "vial/syringe", strength: 1, unit: "mmol/mL" }], rounding: "Nearest 0.1 mL", flags: ["Single diagnostic dose","Cardiac MRI: two equal injections"], sources: ["FDA"] }
  ],
  sources: [["FDA", "GADAVIST (gadobutrol) injection — Bayer (NDA201277), label effective 2026-09-11", CU_DM("b7afe34d-b70f-41a5-b89c-561bdf29f046")], NEML_SRC],
  dose: { tagline: "Macrocyclic MRI contrast — 0.1 mmol/kg (0.1 mL/kg) IV; avoid in severe kidney disease.",
    boxedTitle: "WARNING: RISK ASSOCIATED WITH INTRATHECAL USE and NEPHROGENIC SYSTEMIC FIBROSIS",
    boxed: "Risk Associated with Intrathecal Use Intrathecal administration of gadolinium-based contrast agents (GBCAs) can cause serious adverse reactions including death, coma, encephalopathy, and seizures. GADAVIST is not approved for intrathecal use. Nephrogenic Systemic Fibrosis GBCAs increase the risk for nephrogenic systemic fibrosis (NSF) among patients with impaired elimination of the drugs. Avoid use of GADAVIST in these patients unless the diagnostic information is essential and not available with non-contrasted MRI or other modalities. NSF may result in fatal or debilitating fibrosis affecting the skin, muscle and internal organs. The risk for NSF appears highest among patients with: Chronic, severe kidney disease (GFR < 30 mL/min/1.73 m² ), or Acute kidney injury. Screen patients for acute kidney injury and other conditions that may reduce renal function. For patients at risk for chronically reduced renal function (for example, age > 60 years, hypertension or diabetes), estimate the glomerular filtration rate (GFR) through laboratory testing. For patients at highest risk for NSF, do not exceed the recommended GADAVIST dose and allow a sufficient period of time for elimination of the drug from the body prior to any re-administration.",
    adult: [{ ind: "MRI / MRA", text: "0.1 mL/kg IV.", calc: ["all"] }],
    child: [{ ind: "From term birth", text: "0.1 mL/kg IV.", calc: ["all"] }] }
});
FDB_M("gadoteridol", {
  inn: "Gadoteridol", atc: "V08CA04", cls: "Macrocyclic gadolinium-based MRI contrast agent (0.5 mmol/mL)",
  linked: ["gadobutrol","gadopiclenol"],
  forms: ["Injection 279.3 mg/mL (0.5 mmol/mL) [FDA]."],
  moa: "Paramagnetic gadolinium shortens T1 relaxation, brightening tissues where it collects [UNVERIFIED-KNOWLEDGE].",
  pk: ["Renal excretion; elimination is slower with reduced kidney function [UNVERIFIED-KNOWLEDGE]."],
  ind: { adult: ["MRI of the brain, spine and associated tissues; head and neck lesions [FDA]."], paed: ["CNS MRI including term neonates [FDA]."] },
  adult: [["CNS / head and neck","0.1 mmol/kg (0.2 mL/kg) IV, 10–60 mL/min or bolus; then ≥ 5 mL saline flush [FDA]."],["Adult CNS top-up","Extra 0.2 mmol/kg (0.4 mL/kg) within 30 min if needed [FDA]."]],
  paed: { tiers: ["Term neonates and children: 0.1 mmol/kg (0.2 mL/kg) [FDA]."], transition: "Same mmol/kg.", calcNote: "0.2 mL/kg." },
  adj: { renal: "GFR < 30 or AKI: avoid unless essential (NSF) [FDA].", other: "Gadolinium retention in brain, bone and skin; minimise repeat doses [UNVERIFIED-KNOWLEDGE]." },
  tox: { human: "No specific overdose data [NEP].", animal: LD, manage: "Haemodialysis removes gadolinium [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Allergic or hypersensitivity reaction to gadoteridol [FDA]."],
  ae: { common: ["Nausea, taste disturbance [FDA]."], serious: ["Nephrogenic systemic fibrosis (boxed) [FDA]", "Serious harm if given intrathecally (boxed) [FDA]", "Hypersensitivity incl. anaphylaxis [FDA]"] },
  monitor: ["Check eGFR in at-risk patients before use [FDA]."],
  local: notBT(),
  calc: [
    { drug: "gadoteridol", indication_id: "all", label: "MRI — 0.1 mmol/kg IV (0.2 mL/kg)", route: "IV", population: pop(null, null, null, null),
      basis: "mg_per_kg", dose: { value: 0.1, unit: "mmol", per: "dose" }, interval_h: null, divided_doses: 1, caps: {}, weight_basis: "actual",
      formulations: [{ form: "vial/syringe", strength: 0.5, unit: "mmol/mL" }], rounding: "Nearest 0.1 mL", flags: ["Saline flush ≥ 5 mL","Adult CNS: optional 0.2 mmol/kg top-up within 30 min"], sources: ["FDA"] }
  ],
  sources: [["FDA", "PROHANCE (gadoteridol) injection — Bracco (NDA020131), label effective 2025-03-14", CU_DM("778aee03-7d4c-481a-be8a-a75db0702f5a")], NEML_SRC],
  dose: { tagline: "Macrocyclic MRI contrast — 0.1 mmol/kg (0.2 mL/kg) IV; avoid in severe kidney disease.",
    boxedTitle: "WARNING: RISK ASSOCIATED WITH INTRATHECAL USE and NEPHROGENIC SYSTEMIC FIBROSIS",
    boxed: "Risk Associated with Intrathecal Use Intrathecal administration of gadolinium-based contrast agents (GBCAs) can cause serious adverse reactions including death, coma, encephalopathy, and seizures. ProHance is not approved for intrathecal use. Nephrogenic Systemic Fibrosis GBCAs increase the risk for nephrogenic systemic fibrosis (NSF) among patients with impaired elimination of the drugs. Avoid use of ProHance in these patients unless the diagnostic information is essential and not available with non-contrasted MRI or other modalities. NSF may result in fatal or debilitating systemic fibrosis affecting the skin, muscle and internal organs. The risk for NSF appears highest among patients with: chronic, severe kidney disease (GFR less than 30 mL/min/1.73 m² ), or acute kidney injury Screen patients for acute kidney injury and other conditions that may reduce renal function. For patients at risk for chronically reduced renal function (e.g. age greater than 60 years, hypertension or diabetes), estimate the glomerular filtration rate (GFR) through laboratory testing. For patients at highest risk for NSF, do not exceed the recommended ProHance dose and allow a sufficient period of time for elimination of the drug from the body prior to re-administration.",
    adult: [{ ind: "CNS / head and neck MRI", text: "0.2 mL/kg IV.", calc: ["all"] }],
    child: [{ ind: "From term birth", text: "0.2 mL/kg IV.", calc: ["all"] }] }
});
FDB_M("gadopiclenol", {
  inn: "Gadopiclenol", atc: "V08CA12", cls: "High-relaxivity macrocyclic gadolinium MRI contrast agent (0.5 mmol/mL)",
  linked: ["gadobutrol","gadoteridol"],
  forms: ["Injection 0.5 mmol/mL [FDA]."],
  moa: "Paramagnetic gadolinium shortens T1 relaxation, brightening tissues where it collects [UNVERIFIED-KNOWLEDGE].",
  pk: ["Renal excretion; elimination is slower with reduced kidney function [UNVERIFIED-KNOWLEDGE]."],
  ind: { adult: ["MRI of the CNS and body (head and neck, thorax, abdomen, pelvis, musculoskeletal) [FDA]."], paed: ["Same, including term neonates [FDA]."] },
  adult: [["All indications","0.05 mmol/kg (= 0.1 mL/kg) IV at about 2 mL/s, then saline flush [FDA]."]],
  paed: { tiers: ["Term neonates and children: 0.05 mmol/kg (0.1 mL/kg) [FDA]."], transition: "Same mmol/kg.", calcNote: "0.1 mL/kg (half the usual gadolinium dose)." },
  adj: { renal: "GFR < 30 or AKI: avoid unless essential (NSF) [FDA].", other: "Gadolinium retention in brain, bone and skin; minimise repeat doses [UNVERIFIED-KNOWLEDGE]." },
  tox: { human: "No specific overdose data [NEP].", animal: LD, manage: "Haemodialysis removes gadolinium [UNVERIFIED-KNOWLEDGE]." },
  contra: ["History of hypersensitivity to gadopiclenol [FDA]."],
  ae: { common: ["Injection-site pain, headache, nausea, injection-site warmth/coldness, dizziness, swelling, erythema [FDA]."], serious: ["Nephrogenic systemic fibrosis (boxed) [FDA]", "Serious harm if given intrathecally (boxed) [FDA]", "Hypersensitivity incl. anaphylaxis [FDA]"] },
  monitor: ["Check eGFR in at-risk patients before use [FDA]."],
  local: notBT(),
  calc: [
    { drug: "gadopiclenol", indication_id: "all", label: "MRI — 0.05 mmol/kg IV (0.1 mL/kg)", route: "IV", population: pop(null, null, null, null),
      basis: "mg_per_kg", dose: { value: 0.05, unit: "mmol", per: "dose" }, interval_h: null, divided_doses: 1, caps: {}, weight_basis: "actual",
      formulations: [{ form: "vial/syringe", strength: 0.5, unit: "mmol/mL" }], rounding: "Nearest 0.1 mL", flags: ["Half the usual gadolinium dose"], sources: ["FDA"] }
  ],
  sources: [["FDA", "VUEWAY (gadopiclenol) injection — Bracco (NDA216986), label effective 2026-04-03", CU_DM("192725e9-e83e-1a36-33f2-abee55792ab3")], NEML_SRC],
  dose: { tagline: "High-relaxivity MRI contrast — 0.05 mmol/kg (0.1 mL/kg) IV; avoid in severe kidney disease.",
    boxedTitle: "WARNING: RISK ASSOCIATED WITH INTRATHECAL USE and NEPHROGENIC SYSTEMIC FIBROSIS",
    boxed: "Risk Associated with Intrathecal Use Intrathecal administration of gadolinium-based contrast agents (GBCAs) can cause serious adverse reactions including death, coma, encephalopathy, and seizures. Vueway is not approved for intrathecal use. Nephrogenic Systemic Fibrosis GBCAs increase the risk for nephrogenic systemic fibrosis (NSF) among patients with impaired elimination of the drugs. Avoid use of Vueway in these patients unless the diagnostic information is essential and not available with non-contrasted MRI or other modalities. NSF may result in fatal or debilitating fibrosis affecting the skin, muscle and internal organs. The risk for NSF appears highest among patients with: Chronic, severe kidney disease (GFR < 30 mL/min/1.73 m² ), or Acute kidney injury. Screen patients for acute kidney injury and other conditions that may reduce renal function. For patients at risk for chronically reduced renal function (e.g. age > 60 years, hypertension, diabetes), estimate the glomerular filtration rate (GFR) through laboratory testing. For patients at highest risk for NSF, do not exceed the recommended Vueway dose and allow a sufficient period of time for elimination of the drug from the body prior to any re-administration.",
    adult: [{ ind: "CNS / body MRI", text: "0.1 mL/kg IV.", calc: ["all"] }],
    child: [{ ind: "From term birth", text: "0.1 mL/kg IV.", calc: ["all"] }] }
});
FDB_M("gadodiamide", {
  inn: "Gadodiamide", atc: "V08CA03", cls: "Linear gadolinium-based MRI contrast agent (0.5 mmol/mL)",
  linked: ["gadobutrol","gadoteridol"],
  forms: ["Injection 287 mg/mL (0.5 mmol/mL) [FDA]."],
  moa: "Paramagnetic gadolinium shortens T1 relaxation, brightening tissues where it collects [UNVERIFIED-KNOWLEDGE].",
  pk: ["Renal excretion; elimination is slower with reduced kidney function [UNVERIFIED-KNOWLEDGE]."],
  ind: { adult: ["MRI of brain, spine and associated tissues; thoracic, abdominal, pelvic and retroperitoneal lesions [FDA]."], paed: ["Same, 2–16 years [FDA]."] },
  adult: [["CNS and body cavities","0.1 mmol/kg (0.2 mL/kg) IV bolus [FDA]."],["Kidney imaging","0.05 mmol/kg (0.1 mL/kg) [FDA]."]],
  paed: { tiers: ["2–16 years: same mmol/kg [FDA]."], transition: "Same mmol/kg.", calcNote: "0.2 mL/kg (kidney 0.1 mL/kg)." },
  adj: { renal: "Contraindicated if GFR < 30 or AKI [FDA].", other: "Gadolinium retention in brain, bone and skin; minimise repeat doses [UNVERIFIED-KNOWLEDGE]." },
  tox: { human: "No specific overdose data [NEP].", animal: LD, manage: "Haemodialysis removes gadolinium [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Chronic severe kidney disease (GFR < 30) or acute kidney injury [FDA].","Prior hypersensitivity to gadodiamide [FDA]."],
  ae: { common: ["Nausea, headache, dizziness [FDA]."], serious: ["Nephrogenic systemic fibrosis (boxed) [FDA]", "Serious harm if given intrathecally (boxed) [FDA]", "Hypersensitivity incl. anaphylaxis [FDA]"] },
  monitor: ["Check eGFR in at-risk patients before use [FDA]."],
  local: notBT(),
  calc: [
    { drug: "gadodiamide", indication_id: "cns", label: "CNS / body — 0.1 mmol/kg IV (0.2 mL/kg)", route: "IV", population: pop(24, null, null, null),
      basis: "mg_per_kg", dose: { value: 0.1, unit: "mmol", per: "dose" }, interval_h: null, divided_doses: 1, caps: {}, weight_basis: "actual",
      formulations: [{ form: "vial/syringe", strength: 0.5, unit: "mmol/mL" }], rounding: "Nearest 0.1 mL", flags: ["Not with GFR < 30 or AKI"], sources: ["FDA"] },
    { drug: "gadodiamide", indication_id: "kid", label: "Kidney imaging — 0.05 mmol/kg IV (0.1 mL/kg)", route: "IV", population: pop(24, null, null, null),
      basis: "mg_per_kg", dose: { value: 0.05, unit: "mmol", per: "dose" }, interval_h: null, divided_doses: 1, caps: {}, weight_basis: "actual",
      formulations: [{ form: "vial/syringe", strength: 0.5, unit: "mmol/mL" }], rounding: "Nearest 0.1 mL", flags: ["Not with GFR < 30 or AKI"], sources: ["FDA"] }
  ],
  sources: [["FDA", "OMNISCAN (gadodiamide) injection — GE Healthcare (NDA020123), label effective 2025-04-18", CU_DM("1e9a37e2-f28a-4373-bf0f-3e9b60f42d8a")], NEML_SRC],
  dose: { tagline: "Linear MRI contrast (≥ 2 y) — 0.1 mmol/kg (0.2 mL/kg); contraindicated in severe kidney disease.",
    boxedTitle: "WARNING: RISK ASSOCIATED WITH INTRATHECAL USE and NEPHROGENIC SYSTEMIC FIBROSIS",
    boxed: "Risk Associated with Intrathecal Use Intrathecal administration of gadolinium-based contrast agents (GBCAs) can cause serious adverse reactions including death, coma, encephalopathy, and seizures. OMNISCAN is not approved for intrathecal use. Nephrogenic Systemic Fibrosis GBCAs increase the risk for nephrogenic systemic fibrosis (NSF) among patients with impaired elimination of the drugs. Avoid use of OMNISCAN in these patients unless the diagnostic information is essential and not available with non-contrasted MRI or other modalities. NSF may result in fatal or debilitating fibrosis affecting the skin, muscle and internal organs. Do not administer OMNISCAN to patients with: chronic, severe kidney disease (GFR < 30 mL/min/1.73 m² ), or acute kidney injury. Screen patients for acute kidney injury and other conditions that may reduce renal function. For patients at risk for chronically reduced renal function (e.g., age > 60 years, hypertension or diabetes), estimate the glomerular filtration rate (GFR) through laboratory testing. Do not exceed the recommended OMNISCAN dose and allow a sufficient period of time for elimination of the drug from the body prior to any readministration.",
    adult: [{ ind: "CNS / body", text: "0.2 mL/kg IV.", calc: ["cns"] }, { ind: "Kidney", text: "0.1 mL/kg IV.", calc: ["kid"] }],
    child: [{ ind: "2–16 years", text: "Same mL/kg.", calc: ["cns", "kid"] }] }
});
FDB_M("iopromide", {
  inn: "Iopromide", atc: "V08AB05", cls: "Low-osmolar non-ionic iodinated contrast agent",
  linked: ["iohexol", "iopamidol", "iodixanol"],
  forms: ["Injection 300 and 370 mg iodine/mL: 50–150 mL vials; 200 and 500 mL bulk packages [FDA]."],
  moa: "Iodine absorbs X-rays, outlining vessels and organs on CT and angiography [UNVERIFIED-KNOWLEDGE].",
  pk: ["Renal excretion, unchanged [UNVERIFIED-KNOWLEDGE]."],
  ind: { adult: ["Intra-arterial: cerebral, peripheral, coronary arteriography, ventriculography, visceral angiography, aortography [FDA].", "IV: excretory urography, contrast CT of head and body, contrast mammography [FDA]."], paed: ["From 2 years: cardiac angiography, urography, CT [FDA]."] },
  adult: [["Volume", "Individualised by procedure, concentration, age and weight — use the label's dosing tables (e.g. CT head 50–200 mL of 300 mgI/mL) [FDA]."], ["Children ≥ 2 y", "Typically 1–2 mL/kg; maximum total 3–4 mL/kg depending on procedure (label table) [FDA]."], ["Never intrathecal", "See boxed warning [FDA]."]],
  paed: { tiers: ["≥ 2 years: mL/kg by procedure, max 3–4 mL/kg total [FDA].", "0–3 years: thyroid function monitoring by risk [FDA]."], transition: "Adult volume tables.", calcNote: "Procedure-specific tables — no calculator." },
  adj: { renal: "Hydrate; contrast-induced acute kidney injury risk [FDA].", other: "Thyroid dysfunction in children 0–3 y [FDA]." },
  tox: { human: "No specific data [NEP].", animal: LD, manage: "Supportive; dialysis removes iodinated contrast [UNVERIFIED-KNOWLEDGE]." },
  contra: ["None [FDA]."],
  ae: { common: ["Injection-site and warmth sensations, nausea, headache [UNVERIFIED-KNOWLEDGE]."], serious: ["Intrathecal use can be fatal (boxed) [FDA]", "Hypersensitivity incl. anaphylaxis — premedication does not prevent it [FDA]", "Acute kidney injury [FDA]", "Cardiovascular reactions; thromboembolism [FDA]", "Extravasation injury [FDA]", "Thyroid dysfunction in young children [FDA]", "Severe cutaneous adverse reactions [FDA]"] },
  monitor: ["Kidney function in at-risk patients; thyroid tests in infants by risk [FDA]."],
  local: notBT(),
  calc: [],
  sources: [["FDA", "ULTRAVIST (iopromide) injection — Bayer, label effective 2026-03-02", CU_DM("df917c3a-59a2-4ed1-8470-8a5394c73325")], NEML_SRC],
  dose: { tagline: "Non-ionic iodinated contrast for CT, angiography and urography — volume by procedure table; never intrathecal.",
    boxedTitle: "WARNING: NOT FOR INTRATHECAL USE",
    boxed: "Intrathecal administration, even if inadvertent, may cause death, convulsions, cerebral hemorrhage, coma, paralysis, arachnoiditis, acute renal failure, cardiac arrest, seizures, rhabdomyolysis, hyperthermia, and brain edema. ULTRAVIST is not approved for intrathecal use.",
    adult: [{ ind: "CT / angiography / urography", text: "Volume by procedure table." }],
    child: [{ ind: "≥ 2 years", text: "mL/kg by procedure, max 3–4 mL/kg." }] }
});


})();
/* Brands (PharmEasy India, MedEx Bangladesh), 2026-12-10 */
(function(){ const B = {"gadobutrol":{"IN":[["Gadovist","Bayer Zydus Pharma","Gadovist Vial Of 7.5Ml Solution For Injection"]],"BD":[],"src":["https://pharmeasy.in/online-medicine-order/gadovist-vial-of-7-5ml-solution-for-injection-528154"]},"gadodiamide":{"IN":[],"BD":[["Gadoscan","Popular Pharmaceuticals PLC","287 mg/ml"],["Diascan","Techno Drugs Ltd","287 mg/ml"]],"src":["https://medex.com.bd/brands/16513/gadoscan-287-mg-injection","https://medex.com.bd/brands/16514/diascan-287-mg-injection"]},"iopromide":{"IN":[["Ultravist","Zydus Healthcare Limited","Ultravist 300Mg Injection 50Ml"]],"BD":[],"src":["https://pharmeasy.in/online-medicine-order/ultravist-300mg-inj-50ml-63428"]}};
  Object.entries(B).forEach(([id,b]) => { if (window.FDB && window.FDB[id] && !((window.FDB[id].brands||{}).IN||[]).length) window.FDB[id].brands = b; }); })();
