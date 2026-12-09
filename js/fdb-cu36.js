/* Clinical Disease Guide — Drug monograph database, batch CU-36 (10 Dec 2026): acenocoumarol, chloral hydrate, pivmecillinam, povidone-iodine.
   Common non-US drugs: UK SmPCs (eMC); povidone-iodine skin antiseptic from the US OTC label.
   Same rules as js/fdb-a2.js. Uses FDB_M from js/fdb-a2.js (must load after it). */
(function () { // CU-36 scope
const NEML_SRC = ["BT-NEML", "National Essential Medicines List 2025 — Ministry of Health, Bhutan", ""];
const ISMP_SRC = ["ISMP", "ISMP list of high-alert medications in acute care settings — ISMP/ECRI", "https://home.ecri.org/blogs/guidance-insights-tools/high-alert-medications-in-acute-care-settings"];
const EMC = id => "https://www.medicines.org.uk/emc/product/" + id + "/smpc";
const CU_DM = id => "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=" + id;
const notBT = (alt) => ({ neml: "Not on the Bhutan NEML 2025 [BT-NEML]." + (alt ? " " + alt : ""), strengths: "Not available through the Bhutan formulary.", stg: "Not in Bhutan STG 2024 [BT-STG]." });
const LD = "Animal LD50: Not established in primary source. [NEP]";
const ADULT = { min_age_months: 216, max_age_months: null, min_weight_kg: null, max_weight_kg: null };
const pop = (a, b, w1, w2) => ({ min_age_months: a, max_age_months: b, min_weight_kg: w1, max_weight_kg: w2 });

FDB_M("acenocoumarol", {
  inn: "Acenocoumarol", atc: "B01AA07", cls: "Coumarin vitamin K antagonist (oral anticoagulant)", risk: "High-alert medication (anticoagulant) [ISMP]",
  linked: ["warfarin", "heparin", "phytomenadione"],
  forms: ["Tablets 1 mg (Sinthrome) [UK-SmPC]."],
  moa: "Blocks vitamin K-dependent carboxylation of factors II, VII, IX and X [UK-SmPC].",
  pk: ["Plasma half-life 8–11 h — shorter than warfarin [UK-SmPC].", "Once daily [UK-SmPC]."],
  ind: { adult: ["Treatment and prevention of thromboembolic disease [UK-SmPC]."], paed: ["Limited experience — caution, more INR checks [UK-SmPC]."] },
  adult: [["Start", "2–4 mg once daily without loading; or 6 mg day 1 then 4 mg day 2 [UK-SmPC]."], ["Maintenance", "Usually 1–8 mg daily by INR; target INR generally 2.0–3.5 [UK-SmPC]."], ["Elderly, liver disease, heart failure, malnourished", "Lower doses [UK-SmPC]."], ["INR checks", "Daily in hospital from the 2nd–3rd dose until stable; then at least monthly [UK-SmPC]."]],
  paed: { tiers: ["Limited experience; caution and frequent INR [UK-SmPC]."], transition: "Specialist.", calcNote: "Fixed start; then INR-guided." },
  adj: { renal: "Contraindicated in severe renal impairment; caution mild–moderate [UK-SmPC].", hepatic: "Contraindicated in severe hepatic impairment [UK-SmPC].", other: "Many interactions — check INR (e.g. twice weekly) when starting/stopping any drug [UK-SmPC]. Avoid IM injections [UK-SmPC]." },
  tox: { human: "Bleeding 1–5 days after ingestion: nose, gums, GI, urine, joints; very high INR [UK-SmPC].", animal: LD, manage: "Activated charcoal/cholestyramine considered; vitamin K1; severe bleeding — prothrombin complex concentrate, FFP or whole blood [UK-SmPC]." },
  contra: ["Hypersensitivity to coumarins; pregnancy [UK-SmPC].", "Unsupervised patients unable to co-operate (dementia, alcoholism, psychiatric illness) [UK-SmPC].", "Bleeding disorders; recent CNS/eye or extensive surgery; peptic ulcer or GI/GU/respiratory bleeding; cerebral haemorrhage [UK-SmPC].", "Acute pericarditis, pericardial effusion, infective endocarditis; severe hypertension [UK-SmPC].", "Severe liver or kidney impairment; increased fibrinolysis [UK-SmPC]."],
  ae: { common: ["Bleeding [UK-SmPC]."], serious: ["Major or intracranial haemorrhage [UNVERIFIED-KNOWLEDGE]", "Skin necrosis (rare) [UNVERIFIED-KNOWLEDGE]"] },
  monitor: ["PT/INR regularly — at least monthly once stable [UK-SmPC]."],
  local: notBT("Warfarin is the NEML vitamin K antagonist."),
  calc: [
    { drug: "acenocoumarol", indication_id: "adult", label: "Start — 2–4 mg once daily (then by INR)", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 2, value_max: 4, unit: "mg", per: "dose" }, interval_h: 24, caps: { max_single: 4, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "tablet", strength: 1, unit: "mg", whole: true }], rounding: "Whole 1 mg tablets",
      renal: [{ crcl_min: 0, crcl_max: 29.999, action: "avoid", note: "Severe renal impairment: contraindicated" }],
      flags: ["Optional loading 6 mg then 4 mg", "Maintenance 1–8 mg by INR", "Elderly/liver disease: lower"], sources: ["UK-SmPC"] }
  ],
  sources: [["UK-SmPC", "Sinthrome (acenocoumarol) 1 mg tablets — SmPC, eMC product 2058, revised Jun 2025", EMC(2058)], ISMP_SRC, NEML_SRC],
  dose: { tagline: "Short-half-life coumarin anticoagulant — start 2–4 mg daily, then 1–8 mg by INR (target usually 2–3.5).",
    adult: [{ ind: "Thromboembolism", text: "2–4 mg daily to start; INR-guided.", calc: ["adult"] }],
    child: [{ ind: "—", text: "Limited experience; specialist." }] }
});

