/* Clinical Disease Guide — Drug monograph database, batch FX-24 (10 Dec 2026): indinavir, lixisenatide, eprosartan, gemifloxacin, doripenem.
   Remaining index drugs with current labels. Sources: FDA labels (DailyMed set IDs) unless tagged otherwise.
   Same rules as js/fdb-a2.js. Uses FDB_M from js/fdb-a2.js (must load after it). */
(function () { // FX-24 scope
const NEML_SRC = ["BT-NEML", "National Essential Medicines List 2025 — Ministry of Health, Bhutan", ""];
const ISMP_SRC = ["ISMP", "ISMP list of high-alert medications in acute care settings — ISMP/ECRI", "https://home.ecri.org/blogs/guidance-insights-tools/high-alert-medications-in-acute-care-settings"];
const CU_DM = id => "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=" + id;
const notBT = (alt) => ({ neml: "Not on the Bhutan NEML 2025 [BT-NEML]." + (alt ? " " + alt : ""), strengths: "Not available through the Bhutan formulary.", stg: "Not in Bhutan STG 2024 [BT-STG]." });
const LD = "Animal LD50: Not established in primary source. [NEP]";
const ADULT = { min_age_months: 216, max_age_months: null, min_weight_kg: null, max_weight_kg: null };
const pop = (a, b, w1, w2) => ({ min_age_months: a, max_age_months: b, min_weight_kg: w1, max_weight_kg: w2 });
const DISC = "Discontinued in the US — last FDA label shown; check local availability.";

FDB_M("indinavir", {
  inn: "Indinavir", atc: "J05AE02", cls: "HIV protease inhibitor",
  linked: ["ritonavir", "darunavir", "atazanavir"],
  forms: ["Capsules 200 mg and 400 mg (as sulfate) [FDA].", DISC],
  moa: "Inhibits HIV protease, producing immature non-infectious virions [UNVERIFIED-KNOWLEDGE].",
  pk: ["Strong CYP3A4 inhibitor; take 1 h before or 2 h after meals (or with a light low-fat meal) [FDA]."],
  ind: { adult: ["HIV-1, with other antiretrovirals [FDA]."], paed: ["Optimal regimen not established [FDA]."] },
  adult: [["HIV-1", "800 mg every 8 h; drink ≥ 1.5 L fluid per 24 h [FDA]."], ["Liver cirrhosis (mild–moderate)", "600 mg every 8 h [FDA]."], ["Interactions", "Itraconazole, ketoconazole or delavirdine: 600 mg every 8 h; with rifabutin (half-dose): 1,000 mg every 8 h; give didanosine ≥ 1 h apart [FDA]."]],
  paed: { tiers: ["Not established (500 mg/m² every 8 h studied, 3–18 y) [FDA]."], transition: "Adults.", calcNote: "Fixed 800 mg 8-hourly." },
  adj: { hepatic: "600 mg every 8 h in mild–moderate cirrhosis [FDA].", other: "Hydration to prevent stones [FDA]." },
  tox: { human: "Nephrolithiasis, GI upset [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "Hydrate; supportive [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Hypersensitivity [FDA].", "With alfuzosin, amiodarone, lurasidone, pimozide, ergot derivatives, cisapride, lovastatin, simvastatin, sildenafil (for PAH), oral midazolam, triazolam, alprazolam [FDA]."],
  ae: { common: ["Asymptomatic indirect hyperbilirubinaemia (~14%) [FDA].", "Nausea, abdominal pain, headache [UNVERIFIED-KNOWLEDGE]."], serious: ["Nephrolithiasis/urolithiasis (12.4% adults, 29% children) [FDA]", "Acute haemolytic anaemia, sometimes fatal [FDA]", "New or worse diabetes, hyperglycaemia [FDA]", "Interstitial nephritis, hepatitis [UNVERIFIED-KNOWLEDGE]"] },
  monitor: ["Urinalysis, creatinine, bilirubin, glucose [UNVERIFIED-KNOWLEDGE]."],
  local: notBT(),
  calc: [
    { drug: "indinavir", indication_id: "adult", label: "HIV-1 — 800 mg every 8 h", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 800, unit: "mg", per: "dose" }, interval_h: 8, caps: { max_single: 800, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "capsule", strength: 400, unit: "mg", whole: true }], rounding: "Whole capsules", flags: ["Strictly 8-hourly", "≥ 1.5 L fluid daily", "Cirrhosis: 600 mg"], sources: ["FDA"] }
  ],
  sources: [["FDA", "CRIXIVAN (indinavir) capsules — NDA020685, label revised 2016-09 (Drugs@FDA)", "https://www.accessdata.fda.gov/drugsatfda_docs/label/2016/020685s078lbl.pdf"], NEML_SRC],
  dose: { tagline: "Older HIV protease inhibitor — 800 mg every 8 h with plenty of fluid (kidney stones); many interactions.",
    adult: [{ ind: "HIV-1", text: "800 mg 8-hourly.", calc: ["adult"] }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("lixisenatide", {
  inn: "Lixisenatide", atc: "A10BJ03", cls: "GLP-1 receptor agonist (once daily)",
  linked: ["liraglutide", "exenatide", "dulaglutide", "semaglutide"],
  forms: ["Prefilled pens: 50 mcg/mL (14 doses of 10 mcg, starter) and 100 mcg/mL (14 doses of 20 mcg) [FDA]."],
  moa: "GLP-1 agonist: glucose-dependent insulin release, less glucagon, slower gastric emptying [UNVERIFIED-KNOWLEDGE].",
  pk: ["—"],
  ind: { adult: ["Type 2 diabetes, with diet and exercise [FDA]."], paed: ["Not established [FDA]."] },
  adult: [["Start", "10 mcg SC once daily for 14 days (tolerability only) [FDA]."], ["Maintenance", "20 mcg SC once daily from day 15, within 1 h before the first meal [FDA]."]],
  paed: { tiers: ["Not established [FDA]."], transition: "Adults.", calcNote: "Fixed pen doses." },
  adj: { renal: "No change down to eGFR 30 (watch GI effects, dehydration); not recommended in end-stage renal disease [FDA].", other: "Reduce insulin or sulfonylurea to avoid hypoglycaemia [FDA]." },
  tox: { human: "Nausea, vomiting [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "Supportive [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Severe hypersensitivity to lixisenatide [FDA]."],
  ae: { common: ["Nausea, vomiting, headache, diarrhoea, dizziness, hypoglycaemia [FDA]."], serious: ["Anaphylaxis [FDA]", "Acute pancreatitis [FDA]", "Hypoglycaemia with insulin/secretagogues [FDA]", "Acute kidney injury from dehydration [FDA]", "Not for severe gastroparesis [FDA]"] },
  monitor: ["HbA1c; kidney function if GI losses [FDA]."],
  local: notBT(),
  calc: [
    { drug: "lixisenatide", indication_id: "start", label: "Days 1–14 — 10 mcg SC once daily", route: "SC", population: ADULT,
      basis: "fixed", dose: { value: 10, unit: "mcg", per: "dose" }, interval_h: 24, caps: { max_single: 10, unit: "mcg" }, weight_basis: "NEP",
      formulations: [], rounding: "Pen dose", flags: ["Green starter pen"], sources: ["FDA"] },
    { drug: "lixisenatide", indication_id: "maint", label: "From day 15 — 20 mcg SC once daily", route: "SC", population: ADULT,
      basis: "fixed", dose: { value: 20, unit: "mcg", per: "dose" }, interval_h: 24, caps: { max_single: 20, unit: "mcg" }, weight_basis: "NEP",
      formulations: [], rounding: "Pen dose", flags: ["Within 1 h before first meal", "Not in end-stage renal disease"], sources: ["FDA"],
      renal: [{ crcl_min: 0, crcl_max: 14.999, action: "avoid", note: "End-stage renal disease: not recommended" }] }
  ],
  sources: [["FDA", "ADLYXIN (lixisenatide) injection — Sanofi, label revised 2026-03 (Drugs@FDA)", "https://www.accessdata.fda.gov/drugsatfda_docs/label/2026/208471s012lbl.pdf"], NEML_SRC],
  dose: { tagline: "Once-daily GLP-1 agonist for type 2 diabetes — 10 mcg for 14 days, then 20 mcg SC before breakfast.",
    adult: [{ ind: "Type 2 diabetes", text: "10 mcg × 14 days, then 20 mcg daily.", calc: ["start", "maint"] }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("eprosartan", {
  inn: "Eprosartan", atc: "C09CA02", cls: "Angiotensin II receptor blocker",
  linked: ["losartan", "valsartan", "irbesartan", "telmisartan"],
  forms: ["Tablets 400 mg and 600 mg [FDA].", DISC],
  moa: "Blocks angiotensin II AT1 receptors [FDA].",
  pk: ["Take with or without food [FDA]."],
  ind: { adult: ["Hypertension, alone or with diuretics or calcium-channel blockers [FDA]."], paed: ["Not established [UNVERIFIED-KNOWLEDGE]."] },
  adult: [["Hypertension", "Start 600 mg once daily; range 400–800 mg/day once or in two doses; full effect in 2–3 weeks [FDA]."], ["Moderate–severe kidney impairment", "Max 600 mg/day [FDA]."]],
  paed: { tiers: ["Not established [UNVERIFIED-KNOWLEDGE]."], transition: "Adults.", calcNote: "Fixed dose." },
  adj: { renal: "Moderate–severe: max 600 mg/day [FDA].", hepatic: "No adjustment [FDA]." },
  tox: { human: "Hypotension, tachycardia [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "Supportive [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Hypersensitivity [FDA].", "With aliskiren in diabetes [FDA]."],
  ae: { common: ["Upper respiratory infection (8%), rhinitis, pharyngitis, cough, viral infection, fatigue, abdominal pain, arthralgia [FDA]."], serious: ["Fetal toxicity (boxed) [FDA]", "Hypotension in volume-depleted patients [FDA]", "Hyperkalaemia, worsening kidney function [UNVERIFIED-KNOWLEDGE]"] },
  monitor: ["BP, potassium, creatinine [UNVERIFIED-KNOWLEDGE]."],
  local: notBT(),
  calc: [
    { drug: "eprosartan", indication_id: "htn", label: "Hypertension — 600 mg once daily (400–800 mg/day)", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 600, unit: "mg", per: "dose" }, interval_h: 24, caps: { max_single: 800, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "tablet", strength: 600, unit: "mg", whole: true }], rounding: "Whole tablets", flags: ["Range 400–800 mg/day", "Kidney impairment: max 600 mg/day", "Stop in pregnancy"], sources: ["FDA"] }
  ],
  sources: [["FDA", "TEVETEN (eprosartan) tablets — NDA020738, label revised 2014-07 (Drugs@FDA)", "https://www.accessdata.fda.gov/drugsatfda_docs/label/2014/020738s029lbl.pdf"], NEML_SRC],
  dose: { tagline: "ARB for hypertension — 600 mg once daily (400–800 mg/day); stop in pregnancy.",
    boxedTitle: "WARNING: FETAL TOXICITY",
    boxed: "When pregnancy is detected, discontinue TEVETEN as soon as possible. Drugs that act directly on the renin-angiotensin system can cause injury and death to the developing fetus.",
    adult: [{ ind: "Hypertension", text: "600 mg daily.", calc: ["htn"] }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("gemifloxacin", {
  inn: "Gemifloxacin", atc: "J01MA15", cls: "Fluoroquinolone antibacterial",
  linked: ["moxifloxacin", "levofloxacin", "ciprofloxacin"],
  forms: ["Tablets 320 mg (as mesylate) [FDA].", DISC],
  moa: "Inhibits bacterial DNA gyrase and topoisomerase IV [UNVERIFIED-KNOWLEDGE].",
  pk: ["With or without food; swallow whole with plenty of fluid [FDA]."],
  ind: { adult: ["Acute bacterial exacerbation of chronic bronchitis — only when no alternative [FDA].", "Mild–moderate community-acquired pneumonia, incl. MDR S. pneumoniae [FDA]."], paed: ["Not established; adults ≥ 18 y only [FDA]."] },
  adult: [["AECB", "320 mg once daily for 5 days [FDA]."], ["CAP", "320 mg once daily for 5 days (S. pneumoniae, H. influenzae, atypicals) or 7 days (MDR S. pneumoniae, Klebsiella, M. catarrhalis) [FDA]."], ["CrCl ≤ 40 / dialysis", "160 mg every 24 h [FDA]."]],
  paed: { tiers: ["Not established [FDA]."], transition: "Adults.", calcNote: "Fixed; renal step." },
  adj: { renal: "CrCl ≤ 40 (incl. HD/CAPD): 160 mg daily [FDA].", other: "Separate from antacids, iron, zinc, sucralfate [UNVERIFIED-KNOWLEDGE]." },
  tox: { human: "—", animal: LD, manage: "Supportive; ECG [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Hypersensitivity to gemifloxacin or other fluoroquinolones [FDA]."],
  ae: { common: ["Diarrhoea, rash (more in women < 40 y and courses > 7 days), nausea, headache [FDA]."], serious: ["Tendinitis/tendon rupture, peripheral neuropathy, CNS effects, myasthenia exacerbation (boxed) [FDA]", "QT prolongation, torsade de pointes [FDA]", "Aortic aneurysm/dissection [FDA]", "C. difficile diarrhoea [UNVERIFIED-KNOWLEDGE]", "Dysglycaemia [UNVERIFIED-KNOWLEDGE]"] },
  monitor: ["Rash, tendon pain, QT risk [UNVERIFIED-KNOWLEDGE]."],
  local: notBT(),
  calc: [
    { drug: "gemifloxacin", indication_id: "adult", label: "AECB / CAP — 320 mg once daily", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 320, unit: "mg", per: "dose" }, interval_h: 24, caps: { max_single: 320, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "tablet", strength: 320, unit: "mg", whole: true }], rounding: "Whole tablets",
      renal: [{ crcl_min: 0, crcl_max: 40, action: "reduce_dose", set_value: 160, note: "CrCl ≤ 40 (incl. dialysis): 160 mg every 24 h" }],
      flags: ["AECB 5 days; CAP 5–7 days"], sources: ["FDA"] }
  ],
  sources: [["FDA", "FACTIVE (gemifloxacin) tablets — NDA021158, label revised 2019-05 (Drugs@FDA)", "https://www.accessdata.fda.gov/drugsatfda_docs/label/2019/021158s026lbl.pdf"], NEML_SRC],
  dose: { tagline: "Fluoroquinolone for chest infections (adults) — 320 mg once daily for 5–7 days; 160 mg if CrCl ≤ 40.",
    boxedTitle: "WARNING: SERIOUS ADVERSE REACTIONS INCLUDING TENDINITIS, TENDON RUPTURE, PERIPHERAL NEUROPHATHY, CENTRAL NERVOUS SYSTEM EFFECTS AND EXACERBATIONS OF MYASTHENIS GRAVIS",
    boxed: "Fluoroquinolones, including FACTIVE, have been associated with disabling and potentially irreversible serious adverse reactions that have occurred together, including: tendinitis and tendon rupture; peripheral neuropathy; central nervous system effects. Discontinue FACTIVE immediately and avoid the use of fluoroquinolones, including FACTIVE, in patients who experience any of these serious adverse reactions. Fluoroquinolones, including FACTIVE, may exacerbate muscle weakness in patients with myasthenia gravis. Avoid FACTIVE in patients with known history of myasthenia gravis. Because fluoroquinolones, including FACTIVE, have been associated with serious adverse reactions, reserve FACTIVE for use in patients who have no alternative treatment options for acute bacterial exacerbation of chronic bronchitis.",
    adult: [{ ind: "AECB / CAP", text: "320 mg daily × 5–7 days.", calc: ["adult"] }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("doripenem", {
  inn: "Doripenem", atc: "J01DH04", cls: "Carbapenem antibacterial",
  linked: ["meropenem", "imipenem-cilastatin", "ertapenem"],
  forms: ["Powder for infusion 250 mg and 500 mg vials [FDA].", DISC],
  moa: "Binds penicillin-binding proteins, blocking cell-wall synthesis [UNVERIFIED-KNOWLEDGE].",
  pk: ["Renal excretion; removed by haemodialysis [FDA]."],
  ind: { adult: ["Complicated intra-abdominal infection [FDA].", "Complicated UTI incl. pyelonephritis [FDA].", "Not approved for ventilator-associated pneumonia (higher mortality vs imipenem) [FDA]."], paed: ["Not established [FDA]."] },
  adult: [["cIAI", "500 mg IV over 1 h every 8 h, 5–14 days [FDA]."], ["cUTI / pyelonephritis", "500 mg IV over 1 h every 8 h, 10 days (up to 14) [FDA]."], ["Kidney", "CrCl 30–50: 250 mg every 8 h; > 10 to < 30: 250 mg every 12 h [FDA]."]],
  paed: { tiers: ["Not established [FDA]."], transition: "Adults.", calcNote: "Fixed; renal steps." },
  adj: { renal: "30–50: 250 mg q8h; 10–29: 250 mg q12h; dialysis — insufficient data [FDA].", other: "Lowers valproate levels — breakthrough seizures [FDA]." },
  tox: { human: "—", animal: LD, manage: "Haemodialysis [FDA]." },
  contra: ["Serious hypersensitivity to doripenem or other carbapenems; anaphylaxis to beta-lactams [FDA]."],
  ae: { common: ["Headache, nausea, diarrhoea, rash, phlebitis [FDA]."], serious: ["Increased mortality in ventilator-associated pneumonia [FDA]", "Anaphylaxis [FDA]", "Seizures [FDA]", "C. difficile diarrhoea [FDA]", "Interstitial pneumonia with inhalation use [UNVERIFIED-KNOWLEDGE]"] },
  monitor: ["Kidney function; valproate levels [UNVERIFIED-KNOWLEDGE]."],
  local: notBT(),
  calc: [
    { drug: "doripenem", indication_id: "adult", label: "cIAI / cUTI — 500 mg IV every 8 h (over 1 h)", route: "IV", population: ADULT,
      basis: "fixed", dose: { value: 500, unit: "mg", per: "dose" }, interval_h: 8, caps: { max_single: 500, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "vial", strength: 500, unit: "mg/vial" }], rounding: "Vials",
      renal: [{ crcl_min: 30, crcl_max: 50, action: "reduce_dose", set_value: 250, note: "CrCl 30–50: 250 mg every 8 h" }, { crcl_min: 10.001, crcl_max: 29.999, action: "reduce_dose", set_value: 250, interval_h: 12, note: "CrCl > 10 to < 30: 250 mg every 12 h" }, { crcl_min: 0, crcl_max: 10, action: "avoid", note: "CrCl ≤ 10 / dialysis: insufficient data in the label" }],
      flags: ["Not for ventilator-associated pneumonia"], sources: ["FDA"] }
  ],
  sources: [["FDA", "DORIBAX (doripenem) for injection — NDA022106, label revised 2015-08 (Drugs@FDA)", "https://www.accessdata.fda.gov/drugsatfda_docs/label/2015/022106s015lbl.pdf"], NEML_SRC],
  dose: { tagline: "Carbapenem for complicated abdominal and urinary infections — 500 mg IV 8-hourly; reduce in kidney impairment.",
    adult: [{ ind: "cIAI / cUTI", text: "500 mg IV q8h.", calc: ["adult"] }],
    child: [{ ind: "—", text: "Not established." }] }
});


})();
/* Brands (PharmEasy India, MedEx Bangladesh), 2026-12-10 */
(function(){ const B = {"indinavir":{"IN":[["Virodin","Sun Pharma","Virodin 400 Mg Strip Of 10 Tablets"],["Indinavir","Cipla Limited","Indinavir 400Mg Strip Of 10 Capsules"]],"BD":[],"src":["https://pharmeasy.in/online-medicine-order/virodin-400-mg-tablet-10-no-s-3714333","https://pharmeasy.in/online-medicine-order/indinavir-400-mg-capsule-10-195248"]},"gemifloxacin":{"IN":[["Gemistar","Alkem Laboratories Ltd","Gemistar 320Mg Strip Of 5 Tablets"]],"BD":[["Gemitab","The IBN SINA Pharmaceutical PLC","320 mg"],["Leogem","Leon Pharmaceuticals Ltd","320 mg"],["Kmi","Kemiko Pharmaceuticals Ltd","320 mg"]],"src":["https://pharmeasy.in/online-medicine-order/gemistar-320mg-tablet-2519","https://medex.com.bd/brands/9412/gemitab-320-mg-tablet","https://medex.com.bd/brands/27186/leogem-320-mg-tablet","https://medex.com.bd/brands/20625/kmi-320-mg-tablet"]},"doripenem":{"IN":[],"BD":[["Dorinem","Advanced Chemical Industries PLC","500 mg/vial"],["Perinem","Drug International Ltd","500 mg/vial"],["Doriject","Popular Pharmaceuticals PLC","500 mg/vial"]],"src":["https://medex.com.bd/brands/8268/dorinem-500-mg-iv-infusion","https://medex.com.bd/brands/17943/perinem-500-mg-iv-infusion","https://medex.com.bd/brands/17945/doriject-500-mg-iv-infusion"]}};
  Object.entries(B).forEach(([id,b]) => { if (window.FDB && window.FDB[id] && !((window.FDB[id].brands||{}).IN||[]).length) window.FDB[id].brands = b; }); })();
