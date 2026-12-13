/* Clinical Disease Guide — Drug monograph database, batch CU-106 (13 Dec 2026): see FDB_M records below — current FDA labels (DailyMed set IDs).
   Sources: current FDA labels (DailyMed set IDs) — fixed-dose combination products; shown in the A–Z via fdbExtra.
   Same rules as js/fdb-a2.js. Uses FDB_M from js/fdb-a2.js (must load after it). */
(function () { // CU-106 scope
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

FDB_M("desogestrel-ethinylestradiol", {
  inn: "Desogestrel + ethinylestradiol", atc: "G03AA09", cls: "Combined oral contraceptive (third-generation progestin)", risk: "Standard",
  linked: ["desogestrel", "ethinylestradiol", "norgestimate-ethinylestradiol"],
  forms: ["Tablets desogestrel 0.15 mg / EE 0.03 mg (21 active + 7 inert); 20-mcg and multiphasic packs also marketed [FDA]."],
  moa: "Suppresses ovulation [FDA].",
  pk: ["One tablet daily, ≤ 24 h apart [FDA]."],
  ind: { adult: ["Prevention of pregnancy [FDA]."], paed: ["After menarche [UNVERIFIED-KNOWLEDGE]."] },
  adult: [["Contraception", "1 active tablet daily for 21 days, then 7 inert tablets; Sunday or day-1 start [FDA]."]],
  paed: { tiers: ["Post-menarche: as adults [UNVERIFIED-KNOWLEDGE]."], transition: "Same.", calcNote: "One tablet daily; no calculator." },
  adj: { hepatic: "Contraindicated in liver disease or tumours [UNVERIFIED-KNOWLEDGE]." },
  tox: { human: "Nausea, withdrawal bleeding [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "Supportive [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Current or past thrombophlebitis/thromboembolism; thrombophilia [FDA].", "Cerebrovascular or coronary disease; complicated valvular heart disease [FDA].", "Breast or oestrogen-dependent cancer; liver tumours; undiagnosed bleeding; pregnancy; smoker over 35 [UNVERIFIED-KNOWLEDGE]."],
  ae: { common: ["Breakthrough bleeding, nausea, breast tenderness, headache [UNVERIFIED-KNOWLEDGE]."], serious: ["VTE (higher with desogestrel than levonorgestrel) [UNVERIFIED-KNOWLEDGE]", "Arterial thrombosis; hypertension; gallbladder disease [FDA]"] },
  monitor: ["BP [UNVERIFIED-KNOWLEDGE]."],
  local: notBT(),
  calc: [],
  sources: [FDA("ISIBLOOM (desogestrel and ethinyl estradiol tablets 0.15/0.03 mg)", "4a8f278f-f505-4537-8deb-74e8927df8c6", "2026-08-12"), NEML_SRC],
  dose: { tagline: "Combined pill (desogestrel 150 mcg + EE 30 mcg) — 1 tablet daily for 21 days + 7 inert.",
    boxedTitle: "Cardiovascular risk associated with smoking", boxed: "Cigarette smoking increases the risk of serious cardiovascular events from combination oral contraceptive use. This risk increases with age, particularly in women over 35 years of age, and with the number of cigarettes smoked. For this reason, combination oral contraceptives, including desogestrel and ethinyl estradiol tablets, should not be used by women who are over 35 years of age and smoke. [FDA]",
    adult: [{ ind: "Contraception", text: "1 tablet daily (21 active + 7 inert)." }],
    child: [{ ind: "Post-menarche", text: "As adults." }] }
});

FDB_M("norgestimate-ethinylestradiol", {
  inn: "Norgestimate + ethinylestradiol", atc: "G03AA11", cls: "Combined oral contraceptive", risk: "Standard",
  linked: ["ethinylestradiol", "desogestrel-ethinylestradiol"],
  forms: ["Tablets norgestimate 0.25 mg / EE 0.035 mg (21 active + 7 inert); triphasic packs also marketed [FDA]."],
  moa: "Suppresses ovulation [FDA].",
  pk: ["One tablet daily at the same time [FDA]."],
  ind: { adult: ["Prevention of pregnancy [FDA]."], paed: ["After menarche [UNVERIFIED-KNOWLEDGE]."] },
  adult: [["Contraception", "1 tablet daily in pack order, with or without food; day-1 or Sunday start [FDA]."]],
  paed: { tiers: ["Post-menarche: as adults [UNVERIFIED-KNOWLEDGE]."], transition: "Same.", calcNote: "One tablet daily; no calculator." },
  adj: { hepatic: "Contraindicated in liver tumours or acute liver disease [UNVERIFIED-KNOWLEDGE]." },
  tox: { human: "Nausea, withdrawal bleeding [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "Supportive [UNVERIFIED-KNOWLEDGE]." },
  contra: ["High risk of arterial or venous thrombosis (smoker > 35, VTE, hypercoagulopathy, cerebrovascular disease, etc.) [FDA].", "Breast cancer; liver tumours/disease; undiagnosed uterine bleeding; pregnancy [UNVERIFIED-KNOWLEDGE]."],
  ae: { common: ["Headache, nausea, breast tenderness, irregular bleeding [UNVERIFIED-KNOWLEDGE]."], serious: ["VTE and arterial thrombosis [FDA]", "Hypertension; gallbladder disease [FDA]"] },
  monitor: ["BP [UNVERIFIED-KNOWLEDGE]."],
  local: notBT(),
  calc: [],
  sources: [FDA("Norgestimate and ethinyl estradiol tablets (SPRINTEC)", "00dd9b78-dd90-414b-b241-7619aa9d1ed2", "2026-11-03"), NEML_SRC],
  dose: { tagline: "Combined pill (norgestimate 250 mcg + EE 35 mcg) — 1 tablet daily in pack order.",
    boxedTitle: "Cigarette smoking and serious cardiovascular events", boxed: "Cigarette smoking increases the risk of serious cardiovascular events from combination oral contraceptive (COC) use. This risk increases with age, particularly in women over 35 years of age, and with the number of cigarettes smoked. For this reason, COCs are contraindicated in women who are over 35 years of age and smoke. [FDA]",
    adult: [{ ind: "Contraception", text: "1 tablet daily." }],
    child: [{ ind: "Post-menarche", text: "As adults." }] }
});

FDB_M("drospirenone-estetrol", {
  inn: "Drospirenone + estetrol", atc: "G03AA18", cls: "Combined oral contraceptive (native fetal oestrogen)", risk: "Standard",
  linked: ["drospirenone", "drospirenone-ethinylestradiol"],
  forms: ["Tablets: 24 × drospirenone 3 mg / estetrol 14.2 mg + 4 inert [FDA]."],
  moa: "Suppresses ovulation [FDA].",
  pk: ["One tablet daily, 24/4 regimen [FDA]."],
  ind: { adult: ["Prevention of pregnancy (may be less effective if BMI ≥ 30) [FDA]."], paed: ["After menarche [UNVERIFIED-KNOWLEDGE]."] },
  adult: [["Contraception", "Day-1 start; 1 pink active tablet daily for 24 days then 4 white inert tablets [FDA]."]],
  paed: { tiers: ["Post-menarche: as adults [UNVERIFIED-KNOWLEDGE]."], transition: "Same.", calcNote: "One tablet daily; no calculator." },
  adj: { renal: "Contraindicated in renal impairment [UNVERIFIED-KNOWLEDGE].", hepatic: "Contraindicated in liver disease or tumours [UNVERIFIED-KNOWLEDGE]." },
  tox: { human: "Nausea, withdrawal bleeding [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "Supportive [UNVERIFIED-KNOWLEDGE]." },
  contra: ["History of, increased risk of, or current arterial/venous thrombosis (incl. smoking at ≥ 35) [FDA].", "Renal impairment; adrenal insufficiency; liver disease; hormone-sensitive cancer; undiagnosed bleeding [UNVERIFIED-KNOWLEDGE]."],
  ae: { common: ["Bleeding irregularities, mood change, headache, breast symptoms, dysmenorrhoea, acne, weight gain [UNVERIFIED-KNOWLEDGE]."], serious: ["VTE/ATE [FDA]", "Hyperkalaemia [UNVERIFIED-KNOWLEDGE]"] },
  monitor: ["BP; potassium if at risk [UNVERIFIED-KNOWLEDGE]."],
  local: notBT(),
  calc: [],
  sources: [FDA("NEXTSTELLIS (drospirenone and estetrol) tablets — Mayne", "c5270073-d083-4109-ae4b-156986175e0a", "2023-05-11"), NEML_SRC],
  dose: { tagline: "Combined pill with estetrol (drospirenone 3 mg + E4 14.2 mg, 24/4) — 1 tablet daily, day-1 start.",
    boxedTitle: "Cigarette smoking and serious cardiovascular events", boxed: "Cigarette smoking increases the risk of serious cardiovascular events from combined hormonal contraceptive (CHC) use. This risk increases with age, particularly in females over 35 years of age, and with the number of cigarettes smoked. For this reason, CHCs, including NEXTSTELLIS, are contraindicated in females who are over 35 years of age and smoke. [FDA]",
    adult: [{ ind: "Contraception", text: "1 tablet daily (24 active + 4 inert)." }],
    child: [{ ind: "Post-menarche", text: "As adults." }] }
});

FDB_M("etonogestrel-ethinylestradiol-ring", {
  inn: "Etonogestrel + ethinylestradiol (vaginal ring)", atc: "G02BB01", cls: "Combined hormonal contraceptive vaginal ring", risk: "Standard",
  linked: ["etonogestrel", "ethinylestradiol", "segesterone-ethinylestradiol-ring", "norelgestromin-ethinylestradiol-patch"],
  forms: ["Vaginal ring releasing etonogestrel 0.12 mg/day + EE 0.015 mg/day (54 mm) [FDA]."],
  moa: "Suppresses ovulation [FDA].",
  pk: ["3 weeks in, 1 week out [FDA]."],
  ind: { adult: ["Prevention of pregnancy [FDA]."], paed: ["After menarche [UNVERIFIED-KNOWLEDGE]."] },
  adult: [["Contraception", "Insert 1 ring vaginally; leave for 3 weeks; remove for a 1-week break; insert a new ring on the same weekday [FDA]."]],
  paed: { tiers: ["Post-menarche: as adults [UNVERIFIED-KNOWLEDGE]."], transition: "Same.", calcNote: "One ring per cycle; no calculator." },
  adj: { hepatic: "Contraindicated in liver tumours/disease [UNVERIFIED-KNOWLEDGE]." },
  tox: { human: "Not described [NEP].", animal: LD, manage: "Remove ring [UNVERIFIED-KNOWLEDGE]." },
  contra: ["High risk of arterial or venous thrombosis (smoker > 35, VTE, cerebrovascular or coronary disease, thrombogenic valve disease) [FDA].", "Breast cancer; liver disease; undiagnosed bleeding; pregnancy [UNVERIFIED-KNOWLEDGE]."],
  ae: { common: ["Vaginitis, headache, mood change, device discomfort/expulsion, nausea, breast pain [UNVERIFIED-KNOWLEDGE]."], serious: ["VTE/ATE [FDA]", "Toxic shock syndrome (rare) [UNVERIFIED-KNOWLEDGE]"] },
  monitor: ["BP [UNVERIFIED-KNOWLEDGE]."],
  local: notBT(),
  calc: [],
  sources: [FDA("NUVARING (etonogestrel/ethinyl estradiol vaginal ring) — Organon", "55eb60e3-6f4d-40a3-8ee6-e7fd2d0c7d97", "2025-11-14"), NEML_SRC],
  dose: { tagline: "Monthly contraceptive vaginal ring — 3 weeks in, 1 week out.",
    boxedTitle: "Cigarette smoking and serious cardiovascular events", boxed: "Cigarette smoking increases the risk of serious cardiovascular events from combination hormonal contraceptive (CHC) use. This risk increases with age, particularly in women over 35 years of age, and with the number of cigarettes smoked. For this reason, CHCs, including NuvaRing, should not be used by women who are over 35 years of age and smoke. [FDA]",
    adult: [{ ind: "Contraception", text: "1 ring for 3 weeks, then 1-week break." }],
    child: [{ ind: "Post-menarche", text: "As adults." }] }
});

FDB_M("norelgestromin-ethinylestradiol-patch", {
  inn: "Norelgestromin + ethinylestradiol (transdermal patch)", atc: "G03AA13", cls: "Combined hormonal contraceptive patch", risk: "Standard",
  linked: ["ethinylestradiol", "etonogestrel-ethinylestradiol-ring"],
  forms: ["Transdermal system delivering norelgestromin 150 mcg/day + EE 35 mcg/day (14 cm²) [FDA]."],
  moa: "Suppresses ovulation [FDA].",
  pk: ["Weekly patch × 3, then patch-free week [FDA]."],
  ind: { adult: ["Prevention of pregnancy in women with BMI < 30 kg/m² (less effective ≥ 90 kg) [FDA]."], paed: ["After menarche [UNVERIFIED-KNOWLEDGE]."] },
  adult: [["Contraception", "Apply a new patch to upper outer arm, abdomen, buttock or back once a week for 3 weeks; week 4 patch-free; one patch at a time, same weekday [FDA]."]],
  paed: { tiers: ["Post-menarche: as adults [UNVERIFIED-KNOWLEDGE]."], transition: "Same.", calcNote: "Weekly patch; no calculator." },
  adj: { other: "Higher oestrogen exposure than a 35-mcg pill [UNVERIFIED-KNOWLEDGE]." },
  tox: { human: "Not described [NEP].", animal: LD, manage: "Remove patch [UNVERIFIED-KNOWLEDGE]." },
  contra: ["BMI ≥ 30 kg/m² [FDA].", "High risk of arterial or venous thrombosis (smoker > 35, VTE, hypercoagulopathy, cerebrovascular disease) [FDA].", "Breast cancer; liver disease; undiagnosed bleeding; pregnancy [UNVERIFIED-KNOWLEDGE]."],
  ae: { common: ["Application-site reaction, breast symptoms, headache, nausea, dysmenorrhoea [UNVERIFIED-KNOWLEDGE]."], serious: ["VTE (possibly higher than pills) [FDA]", "Arterial thrombosis [FDA]"] },
  monitor: ["BP; skin at sites [UNVERIFIED-KNOWLEDGE]."],
  local: notBT(),
  calc: [],
  sources: [FDA("XULANE (norelgestromin and ethinyl estradiol transdermal system)", "adcf17ef-e60b-48a4-9478-3998dab2bbbd", "2024-02-27"), NEML_SRC],
  dose: { tagline: "Weekly contraceptive patch — 1 patch a week for 3 weeks, week 4 off; contraindicated if BMI ≥ 30.",
    boxedTitle: "Cigarette smoking and serious cardiovascular events; contraindicated in women with BMI ≥ 30 kg/m²", boxed: "Cigarette Smoking and Serious Cardiovascular Events Cigarette smoking increases the risk of serious cardiovascular events from hormonal contraceptive use. This risk increases with age, particularly in women over 35 years of age, and with the number of cigarettes smoked. For this reason, CHCs, including Xulane, are contraindicated in women who are over 35 years of age and smoke. • Contraindicated in Women with a BMI ≥ 30 kg/m 2 Xulane is contraindicated in women with a BMI ≥ 30 kg/m 2. The risk of VTE may be greater with Xulane in women with a BMI > 30 kg/m 2 compared to women with a lower BMI.. [FDA]",
    adult: [{ ind: "Contraception (BMI < 30)", text: "1 patch weekly × 3, then 1 week off." }],
    child: [{ ind: "Post-menarche", text: "As adults." }] }
});

/*NEXT*/
})();
