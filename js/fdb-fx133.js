/* Clinical Disease Guide — Drug monograph database, batch FX-133 (13 Dec 2026): oncology combinations —
   trifluridine + tipiracil (LONSURF), nivolumab + relatlimab (OPDUALAG), decitabine + cedazuridine (INQOVI),
   liposomal daunorubicin + cytarabine (VYXEOS), pertuzumab + trastuzumab + hyaluronidase SC (PHESGO).
   Sources: current FDA package inserts (DailyMed set IDs); research copies in _work/research/labels/; Bhutan NEML 2025. ATC groups via NLM RxClass.
   Specialist oncology drugs: BSA-based or fixed doses — no weight calculators. Uses FDB_M (load after js/fdb-a2.js). */
(function () { // FX-133 scope
const NEML_SRC = ["BT-NEML", "National Essential Medicines List 2025 — Ministry of Health, Bhutan", ""];
const notBT = (alt) => ({ neml: "Not on the Bhutan NEML 2025 [BT-NEML]." + (alt ? " " + alt : ""), strengths: "Not available through the Bhutan formulary.", stg: "Not in Bhutan STG 2024 [BT-STG]." });
const DM = id => "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=" + id;
const FDA = (t, setid, eff) => ["FDA", t + " — label effective " + eff + " (DailyMed)", DM(setid)];
const NOLD = "Animal LD50: Not established in primary source. [NEP]";
const NOOD = "No overdose section in the label [FDA].";
const ONC = "Specialist cancer-centre drug; refer [UNVERIFIED-KNOWLEDGE].";
const EFT = "Can cause fetal harm — effective contraception during treatment [FDA].";

FDB_M("trifluridine-tipiracil", {
  inn: "Trifluridine + tipiracil (LONSURF)", atc: "L01BC", cls: "Oral cytotoxic — nucleoside metabolic inhibitor + thymidine phosphorylase inhibitor", risk: "High",
  linked: ["trifluridine", "bevacizumab", "capecitabine", "fluorouracil"],
  forms: ["Tablets trifluridine/tipiracil 15/6.14 mg and 20/8.19 mg [FDA]."],
  moa: "Trifluridine is a thymidine-based nucleoside analogue; tipiracil inhibits thymidine phosphorylase, increasing trifluridine exposure [FDA].",
  pk: ["Take with food; swallow whole; do not retake vomited or missed doses [FDA]."],
  ind: { adult: ["Metastatic colorectal cancer after fluoropyrimidine, oxaliplatin, irinotecan, anti-VEGF and (if RAS wild-type) anti-EGFR therapy — alone or with bevacizumab [FDA].", "Metastatic gastric/GEJ adenocarcinoma after at least two prior chemotherapy lines [FDA]."], paed: ["Not established [FDA]."] },
  adult: [["Standard", "35 mg/m² per dose (trifluridine) twice daily with food, days 1–5 and 8–12 of each 28-day cycle; max 80 mg per dose; round to nearest 5 mg [FDA]."], ["Severe renal impairment (CrCl 15–29)", "20 mg/m² twice daily on the same days [FDA]."]],
  paed: { tiers: ["Not established [FDA]."], transition: "Adults only.", calcNote: "Dosed by body-surface area by the oncology team — no weight calculator." },
  adj: { renal: "CrCl 15–29: 20 mg/m² twice daily [FDA].", hepatic: "Do not start in moderate or severe hepatic impairment [FDA].", preg: EFT },
  tox: { human: NOOD, animal: NOLD, manage: "Supportive care; blood counts [UNVERIFIED-KNOWLEDGE]." },
  contra: ["None in label [FDA]."],
  ae: { common: ["≥ 10% (single agent): neutropenia, anaemia, thrombocytopenia, fatigue, nausea, decreased appetite, diarrhoea, vomiting [FDA]."], serious: ["Severe myelosuppression, febrile neutropenia [FDA]", "Embryo-fetal toxicity [FDA]"] },
  monitor: ["Full blood count before each cycle and on day 15; withhold and reduce dose as directed [FDA]."],
  local: notBT(ONC),
  calc: [],
  sources: [FDA("LONSURF (trifluridine and tipiracil) tablets — Taiho Oncology", "f5beed22-d71d-4c0d-8dca-2c7317d65d85", "2026-11-18"), NEML_SRC],
  dose: { tagline: "Oral chemotherapy for refractory colorectal and gastric cancer — 35 mg/m² twice daily on days 1–5 and 8–12 of 28.",
    adult: [{ ind: "Metastatic colorectal / gastric", text: "35 mg/m² twice daily, days 1–5 and 8–12 every 28 days (max 80 mg/dose)." }],
    child: [{ ind: "Children", text: "Not established." }] }
});

FDB_M("nivolumab-relatlimab", {
  inn: "Nivolumab + relatlimab (OPDUALAG)", atc: "L01FY", cls: "Immune checkpoint inhibitor combination — anti-PD-1 + anti-LAG-3 monoclonal antibodies", risk: "High",
  linked: ["nivolumab", "ipilimumab", "pembrolizumab"],
  forms: ["Vial 240 mg nivolumab + 80 mg relatlimab per 20 mL [FDA]."],
  moa: "Relatlimab blocks LAG-3 and nivolumab blocks PD-1, reducing inhibition of T cells and promoting their proliferation and cytokine release [FDA].",
  pk: ["IV infusion over 30 minutes every 4 weeks [FDA]."],
  ind: { adult: ["Unresectable or metastatic melanoma [FDA]."], paed: ["Melanoma from 12 years and at least 40 kg [FDA]."] },
  adult: [["Melanoma", "480 mg nivolumab / 160 mg relatlimab IV over 30 min every 4 weeks until progression or toxicity [FDA]."]],
  paed: { tiers: ["≥ 12 years and ≥ 40 kg: adult dose [FDA].", "Others: not established [FDA]."], transition: "Adult dose from 12 years and 40 kg.", calcNote: "Fixed dose — no calculator." },
  adj: { preg: EFT },
  tox: { human: NOOD, animal: NOLD, manage: "Supportive care [UNVERIFIED-KNOWLEDGE]." },
  contra: ["None in label [FDA]."],
  ae: { common: ["≥ 20%: musculoskeletal pain, fatigue, rash, pruritus, diarrhoea [FDA].", "Lab ≥ 20%: low haemoglobin and lymphocytes, raised AST/ALT, low sodium [FDA]."], serious: ["Immune-mediated pneumonitis, colitis, hepatitis, endocrinopathies, skin reactions, nephritis and myocarditis — can be severe or fatal [FDA]", "Infusion-related reactions [FDA]"] },
  monitor: ["Liver, kidney and thyroid tests at baseline and periodically [UNVERIFIED-KNOWLEDGE].", "Watch for immune-mediated reactions in any organ [FDA]."],
  local: notBT(ONC),
  calc: [],
  sources: [FDA("OPDUALAG (nivolumab and relatlimab-rmbw) injection — Bristol-Myers Squibb", "b22c9d83-3256-4e17-85f7-f331a504adc6", "2026-06-08"), NEML_SRC],
  dose: { tagline: "Dual checkpoint inhibitor for advanced melanoma — 480/160 mg IV every 4 weeks; watch for immune-mediated reactions.",
    adult: [{ ind: "Melanoma", text: "480 mg/160 mg IV every 4 weeks." }],
    child: [{ ind: "≥ 12 y and ≥ 40 kg", text: "Adult dose." }] }
});

FDB_M("decitabine-cedazuridine", {
  inn: "Decitabine + cedazuridine (INQOVI)", atc: "L01BC", cls: "Oral hypomethylating agent — nucleoside metabolic inhibitor + cytidine deaminase inhibitor", risk: "High",
  linked: ["decitabine", "azacitidine", "venetoclax"],
  forms: ["Tablet decitabine 35 mg / cedazuridine 100 mg [FDA]."],
  moa: "Decitabine is incorporated into DNA and inhibits DNA methyltransferase, causing hypomethylation; cedazuridine inhibits cytidine deaminase so oral decitabine is not broken down [FDA].",
  pk: ["Empty stomach — 2 hours before or after food; do not substitute for IV decitabine within a cycle [FDA]."],
  ind: { adult: ["Myelodysplastic syndromes (de novo or secondary, treated or untreated) including CMML; IPSS intermediate-1, -2 and high risk [FDA].", "With venetoclax for newly diagnosed AML in adults ≥ 75 years or unfit for intensive induction [FDA]."], paed: ["Not established [FDA]."] },
  adult: [["MDS / AML", "1 tablet once daily on days 1–5 of each 28-day cycle; antiemetic before each dose advised [FDA]."], ["With venetoclax", "Take 2 hours apart from venetoclax [FDA]."]],
  paed: { tiers: ["Not established [FDA]."], transition: "Adults only.", calcNote: "Fixed tablet — no calculator." },
  adj: { preg: EFT },
  tox: { human: NOOD, animal: NOLD, manage: "Supportive care; blood counts [UNVERIFIED-KNOWLEDGE]." },
  contra: ["None in label [FDA]."],
  ae: { common: ["≥ 20%: fatigue, constipation, haemorrhage, myalgia, mucositis, arthralgia, nausea, dyspnoea, diarrhoea, rash, dizziness, febrile neutropenia [FDA]."], serious: ["Severe myelosuppression with fatal infections [FDA]", "Embryo-fetal toxicity [FDA]"] },
  monitor: ["Blood counts before starting, before each cycle and as needed; delay or reduce as directed [FDA]."],
  local: notBT(ONC),
  calc: [],
  sources: [FDA("INQOVI (decitabine and cedazuridine) tablets — Taiho Oncology", "91a0f80b-f865-4d06-a40d-4d148d99ee71", "2026-05-25"), NEML_SRC],
  dose: { tagline: "Oral decitabine for MDS/CMML (and AML with venetoclax) — 1 tablet daily on days 1–5 of 28, empty stomach.",
    adult: [{ ind: "MDS / CMML / AML", text: "1 tablet daily, days 1–5 every 28 days." }],
    child: [{ ind: "Children", text: "Not established." }] }
});

FDB_M("daunorubicin-cytarabine-liposomal", {
  inn: "Daunorubicin + cytarabine liposome (VYXEOS)", atc: "L01XY", cls: "Liposomal fixed-ratio anthracycline + antimetabolite", risk: "High",
  linked: ["daunorubicin", "cytarabine", "azacitidine"],
  forms: ["Vial of lyophilised liposomes: daunorubicin 44 mg + cytarabine 100 mg [FDA]."],
  moa: "Liposomal daunorubicin and cytarabine at a fixed 1:5 molar ratio, which is synergistic against leukaemia cells in vitro [FDA].",
  pk: ["IV over 90 minutes; antiemetic prophylaxis before each dose [FDA]."],
  ind: { adult: ["Newly diagnosed therapy-related AML or AML with myelodysplasia-related changes [FDA]."], paed: ["Same indication from 1 year of age [FDA]."] },
  adult: [["Induction", "Daunorubicin 44 mg/m² + cytarabine 100 mg/m² (liposomal) IV over 90 min on days 1, 3, 5; second induction days 1 and 3 if needed [FDA]."], ["Consolidation", "Daunorubicin 29 mg/m² + cytarabine 65 mg/m² on days 1 and 3; up to 2 cycles [FDA]."], ["Before each cycle", "Calculate prior cumulative anthracycline exposure [FDA]."]],
  paed: { tiers: ["≥ 1 year: same mg/m² schedule [UNVERIFIED-KNOWLEDGE].", "< 1 year: not established [FDA]."], transition: "Specialist paediatric oncology.", calcNote: "Dosed by body-surface area — no weight calculator." },
  adj: { other: "Not recommended if cardiac function is below normal [FDA].", preg: EFT },
  tox: { human: NOOD, animal: NOLD, manage: "Supportive care [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Serious hypersensitivity to cytarabine, daunorubicin or any component [FDA]."],
  ae: { common: ["≥ 25%: haemorrhage, febrile neutropenia, rash, oedema, nausea, mucositis, diarrhoea, constipation, musculoskeletal pain, fatigue, abdominal pain [FDA]."], serious: ["Dosing errors if confused with other daunorubicin/cytarabine products [FDA]", "Serious or fatal haemorrhage with prolonged thrombocytopenia [FDA]", "Cardiotoxicity [FDA]", "Severe hypersensitivity [FDA]", "Local tissue necrosis at the infusion site [FDA]"] },
  monitor: ["Blood counts until recovery [FDA].", "Cardiac function (LVEF) before consolidation and as needed [FDA].", "Cumulative anthracycline dose [FDA]."],
  local: notBT(ONC),
  calc: [],
  sources: [FDA("VYXEOS (daunorubicin and cytarabine) liposome for injection — Jazz Pharmaceuticals", "7ea701ce-e7d3-4349-a9c2-642a501d45c8", "2026-01-30"), NEML_SRC],
  dose: { tagline: "Liposomal 7+3 alternative for high-risk secondary AML — different doses from ordinary daunorubicin/cytarabine; verify the product.",
    boxedTitle: "Do not interchange with other daunorubicin and/or cytarabine products", boxed: "VYXEOS has different dose recommendations from daunorubicin injection, cytarabine injection and other liposomal daunorubicin or cytarabine products — verify the drug name and dose before preparation and administration to avoid dosing errors (translated from label).",
    adult: [{ ind: "t-AML / AML-MRC induction", text: "Daunorubicin 44 mg/m² + cytarabine 100 mg/m² IV on days 1, 3, 5." }],
    child: [{ ind: "≥ 1 year", text: "Specialist paediatric oncology dosing (mg/m²)." }] }
});

FDB_M("pertuzumab-trastuzumab-hyaluronidase", {
  inn: "Pertuzumab + trastuzumab + hyaluronidase subcutaneous (PHESGO)", atc: "L01FD", cls: "Dual anti-HER2 monoclonal antibodies, subcutaneous", risk: "High",
  linked: ["pertuzumab", "trastuzumab", "docetaxel"],
  forms: ["Single-dose vials: 1,200 mg pertuzumab / 600 mg trastuzumab / 30,000 units hyaluronidase (loading) and 600/600 mg / 20,000 units (maintenance) [FDA]."],
  moa: "Pertuzumab and trastuzumab bind different parts of HER2 to block signalling; hyaluronidase allows subcutaneous delivery [FDA].",
  pk: ["Subcutaneous in the thigh only; never IV [FDA]."],
  ind: { adult: ["HER2-positive early breast cancer — neoadjuvant (locally advanced, inflammatory, > 2 cm or node-positive) and adjuvant (high risk), with chemotherapy [FDA].", "HER2-positive metastatic breast cancer with docetaxel, no prior anti-HER2 therapy [FDA]."], paed: ["Not established [FDA]."] },
  adult: [["Loading", "1,200 mg pertuzumab / 600 mg trastuzumab / 30,000 units SC over about 8 minutes [FDA]."], ["Maintenance", "600 mg / 600 mg / 20,000 units SC over about 5 minutes every 3 weeks [FDA]."], ["Testing", "Confirm HER2 status with an FDA-authorised test [FDA]."]],
  paed: { tiers: ["Not established [FDA]."], transition: "Adults only.", calcNote: "Fixed dose — no calculator." },
  adj: { preg: "Embryo-fetal death and birth defects — effective contraception [FDA]." },
  tox: { human: NOOD, animal: NOLD, manage: "Supportive care [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Known hypersensitivity to pertuzumab, trastuzumab, hyaluronidase or excipients [FDA]."],
  ae: { common: ["> 30%: alopecia, nausea, diarrhoea, anaemia, asthenia [FDA]."], serious: ["Cardiomyopathy and heart failure, highest with anthracyclines [FDA]", "Embryo-fetal toxicity [FDA]", "Pulmonary toxicity — anaphylaxis, angioedema, interstitial pneumonitis, ARDS [FDA]", "Worse chemotherapy-induced neutropenia [FDA]", "Hypersensitivity and administration reactions [FDA]"] },
  monitor: ["LVEF before and during treatment [FDA].", "Observe at least 30 min after the first dose and 15 min after each maintenance dose [FDA].", "Verify pregnancy status before starting [FDA]."],
  local: notBT(ONC),
  calc: [],
  sources: [FDA("PHESGO (pertuzumab, trastuzumab, and hyaluronidase-zzxf) injection — Genentech", "27dd5e6b-72cd-458d-a015-cf4dab5800da", "2026-11-13"), NEML_SRC],
  dose: { tagline: "Subcutaneous dual-HER2 antibody for HER2-positive breast cancer — loading then 600/600 mg every 3 weeks in the thigh.",
    boxedTitle: "Cardiomyopathy, embryo-fetal toxicity and pulmonary toxicity", boxed: "Can cause subclinical and clinical heart failure and reduced LVEF, worst with anthracyclines — check cardiac function before and during, stop for cardiomyopathy. Exposure can cause embryo-fetal death and birth defects — advise contraception. Stop for anaphylaxis, angioedema, interstitial pneumonitis or ARDS (translated from label).",
    adult: [{ ind: "HER2+ breast cancer", text: "Loading 1,200/600 mg SC, then 600/600 mg SC every 3 weeks." }],
    child: [{ ind: "Children", text: "Not established." }] }
});
})();
