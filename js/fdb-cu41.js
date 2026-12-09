/* Clinical Disease Guide — Drug monograph database, batch CU-41 (10 Dec 2026): bezafibrate, propiverine, insulin icodec.
   Health Canada product monographs (Drug Product Database, pdf.hres.ca).
   Same rules as js/fdb-a2.js. Uses FDB_M from js/fdb-a2.js (must load after it). */
(function () { // CU-41 scope
const NEML_SRC = ["BT-NEML", "National Essential Medicines List 2025 — Ministry of Health, Bhutan", ""];
const ISMP_SRC = ["ISMP", "ISMP list of high-alert medications in acute care settings — ISMP/ECRI", "https://home.ecri.org/blogs/guidance-insights-tools/high-alert-medications-in-acute-care-settings"];
const HC = id => "https://pdf.hres.ca/dpd_pm/" + id + ".PDF";
const notBT = (alt) => ({ neml: "Not on the Bhutan NEML 2025 [BT-NEML]." + (alt ? " " + alt : ""), strengths: "Not available through the Bhutan formulary.", stg: "Not in Bhutan STG 2024 [BT-STG]." });
const LD = "Animal LD50: Not established in primary source. [NEP]";
const ADULT = { min_age_months: 216, max_age_months: null, min_weight_kg: null, max_weight_kg: null };
const pop = (a, b, w1, w2) => ({ min_age_months: a, max_age_months: b, min_weight_kg: w1, max_weight_kg: w2 });

FDB_M("bezafibrate", {
  inn: "Bezafibrate", atc: "C10AB02", cls: "Fibrate (lipid-lowering)", risk: "Standard",
  linked: ["fenofibrate", "gemfibrozil", "atorvastatin"],
  forms: ["Sustained-release tablets 400 mg (Bezalip SR) [HC-PM].", "Immediate-release 200 mg tablets in some countries [UNVERIFIED-KNOWLEDGE]."],
  moa: "PPAR agonist — lowers triglycerides and LDL, raises HDL [UNVERIFIED-KNOWLEDGE].",
  pk: ["Highly protein-bound — not dialysable [HC-PM].", "Separate from bile-acid resins by 2 h [HC-PM]."],
  ind: { adult: ["Type IIa/IIb hypercholesterolaemia and mixed hyperlipidaemia, with diet [HC-PM].", "Very high triglycerides (types IV, V) at risk of pancreatitis [HC-PM]."], paed: ["Not established [UNVERIFIED-KNOWLEDGE]."] },
  adult: [["Dyslipidaemia", "400 mg SR once daily, morning or evening, with or after food; swallow whole [HC-PM]."], ["Review", "Stop if no meaningful lipid response in 3 months [HC-PM]."]],
  paed: { tiers: ["Not established [UNVERIFIED-KNOWLEDGE]."], transition: "Adults.", calcNote: "Fixed." },
  adj: { renal: "SR 400 mg contraindicated if creatinine > 135 µmol/L, CrCl < 60 or on dialysis — rhabdomyolysis risk [HC-PM].", hepatic: "Contraindicated in hepatic impairment, including primary biliary cirrhosis [HC-PM].", other: "With statins: avoid if myopathy risk factors [HC-PM]." },
  tox: { human: "No overdose reported; in renal impairment, overdose can cause severe rhabdomyolysis [HC-PM].", animal: LD, manage: "Stop; supportive; monitor kidney function; dialysis not useful [HC-PM]." },
  contra: ["Hepatic impairment, primary biliary cirrhosis [HC-PM].", "Renal impairment (creatinine > 135 µmol/L, CrCl < 60, dialysis) [HC-PM].", "Gallbladder disease [HC-PM].", "Fibrate hypersensitivity or photosensitivity reactions [HC-PM].", "Pregnancy and breastfeeding [HC-PM].", "With statins in patients predisposed to myopathy [HC-PM]."],
  ae: { common: ["GI upset, appetite loss [UNVERIFIED-KNOWLEDGE]."], serious: ["Myopathy, rhabdomyolysis [HC-PM]", "Gallstones [UNVERIFIED-KNOWLEDGE]", "Raised creatinine [UNVERIFIED-KNOWLEDGE]"] },
  monitor: ["Lipids at 3 months; renal function; CK if muscle symptoms [UNVERIFIED-KNOWLEDGE]."],
  local: notBT("Atorvastatin per NEML."),
  calc: [
    { drug: "bezafibrate", indication_id: "adult", label: "Dyslipidaemia — 400 mg SR once daily", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 400, unit: "mg", per: "dose" }, interval_h: 24, caps: { max_single: 400, max_daily: 400, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "SR tablet", strength: 400, unit: "mg", whole: true }], rounding: "1 tablet, swallow whole",
      renal: [{ crcl_min: 0, crcl_max: 59.999, action: "avoid", note: "CrCl < 60 (or creatinine > 135 µmol/L, dialysis): SR 400 mg contraindicated" }],
      flags: ["Stop if no response at 3 months", "Not in liver or gallbladder disease"], sources: ["HC-PM"] }
  ],
  sources: [["HC-PM", "BEZALIP SR (bezafibrate) 400 mg — Health Canada product monograph, revised 31 Oct 2019", HC("00053820")], NEML_SRC],
  dose: { tagline: "Fibrate for high triglycerides and mixed lipids — 400 mg SR once daily; not if CrCl < 60.",
    adult: [{ ind: "Dyslipidaemia", text: "400 mg SR daily.", calc: ["adult"] }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("propiverine", {
  inn: "Propiverine", atc: "G04BD06", cls: "Antimuscarinic bladder relaxant (with calcium-modulating action)", risk: "Standard",
  linked: ["oxybutynin", "solifenacin", "tolterodine", "trospium"],
  forms: ["Modified-release capsules 30, 45 mg (Mictoryl) [HC-PM].", "Tablets 5 mg (Mictoryl Pediatric) [HC-PM]."],
  moa: "Antimuscarinic and calcium-modulating relaxation of the bladder [HC-PM].",
  pk: ["Child tablets: take ≥ 1 h before meals (fat raises absorption) [HC-PM]."],
  ind: { adult: ["Overactive bladder: incontinence, frequency, urgency [HC-PM]."], paed: ["OAB from 5 years, weight-based [HC-PM]."] },
  adult: [["OAB", "30 mg MR once daily; may increase to 45 mg; max 45 mg/day; do not crush [HC-PM]."], ["Severe renal impairment", "Max 30 mg/day [HC-PM]."]],
  paed: { tiers: ["≥ 5 y: about 0.8 mg/kg/day in 2 doses [HC-PM].", "12–16 kg 5 + 5 mg; 17–22 kg 5 + 10 mg; 23–28 kg 10 + 10 mg; 29–34 kg 10 + 15 mg; ≥ 35 kg 15 + 15 mg [HC-PM].", "Max 30 mg/day in 2 doses over 35 kg; MR capsules not for children [HC-PM]."], transition: "Adult MR capsules in adults.", calcNote: "Weight-band table." },
  adj: { renal: "Severe impairment: max 30 mg/day [HC-PM].", hepatic: "Contraindicated in moderate–severe hepatic impairment [HC-PM]." },
  tox: { human: "Severe antimuscarinic effects — dry mouth, bradycardia then tachycardia, mydriasis, retention, confusion, hallucinations [HC-PM].", animal: LD, manage: "Activated charcoal; benzodiazepine for agitation (a 5-year-old recovered after 330 mg) [HC-PM]." },
  contra: ["Hypersensitivity [HC-PM].", "Bowel obstruction, intestinal atony, severe ulcerative colitis, toxic megacolon [HC-PM].", "Bladder outflow obstruction with retention risk [HC-PM].", "Myasthenia gravis; uncontrolled angle-closure glaucoma; tachyarrhythmia [HC-PM].", "Moderate or severe hepatic impairment [HC-PM]."],
  ae: { common: ["Dry mouth, constipation, blurred vision, fatigue [UNVERIFIED-KNOWLEDGE]."], serious: ["Urinary retention [UNVERIFIED-KNOWLEDGE]", "Confusion in older people [UNVERIFIED-KNOWLEDGE]"] },
  monitor: ["Residual urine if retention risk; bowel habit [UNVERIFIED-KNOWLEDGE]."],
  local: notBT("Oxybutynin per local formulary."),
  calc: [
    { drug: "propiverine", indication_id: "adult", label: "OAB — 30 mg MR once daily (max 45 mg)", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 30, unit: "mg", per: "dose" }, interval_h: 24, caps: { max_single: 45, max_daily: 45, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "MR capsule", strength: 30, unit: "mg", whole: true }], rounding: "1 capsule, do not crush",
      renal: [{ crcl_min: 0, crcl_max: 29.999, action: "cap_daily", max_daily: 30, note: "Severe renal impairment: max 30 mg/day" }],
      flags: ["May increase to 45 mg", "Not in moderate–severe liver disease"], sources: ["HC-PM"] },
    { drug: "propiverine", indication_id: "child", label: "Child ≥ 5 y OAB — weight-band 5 mg tablets twice daily", route: "PO", population: pop(60, 215.99, 12, null),
      basis: "band", bands: [{ min_weight_kg: 12, max_weight_kg: 16.999, text: "5 mg morning + 5 mg evening", daily: 10 }, { min_weight_kg: 17, max_weight_kg: 22.999, text: "5 mg morning + 10 mg evening", daily: 15 }, { min_weight_kg: 23, max_weight_kg: 28.999, text: "10 mg morning + 10 mg evening", daily: 20 }, { min_weight_kg: 29, max_weight_kg: 34.999, text: "10 mg morning + 15 mg evening", daily: 25 }, { min_weight_kg: 35, max_weight_kg: 999, text: "15 mg morning + 15 mg evening", daily: 30 }],
      dose: { value: 0, unit: "mg", per: "dose" }, interval_h: 12, caps: {}, weight_basis: "actual", formulations: [{ form: "tablet", strength: 5, unit: "mg" }], renal: [],
      flags: ["≥ 1 h before meals", "Max 30 mg/day over 35 kg", "Severe renal impairment: max 30 mg/day"], sources: ["HC-PM"] }
  ],
  sources: [["HC-PM", "MICTORYL / MICTORYL PEDIATRIC (propiverine hydrochloride) — Health Canada product monograph, revised 15 Jan 2018", HC("00043480")], NEML_SRC],
  dose: { tagline: "Bladder antimuscarinic — adults 30 mg MR daily (max 45 mg); children ≥ 5 y by weight band, 10–30 mg/day.",
    adult: [{ ind: "Overactive bladder", text: "30 mg MR daily; max 45 mg.", calc: ["adult"] }],
    child: [{ ind: "≥ 5 y", text: "Weight-band 5 mg tablets twice daily.", calc: ["child"] }] }
});

FDB_M("insulin-icodec", {
  inn: "Insulin icodec", atc: "A10AE07", cls: "Once-weekly basal insulin analogue", risk: "High-alert — insulin is on the ISMP list of high-alert medications [ISMP]",
  linked: ["insulin-glargine", "insulin-degludec", "insulin-detemir"],
  forms: ["FlexTouch pen, 700 units/mL; doses in 10-unit steps, up to 700 units per injection [HC-PM]."],
  moa: "Binds albumin and releases slowly — peak effect days 2–4 of the week [HC-PM].",
  pk: ["Once weekly, any time of day, same day each week [HC-PM]."],
  ind: { adult: ["Once-weekly treatment of adults with diabetes to improve glycaemic control [HC-PM]."], paed: ["Not authorised under 18 [HC-PM]."] },
  adult: [["Insulin-naive type 2", "70 units SC once weekly, then titrate [HC-PM]."], ["Switching from daily basal", "Weekly dose = previous total daily basal × 7, rounded to 10 units; start the day after the last daily dose [HC-PM]."], ["Optional week-1 extra", "Week 1 only: 1.5 × (daily basal × 7); week 2 back to × 7 [HC-PM]."], ["Type 1", "Only with mealtime rapid- or short-acting insulin [HC-PM]."]],
  paed: { tiers: ["Not authorised [HC-PM]."], transition: "Adults.", calcNote: "Fixed start for insulin-naive T2D only." },
  adj: { renal: "Adjust individually [HC-PM].", hepatic: "Adjust individually [UNVERIFIED-KNOWLEDGE].", other: "Not with hypoglycaemia unawareness; don't adjust for short illnesses or activity changes — long half-life [HC-PM]." },
  tox: { human: "Hypoglycaemia, which may be prolonged [HC-PM].", animal: LD, manage: "Oral glucose; severe — glucagon IM/SC/intranasal or IV glucose; then oral carbohydrate [HC-PM]." },
  contra: ["During hypoglycaemia [HC-PM].", "Hypersensitivity [HC-PM]."],
  ae: { common: ["Hypoglycaemia (most common) [HC-PM].", "Injection-site reactions, weight gain [UNVERIFIED-KNOWLEDGE]."], serious: ["Severe hypoglycaemia [HC-PM]", "Medication errors with daily insulins [HC-PM]"] },
  monitor: ["Blood glucose, especially days 2–4 after each dose and when switching [HC-PM]."],
  local: notBT("Human insulins per NEML."),
  calc: [
    { drug: "insulin-icodec", indication_id: "adult", label: "Insulin-naive type 2 — 70 units SC once weekly", route: "SC", population: ADULT,
      basis: "fixed", dose: { value: 70, unit: "units", per: "dose" }, interval_h: 168, caps: { max_single: 70, unit: "units" }, weight_basis: "NEP",
      formulations: [{ form: "pen", strength: 700, unit: "units/mL" }], rounding: "10-unit steps",
      flags: ["Once WEEKLY — never daily", "Switching: daily basal × 7", "Never IV, IM or by pump"], sources: ["HC-PM"] }
  ],
  sources: [["HC-PM", "AWIQLI (insulin icodec injection) — Health Canada product monograph, authorised 12 Dec 2025", HC("00082796")], ISMP_SRC, NEML_SRC],
  dose: { tagline: "Once-WEEKLY basal insulin — insulin-naive T2D 70 units weekly; switching = daily basal × 7.",
    cautionTitle: "Serious warnings (Health Canada)",
    caution: "Hypoglycemia is the most common adverse effect of insulin products including AWIQLI. AWIQLI must not be administered more frequently than once a week. Medication errors have been reported in which patients accidentally administer short-acting insulin instead of basal (long-acting) insulin; specific attention should be paid when switching from a daily basal insulin to AWIQLI, which is administered weekly [HC-PM].",
    adult: [{ ind: "T2D, insulin-naive", text: "70 units once weekly.", calc: ["adult"] }, { ind: "Switching", text: "Daily basal × 7 weekly." }],
    child: [{ ind: "—", text: "Not authorised." }] }
});

})();
/* Brands (PharmEasy India, MedEx Bangladesh), 2026-12-09 */
(function(){ const B = {"bezafibrate":{"IN":[["Bezalip","Abbott Healthcare Pvt Ltd","Bezalip 200Mg Strip Of 10 Tablets"]],"BD":[],"src":["https://pharmeasy.in/online-medicine-order/bezalip-200mg-tab-66341"]}};
  Object.entries(B).forEach(([id,b]) => { if (window.FDB && window.FDB[id] && !((window.FDB[id].brands||{}).IN||[]).length) window.FDB[id].brands = b; }); })();
