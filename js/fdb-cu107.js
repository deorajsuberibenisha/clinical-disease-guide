/* Clinical Disease Guide — Drug monograph database, batch CU-107 (13 Dec 2026): see FDB_M records below — current FDA labels (DailyMed set IDs).
   Sources: current FDA labels (DailyMed set IDs) — fixed-dose combination products; shown in the A–Z via fdbExtra.
   Same rules as js/fdb-a2.js. Uses FDB_M from js/fdb-a2.js (must load after it). */
(function () { // CU-107 scope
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

FDB_M("segesterone-ethinylestradiol-ring", {
  inn: "Segesterone acetate + ethinylestradiol (1-year vaginal system)", atc: "G02BB02", cls: "Combined hormonal contraceptive vaginal ring (reusable)", risk: "Standard",
  linked: ["ethinylestradiol", "etonogestrel-ethinylestradiol-ring"],
  forms: ["Vaginal system releasing segesterone acetate ~0.15 mg/day + EE ~0.013 mg/day; one ring lasts 13 cycles [FDA]."],
  moa: "Suppresses ovulation [FDA].",
  pk: ["21 days in, 7 days out, reused for 1 year [FDA]."],
  ind: { adult: ["Prevention of pregnancy (not adequately studied if BMI > 29) [FDA]."], paed: ["After menarche [UNVERIFIED-KNOWLEDGE]."] },
  adult: [["Contraception", "Insert 1 system; leave 21 days; remove for 7 days (wash, store in case); reinsert; one system for 13 cycles [FDA]."]],
  paed: { tiers: ["Post-menarche: as adults [UNVERIFIED-KNOWLEDGE]."], transition: "Same.", calcNote: "One ring per year; no calculator." },
  adj: { hepatic: "Contraindicated in liver disease or tumours [UNVERIFIED-KNOWLEDGE]." },
  tox: { human: "Not described [NEP].", animal: LD, manage: "Remove ring [UNVERIFIED-KNOWLEDGE]." },
  contra: ["High risk of arterial or venous thrombosis (smoker > 35, VTE, cerebrovascular or coronary disease) [FDA].", "Breast cancer; liver disease; undiagnosed bleeding; pregnancy [UNVERIFIED-KNOWLEDGE]."],
  ae: { common: ["Headache, nausea, vulvovaginal mycosis, abdominal pain, dysmenorrhoea, vaginal discharge [UNVERIFIED-KNOWLEDGE]."], serious: ["VTE/ATE [FDA]", "Toxic shock syndrome (rare) [UNVERIFIED-KNOWLEDGE]"] },
  monitor: ["BP [UNVERIFIED-KNOWLEDGE]."],
  local: notBT(),
  calc: [],
  sources: [FDA("ANNOVERA (segesterone acetate and ethinyl estradiol vaginal system) — Mayne", "eb18194f-2021-41fa-8bdf-31e0c0eb646b", "2026-09-17"), NEML_SRC],
  dose: { tagline: "Reusable 1-year contraceptive ring — 21 days in, 7 out, for 13 cycles.",
    boxedTitle: "Cigarette smoking and serious cardiovascular events", boxed: "Cigarette smoking increases the risk of serious cardiovascular events from combination hormonal contraceptive (CHC) use. This risk increases with age, particularly in females over 35 years of age, and with the number of cigarettes smoked. For this reason, CHC should not be used by females who are over 35 years of age and smoke.. [FDA]",
    adult: [{ ind: "Contraception", text: "1 system: 3 weeks in, 1 week out, × 13 cycles." }],
    child: [{ ind: "Post-menarche", text: "As adults." }] }
});

FDB_M("conjugated-estrogens-bazedoxifene", {
  inn: "Conjugated oestrogens + bazedoxifene", atc: "G03CC07", cls: "Oestrogen + selective oestrogen-receptor modulator (tissue-selective oestrogen complex)", risk: "Standard",
  linked: ["conjugated-estrogens", "raloxifene", "conjugated-estrogens-medroxyprogesterone"],
  forms: ["Tablets conjugated oestrogens 0.45 mg / bazedoxifene 20 mg [FDA]."],
  moa: "Bazedoxifene protects the endometrium in place of a progestin [UNVERIFIED-KNOWLEDGE].",
  pk: ["Once daily, swallowed whole [FDA]."],
  ind: { adult: ["Women with a uterus: moderate–severe menopausal vasomotor symptoms; prevention of postmenopausal osteoporosis [FDA]."], paed: ["Not indicated [UNVERIFIED-KNOWLEDGE]."] },
  adult: [["Menopause / osteoporosis prevention", "1 tablet once daily; shortest duration consistent with goals [FDA]."], ["Osteoporosis prevention", "Add calcium and/or vitamin D if intake inadequate [FDA]."], ["Do not combine", "No additional oestrogens [FDA]."]],
  paed: { tiers: ["Not indicated [UNVERIFIED-KNOWLEDGE]."], transition: "—", calcNote: "One tablet daily; no calculator." },
  adj: { hepatic: "Contraindicated in hepatic impairment or disease [UNVERIFIED-KNOWLEDGE]." },
  tox: { human: "Nausea, withdrawal bleeding [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "Supportive [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Undiagnosed abnormal uterine bleeding [FDA].", "Breast cancer (known, suspected, past); oestrogen-dependent neoplasia [FDA].", "Active or past DVT/PE; active arterial thromboembolism [FDA].", "Hepatic impairment; protein C/S or antithrombin deficiency; pregnancy; age ≥ 75 [UNVERIFIED-KNOWLEDGE]."],
  ae: { common: ["Muscle spasm, nausea, diarrhoea, dyspepsia, upper abdominal pain, oropharyngeal pain, dizziness, neck pain [UNVERIFIED-KNOWLEDGE]."], serious: ["Endometrial cancer, stroke, VTE, probable dementia (class warnings) [FDA]"] },
  monitor: ["Breast exams/mammography; unexplained bleeding [UNVERIFIED-KNOWLEDGE]."],
  local: notBT(),
  calc: [],
  sources: [FDA("DUAVEE (conjugated estrogens/bazedoxifene) tablets", "e16705d8-4472-4f83-96ac-69fa2be066cb", "2026-07-31"), NEML_SRC],
  dose: { tagline: "Conjugated oestrogens 0.45 mg + bazedoxifene 20 mg — 1 tablet daily for menopause symptoms/bone protection in women with a uterus.",
    boxedTitle: "Endometrial cancer, cardiovascular disorders and probable dementia", boxed: "Women taking DUAVEE should not take additional estrogens • There is an increased risk of endometrial cancer in a woman with a uterus who uses unopposed estrogens. DUAVEE has been shown to reduce the risk of endometrial hyperplasia, which may be a precursor to endometrial cancer. Adequate diagnostic measures, including directed or random endometrial sampling when indicated, should be undertaken to rule out malignancy in postmenopausal women with undiagnosed persistent or recurring abnormal genital bleeding • Estrogen therapy should not be used for the prevention of cardiovascular disease or dementia • The Women's Health Initiative (WHI) estrogen-alone substudy reported increased risks of stroke and deep vein thrombosis (DVT) in postmenopausal women (50 to 79 years of age) during 7.1 years of treatment with daily oral conjugated estrogens (0.625 mg)-alone, relative to placebo • The WHI Memory Study (WHIMS) estrogen-alone ancillary study of WHI reported an increased risk of probable dementia in postmenopausal women 65 years of age and older during 5.2 years of treatment with daily conjugated estrogens (0.625 mg)-alone, relative to placebo. It is unknown whether this finding applies to younger postmenopausal women Only daily oral 0.625 mg CE was studied in the estrogen-alone substudy of the WHI. Therefore, the relevance of the WHI findings regarding adverse cardiovascular events and dementia to lower CE doses, other routes of administration, or other estrogen-alone products is not known. Without such data, it is not possible to definitively exclude these risks or determine the extent of these risks for other products. Discuss with your patient the benefits and risks of estrogen-alone therapy, taking into account her individual risk profile. Estrogens should be prescribed at the lowest effective doses and for the shortest duration consistent with treatment goals and risks for the individual woman. [FDA]",
    adult: [{ ind: "Menopausal symptoms / osteoporosis prevention", text: "1 tablet daily." }],
    child: [{ ind: "—", text: "Not indicated." }] }
});

FDB_M("conjugated-estrogens-medroxyprogesterone", {
  inn: "Conjugated oestrogens + medroxyprogesterone acetate", atc: "G03FA12", cls: "Oestrogen + progestin menopausal hormone therapy", risk: "Standard",
  linked: ["conjugated-estrogens", "medroxyprogesterone", "conjugated-estrogens-bazedoxifene", "estradiol-norethisterone"],
  forms: ["Tablets (CE/MPA) 0.3/1.5, 0.45/1.5, 0.625/2.5, 0.625/5 mg (continuous); sequential pack 0.625 mg CE then CE + MPA 5 mg [FDA]."],
  moa: "Oestrogen replacement with progestin endometrial protection [FDA].",
  pk: ["Once daily [FDA]."],
  ind: { adult: ["Women with a uterus: moderate–severe vasomotor symptoms; moderate–severe vulvovaginal atrophy; prevention of postmenopausal osteoporosis [FDA]."], paed: ["Not indicated [UNVERIFIED-KNOWLEDGE]."] },
  adult: [["Continuous", "1 tablet (CE + MPA) once daily; lowest effective dose, shortest duration; re-evaluate periodically [FDA]."], ["Sequential (Premphase)", "CE 0.625 mg days 1–14, then CE + MPA days 15–28 [FDA]."]],
  paed: { tiers: ["Not indicated [UNVERIFIED-KNOWLEDGE]."], transition: "—", calcNote: "One tablet daily; no calculator." },
  adj: { hepatic: "Contraindicated in liver impairment or disease [UNVERIFIED-KNOWLEDGE]." },
  tox: { human: "Nausea, withdrawal bleeding [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "Supportive [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Undiagnosed abnormal genital bleeding [FDA].", "Breast cancer or history; oestrogen-dependent neoplasia [FDA].", "Active or past DVT/PE; active or past arterial thromboembolism (stroke, MI) [FDA].", "Liver disease; thrombophilia; pregnancy [UNVERIFIED-KNOWLEDGE]."],
  ae: { common: ["Headache, breast pain, irregular bleeding, abdominal pain, back pain, depression [UNVERIFIED-KNOWLEDGE]."], serious: ["Stroke, DVT/PE, MI, invasive breast cancer, probable dementia (WHI) [FDA]"] },
  monitor: ["Yearly review; mammography; BP [UNVERIFIED-KNOWLEDGE]."],
  local: notBT(),
  calc: [],
  sources: [FDA("PREMPRO / PREMPHASE (conjugated estrogens/medroxyprogesterone acetate) — Wyeth/Pfizer", "fd0c0836-5d23-2183-da81-9dc7f4287052", "2026-04-28"), NEML_SRC],
  dose: { tagline: "Continuous combined HRT (conjugated oestrogens + MPA) — 1 tablet daily; lowest dose, shortest duration.",
    boxedTitle: "Cardiovascular disorders, breast cancer, endometrial cancer and probable dementia", boxed: "Estrogen Plus Progestin Therapy Cardiovascular Disorders and Probable Dementia Estrogen plus progestin therapy should not be used for the prevention of cardiovascular disease or dementia. The Women's Health Initiative (WHI) estrogen plus progestin substudy reported an increased risk of deep vein thrombosis (DVT), pulmonary embolism (PE), stroke and myocardial infarction (MI) in postmenopausal women (50 to 79 years of age) during 5.6 years of treatment with daily oral conjugated estrogen (CE) (0.625 mg) combined with medroxyprogesterone acetate (MPA) (2.5 mg), relative to placebo. The WHI Memory Study (WHIMS) estrogen plus progestin ancillary study of the WHI reported an increased risk of developing probable dementia in postmenopausal women 65 years of age or older during 4 years of treatment with daily CE (0.625 mg) combined with MPA (2.5 mg), relative to placebo. It is unknown whether this finding applies to younger postmenopausal women. Breast Cancer The WHI estrogen plus progestin substudy also demonstrated an increased risk of invasive breast cancer. In the absence of comparable data, these risks should be assumed to be similar for other doses of CE and MPA and other combinations and dosage forms of estrogens and progestins. Estrogens with or without progestins should be prescribed at the lowest effective doses and for the shortest duration consistent with treatment goals and risks for the individual woman. Estrogen-Alone Therapy Endometrial Cancer There is an increased risk of endometrial cancer in a woman with a uterus who uses unopposed estrogens. Adding a progestin to estrogen therapy has been shown to reduce the risk of endometrial hyperplasia, which may be a precursor to endometrial cancer. Adequate diagnostic measures, including directed or random endometrial sampling when indicated, should be undertaken to rule out malignancy in postmenopausal women with undiagnosed persistent or recurring abnormal genital bleeding. Cardiovascular Disorders and Probable Dementia Estrogen-alone therapy should not be used for the prevention of cardiovascular disease or dementia. The WHI estrogen-alone substudy reported increased risks of stroke and DVT in postmenopausal women (50 to 79 years of age) during 7.1 years of treatment with daily oral CE (0.625 mg)-alone, relative to placebo. The WHIMS estrogen-alone ancillary study of WHI reported an increased risk of developing probable dementia in postmenopausal women 65 years of age or older during 5.2 years of treatment with daily CE (0.625 mg)-alone, relative to placebo. It is unknown whether this finding applies to younger postmenopausal women. In the absence of comparable data, these risks should be assumed to be similar for other doses of CE and other dosage forms of estrogens. Estrogens with or without progestins should be prescribed at the lowest effective doses and for the shortest duration consistent with treatment goals and risks for the individual woman. [FDA]",
    adult: [{ ind: "Menopause (with uterus)", text: "1 tablet daily (0.3/1.5 to 0.625/5 mg)." }],
    child: [{ ind: "—", text: "Not indicated." }] }
});

FDB_M("elagolix-estradiol-norethisterone", {
  inn: "Elagolix + estradiol + norethisterone acetate", atc: "H01CC53", cls: "Oral GnRH antagonist with add-back hormone therapy", risk: "Standard",
  linked: ["elagolix", "estradiol", "norethisterone", "relugolix-estradiol-norethisterone"],
  forms: ["Capsules: AM elagolix 300 mg / estradiol 1 mg / norethisterone acetate 0.5 mg; PM elagolix 300 mg [FDA]."],
  moa: "GnRH-receptor blockade lowers ovarian hormones; add-back limits bone loss and vasomotor effects [FDA].",
  pk: ["Twice daily (morning and evening capsules) [FDA]."],
  ind: { adult: ["Heavy menstrual bleeding with uterine fibroids in premenopausal women; use ≤ 24 months [FDA]."], paed: ["Not indicated [UNVERIFIED-KNOWLEDGE]."] },
  adult: [["Fibroid bleeding", "1 AM capsule (elagolix 300 mg + E2 1 mg + NETA 0.5 mg) and 1 PM capsule (elagolix 300 mg) daily, up to 24 months [FDA]."], ["Start", "Exclude pregnancy or start within 7 days of menses onset [FDA]."]],
  paed: { tiers: ["Not indicated [UNVERIFIED-KNOWLEDGE]."], transition: "—", calcNote: "Fixed capsules; no calculator." },
  adj: { hepatic: "Contraindicated in hepatic impairment or disease [UNVERIFIED-KNOWLEDGE].", other: "Bone loss — limit to 24 months; DXA [UNVERIFIED-KNOWLEDGE]." },
  tox: { human: "Not described [NEP].", animal: LD, manage: "Supportive [NEP]." },
  contra: ["High risk of arterial or venous thromboembolism (incl. smokers > 35) [FDA].", "Osteoporosis; breast or hormone-sensitive cancer; liver disease; undiagnosed bleeding; pregnancy; strong OATP1B1 inhibitors [UNVERIFIED-KNOWLEDGE]."],
  ae: { common: ["Hot flush, headache, fatigue, metrorrhagia [UNVERIFIED-KNOWLEDGE]."], serious: ["Thromboembolism and vascular events [FDA]", "Bone loss; depression/suicidality; hepatic transaminase rises [UNVERIFIED-KNOWLEDGE]"] },
  monitor: ["Bone density, mood, liver tests, BP [UNVERIFIED-KNOWLEDGE]."],
  local: notBT(),
  calc: [],
  sources: [FDA("ORIAHNN (elagolix, estradiol, norethindrone acetate; elagolix) capsules — AbbVie", "99f6eee7-7e52-6999-7eb8-488d06dd1710", "2025-12-19"), NEML_SRC],
  dose: { tagline: "GnRH antagonist with add-back for fibroid bleeding — AM combination capsule + PM elagolix capsule daily, ≤ 24 months.",
    boxedTitle: "Thromboembolic disorders and vascular events", boxed: "Estrogen and progestin combinations, including ORIAHNN, increase the risk of thrombotic or thromboembolic disorders including pulmonary embolism, deep vein thrombosis, stroke and myocardial infarction, especially in women at increased risk for these events. ORIAHNN is contraindicated in women with current or a history of thrombotic or thromboembolic disorders and in women at increased risk for these events, including women over 35 years of age who smoke and women with uncontrolled hypertension. [FDA]",
    adult: [{ ind: "Heavy menstrual bleeding with fibroids", text: "AM + PM capsule daily, max 24 months." }],
    child: [{ ind: "—", text: "Not indicated." }] }
});

FDB_M("relugolix-estradiol-norethisterone", {
  inn: "Relugolix + estradiol + norethisterone acetate", atc: "H01CC54", cls: "Oral GnRH antagonist with add-back hormone therapy", risk: "Standard",
  linked: ["relugolix", "estradiol", "norethisterone", "elagolix-estradiol-norethisterone"],
  forms: ["Tablets relugolix 40 mg / estradiol 1 mg / norethisterone acetate 0.5 mg [FDA]."],
  moa: "GnRH-receptor blockade with oestrogen/progestin add-back [FDA].",
  pk: ["Once daily [FDA]."],
  ind: { adult: ["Premenopausal women: heavy menstrual bleeding with fibroids; moderate–severe endometriosis pain; use ≤ 24 months [FDA]."], paed: ["Not indicated [UNVERIFIED-KNOWLEDGE]."] },
  adult: [["Fibroids / endometriosis", "1 tablet once daily, starting within 7 days of menses onset; total ≤ 24 months [FDA]."], ["P-gp inhibitors", "Avoid oral P-gp inhibitors; if needed take relugolix first and separate by ≥ 6 h [UNVERIFIED-KNOWLEDGE]."]],
  paed: { tiers: ["Not indicated [UNVERIFIED-KNOWLEDGE]."], transition: "—", calcNote: "One tablet daily; no calculator." },
  adj: { hepatic: "Contraindicated in hepatic impairment or disease [UNVERIFIED-KNOWLEDGE].", other: "Bone loss — DXA, limit to 24 months [UNVERIFIED-KNOWLEDGE]." },
  tox: { human: "Not described [NEP].", animal: LD, manage: "Supportive [NEP]." },
  contra: ["High risk of arterial or venous thromboembolism (incl. smokers > 35) [FDA].", "Osteoporosis; breast or hormone-sensitive cancer; liver disease; undiagnosed bleeding; pregnancy [UNVERIFIED-KNOWLEDGE]."],
  ae: { common: ["Hot flush, abnormal uterine bleeding, alopecia, reduced libido [UNVERIFIED-KNOWLEDGE]."], serious: ["Thromboembolism and vascular events [FDA]", "Bone loss; depression/suicidality [UNVERIFIED-KNOWLEDGE]"] },
  monitor: ["Bone density, mood, BP [UNVERIFIED-KNOWLEDGE]."],
  local: notBT(),
  calc: [],
  sources: [FDA("MYFEMBREE (relugolix, estradiol, norethindrone acetate) tablets — Sumitomo", "fc3feb73-cc84-43a8-aa32-b262460495e8", "2026-10-27"), NEML_SRC],
  dose: { tagline: "Relugolix 40 mg with E2/NETA add-back — 1 tablet daily for fibroid bleeding or endometriosis pain, ≤ 24 months.",
    boxedTitle: "Thromboembolic disorders and vascular events", boxed: "Estrogen and progestin combinations, including MYFEMBREE, increase the risk of thrombotic or thromboembolic disorders, including pulmonary embolism (PE), deep vein thrombosis (DVT), stroke and myocardial infarction (MI), especially in women at increased risk for these events MYFEMBREE is contraindicated in women with current or a history of thrombotic or thromboembolic disorders and in women at increased risk for these events, including women over 35 years of age who smoke or women with uncontrolled hypertension. [FDA]",
    adult: [{ ind: "Fibroid bleeding / endometriosis pain", text: "1 tablet daily, max 24 months." }],
    child: [{ ind: "—", text: "Not indicated." }] }
});

/*NEXT*/
})();