FDB_M("chloral-hydrate", {
  inn: "Chloral hydrate", atc: "N05CC01", cls: "Sedative-hypnotic (trichloroethanol prodrug)", risk: "Standard",
  linked: ["melatonin", "promethazine"],
  forms: ["Oral solution 143 mg/5 mL [UK-SmPC]."],
  moa: "Converted to trichloroethanol, a CNS depressant [UK-SmPC].",
  pk: ["Single dose 15–30 min before bed with water or milk [UK-SmPC]."],
  ind: { adult: ["Short-term (max 2 weeks) severe insomnia when other treatments have failed [UK-SmPC]."], paed: ["≥ 2 y with neurodevelopmental disorder and severe insomnia, specialist supervision only [UK-SmPC]."] },
  adult: [["Insomnia (≥ 12 y)", "430–860 mg (15–30 mL) at bedtime; max 2 g per dose [UK-SmPC]."], ["Duration", "Max 2 weeks; taper after prolonged use; no repeat courses without specialist review [UK-SmPC]."], ["Frail elderly / liver impairment", "Consider lower dose [UK-SmPC]."]],
  paed: { tiers: ["2–11 y: 30–50 mg/kg at bedtime, max 1 g per dose [UK-SmPC].", "≥ 12 y: as adults [UK-SmPC].", "Under 2 y: do not use [UK-SmPC]."], transition: "Adult dose from 12.", calcNote: "30–50 mg/kg, max 1 g." },
  adj: { renal: "Contraindicated in severe renal impairment [UK-SmPC].", hepatic: "Contraindicated in severe hepatic impairment [UK-SmPC].", other: "Abuse and dependence risk rises with duration [UK-SmPC]." },
  tox: { human: "Respiratory depression, arrhythmias, hypothermia, pinpoint pupils, hypotension, coma; gastric necrosis; 4 g can cause serious problems, 10 g can be fatal [UK-SmPC].", animal: LD, manage: "Supportive; haemodialysis/haemoperfusion clears trichloroethanol [UK-SmPC]." },
  contra: ["Hypersensitivity [UK-SmPC].", "Severe liver, kidney or heart disease [UK-SmPC].", "Active gastritis, oesophagitis, peptic ulcer [UK-SmPC].", "Acute porphyria [UK-SmPC]."],
  ae: { common: ["Gastric irritation, nausea, drowsiness, headache [UNVERIFIED-KNOWLEDGE]."], serious: ["Respiratory depression with other sedatives [UNVERIFIED-KNOWLEDGE]", "Arrhythmias [UK-SmPC]", "Dependence [UK-SmPC]"] },
  monitor: ["Breathing and sedation, especially in children [UNVERIFIED-KNOWLEDGE]."],
  local: notBT("Procedural sedation use is local practice."),
  calc: [
    { drug: "chloral-hydrate", indication_id: "adult", label: "Insomnia (≥ 12 y) — 430–860 mg at bedtime", route: "PO", population: pop(144, null, null, null),
      basis: "fixed", dose: { value: 430, value_max: 860, unit: "mg", per: "dose" }, interval_h: 24, caps: { max_single: 2000, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "oral solution", strength: 28.6, unit: "mg/mL" }], rounding: "15–30 mL",
      renal: [{ crcl_min: 0, crcl_max: 29.999, action: "avoid", note: "Severe renal impairment: contraindicated" }],
      flags: ["Max 2 g per dose", "Max 2 weeks"], sources: ["UK-SmPC"] },
    { drug: "chloral-hydrate", indication_id: "child", label: "Child 2–11 y — 30–50 mg/kg at bedtime (max 1 g)", route: "PO", population: pop(24, 143, null, null),
      basis: "mg_per_kg", dose: { value: 30, value_max: 50, unit: "mg", per: "dose" }, interval_h: 24, caps: { max_single: 1000, unit: "mg" }, weight_basis: "actual",
      formulations: [{ form: "oral solution", strength: 28.6, unit: "mg/mL" }], rounding: "0.1 mL",
      renal: [{ crcl_min: 0, crcl_max: 29.999, action: "avoid", note: "Severe renal impairment: contraindicated" }],
      flags: ["Specialist only", "Max 2 weeks", "Not under 2 y"], sources: ["UK-SmPC"] }
  ],
  sources: [["UK-SmPC", "Chloral hydrate 143 mg/5 mL oral solution — SmPC, eMC product 8136, revised 31 Oct 2025", EMC(8136)], NEML_SRC],
  dose: { tagline: "Short-term hypnotic — 430–860 mg at bedtime (child 2–11 y 30–50 mg/kg, max 1 g); max 2 weeks.",
    adult: [{ ind: "Insomnia", text: "430–860 mg at night; max 2 g.", calc: ["adult"] }],
    child: [{ ind: "2–11 y", text: "30–50 mg/kg, max 1 g.", calc: ["child"] }] }
});

