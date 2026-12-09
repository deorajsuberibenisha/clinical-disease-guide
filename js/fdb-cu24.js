/* Clinical Disease Guide — Drug monograph database, batch CU-24 (9 Dec 2026): romiplostim, plerixafor, trastuzumab emtansine, trastuzumab deruxtecan, tretinoin.
   Common drugs, priority list. Sources: FDA labels (DailyMed set IDs).
   Same rules as js/fdb-a2.js. Uses FDB_M from js/fdb-a2.js (must load after it). */
(function () { // CU-24 scope
const NEML_SRC = ["BT-NEML", "National Essential Medicines List 2025 — Ministry of Health, Bhutan", ""];
const ISMP_SRC = ["ISMP", "ISMP list of high-alert medications in acute care settings — ISMP/ECRI", "https://home.ecri.org/blogs/guidance-insights-tools/high-alert-medications-in-acute-care-settings"];
const CU_DM = id => "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=" + id;
const notBT = (alt) => ({ neml: "Not on the Bhutan NEML 2025 [BT-NEML]." + (alt ? " " + alt : ""), strengths: "Not available through the Bhutan formulary.", stg: "Not in Bhutan STG 2024 [BT-STG]." });
const LD = "Animal LD50: Not established in primary source. [NEP]";
const ADULT = { min_age_months: 216, max_age_months: null, min_weight_kg: null, max_weight_kg: null };
const pop = (a, b, w1, w2) => ({ min_age_months: a, max_age_months: b, min_weight_kg: w1, max_weight_kg: w2 });
const ONC = "High-alert medication (antineoplastic agent) [ISMP]";

FDB_M("romiplostim", {
  inn: "Romiplostim", atc: "B02BX04", cls: "Thrombopoietin receptor agonist (peptibody)", risk: "Standard",
  linked: ["eltrombopag", "avatrombopag", "prednisolone"],
  forms: ["Powder for injection 125, 250, 500 micrograms single-dose vials (Nplate) [FDA]."],
  moa: "Binds and activates the thrombopoietin (TPO) receptor, increasing platelet production [FDA].",
  pk: ["Half-life 1–34 days (median 3.5 days) in ITP [FDA]."],
  ind: { adult: ["ITP with insufficient response to corticosteroids, immunoglobulins or splenectomy [FDA].", "Acute exposure to myelosuppressive radiation (HS-ARS) — to improve survival [FDA]."], paed: ["ITP for ≥ 6 months, age ≥ 1 year, insufficient response to other treatment [FDA].", "HS-ARS, including term neonates [FDA]."] },
  adult: [["ITP", "Start 1 microgram/kg SC once weekly (actual body weight); adjust weekly by 1 microgram/kg to keep platelets ≥ 50 × 10⁹/L; max 10 micrograms/kg/week [FDA]."], ["Dose adjustment", "Platelets > 200 and ≤ 400 × 10⁹/L for 2 weeks: reduce by 1 microgram/kg; > 400: hold, check weekly, restart 1 microgram/kg lower when < 200 [FDA]."], ["Stopping rule", "Stop if platelets do not rise enough after 4 weeks at 10 micrograms/kg [FDA]."], ["Radiation (HS-ARS)", "10 micrograms/kg SC once, as soon as possible after exposure > 2 Gy [FDA]."]],
  paed: { tiers: ["ITP (≥ 1 year): start 1 microgram/kg weekly, same adjustment steps, max 10 micrograms/kg [FDA].", "HS-ARS (incl. term neonates): 10 micrograms/kg SC once [FDA]."], transition: "Same mcg/kg.", calcNote: "micrograms/kg; volume often tiny — syringe with 0.01 mL marks." },
  adj: { other: "Not for thrombocytopenia from MDS or any cause other than ITP [FDA]." },
  tox: { human: "Overdose can raise platelets too far and cause thrombosis [FDA].", animal: LD, manage: "Stop romiplostim, monitor platelets; restart per dosing rules [FDA]." },
  contra: ["None [FDA]."],
  ae: { common: ["Arthralgia, dizziness, insomnia, myalgia, limb and abdominal pain (adults); bruising, URTI, sore throat (children) [FDA]."], serious: ["Progression of MDS to AML [FDA]", "Thrombosis incl. portal vein thrombosis in chronic liver disease [FDA]", "Loss of response (neutralising antibodies) [FDA]"] },
  monitor: ["FBC weekly while adjusting, then monthly; weekly for ≥ 2 weeks after stopping [FDA]."],
  local: notBT("Specialist haematology supply only."),
  calc: [
    { drug: "romiplostim", indication_id: "itp", label: "ITP — start 1 microgram/kg SC weekly", route: "SC", population: pop(12, null, null, null),
      basis: "mg_per_kg", dose: { value: 1, unit: "microgram", per: "dose" }, interval_h: 168, caps: {}, weight_basis: "actual",
      formulations: [{ form: "vial", strength: 125, unit: "microgram" }], rounding: "Syringe with 0.01 mL graduations",
      flags: ["Adjust by 1 microgram/kg weekly", "Max 10 micrograms/kg/week", "Hold if platelets > 400"], sources: ["FDA"] },
    { drug: "romiplostim", indication_id: "ars", label: "Radiation (HS-ARS) — 10 micrograms/kg SC once", route: "SC", population: pop(0, null, null, null),
      basis: "mg_per_kg", dose: { value: 10, unit: "microgram", per: "dose" }, interval_h: null, caps: {}, weight_basis: "actual",
      formulations: [{ form: "vial", strength: 125, unit: "microgram" }], rounding: "Syringe with 0.01 mL graduations",
      flags: ["Single dose", "As soon as possible after > 2 Gy", "Give even without a blood count"], sources: ["FDA"] }
  ],
  sources: [["FDA", "NPLATE (romiplostim) for injection — Amgen (BLA125268), label effective 2026-06-23", CU_DM("c45f9a58-37c1-4f76-8e36-97d38c577037")], NEML_SRC],
  dose: { tagline: "Weekly TPO-receptor agonist for refractory ITP — start 1 microgram/kg SC, titrate to platelets ≥ 50, max 10.",
    adult: [{ ind: "ITP", text: "1 microgram/kg SC weekly, titrate.", calc: ["itp"] }, { ind: "Radiation", text: "10 micrograms/kg SC once.", calc: ["ars"] }],
    child: [{ ind: "ITP (≥ 1 y)", text: "1 microgram/kg SC weekly, titrate.", calc: ["itp"] }, { ind: "Radiation", text: "10 micrograms/kg SC once.", calc: ["ars"] }] }
});

FDB_M("plerixafor", {
  inn: "Plerixafor", atc: "L03AX16", cls: "CXCR4 antagonist (stem-cell mobiliser)", risk: "Standard",
  linked: ["filgrastim"],
  forms: ["Injection 24 mg/1.2 mL (20 mg/mL) single-dose vial (Mozobil) [FDA]."],
  moa: "Blocks the CXCR4 receptor so SDF-1α can no longer hold stem cells in the marrow; stem cells move into the blood [FDA].",
  pk: ["Terminal half-life 5.3 h with normal kidney function; cleared by the kidney [FDA]."],
  ind: { adult: ["With filgrastim, to mobilise stem cells for collection and autologous transplant in NHL and multiple myeloma [FDA]."], paed: ["Not established [FDA]."] },
  adult: [["Stem-cell mobilisation", "After 4 days of filgrastim: 0.24 mg/kg SC (or 20 mg fixed if ≤ 83 kg) about 11 h before apheresis, daily for up to 4 days; max 40 mg/day [FDA]."], ["Volume", "0.012 × actual body weight (kg) = mL to give [FDA]."], ["CrCl ≤ 50 mL/min", "0.16 mg/kg (or 13 mg if ≤ 83 kg); max 27 mg/day [FDA]."]],
  paed: { tiers: ["Not established [FDA]."], transition: "Adults.", calcNote: "mg/kg on actual weight." },
  adj: { renal: "CrCl ≤ 50 mL/min: one-third less — 0.16 mg/kg, max 27 mg/day [FDA].", other: "Do not use in leukaemia — may mobilise leukaemic cells [FDA]. Dosing above 175% of ideal body weight not studied [FDA]." },
  tox: { human: "Above 0.24 mg/kg, GI upset, vasovagal reactions, orthostatic hypotension and syncope may be more frequent [FDA].", animal: LD, manage: "Supportive [UNVERIFIED-KNOWLEDGE]." },
  contra: ["History of hypersensitivity to plerixafor (anaphylactic shock reported) [FDA]."],
  ae: { common: ["Diarrhoea, nausea, injection-site reactions [UNVERIFIED-KNOWLEDGE]."], serious: ["Anaphylaxis and serious hypersensitivity [FDA]", "Leukocytosis, thrombocytopenia [FDA]", "Splenic enlargement and possible rupture — check left upper quadrant or shoulder pain [FDA]"] },
  monitor: ["Observe during and after the injection; blood and platelet counts [FDA]."],
  local: notBT("Specialist haematology / transplant supply only."),
  calc: [
    { drug: "plerixafor", indication_id: "adult", label: "Mobilisation — 0.24 mg/kg SC daily", route: "SC", population: ADULT,
      basis: "mg_per_kg", dose: { value: 0.24, unit: "mg", per: "dose" }, interval_h: 24, caps: { max_single: 40, unit: "mg" }, weight_basis: "actual",
      renal: [{ crcl_min: 0, crcl_max: 50, action: "reduce_dose", set_value: 0.16, note: "CrCl ≤ 50: 0.16 mg/kg, max 27 mg/day" }],
      formulations: [{ form: "vial", strength: 20, unit: "mg/mL" }], rounding: "0.012 mL/kg",
      flags: ["≤ 83 kg: 20 mg fixed also acceptable", "About 11 h before apheresis", "Up to 4 days, after 4 days of filgrastim"], sources: ["FDA"] }
  ],
  sources: [["FDA", "Plerixafor injection — Fresenius Kabi (NDA022311 reference), label effective 2025-11-19", CU_DM("5d670cb4-163e-498c-b5fa-c193ea9d55c0")], NEML_SRC],
  dose: { tagline: "Stem-cell mobiliser — 0.24 mg/kg SC (max 40 mg) about 11 h before each apheresis, after 4 days of filgrastim.",
    adult: [{ ind: "Mobilisation", text: "0.24 mg/kg SC daily up to 4 days.", calc: ["adult"] }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("trastuzumab-emtansine", {
  inn: "Trastuzumab emtansine", atc: "L01FD03", cls: "HER2-targeted antibody–drug conjugate (microtubule inhibitor DM1)", risk: ONC,
  linked: ["trastuzumab", "pertuzumab", "trastuzumab-deruxtecan"],
  forms: ["Powder for infusion 100 mg and 160 mg single-dose vials (Kadcyla) [FDA]."],
  moa: "Trastuzumab carries the microtubule poison DM1 into HER2-positive cancer cells [FDA].",
  pk: ["No PK change in mild–moderate kidney impairment [FDA]."],
  ind: { adult: ["HER2-positive metastatic breast cancer after trastuzumab and a taxane [FDA].", "HER2-positive early breast cancer with residual invasive disease after neoadjuvant taxane + trastuzumab [FDA]."], paed: ["Not established [FDA]."] },
  adult: [["All indications", "3.6 mg/kg IV every 3 weeks; early breast cancer total 14 cycles; never more than 3.6 mg/kg [FDA]."], ["Dose reductions", "3 mg/kg, then 2.4 mg/kg; stop if further reduction needed [FDA]."], ["Administration", "Not interchangeable with trastuzumab. IV infusion only, no push; do not use glucose 5% [FDA]."]],
  paed: { tiers: ["Not established [FDA]."], transition: "Adults.", calcNote: "mg/kg." },
  adj: { renal: "No adjustment in mild–moderate impairment [FDA].", hepatic: "Check transaminases and bilirubin before every dose; reduce or stop per label [FDA].", pregnancy: "Embryo-fetal harm — effective contraception (boxed) [FDA]." },
  tox: { human: "About twice the dose caused grade 2 thrombocytopenia; one patient given 6 mg/kg died about 3 weeks later [FDA].", animal: LD, manage: "No known antidote; supportive [FDA]." },
  contra: ["None [FDA]."],
  ae: { common: ["Fatigue, nausea, musculoskeletal pain, haemorrhage, thrombocytopenia, raised transaminases, headache [UNVERIFIED-KNOWLEDGE]."], serious: ["Hepatotoxicity incl. liver failure (boxed) [FDA]", "LVEF reduction (boxed) [FDA]", "Interstitial lung disease — stop permanently [FDA]", "Haemorrhage; thrombocytopenia; neuropathy; infusion reactions [FDA]"] },
  monitor: ["LFTs before each dose; LVEF before and during; platelets; lung symptoms [FDA]."],
  local: notBT("Specialist oncology supply only."),
  calc: [
    { drug: "trastuzumab-emtansine", indication_id: "adult", label: "HER2+ breast — 3.6 mg/kg IV every 3 weeks", route: "IV", population: ADULT,
      basis: "mg_per_kg", dose: { value: 3.6, unit: "mg", per: "dose" }, interval_h: 504, caps: {}, weight_basis: "actual",
      formulations: [{ form: "vial", strength: 100, unit: "mg" }, { form: "vial", strength: 160, unit: "mg" }], rounding: "Per pharmacy",
      flags: ["Never above 3.6 mg/kg", "Not interchangeable with trastuzumab", "No glucose 5%"], sources: ["FDA"] }
  ],
  sources: [["FDA", "KADCYLA (ado-trastuzumab emtansine) for injection — Genentech (BLA125427), label effective 2026-10-15", CU_DM("23f3c1f4-0fc8-4804-a9e3-04cf25dd302e")], ISMP_SRC, NEML_SRC],
  dose: { tagline: "HER2 antibody–drug conjugate (T-DM1) — 3.6 mg/kg IV every 3 weeks; not interchangeable with trastuzumab.",
    boxedTitle: "Hepatotoxicity, cardiac toxicity, embryo-fetal toxicity",
    boxed: "Hepatotoxicity: Serious hepatotoxicity has been reported, including liver failure and death in patients treated with KADCYLA. Monitor serum transaminases and bilirubin prior to initiation of KADCYLA treatment and prior to each KADCYLA dose. Reduce dose or discontinue KADCYLA as appropriate in cases of increased serum transaminases or total bilirubin. Cardiac Toxicity: KADCYLA administration may lead to reductions in left ventricular ejection fraction (LVEF). Evaluate left ventricular function in all patients prior to and during treatment with KADCYLA. Withhold treatment for clinically significant decrease in left ventricular function. Embryo-Fetal Toxicity: Exposure to KADCYLA during pregnancy can result in embryo-fetal harm. Advise patients of these risks and the need for effective contraception. [FDA].",
    adult: [{ ind: "HER2+ breast cancer", text: "3.6 mg/kg IV every 3 weeks.", calc: ["adult"] }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("trastuzumab-deruxtecan", {
  inn: "Trastuzumab deruxtecan", atc: "L01FD04", cls: "HER2-directed antibody–drug conjugate (topoisomerase I inhibitor DXd)", risk: ONC,
  linked: ["trastuzumab", "pertuzumab", "trastuzumab-emtansine"],
  forms: ["Powder for infusion 100 mg single-dose vial (Enhertu) [FDA]."],
  moa: "Anti-HER2 antibody delivers the topoisomerase I inhibitor DXd into tumour cells [FDA].",
  pk: ["Median elimination half-life 5.4–5.7 days [FDA]."],
  ind: { adult: ["HER2-positive, HER2-low or HER2-ultralow breast cancer (various settings) [FDA].", "HER2-mutant NSCLC; HER2-positive gastric/GOJ cancer; HER2 IHC 3+ solid tumours [FDA]."], paed: ["Not established [FDA]."] },
  adult: [["Breast cancer, NSCLC, IHC 3+ solid tumours", "5.4 mg/kg IV every 3 weeks [FDA]."], ["Gastric cancer", "6.4 mg/kg IV every 3 weeks [FDA]."], ["First-line HER2+ metastatic breast", "5.4 mg/kg then pertuzumab 840 mg (cycle 1), 420 mg later cycles [FDA]."], ["Dose reductions", "5.4 → 4.4 → 3.2 mg/kg; gastric 6.4 → 5.4 → 4.4 mg/kg; then stop [FDA]."], ["Administration", "Not interchangeable with trastuzumab or T-DM1. Infusion only; do not use sodium chloride. Premedicate against nausea [FDA]."]],
  paed: { tiers: ["Not established [FDA]."], transition: "Adults.", calcNote: "mg/kg." },
  adj: { renal: "Moderate impairment: higher rate of grade 1–2 ILD — monitor closely [FDA].", pregnancy: "Embryo-fetal harm (boxed) [FDA]." },
  tox: { human: "Not described [NEP].", animal: LD, manage: "Supportive [UNVERIFIED-KNOWLEDGE]." },
  contra: ["None [FDA]."],
  ae: { common: ["Nausea, fatigue, vomiting, alopecia, neutropenia, anaemia, constipation [UNVERIFIED-KNOWLEDGE]."], serious: ["Interstitial lung disease/pneumonitis — stop for grade ≥ 2 (boxed) [FDA]", "Neutropenia [FDA]", "LV dysfunction — stop for symptomatic CHF [FDA]"] },
  monitor: ["Cough, breathlessness, fever; FBC before each dose; LVEF before and periodically [FDA]."],
  local: notBT("Specialist oncology supply only."),
  calc: [
    { drug: "trastuzumab-deruxtecan", indication_id: "std", label: "Breast / NSCLC / solid tumours — 5.4 mg/kg IV every 3 weeks", route: "IV", population: ADULT,
      basis: "mg_per_kg", dose: { value: 5.4, unit: "mg", per: "dose" }, interval_h: 504, caps: {}, weight_basis: "actual",
      formulations: [{ form: "vial", strength: 100, unit: "mg" }], rounding: "Per pharmacy",
      flags: ["Not interchangeable with trastuzumab or T-DM1", "No sodium chloride — glucose 5% only", "Antiemetic premedication"], sources: ["FDA"] },
    { drug: "trastuzumab-deruxtecan", indication_id: "gastric", label: "Gastric — 6.4 mg/kg IV every 3 weeks", route: "IV", population: ADULT,
      basis: "mg_per_kg", dose: { value: 6.4, unit: "mg", per: "dose" }, interval_h: 504, caps: {}, weight_basis: "actual",
      formulations: [{ form: "vial", strength: 100, unit: "mg" }], rounding: "Per pharmacy", flags: ["Gastric dose differs — 6.4 mg/kg"], sources: ["FDA"] }
  ],
  sources: [["FDA", "ENHERTU (fam-trastuzumab deruxtecan-nxki) for injection — Daiichi Sankyo (BLA761139), label effective 2026-05-15", CU_DM("7e67e73e-ddf4-4e4d-8b50-09d7514910b6")], ISMP_SRC, NEML_SRC],
  dose: { tagline: "HER2 antibody–drug conjugate (T-DXd) — 5.4 mg/kg IV every 3 weeks (6.4 mg/kg for gastric); watch for ILD.",
    boxedTitle: "Interstitial lung disease and embryo-fetal toxicity",
    boxed: "Interstitial Lung Disease (ILD) and pneumonitis, including severe, life-threatening, and fatal cases, have been reported with ENHERTU. Monitor for and promptly investigate signs and symptoms including cough, dyspnea, fever, and other new or worsening respiratory symptoms. Permanently discontinue ENHERTU in all patients with Grade 2 or higher ILD/pneumonitis. Advise patients of the risk and the need to immediately report symptoms. Embryo-Fetal Toxicity: Exposure to ENHERTU during pregnancy can cause embryo-fetal harm. Advise patients of these risks and the need for effective contraception. [FDA].",
    adult: [{ ind: "Breast / NSCLC / solid tumours", text: "5.4 mg/kg IV every 3 weeks.", calc: ["std"] }, { ind: "Gastric", text: "6.4 mg/kg IV every 3 weeks.", calc: ["gastric"] }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("tretinoin", {
  inn: "Tretinoin", atc: "L01XF01", cls: "Retinoid (all-trans retinoic acid) — oral for APL; topical for acne", risk: ONC,
  linked: ["arsenic-trioxide", "isotretinoin", "adapalene", "daunorubicin", "idarubicin", "dexamethasone"],
  forms: ["Capsules 10 mg (oral) [FDA].", "Topical cream/gel/lotion 0.025–0.1% (e.g. lotion 0.05%) [FDA]."],
  moa: "Binds retinoic acid receptors; in APL it makes the leukaemic promyelocytes mature (differentiate) [FDA].",
  pk: ["Short half-life after the first dose; PK in kidney or liver impairment unknown [FDA]."],
  ind: { adult: ["APL with t(15;17)/PML-RARα: remission induction when refractory/relapsed after anthracycline or anthracycline contraindicated [FDA].", "Topical: acne vulgaris (lotion from age 9 years) [FDA]."], paed: ["APL from age 1 year [FDA].", "Acne (topical) ≥ 9 years [FDA]."] },
  adult: [["APL (oral)", "22.5 mg/m² twice daily (45 mg/m²/day) with food until complete remission; stop 30 days after CR or after 90 days, whichever first [FDA]."], ["Missed or vomited dose", "Take missed dose only if > 10 h before the next; do not repeat after vomiting [FDA]."], ["Acne (topical)", "Thin layer once daily; avoid eyes, mouth, nasal creases and mucosa [FDA]."]],
  paed: { tiers: ["APL ≥ 1 year: 22.5 mg/m² twice daily, as adults [FDA].", "Watch closely for raised intracranial pressure in children [FDA]."], transition: "Same mg/m².", calcNote: "mg/m² — needs height." },
  adj: { pregnancy: "Oral: negative pregnancy test before; two effective contraceptive methods during and for 1 month after (boxed) [FDA].", other: "Stop if t(15;17)/PML-RARα not confirmed [FDA]. Leukocytosis: consider adding cytoreductive chemotherapy [FDA]." },
  tox: { human: "Reversible hypervitaminosis A: headache, nausea, vomiting, mucocutaneous symptoms [FDA].", animal: LD, manage: "Supportive [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Hypersensitivity to tretinoin or other retinoids [FDA]."],
  ae: { common: ["Headache, fever, dry skin and mucosa, bone pain, raised lipids (oral) [UNVERIFIED-KNOWLEDGE].", "Topical: dryness, pain, redness, irritation, peeling [FDA]."], serious: ["Differentiation syndrome — about 26%, can be fatal (boxed) [FDA]", "Embryo-fetal toxicity (boxed) [FDA]", "Benign intracranial hypertension, especially in children [FDA]", "Leukocytosis; lipid abnormalities [FDA]"] },
  monitor: ["Weight, breathing, fever, fluid status (differentiation syndrome); WBC; lipids; LFTs; headache in children [FDA]."],
  local: notBT("Oral: specialist haematology supply. Topical tretinoin may be sold privately."),
  calc: [
    { drug: "tretinoin", indication_id: "apl", label: "APL — 22.5 mg/m² PO twice daily", route: "PO", population: pop(12, null, null, null),
      basis: "mg_per_m2", dose: { value: 22.5, unit: "mg", per: "dose" }, interval_h: 12, caps: {}, weight_basis: "actual",
      formulations: [{ form: "capsule", strength: 10, unit: "mg", whole: true }], rounding: "Nearest 10 mg capsule",
      flags: ["With a meal, swallow whole", "Differentiation syndrome: start high-dose steroid at once", "Max 90 days"], sources: ["FDA"] }
  ],
  sources: [["FDA", "Tretinoin capsules 10 mg — ANDA201687 (American Health Packaging), label effective 2026-11-16", CU_DM("b22d5a07-623a-4645-b87d-a151b86da8d5")], ["FDA-topical", "ALTRENO (tretinoin) lotion 0.05% — Bausch Health (NDA209353), label effective 2026-10-14", CU_DM("1412aba5-71aa-4cce-8db4-c189bed1852c")], ISMP_SRC, NEML_SRC],
  dose: { tagline: "All-trans retinoic acid — oral 22.5 mg/m² twice daily for APL; topical once daily for acne.",
    boxedTitle: "Embryo-fetal toxicity and differentiation syndrome (oral capsules)",
    boxed: "Tretinoin capsules can cause embryo-fetal loss and malformations when administered to a pregnant woman. Advise pregnant women of the potential risk to a fetus. Females of reproductive potential must have a negative pregnancy test before initiating tretinoin capsules. Advise females of reproductive potential to use two effective methods of contraception during treatment with tretinoin capsules and for 1 month after the last dose. Advise males with female partners of reproductive potential to use effective contraception during treatment with tretinoin capsules and for 1 week after the last dose. Differentiation Syndrome, which can be life-threatening or fatal, occurred in about 26% of patients with APL who received tretinoin capsules. At first signs or symptoms of this syndrome, immediately initiate high-dose corticosteroid therapy and hemodynamic monitoring until resolution of signs and symptoms. Consider withholding tretinoin capsules for moderate and severe Differentiation Syndrome until resolution. [FDA].",
    adult: [{ ind: "APL", text: "22.5 mg/m² twice daily.", calc: ["apl"] }, { ind: "Acne (topical)", text: "Thin layer once daily." }],
    child: [{ ind: "APL (≥ 1 y)", text: "22.5 mg/m² twice daily.", calc: ["apl"] }, { ind: "Acne ≥ 9 y", text: "Thin layer once daily." }] }
});

})();
/* Brands (PharmEasy India, MedEx Bangladesh), 2026-12-09 */
(function(){ const B = {"romiplostim":{"IN":[["Romy","Intas Pharmaceuticals Ltd","Romy 250Mcg Dry Vial Of 0.5Ml Powder For Injection"]],"BD":[],"src":["https://pharmeasy.in/online-medicine-order/romy-250mcg-inejction-0-5ml-229572"]},"plerixafor":{"IN":[["Stemfor","Intas Pharmaceuticals Ltd","Stemfor 24Mg Vial Of 1.2Ml Injection"]],"BD":[],"src":["https://pharmeasy.in/online-medicine-order/stemfor-injection-1-2-ml-4118767"]},"tretinoin":{"IN":[["Tretiheal","Healing Pharma India Pvt Ltd","Tretiheal 0.025% Tube Of 20Gm Cream"],["Tretiome","Jenome Biophar Private Limited","Tretiome 10Mg Bottle Of 30 Softgel Capsules"],["Tretin","Hegde And Hegde Pharmaceuticals Llp","Tretin 0.05% Tube Of 30Gm Cream"]],"BD":[],"src":["https://pharmeasy.in/online-medicine-order/tretiheal-0-025-tube-of-20gm-cream-4242392","https://pharmeasy.in/online-medicine-order/tretiome-10-mg-softgel-cap-30s-4135003","https://pharmeasy.in/online-medicine-order/tretin-0-05-cream-30gm-12361"]}};
  Object.entries(B).forEach(([id,b]) => { if (window.FDB && window.FDB[id] && !((window.FDB[id].brands||{}).IN||[]).length) window.FDB[id].brands = b; }); })();
