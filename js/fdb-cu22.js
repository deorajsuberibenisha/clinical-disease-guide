/* Clinical Disease Guide — Drug monograph database, batch CU-22 (9 Dec 2026): temozolomide, sorafenib, sunitinib, pomalidomide, topotecan.
   Common drugs, priority list. Sources: FDA labels (DailyMed set IDs).
   Same rules as js/fdb-a2.js. Uses FDB_M from js/fdb-a2.js (must load after it). */
(function () { // CU-22 scope
const NEML_SRC = ["BT-NEML", "National Essential Medicines List 2025 — Ministry of Health, Bhutan", ""];
const ISMP_SRC = ["ISMP", "ISMP list of high-alert medications in acute care settings — ISMP/ECRI", "https://home.ecri.org/blogs/guidance-insights-tools/high-alert-medications-in-acute-care-settings"];
const CU_DM = id => "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=" + id;
const notBT = (alt) => ({ neml: "Not on the Bhutan NEML 2025 [BT-NEML]." + (alt ? " " + alt : ""), strengths: "Not available through the Bhutan formulary.", stg: "Not in Bhutan STG 2024 [BT-STG]." });
const LD = "Animal LD50: Not established in primary source. [NEP]";
const ADULT = { min_age_months: 216, max_age_months: null, min_weight_kg: null, max_weight_kg: null };
const ONC = "High-alert medication (antineoplastic agent) [ISMP]";

FDB_M("temozolomide", {
  inn: "Temozolomide", atc: "L01AX03", cls: "Alkylating agent (imidazotetrazine)", risk: ONC,
  linked: ["dexamethasone", "sulfamethoxazole", "ondansetron"],
  forms: ["Capsules 5 mg, 20 mg, 100 mg, 140 mg, 180 mg, 250 mg (Temodar) [FDA].", "Powder for IV infusion 100 mg vial [FDA]."],
  moa: "Converted at body pH to MTIC, which alkylates DNA (O6 and N7 of guanine) and kills dividing cells [FDA].",
  pk: ["Elimination half-life about 1.8 h; clearance about 5.5 L/h/m² [FDA].", "No meaningful PK change with age, sex, CrCl 36–130 mL/min/m² or Child-Pugh A–B; not studied below CrCl 36 mL/min/m², on dialysis or Child-Pugh C [FDA]."],
  ind: { adult: ["Newly diagnosed glioblastoma — with radiotherapy, then maintenance [FDA].", "Anaplastic astrocytoma — adjuvant after radiotherapy, and refractory disease [FDA]."], paed: ["Not established [FDA]."] },
  adult: [["Glioblastoma — with radiotherapy", "75 mg/m² once daily for 42–49 days with focal radiotherapy; PCP prophylaxis during this phase [FDA]."], ["Glioblastoma — maintenance", "150 mg/m² once daily on days 1–5 of each 28-day cycle × 6; may increase to 200 mg/m² for cycles 2–6 if tolerated [FDA]."], ["Anaplastic astrocytoma — adjuvant", "From 4 weeks after radiotherapy: 150 mg/m² days 1–5 of a 28-day cycle (cycle 1), then 200 mg/m² for cycles 2–12 if little toxicity [FDA]."], ["Refractory anaplastic astrocytoma", "150 mg/m² once daily days 1–5 of each 28-day cycle [FDA]."], ["Before each dose/cycle", "Withhold until ANC ≥ 1.5 × 10⁹/L and platelets ≥ 100 × 10⁹/L [FDA]."]],
  paed: { tiers: ["Not established [FDA]."], transition: "Adults.", calcNote: "mg/m² — needs height." },
  adj: { renal: "Not studied below CrCl 36 mL/min/m² or on dialysis — caution [FDA].", hepatic: "Not studied in Child-Pugh C — caution [FDA].", pregnancy: "Can cause fetal harm — effective contraception; men use condoms; do not breastfeed [FDA].", other: "Swallow capsules whole with water — do not open, chew or dissolve [FDA]. Hazardous drug: special handling [FDA]." },
  tox: { human: "2,000 mg/day for 5 days: pancytopenia, fever, multi-organ failure and death; courses longer than 5 days (up to 64) caused severe prolonged myelosuppression and fatal infection [FDA].", animal: LD, manage: "Monitor blood counts; supportive care [FDA]." },
  contra: ["Serious hypersensitivity to temozolomide or dacarbazine (same active metabolite) [FDA]."],
  ae: { common: ["Hair loss, fatigue, nausea, vomiting, headache, constipation, anorexia, convulsions [FDA]."], serious: ["Myelosuppression, sometimes fatal (higher risk in older people and women) [FDA]", "Fatal hepatotoxicity [FDA]", "Pneumocystis pneumonia [FDA]", "Myelodysplasia and secondary leukaemia [FDA]"] },
  monitor: ["CBC before and weekly during radiotherapy phase; day 1 and day 22 of each cycle [FDA].", "Liver tests at baseline, mid-cycle 1, before each cycle and 2–4 weeks after the last dose [FDA].", "Lymphocytes and signs of PCP [FDA]."],
  local: notBT("Specialist oncology supply only."),
  calc: [
    { drug: "temozolomide", indication_id: "gbm_rt", label: "Glioblastoma with radiotherapy — 75 mg/m² daily", route: "PO", population: ADULT,
      basis: "mg_per_m2", dose: { value: 75, unit: "mg", per: "dose" }, interval_h: 24, caps: {}, weight_basis: "actual",
      formulations: [{ form: "capsule", strength: 100, unit: "mg", whole: true }, { form: "capsule", strength: 20, unit: "mg", whole: true }, { form: "capsule", strength: 5, unit: "mg", whole: true }], rounding: "Combine whole capsules",
      flags: ["42–49 days with radiotherapy", "PCP prophylaxis", "ANC ≥ 1.5 and platelets ≥ 100 × 10⁹/L"], sources: ["FDA"] },
    { drug: "temozolomide", indication_id: "maint", label: "Maintenance / astrocytoma — 150–200 mg/m² days 1–5", route: "PO", population: ADULT,
      basis: "mg_per_m2", dose: { value: 150, value_max: 200, unit: "mg", per: "dose" }, interval_h: 24, caps: {}, weight_basis: "actual",
      formulations: [{ form: "capsule", strength: 100, unit: "mg", whole: true }, { form: "capsule", strength: 20, unit: "mg", whole: true }, { form: "capsule", strength: 5, unit: "mg", whole: true }], rounding: "Combine whole capsules",
      flags: ["Days 1–5 of each 28-day cycle", "Cycle 1 = 150 mg/m²; 200 mg/m² only if cycle 1 tolerated", "Check CBC day 22"], sources: ["FDA"] }
  ],
  sources: [["FDA", "TEMODAR (temozolomide) capsules and injection — Merck (NDA021029/NDA022277), label effective 2026-02-20", CU_DM("046a9011-3911-4d3f-a15f-fbb56d5aad56")], ISMP_SRC, NEML_SRC],
  dose: { tagline: "Oral alkylating chemotherapy for glioma — 75 mg/m² with radiotherapy, then 150–200 mg/m² days 1–5 every 28 days.",
    cautionTitle: "Check counts before every cycle; give PCP prophylaxis",
    caution: "Withhold until ANC ≥ 1.5 × 10⁹/L and platelets ≥ 100 × 10⁹/L; provide PCP prophylaxis during the radiotherapy phase and while lymphopenic. Courses longer than 5 days per cycle in error have caused fatal myelosuppression [FDA].",
    adult: [{ ind: "Glioblastoma + RT", text: "75 mg/m² daily for 42–49 days.", calc: ["gbm_rt"] }, { ind: "Maintenance / astrocytoma", text: "150–200 mg/m² days 1–5 of 28.", calc: ["maint"] }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("sorafenib", {
  inn: "Sorafenib", atc: "L01EX02", cls: "Multikinase inhibitor (RAF/VEGFR/PDGFR)", risk: ONC,
  linked: ["lenvatinib", "sunitinib"],
  forms: ["Film-coated tablets 200 mg (Nexavar) [FDA]."],
  moa: "Blocks RAF kinases and VEGF/PDGF receptor kinases, slowing tumour growth and new blood vessel formation [FDA].",
  pk: ["Elimination half-life about 25–48 h [FDA].", "Strong CYP3A4 inducers (e.g. rifampicin) lower exposure — avoid [FDA]."],
  ind: { adult: ["Unresectable hepatocellular carcinoma [FDA].", "Advanced renal cell carcinoma [FDA].", "Radio-iodine-refractory differentiated thyroid cancer [FDA]."], paed: ["Not established [FDA]."] },
  adult: [["HCC, RCC, thyroid cancer", "400 mg twice daily without food (1 h before or 2 h after a meal) until no longer of benefit [FDA]."], ["Dose reductions (HCC/RCC)", "400 mg once daily, then 200 mg once daily or 400 mg every other day [FDA]."], ["Dose reductions (thyroid)", "600 mg/day split (400 + 200), then 200 mg twice daily, then 200 mg once daily [FDA]."]],
  paed: { tiers: ["Not established [FDA]."], transition: "Adults.", calcNote: "Fixed dose." },
  adj: { renal: "No adjustment if not on dialysis; not studied on dialysis [FDA].", hepatic: "No adjustment in mild–moderate impairment; not studied in Child-Pugh C [FDA].", pregnancy: "May cause fetal harm; do not breastfeed [FDA].", other: "Withhold ≥ 10 days before elective surgery; not for 2 weeks after major surgery [FDA]." },
  tox: { human: "800 mg twice daily: mainly diarrhoea and skin reactions [FDA].", animal: LD, manage: "Withhold; supportive care [FDA]." },
  contra: ["Severe hypersensitivity to sorafenib [FDA].", "With carboplatin and paclitaxel in squamous cell lung cancer [FDA]."],
  ae: { common: ["Diarrhoea, fatigue, hand-foot skin reaction, rash, hair loss, weight loss, hypertension, raised ALT/AST, low calcium [FDA]."], serious: ["Cardiac ischaemia/infarction, heart failure [FDA]", "Haemorrhage [FDA]", "Severe skin reactions incl. SJS/TEN [FDA]", "GI perforation; QT prolongation; impaired wound healing [FDA]"] },
  monitor: ["Blood pressure weekly for 6 weeks then periodically; skin; ECG and electrolytes if QT risk; liver tests [FDA]."],
  local: notBT("Specialist oncology supply only."),
  calc: [
    { drug: "sorafenib", indication_id: "adult", label: "HCC / RCC / thyroid — 400 mg twice daily", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 400, unit: "mg", per: "dose" }, interval_h: 12, caps: { max_single: 400, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "tablet", strength: 200, unit: "mg", whole: true }], rounding: "Whole 200 mg tablets",
      flags: ["Without food", "Reduce per label for toxicity", "Avoid strong CYP3A4 inducers"], sources: ["FDA"] }
  ],
  sources: [["FDA", "NEXAVAR (sorafenib) tablets — Bayer (NDA021923), label effective 2023-08-28", CU_DM("b50667e4-5ebc-4968-a646-d605058dbef0")], ISMP_SRC, NEML_SRC],
  dose: { tagline: "Oral multikinase inhibitor — 400 mg twice daily on an empty stomach for liver, kidney and thyroid cancer.",
    adult: [{ ind: "HCC / RCC / DTC", text: "400 mg twice daily without food.", calc: ["adult"] }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("sunitinib", {
  inn: "Sunitinib", atc: "L01EX01", cls: "Multi-targeted receptor tyrosine kinase inhibitor", risk: ONC,
  linked: ["imatinib", "sorafenib"],
  forms: ["Capsules 12.5 mg, 25 mg, 37.5 mg, 50 mg (Sutent) [FDA]."],
  moa: "Inhibits several receptor tyrosine kinases (VEGFR, PDGFR, KIT and others) involved in tumour growth and angiogenesis [FDA].",
  pk: ["Terminal half-life 40–60 h; active metabolite 80–110 h [FDA].", "CYP3A4 substrate: strong inhibitors raise and strong inducers lower exposure [FDA]."],
  ind: { adult: ["GIST after imatinib failure or intolerance [FDA].", "Advanced renal cell carcinoma; adjuvant RCC at high risk after nephrectomy [FDA].", "Progressive well-differentiated pancreatic neuroendocrine tumours [FDA]."], paed: ["Not established [FDA]."] },
  adult: [["GIST, advanced RCC", "50 mg once daily, 4 weeks on, 2 weeks off (Schedule 4/2) [FDA]."], ["Adjuvant RCC", "50 mg once daily Schedule 4/2 for up to nine 6-week cycles [FDA]."], ["pNET", "37.5 mg once daily continuously [FDA]."], ["Strong CYP3A4 inhibitor (if unavoidable)", "Minimum 37.5 mg (GIST/RCC) or 25 mg (pNET) [FDA]."], ["Strong CYP3A4 inducer (if unavoidable)", "Maximum 87.5 mg (GIST/RCC) or 62.5 mg (pNET) [FDA]."]],
  paed: { tiers: ["Not established [FDA]."], transition: "Adults.", calcNote: "Fixed dose." },
  adj: { renal: "No starting adjustment, including haemodialysis; later doses may be increased gradually on dialysis [FDA].", hepatic: "No adjustment Child-Pugh A–B; not studied in C [FDA].", pregnancy: "Can cause fetal harm; do not breastfeed [FDA]." },
  tox: { human: "Accidental overdoses: effects as known adverse reactions [FDA].", animal: LD, manage: "Supportive; no antidote; emesis or gastric lavage if indicated [FDA]." },
  contra: ["None [FDA]."],
  ae: { common: ["Fatigue, diarrhoea, mucositis, nausea, hand-foot syndrome, hypertension, taste change, hypothyroidism [UNVERIFIED-KNOWLEDGE]."], serious: ["Fatal hepatotoxicity (boxed) [FDA]", "Myocardial ischaemia, heart failure, low LVEF [FDA]", "QT prolongation and torsade de pointes; hypertension; haemorrhage; tumour lysis [FDA]"] },
  monitor: ["Liver tests at baseline and each cycle; heart failure signs and LVEF; blood pressure [FDA]."],
  local: notBT("Specialist oncology supply only."),
  calc: [
    { drug: "sunitinib", indication_id: "gist", label: "GIST / RCC — 50 mg daily (4 on / 2 off)", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 50, unit: "mg", per: "dose" }, interval_h: 24, caps: { max_single: 50, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "capsule", strength: 50, unit: "mg", whole: true }], rounding: "1 capsule",
      flags: ["4 weeks on, 2 weeks off", "Strong CYP3A4 inhibitor: min 37.5 mg; inducer: max 87.5 mg"], sources: ["FDA"] },
    { drug: "sunitinib", indication_id: "pnet", label: "pNET — 37.5 mg daily", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 37.5, unit: "mg", per: "dose" }, interval_h: 24, caps: { max_single: 37.5, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "capsule", strength: 37.5, unit: "mg", whole: true }], rounding: "1 capsule",
      flags: ["Continuous daily", "Strong CYP3A4 inhibitor: min 25 mg; inducer: max 62.5 mg"], sources: ["FDA"] }
  ],
  sources: [["FDA", "SUTENT (sunitinib malate) capsules — Pfizer (NDA021938), label effective 2026-02-20", CU_DM("43a4d7f8-48ae-4a63-9108-2fa8e3ea9d9c")], ISMP_SRC, NEML_SRC],
  dose: { tagline: "Oral TKI — 50 mg daily, 4 weeks on / 2 off for GIST and kidney cancer; 37.5 mg daily for pancreatic NET.",
    boxedTitle: "Hepatotoxicity",
    boxed: "Hepatotoxicity may be severe, and in some cases, fatal. Monitor hepatic function and interrupt, dose reduce, or discontinue SUTENT as recommended. [FDA].",
    adult: [{ ind: "GIST / RCC", text: "50 mg daily, 4 on / 2 off.", calc: ["gist"] }, { ind: "pNET", text: "37.5 mg daily.", calc: ["pnet"] }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("pomalidomide", {
  inn: "Pomalidomide", atc: "L04AX06", cls: "Immunomodulatory drug (thalidomide analogue)", risk: ONC,
  linked: ["thalidomide", "lenalidomide", "dexamethasone", "aspirin"],
  forms: ["Capsules 1 mg, 2 mg, 3 mg, 4 mg (Pomalyst) [FDA]."],
  moa: "Thalidomide analogue acting through cereblon, with immunomodulatory, antiangiogenic and antimyeloma effects [FDA].",
  pk: ["Removed by haemodialysis [FDA].", "Strong CYP1A2 inhibitors raise exposure — avoid, or reduce to 2 mg [FDA]."],
  ind: { adult: ["Multiple myeloma after ≥ 2 prior therapies incl. lenalidomide and a proteasome inhibitor, with dexamethasone [FDA].", "AIDS-related Kaposi sarcoma after HAART failure, or HIV-negative Kaposi sarcoma [FDA]."], paed: ["Not established [FDA]."] },
  adult: [["Multiple myeloma", "4 mg once daily on days 1–21 of each 28-day cycle, with dexamethasone [FDA]."], ["Kaposi sarcoma", "5 mg once daily on days 1–21 of each 28-day cycle; continue HAART [FDA]."], ["Starting a new MM cycle", "Only when neutrophils ≥ 500/mcL and platelets ≥ 50,000/mcL [FDA]."]],
  paed: { tiers: ["Not established [FDA]."], transition: "Adults.", calcNote: "Fixed dose." },
  adj: { renal: "On dialysis: MM 3 mg daily; KS 4 mg daily [FDA].", hepatic: "MM: Child-Pugh A–B 3 mg; C 2 mg [FDA].", pregnancy: "Contraindicated — thalidomide analogue; exclude pregnancy and use 2 reliable contraceptive methods; restricted REMS programme [FDA].", other: "Thromboprophylaxis recommended, choice based on risk [FDA]." },
  tox: { human: "No specific data beyond adverse reactions [FDA].", animal: LD, manage: "Haemodialysis removes pomalidomide [FDA]." },
  contra: ["Pregnancy [FDA].", "Hypersensitivity (angioedema, anaphylaxis, severe skin reactions) [FDA]."],
  ae: { common: ["Neutropenia (most frequent grade 3–4), anaemia, thrombocytopenia, fatigue, constipation [UNVERIFIED-KNOWLEDGE]."], serious: ["Embryo-fetal toxicity (boxed) [FDA]", "DVT, PE, myocardial infarction, stroke (boxed) [FDA]", "Hepatic failure; severe skin reactions; tumour lysis syndrome [FDA]", "Increased deaths when pembrolizumab is added [FDA]"] },
  monitor: ["Blood counts; liver tests monthly; pregnancy tests; signs of thrombosis [FDA]."],
  local: notBT("Specialist haematology supply only."),
  calc: [
    { drug: "pomalidomide", indication_id: "mm", label: "Myeloma — 4 mg daily days 1–21", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 4, unit: "mg", per: "dose" }, interval_h: 24, caps: { max_single: 4, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "capsule", strength: 4, unit: "mg", whole: true }], rounding: "1 capsule",
      flags: ["Days 1–21 of 28-day cycle, with dexamethasone", "Dialysis or Child-Pugh A–B: 3 mg; Child-Pugh C: 2 mg", "Strong CYP1A2 inhibitor: 2 mg", "Thromboprophylaxis"], sources: ["FDA"] },
    { drug: "pomalidomide", indication_id: "ks", label: "Kaposi sarcoma — 5 mg daily days 1–21", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 5, unit: "mg", per: "dose" }, interval_h: 24, caps: { max_single: 5, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "capsule", strength: 1, unit: "mg", whole: true }, { form: "capsule", strength: 4, unit: "mg", whole: true }], rounding: "4 mg + 1 mg capsules",
      flags: ["Days 1–21 of 28-day cycle", "Dialysis: 4 mg", "Continue HAART"], sources: ["FDA"] }
  ],
  sources: [["FDA", "POMALYST (pomalidomide) capsules — Celgene/BMS (NDA204026), label effective 2025-02-26", CU_DM("2b25ef01-5c9e-11e1-b86c-0800200c9a66")], ISMP_SRC, NEML_SRC],
  dose: { tagline: "Thalidomide-like myeloma drug — 4 mg days 1–21 of 28 with dexamethasone; never in pregnancy.",
    boxedTitle: "Embryo-fetal toxicity and venous and arterial thromboembolism",
    boxed: "EMBRYO-FETAL TOXICITY: POMALYST is contraindicated in pregnancy. POMALYST is a thalidomide analogue. Thalidomide is a known human teratogen that causes severe life-threatening birth defects. For females of reproductive potential: Exclude pregnancy before start of treatment. Prevent pregnancy during treatment by the use of 2 reliable methods of contraception. POMALYST is available only through a restricted program called PS-Pomalidomide REMS. VENOUS AND ARTERIAL THROMBOEMBOLISM: Deep venous thrombosis (DVT), pulmonary embolism (PE), myocardial infarction, and stroke occur in patients with multiple myeloma treated with POMALYST. Thromboprophylaxis is recommended, and the choice of regimen should be based on assessment of the patient's underlying risk factors. [FDA].",
    adult: [{ ind: "Multiple myeloma", text: "4 mg days 1–21 of 28.", calc: ["mm"] }, { ind: "Kaposi sarcoma", text: "5 mg days 1–21 of 28.", calc: ["ks"] }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("topotecan", {
  inn: "Topotecan", atc: "L01CE01", cls: "Topoisomerase I inhibitor (camptothecin)", risk: ONC,
  linked: ["cisplatin", "irinotecan", "etoposide"],
  forms: ["Capsules 0.25 mg, 1 mg (Hycamtin) [FDA].", "Powder for IV infusion 4 mg (free base) vial [FDA]."],
  moa: "Binds the topoisomerase I–DNA complex and prevents re-joining of single-strand breaks, causing lethal double-strand DNA damage [FDA].",
  pk: ["Terminal half-life 3–6 h after oral dosing [FDA].", "Kidney clearance — dose by CrCl (Cockcroft-Gault on ideal body weight) [FDA]."],
  ind: { adult: ["Oral: relapsed small cell lung cancer ≥ 45 days after first-line chemotherapy [FDA].", "IV: metastatic ovarian cancer; platinum-sensitive relapsed SCLC; stage IV-B/recurrent cervical cancer with cisplatin [FDA]."], paed: ["Not established [FDA]."] },
  adult: [["Oral (SCLC)", "2.3 mg/m²/day once daily for 5 days, every 21 days; round to nearest 0.25 mg; same capsules each day [FDA]."], ["IV ovarian / SCLC", "1.5 mg/m² over 30 min daily × 5, every 21 days [FDA]."], ["IV cervical", "0.75 mg/m² days 1–3 with cisplatin 50 mg/m² day 1, every 21 days [FDA]."], ["IV maximum", "Never exceed 4 mg as a single IV dose [FDA]."]],
  paed: { tiers: ["Not established [FDA]."], transition: "Adults.", calcNote: "mg/m² — needs height." },
  adj: { renal: "Oral: CrCl 30–49 → 1.5 mg/m²/day; < 30 → 0.6 mg/m²/day. IV single agent: CrCl 20–39 → 0.75 mg/m²/day [FDA].", pregnancy: "Can cause fetal harm — effective contraception [FDA].", other: "Oral: no extra dose after vomiting or a missed dose [FDA]. Next cycle only when neutrophils > 1,000/mm³, platelets > 100,000/mm³, Hb ≥ 9 g/dL [FDA]." },
  tox: { human: "Oral overdoses up to 5-fold: myelosuppression, mucositis [FDA].", animal: LD, manage: "Monitor closely for myelosuppression; supportive care [FDA]." },
  contra: ["History of severe hypersensitivity to topotecan [FDA]."],
  ae: { common: ["Neutropenia, anaemia, thrombocytopenia, nausea, diarrhoea, fatigue, hair loss [FDA]."], serious: ["Severe myelosuppression (boxed) — nadir about day 15 [FDA]", "Severe diarrhoea [FDA]", "Fatal interstitial lung disease [FDA]"] },
  monitor: ["Blood counts before and during each cycle; kidney function; bowel habit; new cough or breathlessness [FDA]."],
  local: notBT("Specialist oncology supply only."),
  calc: [
    { drug: "topotecan", indication_id: "po", label: "Oral SCLC — 2.3 mg/m²/day × 5 days", route: "PO", population: ADULT,
      basis: "mg_per_m2", dose: { value: 2.3, unit: "mg", per: "dose" }, interval_h: 24, round_to: 0.25, caps: {}, weight_basis: "actual",
      renal: [{ crcl_min: 30, crcl_max: 49.999, action: "reduce_dose", set_value: 1.5 }, { crcl_min: 0, crcl_max: 29.999, action: "reduce_dose", set_value: 0.6 }],
      formulations: [{ form: "capsule", strength: 1, unit: "mg", whole: true }, { form: "capsule", strength: 0.25, unit: "mg", whole: true }], rounding: "Nearest 0.25 mg (1 mg + 0.25 mg capsules)",
      flags: ["Days 1–5 of 21-day cycle", "CrCl by Cockcroft-Gault on ideal body weight", "No repeat dose after vomiting"], sources: ["FDA"] },
    { drug: "topotecan", indication_id: "iv", label: "IV ovarian / SCLC — 1.5 mg/m² × 5 days", route: "IV", population: ADULT,
      basis: "mg_per_m2", dose: { value: 1.5, unit: "mg", per: "dose" }, interval_h: 24, caps: { max_single: 4, unit: "mg" }, weight_basis: "actual",
      renal: [{ crcl_min: 20, crcl_max: 39.999, action: "reduce_dose", set_value: 0.75 }],
      formulations: [{ form: "vial", strength: 4, unit: "mg" }], rounding: "Per pharmacy",
      flags: ["Over 30 min, days 1–5 of 21-day cycle", "Never more than 4 mg per IV dose", "Cervical: 0.75 mg/m² days 1–3 with cisplatin"], sources: ["FDA"] }
  ],
  sources: [["FDA", "HYCAMTIN (topotecan) capsules — Sandoz (NDA020981), label effective 2023-09-18", CU_DM("b23b46f5-c276-47f5-8bbd-940680b3f579")], ["FDA", "HYCAMTIN (topotecan) for injection — Sandoz (NDA020671), label effective 2022-07-07", CU_DM("eeee060c-a9ec-423e-a374-8484009f8524")], ISMP_SRC, NEML_SRC],
  dose: { tagline: "Topoisomerase I chemotherapy — oral 2.3 mg/m² or IV 1.5 mg/m² daily for 5 days every 3 weeks; reduce for kidney impairment.",
    boxedTitle: "Myelosuppression",
    boxed: "HYCAMTIN can cause severe myelosuppression. Administer first cycle only to patients with baseline neutrophil counts of greater than or equal to 1,500/mm3 and platelet counts greater than or equal to 100,000/mm3. Monitor blood cell counts. [FDA].",
    adult: [{ ind: "Oral SCLC", text: "2.3 mg/m²/day × 5 days.", calc: ["po"] }, { ind: "IV ovarian / SCLC", text: "1.5 mg/m²/day × 5 days (max 4 mg/dose).", calc: ["iv"] }, { ind: "IV cervical", text: "0.75 mg/m² days 1–3 + cisplatin." }],
    child: [{ ind: "—", text: "Not established." }] }
});

})();
/* Brands (PharmEasy India, MedEx Bangladesh), 2026-12-09 */
(function(){ const B = {"temozolomide":{"IN":[["Temoside","Cipla Limited","Temoside 100Mg Bottle Of 5 Capsules"],["Temotero","Hetero Healthcare Limited","Temotero 250Mg Strip Of 5 Capsules"],["Glioz","Dr Reddy's Laboratories Ltd","Glioz 250Mg Strip Of 5 Capsules"]],"BD":[["Zolomide","Techno Drugs Ltd","100 mg"],["Temonix","Beacon Pharmaceuticals PLC","100 mg"],["Temozar","Drug International Ltd","100 mg"]],"src":["https://pharmeasy.in/online-medicine-order/temoside-100mg-bottle-of-5-capsules-6950","https://pharmeasy.in/online-medicine-order/temotero-250-mg-capsule-5-204357","https://pharmeasy.in/online-medicine-order/glioz-250mg-capsule-68673","https://medex.com.bd/brands/15146/zolomide-100-mg-capsule","https://medex.com.bd/brands/17263/temonix-100-mg-capsule","https://medex.com.bd/brands/28386/temozar-100-mg-capsule"]},"sorafenib":{"IN":[["Soranib","Cipla Limited","Soranib 200Mg Bottle Of 30 Tablets"],["Sorafenat","Natco Pharma Ltd","Sorafenat 200Mg Bottle Of 120 Tablet"],["Soratib","Samarth Life Sciences Pvt Ltd","Soratib 200Mg Bottle Of 120 Tablets"]],"BD":[["Sofenib","Renata PLC","200 mg"],["Sorafen","Techno Drugs Ltd","200 mg"],["Soranix","Beacon Pharmaceuticals PLC","200 mg"]],"src":["https://pharmeasy.in/online-medicine-order/soranib-200mg-bottle-of-30-tablets-6776","https://pharmeasy.in/online-medicine-order/sorafenat-200mg-bottle-of-120-tablet-199485","https://pharmeasy.in/online-medicine-order/soratib-200-mg-tablet-120-no-s-4117846","https://medex.com.bd/brands/16701/sofenib-200-mg-tablet","https://medex.com.bd/brands/16702/sorafen-200-mg-tablet","https://medex.com.bd/brands/16703/soranix-200-mg-tablet"]},"sunitinib":{"IN":[["Sutent","Pfizer Product India Private Limited","Sutent 25Mg Strip Of 7 Capsules"],["Sutinat","Natco Pharma Ltd","Sutinat 25 Bottle Of 28 Capsules"],["Sunisam","Samarth Life Sciences Pvt Ltd","Sunisam 25 Mg Capsule 7 No's"]],"BD":[["Sunitix","Beacon Pharmaceuticals PLC","50 mg"],["Sutinib","Drug International Ltd","50 mg"],["Sunicent","Incepta Pharmaceuticals Ltd","50 mg"]],"src":["https://pharmeasy.in/online-medicine-order/sutent-25mg-capsule-7-s-75033","https://pharmeasy.in/online-medicine-order/sutinat-25-capsule-28-no-s-4122030","https://pharmeasy.in/online-medicine-order/sunisam-25-mg-capsule-7-no-s-4102454","https://medex.com.bd/brands/16704/sunitix-50-mg-capsule","https://medex.com.bd/brands/24730/sutinib-50-mg-capsule","https://medex.com.bd/brands/28706/sunicent-50-mg-capsule"]},"pomalidomide":{"IN":[["Pomide","Hetero Healthcare Limited","Pomide 1Mg Bottle Of 21 Capsules"],["Pomalid","Natco Pharma Ltd","Pomalid 4Mg Bottle Of 21 Capsules"],["Pomamac","Admac Pharma Ltd.","Pomamac 4Mg Bottle Of 21 Capsules"]],"BD":[["Pomide","Beacon Pharmaceuticals PLC","2 mg"]],"src":["https://pharmeasy.in/online-medicine-order/pomide-1mg-bottle-of-21-capsules-3971788","https://pharmeasy.in/online-medicine-order/pomalid-4mg-strip-of-21-capsules-194671","https://pharmeasy.in/online-medicine-order/pomamac-4mg-bottle-of-21-capsules-4819822","https://medex.com.bd/brands/38535/pomide-2-mg-capsule"]},"topotecan":{"IN":[["Topoquis","Fresenius Kabi India Private Limited","Topoquis 4 Mg Inj 4 Ml"]],"BD":[["Opocan","Healthcare Pharmaceuticals Ltd","4 mg/4 ml"],["Tecan","Renata PLC","4 mg/4 ml"]],"src":["https://pharmeasy.in/online-medicine-order/topoquis-4-mg-inj-4-ml-4134977","https://medex.com.bd/brands/36110/opocan-4-mg-injection","https://medex.com.bd/brands/38737/tecan-4-mg-injection"]}};
  Object.entries(B).forEach(([id,b]) => { if (window.FDB && window.FDB[id] && !((window.FDB[id].brands||{}).IN||[]).length) window.FDB[id].brands = b; }); })();
