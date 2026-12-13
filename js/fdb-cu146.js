/* Clinical Disease Guide — Drug monograph database, batch CU-146 (13 Dec 2026): see FDB_M records below — batch CU-146.
   Sources: current FDA labels (DailyMed set IDs) and WHO guidance where no FDA label exists; shown in the A–Z via fdbExtra.
   Same rules as js/fdb-a2.js. Uses FDB_M from js/fdb-a2.js (must load after it). */
(function () { // CU-146 scope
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

FDB_M("pembrolizumab-berahyaluronidase", {
  inn: "Pembrolizumab + berahyaluronidase alfa subcutaneous (KEYTRUDA QLEX)", atc: "L01FF02", cls: "PD-1 blocking antibody, subcutaneous", risk: "High",
  linked: ["pembrolizumab", "axitinib", "lenvatinib", "hyaluronidase"],
  forms: ["Single-dose vials: pembrolizumab 395 mg + berahyaluronidase alfa 4,800 units per 2.4 mL; 790 mg + 9,600 units per 4.8 mL (165 mg/2,000 units per mL) [FDA]."],
  moa: "Blocks PD-1 to restore anti-tumour T-cell responses; berahyaluronidase allows SC delivery [FDA].",
  pk: ["SC in the thigh or abdomen; healthcare provider only; never IV [FDA]."],
  ind: { adult: ["Solid-tumour indications of IV pembrolizumab (melanoma, NSCLC, RCC and others) [FDA]."], paed: ["Adjuvant melanoma and other labelled uses from 12 years and > 40 kg [FDA]."] },
  adult: [["Every 3 weeks", "395 mg/4,800 units (2.4 mL) SC over 1 minute [FDA]."],
    ["Every 6 weeks", "790 mg/9,600 units (4.8 mL) SC over 2 minutes [FDA]."],
    ["RCC combinations", "With axitinib 5 mg twice daily or lenvatinib 20 mg once daily [FDA]."]],
  paed: { tiers: ["≥ 12 years and > 40 kg: adult dose [FDA].", "Others: not established [FDA]."], transition: "Adult dose above 40 kg.", calcNote: "Fixed dose — no calculator." },
  adj: { preg: "Can cause fetal harm — contraception [FDA]." },
  tox: { human: "No overdose experience [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "Supportive care [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Known hypersensitivity to berahyaluronidase alfa, hyaluronidase or excipients [FDA]."],
  ae: { common: ["Fatigue, musculoskeletal pain, rash, diarrhoea, injection-site reactions [UNVERIFIED-KNOWLEDGE]."], serious: ["Severe and fatal immune-mediated reactions [FDA]", "Hypersensitivity and administration reactions [FDA]", "Complications of allogeneic HSCT [UNVERIFIED-KNOWLEDGE]"] },
  monitor: ["LFTs, creatinine, thyroid, glucose; immune-mediated toxicity [FDA]."],
  local: notBT(ONC),
  calc: [],
  sources: [FDA("KEYTRUDA QLEX (pembrolizumab and berahyaluronidase alfa-pmph) injection — Merck", "097d166f-b73b-41d3-9b37-7653cd2a0c41", "2026-10-16"), NEML_SRC],
  dose: { tagline: "Pembrolizumab SC — 395 mg every 3 weeks or 790 mg every 6 weeks (adults; ≥ 12 years > 40 kg).",
    adult: [{ ind: "All indications", text: "395 mg q3w or 790 mg q6w SC." }],
    child: [{ ind: "≥ 12 years, > 40 kg", text: "Adult dose." }] }
});

FDB_M("amivantamab-hyaluronidase", {
  inn: "Amivantamab + hyaluronidase subcutaneous (RYBREVANT FASPRO)", atc: "L01FX18", cls: "EGFR–MET bispecific antibody, subcutaneous", risk: "High",
  linked: ["amivantamab", "lazertinib", "carboplatin", "pemetrexed", "hyaluronidase"],
  forms: ["Single-dose vials: amivantamab 1,600 mg + hyaluronidase 20,000 units per 10 mL; 2,240 mg + 28,000 units per 14 mL (160 mg/2,000 units per mL) [FDA]."],
  moa: "Bispecific antibody against EGFR and MET; hyaluronidase allows SC delivery [FDA].",
  pk: ["SC in the abdomen over about 5 minutes; dose by baseline weight [FDA]."],
  ind: { adult: ["EGFR exon 19 deletion / L858R NSCLC: first line with lazertinib; with carboplatin–pemetrexed after EGFR-TKI [FDA].", "Head and neck squamous cell carcinoma as a single agent [FDA]."], paed: ["Not established [FDA]."] },
  adult: [["Every 2 weeks (with lazertinib or alone)", "< 80 kg: 1,600 mg weekly weeks 1–4, then every 2 weeks from week 5; ≥ 80 kg: 2,240 mg on the same schedule [FDA]."],
    ["Every 4 weeks", "< 80 kg: 1,600 mg weekly weeks 1–4, then 3,520 mg every 4 weeks; ≥ 80 kg: 2,240 mg weekly weeks 1–4, then 4,640 mg every 4 weeks [FDA]."],
    ["Premedication", "As labelled (antihistamine, antipyretic, glucocorticoid) [FDA]."]],
  paed: { tiers: ["Not established [FDA]."], transition: "Adults only.", calcNote: "Weight-band fixed doses (< 80 / ≥ 80 kg)." },
  adj: { preg: "Can cause fetal harm — contraception [FDA]." },
  tox: { human: "No overdose experience [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "Supportive care [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Known hypersensitivity to hyaluronidase or excipients [FDA]."],
  ae: { common: ["Rash, paronychia, stomatitis, oedema, hypoalbuminaemia, fatigue [UNVERIFIED-KNOWLEDGE]."], serious: ["Hypersensitivity and administration reactions [FDA]", "Interstitial lung disease/pneumonitis [FDA]", "Venous thromboembolism with lazertinib (prophylactic anticoagulation) [FDA]", "Dermatologic and ocular toxicity [UNVERIFIED-KNOWLEDGE]"] },
  monitor: ["Respiratory symptoms; VTE signs; skin and eyes [FDA]."],
  local: notBT(ONC),
  calc: [],
  sources: [FDA("RYBREVANT FASPRO (amivantamab and hyaluronidase-lpuj) injection — Janssen", "9e58b045-e352-4f62-99bf-77fae1bebc69", "2026-11-05"), NEML_SRC],
  dose: { tagline: "Amivantamab SC — weekly × 4 then every 2 or 4 weeks; dose by baseline weight (< 80 / ≥ 80 kg).",
    adult: [{ ind: "< 80 kg", text: "1,600 mg weekly × 4, then 1,600 mg q2w or 3,520 mg q4w." }, { ind: "≥ 80 kg", text: "2,240 mg weekly × 4, then 2,240 mg q2w or 4,640 mg q4w." }],
    child: [{ ind: "Children", text: "Not established." }] }
});

FDB_M("trastuzumab-hyaluronidase", {
  inn: "Trastuzumab + hyaluronidase subcutaneous (HERCEPTIN HYLECTA)", atc: "L01FD01", cls: "Anti-HER2 monoclonal antibody, subcutaneous", risk: "High",
  linked: ["trastuzumab", "pertuzumab-trastuzumab-hyaluronidase", "docetaxel", "hyaluronidase"],
  forms: ["Single-dose vial: trastuzumab 600 mg + hyaluronidase 10,000 units per 5 mL [FDA]."],
  moa: "Binds HER2, blocking signalling and marking cells for immune killing; hyaluronidase allows SC delivery [FDA].",
  pk: ["SC over about 2–5 minutes every 3 weeks; never IV [FDA]."],
  ind: { adult: ["HER2-overexpressing breast cancer — adjuvant and metastatic [FDA]."], paed: ["Not established [FDA]."] },
  adult: [["HER2+ breast cancer", "600 mg/10,000 units SC over 2–5 minutes every 3 weeks [FDA]."],
    ["Testing", "HER2 testing with an FDA-authorised test; verify pregnancy status first [FDA]."],
    ["Caution", "Do not substitute for or with ado-trastuzumab emtansine [FDA]."]],
  paed: { tiers: ["Not established [FDA]."], transition: "Adults only.", calcNote: "Fixed dose — no calculator." },
  adj: { preg: "Oligohydramnios, fetal harm — contraception [FDA]." },
  tox: { human: "No overdose experience [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "Supportive care [UNVERIFIED-KNOWLEDGE]." },
  contra: ["None [FDA]."],
  ae: { common: ["Fatigue, arthralgia, diarrhoea, injection-site reactions, rash [UNVERIFIED-KNOWLEDGE]."], serious: ["Cardiomyopathy [FDA]", "Embryo-fetal toxicity [FDA]", "Pulmonary toxicity [FDA]", "Exacerbation of chemotherapy-induced neutropenia [FDA]"] },
  monitor: ["LVEF before and during treatment [FDA]."],
  local: notBT(ONC),
  calc: [],
  sources: [FDA("HERCEPTIN HYLECTA (trastuzumab and hyaluronidase-oysk) injection — Genentech", "ebf30894-41cf-480c-8bc3-56f592a13813", "2026-09-22"), NEML_SRC],
  boxed: "Cardiomyopathy: HERCEPTIN HYLECTA can result in subclinical and clinical cardiac failure manifesting as CHF, and decreased LVEF, with greatest risk when administered concurrently with anthracyclines. Evaluate cardiac function prior to and during treatment. Discontinue HERCEPTIN HYLECTA for cardiomyopathy. Pulmonary Toxicity: Discontinue HERCEPTIN HYLECTA for anaphylaxis, angioedema, interstitial pneumonitis or acute respiratory distress syndrome. Embryo-Fetal Toxicity: Exposure to HERCEPTIN HYLECTA during pregnancy can result in oligohydramnios, in some cases complicated by pulmonary hypoplasia and neonatal death. Advise patients of these risks and the need for effective contraception. Cardiomyopathy HERCEPTIN HYLECTA administration can result in sub - clinical and clinical cardiac failure. The incidence and severity was highest in patients receiving HERCEPTIN HYLECTA with anthracycline - containing chemotherapy regimens. Evaluate left ventricular function in all patients prior to and during treatment with HERCEPTIN HYLECTA. Discontinue HERCEPTIN HYLECTA treatment in patients receiving adjuvant therapy and withhold HERCEPTIN HYLECTA in patients with metastatic disease for clinically significant decrease in left ventricular function. Pulmonary Toxicity HERCEPTIN HYLECTA administration can result in serious and fatal pulmonary toxicity. Symptoms usually occur during or within 24 hours of HERCEPTIN HYLECTA administration. Discontinue HERCEPTIN HYLECTA for anaphylaxis, angioedema, interstitial pneumonitis, or acute respiratory distress syndrome. Monitor patients until symptoms completely resolve. Embryo-Fetal Toxicity Exposure to HERCEPTIN HYLECTA during pregnancy can result in oligohydramnios and oligohydramnios sequence manifesting as pulmonary hypoplasia, skeletal abnormalities, and neonatal death. Advise patients of these risks and the need for effective contraception. [FDA]",
  dose: { tagline: "Trastuzumab SC — 600 mg/10,000 units every 3 weeks; check LVEF.",
    adult: [{ ind: "HER2+ breast cancer", text: "600 mg SC every 3 weeks." }],
    child: [{ ind: "Children", text: "Not established." }] }
});

FDB_M("tbo-filgrastim", {
  inn: "Tbo-filgrastim (GRANIX)", atc: "L03AA14", cls: "Granulocyte colony-stimulating factor", risk: "Moderate",
  linked: ["filgrastim", "pegfilgrastim", "lipegfilgrastim"],
  forms: ["Prefilled syringes 300 mcg/0.5 mL and 480 mcg/0.8 mL; vials 300 mcg/mL and 480 mcg/1.6 mL [FDA]."],
  moa: "Recombinant G-CSF stimulating neutrophil production [FDA].",
  pk: ["Daily SC injection [FDA]."],
  ind: { adult: ["Reduce duration of severe neutropenia in non-myeloid malignancies on myelosuppressive chemotherapy with a clinically significant febrile-neutropenia rate [FDA]."], paed: ["From 1 month of age, same indication [FDA]."] },
  adult: [["Chemotherapy neutropenia", "5 mcg/kg SC once daily, starting ≥ 24 h after chemotherapy; continue until the nadir has passed and neutrophils recover; not within 24 h before chemotherapy [FDA]."]],
  paed: { tiers: ["≥ 1 month: 5 mcg/kg SC once daily, same rules [FDA]."], transition: "Same mg/kg dose.", calcNote: "5 mcg/kg/day." },
  adj: {},
  tox: { human: "Leucocytosis [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "Stop; supportive [UNVERIFIED-KNOWLEDGE]." },
  contra: ["History of serious allergic reaction to filgrastim or pegfilgrastim products [FDA]."],
  ae: { common: ["Bone pain [FDA]."], serious: ["Splenic rupture [FDA]", "ARDS [FDA]", "Serious allergic reactions [FDA]", "Sickle cell crisis [FDA]", "Capillary leak syndrome; glomerulonephritis; aortitis [UNVERIFIED-KNOWLEDGE]"] },
  monitor: ["FBC before chemotherapy and twice weekly until recovery [FDA].", "Left upper quadrant or shoulder pain (spleen) [FDA]."],
  local: notBT(),
  calc: [],
  sources: [FDA("GRANIX (tbo-filgrastim) injection — Cephalon/Teva", "df918ec2-0907-443f-a52a-b72866959644", "2023-11-30"), NEML_SRC],
  dose: { tagline: "Tbo-filgrastim 5 mcg/kg SC daily from ≥ 24 h after chemotherapy until neutrophil recovery (≥ 1 month of age).",
    adult: [{ ind: "Chemotherapy neutropenia", text: "5 mcg/kg SC daily." }],
    child: [{ ind: "≥ 1 month", text: "5 mcg/kg SC daily." }] }
});

FDB_M("zopapogene-imadenovec", {
  inn: "Zopapogene imadenovec (PAPZIMEOS)", atc: "L01XL", cls: "Non-replicating adenoviral-vector immunotherapy (HPV 6/11)", risk: "Moderate",
  linked: ["cidofovir", "bevacizumab"],
  forms: ["Single-dose vial: suspension 5 × 10¹¹ particle units (PU)/mL, ≥ 1 mL extractable [FDA]."],
  moa: "Gorilla adenovirus vector expressing HPV 6/11 antigens to induce T-cell immunity against infected papilloma cells [UNVERIFIED-KNOWLEDGE].",
  pk: ["Four SC injections over 12 weeks [FDA]."],
  ind: { adult: ["Recurrent respiratory papillomatosis in adults [FDA]."], paed: ["Not established [FDA]."] },
  adult: [["RRP", "5 × 10¹¹ PU SC per injection, 4 times over 12 weeks: initial, then 2 weeks (≥ 11 days), 6 weeks and 12 weeks after the first [FDA]."],
    ["Surgery", "Surgically debulk visible papilloma before the first dose; remove visible papilloma before the 3rd and 4th doses [FDA]."]],
  paed: { tiers: ["Not established [FDA]."], transition: "Adults only.", calcNote: "Fixed dose — no calculator." },
  adj: {},
  tox: { human: "No overdose experience [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "Supportive care [UNVERIFIED-KNOWLEDGE]." },
  contra: ["None [FDA]."],
  ae: { common: ["Injection-site reactions, fatigue, chills, fever, myalgia, nausea, headache, tachycardia, diarrhoea, vomiting, sweating [FDA]."], serious: [] },
  monitor: ["Post-injection systemic reactions [UNVERIFIED-KNOWLEDGE]."],
  local: notBT(),
  calc: [],
  sources: [FDA("PAPZIMEOS (zopapogene imadenovec) suspension for SC injection — Precigen", "103db7f1-8540-4bea-935e-217d69e7aa01", "2025-08-12"), NEML_SRC],
  dose: { tagline: "Zopapogene imadenovec — 5 × 10¹¹ PU SC at 0, 2, 6 and 12 weeks after surgical debulking (adult RRP).",
    adult: [{ ind: "Recurrent respiratory papillomatosis", text: "4 SC injections over 12 weeks." }],
    child: [{ ind: "Children", text: "Not established." }] }
});

/*NEXT*/
})();
