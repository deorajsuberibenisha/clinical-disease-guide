/* Clinical Disease Guide — Drug monograph database, batch CU-21 (10 Dec 2026): suvorexant, pimecrolimus, thalidomide, pretomanid.
   Common drugs, priority list. Sources: FDA labels (DailyMed set IDs).
   Same rules as js/fdb-a2.js. Uses FDB_M from js/fdb-a2.js (must load after it). */
(function () { // CU-21 scope
const NEML_SRC = ["BT-NEML", "National Essential Medicines List 2025 — Ministry of Health, Bhutan", ""];
const ISMP_SRC = ["ISMP", "ISMP list of high-alert medications in acute care settings — ISMP/ECRI", "https://home.ecri.org/blogs/guidance-insights-tools/high-alert-medications-in-acute-care-settings"];
const CU_DM = id => "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=" + id;
const notBT = (alt) => ({ neml: "Not on the Bhutan NEML 2025 [BT-NEML]." + (alt ? " " + alt : ""), strengths: "Not available through the Bhutan formulary.", stg: "Not in Bhutan STG 2024 [BT-STG]." });
const LD = "Animal LD50: Not established in primary source. [NEP]";
const ADULT = { min_age_months: 216, max_age_months: null, min_weight_kg: null, max_weight_kg: null };
const pop = (a, b, w1, w2) => ({ min_age_months: a, max_age_months: b, min_weight_kg: w1, max_weight_kg: w2 });
FDB_M("suvorexant", {
  inn: "Suvorexant", atc: "N05CJ01", cls: "Dual orexin receptor antagonist (hypnotic)",
  linked: ["zolpidem", "melatonin", "temazepam"],
  forms: ["Tablets 5 mg, 10 mg, 15 mg, 20 mg (Belsomra) [FDA]."],
  moa: "Blocks orexin A and B at OX1R/OX2R, turning down the wake drive [UNVERIFIED-KNOWLEDGE].",
  pk: ["Half-life about 15 h (10–22 h); about 19 h in moderate liver impairment [FDA].", "CYP3A substrate; effect delayed if taken with or soon after a meal [FDA]."],
  ind: { adult: ["Insomnia with difficulty falling or staying asleep [FDA]."], paed: ["Not established [FDA]."] },
  adult: [["Insomnia", "10 mg within 30 minutes of bed, no more than once a night, with ≥ 7 hours before waking; may increase to max 20 mg [FDA]."], ["With moderate CYP3A inhibitors", "5 mg (generally not over 10 mg); not recommended with strong CYP3A inhibitors [FDA]."]],
  paed: { tiers: ["Not established [FDA]."], transition: "Adults.", calcNote: "Fixed nightly dose." },
  adj: { other: "Schedule IV controlled drug [FDA]. Caution with 20 mg and next-day driving [FDA]." },
  tox: { human: "Up to 240 mg in volunteers: dose-related somnolence [FDA].", animal: LD, manage: "Supportive; gastric lavage where appropriate; IV fluids [FDA]." },
  contra: ["Narcolepsy [FDA]."],
  ae: { common: ["Somnolence [FDA]."], serious: ["Next-day impairment, impaired driving [FDA]", "Worsening depression or suicidal thoughts [FDA]", "Complex sleep behaviours (sleep-driving) — stop [FDA]", "Sleep paralysis, hypnagogic hallucinations, cataplexy-like symptoms [FDA]"] },
  monitor: ["Next-day alertness; mood; respiratory function in COPD or sleep apnoea [FDA]."],
  local: notBT("Not on NEML [BT-NEML]."),
  calc: [
    { drug: "suvorexant", indication_id: "adult", label: "Insomnia — 10 mg at bedtime (max 20 mg)", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 10, unit: "mg", per: "dose" }, interval_h: 24, caps: { max_single: 20, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "tablet", strength: 10, unit: "mg", whole: true }], rounding: "1 tablet",
      flags: ["Within 30 min of bed; ≥ 7 h before waking", "Moderate CYP3A inhibitor: 5 mg", "Avoid with strong CYP3A inhibitors"], sources: ["FDA"] }
  ],
  sources: [["FDA", "BELSOMRA (suvorexant) tablets — Merck (NDA204569), label effective 2025-03-10", CU_DM("e5b72731-1acb-45b7-9c13-290ad12d3951")], NEML_SRC],
  dose: { tagline: "Orexin-blocking sleeping tablet — 10 mg at bedtime, up to 20 mg.",
    adult: [{ ind: "Insomnia", text: "10 mg at bedtime (max 20 mg).", calc: ["adult"] }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("pimecrolimus", {
  inn: "Pimecrolimus", atc: "D11AH02", cls: "Topical calcineurin inhibitor",
  linked: ["tacrolimus", "hydrocortisone"],
  forms: ["Cream 1% [FDA]."],
  moa: "Calcineurin inhibitor that blocks T-cell and mast-cell cytokine release in the skin [UNVERIFIED-KNOWLEDGE].",
  pk: ["Minimal systemic absorption on normal use [UNVERIFIED-KNOWLEDGE]."],
  ind: { adult: ["Second-line, short-term or intermittent treatment of mild to moderate atopic dermatitis in non-immunocompromised patients [FDA]."], paed: ["2 years and over [FDA]."] },
  adult: [["Atopic dermatitis", "Thin layer to affected skin twice daily; stop when it clears; re-examine if not better by 6 weeks [FDA]."], ["Avoid", "Continuous long-term use; occlusive dressings; sunlight and UV exposure [FDA]."]],
  paed: { tiers: ["Under 2 years: not indicated [FDA].", "2 years and over: as adults [FDA]."], transition: "Same use from 2 years.", calcNote: "Topical — no calculator." },
  adj: { other: "Not for immunocompromised patients, Netherton syndrome, or (pre)malignant skin lesions [FDA]." },
  tox: { human: "Not expected topically [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "Supportive [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Hypersensitivity to pimecrolimus or cream components [FDA]."],
  ae: { common: ["Application-site burning, headache, nasopharyngitis, cough, influenza, fever [FDA]."], serious: ["Rare skin cancer and lymphoma reports (boxed) [FDA]", "Varicella-zoster, eczema herpeticum, skin infections [FDA]", "Lymphadenopathy; skin papillomas [FDA]"] },
  monitor: ["Response by 6 weeks; infections; persistent lymph nodes [FDA]."],
  local: notBT("Topical steroids (NEML) are first line [UNVERIFIED-KNOWLEDGE]."),
  calc: [],
  sources: [["Harriet Lane", "The Harriet Lane Handbook, 23rd ed. (Johns Hopkins Hospital; Elsevier 2023) — Chapter 30 Formulary and Chapter 31 Drugs in Kidney Failure; children's doses checked Dec 2026", ""], ["FDA", "Pimecrolimus cream 1% (NDA021302), label effective 2026-04-30", CU_DM("6601e43e-ce7d-446a-8568-8e7b24b86f06")], NEML_SRC],
  dose: { tagline: "Steroid-sparing eczema cream — thin layer twice daily, short courses, from 2 years.",
    boxedTitle: "Long-term safety of topical calcineurin inhibitors has not been established",
    boxed: "Although a causal relationship has not been established, rare cases of malignancy (e.g., skin and lymphoma) have been reported in patients treated with topical calcineurin inhibitors, including Pimecrolimus Cream, 1%. Therefore: Continuous long-term use of topical calcineurin inhibitors, including Pimecrolimus Cream, 1%, in any age group should be avoided and application limited to areas of involvement with atopic dermatitis. Pimecrolimus Cream, 1% is not indicated for use in children less than 2 years of age. [FDA].",
    adult: [{ ind: "Atopic dermatitis", text: "Thin layer twice daily." }],
    child: [{ ind: "≥ 2 years", text: "Thin layer twice daily; not under 2 years." }] }
});

FDB_M("thalidomide", {
  inn: "Thalidomide", atc: "L04AX02", cls: "Immunomodulator (IMiD)",
  linked: ["lenalidomide", "dexamethasone", "bortezomib", "clofazimine", "prednisolone"],
  forms: ["Capsules 50, 100, 150, 200 mg (Thalomid) [FDA]."],
  moa: "Immunomodulatory, anti-inflammatory and anti-angiogenic actions (cereblon-mediated) [UNVERIFIED-KNOWLEDGE].",
  pk: ["Take at bedtime, at least 1 h after the evening meal [FDA]."],
  ind: { adult: ["Newly diagnosed multiple myeloma, with dexamethasone [FDA].", "Acute cutaneous erythema nodosum leprosum (ENL), and maintenance to prevent recurrence [FDA]."], paed: ["Not established below 12 years [FDA]."] },
  adult: [["Multiple myeloma", "200 mg once daily at bedtime in 28-day cycles, with dexamethasone 40 mg on days 1–4, 9–12, 17–20 [FDA]."], ["ENL", "100–300 mg once daily at bedtime (start low if < 50 kg); up to 400 mg for severe reactions; add steroids for neuritis [FDA]."], ["ENL taper", "Continue until the reaction settles (≥ 2 weeks), then reduce by 50 mg every 2–4 weeks; retry tapering every 3–6 months if maintenance needed [FDA]."], ["Restricted supply", "Only through a pregnancy-prevention programme (US: Thalidomide REMS) [FDA]."]],
  paed: { tiers: ["Under 12 years: not established [FDA]."], transition: "ENL dosing from 12 years.", calcNote: "Fixed daily dose." },
  adj: { pregnancy: "Contraindicated — a single capsule can cause severe birth defects; negative pregnancy tests and two reliable contraceptive methods [FDA].", other: "Men: condom during sex with females of reproductive potential and for 4 weeks after stopping (even after vasectomy); no sperm donation. No blood donation during and for 4 weeks after [FDA]." },
  tox: { human: "No specific syndrome described; no antidote [FDA].", animal: LD, manage: "Supportive; maintain blood pressure and breathing [FDA]." },
  contra: ["Pregnancy [FDA].", "Hypersensitivity [FDA].", "Not as monotherapy for ENL with moderate to severe neuritis [FDA]."],
  ae: { common: ["Peripheral neuropathy (≥ 10%); drowsiness and somnolence [FDA].", "Constipation [UNVERIFIED-KNOWLEDGE]."], serious: ["Embryo-fetal toxicity (boxed) [FDA]", "DVT and PE, especially with dexamethasone (boxed) [FDA]", "Peripheral neuropathy (may be permanent) [FDA]", "Bradycardia, syncope; SJS/TEN/DRESS; seizures; tumour lysis [FDA]"] },
  monitor: ["Pregnancy tests; neuropathy symptoms; VTE signs; heart rate [FDA]."],
  local: notBT("Leprosy ENL care through the national leprosy programme [UNVERIFIED-KNOWLEDGE]."),
  calc: [
    { drug: "thalidomide", indication_id: "mm", label: "Multiple myeloma — 200 mg at bedtime (with dexamethasone)", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 200, unit: "mg", per: "dose" }, interval_h: 24, caps: { max_single: 200, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "capsule", strength: 200, unit: "mg", whole: true }], rounding: "1 capsule", flags: ["28-day cycles", "Thromboprophylaxis by risk", "Pregnancy prevention programme"], sources: ["FDA"] },
    { drug: "thalidomide", indication_id: "enl", label: "ENL — 100 mg at bedtime (range 100–300 mg; max 400 mg)", route: "PO", population: pop(144, null, null, null),
      basis: "fixed", dose: { value: 100, unit: "mg", per: "dose" }, interval_h: 24, caps: { max_single: 400, max_daily: 400, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "capsule", strength: 100, unit: "mg", whole: true }], rounding: "Whole capsules", flags: ["Under 50 kg: stay at the low end", "Taper 50 mg every 2–4 weeks", "Pregnancy prevention programme"], sources: ["FDA"] }
  ],
  sources: [["FDA", "THALOMID (thalidomide) capsules — Bristol-Myers Squibb/Celgene (NDA020785), label effective 2026-09-03", CU_DM("2eda833b-1357-4ed4-a093-194524fcb061")], NEML_SRC],
  dose: { tagline: "Myeloma and leprosy ENL — 200 mg (myeloma) or 100–300 mg (ENL) at bedtime; never in pregnancy.",
    boxedTitle: "Embryo-fetal toxicity and venous thromboembolism",
    boxed: "Embryo-fetal toxicity: If THALOMID is taken during pregnancy, it can cause severe birth defects or embryo-fetal death. THALOMID should never be used by females who are pregnant or who could become pregnant while taking the drug. Even a single dose [1 capsule (regardless of strength)] taken by a pregnant woman during her pregnancy can cause severe birth defects. Because of this toxicity and in an effort to make the chance of embryo-fetal exposure to THALOMID as negligible as possible, THALOMID is approved for marketing only through a special restricted distribution program: Thalidomide REMS program, approved by the Food and Drug Administration. Venous thromboembolism: The use of THALOMID in multiple myeloma results in an increased risk of venous thromboembolism, such as deep venous thrombosis and pulmonary embolism. This risk increases significantly when THALOMID is used in combination with standard chemotherapeutic agents including dexamethasone. In one controlled trial, the rate of venous thromboembolism was 22.5% in patients receiving THALOMID in combination with dexamethasone compared to 4.9% in patients receiving dexamethasone alone (p = 0.002). Patients and physicians are advised to be observant for the signs and symptoms of thromboembolism. Instruct patients to seek medical care if they develop symptoms such as shortness of breath, chest pain, or arm or leg swelling. Consider thromboprophylaxis based on an assessment of individual patients' underlying risk factors. [FDA].",
    adult: [{ ind: "Multiple myeloma", text: "200 mg nocte + dexamethasone.", calc: ["mm"] }, { ind: "ENL", text: "100–300 mg nocte (max 400).", calc: ["enl"] }],
    child: [{ ind: "≥ 12 years (ENL)", text: "As adults.", calc: ["enl"] }] }
});

FDB_M("pretomanid", {
  inn: "Pretomanid", atc: "J04AK08", cls: "Nitroimidazooxazine anti-TB drug",
  linked: ["bedaquiline", "linezolid", "moxifloxacin"],
  forms: ["Tablets 200 mg [FDA]."],
  moa: "Inhibits mycolic-acid synthesis and releases nitric oxide in non-replicating bacilli [UNVERIFIED-KNOWLEDGE].",
  pk: ["Take with food; CYP3A4 inducers (rifampicin, efavirenz) lower levels — avoid [FDA]."],
  ind: { adult: ["Pulmonary TB with extensive resistance (XDR or treatment-intolerant / non-responsive MDR), only with bedaquiline and linezolid (BPaL) [FDA]."], paed: ["Not established [FDA]."] },
  adult: [["BPaL regimen", "Pretomanid 200 mg once daily with food for 26 weeks, by directly observed therapy, always with bedaquiline and linezolid [FDA]."], ["Bedaquiline", "400 mg daily × 2 weeks then 200 mg three times weekly (≥ 48 h apart), or 200 mg daily × 8 weeks then 100 mg daily — total 26 weeks [FDA]."], ["Linezolid", "600 mg daily (preferred) or 1,200 mg daily for 26 weeks; reduce or pause for toxicity [FDA]."], ["Missed doses", "Regimen doses missed for safety can be made up at the end; linezolid-only missed doses are not [FDA]."]],
  paed: { tiers: ["Not established [FDA]."], transition: "Adults.", calcNote: "Fixed daily dose." },
  adj: { other: "Not for drug-sensitive TB, latent TB, extrapulmonary TB or MDR-TB that is not intolerant/non-responsive [FDA]. Testicular atrophy in male rats — effect on human male fertility unknown [FDA]." },
  tox: { human: "No acute overdose experience [FDA].", animal: LD, manage: "Support vital functions; monitor ECG (QT) [FDA]." },
  contra: ["Whenever bedaquiline or linezolid is contraindicated [FDA]."],
  ae: { common: ["Anaemia (37%) and other cytopenias after 2 weeks [FDA]."], serious: ["Hepatotoxicity — interrupt the whole regimen [FDA]", "Myelosuppression; peripheral and optic neuropathy (linezolid) [FDA]", "QT prolongation [FDA]", "Lactic acidosis [FDA]"] },
  monitor: ["Liver tests, CBC, ECG, vision, neuropathy symptoms [FDA]."],
  local: notBT("Through the National TB Control Programme for DR-TB [UNVERIFIED-KNOWLEDGE]."),
  calc: [
    { drug: "pretomanid", indication_id: "bpal", label: "BPaL — 200 mg once daily with food for 26 weeks", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 200, unit: "mg", per: "dose" }, interval_h: 24, caps: { max_single: 200, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "tablet", strength: 200, unit: "mg" }], rounding: "1 tablet, swallowed whole", flags: ["Only with bedaquiline + linezolid", "DOT", "Avoid rifampicin, efavirenz"], sources: ["FDA"] }
  ],
  sources: [["FDA", "Pretomanid tablets 200 mg — Mylan/Viatris (NDA212862), label effective 2024-11-15", CU_DM("f1906fc9-cb3c-4e13-8a4a-da76100c1bf3")], NEML_SRC],
  dose: { tagline: "Drug-resistant TB (BPaL) — 200 mg daily with bedaquiline and linezolid for 26 weeks.",
    adult: [{ ind: "XDR / intolerant MDR-TB", text: "200 mg daily × 26 weeks.", calc: ["bpal"] }],
    child: [{ ind: "—", text: "Not established." }] }
});


})();
/* Brands (PharmEasy India, MedEx Bangladesh), 2026-12-09 */
(function(){ const B = {"suvorexant":{"IN":[],"BD":[["Suvorest","Advanced Chemical Industries PLC","10 mg"],["Somarant","Incepta Pharmaceuticals Ltd","10 mg"],["Suvotol","Square Pharmaceuticals PLC","10 mg"]],"src":["https://medex.com.bd/brands/25952/suvorest-10-mg-tablet","https://medex.com.bd/brands/25955/somarant-10-mg-tablet","https://medex.com.bd/brands/25957/suvotol-10-mg-tablet"]},"pimecrolimus":{"IN":[["Pacroma","Ajanta Pharma Limited","Pacroma 1% Tube Of 10Gm Cream"],["Picon","Eris Life Sciences Pvt Ltd","Picon 1% Tube Of 10Gm Cream"]],"BD":[["Pmec","Navana Pharmaceuticals Ltd","1%"]],"src":["https://pharmeasy.in/online-medicine-order/pacroma-1-cream-10gm-1378","https://pharmeasy.in/online-medicine-order/picon-1-cream-10gm-4800","https://medex.com.bd/brands/31471/pmec-1-cream"]},"thalidomide":{"IN":[["Thalix","Hetero Healthcare Limited","Thalix 100Mg Strip Of 10 Capsules"],["Thycad","Cadila Pharmaceuticals Limited","Thycad 50Mg Strip Of 10 Capsules"],["Thalimax","Getwell Life Science Pvt Ltd","Thalimax 100Mg Strip Of 10 Capsules"]],"BD":[["Midothal","Incepta Pharmaceuticals Ltd","50 mg"],["Thalimide","Beacon Pharmaceuticals PLC","50 mg"],["Thalamia","Everest Pharmaceuticals Ltd","50 mg"]],"src":["https://pharmeasy.in/online-medicine-order/thalix-100mg-capsule-7662","https://pharmeasy.in/online-medicine-order/thycad-50mg-capsule-5568","https://pharmeasy.in/online-medicine-order/thalimax-100mg-strip-of-10-capsules-165600","https://medex.com.bd/brands/16711/midothal-50-mg-capsule","https://medex.com.bd/brands/35203/thalimide-50-mg-capsule","https://medex.com.bd/brands/37043/thalamia-50-mg-capsule"]}};
  Object.entries(B).forEach(([id,b]) => { if (window.FDB && window.FDB[id] && !((window.FDB[id].brands||{}).IN||[]).length) window.FDB[id].brands = b; }); })();
