/* Clinical Disease Guide — Drug monograph database, batch FX-28 (10 Dec 2026): elvitegravir, emedastine, estramustine, ethotoin, etidronic-acid.
   Remaining index drugs with current labels. Sources: FDA labels (DailyMed set IDs) unless tagged otherwise.
   Same rules as js/fdb-a2.js. Uses FDB_M from js/fdb-a2.js (must load after it). */
(function () { // FX-28 scope
const NEML_SRC = ["BT-NEML", "National Essential Medicines List 2025 — Ministry of Health, Bhutan", ""];
const ISMP_SRC = ["ISMP", "ISMP list of high-alert medications in acute care settings — ISMP/ECRI", "https://home.ecri.org/blogs/guidance-insights-tools/high-alert-medications-in-acute-care-settings"];
const CU_DM = id => "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=" + id;
const notBT = (alt) => ({ neml: "Not on the Bhutan NEML 2025 [BT-NEML]." + (alt ? " " + alt : ""), strengths: "Not available through the Bhutan formulary.", stg: "Not in Bhutan STG 2024 [BT-STG]." });
const LD = "Animal LD50: Not established in primary source. [NEP]";
const ADULT = { min_age_months: 216, max_age_months: null, min_weight_kg: null, max_weight_kg: null };
const pop = (a, b, w1, w2) => ({ min_age_months: a, max_age_months: b, min_weight_kg: w1, max_weight_kg: w2 });
const DISC = "Discontinued in the US — last FDA label shown; check local availability.";
const ONC = "High-alert medication (antineoplastic agent) [ISMP]";

FDB_M("elvitegravir", {
  inn: "Elvitegravir", atc: "J05AJ02", cls: "HIV integrase strand-transfer inhibitor",
  linked: ["dolutegravir", "raltegravir", "atazanavir", "lopinavir-ritonavir"],
  forms: ["Tablets 85 mg and 150 mg [FDA].", "Mainly used inside fixed-dose combinations with cobicistat [UNVERIFIED-KNOWLEDGE].", DISC],
  moa: "Blocks HIV-1 integrase strand transfer [FDA].",
  pk: ["CYP3A substrate — boosted by the ritonavir in the regimen; take with food [FDA]."],
  ind: { adult: ["Treatment-experienced adults with HIV-1, only with a ritonavir-boosted protease inhibitor plus another antiretroviral [FDA]."], paed: ["Not established [UNVERIFIED-KNOWLEDGE]."] },
  adult: [["With atazanavir 300 mg + ritonavir 100 mg daily, or lopinavir/ritonavir 400/100 mg BD", "85 mg once daily with food [FDA]."], ["With darunavir 600 mg, fosamprenavir 700 mg or tipranavir 500 mg (+ ritonavir BD)", "150 mg once daily with food [FDA]."]],
  paed: { tiers: ["Not established [UNVERIFIED-KNOWLEDGE]."], transition: "Adults.", calcNote: "Fixed; dose depends on partner PI." },
  adj: {},
  tox: { human: "—", animal: LD, manage: "Supportive [UNVERIFIED-KNOWLEDGE]." },
  contra: ["None of its own; those of the partner protease inhibitor and ritonavir apply [FDA]."],
  ae: { common: ["Diarrhoea [FDA]."], serious: ["Immune reconstitution syndrome [FDA]", "Do not combine with cobicistat-boosted PIs or other elvitegravir products (Stribild) [FDA]"] },
  monitor: ["Viral load; interactions [UNVERIFIED-KNOWLEDGE]."],
  local: notBT(),
  calc: [
    { drug: "elvitegravir", indication_id: "e85", label: "With atazanavir/r or lopinavir/r — 85 mg once daily", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 85, unit: "mg", per: "dose" }, interval_h: 24, caps: { max_single: 85, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "tablet", strength: 85, unit: "mg", whole: true }], rounding: "Whole tablets", flags: ["With food"], sources: ["FDA"] },
    { drug: "elvitegravir", indication_id: "e150", label: "With darunavir/r, fosamprenavir/r or tipranavir/r — 150 mg once daily", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 150, unit: "mg", per: "dose" }, interval_h: 24, caps: { max_single: 150, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "tablet", strength: 150, unit: "mg", whole: true }], rounding: "Whole tablets", flags: ["With food"], sources: ["FDA"] }
  ],
  sources: [["FDA", "VITEKTA (elvitegravir) tablets — NDA203093, label revised 2015-07 (Drugs@FDA)", "https://www.accessdata.fda.gov/drugsatfda_docs/label/2015/203093s002lbl.pdf"], NEML_SRC],
  dose: { tagline: "Single-agent integrase inhibitor for experienced HIV-1 — 85 or 150 mg daily depending on the ritonavir-boosted PI.",
    adult: [{ ind: "HIV-1", text: "85 or 150 mg daily.", calc: ["e85", "e150"] }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("emedastine", {
  inn: "Emedastine", atc: "S01GX06", cls: "Ophthalmic H1 antihistamine",
  linked: ["olopatadine", "ketotifen", "azelastine"],
  forms: ["Eye drops 0.05% (as difumarate), 5 mL [FDA].", DISC],
  moa: "Selective H1-receptor antagonist [UNVERIFIED-KNOWLEDGE].",
  pk: ["—"],
  ind: { adult: ["Allergic conjunctivitis — temporary relief of signs and symptoms [FDA]."], paed: ["From 3 y [FDA]."] },
  adult: [["Allergic conjunctivitis", "1 drop in the affected eye up to 4 times daily [FDA]."]],
  paed: { tiers: ["≥ 3 y: as adults [FDA].", "< 3 y: not established [FDA]."], transition: "Same.", calcNote: "Eye drops — no calculator." },
  adj: {},
  tox: { human: "—", animal: LD, manage: "—" },
  contra: ["Hypersensitivity to emedastine or components [FDA]."],
  ae: { common: ["Headache (11%); abnormal dreams, bad taste, blurred vision, burning, dry eye, foreign-body sensation (< 5%) [FDA]."], serious: ["Corneal infiltrates or staining [FDA]"] },
  monitor: ["—"],
  local: notBT(),
  calc: [],
  sources: [["FDA", "EMADINE (emedastine difumarate) ophthalmic solution 0.05% — NDA020706, label revised 2002-08 (Drugs@FDA)", "https://www.accessdata.fda.gov/drugsatfda_docs/label/2003/20706slr011_emadine_lbl.pdf"], NEML_SRC],
  dose: { tagline: "Antihistamine eye drop for allergic conjunctivitis (≥ 3 y) — 1 drop up to 4 times daily.",
    adult: [{ ind: "Allergic conjunctivitis", text: "1 drop up to QDS." }],
    child: [{ ind: "≥ 3 y", text: "1 drop up to QDS." }] }
});

FDB_M("estramustine", {
  inn: "Estramustine", atc: "L01XX11", cls: "Oestradiol–nitrogen mustard conjugate (antimicrotubule)", risk: ONC,
  linked: ["docetaxel", "abiraterone", "bicalutamide", "leuprorelin"],
  forms: ["Capsules 140 mg (as phosphate sodium), refrigerate [FDA].", DISC],
  moa: "Binds microtubule-associated proteins, causing mitotic arrest; oestrogenic effects [UNVERIFIED-KNOWLEDGE].",
  pk: ["Take ≥ 1 h before or 2 h after meals; not with milk, calcium foods or antacids [FDA]."],
  ind: { adult: ["Palliation of metastatic and/or progressive prostate cancer [FDA]."], paed: ["Not applicable [UNVERIFIED-KNOWLEDGE]."] },
  adult: [["Prostate cancer", "14 mg/kg/day (one 140 mg capsule per 10 kg) in 3–4 divided doses; usual range 10–16 mg/kg/day; assess at 30–90 days, continue while responding [FDA]."]],
  paed: { tiers: ["Not applicable [UNVERIFIED-KNOWLEDGE]."], transition: "Adults.", calcNote: "mg/kg/day divided." },
  adj: {},
  tox: { human: "—", animal: LD, manage: "Supportive [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Hypersensitivity to oestradiol or nitrogen mustard [FDA].", "Active thrombophlebitis or thromboembolic disorders (unless tumour-related and benefit outweighs risk) [FDA]."],
  ae: { common: ["Oedema, dyspnoea, leg cramps, nausea, diarrhoea, gynaecomastia [UNVERIFIED-KNOWLEDGE]."], serious: ["Thrombosis incl. MI, stroke, pulmonary embolism [FDA]", "Heart failure, fluid retention [FDA]", "Glucose intolerance, hypertension [UNVERIFIED-KNOWLEDGE]"] },
  monitor: ["BP, glucose, LFTs, oedema [UNVERIFIED-KNOWLEDGE]."],
  local: notBT(),
  calc: [
    { drug: "estramustine", indication_id: "pc", label: "Prostate cancer — 14 mg/kg/day in 3 doses", route: "PO", population: ADULT,
      basis: "mg_per_kg", dose: { value: 14, unit: "mg", per: "day" }, interval_h: 8, divided_doses: 3, caps: {}, weight_basis: "actual",
      formulations: [{ form: "capsule", strength: 140, unit: "mg", whole: true }], rounding: "Whole capsules", flags: ["Range 10–16 mg/kg/day", "Away from milk and calcium"], sources: ["FDA"] }
  ],
  sources: [["FDA", "EMCYT (estramustine phosphate sodium) capsules — NDA018045, label revised 2008 (Drugs@FDA)", "https://www.accessdata.fda.gov/drugsatfda_docs/label/2008/018045s023lbl.pdf"], ISMP_SRC, NEML_SRC],
  dose: { tagline: "Oral antimicrotubule for advanced prostate cancer — 14 mg/kg/day in 3–4 doses (1 capsule per 10 kg); thrombosis risk.",
    adult: [{ ind: "Prostate cancer", text: "14 mg/kg/day divided.", calc: ["pc"] }],
    child: [{ ind: "—", text: "Not applicable." }] }
});

FDB_M("ethotoin", {
  inn: "Ethotoin", atc: "N03AB01", cls: "Hydantoin antiepileptic",
  linked: ["phenytoin", "fosphenytoin", "carbamazepine"],
  forms: ["Tablets 250 mg [FDA].", DISC],
  moa: "Hydantoin; sodium-channel stabilisation like phenytoin [UNVERIFIED-KNOWLEDGE].",
  pk: ["Short half-life — 4–6 doses a day after food [FDA]."],
  ind: { adult: ["Tonic-clonic and complex partial seizures [FDA]."], paed: ["Same; experience from age 1 y [FDA]."] },
  adult: [["Start", "≤ 1 g/day in 4–6 divided doses after food, increased over several days [FDA]."], ["Maintenance", "2–3 g/day; < 2 g usually ineffective [FDA]."], ["Switching", "Taper the other antiepileptic gradually as ethotoin rises [FDA]."]],
  paed: { tiers: ["Start ≤ 750 mg/day [FDA].", "Maintenance usually 500 mg–1 g/day; occasionally 2–3 g [FDA]."], transition: "Adult doses in adolescents [UNVERIFIED-KNOWLEDGE].", calcNote: "Titrated — no calculator." },
  adj: {},
  tox: { human: "Ataxia, drowsiness, nystagmus [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "Supportive [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Hepatic abnormalities or haematological disorders [FDA]."],
  ae: { common: ["Nausea, vomiting, tiredness, rash, dizziness, unsteadiness, diplopia, gum overgrowth, nystagmus [FDA]."], serious: ["Suicidal thoughts (AED class) [FDA]", "Blood dyscrasias, lymphadenopathy [UNVERIFIED-KNOWLEDGE]", "Hepatotoxicity [UNVERIFIED-KNOWLEDGE]"] },
  monitor: ["FBC and LFTs; mood [UNVERIFIED-KNOWLEDGE]."],
  local: notBT(),
  calc: [],
  sources: [["FDA", "PEGANONE (ethotoin) tablets — NDA010841, label revised 2010 (Drugs@FDA)", "https://www.accessdata.fda.gov/drugsatfda_docs/label/2010/010841s022lbl.pdf"], NEML_SRC],
  dose: { tagline: "Old hydantoin antiepileptic — titrate to 2–3 g/day in 4–6 doses after food (child usually 0.5–1 g/day).",
    adult: [{ ind: "Seizures", text: "Start ≤ 1 g/day; 2–3 g/day." }],
    child: [{ ind: "Seizures", text: "Start ≤ 750 mg/day." }] }
});

FDB_M("etidronic-acid", {
  inn: "Etidronic acid (etidronate)", atc: "M05BA01", cls: "First-generation bisphosphonate",
  linked: ["alendronic-acid", "risedronic-acid", "zoledronic-acid"],
  forms: ["Tablets 400 mg, scored (etidronate disodium) [FDA].", DISC],
  moa: "Binds hydroxyapatite and slows bone turnover and mineralisation [UNVERIFIED-KNOWLEDGE].",
  pk: ["Nothing by mouth (food, calcium, iron, antacids) for 2 h either side; renal excretion [FDA]."],
  ind: { adult: ["Symptomatic Paget's disease of bone [FDA].", "Heterotopic ossification after hip replacement or spinal cord injury [FDA].", "Not approved for osteoporosis [FDA]."], paed: ["Not established [FDA]."] },
  adult: [["Paget's", "5 mg/kg/day up to 6 months (range 5–10 mg/kg/day ≤ 6 months, or 11–20 mg/kg/day ≤ 3 months; never > 20); retreat only after ≥ 90 days off [FDA]."], ["Hip replacement", "20 mg/kg/day for 1 month before and 3 months after surgery [FDA]."], ["Spinal cord injury", "20 mg/kg/day for 2 weeks, then 10 mg/kg/day for 10 weeks [FDA]."]],
  paed: { tiers: ["Not established [FDA]."], transition: "Adults.", calcNote: "mg/kg once daily." },
  adj: { renal: "Reduce dose when GFR is reduced (no figures given) [FDA]." },
  tox: { human: "Hypocalcaemia [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "Calcium [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Oesophageal disorders delaying emptying (stricture, achalasia) [FDA].", "Hypersensitivity; overt osteomalacia [FDA]."],
  ae: { common: ["GI upset, diarrhoea, nausea [UNVERIFIED-KNOWLEDGE]."], serious: ["Upper GI irritation [FDA]", "Osteomalacia and fractures with long or high dosing [UNVERIFIED-KNOWLEDGE]", "Osteonecrosis of the jaw [UNVERIFIED-KNOWLEDGE]"] },
  monitor: ["Alkaline phosphatase, urinary hydroxyproline every 3–6 months [FDA]."],
  local: notBT(),
  calc: [
    { drug: "etidronic-acid", indication_id: "paget", label: "Paget's — 5 mg/kg once daily (≤ 6 months)", route: "PO", population: ADULT,
      basis: "mg_per_kg", dose: { value: 5, unit: "mg", per: "dose" }, interval_h: 24, caps: {}, weight_basis: "actual",
      formulations: [{ form: "tablet", strength: 400, unit: "mg" }], rounding: "Nearest half tablet", flags: ["Empty stomach, full glass of water", "Never above 20 mg/kg/day"], sources: ["FDA"] },
    { drug: "etidronic-acid", indication_id: "ho", label: "Heterotopic ossification — 20 mg/kg once daily", route: "PO", population: ADULT,
      basis: "mg_per_kg", dose: { value: 20, unit: "mg", per: "dose" }, interval_h: 24, caps: {}, weight_basis: "actual",
      formulations: [{ form: "tablet", strength: 400, unit: "mg" }], rounding: "Nearest half tablet", flags: ["Hip: 1 month pre + 3 months post-op", "Spinal cord injury: 2 weeks, then 10 mg/kg × 10 weeks"], sources: ["FDA"] }
  ],
  sources: [["FDA", "DIDRONEL (etidronate disodium) tablets — NDA017831, label revised 2015 (Drugs@FDA)", "https://www.accessdata.fda.gov/drugsatfda_docs/label/2015/017831s058lbl.pdf"], NEML_SRC],
  dose: { tagline: "First-generation bisphosphonate for Paget's and heterotopic ossification — 5–20 mg/kg once daily on an empty stomach.",
    adult: [{ ind: "Paget's", text: "5 mg/kg daily.", calc: ["paget"] }, { ind: "Heterotopic ossification", text: "20 mg/kg daily.", calc: ["ho"] }],
    child: [{ ind: "—", text: "Not established." }] }
});


})();
/* Brands (PharmEasy India, MedEx Bangladesh), 2026-12-10 */
(function(){ const B = {"estramustine":{"IN":[["Estramin","Samarth Life Sciences Pvt Ltd","Estramin 140Mg Strip Of 10 Capsules"]],"BD":[],"src":["https://pharmeasy.in/online-medicine-order/estramin-140mg-cap-78193"]}};
  Object.entries(B).forEach(([id,b]) => { if (window.FDB && window.FDB[id] && !((window.FDB[id].brands||{}).IN||[]).length) window.FDB[id].brands = b; }); })();