FDB_M("pivmecillinam", {
  inn: "Pivmecillinam", atc: "J01CA08", cls: "Amidinopenicillin (prodrug of mecillinam)", risk: "Standard",
  linked: ["nitrofurantoin", "trimethoprim", "fosfomycin", "cefalexin"],
  forms: ["Tablets 200 mg (as hydrochloride) [UK-SmPC]."],
  moa: "Mecillinam binds penicillin-binding protein 2 of gram-negative bacteria [UNVERIFIED-KNOWLEDGE].",
  pk: ["Take with or right after a meal, with at least half a glass of fluid [UK-SmPC]."],
  ind: { adult: ["Urinary tract infections; salmonellosis (enteric fever, carriers) [UK-SmPC]."], paed: ["Same; weight-based under 40 kg [UK-SmPC]."] },
  adult: [["Acute uncomplicated cystitis", "400 mg first, then 200 mg three times daily — 10 tablets over 3 days [UK-SmPC]."], ["Pregnancy cystitis", "Same pattern for 7 days — 22 tablets [UK-SmPC]."], ["Chronic/recurrent bacteriuria", "400 mg three to four times daily [UK-SmPC]."], ["Enteric fever", "1.2–2.4 g daily for 14 days (carriers 2–4 weeks) [UK-SmPC]."]],
  paed: { tiers: ["> 40 kg: as adults [UK-SmPC].", "< 40 kg: UTI 20–40 mg/kg/day in 3–4 doses; salmonellosis 30–60 mg/kg/day in 3–4 doses [UK-SmPC]."], transition: "Adult dose at 40 kg.", calcNote: "mg/kg/day ÷ 3." },
  adj: { other: "Avoid in carnitine deficiency and long courses (pivalate lowers carnitine) [UNVERIFIED-KNOWLEDGE]." },
  tox: { human: "Nausea, vomiting, abdominal pain, diarrhoea [UK-SmPC].", animal: LD, manage: "Symptomatic [UK-SmPC]." },
  contra: ["Hypersensitivity to pivmecillinam or penicillins [UK-SmPC].", "Oesophageal strictures, GI obstruction, carnitine deficiency [UNVERIFIED-KNOWLEDGE]."],
  ae: { common: ["Nausea, diarrhoea, vulvovaginal candidiasis [UNVERIFIED-KNOWLEDGE]."], serious: ["Anaphylaxis [UNVERIFIED-KNOWLEDGE]", "C. difficile colitis [UNVERIFIED-KNOWLEDGE]", "Oesophageal ulceration if taken without water [UNVERIFIED-KNOWLEDGE]"] },
  monitor: ["Clinical response; urine culture if no improvement [UNVERIFIED-KNOWLEDGE]."],
  local: notBT("Nitrofurantoin / cotrimoxazole per NEML."),
  calc: [
    { drug: "pivmecillinam", indication_id: "adult", label: "Cystitis — 400 mg first, then 200 mg three times daily (3 days)", route: "PO", population: pop(0, null, 40, null),
      basis: "fixed", dose: { value: 200, unit: "mg", per: "dose" }, interval_h: 8, caps: { max_single: 400, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "tablet", strength: 200, unit: "mg", whole: true }], rounding: "1 tablet (first dose 2)", flags: ["First dose 400 mg", "Total 10 tablets", "With food and water"], sources: ["UK-SmPC"] },
    { drug: "pivmecillinam", indication_id: "child", label: "Child < 40 kg UTI — 20–40 mg/kg/day in 3 doses", route: "PO", population: pop(0, 215, null, 39.999),
      basis: "mg_per_kg", dose: { value: 20, value_max: 40, unit: "mg", per: "day" }, divided_doses: 3, interval_h: 8, caps: { max_single: 400, unit: "mg" }, weight_basis: "actual",
      formulations: [{ form: "tablet", strength: 200, unit: "mg" }], rounding: "Nearest ½ tablet (100 mg)", flags: ["Label allows 3–4 doses/day", "Salmonellosis 30–60 mg/kg/day"], sources: ["UK-SmPC"] }
  ],
  sources: [["UK-SmPC", "Pivmecillinam 200 mg film-coated tablets — SmPC, eMC product 4982, revised 8 May 2026", EMC(4982)], NEML_SRC],
  dose: { tagline: "Penicillin for cystitis — 400 mg then 200 mg TDS for 3 days (10 tablets); children 20–40 mg/kg/day.",
    adult: [{ ind: "Cystitis", text: "400 mg, then 200 mg TDS to 10 tablets.", calc: ["adult"] }],
    child: [{ ind: "< 40 kg", text: "20–40 mg/kg/day in 3–4 doses.", calc: ["child"] }, { ind: "≥ 40 kg", text: "As adults.", calc: ["adult"] }] }
});

