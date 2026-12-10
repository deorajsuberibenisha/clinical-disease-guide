/* Clinical Disease Guide — Drug monograph database, batch FX-41 (10 Dec 2026): tiabendazole, pegademase, cinoxacin, carbenicillin, enflurane.
   Remaining index drugs with current labels. Sources: FDA labels (DailyMed set IDs) unless tagged otherwise.
   Same rules as js/fdb-a2.js. Uses FDB_M from js/fdb-a2.js (must load after it). */
(function () { // FX-41 scope
const NEML_SRC = ["BT-NEML", "National Essential Medicines List 2025 — Ministry of Health, Bhutan", ""];
const ISMP_SRC = ["ISMP", "ISMP list of high-alert medications in acute care settings — ISMP/ECRI", "https://home.ecri.org/blogs/guidance-insights-tools/high-alert-medications-in-acute-care-settings"];
const CU_DM = id => "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=" + id;
const notBT = (alt) => ({ neml: "Not on the Bhutan NEML 2025 [BT-NEML]." + (alt ? " " + alt : ""), strengths: "Not available through the Bhutan formulary.", stg: "Not in Bhutan STG 2024 [BT-STG]." });
const LD = "Animal LD50: Not established in primary source. [NEP]";
const ADULT = { min_age_months: 216, max_age_months: null, min_weight_kg: null, max_weight_kg: null };
const pop = (a, b, w1, w2) => ({ min_age_months: a, max_age_months: b, min_weight_kg: w1, max_weight_kg: w2 });
const DISC = "Discontinued in the US — last FDA label shown; check local availability.";

FDB_M("tiabendazole", {
  inn: "Tiabendazole (thiabendazole)", atc: "P02CA02", cls: "Benzimidazole anthelmintic",
  linked: ["albendazole", "ivermectin", "mebendazole"],
  forms: ["Chewable tablets 500 mg; suspension 500 mg/5 mL [FDA].", DISC],
  moa: "Inhibits helminth fumarate reductase [UNVERIFIED-KNOWLEDGE].",
  pk: ["After meals; chew tablets [FDA]."],
  ind: { adult: ["Strongyloidiasis; cutaneous larva migrans; visceral larva migrans; trichinosis (symptom relief); intestinal roundworms when the above coexist [FDA]."], paed: ["Same; limited data under 30 lb (13.6 kg) [FDA]."] },
  adult: [["Dose by weight (chart)", "≈ 10 mg/lb (22 mg/kg) per dose twice daily, e.g. 1.5 g twice daily at ≥ 150 lb; max 3 g/day [FDA]."], ["Duration", "Strongyloides, CLM, roundworms: 2 days; VLM: 7 days; trichinosis: 2–4 days [FDA]."], ["Alternative", "Single 50 mg/kg (more side effects) [FDA]."]],
  paed: { tiers: ["Same weight chart (0.25 g per dose at 30 lb) [FDA]."], transition: "Same mg/kg.", calcNote: "Chart ≈ 22 mg/kg per dose (10 mg/lb), cap 1.5 g." },
  adj: { renal: "Use caution [UNVERIFIED-KNOWLEDGE].", hepatic: "Use caution [UNVERIFIED-KNOWLEDGE]." },
  tox: { human: "Visual disturbance, nausea, dizziness [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "Supportive [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Hypersensitivity [FDA].", "Prophylaxis of pinworm [FDA]."],
  ae: { common: ["Anorexia, nausea, vomiting, dizziness, drowsiness [UNVERIFIED-KNOWLEDGE]."], serious: ["Erythema multiforme, fatal SJS [FDA]", "Frequent CNS effects — avoid driving [FDA]", "Jaundice, cholestasis, liver damage [FDA]"] },
  monitor: ["LFTs if prolonged; stool for larvae [UNVERIFIED-KNOWLEDGE]."],
  local: notBT(),
  calc: [
    { drug: "tiabendazole", indication_id: "std", label: "Standard — ≈ 22 mg/kg (10 mg/lb) twice daily after meals", route: "PO", population: pop(null, null, 13.6, null),
      basis: "mg_per_kg", dose: { value: 22, unit: "mg", per: "dose" }, interval_h: 12, caps: { max_single: 1500, max_daily: 3000, unit: "mg" }, weight_basis: "actual",
      formulations: [{ form: "suspension", strength: 100, unit: "mg/mL" }, { form: "chewable tablet", strength: 500, unit: "mg" }], rounding: "Chart steps of 250 mg", flags: ["2 days (VLM 7 days)", "Label chart by weight"], sources: ["FDA"] }
  ],
  sources: [["FDA", "MINTEZOL (thiabendazole) chewable tablets and suspension — NDA016096/016097, label 2003 (Drugs@FDA)", "https://www.accessdata.fda.gov/drugsatfda_docs/label/2003/16096slr033,16097slr026_mintezol_lbl.pdf"], NEML_SRC],
  dose: { tagline: "Old benzimidazole for strongyloides and larva migrans (superseded by ivermectin/albendazole) — ~22 mg/kg BD (max 3 g/day) for 2 days.",
    adult: [{ ind: "Strongyloides / CLM", text: "22 mg/kg BD × 2 d.", calc: ["std"] }],
    child: [{ ind: "≥ 13.6 kg", text: "22 mg/kg BD.", calc: ["std"] }] }
});

FDB_M("pegademase", {
  inn: "Pegademase bovine", atc: "L03AX09", cls: "PEG-conjugated adenosine deaminase (enzyme replacement)",
  linked: ["elapegademase"],
  forms: ["Injection 375 units/1.5 mL (250 units/mL) single-use vial [FDA].", "Replaced by elapegademase (2019) [UNVERIFIED-KNOWLEDGE].", DISC],
  moa: "Replaces adenosine deaminase, clearing toxic purine metabolites in lymphocytes [UNVERIFIED-KNOWLEDGE].",
  pk: ["IM weekly [FDA]."],
  ind: { adult: ["—"], paed: ["ADA-deficient SCID unsuitable for or failing bone marrow transplant; from birth [FDA]."] },
  adult: [["—", "Paediatric indication (any age at diagnosis) [FDA]."]],
  paed: { tiers: ["10 U/kg, then 15 U/kg, then 20 U/kg weekly IM; usual maintenance 20 U/kg/week; increase by 5 U/kg if needed; max single dose 30 U/kg [FDA]."], transition: "Same.", calcNote: "Units/kg weekly." },
  adj: {},
  tox: { human: "—", animal: LD, manage: "—" },
  contra: ["Not for preparation or support of bone marrow transplant [FDA].", "Severe thrombocytopenia (IM) [FDA]."],
  ae: { common: ["Headache, injection-site pain [FDA]."], serious: ["Haemolytic anaemia, thrombocytopenia [UNVERIFIED-KNOWLEDGE]", "Antibody-mediated loss of effect [FDA]"] },
  monitor: ["Plasma ADA activity and red-cell dATP; lymphocyte counts [FDA]."],
  local: notBT(),
  calc: [
    { drug: "pegademase", indication_id: "maint", label: "ADA-SCID — 20 U/kg IM weekly (start 10 → 15 → 20)", route: "IM", population: pop(null, null, null, null),
      basis: "mg_per_kg", dose: { value: 20, unit: "units", per: "dose" }, interval_h: 168, caps: {}, weight_basis: "actual",
      formulations: [{ form: "vial", strength: 250, unit: "units/mL" }], rounding: "0.1 mL", flags: ["Max single dose 30 U/kg", "First doses 10 then 15 U/kg"], sources: ["FDA"] }
  ],
  sources: [["FDA", "ADAGEN (pegademase bovine) injection — BLA019818, label 2014 (Drugs@FDA)", "https://www.accessdata.fda.gov/drugsatfda_docs/label/2014/019818s053lbl.pdf"], NEML_SRC],
  dose: { tagline: "Weekly IM enzyme replacement for ADA-deficient SCID (superseded) — 10, 15, then 20 U/kg weekly; max 30 U/kg.",
    adult: [{ ind: "ADA-SCID", text: "20 U/kg weekly.", calc: ["maint"] }],
    child: [{ ind: "ADA-SCID", text: "10 → 15 → 20 U/kg weekly.", calc: ["maint"] }] }
});

FDB_M("cinoxacin", {
  inn: "Cinoxacin", atc: "J01MB06", cls: "Quinolone urinary antibacterial",
  linked: ["nalidixic-acid", "ciprofloxacin", "nitrofurantoin"],
  forms: ["Capsules 250 mg, 500 mg [FDA].", DISC],
  moa: "Inhibits DNA gyrase [UNVERIFIED-KNOWLEDGE].",
  pk: ["2 h away from antacids, iron, zinc, sucralfate [FDA]."],
  ind: { adult: ["Initial and recurrent UTI (E. coli, Proteus, Klebsiella, Enterobacter); prophylaxis up to 5 months in recurrent UTI in women [FDA]."], paed: ["Not established under 18 y [FDA]."] },
  adult: [["UTI", "1 g/day: 500 mg twice daily or 250 mg four times daily for 7–14 days [FDA]."], ["Kidney (after 500 mg load)", "CrCl 50–80: 250 mg TDS; 20–50: 250 mg BD; < 20: 250 mg daily; not in anuria [FDA]."]],
  paed: { tiers: ["Not established [FDA]."], transition: "Adults.", calcNote: "500 mg BD; renal steps." },
  adj: { renal: "Stepwise reduction; avoid in anuria [FDA]." },
  tox: { human: "—", animal: LD, manage: "Supportive [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Hypersensitivity to cinoxacin or other quinolones [FDA]."],
  ae: { common: ["Nausea, anorexia, vomiting, cramps, taste change, diarrhoea, headache, dizziness, rash [FDA]."], serious: ["Anaphylaxis [FDA]", "Arthropathy in juvenile animals [FDA]", "Seizures; photosensitivity [UNVERIFIED-KNOWLEDGE]"] },
  monitor: ["Urine culture [FDA]."],
  local: notBT(),
  calc: [
    { drug: "cinoxacin", indication_id: "uti", label: "UTI — 500 mg twice daily × 7–14 days", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 500, unit: "mg", per: "dose" }, interval_h: 12, caps: { max_daily: 1000, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "capsule", strength: 250, unit: "mg", whole: true }], rounding: "Whole capsules",
      renal: [{ crcl_min: 50, crcl_max: 80, action: "reduce_dose", set_value: 250, interval_h: 8, note: "CrCl 50–80: 250 mg every 8 h" }, { crcl_min: 20, crcl_max: 49.999, action: "reduce_dose", set_value: 250, interval_h: 12, note: "CrCl 20–50: 250 mg every 12 h" }, { crcl_min: 0, crcl_max: 19.999, action: "reduce_dose", set_value: 250, interval_h: 24, note: "CrCl < 20: 250 mg daily (not in anuria)" }],
      flags: [], sources: ["FDA"] }
  ],
  sources: [["FDA", "CINOBAC (cinoxacin) capsules — NDA018067, label 2002 (Drugs@FDA)", "https://www.accessdata.fda.gov/drugsatfda_docs/label/2002/18067s29lbl.pdf"], NEML_SRC],
  dose: { tagline: "Old quinolone for UTI (discontinued) — 500 mg BD for 7–14 days, reduced in kidney impairment.",
    boxedTitle: "WARNINGS",
    boxed: "THE SAFETY AND EFFECTIVENESS OF CINOXACIN IN PEDIATRIC PATIENTS, PREGNANT WOMEN, AND LACTATING WOMEN HAVE NOT BEEN ESTABLISHED.",
    adult: [{ ind: "UTI", text: "500 mg BD.", calc: ["uti"] }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("carbenicillin", {
  inn: "Carbenicillin (indanyl sodium, oral)", atc: "J01CA03", cls: "Carboxypenicillin (urinary)",
  linked: ["piperacillin-tazobactam", "nitrofurantoin", "ciprofloxacin"],
  forms: ["Tablets equivalent to 382 mg carbenicillin [FDA].", DISC],
  moa: "Inhibits cell-wall synthesis; high urinary levels [UNVERIFIED-KNOWLEDGE].",
  pk: ["Low blood levels — urinary use only [FDA]."],
  ind: { adult: ["UTI and asymptomatic bacteriuria (incl. Pseudomonas, Enterococcus); prostatitis [FDA]."], paed: ["Not established [FDA]."] },
  adult: [["UTI (E. coli, Proteus, Enterobacter)", "1–2 tablets four times daily [FDA]."], ["Pseudomonas, Enterococcus; prostatitis", "2 tablets four times daily [FDA]."]],
  paed: { tiers: ["Not established [FDA]."], transition: "Adults.", calcNote: "382–764 mg QDS." },
  adj: { renal: "Lower urinary levels in renal failure [UNVERIFIED-KNOWLEDGE]." },
  tox: { human: "—", animal: LD, manage: "Supportive [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Penicillin allergy [FDA]."],
  ae: { common: ["Nausea, bad taste, diarrhoea, vomiting, flatulence, glossitis [FDA]."], serious: ["Anaphylaxis [FDA]", "C. difficile [UNVERIFIED-KNOWLEDGE]"] },
  monitor: ["Urine culture [UNVERIFIED-KNOWLEDGE]."],
  local: notBT(),
  calc: [
    { drug: "carbenicillin", indication_id: "uti", label: "UTI — 1–2 tablets (382–764 mg) four times daily", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 382, value_max: 764, unit: "mg", per: "dose" }, interval_h: 6, caps: { max_single: 764, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "tablet", strength: 382, unit: "mg", whole: true }], rounding: "Whole tablets", flags: ["Pseudomonas/prostatitis: 2 tablets"], sources: ["FDA"] }
  ],
  sources: [["FDA", "GEOCILLIN (carbenicillin indanyl sodium) tablets — NDA050435, label 2007 (Drugs@FDA)", "https://www.accessdata.fda.gov/drugsatfda_docs/label/2008/050435s009lbl.pdf"], NEML_SRC],
  dose: { tagline: "Oral carboxypenicillin for UTI and prostatitis (discontinued) — 1–2 tablets (382 mg) four times daily.",
    adult: [{ ind: "UTI", text: "1–2 tabs QDS.", calc: ["uti"] }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("enflurane", {
  inn: "Enflurane", atc: "N01AB04", cls: "Halogenated volatile anaesthetic",
  linked: ["isoflurane", "sevoflurane", "desflurane", "dantrolene"],
  forms: ["Liquid for inhalation 125 and 250 mL [FDA].", DISC],
  moa: "Volatile general anaesthetic [UNVERIFIED-KNOWLEDGE].",
  pk: ["Partly metabolised to fluoride [UNVERIFIED-KNOWLEDGE]."],
  ind: { adult: ["Induction and maintenance of general anaesthesia; analgesia in vaginal delivery; low-dose supplement at Caesarean [FDA]."], paed: ["As adults (hyperkalaemia caution) [FDA]."] },
  adult: [["Induction", "2–4.5% inspired gives surgical anaesthesia in 7–10 min [FDA]."], ["Maintenance", "0.5–3%; do not exceed 3% [FDA]."]],
  paed: { tiers: ["Calibrated vaporiser; titrate [FDA]."], transition: "Same.", calcNote: "Inhaled % — no calculator." },
  adj: { renal: "Fluoride nephrotoxicity risk [UNVERIFIED-KNOWLEDGE]." },
  tox: { human: "Deep anaesthesia, seizure-like EEG [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "Stop; ventilate [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Seizure disorders [FDA].", "Sensitivity to enflurane or other halogenated anaesthetics [FDA].", "Known or suspected malignant hyperthermia susceptibility [FDA]."],
  ae: { common: ["Hypotension, respiratory depression, shivering, nausea [UNVERIFIED-KNOWLEDGE]."], serious: ["Malignant hyperthermia [FDA]", "Perioperative hyperkalaemia and arrest in children with neuromuscular disease [FDA]", "Seizure activity at high concentration [UNVERIFIED-KNOWLEDGE]", "Uterine relaxation and bleeding [FDA]"] },
  monitor: ["ECG, BP, ETCO2, temperature [UNVERIFIED-KNOWLEDGE]."],
  local: notBT(),
  calc: [],
  sources: [["FDA", "ETHRANE (enflurane, USP) — NDA017087, label 2010 (Drugs@FDA)", "https://www.accessdata.fda.gov/drugsatfda_docs/label/2010/017087s048lbl.pdf"], NEML_SRC],
  dose: { tagline: "Older volatile anaesthetic — induction 2–4.5%, maintenance 0.5–3% (max 3%); avoid in epilepsy.",
    adult: [{ ind: "Anaesthesia", text: "Induce 2–4.5%; maintain ≤ 3%." }],
    child: [{ ind: "Anaesthesia", text: "Titrate by vaporiser." }] }
});


})();
/* Brands (PharmEasy India, MedEx Bangladesh), 2026-12-10 */
(function(){ const B = {};
  Object.entries(B).forEach(([id,b]) => { if (window.FDB && window.FDB[id] && !((window.FDB[id].brands||{}).IN||[]).length) window.FDB[id].brands = b; }); })();
