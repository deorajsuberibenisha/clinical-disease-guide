/* Clinical Disease Guide — Drug monograph database, batch FX-57 (11 Dec 2026): tebipenem-pivoxil, treosulfan, tiratricol, vilobelimab, dithranol.
   Remaining index drugs with current labels. Sources: FDA labels (DailyMed set IDs) unless tagged otherwise.
   Same rules as js/fdb-a2.js. Uses FDB_M from js/fdb-a2.js (must load after it). */
(function () { // FX-57 scope
const NEML_SRC = ["BT-NEML", "National Essential Medicines List 2025 — Ministry of Health, Bhutan", ""];
const ISMP_SRC = ["ISMP", "ISMP list of high-alert medications in acute care settings — ISMP/ECRI", "https://home.ecri.org/blogs/guidance-insights-tools/high-alert-medications-in-acute-care-settings"];
const CU_DM = id => "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=" + id;
const notBT = (alt) => ({ neml: "Not on the Bhutan NEML 2025 [BT-NEML]." + (alt ? " " + alt : ""), strengths: "Not available through the Bhutan formulary.", stg: "Not in Bhutan STG 2024 [BT-STG]." });
const LD = "Animal LD50: Not established in primary source. [NEP]";
const ADULT = { min_age_months: 216, max_age_months: null, min_weight_kg: null, max_weight_kg: null };
const pop = (a, b, w1, w2) => ({ min_age_months: a, max_age_months: b, min_weight_kg: w1, max_weight_kg: w2 });
const DM = (t, org, d, set) => ["FDA", t + " — " + org + ", DailyMed label " + d, "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=" + set];
const ONC = "High-alert medication (antineoplastic agent) [ISMP]";

FDB_M("tebipenem-pivoxil", {
  inn: "Tebipenem pivoxil", atc: "J01DH06", cls: "Oral carbapenem (penem) antibacterial",
  linked: ["ertapenem", "meropenem", "nitrofurantoin", "fosfomycin"],
  forms: ["Film-coated tablets 300 mg (Utebzi) [FDA]."],
  moa: "Prodrug of tebipenem; binds penicillin-binding proteins and blocks cell-wall synthesis [FDA].",
  pk: ["Taken with or without food [FDA].", "Renally cleared — exposure falls with eGFR > 150 mL/min (not recommended) [FDA]."],
  ind: { adult: ["Complicated UTI including pyelonephritis (E. coli, K. pneumoniae, E. cloacae complex, K. oxytoca, E. faecalis) in adults with limited or no other oral options [FDA]."], paed: ["Not established < 18 y [FDA]."] },
  adult: [["cUTI / pyelonephritis", "600 mg (2 × 300 mg) orally every 6 h for 7–10 days (eGFR 60–150); do not exceed the recommended duration [FDA]."]],
  paed: { tiers: ["Not established [FDA]."], transition: "Adults only.", calcNote: "Fixed-dose calculator with eGFR table (enter CrCl/eGFR)." },
  adj: { renal: "eGFR 30–59: 300 mg every 6 h; 15–29: 300 mg every 12 h; < 15 or dialysis: insufficient data [FDA].", other: "Avoid with valproic acid/divalproex (lower valproate levels, seizures) [FDA]." },
  tox: { human: "Not established in primary source. [NEP]", animal: LD, manage: "Supportive; haemodialysis may remove [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Hypersensitivity to tebipenem or other beta-lactams [FDA].", "Primary or secondary carnitine deficiency or inborn errors that may cause it [FDA]."],
  ae: { common: ["Diarrhoea, headache, nausea, abdominal pain, raised liver enzymes (≥ 1%) [FDA]."], serious: ["Anaphylaxis [FDA]", "Seizures and CNS effects [FDA]", "Secondary carnitine deficiency (pivalate) [FDA]", "C. difficile infection [FDA]"] },
  monitor: ["Renal function [FDA].", "Neurological status in seizure-prone patients [FDA]."],
  local: notBT("Use NEML alternatives guided by culture."),
  calc: [
    { drug: "tebipenem-pivoxil", indication_id: "cuti", label: "cUTI — 600 mg every 6 h (7–10 days)", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 600, unit: "mg", per: "dose" }, interval_h: 6, caps: { max_daily: 2400, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "tablet", strength: 300, unit: "mg", whole: true }], rounding: "Whole tablets",
      renal: [{ crcl_min: 30, crcl_max: 59.999, action: "reduce_dose", set_value: 300, note: "eGFR 30–59: 300 mg every 6 h" },
        { crcl_min: 15, crcl_max: 29.999, action: "reduce_dose", set_value: 300, interval_h: 12, note: "eGFR 15–29: 300 mg every 12 h" },
        { crcl_min: 0, crcl_max: 14.999, action: "avoid", note: "eGFR < 15 or dialysis: insufficient data in the label" }],
      flags: ["7–10 days only", "Not with valproate", "eGFR > 150: not recommended"], sources: ["FDA"] }
  ],
  sources: [DM("UTEBZI (tebipenem pivoxil) tablets", "GlaxoSmithKline", "2026-06", "f0511453-5f6f-4e3a-b7d0-a5cfde985656"), NEML_SRC],
  dose: { tagline: "First oral carbapenem for complicated UTI when no other oral option — 600 mg every 6 h for 7–10 days.",
    adult: [{ ind: "cUTI", text: "600 mg q6h 7–10 d; renal table.", calc: ["cuti"] }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("treosulfan", {
  inn: "Treosulfan", atc: "L01AB02", cls: "Alkylating agent (conditioning before allogeneic HSCT)", risk: ONC,
  linked: ["fludarabine", "busulfan", "clonazepam"],
  forms: ["Lyophilised powder 1 g and 5 g single-dose vials (Grafapex) [FDA]."],
  moa: "Prodrug converted to epoxides that alkylate DNA, giving myeloablation and immunosuppression [FDA].",
  pk: ["Hazardous drug — special handling [FDA]."],
  ind: { adult: ["With fludarabine as a preparative regimen for allogeneic HSCT in AML or MDS [FDA]."], paed: ["Same, from 1 year of age [FDA]."] },
  adult: [["AML/MDS conditioning", "10 g/m² IV over 2 h daily on days −4, −3, −2 with fludarabine 30 mg/m²/day days −6 to −2; stem cells day 0 [FDA]."]],
  paed: { tiers: ["≥ 1 y: 10 g/m²/day × 3 days, as adults [FDA]."], transition: "Same dose by BSA.", calcNote: "BSA dosing by the transplant team — no calculator." },
  adj: { other: "Antiemetic premedication on a fixed schedule; clonazepam prophylaxis if seizure risk [FDA]." },
  tox: { human: "Profound myelosuppression [FDA].", animal: LD, manage: "Transplant support [NEP]." },
  contra: ["Hypersensitivity to any component [FDA]."],
  ae: { common: ["Musculoskeletal pain, stomatitis, fever, nausea, oedema, infection, vomiting (≥ 20%) [FDA]."], serious: ["Severe prolonged myelosuppression [FDA]", "Seizures [FDA]", "Skin toxicity in occluded/nappy areas [FDA]", "Raised bilirubin, ALT, creatinine [FDA]"] },
  monitor: ["Blood counts until engraftment [FDA].", "Neurological signs; skin hygiene on infusion days [FDA]."],
  local: notBT(),
  calc: [],
  sources: [DM("GRAFAPEX (treosulfan) for injection", "Medexus Pharma", "2025-01", "2d06b03c-17aa-0492-e063-6294a90abd8f"), ISMP_SRC, NEML_SRC],
  dose: { tagline: "Transplant conditioning with fludarabine for AML/MDS — 10 g/m² IV daily × 3 days (days −4 to −2).",
    boxedTitle: "Myelosuppression", boxed: "GRAFAPEX causes severe and prolonged myelosuppression at the recommended dosage. Hematopoietic stem cell transplantation is required to prevent potentially fatal complications of the prolonged myelosuppression. Monitor hematologic laboratory parameters [FDA].",
    adult: [{ ind: "AML/MDS before alloHSCT", text: "10 g/m²/day IV × 3 days." }],
    child: [{ ind: "≥ 1 y", text: "10 g/m²/day IV × 3 days." }] }
});

FDB_M("tiratricol", {
  inn: "Tiratricol (Triac)", atc: "H03AA04", cls: "Thyroid hormone receptor agonist (T3 analogue)",
  linked: ["levothyroxine", "liothyronine"],
  forms: ["Tablets for oral suspension 350 mcg, scored (Emcitate) — disperse in water; oral or feeding tube [FDA]."],
  moa: "Enters cells without the MCT8 transporter and activates thyroid hormone receptors, lowering TSH and T3 and reducing peripheral thyrotoxicosis [FDA].",
  pk: ["Tmax about 0.5 h [FDA].", "Cross-reacts with T3 immunoassays — measure total T3 by LC-MS/MS [FDA]."],
  ind: { adult: ["Peripheral thyrotoxicosis in MCT8 deficiency (Allan-Herndon-Dudley syndrome) [FDA].", "Not for primary hypothyroidism [FDA]."], paed: ["Same, in children [FDA]."] },
  adult: [["MCT8 deficiency", "Start 350 mcg/day (> 10 kg), once daily or in 2–3 doses; increase by 350 mcg/day about every 2 weeks to total T3 below the age-normal midpoint; max 50–60 mcg/kg/day by weight [FDA]."]],
  paed: { tiers: ["≤ 10 kg: start 175 mcg/day, steps of 175 mcg [FDA].", "> 10 kg: start 350 mcg/day, steps of 350 mcg [FDA].", "Max: < 10 kg 100 mcg/kg/day; 10–< 40 kg 80; 40–< 60 kg 60; ≥ 60 kg 50 mcg/kg/day [FDA]."], transition: "Same weight rules.", calcNote: "Starting-dose calculator by weight; titrate on total T3." },
  adj: { other: "New or worse thyrotoxicosis not settling in 2 weeks: reduce by 175 mcg (≤ 10 kg) or 350 mcg (> 10 kg) every 2 weeks [FDA]. Children < 8 y: consider periodic eye checks for cataract [FDA]." },
  tox: { human: "Thyrotoxicosis: tachycardia, hypertension, diarrhoea, sweating, irritability, insomnia [FDA].", animal: LD, manage: "Reduce or hold dose [FDA]." },
  contra: ["Primary hyperthyroidism [FDA]."],
  ae: { common: ["Diarrhoea, vomiting, rash, hyperhidrosis (≥ 5%) [FDA]."], serious: ["Thyrotoxicosis on starting and titrating [FDA]"] },
  monitor: ["Total T3 by LC-MS/MS about 2 weeks after each change, then every 6 months [FDA].", "Heart rate, blood pressure [FDA]."],
  local: notBT(),
  calc: [
    { drug: "tiratricol", indication_id: "start", label: "MCT8 deficiency — starting dose by weight", route: "PO", population: pop(0, null, null, null),
      basis: "band", dose: { value: null, unit: "mcg", per: "day" }, interval_h: 24, divided_doses: 1,
      bands: [
        { min_weight_kg: 0, max_weight_kg: 10.0001, text: "175 mcg/day (½ tablet), once daily or divided", daily: 175 },
        { min_weight_kg: 10.0001, max_weight_kg: null, text: "350 mcg/day (1 tablet), once daily or divided", daily: 350 }],
      caps: {}, weight_basis: "actual", formulations: [], rounding: "Half tablets (scored)", flags: ["Titrate every ~2 weeks on total T3 (LC-MS/MS)", "Max 50–100 mcg/kg/day by weight"], sources: ["FDA"] }
  ],
  sources: [DM("EMCITATE (tiratricol) tablets for oral suspension", "Rare Thyroid Therapeutics / Egetis", "2026-10", "48d9faab-9c60-4abd-b4b9-97ffa778c944"), NEML_SRC],
  dose: { tagline: "T3 analogue for MCT8 deficiency (Allan-Herndon-Dudley) — start 175 or 350 mcg/day by weight and titrate on total T3.",
    boxedTitle: "Not for obesity or weight loss", boxed: "Thyroid hormones, including EMCITATE, either alone or with other therapeutic agents, should not be used for the treatment of obesity or for weight loss [FDA].",
    adult: [{ ind: "MCT8 deficiency", text: "Start 350 mcg/day; titrate.", calc: ["start"] }],
    child: [{ ind: "MCT8 deficiency", text: "Start 175 (≤ 10 kg) or 350 mcg/day.", calc: ["start"] }] }
});

FDB_M("vilobelimab", {
  inn: "Vilobelimab", atc: "L04AJ", cls: "Anti-C5a monoclonal antibody (EUA)",
  linked: ["tocilizumab", "dexamethasone"],
  forms: ["Injection 200 mg/20 mL (10 mg/mL) single-dose vial for dilution (Gohibic) — US Emergency Use Authorization, not FDA-approved [FDA]."],
  moa: "Binds complement C5a and blocks its pro-inflammatory signalling while leaving C5b-9 formation intact [FDA].",
  pk: ["IV infusion over 30–60 min [FDA]."],
  ind: { adult: ["COVID-19 in hospitalised adults started within 48 h of invasive mechanical ventilation or ECMO (EUA only) [FDA]."], paed: ["Not authorised [FDA]."] },
  adult: [["COVID-19 on IMV/ECMO", "800 mg IV on days 1, 2, 4, 8, 15 and 22 while in hospital — max 6 doses [FDA]."]],
  paed: { tiers: ["Not authorised [FDA]."], transition: "Adults only.", calcNote: "Fixed 800 mg dose." },
  adj: {},
  tox: { human: "Not established in primary source. [NEP]", animal: LD, manage: "Supportive [NEP]." },
  contra: ["None identified under the EUA [FDA]."],
  ae: { common: ["Pneumonia, sepsis, delirium, pulmonary embolism, hypertension, pneumothorax, DVT, herpes simplex (≥ 3%) [FDA]."], serious: ["Serious infections [FDA]", "Hypersensitivity [FDA]"] },
  monitor: ["Signs of infection [FDA].", "Report serious adverse events (EUA requirement) [FDA]."],
  local: notBT(),
  calc: [
    { drug: "vilobelimab", indication_id: "covid", label: "COVID-19 on IMV/ECMO — 800 mg IV per dose (max 6 doses)", route: "IV", population: ADULT,
      basis: "fixed", dose: { value: 800, unit: "mg", per: "dose" }, interval_h: null, divided_doses: 1, caps: { max_single: 800, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "vial", strength: 10, unit: "mg/mL" }], rounding: "4 vials (80 mL)", flags: ["Days 1, 2, 4, 8, 15, 22", "Start within 48 h of intubation"], sources: ["FDA"] }
  ],
  sources: [DM("GOHIBIC (vilobelimab) injection — EUA fact sheet for healthcare providers", "InflaRx", "2025-01", "6a571038-1f6c-4e66-937c-ddf6e2a4e30a"), NEML_SRC],
  dose: { tagline: "Anti-C5a antibody under US emergency use for ventilated COVID-19 — 800 mg IV on days 1, 2, 4, 8, 15, 22.",
    adult: [{ ind: "COVID-19 on IMV/ECMO", text: "800 mg IV × up to 6 doses.", calc: ["covid"] }],
    child: [{ ind: "—", text: "Not authorised." }] }
});

FDB_M("dithranol", {
  inn: "Dithranol (anthralin)", atc: "D05AC01", cls: "Topical antipsoriatic (anthrone)",
  linked: ["calcipotriol", "coal-tar", "salicylic-acid"],
  forms: ["Microencapsulated cream 1.2% (Zithranol-RR) [FDA].", "Creams/ointments 0.1–3% elsewhere [UNVERIFIED-KNOWLEDGE]."],
  moa: "Anti-proliferative (inhibits DNA synthesis) and anti-inflammatory; induces lipid peroxidation in plaques [FDA].",
  pk: ["Acts locally; no liver enzyme inhibition [FDA]."],
  ind: { adult: ["Stable plaque psoriasis [FDA]."], paed: ["Safety and effectiveness not established [FDA]."] },
  adult: [["Plaque psoriasis", "Apply sparingly to plaques once daily; start short contact 5–15 min for at least 1 week, increase stepwise to 30 min, then wash off with cool–lukewarm water [FDA]."]],
  paed: { tiers: ["Not established [FDA]."], transition: "Adults.", calcNote: "Topical — no calculator." },
  adj: { preg: "Use only if clearly needed [FDA]." },
  tox: { human: "Severe irritation and burning with excess contact [FDA].", animal: LD, manage: "Wash off; reduce frequency [FDA]." },
  contra: ["Acute or actively inflamed psoriatic eruptions [FDA].", "Hypersensitivity to ingredients [FDA]."],
  ae: { common: ["Irritation and staining of surrounding skin; temporary discoloration of hair and nails [FDA]."], serious: ["Contact allergy (rare) [FDA]"] },
  monitor: ["Soreness or spreading lesions → reduce frequency or stop [FDA]."],
  local: notBT(),
  calc: [],
  sources: [DM("ZITHRANOL-RR (anthralin) microencapsulated cream 1.2%", "Elorac", "2010-01", "45bad116-0351-442f-8e49-f11089a955fd"), NEML_SRC],
  dose: { tagline: "Classic plaque-psoriasis cream — short-contact 5–30 min once daily, then wash off; stains skin and fabrics.",
    cautionTitle: "Avoid eyes and normal skin", caution: "Avoid contact with the eyes or mucous membranes. Exercise care when applying to the face or intertriginous skin areas. Discontinue use if a sensitivity reaction occurs or if excessive irritation develops [FDA].",
    adult: [{ ind: "Plaque psoriasis", text: "Once daily, 5–30 min contact." }],
    child: [{ ind: "—", text: "Not established." }] }
});

})();
/* Brands (PharmEasy India, MedEx Bangladesh), 2026-12-11 */
(function(){ const B = {"treosulfan":{"IN":[["Treoall","Hetero Healthcare Limited","Treoall 5 Gm Injection 1 No's"]],"BD":[["Treosulfan","Renata PLC","5 gm/vial"]],"src":["https://pharmeasy.in/online-medicine-order/treoall-5-gm-injection-1-no-s-4119848","https://medex.com.bd/brands/34515/treosulfan-5-gm-iv-infusion"]}};
  Object.entries(B).forEach(([id,b]) => { if (window.FDB && window.FDB[id] && !((window.FDB[id].brands||{}).IN||[]).length) window.FDB[id].brands = b; }); })();
