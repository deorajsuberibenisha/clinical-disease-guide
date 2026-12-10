/* Clinical Disease Guide — Drug monograph database, batch FX-31 (10 Dec 2026): nilutamide, olaratumab, oxymetholone, panobinostat, pegaptanib.
   Remaining index drugs with current labels. Sources: FDA labels (DailyMed set IDs) unless tagged otherwise.
   Same rules as js/fdb-a2.js. Uses FDB_M from js/fdb-a2.js (must load after it). */
(function () { // FX-31 scope
const NEML_SRC = ["BT-NEML", "National Essential Medicines List 2025 — Ministry of Health, Bhutan", ""];
const ISMP_SRC = ["ISMP", "ISMP list of high-alert medications in acute care settings — ISMP/ECRI", "https://home.ecri.org/blogs/guidance-insights-tools/high-alert-medications-in-acute-care-settings"];
const CU_DM = id => "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=" + id;
const notBT = (alt) => ({ neml: "Not on the Bhutan NEML 2025 [BT-NEML]." + (alt ? " " + alt : ""), strengths: "Not available through the Bhutan formulary.", stg: "Not in Bhutan STG 2024 [BT-STG]." });
const LD = "Animal LD50: Not established in primary source. [NEP]";
const ADULT = { min_age_months: 216, max_age_months: null, min_weight_kg: null, max_weight_kg: null };
const pop = (a, b, w1, w2) => ({ min_age_months: a, max_age_months: b, min_weight_kg: w1, max_weight_kg: w2 });
const DISC = "Discontinued in the US — last FDA label shown; check local availability.";
const ONC = "High-alert medication (antineoplastic agent) [ISMP]";

FDB_M("nilutamide", {
  inn: "Nilutamide", atc: "L02BB02", cls: "Non-steroidal antiandrogen",
  linked: ["bicalutamide", "flutamide", "enzalutamide"],
  forms: ["Tablets 150 mg [FDA].", DISC],
  moa: "Blocks androgen receptors [UNVERIFIED-KNOWLEDGE].",
  pk: ["With or without food [FDA]."],
  ind: { adult: ["Metastatic prostate cancer (D2) with surgical castration, starting the same or next day [FDA]."], paed: ["Not determined [FDA]."] },
  adult: [["Prostate cancer", "300 mg once daily for 30 days, then 150 mg once daily [FDA]."], ["Before starting", "Chest X-ray; LFTs [FDA]."]],
  paed: { tiers: ["Not determined [FDA]."], transition: "Adults.", calcNote: "Fixed; step-down at day 31." },
  adj: { hepatic: "Contraindicated in severe impairment [FDA]." },
  tox: { human: "—", animal: LD, manage: "Supportive [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Severe hepatic impairment [FDA].", "Severe respiratory insufficiency [FDA].", "Hypersensitivity [FDA]."],
  ae: { common: ["Hot flushes (28%), impaired adaptation to dark (13%), constipation, nausea, raised AST/ALT, dizziness, dyspnoea, hypertension [FDA]."], serious: ["Interstitial pneumonitis 2% (17% in a Japanese study), mostly in first 3 months [FDA]", "Severe liver injury, rare deaths, in first 3–4 months [FDA]"] },
  monitor: ["Chest X-ray baseline; LFTs; report breathlessness [FDA]."],
  local: notBT(),
  calc: [
    { drug: "nilutamide", indication_id: "load", label: "Days 1–30 — 300 mg once daily", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 300, unit: "mg", per: "dose" }, interval_h: 24, caps: { max_single: 300, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "tablet", strength: 150, unit: "mg", whole: true }], rounding: "Whole tablets", flags: ["With surgical castration"], sources: ["FDA"] },
    { drug: "nilutamide", indication_id: "maint", label: "From day 31 — 150 mg once daily", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 150, unit: "mg", per: "dose" }, interval_h: 24, caps: { max_single: 150, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "tablet", strength: 150, unit: "mg", whole: true }], rounding: "Whole tablets", flags: [], sources: ["FDA"] }
  ],
  sources: [["FDA", "NILANDRON (nilutamide) tablets — NDA020169, label 2017 (Drugs@FDA)", "https://www.accessdata.fda.gov/drugsatfda_docs/label/2017/020169s008lbl.pdf"], NEML_SRC],
  dose: { tagline: "Antiandrogen with surgical castration for metastatic prostate cancer — 300 mg daily × 30 days, then 150 mg daily.",
    adult: [{ ind: "Prostate cancer", text: "300 mg × 30 d, then 150 mg.", calc: ["load", "maint"] }],
    child: [{ ind: "—", text: "Not applicable." }] }
});

