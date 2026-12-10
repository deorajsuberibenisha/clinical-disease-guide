/* Clinical Disease Guide — Drug monograph database, batch FX-7 (10 Dec 2026): tremelimumab, teclistamab, talquetamab, tarlatamab, tislelizumab.
   Remaining index drugs with current labels. Sources: FDA labels (DailyMed set IDs) unless tagged otherwise.
   Same rules as js/fdb-a2.js. Uses FDB_M from js/fdb-a2.js (must load after it). */
(function () { // FX-7 scope
const NEML_SRC = ["BT-NEML", "National Essential Medicines List 2025 — Ministry of Health, Bhutan", ""];
const ISMP_SRC = ["ISMP", "ISMP list of high-alert medications in acute care settings — ISMP/ECRI", "https://home.ecri.org/blogs/guidance-insights-tools/high-alert-medications-in-acute-care-settings"];
const CU_DM = id => "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=" + id;
const notBT = (alt) => ({ neml: "Not on the Bhutan NEML 2025 [BT-NEML]." + (alt ? " " + alt : ""), strengths: "Not available through the Bhutan formulary.", stg: "Not in Bhutan STG 2024 [BT-STG]." });
const LD = "Animal LD50: Not established in primary source. [NEP]";
const ADULT = { min_age_months: 216, max_age_months: null, min_weight_kg: null, max_weight_kg: null };
const pop = (a, b, w1, w2) => ({ min_age_months: a, max_age_months: b, min_weight_kg: w1, max_weight_kg: w2 });
const ONC = "High-alert medication (antineoplastic agent) [ISMP]";
const IMAE = "Immune-mediated reactions in any organ (pneumonitis, colitis, hepatitis, endocrinopathies, nephritis, skin) — may be severe or fatal [FDA]";

FDB_M("tremelimumab", {
  inn: "Tremelimumab", atc: "L01FX20", cls: "Anti-CTLA-4 monoclonal antibody", risk: ONC,
  linked: ["durvalumab"],
  forms: ["Concentrate 25 mg/1.25 mL and 300 mg/15 mL (20 mg/mL) vials [FDA]."],
  moa: "Blocks CTLA-4, releasing a brake on T-cell activation [UNVERIFIED-KNOWLEDGE].",
  pk: ["IV over 60 min [FDA]."],
  ind: { adult: ["Unresectable HCC, with durvalumab (single priming dose) [FDA].", "Metastatic NSCLC without EGFR/ALK aberrations, with durvalumab + platinum chemo [FDA]."], paed: ["Not established [FDA]."] },
  adult: [["uHCC (STRIDE)", "≥ 30 kg: 300 mg once with durvalumab 1,500 mg cycle 1 day 1; < 30 kg: 4 mg/kg [FDA]."], ["Metastatic NSCLC", "≥ 30 kg: 75 mg every 3 weeks × 4 cycles with durvalumab + chemo, plus a 5th dose at week 16; < 30 kg: 1 mg/kg [FDA]."]],
  paed: { tiers: ["Not established [FDA]."], transition: "Adults.", calcNote: "Weight split at 30 kg." },
  adj: { pregnancy: "Fetal harm (CTLA-4) [UNVERIFIED-KNOWLEDGE]." },
  tox: { human: "No data [NEP].", animal: LD, manage: "Supportive [UNVERIFIED-KNOWLEDGE]." },
  contra: ["None [FDA]."],
  ae: { common: ["Rash, diarrhoea, fatigue, itch, musculoskeletal pain, abdominal pain (uHCC) [FDA]."], serious: [IMAE, "Infusion reactions [FDA]"] },
  monitor: ["LFTs, creatinine, thyroid, glucose; symptoms of immune toxicity [UNVERIFIED-KNOWLEDGE]."],
  local: notBT(),
  calc: [
    { drug: "tremelimumab", indication_id: "hcc", label: "uHCC ≥ 30 kg — 300 mg IV once", route: "IV", population: pop(216, null, 30, null),
      basis: "fixed", dose: { value: 300, unit: "mg", per: "dose" }, interval_h: null, divided_doses: 1, caps: { max_single: 300, unit: "mg" }, weight_basis: "actual",
      formulations: [{ form: "vial", strength: 20, unit: "mg/mL" }], rounding: "15 mL", flags: ["Single dose with durvalumab 1,500 mg", "< 30 kg: 4 mg/kg"], sources: ["FDA"] },
    { drug: "tremelimumab", indication_id: "hcc_lo", label: "uHCC < 30 kg — 4 mg/kg IV once", route: "IV", population: pop(216, null, null, 29.999),
      basis: "mg_per_kg", dose: { value: 4, unit: "mg", per: "dose" }, interval_h: null, divided_doses: 1, caps: { max_single: 300, unit: "mg" }, weight_basis: "actual",
      formulations: [{ form: "vial", strength: 20, unit: "mg/mL" }], rounding: "Nearest 0.1 mL", flags: ["With durvalumab 20 mg/kg"], sources: ["FDA"] },
    { drug: "tremelimumab", indication_id: "nsclc", label: "NSCLC ≥ 30 kg — 75 mg IV every 3 weeks × 4 (+ week 16)", route: "IV", population: pop(216, null, 30, null),
      basis: "fixed", dose: { value: 75, unit: "mg", per: "dose" }, interval_h: 504, divided_doses: 1, caps: { max_single: 75, unit: "mg" }, weight_basis: "actual",
      formulations: [{ form: "vial", strength: 20, unit: "mg/mL" }], rounding: "3.75 mL", flags: ["With durvalumab + platinum chemo", "5 doses total", "< 30 kg: 1 mg/kg"], sources: ["FDA"] },
    { drug: "tremelimumab", indication_id: "nsclc_lo", label: "NSCLC < 30 kg — 1 mg/kg IV every 3 weeks × 4 (+ week 16)", route: "IV", population: pop(216, null, null, 29.999),
      basis: "mg_per_kg", dose: { value: 1, unit: "mg", per: "dose" }, interval_h: 504, divided_doses: 1, caps: { max_single: 75, unit: "mg" }, weight_basis: "actual",
      formulations: [{ form: "vial", strength: 20, unit: "mg/mL" }], rounding: "Nearest 0.05 mL", flags: ["With durvalumab 20 mg/kg + chemo"], sources: ["FDA"] }
  ],
  sources: [["FDA", "IMJUDO (tremelimumab-actl) injection — AstraZeneca (BLA761289), label effective 2026-08-31", CU_DM("6690679c-be2f-4588-a2e4-89fff74dd6be")], ISMP_SRC, NEML_SRC],
  dose: { tagline: "Anti-CTLA-4 with durvalumab — HCC 300 mg once; NSCLC 75 mg every 3 weeks × 4 (+ week 16).",
    adult: [{ ind: "Unresectable HCC", text: "300 mg once (< 30 kg: 4 mg/kg).", calc: ["hcc", "hcc_lo"] }, { ind: "Metastatic NSCLC", text: "75 mg every 3 weeks × 4, + 5th dose (< 30 kg: 1 mg/kg).", calc: ["nsclc", "nsclc_lo"] }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("teclistamab", {
  inn: "Teclistamab", atc: "L01FX24", cls: "BCMA × CD3 bispecific T-cell engager", risk: ONC,
  linked: ["talquetamab", "daratumumab"],
  forms: ["SC injection 30 mg/3 mL (10 mg/mL) and 153 mg/1.7 mL (90 mg/mL) vials [FDA]."],
  moa: "Bridges BCMA on myeloma cells to CD3 on T cells, triggering T-cell killing [UNVERIFIED-KNOWLEDGE].",
  pk: ["Weight-based SC dosing [FDA]."],
  ind: { adult: ["Relapsed/refractory multiple myeloma: monotherapy after ≥ 4 prior lines (PI, IMiD, anti-CD38); or with daratumumab SC after ≥ 1 line [FDA]."], paed: ["Not established [FDA]."] },
  adult: [["Monotherapy step-up", "Day 1 0.06 mg/kg; day 4 0.3 mg/kg; day 7 1.5 mg/kg (first treatment dose); each 2–4 days apart (up to 7) [FDA]."], ["Maintenance", "1.5 mg/kg SC once weekly; after ≥ 6 months in complete response, every 2 weeks [FDA]."], ["Safety", "Hospitalise 48 h after step-up doses 1 and 2; premedicate before step-up doses and first full dose; REMS [FDA]."]],
  paed: { tiers: ["Not established [FDA]."], transition: "Adults.", calcNote: "1.5 mg/kg weekly (actual weight)." },
  adj: { pregnancy: "Fetal harm (B-cell / IgG depletion) [UNVERIFIED-KNOWLEDGE]." },
  tox: { human: "No data [NEP].", animal: LD, manage: "Supportive [UNVERIFIED-KNOWLEDGE]." },
  contra: ["None [FDA]."],
  ae: { common: ["Pyrexia, CRS, musculoskeletal pain, injection-site reaction, fatigue, URTI, nausea, headache, pneumonia, diarrhoea [FDA]."], serious: ["CRS and neurotoxicity incl. ICANS (boxed) [FDA]", "Hepatotoxicity, including fatal [FDA]", "Serious infections, hypogammaglobulinaemia, neutropenia [UNVERIFIED-KNOWLEDGE]"] },
  monitor: ["CRS and neurological signs after each step-up dose; CBC; immunoglobulins [UNVERIFIED-KNOWLEDGE]."],
  local: notBT(),
  calc: [
    { drug: "teclistamab", indication_id: "weekly", label: "Treatment dose — 1.5 mg/kg SC weekly (after step-up)", route: "SC", population: ADULT,
      basis: "mg_per_kg", dose: { value: 1.5, unit: "mg", per: "dose" }, interval_h: 168, divided_doses: 1, caps: {}, weight_basis: "actual",
      formulations: [{ form: "vial", strength: 90, unit: "mg/mL" }], rounding: "Label weight tables", flags: ["Step-up 0.06 → 0.3 mg/kg first (use 10 mg/mL vial)", "Every 2 weeks after ≥ 6 months CR", "REMS"], sources: ["FDA"] }
  ],
  sources: [["FDA", "TECVAYLI (teclistamab-cqyv) injection — Janssen (BLA761291), label effective 2026-03-10", CU_DM("54e0f974-ccee-44ea-9254-40e9883cee1e")], ISMP_SRC, NEML_SRC],
  dose: { tagline: "BCMA bispecific for relapsed myeloma — step-up 0.06 → 0.3 → 1.5 mg/kg SC, then 1.5 mg/kg weekly; REMS.",
    boxedTitle: "WARNING: CYTOKINE RELEASE SYNDROME and NEUROLOGIC TOXICITY, including IMMUNE EFFECTOR CELL-ASSOCIATED NEUROTOXICITY SYNDROME",
    boxed: "Cytokine release syndrome (CRS), including life-threatening or fatal reactions, can occur in patients receiving TECVAYLI. Initiate treatment with TECVAYLI step-up dosing schedule to reduce risk of CRS. Withhold TECVAYLI until CRS resolves or permanently discontinue based on severity. Neurologic toxicity, including Immune Effector Cell-Associated Neurotoxicity Syndrome (ICANS) and serious, life-threatening, or fatal reactions, can occur in patients receiving TECVAYLI. Monitor patients for signs or symptoms of neurologic toxicity, including ICANS, during treatment. Withhold TECVAYLI until neurologic toxicity resolves or permanently discontinue based on severity. Because of the risk of CRS and neurologic toxicity, including ICANS, TECVAYLI is available only through a restricted program under a Risk Evaluation and Mitigation Strategy (REMS) called the TECVAYLI and TALVEY REMS.",
    adult: [{ ind: "Relapsed myeloma", text: "Step-up, then 1.5 mg/kg weekly.", calc: ["weekly"] }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("talquetamab", {
  inn: "Talquetamab", atc: "L01FX29", cls: "GPRC5D × CD3 bispecific T-cell engager", risk: ONC,
  linked: ["teclistamab"],
  forms: ["SC injection 3 mg/1.5 mL (2 mg/mL) and 40 mg/mL vials [FDA]."],
  moa: "Bridges GPRC5D on myeloma cells to CD3 on T cells [UNVERIFIED-KNOWLEDGE].",
  pk: ["Actual body weight dosing [FDA]."],
  ind: { adult: ["Relapsed/refractory multiple myeloma after ≥ 4 prior lines incl. PI, IMiD, anti-CD38 (accelerated approval) [FDA]."], paed: ["Not established [FDA]."] },
  adult: [["Weekly schedule", "Step-up 0.01 mg/kg day 1, 0.06 mg/kg day 4, then 0.4 mg/kg day 7 and weekly (≥ 6 days apart) [FDA]."], ["Every-2-weeks schedule", "0.01 → 0.06 → 0.4 mg/kg step-ups, then 0.8 mg/kg on day 10 and every 2 weeks [FDA]."], ["Safety", "Hospitalise 48 h after every step-up dose; premedicate; REMS [FDA]."]],
  paed: { tiers: ["Not established [FDA]."], transition: "Adults.", calcNote: "0.4 mg/kg weekly or 0.8 mg/kg every 2 weeks." },
  adj: { pregnancy: "Fetal harm [UNVERIFIED-KNOWLEDGE]." },
  tox: { human: "No data [NEP].", animal: LD, manage: "Supportive [UNVERIFIED-KNOWLEDGE]." },
  contra: ["None [FDA]."],
  ae: { common: ["Pyrexia, CRS, dysgeusia, nail disorder, skin disorder, rash, fatigue, weight loss, dry mouth, dysphagia, URTI, diarrhoea, hypotension, headache [FDA]."], serious: ["CRS and neurotoxicity incl. ICANS (boxed) [FDA]", "Oral toxicity and weight loss [FDA]", "Infections, cytopenias [UNVERIFIED-KNOWLEDGE]"] },
  monitor: ["CRS/ICANS after step-ups; weight; CBC [UNVERIFIED-KNOWLEDGE]."],
  local: notBT(),
  calc: [
    { drug: "talquetamab", indication_id: "weekly", label: "Weekly — 0.4 mg/kg SC (after step-up)", route: "SC", population: ADULT,
      basis: "mg_per_kg", dose: { value: 0.4, unit: "mg", per: "dose" }, interval_h: 168, divided_doses: 1, caps: {}, weight_basis: "actual",
      formulations: [{ form: "vial", strength: 40, unit: "mg/mL" }], rounding: "Label tables", flags: ["Step-up 0.01 → 0.06 mg/kg first (2 mg/mL vial)", "REMS"], sources: ["FDA"] },
    { drug: "talquetamab", indication_id: "biweekly", label: "Every 2 weeks — 0.8 mg/kg SC (after step-up)", route: "SC", population: ADULT,
      basis: "mg_per_kg", dose: { value: 0.8, unit: "mg", per: "dose" }, interval_h: 336, divided_doses: 1, caps: {}, weight_basis: "actual",
      formulations: [{ form: "vial", strength: 40, unit: "mg/mL" }], rounding: "Label tables", flags: ["Step-up 0.01 → 0.06 → 0.4 mg/kg first", "REMS"], sources: ["FDA"] }
  ],
  sources: [["FDA", "TALVEY (talquetamab-tgvs) injection — Janssen (BLA761342), label effective 2025-10-08", CU_DM("9001355e-003d-4d4e-b4ce-337e0fd14952")], ISMP_SRC, NEML_SRC],
  dose: { tagline: "GPRC5D bispecific for heavily treated myeloma — step-up, then 0.4 mg/kg weekly or 0.8 mg/kg every 2 weeks; REMS.",
    boxedTitle: "WARNING: CYTOKINE RELEASE SYNDROME and NEUROLOGIC TOXICITY, including IMMUNE EFFECTOR CELL-ASSOCIATED NEUROTOXICITY SYNDROME",
    boxed: "Cytokine release syndrome (CRS), including life-threatening or fatal reactions, can occur in patients receiving TALVEY. Initiate TALVEY treatment with step-up dosing to reduce the risk of CRS. Withhold TALVEY until CRS resolves or permanently discontinue based on severity. Neurologic toxicity, including immune effector cell-associated neurotoxicity syndrome (ICANS), and serious and life threatening or fatal reactions, can occur with TALVEY. Monitor patients for signs and symptoms of neurologic toxicity including ICANS during treatment and treat promptly. Withhold or permanently discontinue TALVEY based on severity. Because of the risk of CRS and neurologic toxicity, including ICANS, TALVEY is available only through a restricted program called the TECVAYLI and TALVEY Risk Evaluation and Mitigation Strategy (REMS).",
    adult: [{ ind: "Weekly", text: "0.4 mg/kg weekly after step-up.", calc: ["weekly"] }, { ind: "Every 2 weeks", text: "0.8 mg/kg every 2 weeks after step-up.", calc: ["biweekly"] }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("tarlatamab", {
  inn: "Tarlatamab", atc: "L01FX33", cls: "DLL3 × CD3 bispecific T-cell engager", risk: ONC,
  linked: [],
  forms: ["Powder for infusion 1 mg and 10 mg vials [FDA]."],
  moa: "Bridges DLL3 on small-cell lung cancer cells to CD3 on T cells [FDA].",
  pk: ["IV over 1 h [FDA]."],
  ind: { adult: ["Extensive-stage SCLC progressing on or after platinum chemotherapy [FDA]."], paed: ["Not established [FDA]."] },
  adult: [["ES-SCLC", "Cycle 1: 1 mg day 1, 10 mg days 8 and 15; then 10 mg every 2 weeks (days 1 and 15) [FDA]."], ["Monitoring", "Observe 6–8 h after C1D1 and C1D8 infusions; stay within 1 h of care with a caregiver for 48 h; hydrate; premedicate [FDA]."]],
  paed: { tiers: ["Not established [FDA]."], transition: "Adults.", calcNote: "Fixed 10 mg every 2 weeks." },
  adj: { pregnancy: "Fetal harm [UNVERIFIED-KNOWLEDGE]." },
  tox: { human: "No data [NEP].", animal: LD, manage: "Supportive [UNVERIFIED-KNOWLEDGE]." },
  contra: ["None [FDA]."],
  ae: { common: ["CRS, fatigue, poor appetite, dysgeusia, pyrexia, constipation, musculoskeletal pain, nausea [FDA]."], serious: ["CRS and neurotoxicity incl. ICANS (boxed) [FDA]", "Cytopenias, hepatotoxicity [FDA]"] },
  monitor: ["CBC, LFTs, bilirubin before each dose through cycle 5 day 15, then day 1 of each cycle [FDA]."],
  local: notBT(),
  calc: [
    { drug: "tarlatamab", indication_id: "adult", label: "ES-SCLC — 10 mg IV every 2 weeks (after 1 mg step-up)", route: "IV", population: ADULT,
      basis: "fixed", dose: { value: 10, unit: "mg", per: "dose" }, interval_h: 336, divided_doses: 1, caps: { max_single: 10, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "vial", strength: 10, unit: "mg/vial" }], rounding: "One vial", flags: ["Cycle 1: 1 mg day 1, 10 mg days 8 and 15", "Observe 6–8 h after C1D1 and C1D8"], sources: ["FDA"] }
  ],
  sources: [["FDA", "IMDELLTRA (tarlatamab-dlle) for injection — Amgen (BLA761344), label effective 2026-09-11", CU_DM("1e7b6163-5d83-42ea-82c9-cf7620cdc782")], ISMP_SRC, NEML_SRC],
  dose: { tagline: "DLL3 bispecific for small-cell lung cancer — 1 mg, then 10 mg days 8 and 15, then 10 mg every 2 weeks.",
    boxedTitle: "WARNING: CYTOKINE RELEASE SYNDROME and NEUROLOGIC TOXICITY including IMMUNE EFFECTOR CELL-ASSOCIATED NEUROTOXICITY SYNDROME",
    boxed: "Cytokine release syndrome (CRS), including life-threatening or fatal reactions, can occur in patients receiving IMDELLTRA. Initiate IMDELLTRA using the step-up dosing schedule to reduce the incidence and severity of CRS. Withhold IMDELLTRA until CRS resolves or permanently discontinue based on severity. Neurologic toxicity and immune effector cell-associated neurotoxicity syndrome (ICANS), including life-threatening or fatal reactions, can occur in patients receiving IMDELLTRA. Monitor patients for signs and symptoms of neurologic toxicity, including ICANS, during treatment and treat promptly. Withhold IMDELLTRA until ICANS resolves or permanently discontinue based on severity.",
    adult: [{ ind: "ES-SCLC", text: "1 mg C1D1, then 10 mg every 2 weeks.", calc: ["adult"] }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("tislelizumab", {
  inn: "Tislelizumab", atc: "L01FF09", cls: "Anti-PD-1 monoclonal antibody", risk: ONC,
  linked: ["pembrolizumab", "nivolumab"],
  forms: ["Concentrate 100 mg/10 mL and 150 mg/15 mL (10 mg/mL) vials [FDA]."],
  moa: "Blocks PD-1 on T cells, restoring anti-tumour immunity [UNVERIFIED-KNOWLEDGE].",
  pk: ["IV [FDA]."],
  ind: { adult: ["Oesophageal squamous cell cancer: first line with platinum (PD-L1 ≥ 1), or alone after chemo [FDA].", "HER2-negative gastric/GEJ adenocarcinoma first line with chemo [FDA]."], paed: ["Not established [FDA]."] },
  adult: [["All indications", "150 mg every 2 weeks, 200 mg every 3 weeks, 300 mg every 4 weeks, or 400 mg every 6 weeks IV [FDA]."]],
  paed: { tiers: ["Not established [FDA]."], transition: "Adults.", calcNote: "200 mg every 3 weeks shown." },
  adj: { pregnancy: "Fetal harm (PD-1) [UNVERIFIED-KNOWLEDGE]." },
  tox: { human: "No data [NEP].", animal: LD, manage: "Supportive [UNVERIFIED-KNOWLEDGE]." },
  contra: ["None [FDA]."],
  ae: { common: ["With chemo: neutropenia, low sodium, high glucose, anaemia, fatigue, poor appetite, raised AST/ALT, low potassium, raised creatinine [FDA]."], serious: [IMAE, "Infusion reactions; transplant rejection [FDA]"] },
  monitor: ["LFTs, creatinine, thyroid, glucose [UNVERIFIED-KNOWLEDGE]."],
  local: notBT(),
  calc: [
    { drug: "tislelizumab", indication_id: "adult", label: "200 mg IV every 3 weeks (or 150 q2w / 300 q4w / 400 q6w)", route: "IV", population: ADULT,
      basis: "fixed", dose: { value: 200, unit: "mg", per: "dose" }, interval_h: 504, divided_doses: 1, caps: { max_single: 200, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "vial", strength: 10, unit: "mg/mL" }], rounding: "20 mL", flags: ["Alternatives: 150 mg q2w, 300 mg q4w, 400 mg q6w"], sources: ["FDA"] }
  ],
  sources: [["FDA", "TEVIMBRA (tislelizumab-jsgr) injection — BeOne (BLA761232), label effective 2026-09-01", CU_DM("08ef1e3e-496f-4b0b-94ee-fbba3cc1985a")], ISMP_SRC, NEML_SRC],
  dose: { tagline: "Anti-PD-1 for oesophageal and gastric cancer — 200 mg IV every 3 weeks (or 150/300/400 mg schedules).",
    adult: [{ ind: "ESCC / gastric", text: "200 mg every 3 weeks.", calc: ["adult"] }],
    child: [{ ind: "—", text: "Not established." }] }
});


})();
/* Brands (PharmEasy India, MedEx Bangladesh), 2026-12-10 */
(function(){ const B = {"tremelimumab":{"IN":[["Imjudo","Astrazeneca Pharma India Ltd","Imjudo 300Mg Vial Of 15Ml Injection"]],"BD":[],"src":["https://pharmeasy.in/online-medicine-order/imjudo-300mg-vial-of-15ml-injection-4819728"]},"tislelizumab":{"IN":[["Tevimbra","Glenmark Pharmaceuticals","Tevimbra 100Mg Vial Of 10Ml Injection"]],"BD":[],"src":["https://pharmeasy.in/online-medicine-order/tevimbra-100mg-vial-of-10ml-injection-4819388"]}};
  Object.entries(B).forEach(([id,b]) => { if (window.FDB && window.FDB[id] && !((window.FDB[id].brands||{}).IN||[]).length) window.FDB[id].brands = b; }); })();
