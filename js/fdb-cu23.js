/* Clinical Disease Guide — Drug monograph database, batch CU-23 (9 Dec 2026): trametinib, sotorasib, ponatinib, tioguanine, thiotepa.
   Common drugs, priority list. Sources: FDA labels (DailyMed set IDs).
   Same rules as js/fdb-a2.js. Uses FDB_M from js/fdb-a2.js (must load after it). */
(function () { // CU-23 scope
const NEML_SRC = ["BT-NEML", "National Essential Medicines List 2025 — Ministry of Health, Bhutan", ""];
const ISMP_SRC = ["ISMP", "ISMP list of high-alert medications in acute care settings — ISMP/ECRI", "https://home.ecri.org/blogs/guidance-insights-tools/high-alert-medications-in-acute-care-settings"];
const CU_DM = id => "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=" + id;
const notBT = (alt) => ({ neml: "Not on the Bhutan NEML 2025 [BT-NEML]." + (alt ? " " + alt : ""), strengths: "Not available through the Bhutan formulary.", stg: "Not in Bhutan STG 2024 [BT-STG]." });
const LD = "Animal LD50: Not established in primary source. [NEP]";
const ADULT = { min_age_months: 216, max_age_months: null, min_weight_kg: null, max_weight_kg: null };
const pop = (a, b, w1, w2) => ({ min_age_months: a, max_age_months: b, min_weight_kg: w1, max_weight_kg: w2 });
const ONC = "High-alert medication (antineoplastic agent) [ISMP]";

FDB_M("trametinib", {
  inn: "Trametinib", atc: "L01EE01", cls: "MEK1/MEK2 inhibitor (kinase inhibitor)", risk: ONC,
  linked: ["dabrafenib"],
  forms: ["Tablets 0.5 mg, 2 mg (Mekinist) [FDA].", "Powder for oral solution (weight-based dosing) [FDA]."],
  moa: "Reversibly inhibits MEK1 and MEK2, blocking the BRAF–MEK–ERK growth signal in BRAF-mutant tumours [FDA].",
  pk: ["Elimination half-life 3.9–4.8 days [FDA].", "No PK change with mild–moderate kidney impairment; dose not established in moderate or severe liver impairment [FDA]."],
  ind: { adult: ["BRAF V600E/K melanoma — alone (BRAF-inhibitor-naive) or with dabrafenib, incl. adjuvant [FDA].", "With dabrafenib: BRAF V600E NSCLC, anaplastic thyroid cancer, and other solid tumours [FDA]."], paed: ["With dabrafenib: BRAF V600E low-grade glioma and solid tumours in children (weight-based) [FDA]."] },
  adult: [["All adult indications", "2 mg once daily (alone or with dabrafenib) [FDA]."], ["Before starting", "Confirm the BRAF V600 mutation; check LVEF [FDA]."]],
  paed: { tiers: ["Tablets, ≥ 26 kg: 26–37 kg 1 mg; 38–50 kg 1.5 mg; ≥ 51 kg 2 mg once daily [FDA].", "Under 26 kg: oral solution by weight table (from 8 kg) [FDA]."], transition: "2 mg from 51 kg.", calcNote: "Weight bands." },
  adj: { renal: "No adjustment needed in mild–moderate impairment (eGFR 15–89 in PK analysis) [FDA].", hepatic: "Dose not established for moderate or severe impairment [FDA].", pregnancy: "Can cause fetal harm [UNVERIFIED-KNOWLEDGE]." },
  tox: { human: "Up to 10 mg daily on 2 days then 3 mg daily studied: retinal pigment epithelial detachments in 2 of 7 [FDA].", animal: LD, manage: "Supportive; haemodialysis unlikely to help — highly protein bound [FDA]." },
  contra: ["None [FDA]."],
  ae: { common: ["Rash, diarrhoea, fatigue, peripheral oedema, fever (with dabrafenib) [UNVERIFIED-KNOWLEDGE]."], serious: ["New primary skin and non-skin cancers (with dabrafenib) [FDA]", "Major haemorrhage; colitis and GI perforation; DVT/PE [FDA]", "Cardiomyopathy — LVEF fall [FDA]", "Eye toxicity incl. retinal vein occlusion — eye exam for visual change [FDA]"] },
  monitor: ["LVEF before treatment, after 1 month, then every 2–3 months; skin checks; eye exam for visual disturbance; bleeding [FDA]."],
  local: notBT("Specialist oncology supply only."),
  calc: [
    { drug: "trametinib", indication_id: "adult", label: "Adult — 2 mg once daily", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 2, unit: "mg", per: "dose" }, interval_h: 24, caps: { max_single: 2, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "tablet", strength: 2, unit: "mg", whole: true }], rounding: "1 tablet", flags: ["BRAF V600 confirmed", "Often with dabrafenib"], sources: ["FDA"] },
    { drug: "trametinib", indication_id: "child", label: "Child ≥ 26 kg — tablets by weight band", route: "PO", population: pop(12, 215, 26, null),
      basis: "band", bands: [{ min_weight_kg: 26, max_weight_kg: 38, text: "1 mg once daily", daily: 1 }, { min_weight_kg: 38, max_weight_kg: 51, text: "1.5 mg once daily", daily: 1.5 }, { min_weight_kg: 51, max_weight_kg: null, text: "2 mg once daily", daily: 2 }],
      dose: { value: 1, unit: "mg", per: "dose" }, interval_h: 24, caps: { max_single: 2, unit: "mg" }, weight_basis: "actual",
      formulations: [{ form: "tablet", strength: 0.5, unit: "mg", whole: true }], rounding: "0.5 mg tablets", flags: ["Under 26 kg: oral solution weight table", "With dabrafenib"], sources: ["FDA"] }
  ],
  sources: [["FDA", "MEKINIST (trametinib) tablets and oral solution — Novartis (NDA204114/NDA217513), label effective 2026-05-07", CU_DM("0002ad27-779d-42ab-83b5-bc65453412a1")], ISMP_SRC, NEML_SRC],
  dose: { tagline: "MEK inhibitor for BRAF-mutant cancers — 2 mg once daily in adults, usually with dabrafenib.",
    adult: [{ ind: "BRAF V600 cancers", text: "2 mg once daily.", calc: ["adult"] }],
    child: [{ ind: "LGG / solid tumours", text: "26–37 kg 1 mg; 38–50 kg 1.5 mg; ≥ 51 kg 2 mg.", calc: ["child"] }] }
});

