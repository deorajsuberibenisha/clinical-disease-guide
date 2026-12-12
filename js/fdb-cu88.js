/* Clinical Disease Guide — Drug monograph database, batch CU-88 (12 Dec 2026): see FDB_M records below — current FDA labels (DailyMed set IDs).
   Sources: current FDA labels (DailyMed set IDs) — drugs missing from the WHO/NLM index; shown in the A–Z via fdbExtra.
   Same rules as js/fdb-a2.js. Uses FDB_M from js/fdb-a2.js (must load after it). */
(function () { // CU-88 scope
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

FDB_M("pimicotinib", {
  inn: "Pimicotinib", atc: "L01EX", cls: "CSF1R kinase inhibitor", risk: ONC,
  linked: ["pexidartinib", "vimseltinib"],
  forms: ["Capsules 25 mg [FDA]."],
  moa: "Inhibits colony-stimulating factor 1 receptor [UNVERIFIED-KNOWLEDGE].",
  pk: ["Half-life ~44 h [FDA]."],
  ind: { adult: ["Symptomatic tenosynovial giant cell tumour where surgery may worsen function or cause severe morbidity [FDA]."], paed: ["Not established [FDA]."] },
  adult: [["TGCT", "50 mg orally once daily with or without food; swallow whole [FDA]."], ["Toxicity", "Withhold or reduce to 25 mg daily; stop if 25 mg not tolerated [FDA]."], ["Missed dose", "Take if < 12 h late; otherwise skip [FDA]."]],
  paed: { tiers: ["Not established [FDA]."], transition: "Adults.", calcNote: "Fixed 50 mg." },
  adj: { preg: "Can cause fetal harm; effective contraception [FDA].", other: "Serum creatinine may rise without true renal impairment — use non-creatinine measures [FDA]." },
  tox: { human: "Not described [NEP].", animal: LD, manage: "Supportive [NEP]." },
  contra: ["None [FDA]."],
  ae: { common: ["Pruritus, rash, face/periorbital oedema, fatigue, nausea, headache, peripheral oedema (> 20%) [FDA]."], serious: ["Hepatotoxicity (AST/ALT rises) [FDA]"] },
  monitor: ["Liver tests before and during treatment [FDA]."],
  local: notBT(),
  calc: [
    { drug: "pimicotinib", indication_id: "tgct", label: "TGCT — 50 mg once daily", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 50, unit: "mg", per: "dose" }, interval_h: 24, divided_doses: 1, caps: { max_single: 50, max_daily: 50, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "capsule", strength: 25, unit: "mg", whole: true }], rounding: "2 × 25 mg capsules", flags: ["Reduce to 25 mg for toxicity"], sources: ["FDA"] }
  ],
  sources: [FDA("PIMJETMI (pimicotinib) capsules — EMD Serono", "17b6ec50-69c8-4849-802d-cf0a6e425373", "2026-11-23"), ISMP_SRC, NEML_SRC],
  dose: { tagline: "CSF1R inhibitor for tenosynovial giant cell tumour — 50 mg once daily; monitor liver tests.",
    adult: [{ ind: "Tenosynovial giant cell tumour", text: "50 mg once daily.", calc: ["tgct"] }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("pritelivir", {
  inn: "Pritelivir", atc: "J05AX", cls: "HSV helicase–primase inhibitor", risk: "Standard",
  linked: ["aciclovir", "valaciclovir", "foscarnet"],
  forms: ["Tablets 100 mg [FDA]."],
  moa: "Inhibits the HSV helicase–primase complex [FDA].",
  pk: ["Half-life ~60 h [FDA]."],
  ind: { adult: ["Immunocompromised adults with mucocutaneous HSV lesions refractory to aciclovir, valaciclovir or famciclovir [FDA]."], paed: ["Not established [FDA]."] },
  adult: [["Refractory HSV", "400 mg (4 × 100 mg) on day 1, then 100 mg once daily until lesions heal [FDA]."], ["Acid reducers", "Avoid esomeprazole, rabeprazole, omeprazole/lansoprazole > 20 mg, pantoprazole > 40 mg; H2 blocker 12 h before or 2 h after; antacids 2 h apart [FDA]."], ["Missed dose", "If not taken until next day's dose time, take 2 tablets then [FDA]."]],
  paed: { tiers: ["Not established [FDA]."], transition: "Adults.", calcNote: "Loading then 100 mg daily." },
  adj: { renal: "No adjustment incl. severe impairment; dialysis not studied [FDA].", hepatic: "No adjustment Child-Pugh A/B; severe not studied [FDA]." },
  tox: { human: "No antidote [FDA].", animal: LD, manage: "Supportive [FDA]." },
  contra: ["None [FDA]."],
  ae: { common: ["Headache (> 5%) [FDA]."], serious: ["Resistance with reduced exposure (acid-reducing drugs) [FDA]"] },
  monitor: ["Lesion healing [UNVERIFIED-KNOWLEDGE]."],
  local: notBT(),
  calc: [
    { drug: "pritelivir", indication_id: "maint", label: "Refractory HSV — 100 mg once daily (after 400 mg day 1)", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 100, unit: "mg", per: "dose" }, interval_h: 24, divided_doses: 1, caps: { max_single: 400, max_daily: 400, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "tablet", strength: 100, unit: "mg", whole: true }], rounding: "Whole tablets", flags: ["Day 1: 400 mg loading", "Until lesions heal"], sources: ["FDA"] }
  ],
  sources: [FDA("HOVILPRI (pritelivir) tablets — Asahi Kasei", "7c1ab798-3544-48b3-a35f-b99f11ac9c9b", "2026-10-09"), NEML_SRC],
  dose: { tagline: "Helicase–primase inhibitor for aciclovir-refractory HSV in immunocompromised adults — 400 mg day 1, then 100 mg daily.",
    adult: [{ ind: "Refractory mucocutaneous HSV", text: "400 mg day 1, then 100 mg daily.", calc: ["maint"] }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("rebisufligene-etisparvovec", {
  inn: "Rebisufligene etisparvovec (-hopf)", atc: "A16AB", cls: "AAV gene therapy (SGSH) for MPS IIIA", risk: "Standard",
  linked: [],
  forms: ["Suspension for IV infusion 1.0 × 10¹³ vg/mL, 2 mL per vial [FDA]."],
  moa: "Delivers functional sulfamidase gene [UNVERIFIED-KNOWLEDGE].",
  pk: ["Single IV infusion with corticosteroid cover [FDA]."],
  ind: { adult: ["Not applicable [NEP]."], paed: ["Neurologic manifestations of MPS IIIA (Sanfilippo A) in children with preserved neurodevelopmental function [FDA]."] },
  adult: [["—", "Paediatric label [FDA]."]],
  paed: { tiers: ["3.0 × 10¹³ vg/kg as a single IV infusion [FDA].", "Corticosteroids from 1 day before infusion with taper per label [FDA].", "Check liver tests, platelets, PT and aPTT before infusion [FDA]."], transition: "Paediatric only.", calcNote: "vg/kg — label dosing." },
  adj: { other: "Watch for thrombotic microangiopathy [FDA]." },
  tox: { human: "Not described [NEP].", animal: LD, manage: "Not applicable [NEP]." },
  contra: ["None [FDA]."],
  ae: { common: ["Raised liver enzymes, vomiting, fever, low WBC, poor appetite, low platelets, nausea, raised amylase (≥ 5%) [FDA]."], serious: ["Hepatotoxicity; thrombocytopenia; TMA [FDA]"] },
  monitor: ["Liver enzymes/bilirubin until 2 weeks after steroid taper; platelets weekly × 4 weeks then monthly × 6 months [FDA]."],
  local: notBT(),
  calc: [],
  sources: [FDA("FAYUVI (rebisufligene etisparvovec-hopf) — Ultragenyx", "996fc33a-26d3-4fae-bd0c-a2edd7764539", "2026-10-01"), NEML_SRC],
  dose: { tagline: "One-time AAV gene therapy for Sanfilippo A (MPS IIIA) — 3.0 × 10¹³ vg/kg IV with steroid cover.",
    adult: [{ ind: "—", text: "Paediatric label." }],
    child: [{ ind: "MPS IIIA (preserved neurodevelopment)", text: "3.0 × 10¹³ vg/kg IV once." }] }
});

FDB_M("ribitol", {
  inn: "Ribitol", atc: "M09AX", cls: "Sugar alcohol substrate replacement (FKRP pathway)", risk: "Standard",
  linked: [],
  forms: ["Granules for oral solution 9 g and 12 g packets [FDA]."],
  moa: "Supplies substrate to restore α-dystroglycan glycosylation [UNVERIFIED-KNOWLEDGE].",
  pk: ["Short half-life; twice daily [FDA]."],
  ind: { adult: ["Limb-girdle muscular dystrophy type 2I/R9 in patients ≥ 30 kg [FDA]."], paed: ["Children ≥ 30 kg [FDA]."] },
  adult: [["30–50 kg", "9 g orally twice daily [FDA]."], ["> 50 kg", "12 g orally twice daily [FDA]."], ["Preparation", "Reconstitute granules before use; missed dose within 4 h, otherwise skip [FDA]."]],
  paed: { tiers: ["Same weight-based dosing from 30 kg [FDA]."], transition: "Same.", calcNote: "Two weight bands." },
  adj: { other: "None stated [FDA]." },
  tox: { human: "Not described [NEP].", animal: LD, manage: "Supportive [NEP]." },
  contra: ["None [FDA]."],
  ae: { common: ["Diarrhoea, abdominal pain, nausea, arthralgia, dyspepsia, influenza, flatulence (≥ 10%) [FDA]."], serious: [] },
  monitor: ["GI tolerance [UNVERIFIED-KNOWLEDGE]."],
  local: notBT(),
  calc: [
    { drug: "ribitol", indication_id: "w30", label: "LGMD R9, 30–50 kg — 9 g twice daily", route: "PO", population: pop(null, null, 30, 50),
      basis: "fixed", dose: { value: 9, unit: "g", per: "dose" }, interval_h: 12, divided_doses: 2, caps: { max_single: 9, max_daily: 18, unit: "g" }, weight_basis: "actual",
      formulations: [], rounding: "1 packet", flags: ["Reconstitute before use"], sources: ["FDA"] },
    { drug: "ribitol", indication_id: "w50", label: "LGMD R9, > 50 kg — 12 g twice daily", route: "PO", population: pop(null, null, 50.001, null),
      basis: "fixed", dose: { value: 12, unit: "g", per: "dose" }, interval_h: 12, divided_doses: 2, caps: { max_single: 12, max_daily: 24, unit: "g" }, weight_basis: "actual",
      formulations: [], rounding: "1 packet", flags: ["Reconstitute before use"], sources: ["FDA"] }
  ],
  sources: [FDA("WELGEMDA (ribitol) for oral solution — BridgeBio", "50260739-5e9d-4a53-b245-6ca348d49fbf", "2026-11-25"), NEML_SRC],
  dose: { tagline: "Substrate therapy for LGMD R9 (FKRP) — 9 g BD (30–50 kg) or 12 g BD (> 50 kg).",
    adult: [{ ind: "LGMD 2I/R9, 30–50 kg", text: "9 g BD.", calc: ["w30"] }, { ind: "LGMD 2I/R9, > 50 kg", text: "12 g BD.", calc: ["w50"] }],
    child: [{ ind: "≥ 30 kg", text: "Same weight-based dosing.", calc: ["w30", "w50"] }] }
});

FDB_M("rusfertide", {
  inn: "Rusfertide", atc: "B03XA", cls: "Hepcidin mimetic peptide", risk: "Standard",
  linked: ["hydroxycarbamide", "ruxolitinib"],
  forms: ["Powder for SC injection 9.5, 19, 28, 41, 54 mg vials [FDA]."],
  moa: "Mimics hepcidin, restricting iron available for red cell production [UNVERIFIED-KNOWLEDGE].",
  pk: ["Weekly SC [FDA]."],
  ind: { adult: ["Erythrocytosis in adults with polycythaemia vera [FDA]."], paed: ["Not established [FDA]."] },
  adult: [["Polycythaemia vera", "Start 19 mg SC once weekly; adjust within 9.5–108 mg weekly by efficacy/safety [FDA]."], ["High doses", "> 54 mg needs two injections; > 82 mg given on separate days (day 1 and day 4–5) [FDA]."]],
  paed: { tiers: ["Not established [FDA]."], transition: "Adults.", calcNote: "Titrated weekly dose." },
  adj: { preg: "Breastfeeding not recommended [FDA]." },
  tox: { human: "Not described [NEP].", animal: LD, manage: "Supportive [NEP]." },
  contra: ["None [FDA]."],
  ae: { common: ["Injection-site reactions (56%), anaemia (16%) [FDA]."], serious: ["New or worsening thrombocytosis [FDA]"] },
  monitor: ["CBC every 2–4 weeks after starting and dose changes [FDA]."],
  local: notBT(),
  calc: [
    { drug: "rusfertide", indication_id: "pv", label: "Polycythaemia vera — start 19 mg SC weekly (range 9.5–108 mg)", route: "SC", population: ADULT,
      basis: "fixed", dose: { value: 19, unit: "mg", per: "dose" }, interval_h: 168, divided_doses: 1, caps: { max_single: 54, unit: "mg" }, weight_basis: "NEP",
      formulations: [], rounding: "Vial strength", flags: ["Titrate 9.5–108 mg weekly", "> 54 mg = 2 injections; > 82 mg split across days"], sources: ["FDA"] }
  ],
  sources: [FDA("MIMRYLO (rusfertide) for injection — Takeda", "101aff01-31ed-4841-a8b6-0a5a8503189b", "2026-11-07"), NEML_SRC],
  dose: { tagline: "Hepcidin mimetic for PV erythrocytosis — 19 mg SC weekly, titrated 9.5–108 mg; watch platelets.",
    adult: [{ ind: "Polycythaemia vera", text: "Start 19 mg weekly; range 9.5–108 mg.", calc: ["pv"] }],
    child: [{ ind: "—", text: "Not established." }] }
});

/*NEXT*/
})();
