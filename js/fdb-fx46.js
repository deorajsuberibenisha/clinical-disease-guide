/* Clinical Disease Guide — Drug monograph database, batch FX-46 (10 Dec 2026): diphenoxylate, hydroxyethylstarch, nandrolone, fluoxymesterone, ergoloid-mesylates.
   Remaining index drugs with current labels. Sources: FDA labels (DailyMed set IDs) unless tagged otherwise.
   Same rules as js/fdb-a2.js. Uses FDB_M from js/fdb-a2.js (must load after it). */
(function () { // FX-46 scope
const NEML_SRC = ["BT-NEML", "National Essential Medicines List 2025 — Ministry of Health, Bhutan", ""];
const ISMP_SRC = ["ISMP", "ISMP list of high-alert medications in acute care settings — ISMP/ECRI", "https://home.ecri.org/blogs/guidance-insights-tools/high-alert-medications-in-acute-care-settings"];
const CU_DM = id => "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=" + id;
const notBT = (alt) => ({ neml: "Not on the Bhutan NEML 2025 [BT-NEML]." + (alt ? " " + alt : ""), strengths: "Not available through the Bhutan formulary.", stg: "Not in Bhutan STG 2024 [BT-STG]." });
const LD = "Animal LD50: Not established in primary source. [NEP]";
const ADULT = { min_age_months: 216, max_age_months: null, min_weight_kg: null, max_weight_kg: null };
const pop = (a, b, w1, w2) => ({ min_age_months: a, max_age_months: b, min_weight_kg: w1, max_weight_kg: w2 });
const DISC = "Discontinued in the US — last FDA label shown; check local availability.";
const DM = (t, org, d, set) => ["FDA", t + " — " + org + ", DailyMed label " + d, "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=" + set];

FDB_M("diphenoxylate", {
  inn: "Diphenoxylate (with atropine)", atc: "A07DA01", cls: "Pethidine-related opioid antidiarrhoeal (US schedule V)",
  linked: ["loperamide", "atropine"],
  forms: ["Tablets diphenoxylate HCl 2.5 mg + atropine sulfate 0.025 mg (LOMOTIL) [FDA].", "Oral solution 2.5 mg + 0.025 mg per 5 mL [FDA]."],
  moa: "Slows gut motility by increasing segmentation; a sub-therapeutic dose of atropine discourages overdose [FDA].",
  pk: ["Hydrolysed to active difenoxin (diphenoxylic acid), t½ 12–14 h [FDA]."],
  ind: { adult: ["Adjunct in diarrhoea, ≥ 13 y [FDA]."], paed: ["Contraindicated < 6 y; not indicated in children [FDA]."] },
  adult: [["Diarrhoea (≥ 13 y)", "2 tablets (5 mg) four times daily, max 20 mg/day; reduce once controlled (often 2 tablets daily) [FDA]."], ["Chronic diarrhoea", "Stop if no improvement after 10 days at maximum dose [FDA]."], ["Rehydration", "Correct dehydration and electrolytes first [FDA]."]],
  paed: { tiers: ["< 6 y: contraindicated (respiratory/CNS depression, deaths) [FDA].", "6–12 y: not indicated [FDA]."], transition: "Adult dose from 13 y.", calcNote: "Fixed 5 mg QDS from 13 y." },
  adj: { hepatic: "Caution — may precipitate hepatic coma in cirrhosis [UNVERIFIED-KNOWLEDGE]." },
  tox: { human: "Respiratory depression (may be delayed up to 30 h), atropinism, coma [FDA].", animal: LD, manage: "Naloxone (repeat — longer-acting drug); observe ≥ 48 h [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Children < 6 y [FDA].", "Diarrhoea from C. difficile or enterotoxin-producing bacteria [FDA].", "Obstructive jaundice [FDA].", "Hypersensitivity to diphenoxylate or atropine [FDA]."],
  ae: { common: ["Dizziness, drowsiness, nausea, abdominal discomfort, dry mouth [FDA]."], serious: ["Respiratory depression and coma in young children [FDA]", "Toxic megacolon in ulcerative colitis [UNVERIFIED-KNOWLEDGE]", "Atropinism: hyperthermia, tachycardia, urinary retention, flushing (esp. Down syndrome) [FDA]"] },
  monitor: ["Hydration; abdominal distension; stop if no response [FDA]."],
  local: notBT(),
  calc: [
    { drug: "diphenoxylate", indication_id: "diarr", label: "Diarrhoea (≥ 13 y) — 5 mg four times daily (max 20 mg/day)", route: "PO", population: pop(156, null, null, null),
      basis: "fixed", dose: { value: 5, unit: "mg", per: "dose" }, interval_h: 6, caps: { max_daily: 20, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "tablet", strength: 2.5, unit: "mg", whole: true }], rounding: "Whole tablets", flags: ["Reduce once controlled", "Never under 6 y"], sources: ["FDA"] }
  ],
  sources: [DM("LOMOTIL (diphenoxylate HCl and atropine sulfate) tablets", "Pfizer", "2026-02", "f170584a-1072-4fd7-b1dc-6756703483b9"), NEML_SRC],
  dose: { tagline: "Opioid antidiarrhoeal with atropine (≥ 13 y) — 2 tablets four times daily, max 20 mg/day; never under 6 years.",
    adult: [{ ind: "Diarrhoea", text: "5 mg QDS, max 20 mg/day.", calc: ["diarr"] }],
    child: [{ ind: "< 13 y", text: "Not indicated; contraindicated < 6 y." }] }
});

FDB_M("hydroxyethylstarch", {
  inn: "Hydroxyethyl starch (hetastarch 6%)", atc: "B05AA07", cls: "Synthetic colloid plasma expander",
  linked: ["albumin-human", "dextran", "sodium-chloride"],
  forms: ["6% hetastarch in 0.9% sodium chloride, 500 mL [FDA]."],
  moa: "Colloid that holds fluid in the circulation [UNVERIFIED-KNOWLEDGE].",
  pk: ["Renal and reticuloendothelial clearance; tissue storage [UNVERIFIED-KNOWLEDGE]."],
  ind: { adult: ["Hypovolaemia needing plasma expansion only where adequate alternatives are unavailable; not a substitute for blood [FDA].", "Adjunct in leukapheresis [FDA]."], paed: ["Not established [FDA]."] },
  adult: [["Hypovolaemia", "Usually 500–1,000 mL IV; > 1,500 mL/day (≈ 20 mL/kg) usually not needed [FDA]."], ["Leukapheresis", "250–700 mL with citrate added to the input line (1:8–1:13 to whole blood) [FDA]."]],
  paed: { tiers: ["Not established [FDA]."], transition: "Adults.", calcNote: "Volume dosing — no calculator." },
  adj: { renal: "Avoid in pre-existing renal dysfunction; stop at first sign of kidney injury [FDA]." },
  tox: { human: "Circulatory overload, bleeding [FDA].", animal: LD, manage: "Stop; diuretics; blood products [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Do not use unless adequate alternative treatment is unavailable [FDA]."],
  ae: { common: ["Hypersensitivity, coagulopathy, haemodilution, circulatory overload, metabolic acidosis [FDA]."], serious: ["Mortality and AKI in critically ill, sepsis, surgical and trauma patients (boxed) [FDA]", "Coagulopathy and bleeding (boxed) [FDA]", "Pruritus (tissue storage) [UNVERIFIED-KNOWLEDGE]"] },
  monitor: ["Renal function for ≥ 90 days; coagulation; fluid status [FDA]."],
  local: notBT(),
  calc: [],
  sources: [DM("6% Hetastarch in 0.9% Sodium Chloride Injection", "Hospira", "2026-04", "d64f961a-3e1f-4b04-cf83-604474af2775"), NEML_SRC],
  dose: { tagline: "Starch colloid — last resort for hypovolaemia only when alternatives are unavailable; 500–1,000 mL.",
    boxedTitle: "WARNING: MORTALITY; KIDNEY INJURY; COAGULOPATHY",
    boxed: "Use of hydroxyethyl starch (HES) products, including 6% Hetastarch in 0.9% Sodium Chloride Injection, increases risk of: mortality; kidney injury; coagulopathy. DO NOT use HES products, including 6% Hetastarch in 0.9% Sodium Chloride Injection, unless adequate alternative treatment is unavailable.",
    adult: [{ ind: "Hypovolaemia", text: "500–1,000 mL IV." }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("nandrolone", {
  inn: "Nandrolone (decanoate)", atc: "A14AB01", cls: "Anabolic–androgenic steroid (US schedule III)",
  linked: ["oxandrolone", "testosterone", "epoetin-alfa"],
  forms: ["Injection (decanoate in oil) 100 mg/mL multi-dose, 200 mg/mL single-dose [FDA].", DISC],
  moa: "Androgen receptor agonist; stimulates erythropoiesis and protein anabolism [UNVERIFIED-KNOWLEDGE].",
  pk: ["Deep IM depot (gluteal) [FDA]."],
  ind: { adult: ["Anaemia of renal insufficiency [FDA]."], paed: ["2–13 y (renal anaemia) [FDA]."] },
  adult: [["Renal anaemia — women", "50–100 mg IM weekly [FDA]."], ["Renal anaemia — men", "100–200 mg IM weekly [FDA]."], ["Duration", "Stop if no haematological improvement in 6 months; intermittent if possible; ensure iron [FDA]."]],
  paed: { tiers: ["2–13 y: average 25–50 mg IM every 3–4 weeks [FDA]."], transition: "Adult dose from 14 y.", calcNote: "Fixed doses." },
  adj: { hepatic: "Peliosis hepatis, tumours — avoid in liver disease [FDA]." },
  tox: { human: "Virilisation, cholestasis [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "Stop [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Male breast cancer; known or suspected prostate cancer [FDA].", "Female breast cancer with hypercalcaemia [FDA].", "Pregnancy [FDA].", "Nephrosis or nephrotic phase of nephritis [FDA]."],
  ae: { common: ["Virilisation (acne, hirsutism, voice deepening, clitoromegaly), oedema, menstrual change [UNVERIFIED-KNOWLEDGE]."], serious: ["Peliosis hepatis; liver tumours [FDA]", "Adverse lipids (↓HDL, ↑LDL) [FDA]", "Hypercalcaemia in breast cancer [FDA]", "Premature epiphyseal closure in children [UNVERIFIED-KNOWLEDGE]"] },
  monitor: ["Hb, LFTs, lipids, calcium; bone age (X-ray every 6 months) in children [UNVERIFIED-KNOWLEDGE]."],
  local: notBT(),
  calc: [
    { drug: "nandrolone", indication_id: "men", label: "Renal anaemia (men) — 100–200 mg IM weekly", route: "IM", population: ADULT,
      basis: "fixed", dose: { value: 100, value_max: 200, unit: "mg", per: "dose" }, interval_h: 168, caps: { max_single: 200, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "vial", strength: 100, unit: "mg/mL" }], rounding: "0.1 mL", flags: ["Women: 50–100 mg weekly", "Stop if no response in 6 months"], sources: ["FDA"] },
    { drug: "nandrolone", indication_id: "women", label: "Renal anaemia (women) — 50–100 mg IM weekly", route: "IM", population: ADULT,
      basis: "fixed", dose: { value: 50, value_max: 100, unit: "mg", per: "dose" }, interval_h: 168, caps: { max_single: 100, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "vial", strength: 100, unit: "mg/mL" }], rounding: "0.1 mL", flags: ["Watch for virilisation"], sources: ["FDA"] },
    { drug: "nandrolone", indication_id: "child", label: "Child 2–13 y — 25–50 mg IM every 3–4 weeks", route: "IM", population: pop(24, 168, null, null),
      basis: "fixed", dose: { value: 25, value_max: 50, unit: "mg", per: "dose" }, interval_h: 504, caps: { max_single: 50, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "vial", strength: 100, unit: "mg/mL" }], rounding: "0.05 mL", flags: ["Every 3–4 weeks", "Monitor bone age"], sources: ["FDA"] }
  ],
  sources: [DM("Nandrolone Decanoate Injection USP", "Watson Laboratories", "2007-02", "a586b484-1b46-40b9-9508-fd28002ad383"), NEML_SRC],
  dose: { tagline: "Anabolic steroid for anaemia of kidney disease — 50–100 mg (women) or 100–200 mg (men) IM weekly.",
    boxedTitle: "WARNINGS",
    boxed: "PELIOSIS HEPATIS, A CONDITION IN WHICH LIVER AND SOMETIMES SPLENIC TISSUE IS REPLACED WITH BLOOD-FILLED CYSTS, HAS BEEN REPORTED IN PATIENTS RECEIVING ANDROGENIC ANABOLIC STEROID THERAPY. THESE CYSTS ARE SOMETIMES PRESENT WITH MINIMAL HEPATIC DYSFUNCTION, BUT AT OTHER TIMES THEY HAVE BEEN ASSOCIATED WITH LIVER FAILURE. THEY ARE OFTEN NOT RECOGNIZED UNTIL LIFE-THREATENING LIVER FAILURE OR INTRA-ABDOMINAL HEMORRHAGE DEVELOPS. WITHDRAWAL OF DRUG USUALLY RESULTS IN COMPLETE DISAPPEARANCE OF LESIONS. LIVER CELL TUMORS ARE ALSO REPORTED. MOST OFTEN THESE TUMORS ARE BENIGN AND ANDROGEN-DEPENDENT, BUT FATAL MALIGNANT TUMORS HAVE BEEN REPORTED. WITHDRAWAL OF DRUG OFTEN RESULTS IN REGRESSION OR CESSATION OF PROGRESSION OF THE TUMOR. HOWEVER, HEPATIC TUMORS ASSOCIATED WITH ANDROGENS OR ANABOLIC STEROIDS ARE MUCH MORE VASCULAR THAN OTHER HEPATIC TUMORS AND MAY BE SILENT UNTIL LIFE-THREATENING INTRA-ABDOMINAL HEMORRHAGE DEVELOPS. BLOOD LIPID CHANGES THAT ARE KNOWN TO BE ASSOCIATED WITH INCREASED RISK OF ATHEROSCLEROSIS ARE SEEN IN PATIENTS TREATED WITH ANDROGENS AND ANABOLIC STEROIDS. THESE CHANGES INCLUDE DECREASED HIGH-DENSITY LIPOPROTEIN AND SOMETIMES INCREASED LOW-DENSITY LIPOPROTEIN. THE CHANGES MAY BE VERY MARKED AND COULD HAVE A SERIOUS IMPACT ON THE RISK OF ATHEROSCLEROSIS AND CORONARY ARTERY DISEASE.",
    adult: [{ ind: "Renal anaemia", text: "50–200 mg IM weekly by sex.", calc: ["men", "women"] }],
    child: [{ ind: "2–13 y", text: "25–50 mg every 3–4 wk.", calc: ["child"] }] }
});

FDB_M("fluoxymesterone", {
  inn: "Fluoxymesterone", atc: "G03BA01", cls: "Oral 17α-alkylated androgen (US schedule III)",
  linked: ["methyltestosterone", "testosterone", "tamoxifen"],
  forms: ["Tablets 2, 5, 10 mg (scored) [FDA].", DISC],
  moa: "Androgen receptor agonist [UNVERIFIED-KNOWLEDGE].",
  pk: ["t½ ≈ 9.2 h; give in divided doses for breast cancer [FDA]."],
  ind: { adult: ["Male hypogonadism (primary or hypogonadotropic) [FDA].", "Palliation of androgen-responsive breast cancer 1–5 years postmenopause [FDA]."], paed: ["Delayed puberty (established) [FDA]."] },
  adult: [["Male hypogonadism", "5–20 mg daily, single or divided [FDA]."], ["Breast cancer (palliative)", "10–40 mg daily in divided doses; continue ≥ 3 months to judge response [FDA]."]],
  paed: { tiers: ["Delayed puberty: low dose, short course (4–6 months), bone-age monitoring [FDA]."], transition: "Adults.", calcNote: "Fixed doses." },
  adj: { hepatic: "Contraindicated in serious hepatic disease [FDA].", renal: "Contraindicated in serious renal disease [FDA]." },
  tox: { human: "—", animal: LD, manage: "—" },
  contra: ["Hypersensitivity [FDA].", "Male breast or prostate cancer [FDA].", "Pregnancy [FDA].", "Serious cardiac, hepatic or renal disease [FDA]."],
  ae: { common: ["Acne, virilisation in women, oedema, gynaecomastia, priapism (excess dose) [UNVERIFIED-KNOWLEDGE]."], serious: ["Hepatic adenoma, HCC, peliosis hepatis (17α-alkyl) [FDA]", "Cholestatic hepatitis/jaundice [FDA]", "Hypercalcaemia in breast cancer [FDA]", "Oligospermia; amenorrhoea [FDA]"] },
  monitor: ["LFTs, Hb/haematocrit, calcium (breast cancer), bone age in adolescents [FDA]."],
  local: notBT(),
  calc: [
    { drug: "fluoxymesterone", indication_id: "hypog", label: "Male hypogonadism — 5–20 mg once daily", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 5, value_max: 20, unit: "mg", per: "dose" }, interval_h: 24, caps: { max_daily: 20, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "tablet", strength: 5, unit: "mg" }], rounding: "Half tablets", flags: ["Priapism = excess dose"], sources: ["FDA"] },
    { drug: "fluoxymesterone", indication_id: "breast", label: "Breast cancer — 5–20 mg twice daily (10–40 mg/day)", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 5, value_max: 20, unit: "mg", per: "dose" }, interval_h: 12, caps: { max_daily: 40, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "tablet", strength: 5, unit: "mg" }], rounding: "Half tablets", flags: ["Divided doses", "Check calcium"], sources: ["FDA"] }
  ],
  sources: [DM("HALOTESTIN (fluoxymesterone) tablets", "Pharmacia & Upjohn", "2006-02", "09bafc2d-1893-4618-86dc-e9403407cd41"), NEML_SRC],
  dose: { tagline: "Potent oral androgen (discontinued) — hypogonadism 5–20 mg/day; breast cancer 10–40 mg/day divided.",
    adult: [{ ind: "Hypogonadism", text: "5–20 mg daily.", calc: ["hypog", "breast"] }],
    child: [{ ind: "Delayed puberty", text: "Low dose, ≤ 6 months." }] }
});

