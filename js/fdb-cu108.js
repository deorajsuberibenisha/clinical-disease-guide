/* Clinical Disease Guide — Drug monograph database, batch CU-108 (13 Dec 2026): see FDB_M records below — current FDA labels (DailyMed set IDs).
   Sources: current FDA labels (DailyMed set IDs) — fixed-dose combination products; shown in the A–Z via fdbExtra.
   Same rules as js/fdb-a2.js. Uses FDB_M from js/fdb-a2.js (must load after it). */
(function () { // CU-108 scope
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

FDB_M("estradiol-norethisterone", {
  inn: "Estradiol + norethisterone acetate (oral)", atc: "G03FA01", cls: "Oestrogen + progestin menopausal hormone therapy (continuous combined)", risk: "Standard",
  linked: ["estradiol", "norethisterone", "conjugated-estrogens-medroxyprogesterone", "estradiol-levonorgestrel-patch"],
  forms: ["Tablets estradiol/norethisterone acetate 1/0.5 mg and 0.5/0.1 mg [FDA]."],
  moa: "Oestrogen replacement with continuous progestin endometrial protection [FDA].",
  pk: ["Once daily [FDA]."],
  ind: { adult: ["Women with a uterus: moderate–severe vasomotor symptoms; vulvovaginal atrophy; prevention of postmenopausal osteoporosis (1/0.5 mg) [FDA]."], paed: ["Not indicated [FDA]."] },
  adult: [["Menopausal symptoms / bone", "1 tablet (1/0.5 mg or 0.5/0.1 mg) once daily; lowest effective dose; re-evaluate periodically [FDA]."]],
  paed: { tiers: ["Not indicated [FDA]."], transition: "—", calcNote: "One tablet daily; no calculator." },
  adj: { hepatic: "Contraindicated in liver impairment or disease [UNVERIFIED-KNOWLEDGE]." },
  tox: { human: "Nausea, withdrawal bleeding [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "Supportive [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Undiagnosed abnormal genital bleeding; breast cancer or history; oestrogen-dependent neoplasia [FDA].", "Active or past DVT/PE or arterial thromboembolism [FDA].", "Anaphylaxis/angioedema to the product; liver disease; thrombophilia; pregnancy [UNVERIFIED-KNOWLEDGE]."],
  ae: { common: ["Breast pain, irregular bleeding, headache, back pain, weight gain [UNVERIFIED-KNOWLEDGE]."], serious: ["Stroke, VTE, MI, breast cancer, probable dementia (WHI) [FDA]"] },
  monitor: ["Yearly review; mammography; BP [UNVERIFIED-KNOWLEDGE]."],
  local: notBT(),
  calc: [],
  sources: [FDA("ACTIVELLA (estradiol/norethindrone acetate) tablets — Amneal", "d4b0c1dd-aae9-4ca2-958c-71dbe5d0fab0", "2023-11-30"), NEML_SRC],
  dose: { tagline: "Continuous combined HRT (estradiol + NETA) — 1 tablet daily (1/0.5 or 0.5/0.1 mg).",
    boxedTitle: "Cardiovascular disorders, probable dementia, breast cancer and endometrial cancer", boxed: "Estrogen Plus Progestin Therapy Cardiovascular Disorders and Probable Dementia The Women’s Health Initiative (WHI) estrogen plus progestin substudy reported increased risks of deep vein thrombosis (DVT), pulmonary embolism (PE), stroke and myocardial infarction (MI) in postmenopausal women (50 to 79 years of age) during 5.6 years of treatment with daily oral conjugated estrogen (CE) [0.625 mg] combined with medroxyprogesterone acetate (MPA) [2.5 mg], relative to placebo. The WHI Memory Study (WHIMS) estrogen plus progestin ancillary study of the WHI reported an increased risk of developing probable dementia in postmenopausal women 65 years of age and older during 4 years of treatment with daily CE (0.625 mg) combined with MPA (2.5 mg), relative to placebo. It is unknown whether this finding applies to younger postmenopausal women. Do not use estrogen plus progestogen therapy for the prevention of cardiovascular disease or dementia. Breast Cancer The WHI estrogen plus progestin substudy also demonstrated an increased risk of invasive breast cancer. Only daily oral 0.625 mg CE and 2.5 mg MPA were studied in the estrogen plus progestin substudy of the WHI. Therefore, the relevance of the WHI findings regarding adverse cardiovascular events, dementia and breast cancer to lower CE plus other MPA doses, other routes of administration, or other estrogen plus progestogen products is not known. Without such data, it is not possible to definitively exclude these risks or determine the extent of these risks for other products. Discuss with your patient the benefits and risks of estrogen plus progestogen therapy, taking into account her individual risk profile. Prescribe estrogens with or without progestogens at the lowest effective doses and for the shortest duration consistent with treatment goals and risks for the individual woman. Estrogen-Alone Therapy Endometrial Cancer There is an increased risk of endometrial cancer in a woman with a uterus who uses unopposed estrogens. Adding a progestogen to estrogen therapy has been shown to reduce the risk of endometrial hyperplasia, which may be a precursor to endometrial cancer. Adequate diagnostic measures, including directed or random endometrial sampling when indicated, should be undertaken to rule out malignancy in postmenopausal women with undiagnosed persistent or recurring abnormal genital bleeding. Cardiovascular Disorders and Probable Dementia The WHI estrogen-alone substudy reported increased risks of stroke and DVT in postmenopausal women (50 to 79 years of age) during 7.1 years of treatment with daily oral CE (0.625 mg)-alone, relative to placebo. The WHIMS estrogen-alone ancillary study of the WHI reported an increased risk of developing probable dementia in postmenopausal women 65 years of age and older during 5.2 years of treatment with daily CE (0.625 mg)-alone, relative to placebo. It is unknown whether this finding applies to younger postmenopausal women. Do not use estrogen-alone therapy for the prevention of cardiovascular disease or dementia. Only daily oral 0.625 mg CE was studied in the estrogen-alone substudy of the WHI. Therefore, the relevance of the WHI findings regarding adverse cardiovascular events and dementia to lower CE doses, other routes of administration, or other estrogen-alone products is not known. Without such data, it is not possible to definitively exclude these risks or determine the extent of these risks for other products. Discuss with your patient the benefits and risks of estrogen-alone therapy, taking into account her individual risk profile. Prescribe estrogens with or without progestogens at the lowest effective doses and for the shortest duration consistent with treatment goals and risks for the individual woman. [FDA]",
    adult: [{ ind: "Menopause (with uterus)", text: "1 tablet daily." }],
    child: [{ ind: "—", text: "Not indicated." }] }
});

FDB_M("estradiol-levonorgestrel-patch", {
  inn: "Estradiol + levonorgestrel (transdermal patch)", atc: "G03FA", cls: "Oestrogen + progestin menopausal hormone therapy (weekly patch)", risk: "Standard",
  linked: ["estradiol", "levonorgestrel", "estradiol-norethisterone"],
  forms: ["Transdermal system 0.045 mg/day estradiol + 0.015 mg/day levonorgestrel (22 cm²) [FDA]."],
  moa: "Oestrogen replacement with progestin endometrial protection [FDA].",
  pk: ["Weekly patch [FDA]."],
  ind: { adult: ["Women with a uterus: moderate–severe vasomotor symptoms; prevention of postmenopausal osteoporosis [FDA]."], paed: ["Not indicated [FDA]."] },
  adult: [["Menopause", "Apply 1 patch (0.045/0.015 mg/day) once weekly to the lower abdomen; rotate sites [FDA]."]],
  paed: { tiers: ["Not indicated [FDA]."], transition: "—", calcNote: "Weekly patch; no calculator." },
  adj: { hepatic: "Contraindicated in liver impairment or disease [UNVERIFIED-KNOWLEDGE]." },
  tox: { human: "Not described [NEP].", animal: LD, manage: "Remove patch [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Undiagnosed abnormal genital bleeding; breast cancer or history; oestrogen-dependent neoplasia [FDA].", "Active or past DVT/PE or arterial thromboembolism [FDA].", "Liver disease; thrombophilia; pregnancy [UNVERIFIED-KNOWLEDGE]."],
  ae: { common: ["Application-site reaction, breast pain, irregular bleeding, headache [UNVERIFIED-KNOWLEDGE]."], serious: ["Stroke, VTE, MI, breast cancer, probable dementia (WHI) [FDA]"] },
  monitor: ["Yearly review; mammography [UNVERIFIED-KNOWLEDGE]."],
  local: notBT(),
  calc: [],
  sources: [FDA("CLIMARA PRO (estradiol/levonorgestrel transdermal system) — Bayer", "184d3092-7fc6-4375-816b-1ab06bb99cfd", "2026-03-26"), NEML_SRC],
  dose: { tagline: "Weekly HRT patch (estradiol + levonorgestrel) — 1 patch weekly to the lower abdomen.",
    boxedTitle: "Cardiovascular disorders, probable dementia, breast cancer and endometrial cancer", boxed: "Estrogen Plus Progestin Therapy Cardiovascular Disorders and Probable Dementia The Women's Health Initiative (WHI) estrogen plus progestin substudy reported an increased risk of deep vein thrombosis (DVT), pulmonary embolism (PE), stroke and myocardial infarction (MI) in postmenopausal women (50 to 79 years of age) during 5.6 years of treatment with daily oral conjugated estrogens (CE) [0.625 mg] combined with medroxyprogesterone acetate (MPA) [2.5 mg], relative to placebo. The WHI Memory Study (WHIMS) estrogen plus progestin ancillary study of WHI reported an increased risk of developing probable dementia in postmenopausal women 65 years of age and older during 4 years of treatment with daily CE (0.625 mg) combined with MPA (2.5 mg), relative to placebo. It is unknown whether this finding applies to younger postmenopausal women. Do not use estrogen plus progestogen therapy for the prevention of cardiovascular disease or dementia. Breast Cancer The WHI estrogen plus progestin substudy demonstrated an increased risk of invasive breast cancer. Only daily oral 0.625 mg CE and MPA were studied in the estrogen plus progestin substudy of the WHI. Therefore, the relevance of the WHI findings regarding adverse cardiovascular events, dementia and breast cancer to lower CE plus other MPA doses, other routes of administration, or other estrogen plus progestogen products is not known. Without such data, it is not possible to definitively exclude these risks or determine the extent of these risks for other products. Discuss with your patient the benefits and risks of estrogen plus progestogen therapy, taking into account her individual risk profile. Prescribe estrogens with or without progestogens at the lowest effective doses and for the shortest duration consistent with treatment goals and risks for the individual woman. Estrogen-Alone Therapy Endometrial Cancer There is an increased risk of endometrial cancer in a woman with a uterus who uses unopposed estrogens. Adding a progestogen to estrogen therapy has been shown to reduce the risk of endometrial hyperplasia, which may be a precursor to endometrial cancer. Perform adequate diagnostic measures, including directed or random endometrial sampling when indicated rule out malignancy in postmenopausal women with undiagnosed persistent or recurring abnormal genital bleeding. Cardiovascular Disorders and Probable Dementia The WHI estrogen-alone substudy reported increased risks of stroke and DVT in postmenopausal women (50 to 79 years of age) during 7.1 years of treatment with daily oral CE (0.625 mg)-alone, relative to placebo. The WHIMS estrogen-alone ancillary study of WHI reported an increased risk of developing probable dementia in postmenopausal women 65 years of age and older during 5.2 years of treatment with daily CE (0.625 mg)-alone, relative to placebo. It is unknown whether this finding applies to younger postmenopausal women. Do not use estrogen-alone therapy for the prevention of cardiovascular disease or dementia. Only daily oral 0.625 mg CE was studied in the estrogen-alone substudy of the WHI. Therefore, the relevance of the WHI findings regarding adverse cardiovascular events and dementia to lower CE doses, other routes of administration, or other estrogen-alone products is not known. Without such data, it is not possible to definitively exclude these risks or determine the extent of these risks for other products. Discuss with your patient the benefits and risks of estrogen-alone therapy, taking into account her individual risk profile. Prescribe estrogens with or without progestogens at the lowest effective doses and for the shortest duration consistent with treatment goals and risks for the individual woman. [FDA]",
    adult: [{ ind: "Menopause (with uterus)", text: "1 patch weekly." }],
    child: [{ ind: "—", text: "Not indicated." }] }
});

FDB_M("doxylamine-pyridoxine", {
  inn: "Doxylamine succinate + pyridoxine (delayed-release)", atc: "R06AA59", cls: "Antihistamine + vitamin B6 (antiemetic for pregnancy)", risk: "Standard",
  linked: ["pyridoxine", "ondansetron", "metoclopramide"],
  forms: ["Delayed-release tablets 10 mg doxylamine / 10 mg pyridoxine (ER 20/20 mg also marketed) [FDA]."],
  moa: "H1 antagonism and vitamin B6 [FDA].",
  pk: ["Delayed release — take on an empty stomach, swallow whole [UNVERIFIED-KNOWLEDGE]."],
  ind: { adult: ["Nausea and vomiting of pregnancy not responding to conservative measures (not studied in hyperemesis gravidarum) [FDA]."], paed: ["Not established < 18 years [FDA]."] },
  adult: [["Day 1–2", "2 tablets at bedtime [FDA]."], ["Day 3 (if symptoms persist into afternoon)", "1 tablet morning + 2 at bedtime [FDA]."], ["Day 4 (if still not controlled)", "1 morning, 1 mid-afternoon, 2 at bedtime; max 4 tablets/day [FDA]."]],
  paed: { tiers: ["Not established; fatal doxylamine overdoses reported in children [FDA]."], transition: "—", calcNote: "Titrated tablets; no calculator." },
  adj: { other: "Avoid driving until effects known (somnolence) [UNVERIFIED-KNOWLEDGE]." },
  tox: { human: "Somnolence, anticholinergic effects, seizures, rhabdomyolysis; deaths in children [FDA].", animal: LD, manage: "Supportive [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Hypersensitivity to doxylamine, other ethanolamine antihistamines or pyridoxine [FDA].", "MAO inhibitors [FDA]."],
  ae: { common: ["Somnolence [UNVERIFIED-KNOWLEDGE]."], serious: ["CNS depression with alcohol/sedatives [UNVERIFIED-KNOWLEDGE]", "Anticholinergic effects (asthma, glaucoma, urinary obstruction caution) [UNVERIFIED-KNOWLEDGE]"] },
  monitor: ["Symptom control, drowsiness [UNVERIFIED-KNOWLEDGE]."],
  local: notBT(),
  calc: [],
  sources: [FDA("DICLEGIS (doxylamine succinate and pyridoxine HCl) DR tablets — Duchesnay", "8bde08f6-e8bd-4e90-baa7-82e01876a86a", "2025-12-03"), NEML_SRC],
  dose: { tagline: "Pregnancy nausea/vomiting — doxylamine/pyridoxine 10/10 mg: 2 at bedtime, titrate to max 4 tablets/day.",
    adult: [{ ind: "Nausea and vomiting of pregnancy", text: "2 at night → up to 4 tablets/day." }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("ampicillin-sulbactam", {
  inn: "Ampicillin + sulbactam", atc: "J01CR01", cls: "Aminopenicillin + β-lactamase inhibitor (parenteral)", risk: "Standard",
  linked: ["ampicillin", "sulbactam", "amoxicillin-clavulanate", "sulbactam-durlobactam"],
  forms: ["Powder for injection 1.5 g (ampicillin 1 g + sulbactam 0.5 g), 3 g (2 g + 1 g), 15 g pharmacy bulk [FDA]."],
  moa: "Ampicillin cell-wall inhibition protected from β-lactamases by sulbactam [FDA].",
  pk: ["Half-life ~1 h, rising with renal impairment [FDA]."],
  ind: { adult: ["Skin and skin-structure, intra-abdominal and gynaecological infections due to susceptible β-lactamase-producing organisms [FDA]."], paed: ["Skin and skin-structure infections from 1 year (IV) [FDA]."] },
  adult: [["Adults (and children ≥ 40 kg)", "1.5–3 g (combined) IV/IM every 6 h; sulbactam max 4 g/day [FDA]."], ["Renal (CrCl mL/min/1.73 m²)", "≥ 30: every 6–8 h; 15–29: every 12 h; 5–14: every 24 h [FDA]."]],
  paed: { tiers: ["≥ 1 year, < 40 kg: 300 mg/kg/day (combined; = ampicillin 200 + sulbactam 100 mg/kg/day) IV in 4 divided doses every 6 h [FDA].", "IM not established in children; IV course usually ≤ 14 days [FDA]."], transition: "Adult dosing from 40 kg.", calcNote: "Doses are combined ampicillin + sulbactam." },
  adj: { renal: "Extend interval per label table [FDA]." },
  tox: { human: "Seizures at very high doses in renal failure [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "Supportive; haemodialysis removes both [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Serious hypersensitivity (anaphylaxis, SJS) to ampicillin, sulbactam or other β-lactams [FDA].", "Previous cholestatic jaundice/hepatic dysfunction with Unasyn [FDA]."],
  ae: { common: ["Injection-site pain, thrombophlebitis, diarrhoea, rash [UNVERIFIED-KNOWLEDGE]."], serious: ["Anaphylaxis; severe cutaneous reactions [FDA]", "Hepatic dysfunction; C. difficile diarrhoea [FDA]"] },
  monitor: ["Renal function; liver tests in prolonged courses [UNVERIFIED-KNOWLEDGE]."],
  local: notBT(),
  calc: [
    { drug: "ampicillin-sulbactam", indication_id: "adult", label: "Adult / ≥ 40 kg — 1.5–3 g (combined) IV every 6 h", route: "IV", population: pop(12, null, 40, null),
      basis: "fixed", dose: { value: 1500, value_max: 3000, unit: "mg", per: "dose" }, interval_h: 6, divided_doses: 4, caps: { max_single: 3000, max_daily: 12000, unit: "mg" }, weight_basis: "actual",
      formulations: [{ form: "vial", strength: 1500, unit: "mg/vial" }, { form: "vial", strength: 3000, unit: "mg/vial" }], rounding: "Whole vials",
      renal: [{ crcl_min: 15, crcl_max: 29.999, action: "extend_interval", factor: 12 }, { crcl_min: 5, crcl_max: 14.999, action: "extend_interval", factor: 24 }],
      renal_note: "CrCl ≥ 30: every 6–8 h; 15–29: every 12 h; 5–14: every 24 h [FDA].", flags: ["Dose = ampicillin + sulbactam combined", "Sulbactam ≤ 4 g/day"], sources: ["FDA"] },
    { drug: "ampicillin-sulbactam", indication_id: "child", label: "Child ≥ 1 year, < 40 kg — 300 mg/kg/day (combined) IV ÷ every 6 h", route: "IV", population: pop(12, null, null, 39.999),
      basis: "mg_per_kg", dose: { value: 300, unit: "mg", per: "day" }, interval_h: 6, divided_doses: 4, caps: { max_single: 3000, max_daily: 12000, unit: "mg" }, weight_basis: "actual",
      formulations: [{ form: "vial", strength: 1500, unit: "mg/vial" }], rounding: "Nearest 50 mg",
      renal: [{ crcl_min: 15, crcl_max: 29.999, action: "extend_interval", factor: 12 }, { crcl_min: 5, crcl_max: 14.999, action: "extend_interval", factor: 24 }],
      flags: ["Dose = ampicillin + sulbactam (2:1)", "IV only; usually ≤ 14 days"], sources: ["FDA"] }
  ],
  sources: [["Harriet Lane", "The Harriet Lane Handbook, 23rd ed. (Johns Hopkins Hospital; Elsevier 2023) — Chapter 30 Formulary and Chapter 31 Drugs in Kidney Failure; children's doses checked Dec 2026", ""], FDA("UNASYN (ampicillin sodium and sulbactam sodium) for injection — Pfizer", "155c7ec0-5862-404f-b1d0-f278f8a8bbda", "2026-07-10"), NEML_SRC],
  dose: { tagline: "Ampicillin/sulbactam — adults 1.5–3 g IV every 6 h; children ≥ 1 y 300 mg/kg/day ÷ 6-hourly; extend interval in renal impairment.",
    adult: [{ ind: "Skin, intra-abdominal, gynaecological infections", text: "1.5–3 g every 6 h.", calc: ["adult"] }],
    child: [{ ind: "Skin infections ≥ 1 year (< 40 kg)", text: "300 mg/kg/day ÷ every 6 h.", calc: ["child"] }] }
});

FDB_M("efavirenz-lamivudine-tenofovir-disoproxil", {
  inn: "Efavirenz + lamivudine + tenofovir disoproxil fumarate", atc: "J05AR11", cls: "NNRTI + 2 NRTIs (complete HIV regimen)", risk: "Standard",
  linked: ["efavirenz", "lamivudine", "tenofovir-disoproxil", "lamivudine-tenofovir-disoproxil", "dolutegravir-lamivudine"],
  forms: ["Tablets 600 mg efavirenz / 300 mg lamivudine / 300 mg TDF; 400/300/300 mg (Symfi Lo) also marketed [FDA]."],
  moa: "Non-nucleoside RT inhibition plus two nucleos(t)ide RT inhibitors [FDA].",
  pk: ["Once daily on an empty stomach, preferably at bedtime [FDA]."],
  ind: { adult: ["Complete regimen for HIV-1 in adults and children ≥ 40 kg [FDA]."], paed: ["≥ 40 kg [FDA]."] },
  adult: [["HIV-1", "1 tablet once daily on an empty stomach, preferably at bedtime (eases CNS effects) [FDA]."]],
  paed: { tiers: ["≥ 40 kg and able to swallow tablets: adult dose [FDA]."], transition: "Same from 40 kg.", calcNote: "Fixed tablet; no calculator." },
  adj: { renal: "Not recommended if CrCl < 50 or on haemodialysis [FDA].", hepatic: "Not recommended in moderate–severe impairment [UNVERIFIED-KNOWLEDGE].", preg: "Efavirenz acceptable in pregnancy per WHO; avoid conception without counselling [UNVERIFIED-KNOWLEDGE]." },
  tox: { human: "CNS effects [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "Supportive [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Previous severe hypersensitivity (SJS, EM, toxic skin eruptions) to a component [FDA].", "Elbasvir/grazoprevir [FDA]."],
  ae: { common: ["Rash, dizziness, nausea, headache, fatigue, insomnia, abnormal dreams [UNVERIFIED-KNOWLEDGE]."], serious: ["Post-treatment hepatitis B flares [FDA]", "Psychiatric symptoms; QTc prolongation; hepatotoxicity [FDA]", "Renal impairment; bone loss; lactic acidosis [FDA]"] },
  monitor: ["HIV RNA, CD4, creatinine/phosphate, liver tests, HBV status [UNVERIFIED-KNOWLEDGE]."],
  local: notBT(),
  calc: [],
  sources: [FDA("SYMFI (efavirenz, lamivudine and tenofovir disoproxil fumarate) tablets — Viatris", "81a55dd9-78a8-49c3-88ab-8f5bffafa359", "2019-10-15"), NEML_SRC],
  dose: { tagline: "Single-tablet HIV regimen (EFV 600 + 3TC 300 + TDF 300) — 1 tablet at bedtime on an empty stomach; ≥ 40 kg.",
    boxedTitle: "Post-treatment acute exacerbations of hepatitis B", boxed: "Severe acute exacerbations of hepatitis B have been reported in patients who are co-infected with hepatitis B virus (HBV) and human immunodeficiency virus (HIV-1) and have discontinued lamivudine or tenofovir disoproxil fumarate, two components of SYMFI. Monitor hepatic function closely in these patients and, if appropriate, initiate anti-hepatitis B treatment. [FDA]",
    adult: [{ ind: "HIV-1", text: "1 tablet once daily at bedtime." }],
    child: [{ ind: "≥ 40 kg", text: "As adults." }] }
});

/*NEXT*/
})();
