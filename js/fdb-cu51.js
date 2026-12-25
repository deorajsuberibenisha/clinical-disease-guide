/* Clinical Disease Guide — Drug monograph database, batch CU-51 (10 Dec 2026): plecanatide, tenapanor, fosaprepitant, rolapitant, pancrelipase.
   US FDA labels (DailyMed).
   Same rules as js/fdb-a2.js. Uses FDB_M from js/fdb-a2.js (must load after it). */
(function () { // CU-51 scope
const NEML_SRC = ["BT-NEML", "National Essential Medicines List 2025 — Ministry of Health, Bhutan", ""];
const CU_DM = id => "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=" + id;
const notBT = (alt) => ({ neml: "Not on the Bhutan NEML 2025 [BT-NEML]." + (alt ? " " + alt : ""), strengths: "Not available through the Bhutan formulary.", stg: "Not in Bhutan STG 2024 [BT-STG]." });
const LD = "Animal LD50: Not established in primary source. [NEP]";
const ADULT = { min_age_months: 216, max_age_months: null, min_weight_kg: null, max_weight_kg: null };
const pop = (a, b, w1, w2) => ({ min_age_months: a, max_age_months: b, min_weight_kg: w1, max_weight_kg: w2 });

FDB_M("plecanatide", {
  inn: "Plecanatide", atc: "A06AX07", cls: "Guanylate cyclase-C agonist (secretory laxative)", risk: "Standard",
  linked: ["linaclotide", "lubiprostone"],
  forms: ["Tablets 3 mg (Trulance) [FDA]."],
  moa: "Uroguanylin analogue: activates guanylate cyclase-C in the gut, increasing fluid secretion and transit [UNVERIFIED-KNOWLEDGE].",
  pk: ["Acts locally in the gut; minimal absorption [UNVERIFIED-KNOWLEDGE].", "With or without food; can be crushed into applesauce or water, or given by NG/G tube [FDA]."],
  ind: { adult: ["Chronic idiopathic constipation [FDA].", "IBS with constipation [FDA]."], paed: ["Contraindicated under 6 years; not established under 18 [FDA]."] },
  adult: [["CIC / IBS-C", "3 mg once daily; skip a missed dose [FDA]."]],
  paed: { tiers: ["Contraindicated < 6 years (fatal dehydration in juvenile mice) [FDA]."], transition: "Adults only.", calcNote: "Fixed." },
  adj: { other: "Stop if severe diarrhoea [UNVERIFIED-KNOWLEDGE]." },
  tox: { human: "Diarrhoea expected [UNVERIFIED-KNOWLEDGE].", animal: "Juvenile mice: deaths from dehydration after a single dose [FDA].", manage: "Fluids and electrolytes [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Age under 6 years [FDA].", "Known or suspected mechanical GI obstruction [FDA]."],
  ae: { common: ["Diarrhoea [UNVERIFIED-KNOWLEDGE]."], serious: ["Severe diarrhoea and dehydration [UNVERIFIED-KNOWLEDGE]"] },
  monitor: ["Stool frequency; stop for severe diarrhoea [UNVERIFIED-KNOWLEDGE]."],
  local: notBT("Lactulose or bisacodyl per NEML."),
  calc: [
    { drug: "plecanatide", indication_id: "adult", label: "CIC / IBS-C — 3 mg once daily", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 3, unit: "mg", per: "dose" }, interval_h: 24, caps: { max_single: 3, max_daily: 3, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "tablet", strength: 3, unit: "mg", whole: true }], rounding: "1 tablet", flags: ["Never under 6 years", "Not with bowel obstruction"], sources: ["FDA"] }
  ],
  sources: [["FDA", "TRULANCE (plecanatide) tablets — US prescribing information, label 2024-04-04", CU_DM("fe2895bf-71a6-493a-b0ca-e06b2dfefc82")], NEML_SRC],
  dose: { tagline: "Secretory laxative for chronic constipation and IBS-C — 3 mg once daily; never in children under 6.",
    boxedTitle: "Risk of serious dehydration in pediatric patients",
    boxed: "TRULANCE is contraindicated in patients less than 6 years of age; in nonclinical studies in young juvenile mice, administration of a single oral dose of plecanatide caused deaths due to dehydration. Avoid use of TRULANCE in patients 6 years to less than 18 years of age. The safety and effectiveness of TRULANCE have not been established in patients less than 18 years of age. [FDA]",
    adult: [{ ind: "CIC / IBS-C", text: "3 mg daily.", calc: ["adult"] }],
    child: [{ ind: "< 6 y", text: "Contraindicated." }] }
});

