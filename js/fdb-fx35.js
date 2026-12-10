/* Clinical Disease Guide — Drug monograph database, batch FX-35 (10 Dec 2026): ioxilan, samarium-153sm-lexidronam, cerivastatin, rofecoxib, valdecoxib.
   Remaining index drugs with current labels. Sources: FDA labels (DailyMed set IDs) unless tagged otherwise.
   Same rules as js/fdb-a2.js. Uses FDB_M from js/fdb-a2.js (must load after it). */
(function () { // FX-35 scope
const NEML_SRC = ["BT-NEML", "National Essential Medicines List 2025 — Ministry of Health, Bhutan", ""];
const ISMP_SRC = ["ISMP", "ISMP list of high-alert medications in acute care settings — ISMP/ECRI", "https://home.ecri.org/blogs/guidance-insights-tools/high-alert-medications-in-acute-care-settings"];
const CU_DM = id => "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=" + id;
const notBT = (alt) => ({ neml: "Not on the Bhutan NEML 2025 [BT-NEML]." + (alt ? " " + alt : ""), strengths: "Not available through the Bhutan formulary.", stg: "Not in Bhutan STG 2024 [BT-STG]." });
const LD = "Animal LD50: Not established in primary source. [NEP]";
const ADULT = { min_age_months: 216, max_age_months: null, min_weight_kg: null, max_weight_kg: null };
const pop = (a, b, w1, w2) => ({ min_age_months: a, max_age_months: b, min_weight_kg: w1, max_weight_kg: w2 });
const DISC = "Discontinued in the US — last FDA label shown; check local availability.";

FDB_M("ioxilan", {
  inn: "Ioxilan", atc: "V08AB12", cls: "Non-ionic low-osmolar iodinated contrast medium",
  linked: ["iohexol", "iopamidol", "iodixanol"],
  forms: ["Injection 300 and 350 mg iodine/mL, 50–150 mL bottles [FDA].", DISC],
  moa: "Iodine attenuates X-rays, opacifying vessels and organs [UNVERIFIED-KNOWLEDGE].",
  pk: ["Renal excretion [UNVERIFIED-KNOWLEDGE]."],
  ind: { adult: ["Intra-arterial: cerebral (300), coronary/LV, visceral, aortic, peripheral arteriography (350) [FDA].", "IV: excretory urography and contrast CT of head and body [FDA]."], paed: ["Not established [UNVERIFIED-KNOWLEDGE]."] },
  adult: [["All procedures", "Volume individualised to procedure, age, weight, vessel; maximum total iodine 86 g; hydrate before and after [FDA]."]],
  paed: { tiers: ["Not established [UNVERIFIED-KNOWLEDGE]."], transition: "Adults.", calcNote: "Contrast volume by procedure — no calculator." },
  adj: { renal: "Hydrate; use the lowest dose [FDA]." },
  tox: { human: "—", animal: LD, manage: "Supportive; dialysis removes iodinated contrast [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Not for intrathecal use [FDA]."],
  ae: { common: ["Headache, fever, injection-site haematoma, chills, nausea, dizziness, urticaria (each < few %) [FDA]."], serious: ["Inadvertent intrathecal use: death, seizures, cerebral haemorrhage, coma, paralysis [FDA]", "Anaphylactoid reactions [FDA]", "Contrast-associated kidney injury; thyroid dysfunction [UNVERIFIED-KNOWLEDGE]"] },
  monitor: ["Renal function in at-risk patients; observe for reactions [UNVERIFIED-KNOWLEDGE]."],
  local: notBT(),
  calc: [],
  sources: [["FDA", "OXILAN (ioxilan) injection — NDA020316, label 2017 (Drugs@FDA)", "https://www.accessdata.fda.gov/drugsatfda_docs/label/2017/020316s029lbl.pdf"], NEML_SRC],
  dose: { tagline: "Non-ionic iodinated contrast for angiography, urography and CT — volume per procedure, max 86 g iodine; never intrathecal.",
    adult: [{ ind: "Imaging", text: "Per procedure; ≤ 86 g iodine." }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("samarium-153sm-lexidronam", {
  inn: "Samarium (153Sm) lexidronam", atc: "V10BX02", cls: "Bone-seeking beta-emitting radiopharmaceutical (EDTMP)",
  linked: ["zoledronic-acid"],
  forms: ["Frozen injection 1850 MBq/mL (50 mCi/mL), 3 mL vial (150 mCi); thaw and use within 8 h [FDA]."],
  moa: "Phosphonate carrier concentrates Sm-153 at osteoblastic metastases; beta radiation relieves pain [UNVERIFIED-KNOWLEDGE].",
  pk: ["Urinary excretion of unbound activity [UNVERIFIED-KNOWLEDGE]."],
  ind: { adult: ["Pain from osteoblastic bone metastases that enhance on bone scan [FDA]."], paed: ["Not established [UNVERIFIED-KNOWLEDGE]."] },
  adult: [["Bone pain", "1.0 mCi/kg (37 MBq/kg) IV over 1 min via secure catheter, then saline flush [FDA]."], ["Hydration", "≥ 500 mL fluid before; void often after [FDA]."]],
  paed: { tiers: ["Not established [UNVERIFIED-KNOWLEDGE]."], transition: "Adults.", calcNote: "Activity measured by dose calibrator — no calculator." },
  adj: {},
  tox: { human: "Marrow suppression [FDA].", animal: LD, manage: "Supportive; transfusion [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Hypersensitivity to EDTMP or similar phosphonates [FDA]."],
  ae: { common: ["Pain flare within 72 h, nausea/vomiting, fall in Hb, leucopenia, thrombocytopenia [FDA]."], serious: ["Marrow suppression: WBC and platelets fall 40–50%, nadir 3–5 weeks, recover by 8 weeks [FDA]", "Bleeding, infection [FDA]"] },
  monitor: ["FBC weekly for ≥ 8 weeks [UNVERIFIED-KNOWLEDGE]."],
  local: notBT(),
  calc: [],
  sources: [["FDA", "QUADRAMET (samarium Sm 153 lexidronam) injection — NDA020570, label 2017 (Drugs@FDA)", "https://www.accessdata.fda.gov/drugsatfda_docs/label/2017/020570s008lbl.pdf"], NEML_SRC],
  dose: { tagline: "Radiopharmaceutical for painful osteoblastic bone metastases — 1 mCi/kg (37 MBq/kg) IV once; counts fall for 3–8 weeks.",
    adult: [{ ind: "Bone pain", text: "1.0 mCi/kg IV." }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("cerivastatin", {
  inn: "Cerivastatin", atc: "C10AA06", cls: "HMG-CoA reductase inhibitor (statin)",
  linked: ["atorvastatin", "rosuvastatin", "simvastatin", "gemfibrozil"],
  forms: ["Tablets 0.2, 0.3, 0.4, 0.8 mg [FDA].", "Withdrawn worldwide in 2001 (fatal rhabdomyolysis, mostly with gemfibrozil) [UNVERIFIED-KNOWLEDGE].", DISC],
  moa: "Inhibits HMG-CoA reductase [FDA].",
  pk: [">99% protein bound [FDA].", "With or without food [FDA]."],
  ind: { adult: ["Primary hypercholesterolaemia and mixed dyslipidaemia, with diet [FDA]."], paed: ["Not established [FDA]."] },
  adult: [["Hyperlipidaemia", "Start 0.4 mg once in the evening; range 0.2–0.8 mg; check lipids at 4 weeks [FDA]."], ["Kidney", "CrCl ≤ 60: start 0.2 or 0.3 mg [FDA]."], ["With resins", "Give ≥ 2 h after the resin [FDA]."]],
  paed: { tiers: ["Not established [FDA]."], transition: "Adults.", calcNote: "Fixed 0.4 mg; lower start with CrCl ≤ 60." },
  adj: { renal: "CrCl ≤ 60: start 0.2–0.3 mg [FDA]." },
  tox: { human: "—", animal: LD, manage: "Symptomatic; dialysis unlikely to help (> 99% bound) [FDA]." },
  contra: ["Active liver disease or persistent unexplained transaminase rise [FDA].", "With gemfibrozil (rhabdomyolysis) [FDA].", "Pregnancy and lactation [FDA].", "Hypersensitivity [UNVERIFIED-KNOWLEDGE]."],
  ae: { common: ["Headache, sore throat, rhinitis, arthralgia, myalgia, diarrhoea, rash [FDA]."], serious: ["Myopathy and rhabdomyolysis with renal failure [FDA]", "Raised transaminases [FDA]"] },
  monitor: ["LFTs; CK if muscle symptoms; lipids at 4 weeks [FDA]."],
  local: notBT(),
  calc: [
    { drug: "cerivastatin", indication_id: "lip", label: "Hyperlipidaemia — 0.4 mg once in the evening (range 0.2–0.8)", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 0.4, unit: "mg", per: "dose" }, interval_h: 24, caps: { max_single: 0.8, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "tablet", strength: 0.4, unit: "mg", whole: true }], rounding: "Whole tablets",
      renal: [{ crcl_min: 0, crcl_max: 60, action: "reduce_dose", set_value: 0.2, note: "CrCl ≤ 60: start 0.2 or 0.3 mg" }],
      flags: ["Never with gemfibrozil", "Withdrawn product"], sources: ["FDA"] }
  ],
  sources: [["FDA", "BAYCOL (cerivastatin sodium) tablets — NDA020740, label 2001 (Drugs@FDA)", "https://www.accessdata.fda.gov/drugsatfda_docs/label/2001/20740S18lbl.pdf"], NEML_SRC],
  dose: { tagline: "Statin withdrawn in 2001 for fatal rhabdomyolysis — 0.4 mg in the evening (0.2–0.8); never with gemfibrozil.",
    adult: [{ ind: "Hyperlipidaemia", text: "0.4 mg nocte.", calc: ["lip"] }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("rofecoxib", {
  inn: "Rofecoxib", atc: "M01AH02", cls: "Selective COX-2 inhibitor (NSAID)",
  linked: ["celecoxib", "etoricoxib", "valdecoxib", "meloxicam"],
  forms: ["Tablets 12.5, 25, 50 mg; oral suspension 12.5 mg/5 mL and 25 mg/5 mL [FDA].", "Withdrawn worldwide in 2004 (MI and stroke) [UNVERIFIED-KNOWLEDGE].", DISC],
  moa: "Selectively inhibits COX-2 [UNVERIFIED-KNOWLEDGE].",
  pk: ["—"],
  ind: { adult: ["Osteoarthritis; rheumatoid arthritis; acute pain; primary dysmenorrhoea; acute migraine [FDA]."], paed: ["Pauci-/polyarticular JRA, age ≥ 2 y and ≥ 10 kg [FDA]."] },
  adult: [["OA", "12.5 mg once daily; up to 25 mg [FDA]."], ["RA", "25 mg once daily (max) [FDA]."], ["Acute pain / dysmenorrhoea", "50 mg once daily; ≤ 5 days studied [FDA]."], ["Migraine", "25 mg, up to 50 mg once daily; ≤ 5 attacks a month [FDA]."], ["Moderate liver impairment", "Chronic max 12.5 mg daily [FDA]."]],
  paed: { tiers: ["JRA 2–11 y, 10 to < 42 kg: 0.6 mg/kg once daily, max 25 mg (suspension) [FDA].", "2–11 y ≥ 42 kg, or 12–17 y: 25 mg once daily [FDA]."], transition: "25 mg from 12 y.", calcNote: "0.6 mg/kg capped 25." },
  adj: { hepatic: "Child-Pugh 7–9: max 12.5 mg daily [FDA]." },
  tox: { human: "Lethargy, drowsiness, nausea, epigastric pain [FDA].", animal: LD, manage: "Supportive [FDA]." },
  contra: ["Hypersensitivity incl. serious skin reactions [FDA].", "Asthma, urticaria or allergy after aspirin/NSAIDs [FDA].", "CABG surgery setting [FDA]."],
  ae: { common: ["Children: upper abdominal pain, nasopharyngitis, diarrhoea, URTI, headache, rhinitis, rash [FDA]."], serious: ["MI, stroke (boxed) [FDA]", "GI bleeding, ulceration, perforation (boxed) [FDA]", "Hypertension, heart failure, kidney injury [UNVERIFIED-KNOWLEDGE]", "Anaphylaxis, serious skin reactions [FDA]"] },
  monitor: ["BP, renal function, GI symptoms [UNVERIFIED-KNOWLEDGE]."],
  local: notBT(),
  calc: [
    { drug: "rofecoxib", indication_id: "oa", label: "OA — 12.5–25 mg once daily", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 12.5, value_max: 25, unit: "mg", per: "dose" }, interval_h: 24, caps: { max_single: 25, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "tablet", strength: 12.5, unit: "mg", whole: true }], rounding: "Whole tablets", flags: ["Moderate liver impairment: max 12.5"], sources: ["FDA"] },
    { drug: "rofecoxib", indication_id: "ra", label: "RA — 25 mg once daily", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 25, unit: "mg", per: "dose" }, interval_h: 24, caps: { max_single: 25, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "tablet", strength: 25, unit: "mg", whole: true }], rounding: "Whole tablets", flags: [], sources: ["FDA"] },
    { drug: "rofecoxib", indication_id: "pain", label: "Acute pain / dysmenorrhoea — 50 mg once daily (≤ 5 days)", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 50, unit: "mg", per: "dose" }, interval_h: 24, caps: { max_single: 50, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "tablet", strength: 50, unit: "mg", whole: true }], rounding: "Whole tablets", flags: ["Not for chronic use"], sources: ["FDA"] },
    { drug: "rofecoxib", indication_id: "jra", label: "JRA 2–11 y — 0.6 mg/kg once daily (max 25 mg)", route: "PO", population: pop(24, 144, 10, null),
      basis: "mg_per_kg", dose: { value: 0.6, unit: "mg", per: "dose" }, interval_h: 24, caps: { max_single: 25, unit: "mg" }, weight_basis: "actual",
      formulations: [{ form: "suspension", strength: 2.5, unit: "mg/mL" }], rounding: "0.1 mL", flags: ["≥ 42 kg: 25 mg"], sources: ["FDA"] },
    { drug: "rofecoxib", indication_id: "jra12", label: "JRA 12–17 y — 25 mg once daily", route: "PO", population: pop(144, 216, null, null),
      basis: "fixed", dose: { value: 25, unit: "mg", per: "dose" }, interval_h: 24, caps: { max_single: 25, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "tablet", strength: 25, unit: "mg", whole: true }], rounding: "Whole tablets", flags: [], sources: ["FDA"] }
  ],
  sources: [["FDA", "VIOXX (rofecoxib) tablets and oral suspension — NDA021042/021052, label revised 2016 (Drugs@FDA)", "https://www.accessdata.fda.gov/drugsatfda_docs/label/2016/021042s033,021052s024lbl.pdf"], NEML_SRC],
  dose: { tagline: "COX-2 NSAID withdrawn in 2004 for heart attacks and strokes — 12.5–25 mg daily for arthritis, 50 mg for acute pain.",
    boxedTitle: "WARNING: RISK OF SERIOUS CARDIOVASCULAR AND GASTROINTESTINAL EVENTS",
    boxed: "Cardiovascular Thrombotic Events: Nonsteroidal anti-inflammatory drugs (NSAIDs) cause an increased risk of serious cardiovascular thrombotic events, including myocardial infarction and stroke, which can be fatal. This risk may occur early in treatment and may increase with duration of use. VIOXX is contraindicated in the setting of coronary artery bypass graft (CABG) surgery. Gastrointestinal Bleeding, Ulceration, and Perforation: NSAIDs cause an increased risk of serious gastrointestinal (GI) adverse events including bleeding, ulceration, and perforation of the stomach or intestines, which can be fatal. These events can occur at any time during use and without warning symptoms. Elderly patients and patients with a prior history of peptic ulcer disease and/or GI bleeding are at greater risk for serious GI events.",
    adult: [{ ind: "OA", text: "12.5–25 mg daily.", calc: ["oa"] }, { ind: "RA", text: "25 mg daily.", calc: ["ra"] }, { ind: "Acute pain", text: "50 mg daily ≤ 5 d.", calc: ["pain"] }],
    child: [{ ind: "JRA 2–11 y", text: "0.6 mg/kg, max 25.", calc: ["jra"] }, { ind: "JRA 12–17 y", text: "25 mg daily.", calc: ["jra12"] }] }
});

FDB_M("valdecoxib", {
  inn: "Valdecoxib", atc: "M01AH03", cls: "Selective COX-2 inhibitor (NSAID, sulfonamide)",
  linked: ["parecoxib", "celecoxib", "rofecoxib", "etoricoxib"],
  forms: ["Tablets 10 mg, 20 mg [FDA].", "Withdrawn in 2005 (skin reactions, CV risk) [UNVERIFIED-KNOWLEDGE].", DISC],
  moa: "Selectively inhibits COX-2; parecoxib is its IV prodrug [FDA].",
  pk: ["—"],
  ind: { adult: ["Osteoarthritis and adult RA; primary dysmenorrhoea [FDA]."], paed: ["Not evaluated under 18 y [FDA]."] },
  adult: [["OA / RA", "10 mg once daily [FDA]."], ["Dysmenorrhoea", "20 mg twice daily as needed [FDA]."]],
  paed: { tiers: ["Not evaluated [FDA]."], transition: "Adults.", calcNote: "Fixed." },
  adj: { renal: "Not recommended in advanced kidney disease [FDA]." },
  tox: { human: "—", animal: LD, manage: "Supportive [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Allergic-type reactions to sulfonamides [FDA].", "Hypersensitivity to valdecoxib [FDA].", "Asthma, urticaria or allergy after aspirin/NSAIDs [FDA].", "Post-operative pain immediately after CABG [FDA]."],
  ae: { common: ["Dyspepsia, abdominal pain, nausea, headache, oedema [UNVERIFIED-KNOWLEDGE]."], serious: ["TEN, SJS, erythema multiforme — some fatal, mostly in first 2 weeks (boxed) [FDA]", "GI bleeding, ulceration, perforation [FDA]", "CV events after CABG [FDA]", "Late-pregnancy ductus closure [FDA]"] },
  monitor: ["Skin; renal function [UNVERIFIED-KNOWLEDGE]."],
  local: notBT(),
  calc: [
    { drug: "valdecoxib", indication_id: "oa", label: "OA / RA — 10 mg once daily", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 10, unit: "mg", per: "dose" }, interval_h: 24, caps: { max_single: 10, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "tablet", strength: 10, unit: "mg", whole: true }], rounding: "Whole tablets", flags: ["Stop at first rash"], sources: ["FDA"] },
    { drug: "valdecoxib", indication_id: "dys", label: "Dysmenorrhoea — 20 mg twice daily as needed", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 20, unit: "mg", per: "dose" }, interval_h: 12, caps: { max_single: 20, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "tablet", strength: 20, unit: "mg", whole: true }], rounding: "Whole tablets", flags: ["Stop at first rash"], sources: ["FDA"] }
  ],
  sources: [["FDA", "BEXTRA (valdecoxib) tablets — NDA021341, label revised 2004-11 (Drugs@FDA)", "https://www.accessdata.fda.gov/drugsatfda_docs/label/2004/21341lbl.pdf"], NEML_SRC],
  dose: { tagline: "COX-2 NSAID withdrawn in 2005 for fatal skin reactions — 10 mg daily for arthritis, 20 mg BD for period pain.",
    boxedTitle: "Serious Skin Reactions",
    boxed: "Serious skin reactions (e.g., toxic epidermal necrolysis, Stevens-Johnson syndrome, and erythema multiforme) have been reported in patients receiving BEXTRA. Some of these reactions have resulted in death. Patients appear to be at higher risk for these events within the first 2 weeks of treatment, but these may occur at any time during treatment. The reported rate of these serious skin events appears to be greater for BEXTRA as compared to other COX-2 agents. BEXTRA should be discontinued at the first appearance of skin rash, mucosal lesions, or any other sign of hypersensitivity.",
    adult: [{ ind: "OA / RA", text: "10 mg daily.", calc: ["oa"] }, { ind: "Dysmenorrhoea", text: "20 mg BD prn.", calc: ["dys"] }],
    child: [{ ind: "—", text: "Not evaluated." }] }
});


})();
/* Brands (PharmEasy India, MedEx Bangladesh), 2026-12-10 */
(function(){ const B = {};
  Object.entries(B).forEach(([id,b]) => { if (window.FDB && window.FDB[id] && !((window.FDB[id].brands||{}).IN||[]).length) window.FDB[id].brands = b; }); })();
