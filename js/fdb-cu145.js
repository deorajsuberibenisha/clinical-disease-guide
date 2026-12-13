/* Clinical Disease Guide — Drug monograph database, batch CU-145 (13 Dec 2026): see FDB_M records below — batch CU-145.
   Sources: current FDA labels (DailyMed set IDs) and WHO guidance where no FDA label exists; shown in the A–Z via fdbExtra.
   Same rules as js/fdb-a2.js. Uses FDB_M from js/fdb-a2.js (must load after it). */
(function () { // CU-145 scope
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

const WHO_MAL = ["WHO-MAL", "WHO guidelines for malaria — World Health Organization, 10 September 2026", "https://iris.who.int/handle/10665/387504"];
const BT_HIV = ["BT-HIV", "National Guidelines on Treatment and Management of HIV & AIDS 2024 — Ministry of Health, Bhutan", ""];
const BT_TB = ["BT-TB", "Integrated National Guidelines for Management of TB in Bhutan, 8th ed. (March 2024 update) and National Guidelines for Management of Pediatric TB, 2024 update — NTCP, Ministry of Health", ""];
const NOFDA = "No current US FDA label; WHO and Bhutan sources used.";
const OTC = "OTC monograph product — label 'Drug Facts'; many brands.";

FDB_M("daratumumab-hyaluronidase", {
  inn: "Daratumumab + hyaluronidase subcutaneous (DARZALEX FASPRO)", atc: "L01FC01", cls: "Anti-CD38 monoclonal antibody, subcutaneous", risk: "High",
  linked: ["daratumumab", "bortezomib", "lenalidomide", "dexamethasone", "hyaluronidase"],
  forms: ["Single-dose vial: daratumumab 1,800 mg + hyaluronidase 30,000 units per 15 mL [FDA]."],
  moa: "Daratumumab binds CD38 on myeloma cells and kills them by immune mechanisms; hyaluronidase allows subcutaneous delivery [FDA].",
  pk: ["Subcutaneous into the abdomen over about 3–5 minutes [FDA]."],
  ind: { adult: ["Multiple myeloma — newly diagnosed (with VRd, VMP, Rd, VTd) and relapsed/refractory (monotherapy or with Rd, Pd, Kd, Vd) [FDA].", "Light-chain (AL) amyloidosis with bortezomib, cyclophosphamide and dexamethasone [FDA]."], paed: ["Not established [FDA]."] },
  adult: [["Multiple myeloma (monotherapy, Rd, Pd, Kd)", "1,800 mg/30,000 units SC: weekly weeks 1–8, every 2 weeks weeks 9–24, then every 4 weeks from week 25 until progression [FDA]."],
    ["Premedication", "Corticosteroid, paracetamol and an H1 antihistamine before each dose; post-medication as labelled [FDA]."],
    ["Before starting", "Type and screen the patient (daratumumab interferes with cross-matching) [FDA]."]],
  paed: { tiers: ["Not established [FDA]."], transition: "Adults only.", calcNote: "Fixed dose — no calculator." },
  adj: { preg: "Can cause fetal harm — effective contraception [FDA].", other: "Interferes with indirect antiglobulin (Coombs) test for up to 6 months — inform the blood bank [FDA]." },
  tox: { human: "No overdose experience [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "Supportive care [UNVERIFIED-KNOWLEDGE]." },
  contra: ["History of severe hypersensitivity to daratumumab, hyaluronidase or components [FDA]."],
  ae: { common: ["Upper respiratory infection, diarrhoea, fatigue, peripheral oedema, injection-site reactions [UNVERIFIED-KNOWLEDGE]."], serious: ["Hypersensitivity and administration reactions [FDA]", "Cardiac toxicity in AL amyloidosis [FDA]", "Infections; neutropenia, thrombocytopenia [FDA]", "Hepatitis B reactivation [UNVERIFIED-KNOWLEDGE]"] },
  monitor: ["FBC; infection signs; blood-bank notification [FDA]."],
  local: notBT(ONC),
  calc: [],
  sources: [FDA("DARZALEX FASPRO (daratumumab and hyaluronidase-fihj) injection — Janssen", "4bb241af-4299-4373-8762-2d6709515db0", "2026-10-12"), NEML_SRC],
  dose: { tagline: "Daratumumab SC 1,800 mg — weekly × 8, every 2 weeks to week 24, then every 4 weeks; premedicate.",
    adult: [{ ind: "Multiple myeloma", text: "1,800 mg/30,000 units SC per schedule." }],
    child: [{ ind: "Children", text: "Not established." }] }
});

FDB_M("rituximab-hyaluronidase", {
  inn: "Rituximab + hyaluronidase subcutaneous (RITUXAN HYCELA)", atc: "L01FA01", cls: "Anti-CD20 monoclonal antibody, subcutaneous", risk: "High",
  linked: ["rituximab", "cyclophosphamide", "fludarabine", "hyaluronidase"],
  forms: ["Single-dose vials: rituximab 1,400 mg + hyaluronidase 23,400 units per 11.7 mL; rituximab 1,600 mg + hyaluronidase 26,800 units per 13.4 mL [FDA]."],
  moa: "Rituximab binds CD20 on B cells causing their destruction; hyaluronidase allows subcutaneous delivery [FDA].",
  pk: ["Abdomen SC: 11.7 mL over ~5 min or 13.4 mL over ~7 min; observe 15 minutes [FDA]."],
  ind: { adult: ["Follicular lymphoma (relapsed/refractory; previously untreated with chemotherapy then maintenance; non-progressing after CVP) [FDA].", "Previously untreated DLBCL with CHOP or other anthracycline chemotherapy [FDA].", "CLL with fludarabine and cyclophosphamide [FDA]."], paed: ["Not established [FDA]."] },
  adult: [["Requirement", "Every patient must first receive at least one full IV rituximab dose without severe reaction [FDA]."],
    ["FL / DLBCL", "1,400 mg/23,400 units SC, fixed dose; relapsed FL: once weekly for 3 or 7 weeks after an IV dose at week 1 [FDA]."],
    ["CLL", "1,600 mg/26,800 units SC on day 1 of cycles 2–6 (every 28 days) with FC, after IV rituximab in cycle 1 [FDA]."],
    ["Premedication", "Paracetamol and antihistamine before each dose; consider a glucocorticoid [FDA]."]],
  paed: { tiers: ["Not established [FDA]."], transition: "Adults only.", calcNote: "Fixed dose — no calculator." },
  adj: { other: "Screen for hepatitis B before starting [FDA]." },
  tox: { human: "No overdose experience [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "Supportive care [UNVERIFIED-KNOWLEDGE]." },
  contra: ["None [FDA]."],
  ae: { common: ["Infections, neutropenia, nausea, local injection reactions (erythema, pain) [UNVERIFIED-KNOWLEDGE]."], serious: ["Severe mucocutaneous reactions [FDA]", "Hepatitis B reactivation including fulminant hepatitis [FDA]", "Progressive multifocal leukoencephalopathy [FDA]", "Tumour lysis syndrome; serious infections; cardiac and renal toxicity; bowel perforation [FDA]"] },
  monitor: ["HBV serology; FBC; signs of PML and skin reactions [FDA]."],
  local: notBT(ONC),
  calc: [],
  sources: [FDA("RITUXAN HYCELA (rituximab and hyaluronidase human) injection — Genentech", "3e5b7e82-f018-4eaf-ae78-d6145a906b20", "2026-09-23"), NEML_SRC],
  boxed: "Severe mucocutaneous reactions, some with fatal outcomes. Hepatitis B virus reactivation, in some cases resulting in fulminant hepatitis, hepatic failure, and death. Progressive multifocal leukoencephalopathy resulting in death. Severe Mucocutaneous Reactions Severe, including fatal, mucocutaneous reactions can occur in patients receiving rituximab-containing products, including RITUXAN HYCELA. Hepatitis B Virus (HBV) Reactivation HBV reactivation can occur in patients treated with rituximab-containing products, including RITUXAN HYCELA, in some cases resulting in fulminant hepatitis, hepatic failure, and death. Screen all patients for HBV infection before treatment initiation, and monitor patients during and after treatment with RITUXAN HYCELA. Discontinue RITUXAN HYCELA and concomitant medications in the event of HBV reactivation. Progressive Multifocal Leukoencephalopathy (PML), including fatal PML, can occur in patients receiving rituximab-containing products, including RITUXAN HYCELA. [FDA]",
  dose: { tagline: "Rituximab SC — 1,400 mg (FL/DLBCL) or 1,600 mg (CLL) fixed dose, only after a first full IV rituximab dose.",
    adult: [{ ind: "FL / DLBCL", text: "1,400 mg/23,400 units SC per schedule." }, { ind: "CLL", text: "1,600 mg/26,800 units SC, cycles 2–6." }],
    child: [{ ind: "Children", text: "Not established." }] }
});

FDB_M("atezolizumab-hyaluronidase", {
  inn: "Atezolizumab + hyaluronidase subcutaneous (TECENTRIQ HYBREZA)", atc: "L01FF05", cls: "PD-L1 blocking antibody, subcutaneous", risk: "High",
  linked: ["atezolizumab", "bevacizumab", "carboplatin", "etoposide", "hyaluronidase"],
  forms: ["Single-dose vial: atezolizumab 1,875 mg + hyaluronidase 30,000 units per 15 mL [FDA]."],
  moa: "Blocks PD-L1, releasing T-cell anti-tumour activity; hyaluronidase allows SC delivery [FDA].",
  pk: ["SC in the thigh only over about 7 minutes; never IV [FDA]."],
  ind: { adult: ["NSCLC (adjuvant PD-L1 ≥ 1%; metastatic first line and others), extensive-stage SCLC, hepatocellular carcinoma (with bevacizumab), melanoma, alveolar soft part sarcoma — as for IV atezolizumab [FDA]."], paed: ["From 12 years and ≥ 40 kg (indications as labelled) [FDA]."] },
  adult: [["All indications", "15 mL (1,875 mg atezolizumab / 30,000 units hyaluronidase) SC into the thigh over ~7 min every 3 weeks [FDA]."],
    ["Same-day therapy", "Give before chemotherapy and bevacizumab on the same day [FDA]."]],
  paed: { tiers: ["≥ 12 years and ≥ 40 kg: adult dose [FDA].", "Smaller children: not established [FDA]."], transition: "Adult dose from 40 kg.", calcNote: "Fixed dose — no calculator." },
  adj: { preg: "Can cause fetal harm — contraception [FDA]." },
  tox: { human: "No overdose experience [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "Supportive care [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Known hypersensitivity to hyaluronidase or excipients [FDA]."],
  ae: { common: ["Fatigue, musculoskeletal pain, nausea, cough, injection-site reactions [UNVERIFIED-KNOWLEDGE]."], serious: ["Immune-mediated pneumonitis, colitis, hepatitis, endocrinopathies, nephritis, skin reactions — may be fatal [FDA]", "Infusion/administration reactions [FDA]", "Complications of allogeneic HSCT [FDA]"] },
  monitor: ["LFTs, creatinine, thyroid function, glucose; watch for immune-mediated reactions [FDA]."],
  local: notBT(ONC),
  calc: [],
  sources: [FDA("TECENTRIQ HYBREZA (atezolizumab and hyaluronidase-tqjs) injection — Genentech", "a617b089-ce66-464b-987b-b45d029b4d6f", "2026-11-13"), NEML_SRC],
  dose: { tagline: "Atezolizumab SC — 1,875 mg/30,000 units into the thigh every 3 weeks (adults; ≥ 12 years ≥ 40 kg).",
    adult: [{ ind: "All indications", text: "1,875 mg SC every 3 weeks." }],
    child: [{ ind: "≥ 12 years, ≥ 40 kg", text: "Adult dose." }] }
});

FDB_M("nivolumab-hyaluronidase", {
  inn: "Nivolumab + hyaluronidase subcutaneous (OPDIVO QVANTIG)", atc: "L01FF01", cls: "PD-1 blocking antibody, subcutaneous", risk: "High",
  linked: ["nivolumab", "ipilimumab", "cabozantinib", "hyaluronidase"],
  forms: ["Single-dose vials: nivolumab 300 mg + hyaluronidase 5,000 units per 2.5 mL; 600 mg/10,000 units per 5 mL (120 mg/2,000 units per mL) [FDA]."],
  moa: "Blocks PD-1 to restore anti-tumour T-cell responses; hyaluronidase allows SC delivery [FDA].",
  pk: ["SC in the abdomen or thigh over 3–5 minutes; healthcare professional only [FDA]."],
  ind: { adult: ["Renal cell carcinoma, melanoma, NSCLC (neoadjuvant/perioperative/metastatic), and other nivolumab indications as monotherapy or after IV nivolumab + ipilimumab — not with ipilimumab itself [FDA]."], paed: ["Melanoma from 12 years and ≥ 30 kg [FDA]."] },
  adult: [["RCC / melanoma (≥ 40 kg)", "600 mg/10,000 units every 2 weeks or 1,200 mg/20,000 units every 4 weeks [FDA]."],
    ["RCC with cabozantinib", "Same dose plus cabozantinib 40 mg once daily without food [FDA]."],
    ["Neoadjuvant resectable NSCLC", "900 mg/15,000 units with platinum doublet every 3 weeks for 3 cycles [FDA]."]],
  paed: { tiers: ["Melanoma ≥ 12 years and ≥ 40 kg: adult dose [FDA].", "≥ 12 years, 30–< 40 kg: 300 mg/5,000 units every 2 weeks or 600 mg/10,000 units every 4 weeks [FDA]."], transition: "Adult dose from 40 kg.", calcNote: "Weight-band fixed doses." },
  adj: { preg: "Can cause fetal harm — contraception [FDA]." },
  tox: { human: "No overdose experience [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "Supportive care [UNVERIFIED-KNOWLEDGE]." },
  contra: ["None [FDA]."],
  ae: { common: ["Fatigue, musculoskeletal pain, pruritus, rash, diarrhoea [UNVERIFIED-KNOWLEDGE]."], serious: ["Severe and fatal immune-mediated reactions (pneumonitis, colitis, hepatitis, endocrinopathies, nephritis, skin) [FDA]", "Complications of allogeneic HSCT [FDA]"] },
  monitor: ["LFTs, creatinine, thyroid, glucose before each dose [FDA]."],
  local: notBT(ONC),
  calc: [],
  sources: [FDA("OPDIVO QVANTIG (nivolumab and hyaluronidase-nvhy) injection — Bristol-Myers Squibb", "7f8c38fa-42f4-4387-9e8c-7a1c66855d8b", "2026-05-12"), NEML_SRC],
  dose: { tagline: "Nivolumab SC — 600 mg every 2 weeks or 1,200 mg every 4 weeks (RCC, melanoma); 900 mg every 3 weeks neoadjuvant NSCLC.",
    adult: [{ ind: "RCC / melanoma", text: "600 mg q2w or 1,200 mg q4w SC." }],
    child: [{ ind: "Melanoma ≥ 12 y, 30–39 kg", text: "300 mg q2w or 600 mg q4w." }] }
});

FDB_M("ocrelizumab-hyaluronidase", {
  inn: "Ocrelizumab + hyaluronidase subcutaneous (OCREVUS ZUNOVO)", atc: "L04AG08", cls: "Anti-CD20 antibody for multiple sclerosis, subcutaneous", risk: "High",
  linked: ["ocrelizumab", "dexamethasone", "hyaluronidase", "natalizumab"],
  forms: ["Single-dose vial: ocrelizumab 920 mg + hyaluronidase 23,000 units per 23 mL [FDA]."],
  moa: "Depletes CD20-positive B cells that drive MS inflammation; hyaluronidase allows SC delivery [FDA].",
  pk: ["SC in the abdomen over about 10 minutes every 6 months [FDA]."],
  ind: { adult: ["Relapsing forms of MS (CIS, relapsing-remitting, active secondary progressive) [FDA].", "Primary progressive MS [FDA]."], paed: ["Not established [FDA]."] },
  adult: [["MS", "23 mL (920 mg/23,000 units) SC in the abdomen over ~10 minutes every 6 months [FDA]."],
    ["Premedication", "Oral dexamethasone (or equivalent) and an antihistamine (e.g. desloratadine) at least 30 minutes before each injection [FDA]."],
    ["Before first dose", "HBV screen, quantitative immunoglobulins, LFTs [FDA]."]],
  paed: { tiers: ["Not established [FDA]."], transition: "Adults only.", calcNote: "Fixed dose — no calculator." },
  adj: { preg: "B-cell depletion in exposed infants — contraception during and 6 months after [UNVERIFIED-KNOWLEDGE].", other: "Give vaccines (live/live-attenuated ≥ 4 weeks, non-live ≥ 2 weeks) before starting [UNVERIFIED-KNOWLEDGE]." },
  tox: { human: "No overdose experience [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "Supportive care [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Active HBV infection [FDA].", "Previous life-threatening administration reaction to ocrelizumab [FDA].", "Hypersensitivity to ocrelizumab, hyaluronidase or components [FDA]."],
  ae: { common: ["Injection reactions (erythema, pain, swelling, headache), respiratory infections [UNVERIFIED-KNOWLEDGE]."], serious: ["Injection reactions [FDA]", "Serious infections; PML [FDA]", "Reduced immunoglobulins [FDA]", "Malignancy (breast cancer) [UNVERIFIED-KNOWLEDGE]", "Immune-mediated colitis [UNVERIFIED-KNOWLEDGE]"] },
  monitor: ["Observe ≥ 1 h after first injection, ≥ 15 min after later ones [FDA].", "Immunoglobulins; infections [FDA]."],
  local: notBT(),
  calc: [],
  sources: [FDA("OCREVUS ZUNOVO (ocrelizumab and hyaluronidase) injection — Genentech", "b216af61-99d0-42a3-afc2-b5bf86df1ec0", "2026-09-21"), NEML_SRC],
  dose: { tagline: "Ocrelizumab SC — 920 mg/23,000 units in the abdomen every 6 months; steroid + antihistamine premedication.",
    adult: [{ ind: "MS", text: "920 mg SC every 6 months." }],
    child: [{ ind: "Children", text: "Not established." }] }
});

/*NEXT*/
})();
