/* Clinical Disease Guide — Drug monograph database, batch FX-6 (10 Dec 2026): sonidegib, tazemetostat, tepotinib, tivozanib, trabectedin.
   Remaining index drugs with current labels. Sources: FDA labels (DailyMed set IDs) unless tagged otherwise.
   Same rules as js/fdb-a2.js. Uses FDB_M from js/fdb-a2.js (must load after it). */
(function () { // FX-6 scope
const NEML_SRC = ["BT-NEML", "National Essential Medicines List 2025 — Ministry of Health, Bhutan", ""];
const ISMP_SRC = ["ISMP", "ISMP list of high-alert medications in acute care settings — ISMP/ECRI", "https://home.ecri.org/blogs/guidance-insights-tools/high-alert-medications-in-acute-care-settings"];
const CU_DM = id => "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=" + id;
const notBT = (alt) => ({ neml: "Not on the Bhutan NEML 2025 [BT-NEML]." + (alt ? " " + alt : ""), strengths: "Not available through the Bhutan formulary.", stg: "Not in Bhutan STG 2024 [BT-STG]." });
const LD = "Animal LD50: Not established in primary source. [NEP]";
const ADULT = { min_age_months: 216, max_age_months: null, min_weight_kg: null, max_weight_kg: null };
const pop = (a, b, w1, w2) => ({ min_age_months: a, max_age_months: b, min_weight_kg: w1, max_weight_kg: w2 });
const ONC = "High-alert medication (antineoplastic agent) [ISMP]";

FDB_M("sonidegib", {
  inn: "Sonidegib", atc: "L01XJ02", cls: "Hedgehog pathway (smoothened) inhibitor", risk: ONC,
  linked: ["vismodegib"],
  forms: ["Capsules 200 mg [FDA]."],
  moa: "Blocks the smoothened receptor in the hedgehog pathway that drives basal cell carcinoma [UNVERIFIED-KNOWLEDGE].",
  pk: ["Half-life about 28 days [FDA]."],
  ind: { adult: ["Locally advanced BCC recurring after surgery/radiotherapy, or unsuitable for them [FDA]."], paed: ["Not established; premature epiphyseal fusion reported [FDA]."] },
  adult: [["Locally advanced BCC", "200 mg once daily on an empty stomach (≥ 1 h before or 2 h after food) [FDA]."], ["Before starting", "Pregnancy test; CK and kidney function [FDA]."], ["CK rise / muscle symptoms", "Interrupt for severe muscle symptoms or CK 2.5–10 × ULN (first time); resume 200 mg when resolved [FDA]."]],
  paed: { tiers: ["Not established [FDA]."], transition: "Adults.", calcNote: "Fixed 200 mg." },
  adj: { pregnancy: "Embryo-fetal death or severe birth defects — boxed warning; contraception 20 months (women), condoms 8 months (men) [FDA].", other: "No blood donation during and for 20 months after [FDA]." },
  tox: { human: "No specific data [NEP].", animal: LD, manage: "Supportive [UNVERIFIED-KNOWLEDGE]." },
  contra: ["None [FDA]."],
  ae: { common: ["Muscle spasms, alopecia, dysgeusia, fatigue, nausea, musculoskeletal pain, diarrhoea, weight loss, poor appetite, myalgia [FDA]."], serious: ["Embryo-fetal toxicity (boxed) [FDA]", "Musculoskeletal toxicity, CK rise, rhabdomyolysis risk [FDA]", "Premature epiphyseal fusion in children [FDA]"] },
  monitor: ["CK and creatinine at baseline and periodically [FDA]."],
  local: notBT(),
  calc: [
    { drug: "sonidegib", indication_id: "adult", label: "Locally advanced BCC — 200 mg once daily", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 200, unit: "mg", per: "dose" }, interval_h: 24, caps: { max_single: 200, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "capsule", strength: 200, unit: "mg", whole: true }], rounding: "One capsule", flags: ["Empty stomach", "Pregnancy test first", "Baseline CK"], sources: ["FDA"] }
  ],
  sources: [["FDA", "ODOMZO (sonidegib) capsules — Sun Pharma (NDA205266), label effective 2024-12-31", CU_DM("028312dc-d155-4fd5-8abd-6bb9f011d3cc")], ISMP_SRC, NEML_SRC],
  dose: { tagline: "Hedgehog inhibitor for locally advanced BCC — 200 mg daily on an empty stomach; strict contraception.",
    boxedTitle: "WARNING: EMBRYO-FETAL TOXICITY",
    boxed: "ODOMZO can cause embryo-fetal death or severe birth defects when administered to a pregnant woman. ODOMZO is embryotoxic, fetotoxic, and teratogenic in animals. Verify the pregnancy status of females of reproductive potential prior to initiating therapy. Advise females of reproductive potential to use effective contraception during treatment with ODOMZO and for at least 20 months after the last dose. Advise males of the potential risk of exposure through semen and to use condoms with a pregnant partner or a female partner of reproductive potential during treatment with ODOMZO and for at least 8 months after the last dose.",
    adult: [{ ind: "Locally advanced BCC", text: "200 mg once daily.", calc: ["adult"] }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("tazemetostat", {
  inn: "Tazemetostat", atc: "L01XX72", cls: "EZH2 methyltransferase inhibitor", risk: ONC,
  linked: [],
  forms: ["Tablets 200 mg [FDA]."],
  moa: "Inhibits EZH2 (histone methyltransferase) [FDA].",
  pk: ["Terminal half-life about 3.1 h; CYP3A [FDA]."],
  ind: { adult: ["Metastatic or locally advanced epithelioid sarcoma not resectable [FDA].", "Relapsed/refractory follicular lymphoma: EZH2-mutant after ≥ 2 therapies, or no satisfactory option (accelerated approval) [FDA]."], paed: ["Epithelioid sarcoma from 16 years [FDA]."] },
  adult: [["All indications", "800 mg orally twice daily, swallow whole, with or without food [FDA]."], ["Interactions", "Avoid strong/moderate CYP3A inhibitors (reduce dose if unavoidable) [FDA]."], ["Toxicity", "Reduce stepwise; stop if 400 mg BD not tolerated [FDA]."]],
  paed: { tiers: ["16 years and over (epithelioid sarcoma): as adults [FDA]."], transition: "Same.", calcNote: "800 mg BD." },
  adj: { pregnancy: "Fetal harm; effective non-hormonal contraception [FDA]." },
  tox: { human: "No specific data [NEP].", animal: LD, manage: "Supportive [UNVERIFIED-KNOWLEDGE]." },
  contra: ["None [FDA]."],
  ae: { common: ["Epithelioid sarcoma: pain, fatigue, nausea, poor appetite, vomiting, constipation [FDA].", "FL: fatigue, URTI, musculoskeletal pain, nausea, abdominal pain [FDA]."], serious: ["Secondary cancers: T-LBL, MDS, AML, B-ALL [FDA]", "Embryo-fetal toxicity [FDA]"] },
  monitor: ["Long-term watch for second cancers; blood counts [FDA]."],
  local: notBT(),
  calc: [
    { drug: "tazemetostat", indication_id: "adult", label: "800 mg twice daily", route: "PO", population: pop(192, null, null, null),
      basis: "fixed", dose: { value: 800, unit: "mg", per: "dose" }, interval_h: 12, caps: { max_single: 800, max_daily: 1600, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "tablet", strength: 200, unit: "mg", whole: true }], rounding: "Whole tablets", flags: ["FL: adults only", "Avoid CYP3A inhibitors"], sources: ["FDA"] }
  ],
  sources: [["FDA", "TAZVERIK (tazemetostat) tablets — Epizyme (NDA211723), label effective 2026-04-29", CU_DM("7db07b5f-4e22-467c-9c0a-f830b08dbb1d")], ISMP_SRC, NEML_SRC],
  dose: { tagline: "EZH2 inhibitor for epithelioid sarcoma (≥ 16 y) and follicular lymphoma — 800 mg twice daily.",
    adult: [{ ind: "Epithelioid sarcoma / FL", text: "800 mg BD.", calc: ["adult"] }],
    child: [{ ind: "≥ 16 years (ES)", text: "800 mg BD.", calc: ["adult"] }] }
});

FDB_M("tepotinib", {
  inn: "Tepotinib", atc: "L01EX21", cls: "MET kinase inhibitor", risk: ONC,
  linked: ["capmatinib", "crizotinib"],
  forms: ["Tablets 225 mg [FDA]."],
  moa: "Inhibits MET receptor tyrosine kinase in tumours with MET exon 14 skipping [UNVERIFIED-KNOWLEDGE].",
  pk: ["Half-life about 32 h [FDA]."],
  ind: { adult: ["Metastatic NSCLC with MET exon 14 skipping alterations [FDA]."], paed: ["Not established [FDA]."] },
  adult: [["METex14 NSCLC", "450 mg (two 225 mg tablets) once daily with food; swallow whole [FDA]."]],
  paed: { tiers: ["Not established [FDA]."], transition: "Adults.", calcNote: "450 mg daily." },
  adj: { pregnancy: "Fetal harm; contraception [FDA]." },
  tox: { human: "No specific data [NEP].", animal: LD, manage: "Supportive [UNVERIFIED-KNOWLEDGE]." },
  contra: ["None [FDA]."],
  ae: { common: ["Oedema, nausea, fatigue, musculoskeletal pain, diarrhoea, dyspnoea, poor appetite, rash [FDA]."], serious: ["ILD/pneumonitis — stop permanently [FDA]", "Hepatotoxicity [FDA]", "Pancreatic toxicity [FDA]"] },
  monitor: ["LFTs, amylase, lipase; respiratory symptoms [FDA]."],
  local: notBT(),
  calc: [
    { drug: "tepotinib", indication_id: "adult", label: "METex14 NSCLC — 450 mg once daily with food", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 450, unit: "mg", per: "dose" }, interval_h: 24, caps: { max_single: 450, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "tablet", strength: 225, unit: "mg", whole: true }], rounding: "Two tablets", flags: ["With food", "Stop for ILD"], sources: ["FDA"] }
  ],
  sources: [["FDA", "TEPMETKO (tepotinib) tablets — EMD Serono (NDA214096), label effective 2025-04-17", CU_DM("80a0f1b9-071a-47f5-9e67-32d638a669dc")], ISMP_SRC, NEML_SRC],
  dose: { tagline: "MET inhibitor for METex14 lung cancer — 450 mg once daily with food.",
    adult: [{ ind: "METex14 NSCLC", text: "450 mg daily with food.", calc: ["adult"] }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("tivozanib", {
  inn: "Tivozanib", atc: "L01EK03", cls: "VEGFR kinase inhibitor", risk: ONC,
  linked: ["sunitinib", "pazopanib", "cabozantinib"],
  forms: ["Capsules 1.34 mg and 0.89 mg [FDA]."],
  moa: "Inhibits VEGF receptors 1–3, blocking tumour angiogenesis [UNVERIFIED-KNOWLEDGE].",
  pk: ["Half-life about 111 h; CYP3A4 [FDA]."],
  ind: { adult: ["Relapsed or refractory advanced RCC after ≥ 2 prior systemic therapies [FDA]."], paed: ["Not established [FDA]."] },
  adult: [["Advanced RCC", "1.34 mg once daily for 21 days, then 7 days off (28-day cycle) [FDA]."], ["Moderate hepatic impairment", "0.89 mg, same schedule [FDA]."], ["Surgery", "Withhold ≥ 24 days before elective surgery; not for ≥ 2 weeks after major surgery [FDA]."]],
  paed: { tiers: ["Not established [FDA]."], transition: "Adults.", calcNote: "1.34 mg daily, 3 weeks on / 1 off." },
  adj: { hepatic: "Moderate: 0.89 mg [FDA].", pregnancy: "Fetal harm [UNVERIFIED-KNOWLEDGE]." },
  tox: { human: "No specific data [NEP].", animal: LD, manage: "Supportive [UNVERIFIED-KNOWLEDGE]." },
  contra: ["None [FDA]."],
  ae: { common: ["Fatigue, hypertension, diarrhoea, poor appetite, nausea, dysphonia, hypothyroidism, cough, stomatitis [FDA]."], serious: ["Hypertension and hypertensive crisis [FDA]", "Heart failure, cardiac ischaemia, arterial and venous thromboembolism [FDA]", "Haemorrhage, proteinuria, GI perforation and fistula [FDA]", "Thyroid dysfunction, impaired wound healing [FDA]"] },
  monitor: ["BP, urine protein, thyroid function [FDA]."],
  local: notBT(),
  calc: [
    { drug: "tivozanib", indication_id: "adult", label: "Advanced RCC — 1.34 mg daily, 21 days on / 7 off", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 1.34, unit: "mg", per: "dose" }, interval_h: 24, caps: { max_single: 1.34, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "capsule", strength: 1.34, unit: "mg", whole: true }], rounding: "One capsule", flags: ["21 days on, 7 off", "Moderate liver impairment: 0.89 mg", "Control BP first"], sources: ["FDA"] }
  ],
  sources: [["FDA", "FOTIVDA (tivozanib) capsules — AVEO (NDA212904), label effective 2026-11-11", CU_DM("de77155c-ecf2-4f15-9758-21d271449d83")], ISMP_SRC, NEML_SRC],
  dose: { tagline: "VEGFR inhibitor for advanced RCC — 1.34 mg daily, 21 days on / 7 off.",
    adult: [{ ind: "Advanced RCC", text: "1.34 mg daily, 3 weeks on / 1 off.", calc: ["adult"] }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("trabectedin", {
  inn: "Trabectedin", atc: "L01CX01", cls: "Alkylating antineoplastic (marine-derived)", risk: ONC,
  linked: ["doxorubicin", "dexamethasone"],
  forms: ["Powder for infusion 1 mg vial [FDA]."],
  moa: "Binds the DNA minor groove, disrupting transcription and DNA repair [UNVERIFIED-KNOWLEDGE].",
  pk: ["Terminal half-life about 175 h; CYP3A [FDA]."],
  ind: { adult: ["Unresectable or metastatic liposarcoma or leiomyosarcoma after an anthracycline regimen [FDA]."], paed: ["Not established [FDA]."] },
  adult: [["Sarcoma", "1.5 mg/m² IV over 24 h through a central line every 21 days [FDA]."], ["Premedication", "Dexamethasone 20 mg IV 30 min before each infusion [FDA]."], ["Liver", "Moderate impairment (bilirubin > 1.5–3 × ULN, AST/ALT < 8 × ULN): 0.9 mg/m²; severe: do not give [FDA]."], ["Hold", "Neutrophils < 1,500/mcL; CPK > 2.5 × ULN [FDA]."]],
  paed: { tiers: ["Not established [FDA]."], transition: "Adults.", calcNote: "1.5 mg/m² every 3 weeks." },
  adj: { hepatic: "Moderate 0.9 mg/m²; severe contraindicated in practice [FDA].", pregnancy: "Fetal harm; contraception [FDA]." },
  tox: { human: "No specific data [NEP].", animal: LD, manage: "Supportive [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Severe hypersensitivity (anaphylaxis) to trabectedin [FDA]."],
  ae: { common: ["Nausea, fatigue, vomiting, constipation, poor appetite, diarrhoea, oedema, dyspnoea, headache; raised AST/ALT, ALP, CPK, creatinine; cytopenias [FDA]."], serious: ["Fatal neutropenic sepsis [FDA]", "Rhabdomyolysis [FDA]", "Hepatotoxicity [FDA]", "Cardiomyopathy [FDA]", "Capillary leak syndrome [FDA]", "Extravasation tissue necrosis (central line) [UNVERIFIED-KNOWLEDGE]"] },
  monitor: ["Neutrophils, CPK, LFTs before each dose; LVEF at baseline and every 2–3 months [UNVERIFIED-KNOWLEDGE]."],
  local: notBT(),
  calc: [
    { drug: "trabectedin", indication_id: "adult", label: "Sarcoma — 1.5 mg/m² IV over 24 h every 21 days", route: "IV", population: ADULT,
      basis: "mg_per_m2", dose: { value: 1.5, unit: "mg", per: "dose" }, interval_h: 504, divided_doses: 1, caps: {}, weight_basis: "actual",
      formulations: [{ form: "vial", strength: 1, unit: "mg/vial" }], rounding: "Nearest 0.01 mg", flags: ["Central line, 24 h infusion", "Dexamethasone 20 mg IV first", "Moderate liver impairment: 0.9 mg/m²"], sources: ["FDA"] }
  ],
  sources: [["FDA", "YONDELIS (trabectedin) for injection — Janssen (NDA207953), label effective 2026-01-06", CU_DM("472bd78e-be17-4b9d-90f4-9482c3aec9ff")], ISMP_SRC, NEML_SRC],
  dose: { tagline: "Alkylator for liposarcoma and leiomyosarcoma — 1.5 mg/m² IV over 24 h every 3 weeks via central line.",
    adult: [{ ind: "Liposarcoma / leiomyosarcoma", text: "1.5 mg/m² every 21 days.", calc: ["adult"] }],
    child: [{ ind: "—", text: "Not established." }] }
});


})();
/* Brands (PharmEasy India, MedEx Bangladesh), 2026-12-10 */
(function(){ const B = {"trabectedin":{"IN":[["Trabec","Natco Pharma Ltd","Trabec 1Mg Dry Vial Of 1 Powder For Injection"]],"BD":[],"src":["https://pharmeasy.in/online-medicine-order/trabec-1-mg-injection-1-202134"]}};
  Object.entries(B).forEach(([id,b]) => { if (window.FDB && window.FDB[id] && !((window.FDB[id].brands||{}).IN||[]).length) window.FDB[id].brands = b; }); })();
