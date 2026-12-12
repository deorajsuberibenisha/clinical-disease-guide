/* Clinical Disease Guide — Drug monograph database, batch CU-79 (12 Dec 2026): atrasentan, brensocatib, olezarsen, plozasiran, rilzabrutinib.
   Sources: current FDA labels (DailyMed set IDs) — drugs missing from the WHO/NLM index; shown in the A–Z via fdbExtra.
   Same rules as js/fdb-a2.js. Uses FDB_M from js/fdb-a2.js (must load after it). */
(function () { // CU-79 scope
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
const HC = (t, pdf, rev) => ["HC-PM", t + " — Product Monograph, " + rev + " (Health Canada Drug Product Database)", pdf];

FDB_M("atrasentan", {
  inn: "Atrasentan", atc: "C09XX", cls: "Selective endothelin type A receptor antagonist", risk: "Standard",
  linked: ["sparsentan", "budesonide"],
  forms: ["Tablets 0.75 mg [FDA]."],
  moa: "Blocks endothelin-A receptors, reducing proteinuria [UNVERIFIED-KNOWLEDGE].",
  pk: ["Tmax ~0.5 h; steady state within 7 days [FDA]."],
  ind: { adult: ["Reduce proteinuria in adults with primary IgA nephropathy at risk of rapid progression (generally UPCR ≥ 1.5 g/g) — accelerated approval [FDA]."], paed: ["Not established [FDA]."] },
  adult: [["IgA nephropathy", "0.75 mg orally once daily with or without food; swallow whole [FDA]."], ["Before starting", "Exclude pregnancy [FDA]."]],
  paed: { tiers: ["Not established [FDA]."], transition: "Adults.", calcNote: "Fixed 0.75 mg." },
  adj: { preg: "Contraindicated — exclude pregnancy, effective contraception until 2 weeks after stopping; no breastfeeding [FDA].", other: "May decrease sperm counts [FDA]." },
  tox: { human: "Headache, vasodilation expected [FDA].", animal: LD, manage: "Supportive; dialysis unlikely to help [FDA]." },
  contra: ["Pregnancy [FDA].", "Hypersensitivity to atrasentan [FDA]."],
  ae: { common: ["Peripheral oedema, anaemia (≥ 5%) [FDA]."], serious: ["Embryo-fetal toxicity [FDA]", "Hepatotoxicity; fluid retention [FDA]"] },
  monitor: ["Pregnancy testing; liver tests; fluid status [FDA] [UNVERIFIED-KNOWLEDGE]."],
  local: notBT(),
  calc: [
    { drug: "atrasentan", indication_id: "adult", label: "IgA nephropathy — 0.75 mg once daily", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 0.75, unit: "mg", per: "dose" }, interval_h: 24, divided_doses: 1, caps: { max_single: 0.75, max_daily: 0.75, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "tablet", strength: 0.75, unit: "mg", whole: true }], rounding: "1 tablet", flags: ["Exclude pregnancy first"], sources: ["FDA"] }
  ],
  sources: [FDA("VANRAFIA (atrasentan) tablets — Novartis", "9a7e7f85-bfd0-44a0-beda-3bcfa8215c64", "2026-06-12"), NEML_SRC],
  dose: { tagline: "Endothelin-A blocker for IgA nephropathy proteinuria — 0.75 mg once daily; contraindicated in pregnancy.",
    boxedTitle: "Embryo-fetal toxicity",
    boxed: "VANRAFIA is contraindicated for use in pregnant patients; it may cause major birth defects based on animal data. Exclude pregnancy prior to initiation of treatment with VANRAFIA. Advise use of effective contraception before the initiation of treatment, during treatment, and for two weeks after discontinuation of treatment with VANRAFIA. Stop VANRAFIA as soon as possible if the patient becomes pregnant. [FDA]",
    adult: [{ ind: "Primary IgA nephropathy", text: "0.75 mg once daily.", calc: ["adult"] }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("brensocatib", {
  inn: "Brensocatib", atc: "R07AX", cls: "Dipeptidyl peptidase 1 (DPP1) inhibitor", risk: "Standard",
  linked: ["azithromycin"],
  forms: ["Tablets 10 mg, 25 mg [FDA]."],
  moa: "Inhibits DPP1, reducing activation of neutrophil serine proteases [UNVERIFIED-KNOWLEDGE].",
  pk: ["Greater than dose-proportional exposure 10 → 25 mg [FDA]."],
  ind: { adult: ["Non-cystic fibrosis bronchiectasis in patients ≥ 12 years [FDA]."], paed: ["From 12 years [FDA]."] },
  adult: [["Non-CF bronchiectasis", "10 mg or 25 mg orally once daily with or without food [FDA]."], ["Missed dose", "Take the next dose at the usual time; do not double [FDA]."]],
  paed: { tiers: ["≥ 12 years: same dosing [FDA]."], transition: "Same.", calcNote: "Fixed 10 or 25 mg." },
  adj: { preg: "No human data; malformations in rats at high exposure [FDA].", other: "Avoid live attenuated vaccines [FDA]." },
  tox: { human: "Not described [NEP].", animal: LD, manage: "Poison centre / toxicologist advice [FDA]." },
  contra: ["None [FDA]."],
  ae: { common: ["Upper respiratory infection, headache, rash, dry skin, hyperkeratosis, hypertension (≥ 2%) [FDA]."], serious: ["Dermatologic reactions; gingival/periodontal disease [FDA]"] },
  monitor: ["Skin; regular dental check-ups [FDA]."],
  local: notBT(),
  calc: [
    { drug: "brensocatib", indication_id: "ncfb", label: "Non-CF bronchiectasis (≥ 12 y) — 10 or 25 mg once daily", route: "PO", population: pop(144, null, null, null),
      basis: "fixed", dose: { value: 10, value_max: 25, unit: "mg", per: "dose" }, interval_h: 24, divided_doses: 1, caps: { max_single: 25, max_daily: 25, unit: "mg" }, weight_basis: "NEP",
      formulations: [], rounding: "10 mg or 25 mg tablet", flags: ["Either strength once daily"], sources: ["FDA"] }
  ],
  sources: [FDA("BRINSUPRI (brensocatib) tablets — Insmed", "b56986ae-e7db-421e-b622-a7f41e321f3d", "2026-03-16"), NEML_SRC],
  dose: { tagline: "First DPP1 inhibitor for non-CF bronchiectasis (≥ 12 y) — 10 or 25 mg once daily; watch skin and gums.",
    adult: [{ ind: "Non-CF bronchiectasis", text: "10 mg or 25 mg once daily.", calc: ["ncfb"] }],
    child: [{ ind: "≥ 12 years", text: "10 mg or 25 mg once daily.", calc: ["ncfb"] }] }
});

FDB_M("olezarsen", {
  inn: "Olezarsen (sodium)", atc: "C10AX", cls: "ApoC-III antisense oligonucleotide (GalNAc-conjugated)", risk: "Standard",
  linked: ["plozasiran", "volanesorsen", "icosapent-ethyl", "fenofibrate"],
  forms: ["Autoinjector 50 mg/0.8 mL and 80 mg/0.8 mL [FDA]."],
  moa: "Reduces hepatic apoC-III synthesis, lowering triglycerides [FDA].",
  pk: ["Monthly SC [FDA]."],
  ind: { adult: ["Adjunct to diet: familial chylomicronaemia syndrome (FCS) [FDA].", "Severe hypertriglyceridaemia (TG ≥ 500 mg/dL) to reduce TG and acute pancreatitis risk [FDA]."], paed: ["Not established [FDA]."] },
  adult: [["FCS", "80 mg SC once monthly [FDA]."], ["Severe hypertriglyceridaemia", "50 mg SC once monthly; may increase to 80 mg monthly if tolerated and more TG reduction needed [FDA]."], ["Sites", "Abdomen or front of thigh; back of upper arm if given by another person [FDA]."]],
  paed: { tiers: ["Not established [FDA]."], transition: "Adults.", calcNote: "Fixed monthly dose." },
  adj: { hepatic: "Consider liver enzymes before starting/increasing; consider dose change for persistent rises [FDA]." },
  tox: { human: "Not described [NEP].", animal: LD, manage: "Supportive [NEP]." },
  contra: ["History of serious hypersensitivity to olezarsen or excipients [FDA]."],
  ae: { common: ["Injection-site reactions, decreased platelets, arthralgia (FCS) [FDA]."], serious: ["Hypersensitivity incl. bronchospasm [FDA]", "Liver enzyme rise and hepatic fat [FDA]"] },
  monitor: ["Triglycerides within 3 months; liver enzymes [FDA]."],
  local: notBT(),
  calc: [
    { drug: "olezarsen", indication_id: "fcs", label: "FCS — 80 mg SC monthly", route: "SC", population: ADULT,
      basis: "fixed", dose: { value: 80, unit: "mg", per: "dose" }, interval_h: null, divided_doses: 1, caps: { max_single: 80, unit: "mg" }, weight_basis: "NEP",
      formulations: [], rounding: "1 autoinjector", flags: ["Once monthly"], sources: ["FDA"] },
    { drug: "olezarsen", indication_id: "shtg", label: "Severe hypertriglyceridaemia — 50 mg SC monthly (may increase to 80 mg)", route: "SC", population: ADULT,
      basis: "fixed", dose: { value: 50, unit: "mg", per: "dose" }, interval_h: null, divided_doses: 1, caps: { max_single: 80, unit: "mg" }, weight_basis: "NEP",
      formulations: [], rounding: "1 autoinjector", flags: ["Once monthly", "Increase to 80 mg if tolerated and needed"], sources: ["FDA"] }
  ],
  sources: [FDA("TRYNGOLZA (olezarsen) injection — Ionis", "0f51aa8e-8475-8cf9-e063-6394a90a6848", "2026-07-03"), NEML_SRC],
  dose: { tagline: "ApoC-III antisense for FCS (80 mg monthly) and severe hypertriglyceridaemia (50 mg monthly, up to 80 mg).",
    adult: [{ ind: "Familial chylomicronaemia syndrome", text: "80 mg SC monthly.", calc: ["fcs"] }, { ind: "Severe hypertriglyceridaemia", text: "50 mg SC monthly; may increase to 80 mg.", calc: ["shtg"] }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("plozasiran", {
  inn: "Plozasiran", atc: "C10AX", cls: "ApoC-III small interfering RNA (siRNA)", risk: "Standard",
  linked: ["olezarsen", "volanesorsen"],
  forms: ["Pre-filled syringe 25 mg/0.5 mL [FDA]."],
  moa: "Silences hepatic APOC3 mRNA, lowering triglycerides [FDA].",
  pk: ["Linear PK 10–100 mg; Tmax ~6 h; 78% protein bound [FDA]."],
  ind: { adult: ["Adjunct to diet to reduce triglycerides in adults with familial chylomicronaemia syndrome [FDA]."], paed: ["Not established [FDA]."] },
  adult: [["FCS", "25 mg SC once every 3 months, with a low-fat diet (≤ 20 g fat/day) [FDA]."]],
  paed: { tiers: ["Not established [FDA]."], transition: "Adults.", calcNote: "Fixed 25 mg every 3 months." },
  adj: { preg: "Insufficient data; FCS raises pancreatitis risk in pregnancy [FDA]." },
  tox: { human: "Not described [NEP].", animal: LD, manage: "Supportive [NEP]." },
  contra: ["None [FDA]."],
  ae: { common: ["Hyperglycaemia, headache, nausea, injection-site reaction (≥ 10%) [FDA]."], serious: [] },
  monitor: ["Triglycerides; glucose [FDA] [UNVERIFIED-KNOWLEDGE]."],
  local: notBT(),
  calc: [
    { drug: "plozasiran", indication_id: "fcs", label: "FCS — 25 mg SC every 3 months", route: "SC", population: ADULT,
      basis: "fixed", dose: { value: 25, unit: "mg", per: "dose" }, interval_h: null, divided_doses: 1, caps: { max_single: 25, unit: "mg" }, weight_basis: "NEP",
      formulations: [], rounding: "1 syringe", flags: ["Every 3 months", "Low-fat diet ≤ 20 g/day"], sources: ["FDA"] }
  ],
  sources: [FDA("REDEMPLO (plozasiran) injection — Arrowhead", "7fd37993-f85a-4af1-8bbe-133299f226ed", "2026-08-25"), NEML_SRC],
  dose: { tagline: "ApoC-III siRNA for familial chylomicronaemia — 25 mg SC every 3 months with a ≤ 20 g/day fat diet.",
    adult: [{ ind: "Familial chylomicronaemia syndrome", text: "25 mg SC every 3 months.", calc: ["fcs"] }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("rilzabrutinib", {
  inn: "Rilzabrutinib", atc: "B02BX", cls: "Bruton tyrosine kinase (BTK) inhibitor (reversible covalent)", risk: "Standard",
  linked: ["eltrombopag", "romiplostim", "fostamatinib"],
  forms: ["Tablets 400 mg [FDA]."],
  moa: "Inhibits BTK, reducing antibody-mediated platelet destruction [UNVERIFIED-KNOWLEDGE].",
  pk: ["Steady state within 3 days [FDA]."],
  ind: { adult: ["Persistent or chronic immune thrombocytopenia (ITP) in adults with insufficient response to previous treatment [FDA]."], paed: ["Not established [FDA]."] },
  adult: [["ITP", "400 mg orally twice daily, swallowed whole, with or without food (food may help GI symptoms) [FDA]."], ["Antacids / H2 blockers", "Take rilzabrutinib ≥ 2 h before them [FDA]."], ["Missed dose", "Take the same day if ≥ 2 h before the next dose [FDA]."]],
  paed: { tiers: ["Not established [FDA]."], transition: "Adults.", calcNote: "Fixed 400 mg BD." },
  adj: { renal: "Avoid in severe renal impairment [FDA].", hepatic: "Avoid in moderate or severe hepatic impairment [FDA].", preg: "May cause fetal harm — effective contraception; no breastfeeding [FDA]." },
  tox: { human: "Not described [NEP].", animal: LD, manage: "Symptomatic [FDA]." },
  contra: ["None [FDA]."],
  ae: { common: ["Diarrhoea, nausea, headache, abdominal pain, COVID-19 (≥ 10%) [FDA]."], serious: ["Serious infections [FDA]", "Hepatotoxicity incl. drug-induced liver injury [FDA]"] },
  monitor: ["Bilirubin and transaminases at baseline and as indicated; pregnancy status; infections [FDA]."],
  local: notBT(),
  calc: [
    { drug: "rilzabrutinib", indication_id: "itp", label: "Chronic ITP — 400 mg twice daily", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 400, unit: "mg", per: "dose" }, interval_h: 12, divided_doses: 2, caps: { max_single: 400, max_daily: 800, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "tablet", strength: 400, unit: "mg", whole: true }], rounding: "1 tablet",
      renal_note: "Avoid in severe renal impairment [FDA].", flags: ["Swallow whole", "≥ 2 h before antacids/H2 blockers"], sources: ["FDA"] }
  ],
  sources: [FDA("WAYRILZ (rilzabrutinib) tablets — Genzyme/Sanofi", "95ffd367-9b0c-4f75-8487-5d8f3c0a5ad0", "2025-08-26"), NEML_SRC],
  dose: { tagline: "BTK inhibitor for chronic ITP — 400 mg twice daily; watch infections and liver tests.",
    adult: [{ ind: "Persistent/chronic ITP", text: "400 mg BD.", calc: ["itp"] }],
    child: [{ ind: "—", text: "Not established." }] }
});

/*NEXT*/
})();
