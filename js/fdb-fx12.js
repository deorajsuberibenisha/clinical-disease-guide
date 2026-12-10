/* Clinical Disease Guide — Drug monograph database, batch FX-12 (10 Dec 2026): tebentafusp, pralsetinib, lazertinib, linvoseltamab, mirdametinib.
   Remaining index drugs with current labels. Sources: FDA labels (DailyMed set IDs) unless tagged otherwise.
   Same rules as js/fdb-a2.js. Uses FDB_M from js/fdb-a2.js (must load after it). */
(function () { // FX-12 scope
const NEML_SRC = ["BT-NEML", "National Essential Medicines List 2025 — Ministry of Health, Bhutan", ""];
const ISMP_SRC = ["ISMP", "ISMP list of high-alert medications in acute care settings — ISMP/ECRI", "https://home.ecri.org/blogs/guidance-insights-tools/high-alert-medications-in-acute-care-settings"];
const CU_DM = id => "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=" + id;
const notBT = (alt) => ({ neml: "Not on the Bhutan NEML 2025 [BT-NEML]." + (alt ? " " + alt : ""), strengths: "Not available through the Bhutan formulary.", stg: "Not in Bhutan STG 2024 [BT-STG]." });
const LD = "Animal LD50: Not established in primary source. [NEP]";
const ADULT = { min_age_months: 216, max_age_months: null, min_weight_kg: null, max_weight_kg: null };
const pop = (a, b, w1, w2) => ({ min_age_months: a, max_age_months: b, min_weight_kg: w1, max_weight_kg: w2 });
const ONC = "High-alert medication (antineoplastic agent) [ISMP]";

FDB_M("tebentafusp", {
  inn: "Tebentafusp", atc: "L01XX75", cls: "Bispecific gp100 peptide–HLA-directed CD3 T-cell engager", risk: ONC,
  linked: ["ipilimumab", "nivolumab"],
  forms: ["Injection 100 mcg/0.5 mL vial [FDA]."],
  moa: "Binds gp100 presented on HLA-A*02:01 and CD3 on T cells, redirecting T cells to kill melanoma cells [FDA].",
  pk: ["Terminal half-life about 7.5 h [FDA]."],
  ind: { adult: ["HLA-A*02:01-positive unresectable or metastatic uveal melanoma [FDA]."], paed: ["Not established [FDA]."] },
  adult: [["Uveal melanoma", "20 mcg IV day 1, 30 mcg day 8, 68 mcg day 15, then 68 mcg weekly; infuse over 15–20 min [FDA]."], ["Setting", "First three infusions in a healthcare setting with monitoring ≥ 16 h after each [FDA]."]],
  paed: { tiers: ["Not established [FDA]."], transition: "Adults.", calcNote: "Micrograms — fixed step-up." },
  adj: { pregnancy: "May cause fetal harm; contraception [FDA]." },
  tox: { human: "No data [NEP].", animal: LD, manage: "Supportive [UNVERIFIED-KNOWLEDGE]." },
  contra: ["None [FDA]."],
  ae: { common: ["CRS, rash, pyrexia, itch, fatigue, nausea, chills, abdominal pain, oedema, hypotension, dry skin, headache, vomiting [FDA].", "Labs: low lymphocytes and other cytopenias, raised liver enzymes [UNVERIFIED-KNOWLEDGE]."], serious: ["Cytokine release syndrome (boxed) [FDA]", "Skin reactions [FDA]", "Raised liver enzymes [FDA]"] },
  monitor: ["Vital signs ≥ 16 h after first 3 doses; ALT, AST, bilirubin [FDA]."],
  local: notBT(),
  calc: [
    { drug: "tebentafusp", indication_id: "maint", label: "From day 15 — 68 mcg IV once weekly", route: "IV", population: ADULT,
      basis: "fixed", dose: { value: 68, unit: "mcg", per: "dose" }, interval_h: 168, caps: { max_single: 68, unit: "mcg" }, weight_basis: "NEP",
      formulations: [{ form: "vial", strength: 200, unit: "mcg/mL" }], rounding: "Dilute per label", flags: ["Micrograms — not mg", "Day 1: 20 mcg; day 8: 30 mcg", "Monitor ≥ 16 h after first 3 doses"], sources: ["FDA"] }
  ],
  sources: [["FDA", "KIMMTRAK (tebentafusp-tebn) injection — Immunocore (BLA761228), label effective 2026-08-20", CU_DM("24a49f57-d2fc-4ffe-9eb1-fe0460c6b067")], ISMP_SRC, NEML_SRC],
  dose: { tagline: "T-cell engager for HLA-A*02:01-positive uveal melanoma — 20 → 30 → 68 mcg weekly with CRS monitoring.",
    boxedTitle: "WARNING: CYTOKINE RELEASE SYNDROME",
    boxed: "Cytokine Release Syndrome (CRS), which may be serious or life-threatening, occurred in patients receiving KIMMTRAK. Monitor for at least 16 hours following first three infusions and then as clinically indicated.",
    adult: [{ ind: "Uveal melanoma", text: "20 → 30 → 68 mcg, then 68 mcg weekly.", calc: ["maint"] }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("pralsetinib", {
  inn: "Pralsetinib", atc: "L01EX23", cls: "RET kinase inhibitor", risk: ONC,
  linked: ["selpercatinib"],
  forms: ["Capsules 100 mg [FDA]."],
  moa: "Selective inhibitor of RET fusions and mutations [UNVERIFIED-KNOWLEDGE].",
  pk: ["Half-life 16 h (single dose), 20 h (repeated) [FDA]."],
  ind: { adult: ["Metastatic RET fusion-positive NSCLC [FDA].", "Advanced RET fusion-positive thyroid cancer needing systemic therapy, RAI-refractory (accelerated) [FDA]."], paed: ["RET fusion-positive thyroid cancer from 12 years [FDA]."] },
  adult: [["All indications", "400 mg once daily on an empty stomach (nothing 2 h before and 1 h after) [FDA]."], ["Missed dose", "Take the same day; resume normal schedule next day [FDA]."]],
  paed: { tiers: ["≥ 12 years: 400 mg once daily [FDA]."], transition: "Same.", calcNote: "Fixed 400 mg." },
  adj: { pregnancy: "Fetal harm [UNVERIFIED-KNOWLEDGE].", other: "Strong CYP3A inhibitors/inducers: avoid or adjust dose per label [FDA]." },
  tox: { human: "No data [NEP].", animal: LD, manage: "Supportive [UNVERIFIED-KNOWLEDGE]." },
  contra: ["None [FDA]."],
  ae: { common: ["Musculoskeletal pain, constipation, hypertension, diarrhoea, fatigue, oedema, pyrexia, cough [FDA].", "Labs: low lymphocytes, neutrophils, Hb, phosphate, sodium, calcium, platelets; raised AST/ALT [FDA]."], serious: ["Serious and opportunistic infections (boxed) [FDA]", "ILD/pneumonitis [FDA]", "Hypertension [FDA]", "Hepatotoxicity, haemorrhage, tumour lysis, impaired wound healing [FDA]"] },
  monitor: ["Infection signs; BP; LFTs; respiratory symptoms [FDA]."],
  local: notBT(),
  calc: [
    { drug: "pralsetinib", indication_id: "all", label: "RET-fusion cancer — 400 mg once daily", route: "PO", population: pop(144, null, null, null),
      basis: "fixed", dose: { value: 400, unit: "mg", per: "dose" }, interval_h: 24, caps: { max_single: 400, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "capsule", strength: 100, unit: "mg", whole: true }], rounding: "Whole capsules", flags: ["Empty stomach (2 h before, 1 h after)"], sources: ["FDA"] }
  ],
  sources: [["FDA", "GAVRETO (pralsetinib) capsules — Rigel, label effective 2025-12-30", CU_DM("16edd46e-28b8-f06d-e063-6394a90ae31b")], ISMP_SRC, NEML_SRC],
  dose: { tagline: "RET inhibitor for RET-fusion lung and thyroid cancer (≥ 12 y for thyroid) — 400 mg once daily, empty stomach.",
    boxedTitle: "WARNING: SERIOUS INFECTIONS, INCLUDING OPPORTUNISTIC INFECTIONS",
    boxed: "GAVRETO may increase the risk for serious infections, including bacterial, fungal, viral and opportunistic infections, which can lead to hospitalization or death. Withhold, reduce the dose or permanently discontinue GAVRETO based on severity.",
    adult: [{ ind: "RET-fusion NSCLC / thyroid", text: "400 mg once daily.", calc: ["all"] }],
    child: [{ ind: "Thyroid cancer ≥ 12 y", text: "400 mg once daily.", calc: ["all"] }] }
});

FDB_M("lazertinib", {
  inn: "Lazertinib", atc: "L01EB09", cls: "Third-generation EGFR tyrosine kinase inhibitor", risk: ONC,
  linked: ["amivantamab", "osimertinib"],
  forms: ["Tablets 80 mg and 240 mg [FDA]."],
  moa: "Irreversible EGFR inhibitor selective for sensitising and T790M mutations [UNVERIFIED-KNOWLEDGE].",
  pk: ["Mean terminal half-life 3.7 days [FDA]."],
  ind: { adult: ["First-line EGFR exon 19 deletion or L858R NSCLC, with amivantamab [FDA]."], paed: ["Not established [FDA]."] },
  adult: [["NSCLC (with amivantamab)", "240 mg once daily with or without food; take before amivantamab on the same day [FDA]."], ["Prophylaxis", "Anticoagulant prophylaxis for the first 4 months (VTE); skin-care prophylaxis per label [FDA]."]],
  paed: { tiers: ["Not established [FDA]."], transition: "Adults.", calcNote: "Fixed 240 mg." },
  adj: { pregnancy: "Fetal harm [UNVERIFIED-KNOWLEDGE]." },
  tox: { human: "No data [NEP].", animal: LD, manage: "Supportive [UNVERIFIED-KNOWLEDGE]." },
  contra: ["None [FDA]."],
  ae: { common: ["(With amivantamab) rash, nail toxicity, infusion reaction, musculoskeletal pain, oedema, stomatitis, VTE, paraesthesia, fatigue, diarrhoea, constipation, haemorrhage, dry skin, poor appetite, itch, nausea [FDA]."], serious: ["Venous thromboembolism [FDA]", "ILD/pneumonitis [FDA]", "Dermatologic reactions [FDA]", "Ocular toxicity [FDA]"] },
  monitor: ["VTE signs; skin; respiratory symptoms [FDA]."],
  local: notBT(),
  calc: [
    { drug: "lazertinib", indication_id: "adult", label: "EGFR NSCLC — 240 mg once daily (with amivantamab)", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 240, unit: "mg", per: "dose" }, interval_h: 24, caps: { max_single: 240, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "tablet", strength: 240, unit: "mg", whole: true }], rounding: "One tablet", flags: ["Anticoagulant prophylaxis first 4 months"], sources: ["FDA"] }
  ],
  sources: [["FDA", "LAZCLUZE (lazertinib) tablets — Janssen, label effective 2026-05-05", CU_DM("c417f9ee-2027-4ed5-92ad-3c19266de16c")], ISMP_SRC, NEML_SRC],
  dose: { tagline: "EGFR inhibitor with amivantamab for first-line EGFR-mutant NSCLC — 240 mg once daily.",
    adult: [{ ind: "EGFR NSCLC", text: "240 mg once daily.", calc: ["adult"] }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("linvoseltamab", {
  inn: "Linvoseltamab", atc: "L01FX37", cls: "BCMA × CD3 bispecific antibody", risk: ONC,
  linked: ["teclistamab", "elranatamab", "talquetamab"],
  forms: ["Injection 5 mg/2.5 mL (2 mg/mL) and 200 mg/10 mL (20 mg/mL) vials [FDA]."],
  moa: "Bridges BCMA on myeloma cells and CD3 on T cells [UNVERIFIED-KNOWLEDGE].",
  pk: ["—"],
  ind: { adult: ["Relapsed/refractory multiple myeloma after ≥ 4 lines incl. PI, IMiD and anti-CD38 (accelerated approval) [FDA]."], paed: ["Not established [FDA]."] },
  adult: [["Step-up", "Day 1: 5 mg; day 8: 25 mg; day 15: 200 mg IV; hospitalise 24 h after each step-up dose [FDA]."], ["Treatment", "200 mg weekly weeks 4–13 (10 doses), then every 2 weeks from week 14; every 4 weeks from week 24 if VGPR or better after ≥ 17 doses [FDA]."], ["Premedication", "Before step-up and first treatment doses to reduce CRS and infusion reactions [FDA]."]],
  paed: { tiers: ["Not established [FDA]."], transition: "Adults.", calcNote: "Fixed 200 mg." },
  adj: { pregnancy: "May cause fetal harm [FDA]." },
  tox: { human: "No data [NEP].", animal: LD, manage: "Supportive [UNVERIFIED-KNOWLEDGE]." },
  contra: ["None [FDA]."],
  ae: { common: ["Musculoskeletal pain, CRS, cough, URTI, diarrhoea, fatigue, pneumonia, nausea, headache, dyspnoea [FDA].", "Labs: low lymphocytes, neutrophils, Hb, WBC [FDA]."], serious: ["CRS and neurotoxicity incl. ICANS (boxed, REMS) [FDA]", "Serious or fatal infections [FDA]", "Neutropenia [FDA]", "Hepatotoxicity [FDA]"] },
  monitor: ["CBC, LFTs; CRS/ICANS signs [FDA]."],
  local: notBT(),
  calc: [
    { drug: "linvoseltamab", indication_id: "adult", label: "Myeloma — 200 mg IV (weekly, then every 2 weeks)", route: "IV", population: ADULT,
      basis: "fixed", dose: { value: 200, unit: "mg", per: "dose" }, interval_h: 168, caps: { max_single: 200, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "vial", strength: 20, unit: "mg/mL" }], rounding: "10 mL", flags: ["After 5 mg and 25 mg step-up doses", "Every 2 weeks from week 14", "REMS"], sources: ["FDA"] }
  ],
  sources: [["FDA", "LYNOZYFIC (linvoseltamab-gcpt) injection — Regeneron, label effective 2025-07-02", CU_DM("e9fd0739-1b3f-4b8b-824a-1f0a902384d3")], ISMP_SRC, NEML_SRC],
  dose: { tagline: "BCMA bispecific for heavily treated myeloma — 5 → 25 → 200 mg step-up, then 200 mg weekly then every 2 weeks.",
    boxedTitle: "WARNING: CYTOKINE RELEASE SYNDROME AND NEUROLOGIC TOXICITY, INCLUDING IMMUNE EFFECTOR CELL-ASSOCIATED NEUROTOXICITY SYNDROME",
    boxed: "Cytokine release syndrome (CRS), including serious or life-threatening reactions, can occur in patients receiving LYNOZYFIC. Initiate treatment with LYNOZYFIC step-up dosing to reduce the risk of CRS. Manage CRS, withhold LYNOZYFIC until CRS resolves, and modify the next dose or permanently discontinue based on severity. Neurologic toxicity, including immune effector cell-associated neurotoxicity syndrome (ICANS), including serious or life-threatening reactions, can occur in patients receiving LYNOZYFIC. Monitor patients for signs or symptoms of neurologic toxicity, including ICANS during treatment. Manage neurologic toxicity, including ICANS, withhold LYNOZYFIC until neurologic toxicity, including ICANS resolves, and modify the next dose or permanently discontinue based on severity. Because of the risk of CRS and neurologic toxicity, including ICANS, LYNOZYFIC is available only through a restricted program under a Risk Evaluation and Mitigation Strategy (REMS) called the LYNOZYFIC REMS.",
    adult: [{ ind: "Multiple myeloma", text: "Step-up then 200 mg.", calc: ["adult"] }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("mirdametinib", {
  inn: "Mirdametinib", atc: "L01EE05", cls: "MEK1/2 inhibitor", risk: ONC,
  linked: ["selumetinib", "trametinib"],
  forms: ["Capsules 1 mg and 2 mg [FDA].", "Tablets for oral suspension 1 mg [FDA]."],
  moa: "Inhibits MEK1/2 in the RAS–MAPK pathway driven by NF1 loss [UNVERIFIED-KNOWLEDGE].",
  pk: ["Terminal half-life about 28 h [FDA]."],
  ind: { adult: ["NF1 with symptomatic plexiform neurofibromas not fully resectable [FDA]."], paed: ["Same, from 2 years [FDA]."] },
  adult: [["NF1-PN", "2 mg/m² twice daily for days 1–21 of each 28-day cycle; max 4 mg twice daily; by BSA band: 0.40–0.69 m² 1 mg; 0.70–1.04 2 mg; 1.05–1.49 3 mg; ≥ 1.50 4 mg twice daily [FDA]."], ["Before starting", "Eye exam and echocardiogram [FDA]."]],
  paed: { tiers: ["≥ 2 years: same BSA-band table; BSA < 0.40 m² not established [FDA]."], transition: "Same table.", calcNote: "BSA-band table — no calculator (formula would not match the label bands)." },
  adj: { other: "Capsules whole; suspension tablets can be dispersed in water [FDA]." },
  tox: { human: "No data [NEP].", animal: LD, manage: "Supportive [UNVERIFIED-KNOWLEDGE]." },
  contra: ["None [FDA]."],
  ae: { common: ["Adults: rash, diarrhoea, nausea, musculoskeletal pain, vomiting, fatigue [FDA].", "Children: rash, diarrhoea, musculoskeletal pain, abdominal pain, vomiting, headache, paronychia, LV dysfunction [FDA]."], serious: ["Ocular toxicity [FDA]", "Left ventricular dysfunction [FDA]", "Dermatologic reactions [FDA]"] },
  monitor: ["Eye exams; echo every 3 months in year 1 [FDA]."],
  local: notBT(),
  calc: [],
  sources: [["FDA", "GOMEKLI (mirdametinib) capsules and tablets for oral suspension — SpringWorks, label effective 2026-07-10", CU_DM("4c41bf90-5fa7-4935-a95c-e047ea6bbf8e")], ISMP_SRC, NEML_SRC],
  dose: { tagline: "MEK inhibitor for NF1 plexiform neurofibromas (≥ 2 y) — 2 mg/m² twice daily, 3 weeks on / 1 off, by BSA band.",
    adult: [{ ind: "NF1-PN", text: "1–4 mg twice daily by BSA band, days 1–21." }],
    child: [{ ind: "NF1-PN ≥ 2 y", text: "1–4 mg twice daily by BSA band, days 1–21." }] }
});


})();
/* Brands (PharmEasy India, MedEx Bangladesh), 2026-12-10 */
(function(){ const B = {};
  Object.entries(B).forEach(([id,b]) => { if (window.FDB && window.FDB[id] && !((window.FDB[id].brands||{}).IN||[]).length) window.FDB[id].brands = b; }); })();