FDB_M("olaratumab", {
  inn: "Olaratumab", atc: "L01FX10", cls: "Anti-PDGFR-α monoclonal antibody", risk: ONC,
  linked: ["doxorubicin", "trabectedin", "eribulin"],
  forms: ["Injection 500 mg/50 mL (10 mg/mL) [FDA].", "Withdrawn after the confirmatory trial failed [UNVERIFIED-KNOWLEDGE]."],
  moa: "Blocks PDGFR-α signalling [UNVERIFIED-KNOWLEDGE].",
  pk: ["—"],
  ind: { adult: ["Soft-tissue sarcoma suitable for an anthracycline and not curable by surgery/radiotherapy, with doxorubicin (accelerated approval) [FDA]."], paed: ["Not established [UNVERIFIED-KNOWLEDGE]."] },
  adult: [["STS", "15 mg/kg IV over 60 min on days 1 and 8 of each 21-day cycle; with doxorubicin for the first 8 cycles [FDA]."], ["Premedication", "IV diphenhydramine and dexamethasone before cycle 1 day 1 [FDA]."]],
  paed: { tiers: ["Not established [UNVERIFIED-KNOWLEDGE]."], transition: "Adults.", calcNote: "mg/kg." },
  adj: {},
  tox: { human: "—", animal: LD, manage: "Supportive [UNVERIFIED-KNOWLEDGE]." },
  contra: ["None [FDA]."],
  ae: { common: ["Nausea, fatigue, musculoskeletal pain, mucositis, alopecia, vomiting, diarrhoea, poor appetite, abdominal pain, neuropathy, headache (with doxorubicin) [FDA]."], serious: ["Infusion-related reactions [FDA]", "Embryo-fetal toxicity [FDA]", "Neutropenia, thrombocytopenia [FDA]"] },
  monitor: ["Infusion reactions; FBC [UNVERIFIED-KNOWLEDGE]."],
  local: notBT(),
  calc: [
    { drug: "olaratumab", indication_id: "sts", label: "STS — 15 mg/kg IV days 1 and 8 every 21 days", route: "IV", population: ADULT,
      basis: "mg_per_kg", dose: { value: 15, unit: "mg", per: "dose" }, interval_h: 168, caps: {}, weight_basis: "actual",
      formulations: [{ form: "vial", strength: 10, unit: "mg/mL" }], rounding: "1 mL", flags: ["Day 15 off", "Premedicate cycle 1"], sources: ["FDA"] }
  ],
  sources: [["FDA", "LARTRUVO (olaratumab) injection — BLA761038, label 2016-10 (Drugs@FDA)", "https://www.accessdata.fda.gov/drugsatfda_docs/label/2016/761038lbl.pdf"], ISMP_SRC, NEML_SRC],
  dose: { tagline: "Anti-PDGFR-α antibody for soft-tissue sarcoma with doxorubicin (since withdrawn) — 15 mg/kg days 1 and 8 every 21 days.",
    adult: [{ ind: "STS", text: "15 mg/kg d1/8 q21d.", calc: ["sts"] }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("oxymetholone", {
  inn: "Oxymetholone", atc: "A14AA05", cls: "17α-alkylated anabolic steroid",
  linked: ["danazol", "testosterone"],
  forms: ["Tablets 50 mg, scored [FDA].", DISC],
  moa: "Androgen-receptor agonist; stimulates erythropoietin and marrow [UNVERIFIED-KNOWLEDGE].",
  pk: ["—"],
  ind: { adult: ["Anaemias from deficient red-cell production: acquired or congenital aplastic anaemia, myelofibrosis, drug-induced hypoplastic anaemia [FDA]."], paed: ["Same, with specialist care (bone age) [FDA]."] },
  adult: [["Anaemia", "1–5 mg/kg/day; usual 1–2 mg/kg/day; trial at least 3–6 months; reduce or stop after remission [FDA]."]],
  paed: { tiers: ["1–5 mg/kg/day, usually 1–2 mg/kg [FDA].", "Watch epiphyseal maturation (X-ray every 6 months) [FDA]."], transition: "Same mg/kg.", calcNote: "mg/kg once daily." },
  adj: { hepatic: "Contraindicated in severe dysfunction [FDA]." },
  tox: { human: "—", animal: LD, manage: "Supportive [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Prostate or male breast carcinoma [FDA].", "Breast carcinoma in women with hypercalcaemia [FDA].", "Pregnancy [FDA].", "Nephrosis or nephrotic nephritis [FDA].", "Hypersensitivity; severe hepatic dysfunction [FDA]."],
  ae: { common: ["Virilisation, acne, oedema, menstrual change [UNVERIFIED-KNOWLEDGE]."], serious: ["Peliosis hepatis, liver tumours, adverse lipid change (boxed-style warning) [FDA]", "Cholestatic hepatitis and jaundice [FDA]", "Premature epiphyseal closure in children [FDA]"] },
  monitor: ["LFTs, lipids, Hb; bone age in children [FDA]."],
  local: notBT(),
  calc: [
    { drug: "oxymetholone", indication_id: "anaemia", label: "Aplastic/hypoplastic anaemia — 1–2 mg/kg once daily (range 1–5)", route: "PO", population: pop(24, null, null, null),
      basis: "mg_per_kg", dose: { value: 1, value_max: 2, unit: "mg", per: "dose" }, interval_h: 24, caps: {}, weight_basis: "actual",
      formulations: [{ form: "tablet", strength: 50, unit: "mg" }], rounding: "Nearest half tablet", flags: ["Up to 5 mg/kg/day if needed", "Trial 3–6 months"], sources: ["FDA"] }
  ],
  sources: [["FDA", "ANADROL-50 (oxymetholone) tablets — NDA016848, label 2004-08 (Drugs@FDA)", "https://www.accessdata.fda.gov/drugsatfda_docs/label/2004/16848s021lbl.pdf"], NEML_SRC],
  dose: { tagline: "Anabolic steroid for marrow-failure anaemias — usually 1–2 mg/kg/day (up to 5) for at least 3–6 months; liver risks.",
    boxedTitle: "WARNINGS",
    boxed: "The following conditions have been reported in patients receiving androgenic anabolic steroids as a general class of drugs: Peliosis hepatis, a condition in which liver and sometimes splenic tissue is replaced with blood-filled cysts, has been reported in patients receiving androgenic anabolic steroid therapy. These cysts are sometimes present with minimal hepatic dysfunction, but at other times they have been associated with liver failure. They are often not recognized until life-threatening liver failure or intra-abdominal hemorrhage develops. Withdrawal of drug usually results in complete disappearance of lesions. Liver cell tumors are also reported. Most often these tumors are benign and androgen-dependent, but fatal malignant tumors have been reported. Withdrawal of drug often results in regression or cessation of progression of the tumor. However, hepatic tumors associated with androgens or anabolic steroids are much more vascular than other hepatic tumors and may be silent until life-threatening intra-abdominal hemorrhage develops. Blood lipid changes that are known to be associated with increased risk of atherosclerosis are seen in patients treated with androgens and anabolic steroids. These changes include decreased high density lipoprotein and sometimes increased low density lipoprotein. The changes may be very marked and could have a serious impact on the risk of atherosclerosis and coronary artery disease.",
    adult: [{ ind: "Anaemia", text: "1–2 mg/kg daily.", calc: ["anaemia"] }],
    child: [{ ind: "Anaemia", text: "1–2 mg/kg daily.", calc: ["anaemia"] }] }
});

FDB_M("panobinostat", {
  inn: "Panobinostat", atc: "L01XH03", cls: "Histone deacetylase inhibitor", risk: ONC,
  linked: ["bortezomib", "vorinostat", "romidepsin"],
  forms: ["Capsules 10, 15, 20 mg [FDA].", DISC],
  moa: "Inhibits histone deacetylases [FDA].",
  pk: ["CYP3A substrate [UNVERIFIED-KNOWLEDGE]."],
  ind: { adult: ["Multiple myeloma after ≥ 2 regimens incl. bortezomib and an IMiD, with bortezomib and dexamethasone (accelerated approval) [FDA]."], paed: ["Not established [UNVERIFIED-KNOWLEDGE]."] },
  adult: [["Myeloma", "20 mg on days 1, 3, 5, 8, 10, 12 of weeks 1–2 of each 21-day cycle for 8 cycles; 8 more if benefiting [FDA]."], ["Liver", "Mild: 15 mg; moderate: 10 mg; avoid in severe [FDA]."]],
  paed: { tiers: ["Not established [UNVERIFIED-KNOWLEDGE]."], transition: "Adults.", calcNote: "Fixed 20 mg." },
  adj: { hepatic: "Mild 15 mg, moderate 10 mg, severe avoid [FDA]." },
  tox: { human: "—", animal: LD, manage: "Supportive; ECG [UNVERIFIED-KNOWLEDGE]." },
  contra: ["None [FDA]."],
  ae: { common: ["Diarrhoea, fatigue, nausea, peripheral oedema, poor appetite, fever, vomiting; cytopenias [FDA]."], serious: ["Severe diarrhoea 25% (boxed) [FDA]", "Cardiac ischaemia, arrhythmias, ECG changes (boxed) [FDA]", "GI and pulmonary haemorrhage [FDA]", "Hepatotoxicity; embryo-fetal toxicity [FDA]"] },
  monitor: ["ECG and electrolytes; FBC; LFTs [FDA]."],
  local: notBT(),
  calc: [
    { drug: "panobinostat", indication_id: "mm", label: "Myeloma — 20 mg on days 1, 3, 5, 8, 10, 12 / 21", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 20, unit: "mg", per: "dose" }, interval_h: 48, caps: { max_single: 20, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "capsule", strength: 20, unit: "mg", whole: true }], rounding: "Whole capsules", flags: ["Week 3 off", "With bortezomib + dexamethasone", "Liver: mild 15, moderate 10 mg"], sources: ["FDA"] }
  ],
  sources: [["FDA", "FARYDAK (panobinostat) capsules — NDA205353, label 2015-02 (Drugs@FDA)", "https://www.accessdata.fda.gov/drugsatfda_docs/label/2015/205353s000lbl.pdf"], ISMP_SRC, NEML_SRC],
  dose: { tagline: "Oral HDAC inhibitor for relapsed myeloma — 20 mg three times a week for 2 of every 3 weeks, with bortezomib/dexamethasone.",
    boxedTitle: "WARNING: FATAL AND SERIOUS TOXICITIES: SEVERE DIARRHEA AND CARDIAC TOXICITIES",
    boxed: "Severe diarrhea occurred in 25% of FARYDAK treated patients. Monitor for symptoms, institute antidiarrheal treatment, interrupt FARYDAK and then reduce dose or discontinue FARYDAK. Severe and fatal cardiac ischemic events, severe arrhythmias, and ECG changes have occurred in patients receiving FARYDAK. Arrhythmias may be exacerbated by electrolyte abnormalities. Obtain ECG and electrolytes at baseline and periodically during treatment as clinically indicated.",
    adult: [{ ind: "Myeloma", text: "20 mg d1/3/5/8/10/12 q21d.", calc: ["mm"] }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("pegaptanib", {
  inn: "Pegaptanib", atc: "S01LA03", cls: "Anti-VEGF aptamer (intravitreal)",
  linked: ["ranibizumab", "aflibercept", "bevacizumab"],
  forms: ["Intravitreal injection 0.3 mg/90 µL prefilled syringe [FDA].", DISC],
  moa: "Binds VEGF-165 [UNVERIFIED-KNOWLEDGE].",
  pk: ["—"],
  ind: { adult: ["Neovascular (wet) age-related macular degeneration [FDA]."], paed: ["Not applicable [UNVERIFIED-KNOWLEDGE]."] },
  adult: [["Wet AMD", "0.3 mg intravitreal every 6 weeks in the affected eye [FDA]."]],
  paed: { tiers: ["Not applicable [UNVERIFIED-KNOWLEDGE]."], transition: "Adults.", calcNote: "Fixed intravitreal dose — no calculator." },
  adj: {},
  tox: { human: "—", animal: LD, manage: "—" },
  contra: ["Ocular or periocular infection [FDA].", "Hypersensitivity [FDA]."],
  ae: { common: ["Anterior chamber inflammation, blurred vision, cataract, conjunctival haemorrhage, eye pain, raised IOP, floaters (10–40%) [FDA]."], serious: ["Endophthalmitis [FDA]", "IOP rise within 30 min [FDA]", "Anaphylaxis, angioedema [FDA]"] },
  monitor: ["IOP and perfusion after injection; infection signs for a week [FDA]."],
  local: notBT(),
  calc: [],
  sources: [["FDA", "MACUGEN (pegaptanib sodium) intravitreal injection — NDA021756, label 2011 (Drugs@FDA)", "https://www.accessdata.fda.gov/drugsatfda_docs/label/2011/021756s018lbl.pdf"], NEML_SRC],
  dose: { tagline: "First anti-VEGF eye injection for wet AMD (superseded) — 0.3 mg intravitreal every 6 weeks.",
    adult: [{ ind: "Wet AMD", text: "0.3 mg q6 weeks." }],
    child: [{ ind: "—", text: "Not applicable." }] }
});


})();
/* Brands (PharmEasy India, MedEx Bangladesh), 2026-12-10 */
(function(){ const B = {};
  Object.entries(B).forEach(([id,b]) => { if (window.FDB && window.FDB[id] && !((window.FDB[id].brands||{}).IN||[]).length) window.FDB[id].brands = b; }); })();