FDB_M("ergoloid-mesylates", {
  inn: "Ergoloid mesylates (co-dergocrine)", atc: "C04AE01", cls: "Dihydrogenated ergot alkaloid mixture",
  linked: ["donepezil", "memantine"],
  forms: ["Tablets 1 mg [FDA]."],
  moa: "Mixed dopaminergic/serotonergic/α-adrenergic effects; mechanism in cognition unclear [UNVERIFIED-KNOWLEDGE].",
  pk: ["—"],
  ind: { adult: ["Idiopathic decline in mental capacity in people over 60 (symptomatic) [FDA]."], paed: ["Not indicated [UNVERIFIED-KNOWLEDGE]."] },
  adult: [["Cognitive decline (> 60 y)", "1 mg three times daily; benefit gradual, 3–4 weeks [FDA]."]],
  paed: { tiers: ["Not indicated [UNVERIFIED-KNOWLEDGE]."], transition: "Adults.", calcNote: "1 mg TDS." },
  adj: {},
  tox: { human: "Nausea, hypotension, headache [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "Supportive [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Hypersensitivity [FDA].", "Psychosis, acute or chronic [FDA]."],
  ae: { common: ["Transient nausea, gastric upset [FDA]."], serious: ["Fibrosis with ergot derivatives (rare) [UNVERIFIED-KNOWLEDGE]"] },
  monitor: ["Reassess diagnosis and benefit regularly [FDA]."],
  local: notBT(),
  calc: [
    { drug: "ergoloid-mesylates", indication_id: "cog", label: "Cognitive decline — 1 mg three times daily", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 1, unit: "mg", per: "dose" }, interval_h: 8, caps: { max_daily: 3, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "tablet", strength: 1, unit: "mg", whole: true }], rounding: "Whole tablets", flags: ["For people > 60 y", "Review at 3–4 weeks"], sources: ["FDA"] }
  ],
  sources: [DM("Ergoloid Mesylates Tablets USP 1 mg", "Sun Pharmaceutical (Carilion)", "2016-08", "1344cf98-7d79-4ab4-9a63-2e632d9afbd4"), NEML_SRC],
  dose: { tagline: "Old ergot mixture for age-related cognitive decline (> 60 y) — 1 mg three times daily.",
    adult: [{ ind: "Cognitive decline", text: "1 mg TDS.", calc: ["cog"] }],
    child: [{ ind: "—", text: "Not indicated." }] }
});


})();
/* Brands (PharmEasy India, MedEx Bangladesh), 2026-12-10 */
(function(){ const B = {"nandrolone":{"IN":[["Deca Durabolin","Zydus Healthcare Limited","Deca Durabolin 50Mg Ampoule Of 1Ml Injection"],["Durabolin","Zydus Healthcare Limited","Durabolin 25Mg Ampoule Of 1Ml Injection"],["Radidec","Radius Healthcare","Radidec 25 Box Of 1 Injection"]],"BD":[["Decabolon","Techno Drugs Ltd","50 mg/ml"],["Deca-Durabolin","Nuvista Pharma PLC","50 mg/ml"],["Nandron","Renata PLC","50 mg/ml"]],"src":["https://pharmeasy.in/online-medicine-order/deca-durabolin-50mg-inj-42916","https://pharmeasy.in/online-medicine-order/durabolin-25mg-injection-44614","https://pharmeasy.in/online-medicine-order/radidec-25-box-of-1-injection-4376476","https://medex.com.bd/brands/5946/decabolon-50-mg-im-injection","https://medex.com.bd/brands/5947/deca-durabolin-50-mg-im-injection","https://medex.com.bd/brands/5949/nandron-50-mg-im-injection"]}};
  Object.entries(B).forEach(([id,b]) => { if (window.FDB && window.FDB[id] && !((window.FDB[id].brands||{}).IN||[]).length) window.FDB[id].brands = b; }); })();
