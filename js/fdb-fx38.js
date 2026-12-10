/* Clinical Disease Guide — Drug monograph database, batch FX-38 (10 Dec 2026): gallium-67ga-citrate, xenon-133xe-gas, sodium-iodide-123i, iobenguane-131i, sibutramine.
   Remaining index drugs with current labels. Sources: FDA labels (DailyMed set IDs) unless tagged otherwise.
   Same rules as js/fdb-a2.js. Uses FDB_M from js/fdb-a2.js (must load after it). */
(function () { // FX-38 scope
const NEML_SRC = ["BT-NEML", "National Essential Medicines List 2025 — Ministry of Health, Bhutan", ""];
const ISMP_SRC = ["ISMP", "ISMP list of high-alert medications in acute care settings — ISMP/ECRI", "https://home.ecri.org/blogs/guidance-insights-tools/high-alert-medications-in-acute-care-settings"];
const CU_DM = id => "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=" + id;
const notBT = (alt) => ({ neml: "Not on the Bhutan NEML 2025 [BT-NEML]." + (alt ? " " + alt : ""), strengths: "Not available through the Bhutan formulary.", stg: "Not in Bhutan STG 2024 [BT-STG]." });
const LD = "Animal LD50: Not established in primary source. [NEP]";
const ADULT = { min_age_months: 216, max_age_months: null, min_weight_kg: null, max_weight_kg: null };
const pop = (a, b, w1, w2) => ({ min_age_months: a, max_age_months: b, min_weight_kg: w1, max_weight_kg: w2 });
const DISC = "Discontinued in the US — last FDA label shown; check local availability.";

FDB_M("gallium-67ga-citrate", {
  inn: "Gallium (67Ga) citrate", atc: "V09HX01", cls: "Radioactive diagnostic agent (tumour/inflammation imaging)",
  linked: ["fludeoxyglucose-18f"],
  forms: ["Injection 74 MBq (2 mCi)/mL at calibration; contains benzyl alcohol; latex stopper [FDA].", DISC],
  moa: "Behaves like iron, binding transferrin; taken up by some tumours and inflammation [UNVERIFIED-KNOWLEDGE].",
  pk: ["~10% excreted in faeces in week 1; best images ~48 h (6–120 h) [FDA]."],
  ind: { adult: ["May demonstrate Hodgkin disease, lymphomas and bronchogenic carcinoma; aid in detecting some acute inflammatory lesions [FDA]."], paed: ["Not established [FDA]."] },
  adult: [["Imaging", "74–185 MBq (2–5 mCi) IV for a 70 kg adult; daily laxatives/enemas until final images [FDA]."]],
  paed: { tiers: ["Not established; benzyl alcohol caution in newborns [FDA]."], transition: "Adults.", calcNote: "Radiopharmaceutical — no calculator." },
  adj: { hepatic: "Benzyl alcohol caution in liver impairment [FDA]." },
  tox: { human: "—", animal: LD, manage: "—" },
  contra: ["None known [FDA]."],
  ae: { common: ["Rare: allergic reactions, rash, nausea [UNVERIFIED-KNOWLEDGE]."], serious: ["Latex allergy (stopper) [FDA]", "Benzyl alcohol toxicity in premature infants [FDA]"] },
  monitor: ["—"],
  local: notBT(),
  calc: [],
  sources: [["FDA", "Gallium Citrate Ga 67 Injection (Lantheus) — NDA017478, label 2018 (Drugs@FDA)", "https://www.accessdata.fda.gov/drugsatfda_docs/label/2018/017478s016lbl.pdf"], NEML_SRC],
  dose: { tagline: "Ga-67 scan for lymphoma, lung cancer and occult inflammation — 74–185 MBq IV, image at ~48 h.",
    adult: [{ ind: "Imaging", text: "74–185 MBq IV." }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("xenon-133xe-gas", {
  inn: "Xenon (133Xe) gas", atc: "V09EX03", cls: "Radioactive diagnostic gas (ventilation, cerebral blood flow)",
  linked: ["technetium-99mtc-sulfur-colloid"],
  forms: ["Gas vials 370 MBq (10 mCi) and 740 MBq (20 mCi) [FDA]."],
  moa: "Inert radioactive gas distributes with ventilation and blood flow [UNVERIFIED-KNOWLEDGE].",
  pk: ["Exhaled rapidly [UNVERIFIED-KNOWLEDGE]."],
  ind: { adult: ["Lung function and ventilation imaging; cerebral blood flow assessment [FDA]."], paed: ["Not established [FDA]."] },
  adult: [["Lung ventilation", "74–1,110 MBq (2–30 mCi) inhaled via closed respirator/spirometer [FDA]."], ["Cerebral blood flow", "370–1,110 MBq (10–30 mCi) [FDA]."]],
  paed: { tiers: ["Not established [FDA]."], transition: "Adults.", calcNote: "Radiopharmaceutical — no calculator." },
  adj: {},
  tox: { human: "—", animal: LD, manage: "—" },
  contra: ["None known [FDA]."],
  ae: { common: ["None attributed [FDA]."], serious: ["Radiation exposure; leak-proof system needed [FDA]"] },
  monitor: ["—"],
  local: notBT(),
  calc: [],
  sources: [["FDA", "Xenon Xe 133 Gas (Curium) — NDA018327, label 2016 (Drugs@FDA)", "https://www.accessdata.fda.gov/drugsatfda_docs/label/2016/018327s005lbl.pdf"], NEML_SRC],
  dose: { tagline: "Inhaled Xe-133 for lung ventilation scans and cerebral blood flow — 74–1,110 MBq by closed system.",
    adult: [{ ind: "Ventilation", text: "74–1,110 MBq inhaled." }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("sodium-iodide-123i", {
  inn: "Sodium iodide (123I)", atc: "V09FX02", cls: "Radioactive diagnostic agent (thyroid)",
  linked: ["sodium-iodide-131i", "iobenguane-123i"],
  forms: ["Oral capsules 3.7, 7.4, 14.8 MBq (100, 200, 400 µCi) at calibration; use within 30 h [FDA]."],
  moa: "Trapped and organified by the thyroid like iodide [UNVERIFIED-KNOWLEDGE].",
  pk: ["Thyroid measurement from 6 h [FDA]."],
  ind: { adult: ["Evaluating thyroid function and morphology (uptake and imaging) [FDA]."], paed: ["Under 18 only if benefit outweighs radiation risk [FDA]."] },
  adult: [["Uptake", "3.7 MBq (100 µCi) orally [FDA]."], ["Imaging", "Up to 14.8 MBq (400 µCi) orally [FDA]."]],
  paed: { tiers: ["Not established; only if benefit outweighs risk [FDA]."], transition: "Adults.", calcNote: "Radiopharmaceutical — no calculator." },
  adj: {},
  tox: { human: "—", animal: LD, manage: "—" },
  contra: ["None known [FDA]."],
  ae: { common: ["Rare: nausea, vomiting, rash, itch [FDA]."], serious: ["Radiation in pregnancy and children [FDA]"] },
  monitor: ["Pregnancy test in women [UNVERIFIED-KNOWLEDGE]."],
  local: notBT(),
  calc: [],
  sources: [["FDA", "Sodium Iodide I 123 capsules — NDA018671, label 2008 (Drugs@FDA)", "https://www.accessdata.fda.gov/drugsatfda_docs/label/2008/018671s016lbl.pdf"], NEML_SRC],
  dose: { tagline: "Oral I-123 for thyroid uptake and scans — 3.7 MBq for uptake, up to 14.8 MBq for imaging.",
    adult: [{ ind: "Thyroid", text: "3.7–14.8 MBq PO." }],
    child: [{ ind: "—", text: "Only if essential." }] }
});

FDB_M("iobenguane-131i", {
  inn: "Iobenguane (131I)", atc: "V10XA02", cls: "Radioactive therapeutic agent (MIBG)",
  linked: ["iobenguane-123i", "sodium-iodide-131i"],
  forms: ["Injection 555 MBq/mL (15 mCi/mL) [FDA].", DISC],
  moa: "Noradrenaline analogue taken up by the norepinephrine transporter, delivering beta radiation [UNVERIFIED-KNOWLEDGE].",
  pk: ["Renal excretion [UNVERIFIED-KNOWLEDGE]."],
  ind: { adult: ["MIBG-avid unresectable/metastatic phaeochromocytoma or paraganglioma needing systemic therapy [FDA]."], paed: ["From 12 y, same indication [FDA]."] },
  adult: [["Dosimetric dose", "> 50 kg: 185–222 MBq (5–6 mCi); ≤ 50 kg: 3.7 MBq/kg [FDA]."], ["Therapeutic (× 2, 90 days apart)", "> 62.5 kg: 18,500 MBq (500 mCi); ≤ 62.5 kg: 296 MBq/kg (8 mCi/kg); adjust by dosimetry [FDA]."], ["Before", "Pregnancy test; thyroid blockade; hold if platelets < 80,000 or ANC < 1,200 [FDA]."]],
  paed: { tiers: ["≥ 12 y: as adults by weight [FDA]."], transition: "Same.", calcNote: "Radiotherapy by MBq — no calculator." },
  adj: { renal: "Monitor renal function [FDA]." },
  tox: { human: "Myelosuppression [FDA].", animal: LD, manage: "Supportive [UNVERIFIED-KNOWLEDGE]." },
  contra: ["None [FDA]."],
  ae: { common: ["Grade 3–4: lymphopenia, neutropenia, thrombocytopenia, fatigue, anaemia, raised INR, nausea, dizziness, hypertension, vomiting [FDA]."], serious: ["Myelosuppression [FDA]", "MDS and acute leukaemia (12 months–7 years) [FDA]", "Hypothyroidism [FDA]", "Hypertension in first 24 h [FDA]", "Renal toxicity, pneumonitis, infertility, fetal harm [FDA]"] },
  monitor: ["FBC; TSH yearly; BP for 24 h after each dose; renal function [FDA]."],
  local: notBT(),
  calc: [],
  sources: [["FDA", "AZEDRA (iobenguane I 131) injection — NDA209607, label revised 2023-02 (Drugs@FDA)", "https://www.accessdata.fda.gov/drugsatfda_docs/label/2023/209607Orig1s002lbl.pdf"], NEML_SRC],
  dose: { tagline: "High-specific-activity I-131 MIBG for phaeochromocytoma/paraganglioma (discontinued 2024) — dosimetric dose, then two 500 mCi doses 90 days apart.",
    adult: [{ ind: "PPGL", text: "Dosimetry, then 2 × 18,500 MBq." }],
    child: [{ ind: "≥ 12 y", text: "By weight (296 MBq/kg ≤ 62.5 kg)." }] }
});

FDB_M("sibutramine", {
  inn: "Sibutramine", atc: "A08AA10", cls: "Serotonin–noradrenaline reuptake inhibitor (anti-obesity)",
  linked: ["orlistat", "phentermine"],
  forms: ["Capsules 5, 10, 15 mg [FDA].", "Withdrawn worldwide in 2010 (heart attack and stroke in SCOUT) [UNVERIFIED-KNOWLEDGE].", DISC],
  moa: "Inhibits serotonin and noradrenaline reuptake, increasing satiety [FDA].",
  pk: ["Active metabolites; CYP3A4 [UNVERIFIED-KNOWLEDGE]."],
  ind: { adult: ["Obesity (BMI ≥ 30, or ≥ 27 with risk factors) with a reduced-calorie diet [FDA]."], paed: ["Not established under 16 y [FDA]."] },
  adult: [["Obesity", "10 mg once daily; after 4 weeks may go to 15 mg; 5 mg if 10 mg not tolerated; > 15 mg not recommended [FDA]."], ["Review", "Reassess if < 4 lb lost in 4 weeks [FDA]."]],
  paed: { tiers: ["Not established under 16 y [FDA]."], transition: "Adult dose from 16 y.", calcNote: "Fixed 10 mg." },
  adj: {},
  tox: { human: "Tachycardia, hypertension, serotonin toxicity [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "Supportive [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Coronary disease, heart failure, tachycardia, PAD, arrhythmia, stroke/TIA [FDA].", "Uncontrolled hypertension > 145/90 [FDA].", "Age > 65 [FDA].", "MAOIs [FDA].", "Anorexia or bulimia [FDA].", "Other centrally acting weight-loss drugs; hypersensitivity [FDA]."],
  ae: { common: ["Dry mouth, anorexia, insomnia, constipation, headache [FDA]."], serious: ["MI and stroke in cardiovascular disease [FDA]", "Substantial rises in BP and pulse [FDA]", "Serotonin syndrome [UNVERIFIED-KNOWLEDGE]"] },
  monitor: ["BP and pulse regularly; weight [FDA]."],
  local: notBT(),
  calc: [
    { drug: "sibutramine", indication_id: "ob", label: "Obesity — 10 mg once daily (up to 15 mg)", route: "PO", population: pop(192, 792, null, null),
      basis: "fixed", dose: { value: 10, unit: "mg", per: "dose" }, interval_h: 24, caps: { max_single: 15, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "capsule", strength: 10, unit: "mg", whole: true }], rounding: "Whole capsules", flags: ["Contraindicated over 65", "Withdrawn product"], sources: ["FDA"] }
  ],
  sources: [["FDA", "MERIDIA (sibutramine hydrochloride monohydrate) capsules — NDA020632, label revised 2010 (Drugs@FDA)", "https://www.accessdata.fda.gov/drugsatfda_docs/label/2010/020632s034s035lbl.pdf"], NEML_SRC],
  dose: { tagline: "Anti-obesity SNRI withdrawn in 2010 for heart attacks and strokes — 10 mg daily (5–15).",
    adult: [{ ind: "Obesity", text: "10 mg daily.", calc: ["ob"] }],
    child: [{ ind: "≥ 16 y", text: "Adult dose.", calc: ["ob"] }] }
});


})();
/* Brands (PharmEasy India, MedEx Bangladesh), 2026-12-10 */
(function(){ const B = {};
  Object.entries(B).forEach(([id,b]) => { if (window.FDB && window.FDB[id] && !((window.FDB[id].brands||{}).IN||[]).length) window.FDB[id].brands = b; }); })();
