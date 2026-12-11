/* Clinical Disease Guide — Drug monograph database, batch CU-62 (11 Dec 2026): protionamide, terizidone, halothane, diphtheria antitoxin, tetanus toxoid.
   No current US label or UK SmPC: sources = WHO consolidated operational handbook on TB, Module 4 (2025) and WHO Model Formulary 2008.
   Same rules as js/fdb-a2.js. Uses FDB_M from js/fdb-a2.js (must load after it). */
(function () { // CU-62 scope
const NEML_SRC = ["BT-NEML", "National Essential Medicines List 2025 — Ministry of Health, Bhutan", ""];
const WMF = ["WHO-WMF", "WHO Model Formulary 2008 — World Health Organization (published 2009)", "https://iris.who.int/handle/10665/44053"];
const TB = ["WHO-TB", "WHO consolidated operational handbook on tuberculosis, Module 4: treatment and care — WHO, April 2025", "https://iris.who.int/handle/10665/381095"];
const notBT = (alt) => ({ neml: "Not on the Bhutan NEML 2025 [BT-NEML]." + (alt ? " " + alt : ""), strengths: "Not available through the Bhutan formulary.", stg: "Not in Bhutan STG 2024 [BT-STG]." });
const LD = "Animal LD50: Not established in primary source. [NEP]";
const ADULT = { min_age_months: 216, max_age_months: null, min_weight_kg: null, max_weight_kg: null };
const pop = (a, b, w1, w2) => ({ min_age_months: a, max_age_months: b, min_weight_kg: w1, max_weight_kg: w2 });
const NOFDA = "No current US FDA label or UK SmPC; WHO sources used.";

FDB_M("protionamide", {
  inn: "Protionamide (prothionamide)", atc: "J04AD01", cls: "Thioamide second-line antituberculosis drug", risk: "Standard",
  linked: ["ethionamide", "cycloserine", "terizidone", "bedaquiline", "linezolid"],
  forms: ["Film-coated tablets 250 mg [WHO-TB].", NOFDA],
  moa: "Prodrug activated by mycobacterial EthA; inhibits InhA and mycolic-acid synthesis, like isoniazid [WHO-TB].",
  pk: ["Half-life 2–3 h; hepatic metabolism [WHO-TB].", "Near-complete but erratic oral absorption [WHO-TB].", "CSF levels approach serum [WHO-TB]."],
  ind: { adult: ["MDR/RR-TB when needed to complete a regimen (Group C); interchangeable with ethionamide [WHO-TB]."], paed: ["Children: weight bands in WHO handbook Annex 4 [WHO-TB]."] },
  adult: [["MDR/RR-TB", "15–20 mg/kg/day, max 1 g/day; once daily preferred, or 2 divided doses until tolerated; ramp up gradually for GI upset [WHO-TB]."], ["Cross-resistance", "Complete with ethionamide; with isoniazid if inhA mutation [WHO-TB]."]],
  paed: { tiers: ["Use the WHO Annex 4 weight-band table [WHO-TB].", "250 mg tablets may be crushed in 10 mL water for young children [WHO-TB]."], transition: "Adult mg/kg.", calcNote: "Adult mg/kg calculator; children by WHO bands." },
  adj: { renal: "No change in renal failure or dialysis [WHO-TB].", preg: "Generally avoided (nausea, low TSH, teratogenicity reports); monitor TSH if used [WHO-TB].", other: "Breastfeeding: ~20% of infant dose passes into milk — give the infant vitamin B6 [WHO-TB]." },
  tox: { human: "Not described [NEP].", animal: LD, manage: "Supportive [NEP]." },
  contra: ["Known resistance (inhA/thioamide) [WHO-TB]."],
  ae: { common: ["Nausea, vomiting, GI upset [WHO-TB]."], serious: ["Hypothyroidism (low TSH) [WHO-TB]", "Hepatotoxicity [UNVERIFIED-KNOWLEDGE]"] },
  monitor: ["TSH; liver tests [WHO-TB] [UNVERIFIED-KNOWLEDGE]."],
  local: notBT("MDR-TB drugs supplied through the national TB programme."),
  calc: [
    { drug: "protionamide", indication_id: "adult", label: "MDR/RR-TB, adults — 15–20 mg/kg/day (max 1 g)", route: "PO", population: ADULT,
      basis: "mg_per_kg", dose: { value: 15, value_max: 20, unit: "mg", per: "day" }, interval_h: 24, divided_doses: 1, caps: { max_single: 1000, max_daily: 1000, unit: "mg" }, weight_basis: "actual",
      formulations: [{ form: "tablet", strength: 250, unit: "mg" }], rounding: "Nearest 250 mg tablet",
      flags: ["Once daily, or 2 doses if poorly tolerated", "Children: WHO Annex 4 bands"], sources: ["WHO-TB"] }
  ],
  sources: [TB, NEML_SRC],
  dose: { tagline: "Second-line TB thioamide — 15–20 mg/kg/day (max 1 g), usually once daily; watch thyroid and GI tolerance.",
    adult: [{ ind: "MDR/RR-TB", text: "15–20 mg/kg/day, max 1 g.", calc: ["adult"] }],
    child: [{ ind: "MDR/RR-TB", text: "WHO weight-band table (handbook Annex 4)." }] }
});

FDB_M("terizidone", {
  inn: "Terizidone", atc: "J04AK03", cls: "Second-line antituberculosis drug (two linked cycloserine molecules)", risk: "Standard",
  linked: ["cycloserine", "protionamide", "bedaquiline", "linezolid"],
  forms: ["Capsules 250 mg [WHO-TB].", NOFDA],
  moa: "D-alanine analogue blocking peptidoglycan formation in the mycobacterial cell wall [WHO-TB].",
  pk: ["Half-life ~10 h; renally excreted [WHO-TB].", "Best on an empty stomach; CSF levels approach serum [WHO-TB]."],
  ind: { adult: ["MDR/RR-TB (Group B), interchangeable with cycloserine [WHO-TB]."], paed: ["Children: WHO Annex 4 weight bands [WHO-TB]."] },
  adult: [["MDR/RR-TB", "10–15 mg/kg/day, max 1 g/day [WHO-TB]."], ["Renal failure / dialysis", "250 mg once daily or 500 mg three times weekly; keep peak < 35 mcg/mL if levels available [WHO-TB]."], ["Vitamin B6", "Often given, but evidence insufficient for routine use [WHO-TB]."]],
  paed: { tiers: ["WHO Annex 4 weight-band table [WHO-TB]."], transition: "Adult mg/kg.", calcNote: "Adult mg/kg; children by WHO bands." },
  adj: { renal: "250 mg daily or 500 mg three times weekly [WHO-TB].", preg: "Not well studied; no teratogenicity documented [WHO-TB]." },
  tox: { human: "Neuropsychiatric toxicity, seizures [WHO-TB] [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "Stop; pyridoxine; seizure control [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Uncontrolled epilepsy, severe psychiatric illness [UNVERIFIED-KNOWLEDGE]."],
  ae: { common: ["Headache, dizziness, mood change [UNVERIFIED-KNOWLEDGE]."], serious: ["Seizures (more with imipenem-cilastatin) [WHO-TB]", "Psychosis, depression, suicidality [UNVERIFIED-KNOWLEDGE]"] },
  monitor: ["Mental state; drug levels in renal failure [WHO-TB]."],
  local: notBT("Supplied through the national TB programme."),
  calc: [
    { drug: "terizidone", indication_id: "adult", label: "MDR/RR-TB, adults — 10–15 mg/kg/day (max 1 g)", route: "PO", population: ADULT,
      basis: "mg_per_kg", dose: { value: 10, value_max: 15, unit: "mg", per: "day" }, interval_h: 24, divided_doses: 1, caps: { max_single: 1000, max_daily: 1000, unit: "mg" }, weight_basis: "actual",
      formulations: [{ form: "capsule", strength: 250, unit: "mg", whole: true }], rounding: "Nearest 250 mg capsule",
      renal_note: "Renal failure/dialysis: 250 mg once daily or 500 mg three times weekly [WHO-TB].",
      flags: ["Empty stomach", "Children: WHO Annex 4 bands"], sources: ["WHO-TB"] }
  ],
  sources: [TB, NEML_SRC],
  dose: { tagline: "Cycloserine-equivalent TB drug — 10–15 mg/kg/day (max 1 g); 250 mg daily in renal failure; watch mood and seizures.",
    adult: [{ ind: "MDR/RR-TB", text: "10–15 mg/kg/day, max 1 g.", calc: ["adult"] }],
    child: [{ ind: "MDR/RR-TB", text: "WHO weight-band table (handbook Annex 4)." }] }
});

FDB_M("halothane", {
  inn: "Halothane", atc: "N01AB01", cls: "Volatile inhalational anaesthetic", risk: "Standard",
  linked: ["isoflurane", "sevoflurane", "ketamine"],
  forms: ["Volatile liquid for inhalation via a calibrated vaporizer [WHO-WMF].", NOFDA],
  moa: "Volatile general anaesthetic [UNVERIFIED-KNOWLEDGE].",
  pk: ["Inhaled; ≥ 3 months between exposures [WHO-WMF]."],
  ind: { adult: ["Induction and maintenance of anaesthesia [WHO-WMF]."], paed: ["Induction and maintenance [WHO-WMF]."] },
  adult: [["Induction", "Increase inspired concentration gradually to 2–4% in oxygen or nitrous oxide–oxygen [WHO-WMF]."], ["Maintenance", "0.5–2% [WHO-WMF]."]],
  paed: { tiers: ["Induction 1.5–2%; maintenance 0.5–2% [WHO-WMF].", "Dental procedures < 18 y only in hospital (arrhythmia risk) [WHO-WMF]."], transition: "Adult concentrations.", calcNote: "Vaporizer % — no calculator." },
  adj: { other: "Take an anaesthetic history: previous halothane exposure and reactions [WHO-WMF]." },
  tox: { human: "Arrhythmias, respiratory depression, hepatic damage [WHO-WMF].", animal: LD, manage: "Stop the agent; support ventilation and circulation [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Unexplained jaundice or fever after previous halothane [WHO-WMF].", "Family history of malignant hyperthermia [WHO-WMF].", "Raised CSF pressure; porphyria [WHO-WMF]."],
  ae: { common: ["Bradycardia, hypotension [WHO-WMF] [UNVERIFIED-KNOWLEDGE]."], serious: ["Arrhythmias (with adrenaline, in dental anaesthesia) [WHO-WMF]", "Respiratory depression [WHO-WMF]", "Halothane hepatitis [WHO-WMF]", "Malignant hyperthermia [UNVERIFIED-KNOWLEDGE]"] },
  monitor: ["ECG, SpO2, temperature [UNVERIFIED-KNOWLEDGE]."],
  local: notBT("Isoflurane or sevoflurane per hospital anaesthesia supply."),
  calc: [],
  sources: [WMF, NEML_SRC],
  dose: { tagline: "Older volatile anaesthetic — induction 2–4% (children 1.5–2%), maintenance 0.5–2%; avoid re-exposure within 3 months.",
    adult: [{ ind: "Anaesthesia", text: "Induction 2–4%; maintenance 0.5–2%." }],
    child: [{ ind: "Anaesthesia", text: "Induction 1.5–2%; maintenance 0.5–2%." }] }
});

FDB_M("diphtheria-antitoxin", {
  inn: "Diphtheria antitoxin (equine)", atc: "J06AA01", cls: "Equine hyperimmune antiserum", risk: "Standard",
  linked: ["dtp-vaccine", "td-vaccine", "benzylpenicillin", "erythromycin"],
  forms: ["Injection 10,000 IU and 20,000 IU vials (from immunised horses) [WHO-WMF].", NOFDA],
  moa: "Neutralises circulating diphtheria toxin not yet bound to tissues [WHO-WMF] [UNVERIFIED-KNOWLEDGE].",
  pk: ["IM; large doses partly IV [WHO-WMF]."],
  ind: { adult: ["Passive immunisation in suspected diphtheria — give without waiting for bacteriological confirmation [WHO-WMF]."], paed: ["Same doses as adults [WHO-WMF]."] },
  adult: [["Mild–moderate diphtheria", "10,000–30,000 IU IM [WHO-WMF]."], ["Severe diphtheria", "40,000–100,000 IU; above 40,000 IU give part IM, then the bulk IV 0.5–2 h later [WHO-WMF]."], ["Test dose", "Give a test dose first to exclude hypersensitivity; adrenaline and resuscitation ready [WHO-WMF]."], ["Not for prophylaxis", "Not used to prevent diphtheria (hypersensitivity risk) [WHO-WMF]."]],
  paed: { tiers: ["Same IU doses as adults [WHO-WMF]."], transition: "Same.", calcNote: "Fixed IU by severity." },
  adj: { other: "National recommendations may vary [WHO-WMF]." },
  tox: { human: "Not described [NEP].", animal: LD, manage: "Treat anaphylaxis [WHO-WMF]." },
  contra: ["None absolute in diphtheria; test dose first [WHO-WMF]."],
  ae: { common: ["Injection-site reactions [UNVERIFIED-KNOWLEDGE]."], serious: ["Anaphylaxis with urticaria, hypotension, dyspnoea, shock [WHO-WMF]", "Serum sickness up to 12 days later [WHO-WMF]"] },
  monitor: ["Observe after the full dose [WHO-WMF]."],
  local: notBT("Obtain via the national programme / referral hospital."),
  calc: [
    { drug: "diphtheria-antitoxin", indication_id: "mild", label: "Mild–moderate diphtheria — 10,000–30,000 IU IM", route: "IM", population: pop(null, null, null, null),
      basis: "fixed", dose: { value: 10000, value_max: 30000, unit: "IU", per: "dose" }, interval_h: null, caps: { max_single: 30000, unit: "IU" }, weight_basis: "NEP",
      formulations: [], rounding: "Whole vials", flags: ["Test dose first", "Same dose for children"], sources: ["WHO-WMF"] },
    { drug: "diphtheria-antitoxin", indication_id: "severe", label: "Severe diphtheria — 40,000–100,000 IU (part IM, bulk IV)", route: "IM/IV", population: pop(null, null, null, null),
      basis: "fixed", dose: { value: 40000, value_max: 100000, unit: "IU", per: "dose" }, interval_h: null, caps: { max_single: 100000, unit: "IU" }, weight_basis: "NEP",
      formulations: [], rounding: "Whole vials", flags: ["> 40,000 IU: first part IM, rest IV after 0.5–2 h", "Test dose first"], sources: ["WHO-WMF"] }
  ],
  sources: [WMF, NEML_SRC],
  dose: { tagline: "Equine antitoxin for suspected diphtheria — 10,000–30,000 IU (severe 40,000–100,000 IU) after a test dose; give before confirmation.",
    cautionTitle: "Hypersensitivity",
    caution: "Precautions: initial test dose to exclude hypersensitivity; observation required after full dose (epinephrine (adrenaline) and resuscitation facilities should be available). [WHO-WMF]",
    adult: [{ ind: "Mild–moderate", text: "10,000–30,000 IU.", calc: ["mild"] }, { ind: "Severe", text: "40,000–100,000 IU.", calc: ["severe"] }],
    child: [{ ind: "Mild–moderate", text: "Same as adults.", calc: ["mild"] }, { ind: "Severe", text: "Same as adults.", calc: ["severe"] }] }
});

FDB_M("tetanus-toxoid", {
  inn: "Tetanus toxoid vaccine (adsorbed, single antigen)", atc: "J07AM01", cls: "Inactivated toxoid vaccine", risk: "Standard",
  linked: ["td-vaccine", "dtp-vaccine", "tetanus-immunoglobulin"],
  forms: ["Injection, tetanus toxoid adsorbed onto a mineral carrier; 0.5 mL dose [WHO-WMF].", NOFDA],
  moa: "Induces antitoxin antibodies [WHO-WMF].",
  pk: ["IM [WHO-WMF]."],
  ind: { adult: ["Active immunisation against tetanus, including women of child-bearing age to prevent neonatal tetanus [WHO-WMF].", "Wound management (clean and tetanus-prone wounds) [WHO-WMF]."], paed: ["Children receive tetanus in DTP and booster combinations [WHO-WMF]."] },
  adult: [["Unimmunised adolescents/adults", "3 × 0.5 mL IM: ≥ 4 weeks between doses 1 and 2, 6 months between 2 and 3; then 2 boosters at least 1 year apart [WHO-WMF]."], ["Pregnant, unimmunised", "2 doses ≥ 4 weeks apart (second ≥ 2 weeks before delivery), third 6 months later, then 2 boosters at yearly intervals [WHO-WMF]."], ["Adult reinforcement", "2 doses, 10 years after the primary course and 10 years later [WHO-WMF]."], ["Wounds", "0.5 mL if primary course incomplete or boosters not up to date; add tetanus immunoglobulin for tetanus-prone wounds [WHO-WMF]."], ["Combined preferred", "For wound prophylaxis use combined diphtheria–tetanus (Td) rather than TT alone [WHO-WMF]."]],
  paed: { tiers: ["Childhood schedule uses DTP-containing vaccines (5–6 doses) [WHO-WMF]."], transition: "TT/Td from adolescence.", calcNote: "Fixed 0.5 mL." },
  adj: { other: "Some countries limit to 5 lifetime doses [WHO-WMF]." },
  tox: { human: "Not described [NEP].", animal: LD, manage: "Not applicable [NEP]." },
  contra: ["Severe reaction to a previous dose (general vaccine contraindication) [WHO-WMF] [UNVERIFIED-KNOWLEDGE]."],
  ae: { common: ["Injection-site pain and swelling [UNVERIFIED-KNOWLEDGE]."], serious: ["Hypersensitivity (rare) [UNVERIFIED-KNOWLEDGE]"] },
  monitor: ["Record doses on the immunisation card [UNVERIFIED-KNOWLEDGE]."],
  local: notBT("Bhutan uses Td per the national immunisation schedule."),
  calc: [
    { drug: "tetanus-toxoid", indication_id: "all", label: "Tetanus toxoid — 0.5 mL IM per dose", route: "IM", population: pop(null, null, null, null),
      basis: "fixed", dose: { value: 0.5, unit: "mL", per: "dose" }, interval_h: null, caps: { max_single: 0.5, unit: "mL" }, weight_basis: "NEP",
      formulations: [], rounding: "Whole dose", flags: ["Schedule depends on prior doses", "Prefer Td for wounds"], sources: ["WHO-WMF"] }
  ],
  sources: [WMF, NEML_SRC],
  dose: { tagline: "Single-antigen tetanus vaccine — 0.5 mL IM; 3-dose primary course then boosters; pregnant women 2 doses ≥ 4 weeks apart.",
    adult: [{ ind: "Primary / pregnancy / wounds", text: "0.5 mL IM per dose.", calc: ["all"] }],
    child: [{ ind: "—", text: "Children use DTP-containing vaccines." }] }
});

})();
/* Brands (PharmEasy India, MedEx Bangladesh), 2026-12-11 */
(function(){ const B = {"halothane":{"IN":[],"BD":[["Halosin","Advanced Chemical Industries PLC","1.87 gm/ml"]],"src":["https://medex.com.bd/brands/15292/halosin-187-gm-nebuliser-solution"]}};
  Object.entries(B).forEach(([id,b]) => { if (window.FDB && window.FDB[id] && !((window.FDB[id].brands||{}).IN||[]).length) window.FDB[id].brands = b; }); })();
