/* Clinical Disease Guide — Drug monograph database, batch FX-44 (10 Dec 2026): elbasvir, grazoprevir, dasabuvir, estetrol, dienogest.
   Remaining index drugs with current labels. Sources: FDA labels (DailyMed set IDs) unless tagged otherwise.
   Same rules as js/fdb-a2.js. Uses FDB_M from js/fdb-a2.js (must load after it). */
(function () { // FX-44 scope
const NEML_SRC = ["BT-NEML", "National Essential Medicines List 2025 — Ministry of Health, Bhutan", ""];
const ISMP_SRC = ["ISMP", "ISMP list of high-alert medications in acute care settings — ISMP/ECRI", "https://home.ecri.org/blogs/guidance-insights-tools/high-alert-medications-in-acute-care-settings"];
const CU_DM = id => "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=" + id;
const notBT = (alt) => ({ neml: "Not on the Bhutan NEML 2025 [BT-NEML]." + (alt ? " " + alt : ""), strengths: "Not available through the Bhutan formulary.", stg: "Not in Bhutan STG 2024 [BT-STG]." });
const LD = "Animal LD50: Not established in primary source. [NEP]";
const ADULT = { min_age_months: 216, max_age_months: null, min_weight_kg: null, max_weight_kg: null };
const pop = (a, b, w1, w2) => ({ min_age_months: a, max_age_months: b, min_weight_kg: w1, max_weight_kg: w2 });
const DISC = "Discontinued in the US — last FDA label shown; check local availability.";
const HBVBOX = (b) => "Test all patients for evidence of current or prior hepatitis B virus (HBV) infection before initiating treatment with " + b + ". HBV reactivation has been reported in HCV/HBV coinfected patients who were undergoing or had completed treatment with HCV direct acting antivirals and were not receiving HBV antiviral therapy. Some cases have resulted in fulminant hepatitis, hepatic failure, and death. Monitor HCV/HBV coinfected patients for hepatitis flare or HBV reactivation during HCV treatment and post-treatment follow-up. Initiate appropriate patient management for HBV infection as clinically indicated.";
const ZEP_SRC = ["FDA", "ZEPATIER (elbasvir and grazoprevir) tablets — NDA208261, label revised 2021-12 (Drugs@FDA)", "https://www.accessdata.fda.gov/drugsatfda_docs/label/2021/208261s007lbl.pdf"];
const ZEP_ADULT = [["Genotype 1b; 1a without NS5A polymorphisms; GT4 naive", "1 tablet (elbasvir 50 mg/grazoprevir 100 mg) once daily for 12 weeks [FDA]."], ["GT1a with NS5A polymorphisms; GT4 PegIFN/RBV-experienced", "Plus ribavirin, 16 weeks [FDA]."], ["GT1 PegIFN/RBV/PI-experienced", "Plus ribavirin, 12 weeks [FDA]."], ["Renal incl. dialysis", "No adjustment [FDA]."]];
const ZEP_CONTRA = ["Child-Pugh B or C [FDA].", "OATP1B1/3 inhibitors that raise grazoprevir, strong CYP3A inducers, efavirenz [FDA].", "Ribavirin contraindications when combined [FDA]."];

FDB_M("elbasvir", {
  inn: "Elbasvir", atc: "J05AP54", cls: "HCV NS5A inhibitor (with grazoprevir)",
  linked: ["grazoprevir", "sofosbuvir", "daclatasvir", "ribavirin"],
  forms: ["Only as fixed-dose tablet elbasvir 50 mg + grazoprevir 100 mg (ZEPATIER) [FDA]."],
  moa: "Inhibits HCV NS5A, needed for RNA replication and virion assembly [FDA].",
  pk: ["With or without food [FDA]."],
  ind: { adult: ["Chronic HCV genotype 1 or 4 (with grazoprevir ± ribavirin) [FDA]."], paed: ["≥ 12 y or ≥ 30 kg [FDA]."] },
  adult: ZEP_ADULT,
  paed: { tiers: ["≥ 12 y or ≥ 30 kg: 1 tablet daily as adults [FDA]."], transition: "Same.", calcNote: "One combination tablet daily." },
  adj: { renal: "None [FDA].", hepatic: "Contraindicated Child-Pugh B/C [FDA]." },
  tox: { human: "—", animal: LD, manage: "Supportive [UNVERIFIED-KNOWLEDGE]." },
  contra: ZEP_CONTRA,
  ae: { common: ["Fatigue, headache, nausea [FDA]."], serious: ["HBV reactivation (boxed) [FDA]", "Late ALT elevations (> 5 × ULN) [FDA]"] },
  monitor: ["HBsAg, anti-HBc before; NS5A polymorphism test in GT1a; LFTs at baseline, week 8 (and 12 if 16 weeks) [FDA]."],
  local: notBT(),
  calc: [],
  sources: [ZEP_SRC, NEML_SRC],
  dose: { tagline: "NS5A half of ZEPATIER for HCV genotype 1/4 — one elbasvir/grazoprevir tablet daily for 12–16 weeks.",
    boxedTitle: "WARNING: RISK OF HEPATITIS B VIRUS REACTIVATION IN PATIENTS COINFECTED WITH HCV AND HBV", boxed: HBVBOX("ZEPATIER"),
    adult: [{ ind: "HCV GT1/4", text: "1 tablet daily × 12–16 wk." }],
    child: [{ ind: "≥ 12 y / ≥ 30 kg", text: "1 tablet daily." }] }
});

FDB_M("grazoprevir", {
  inn: "Grazoprevir", atc: "J05AP54", cls: "HCV NS3/4A protease inhibitor (with elbasvir)",
  linked: ["elbasvir", "sofosbuvir", "ribavirin"],
  forms: ["Only as fixed-dose tablet elbasvir 50 mg + grazoprevir 100 mg (ZEPATIER) [FDA]."],
  moa: "Inhibits HCV NS3/4A protease, blocking polyprotein processing [FDA].",
  pk: ["OATP1B substrate — many interactions [FDA]."],
  ind: { adult: ["Chronic HCV genotype 1 or 4 (with elbasvir ± ribavirin) [FDA]."], paed: ["≥ 12 y or ≥ 30 kg [FDA]."] },
  adult: ZEP_ADULT,
  paed: { tiers: ["≥ 12 y or ≥ 30 kg: 1 tablet daily as adults [FDA]."], transition: "Same.", calcNote: "One combination tablet daily." },
  adj: { renal: "None [FDA].", hepatic: "Contraindicated Child-Pugh B/C (grazoprevir levels rise) [FDA]." },
  tox: { human: "—", animal: LD, manage: "Supportive [UNVERIFIED-KNOWLEDGE]." },
  contra: ZEP_CONTRA,
  ae: { common: ["Fatigue, headache, nausea [FDA]."], serious: ["HBV reactivation (boxed) [FDA]", "Late ALT elevations (> 5 × ULN) [FDA]"] },
  monitor: ["LFTs at baseline, week 8 (and 12 if 16 weeks) [FDA]."],
  local: notBT(),
  calc: [],
  sources: [ZEP_SRC, NEML_SRC],
  dose: { tagline: "Protease-inhibitor half of ZEPATIER for HCV genotype 1/4 — one tablet daily for 12–16 weeks.",
    boxedTitle: "WARNING: RISK OF HEPATITIS B VIRUS REACTIVATION IN PATIENTS COINFECTED WITH HCV AND HBV", boxed: HBVBOX("ZEPATIER"),
    adult: [{ ind: "HCV GT1/4", text: "1 tablet daily × 12–16 wk." }],
    child: [{ ind: "≥ 12 y / ≥ 30 kg", text: "1 tablet daily." }] }
});

FDB_M("dasabuvir", {
  inn: "Dasabuvir", atc: "J05AP09", cls: "HCV NS5B non-nucleoside polymerase inhibitor",
  linked: ["ritonavir", "ribavirin", "sofosbuvir"],
  forms: ["With ombitasvir/paritaprevir/ritonavir: VIEKIRA XR ER tablets (dasabuvir 200 mg each; 3 tablets daily) [FDA].", DISC],
  moa: "Binds the palm domain of HCV NS5B polymerase [FDA].",
  pk: ["Must be taken with a meal [FDA].", "CYP2C8 substrate [FDA]."],
  ind: { adult: ["Chronic HCV GT1b (± compensated cirrhosis); GT1a with ribavirin [FDA]."], paed: ["Not established [UNVERIFIED-KNOWLEDGE]."] },
  adult: [["GT1b", "VIEKIRA XR 3 tablets once daily with a meal, 12 weeks [FDA]."], ["GT1a no cirrhosis", "Plus ribavirin, 12 weeks [FDA]."], ["GT1a compensated cirrhosis", "Plus ribavirin, 24 weeks [FDA]."], ["Liver transplant (mild fibrosis)", "Plus ribavirin, 24 weeks [FDA]."]],
  paed: { tiers: ["Not established [UNVERIFIED-KNOWLEDGE]."], transition: "Adults.", calcNote: "Fixed combination." },
  adj: { hepatic: "Contraindicated in moderate–severe impairment [FDA]." },
  tox: { human: "—", animal: LD, manage: "Supportive [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Moderate–severe hepatic impairment [FDA].", "Drugs highly dependent on CYP3A; moderate/strong CYP3A inducers; strong CYP2C8 inducers or inhibitors [FDA].", "Ritonavir hypersensitivity (e.g. TEN, SJS) [FDA].", "Ribavirin contraindications when combined [FDA]."],
  ae: { common: ["Fatigue, nausea, itch, insomnia, asthenia (with ribavirin) [UNVERIFIED-KNOWLEDGE]."], serious: ["HBV reactivation (boxed) [FDA]", "Hepatic decompensation in cirrhosis [UNVERIFIED-KNOWLEDGE]", "ALT elevation with ethinylestradiol [UNVERIFIED-KNOWLEDGE]"] },
  monitor: ["HBV serology; signs of decompensation; LFTs in first 4 weeks [FDA]."],
  local: notBT(),
  calc: [],
  sources: [["FDA", "VIEKIRA XR (dasabuvir, ombitasvir, paritaprevir, ritonavir) ER tablets — NDA208624, label revised 2019-12 (Drugs@FDA)", "https://www.accessdata.fda.gov/drugsatfda_docs/label/2019/208624s008lbl.pdf"], NEML_SRC],
  dose: { tagline: "NS5B part of the ritonavir-boosted VIEKIRA regimen for HCV genotype 1 (discontinued) — 3 tablets daily with food, 12–24 weeks.",
    boxedTitle: "WARNING: RISK OF HEPATITIS B VIRUS REACTIVATION IN PATIENTS COINFECTED WITH HCV AND HBV", boxed: HBVBOX("VIEKIRA XR"),
    adult: [{ ind: "HCV GT1", text: "3 tablets daily × 12–24 wk." }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("estetrol", {
  inn: "Estetrol", atc: "G03AA18", cls: "Native fetal oestrogen (with drospirenone)",
  linked: ["drospirenone", "ethinylestradiol", "estradiol"],
  forms: ["NEXTSTELLIS: 24 tablets drospirenone 3 mg + estetrol 14.2 mg, then 4 inert [FDA]."],
  moa: "Oestrogen receptor agonist; with progestin suppresses ovulation [UNVERIFIED-KNOWLEDGE].",
  pk: ["—"],
  ind: { adult: ["Prevention of pregnancy (less effective if BMI ≥ 30) [FDA]."], paed: ["After menarche [UNVERIFIED-KNOWLEDGE]."] },
  adult: [["Contraception", "One tablet at the same time daily in blister order [FDA]."], ["After delivery", "Not before 4 weeks [FDA]."]],
  paed: { tiers: ["Post-menarche: as adults [UNVERIFIED-KNOWLEDGE]."], transition: "Same.", calcNote: "One tablet daily." },
  adj: { renal: "Contraindicated in renal impairment (drospirenone) [FDA].", hepatic: "Contraindicated in decompensated cirrhosis, acute hepatitis, liver tumours [FDA]." },
  tox: { human: "Nausea, withdrawal bleeding [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "—" },
  contra: ["High risk of arterial or venous thrombosis [FDA].", "Breast cancer (current/past) [FDA].", "Hepatic adenoma, HCC, acute hepatitis, decompensated cirrhosis [FDA].", "With ombitasvir/paritaprevir/ritonavir ± dasabuvir [FDA].", "Undiagnosed abnormal uterine bleeding [FDA].", "Renal impairment; adrenal insufficiency [FDA]."],
  ae: { common: ["Bleeding irregularities, mood change, headache, breast symptoms, dysmenorrhoea, acne, weight gain, low libido [FDA]."], serious: ["VTE/arterial thrombosis [FDA]", "Hyperkalaemia [FDA]", "Hypertension [FDA]"] },
  monitor: ["BP; potassium in first cycle if on K-raising drugs [FDA]."],
  local: notBT(),
  calc: [],
  sources: [["FDA", "NEXTSTELLIS (drospirenone and estetrol) tablets — NDA214154, label revised 2022-04 (Drugs@FDA)", "https://www.accessdata.fda.gov/drugsatfda_docs/label/2022/214154s002lbl.pdf"], NEML_SRC],
  dose: { tagline: "Oestrogen in the drospirenone/estetrol pill — one tablet daily (24 active + 4 inert).",
    boxedTitle: "WARNING: CIGARETTE SMOKING AND SERIOUS CARDIOVASCULAR EVENTS",
    boxed: "Cigarette smoking increases the risk of serious cardiovascular events from combined hormonal contraceptive (CHC) use. This risk increases with age, particularly in females over 35 years of age, and with the number of cigarettes smoked. For this reason, CHCs, including NEXTSTELLIS, are contraindicated in females who are over 35 years of age and smoke.",
    adult: [{ ind: "Contraception", text: "1 tablet daily." }],
    child: [{ ind: "Post-menarche", text: "As adults." }] }
});

FDB_M("dienogest", {
  inn: "Dienogest", atc: "G03DB08", cls: "Progestin (19-nortestosterone derivative)",
  linked: ["estradiol", "drospirenone", "norethisterone", "levonorgestrel"],
  forms: ["NATAZIA (with estradiol valerate) 28-day four-phase pack: EV 3 mg ×2; EV 2 mg/DNG 2 mg ×5; EV 2 mg/DNG 3 mg ×17; EV 1 mg ×2; inert ×2 [FDA].", "Dienogest 2 mg alone for endometriosis outside the US [UNVERIFIED-KNOWLEDGE]."],
  moa: "Progestogen with antiandrogenic activity; suppresses ovulation and endometrium [UNVERIFIED-KNOWLEDGE].",
  pk: ["—"],
  ind: { adult: ["Contraception; heavy menstrual bleeding without organic pathology in women choosing oral contraception [FDA]."], paed: ["After menarche [UNVERIFIED-KNOWLEDGE]."] },
  adult: [["Contraception / HMB", "One tablet daily at the same time in pack order; never delay > 12 h [FDA]."], ["Endometriosis (non-US)", "2 mg daily [UNVERIFIED-KNOWLEDGE]."]],
  paed: { tiers: ["Post-menarche: as adults [UNVERIFIED-KNOWLEDGE]."], transition: "Same.", calcNote: "One tablet daily." },
  adj: { hepatic: "Contraindicated in liver tumours or disease [FDA]." },
  tox: { human: "—", animal: LD, manage: "—" },
  contra: ["High risk of arterial or venous thrombosis (e.g. smoker > 35, DVT/PE, stroke, CAD, thrombogenic heart disease) [FDA].", "Breast or other oestrogen/progestin-sensitive cancer [UNVERIFIED-KNOWLEDGE].", "Liver tumours or liver disease [UNVERIFIED-KNOWLEDGE].", "Undiagnosed abnormal uterine bleeding [UNVERIFIED-KNOWLEDGE]."],
  ae: { common: ["Headache incl. migraine (13%), breast pain (7%), menstrual disorders (7%), nausea/vomiting (6%), acne, mood change, weight gain [FDA]."], serious: ["VTE/arterial thrombosis [FDA]"] },
  monitor: ["BP [UNVERIFIED-KNOWLEDGE]."],
  local: notBT(),
  calc: [],
  sources: [["FDA", "NATAZIA (estradiol valerate and estradiol valerate/dienogest) tablets — NDA022252, label revised 2024-06 (Drugs@FDA)", "https://www.accessdata.fda.gov/drugsatfda_docs/label/2024/022252s009lbl.pdf"], NEML_SRC],
  dose: { tagline: "Progestin in the four-phase estradiol valerate pill (contraception, heavy periods) — one tablet daily in pack order.",
    boxedTitle: "WARNING: CIGARETTE SMOKING AND SERIOUS CARDIOVASCULAR EVENTS",
    boxed: "Cigarette smoking increases the risk of serious cardiovascular events from combination oral contraceptives (COC) use. This risk increases with age, particularly in women over 35 years of age, and with the number of cigarettes smoked. For this reason, COCs should not be used by women who are over 35 years of age and smoke.",
    adult: [{ ind: "Contraception", text: "1 tablet daily." }],
    child: [{ ind: "Post-menarche", text: "As adults." }] }
});


})();
/* Brands (PharmEasy India, MedEx Bangladesh), 2026-12-10 */
(function(){ const B = {"dienogest":{"IN":[["Dinogest","Koye Pharmaceuticals Pvt Ltd","Dinogest 2Mg Strip Of 10 Tablets"],["Deinogesterol","Steris Healthcare","Deinogesterol 2Mg Strip Of 10 Tablets"],["Visanne","Bayer Pharmaceuticals Pvt Ltd","Visanne 2Mg Strip Of 28 Tablets"]],"BD":[["Dinogest","Nuvista Pharma PLC","2 mg"],["Neogest","Renata PLC","2 mg"],["Daizy","Square Pharmaceuticals PLC","2 mg"]],"src":["https://pharmeasy.in/online-medicine-order/dinogest-2mg-strip-of-10-tablets-193429","https://pharmeasy.in/online-medicine-order/deinogesterol-2mg-strip-of-10-tablets-4267137","https://pharmeasy.in/online-medicine-order/visanne-2mg-tab-28-s-191712","https://medex.com.bd/brands/19887/dinogest-2-mg-tablet","https://medex.com.bd/brands/19889/neogest-2-mg-tablet","https://medex.com.bd/brands/26182/daizy-2-mg-tablet"]}};
  Object.entries(B).forEach(([id,b]) => { if (window.FDB && window.FDB[id] && !((window.FDB[id].brands||{}).IN||[]).length) window.FDB[id].brands = b; }); })();