FDB_M("tenapanor", {
  inn: "Tenapanor", atc: "A06AX08", cls: "NHE3 inhibitor (gut sodium/phosphate absorption blocker)", risk: "Standard",
  linked: ["sevelamer", "linaclotide"],
  forms: ["Tablets 10, 20, 30 mg (Xphozah) [FDA].", "Tablets 50 mg (Ibsrela) [FDA-2]."],
  moa: "Blocks the intestinal sodium/hydrogen exchanger NHE3, reducing sodium and paracellular phosphate absorption and softening stool [UNVERIFIED-KNOWLEDGE].",
  pk: ["Minimally absorbed [UNVERIFIED-KNOWLEDGE].", "Take just before the first and last meals of the day [FDA]."],
  ind: { adult: ["Adds to phosphate binders to lower serum phosphate in CKD on dialysis (Xphozah) [FDA].", "IBS with constipation (Ibsrela) [FDA-2]."], paed: ["Contraindicated under 6 years [FDA]."] },
  adult: [["Hyperphosphataemia on dialysis", "30 mg twice daily just before breakfast and dinner; adjust for phosphate and GI tolerance; not just before haemodialysis — take before the next meal after [FDA]."], ["IBS-C", "50 mg twice daily just before breakfast and dinner [FDA-2]."]],
  paed: { tiers: ["Contraindicated < 6 years (dehydration deaths in juvenile rats) [FDA] [FDA-2]."], transition: "Adults only.", calcNote: "Fixed." },
  adj: { other: "Lower the dose for diarrhoea (Xphozah 20 or 10 mg tablets) [FDA]." },
  tox: { human: "Diarrhoea expected [UNVERIFIED-KNOWLEDGE].", animal: "Juvenile rats: deaths presumed from dehydration [FDA-2].", manage: "Fluids and electrolytes [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Age under 6 years [FDA].", "Known or suspected mechanical GI obstruction [FDA]."],
  ae: { common: ["Diarrhoea [FDA]."], serious: ["Severe diarrhoea [FDA]"] },
  monitor: ["Serum phosphate on dialysis; stool frequency [FDA]."],
  local: notBT("Calcium carbonate as phosphate binder per NEML."),
  calc: [
    { drug: "tenapanor", indication_id: "phos", label: "Hyperphosphataemia on dialysis — 30 mg twice daily before meals", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 30, unit: "mg", per: "dose" }, interval_h: 12, caps: { max_single: 30, max_daily: 60, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "tablet", strength: 30, unit: "mg", whole: true }], rounding: "1 tablet",
      flags: ["Just before breakfast and dinner", "Not right before haemodialysis", "Diarrhoea: lower dose"], sources: ["FDA"] },
    { drug: "tenapanor", indication_id: "ibsc", label: "IBS-C — 50 mg twice daily before meals", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 50, unit: "mg", per: "dose" }, interval_h: 12, caps: { max_single: 50, max_daily: 100, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "tablet", strength: 50, unit: "mg", whole: true }], rounding: "1 tablet", flags: ["Just before breakfast and dinner", "Never under 6 years"], sources: ["FDA-2"] }
  ],
  sources: [["FDA", "XPHOZAH (tenapanor) tablets — US prescribing information, label 2025-06-27", CU_DM("c57e279c-0f1b-4238-81b7-4e0dc0cc60c5")], ["FDA-2", "IBSRELA (tenapanor) tablets — US prescribing information, label 2025-05-28", CU_DM("2102da5f-a1a0-4ac7-a1f6-38698cf7273a")], NEML_SRC],
  dose: { tagline: "Gut NHE3 blocker — 30 mg BD before meals to lower phosphate on dialysis; 50 mg BD for IBS-C.",
    boxedTitle: "Risk of serious dehydration in pediatric patients (Ibsrela)",
    boxed: "IBSRELA is contraindicated in patients less than 6 years of age; in nonclinical studies in young juvenile rats administration of tenapanor caused deaths presumed to be due to dehydration. Avoid use of IBSRELA in patients 6 years to less than 12 years of age. The safety and effectiveness of IBSRELA have not been established in patients less than 18 years of age. [FDA-2]",
    adult: [{ ind: "Phosphate on dialysis", text: "30 mg BD.", calc: ["phos"] }, { ind: "IBS-C", text: "50 mg BD.", calc: ["ibsc"] }],
    child: [{ ind: "< 6 y", text: "Contraindicated." }] }
});

