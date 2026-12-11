/* Clinical Disease Guide — Drug monograph database, batch CU-54 (11 Dec 2026): streptozocin, taurolidine, lenograstim, volanesorsen, zopiclone.
   Sources: US FDA labels (DailyMed set IDs) and UK SmPCs (emc) where no full US label exists.
   Same rules as js/fdb-a2.js. Uses FDB_M from js/fdb-a2.js (must load after it). */
(function () { // CU-54 scope
const NEML_SRC = ["BT-NEML", "National Essential Medicines List 2025 — Ministry of Health, Bhutan", ""];
const ISMP_SRC = ["ISMP", "ISMP list of high-alert medications in acute care settings — ISMP/ECRI", "https://home.ecri.org/blogs/guidance-insights-tools/high-alert-medications-in-acute-care-settings"];
const CU_DM = id => "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=" + id;
const notBT = (alt) => ({ neml: "Not on the Bhutan NEML 2025 [BT-NEML]." + (alt ? " " + alt : ""), strengths: "Not available through the Bhutan formulary.", stg: "Not in Bhutan STG 2024 [BT-STG]." });
const LD = "Animal LD50: Not established in primary source. [NEP]";
const ADULT = { min_age_months: 216, max_age_months: null, min_weight_kg: null, max_weight_kg: null };
const pop = (a, b, w1, w2) => ({ min_age_months: a, max_age_months: b, min_weight_kg: w1, max_weight_kg: w2 });
const UK = (t, id, rev) => ["UK-SmPC", t + " — SmPC, revised " + rev + " (electronic medicines compendium)", "https://www.medicines.org.uk/emc/product/" + id + "/smpc"];
const ONC = "High-alert medication (antineoplastic agent) [ISMP]";

FDB_M("streptozocin", {
  inn: "Streptozocin", atc: "L01AD04", cls: "Nitrosourea alkylating agent (antineoplastic)", risk: ONC,
  linked: ["fluorouracil", "octreotide", "everolimus", "sunitinib"],
  forms: ["Powder for concentrate for infusion 1 g vial (100 mg/mL after reconstitution; 30.1 mg sodium per vial) (Zanosar) [UK-SmPC] [FDA]."],
  moa: "Decomposes to reactive methylcarbonium ions that alkylate DNA and cross-link strands; the glucose moiety lowers marrow toxicity [UK-SmPC].",
  pk: ["Vesicant — give through a free-flowing line; stop at once if extravasation [UK-SmPC].", "Needs hyperhydration (≥ 1 L sodium chloride 0.9% before dosing helps protect renal tubules) [UK-SmPC]."],
  ind: { adult: ["Inoperable, advanced or metastatic, progressive and/or symptomatic, well-differentiated G1/G2 pancreatic neuroendocrine tumours, with 5-fluorouracil [UK-SmPC]."], paed: ["Not established [NEP]."] },
  adult: [["Six-weekly regimen", "500 mg/m²/day IV for 5 consecutive days every 6 weeks; no dose escalation [UK-SmPC]."], ["Three-weekly regimen", "500 mg/m²/day IV × 5 days in cycle 1, then 1,000 mg/m² every 3rd week [UK-SmPC]."], ["Ceiling", "Never exceed 1,500 mg/m² as a single dose (renal toxicity); infuse over 30 min–4 h; antiemetic premedication recommended [UK-SmPC]."]],
  paed: { tiers: ["Not established [NEP]."], transition: "Adults.", calcNote: "BSA dosing by oncology — no calculator." },
  adj: { renal: "GFR > 60 full dose; 45–60 reduce by 50%; 30–45 weigh benefit/risk; ≤ 30 contraindicated [UK-SmPC].", hepatic: "Regular liver tests; reduce or stop if hepatotoxicity [UK-SmPC].", immuno: "Avoid live or live-attenuated vaccines [UK-SmPC].", other: "Do not combine with other nephrotoxic drugs [UK-SmPC]." },
  tox: { human: "No specific antidote [UK-SmPC].", animal: LD, manage: "Supportive; avoid overdose by careful dose calculation [UK-SmPC]." },
  contra: ["Hypersensitivity to streptozocin or excipients [UK-SmPC].", "Severe renal impairment (GFR ≤ 30) [UK-SmPC]."],
  ae: { common: ["Severe nausea and vomiting, diarrhoea, raised liver enzymes, fever, injection-site reactions, fall in haematocrit/WBC/platelets [UK-SmPC]."], serious: ["Renal toxicity — proteinuria, proximal tubular injury, acute renal failure; can be severe or fatal [UK-SmPC]", "Nephrogenic diabetes insipidus; glucose intolerance [UK-SmPC]", "Fatal myelosuppression (rare); MDS/AML after later radionuclide therapy [UK-SmPC]"] },
  monitor: ["Creatinine/eGFR immediately before and 2 weeks after each course; proteinuria and electrolytes before first and after last cycle [UK-SmPC].", "FBC, liver tests and blood glucose regularly [UK-SmPC]."],
  local: notBT(),
  calc: [],
  sources: [UK("Zanosar 1 g powder for concentrate for solution for infusion", 9877, "Jul 2022"), ["FDA", "ZANOSAR (streptozocin) powder for solution — US listing (DailyMed), 2026-09-23", CU_DM("f31d3bff-6fc6-c35f-e053-2995a90a596b")], ISMP_SRC, NEML_SRC],
  dose: { tagline: "Nitrosourea for pancreatic neuroendocrine tumours with 5-FU — 500 mg/m²/day × 5 days; very nephrotoxic, hydrate first.",
    cautionTitle: "Renal toxicity",
    caution: "Many patients treated with Zanosar have experienced some degree of renal toxicity, as evidenced by an increase in plasma creatinine and proteinuria. Such toxicity is dose-related and cumulative in most cases and may be severe or fatal. However, it can also appear after the first administration. [UK-SmPC]",
    adult: [{ ind: "Pancreatic NET", text: "500 mg/m²/day × 5 days q6w (or q3w schedule); max single dose 1,500 mg/m²." }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("taurolidine", {
  inn: "Taurolidine (with heparin) catheter lock", atc: "B05CA05", cls: "Antimicrobial catheter lock solution (taurolidine + heparin)", risk: "Standard",
  linked: ["heparin", "alteplase", "sodium-citrate"],
  forms: ["Catheter lock solution: taurolidine 13.5 mg/mL + heparin 1,000 units/mL; 3 mL vial (40.5 mg/3,000 units) and 5 mL vial (67.5 mg/5,000 units) (DefenCath) [FDA]."],
  moa: "Taurolidine damages microbial cell walls and stops microbes adhering to surfaces; heparin keeps the lumen patent [FDA].",
  pk: ["Not for systemic use — no PK studies; aspirated and discarded before the next dialysis [FDA]."],
  ind: { adult: ["LIMITED POPULATION: reduce catheter-related bloodstream infections in adults with kidney failure on chronic haemodialysis via a central venous catheter [FDA]."], paed: ["Not established [FDA]."] },
  adult: [["HD catheter lock", "At the end of each HD session instil enough of the 3 mL or 5 mL vial to fill each catheter lumen; aspirate and discard before the next session [FDA]."], ["Cannot aspirate", "Continue standard CVC preparation and flush with normal saline [FDA]."], ["Do not", "Not a catheter flush product; not for systemic administration; one vial per patient per instillation [FDA]."]],
  paed: { tiers: ["Not established [FDA]."], transition: "Adults.", calcNote: "Volume = catheter lumen fill volume — no calculator." },
  adj: { other: "Only for adults on chronic HD through a CVC [FDA]." },
  tox: { human: "Not described [NEP].", animal: LD, manage: "Aspirate the lock; supportive [NEP]." },
  contra: ["Known heparin-induced thrombocytopenia [FDA].", "Hypersensitivity to taurolidine, heparin, citrate excipient or pork products [FDA]."],
  ae: { common: ["Catheter dysfunction, nausea, vomiting, dizziness, musculoskeletal chest pain, thrombocytopenia [UNVERIFIED-KNOWLEDGE]."], serious: ["Heparin-induced thrombocytopenia (0.3%) [FDA]", "Hypersensitivity (0.5%) [FDA]"] },
  monitor: ["Platelets (HIT); signs of hypersensitivity [FDA]."],
  local: notBT("Heparin lock per unit protocol."),
  calc: [],
  sources: [["FDA", "DEFENCATH (taurolidine and heparin) catheter lock solution — US prescribing information, label 2026-11-10", CU_DM("13b3a61e-5a4b-4afb-8fa1-d76ebdb344d6")], NEML_SRC],
  dose: { tagline: "Antimicrobial lock for haemodialysis catheters — fill each lumen after every session; aspirate before the next.",
    adult: [{ ind: "HD catheter lock", text: "Fill lumen volume (3 or 5 mL vial) after each session." }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("lenograstim", {
  inn: "Lenograstim", atc: "L03AA10", cls: "Granulocyte colony-stimulating factor (glycosylated rHuG-CSF)", risk: "Standard",
  linked: ["filgrastim", "pegfilgrastim"],
  forms: ["Powder + solvent for injection/infusion: 13.4 MIU (105 mcg) per mL and 33.6 MIU (263 mcg) per mL after reconstitution (Granocyte) [UK-SmPC]."],
  moa: "Stimulates proliferation and differentiation of neutrophil precursors [UNVERIFIED-KNOWLEDGE].",
  pk: ["SC or 30-min IV infusion in isotonic saline [UK-SmPC]."],
  ind: { adult: ["Shorten neutropenia after myeloablative therapy + BMT (non-myeloid malignancy) [UK-SmPC].", "Shorten severe neutropenia with cytotoxic chemotherapy [UK-SmPC].", "Mobilise peripheral blood progenitor cells (patients and healthy donors) [UK-SmPC]."], paed: ["Children > 2 y: same dose as adults for BMT and chemotherapy neutropenia [UK-SmPC].", "< 2 y: not established [UK-SmPC]."] },
  adult: [["BMT / chemotherapy / PBPC after chemotherapy", "19.2 MIU (150 mcg)/m²/day, therapeutically equivalent to 0.64 MIU (5 mcg)/kg/day; first dose ≥ 24 h after chemotherapy or marrow infusion; continue past the nadir, max 28 days [UK-SmPC]."], ["PBPC mobilisation alone", "1.28 MIU (10 mcg)/kg/day SC for 4–6 days; leukapheresis day 5–7 [UK-SmPC]."], ["Early rise", "A transient neutrophil rise in the first 2 days is not a reason to stop [UK-SmPC]."]],
  paed: { tiers: ["> 2 y: as adults (BMT, chemotherapy neutropenia) [UK-SmPC].", "Mobilisation: very limited data [UK-SmPC]."], transition: "Same mcg/kg.", calcNote: "mcg/kg/day (label m² dose has a stated per-kg equivalent)." },
  adj: { other: "Elderly: no specific recommendations (limited data) [UK-SmPC]." },
  tox: { human: "Up to 40 mcg/kg/day: no toxicity except musculoskeletal pain [UK-SmPC].", animal: LD, manage: "Stop; neutrophils halve in 1–2 days [UK-SmPC]." },
  contra: ["Hypersensitivity [UK-SmPC].", "Not to raise chemotherapy dose intensity, nor concurrently with cytotoxic chemotherapy [UK-SmPC].", "Myeloid malignancy other than de novo AML; de novo AML < 55 y or with good cytogenetics [UK-SmPC]."],
  ae: { common: ["Bone and back pain, headache, asthenia, fever, nausea, raised liver enzymes and LDH (donors) [UK-SmPC]."], serious: ["Capillary leak syndrome [UK-SmPC]", "Splenic enlargement and rupture (very rare) [UK-SmPC]", "Anaphylaxis (very rare) [UK-SmPC]", "Secondary MDS/AML risk in children with ALL [UK-SmPC]"] },
  monitor: ["FBC with neutrophil count; spleen size [UK-SmPC]."],
  local: notBT("Filgrastim if available."),
  calc: [
    { drug: "lenograstim", indication_id: "neut", label: "Neutropenia (chemotherapy / BMT) — 5 mcg/kg/day", route: "SC/IV", population: pop(25, null, null, null),
      basis: "mg_per_kg", dose: { value: 5, unit: "mcg", per: "dose" }, interval_h: 24, divided_doses: 1, caps: {}, weight_basis: "actual",
      formulations: [{ form: "vial (reconstituted)", strength: 105, unit: "mcg/mL" }, { form: "vial (reconstituted)", strength: 263, unit: "mcg/mL" }], rounding: "Vial selection per BSA (105 mcg vial to 0.7 m²; 263 mcg to 1.8 m²)",
      flags: ["Label dose 150 mcg/m²/day = 5 mcg/kg/day", "Start ≥ 24 h after chemotherapy", "Max 28 days", "Over 2 years only"], sources: ["UK-SmPC"] },
    { drug: "lenograstim", indication_id: "mob", label: "PBPC mobilisation alone — 10 mcg/kg/day SC", route: "SC", population: ADULT,
      basis: "mg_per_kg", dose: { value: 10, unit: "mcg", per: "dose" }, interval_h: 24, divided_doses: 1, caps: {}, weight_basis: "actual",
      formulations: [{ form: "vial (reconstituted)", strength: 263, unit: "mcg/mL" }], rounding: "Nearest practical volume",
      flags: ["4–6 days", "Leukapheresis day 5–7"], sources: ["UK-SmPC"] }
  ],
  sources: [UK("GRANOCYTE 13 / 34 million IU/mL powder and solvent for solution for injection/infusion", 1577, "Jan 2026"), NEML_SRC],
  dose: { tagline: "Glycosylated G-CSF — 150 mcg/m² (≈ 5 mcg/kg) daily after chemotherapy or BMT; 10 mcg/kg for mobilisation.",
    adult: [{ ind: "Neutropenia", text: "5 mcg/kg/day.", calc: ["neut"] }, { ind: "Mobilisation alone", text: "10 mcg/kg/day × 4–6 days.", calc: ["mob"] }],
    child: [{ ind: "> 2 y", text: "5 mcg/kg/day as adults.", calc: ["neut"] }] }
});

FDB_M("volanesorsen", {
  inn: "Volanesorsen", atc: "C10AX18", cls: "Antisense oligonucleotide against apolipoprotein C-III", risk: "Standard",
  linked: ["fenofibrate", "gemfibrozil"],
  forms: ["Pre-filled syringe 285 mg volanesorsen in 1.5 mL (Waylivra) [UK-SmPC]."],
  moa: "Antisense inhibitor of ApoC-III mRNA, lowering triglycerides [UNVERIFIED-KNOWLEDGE].",
  pk: ["SC weekly; not metabolised by CYP450 [UK-SmPC]."],
  ind: { adult: ["Adjunct to diet in adults with genetically confirmed familial chylomicronaemia syndrome at high pancreatitis risk, inadequate response to diet and TG-lowering therapy [UK-SmPC]."], paed: ["< 18 y: not established [UK-SmPC]."] },
  adult: [["FCS", "285 mg SC once weekly for 3 months, then every 2 weeks; stop if TG fall < 25% or TG not below 22.6 mmol/L after 3 months [UK-SmPC]."], ["After 6 months", "May return to weekly if response inadequate and platelets normal; back to 2-weekly if no extra benefit after 9 months [UK-SmPC]."], ["Platelets", "≥ 140: dose as scheduled; 100–139: every 2 weeks; 75–99 or 50–74: pause ≥ 4 weeks until ≥ 100; < 50: stop, glucocorticoids recommended [UK-SmPC]."], ["Missed dose", "Give within 48 h, otherwise skip [UK-SmPC]."]],
  paed: { tiers: ["Not established [UK-SmPC]."], transition: "Adults.", calcNote: "Fixed." },
  adj: { renal: "Mild–moderate: no change; severe: not established, observe closely [UK-SmPC].", hepatic: "Not studied; adjustment unlikely needed [UK-SmPC].", other: "Stop for proteinuria ≥ 500 mg/24 h, creatinine rise ≥ 26.5 µmol/L above ULN, or CrCl ≤ 30 [UK-SmPC]." },
  tox: { human: "No overdose experience [UK-SmPC].", animal: LD, manage: "Observe; supportive; haemodialysis unlikely to help [UK-SmPC]." },
  contra: ["Hypersensitivity [UK-SmPC].", "Chronic or unexplained thrombocytopenia; do not start if platelets < 140 × 10⁹/L on repeat [UK-SmPC]."],
  ae: { common: ["Injection-site reactions (82%), platelet count decrease, headache, myalgia, nausea [UK-SmPC]."], serious: ["Thrombocytopenia — more likely < 70 kg [UK-SmPC]", "Bleeding [UK-SmPC]", "Renal toxicity [UK-SmPC]"] },
  monitor: ["Platelets before starting and at least every 2 weeks [UK-SmPC].", "Urine dipstick quarterly [UK-SmPC]."],
  local: notBT(),
  calc: [
    { drug: "volanesorsen", indication_id: "adult", label: "FCS — 285 mg SC weekly (then every 2 weeks)", route: "SC", population: ADULT,
      basis: "fixed", dose: { value: 285, unit: "mg", per: "dose" }, interval_h: 168, caps: { max_single: 285, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "pre-filled syringe", strength: 190, unit: "mg/mL" }], rounding: "1 syringe (1.5 mL)",
      flags: ["Weekly × 3 months, then every 2 weeks", "Platelets ≥ 140 to start; check every 2 weeks", "Stop if platelets < 50"], sources: ["UK-SmPC"] }
  ],
  sources: [UK("Waylivra (volanesorsen) 285 mg solution for injection in pre-filled syringe", 10636, "Jun 2024"), NEML_SRC],
  dose: { tagline: "ApoC-III antisense for familial chylomicronaemia — 285 mg SC weekly then fortnightly; platelet-guided.",
    cautionTitle: "Thrombocytopenia",
    caution: "Waylivra is very commonly associated with reductions in platelet count in patients with FCS, which may result in thrombocytopenia (see section 4.8). Patients with lower body weight (less than 70 kg) may be more prone to thrombocytopenia during treatment with this medicinal product. [UK-SmPC]",
    adult: [{ ind: "Familial chylomicronaemia", text: "285 mg SC weekly × 3 months, then 2-weekly.", calc: ["adult"] }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("zopiclone", {
  inn: "Zopiclone", atc: "N05CF01", cls: "Cyclopyrrolone hypnotic (Z-drug, GABA-A modulator)", risk: "Standard",
  linked: ["eszopiclone", "zolpidem", "temazepam", "nitrazepam"],
  forms: ["Film-coated tablets 7.5 mg (Zimovane) and 3.75 mg (generic) [UK-SmPC]."],
  moa: "Positive modulator at the benzodiazepine site of GABA-A receptors [UNVERIFIED-KNOWLEDGE].",
  pk: ["Single dose just before bed; never repeat the same night; swallow without sucking or chewing [UK-SmPC].", "Elimination reduced in hepatic dysfunction [UK-SmPC]."],
  ind: { adult: ["Short-term treatment of insomnia in adults [UK-SmPC]."], paed: ["Must not be used < 18 y [UK-SmPC]."] },
  adult: [["Insomnia", "7.5 mg orally shortly before bed; lowest effective dose; total course ≤ 4 weeks including taper; agree an exit plan before starting [UK-SmPC]."], ["Elderly", "Start 3.75 mg; increase if clinically necessary [UK-SmPC]."], ["Liver / kidney / chronic respiratory insufficiency", "Start 3.75 mg nightly [UK-SmPC]."]],
  paed: { tiers: ["Not for < 18 y [UK-SmPC]."], transition: "Adults.", calcNote: "Fixed nightly dose." },
  adj: { renal: "Start 3.75 mg [UK-SmPC].", hepatic: "3.75 mg nightly; severe hepatic insufficiency contraindicated [UK-SmPC].", other: "Opioids: concomitant use may cause sedation, respiratory depression, coma and death [UK-SmPC]." },
  tox: { human: "CNS depression from drowsiness to coma; ataxia, hypotonia, hypotension, methaemoglobinaemia, haemolysis, respiratory depression; rarely fatal unless with other CNS depressants [UK-SmPC].", animal: LD, manage: "Supportive; activated charcoal if adult > 150 mg or child > 1.5 mg/kg within 1 h; flumazenil for severe CNS depression — not in mixed overdose [UK-SmPC]." },
  contra: ["Myasthenia gravis [UK-SmPC].", "Respiratory failure; severe sleep apnoea [UK-SmPC].", "Severe hepatic insufficiency [UK-SmPC].", "Hypersensitivity [UK-SmPC]."],
  ae: { common: ["Bitter taste, residual somnolence, dry mouth [UK-SmPC]."], serious: ["Dependence, abuse and withdrawal syndrome (rarely seizures) [UK-SmPC]", "Complex sleep behaviours incl. somnambulism; anterograde amnesia [UK-SmPC]", "Respiratory depression; falls in elderly [UK-SmPC]", "Anaphylaxis, angioedema (very rare) [UK-SmPC]"] },
  monitor: ["Duration of use (≤ 4 weeks); next-day drowsiness; misuse risk [UK-SmPC]."],
  local: notBT("Zolpidem or short benzodiazepine courses per NEML if listed."),
  calc: [
    { drug: "zopiclone", indication_id: "adult", label: "Insomnia — 7.5 mg at bedtime (elderly/organ impairment start 3.75 mg)", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 7.5, unit: "mg", per: "dose" }, interval_h: 24, caps: { max_single: 7.5, max_daily: 7.5, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "tablet", strength: 7.5, unit: "mg", whole: true }, { form: "tablet", strength: 3.75, unit: "mg", whole: true }], rounding: "Whole tablets",
      renal_note: "Impaired renal function: start 3.75 mg [UK-SmPC].",
      flags: ["Once nightly — never repeat the same night", "Elderly, liver, kidney or chronic lung disease: start 3.75 mg", "Max 4 weeks including taper"], sources: ["UK-SmPC"] }
  ],
  sources: [UK("Zimovane 7.5 mg film-coated tablets", 2855, "Feb 2026"), NEML_SRC],
  dose: { tagline: "Z-drug hypnotic — 7.5 mg at bedtime (3.75 mg in elderly or organ impairment), ≤ 4 weeks.",
    cautionTitle: "Opioids and dependence",
    caution: "Concomitant use of opioids with benzodiazepines or other sedative-hypnotic drugs, including zopiclone may result in sedation, respiratory depression, coma, and death. Because of these risks, reserve concomitant prescribing of opioids and benzodiazepines for use in patients for whom alternative treatment options are inadequate. [UK-SmPC]",
    adult: [{ ind: "Insomnia", text: "7.5 mg nocte (elderly 3.75 mg).", calc: ["adult"] }],
    child: [{ ind: "—", text: "Not for under 18 years." }] }
});

})();
/* Brands (PharmEasy India, MedEx Bangladesh), 2026-12-11 */
(function(){ const B = {"zopiclone":{"IN":[],"BD":[["Imovane","Synovia Pharma PLC","7.5 mg"]],"src":["https://medex.com.bd/brands/4199/imovane-75-mg-tablet"]}};
  Object.entries(B).forEach(([id,b]) => { if (window.FDB && window.FDB[id] && !((window.FDB[id].brands||{}).IN||[]).length) window.FDB[id].brands = b; }); })();
