/* Clinical Disease Guide — Drug monograph database, batch CU-86 (12 Dec 2026): see FDB_M records below — current FDA labels (DailyMed set IDs).
   Sources: current FDA labels (DailyMed set IDs) — drugs missing from the WHO/NLM index; shown in the A–Z via fdbExtra.
   Same rules as js/fdb-a2.js. Uses FDB_M from js/fdb-a2.js (must load after it). */
(function () { // CU-86 scope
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

FDB_M("garetosmab", {
  inn: "Garetosmab (-grts)", atc: "M09AX", cls: "Activin A-blocking monoclonal antibody", risk: "Standard",
  linked: ["palovarotene"],
  forms: ["Injection 300 mg/5 mL (60 mg/mL) vial [FDA]."],
  moa: "Inhibits activin A signalling that drives heterotopic ossification in FOP [UNVERIFIED-KNOWLEDGE].",
  pk: ["IV every 4 weeks [FDA]."],
  ind: { adult: ["Reduce new heterotopic ossification lesions and flare-ups in adults with fibrodysplasia ossificans progressiva [FDA]."], paed: ["Not established [FDA]."] },
  adult: [["FOP", "10 mg/kg IV over 60 min every 4 weeks; may reduce to 3 mg/kg if not tolerated [FDA]."], ["Before starting", "Pregnancy test in females of reproductive potential [FDA]."]],
  paed: { tiers: ["Not established [FDA]."], transition: "Adults.", calcNote: "mg/kg every 4 weeks." },
  adj: { preg: "Contraindicated in pregnancy; effective contraception; breastfeeding not recommended [FDA]." },
  tox: { human: "Not described [NEP].", animal: LD, manage: "Supportive [NEP]." },
  contra: ["Pregnancy [FDA]."],
  ae: { common: ["Abscess, acne, increased hair growth, madarosis, oral ulcers, epistaxis (≥ 10%) [FDA]."], serious: ["Skin and soft-tissue infections [FDA]", "Embryo-fetal toxicity [FDA]"] },
  monitor: ["Skin infections; pregnancy status [FDA]."],
  local: notBT(),
  calc: [
    { drug: "garetosmab", indication_id: "fop", label: "FOP — 10 mg/kg IV every 4 weeks", route: "IV", population: ADULT,
      basis: "mg_per_kg", dose: { value: 10, unit: "mg", per: "dose" }, interval_h: 672, divided_doses: 1, caps: {}, weight_basis: "actual",
      formulations: [{ form: "vial", strength: 60, unit: "mg/mL" }], rounding: "Nearest 0.5 mL", flags: ["3 mg/kg if 10 mg/kg not tolerated", "Over 60 min"], sources: ["FDA"] }
  ],
  sources: [FDA("PASATRU (garetosmab-grts) injection — Regeneron", "0d5cec96-b02b-4f1d-bc66-51e62ce04e3c", "2026-08-14"), NEML_SRC],
  dose: { tagline: "Activin A antibody for FOP — 10 mg/kg IV every 4 weeks (3 mg/kg if not tolerated); contraindicated in pregnancy.",
    adult: [{ ind: "Fibrodysplasia ossificans progressiva", text: "10 mg/kg IV every 4 weeks.", calc: ["fop"] }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("gedatolisib", {
  inn: "Gedatolisib", atc: "L01EM", cls: "Pan-PI3K / mTOR inhibitor (IV)", risk: ONC,
  linked: ["fulvestrant", "palbociclib"],
  forms: ["Powder for infusion 180 mg vial [FDA]."],
  moa: "Inhibits all class I PI3K isoforms and mTORC1/2 [UNVERIFIED-KNOWLEDGE].",
  pk: ["Half-life ~36 h [FDA]."],
  ind: { adult: ["HR+/HER2− advanced breast cancer without PIK3CA mutation after ≥ 1 endocrine line, with fulvestrant ± palbociclib [FDA]."], paed: ["Not established [FDA]."] },
  adult: [["Breast cancer", "180 mg IV over 30 min weekly on days 1, 8, 15 of each 28-day cycle, with fulvestrant ± palbociclib [FDA]."], ["Stomatitis prophylaxis", "Steroid-containing alcohol-free mouthwash 4 times daily for the first 8 weeks [FDA]."]],
  paed: { tiers: ["Not established [FDA]."], transition: "Adults.", calcNote: "Fixed 180 mg weekly × 3 of 4." },
  adj: { preg: "No breastfeeding [FDA]." },
  tox: { human: "Not described [NEP].", animal: LD, manage: "Supportive [NEP]." },
  contra: ["None [FDA]."],
  ae: { common: ["Neutropenia, leukopenia, anaemia, stomatitis, nausea (≥ 20%) [FDA]."], serious: ["Severe stomatitis [FDA]", "Severe rash [FDA]", "Hyperglycaemia [UNVERIFIED-KNOWLEDGE]"] },
  monitor: ["Mouth, skin, blood counts, glucose [FDA] [UNVERIFIED-KNOWLEDGE]."],
  local: notBT(),
  calc: [
    { drug: "gedatolisib", indication_id: "bc", label: "HR+/HER2− breast cancer — 180 mg IV weekly (days 1, 8, 15 of 28)", route: "IV", population: ADULT,
      basis: "fixed", dose: { value: 180, unit: "mg", per: "dose" }, interval_h: 168, divided_doses: 1, caps: { max_single: 180, unit: "mg" }, weight_basis: "NEP",
      formulations: [], rounding: "1 vial", flags: ["3 weeks on, 1 week off", "Steroid mouthwash QDS × 8 weeks"], sources: ["FDA"] }
  ],
  sources: [FDA("REVTORPYK (gedatolisib) for injection — Celcuity", "959d73ef-831f-4005-956c-210702270bda", "2026-08-19"), ISMP_SRC, NEML_SRC],
  dose: { tagline: "IV PI3K/mTOR inhibitor for PIK3CA-wild-type HR+ breast cancer — 180 mg weekly × 3 of 4 weeks with fulvestrant ± palbociclib.",
    adult: [{ ind: "HR+/HER2− advanced breast cancer", text: "180 mg IV days 1, 8, 15 every 28 days.", calc: ["bc"] }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("iberdomide", {
  inn: "Iberdomide", atc: "L04AX", cls: "Cereblon E3 ligase modulator (CELMoD)", risk: ONC,
  linked: ["lenalidomide", "pomalidomide", "daratumumab", "dexamethasone"],
  forms: ["Capsules 0.75 mg, 1 mg [FDA]."],
  moa: "Degrades Ikaros/Aiolos via cereblon [UNVERIFIED-KNOWLEDGE].",
  pk: ["Half-life ~37 h [FDA]."],
  ind: { adult: ["Multiple myeloma after ≥ 1 prior line incl. a proteasome inhibitor and an IMiD, with daratumumab-hyaluronidase and dexamethasone — accelerated approval [FDA]."], paed: ["Not established [FDA]."] },
  adult: [["Myeloma", "1 mg orally once daily on days 1–21 of 28-day cycles [FDA]."], ["eGFR < 30 not on dialysis", "0.75 mg daily days 1–21 [FDA]."], ["REMS", "Restricted distribution; 2 negative pregnancy tests and 2 forms of contraception [FDA]."]],
  paed: { tiers: ["Not established [FDA]."], transition: "Adults.", calcNote: "Fixed 1 mg; kidney band." },
  adj: { renal: "eGFR < 30 not on dialysis: 0.75 mg [FDA].", preg: "Contraindicated in pregnancy [FDA]." },
  tox: { human: "Not described [NEP].", animal: LD, manage: "Supportive [NEP]." },
  contra: ["Pregnancy [FDA]."],
  ae: { common: ["URTI, fatigue, musculoskeletal pain, pneumonia, diarrhoea, motor dysfunction, rash, sleep disorder (≥ 20%) [FDA]."], serious: ["Neutropenia; severe infections; second primary malignancies [FDA]", "VTE and arterial thromboembolism [FDA]"] },
  monitor: ["CBC; pregnancy tests; thromboprophylaxis [FDA]."],
  local: notBT(),
  calc: [
    { drug: "iberdomide", indication_id: "mm", label: "Multiple myeloma — 1 mg once daily days 1–21", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 1, unit: "mg", per: "dose" }, interval_h: 24, divided_doses: 1, caps: { max_single: 1, max_daily: 1, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "capsule", strength: 1, unit: "mg", whole: true }], rounding: "1 capsule",
      renal: [{ crcl_min: 0, crcl_max: 29.999, action: "reduce_dose", set_value: 0.75, note: "eGFR under 30 (not on dialysis): 0.75 mg daily" }],
      flags: ["Days 1–21 of 28", "Thromboprophylaxis", "REMS"], sources: ["FDA"] }
  ],
  sources: [FDA("ZENBEXUS (iberdomide) capsules — Bristol Myers Squibb", "3663d9cb-3f66-48ae-bf0a-6958bc0888de", "2026-08-13"), ISMP_SRC, NEML_SRC],
  dose: { tagline: "CELMoD for relapsed myeloma — 1 mg daily days 1–21 with daratumumab/dexamethasone; REMS, VTE prophylaxis.",
    boxedTitle: "Embryo-fetal toxicity and serious venous/arterial thromboembolism",
    boxed: "EMBRYO-FETAL TOXICITY: ZENBEXUS is contraindicated in pregnancy. ZENBEXUS is embryo-fetal toxic in animals and can cause birth defects or embryo-fetal death in humans. In females of reproductive potential, obtain 2 negative pregnancy tests before starting ZENBEXUS treatment. Females of reproductive potential must use 2 effective forms of contraception or continuously abstain from heterosexual sex during and for 4 weeks after last dose of ZENBEXUS treatment. Because of the risk of embryo-fetal toxicity, ZENBEXUS is only available through a restricted distribution program called ZENBEXUS REMS. SERIOUS VENOUS AND ARTERIAL THROMBOEMBOLISM: Increased risk of deep venous thrombosis (DVT), pulmonary embolism (PE), myocardial infarction, and stroke in patients with multiple myeloma receiving ZENBEXUS with daratumumab and hyaluronidase-fihj and dexamethasone. Anti-thrombotic prophylaxis is recommended. [FDA]",
    adult: [{ ind: "Relapsed multiple myeloma", text: "1 mg daily days 1–21 (0.75 mg if eGFR < 30).", calc: ["mm"] }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("apadamtase-alfa", {
  inn: "Apadamtase alfa (ADAMTS13, recombinant-krhn)", atc: "B01AD", cls: "Recombinant ADAMTS13 enzyme replacement", risk: "Standard",
  linked: ["caplacizumab"],
  forms: ["Powder for injection 500 IU or 1,500 IU (actual potency on label) with 5 mL water [FDA]."],
  moa: "Replaces ADAMTS13, cleaving von Willebrand factor multimers [UNVERIFIED-KNOWLEDGE].",
  pk: ["IV [FDA]."],
  ind: { adult: ["Prophylactic or on-demand enzyme replacement in congenital TTP [FDA]."], paed: ["Children (trials from 2 years) [FDA]."] },
  adult: [["Prophylaxis", "40 IU/kg IV every other week (may increase to weekly) at 2–4 mL/min [FDA]."], ["On demand (acute event)", "Day 1: 40 IU/kg; day 2: 20 IU/kg; day 3 onward: 15 IU/kg daily until 2 days after resolution [FDA]."], ["Dose calculation", "Use the actual potency printed on the vial [FDA]."]],
  paed: { tiers: ["Same IU/kg regimens [FDA]."], transition: "Same.", calcNote: "IU/kg blocks." },
  adj: { other: "Check ADAMTS13 activity and neutralising antibodies before and during therapy [FDA]." },
  tox: { human: "Not described [NEP].", animal: LD, manage: "Supportive [NEP]." },
  contra: ["Life-threatening hypersensitivity to ADZYNMA or components [FDA]."],
  ae: { common: ["Headache, diarrhoea, migraine, abdominal pain, nausea, URTI, dizziness, vomiting (> 5%) [FDA]."], serious: ["Neutralising antibodies with serious outcomes incl. death [FDA]", "Hypersensitivity [FDA]"] },
  monitor: ["ADAMTS13 activity and inhibitors; platelets [FDA] [UNVERIFIED-KNOWLEDGE]."],
  local: notBT(),
  calc: [
    { drug: "apadamtase-alfa", indication_id: "proph", label: "cTTP prophylaxis — 40 IU/kg IV every other week", route: "IV", population: pop(null, null, null, null),
      basis: "mg_per_kg", dose: { value: 40, unit: "IU", per: "dose" }, interval_h: 336, divided_doses: 1, caps: {}, weight_basis: "actual",
      formulations: [], rounding: "Nearest vial potency", flags: ["May increase to weekly"], sources: ["FDA"] },
    { drug: "apadamtase-alfa", indication_id: "od1", label: "cTTP acute event — day 1: 40 IU/kg IV", route: "IV", population: pop(null, null, null, null),
      basis: "mg_per_kg", dose: { value: 40, unit: "IU", per: "dose" }, interval_h: null, divided_doses: 1, caps: {}, weight_basis: "actual",
      formulations: [], rounding: "Nearest vial potency", flags: ["Day 2: 20 IU/kg; day 3+: 15 IU/kg daily"], sources: ["FDA"] }
  ],
  sources: [FDA("ADZYNMA (ADAMTS13, recombinant-krhn) — Takeda", "22728e96-efa0-46c1-bdd1-ad89a796d5e3", "2026-10-30"), NEML_SRC],
  dose: { tagline: "Recombinant ADAMTS13 for congenital TTP — prophylaxis 40 IU/kg every 2 weeks; acute 40 → 20 → 15 IU/kg/day.",
    boxedTitle: "Neutralizing antibodies to ADAMTS13",
    boxed: "Neutralizing antibodies to ADAMTS13 with serious outcomes, including death, have been reported in patients treated with ADZYNMA. Neutralizing antibodies may result in decreased or lack of response to recombinant or plasma-derived ADAMTS13. Monitor all patients closely for ADAMTS13 activity and development of ADAMTS13 neutralizing antibodies. [FDA]",
    adult: [{ ind: "Prophylaxis", text: "40 IU/kg every other week.", calc: ["proph"] }, { ind: "Acute event", text: "40 IU/kg, then 20, then 15 IU/kg daily.", calc: ["od1"] }],
    child: [{ ind: "Prophylaxis / acute", text: "Same IU/kg.", calc: ["proph", "od1"] }] }
});

FDB_M("asundexian", {
  inn: "Asundexian", atc: "B01AX", cls: "Oral factor XIa inhibitor", risk: "High-alert — anticoagulants are on the ISMP list of high-alert medications [ISMP]",
  linked: ["aspirin", "clopidogrel"],
  forms: ["Tablets 50 mg [FDA]."],
  moa: "Inhibits activated factor XI [FDA].",
  pk: ["Half-life ~24 h [FDA]."],
  ind: { adult: ["With antiplatelet therapy, reduce stroke risk after recent non-cardioembolic ischaemic stroke (NIHSS ≤ 15) or high-risk TIA [FDA]."], paed: ["Not established [FDA]."] },
  adult: [["Secondary stroke prevention", "50 mg orally once daily with antiplatelet therapy; with or without food [FDA]."], ["Unable to swallow", "May crush and mix with water/soft food, or give via NG/gastric tube [FDA]."], ["New atrial fibrillation", "Stop permanently [FDA]."]],
  paed: { tiers: ["Not established [FDA]."], transition: "Adults.", calcNote: "Fixed 50 mg." },
  adj: { hepatic: "Not recommended in Child-Pugh B or C [FDA].", preg: "No breastfeeding [FDA]." },
  tox: { human: "No specific therapy [FDA].", animal: LD, manage: "Close monitoring; supportive care [FDA]." },
  contra: ["None [FDA]."],
  ae: { common: ["Diarrhoea (> 3%) [FDA]."], serious: ["Bleeding risk with antithrombotics [UNVERIFIED-KNOWLEDGE]"] },
  monitor: ["Heart rhythm (new AF requires stopping) [FDA].", "Bleeding [UNVERIFIED-KNOWLEDGE]."],
  local: notBT(),
  calc: [
    { drug: "asundexian", indication_id: "stroke", label: "Secondary stroke prevention — 50 mg once daily", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 50, unit: "mg", per: "dose" }, interval_h: 24, divided_doses: 1, caps: { max_single: 50, max_daily: 50, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "tablet", strength: 50, unit: "mg" }], rounding: "1 tablet", flags: ["With antiplatelet therapy", "Stop if AF diagnosed"], sources: ["FDA"] }
  ],
  sources: [FDA("SUNHARBO (asundexian) tablets — Bayer", "f48aee87-69a8-45a6-afa5-0917807efb70", "2026-11-09"), ISMP_SRC, NEML_SRC],
  dose: { tagline: "Factor XIa inhibitor after non-cardioembolic stroke/TIA — 50 mg daily with antiplatelet therapy; stop if AF appears.",
    adult: [{ ind: "Recent non-cardioembolic stroke / high-risk TIA", text: "50 mg once daily.", calc: ["stroke"] }],
    child: [{ ind: "—", text: "Not established." }] }
});

/*NEXT*/
})();
