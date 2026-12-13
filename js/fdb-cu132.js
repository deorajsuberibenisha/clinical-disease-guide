/* Clinical Disease Guide — Drug monograph database, batch CU-132 (13 Dec 2026): see FDB_M records below — lipid, dementia and sex-hormone combinations.
   Sources: current FDA labels (DailyMed set IDs) and WHO guidance where no FDA label exists; shown in the A–Z via fdbExtra.
   Same rules as js/fdb-a2.js. Uses FDB_M from js/fdb-a2.js (must load after it). */
(function () { // CU-132 scope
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

const WHO_MAL = ["WHO-GL", "WHO guidelines for malaria — WHO, 2025 (MAGICapp; incl. Annex: dosing of ACTs by body weight)", "https://www.who.int/publications/i/item/guidelines-for-malaria"];
const WHO_HIV = ["WHO-GL", "Consolidated guidelines on HIV prevention, testing, treatment, service delivery and monitoring — WHO, 2021 (with 2025 updates)", "https://www.who.int/publications/i/item/9789240031593"];
const OTC = "OTC monograph product — label 'Drug Facts'; many brands.";

FDB_M("fenofibric-acid", {
  inn: "Fenofibric acid (delayed-release choline salt)", atc: "C10AB11", cls: "Fibrate (PPAR-α agonist)", risk: "Moderate",
  linked: ["fenofibrate", "gemfibrozil", "omega-3-acid-ethyl-esters", "icosapent-ethyl"],
  forms: ["Delayed-release capsules 45 mg and 135 mg [FDA]."],
  moa: "Active form of fenofibrate; activates PPAR-α → more lipoprotein lipase activity, less apo C-III → lowers triglycerides, raises HDL [FDA].",
  pk: ["Once daily, with or without food; swallow whole; renally excreted [FDA]."],
  ind: { adult: ["Adjunct to diet for severe hypertriglyceridaemia (TG ≥ 500 mg/dL) [FDA].", "Primary hyperlipidaemia (to lower LDL-C) when recommended LDL-lowering therapy is not possible [FDA]."], paed: ["Not established [FDA]."] },
  adult: [["Severe hypertriglyceridaemia", "45 mg or 135 mg once daily; adjust after lipids at 4–8 weeks. Stop if no adequate response after 2 months [FDA]."],
    ["Primary hyperlipidaemia", "135 mg once daily [FDA]."]],
  paed: { tiers: ["Not established [FDA]."], transition: "Adults.", calcNote: "Fixed dose; no calculator." },
  adj: { renal: "Mild–moderate impairment: start 45 mg once daily and increase only after checking renal function and lipids. Severe impairment, ESRD or dialysis: contraindicated [FDA].", hepatic: "Active liver disease: contraindicated [FDA].", other: "Elderly: choose dose by renal function [FDA]." },
  tox: { human: "No specific overdose experience; supportive [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "Supportive; not dialysable (highly protein-bound) [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Severe renal impairment, ESRD or dialysis [FDA].", "Active liver disease incl. unexplained persistent abnormal LFTs [FDA].", "Pre-existing gallbladder disease [FDA].", "Breastfeeding; hypersensitivity to fenofibric acid or fenofibrate [FDA]."],
  ae: { common: ["Headache, back pain, nasopharyngitis, nausea, myalgia, diarrhoea, raised liver enzymes [UNVERIFIED-KNOWLEDGE]."], serious: ["Drug-induced liver injury [FDA]", "Myopathy/rhabdomyolysis, especially with statins [FDA]", "Raised creatinine [FDA]", "Cholelithiasis; pancreatitis [FDA]", "Venous thromboembolism [FDA]"] },
  monitor: ["LFTs at baseline and periodically; creatinine; lipids at 4–8 weeks; CK if muscle symptoms [FDA]."],
  local: notBT(),
  calc: [],
  sources: [FDA("Fenofibric acid delayed-release capsules 45 mg / 135 mg (Trilipix generic) — Rx", "8ffcb173-095a-4550-84f2-18959ad2aab8", "2026-03-18"), NEML_SRC],
  dose: { tagline: "Fenofibric acid DR — 45 or 135 mg once daily (45 mg if mild–moderate renal impairment).",
    adult: [{ ind: "Severe hypertriglyceridaemia", text: "45–135 mg once daily." }, { ind: "Primary hyperlipidaemia", text: "135 mg once daily." }],
    child: [{ ind: "Children", text: "Not established." }] }
});

FDB_M("omega-3-acid-ethyl-esters", {
  inn: "Omega-3-acid ethyl esters (EPA + DHA ethyl esters; Lovaza/Omacor-type)", atc: "C10AX06", cls: "Lipid-modifying agent (omega-3 fatty acids)", risk: "Standard",
  linked: ["icosapent-ethyl", "fenofibrate", "fenofibric-acid", "gemfibrozil"],
  forms: ["Capsules 1 g [FDA]."],
  moa: "Reduce hepatic VLDL-triglyceride synthesis and increase β-oxidation [UNVERIFIED-KNOWLEDGE].",
  pk: ["Take with meals; swallow whole [FDA]."],
  ind: { adult: ["Adjunct to diet to lower triglycerides in severe hypertriglyceridaemia (≥ 500 mg/dL) [FDA]."], paed: ["Not established [FDA]."] },
  adult: [["Severe hypertriglyceridaemia", "4 g daily: 4 capsules once daily or 2 capsules twice daily, with meals [FDA]."]],
  paed: { tiers: ["Not established [FDA]."], transition: "Adults.", calcNote: "Fixed dose; no calculator." },
  adj: { hepatic: "Hepatic impairment: monitor ALT/AST periodically [FDA].", other: "Fish/shellfish allergy: use with caution [FDA]. Anticoagulants: monitor (may prolong bleeding time) [UNVERIFIED-KNOWLEDGE]." },
  tox: { human: "No specific toxicity known [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "Supportive [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Hypersensitivity (e.g. anaphylaxis) to omega-3-acid ethyl esters or any component [FDA]."],
  ae: { common: ["Eructation, dyspepsia, taste perversion [FDA]."], serious: ["Atrial fibrillation/flutter (possible association, higher in those with prior AF) [FDA]", "May raise LDL-C [FDA]"] },
  monitor: ["TG and LDL periodically; ALT/AST in hepatic impairment [FDA]."],
  local: notBT(),
  calc: [],
  sources: [FDA("Omega-3-acid ethyl esters capsules USP 1 g — Rx", "9e041905-40a7-4d5b-af1c-6c544e0748b9", "2026-09-03"), NEML_SRC],
  dose: { tagline: "Omega-3-acid ethyl esters — 4 g/day (4 × 1 g capsules once or 2 twice daily) with meals.",
    adult: [{ ind: "TG ≥ 500 mg/dL", text: "4 g daily with meals." }],
    child: [{ ind: "Children", text: "Not established." }] }
});

FDB_M("memantine-donepezil", {
  inn: "Memantine extended-release + donepezil (Namzaric)", atc: "N06DA52", cls: "NMDA antagonist + acetylcholinesterase inhibitor", risk: "Moderate",
  linked: ["memantine", "donepezil"],
  forms: ["Extended-release capsules memantine/donepezil 7/10, 14/10, 21/10, 28/10 mg [FDA]."],
  moa: "Memantine blocks NMDA receptors; donepezil reversibly inhibits acetylcholinesterase [FDA].",
  pk: ["Once daily in the evening; capsule may be opened and sprinkled on applesauce [FDA]."],
  ind: { adult: ["Moderate to severe Alzheimer dementia in patients stabilised on donepezil 10 mg daily [FDA]."], paed: ["Not established [FDA]."] },
  adult: [["On donepezil 10 mg, not on memantine", "Start 7/10 mg once daily in the evening; increase the memantine part by 7 mg at intervals of at least 1 week to 28/10 mg once daily (max) [FDA]."],
    ["Already on memantine 10 mg twice daily (or 28 mg ER) + donepezil 10 mg", "Switch to 28/10 mg once daily in the evening, starting the day after the last separate doses [FDA]."]],
  paed: { tiers: ["Not established [FDA]."], transition: "Adults.", calcNote: "Fixed titration; no calculator." },
  adj: { renal: "Severe renal impairment: maintenance 14/10 mg once daily in the evening [FDA]. Mild–moderate: no change [FDA].", hepatic: "Mild–moderate: no change [FDA]." },
  tox: { human: "Cholinergic crisis (nausea, vomiting, salivation, sweating, bradycardia, hypotension, collapse, convulsions, muscle weakness) plus memantine agitation/confusion [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "Atropine titrated for cholinergic crisis; supportive [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Hypersensitivity to memantine, donepezil, piperidine derivatives or excipients [FDA]."],
  ae: { common: ["Headache, diarrhoea, dizziness [FDA].", "Nausea, insomnia, muscle cramps, anorexia, vomiting (donepezil) [UNVERIFIED-KNOWLEDGE]."], serious: ["Bradycardia, heart block, syncope [FDA]", "GI bleeding (ulcer risk, NSAIDs) [FDA]", "Exaggerated succinylcholine-type block in anaesthesia [FDA]", "Seizures; bladder outflow obstruction [FDA]"] },
  monitor: ["Pulse, syncope, GI bleeding signs, weight [UNVERIFIED-KNOWLEDGE]."],
  local: notBT(),
  calc: [],
  sources: [FDA("NAMZARIC (memantine hydrochloride extended-release and donepezil hydrochloride) capsules — Rx", "90fedc32-19e5-480c-afc6-f35a5cf4b9aa", "2026-03-06"), NEML_SRC],
  dose: { tagline: "Memantine/donepezil ER — 28/10 mg once daily in the evening (start 7/10 mg if new to memantine; 14/10 mg in severe renal impairment).",
    adult: [{ ind: "Moderate–severe Alzheimer dementia", text: "7/10 mg → +7 mg weekly → 28/10 mg once daily." }, { ind: "Severe renal impairment", text: "Max 14/10 mg once daily." }],
    child: [{ ind: "Children", text: "Not established." }] }
});

FDB_M("esterified-estrogens-methyltestosterone", {
  inn: "Esterified estrogens + methyltestosterone (EEMT; Estratest-type)", atc: "G03EK01", cls: "Oestrogen + androgen (Schedule III)", risk: "Moderate",
  linked: ["methyltestosterone", "conjugated-estrogens", "estradiol"],
  forms: ["Tablets H.S. (half strength): esterified estrogens 0.625 mg + methyltestosterone 1.25 mg [FDA].", "Full-strength tablets 1.25 mg + 2.5 mg [UNVERIFIED-KNOWLEDGE]."],
  moa: "Oestrogen replacement plus an oral androgen [FDA].",
  pk: ["Cyclic use, e.g. 3 weeks on, 1 week off [FDA]."],
  ind: { adult: ["Moderate to severe menopausal vasomotor symptoms not improved by oestrogen alone [FDA]. Marketed without an approved NDA (unapproved drug) [UNVERIFIED-KNOWLEDGE]."], paed: ["Not indicated."] },
  adult: [["Vasomotor symptoms", "1 tablet (full strength) or 1–2 tablets H.S. daily, cyclically (3 weeks on, 1 week off), short term at the lowest effective dose; try to taper or stop every 3–6 months [FDA]. Add a progestogen if the uterus is intact [FDA]."]],
  paed: { tiers: ["Not indicated."], transition: "—", calcNote: "Fixed dose; no calculator." },
  adj: { hepatic: "Liver disease: contraindicated (oestrogen, methyltestosterone cholestasis) [FDA]." },
  tox: { human: "Nausea, withdrawal bleeding [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "Supportive [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Undiagnosed abnormal genital bleeding [FDA].", "Known, suspected or past breast cancer; oestrogen-dependent neoplasia [FDA].", "Active or past DVT/PE; active or recent arterial thromboembolism (stroke, MI) [FDA].", "Liver dysfunction or disease; pregnancy [FDA]."],
  ae: { common: ["Breast tenderness, nausea, irregular bleeding [UNVERIFIED-KNOWLEDGE].", "Virilisation (voice deepening, clitoral enlargement — often irreversible), acne, hirsutism [FDA]."], serious: ["Endometrial cancer (boxed warning) [FDA]", "MI, stroke, VTE, breast cancer, dementia (oestrogen class warnings) [FDA]", "Cholestatic jaundice, peliosis hepatis, liver tumours (methyltestosterone) [FDA]"] },
  monitor: ["Review need every 3–6 months; LFTs; lipids; abnormal bleeding work-up [FDA]."],
  local: notBT(),
  calc: [],
  sources: [FDA("Esterified estrogens and methyltestosterone tablets / tablets H.S. — Rx", "2157d248-f6f5-4cb4-806d-d2e8eec6a8db", "2026-04-22"), NEML_SRC],
  boxed: "ESTROGENS INCREASE THE RISK OF ENDOMETRIAL CANCER Close clinical surveillance of all women taking estrogens is important. Adequate diagnostic measures, including endometrial sampling when indicated, should be undertaken to rule out malignancy in all cases of undiagnosed persistent or recurring abnormal vaginal bleeding. There is no evidence that the use of “natural” estrogens results in a different endometrial risk profile than synthetic estrogens at equivalent estrogen doses. CARDIOVASCULAR AND OTHER RISKS Estrogens with or without progestins should not be used for the prevention of cardiovascular disease. The Women’s Health Initiative (WHI) study reported increased risks of myocardial infarction, stroke, invasive breast cancer, pulmonary emboli, and deep vein thrombosis in postmenopausal women (50 to 79 years of age) during 5 years of treatment with oral conjugated estrogens (CE 0.625 mg) combined with medroxyprogesterone acetate (MPA 2.5 mg) relative to placebo. The Women’s Health Initiative Memory Study (WHIMS), a substudy of WHI, reported increased risk of developing probable dementia in postmenopausal women 65 years of age or older during 4 years of treatment with oral conjugated estrogens plus medroxyprogesterone acetate relative to placebo. It is unknown whether this finding applies to younger postmenopausal women or to women taking estrogen alone therapy. Other doses of oral conjugated estrogens with medroxyprogesterone acetate, and other combinations and dosage forms of estrogens and progestins were not studied in the WHI clinical trials and, in the absence of comparable data, these risks should be assumed to be similar. Because of these risks, estrogens with or without progestins should be prescribed at the lowest effective doses and for the shortest duration consistent with treatment goals and risks for the individual woman. [FDA]",
  dose: { tagline: "EEMT — 1 full-strength or 1–2 H.S. tablets daily, cyclically, short term, for menopausal flushes not helped by oestrogen alone.",
    adult: [{ ind: "Vasomotor symptoms", text: "1 tablet (or 1–2 H.S.) daily, 3 weeks on / 1 week off." }],
    child: [{ ind: "Children", text: "Not indicated." }] }
});

FDB_M("ethynodiol-ethinylestradiol", {
  inn: "Etynodiol diacetate + ethinylestradiol 1 mg/35 µg (Zovia 1/35-type)", atc: "G03AA01", cls: "Combined oral contraceptive", risk: "Moderate",
  linked: ["ethinylestradiol-levonorgestrel", "norethisterone-ethinylestradiol", "medroxyprogesterone"],
  forms: ["21 active tablets etynodiol diacetate 1 mg + ethinylestradiol 35 µg, plus 7 inert tablets [FDA]."],
  moa: "Suppresses ovulation (gonadotropin inhibition); thickens cervical mucus; alters endometrium [UNVERIFIED-KNOWLEDGE].",
  pk: ["Take at the same time every 24 h [FDA]."],
  ind: { adult: ["Prevention of pregnancy [FDA]."], paed: ["After menarche only [UNVERIFIED-KNOWLEDGE]."] },
  adult: [["Contraception", "1 tablet daily for 28 days (21 active + 7 inert), then start the next pack. Day-1 start (first day of period) or Sunday start; with Sunday start use a back-up method for the first 7 days [FDA]."]],
  paed: { tiers: ["Not for use before menarche [UNVERIFIED-KNOWLEDGE]."], transition: "Same as adults after menarche.", calcNote: "Fixed dose; no calculator." },
  adj: { hepatic: "Liver tumours or active liver disease: contraindicated [FDA].", other: "Smoking and age > 35: avoid (MI, stroke risk is mainly in smokers) [FDA]." },
  tox: { human: "Overdose: nausea, withdrawal bleeding [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "Supportive [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Current or past thrombophlebitis or thromboembolic disorders [FDA].", "Cerebrovascular or coronary artery disease, or past MI [FDA].", "Known or suspected breast cancer or oestrogen-dependent neoplasia [FDA].", "Undiagnosed abnormal genital bleeding; cholestatic jaundice of pregnancy; liver tumours; known or suspected pregnancy [FDA]."],
  ae: { common: ["Nausea, breakthrough bleeding/spotting, breast tenderness, headache, weight change [UNVERIFIED-KNOWLEDGE]."], serious: ["Venous and arterial thromboembolism, PE, MI, stroke [FDA]", "Hypertension; gallbladder disease; hepatic adenoma [FDA]"] },
  monitor: ["Blood pressure; migraine with aura or new focal symptoms [UNVERIFIED-KNOWLEDGE]."],
  local: notBT("The NEML lists ethinylestradiol 0.03 mg + levonorgestrel 0.15 mg tablets [BT-NEML]."),
  calc: [],
  sources: [FDA("Zovia 1/35 (ethynodiol diacetate and ethinyl estradiol tablets) — Rx", "d0d2a9e9-e9ce-4a42-b429-5c1f9a544795", "2025-11-10"), NEML_SRC],
  dose: { tagline: "Etynodiol/ethinylestradiol 1 mg/35 µg — 1 tablet daily, 21 active + 7 inert.",
    adult: [{ ind: "Contraception", text: "1 tablet daily (28-day pack); back-up for 7 days if Sunday start." }],
    child: [{ ind: "Before menarche", text: "Not used." }] }
});

/*NEXT*/
})();
