/* Clinical Disease Guide — Drug monograph database, batch FX-21 (10 Dec 2026): dimercaprol, antithrombin-iii, amyl-nitrite, opium, berdazimer-sodium.
   Remaining index drugs with current labels. Sources: FDA labels (DailyMed set IDs) unless tagged otherwise.
   Same rules as js/fdb-a2.js. Uses FDB_M from js/fdb-a2.js (must load after it). */
(function () { // FX-21 scope
const NEML_SRC = ["BT-NEML", "National Essential Medicines List 2025 — Ministry of Health, Bhutan", ""];
const ISMP_SRC = ["ISMP", "ISMP list of high-alert medications in acute care settings — ISMP/ECRI", "https://home.ecri.org/blogs/guidance-insights-tools/high-alert-medications-in-acute-care-settings"];
const CU_DM = id => "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=" + id;
const notBT = (alt) => ({ neml: "Not on the Bhutan NEML 2025 [BT-NEML]." + (alt ? " " + alt : ""), strengths: "Not available through the Bhutan formulary.", stg: "Not in Bhutan STG 2024 [BT-STG]." });
const LD = "Animal LD50: Not established in primary source. [NEP]";
const ADULT = { min_age_months: 216, max_age_months: null, min_weight_kg: null, max_weight_kg: null };
const pop = (a, b, w1, w2) => ({ min_age_months: a, max_age_months: b, min_weight_kg: w1, max_weight_kg: w2 });
const OPI = "High-alert medication (opioid, oral) [ISMP]";

FDB_M("dimercaprol", {
  inn: "Dimercaprol", atc: "V03AB09", cls: "Heavy-metal chelating agent (BAL)",
  linked: ["penicillamine", "sodium-nitrite"],
  forms: ["Injection 100 mg/mL in peanut oil with benzyl benzoate, 3 mL ampoule — deep IM only [FDA]."],
  moa: "Its sulfhydryl groups bind arsenic, gold, mercury and lead, freeing tissue enzymes; the complex is excreted [FDA].",
  pk: ["Complex breaks down in acid urine — keep urine alkaline [FDA]."],
  ind: { adult: ["Arsenic, gold and mercury poisoning [FDA].", "Acute lead poisoning, with edetate calcium disodium [FDA].", "Acute mercury-salt poisoning: effective if started within 1–2 h; poor for chronic mercury poisoning [FDA]."], paed: ["Same mg/kg doses; fever in about 30% of children [FDA]."] },
  adult: [["Mild arsenic or gold", "2.5 mg/kg IM four times daily for 2 days, twice on day 3, then once daily for 10 days [FDA]."], ["Severe arsenic or gold", "3 mg/kg IM every 4 h for 2 days, four times on day 3, then twice daily for 10 days [FDA]."], ["Mercury", "5 mg/kg IM once, then 2.5 mg/kg once or twice daily for 10 days [FDA]."], ["Lead encephalopathy", "4 mg/kg IM alone first, then every 4 h with edetate calcium disodium at a separate site; 3 mg/kg for less severe poisoning; 2–7 days [FDA]."]],
  paed: { tiers: ["Same mg/kg regimens [FDA]."], transition: "Same.", calcNote: "mg/kg, deep IM." },
  adj: { hepatic: "Contraindicated in most hepatic insufficiency except post-arsenical jaundice [FDA].", renal: "Stop or use with extreme caution if acute renal failure develops [FDA].", other: "Do not give medicinal iron during therapy [FDA]." },
  tox: { human: "> 5 mg/kg: vomiting, convulsions, stupor within 30 min, settling in 6 h [FDA].", animal: LD, manage: "Supportive [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Most hepatic insufficiency (except post-arsenical jaundice) [FDA].", "Caution: peanut allergy (peanut-oil vehicle) [FDA]."],
  ae: { common: ["Rise in blood pressure with tachycardia, dose-related [FDA].", "Injection-site pain [FDA]."], serious: ["At high doses: nausea, vomiting, headache, burning of lips/mouth/throat, chest or throat constriction, lacrimation, salivation, sweating, abdominal pain, sterile abscesses [FDA]", "Fever in about 30% of children; transient neutropenia [FDA]", "Allergic reactions in peanut-sensitive patients [FDA]"] },
  monitor: ["BP and heart rate; urine pH; kidney function [UNVERIFIED-KNOWLEDGE]."],
  local: notBT(),
  calc: [
    { drug: "dimercaprol", indication_id: "mild", label: "Mild arsenic / gold — 2.5 mg/kg IM four times daily (days 1–2)", route: "IM", population: pop(null, null, null, null),
      basis: "mg_per_kg", dose: { value: 2.5, unit: "mg", per: "dose" }, interval_h: 6, caps: {}, weight_basis: "actual",
      formulations: [{ form: "ampoule", strength: 100, unit: "mg/mL" }], rounding: "Nearest 0.05 mL", flags: ["Deep IM only", "Twice on day 3, then daily to day 13"], sources: ["FDA"] },
    { drug: "dimercaprol", indication_id: "severe", label: "Severe arsenic / gold — 3 mg/kg IM every 4 h (days 1–2)", route: "IM", population: pop(null, null, null, null),
      basis: "mg_per_kg", dose: { value: 3, unit: "mg", per: "dose" }, interval_h: 4, caps: {}, weight_basis: "actual",
      formulations: [{ form: "ampoule", strength: 100, unit: "mg/mL" }], rounding: "Nearest 0.05 mL", flags: ["Deep IM only", "Four times on day 3, then twice daily for 10 days"], sources: ["FDA"] },
    { drug: "dimercaprol", indication_id: "hg", label: "Mercury — 5 mg/kg IM first dose", route: "IM", population: pop(null, null, null, null),
      basis: "mg_per_kg", dose: { value: 5, unit: "mg", per: "dose" }, interval_h: null, divided_doses: 1, caps: {}, weight_basis: "actual",
      formulations: [{ form: "ampoule", strength: 100, unit: "mg/mL" }], rounding: "Nearest 0.05 mL", flags: ["Then 2.5 mg/kg once or twice daily for 10 days", "Start within 1–2 h of ingestion"], sources: ["FDA"] },
    { drug: "dimercaprol", indication_id: "pb", label: "Lead encephalopathy — 4 mg/kg IM every 4 h (with CaNa₂EDTA)", route: "IM", population: pop(null, null, null, null),
      basis: "mg_per_kg", dose: { value: 4, unit: "mg", per: "dose" }, interval_h: 4, caps: {}, weight_basis: "actual",
      formulations: [{ form: "ampoule", strength: 100, unit: "mg/mL" }], rounding: "Nearest 0.05 mL", flags: ["First dose alone, then with edetate calcium disodium at a separate site", "3 mg/kg if less severe; 2–7 days"], sources: ["FDA"] }
  ],
  sources: [["FDA", "BAL IN OIL (dimercaprol injection) — Taylor Pharmaceuticals, label effective 2007-08-03", CU_DM("2ed1fc15-ca74-400e-bfdb-64483b2c590b")], NEML_SRC],
  dose: { tagline: "Chelator for arsenic, gold, mercury and (with CaNa₂EDTA) lead — 2.5–5 mg/kg deep IM on a tapering schedule.",
    adult: [{ ind: "Arsenic / gold", text: "Mild 2.5 mg/kg QDS; severe 3 mg/kg 4-hourly.", calc: ["mild", "severe"] }, { ind: "Mercury", text: "5 mg/kg, then 2.5 mg/kg daily–BD.", calc: ["hg"] }, { ind: "Lead encephalopathy", text: "4 mg/kg 4-hourly with EDTA.", calc: ["pb"] }],
    child: [{ ind: "All", text: "Same mg/kg regimens.", calc: ["mild", "severe", "hg", "pb"] }] }
});

FDB_M("antithrombin-iii", {
  inn: "Antithrombin III (human)", atc: "B01AB02", cls: "Plasma-derived anticoagulant protein",
  linked: ["heparin", "enoxaparin"],
  forms: ["Powder for injection, typically 500 units per vial; about 50 units/mL after reconstitution with 10 mL [FDA]."],
  moa: "Replaces antithrombin, the natural inhibitor of thrombin and factor Xa; heparin accelerates it [UNVERIFIED-KNOWLEDGE].",
  pk: ["Half-life shortened after surgery, haemorrhage, acute thrombosis and during IV heparin [FDA]."],
  ind: { adult: ["Hereditary antithrombin deficiency: treatment and prevention of thromboembolism; peri-operative and peri-partum prevention [FDA]."], paed: ["Same [FDA]."] },
  adult: [["Loading", "Units = (120 − baseline AT %) × weight (kg) ÷ 1.4; check AT at 20 min, 12 h and trough [FDA]."], ["Adjustment", "Units = (target − trough %) × weight ÷ 1.4, keeping AT 80–120% [FDA]."], ["Maintenance", "About 0.6 × loading dose every 24 h as needed [FDA]."], ["Rate", "Usually over 10–20 min [FDA]."]],
  paed: { tiers: ["Same formula [FDA]."], transition: "Same.", calcNote: "Dose depends on measured AT level — formula in text." },
  adj: { other: "Heparin effect increases — monitor coagulation [FDA]." },
  tox: { human: "—", animal: LD, manage: "Supportive [UNVERIFIED-KNOWLEDGE]." },
  contra: ["None [FDA]."],
  ae: { common: ["Dizziness, chest discomfort, nausea, dysgeusia, cramps [FDA]."], serious: ["Hypersensitivity incl. anaphylaxis [FDA]", "Bleeding or thrombosis — monitor [FDA]", "Infection transmission risk (plasma product) [FDA]"] },
  monitor: ["Functional AT level (peak 20 min, 12 h, trough); coagulation tests [FDA]."],
  local: notBT(),
  calc: [],
  sources: [["FDA", "THROMBATE III (antithrombin III, human) — Grifols, label effective 2026-11-01", CU_DM("b2a9f856-3ef7-8da4-920c-f738e4f1f7d7")], NEML_SRC],
  dose: { tagline: "Antithrombin for hereditary deficiency — units = (target % − level %) × kg ÷ 1.4, keep AT 80–120%.",
    adult: [{ ind: "Loading", text: "(120 − baseline %) × kg ÷ 1.4 units IV." }, { ind: "Maintenance", text: "≈ 0.6 × load every 24 h." }],
    child: [{ ind: "Hereditary deficiency", text: "Same formula." }] }
});

FDB_M("amyl-nitrite", {
  inn: "Amyl nitrite", atc: "V03AB22", cls: "Inhaled organic nitrite vasodilator",
  linked: ["glyceryl-trinitrate", "isosorbide-dinitrate", "sodium-nitrite", "hydroxocobalamin"],
  forms: ["Inhalant 0.3 mL in crushable glass capsules [FDA]."],
  moa: "Releases nitric oxide, relaxing vascular smooth muscle; acts in 30 s, lasts 3–5 min [FDA].",
  pk: ["Onset about 30 s; duration 3–5 min [FDA]."],
  ind: { adult: ["Rapid relief of angina pectoris [FDA]."], paed: ["Not established [UNVERIFIED-KNOWLEDGE]."] },
  adult: [["Angina", "Lying or sitting: crush one capsule, hold under the nose, 2–6 inhalations; repeat in 3–5 min if needed [FDA]."], ["Safety", "Very flammable; keep from flames [FDA]."]],
  paed: { tiers: ["Not established [UNVERIFIED-KNOWLEDGE]."], transition: "Adults.", calcNote: "Inhaled — no calculator." },
  adj: { other: "Tolerance with prolonged use [FDA]." },
  tox: { human: "Flushing, pounding headache, tachycardia; larger amounts — suffocation feeling, methaemoglobinaemia [FDA].", animal: LD, manage: "Lie flat, legs raised; methylene blue for methaemoglobinaemia [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Glaucoma, recent head trauma or cerebral haemorrhage (raises intraocular and intracranial pressure) [FDA].", "Pregnancy — can harm the fetus [FDA]."],
  ae: { common: ["Headache, dizziness, facial flushing [FDA]."], serious: ["Syncope, hypotension, incontinence, tachycardia, vomiting [FDA]", "Methaemoglobinaemia at high doses [FDA]"] },
  monitor: ["BP [UNVERIFIED-KNOWLEDGE]."],
  local: notBT(),
  calc: [],
  sources: [["FDA", "AMYL NITRITE inhalant — James Alexander Corporation, label effective 2019-02-05", CU_DM("c1b6e536-df5f-4f76-8e3c-6dc2f1e9975e")], NEML_SRC],
  dose: { tagline: "Inhaled nitrite for acute angina — crush one 0.3 mL capsule, 2–6 breaths, repeat in 3–5 min.",
    adult: [{ ind: "Angina", text: "1 capsule inhaled, 2–6 breaths." }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("opium", {
  inn: "Opium (tincture)", atc: "A07DA02", cls: "Opioid antidiarrhoeal (morphine 10 mg/mL)", risk: OPI,
  linked: ["morphine", "loperamide"],
  forms: ["Opium tincture (deodorised) — morphine 10 mg/mL (1 g/100 mL), alcohol 19%; 4 and 16 fl oz bottles [FDA]."],
  moa: "Morphine acts on gut opioid receptors, slowing motility [UNVERIFIED-KNOWLEDGE].",
  pk: ["—"],
  ind: { adult: ["Diarrhoea [FDA]."], paed: ["Not recommended in children [FDA]."] },
  adult: [["Diarrhoea", "0.6 mL (6 mg morphine) orally four times daily [FDA]."], ["Caution", "Not the same as paregoric (25× weaker) — measure in mL with an oral syringe [UNVERIFIED-KNOWLEDGE]."], ["Reduce", "Elderly, poor-risk patients and with other CNS depressants [FDA]."]],
  paed: { tiers: ["Not recommended [FDA]."], transition: "Adults.", calcNote: "0.6 mL four times daily." },
  adj: { hepatic: "Caution in cirrhosis or liver insufficiency [FDA].", other: "Caution in raised ICP, asthma, emphysema, myxoedema, GI bleeding [FDA]." },
  tox: { human: "Morphine and alcohol toxicity: miosis, respiratory and CNS depression, bradycardia, hypotension, non-cardiogenic pulmonary oedema [FDA].", animal: LD, manage: "Airway, ventilation, naloxone [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Children [FDA].", "Diarrhoea from poisoning until the toxin is cleared [FDA]."],
  ae: { common: ["Constipation, nausea, vomiting [FDA]."], serious: ["Addiction and physical dependence [FDA]", "Respiratory depression in overdose [FDA]", "Pruritus, urticaria [FDA]"] },
  monitor: ["Stool frequency; sedation [UNVERIFIED-KNOWLEDGE]."],
  local: notBT(),
  calc: [
    { drug: "opium", indication_id: "adult", label: "Diarrhoea — 0.6 mL (6 mg morphine) four times daily", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 6, unit: "mg", per: "dose" }, interval_h: 6, caps: { max_single: 6, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "tincture", strength: 10, unit: "mg/mL" }], rounding: "0.6 mL", flags: ["Dose in mL of tincture = 0.6 mL", "Not paregoric", "Opioid — high-alert"], sources: ["FDA"] }
  ],
  sources: [["FDA", "OPIUM TINCTURE (deodorized) — Edenbridge/Dexcel, label effective 2025-12-26", CU_DM("e2a5697a-cc41-4cf1-b3a8-59b0268740d7")], ISMP_SRC, NEML_SRC],
  dose: { tagline: "Opium tincture (morphine 10 mg/mL) for diarrhoea — 0.6 mL four times daily; not for children.",
    adult: [{ ind: "Diarrhoea", text: "0.6 mL QDS.", calc: ["adult"] }],
    child: [{ ind: "—", text: "Not recommended." }] }
});

FDB_M("berdazimer-sodium", {
  inn: "Berdazimer sodium", atc: "D06BB13", cls: "Topical nitric-oxide-releasing agent",
  linked: ["imiquimod", "podophyllum-resin"],
  forms: ["Topical gel 10.3%: Tube A berdazimer gel 14 g + Tube B hydrogel 17 g, mixed before use [FDA]."],
  moa: "Releases nitric oxide when mixed, with antiviral effects in molluscum lesions [UNVERIFIED-KNOWLEDGE].",
  pk: ["—"],
  ind: { adult: ["Molluscum contagiosum [FDA]."], paed: ["Molluscum contagiosum from 1 year [FDA]."] },
  adult: [["Molluscum", "Mix equal amounts from Tubes A and B, apply a thin layer once daily to each lesion for up to 12 weeks [FDA]."], ["Not for", "Eyes, mouth or vagina [FDA]."]],
  paed: { tiers: ["≥ 1 year: same [FDA]."], transition: "Same.", calcNote: "Topical — no calculator." },
  adj: {},
  tox: { human: "—", animal: LD, manage: "Wash off [UNVERIFIED-KNOWLEDGE]." },
  contra: ["None [FDA]."],
  ae: { common: ["Application-site pain/burning (18.7%), erythema (11.7%), pruritus, exfoliation, dermatitis, swelling [FDA]."], serious: ["Allergic contact dermatitis — stop [FDA]"] },
  monitor: ["Skin reactions lasting > 24 h [FDA]."],
  local: notBT(),
  calc: [],
  sources: [["FDA", "ZELSUVMI (berdazimer) topical gel — LNHC, label effective 2026-06-30", CU_DM("76b17622-bdb9-41ea-b962-c2acc0df71f7")], NEML_SRC],
  dose: { tagline: "Nitric-oxide gel for molluscum (≥ 1 y) — mix tubes A+B, apply once daily up to 12 weeks.",
    adult: [{ ind: "Molluscum", text: "Once daily up to 12 weeks." }],
    child: [{ ind: "≥ 1 year", text: "Once daily up to 12 weeks." }] }
});


})();
/* Brands (PharmEasy India, MedEx Bangladesh), 2026-12-10 */
(function(){ const B = {};
  Object.entries(B).forEach(([id,b]) => { if (window.FDB && window.FDB[id] && !((window.FDB[id].brands||{}).IN||[]).length) window.FDB[id].brands = b; }); })();
