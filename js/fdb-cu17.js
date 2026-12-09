/* Clinical Disease Guide — Drug monograph database, batch CU-17 (10 Dec 2026): cyclizine, sulpiride and others.
   Common drugs, priority list. Sources: FDA labels (DailyMed set IDs) and UK SmPCs (eMC).
   Same rules as js/fdb-a2.js. Uses FDB_M from js/fdb-a2.js (must load after it). */
(function () { // CU-17 scope
const NEML_SRC = ["BT-NEML", "National Essential Medicines List 2025 — Ministry of Health, Bhutan", ""];
const ISMP_SRC = ["ISMP", "ISMP list of high-alert medications in acute care settings — ISMP/ECRI", "https://home.ecri.org/blogs/guidance-insights-tools/high-alert-medications-in-acute-care-settings"];
const CU_DM = id => "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=" + id;
const notBT = (alt) => ({ neml: "Not on the Bhutan NEML 2025 [BT-NEML]." + (alt ? " " + alt : ""), strengths: "Not available through the Bhutan formulary.", stg: "Not in Bhutan STG 2024 [BT-STG]." });
const LD = "Animal LD50: Not established in primary source. [NEP]";
const ADULT = { min_age_months: 216, max_age_months: null, min_weight_kg: null, max_weight_kg: null };
const pop = (a, b, w1, w2) => ({ min_age_months: a, max_age_months: b, min_weight_kg: w1, max_weight_kg: w2 });
FDB_M("cyclizine", {
  inn: "Cyclizine", atc: "R06AE03", cls: "Piperazine antihistamine antiemetic (H1)",
  linked: ["promethazine", "ondansetron", "metoclopramide", "prochlorperazine"],
  forms: ["Tablets 50 mg [UK-SmPC].", "Injection 50 mg/mL (lactate) [UK-SmPC]."],
  moa: "H1-antihistamine with anticholinergic action; acts on the vomiting centre and labyrinth; does not raise prolactin [UK-SmPC].",
  pk: ["Onset within 30 min orally, peak 1–2 h, effect 4–6 h; plasma half-life about 20 h [UK-SmPC]."],
  ind: { adult: ["Prevention and treatment of nausea and vomiting: motion sickness, opioid- and anaesthesia-related (post-operative), radiotherapy [UK-SmPC].", "May help vomiting and vertigo of Ménière's disease and other vestibular disturbances [UK-SmPC]."], paed: ["Tablets from 6 years; injection not licensed in children [UK-SmPC]."] },
  adult: [["Oral", "50 mg, repeated up to three times a day [UK-SmPC]."], ["IM / slow IV", "50 mg up to three times a day; for post-operative nausea give the first dose slowly IV 20 min before the end of surgery [UK-SmPC]."], ["Motion sickness", "Take 1–2 h before departure [UK-SmPC]."]],
  paed: { tiers: ["Under 6 years: tablets not recommended [UK-SmPC].", "6–12 years: 25 mg orally, up to three times a day [UK-SmPC].", "Over 12 years: 50 mg up to three times a day [UK-SmPC]."], transition: "Adult dose from 12 years.", calcNote: "Fixed age-band doses." },
  adj: { hepatic: "Caution in liver disease [UK-SmPC].", pregnancy: "Not advised (no definitive human data) [UK-SmPC].", lactation: "Passes into breast milk [UK-SmPC].", other: "IV may lower blood pressure; may worsen heart failure or acute MI haemodynamics [UK-SmPC]." },
  tox: { human: "Anticholinergic and CNS toxicity: dry mouth, tachycardia, retention, drowsiness, ataxia, hallucinations, convulsions, hyperpyrexia, respiratory depression; ≥ 5 mg/kg orally likely symptomatic; convulsions in about 60% of under-5s above 40 mg/kg [UK-SmPC].", animal: LD, manage: "Gastric lavage if appropriate; support breathing and circulation; parenteral anticonvulsant for seizures [UK-SmPC]." },
  contra: ["Hypersensitivity to cyclizine or excipients [UK-SmPC]."],
  ae: { common: ["Drowsiness, dry mouth, blurred vision, constipation, urinary retention [UK-SmPC]."], serious: ["Tachycardia, arrhythmias; oculogyric crisis; convulsions; agranulocytosis, haemolytic anaemia, thrombocytopenia [UK-SmPC]", "Misuse for euphoria (IV) reported [UNVERIFIED-KNOWLEDGE]"] },
  monitor: ["Sedation; caution in glaucoma, prostatic enlargement, epilepsy, phaeochromocytoma [UK-SmPC]."],
  local: notBT("Promethazine is the NEML antihistamine antiemetic [BT-NEML]."),
  calc: [
    { drug: "cyclizine", indication_id: "adult", label: "Nausea / vomiting — 50 mg up to three times a day (12 y +)", route: "PO/IM/IV", population: pop(144, null, null, null),
      basis: "fixed", dose: { value: 50, unit: "mg", per: "dose" }, interval_h: 8, caps: { max_single: 50, max_daily: 150, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "tablet", strength: 50, unit: "mg" }], rounding: "1 tablet or 1 mL injection", flags: ["IV slowly", "Motion sickness: 1–2 h before travel"], sources: ["UK-SmPC"] },
    { drug: "cyclizine", indication_id: "child", label: "Child 6–12 years — 25 mg orally up to three times a day", route: "PO", population: pop(72, 144, null, null),
      basis: "fixed", dose: { value: 25, unit: "mg", per: "dose" }, interval_h: 8, caps: { max_single: 25, max_daily: 75, unit: "mg" }, weight_basis: "NEP",
      formulations: [], rounding: "Half a 50 mg tablet only if scored", flags: ["Not under 6 years", "Oral only — injection not licensed in children"], sources: ["UK-SmPC"] }
  ],
  sources: [["UK-SmPC", "Cyclizine 50 mg tablets — SmPC, revised Feb 2024 (electronic medicines compendium)", "https://www.medicines.org.uk/emc/product/4318/smpc"], ["UK-SmPC", "Cyclizine 50 mg/mL solution for injection — SmPC, revised Sep 2026 (electronic medicines compendium)", "https://www.medicines.org.uk/emc/product/100940/smpc"], NEML_SRC],
  dose: { tagline: "Antihistamine antiemetic — 50 mg up to three times a day (25 mg at 6–12 y).",
    adult: [{ ind: "Nausea / vomiting", text: "50 mg PO/IM/IV up to TDS.", calc: ["adult"] }],
    child: [{ ind: "6–12 years", text: "25 mg PO up to TDS.", calc: ["child"] }, { ind: "Over 12", text: "As adults.", calc: ["adult"] }] }
});

FDB_M("melatonin", {
  inn: "Melatonin", atc: "N05CH01", cls: "Melatonin receptor agonist (hypnotic)",
  linked: ["zolpidem"],
  forms: ["Prolonged-release tablets 2 mg (Circadin) [UK-SmPC].", "Immediate-release products and supplements vary by country [UNVERIFIED-KNOWLEDGE]."],
  moa: "Pineal hormone that acts on MT1/MT2 receptors to promote sleep and set the circadian rhythm [UNVERIFIED-KNOWLEDGE].",
  pk: ["Bioavailability about 15% (85% first-pass); Tmax about 3 h with food; cleared within about 12 h [UK-SmPC]."],
  ind: { adult: ["Short-term treatment of primary insomnia with poor sleep quality, age 55 or over (Circadin) [UK-SmPC]."], paed: ["Circadin not established under 18 years [UK-SmPC]."] },
  adult: [["Primary insomnia (55 y +)", "2 mg PR once daily, 1–2 h before bedtime and after food, for up to 13 weeks [UK-SmPC]."], ["How to take", "Swallow whole [UNVERIFIED-KNOWLEDGE]."]],
  paed: { tiers: ["Circadin: not established [UK-SmPC]."], transition: "Adults 55 years and over.", calcNote: "Fixed nightly dose." },
  adj: { pregnancy: "Not recommended (no human data) [UK-SmPC].", lactation: "Probably passes into milk [UK-SmPC].", other: "Not recommended in autoimmune disease (no data) [UK-SmPC]." },
  tox: { human: "Overdose mainly causes somnolence; up to 300 mg/day reported without significant effects [UK-SmPC].", animal: LD, manage: "Supportive; cleared within about 12 h [UK-SmPC]." },
  contra: ["Hypersensitivity to melatonin or excipients [UK-SmPC]."],
  ae: { common: ["Headache, nasopharyngitis, back pain, arthralgia (similar to placebo) [UK-SmPC]."], serious: ["Drowsiness affecting driving [UK-SmPC]"] },
  monitor: ["Review need after 13 weeks [UK-SmPC]."],
  local: notBT("Not on NEML [BT-NEML]."),
  calc: [
    { drug: "melatonin", indication_id: "adult", label: "Primary insomnia (55 y +) — 2 mg PR at night", route: "PO", population: pop(660, null, null, null),
      basis: "fixed", dose: { value: 2, unit: "mg", per: "dose" }, interval_h: 24, caps: { max_single: 2, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "tablet", strength: 2, unit: "mg", whole: true }], rounding: "1 tablet", flags: ["1–2 h before bed, after food", "Up to 13 weeks"], sources: ["UK-SmPC"] }
  ],
  sources: [["UK-SmPC", "Circadin 2 mg prolonged-release tablets (melatonin) — SmPC, Flynn Pharma, revised Jan 2021 (electronic medicines compendium)", "https://www.medicines.org.uk/emc/product/2809/smpc"], NEML_SRC],
  dose: { tagline: "Prolonged-release melatonin for insomnia at 55 + — 2 mg at night for up to 13 weeks.",
    adult: [{ ind: "Primary insomnia (55 y +)", text: "2 mg PR nightly.", calc: ["adult"] }],
    child: [{ ind: "—", text: "Circadin not established." }] }
});

