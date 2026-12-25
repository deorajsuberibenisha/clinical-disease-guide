/* Clinical Disease Guide — Drug monograph database, batch CU-11 (9 Dec 2026): trastuzumab, tocilizumab, tofacitinib (+ later records in this file).
   Wrongly deferred earlier (lookup failure). Sources: FDA labels (DailyMed set IDs below).
   Same rules as js/fdb-a2.js. Uses FDB_M from js/fdb-a2.js (must load after it). */
(function () { // CU-11 scope
const NEML_SRC = ["BT-NEML", "National Essential Medicines List 2025 — Ministry of Health, Bhutan", ""];
const ISMP_SRC = ["ISMP", "ISMP list of high-alert medications in acute care settings — ISMP/ECRI", "https://home.ecri.org/blogs/guidance-insights-tools/high-alert-medications-in-acute-care-settings"];
const CU_DM = id => "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=" + id;
const notBT = (alt) => ({ neml: "Not on the Bhutan NEML 2025 [BT-NEML]." + (alt ? " " + alt : ""), strengths: "Not available through the Bhutan formulary.", stg: "Not in Bhutan STG 2024 [BT-STG]." });
const LD = "Animal LD50: Not established in primary source. [NEP]";
const ADULT = { min_age_months: 216, max_age_months: null, min_weight_kg: null, max_weight_kg: null };
const pop = (a, b, w1, w2) => ({ min_age_months: a, max_age_months: b, min_weight_kg: w1, max_weight_kg: w2 });

FDB_M("trastuzumab", {
  inn: "Trastuzumab", atc: "L01FD01", cls: "Anti-HER2 monoclonal antibody",
  risk: "High-alert medication (antineoplastic agent) [ISMP]",
  linked: ["tamoxifen", "letrozole", "anastrozole"],
  forms: ["Powder for IV infusion 150 mg vial; reconstitute with 7.4 mL water → 21 mg/mL (Herceptin and biosimilars) [FDA]."],
  moa: "Binds the HER2 receptor and blocks HER2-driven tumour growth; antibody-dependent cell killing [FDA].",
  pk: ["Long washout (about 7 months) — anthracyclines given after stopping raise cardiac risk [FDA].", "IV Herceptin is not interchangeable with subcutaneous trastuzumab, trastuzumab emtansine or deruxtecan [FDA]."],
  ind: { adult: ["HER2-overexpressing breast cancer — adjuvant and metastatic [FDA].", "HER2-overexpressing metastatic gastric or gastro-oesophageal junction adenocarcinoma [FDA]."], paed: ["Not established [FDA]."] },
  adult: [["Adjuvant breast (weekly start)", "4 mg/kg over 90 min, then 2 mg/kg weekly for 12 weeks (with paclitaxel or docetaxel) or 18 weeks (with docetaxel–carboplatin); then 6 mg/kg every 3 weeks to complete 52 weeks [FDA]."], ["Adjuvant breast (3-weekly)", "8 mg/kg over 90 min, then 6 mg/kg every 3 weeks for 52 weeks [FDA]."], ["Metastatic breast", "4 mg/kg, then 2 mg/kg weekly until progression [FDA]."], ["Metastatic gastric", "8 mg/kg, then 6 mg/kg every 3 weeks until progression [FDA]."], ["Missed dose", "≤ 1 week late: give the usual maintenance dose now; > 1 week: re-load (4 or 8 mg/kg) [FDA]."]],
  paed: { tiers: ["Not established [FDA]."], transition: "Adults.", calcNote: "mg/kg." },
  adj: { pregnancy: "Oligohydramnios and fetal harm — verify pregnancy status; contraception during and for 7 months after [FDA].", other: "LVEF: withhold ≥ 4 weeks for ≥ 16% absolute fall, or fall below normal with ≥ 10% absolute fall; resume if recovered within 4–8 weeks; stop for persistent (> 8 weeks) fall or > 3 holds [FDA]." },
  tox: { human: "No overdose experience beyond trial doses [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "Supportive [FDA]." },
  contra: ["None in the label [FDA]."],
  ae: { common: ["Fever, nausea, vomiting, infusion reactions, diarrhoea, infections, cough, headache, fatigue, rash, neutropenia (with chemo) [FDA]."], serious: ["Cardiomyopathy and heart failure — highest with anthracyclines [FDA]", "Fatal infusion reactions and pulmonary toxicity (ILD, ARDS) [FDA]", "Embryo-fetal toxicity; worse chemotherapy neutropenia [FDA]"] },
  monitor: ["LVEF at baseline, every 3 months during and at completion, every 4 weeks while withheld, and every 6 months for at least 2 years after adjuvant therapy [FDA].", "Pregnancy status before starting; observe during infusion [FDA]."],
  local: notBT("Specialist oncology supply only [BT-NEML]."),
  calc: [
    { drug: "trastuzumab", indication_id: "load4", label: "Weekly schedule — load 4 mg/kg, then 2 mg/kg weekly", route: "IV", population: ADULT,
      basis: "mg_per_kg", dose: { value: 4, unit: "mg", per: "dose" }, interval_h: null, divided_doses: 1, caps: {}, weight_basis: "actual",
      formulations: [{ form: "vial", strength: 21, unit: "mg/mL" }], rounding: "To nearest mg", flags: ["Load over 90 min", "Then 2 mg/kg weekly over 30 min"], sources: ["FDA"] },
    { drug: "trastuzumab", indication_id: "load8", label: "3-weekly schedule — load 8 mg/kg, then 6 mg/kg every 3 weeks", route: "IV", population: ADULT,
      basis: "mg_per_kg", dose: { value: 8, unit: "mg", per: "dose" }, interval_h: null, divided_doses: 1, caps: {}, weight_basis: "actual",
      formulations: [{ form: "vial", strength: 21, unit: "mg/mL" }], rounding: "To nearest mg", flags: ["Load over 90 min", "Then 6 mg/kg every 3 weeks over 30–90 min"], sources: ["FDA"] },
    { drug: "trastuzumab", indication_id: "m6", label: "Maintenance — 6 mg/kg every 3 weeks", route: "IV", population: ADULT,
      basis: "mg_per_kg", dose: { value: 6, unit: "mg", per: "dose" }, interval_h: 504, caps: {}, weight_basis: "actual",
      formulations: [{ form: "vial", strength: 21, unit: "mg/mL" }], rounding: "To nearest mg", flags: ["Adjuvant: to complete 52 weeks"], sources: ["FDA"] }
  ],
  sources: [["FDA", "HERCEPTIN (trastuzumab) for injection — Genentech (BLA103792), label effective 2026-11-13", CU_DM("492dbdb2-077e-4064-bff3-372d6af0a7a2")], ISMP_SRC, NEML_SRC],
  dose: { tagline: "HER2 antibody — load 4 or 8 mg/kg, then 2 mg/kg weekly or 6 mg/kg 3-weekly; check LVEF.",
    boxedTitle: "Cardiomyopathy, infusion reactions, embryo-fetal and pulmonary toxicity",
    boxed: "Cardiomyopathy: Herceptin administration can result in sub-clinical and clinical cardiac failure. The incidence and severity was highest in patients receiving Herceptin with anthracycline-containing chemotherapy regimens. Evaluate left ventricular function in all patients prior to and during treatment with Herceptin. Discontinue Herceptin treatment in patients receiving adjuvant therapy and withhold Herceptin in patients with metastatic disease for clinically significant decrease in left ventricular function. Infusion Reactions; Pulmonary Toxicity: Herceptin administration can result in serious and fatal infusion reactions and pulmonary toxicity. Symptoms usually occur during or within 24 hours of Herceptin administration. Interrupt Herceptin infusion for dyspnea or clinically significant hypotension. Monitor patients until symptoms completely resolve. Discontinue Herceptin for anaphylaxis, angioedema, interstitial pneumonitis, or acute respiratory distress syndrome. Embryo-Fetal Toxicity: Exposure to Herceptin during pregnancy can result in oligohydramnios and oligohydramnios sequence manifesting as pulmonary hypoplasia, skeletal abnormalities, and neonatal death. Advise patients of these risks and the need for effective contraception. [FDA].",
    adult: [{ ind: "Weekly", text: "4 mg/kg load → 2 mg/kg weekly.", calc: ["load4"] }, { ind: "3-weekly", text: "8 mg/kg load → 6 mg/kg every 3 weeks.", calc: ["load8", "m6"] }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("tocilizumab", {
  inn: "Tocilizumab", atc: "L04AC07", cls: "Interleukin-6 receptor antagonist (monoclonal antibody)",
  linked: ["methotrexate", "methylprednisolone", "prednisolone"],
  forms: ["IV concentrate 20 mg/mL: 80 mg/4 mL, 200 mg/10 mL, 400 mg/20 mL [FDA].", "SC prefilled syringe/autoinjector 162 mg/0.9 mL [FDA]."],
  moa: "Blocks soluble and membrane IL-6 receptors [FDA].",
  pk: ["IL-6 blockade restores CYP450 activity — levels of CYP3A4 substrates (e.g. simvastatin, ciclosporin, warfarin) may fall [FDA]."],
  ind: { adult: ["Rheumatoid arthritis; giant cell arteritis; systemic-sclerosis ILD [FDA].", "CAR-T cytokine release syndrome (≥ 2 years) [FDA].", "Hospitalised COVID-19 on steroids with oxygen/ventilation/ECMO [FDA]."], paed: ["Polyarticular and systemic JIA (≥ 2 years); CRS (≥ 2 years) [FDA]."] },
  adult: [["RA (IV)", "4 mg/kg every 4 weeks, increase to 8 mg/kg by response; max 800 mg per infusion [FDA]."], ["RA (SC)", "< 100 kg: 162 mg every other week, up to weekly; ≥ 100 kg: 162 mg weekly [FDA]."], ["Giant cell arteritis", "6 mg/kg IV every 4 weeks (max 600 mg), or 162 mg SC weekly, with tapering steroids [FDA]."], ["CRS", "< 30 kg 12 mg/kg; ≥ 30 kg 8 mg/kg IV over 60 min; up to 3 more doses ≥ 8 h apart if no improvement; max 800 mg/dose [FDA]."], ["COVID-19", "< 30 kg 12 mg/kg; ≥ 30 kg 8 mg/kg IV over 60 min (max 800 mg); a second dose ≥ 8 h later if worsening [FDA]."]],
  paed: { tiers: ["pJIA IV every 4 weeks: < 30 kg 10 mg/kg; ≥ 30 kg 8 mg/kg [FDA].", "sJIA IV every 2 weeks: < 30 kg 12 mg/kg; ≥ 30 kg 8 mg/kg [FDA].", "CRS: < 30 kg 12 mg/kg; ≥ 30 kg 8 mg/kg [FDA]."], transition: "Weight ≥ 30 kg uses 8 mg/kg.", calcNote: "mg/kg by weight band." },
  adj: { hepatic: "Do not start if ALT/AST > 1.5 × ULN (RA, GCA, SSc-ILD, JIA) or > 10 × ULN (COVID) [FDA].", pregnancy: "Limited data; pregnancy registry [FDA].", other: "Do not start if ANC < 2,000 or platelets < 100,000 (COVID: < 1,000 and < 50,000) [FDA]. Screen latent TB (not for COVID) [FDA]. Avoid live vaccines [FDA]." },
  tox: { human: "Neutropenia in overdose studies [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "Supportive; monitor neutrophils [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Known hypersensitivity [FDA]."],
  ae: { common: ["Upper respiratory infections, nasopharyngitis, headache, hypertension, raised ALT, injection-site reactions [FDA]."], serious: ["Serious infections including TB, fungal and opportunistic (boxed) [FDA]", "GI perforation (diverticulitis); drug-induced liver injury; neutropenia, thrombocytopenia; lipid rise; anaphylaxis; demyelination [FDA]"] },
  monitor: ["ANC, platelets, ALT/AST at 4–8 weeks then every 3 months; lipids at 4–8 weeks; TB [FDA]."],
  local: notBT("Specialist supply only [BT-NEML]."),
  calc: [
    { drug: "tocilizumab", indication_id: "ra", label: "RA (IV) — 4 mg/kg every 4 weeks (→ 8 mg/kg)", route: "IV", population: ADULT,
      basis: "mg_per_kg", dose: { value: 4, value_max: 8, unit: "mg", per: "dose" }, interval_h: 672, caps: { max_single: 800, unit: "mg" }, weight_basis: "actual",
      formulations: [{ form: "vial", strength: 20, unit: "mg/mL" }], rounding: "To nearest mg", flags: ["Dilute to 100 mL NaCl, over 60 min", "Max 800 mg per infusion"], sources: ["FDA"] },
    { drug: "tocilizumab", indication_id: "crs_lo", label: "CRS / COVID-19, under 30 kg — 12 mg/kg", route: "IV", population: pop(24, null, null, 29.999),
      basis: "mg_per_kg", dose: { value: 12, unit: "mg", per: "dose" }, interval_h: null, divided_doses: 1, caps: {}, weight_basis: "actual",
      formulations: [{ form: "vial", strength: 20, unit: "mg/mL" }], rounding: "To nearest mg", flags: ["Repeat ≥ 8 h only if no improvement (max 4 doses)"], sources: ["FDA"] },
    { drug: "tocilizumab", indication_id: "crs_hi", label: "CRS / COVID-19, 30 kg and over — 8 mg/kg", route: "IV", population: pop(24, null, 30, null),
      basis: "mg_per_kg", dose: { value: 8, unit: "mg", per: "dose" }, interval_h: null, divided_doses: 1, caps: { max_single: 800, unit: "mg" }, weight_basis: "actual",
      formulations: [{ form: "vial", strength: 20, unit: "mg/mL" }], rounding: "To nearest mg", flags: ["Repeat ≥ 8 h only if no improvement (max 4 doses)", "Max 800 mg per infusion"], sources: ["FDA"] },
    { drug: "tocilizumab", indication_id: "sjia_lo", label: "sJIA under 30 kg — 12 mg/kg every 2 weeks", route: "IV", population: pop(24, 215.99, null, 29.999),
      basis: "mg_per_kg", dose: { value: 12, unit: "mg", per: "dose" }, interval_h: 336, caps: {}, weight_basis: "actual",
      formulations: [{ form: "vial", strength: 20, unit: "mg/mL" }], rounding: "To nearest mg", flags: ["pJIA under 30 kg: 10 mg/kg every 4 weeks"], sources: ["FDA"] },
    { drug: "tocilizumab", indication_id: "jia_hi", label: "JIA 30 kg and over — 8 mg/kg (sJIA 2-weekly, pJIA 4-weekly)", route: "IV", population: pop(24, 215.99, 30, null),
      basis: "mg_per_kg", dose: { value: 8, unit: "mg", per: "dose" }, interval_h: 336, caps: {}, weight_basis: "actual",
      formulations: [{ form: "vial", strength: 20, unit: "mg/mL" }], rounding: "To nearest mg", flags: ["pJIA: every 4 weeks"], sources: ["FDA"] }
  ],
  sources: [["FDA", "ACTEMRA (tocilizumab) — Genentech (BLA125276), label effective 2025-12-16", CU_DM("2e5365ff-cb2a-4b16-b2c7-e35c6bf2de13")], NEML_SRC],
  dose: { tagline: "IL-6 blocker — RA 4→8 mg/kg IV monthly; CRS/COVID 8 mg/kg (12 mg/kg if < 30 kg), max 800 mg.",
    boxedTitle: "Risk of serious infections",
    boxed: "Patients treated with ACTEMRA are at increased risk for developing serious infections that may lead to hospitalization or death. Most patients who developed these infections were taking concomitant immunosuppressants such as methotrexate or corticosteroids. If a serious infection develops, interrupt ACTEMRA until the infection is controlled. Reported infections include: Active tuberculosis, which may present with pulmonary or extrapulmonary disease. Patients, except those with COVID-19, should be tested for latent tuberculosis before ACTEMRA use and during therapy. Treatment for latent infection should be initiated prior to ACTEMRA use. Invasive fungal infections, including candidiasis, aspergillosis, and pneumocystis. Patients with invasive fungal infections may present with disseminated, rather than localized, disease. Bacterial, viral and other infections due to opportunistic pathogens. The risks and benefits of treatment with ACTEMRA should be carefully considered prior to initiating therapy in patients with chronic or recurrent infection. Patients should be closely monitored for the development of signs and symptoms of infection during and after treatment with ACTEMRA, including the possible development of tuberculosis in patients who tested negative for latent tuberculosis infection prior to initiating therapy. [FDA].",
    adult: [{ ind: "RA (IV)", text: "4 → 8 mg/kg every 4 weeks (max 800 mg).", calc: ["ra"] }, { ind: "CRS / COVID-19", text: "8 mg/kg (≥ 30 kg) or 12 mg/kg (< 30 kg).", calc: ["crs_hi", "crs_lo"] }, { ind: "RA (SC)", text: "162 mg every 1–2 weeks by weight." }],
    child: [{ ind: "sJIA < 30 kg", text: "12 mg/kg every 2 weeks.", calc: ["sjia_lo"] }, { ind: "JIA ≥ 30 kg", text: "8 mg/kg.", calc: ["jia_hi"] }, { ind: "CRS", text: "12 mg/kg (< 30 kg) / 8 mg/kg.", calc: ["crs_lo", "crs_hi"] }] }
});

FDB_M("tofacitinib", {
  inn: "Tofacitinib", atc: "L04AF01", cls: "Janus kinase (JAK) inhibitor",
  linked: ["methotrexate", "tocilizumab"],
  forms: ["Tablets 5, 10 mg [FDA].", "Extended-release tablets 11, 22 mg (not interchangeable with IR) [FDA].", "Oral solution 1 mg/mL [FDA]."],
  moa: "Inhibits JAK enzymes, blocking cytokine signalling [FDA].",
  pk: ["Half-life about 3 h [FDA].", "Strong CYP3A4 inhibitors (or moderate CYP3A4 + strong CYP2C19): halve the dose; strong CYP3A4 inducers: not recommended [FDA]."],
  ind: { adult: ["Rheumatoid arthritis, psoriatic arthritis, ankylosing spondylitis — after inadequate response to TNF blockers [FDA].", "Ulcerative colitis after TNF blockers [FDA]."], paed: ["Polyarticular JIA and PsA, 2 years and over, ≥ 10 kg [FDA]."] },
  adult: [["RA / PsA / AS", "5 mg twice daily or XR 11 mg once daily [FDA]."], ["Ulcerative colitis", "Induction 10 mg twice daily (XR 22 mg once daily) for 8 weeks (max 16); maintenance 5 mg twice daily (XR 11 mg once daily) [FDA]."], ["Kidney CrCl < 50 or moderate liver impairment", "5 mg once daily (RA) [FDA]."]],
  paed: { tiers: ["pcJIA / PsA, 2 years+: 10 to < 20 kg 3.2 mg twice daily; 20 to < 40 kg 4 mg twice daily; ≥ 40 kg 5 mg twice daily [FDA]."], transition: "≥ 40 kg: adult 5 mg twice daily.", calcNote: "Weight bands (oral solution 1 mg/mL)." },
  adj: { renal: "CrCl ≤ 50 (incl. dialysis): halve — 5 mg once daily for RA [FDA].", hepatic: "Child-Pugh B: 5 mg once daily; Child-Pugh C: not recommended [FDA].", pregnancy: "Insufficient data; do not breastfeed [FDA].", other: "Do not start if lymphocytes < 500, ANC < 1,000 or Hb < 9 g/dL [FDA]. Screen TB and viral hepatitis; update vaccines first [FDA]." },
  tox: { human: "No specific antidote [FDA].", animal: LD, manage: "Monitor for adverse reactions; supportive [FDA]." },
  contra: ["None in the label [FDA]."],
  ae: { common: ["Upper respiratory infections, nasopharyngitis, diarrhoea, headache, hypertension, raised CK and lipids, herpes zoster [FDA]."], serious: ["Serious infections, mortality, malignancy (lymphoma, lung), MACE, thrombosis (boxed) [FDA]", "GI perforation; lymphopenia, neutropenia, anaemia; liver enzyme rise; interstitial lung disease; hypoglycaemia with diabetes drugs [FDA]"] },
  monitor: ["Lymphocytes every 3 months; neutrophils and Hb at 4–8 weeks then every 3 months; liver tests; lipids at 4–8 weeks [FDA]."],
  local: notBT("Specialist supply only [BT-NEML]."),
  calc: [
    { drug: "tofacitinib", indication_id: "ra", label: "RA / PsA / AS — 5 mg twice daily", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 5, unit: "mg", per: "dose" }, interval_h: 12, caps: { max_single: 5, max_daily: 10, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "tab", strength: 5, unit: "mg/tab", whole: true }], rounding: "Whole tablets",
      renal: [{ crcl_min: 0, crcl_max: 50, action: "reduce_dose", set_value: 5, interval_h: 24, note: "CrCl 50 or below (incl. haemodialysis — dose after dialysis): 5 mg once daily" }],
      flags: ["Or XR 11 mg once daily", "Moderate liver impairment: 5 mg once daily; severe: not recommended", "Strong CYP3A4 inhibitors: 5 mg once daily"], sources: ["FDA"] },
    { drug: "tofacitinib", indication_id: "uc", label: "Ulcerative colitis induction — 10 mg twice daily × 8 weeks", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 10, unit: "mg", per: "dose" }, interval_h: 12, caps: { max_single: 10, max_daily: 20, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "tab", strength: 10, unit: "mg/tab", whole: true }, { form: "tab", strength: 5, unit: "mg/tab", whole: true }], rounding: "Whole tablets",
      renal: [{ crcl_min: 0, crcl_max: 50, action: "reduce_dose", set_value: 5, interval_h: 12, note: "CrCl 50 or below: induction 5 mg twice daily" }],
      flags: ["Max 16 weeks of induction", "Maintenance 5 mg twice daily"], sources: ["FDA"] },
    { drug: "tofacitinib", indication_id: "child", label: "pcJIA / PsA, 2 years+ — by weight", route: "PO", population: pop(24, 215.99, 10, null),
      basis: "band", bands: [{ min_weight_kg: 10, max_weight_kg: 19.999, text: "3.2 mg (3.2 mL) twice daily", daily: 6.4 }, { min_weight_kg: 20, max_weight_kg: 39.999, text: "4 mg (4 mL) twice daily", daily: 8 }, { min_weight_kg: 40, max_weight_kg: 999, text: "5 mg twice daily", daily: 10 }],
      dose: { value: 0, unit: "mg", per: "dose" }, interval_h: 12, caps: {}, weight_basis: "actual", formulations: [{ form: "soln", strength: 1, unit: "mg/mL" }], renal: [],
      flags: ["Oral solution 1 mg/mL", "Kidney/liver impairment or CYP3A4 inhibitors: label reduces the dose"], sources: ["FDA"] }
  ],
  sources: [["FDA", "XELJANZ / XELJANZ XR (tofacitinib) — Pfizer (NDA203214, NDA208246, NDA213082), label effective 2026-11-10", CU_DM("68e3d6b2-7838-4d2d-a417-09d919b43e13")], NEML_SRC],
  dose: { tagline: "Oral JAK inhibitor — 5 mg twice daily (UC induction 10 mg twice daily); halve in kidney impairment.",
    boxedTitle: "Serious infections, mortality, malignancy, MACE and thrombosis",
    boxed: "Increased risk of serious bacterial, fungal, viral, and opportunistic infections, including tuberculosis (TB), leading to hospitalization or death. Interrupt XELJANZ/XELJANZ XR treatment if serious infection occurs until the infection is controlled. Test for latent TB before and during therapy; treat latent TB prior to use. Monitor all patients for active TB during treatment, even patients with initial negative latent TB test. Higher rate of all-cause mortality, including sudden cardiovascular (CV) death with XELJANZ vs. TNF blockers in rheumatoid arthritis (RA) patients. Malignancies have occurred in patients treated with XELJANZ. Higher rate of lymphomas and lung cancers with XELJANZ vs. TNF blockers in RA patients. Higher rate of major adverse CV events (defined as CV death, myocardial infarction, and stroke) with XELJANZ vs. TNF blockers in RA patients. Thrombosis has occurred in patients treated with XELJANZ. Increased incidence of pulmonary embolism, venous and arterial thrombosis with XELJANZ vs. TNF blockers in RA patients. [FDA].",
    adult: [{ ind: "RA / PsA / AS", text: "5 mg twice daily (XR 11 mg daily).", calc: ["ra"] }, { ind: "UC", text: "10 mg twice daily × 8 wk, then 5 mg twice daily.", calc: ["uc"] }],
    child: [{ ind: "pcJIA / PsA ≥ 2 y", text: "3.2 / 4 / 5 mg twice daily by weight.", calc: ["child"] }] }
});

FDB_M("posaconazole", {
  inn: "Posaconazole", atc: "J02AC04", cls: "Triazole antifungal",
  linked: ["voriconazole", "fluconazole", "itraconazole"],
  forms: ["Delayed-release tablets 100 mg [FDA].", "Oral suspension 40 mg/mL (not interchangeable with tablets) [FDA].", "Injection 300 mg/16.7 mL (18 mg/mL) [FDA].", "PowderMix for delayed-release oral suspension 300 mg (children) [FDA]."],
  moa: "Inhibits fungal lanosterol 14α-demethylase, blocking ergosterol synthesis [FDA].",
  pk: ["Strong CYP3A4 inhibitor — raises ciclosporin, tacrolimus, sirolimus, statins, vinca alkaloids, midazolam [FDA].", "Suspension must be taken with a full meal; tablets with or without food [FDA]."],
  ind: { adult: ["Invasive aspergillosis (treatment) [FDA].", "Prophylaxis of invasive Aspergillus and Candida infections in severely immunocompromised patients [FDA].", "Oropharyngeal candidiasis, including fluconazole/itraconazole-refractory (suspension) [FDA]."], paed: ["Injection from 2 years and ≥ 10 kg; tablets from 2 years and > 40 kg; suspension from 13 years (prophylaxis); PowderMix 2 years+ [FDA]."] },
  adult: [["Aspergillosis or prophylaxis (IV or DR tablets)", "300 mg twice daily on day 1, then 300 mg once daily (IV over 90 min via central line) [FDA]."], ["Prophylaxis (suspension)", "200 mg (5 mL) three times daily with food [FDA]."], ["Oropharyngeal candidiasis", "100 mg twice on day 1, then 100 mg daily for 13 days (suspension) [FDA]."], ["Refractory OPC", "400 mg (10 mL) twice daily (suspension) [FDA]."]],
  paed: { tiers: ["Injection, ≥ 2 years and ≥ 10 kg: 6 mg/kg (max 300 mg) twice on day 1, then 6 mg/kg (max 300 mg) once daily [FDA].", "DR tablets: only if > 40 kg — adult dose [FDA].", "Suspension prophylaxis from 13 years: 200 mg three times daily [FDA]."], transition: "> 40 kg: adult tablet dose.", calcNote: "mg/kg IV with a 300 mg cap." },
  adj: { renal: "IV: avoid if eGFR < 50 (vehicle accumulates) unless benefit justifies; oral forms unchanged [FDA].", hepatic: "Monitor liver tests; stop if liver injury [FDA].", pregnancy: "May cause fetal harm (animal data) [FDA].", other: "Correct potassium, magnesium and calcium before starting; QTc prolongation and torsades [FDA]." },
  tox: { human: "No overdose experience with IV or tablets; suspension up to 1,600 mg/day without new toxicity [FDA].", animal: LD, manage: "Supportive; not removed by haemodialysis [FDA]." },
  contra: ["Hypersensitivity to posaconazole or other azoles [FDA].", "With sirolimus; CYP3A4 substrates that prolong QT (pimozide, quinidine); CYP3A4-metabolised statins; ergot alkaloids; venetoclax at start/ramp-up in CLL/SLL [FDA]."],
  ae: { common: ["Diarrhoea, nausea, vomiting, fever, headache, abdominal pain, hypokalaemia, rash [FDA]."], serious: ["QTc prolongation and torsades de pointes [FDA]", "Hepatotoxicity; calcineurin-inhibitor toxicity; pseudoaldosteronism (hypertension, hypokalaemia) [FDA]"] },
  monitor: ["Liver tests, electrolytes and ECG; tacrolimus/ciclosporin levels; breakthrough infection in severe kidney impairment or diarrhoea [FDA]."],
  local: notBT("Fluconazole is the NEML azole [BT-NEML]."),
  calc: [
    { drug: "posaconazole", indication_id: "adult", label: "Aspergillosis / prophylaxis — 300 mg once daily (after day-1 load)", route: "PO/IV", population: pop(216, null, null, null),
      basis: "fixed", dose: { value: 300, unit: "mg", per: "dose" }, interval_h: 24, caps: { max_single: 300, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "tab", strength: 100, unit: "mg/tab", whole: true }, { form: "inj", strength: 18, unit: "mg/mL" }], rounding: "Whole tablets",
      renal_note: "IV form: avoid if eGFR under 50 unless benefit justifies; tablets need no change [FDA]",
      flags: ["Day 1: 300 mg twice daily", "Aspergillosis: 6–12 weeks", "IV over 90 min via central line with in-line filter"], sources: ["FDA"] },
    { drug: "posaconazole", indication_id: "child", label: "Child 2 years+ (≥ 10 kg) IV — 6 mg/kg once daily (after day-1 load)", route: "IV", population: pop(24, 215.99, 10, null),
      basis: "mg_per_kg", dose: { value: 6, unit: "mg", per: "dose" }, interval_h: 24, caps: { max_single: 300, unit: "mg" }, weight_basis: "actual",
      formulations: [{ form: "inj", strength: 18, unit: "mg/mL" }], rounding: "To 0.1 mL",
      renal_note: "Avoid IV if eGFR under 50 unless benefit justifies [FDA]",
      flags: ["Day 1: same dose twice", "Max 300 mg per dose"], sources: ["FDA"] }
  ],
  sources: [["Harriet Lane", "The Harriet Lane Handbook, 23rd ed. (Johns Hopkins Hospital; Elsevier 2023) — Chapter 30 Formulary and Chapter 31 Drugs in Kidney Failure; children's doses checked Dec 2026", ""], ["FDA", "NOXAFIL (posaconazole) injection, DR tablets, suspension, PowderMix — Merck (NDA022003, NDA205053, NDA205596, NDA214770), label effective 2026-02-13", CU_DM("b073b082-7b57-4423-8c06-4fd4263d6f84")], NEML_SRC],
  dose: { tagline: "Mould-active azole — 300 mg twice on day 1, then 300 mg daily (tablets or IV); suspension doses differ.",
    adult: [{ ind: "Aspergillosis / prophylaxis", text: "300 mg twice day 1, then 300 mg daily.", calc: ["adult"] }, { ind: "Prophylaxis (suspension)", text: "200 mg three times daily with food." }, { ind: "OPC (suspension)", text: "100 mg twice day 1, then 100 mg daily × 13 days." }],
    child: [{ ind: "IV ≥ 2 y, ≥ 10 kg", text: "6 mg/kg (max 300 mg) twice day 1, then once daily.", calc: ["child"] }, { ind: "> 40 kg", text: "Adult tablet dose." }] }
});


FDB_M("sufentanil", {
  inn: "Sufentanil", atc: "N01AH03", cls: "Opioid agonist (anaesthetic; about 5–10 × fentanyl)",
  risk: "High-alert medication (opioids, IV) [ISMP]",
  linked: ["fentanyl", "morphine", "naloxone", "bupivacaine"],
  forms: ["Injection 50 mcg/mL (1 mL ampoule/vial), IV or epidural [FDA]."],
  moa: "Mu-opioid agonist; in balanced anaesthesia up to 10 times as potent as fentanyl [FDA].",
  pk: ["Elimination half-life about 164 min in adults; neonates clear it more slowly [FDA].", "CYP3A4 inhibitors raise levels — risk of fatal respiratory depression (boxed) [FDA]."],
  ind: { adult: ["Analgesic adjunct in balanced general anaesthesia (intubated, ventilated) [FDA].", "Primary anaesthetic with 100% oxygen for major surgery [FDA].", "Epidural analgesia in labour with bupivacaine [FDA]."], paed: ["IV anaesthesia, including children under 12 having cardiac surgery [FDA]."] },
  adult: [["Adjunct, anaesthesia 1–2 h", "Total 1–2 mcg/kg (about 75% before intubation); increments 10–25 mcg as needed; total ≤ 1 mcg/kg per hour of surgery [FDA]."], ["Adjunct, anaesthesia 2–8 h", "Total 2–8 mcg/kg; increments 10–50 mcg [FDA]."], ["Primary anaesthetic", "8–30 mcg/kg with 100% oxygen and a muscle relaxant; increments 0.5–10 mcg/kg; total ≤ 30 mcg/kg [FDA]."], ["Epidural, labour", "10–15 mcg with 10 mL bupivacaine 0.125% (± adrenaline); may repeat twice (3 doses total) at intervals of at least 1 h until delivery [FDA]."]],
  paed: { tiers: ["Under 12 years, cardiac surgery: 10–25 mcg/kg with 100% oxygen; maintenance increments up to 25–50 mcg [FDA].", "Neonates: lower clearance, longer half-life [FDA]."], transition: "Adult dosing from 12 years.", calcNote: "mcg/kg — anaesthetist use only." },
  adj: { pregnancy: "Prolonged use: neonatal opioid withdrawal; watch breastfed infants for sedation [FDA].", other: "Only by staff trained in IV anaesthesia, with naloxone, intubation equipment and oxygen at hand [FDA]. Reduce doses in elderly, debilitated, obese (use lean weight) [UNVERIFIED-KNOWLEDGE]." },
  tox: { human: "Respiratory depression, somnolence to coma, flaccidity or chest-wall rigidity, miosis, bradycardia, hypotension, pulmonary oedema [FDA].", animal: "LD50 IV: rat 9.3–12.5 mg/kg; mouse 16.8–18.7 mg/kg; dog 10.1–19.5 mg/kg [PubChem].", manage: "Airway and ventilation; naloxone or nalmefene; neuromuscular blocker for rigidity [FDA]." },
  contra: ["Hypersensitivity to sufentanil [FDA]."],
  ae: { common: ["Bradycardia, hypotension, chest-wall rigidity, nausea, vomiting, pruritus (epidural) [FDA]."], serious: ["Life-threatening respiratory depression (can outlast analgesia) [FDA]", "Profound sedation with benzodiazepines/CNS depressants; severe hypotension; serotonin syndrome; adrenal insufficiency [FDA]"] },
  monitor: ["Continuous SpO2, ventilation, ECG and BP; observe in recovery for late respiratory depression [FDA]."],
  local: notBT("Fentanyl and morphine injections are the NEML opioids [BT-NEML]."),
  calc: [
    { drug: "sufentanil", indication_id: "adj", label: "Adjunct to anaesthesia (1–2 h) — total 1–2 mcg/kg", route: "IV", population: pop(144, null, null, null),
      basis: "mg_per_kg", dose: { value: 1, value_max: 2, unit: "mcg", per: "dose" }, interval_h: null, divided_doses: 1, caps: {}, weight_basis: "actual",
      formulations: [{ form: "inj", strength: 50, unit: "mcg/mL" }], rounding: "To 0.05 mL (tuberculin syringe)", flags: ["About 75% before intubation", "Increments 10–25 mcg", "Total ≤ 1 mcg/kg per hour of surgery", "Naloxone and airway kit ready"], sources: ["FDA"] },
    { drug: "sufentanil", indication_id: "child", label: "Child < 12 years, cardiac surgery — 10–25 mcg/kg", route: "IV", population: pop(0, 143.99, null, null),
      basis: "mg_per_kg", dose: { value: 10, value_max: 25, unit: "mcg", per: "dose" }, interval_h: null, divided_doses: 1, caps: {}, weight_basis: "actual",
      formulations: [{ form: "inj", strength: 50, unit: "mcg/mL" }], rounding: "To 0.01 mL", flags: ["With 100% oxygen; ventilated", "Maintenance increments up to 25–50 mcg"], sources: ["FDA"] }
  ],
  sources: [["FDA", "Sufentanil citrate injection — Hospira (ANDA074534), label effective 2026-06-01", CU_DM("20293943-46ff-4345-1aa4-929b4e017a25")], ["PubChem", "Sufentanil — Non-Human Toxicity Values, PubChem (NLM)", "https://pubchem.ncbi.nlm.nih.gov/compound/Sufentanil"], ISMP_SRC, NEML_SRC],
  dose: { tagline: "Very potent anaesthetic opioid (mcg/kg) — theatre and labour epidural only; naloxone at hand.",
    boxedTitle: "Addiction, respiratory depression, CNS depressants and CYP3A4 interactions",
    boxed: "Addiction, Abuse, and Misuse: Because the use of Sufentanil Citrate Injection exposes patients and other users to the risks of opioid addiction, abuse, and misuse, which can lead to overdose and death, assess each patient's risk prior to prescribing and reassess all patients regularly for the development of these behaviors and conditions. Life-Threatening Respiratory Depression: Serious, life-threatening, or fatal respiratory depression may occur with use of Sufentanil Citrate Injection, especially during initiation or following a dosage increase. To reduce the risk of respiratory depression, proper dosing and titration of Sufentanil Citrate Injection are essential. Risks from Concomitant Use with Benzodiazepines or Other CNS Depressants: Concomitant use of opioids with benzodiazepines or other central nervous system (CNS) depressants, including alcohol, may result in profound sedation, respiratory depression, coma, and death. Reserve concomitant prescribing of Sufentanil Citrate Injection and benzodiazepines or other CNS depressants for use in patients for whom alternative treatment options are inadequate. Cytochrome P450 3A4 Interaction: The concomitant use of Sufentanil Citrate Injection with all cytochrome P450 3A4 inhibitors may result in an increase in sufentanil plasma concentrations, which could increase or prolong adverse reactions and may cause potentially fatal respiratory depression. In addition, discontinuation of a concomitantly used cytochrome P450 3A4 inducer may result in an increase in sufentanil plasma concentration. Monitor patients receiving Sufentanil Citrate Injection and any CYP3A4 inhibitor or inducer. [FDA].",
    adult: [{ ind: "Adjunct (1–2 h)", text: "Total 1–2 mcg/kg.", calc: ["adj"] }, { ind: "Adjunct (2–8 h)", text: "Total 2–8 mcg/kg." }, { ind: "Primary anaesthetic", text: "8–30 mcg/kg with 100% O2." }, { ind: "Labour epidural", text: "10–15 mcg with bupivacaine 0.125% 10 mL." }],
    child: [{ ind: "< 12 y cardiac surgery", text: "10–25 mcg/kg.", calc: ["child"] }] }
});


})();
/* Brands (PharmEasy India, MedEx Bangladesh), 2026-12-09 */
(function(){ const B = {"trastuzumab":{"IN":[["Trasmab","Aureate Healthcare Pvt Ltd","Trasmab 440Mg Dry Vial Of 1 Powder For Injection"],["Vivitra","Zydus Lifesciences Limited","Vivitra 150 Mg Injection "]],"BD":[["Trazuma","Healthcare Pharmaceuticals Ltd","440 mg/20 ml"],["Tresoda","Incepta Pharmaceuticals Ltd","150 mg/7.4 ml"],["Travaris","Aristopharma Ltd","440 mg/20 ml"]],"src":["https://pharmeasy.in/online-medicine-order/trasmab-440mg-dry-vial-of-1-powder-for-injection-4819804","https://pharmeasy.in/online-medicine-order/vivitra-150-mg-injection-1-ml-205127","https://medex.com.bd/brands/37124/trazuma-440-mg-iv-infusion","https://medex.com.bd/brands/40215/tresoda-150-mg-iv-infusion","https://medex.com.bd/brands/39772/travaris-440-mg-iv-infusion"]},"tocilizumab":{"IN":[["Actemra","Cipla Limited","Actemra 80Mg Vial Of 4Ml Solution For Infusion"]],"BD":[["Actemra","Roche Bangladesh Ltd","80 mg/4 ml"],["Tolosa","Incepta Pharmaceuticals Ltd","80 mg/4 ml"],["Tocimab","Healthcare Pharmaceuticals Ltd","200 mg/10 ml"]],"src":["https://pharmeasy.in/online-medicine-order/actemra-80mg-inj-84337","https://medex.com.bd/brands/11673/actemra-80-mg-iv-infusion","https://medex.com.bd/brands/31899/tolosa-80-mg-iv-infusion","https://medex.com.bd/brands/34438/tocimab-200-mg-iv-infusion"]},"tofacitinib":{"IN":[["Jaknat","Natco Pharma Ltd","Jaknat 5Mg Strip Of 10 Tablets"],["Tfct Nib","Ipca Laboratories","Tfct Nib 5Mg Strip Of 15 Tablets"],["Tofajak","Cipla Limited","Tofajak 5Mg Bottle Of 60 Tablets"]],"BD":[["Jaktor XR","Beacon Pharmaceuticals PLC","11 mg"],["Tofacon XR","Concord Pharmaceuticals Ltd","11 mg"],["Tofacon","Concord Pharmaceuticals Ltd","5 mg"]],"src":["https://pharmeasy.in/online-medicine-order/jaknat-5mg-strip-of-10-tablets-3056871","https://pharmeasy.in/online-medicine-order/tfct-nib-5mg-strip-of-15-tablets-4296391","https://pharmeasy.in/online-medicine-order/tofajak-5mg-bottle-of-60-tablets-3048141","https://medex.com.bd/brands/27278/jaktor-xr-11-mg-xr-tablet","https://medex.com.bd/brands/40134/tofacon-xr-11-mg-xr-tablet"]},"posaconazole":{"IN":[["Posanat","Natco Pharma Ltd","Posanat Bottle Of 10 Tablets"]],"BD":[["Xpos","Square Pharmaceuticals PLC","100 mg"],["Posanox","Opsonin Pharma Ltd","100 mg"],["Posac","Advanced Chemical Industries PLC","100 mg"]],"src":["https://pharmeasy.in/online-medicine-order/posanat-tablet-10-no-s-4192751","https://medex.com.bd/brands/30508/xpos-100-mg-dr-tablet","https://medex.com.bd/brands/31844/posanox-100-mg-dr-tablet","https://medex.com.bd/brands/34023/posac-100-mg-dr-tablet"]}};
  Object.entries(B).forEach(([id,b]) => { if (window.FDB && window.FDB[id] && !((window.FDB[id].brands||{}).IN||[]).length) window.FDB[id].brands = b; }); })();
