/* Clinical Disease Guide — Drug monograph database, batch CU-80 (12 Dec 2026): orforglipron, elamipretide, ensartinib, dordaviprone, telisotuzumab vedotin.
   Sources: current FDA labels (DailyMed set IDs) — drugs missing from the WHO/NLM index; shown in the A–Z via fdbExtra.
   Same rules as js/fdb-a2.js. Uses FDB_M from js/fdb-a2.js (must load after it). */
(function () { // CU-80 scope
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

const ONC = "High-alert — antineoplastic agents are on the ISMP list of high-alert medications [ISMP]";
FDB_M("orforglipron", {
  inn: "Orforglipron", atc: "A10BJ", cls: "Oral non-peptide GLP-1 receptor agonist", risk: "Standard",
  linked: ["semaglutide", "tirzepatide", "liraglutide"],
  forms: ["Tablets 0.8, 2.5, 5.5, 9, 14.5 and 17.2 mg [FDA]."],
  moa: "Small-molecule GLP-1 receptor agonist (appetite reduction) [UNVERIFIED-KNOWLEDGE].",
  pk: ["Steady state after ~1 week of daily dosing [FDA]."],
  ind: { adult: ["Weight reduction and long-term maintenance with diet and activity in adults with obesity, or overweight with ≥ 1 weight-related comorbidity [FDA]."], paed: ["Not established [FDA]."] },
  adult: [["Escalation", "0.8 mg once daily; after ≥ 30 days 2.5 mg; after ≥ 30 days 5.5 mg; then may step to 9, 14.5 or 17.2 mg at ≥ 30-day intervals by response/tolerability [FDA]."], ["Maximum", "17.2 mg once daily; one tablet per day only; swallow whole, with or without food [FDA]."]],
  paed: { tiers: ["Not established [FDA]."], transition: "Adults.", calcNote: "Monthly titration — no calculator." },
  adj: { hepatic: "Not recommended in severe hepatic impairment [FDA].", preg: "May cause fetal harm — stop when pregnancy is recognised [FDA].", other: "Oral contraceptives: add barrier method for 30 days after starting and after each dose increase [FDA]." },
  tox: { human: "Supportive care; observe according to half-life [FDA].", animal: LD, manage: "Poison centre/toxicologist [FDA]." },
  contra: ["Personal or family history of medullary thyroid carcinoma or MEN 2 [FDA].", "Serious hypersensitivity to orforglipron [FDA]."],
  ae: { common: ["Nausea, vomiting, diarrhoea, constipation [FDA] [UNVERIFIED-KNOWLEDGE]."], serious: ["Acute pancreatitis [FDA]", "Severe GI reactions; AKI from volume depletion [FDA]", "Hypoglycaemia with insulin/secretagogues; hypersensitivity [FDA]"] },
  monitor: ["Weight; renal function if GI losses [FDA]."],
  local: notBT(),
  calc: [],
  sources: [FDA("FOUNDAYO (orforglipron) tablets — Eli Lilly", "8ac446c5-feba-474f-a103-23facb9b5c62", "2026-07-29"), NEML_SRC],
  dose: { tagline: "Oral GLP-1 agonist for obesity — 0.8 mg daily, step up every ≥ 30 days to 5.5 mg and up to 17.2 mg.",
    boxedTitle: "Risk of thyroid C-cell tumors",
    boxed: "In products with glucagon-like peptide-1 (GLP-1) receptor agonist activity that are pharmacologically active in rats and mice, rodent thyroid C-cell tumors (adenomas and carcinomas) have been observed at clinically relevant exposures and are considered GLP-1 receptor-dependent effects in rodents. Orforglipron is not pharmacologically active in rats or mice and did not produce tumors in rodents. While orforglipron is pharmacologically active at the human GLP-1 receptor, the human relevance of GLP-1 receptor-dependent thyroid C-cell tumors observed in rodents has not been determined. FOUNDAYO is contraindicated in patients with a personal or family history of medullary thyroid carcinoma (MTC) or in patients with Multiple Endocrine Neoplasia syndrome type 2 (MEN 2). Counsel patients regarding the potential risk for MTC with the use of FOUNDAYO and inform them of symptoms of thyroid tumors (e.g., a mass in the neck, dysphagia, dyspnea, persistent hoarseness). Routine monitoring of serum calcitonin or using thyroid ultrasound is of uncertain value for early detection of MTC in patients treated with FOUNDAYO. [FDA]",
    adult: [{ ind: "Obesity / overweight with comorbidity", text: "Start 0.8 mg daily; titrate monthly to 5.5–17.2 mg daily." }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("elamipretide", {
  inn: "Elamipretide (hydrochloride)", atc: "C01EB", cls: "Mitochondrial cardiolipin-binding peptide", risk: "Standard",
  linked: [],
  forms: ["Injection 280 mg/3.5 mL (80 mg/mL) vial; contains benzyl alcohol [FDA]."],
  moa: "Binds cardiolipin in the inner mitochondrial membrane [FDA].",
  pk: ["SC bioavailability ~92%; Tmax 0.5–1 h [FDA]."],
  ind: { adult: ["Improve muscle strength in Barth syndrome, weight ≥ 30 kg — accelerated approval [FDA]."], paed: ["Children ≥ 30 kg [FDA]."] },
  adult: [["Barth syndrome (≥ 30 kg)", "40 mg SC once daily at the same time [FDA]."], ["Adults eGFR < 30 not on dialysis", "20 mg SC once daily; no recommendation on dialysis [FDA]."], ["Missed dose", "Skip; do not double [FDA]."]],
  paed: { tiers: ["≥ 30 kg: 40 mg SC daily [FDA].", "No renal dosing data in children [FDA]."], transition: "Same.", calcNote: "Fixed 40 mg; kidney band in adults." },
  adj: { renal: "Adults eGFR < 30 (not on dialysis): 20 mg daily [FDA].", other: "Not for neonates (benzyl alcohol); not for IV use [FDA]." },
  tox: { human: "Histamine-like: low BP, presyncope [FDA].", animal: LD, manage: "Interrupt; standard care [FDA]." },
  contra: ["Serious hypersensitivity to elamipretide or excipients [FDA]."],
  ae: { common: ["Injection-site reactions [FDA]."], serious: ["Hypersensitivity [FDA]"] },
  monitor: ["Injection sites; renal function [UNVERIFIED-KNOWLEDGE]."],
  local: notBT(),
  calc: [
    { drug: "elamipretide", indication_id: "barth", label: "Barth syndrome (≥ 30 kg) — 40 mg SC once daily", route: "SC", population: pop(null, null, 30, null),
      basis: "fixed", dose: { value: 40, unit: "mg", per: "dose" }, interval_h: 24, divided_doses: 1, caps: { max_single: 40, max_daily: 40, unit: "mg" }, weight_basis: "actual",
      formulations: [{ form: "vial", strength: 80, unit: "mg/mL" }], rounding: "Nearest 0.05 mL",
      renal: [{ crcl_min: 0, crcl_max: 29.999, action: "reduce_dose", set_value: 20, note: "eGFR under 30 (adults, not on dialysis): 20 mg daily" }],
      flags: ["Same time daily", "Kidney band is for adults; eGFR in label"], sources: ["FDA"] }
  ],
  sources: [FDA("FORZINITY (elamipretide) injection — Stealth BioTherapeutics", "146bf34c-76f2-48db-ac07-fb29cce2cd75", "2026-11-06"), NEML_SRC],
  dose: { tagline: "Cardiolipin binder for Barth syndrome (≥ 30 kg) — 40 mg SC daily; 20 mg if adult eGFR < 30.",
    adult: [{ ind: "Barth syndrome", text: "40 mg SC once daily.", calc: ["barth"] }],
    child: [{ ind: "Barth syndrome (≥ 30 kg)", text: "40 mg SC once daily.", calc: ["barth"] }] }
});

FDB_M("ensartinib", {
  inn: "Ensartinib", atc: "L01ED", cls: "ALK tyrosine kinase inhibitor", risk: ONC,
  linked: ["alectinib", "lorlatinib", "brigatinib", "crizotinib"],
  forms: ["Capsules 25 mg, 100 mg (contain tartrazine) [FDA]."],
  moa: "Inhibits anaplastic lymphoma kinase [UNVERIFIED-KNOWLEDGE].",
  pk: ["Tmax ~3 h; steady state in 15 days (accumulation 2.7×) [FDA]."],
  ind: { adult: ["ALK-positive locally advanced or metastatic NSCLC not previously treated with an ALK inhibitor [FDA]."], paed: ["Not established [FDA]."] },
  adult: [["ALK+ NSCLC", "225 mg orally once daily with or without food until progression or toxicity; swallow whole [FDA]."], ["Before starting", "Liver tests and fasting glucose [FDA]."]],
  paed: { tiers: ["Not established [FDA]."], transition: "Adults.", calcNote: "Fixed 225 mg." },
  adj: { hepatic: "Avoid in severe hepatic impairment [FDA].", preg: "Can cause fetal harm; no breastfeeding [FDA]." },
  tox: { human: "Not described [NEP].", animal: LD, manage: "Supportive [NEP]." },
  contra: ["Severe hypersensitivity to ensartinib, tartrazine (FD&C Yellow No. 5) or components [FDA]."],
  ae: { common: ["Rash, pruritus, transaminase rise, constipation, oedema [FDA] [UNVERIFIED-KNOWLEDGE]."], serious: ["ILD/pneumonitis — stop permanently [FDA]", "Hepatotoxicity; dermatologic reactions; bradycardia; hyperglycaemia; visual disturbance; CPK rise [FDA]"] },
  monitor: ["Liver tests, glucose, heart rate, skin, vision, CPK [FDA]."],
  local: notBT(),
  calc: [
    { drug: "ensartinib", indication_id: "nsclc", label: "ALK+ NSCLC — 225 mg once daily", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 225, unit: "mg", per: "dose" }, interval_h: 24, divided_doses: 1, caps: { max_single: 225, max_daily: 225, unit: "mg" }, weight_basis: "NEP",
      formulations: [], rounding: "2 × 100 mg + 1 × 25 mg capsules", flags: ["Swallow whole"], sources: ["FDA"] }
  ],
  sources: [FDA("ENSACOVE (ensartinib) capsules — Xcovery", "1e1b2f79-678a-472a-b924-66909c8a4b2e", "2026-02-17"), ISMP_SRC, NEML_SRC],
  dose: { tagline: "ALK inhibitor for first-line ALK+ NSCLC — 225 mg once daily; watch for pneumonitis and liver injury.",
    adult: [{ ind: "ALK+ NSCLC", text: "225 mg once daily.", calc: ["nsclc"] }],
    child: [{ ind: "—", text: "Not established." }] }
});

const DORD = (id, lab, w1, w2, d) => ({ drug: "dordaviprone", indication_id: id, label: lab, route: "PO", population: pop(12, 215, w1, w2),
  basis: "fixed", dose: { value: d, unit: "mg", per: "dose" }, interval_h: 168, divided_doses: 1, caps: { max_single: d, unit: "mg" }, weight_basis: "actual",
  formulations: [{ form: "capsule", strength: 125, unit: "mg", whole: true }], rounding: "Whole 125 mg capsules", flags: ["Once weekly, empty stomach (1 h before or 3 h after food)", "ECG and electrolytes"], sources: ["FDA"] });
FDB_M("dordaviprone", {
  inn: "Dordaviprone", atc: "L01XX", cls: "Imipridone (mitochondrial ClpP protease activator / DRD2 antagonist)", risk: ONC,
  linked: [],
  forms: ["Capsules 125 mg [FDA]."],
  moa: "Protease activator [FDA].",
  pk: ["Dose-proportional; no accumulation with weekly dosing [FDA]."],
  ind: { adult: ["Diffuse midline glioma with H3 K27M mutation, progressive after prior therapy (≥ 1 year) — accelerated approval [FDA]."], paed: ["From 1 year, weight-based [FDA]."] },
  adult: [["Adults", "625 mg orally once weekly on an empty stomach until progression or toxicity [FDA]."], ["Reductions", "Adults / ≥ 52.5 kg: 500 mg, then 375 mg weekly [FDA]."]],
  paed: { tiers: ["10–< 12.5 kg 125 mg; 12.5–< 27.5 kg 250 mg; 27.5–< 42.5 kg 375 mg; 42.5–< 52.5 kg 500 mg; ≥ 52.5 kg 625 mg — once weekly [FDA]."], transition: "≥ 52.5 kg: adult dose.", calcNote: "Weight bands for children; fixed adult dose." },
  adj: { preg: "Can cause fetal harm; no breastfeeding [FDA]." },
  tox: { human: "Not described [NEP].", animal: LD, manage: "Supportive [NEP]." },
  contra: ["None [FDA]."],
  ae: { common: ["Fatigue, headache, vomiting, nausea, musculoskeletal pain (≥ 20%) [FDA]."], serious: ["QTc prolongation (concentration-dependent) [FDA]", "Hypersensitivity/anaphylaxis [FDA]"] },
  monitor: ["ECG and electrolytes before and during treatment [FDA]."],
  local: notBT(),
  calc: [
    { drug: "dordaviprone", indication_id: "adult", label: "H3 K27M glioma, adults — 625 mg once weekly", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 625, unit: "mg", per: "dose" }, interval_h: 168, divided_doses: 1, caps: { max_single: 625, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "capsule", strength: 125, unit: "mg", whole: true }], rounding: "5 × 125 mg capsules", flags: ["Once weekly, empty stomach", "ECG and electrolytes"], sources: ["FDA"] },
    DORD("p10", "Children 10–< 12.5 kg — 125 mg weekly", 10, 12.499, 125),
    DORD("p12", "Children 12.5–< 27.5 kg — 250 mg weekly", 12.5, 27.499, 250),
    DORD("p27", "Children 27.5–< 42.5 kg — 375 mg weekly", 27.5, 42.499, 375),
    DORD("p42", "Children 42.5–< 52.5 kg — 500 mg weekly", 42.5, 52.499, 500),
    DORD("p52", "Children ≥ 52.5 kg — 625 mg weekly", 52.5, null, 625)
  ],
  sources: [FDA("MODEYSO (dordaviprone) capsules — Jazz", "ad45b43e-fdef-47ad-9c34-055b41bdc576", "2026-01-09"), ISMP_SRC, NEML_SRC],
  dose: { tagline: "Weekly oral imipridone for H3 K27M diffuse midline glioma — adults 625 mg; children 125–625 mg by weight; ECG monitoring.",
    adult: [{ ind: "H3 K27M diffuse midline glioma", text: "625 mg once weekly.", calc: ["adult"] }],
    child: [{ ind: "10–< 12.5 kg", text: "125 mg weekly.", calc: ["p10"] }, { ind: "12.5–< 27.5 kg", text: "250 mg weekly.", calc: ["p12"] }, { ind: "27.5–< 42.5 kg", text: "375 mg weekly.", calc: ["p27"] }, { ind: "42.5–< 52.5 kg", text: "500 mg weekly.", calc: ["p42"] }, { ind: "≥ 52.5 kg", text: "625 mg weekly.", calc: ["p52"] }] }
});

FDB_M("telisotuzumab-vedotin", {
  inn: "Telisotuzumab vedotin", atc: "L01FX", cls: "c-Met-directed antibody–drug conjugate (MMAE)", risk: ONC,
  linked: ["docetaxel"],
  forms: ["Powder for infusion 20 mg and 100 mg vials [FDA]."],
  moa: "Delivers MMAE to c-Met-overexpressing tumour cells [UNVERIFIED-KNOWLEDGE].",
  pk: ["Exposure dose-proportional 1.2–3.3 mg/kg [FDA]."],
  ind: { adult: ["Non-squamous NSCLC with high c-Met overexpression (≥ 50% cells 3+) after prior systemic therapy — accelerated approval [FDA]."], paed: ["Not established [FDA]."] },
  adult: [["NSCLC", "1.9 mg/kg IV over 30 min every 2 weeks (max 190 mg for ≥ 100 kg) until progression or toxicity [FDA]."], ["Reductions", "1.6 → 1.3 → 1 mg/kg every 2 weeks, then stop [FDA]."]],
  paed: { tiers: ["Not established [FDA]."], transition: "Adults.", calcNote: "mg/kg with 190 mg cap." },
  adj: { hepatic: "Avoid in moderate or severe hepatic impairment [FDA].", preg: "Can cause fetal harm; may impair fertility [FDA]." },
  tox: { human: "Not described [NEP].", animal: LD, manage: "Supportive [NEP]." },
  contra: ["None [FDA]."],
  ae: { common: ["Peripheral neuropathy, fatigue, decreased appetite, peripheral oedema (≥ 20%) [FDA]."], serious: ["ILD/pneumonitis (can be fatal) [FDA]", "Ocular surface disorders; infusion reactions [FDA]"] },
  monitor: ["Neuropathy, respiratory symptoms, vision [FDA]."],
  local: notBT(),
  calc: [
    { drug: "telisotuzumab-vedotin", indication_id: "nsclc", label: "c-Met-high NSCLC — 1.9 mg/kg IV every 2 weeks (max 190 mg)", route: "IV", population: ADULT,
      basis: "mg_per_kg", dose: { value: 1.9, unit: "mg", per: "dose" }, interval_h: 336, divided_doses: 1, caps: { max_single: 190, unit: "mg" }, weight_basis: "actual",
      formulations: [], rounding: "Nearest 1 mg", flags: ["Over 30 min", "Every 2 weeks"], sources: ["FDA"] }
  ],
  sources: [FDA("EMRELIS (telisotuzumab vedotin-tllv) for injection — AbbVie", "bc04f980-3957-4e35-ab81-8ec2ffe87215", "2025-05-25"), ISMP_SRC, NEML_SRC],
  dose: { tagline: "c-Met ADC for previously treated c-Met-high non-squamous NSCLC — 1.9 mg/kg IV every 2 weeks (max 190 mg).",
    adult: [{ ind: "c-Met-high NSCLC", text: "1.9 mg/kg every 2 weeks, max 190 mg.", calc: ["nsclc"] }],
    child: [{ ind: "—", text: "Not established." }] }
});

/*NEXT*/
})();
