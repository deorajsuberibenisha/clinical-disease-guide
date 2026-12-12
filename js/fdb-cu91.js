/* Clinical Disease Guide — Drug monograph database, batch CU-91 (12 Dec 2026): see FDB_M records below — current FDA labels (DailyMed set IDs).
   Sources: current FDA labels (DailyMed set IDs) — drugs missing from the WHO/NLM index; shown in the A–Z via fdbExtra.
   Same rules as js/fdb-a2.js. Uses FDB_M from js/fdb-a2.js (must load after it). */
(function () { // CU-91 scope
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

FDB_M("tavapadon", {
  inn: "Tavapadon", atc: "N04BC", cls: "D1/D5 partial dopamine agonist (non-ergot)", risk: "Standard",
  linked: ["levodopa", "pramipexole", "ropinirole"],
  forms: ["Tablets 0.25, 1, 5 mg and others (titration pack) [FDA]."],
  moa: "Selective D1/D5 receptor partial agonist [UNVERIFIED-KNOWLEDGE].",
  pk: ["Half-life ~25 h [FDA]."],
  ind: { adult: ["Parkinson's disease in adults (with or without levodopa) [FDA]."], paed: ["Not established [FDA]."] },
  adult: [["Titration", "Start 0.25 mg once daily (days 1–4) and step up every 4 days per the titration pack to 5 mg [FDA]."], ["Maintenance", "5 mg once daily; may increase to max 15 mg once daily [FDA]."], ["CYP3A inducers", "Avoid strong inducers; moderate inducers need the label's twice-daily regimen [FDA]."]],
  paed: { tiers: ["Not established [FDA]."], transition: "Adults.", calcNote: "Maintenance 5–15 mg." },
  adj: { other: "Strong CYP3A inhibitors raise hallucination risk in maintenance [FDA]." },
  tox: { human: "Not described [NEP].", animal: LD, manage: "Supportive [NEP]." },
  contra: ["None [FDA]."],
  ae: { common: ["Nausea, headache, dizziness, fatigue, dysgeusia, vomiting, dry mouth, anxiety; dyskinesia with levodopa (≥ 5%) [FDA]."], serious: ["Orthostatic hypotension [FDA]", "Impulse-control disorders; hallucinations [FDA]"] },
  monitor: ["BP lying/standing; impulse control; hallucinations [FDA]."],
  local: notBT(),
  calc: [
    { drug: "tavapadon", indication_id: "pd", label: "Parkinson's — maintenance 5 mg once daily (max 15 mg), after titration", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 5, value_max: 15, unit: "mg", per: "dose" }, interval_h: 24, divided_doses: 1, caps: { max_single: 15, max_daily: 15, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "tablet", strength: 5, unit: "mg", whole: true }], rounding: "Whole tablets", flags: ["Titrate from 0.25 mg with titration pack"], sources: ["FDA"] }
  ],
  sources: [FDA("JUVMO (tavapadon) tablets — AbbVie", "1ae6df6e-6ca0-420f-bec9-effa7acdd085", "2026-10-08"), NEML_SRC],
  dose: { tagline: "Once-daily D1/D5 partial agonist for Parkinson's — titrate from 0.25 mg to 5 mg daily (max 15 mg).",
    adult: [{ ind: "Parkinson's disease", text: "Titrate to 5 mg daily; max 15 mg.", calc: ["pd"] }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("zidesamtinib", {
  inn: "Zidesamtinib", atc: "L01ED", cls: "ROS1-selective kinase inhibitor (brain-penetrant)", risk: ONC,
  linked: ["taletrectinib", "repotrectinib", "crizotinib"],
  forms: ["Tablets 25 mg, 100 mg [FDA]."],
  moa: "Selective ROS1 inhibitor sparing TRK [UNVERIFIED-KNOWLEDGE].",
  pk: ["Half-life ~18 h [FDA]."],
  ind: { adult: ["Advanced ROS1-positive NSCLC after a prior ROS1 inhibitor [FDA]."], paed: ["Not established [FDA]."] },
  adult: [["ROS1+ NSCLC", "100 mg orally once daily with or without food; swallow whole [FDA]."], ["Before starting", "CPK, ECG, electrolytes, lipase, amylase [FDA]."]],
  paed: { tiers: ["Not established [FDA]."], transition: "Adults.", calcNote: "Fixed 100 mg." },
  adj: { renal: "eGFR < 30 / dialysis unknown [FDA].", hepatic: "Severe impairment unknown [FDA]." },
  tox: { human: "Not described [NEP].", animal: LD, manage: "Supportive [NEP]." },
  contra: ["None [FDA]."],
  ae: { common: ["Oedema, peripheral neuropathy, constipation, fatigue, dyspnoea (≥ 15%) [FDA]."], serious: ["CNS reactions (dizziness, ataxia, cognitive/psychiatric) [FDA]", "QTc prolongation [FDA]"] },
  monitor: ["ECG, electrolytes, CPK [FDA]."],
  local: notBT(),
  calc: [
    { drug: "zidesamtinib", indication_id: "nsclc", label: "ROS1+ NSCLC (after ROS1 TKI) — 100 mg once daily", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 100, unit: "mg", per: "dose" }, interval_h: 24, divided_doses: 1, caps: { max_single: 100, max_daily: 100, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "tablet", strength: 100, unit: "mg", whole: true }], rounding: "1 tablet", flags: ["Missed > 12 h: skip"], sources: ["FDA"] }
  ],
  sources: [FDA("JIDEYTRO (zidesamtinib) tablets — Nuvalent", "3760e421-b523-4d9b-e063-6394a90ab94b", "2026-11-01"), ISMP_SRC, NEML_SRC],
  dose: { tagline: "ROS1-selective TKI for pretreated ROS1+ NSCLC — 100 mg daily; CNS effects and QTc.",
    adult: [{ ind: "ROS1+ NSCLC after prior ROS1 TKI", text: "100 mg once daily.", calc: ["nsclc"] }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("tirabrutinib", {
  inn: "Tirabrutinib", atc: "L01EL", cls: "BTK inhibitor (covalent)", risk: ONC,
  linked: ["ibrutinib", "methotrexate"],
  forms: ["Tablets 80 mg [FDA]."],
  moa: "Irreversible Bruton tyrosine kinase inhibitor [UNVERIFIED-KNOWLEDGE].",
  pk: ["Half-life ~8 h [FDA]."],
  ind: { adult: ["Relapsed/refractory primary CNS lymphoma after ≥ 1 line incl. high-dose methotrexate — accelerated approval [FDA]."], paed: ["Not established [FDA]."] },
  adult: [["PCNSL", "480 mg (6 × 80 mg) orally once daily on an empty stomach (1 h before or 2 h after food) [FDA]."], ["Missed dose", "Skip if > 12 h late [FDA]."]],
  paed: { tiers: ["Not established [FDA]."], transition: "Adults.", calcNote: "Fixed 480 mg." },
  adj: { preg: "No breastfeeding [FDA]." },
  tox: { human: "Not described [NEP].", animal: LD, manage: "Supportive [NEP]." },
  contra: ["None [FDA]."],
  ae: { common: ["Rash, fall, fatigue, headache, nausea, constipation, diarrhoea, vomiting, dizziness, UTI (≥ 15%) [FDA]."], serious: ["Infections [FDA]", "SJS/TEN [FDA]", "Cytopenias, haemorrhage, hepatotoxicity [FDA]"] },
  monitor: ["CBC, liver tests, skin, bleeding [FDA]."],
  local: notBT(),
  calc: [
    { drug: "tirabrutinib", indication_id: "pcnsl", label: "R/R PCNSL — 480 mg once daily (empty stomach)", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 480, unit: "mg", per: "dose" }, interval_h: 24, divided_doses: 1, caps: { max_single: 480, max_daily: 480, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "tablet", strength: 80, unit: "mg", whole: true }], rounding: "6 × 80 mg tablets", flags: ["Empty stomach"], sources: ["FDA"] }
  ],
  sources: [FDA("VELEXBRU (tirabrutinib) tablets — Deciphera", "619b658a-c202-48d7-9b4c-0c0891e52cca", "2026-12-03"), ISMP_SRC, NEML_SRC],
  dose: { tagline: "BTK inhibitor for relapsed primary CNS lymphoma — 480 mg daily on an empty stomach.",
    adult: [{ ind: "R/R primary CNS lymphoma", text: "480 mg once daily.", calc: ["pcnsl"] }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("vepdegestrant", {
  inn: "Vepdegestrant", atc: "L02BA", cls: "Oestrogen receptor PROTAC degrader", risk: ONC,
  linked: ["fulvestrant", "elacestrant", "giredestrant"],
  forms: ["Tablets 100 mg, 200 mg [FDA]."],
  moa: "Heterobifunctional degrader targeting ER for proteasomal destruction [FDA].",
  pk: ["Oral, once daily [FDA]."],
  ind: { adult: ["ER+/HER2− ESR1-mutated advanced breast cancer after ≥ 1 endocrine line [FDA]."], paed: ["Not established [FDA]."] },
  adult: [["Breast cancer", "200 mg orally once daily with food; swallow whole [FDA]."], ["Toxicity", "Reduce to 100 mg daily; stop if not tolerated [FDA]."]],
  paed: { tiers: ["Not established [FDA]."], transition: "Adults.", calcNote: "Fixed 200 mg." },
  adj: { preg: "Fetal harm; contraception [FDA]." },
  tox: { human: "Not described [NEP].", animal: LD, manage: "Supportive [NEP]." },
  contra: ["None [FDA]."],
  ae: { common: ["Low WBC, raised AST/ALT/ALP, musculoskeletal pain, fatigue, low Hb, neutropenia (> 10%) [FDA]."], serious: ["QTc prolongation [FDA]", "Embryo-fetal toxicity [FDA]"] },
  monitor: ["ECG and electrolytes (correct K⁺/Mg²⁺) [FDA]."],
  local: notBT(),
  calc: [
    { drug: "vepdegestrant", indication_id: "bc", label: "ESR1-mutated breast cancer — 200 mg once daily with food", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 200, unit: "mg", per: "dose" }, interval_h: 24, divided_doses: 1, caps: { max_single: 200, max_daily: 200, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "tablet", strength: 200, unit: "mg", whole: true }], rounding: "1 tablet", flags: ["With food", "Reduce to 100 mg for toxicity"], sources: ["FDA"] }
  ],
  sources: [FDA("VEPPANU (vepdegestrant) tablets — Rigel", "484e21ba-8fe1-4c6d-b923-8ba4cf5b2f20", "2026-06-12"), ISMP_SRC, NEML_SRC],
  dose: { tagline: "Oral ER PROTAC degrader for ESR1-mutant advanced breast cancer — 200 mg daily with food; QTc monitoring.",
    adult: [{ ind: "ER+/HER2− ESR1-mutated breast cancer", text: "200 mg once daily.", calc: ["bc"] }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("revakinagene-taroretcel", {
  inn: "Revakinagene taroretcel (-lwey)", atc: "S01XA", cls: "Encapsulated cell therapy (CNTF-secreting intravitreal implant)", risk: "Standard",
  linked: [],
  forms: ["Intravitreal implant with 200,000–440,000 allogeneic RPE cells expressing rhCNTF [FDA]."],
  moa: "Continuous ciliary neurotrophic factor release protects photoreceptors [UNVERIFIED-KNOWLEDGE].",
  pk: ["Local, long-term implant [FDA]."],
  ind: { adult: ["Idiopathic macular telangiectasia type 2 (MacTel) in adults [FDA]."], paed: ["Not established [NEP]."] },
  adult: [["MacTel type 2", "One implant per affected eye, placed surgically by an ophthalmologist under aseptic conditions [FDA]."]],
  paed: { tiers: ["Not established [NEP]."], transition: "Adults.", calcNote: "Surgical implant." },
  adj: { other: "Surgical ocular risks [FDA]." },
  tox: { human: "Not applicable [NEP].", animal: LD, manage: "Not applicable [NEP]." },
  contra: ["Active or suspected ocular/periocular infection [FDA].", "Hypersensitivity to Endo-SFM medium [FDA]."],
  ae: { common: ["Conjunctival haemorrhage, delayed dark adaptation, foreign body sensation, eye pain, suture complications, miosis (≥ 2%) [FDA]."], serious: ["Severe vision loss, endophthalmitis, retinal tear/detachment, vitreous haemorrhage, implant extrusion, cataract [FDA]"] },
  monitor: ["Post-operative eye review; report vision changes promptly [FDA]."],
  local: notBT(),
  calc: [],
  sources: [FDA("ENCELTO (revakinagene taroretcel-lwey) implant — Neurotech", "1ae9482a-b478-4e21-9166-b5fd52d3ef9c", "2026-08-26"), NEML_SRC],
  dose: { tagline: "Encapsulated cell implant for macular telangiectasia type 2 — one surgical intravitreal implant per eye.",
    adult: [{ ind: "MacTel type 2", text: "One implant per affected eye." }],
    child: [{ ind: "—", text: "Not established." }] }
});

/*NEXT*/
})();
