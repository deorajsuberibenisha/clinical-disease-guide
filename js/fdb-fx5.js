/* Clinical Disease Guide — Drug monograph database, batch FX-5 (10 Dec 2026): obinutuzumab, polatuzumab-vedotin, pralatrexate, romidepsin, rucaparib.
   Remaining index drugs with current labels. Sources: FDA labels (DailyMed set IDs) unless tagged otherwise.
   Same rules as js/fdb-a2.js. Uses FDB_M from js/fdb-a2.js (must load after it). */
(function () { // FX-5 scope
const NEML_SRC = ["BT-NEML", "National Essential Medicines List 2025 — Ministry of Health, Bhutan", ""];
const ISMP_SRC = ["ISMP", "ISMP list of high-alert medications in acute care settings — ISMP/ECRI", "https://home.ecri.org/blogs/guidance-insights-tools/high-alert-medications-in-acute-care-settings"];
const CU_DM = id => "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=" + id;
const notBT = (alt) => ({ neml: "Not on the Bhutan NEML 2025 [BT-NEML]." + (alt ? " " + alt : ""), strengths: "Not available through the Bhutan formulary.", stg: "Not in Bhutan STG 2024 [BT-STG]." });
const LD = "Animal LD50: Not established in primary source. [NEP]";
const ADULT = { min_age_months: 216, max_age_months: null, min_weight_kg: null, max_weight_kg: null };
const pop = (a, b, w1, w2) => ({ min_age_months: a, max_age_months: b, min_weight_kg: w1, max_weight_kg: w2 });
const ONC = "High-alert medication (antineoplastic agent) [ISMP]";

FDB_M("obinutuzumab", {
  inn: "Obinutuzumab", atc: "L01FA03", cls: "Anti-CD20 monoclonal antibody (glycoengineered)", risk: ONC,
  linked: ["rituximab", "chlorambucil", "bendamustine"],
  forms: ["Concentrate 1,000 mg/40 mL (25 mg/mL) vial [FDA]."],
  moa: "Type II anti-CD20 antibody with enhanced ADCC and direct B-cell death [UNVERIFIED-KNOWLEDGE].",
  pk: ["IV only [FDA]."],
  ind: { adult: ["Untreated CLL with chlorambucil [FDA].", "Follicular lymphoma (relapsed after rituximab with bendamustine; or untreated stage II bulky, III, IV with chemo) [FDA].", "Active lupus nephritis on standard therapy [FDA].", "Primary membranous nephropathy at risk of progression [FDA]."], paed: ["Steroid-dependent or frequently relapsing childhood-onset idiopathic nephrotic syndrome in remission, from 2 years [FDA]."] },
  adult: [["CLL", "Cycle 1: 100 mg day 1, 900 mg day 2, 1,000 mg days 8 and 15; cycles 2–6: 1,000 mg day 1 [FDA]."], ["Follicular lymphoma", "1,000 mg days 1, 8, 15 of cycle 1; day 1 of cycles 2–6 (or 2–8); then 1,000 mg every 2 months up to 2 years [FDA]."], ["Lupus nephritis", "1,000 mg at start, week 2, 24, 26, then every 6 months [FDA]."], ["Membranous nephropathy", "1,000 mg at start, week 2, 24, 26 [FDA]."], ["Premedication", "Glucocorticoid, paracetamol, antihistamine; TLS prophylaxis in CLL/FL [FDA]."]],
  paed: { tiers: ["Nephrotic syndrome ≥ 2 years: ≥ 45 kg 1,000 mg; < 45 kg 20 mg/kg — at start, week 2, 24, 26 [FDA]."], transition: "1,000 mg from 45 kg.", calcNote: "20 mg/kg under 45 kg." },
  adj: { pregnancy: "B-cell depletion in the newborn possible; delay live vaccines in exposed infants [UNVERIFIED-KNOWLEDGE].", other: "Screen HBV before; no live vaccines [FDA]." },
  tox: { human: "No data [NEP].", animal: LD, manage: "Supportive [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Hypersensitivity (anaphylaxis) or serum sickness with prior obinutuzumab [FDA]."],
  ae: { common: ["Infusion reactions, neutropenia; fatigue, cough, URTI in NHL [FDA]."], serious: ["HBV reactivation and PML (boxed) [FDA]", "Infusion reactions, serum sickness [FDA]", "Tumour lysis syndrome [FDA]", "Infections, neutropenia, thrombocytopenia [FDA]"] },
  monitor: ["HBV serology; blood counts; TLS labs in CLL/FL [FDA]."],
  local: notBT("Rituximab is the more widely available anti-CD20 [UNVERIFIED-KNOWLEDGE]."),
  calc: [
    { drug: "obinutuzumab", indication_id: "std", label: "Standard dose — 1,000 mg IV", route: "IV", population: ADULT,
      basis: "fixed", dose: { value: 1000, unit: "mg", per: "dose" }, interval_h: null, divided_doses: 1, caps: { max_single: 1000, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "vial", strength: 25, unit: "mg/mL" }], rounding: "40 mL", flags: ["Schedule by indication", "CLL cycle 1: 100 mg day 1 + 900 mg day 2", "Premedicate"], sources: ["FDA"] },
    { drug: "obinutuzumab", indication_id: "ins_hi", label: "Nephrotic syndrome ≥ 45 kg — 1,000 mg IV", route: "IV", population: pop(24, 216, 45, null),
      basis: "fixed", dose: { value: 1000, unit: "mg", per: "dose" }, interval_h: null, divided_doses: 1, caps: { max_single: 1000, unit: "mg" }, weight_basis: "actual",
      formulations: [{ form: "vial", strength: 25, unit: "mg/mL" }], rounding: "40 mL", flags: ["Start, week 2, 24, 26", "Complete remission at start"], sources: ["FDA"] },
    { drug: "obinutuzumab", indication_id: "ins_lo", label: "Nephrotic syndrome < 45 kg — 20 mg/kg IV", route: "IV", population: pop(24, 216, null, 44.999),
      basis: "mg_per_kg", dose: { value: 20, unit: "mg", per: "dose" }, interval_h: null, divided_doses: 1, caps: { max_single: 1000, unit: "mg" }, weight_basis: "actual",
      formulations: [{ form: "vial", strength: 25, unit: "mg/mL" }], rounding: "Nearest 0.1 mL", flags: ["Start, week 2, 24, 26"], sources: ["FDA"] }
  ],
  sources: [["FDA", "GAZYVA (obinutuzumab) injection — Genentech (BLA125486), label effective 2026-11-18", CU_DM("df12ceb2-5b4b-4ab5-a317-2a36bf2a3cda")], ISMP_SRC, NEML_SRC],
  dose: { tagline: "Anti-CD20 for CLL, follicular lymphoma, lupus nephritis, membranous and childhood nephrotic syndrome — 1,000 mg IV per dose.",
    boxedTitle: "WARNING: HEPATITIS B VIRUS REACTIVATION and PROGRESSIVE MULTIFOCAL LEUKOENCEPHALOPATHY",
    boxed: "Hepatitis B Virus (HBV) reactivation, in some cases resulting in fulminant hepatitis, hepatic failure, and death, can occur in patients receiving CD20-directed cytolytic antibodies, including GAZYVA. Screen all patients for HBV infection before treatment initiation. Monitor HBV-positive patients during and after treatment with GAZYVA. Discontinue GAZYVA and concomitant medications in the event of HBV reactivation. Progressive Multifocal Leukoencephalopathy (PML) including fatal PML, can occur in patients receiving GAZYVA.",
    adult: [{ ind: "CLL / FL / LN / pMN", text: "1,000 mg IV per scheduled dose.", calc: ["std"] }],
    child: [{ ind: "Nephrotic syndrome ≥ 2 y", text: "≥ 45 kg 1,000 mg; < 45 kg 20 mg/kg.", calc: ["ins_hi", "ins_lo"] }] }
});

FDB_M("polatuzumab-vedotin", {
  inn: "Polatuzumab vedotin", atc: "L01FX14", cls: "Anti-CD79b antibody–drug conjugate (MMAE)", risk: ONC,
  linked: ["rituximab", "bendamustine", "cyclophosphamide", "doxorubicin"],
  forms: ["Powder for infusion 30 mg and 140 mg vials [FDA]."],
  moa: "Delivers the microtubule inhibitor MMAE into CD79b-expressing B cells [FDA].",
  pk: ["Hepatic impairment may raise MMAE exposure [FDA]."],
  ind: { adult: ["Untreated DLBCL/HGBL with IPI ≥ 2, with R-CHP [FDA].", "Relapsed/refractory DLBCL after ≥ 2 therapies, with bendamustine + rituximab [FDA]."], paed: ["Not established [FDA]."] },
  adult: [["DLBCL", "1.8 mg/kg IV every 21 days for 6 cycles; first infusion over 90 min, then 30 min if tolerated [FDA]."], ["Premedication", "Antihistamine and antipyretic [FDA]."]],
  paed: { tiers: ["Not established [FDA]."], transition: "Adults.", calcNote: "1.8 mg/kg." },
  adj: { hepatic: "Monitor for toxicity (MMAE exposure) [FDA].", pregnancy: "Fetal harm; contraception until 3 months after last dose [FDA]." },
  tox: { human: "No data [NEP].", animal: LD, manage: "Supportive [UNVERIFIED-KNOWLEDGE]." },
  contra: ["None [FDA]."],
  ae: { common: ["Peripheral neuropathy, nausea, fatigue, diarrhoea, constipation, alopecia, mucositis [FDA]."], serious: ["Peripheral neuropathy [FDA]", "Infusion reactions [FDA]", "Myelosuppression, serious infections, PML [FDA]", "Tumour lysis, hepatotoxicity [UNVERIFIED-KNOWLEDGE]"] },
  monitor: ["CBC; neuropathy; LFTs [FDA]."],
  local: notBT("Specialist lymphoma centre abroad [UNVERIFIED-KNOWLEDGE]."),
  calc: [
    { drug: "polatuzumab-vedotin", indication_id: "adult", label: "DLBCL — 1.8 mg/kg IV every 21 days × 6", route: "IV", population: ADULT,
      basis: "mg_per_kg", dose: { value: 1.8, unit: "mg", per: "dose" }, interval_h: 504, divided_doses: 1, caps: {}, weight_basis: "actual",
      formulations: [{ form: "vial", strength: 140, unit: "mg/vial" }, { form: "vial", strength: 30, unit: "mg/vial" }], rounding: "Nearest mg", flags: ["6 cycles", "Premedicate", "Watch neuropathy"], sources: ["FDA"] }
  ],
  sources: [["FDA", "POLIVY (polatuzumab vedotin-piiq) for injection — Genentech (BLA761121), label effective 2026-08-24", CU_DM("20a16ab2-f338-4abb-9dcd-254bd949a2bc")], ISMP_SRC, NEML_SRC],
  dose: { tagline: "CD79b ADC for large B-cell lymphoma — 1.8 mg/kg IV every 21 days × 6 with R-CHP or BR.",
    adult: [{ ind: "DLBCL", text: "1.8 mg/kg every 21 days × 6.", calc: ["adult"] }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("pralatrexate", {
  inn: "Pralatrexate", atc: "L01BA05", cls: "Antifolate (DHFR inhibitor)", risk: ONC,
  linked: ["methotrexate", "folic-acid", "cyanocobalamin"],
  forms: ["Injection 20 mg/1 mL and 40 mg/2 mL vials [FDA]."],
  moa: "Folate analogue that inhibits dihydrofolate reductase [FDA].",
  pk: ["Terminal half-life 12–18 h [FDA]."],
  ind: { adult: ["Relapsed or refractory peripheral T-cell lymphoma (accelerated approval) [FDA]."], paed: ["Not established [FDA]."] },
  adult: [["PTCL", "30 mg/m² IV push over 3–5 min once weekly for 6 weeks of each 7-week cycle [FDA]."], ["Vitamins", "Folic acid 1–1.25 mg daily from 10 days before until 30 days after; vitamin B12 1 mg IM within 10 weeks before and every 8–10 weeks [FDA]."], ["Kidney", "eGFR 15–29: 15 mg/m²; < 15: avoid [FDA]."]],
  paed: { tiers: ["Not established [FDA]."], transition: "Adults.", calcNote: "30 mg/m² weekly." },
  adj: { renal: "eGFR 15–29: 15 mg/m²; ESRD < 15: avoid [FDA].", pregnancy: "Fetal harm [UNVERIFIED-KNOWLEDGE]." },
  tox: { human: "Myelosuppression, mucositis [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "Supportive; leucovorin role unclear [UNVERIFIED-KNOWLEDGE]." },
  contra: ["None [FDA]."],
  ae: { common: ["Mucositis, thrombocytopenia, nausea, fatigue [FDA]."], serious: ["Myelosuppression [FDA]", "Mucositis [FDA]", "Fatal dermatologic reactions [FDA]", "Tumour lysis syndrome, hepatotoxicity [FDA]"] },
  monitor: ["CBC and mucositis weekly; LFTs; kidney function [FDA]."],
  local: notBT(),
  calc: [
    { drug: "pralatrexate", indication_id: "adult", label: "PTCL — 30 mg/m² IV weekly × 6 of 7 weeks", route: "IV", population: ADULT,
      basis: "mg_per_m2", dose: { value: 30, unit: "mg", per: "dose" }, interval_h: 168, divided_doses: 1, caps: {}, weight_basis: "actual",
      formulations: [{ form: "vial", strength: 20, unit: "mg/mL" }], rounding: "Nearest 0.1 mL",
      renal: [{ crcl_min: 15, crcl_max: 29.999, action: "reduce_dose", set_value: 15 }, { crcl_min: 0, crcl_max: 14.999, action: "avoid", note: "ESRD (eGFR < 15): avoid" }],
      flags: ["Folic acid + B12 first", "Weekly CBC and mouth check"], sources: ["FDA"] }
  ],
  sources: [["FDA", "FOLOTYN (pralatrexate) injection — Acrotech (NDA022468), label effective 2026-09-16", CU_DM("9f3d9c4d-9386-4451-b712-0fbdc5478d8f")], ISMP_SRC, NEML_SRC],
  dose: { tagline: "Antifolate for relapsed PTCL — 30 mg/m² IV weekly × 6 of 7 weeks, with folic acid and B12.",
    adult: [{ ind: "PTCL", text: "30 mg/m² weekly × 6, 7-week cycles.", calc: ["adult"] }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("romidepsin", {
  inn: "Romidepsin", atc: "L01XH02", cls: "Histone deacetylase (HDAC) inhibitor", risk: ONC,
  linked: ["vorinostat"],
  forms: ["Powder for infusion 10 mg vial [FDA]."],
  moa: "Inhibits HDAC enzymes, altering gene expression and triggering tumour cell death [UNVERIFIED-KNOWLEDGE].",
  pk: ["Terminal half-life about 3 h [FDA]."],
  ind: { adult: ["Cutaneous T-cell lymphoma after ≥ 1 prior systemic therapy [FDA]."], paed: ["Not established [FDA]."] },
  adult: [["CTCL", "14 mg/m² IV over 4 h on days 1, 8, 15 of a 28-day cycle [FDA]."], ["Toxicity", "Grade 2–3 non-haematological: delay; recurrent grade 3 or grade 4: delay then 10 mg/m² permanently [FDA]."], ["Liver (starting dose)", "Bilirubin > 1.5–3 × ULN: 7 mg/m²; > 3 × ULN: 5 mg/m² [FDA]."]],
  paed: { tiers: ["Not established [FDA]."], transition: "Adults.", calcNote: "14 mg/m²." },
  adj: { hepatic: "Moderate 7 mg/m², severe 5 mg/m² [FDA].", pregnancy: "Fetal harm; contraception for women and men [FDA].", other: "ECG monitoring if long QT or heart disease [FDA]." },
  tox: { human: "Myelosuppression, ECG changes [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "Supportive; ECG [UNVERIFIED-KNOWLEDGE]." },
  contra: ["None [FDA]."],
  ae: { common: ["Nausea, fatigue, infections, vomiting, anorexia, ECG ST-T changes, dysgeusia, constipation, itch [FDA]."], serious: ["Myelosuppression [FDA]", "Fatal infections; EBV and hepatitis B reactivation [FDA]", "ECG changes [FDA]", "Tumour lysis syndrome [UNVERIFIED-KNOWLEDGE]"] },
  monitor: ["CBC; electrolytes (K, Mg) and ECG in at-risk patients; HBV [FDA]."],
  local: notBT(),
  calc: [
    { drug: "romidepsin", indication_id: "adult", label: "CTCL — 14 mg/m² IV days 1, 8, 15 of 28", route: "IV", population: ADULT,
      basis: "mg_per_m2", dose: { value: 14, unit: "mg", per: "dose" }, interval_h: 168, divided_doses: 1, caps: {}, weight_basis: "actual",
      formulations: [{ form: "vial", strength: 10, unit: "mg/vial" }], rounding: "Nearest 0.1 mg", flags: ["Over 4 h", "Week 4 off", "Liver: 7 or 5 mg/m² start"], sources: ["FDA"] }
  ],
  sources: [["FDA", "ISTODAX (romidepsin) for injection — Celgene (NDA022393), label effective 2023-01-31", CU_DM("03b39d40-90fe-11df-9de6-0002a5d5c51b")], ISMP_SRC, NEML_SRC],
  dose: { tagline: "HDAC inhibitor for CTCL — 14 mg/m² IV days 1, 8, 15 every 28 days.",
    adult: [{ ind: "CTCL", text: "14 mg/m² days 1, 8, 15 of 28.", calc: ["adult"] }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("rucaparib", {
  inn: "Rucaparib", atc: "L01XK03", cls: "PARP inhibitor", risk: ONC,
  linked: ["olaparib", "niraparib"],
  forms: ["Tablets 200 mg, 250 mg, 300 mg [FDA]."],
  moa: "Inhibits PARP enzymes, killing BRCA-deficient tumour cells (synthetic lethality) [UNVERIFIED-KNOWLEDGE].",
  pk: ["Half-life about 26 h; CYP2D6 > CYP1A2/3A4 [FDA]."],
  ind: { adult: ["Maintenance of BRCA-mutated recurrent ovarian, fallopian or peritoneal cancer responding to platinum [FDA].", "BRCA-mutated mCRPC after androgen receptor-directed therapy (with GnRH analogue) [FDA]."], paed: ["Not established [FDA]."] },
  adult: [["All indications", "600 mg orally twice daily, with or without food, until progression [FDA]."], ["Toxicity", "Interrupt or reduce the dose [FDA]."]],
  paed: { tiers: ["Not established [FDA]."], transition: "Adults.", calcNote: "600 mg BD." },
  adj: { hepatic: "Mild–moderate: no change; severe not studied [FDA].", pregnancy: "Fetal harm; contraception [FDA]." },
  tox: { human: "No specific data [NEP].", animal: LD, manage: "Supportive [UNVERIFIED-KNOWLEDGE]." },
  contra: ["None [FDA]."],
  ae: { common: ["Nausea, fatigue, anaemia, raised ALT/AST, vomiting, diarrhoea, poor appetite, thrombocytopenia, dysgeusia, raised creatinine, photosensitivity [FDA]."], serious: ["MDS/AML, sometimes fatal [FDA]", "Embryo-fetal toxicity [FDA]"] },
  monitor: ["CBC at baseline and monthly [FDA]."],
  local: notBT(),
  calc: [
    { drug: "rucaparib", indication_id: "adult", label: "Ovarian / prostate — 600 mg twice daily", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 600, unit: "mg", per: "dose" }, interval_h: 12, caps: { max_single: 600, max_daily: 1200, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "tablet", strength: 300, unit: "mg", whole: true }], rounding: "Whole tablets", flags: ["BRCA mutation required", "Monthly CBC"], sources: ["FDA"] }
  ],
  sources: [["FDA", "RUBRACA (rucaparib) tablets — pharmaand (NDA209115), label effective 2026-10-16", CU_DM("0295d202-1cfe-7659-e063-6294a90a476e")], ISMP_SRC, NEML_SRC],
  dose: { tagline: "PARP inhibitor for BRCA-mutated ovarian and prostate cancer — 600 mg twice daily.",
    adult: [{ ind: "Ovarian / mCRPC", text: "600 mg BD.", calc: ["adult"] }],
    child: [{ ind: "—", text: "Not established." }] }
});


})();
/* Brands (PharmEasy India, MedEx Bangladesh), 2026-12-10 */
(function(){ const B = {"obinutuzumab":{"IN":[["Gazyva","Roche Limited","Gazyva 1000Mg Bottle Of 40Ml Solution For Infusion"]],"BD":[["Gazyva","Roche Bangladesh Ltd","1000 mg/40 ml"]],"src":["https://pharmeasy.in/online-medicine-order/gazyva-1000mg-bottle-of-40ml-solution-for-infusion-2977629","https://medex.com.bd/brands/26090/gazyva-1000-mg-injection"]},"rucaparib":{"IN":[["Nuparp","Cadila Healthcare Limited","Nuparp 200Mg Bottle Of 60 Tablets"],["Lucaparib","Lupin","Lucaparib 200Mg Bottle Of 60 Tablets"],["Bdparib","Bdr Pharmaceuticals Internationals Pvt Ltd","Bdparib 200Mg Bottle Of 60 Tablets"]],"BD":[],"src":["https://pharmeasy.in/online-medicine-order/nuparp-200mg-bottle-of-60-tablets-3899800","https://pharmeasy.in/online-medicine-order/lucaparib-200mg-bottle-of-60-tablets-3647481","https://pharmeasy.in/online-medicine-order/bdparib-200-tablet-60-no-s-4117772"]}};
  Object.entries(B).forEach(([id,b]) => { if (window.FDB && window.FDB[id] && !((window.FDB[id].brands||{}).IN||[]).length) window.FDB[id].brands = b; }); })();