FDB_M("fosaprepitant", {
  inn: "Fosaprepitant", atc: "A04AD12", cls: "NK1 receptor antagonist antiemetic (IV prodrug of aprepitant)", risk: "Standard",
  linked: ["aprepitant", "ondansetron", "granisetron", "palonosetron", "dexamethasone"],
  forms: ["Powder for infusion 150 mg vial [FDA]."],
  moa: "Converted to aprepitant, which blocks substance P at NK1 receptors [FDA].",
  pk: ["Aprepitant is a moderate CYP3A4 inhibitor — affects dexamethasone, pimozide and others; not removed by haemodialysis [FDA]."],
  ind: { adult: ["With other antiemetics: prevention of acute and delayed CINV with highly emetogenic chemotherapy (incl. high-dose cisplatin) and delayed CINV with moderately emetogenic chemotherapy [FDA]."], paed: ["From 6 months and ≥ 6 kg [FDA]."] },
  adult: [["HEC / MEC", "150 mg IV on day 1 over 20–30 min, finishing about 30 min before chemotherapy; with dexamethasone and a 5-HT3 antagonist [FDA]."]],
  paed: { tiers: ["Single-dose regimen (day 1, via central line): 12–17 y 150 mg over 30 min; 2–< 12 y 4 mg/kg (max 150 mg) over 60 min; 6 months–< 2 y 5 mg/kg (max 150 mg) over 60 min [FDA].", "3-day regimen: day 1 12–17 y 115 mg, < 12 y 3 mg/kg (max 115 mg); days 2–3 80 mg or 2 mg/kg (max 80 mg) IV or oral aprepitant [FDA].", "Not recommended under 6 kg [FDA]."], transition: "Adult dose from 12 years.", calcNote: "mg/kg under 12 years (single-dose regimen)." },
  adj: { other: "Not for established vomiting [FDA]." },
  tox: { human: "No specific information [FDA].", animal: LD, manage: "Stop; supportive; induced emesis may not work; not dialysable [FDA]." },
  contra: ["Hypersensitivity, incl. anaphylaxis [FDA].", "Pimozide [FDA]."],
  ae: { common: ["Fatigue, diarrhoea, neutropenia, infusion-site reactions [UNVERIFIED-KNOWLEDGE]."], serious: ["Anaphylaxis [FDA]", "Infusion-site thrombophlebitis and necrosis [UNVERIFIED-KNOWLEDGE]", "Reduced warfarin and hormonal contraceptive effect [UNVERIFIED-KNOWLEDGE]"] },
  monitor: ["INR after a course if on warfarin; infusion site [UNVERIFIED-KNOWLEDGE]."],
  local: notBT("Ondansetron + dexamethasone per NEML."),
  calc: [
    { drug: "fosaprepitant", indication_id: "adult", label: "CINV prevention — 150 mg IV on day 1", route: "IV", population: pop(144, null, null, null),
      basis: "fixed", dose: { value: 150, unit: "mg", per: "dose" }, interval_h: null, divided_doses: 1, caps: { max_single: 150, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "vial", strength: 150, unit: "mg" }], rounding: "1 vial", flags: ["Finish ~30 min before chemotherapy", "With dexamethasone + 5-HT3 antagonist", "Adults 20–30 min; 12–17 y 30 min via central line"], sources: ["FDA"] },
    { drug: "fosaprepitant", indication_id: "child_2_12", label: "CINV, 2–< 12 years — 4 mg/kg IV on day 1 (max 150 mg)", route: "IV", population: pop(24, 143.999, 6, null),
      basis: "mg_per_kg", dose: { value: 4, unit: "mg", per: "dose" }, interval_h: null, divided_doses: 1, caps: { max_single: 150, unit: "mg" }, weight_basis: "actual",
      formulations: [{ form: "vial", strength: 150, unit: "mg" }], rounding: "Nearest 1 mg", flags: ["Over 60 min via central line", "Single-dose regimen"], sources: ["FDA"] },
    { drug: "fosaprepitant", indication_id: "child_6m_2", label: "CINV, 6 months–< 2 years — 5 mg/kg IV on day 1 (max 150 mg)", route: "IV", population: pop(6, 23.999, 6, null),
      basis: "mg_per_kg", dose: { value: 5, unit: "mg", per: "dose" }, interval_h: null, divided_doses: 1, caps: { max_single: 150, unit: "mg" }, weight_basis: "actual",
      formulations: [{ form: "vial", strength: 150, unit: "mg" }], rounding: "Nearest 1 mg", flags: ["Over 60 min via central line", "Not under 6 kg"], sources: ["FDA"] }
  ],
  sources: [["FDA", "Fosaprepitant for injection — US prescribing information, label 2026-10-06", CU_DM("19919480-960b-4741-9611-c133d68512f5")], NEML_SRC],
  dose: { tagline: "IV NK1 antiemetic — 150 mg once on chemotherapy day 1 with dexamethasone and a 5-HT3 antagonist; children 4–5 mg/kg.",
    adult: [{ ind: "CINV", text: "150 mg IV day 1.", calc: ["adult"] }],
    child: [{ ind: "12–17 y", text: "150 mg.", calc: ["adult"] }, { ind: "2–< 12 y", text: "4 mg/kg.", calc: ["child_2_12"] }, { ind: "6 m–< 2 y", text: "5 mg/kg.", calc: ["child_6m_2"] }] }
});

