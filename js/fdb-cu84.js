/* Clinical Disease Guide — Drug monograph database, batch CU-84 (12 Dec 2026): see FDB_M records below — current FDA labels (DailyMed set IDs).
   Sources: current FDA labels (DailyMed set IDs) — drugs missing from the WHO/NLM index; shown in the A–Z via fdbExtra.
   Same rules as js/fdb-a2.js. Uses FDB_M from js/fdb-a2.js (must load after it). */
(function () { // CU-84 scope
const NEML_SRC = ["BT-NEML", "National Essential Medicines List 2025 — Ministry of Health, Bhutan", ""];
const notBT = (alt) => ({ neml: "Not on the Bhutan NEML 2025 [BT-NEML]." + (alt ? " " + alt : ""), strengths: "Not available through the Bhutan formulary.", stg: "Not in Bhutan STG 2024 [BT-STG]." });
const LD = "Animal LD50: Not established in primary source. [NEP]";
const ADULT = { min_age_months: 216, max_age_months: null, min_weight_kg: null, max_weight_kg: null };
const pop = (a, b, w1, w2) => ({ min_age_months: a, max_age_months: b, min_weight_kg: w1, max_weight_kg: w2 });
const UK = (t, id, rev) => ["UK-SmPC", t + " — SmPC, revised " + rev + " (electronic medicines compendium)", "https://www.medicines.org.uk/emc/product/" + id + "/smpc"];
const ISMP_SRC = ["ISMP", "ISMP list of high-alert medications in acute care settings — ISMP/ECRI", "https://home.ecri.org/blogs/guidance-insights-tools/high-alert-medications-in-acute-care-settings"];
const EMA = (t, slug, rev) => ["EMA", t + " — EU SmPC (EPAR product information), " + rev + " (European Medicines Agency)", "https://www.ema.europa.eu/en/medicines/human/EPAR/" + slug];
const TB = ["WHO-TB", "WHO consolidated operational handbook on tuberculosis, Module 4: treatment and care — WHO, April 2025", "https://iris.who.int/handle/10665/381095"];
const CU_DM = id => "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=" + id;
const FDA = (t, setid, eff) => ["FDA", t + " — label effective " + eff + " (DailyMed)", CU_DM(setid)];
const NEO = pop(0, 1, null, null);
const DISC = "Discontinued in the US — last FDA label shown; check local availability.";
const ONC = "High-alert — antineoplastic agents are on the ISMP list of high-alert medications [ISMP]";
const RADIO = "Radiopharmaceutical — trained staff and radiation safety";
const HC = (t, pdf, rev) => ["HC-PM", t + " — Product Monograph, " + rev + " (Health Canada Drug Product Database)", pdf];

FDB_M("milsaperidone", {
  inn: "Milsaperidone", atc: "N05AX", cls: "Atypical antipsychotic (interconverts with iloperidone)", risk: "Standard",
  linked: ["iloperidone", "risperidone", "aripiprazole"],
  forms: ["Tablets 1, 2, 4, 6, 8, 10 and 12 mg [FDA]."],
  moa: "Dopamine D2 / serotonin 5-HT2A antagonist [UNVERIFIED-KNOWLEDGE].",
  pk: ["Rapidly interconverts with iloperidone [FDA]."],
  ind: { adult: ["Schizophrenia in adults [FDA].", "Acute manic or mixed episodes of bipolar I disorder in adults [FDA]."], paed: ["Not established [FDA]."] },
  adult: [["Titration", "Start 1 mg twice daily (day 1), 2 mg BD (day 2), 4 mg BD (day 3) and onward per label table, to limit orthostatic hypotension [FDA]."], ["Maintenance", "Schizophrenia 6–12 mg twice daily; bipolar mania 12 mg twice daily; with or without food [FDA]."], ["CYP2D6 poor metabolisers, hepatic impairment, interacting drugs", "Separate titration and dose tables in the label [FDA]."]],
  paed: { tiers: ["Not established [FDA]."], transition: "Adults.", calcNote: "Maintenance block after titration." },
  adj: { hepatic: "Not recommended in severe hepatic impairment [FDA].", preg: "Third-trimester exposure: neonatal EPS/withdrawal; no breastfeeding for 6–8 days after last dose [FDA]." },
  tox: { human: "Iloperidone overdoses of 48–576 mg: no deaths; extrapyramidal symptoms reported [FDA].", animal: LD, manage: "Supportive; ECG monitoring [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Known hypersensitivity to milsaperidone or inactive ingredients [FDA]."],
  ae: { common: ["Dizziness, orthostatic hypotension, somnolence, tachycardia [UNVERIFIED-KNOWLEDGE]."], serious: ["QTc prolongation/torsade [FDA]", "Stroke in elderly dementia patients [FDA]", "NMS, tardive dyskinesia, metabolic changes [UNVERIFIED-KNOWLEDGE]"] },
  monitor: ["ECG risk factors; orthostatic BP; weight, glucose, lipids [FDA] [UNVERIFIED-KNOWLEDGE]."],
  local: notBT(),
  calc: [
    { drug: "milsaperidone", indication_id: "scz", label: "Schizophrenia, maintenance — 6–12 mg twice daily", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 6, value_max: 12, unit: "mg", per: "dose" }, interval_h: 12, divided_doses: 2, caps: { max_single: 12, max_daily: 24, unit: "mg" }, weight_basis: "NEP",
      formulations: [], rounding: "Tablet strengths per label", flags: ["Titrate from 1 mg BD first", "Bipolar mania: 12 mg BD"], sources: ["FDA"] }
  ],
  sources: [FDA("BYSANTI (milsaperidone) tablets — Vanda", "254a1c01-4a4c-4bdd-85d6-1f23f2e4e6f8", "2026-02-27"), NEML_SRC],
  dose: { tagline: "Atypical antipsychotic — titrate from 1 mg BD to 6–12 mg BD (schizophrenia) or 12 mg BD (mania); QT and orthostasis.",
    boxedTitle: "Increased mortality in elderly patients with dementia-related psychosis",
    boxed: "Elderly patients with dementia-related psychosis treated with antipsychotic drugs are at an increased risk of death. BYSANTI is not approved for the treatment of patients with dementia-related psychosis. [FDA]",
    adult: [{ ind: "Schizophrenia", text: "6–12 mg BD after titration.", calc: ["scz"] }, { ind: "Bipolar I mania/mixed", text: "12 mg BD after titration." }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("narsoplimab", {
  inn: "Narsoplimab", atc: "B06AX", cls: "MASP-2 inhibitor monoclonal antibody (lectin complement pathway)", risk: "Standard",
  linked: ["eculizumab", "ravulizumab"],
  forms: ["Injection 370 mg/2 mL (185 mg/mL) vial [FDA]."],
  moa: "Blocks MASP-2, inhibiting the lectin pathway of complement [FDA].",
  pk: ["Half-life ~209 h; not dialysable [FDA]."],
  ind: { adult: ["Haematopoietic stem cell transplant-associated thrombotic microangiopathy (TA-TMA) [FDA]."], paed: ["From 2 years [FDA]."] },
  adult: [["≥ 50 kg", "370 mg IV over 30 min once weekly; increase to twice weekly if inadequate improvement [FDA]."], ["< 50 kg", "4 mg/kg IV weekly (twice weekly if needed) [FDA]."], ["Missed dose", "Give as soon as possible, then resume schedule [FDA]."]],
  paed: { tiers: ["≥ 2 years: same weight-based scheme [FDA]."], transition: "Same.", calcNote: "Weight-based blocks." },
  adj: { other: "Use PVC or PVC-lined infusion sets [FDA]." },
  tox: { human: "No antidote; not dialysable [FDA].", animal: LD, manage: "Supportive [FDA]." },
  contra: ["None [FDA]."],
  ae: { common: ["Viral infections, sepsis, haemorrhage, diarrhoea, vomiting, nausea, neutropenia, fever, fatigue, hypokalaemia (> 20%) [FDA]."], serious: ["Serious infections (36% in trials) [FDA]"] },
  monitor: ["Infection signs; TMA markers [FDA] [UNVERIFIED-KNOWLEDGE]."],
  local: notBT(),
  calc: [
    { drug: "narsoplimab", indication_id: "ge50", label: "TA-TMA, ≥ 50 kg — 370 mg IV weekly", route: "IV", population: pop(24, null, 50, null),
      basis: "fixed", dose: { value: 370, unit: "mg", per: "dose" }, interval_h: 168, divided_doses: 1, caps: { max_single: 370, unit: "mg" }, weight_basis: "actual",
      formulations: [{ form: "vial", strength: 185, unit: "mg/mL" }], rounding: "1 vial", flags: ["Twice weekly if inadequate response"], sources: ["FDA"] },
    { drug: "narsoplimab", indication_id: "lt50", label: "TA-TMA, < 50 kg (≥ 2 y) — 4 mg/kg IV weekly", route: "IV", population: pop(24, null, null, 49.999),
      basis: "mg_per_kg", dose: { value: 4, unit: "mg", per: "dose" }, interval_h: 168, divided_doses: 1, caps: { max_single: 370, unit: "mg" }, weight_basis: "actual",
      formulations: [{ form: "vial", strength: 185, unit: "mg/mL" }], rounding: "Nearest 0.01 mL", flags: ["Twice weekly if inadequate response"], sources: ["FDA"] }
  ],
  sources: [FDA("YARTEMLEA (narsoplimab) injection — Omeros", "f8ff990a-0d2e-433f-9615-b9b097448991", "2026-01-20"), NEML_SRC],
  dose: { tagline: "MASP-2 antibody for transplant-associated TMA (≥ 2 y) — 370 mg (≥ 50 kg) or 4 mg/kg weekly; serious infections common.",
    adult: [{ ind: "TA-TMA, ≥ 50 kg", text: "370 mg IV weekly.", calc: ["ge50"] }, { ind: "TA-TMA, < 50 kg", text: "4 mg/kg IV weekly.", calc: ["lt50"] }],
    child: [{ ind: "≥ 2 years", text: "Same weight-based dosing.", calc: ["ge50", "lt50"] }] }
});

FDB_M("navepegritide", {
  inn: "Navepegritide (TransCon CNP)", atc: "M05BX", cls: "Long-acting C-type natriuretic peptide prodrug", risk: "Standard",
  linked: ["vosoritide"],
  forms: ["Powder for injection 1.3 mg, 2.8 mg, 5.5 mg vials [FDA]."],
  moa: "Sustained CNP release stimulates growth-plate chondrocytes [UNVERIFIED-KNOWLEDGE].",
  pk: ["Once weekly SC [FDA]."],
  ind: { adult: ["Not applicable [NEP]."], paed: ["Increase linear growth in achondroplasia with open epiphyses, from 2 years — accelerated approval [FDA]."] },
  adult: [["—", "Paediatric label [FDA]."]],
  paed: { tiers: ["Weekly SC dose by weight band: 8–9.9 kg 0.88 mg; 10–13.4 kg 1.2 mg; 13.5–17.5 kg 1.6 mg; 17.6–23 kg 2.1 mg; 23.1–30.5 kg 2.8 mg; 30.6–41.2 kg 3.6 mg; 41.3–55.9 kg 5 mg; 56–73.5 kg 6.6 mg; 73.6–90 kg 8.8 mg [FDA].", "Stop at epiphyseal closure; re-dose by weight periodically [FDA]."], transition: "Until epiphyses close.", calcNote: "Weight-band table — use the text." },
  adj: { renal: "Not recommended if eGFR < 60 mL/min/1.73 m² [FDA]." },
  tox: { human: "Not described [NEP].", animal: LD, manage: "Supportive [NEP]." },
  contra: ["None [FDA]."],
  ae: { common: ["Vomiting, injection-site reaction, limb pain, nausea (≥ 5%) [FDA]."], serious: ["Transient low blood pressure (class effect) [FDA]"] },
  monitor: ["Growth and weight; BP symptoms [FDA]."],
  local: notBT(),
  calc: [],
  sources: [FDA("YUVIWEL (navepegritide) for injection — Ascendis", "e01c1197-338f-414c-b804-808e129ebc8c", "2026-03-25"), NEML_SRC],
  dose: { tagline: "Weekly CNP prodrug for achondroplasia (≥ 2 y) — weight-band dose 0.88–8.8 mg SC weekly until epiphyses close.",
    adult: [{ ind: "—", text: "Paediatric label." }],
    child: [{ ind: "Achondroplasia (≥ 2 y)", text: "Weekly SC by weight band (0.88–8.8 mg)." }] }
});

FDB_M("pegulicianine", {
  inn: "Pegulicianine", atc: "V04CX", cls: "Protease-activated fluorescent imaging agent", risk: "Standard",
  linked: ["indocyanine-green", "isosulfan-blue"],
  forms: ["Powder for injection 39 mg per vial (reconstitute with 0.45% saline) [FDA]."],
  moa: "Activated by tumour-associated proteases to fluoresce [UNVERIFIED-KNOWLEDGE].",
  pk: ["Given 2–6 h before imaging [FDA]."],
  ind: { adult: ["Fluorescence imaging adjunct to detect cancerous tissue in the lumpectomy cavity in breast cancer surgery [FDA]."], paed: ["Not indicated [UNVERIFIED-KNOWLEDGE]."] },
  adult: [["Lumpectomy imaging", "1 mg/kg actual body weight IV over 3 min, 2–6 h before imaging [FDA]."], ["Avoid", "Sentinel node dyes before cavity imaging (interference) [FDA]."]],
  paed: { tiers: ["Not indicated [UNVERIFIED-KNOWLEDGE]."], transition: "Adults.", calcNote: "1 mg/kg." },
  adj: { other: "Ask about PEG and contrast allergy before use [FDA]." },
  tox: { human: "Not described [NEP].", animal: LD, manage: "Supportive [NEP]." },
  contra: ["History of hypersensitivity to pegulicianine [FDA]."],
  ae: { common: ["Hypersensitivity, chromaturia (≥ 1%) [FDA]."], serious: ["Anaphylaxis (0.6%) [FDA]"] },
  monitor: ["Monitor for hypersensitivity; resuscitation available [FDA]."],
  local: notBT(),
  calc: [
    { drug: "pegulicianine", indication_id: "img", label: "Breast lumpectomy imaging — 1 mg/kg IV", route: "IV", population: ADULT,
      basis: "mg_per_kg", dose: { value: 1, unit: "mg", per: "dose" }, interval_h: null, divided_doses: 1, caps: {}, weight_basis: "actual",
      formulations: [], rounding: "Nearest 1 mg (39 mg vials)", flags: ["Over 3 min, 2–6 h before imaging"], sources: ["FDA"] }
  ],
  sources: [FDA("LUMISIGHT (pegulicianine) for injection — Lumicell", "7160e774-663a-43e4-ba4a-06cc57830e66", "2026-01-09"), NEML_SRC],
  dose: { tagline: "Fluorescent margin-imaging agent for breast lumpectomy — 1 mg/kg IV 2–6 h before surgery; anaphylaxis risk.",
    boxedTitle: "Anaphylaxis and other serious hypersensitivity reactions",
    boxed: "Serious hypersensitivity reactions, including anaphylaxis, can occur during or following administration of LUMISIGHT. Anaphylaxis occurred in 4/726 (0.6%) of patients in clinical studies. Signs and symptoms associated with other hypersensitivity reactions included pruritus, urticaria, hypotension, lip swelling, erythema, anxiety, chest pain, cyanosis, dizziness, dyspnea, headache, hypoesthesia, hyperventilation, maculopapular rash, nausea, paresthesia, visual changes, and vomiting. Before LUMISIGHT administration, assess all patients for any history of hypersensitivity reaction to contrast media or products containing polyethylene glycol (PEG). Always have emergency resuscitation drugs, equipment, and trained personnel promptly available. Monitor all patients for hypersensitivity reactions. If a hypersensitivity reaction is suspected, immediately discontinue the injection and initiate appropriate therapy. LUMISIGHT is contraindicated in patients with a history of hypersensitivity reactions to pegulicianine. [FDA]",
    adult: [{ ind: "Breast cancer lumpectomy", text: "1 mg/kg IV, 2–6 h before imaging.", calc: ["img"] }],
    child: [{ ind: "—", text: "Not indicated." }] }
});

FDB_M("prademagene-zamikeracel", {
  inn: "Prademagene zamikeracel", atc: "D03AX", cls: "Autologous COL7A1 gene-corrected keratinocyte sheets", risk: "Standard",
  linked: ["beremagene-geperpavec"],
  forms: ["Cell sheets 41.25 cm² (5.5 × 7.5 cm), up to 12 per patient [FDA]."],
  moa: "Gene-corrected keratinocytes express type VII collagen at the wound [FDA].",
  pk: ["Topical surgical application [FDA]."],
  ind: { adult: ["Wounds in recessive dystrophic epidermolysis bullosa [FDA]."], paed: ["Children [FDA]."] },
  adult: [["RDEB wounds", "Dose by wound surface area — one sheet covers 41.25 cm²; up to 12 sheets supplied [FDA]."]],
  paed: { tiers: ["Same approach [FDA]."], transition: "Same.", calcNote: "Surgical — no calculator." },
  adj: { other: "Severe reactions to vancomycin, amikacin or excipients possible; insertional oncogenesis risk (retroviral vector) [FDA]." },
  tox: { human: "Not described [NEP].", animal: LD, manage: "Not applicable [NEP]." },
  contra: ["None [FDA]."],
  ae: { common: ["Procedural pain, pruritus (≥ 5%) [FDA]."], serious: ["Hypersensitivity; transmission of infectious agents [FDA]"] },
  monitor: ["Long-term follow-up for malignancy [UNVERIFIED-KNOWLEDGE]."],
  local: notBT(),
  calc: [],
  sources: [FDA("ZEVASKYN (prademagene zamikeracel) — Abeona", "f8782480-8782-4748-9764-b9ed60979d47", "2026-03-19"), NEML_SRC],
  dose: { tagline: "Gene-corrected skin sheets for RDEB wounds — 41.25 cm² each, up to 12 sheets.",
    adult: [{ ind: "RDEB wounds", text: "Sheets applied by wound area." }],
    child: [{ ind: "RDEB wounds", text: "Sheets applied by wound area." }] }
});

/*NEXT*/
})();
