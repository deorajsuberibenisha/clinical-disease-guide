/* Clinical Disease Guide — Drug monograph database, batch FX-29 (10 Dec 2026): infigratinib, ingenol-mebutate, inotersen, lesinurad, lodoxamide.
   Remaining index drugs with current labels. Sources: FDA labels (DailyMed set IDs) unless tagged otherwise.
   Same rules as js/fdb-a2.js. Uses FDB_M from js/fdb-a2.js (must load after it). */
(function () { // FX-29 scope
const NEML_SRC = ["BT-NEML", "National Essential Medicines List 2025 — Ministry of Health, Bhutan", ""];
const ISMP_SRC = ["ISMP", "ISMP list of high-alert medications in acute care settings — ISMP/ECRI", "https://home.ecri.org/blogs/guidance-insights-tools/high-alert-medications-in-acute-care-settings"];
const CU_DM = id => "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=" + id;
const notBT = (alt) => ({ neml: "Not on the Bhutan NEML 2025 [BT-NEML]." + (alt ? " " + alt : ""), strengths: "Not available through the Bhutan formulary.", stg: "Not in Bhutan STG 2024 [BT-STG]." });
const LD = "Animal LD50: Not established in primary source. [NEP]";
const ADULT = { min_age_months: 216, max_age_months: null, min_weight_kg: null, max_weight_kg: null };
const pop = (a, b, w1, w2) => ({ min_age_months: a, max_age_months: b, min_weight_kg: w1, max_weight_kg: w2 });
const DISC = "Discontinued in the US — last FDA label shown; check local availability.";
const ONC = "High-alert medication (antineoplastic agent) [ISMP]";

FDB_M("infigratinib", {
  inn: "Infigratinib", atc: "L01EN03", cls: "FGFR kinase inhibitor", risk: ONC,
  linked: ["pemigatinib", "futibatinib", "ivosidenib"],
  forms: ["Capsules 25 mg and 100 mg [FDA].", DISC],
  moa: "Inhibits FGFR1–3 signalling [UNVERIFIED-KNOWLEDGE].",
  pk: ["Empty stomach (≥ 1 h before or 2 h after food); swallow whole [FDA]."],
  ind: { adult: ["Previously treated, unresectable or metastatic cholangiocarcinoma with FGFR2 fusion/rearrangement (accelerated approval) [FDA]."], paed: ["Not established [UNVERIFIED-KNOWLEDGE]."] },
  adult: [["Cholangiocarcinoma", "125 mg once daily for 21 days, then 7 days off (28-day cycles) [FDA]."], ["Kidney (CrCl 30–89)", "100 mg on the same schedule [FDA]."], ["Liver", "Mild: 100 mg; moderate: 75 mg [FDA]."]],
  paed: { tiers: ["Not established [UNVERIFIED-KNOWLEDGE]."], transition: "Adults.", calcNote: "Fixed; renal step." },
  adj: { renal: "CrCl 30–89: 100 mg [FDA].", hepatic: "Mild 100 mg; moderate 75 mg [FDA]." },
  tox: { human: "—", animal: LD, manage: "Supportive [UNVERIFIED-KNOWLEDGE]." },
  contra: ["None [FDA]."],
  ae: { common: ["Nail toxicity, stomatitis, dry eye, fatigue, alopecia, hand-foot syndrome, arthralgia, dysgeusia, constipation, abdominal pain, dry mouth, eyelash changes, diarrhoea, dry skin, poor appetite, blurred vision, vomiting [FDA]."], serious: ["Retinal pigment epithelial detachment — eye exam with OCT before, at 1 and 3 months, then every 3 months [FDA]", "Hyperphosphataemia with soft-tissue and vascular calcification [FDA]", "Embryo-fetal toxicity [FDA]"] },
  monitor: ["Phosphate; ophthalmology schedule [FDA]."],
  local: notBT(),
  calc: [
    { drug: "infigratinib", indication_id: "cca", label: "Cholangiocarcinoma — 125 mg daily, days 1–21 of 28", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 125, unit: "mg", per: "dose" }, interval_h: 24, caps: { max_single: 125, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "capsule", strength: 25, unit: "mg", whole: true }], rounding: "Whole capsules",
      renal: [{ crcl_min: 30, crcl_max: 89.999, action: "reduce_dose", set_value: 100, note: "CrCl 30–89: 100 mg daily, days 1–21" }, { crcl_min: 0, crcl_max: 29.999, action: "avoid", note: "CrCl < 30: no dose in the label — specialist decision" }],
      flags: ["7 days off each cycle", "Empty stomach", "Liver: mild 100 mg, moderate 75 mg"], sources: ["FDA"] }
  ],
  sources: [["FDA", "TRUSELTIQ (infigratinib) capsules — NDA214622, label 2021-05 (Drugs@FDA)", "https://www.accessdata.fda.gov/drugsatfda_docs/label/2021/214622s000lbl.pdf"], ISMP_SRC, NEML_SRC],
  dose: { tagline: "Oral FGFR inhibitor for FGFR2-fusion cholangiocarcinoma — 125 mg daily, 3 weeks on, 1 week off.",
    adult: [{ ind: "Cholangiocarcinoma", text: "125 mg d1–21 q28d.", calc: ["cca"] }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("ingenol-mebutate", {
  inn: "Ingenol mebutate", atc: "D06BX02", cls: "Topical cell-death inducer (actinic keratosis)",
  linked: ["imiquimod", "fluorouracil", "diclofenac"],
  forms: ["Gel 0.015% (face/scalp) and 0.05% (trunk/limbs), single-use tubes [FDA].", DISC],
  moa: "Rapid local necrosis then neutrophil-mediated inflammation [UNVERIFIED-KNOWLEDGE].",
  pk: ["—"],
  ind: { adult: ["Actinic keratosis [FDA]."], paed: ["Not established [UNVERIFIED-KNOWLEDGE]."] },
  adult: [["Face or scalp", "0.015% gel once daily for 3 days to one area of ~25 cm² (one tube) [FDA]."], ["Trunk or limbs", "0.05% gel once daily for 2 days [FDA]."], ["Avoid", "Eyes, periocular area, mouth and lips; unhealed skin [FDA]."]],
  paed: { tiers: ["Not established [UNVERIFIED-KNOWLEDGE]."], transition: "Adults.", calcNote: "Topical — no calculator." },
  adj: {},
  tox: { human: "—", animal: LD, manage: "Wash off; flush eyes [FDA]." },
  contra: ["Hypersensitivity to ingenol mebutate [FDA]."],
  ae: { common: ["Local skin reactions, application-site pain, itch, irritation, infection; periorbital oedema; nasopharyngitis; headache [FDA]."], serious: ["Eye injury incl. corneal burn after transfer [FDA]", "Non-melanoma skin cancer in treated areas [FDA]", "Severe local reactions (vesicles, ulceration) [FDA]"] },
  monitor: ["Skin over time for new cancers [FDA]."],
  local: notBT(),
  calc: [],
  sources: [["FDA", "PICATO (ingenol mebutate) gel — NDA202833, label revised 2021-03 (Drugs@FDA)", "https://www.accessdata.fda.gov/drugsatfda_docs/label/2021/202833s013lbl.pdf"], NEML_SRC],
  dose: { tagline: "Short-course gel for actinic keratosis — 0.015% × 3 days (face/scalp) or 0.05% × 2 days (trunk/limbs).",
    adult: [{ ind: "Actinic keratosis", text: "3-day or 2-day course." }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("inotersen", {
  inn: "Inotersen", atc: "N07XX15", cls: "Transthyretin-directed antisense oligonucleotide",
  linked: ["patisiran", "vutrisiran", "tafamidis"],
  forms: ["Prefilled syringe 284 mg/1.5 mL [FDA].", "REMS-restricted [FDA].", DISC],
  moa: "Degrades TTR mRNA, lowering transthyretin production [UNVERIFIED-KNOWLEDGE].",
  pk: ["—"],
  ind: { adult: ["Polyneuropathy of hereditary transthyretin amyloidosis in adults [FDA]."], paed: ["Not established [UNVERIFIED-KNOWLEDGE]."] },
  adult: [["hATTR polyneuropathy", "284 mg SC once weekly [FDA]."], ["Before and during", "Platelets weekly (more often if < 75 ×10⁹/L); creatinine, eGFR, urinalysis, UPCR every 2 weeks; continue 8 weeks after stopping [FDA]."], ["Hold", "eGFR < 45 or UPCR ≥ 1,000 mg/g pending evaluation [FDA]."]],
  paed: { tiers: ["Not established [UNVERIFIED-KNOWLEDGE]."], transition: "Adults.", calcNote: "Fixed 284 mg weekly." },
  adj: { renal: "Hold if eGFR < 45 [FDA].", other: "Vitamin A supplement (RDA) [FDA]." },
  tox: { human: "—", animal: LD, manage: "Supportive [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Platelets < 100 ×10⁹/L [FDA].", "Previous inotersen glomerulonephritis [FDA].", "Hypersensitivity to inotersen [FDA]."],
  ae: { common: ["Injection-site reactions, nausea, headache, fatigue, thrombocytopenia, fever [FDA]."], serious: ["Severe thrombocytopenia, fatal intracranial bleed (boxed) [FDA]", "Glomerulonephritis, dialysis-dependent kidney failure (boxed) [FDA]", "Stroke and cervicocephalic arterial dissection [FDA]", "Inflammatory/immune neurological reactions, liver injury, low vitamin A [FDA]"] },
  monitor: ["Platelets weekly; renal panel and UPCR 2-weekly; LFTs 4-monthly [FDA]."],
  local: notBT(),
  calc: [
    { drug: "inotersen", indication_id: "hattr", label: "hATTR polyneuropathy — 284 mg SC once weekly", route: "SC", population: ADULT,
      basis: "fixed", dose: { value: 284, unit: "mg", per: "dose" }, interval_h: 168, caps: { max_single: 284, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "prefilled syringe", strength: 284, unit: "mg" }], rounding: "Syringe",
      renal: [{ crcl_min: 0, crcl_max: 44.999, action: "avoid", note: "eGFR < 45: hold doses pending evaluation (label)" }],
      flags: ["Platelets weekly; hold if < 100", "Vitamin A supplement"], sources: ["FDA"] }
  ],
  sources: [["FDA", "TEGSEDI (inotersen) injection — NDA211172, label revised 2024-01 (Drugs@FDA)", "https://www.accessdata.fda.gov/drugsatfda_docs/label/2024/211172s014lbl.pdf"], NEML_SRC],
  dose: { tagline: "Weekly SC antisense drug for hATTR polyneuropathy — 284 mg weekly with strict platelet and kidney monitoring.",
    boxedTitle: "WARNING: THROMBOCYTOPENIA AND GLOMERULONEPHRITIS",
    boxed: "Thrombocytopenia: TEGSEDI causes reductions in platelet count that may result in sudden and unpredictable thrombocytopenia, which can be life-threatening. One clinical trial patient died from intracranial hemorrhage. TEGSEDI is contraindicated in patients with a platelet count below 100 x 10⁹/L. Prior to starting TEGSEDI, obtain a platelet count. During treatment, monitor platelet counts weekly if values are 75 x 10⁹/L or greater, and more frequently if values are less than 75 x 10⁹/L. If a patient develops signs or symptoms of thrombocytopenia, obtain a platelet count as soon as possible. The patient should not receive additional TEGSEDI unless a platelet count is determined to be interpretable and acceptable by a medical professional. Following discontinuation of treatment for any reason, continue to monitor platelet count for 8 weeks, or longer if platelet counts are less than 100 x 10⁹/L, to verify that platelet counts remain above 75 x 10⁹/L. Glomerulonephritis: TEGSEDI can cause glomerulonephritis that may require immunosuppressive treatment and may result in dialysis-dependent renal failure. One clinical trial patient who developed glomerulonephritis and did not receive immunosuppressive treatment remained dialysis-dependent. In clinical trials, cases of glomerulonephritis were accompanied by nephrotic syndrome, which can have manifestations of edema, hypercoagulability with venous or arterial thrombosis, and increased susceptibility to infection. TEGSEDI should generally not be initiated in patients with urinary protein to creatinine ratio (UPCR) of 1000 mg/g or higher. Prior to starting TEGSEDI, measure the serum creatinine, estimated glomerular filtration rate (eGFR), urine protein to creatinine ratio (UPCR), and perform a urinalysis. During treatment, monitor serum creatinine, eGFR, urinalysis, and UPCR every two weeks. TEGSEDI should not be given to patients who develop a UPCR of 1000 mg/g or higher, or eGFR below 45 mL/minute/1.73 m², pending further evaluation of the cause. If a dose is held, once eGFR increases to 45 mL/minute/1.73 m², UPCR decreases to below 1000 mg/g, or the underlying cause of the decline in renal function is corrected, weekly dosing may be reinitiated. In patients with UPCR of 2000 mg/g or higher, perform further evaluation for acute glomerulonephritis, as clinically indicated. If acute glomerulonephritis is confirmed, TEGSEDI should be permanently discontinued. TEGSEDI REMS Program: Because of the risks of serious bleeding caused by severe thrombocytopenia and because of glomerulonephritis, both of which require frequent monitoring, TEGSEDI is available only through a restricted distribution program under a Risk Evaluation and Mitigation Strategy (REMS) called the TEGSEDI REMS Program.",
    adult: [{ ind: "hATTR-PN", text: "284 mg SC weekly.", calc: ["hattr"] }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("lesinurad", {
  inn: "Lesinurad", atc: "M04AB05", cls: "URAT1 inhibitor (uricosuric)",
  linked: ["allopurinol", "febuxostat", "probenecid", "colchicine"],
  forms: ["Tablets 200 mg [FDA].", DISC],
  moa: "Inhibits URAT1 and OAT4, raising renal urate excretion [UNVERIFIED-KNOWLEDGE].",
  pk: ["Morning with food and water; CYP2C9 substrate [FDA]."],
  ind: { adult: ["Gout hyperuricaemia not at target on a xanthine oxidase inhibitor — only in combination with it [FDA]."], paed: ["Not established [UNVERIFIED-KNOWLEDGE]."] },
  adult: [["Gout (with allopurinol or febuxostat)", "200 mg once daily in the morning; maximum 200 mg/day; stay hydrated [FDA]."], ["Kidney", "Do not start if CrCl < 45; stop if persistently < 45 [FDA]."]],
  paed: { tiers: ["Not established [UNVERIFIED-KNOWLEDGE]."], transition: "Adults.", calcNote: "Fixed; renal cut-off." },
  adj: { renal: "Not if CrCl < 45 [FDA]." },
  tox: { human: "—", animal: LD, manage: "Supportive [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Severe renal impairment, ESRD, kidney transplant, dialysis [FDA].", "Tumour lysis syndrome or Lesch–Nyhan syndrome [FDA]."],
  ae: { common: ["Headache, influenza, raised creatinine, GORD [FDA]."], serious: ["Acute renal failure, worse without a xanthine oxidase inhibitor (boxed) [FDA]", "Major adverse cardiovascular events (causality unclear) [FDA]", "Gout flares on starting [UNVERIFIED-KNOWLEDGE]"] },
  monitor: ["Creatinine before and during; serum urate [FDA]."],
  local: notBT(),
  calc: [
    { drug: "lesinurad", indication_id: "gout", label: "Gout (with XO inhibitor) — 200 mg once daily", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 200, unit: "mg", per: "dose" }, interval_h: 24, caps: { max_single: 200, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "tablet", strength: 200, unit: "mg", whole: true }], rounding: "Whole tablets",
      renal: [{ crcl_min: 0, crcl_max: 44.999, action: "avoid", note: "CrCl < 45: do not start; stop if persistently below 45" }],
      flags: ["Never alone — with allopurinol or febuxostat", "Morning with food"], sources: ["FDA"] }
  ],
  sources: [["FDA", "ZURAMPIC (lesinurad) tablets — NDA207988, label 2015-12 (Drugs@FDA)", "https://www.accessdata.fda.gov/drugsatfda_docs/label/2015/207988lbl.pdf"], NEML_SRC],
  dose: { tagline: "Uricosuric add-on for gout — 200 mg each morning, always with allopurinol or febuxostat; not if CrCl < 45.",
    boxedTitle: "WARNING: RISK OF ACUTE RENAL FAILURE, MORE COMMON WHEN USED WITHOUT A XANTHINE OXIDASE INHIBITOR",
    boxed: "Acute renal failure has occurred with ZURAMPIC and was more common when ZURAMPIC was given alone. ZURAMPIC should be used in combination with a xanthine oxidase inhibitor.",
    adult: [{ ind: "Gout", text: "200 mg daily + XO inhibitor.", calc: ["gout"] }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("lodoxamide", {
  inn: "Lodoxamide", atc: "S01GX05", cls: "Ophthalmic mast-cell stabiliser",
  linked: ["cromoglicic-acid", "olopatadine", "emedastine"],
  forms: ["Eye drops 0.1% (as tromethamine), 10 mL [FDA].", DISC],
  moa: "Stabilises mast cells, preventing mediator release [UNVERIFIED-KNOWLEDGE].",
  pk: ["—"],
  ind: { adult: ["Vernal keratoconjunctivitis, vernal conjunctivitis, vernal keratitis [FDA]."], paed: ["From 2 y [FDA]."] },
  adult: [["Vernal disease", "1–2 drops in each affected eye 4 times daily for up to 3 months [FDA]."]],
  paed: { tiers: ["> 2 y: as adults [FDA]."], transition: "Same.", calcNote: "Eye drops — no calculator." },
  adj: {},
  tox: { human: "—", animal: LD, manage: "—" },
  contra: ["Hypersensitivity to any component [FDA]."],
  ae: { common: ["Transient burning, stinging or discomfort (~15%); itching, blurred vision, dry eye, tearing (1–5%) [FDA]."], serious: ["—"] },
  monitor: ["—"],
  local: notBT(),
  calc: [],
  sources: [["Harriet Lane", "The Harriet Lane Handbook, 23rd ed. (Johns Hopkins Hospital; Elsevier 2023) — Chapter 30 Formulary and Chapter 31 Drugs in Kidney Failure; children's doses checked Dec 2026", ""], ["FDA", "ALOMIDE (lodoxamide tromethamine) ophthalmic solution 0.1% — NDA020191, label 2002 (Drugs@FDA)", "https://www.accessdata.fda.gov/drugsatfda_docs/label/2003/20191slr018_alomide_lbl.pdf"], NEML_SRC],
  dose: { tagline: "Mast-cell stabiliser eye drop for vernal keratoconjunctivitis (> 2 y) — 1–2 drops 4 times daily up to 3 months.",
    adult: [{ ind: "Vernal KC", text: "1–2 drops QDS." }],
    child: [{ ind: "> 2 y", text: "1–2 drops QDS." }] }
});


})();
/* Brands (PharmEasy India, MedEx Bangladesh), 2026-12-10 */
(function(){ const B = {};
  Object.entries(B).forEach(([id,b]) => { if (window.FDB && window.FDB[id] && !((window.FDB[id].brands||{}).IN||[]).length) window.FDB[id].brands = b; }); })();
