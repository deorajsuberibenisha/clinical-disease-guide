/* Clinical Disease Guide — Drug monograph database, batch CU-100 (13 Dec 2026): see FDB_M records below — current FDA labels (DailyMed set IDs).
   Sources: current FDA labels (DailyMed set IDs) — fixed-dose combination products; shown in the A–Z via fdbExtra.
   Same rules as js/fdb-a2.js. Uses FDB_M from js/fdb-a2.js (must load after it). */
(function () { // CU-100 scope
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

const OPI = "High-alert — opioids are on the ISMP list of high-alert medications [ISMP]";
const INS = "High-alert — insulin is on the ISMP list of high-alert medications [ISMP]";
const COMBO = "Fixed-dose combination — see the single-ingredient monographs for full detail of each component.";

FDB_M("insulin-isophane-regular-70-30", {
  inn: "Insulin human isophane (NPH) 70% + insulin human regular 30% (premixed)", atc: "A10AD01", cls: "Premixed human insulin (intermediate + short-acting)", risk: INS,
  linked: ["insulin-human", "insulin-lispro-protamine-mix", "insulin-aspart-protamine-mix"],
  forms: ["Suspension 100 units/mL: 10 mL vial, 3 mL KwikPen [FDA]."],
  moa: "Fixed 70:30 mix of NPH (basal) and regular (prandial) human insulin [FDA].",
  pk: ["Inject 30–45 min before a meal; basal and prandial parts cannot be adjusted separately [FDA]."],
  ind: { adult: ["Improve glycaemic control in adults with diabetes mellitus [FDA]."], paed: ["Not established [FDA]."] },
  adult: [["Dosing", "SC 30–45 min before a meal, usually twice daily; dose individualised by glucose monitoring [FDA]."], ["Never IV or in an insulin pump", "Suspension — SC only [UNVERIFIED-KNOWLEDGE]."], ["Mixing", "Roll/invert until uniformly cloudy before each dose [UNVERIFIED-KNOWLEDGE]."]],
  paed: { tiers: ["Not established [FDA]."], transition: "Adults.", calcNote: "Units individualised; no calculator." },
  adj: { renal: "Higher hypoglycaemia risk — adjust more often [FDA].", hepatic: "Higher hypoglycaemia risk [UNVERIFIED-KNOWLEDGE]." },
  tox: { human: "Hypoglycaemia, hypokalaemia [FDA].", animal: LD, manage: "Oral or IV glucose, glucagon; monitor potassium [UNVERIFIED-KNOWLEDGE]." },
  contra: ["During hypoglycaemia [FDA].", "Hypersensitivity to the product [FDA]."],
  ae: { common: ["Hypoglycaemia, weight gain, injection-site reactions, lipodystrophy [FDA]."], serious: ["Severe hypoglycaemia incl. from medication errors [FDA]", "Hypokalaemia; hypersensitivity [FDA]"] },
  monitor: ["Blood glucose, HbA1c, potassium where at risk [FDA]."],
  local: notBT(),
  calc: [],
  sources: [FDA("HUMULIN 70/30 (human insulin isophane and regular) — Eli Lilly", "e245e0c5-b2d6-418b-baa4-1c3324292885", "2026-06-17"), ISMP_SRC, NEML_SRC],
  dose: { tagline: "Premixed human insulin 70/30 — SC 30–45 min before meals, usually twice daily; high-alert, never IV.",
    adult: [{ ind: "Diabetes mellitus", text: "Individualised units SC twice daily before meals." }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("insulin-lispro-protamine-mix", {
  inn: "Insulin lispro protamine 75% + insulin lispro 25% (premixed)", atc: "A10AD04", cls: "Premixed rapid-acting insulin analogue", risk: INS,
  linked: ["insulin-lispro", "insulin-isophane-regular-70-30", "insulin-aspart-protamine-mix"],
  forms: ["Suspension 100 units/mL (Mix75/25; Mix50/50 also marketed): 10 mL vial, 3 mL KwikPen [FDA]."],
  moa: "Protaminated lispro (intermediate) plus free lispro (rapid) [FDA].",
  pk: ["Inject within 15 min before a meal [FDA]."],
  ind: { adult: ["Improve glycaemic control in adults with diabetes mellitus [FDA]."], paed: ["Not established [FDA]."] },
  adult: [["Dosing", "SC within 15 min before a meal, typically twice daily (each dose covers 2 meals or a meal and a snack) [FDA]."], ["Switching insulin", "A different dose may be needed; monitor closely [FDA]."]],
  paed: { tiers: ["Not established [FDA]."], transition: "Adults.", calcNote: "Units individualised; no calculator." },
  adj: { renal: "Higher hypoglycaemia risk — adjust more often [FDA]." },
  tox: { human: "Hypoglycaemia, hypokalaemia [FDA].", animal: LD, manage: "Glucose, glucagon; potassium [UNVERIFIED-KNOWLEDGE]." },
  contra: ["During hypoglycaemia [FDA].", "Hypersensitivity to the product [FDA]."],
  ae: { common: ["Hypoglycaemia, injection-site reactions, lipodystrophy, weight gain [FDA]."], serious: ["Severe hypoglycaemia [FDA]", "Hypokalaemia; hypersensitivity [FDA]"] },
  monitor: ["Blood glucose, HbA1c [FDA]."],
  local: notBT(),
  calc: [],
  sources: [FDA("HUMALOG MIX75/25 (insulin lispro protamine and insulin lispro) — Eli Lilly", "c73da51a-1899-45ad-b6cf-9c52c36a25dd", "2026-06-16"), ISMP_SRC, NEML_SRC],
  dose: { tagline: "Premixed lispro 75/25 — SC within 15 min before meals, usually twice daily; high-alert.",
    adult: [{ ind: "Diabetes mellitus", text: "Individualised units SC twice daily, ≤ 15 min before meals." }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("insulin-aspart-protamine-mix", {
  inn: "Insulin aspart protamine 70% + insulin aspart 30% (premixed)", atc: "A10AD05", cls: "Premixed rapid-acting insulin analogue", risk: INS,
  linked: ["insulin-aspart", "insulin-isophane-regular-70-30", "insulin-lispro-protamine-mix"],
  forms: ["Suspension 100 units/mL: 10 mL vial, 3 mL FlexPen [FDA]."],
  moa: "Protaminated aspart (intermediate) plus free aspart (rapid) [FDA].",
  pk: ["Inject within 15 min before a meal (type 1); type 2 within 15 min before or after [UNVERIFIED-KNOWLEDGE]."],
  ind: { adult: ["Improve glycaemic control in adults with diabetes mellitus [FDA]."], paed: ["Not established [FDA]."] },
  adult: [["Dosing", "SC, typically twice daily (each dose covers 2 meals or a meal and a snack); individualise by glucose monitoring [FDA]."], ["Not for IV use or insulin pumps", "Suspension [UNVERIFIED-KNOWLEDGE]."]],
  paed: { tiers: ["Not established [FDA]."], transition: "Adults.", calcNote: "Units individualised; no calculator." },
  adj: { renal: "Higher hypoglycaemia risk — adjust more often [FDA]." },
  tox: { human: "Hypoglycaemia, hypokalaemia [FDA].", animal: LD, manage: "Glucose, glucagon; potassium [UNVERIFIED-KNOWLEDGE]." },
  contra: ["During hypoglycaemia [FDA].", "Hypersensitivity to the product or excipients [FDA]."],
  ae: { common: ["Hypoglycaemia, injection-site reactions, lipodystrophy, weight gain [FDA]."], serious: ["Severe hypoglycaemia [FDA]", "Hypokalaemia; hypersensitivity [FDA]"] },
  monitor: ["Blood glucose, HbA1c [FDA]."],
  local: notBT(),
  calc: [],
  sources: [FDA("NOVOLOG MIX 70/30 (insulin aspart protamine and insulin aspart) — Novo Nordisk", "ead74453-dd15-4836-8ad6-5b14ac168d02", "2026-12-04"), ISMP_SRC, NEML_SRC],
  dose: { tagline: "Premixed aspart 70/30 — SC usually twice daily with meals; high-alert, never IV.",
    adult: [{ ind: "Diabetes mellitus", text: "Individualised units SC twice daily." }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("ipratropium-salbutamol", {
  inn: "Ipratropium bromide + salbutamol (albuterol)", atc: "R03AL02", cls: "Short-acting antimuscarinic + short-acting β2-agonist (inhaled)", risk: "Standard",
  linked: ["ipratropium-bromide", "salbutamol"],
  forms: ["Soft-mist inhaler (Respimat) 20 mcg ipratropium / 100 mcg salbutamol per actuation [FDA].", "Nebuliser solution 0.5 mg / 2.5 mg (3 mg salbutamol sulfate) in 3 mL — also marketed [UNVERIFIED-KNOWLEDGE]."],
  moa: "Muscarinic blockade plus β2-agonist bronchodilation [FDA].",
  pk: ["Onset within 15 min [UNVERIFIED-KNOWLEDGE]."],
  ind: { adult: ["COPD on a regular aerosol bronchodilator with continuing bronchospasm who need a second bronchodilator [FDA]."], paed: ["Not established [UNVERIFIED-KNOWLEDGE]."] },
  adult: [["COPD (Respimat)", "1 inhalation four times daily; extra inhalations as needed, max 6 in 24 h [FDA]."], ["Priming", "Prime before first use; re-prime after 3 days unused [FDA]."], ["Nebuliser (3 mL vial)", "1 vial four times daily, up to 2 extra doses a day [UNVERIFIED-KNOWLEDGE]."]],
  paed: { tiers: ["Acute asthma: ipratropium under 12 years 250–500 micrograms per nebule (12 years and over 500 micrograms) every 20 minutes for 3 doses, then every 2–4 h; the combined vial gives 500 micrograms with salbutamol 2.5 mg (Harriet Lane)"], transition: "Adults.", calcNote: "Fixed inhaled dose; no calculator." },
  adj: { other: "Caution in narrow-angle glaucoma, prostatic hyperplasia, cardiac disease [UNVERIFIED-KNOWLEDGE]." },
  tox: { human: "Tachycardia, tremor, hypokalaemia (salbutamol) [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "Supportive; cardioselective β-blocker with care [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Hypersensitivity to any ingredient [FDA].", "Hypersensitivity to atropine or its derivatives [FDA]."],
  ae: { common: ["URTI, nasopharyngitis, cough, bronchitis, headache, dyspnoea (≥ 2%) [FDA]."], serious: ["Paradoxical bronchospasm [FDA]", "Urinary retention; acute angle-closure glaucoma (spray in eyes) [FDA]", "Cardiovascular effects; hypokalaemia [FDA]"] },
  monitor: ["Symptoms, heart rate [UNVERIFIED-KNOWLEDGE]."],
  local: notBT(),
  calc: [],
  sources: [["Harriet Lane", "The Harriet Lane Handbook, 23rd ed. (Johns Hopkins Hospital; Elsevier 2023) — Chapter 30 Formulary and Chapter 31 Drugs in Kidney Failure; children's doses checked Dec 2026", ""], FDA("COMBIVENT RESPIMAT (ipratropium bromide and albuterol) inhalation spray — Boehringer Ingelheim", "9832312e-0310-4ab6-8501-afa976fc7eb2", "2025-12-01"), NEML_SRC],
  dose: { tagline: "SAMA + SABA inhaler for COPD — 1 puff QDS, max 6 puffs/day.",
    adult: [{ ind: "COPD", text: "1 inhalation QDS (max 6/day)." }],
    child: [{ ind: "Acute asthma (Harriet Lane)", text: "Ipratropium 250–500 micrograms (under 12 years) or 500 micrograms (12+) every 20 min × 3, then every 2–4 h; combined vial = 0.5 mg + salbutamol 2.5 mg." }] }
});

FDB_M("aclidinium-formoterol", {
  inn: "Aclidinium bromide + formoterol fumarate", atc: "R03AL05", cls: "LAMA + LABA (inhaled)", risk: "Standard",
  linked: ["aclidinium-bromide", "formoterol"],
  forms: ["Dry-powder inhaler (Pressair) 400 mcg aclidinium / 12 mcg formoterol per actuation [FDA]."],
  moa: "Long-acting muscarinic antagonism plus long-acting β2-agonism [FDA].",
  pk: ["Twice daily [FDA]."],
  ind: { adult: ["Maintenance treatment of COPD; not for acute bronchospasm or asthma [FDA]."], paed: ["Not indicated [FDA]."] },
  adult: [["COPD maintenance", "1 inhalation (400/12 mcg) twice daily, morning and evening; no more than that [FDA]."]],
  paed: { tiers: ["Not indicated [FDA]."], transition: "Adults.", calcNote: "Fixed inhaled dose; no calculator." },
  adj: { renal: "No adjustment [FDA]." },
  tox: { human: "Anticholinergic and β-agonist effects (tachycardia, tremor, hypokalaemia) [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "Supportive [UNVERIFIED-KNOWLEDGE]." },
  contra: ["LABA without ICS in asthma (not indicated for asthma) [FDA].", "Severe hypersensitivity to milk proteins or components [FDA]."],
  ae: { common: ["URTI, headache, back pain (≥ 3%) [FDA]."], serious: ["Paradoxical bronchospasm [FDA]", "Worsening narrow-angle glaucoma; urinary retention [FDA]", "Cardiovascular effects [FDA]"] },
  monitor: ["Symptoms, heart rate [UNVERIFIED-KNOWLEDGE]."],
  local: notBT(),
  calc: [],
  sources: [FDA("DUAKLIR PRESSAIR (aclidinium bromide and formoterol fumarate) — Covis", "2eba3089-28b4-4190-9fba-2511246cfd16", "2022-08-01"), NEML_SRC],
  dose: { tagline: "LAMA + LABA dry-powder inhaler for COPD — 1 inhalation twice daily; not for asthma or rescue.",
    adult: [{ ind: "COPD maintenance", text: "1 inhalation BD." }],
    child: [{ ind: "—", text: "Not indicated." }] }
});

/*NEXT*/
})();