FDB_M("sotorasib", {
  inn: "Sotorasib", atc: "L01XX73", cls: "KRAS G12C inhibitor", risk: ONC,
  linked: ["panitumumab"],
  forms: ["Tablets 120 mg, 240 mg, 320 mg (Lumakras) [FDA]."],
  moa: "Binds covalently and irreversibly to the mutant KRAS G12C protein, locking it in its inactive state [FDA].",
  pk: ["Mean terminal half-life about 5 h [FDA].", "No adjustment in mild–moderate liver impairment [FDA]."],
  ind: { adult: ["KRAS G12C-mutated locally advanced or metastatic NSCLC after ≥ 1 systemic therapy [FDA].", "KRAS G12C-mutated metastatic colorectal cancer, with panitumumab [FDA]."], paed: ["Not established [FDA]."] },
  adult: [["NSCLC; mCRC (with panitumumab)", "960 mg once daily (3 × 320 mg, 4 × 240 mg or 8 × 120 mg), with or without food, same time daily [FDA]."], ["Missed or vomited dose", "Missed by > 6 h or vomited: skip; take the next dose the next day [FDA]."], ["Swallowing difficulty", "Tablets may be dispersed in 120 mL of non-carbonated water (see label) [FDA]."]],
  paed: { tiers: ["Not established [FDA]."], transition: "Adults.", calcNote: "Fixed dose." },
  adj: { hepatic: "No adjustment in Child-Pugh A–B [FDA].", other: "Liver tests every 3 weeks for 3 months, then monthly [FDA]." },
  tox: { human: "Not described in the label [NEP].", animal: LD, manage: "Supportive [UNVERIFIED-KNOWLEDGE]." },
  contra: ["None [FDA]."],
  ae: { common: ["Diarrhoea, musculoskeletal pain, nausea, fatigue, hepatotoxicity, cough (NSCLC) [FDA]."], serious: ["Hepatotoxicity — may need steroids, dose reduction or stopping [FDA]", "Interstitial lung disease/pneumonitis — withhold, stop if confirmed [FDA]"] },
  monitor: ["Liver tests every 3 weeks for first 3 months, then monthly; new breathlessness or cough [FDA]."],
  local: notBT("Specialist oncology supply only."),
  calc: [
    { drug: "sotorasib", indication_id: "adult", label: "KRAS G12C NSCLC / CRC — 960 mg once daily", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 960, unit: "mg", per: "dose" }, interval_h: 24, caps: { max_single: 960, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "tablet", strength: 320, unit: "mg", whole: true }, { form: "tablet", strength: 240, unit: "mg", whole: true }], rounding: "3 × 320 mg or 4 × 240 mg",
      flags: ["Swallow whole", "Missed > 6 h: skip", "LFTs every 3 weeks × 3 months"], sources: ["FDA"] }
  ],
  sources: [["FDA", "LUMAKRAS (sotorasib) tablets — Amgen (NDA214665), label effective 2026-11-03", CU_DM("c80a362c-7ac3-4894-a076-0691e68ef8c1")], ISMP_SRC, NEML_SRC],
  dose: { tagline: "KRAS G12C inhibitor — 960 mg once daily for lung and (with panitumumab) bowel cancer.",
    adult: [{ ind: "KRAS G12C NSCLC / mCRC", text: "960 mg once daily.", calc: ["adult"] }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("ponatinib", {
  inn: "Ponatinib", atc: "L01EA05", cls: "BCR-ABL tyrosine kinase inhibitor (third generation)", risk: ONC,
  linked: ["imatinib", "dasatinib", "nilotinib"],
  forms: ["Film-coated tablets 10 mg, 15 mg, 30 mg, 45 mg (Iclusig) [FDA]."],
  moa: "Inhibits BCR-ABL kinase including the T315I resistance mutation [FDA].",
  pk: ["Terminal half-life about 24 h (12–66 h) [FDA].", "Strong CYP3A inhibitors raise levels — avoid or reduce per label [FDA]."],
  ind: { adult: ["Newly diagnosed Ph+ ALL with chemotherapy; Ph+ ALL when no other TKI is suitable or T315I-positive [FDA].", "Chronic-phase CML (resistant/intolerant to ≥ 2 TKIs); accelerated or blast-phase CML; T315I-positive CML [FDA]."], paed: ["Not established [FDA]."] },
  adult: [["Chronic-phase CML", "45 mg once daily; reduce to 15 mg once daily when BCR::ABL1 ≤ 1% IS [FDA]."], ["Accelerated / blast-phase CML; Ph+ ALL monotherapy", "45 mg once daily [FDA]."], ["Newly diagnosed Ph+ ALL", "30 mg once daily with chemotherapy; reduce to 15 mg at MRD-negative CR after induction [FDA]."], ["Liver impairment (monotherapy)", "Start at 30 mg once daily (Child-Pugh A, B or C) [FDA]."], ["Intolerance", "Stop permanently if 10 mg daily is not tolerated [FDA]."]],
  paed: { tiers: ["Not established [FDA]."], transition: "Adults.", calcNote: "Fixed dose." },
  adj: { renal: "No PK change with CrCl 30–89 mL/min [FDA].", hepatic: "Monotherapy: start 30 mg in any pre-existing liver impairment [FDA].", other: "Avoid strong CYP3A inhibitors; if unavoidable reduce per label table [FDA]." },
  tox: { human: "One patient given about 540 mg by NG tube had QT 520 ms at 2 h and later died [FDA].", animal: LD, manage: "Observe, ECG monitoring, supportive care [UNVERIFIED-KNOWLEDGE]." },
  contra: ["None [FDA]."],
  ae: { common: ["Rash, abdominal pain, headache, dry skin, hypertension, fatigue, constipation [UNVERIFIED-KNOWLEDGE]."], serious: ["Arterial occlusion (MI, stroke, peripheral) incl. in under-50s (boxed) [FDA]", "Venous thromboembolism; heart failure; hepatotoxicity (boxed) [FDA]", "Hypertension; pancreatitis; neuropathy; eye toxicity [FDA]"] },
  monitor: ["Blood pressure; heart failure signs; liver tests; lipase; eye exams at baseline and periodically [FDA]."],
  local: notBT("Specialist haematology supply only."),
  calc: [
    { drug: "ponatinib", indication_id: "cml", label: "CML / Ph+ ALL monotherapy — 45 mg once daily", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 45, unit: "mg", per: "dose" }, interval_h: 24, caps: { max_single: 45, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "tablet", strength: 45, unit: "mg", whole: true }], rounding: "1 tablet",
      flags: ["CP-CML: 15 mg once ≤ 1% BCR::ABL1", "Liver impairment: start 30 mg", "Avoid strong CYP3A inhibitors"], sources: ["FDA"] },
    { drug: "ponatinib", indication_id: "all", label: "New Ph+ ALL with chemo — 30 mg once daily", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 30, unit: "mg", per: "dose" }, interval_h: 24, caps: { max_single: 30, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "tablet", strength: 30, unit: "mg", whole: true }], rounding: "1 tablet",
      flags: ["15 mg at MRD-negative CR", "Up to 20 cycles with chemotherapy"], sources: ["FDA"] }
  ],
  sources: [["FDA", "ICLUSIG (ponatinib) tablets — Takeda (NDA203469), label effective 2026-08-14", CU_DM("16d804b6-4957-43ee-b18c-3b36ec37c5ac")], ISMP_SRC, NEML_SRC],
  dose: { tagline: "Third-generation BCR-ABL inhibitor (active against T315I) — 45 mg daily, lowered to 15 mg on response.",
    boxedTitle: "Arterial occlusive events, venous thromboembolism, heart failure and hepatotoxicity",
    boxed: "Arterial occlusive events (AOEs), including fatalities, have occurred in ICLUSIG-treated patients. AOEs included fatal myocardial infarction, stroke, stenosis of large arterial vessels of the brain, severe peripheral vascular disease, and the need for urgent revascularization procedures. Patients with and without cardiovascular risk factors, including patients age 50 years or younger, experienced these events. Monitor for evidence of AOEs. Interrupt or discontinue ICLUSIG based on severity. Consider benefit-risk to guide a decision to restart ICLUSIG. Venous thromboembolic events (VTEs) have occurred in ICLUSIG-treated patients. Monitor for evidence of VTEs. Interrupt or discontinue ICLUSIG based on severity. Heart failure, including fatalities, occurred in ICLUSIG-treated patients. Monitor for heart failure and manage patients as clinically indicated. Interrupt or discontinue ICLUSIG for new or worsening heart failure. Hepatotoxicity, liver failure and death have occurred in ICLUSIG-treated patients. Monitor liver function tests. Interrupt or discontinue ICLUSIG based on severity. [FDA].",
    adult: [{ ind: "CML / Ph+ ALL monotherapy", text: "45 mg once daily (CP-CML: 15 mg on response).", calc: ["cml"] }, { ind: "New Ph+ ALL + chemo", text: "30 mg once daily.", calc: ["all"] }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("tioguanine", {
  inn: "Tioguanine", atc: "L01BB03", cls: "Purine antimetabolite (thiopurine)", risk: ONC,
  linked: ["mercaptopurine", "cytarabine", "azathioprine", "allopurinol"],
  forms: ["Scored tablets 40 mg (Tabloid thioguanine) [FDA]."],
  moa: "Purine analogue converted to thioguanine nucleotides that are built into DNA and RNA, stopping leukaemic cell growth [UNVERIFIED-KNOWLEDGE].",
  pk: ["Active intracellular metabolites have much longer half-lives than the parent drug [FDA]."],
  ind: { adult: ["Remission induction and consolidation of acute non-lymphocytic (myeloid) leukaemia; not for maintenance or long-term continuous use [FDA]."], paed: ["Same, children and adults [FDA]."] },
  adult: [["AML (single agent)", "About 2 mg/kg once daily; if no response and no fall in counts after 4 weeks, may cautiously increase to 3 mg/kg/day [FDA]."], ["Combination protocols", "Per protocol, by experienced oncologists [FDA]."], ["TPMT or NUDT15 deficiency", "Homozygous: usually ≤ 10% of the standard dose; heterozygous: reduce by tolerance [FDA]."]],
  paed: { tiers: ["About 2 mg/kg once daily, as adults [FDA]."], transition: "Same mg/kg.", calcNote: "mg/kg/day, whole day's dose at once." },
  adj: { other: "Unlike mercaptopurine, no dose cut is needed with allopurinol [FDA]. Not for maintenance — high risk of liver toxicity (vascular endothelial damage, veno-occlusive disease) especially in children [FDA]." },
  tox: { human: "Symptoms may follow 2–3 mg/kg in one dose: immediate nausea, vomiting, hypotension, sweating; delayed myelosuppression and azotaemia [FDA].", animal: "Oral LD50 in rats 823 mg/kg (male) and 740 mg/kg (female) [FDA].", manage: "Supportive; haemodialysis of marginal use [FDA]." },
  contra: ["Disease resistant to tioguanine (complete cross-resistance with mercaptopurine) [FDA]."],
  ae: { common: ["Myelosuppression (most frequent) [FDA]."], serious: ["Liver toxicity — veno-occlusive disease, portal hypertension, especially with long-term use [FDA]", "Severe myelosuppression with TPMT/NUDT15 deficiency [FDA]"] },
  monitor: ["Blood counts often; liver tests; consider TPMT/NUDT15 testing [FDA]."],
  local: notBT("Specialist haematology supply only."),
  calc: [
    { drug: "tioguanine", indication_id: "aml", label: "AML single agent — 2 mg/kg once daily", route: "PO", population: pop(12, null, null, null),
      basis: "mg_per_kg", dose: { value: 2, unit: "mg", per: "day" }, interval_h: 24, divided_doses: 1, caps: {}, weight_basis: "actual",
      formulations: [{ form: "tablet", strength: 40, unit: "mg" }], rounding: "Nearest half 40 mg tablet",
      flags: ["May increase to 3 mg/kg/day after 4 weeks if no response", "TPMT/NUDT15 homozygous: ≤ 10% of dose", "Not for maintenance"], sources: ["FDA"] }
  ],
  sources: [["FDA", "TABLOID (thioguanine) tablets — Waylis (NDA012429), label effective 2025-01-08", CU_DM("44b0c461-47fb-4106-ba11-6ed85530235c")], ISMP_SRC, NEML_SRC],
  dose: { tagline: "Oral thiopurine for AML induction — about 2 mg/kg once daily; never for maintenance (liver damage).",
    cautionTitle: "Not for maintenance — liver toxicity; check TPMT/NUDT15",
    caution: "Thioguanine is not recommended for maintenance therapy or similar long-term continuous treatments due to the high risk of liver toxicity associated with vascular endothelial damage. Patients with homozygous TPMT or NUDT15 deficiency typically require 10% or less of the standard dosage [FDA].",
    adult: [{ ind: "AML", text: "About 2 mg/kg once daily.", calc: ["aml"] }],
    child: [{ ind: "AML", text: "About 2 mg/kg once daily.", calc: ["aml"] }] }
});

FDB_M("thiotepa", {
  inn: "Thiotepa", atc: "L01AC01", cls: "Alkylating agent (ethylenimine)", risk: ONC,
  linked: ["busulfan", "cyclophosphamide"],
  forms: ["Powder for injection 15 mg and 100 mg vials; 200 mg multichamber bag (Tepadina) [FDA]."],
  moa: "Polyfunctional alkylating agent that cross-links DNA [UNVERIFIED-KNOWLEDGE].",
  pk: ["Excreted partly through the skin — skin toxicity; cleanse skin twice daily for 48 h after [FDA]."],
  ind: { adult: ["Adenocarcinoma of breast or ovary [FDA].", "Malignant pleural, pericardial or peritoneal effusions (intracavitary) [FDA].", "Superficial papillary bladder cancer (intravesical) [FDA]."], paed: ["Class 3 beta-thalassaemia: with busulfan and cyclophosphamide before allogeneic HSCT [FDA]."] },
  adult: [["Breast / ovary", "0.3–0.4 mg/kg IV infusion [FDA]."], ["Malignant effusions", "0.6–0.8 mg/kg intracavitary [FDA]."], ["Superficial bladder cancer", "60 mg in 30–60 mL sodium chloride 0.9% into the bladder by catheter [FDA]."]],
  paed: { tiers: ["Beta-thalassaemia HSCT: 5 mg/kg IV over 3 h via central line, twice about 12 h apart on day −6 [FDA]."], transition: "Specialist HSCT protocol.", calcNote: "mg/kg." },
  adj: { renal: "Moderate–severe impairment: monitor more often for toxicity [FDA].", hepatic: "Moderate–severe impairment: monitor more often for toxicity [FDA].", pregnancy: "Can cause fetal harm — effective contraception for women and men [FDA].", other: "Do not start the HSCT regimen without an available stem-cell donor [FDA]. Live vaccines contraindicated [FDA]." },
  tox: { human: "No overdose experience; expected myeloablation and pancytopenia [FDA].", animal: LD, manage: "No antidote; monitor counts; vigorous supportive care [FDA]." },
  contra: ["Severe hypersensitivity to thiotepa [FDA].", "Live or attenuated vaccines [FDA]."],
  ae: { common: ["Myelosuppression, infection, mucositis, skin discolouration and rash [UNVERIFIED-KNOWLEDGE]."], serious: ["Severe myelosuppression or marrow ablation (boxed) [FDA]", "Carcinogenicity (boxed) [FDA]", "Hepatic veno-occlusive disease; CNS toxicity; hypersensitivity; skin toxicity [FDA]"] },
  monitor: ["Blood counts; liver function; skin; neurological status [FDA]."],
  local: notBT("Specialist oncology / HSCT supply only."),
  calc: [
    { drug: "thiotepa", indication_id: "breast", label: "Breast / ovary — 0.3–0.4 mg/kg IV", route: "IV", population: ADULT,
      basis: "mg_per_kg", dose: { value: 0.3, value_max: 0.4, unit: "mg", per: "dose" }, interval_h: null, caps: {}, weight_basis: "actual",
      formulations: [{ form: "vial", strength: 15, unit: "mg" }], rounding: "Per pharmacy", flags: ["Repeat interval per regimen", "Cleanse skin twice daily for 48 h"], sources: ["FDA"] },
    { drug: "thiotepa", indication_id: "effusion", label: "Malignant effusion — 0.6–0.8 mg/kg intracavitary", route: "Intracavitary", population: ADULT,
      basis: "mg_per_kg", dose: { value: 0.6, value_max: 0.8, unit: "mg", per: "dose" }, interval_h: null, caps: {}, weight_basis: "actual",
      formulations: [{ form: "vial", strength: 15, unit: "mg" }], rounding: "Per pharmacy", flags: ["Intracavitary only"], sources: ["FDA"] },
    { drug: "thiotepa", indication_id: "bladder", label: "Bladder — 60 mg intravesical", route: "Intravesical", population: ADULT,
      basis: "fixed", dose: { value: 60, unit: "mg", per: "dose" }, interval_h: null, caps: { max_single: 60, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "vial", strength: 15, unit: "mg" }], rounding: "4 × 15 mg vials", flags: ["In 30–60 mL sodium chloride 0.9% by catheter"], sources: ["FDA"] },
    { drug: "thiotepa", indication_id: "hsct", label: "Thalassaemia HSCT — 5 mg/kg IV × 2 (12 h apart)", route: "IV", population: pop(0, 215, null, null),
      basis: "mg_per_kg", dose: { value: 5, unit: "mg", per: "dose" }, interval_h: null, caps: {}, weight_basis: "actual",
      formulations: [{ form: "vial", strength: 100, unit: "mg" }], rounding: "Per pharmacy",
      flags: ["Two doses ~12 h apart on day −6", "Over 3 h, central line, 0.2 micron filter", "With busulfan and cyclophosphamide"], sources: ["FDA"] }
  ],
  sources: [["FDA", "TEPADINA (thiotepa) for injection — Amneal (NDA208264), label effective 2026-01-30", CU_DM("559e353c-2dc0-16ba-e054-00144ff8d46c")], ISMP_SRC, NEML_SRC],
  dose: { tagline: "Alkylating agent — 0.3–0.4 mg/kg IV for breast/ovary, intracavitary for effusions, 60 mg into the bladder; 5 mg/kg × 2 before thalassaemia transplant.",
    boxedTitle: "Severe myelosuppression and carcinogenicity",
    boxed: "TEPADINA may cause severe marrow suppression, and high doses may cause marrow ablation with resulting infection or bleeding. Monitor hematologic laboratory parameters. Hematopoietic progenitor (stem) cell transplantation (HSCT) is required to prevent potentially fatal complications of the prolonged myelosuppression after high doses of TEPADINA. TEPADINA should be considered potentially carcinogenic in humans. [FDA].",
    adult: [{ ind: "Breast / ovary", text: "0.3–0.4 mg/kg IV.", calc: ["breast"] }, { ind: "Malignant effusion", text: "0.6–0.8 mg/kg intracavitary.", calc: ["effusion"] }, { ind: "Bladder", text: "60 mg intravesical.", calc: ["bladder"] }],
    child: [{ ind: "Thalassaemia HSCT", text: "5 mg/kg IV × 2, 12 h apart (day −6).", calc: ["hsct"] }] }
});

})();
/* Brands (PharmEasy India, MedEx Bangladesh), 2026-12-09 */
(function(){ const B = {"sotorasib":{"IN":[],"BD":[["Sotoxen","Everest Pharmaceuticals Ltd","120 mg"],["Sotoras","Beacon Pharmaceuticals PLC","120 mg"]],"src":["https://medex.com.bd/brands/38131/sotoxen-120-mg-tablet","https://medex.com.bd/brands/38516/sotoras-120-mg-tablet"]},"ponatinib":{"IN":[],"BD":[["Ponatinix","Beacon Pharmaceuticals PLC","15 mg"],["Ponaxen","Everest Pharmaceuticals Ltd","15 mg"],["Ponatigen","General Pharmaceuticals Ltd","15 mg"]],"src":["https://medex.com.bd/brands/27292/ponatinix-15-mg-tablet","https://medex.com.bd/brands/34681/ponaxen-15-mg-tablet","https://medex.com.bd/brands/35858/ponatigen-15-mg-tablet"]},"tioguanine":{"IN":[["6 Tg","Vhb Life Sciences Limited","6 Tg 40Mg Strip Of 10 Tablets"]],"BD":[],"src":["https://pharmeasy.in/online-medicine-order/6-tg-40mg-tab-32605"]},"thiotepa":{"IN":[["Tepastim","Zydus Lifesciences Limited","Tepastim 15Mg Dry Vial Of 1 Powder For Injection"],["Tepakin","Msn Laboratories","Tepakin 15Mg Dry Vial Of 1 Powder For Injection"]],"BD":[],"src":["https://pharmeasy.in/online-medicine-order/tepastim-15mg-dry-vial-of-1-powder-for-injection-4819527","https://pharmeasy.in/online-medicine-order/tepakin-15mg-dry-vial-of-1-powder-for-injection-4819526"]}};
  Object.entries(B).forEach(([id,b]) => { if (window.FDB && window.FDB[id] && !((window.FDB[id].brands||{}).IN||[]).length) window.FDB[id].brands = b; }); })();