FDB_M("rolapitant", {
  inn: "Rolapitant", atc: "A04AD14", cls: "Long-acting NK1 receptor antagonist antiemetic", risk: "Standard",
  linked: ["aprepitant", "ondansetron", "dexamethasone"],
  forms: ["Tablets 90 mg (Varubi) [FDA]."],
  moa: "Blocks substance P at NK1 receptors [FDA].",
  pk: ["Very long half-life — no more often than every 2 weeks [FDA].", "No interaction with dexamethasone — no dexamethasone dose change [FDA].", "Inhibits CYP2D6 [FDA]."],
  ind: { adult: ["With other antiemetics: prevention of delayed CINV with emetogenic chemotherapy [FDA]."], paed: ["Contraindicated under 2 years [FDA]."] },
  adult: [["HEC (cisplatin)", "180 mg orally within 2 h before chemotherapy on day 1, with dexamethasone 20 mg day 1 then 8 mg BD days 2–4, and a 5-HT3 antagonist [FDA]."], ["MEC / AC", "180 mg on day 1 with dexamethasone 20 mg day 1 and a 5-HT3 antagonist [FDA]."]],
  paed: { tiers: ["Contraindicated < 2 years (irreversible effects on sexual development in juvenile rats) [FDA]."], transition: "Adults only.", calcNote: "Fixed." },
  adj: { other: "Interval between doses at least 2 weeks [FDA]." },
  tox: { human: "No data; no antidote [FDA].", animal: LD, manage: "Stop; supportive; observe [FDA]." },
  contra: ["Narrow-margin CYP2D6 substrates (thioridazine, pimozide) — QT/torsades risk [FDA].", "Children under 2 years [FDA]."],
  ae: { common: ["Neutropenia, hiccups, decreased appetite, dizziness [UNVERIFIED-KNOWLEDGE]."], serious: ["QT prolongation with CYP2D6 substrates [FDA]"] },
  monitor: ["Interacting CYP2D6 drugs [FDA]."],
  local: notBT("Ondansetron + dexamethasone per NEML."),
  calc: [
    { drug: "rolapitant", indication_id: "adult", label: "Delayed CINV prevention — 180 mg once before chemotherapy", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 180, unit: "mg", per: "dose" }, interval_h: null, divided_doses: 1, caps: { max_single: 180, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "tablet", strength: 90, unit: "mg", whole: true }], rounding: "2 tablets",
      flags: ["Within 2 h before chemotherapy", "Not more often than every 2 weeks", "Dexamethasone 20 mg day 1"], sources: ["FDA"] }
  ],
  sources: [["FDA", "VARUBI (rolapitant) tablets — US prescribing information, label 2026-09-08", CU_DM("8670c3cf-82d9-466d-be49-de33d8c8742b")], NEML_SRC],
  dose: { tagline: "Long-acting oral NK1 antiemetic — 180 mg once per chemotherapy cycle (no closer than 2 weeks).",
    adult: [{ ind: "CINV", text: "180 mg day 1.", calc: ["adult"] }],
    child: [{ ind: "< 2 y", text: "Contraindicated." }] }
});