FDB_M("povidone-iodine", {
  inn: "Povidone-iodine", atc: "D08AG02", cls: "Iodophor antiseptic", risk: "Standard",
  linked: ["chlorhexidine"],
  forms: ["Solution 10% (1% available iodine) — skin [FDA].", "Eye drops 5% single-dose (Minims) [UK-SmPC].", "Scrub, ointment, mouthwash and vaginal forms exist [UNVERIFIED-KNOWLEDGE]."],
  moa: "Releases free iodine, which kills bacteria, fungi and viruses [UNVERIFIED-KNOWLEDGE].",
  pk: ["Systemic iodine absorption with large areas, wounds or mucosa [UNVERIFIED-KNOWLEDGE]."],
  ind: { adult: ["First-aid antisepsis of minor cuts, scrapes and burns [FDA].", "Peri-ocular and conjunctival antisepsis before eye surgery or intravitreal injection (5% drops) [UK-SmPC].", "Pre-operative skin preparation [UNVERIFIED-KNOWLEDGE]."], paed: ["Eye drops: adult dose in infants and children; not in pre-term infants [UK-SmPC]."] },
  adult: [["Minor wounds (10%)", "Apply a small amount 1–3 times daily; may cover once dry; ≤ 1 week [FDA]."], ["Eye surgery (5% drops)", "2–3 drops, leave 2 min, then irrigate with saline [UK-SmPC]."]],
  paed: { tiers: ["Eye drops: as adults; contraindicated in pre-term infants [UK-SmPC].", "Avoid large-area or repeated use in neonates (thyroid) [UNVERIFIED-KNOWLEDGE]."], transition: "As adults.", calcNote: "Topical — no calculator." },
  adj: { other: "Do not use over large areas or in the eyes (10% solution) [FDA]. Thyroid disease, lithium — caution with prolonged use [UNVERIFIED-KNOWLEDGE]." },
  tox: { human: "Eye overdose: wash out with saline or water [UK-SmPC]. Large absorption: metabolic acidosis, hypernatraemia, renal impairment, thyroid effects [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "Wash off; supportive [UK-SmPC]." },
  contra: ["Allergy to povidone-iodine or iodine [FDA].", "Pre-term infants (eye drops); never inject into or around the eye [UK-SmPC]."],
  ae: { common: ["Local irritation, skin staining [UNVERIFIED-KNOWLEDGE]."], serious: ["Hypersensitivity [UK-SmPC]", "Iodine toxicity/thyroid dysfunction with extensive use [UNVERIFIED-KNOWLEDGE]"] },
  monitor: ["Stop and see a doctor if worse or > 1 week [FDA]."],
  local: notBT("Chlorhexidine is the NEML antiseptic."),
  calc: [],
  sources: [["FDA", "Betadine Solution (povidone-iodine 10%) — OTC first-aid antiseptic, label 2026-01-21", CU_DM("1b1e224c-8c00-46ea-9bdd-020a9b45321d")], ["UK-SmPC", "Minims Povidone Iodine 5% eye drops — SmPC, eMC product 3018, revised Sep 2019", EMC(3018)], NEML_SRC],
  dose: { tagline: "Iodine antiseptic — 10% on minor wounds 1–3 times daily; 5% eye drops before eye procedures.",
    adult: [{ ind: "Minor wounds", text: "Apply 1–3 times daily." }, { ind: "Eye antisepsis", text: "2–3 drops of 5%, 2 min, then rinse." }],
    child: [{ ind: "Eye antisepsis", text: "As adults; not pre-term." }] }
});

})();
/* Brands (PharmEasy India, MedEx Bangladesh), 2026-12-09 */
(function(){ const B = {"acenocoumarol":{"IN":[["Acitrom","Abbott Healthcare Pvt Ltd","Acitrom 2Mg Strip Of 30 Tablets"],["Acenomac","Macleods Pharmaceuticals","Acenomac 1Mg Strip Of 10 Tablets"],["Artiflo","Zuventus Health Care Ltd","Artiflo 3 Strip Of 10 Tablets"]],"BD":[],"src":["https://pharmeasy.in/online-medicine-order/acitrom-2mg-strip-of-30-tablets-32844","https://pharmeasy.in/online-medicine-order/acenomac-1mg-tablet-166272","https://pharmeasy.in/online-medicine-order/artiflo-3-strip-of-10-tablets-175164"]},"pivmecillinam":{"IN":[],"BD":[["Bacilex","Pharmadesh Laboratories Ltd","200 mg"],["Emcil","Square Pharmaceuticals PLC","200 mg"],["Pinam","Kemiko Pharmaceuticals Ltd","200 mg"]],"src":["https://medex.com.bd/brands/6682/bacilex-200-mg-tablet","https://medex.com.bd/brands/6683/emcil-200-mg-tablet","https://medex.com.bd/brands/6685/pinam-200-mg-tablet"]},"povidone-iodine":{"IN":[["Povidot","Leeford Healthcare Ltd","Povidot Bottle Of 100Ml Solution"],["Betadine","Win-Medicare Pvt Ltd","Betadine 2% Mint Flavour Bottle Of 50Ml Gargle"],["Betakind","Mankind Consumer Products Private Limited","Betakind Mint Flavour Bottle Of 50Ml Gargle"]],"BD":[],"src":["https://pharmeasy.in/online-medicine-order/povidot-bottle-of-100ml-solution-180442","https://pharmeasy.in/online-medicine-order/betadine-2-gargle-mint-50ml-37255","https://pharmeasy.in/online-medicine-order/betakind-mint-flav-gargle-50ml-18366"]}};
  Object.entries(B).forEach(([id,b]) => { if (window.FDB && window.FDB[id] && !((window.FDB[id].brands||{}).IN||[]).length) window.FDB[id].brands = b; }); })();
