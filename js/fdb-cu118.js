/* Clinical Disease Guide — Drug monograph database, batch CU-118 (13 Dec 2026): see FDB_M records below — current FDA labels (DailyMed set IDs).
   Sources: current FDA labels (DailyMed set IDs) — fixed-dose combination products; shown in the A–Z via fdbExtra.
   Same rules as js/fdb-a2.js. Uses FDB_M from js/fdb-a2.js (must load after it). */
(function () { // CU-118 scope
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

FDB_M("dienogest-estradiol-valerate", {
  inn: "Dienogest + estradiol valerate (four-phasic)", atc: "G03AB08", cls: "Combined oral contraceptive (natural oestradiol)", risk: "Standard",
  linked: ["estradiol", "drospirenone-estetrol"],
  forms: ["28-tablet pack: estradiol valerate 3 mg (2), E2V 2 mg + dienogest 2 mg (5), E2V 2 mg + dienogest 3 mg (17), E2V 1 mg (2), inert (2) [UNVERIFIED-KNOWLEDGE]."],
  moa: "Suppresses ovulation [FDA].",
  pk: ["One tablet daily in strict order [FDA]."],
  ind: { adult: ["Prevention of pregnancy (BMI > 30 not evaluated) [FDA].", "Heavy menstrual bleeding without organic pathology in women choosing an oral contraceptive [FDA]."], paed: ["Post-pubertal adolescents as adults [FDA]."] },
  adult: [["Contraception / heavy bleeding", "1 tablet daily in pack order at the same time; do not delay > 12 h [FDA]."]],
  paed: { tiers: ["Post-pubertal: as adults [FDA]."], transition: "Same.", calcNote: "One tablet daily; no calculator." },
  adj: { hepatic: "Contraindicated in liver disease or tumours [UNVERIFIED-KNOWLEDGE]." },
  tox: { human: "Nausea, withdrawal bleeding [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "Supportive [UNVERIFIED-KNOWLEDGE]." },
  contra: ["High risk of arterial or venous thrombosis (smoker > 35, VTE, etc.) [UNVERIFIED-KNOWLEDGE].", "Breast cancer; liver disease; undiagnosed bleeding; pregnancy [UNVERIFIED-KNOWLEDGE]."],
  ae: { common: ["Headache, breast pain, irregular bleeding, nausea, acne, weight gain [UNVERIFIED-KNOWLEDGE]."], serious: ["VTE/ATE [FDA]", "Hypertension; gallbladder disease [FDA]"] },
  monitor: ["BP [UNVERIFIED-KNOWLEDGE]."],
  local: notBT(),
  calc: [],
  sources: [FDA("NATAZIA (estradiol valerate and estradiol valerate/dienogest) tablets — Bayer", "02c91fba-9c47-43ef-ac78-e82369798834", "2024-06-26"), NEML_SRC],
  dose: { tagline: "Four-phasic oestradiol-valerate/dienogest pill — 1 tablet daily in order; also for heavy menstrual bleeding.",
    boxedTitle: "Cigarette smoking and serious cardiovascular events", boxed: "Cigarette smoking increases the risk of serious cardiovascular events from combination oral contraceptives (COC) use. This risk increases with age, particularly in women over 35 years of age, and with the number of cigarettes smoked. For this reason, COCs should not be used by women who are over 35 years of age and smoke. [FDA]",
    adult: [{ ind: "Contraception / heavy menstrual bleeding", text: "1 tablet daily in pack order." }],
    child: [{ ind: "Post-pubertal", text: "As adults." }] }
});

FDB_M("norethisterone-ethinylestradiol-iron", {
  inn: "Norethisterone acetate + ethinylestradiol (24/4) + ferrous fumarate", atc: "G03AA05", cls: "Combined oral contraceptive with iron placebo", risk: "Standard",
  linked: ["norethisterone-ethinylestradiol", "ferrous-fumarate"],
  forms: ["28 capsules: 24 × norethisterone acetate 1 mg / EE 20 mcg + 4 × ferrous fumarate 75 mg [FDA]."],
  moa: "Suppresses ovulation; iron tablets are non-therapeutic placeholders [UNVERIFIED-KNOWLEDGE].",
  pk: ["One capsule daily [FDA]."],
  ind: { adult: ["Prevention of pregnancy (BMI > 35 not evaluated) [FDA]."], paed: ["Post-pubertal adolescents as adults [FDA]."] },
  adult: [["Contraception", "1 capsule daily at the same time in pack order, with or without food [FDA]."]],
  paed: { tiers: ["Post-pubertal: as adults [FDA]."], transition: "Same.", calcNote: "One capsule daily; no calculator." },
  adj: { hepatic: "Contraindicated in liver disease or tumours [UNVERIFIED-KNOWLEDGE]." },
  tox: { human: "Iron toxicity possible in young children who swallow several capsules [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "Supportive [UNVERIFIED-KNOWLEDGE]." },
  contra: ["High risk of arterial or venous thrombosis (smoker > 35, VTE, etc.) [UNVERIFIED-KNOWLEDGE].", "Breast cancer; liver disease; undiagnosed bleeding; pregnancy [UNVERIFIED-KNOWLEDGE]."],
  ae: { common: ["Irregular bleeding, headache, nausea, breast tenderness [UNVERIFIED-KNOWLEDGE]."], serious: ["VTE/ATE [FDA]"] },
  monitor: ["BP [UNVERIFIED-KNOWLEDGE]."],
  local: notBT(),
  calc: [],
  sources: [FDA("TAYTULLA (norethindrone acetate/EE capsules and ferrous fumarate capsules) — Allergan", "2fa8e8dc-f7b0-429a-b554-0e3c4291c92c", "2024-10-25"), NEML_SRC],
  dose: { tagline: "24/4 pill (NETA 1 mg + EE 20 mcg) with iron placebo capsules — 1 capsule daily.",
    boxedTitle: "Cigarette smoking and serious cardiovascular events", boxed: "Cigarette smoking increases the risk of serious cardiovascular events from combination oral contraceptive (COC) use. This risk increases with age, particularly in women over 35 years of age, and with the number of cigarettes smoked. For this reason, COCs should not be used by women who are over 35 years of age and smoke. [FDA]",
    adult: [{ ind: "Contraception", text: "1 capsule daily." }],
    child: [{ ind: "Post-pubertal", text: "As adults." }] }
});

FDB_M("levomefolate-drospirenone-ethinylestradiol", {
  inn: "Drospirenone + ethinylestradiol + levomefolate calcium", atc: "G03AA12", cls: "Combined oral contraceptive with folate", risk: "Standard",
  linked: ["drospirenone-ethinylestradiol", "folic-acid"],
  forms: ["28-tablet pack: 24 × drospirenone 3 mg / EE 0.02 mg / levomefolate 0.451 mg + 4 × levomefolate 0.451 mg [FDA]."],
  moa: "Suppresses ovulation; adds folate to cut neural-tube defect risk if pregnancy occurs soon after stopping [UNVERIFIED-KNOWLEDGE].",
  pk: ["One tablet daily [FDA]."],
  ind: { adult: ["Contraception; PMDD; moderate acne (from 14 years); raise folate in women choosing an oral contraceptive [FDA]."], paed: ["Post-pubertal adolescents [FDA]."] },
  adult: [["Contraception", "1 tablet daily in pack order at the same time [FDA]."]],
  paed: { tiers: ["Post-pubertal: as adults (acne from 14 years) [FDA]."], transition: "Same.", calcNote: "One tablet daily; no calculator." },
  adj: { renal: "Contraindicated in renal impairment [UNVERIFIED-KNOWLEDGE].", other: "Folate may mask B12 deficiency [UNVERIFIED-KNOWLEDGE]." },
  tox: { human: "Nausea, withdrawal bleeding [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "Supportive [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Renal impairment; adrenal insufficiency [UNVERIFIED-KNOWLEDGE].", "High risk of arterial or venous thrombosis [UNVERIFIED-KNOWLEDGE].", "Breast cancer; liver disease; undiagnosed bleeding; pregnancy [UNVERIFIED-KNOWLEDGE]."],
  ae: { common: ["Headache, menstrual irregularity, nausea, breast tenderness, mood change [UNVERIFIED-KNOWLEDGE]."], serious: ["VTE/ATE [FDA]", "Hyperkalaemia [UNVERIFIED-KNOWLEDGE]"] },
  monitor: ["BP; potassium if at risk [UNVERIFIED-KNOWLEDGE]."],
  local: notBT(),
  calc: [],
  sources: [FDA("BEYAZ (drospirenone/EE/levomefolate calcium and levomefolate calcium) tablets — Bayer", "8132454a-6135-4bac-b206-83a55eb8dbc6", "2026-03-02"), NEML_SRC],
  dose: { tagline: "Drospirenone/EE pill with folate (24/4) — 1 tablet daily; also PMDD and acne.",
    boxedTitle: "Cigarette smoking and serious cardiovascular events", boxed: "Cigarette smoking increases the risk of serious cardiovascular events from combination oral contraceptives (COC) use. This risk increases with age, particularly in women over 35 years of age, and with the number of cigarettes smoked. For this reason, COCs should not be used by women who are over 35 years of age and smoke. [FDA]",
    adult: [{ ind: "Contraception / PMDD / acne", text: "1 tablet daily." }],
    child: [{ ind: "Post-pubertal", text: "As adults." }] }
});

FDB_M("estradiol-drospirenone", {
  inn: "Estradiol + drospirenone (menopausal)", atc: "G03FA17", cls: "Oestrogen + progestin menopausal hormone therapy (continuous combined)", risk: "Standard",
  linked: ["estradiol", "drospirenone", "estradiol-norethisterone"],
  forms: ["Tablets drospirenone 0.25 mg / estradiol 0.5 mg and drospirenone 0.5 mg / estradiol 1 mg [FDA]."],
  moa: "Oestrogen replacement with antimineralocorticoid progestin [UNVERIFIED-KNOWLEDGE].",
  pk: ["Once daily continuously [FDA]."],
  ind: { adult: ["Women with a uterus: moderate–severe vasomotor symptoms and vulvovaginal atrophy due to menopause [FDA]."], paed: ["Not indicated [FDA]."] },
  adult: [["Vasomotor symptoms", "0.25/0.5 mg or 0.5/1 mg once daily, continuous packs [FDA]."], ["Vulvovaginal atrophy", "0.5/1 mg once daily [FDA]."]],
  paed: { tiers: ["Not indicated [FDA]."], transition: "—", calcNote: "One tablet daily; no calculator." },
  adj: { renal: "Contraindicated in renal impairment (hyperkalaemia) [UNVERIFIED-KNOWLEDGE].", hepatic: "Contraindicated in liver disease [UNVERIFIED-KNOWLEDGE]." },
  tox: { human: "Nausea, withdrawal bleeding [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "Supportive [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Undiagnosed genital bleeding; breast or oestrogen-dependent cancer; DVT/PE/arterial thromboembolism [UNVERIFIED-KNOWLEDGE].", "Renal impairment; adrenal insufficiency; liver disease [UNVERIFIED-KNOWLEDGE]."],
  ae: { common: ["Breast pain, irregular bleeding, GI pain, headache [UNVERIFIED-KNOWLEDGE]."], serious: ["Stroke, VTE, MI, breast cancer, probable dementia (WHI) [FDA]", "Hyperkalaemia [UNVERIFIED-KNOWLEDGE]"] },
  monitor: ["Potassium with ACE inhibitors/ARBs/NSAIDs; mammography [UNVERIFIED-KNOWLEDGE]."],
  local: notBT(),
  calc: [],
  sources: [FDA("ANGELIQ (drospirenone and estradiol) tablets — Bayer", "761834c2-6b61-4583-84c2-f1ca4a97c4f2", "2026-03-02"), NEML_SRC],
  dose: { tagline: "Continuous HRT (estradiol + drospirenone) — 0.5/0.25 or 1/0.5 mg once daily.",
    boxedTitle: "Cardiovascular disorders, probable dementia, breast cancer and endometrial cancer", boxed: "Estrogen Plus Progestin Therapy Cardiovascular Disorders and Probable Dementia The Women's Health Initiative (WHI) estrogen plus progestin substudy reported increased risks of pulmonary embolism (PE), deep vein thrombosis (DVT), stroke, and myocardial infarction (MI) in postmenopausal women (50 to 79 years of age) during 5.6 years of treatment with daily oral conjugated estrogens (CE) [0.625 mg] combined with medroxyprogesterone acetate (MPA) [2.5 mg], relative to placebo. The WHI Memory Study (WHIMS) estrogen plus progestin ancillary study of WHI reported an increased risk of developing probable dementia in postmenopausal women 65 years of age and older during 4 years of treatment with daily CE (0.625 mg) combined with MPA (2.5 mg), relative to placebo. It is unknown whether this finding applies to younger postmenopausal women. Do not use estrogen plus progestogen therapy for the prevention of cardiovascular disease or dementia. Breast Cancer The WHI estrogen plus progestin substudy demonstrated an increased risk of invasive breast cancer. Only daily oral 0.625 mg CE and 2.5 mg MPA were studied in the estrogen plus progestin substudy of WHI. Therefore, the relevance of the WHI findings regarding adverse cardiovascular events, dementia and breast cancer to lower CE plus other MPA doses, other routes of administration, or other estrogen plus progestin products is not known. Without such data, it is not possible to definitively exclude these risks or determine the extent of these risks for other products. Discuss with your patient the benefits and risks of estrogen plus progestin therapy, taking into account her individual risk profile. Prescribe estrogens with or without progestogens at the lowest effective doses and for the shortest duration consistent with treatment goals and risks for the individual woman. Estrogen-Alone Therapy Endometrial Cancer There is an increased risk of endometrial cancer in a woman with a uterus who uses unopposed estrogens. Adding a progestogen to estrogen therapy has been shown to reduce the risk of endometrial hyperplasia, which may be a precursor to endometrial cancer. Perform adequate diagnostic measures, including directed or random endometrial sampling when indicated, to rule out malignancy in postmenopausal women with undiagnosed persistent or recurring abnormal genital bleeding. Cardiovascular Disorders and Probable Dementia The WHI estrogen-alone substudy reported increased risks of stroke and DVT in postmenopausal women (50 to 79 years of age) during 7.1 years of treatment with daily oral CE (0.625 mg)-alone, relative to placebo. The WHIMS estrogen-alone ancillary study of WHI reported an increased risk of developing probable dementia in postmenopausal women 65 years of age and older during 5.2 years of treatment with daily CE (0.625 mg)-alone, relative to placebo. It is unknown whether this finding applies to younger postmenopausal women. Do not use estrogen-alone therapy for the prevention of cardiovascular disease or dementia. Only daily oral 0.625 mg CE was studied in the estrogen-alone substudy of the WHI. Therefore, the relevance of the WHI findings regarding adverse cardiovascular events and dementia to lower CE doses, other routes of administration, or other estrogen-alone products is not known. Without such data, it is not possible to definitively exclude these risks or determine the extent of these risks for other products. Discuss with your patient the benefits and risks of estrogen-alone therapy, taking into account her individual risk profile. Prescribe estrogens with or without progestogens at the lowest effective doses and for the shortest duration consistent with treatment goals and risks for the individual woman. [FDA]",
    adult: [{ ind: "Menopause (with uterus)", text: "1 tablet daily." }],
    child: [{ ind: "—", text: "Not indicated." }] }
});

FDB_M("guaifenesin-codeine", {
  inn: "Codeine phosphate + guaifenesin (oral liquid)", atc: "R05FA02", cls: "Opioid antitussive + expectorant (OTC monograph, schedule V)", risk: OPI,
  linked: ["codeine", "guaifenesin", "promethazine-codeine", "hydrocodone-chlorphenamine"],
  forms: ["Oral liquid codeine phosphate 10 mg + guaifenesin 100 mg per 5 mL [FDA]."],
  moa: "Central cough suppression plus mucus thinning [FDA].",
  pk: ["Every 4 h [FDA]."],
  ind: { adult: ["Temporary relief of cough from minor throat/bronchial irritation (cold, irritants); loosens phlegm [FDA]."], paed: ["Label: 6 to < 12 years 5 mL every 4 h; under 6 consult a doctor [FDA]."] },
  adult: [["Adults and ≥ 12 years", "10 mL every 4 h; max 6 doses in 24 h [FDA]."]],
  paed: { tiers: ["6 to < 12 years: 5 mL every 4 h, max 6 doses (label); FDA safety communications advise against codeine under 12 years [UNVERIFIED-KNOWLEDGE].", "< 6 years: consult a doctor [FDA]."], transition: "Adult dose from 12 years.", calcNote: "Fixed volumes; no calculator." },
  adj: { other: "Ask a doctor first for chronic cough (smoking, asthma, COPD) or chronic lung disease [FDA]." },
  tox: { human: "Respiratory depression, especially in CYP2D6 ultra-rapid metabolisers [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "Naloxone [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Persistent or productive chronic cough without medical advice [FDA].", "Children < 12 and post-tonsillectomy < 18 per FDA codeine restrictions [UNVERIFIED-KNOWLEDGE]."],
  ae: { common: ["Drowsiness, constipation, nausea [UNVERIFIED-KNOWLEDGE]."], serious: ["Respiratory depression; dependence [UNVERIFIED-KNOWLEDGE]"] },
  monitor: ["Sedation [UNVERIFIED-KNOWLEDGE]."],
  local: notBT(),
  calc: [],
  sources: [FDA("Codeine-guaifenesin oral liquid 10/100 mg per 5 mL (OTC monograph M012) — Westminster", "3da3efd7-e278-4d79-9130-eef3992097e4", "2026-09-29"), ISMP_SRC, NEML_SRC],
  dose: { tagline: "Codeine 10 mg + guaifenesin 100 mg per 5 mL — 10 mL every 4 h (max 6 doses/day) from 12 years.",
    adult: [{ ind: "Cough with phlegm", text: "10 mL every 4 h; max 6 doses/day." }],
    child: [{ ind: "6–12 years", text: "Label 5 mL every 4 h; codeine generally avoided < 12 years." }] }
});

/*NEXT*/
})();