FDB_M("pancrelipase", {
  inn: "Pancrelipase (pancreatin)", atc: "A09AA02", cls: "Pancreatic enzyme replacement (lipase, protease, amylase)", risk: "Standard",
  linked: ["omeprazole"],
  forms: ["Delayed-release capsules 3,000; 6,000; 12,000; 24,000; 36,000 lipase units (Creon) [FDA]."],
  moa: "Replaces pancreatic enzymes to digest fat, protein and starch [FDA].",
  pk: ["Acts in the gut; enteric coating protects from stomach acid [UNVERIFIED-KNOWLEDGE].", "Swallow whole or sprinkle contents on soft acidic food; do not crush or chew [FDA]."],
  ind: { adult: ["Exocrine pancreatic insufficiency (cystic fibrosis, chronic pancreatitis, pancreatectomy, etc.) [FDA]."], paed: ["All ages [FDA]."] },
  adult: [["EPI", "Start 500 lipase units/kg per meal; chronic pancreatitis or pancreatectomy 500–1,000 units/kg per meal; half dose with snacks [FDA]."], ["Ceiling", "Do not exceed 2,500 units/kg/meal, 10,000 units/kg/day or 4,000 units/g fat/day without investigation [FDA]."]],
  paed: { tiers: ["Birth–12 months: 3,000 units (1 capsule) per 120 mL formula or per breastfeed [FDA].", "> 12 months–< 4 years: 1,000 units/kg per meal [FDA].", "≥ 4 years: 500 units/kg per meal [FDA]."], transition: "Same per-kg ceilings at all ages > 12 months.", calcNote: "Lipase units per kg per meal." },
  adj: { other: "Products are not interchangeable — re-titrate when switching [FDA]." },
  tox: { human: "Chronic high doses: fibrosing colonopathy and colonic strictures; hyperuricosuria and hyperuricaemia [FDA].", animal: LD, manage: "Reduce dose; supportive [UNVERIFIED-KNOWLEDGE]." },
  contra: ["None [FDA]."],
  ae: { common: ["Abdominal pain, flatulence, headache [UNVERIFIED-KNOWLEDGE]."], serious: ["Fibrosing colonopathy (strictures in children < 12 y above 6,000 units/kg/meal) [FDA]", "Oral mucosal irritation if chewed [FDA]", "Hyperuricaemia [FDA]"] },
  monitor: ["Steatorrhoea, weight; uric acid in gout or renal impairment [FDA]."],
  local: notBT(""),
  calc: [
    { drug: "pancrelipase", indication_id: "ge4", label: "EPI, 4 years and over — 500 lipase units/kg per meal (start)", route: "PO", population: pop(48, null, null, null),
      basis: "mg_per_kg", dose: { value: 500, unit: "units", per: "dose" }, interval_h: null, divided_doses: 1, caps: {}, weight_basis: "actual",
      formulations: [], rounding: "Nearest capsule strength",
      flags: ["Per main meal; half with snacks", "Max 2,500 units/kg/meal or 10,000 units/kg/day", "Chronic pancreatitis/pancreatectomy: 500–1,000 units/kg/meal"], sources: ["FDA"] },
    { drug: "pancrelipase", indication_id: "1to4", label: "EPI, 12 months–< 4 years — 1,000 lipase units/kg per meal (start)", route: "PO", population: pop(12, 47.999, null, null),
      basis: "mg_per_kg", dose: { value: 1000, unit: "units", per: "dose" }, interval_h: null, divided_doses: 1, caps: {}, weight_basis: "actual",
      formulations: [], rounding: "Nearest capsule strength",
      flags: ["Per main meal; half with snacks", "Max 2,500 units/kg/meal or 10,000 units/kg/day", "Sprinkle on applesauce — do not crush"], sources: ["FDA"] }
  ],
  sources: [["Harriet Lane", "The Harriet Lane Handbook, 23rd ed. (Johns Hopkins Hospital; Elsevier 2023) — Chapter 30 Formulary and Chapter 31 Drugs in Kidney Failure; children's doses checked Dec 2026", ""], ["FDA", "CREON (pancrelipase) delayed-release capsules — US prescribing information, label 2024-02-28", CU_DM("073201aa-556d-4a70-918e-84e9616fd88d")], NEML_SRC],
  dose: { tagline: "Pancreatic enzymes with every meal — start 500 lipase units/kg/meal (1,000 under 4 y); max 2,500 units/kg/meal.",
    adult: [{ ind: "EPI", text: "500 units/kg/meal.", calc: ["ge4"] }],
    child: [{ ind: "Infants", text: "3,000 units per 120 mL feed." }, { ind: "1–< 4 y", text: "1,000 units/kg/meal.", calc: ["1to4"] }, { ind: "≥ 4 y", text: "500 units/kg/meal.", calc: ["ge4"] }] }
});

})();
/* Brands (PharmEasy India, MedEx Bangladesh), 2026-12-10 */
(function(){ const B = {"plecanatide":{"IN":[["Plectide","Msn Laboratories","Plectide Strip Of 10 Tablets"],["Plecasoft","Zuventus Health Care Ltd","Plecasoft 3Mg Strip Of 10 Tablets"],["Plugo","Eris Life Sciences Pvt Ltd","Plugo Strip Of 10 Tablets"]],"BD":[],"src":["https://pharmeasy.in/online-medicine-order/plectide-tablet-10-no-s-4219234","https://pharmeasy.in/online-medicine-order/plecasoft-3mg-strip-of-10-tablets-4398463","https://pharmeasy.in/online-medicine-order/plugo-tablet-10-no-s-4331042"]}};
  Object.entries(B).forEach(([id,b]) => { if (window.FDB && window.FDB[id] && !((window.FDB[id].brands||{}).IN||[]).length) window.FDB[id].brands = b; }); })();
