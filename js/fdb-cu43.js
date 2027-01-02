/* Clinical Disease Guide — Drug monograph database, batch CU-43 (10 Dec 2026): ferrous sulfate, calcitonin (salmon), chenodeoxycholic acid, cyproterone, cilazapril.
   Deferred-list drugs: US FDA labels and Health Canada product monographs.
   Same rules as js/fdb-a2.js. Uses FDB_M from js/fdb-a2.js (must load after it). */
(function () { // CU-43 scope
const NEML_SRC = ["BT-NEML", "National Essential Medicines List 2025 — Ministry of Health, Bhutan", ""];
const CU_DM = id => "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=" + id;
const HC = id => "https://pdf.hres.ca/dpd_pm/" + id + ".PDF";
const notBT = (alt) => ({ neml: "Not on the Bhutan NEML 2025 [BT-NEML]." + (alt ? " " + alt : ""), strengths: "Not available through the Bhutan formulary.", stg: "Not in Bhutan STG 2024 [BT-STG]." });
const LD = "Animal LD50: Not established in primary source. [NEP]";
const ADULT = { min_age_months: 216, max_age_months: null, min_weight_kg: null, max_weight_kg: null };

FDB_M("ferrous-sulfate", {
  inn: "Ferrous sulfate", atc: "B03AA07", cls: "Oral iron salt", risk: "Standard",
  linked: ["ferrous-sulfate-folic-acid", "deferoxamine"],
  forms: ["Tablets 325 mg ferrous sulfate = 65 mg elemental iron [FDA].", "200 mg tablets (~65 mg iron) and liquids elsewhere [UNVERIFIED-KNOWLEDGE]."],
  moa: "Replaces iron for haemoglobin synthesis [UNVERIFIED-KNOWLEDGE].",
  pk: ["Separate from oral tetracyclines by 2 h [FDA].", "Better absorbed on an empty stomach but gentler with food [UNVERIFIED-KNOWLEDGE]."],
  ind: { adult: ["Iron supplementation; iron-deficiency anaemia under medical supervision [FDA]."], paed: ["Children as directed by a doctor [FDA]."] },
  adult: [["Supplement (OTC label)", "1 tablet (65 mg iron) daily, preferably after meals [FDA]."], ["Iron-deficiency anaemia", "Treat under medical supervision [FDA]; alternate-day or once-daily dosing is common practice [UNVERIFIED-KNOWLEDGE]."]],
  paed: { tiers: ["Iron-deficiency anaemia (as elemental iron): premature infant 2–4 mg/kg/day in 1–2 doses (maximum 15 mg/day); child 3–6 mg/kg/day in 2–3 doses (Harriet Lane).", "Prevention (elemental iron): premature 2 mg/kg/day, term infant 1–2 mg/kg/day (both maximum 15 mg/day) (Harriet Lane).", "Ferrous sulfate is 20% elemental iron (200 mg tablet = 40 mg iron) (Harriet Lane)."], transition: "Adults.", calcNote: "Adult OTC dose only." },
  adj: { other: "Do not exceed the recommended dose [FDA]." },
  tox: { human: "Iron overdose in young children can be fatal: vomiting, GI bleeding, shock, acidosis, liver failure [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "Call poison control at once [FDA]; desferrioxamine for serious toxicity [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Iron overload, haemochromatosis [UNVERIFIED-KNOWLEDGE]."],
  ae: { common: ["Nausea, constipation or diarrhoea [FDA].", "Black stools [UNVERIFIED-KNOWLEDGE]."], serious: ["Fatal poisoning in children [FDA]"] },
  monitor: ["Haemoglobin and ferritin response [UNVERIFIED-KNOWLEDGE]."],
  local: notBT("NEML has ferrous sulfate + folic acid."),
  calc: [
    { drug: "ferrous-sulfate", indication_id: "ida_child", label: "Iron deficiency — child 3–6 mg/kg/day elemental iron", route: "PO", population: { min_age_months: 1, max_age_months: 216, min_weight_kg: null, max_weight_kg: null }, basis: "mg_per_kg", dose: { value: 3, value_max: 6, unit: "mg", per: "day" }, interval_h: 12, divided_doses: 2, caps: { max_daily: 120, unit: "mg" }, weight_basis: "actual", formulations: [], rounding: "Exact mL", renal: [], flags: ["mg = elemental iron", "Never above 120 mg a day, the Bhutan adult dose"], sources: ["Harriet Lane"] },
    { drug: "ferrous-sulfate", indication_id: "adult", label: "Supplement — 325 mg (65 mg iron) once daily", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 325, unit: "mg", per: "dose" }, interval_h: 24, caps: { max_single: 325, max_daily: 325, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "tablet", strength: 325, unit: "mg", whole: true }], rounding: "1 tablet after a meal",
      flags: ["= 65 mg elemental iron", "Keep away from children", "2 h apart from tetracyclines"], sources: ["FDA"] }
  ],
  sources: [["Harriet Lane", "The Harriet Lane Handbook, 23rd ed. (Johns Hopkins Hospital; Elsevier 2023) — Chapter 30 Formulary and Chapter 31 Drugs in Kidney Failure; children's doses checked Dec 2026", ""], ["FDA", "Ferrous sulfate 325 mg tablets — US OTC label, 2024-12-26", CU_DM("5514d582-19b5-4f1e-b794-f790afb8211c")], NEML_SRC],
  dose: { tagline: "Oral iron — 325 mg (65 mg iron) once daily after a meal; iron tablets can kill small children.",
    cautionTitle: "Iron poisoning in children",
    caution: "WARNING: Accidental overdose of iron-containing products is a leading cause of fatal poisoning in children under 6. Keep this product out of reach of children. In case of accidental overdose, call a doctor or Poison Control Center immediately [FDA].",
    adult: [{ ind: "Iron supplement", text: "325 mg once daily.", calc: ["adult"] }],
    child: [{ ind: "Iron-deficiency anaemia", text: "3–6 mg/kg/day of elemental iron in 2–3 doses, never above 120 mg a day, the Bhutan adult dose (ferrous sulfate is 20% iron). Premature infants 2–4 mg/kg/day.", calc: ["ida_child"] }, { ind: "Prevention", text: "Premature 2 mg/kg/day; term infant 1–2 mg/kg/day of elemental iron (maximum 15 mg/day)." }] }
});

FDB_M("calcitonin-salmon", {
  inn: "Calcitonin (salmon synthetic)", atc: "H05BA01", cls: "Calcitonin hormone", risk: "Standard",
  linked: ["zoledronic-acid", "alendronic-acid"],
  forms: ["Injection 200 units/mL, 2 mL multi-dose vial (Miacalcin) [FDA].", "Nasal spray in some countries [UNVERIFIED-KNOWLEDGE]."],
  moa: "Inhibits osteoclast bone resorption; increases renal calcium excretion [UNVERIFIED-KNOWLEDGE].",
  pk: ["SC or IM [FDA]."],
  ind: { adult: ["Hypercalcaemia [FDA].", "Symptomatic Paget's disease when alternatives unsuitable [FDA].", "Postmenopausal osteoporosis when alternatives unsuitable (no fracture benefit shown) [FDA]."], paed: ["Not established [UNVERIFIED-KNOWLEDGE]."] },
  adult: [["Hypercalcaemia", "4 units/kg SC/IM every 12 h; if no response in 1–2 days 8 units/kg every 12 h; then 8 units/kg every 6 h [FDA]."], ["Paget's / osteoporosis", "100 units SC/IM daily with calcium and vitamin D [FDA]."], ["Review", "Re-evaluate need periodically — possible malignancy link [FDA]."]],
  paed: { tiers: ["Not established [UNVERIFIED-KNOWLEDGE]."], transition: "Adults.", calcNote: "Units/kg." },
  adj: { other: "Have IV calcium available — hypocalcaemic tetany possible [FDA]." },
  tox: { human: "Nausea, vomiting; hypocalcaemic tetany [FDA].", animal: LD, manage: "Parenteral calcium [FDA]." },
  contra: ["Hypersensitivity, including anaphylaxis [FDA]."],
  ae: { common: ["Nausea, flushing, injection-site reactions [UNVERIFIED-KNOWLEDGE]."], serious: ["Anaphylaxis, bronchospasm [FDA]", "Hypocalcaemia [FDA]", "Malignancy (possible association) [FDA]"] },
  monitor: ["Serum calcium; alkaline phosphatase in Paget's [UNVERIFIED-KNOWLEDGE]."],
  local: notBT("Zoledronic acid / IV fluids for hypercalcaemia."),
  calc: [
    { drug: "calcitonin-salmon", indication_id: "hypercalc", label: "Hypercalcaemia — 4 units/kg SC/IM every 12 h (start)", route: "SC", population: ADULT,
      basis: "mg_per_kg", dose: { value: 4, unit: "units", per: "dose" }, interval_h: 12, caps: {}, weight_basis: "actual",
      formulations: [{ form: "vial", strength: 200, unit: "units/mL" }], rounding: "Nearest 0.05 mL",
      flags: ["Step up to 8 units/kg every 12 h, then every 6 h", "Have IV calcium ready"], sources: ["FDA"] },
    { drug: "calcitonin-salmon", indication_id: "paget", label: "Paget's disease / osteoporosis — 100 units daily", route: "SC", population: ADULT,
      basis: "fixed", dose: { value: 100, unit: "units", per: "dose" }, interval_h: 24, caps: { max_single: 100, unit: "units" }, weight_basis: "NEP",
      formulations: [{ form: "vial", strength: 200, unit: "units/mL" }], rounding: "0.5 mL", flags: ["With calcium and vitamin D", "Only if alternatives unsuitable"], sources: ["FDA"] }
  ],
  sources: [["FDA", "Miacalcin (calcitonin salmon) injection — US prescribing information, label 2024-09-15", CU_DM("753ecc6a-07be-4fc6-9032-cc6ad116a662")], NEML_SRC],
  dose: { tagline: "Calcitonin injection — hypercalcaemia 4 units/kg 12-hourly (up to 8 units/kg 6-hourly); Paget's 100 units daily.",
    adult: [{ ind: "Hypercalcaemia", text: "4 → 8 units/kg every 12 h.", calc: ["hypercalc"] }, { ind: "Paget's / osteoporosis", text: "100 units daily.", calc: ["paget"] }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("chenodeoxycholic-acid", {
  inn: "Chenodeoxycholic acid", atc: "A05AA01", cls: "Primary bile acid", risk: "Standard",
  linked: ["ursodeoxycholic-acid"],
  forms: ["Tablets 250 mg (Ctexli, chenodiol) [FDA]."],
  moa: "Replaces deficient bile acid and suppresses abnormal bile-alcohol production [UNVERIFIED-KNOWLEDGE].",
  pk: ["With or without food; swallow whole [FDA]."],
  ind: { adult: ["Cerebrotendinous xanthomatosis (CTX) [FDA].", "Gallstone dissolution (older indication) [UNVERIFIED-KNOWLEDGE]."], paed: ["Not established in the US label [NEP]."] },
  adult: [["CTX", "250 mg three times daily [FDA]."], ["Before starting", "Baseline ALT, AST and bilirubin; then yearly [FDA]."], ["Liver tests rise", "ALT/AST > 3× ULN or bilirubin > 2× ULN: interrupt until baseline [FDA]."]],
  paed: { tiers: ["Not in the US label [NEP]."], transition: "Adults.", calcNote: "Fixed." },
  adj: { hepatic: "Interrupt for liver test rises as above [FDA]." },
  tox: { human: "3–30 g taken: nausea, dizziness, diarrhoea [FDA].", animal: LD, manage: "Stop; supportive [FDA]." },
  contra: ["None in the US label [FDA]."],
  ae: { common: ["Diarrhoea [UNVERIFIED-KNOWLEDGE]."], serious: ["Hepatotoxicity [FDA]"] },
  monitor: ["LFTs and bilirubin at baseline and yearly [FDA]."],
  local: notBT("Specialist metabolic referral."),
  calc: [
    { drug: "chenodeoxycholic-acid", indication_id: "adult", label: "CTX — 250 mg three times daily", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 250, unit: "mg", per: "dose" }, interval_h: 8, caps: { max_single: 250, max_daily: 750, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "tablet", strength: 250, unit: "mg", whole: true }], rounding: "1 tablet", flags: ["Check LFTs first and yearly"], sources: ["FDA"] }
  ],
  sources: [["FDA", "CTEXLI (chenodiol) 250 mg tablets — US prescribing information, label 2025-12-16", CU_DM("015384e7-4ac5-4782-a309-e40cd1421c5b")], NEML_SRC],
  dose: { tagline: "Bile acid for cerebrotendinous xanthomatosis — 250 mg three times daily with liver test checks.",
    adult: [{ ind: "CTX", text: "250 mg TDS.", calc: ["adult"] }],
    child: [{ ind: "—", text: "Not in label." }] }
});

FDB_M("cyproterone", {
  inn: "Cyproterone", atc: "G03HA01", cls: "Steroidal antiandrogen (progestogen)", risk: "Standard",
  linked: ["bicalutamide", "leuprorelin"],
  forms: ["Tablets 50 mg (Androcur) [HC-PM].", "Depot injection 300 mg/3 mL [HC-PM].", "With ethinylestradiol (2 mg/35 µg) for acne/hirsutism [UNVERIFIED-KNOWLEDGE]."],
  moa: "Blocks androgen receptors and lowers gonadotrophins [UNVERIFIED-KNOWLEDGE].",
  pk: ["Take after meals with liquid [HC-PM]."],
  ind: { adult: ["Palliative treatment of advanced prostate cancer [HC-PM]."], paed: ["Not authorised [HC-PM]."] },
  adult: [["Prostate cancer (oral)", "200–300 mg/day in 2–3 doses after meals; max 300 mg/day [HC-PM]."], ["After orchiectomy", "100–200 mg/day [HC-PM]."], ["Depot", "300 mg IM weekly (every 2 weeks after orchiectomy), very slowly [HC-PM]."]],
  paed: { tiers: ["Not authorised [HC-PM]."], transition: "Adults.", calcNote: "Fixed." },
  adj: { hepatic: "Contraindicated in liver disease [HC-PM].", other: "Long-term use linked to meningioma [HC-PM]." },
  tox: { human: "No fatal overdose reported [HC-PM].", animal: LD, manage: "Symptomatic; gastric lavage within 2–3 h if indicated [HC-PM]." },
  contra: ["Hypersensitivity [HC-PM].", "Liver disease; Dubin-Johnson, Rotor syndromes; liver tumours (not prostate metastases) [HC-PM].", "Meningioma, present or past [HC-PM].", "Wasting diseases (except inoperable prostate cancer); severe chronic depression [HC-PM]."],
  ae: { common: ["Reduced libido, impotence, gynaecomastia, fatigue [UNVERIFIED-KNOWLEDGE]."], serious: ["Hepatotoxicity, acute liver failure [HC-PM]", "Meningioma [HC-PM]", "Thromboembolism [UNVERIFIED-KNOWLEDGE]", "Depression [UNVERIFIED-KNOWLEDGE]"] },
  monitor: ["Liver function before and during treatment [UNVERIFIED-KNOWLEDGE]."],
  local: notBT("Oncology referral."),
  calc: [
    { drug: "cyproterone", indication_id: "adult", label: "Prostate cancer — 200–300 mg/day in 2–3 doses", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 200, value_max: 300, unit: "mg", per: "day" }, divided_doses: 2, interval_h: 12, caps: { max_daily: 300, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "tablet", strength: 50, unit: "mg", whole: true }], rounding: "Whole 50 mg tablets",
      flags: ["After orchiectomy: 100–200 mg/day", "Specialist only", "Not with liver disease or meningioma"], sources: ["HC-PM"] }
  ],
  sources: [["HC-PM", "ANDROCUR / ANDROCUR DEPOT (cyproterone acetate) — Health Canada product monograph, revised 8 May 2025", HC("00080518")], NEML_SRC],
  dose: { tagline: "Antiandrogen for advanced prostate cancer — 200–300 mg/day divided; liver toxicity and meningioma risks.",
    cautionTitle: "Serious warnings (Health Canada)",
    caution: "ANDROCUR and ANDROCUR DEPOT should be prescribed and managed by a qualified physician experienced in the use of hormonal therapy in prostate cancer. Clinically significant adverse events include hepatotoxicity with acute hepatic failure [HC-PM].",
    adult: [{ ind: "Prostate cancer", text: "200–300 mg/day divided.", calc: ["adult"] }],
    child: [{ ind: "—", text: "Not authorised." }] }
});

FDB_M("cilazapril", {
  inn: "Cilazapril", atc: "C09AA08", cls: "ACE inhibitor", risk: "Standard",
  linked: ["lisinopril", "enalapril", "ramipril"],
  forms: ["Tablets 2.5 mg, 5 mg (Inhibace) [HC-PM]."],
  moa: "Inhibits angiotensin-converting enzyme [UNVERIFIED-KNOWLEDGE].",
  pk: ["Once daily; twice daily if effect wanes [HC-PM]."],
  ind: { adult: ["Mild–moderate essential hypertension [HC-PM].", "Heart failure, adjunct to digitalis/diuretics [HC-PM]."], paed: ["Not recommended [HC-PM]."] },
  adult: [["Hypertension", "Start 2.5 mg once daily; usual 2.5–5 mg; max 10 mg [HC-PM]."], ["Volume depleted, on diuretics, severe hypertension", "Start 0.5 mg once daily under supervision [HC-PM]."], ["Over 65", "Start 1.25 mg daily or less [HC-PM]."], ["Cirrhosis without ascites", "≤ 0.5 mg/day [HC-PM]."]],
  paed: { tiers: ["Not recommended [HC-PM]."], transition: "Adults.", calcNote: "Fixed." },
  adj: { renal: "CrCl > 40: start 1 mg, max 5 mg; 10–40: start 0.5 mg, max 2.5 mg; < 10: not recommended [HC-PM].", hepatic: "Contraindicated with ascites [HC-PM]." },
  tox: { human: "Severe hypotension, shock, hyperkalaemia, hyponatraemia, renal failure, bradycardia [HC-PM].", animal: LD, manage: "IV 0.9% saline; shock position; catecholamines; pacing for resistant bradycardia [HC-PM]." },
  contra: ["Hypersensitivity; angioedema (hereditary/idiopathic or with ACE inhibitors) [HC-PM].", "Anuria; ascites [HC-PM].", "Pregnancy [HC-PM]."],
  ae: { common: ["Dizziness, headache, cough [UNVERIFIED-KNOWLEDGE]."], serious: ["Angioedema [HC-PM]", "Fetal injury or death [HC-PM]", "Hyperkalaemia, renal impairment [UNVERIFIED-KNOWLEDGE]"] },
  monitor: ["BP, creatinine and potassium after starting [UNVERIFIED-KNOWLEDGE]."],
  local: notBT("Enalapril/lisinopril per NEML."),
  calc: [
    { drug: "cilazapril", indication_id: "adult", label: "Hypertension — 2.5 mg once daily to start (max 10 mg)", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 2.5, unit: "mg", per: "dose" }, interval_h: 24, caps: { max_single: 10, max_daily: 10, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "tablet", strength: 2.5, unit: "mg", whole: true }], rounding: "1 tablet",
      renal: [{ crcl_min: 10, crcl_max: 40, action: "reduce_dose", set_value: 0.5, note: "CrCl 10–40: start 0.5 mg, max 2.5 mg/day" }, { crcl_min: 0, crcl_max: 9.999, action: "avoid", note: "CrCl < 10: not recommended" }],
      flags: ["CrCl > 40: start 1 mg, max 5 mg", "On diuretics / volume depleted: start 0.5 mg", "Over 65: start 1.25 mg"], sources: ["HC-PM"] }
  ],
  sources: [["HC-PM", "INHIBACE (cilazapril) — Health Canada product monograph, revised 2 Jun 2020", HC("00056636")], NEML_SRC],
  dose: { tagline: "ACE inhibitor — hypertension 2.5 mg daily (usual 2.5–5, max 10 mg); lower starts in elderly, diuretics and kidney disease.",
    boxedTitle: "Fetal toxicity",
    boxed: "The use of INHIBACE (cilazapril) is contraindicated during pregnancy. When used in pregnancy, angiotensin-converting enzyme (ACE) inhibitors can cause injury or even death of the developing fetus. Pregnant women should be informed of the potential hazards to the fetus and must not take INHIBACE during pregnancy [HC-PM].",
    adult: [{ ind: "Hypertension", text: "2.5 mg daily; max 10 mg.", calc: ["adult"] }],
    child: [{ ind: "—", text: "Not recommended." }] }
});

})();