FDB_M("sulpiride", {
  inn: "Sulpiride", atc: "N05AL01", cls: "Benzamide antipsychotic (D2/D3 antagonist)",
  linked: ["amisulpride", "haloperidol", "risperidone"],
  forms: ["Tablets 200 mg [UK-SmPC].", "400 mg tablets and oral solution also marketed [UNVERIFIED-KNOWLEDGE]."],
  moa: "Selective dopamine D2/D3 antagonist; alerting at low doses [UK-SmPC].",
  pk: ["Peak 3–6 h; half-life about 8 h; excreted unchanged (mainly kidney) [UK-SmPC]."],
  ind: { adult: ["Acute and chronic schizophrenia [UK-SmPC]."], paed: ["Under 14 years: insufficient experience [UK-SmPC]."] },
  adult: [["Start", "400–800 mg/day as 200–400 mg twice daily (morning and early evening) [UK-SmPC]."], ["Mainly positive symptoms", "Start ≥ 400 mg twice daily; up to max 1,200 mg twice daily [UK-SmPC]."], ["Mainly negative symptoms", "Below 800 mg/day — 400 mg twice daily, towards 200 mg twice daily [UK-SmPC]."], ["Mixed", "400–600 mg twice daily [UK-SmPC]."]],
  paed: { tiers: ["Under 14 years: no recommendation [UK-SmPC]."], transition: "Adult dosing from 14 years.", calcNote: "Fixed twice-daily dose." },
  adj: { renal: "Reduce dose and titrate in small steps (mainly renal elimination) [UK-SmPC].", pregnancy: "Not recommended; neonatal extrapyramidal/withdrawal signs after 3rd-trimester exposure [UK-SmPC].", other: "Same dose in elderly unless kidney function is reduced [UK-SmPC]." },
  tox: { human: "1–3 g: restlessness, clouded consciousness; 3–7 g: agitation, confusion, EPS; > 7 g: coma, hypotension; deaths mainly with other psychotropics [UK-SmPC].", animal: LD, manage: "Symptomatic; cardiac monitoring (QT); partly removed by haemodialysis; no antidote [UK-SmPC]." },
  contra: ["Phaeochromocytoma; acute porphyria [UK-SmPC].", "Hypersensitivity [UK-SmPC]."],
  ae: { common: ["Hyperprolactinaemia, insomnia, sedation, extrapyramidal effects (akathisia, tremor, parkinsonism) [UK-SmPC]."], serious: ["QT prolongation and ventricular arrhythmia [UK-SmPC]", "Neuroleptic malignant syndrome [UK-SmPC]", "Neutropenia, agranulocytosis; convulsions; VTE [UK-SmPC]", "Higher mortality in elderly people with dementia [UK-SmPC]"] },
  monitor: ["ECG risk factors (QT), prolactin symptoms, EPS, blood count if infection [UK-SmPC]."],
  local: notBT("Haloperidol, risperidone and olanzapine are the NEML antipsychotics [BT-NEML]."),
  calc: [
    { drug: "sulpiride", indication_id: "adult", label: "Schizophrenia — 400 mg twice daily (start 200–400 mg BD)", route: "PO", population: pop(168, null, null, null),
      basis: "fixed", dose: { value: 400, unit: "mg", per: "dose" }, interval_h: 12, caps: { max_single: 1200, max_daily: 2400, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "tablet", strength: 200, unit: "mg" }], rounding: "Whole tablets",
      renal_note: "Kidney impairment: reduce the dose and titrate in small steps (SmPC gives no figures).", flags: ["Negative symptoms: towards 200 mg BD", "Max 1,200 mg twice daily"], sources: ["UK-SmPC"] }
  ],
  sources: [["UK-SmPC", "Sulpiride 200 mg tablets — SmPC, revised Oct 2019 (electronic medicines compendium)", "https://www.medicines.org.uk/emc/product/2430/smpc"], NEML_SRC],
  dose: { tagline: "Benzamide antipsychotic — 200–400 mg twice daily, up to 1,200 mg twice daily.",
    adult: [{ ind: "Schizophrenia", text: "400 mg BD (200–1,200 mg BD).", calc: ["adult"] }],
    child: [{ ind: "< 14 years", text: "No recommendation." }] }
});

FDB_M("macrogol", {
  inn: "Macrogol (polyethylene glycol 3350)", atc: "A06AD15", cls: "Osmotic laxative",
  linked: ["lactulose", "bisacodyl", "senna"],
  forms: ["Powder 17 g per dose (bottle with measuring cap, or sachets) — MiraLAX [FDA].", "Macrogol with electrolytes sachets (e.g. Movicol) elsewhere [UNVERIFIED-KNOWLEDGE]."],
  moa: "Osmotic: holds water in the stool to soften it and increase frequency [FDA].",
  pk: ["Minimal absorption; works in 1–3 days [FDA]."],
  ind: { adult: ["Occasional constipation (OTC) [FDA]."], paed: ["17 years and over (OTC); younger children only on medical advice [FDA]."] },
  adult: [["Occasional constipation", "17 g once daily dissolved in 120–240 mL of any drink; no more than 7 days without medical advice [FDA]."], ["Preparation", "Dissolve fully (no clumps); do not mix with starch-based thickeners [FDA]."]],
  paed: { tiers: ["16 years and under: ask a doctor [FDA].", "Paediatric weight-based dosing exists off-label [UNVERIFIED-KNOWLEDGE]."], transition: "OTC dose from 17 years.", calcNote: "Fixed daily dose." },
  adj: { renal: "Kidney disease: use only under medical supervision [FDA]." },
  tox: { human: "Diarrhoea and fluid loss [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "Stop; replace fluids [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Allergy to polyethylene glycol [FDA].", "Kidney disease, unless supervised by a doctor [FDA]."],
  ae: { common: ["Loose, watery, more frequent stools [FDA]."], serious: ["Stop if rectal bleeding, worsening abdominal pain, bloating or cramping, or diarrhoea [FDA]"] },
  monitor: ["See a doctor if needed for more than 1 week, or bowel habit change > 2 weeks [FDA]."],
  local: notBT("Lactulose, senna and glycerin suppositories are the NEML laxatives [BT-NEML]."),
  calc: [
    { drug: "macrogol", indication_id: "adult", label: "Occasional constipation — 17 g once daily (17 y +)", route: "PO", population: pop(204, null, null, null),
      basis: "fixed", dose: { value: 17, unit: "g", per: "dose" }, interval_h: 24, caps: { max_single: 17, max_daily: 17, unit: "g" }, weight_basis: "NEP",
      formulations: [], rounding: "1 capful or 1 packet in 120–240 mL drink", flags: ["Up to 7 days without medical advice"], sources: ["FDA"] }
  ],
  sources: [["FDA", "MiraLAX (polyethylene glycol 3350) powder — OTC (NDA022015), label effective 2026-11-24", CU_DM("1771d3bf-954d-49ea-b260-3d356e5dcfa5")], NEML_SRC],
  dose: { tagline: "Osmotic laxative — 17 g in a drink once daily, up to 7 days OTC.",
    adult: [{ ind: "Constipation", text: "17 g once daily.", calc: ["adult"] }],
    child: [{ ind: "≤ 16 years", text: "Medical advice only." }] }
});

FDB_M("tetracaine", {
  inn: "Tetracaine (amethocaine)", atc: "S01HA03", cls: "Ester local anaesthetic (eye drops)",
  linked: ["lidocaine"],
  forms: ["Eye drops 0.5% tetracaine hydrochloride, single-use [FDA].", "Topical gel 4% for venepuncture (Ametop) elsewhere [UNVERIFIED-KNOWLEDGE]."],
  moa: "Blocks neuronal sodium channels, stopping nerve conduction [FDA].",
  pk: ["Rapid, short-acting surface anaesthesia [FDA]."],
  ind: { adult: ["Procedures needing rapid, short-acting topical eye anaesthesia [FDA]."], paed: ["Safe in children (trial data); efficacy extrapolated [FDA]."] },
  adult: [["Eye anaesthesia", "1 drop in the eye as needed; discard unused solution [FDA]."], ["After use", "Do not touch or rub the eye for 10–20 minutes [FDA]."]],
  paed: { tiers: ["As adults [FDA]."], transition: "Same.", calcNote: "Drops — no calculator." },
  adj: { pregnancy: "No adequate studies [FDA].", other: "For administration by a healthcare provider; prolonged use or abuse damages the cornea [FDA]." },
  tox: { human: "Prolonged use: permanent corneal opacification and ulceration with visual loss; systemic toxicity is neurological and cardiovascular [FDA].", animal: LD, manage: "Stop; ophthalmology review [UNVERIFIED-KNOWLEDGE]." },
  contra: ["None listed [FDA]."],
  ae: { common: ["Transient stinging, burning, conjunctival redness, eye pain [FDA]."], serious: ["Corneal epithelial toxicity with prolonged use or abuse [FDA]", "Corneal endothelial damage if used inside the eye (intracameral) [FDA]"] },
  monitor: ["Protect the anaesthetised eye [FDA]."],
  local: notBT("No ophthalmic local anaesthetic found on NEML 2025; lignocaine products are listed [BT-NEML]."),
  calc: [],
  sources: [["FDA", "Tetracaine hydrochloride ophthalmic solution 0.5% (NDA208135), label effective 2026-08-28", CU_DM("01fba5f8-a60a-444c-9abd-299540b8815a")], NEML_SRC],
  dose: { tagline: "Short-acting anaesthetic eye drop — 1 drop as needed for procedures; never for home use.",
    adult: [{ ind: "Eye procedures", text: "1 drop 0.5% as needed." }],
    child: [{ ind: "Eye procedures", text: "As adults." }] }
});


})();
/* Brands (PharmEasy India, MedEx Bangladesh), 2026-12-09 */
(function(){ const B = {"cyclizine":{"IN":[],"BD":[["Travelit","Sharif Pharmaceuticals Ltd","50 mg"]],"src":["https://medex.com.bd/brands/32803/travelit-50-mg-tablet"]},"melatonin":{"IN":[["Meloset","Aristo Pharmaceuticals Pvt Ltd","Meloset 3Mg Strip Of 10 Tablets"],["Altonil","Alteus Biogenics Pvt Ltd","Altonil 5Mg Strip Of 15 Tablets"]],"BD":[["Filfresh","Square Pharmaceuticals PLC","3 mg"],["Melonin","Eskayef Pharmaceuticals Ltd","3 mg"],["Melato","Beximco Pharmaceuticals PLC","3 mg"]],"src":["https://pharmeasy.in/online-medicine-order/meloset-3mg-tablet-3598","https://pharmeasy.in/online-medicine-order/altonil-5mg-tablet-15-s-233654","https://medex.com.bd/brands/5976/filfresh-3-mg-tablet","https://medex.com.bd/brands/31393/melonin-3-mg-dispersible-tablet","https://medex.com.bd/brands/35044/melato-3-mg-tablet"]}};
  Object.entries(B).forEach(([id,b]) => { if (window.FDB && window.FDB[id] && !((window.FDB[id].brands||{}).IN||[]).length) window.FDB[id].brands = b; }); })();
