/* Clinical Disease Guide — Drug monograph database, batch CU-15 (9 Dec 2026): tirofiban, tolvaptan and others.
   Common drugs, priority list. Sources: FDA labels (DailyMed set IDs below).
   Same rules as js/fdb-a2.js. Uses FDB_M from js/fdb-a2.js (must load after it). */
(function () { // CU-15 scope
const NEML_SRC = ["BT-NEML", "National Essential Medicines List 2025 — Ministry of Health, Bhutan", ""];
const ISMP_SRC = ["ISMP", "ISMP list of high-alert medications in acute care settings — ISMP/ECRI", "https://home.ecri.org/blogs/guidance-insights-tools/high-alert-medications-in-acute-care-settings"];
const CU_DM = id => "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=" + id;
const notBT = (alt) => ({ neml: "Not on the Bhutan NEML 2025 [BT-NEML]." + (alt ? " " + alt : ""), strengths: "Not available through the Bhutan formulary.", stg: "Not in Bhutan STG 2024 [BT-STG]." });
const LD = "Animal LD50: Not established in primary source. [NEP]";
const ADULT = { min_age_months: 216, max_age_months: null, min_weight_kg: null, max_weight_kg: null };
const pop = (a, b, w1, w2) => ({ min_age_months: a, max_age_months: b, min_weight_kg: w1, max_weight_kg: w2 });
FDB_M("tirofiban", {
  inn: "Tirofiban", atc: "B01AC17", cls: "Glycoprotein IIb/IIIa inhibitor (antiplatelet)",
  risk: "High-alert medication (antithrombotic agents incl. glycoprotein IIb/IIIa inhibitors) [ISMP]",
  linked: ["eptifibatide", "heparin", "aspirin", "clopidogrel"],
  forms: ["Premixed 50 mcg/mL bags (100 mL, 250 mL); 250 mcg/mL bolus vial (15 mL) [FDA]."],
  moa: "Reversibly blocks fibrinogen binding to platelet GP IIb/IIIa, preventing aggregation [FDA].",
  pk: ["Half-life about 2 h; mainly renal excretion — halve the infusion if CrCl ≤ 60 [FDA]."],
  ind: { adult: ["NSTE-ACS — to reduce death, MI or refractory ischaemia/repeat procedure [FDA]."], paed: ["Not established [FDA]."] },
  adult: [["NSTE-ACS", "25 mcg/kg IV within 5 min, then 0.15 mcg/kg/min for up to 18 h [FDA]."], ["CrCl ≤ 60", "Same bolus; infusion 0.075 mcg/kg/min [FDA]."], ["≥ 167 kg", "Give the bolus by syringe from the 15 mL vial so it takes ≤ 5 min [FDA]."]],
  paed: { tiers: ["Not established [FDA]."], transition: "Adults.", calcNote: "mcg/kg bolus and mcg/kg/min infusion." },
  adj: { renal: "CrCl ≤ 60: infusion 0.075 mcg/kg/min (bolus unchanged) [FDA].", pregnancy: "Case reports show no clear risk; untreated MI is dangerous [FDA]." },
  tox: { human: "Up to 2 × bolus and 9.8 × infusion given in trials — mainly bleeding [FDA].", animal: LD, manage: "Assess the patient; stop or adjust the infusion [FDA]." },
  contra: ["Severe hypersensitivity (anaphylaxis) [FDA].", "Thrombocytopenia after previous tirofiban [FDA].", "Active internal bleeding, bleeding diathesis, major surgery or severe trauma within 1 month [FDA]."],
  ae: { common: ["Bleeding (mostly at the arterial access site) [FDA]."], serious: ["Major bleeding [FDA]", "Acute profound thrombocytopenia — stop tirofiban and heparin [FDA]"] },
  monitor: ["Platelet count from about 6 h after starting, then daily [FDA]; haemoglobin and access sites for bleeding [UNVERIFIED-KNOWLEDGE]."],
  local: notBT("Not stocked; eptifibatide is the comparable drug [BT-NEML]."),
  calc: [
    { drug: "tirofiban", indication_id: "bolus", label: "Bolus — 25 mcg/kg IV within 5 min", route: "IV", population: ADULT,
      basis: "mg_per_kg", dose: { value: 25, unit: "mcg", per: "dose" }, interval_h: null, divided_doses: 1, caps: {}, weight_basis: "actual",
      formulations: [{ form: "vial", strength: 250, unit: "mcg/mL" }, { form: "bag", strength: 50, unit: "mcg/mL" }], rounding: "To 0.1 mL",
      flags: ["Over ≤ 5 minutes; do not dilute", "Same bolus at any CrCl"], sources: ["FDA"] },
    { drug: "tirofiban", indication_id: "inf", label: "Infusion — 0.15 mcg/kg/min (amount per hour shown)", route: "IV infusion", population: ADULT,
      basis: "mg_per_kg", dose: { value: 9, unit: "mcg", per: "dose" }, interval_h: 1, caps: {}, weight_basis: "actual",
      formulations: [{ form: "bag", strength: 50, unit: "mcg/mL" }], rounding: "Pump rate to 0.1 mL/h",
      renal: [{ crcl_min: 0, crcl_max: 60, action: "reduce_dose", set_value: 4.5, interval_h: 1, note: "CrCl 60 or under: 0.075 mcg/kg/min" }],
      flags: ["= 0.15 mcg/kg/min, i.e. 9 mcg/kg per hour", "mL shown = pump rate in mL/h", "Up to 18 h"], sources: ["FDA"] }
  ],
  sources: [["FDA", "AGGRASTAT (tirofiban) injection — Medicure (NDA020912), label effective 2025-01-01", CU_DM("e850111f-e713-41a2-9c65-21c517cf5511")], ISMP_SRC, NEML_SRC],
  dose: { tagline: "GP IIb/IIIa blocker for NSTE-ACS — 25 mcg/kg bolus, then 0.15 mcg/kg/min (half if CrCl ≤ 60).",
    adult: [{ ind: "Bolus", text: "25 mcg/kg within 5 min.", calc: ["bolus"] }, { ind: "Infusion", text: "0.15 mcg/kg/min up to 18 h (0.075 if CrCl ≤ 60).", calc: ["inf"] }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("tolvaptan", {
  inn: "Tolvaptan", atc: "C03XA01", cls: "Vasopressin V2-receptor antagonist (aquaretic)",
  linked: ["demeclocycline", "furosemide"],
  forms: ["SAMSCA tablets 15, 30 mg [FDA].", "JYNARQUE tablets 15, 30, 45, 60, 90 mg (ADPKD, REMS) [FDA]."],
  moa: "Blocks V2 receptors in the collecting duct, causing free-water excretion and raising serum sodium [FDA].",
  pk: ["CYP3A substrate — strong inhibitors contraindicated; moderate inhibitors and strong inducers avoided [FDA]."],
  ind: { adult: ["SAMSCA: clinically significant hypervolaemic or euvolaemic hyponatraemia (Na < 125, or symptomatic and resistant to fluid restriction), incl. heart failure and SIADH [FDA].", "JYNARQUE: slowing kidney decline in rapidly progressing ADPKD [FDA]."], paed: ["Not established [FDA]."] },
  adult: [["Hyponatraemia (SAMSCA)", "In hospital: 15 mg once daily; after ≥ 24 h raise to 30 mg, max 60 mg once daily; no more than 30 days [FDA]."], ["During start", "No fluid restriction for first 24 h; drink to thirst; check sodium often — correction > 12 mmol/L in 24 h risks osmotic demyelination [FDA]."], ["ADPKD (JYNARQUE)", "45 mg on waking + 15 mg 8 h later; titrate weekly to 60 + 30 then 90 + 30 mg [FDA]."]],
  paed: { tiers: ["Not established [FDA]."], transition: "Adults.", calcNote: "Fixed dose." },
  adj: { hepatic: "Avoid in underlying liver disease (SAMSCA); stop if liver injury suspected [FDA].", pregnancy: "May cause fetal harm; breastfeeding not recommended [FDA].", other: "Not with hypertonic saline [FDA]." },
  tox: { human: "Single doses up to 480 mg tolerated in healthy subjects; overdose causes rising sodium, polyuria, thirst, dehydration [FDA].", animal: "No deaths in rats or dogs after single oral 2,000 mg/kg [FDA].", manage: "No specific antidote; fluids, watch sodium and volume [FDA]." },
  contra: ["ADPKD outside the REMS (SAMSCA) [FDA].", "Unable to sense or respond to thirst; hypovolaemic hyponatraemia; anuria [FDA].", "Strong CYP3A inhibitors; hypersensitivity [FDA]."],
  ae: { common: ["Thirst, dry mouth, asthenia, constipation, polyuria, hyperglycaemia [FDA]."], serious: ["Osmotic demyelination from over-rapid correction (boxed) [FDA]", "Serious, potentially fatal liver injury [FDA]", "Dehydration, hypovolaemia, hyperkalaemia [FDA]"] },
  monitor: ["Serum sodium frequently (e.g. 6–8 h) at start and titration; volume; LFTs (JYNARQUE: before, 2 and 4 weeks, monthly × 18 months, then 3-monthly) [FDA]."],
  local: notBT("Fluid restriction and hypertonic saline per protocol [BT-STG]."),
  calc: [
    { drug: "tolvaptan", indication_id: "hypona", label: "Hyponatraemia — 15 mg once daily (hospital start)", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 15, unit: "mg", per: "dose" }, interval_h: 24, caps: { max_single: 60, max_daily: 60, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "tab", strength: 15, unit: "mg/tab", whole: true }, { form: "tab", strength: 30, unit: "mg/tab", whole: true }], rounding: "Whole tablets",
      flags: ["Start and restart in hospital only", "Raise after ≥ 24 h to 30 mg, max 60 mg", "Na rise > 12 mmol/L per 24 h → osmotic demyelination", "Max 30 days (liver)"], sources: ["FDA"] }
  ],
  sources: [["FDA", "SAMSCA (tolvaptan) tablets — Otsuka (NDA022275), label effective 2026-05-07", CU_DM("5526617c-c7b9-4556-886d-729bbabbc566")], ["FDA", "JYNARQUE (tolvaptan) tablets — Otsuka (NDA204441), label effective 2026-09-30", CU_DM("3febc0a1-9e5a-4ce0-843d-210f21d862c4")], NEML_SRC],
  dose: { tagline: "Hyponatraemia (SIADH, heart failure) — 15 mg daily started in hospital; sodium checks to avoid over-correction.",
    boxedTitle: "Start in hospital and monitor sodium; not for ADPKD (SAMSCA)",
    boxed: "(A) Initiate and re-initiate in a hospital and monitor serum sodium: SAMSCA should be initiated and re-initiated in patients only in a hospital where serum sodium can be monitored closely. Too rapid correction of hyponatremia (e.g., >12 mEq/L/24 hours) can cause osmotic demyelination resulting in dysarthria, mutism, dysphagia, lethargy, affective changes, spastic quadriparesis, seizures, coma and death. In susceptible patients, including those with severe malnutrition, alcoholism or advanced liver disease, slower rates of correction may be advisable. (B) Not for use for autosomal dominant polycystic kidney disease (ADPKD): Because of the risk of hepatotoxicity, tolvaptan should not be used for ADPKD outside of the FDA-approved REMS. [FDA]. JYNARQUE boxed warning — Risk of serious liver injury: JYNARQUE (tolvaptan) can cause serious and potentially fatal liver injury. Acute liver failure requiring liver transplantation has been reported. Measure ALT, AST and bilirubin before initiating treatment, at 2 weeks and 4 weeks after initiation, then monthly for the first 18 months and every 3 months thereafter. Prompt action in response to laboratory abnormalities, signs, or symptoms indicative of hepatic injury can mitigate, but not eliminate, the risk of serious hepatotoxicity. Because of the risks of serious liver injury, JYNARQUE is available only through a restricted distribution program under a Risk Evaluation and Mitigation Strategy (REMS) called the Tolvaptan for ADPKD Shared System REMS. [FDA].",
    adult: [{ ind: "Hyponatraemia", text: "15 mg daily → 30 → max 60 mg; ≤ 30 days.", calc: ["hypona"] }, { ind: "ADPKD (Jynarque)", text: "45 + 15 mg daily → 90 + 30 mg." }],
    child: [{ ind: "—", text: "Not established." }] }
});


FDB_M("tigecycline", {
  inn: "Tigecycline", atc: "J01AA12", cls: "Glycylcycline (tetracycline-class) antibacterial",
  linked: ["minocycline", "doxycycline", "vancomycin", "linezolid"],
  forms: ["Powder for injection 50 mg vial [FDA]."],
  moa: "Binds the 30S ribosomal subunit and blocks protein synthesis; evades common tetracycline resistance [FDA].",
  pk: ["Long half-life (about 27–42 h) and large tissue distribution — low blood levels [UNVERIFIED-KNOWLEDGE].", "Biliary excretion; not removed by haemodialysis [FDA]."],
  ind: { adult: ["Complicated skin and skin-structure infections [FDA].", "Complicated intra-abdominal infections [FDA].", "Community-acquired bacterial pneumonia [FDA].", "Not for diabetic foot infection or hospital-acquired/ventilator pneumonia [FDA]."], paed: ["Under 18: not recommended [FDA]."] },
  adult: [["All indications", "100 mg IV, then 50 mg every 12 h, each over 30–60 min [FDA]."], ["Duration", "Skin / intra-abdominal 5–14 days; pneumonia 7–14 days [FDA]."], ["Severe hepatic impairment (Child–Pugh C)", "100 mg, then 25 mg every 12 h [FDA]."]],
  paed: { tiers: ["Under 18 years: not recommended (higher mortality signal) [FDA]."], transition: "Adults.", calcNote: "Fixed dose." },
  adj: { hepatic: "Child–Pugh C: maintenance 25 mg every 12 h [FDA].", renal: "No change; not removed by haemodialysis [FDA].", pregnancy: "Tooth discoloration and bone-growth inhibition in later pregnancy; avoid breastfeeding over 3 weeks [FDA]." },
  tox: { human: "Single 300 mg over 60 min: more nausea and vomiting [FDA].", animal: LD, manage: "Supportive; not dialysable [FDA]." },
  contra: ["Hypersensitivity to tigecycline (anaphylaxis reported) [FDA]."],
  ae: { common: ["Nausea, vomiting, diarrhoea, abdominal pain, headache, raised ALT [FDA]."], serious: ["Increased all-cause mortality (boxed) [FDA]", "Hepatotoxicity; pancreatitis (fatal cases); hypofibrinogenaemia; C. difficile diarrhoea [FDA]", "Tooth discoloration and enamel hypoplasia under 8 years [FDA]"] },
  monitor: ["Coagulation incl. fibrinogen at baseline and regularly; LFTs; amylase/lipase if abdominal pain [FDA]."],
  local: notBT("Reserve drug; not stocked [BT-NEML]."),
  calc: [
    { drug: "tigecycline", indication_id: "load", label: "First dose — 100 mg IV", route: "IV", population: ADULT,
      basis: "fixed", dose: { value: 100, unit: "mg", per: "dose" }, interval_h: null, divided_doses: 1, caps: { max_single: 100, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "vial", strength: 50, unit: "mg/vial" }], rounding: "Whole vials", flags: ["Over 30–60 min", "Then 50 mg every 12 h"], sources: ["FDA"] },
    { drug: "tigecycline", indication_id: "maint", label: "Maintenance — 50 mg every 12 h", route: "IV", population: ADULT,
      basis: "fixed", dose: { value: 50, unit: "mg", per: "dose" }, interval_h: 12, caps: { max_single: 50, max_daily: 100, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "vial", strength: 50, unit: "mg/vial" }], rounding: "Whole vials", flags: ["Child–Pugh C: 25 mg every 12 h", "Reserve for when alternatives are unsuitable"], sources: ["FDA"] }
  ],
  sources: [["FDA", "TYGACIL (tigecycline) for injection — Pfizer/Wyeth (NDA021821), label effective 2025-11-18", CU_DM("2ccdb48e-c14a-4eeb-348c-4920ccfd7465")], NEML_SRC],
  dose: { tagline: "Reserve IV antibiotic — 100 mg then 50 mg every 12 h; higher mortality, so only when alternatives fail.",
    boxedTitle: "All-cause mortality",
    boxed: "An increase in all-cause mortality has been observed in a meta-analysis of Phase 3 and 4 clinical trials in TYGACIL-treated patients versus comparator. The cause of this mortality risk difference of 0.6% (95% CI 0.1, 1.2) has not been established. TYGACIL should be reserved for use in situations when alternative treatments are not suitable. [FDA].",
    adult: [{ ind: "cSSSI / cIAI / CABP", text: "100 mg, then 50 mg every 12 h.", calc: ["load", "maint"] }],
    child: [{ ind: "—", text: "Not recommended under 18 years." }] }
});

FDB_M("tedizolid", {
  inn: "Tedizolid", atc: "J01XX11", cls: "Oxazolidinone antibacterial",
  linked: ["linezolid", "vancomycin", "daptomycin"],
  forms: ["Tablets 200 mg; powder for injection 200 mg vial [FDA]."],
  moa: "Binds the 50S ribosomal subunit and blocks protein synthesis (Gram-positives incl. MRSA) [FDA].",
  pk: ["Once daily; haemodialysis does not remove it [FDA].", "Oral tedizolid raises BCRP substrates (e.g. rosuvastatin) [FDA]."],
  ind: { adult: ["Acute bacterial skin and skin-structure infections (ABSSSI) [FDA]."], paed: ["ABSSSI from ≥ 26 weeks' gestational age and ≥ 1 kg [FDA]."] },
  adult: [["ABSSSI", "200 mg once daily PO or IV over 1 h for 6 days [FDA]."]],
  paed: { tiers: ["≥ 35 kg: 200 mg once daily (IV or tablet) × 6 days [FDA].", "IV, twice daily over 1 h × 6 days: 1–<2 kg 3 mg/kg; 2–<3 kg 6 mg; 3–<6 kg 12 mg; 6–<10 kg 20 mg; 10–<14 kg 30 mg; 14–<20 kg 40 mg; 20–<35 kg 60 mg [FDA].", "No tablets under 35 kg [FDA]."], transition: "200 mg once daily from 35 kg.", calcNote: "Weight bands (IV) under 35 kg." },
  adj: { renal: "No adjustment; not removed by haemodialysis [FDA].", pregnancy: "May cause fetal harm (animal data) [FDA]." },
  tox: { human: "Limited data [FDA].", animal: LD, manage: "Stop; supportive; haemodialysis does not remove it [FDA]." },
  contra: ["None [FDA]."],
  ae: { common: ["Nausea, headache, diarrhoea, vomiting, dizziness [FDA]."], serious: ["Serotonin syndrome with serotonergic drugs [FDA]", "C. difficile diarrhoea; myelosuppression (dose- and duration-related); peripheral and optic neuropathy reported with the class beyond 28 days [FDA]"] },
  monitor: ["Clinical response; serotonin signs with SSRIs etc.; CBC if longer use [UNVERIFIED-KNOWLEDGE]."],
  local: notBT("Linezolid/vancomycin per local availability [BT-NEML]."),
  calc: [
    { drug: "tedizolid", indication_id: "adult", label: "ABSSSI — 200 mg once daily × 6 days (≥ 35 kg)", route: "PO/IV", population: pop(0, null, 35, null),
      basis: "fixed", dose: { value: 200, unit: "mg", per: "dose" }, interval_h: 24, caps: { max_single: 200, max_daily: 200, unit: "mg" }, weight_basis: "actual",
      formulations: [{ form: "tab", strength: 200, unit: "mg/tab", whole: true }, { form: "vial", strength: 200, unit: "mg/vial" }], rounding: "Whole tablet or vial", flags: ["IV over 1 h", "6 days"], sources: ["FDA"] },
    { drug: "tedizolid", indication_id: "child", label: "Child 2–<35 kg — IV twice daily by weight", route: "IV", population: pop(0, 215.99, 2, 35),
      basis: "band", bands: [{ min_weight_kg: 2, max_weight_kg: 3, text: "6 mg IV twice daily", daily: 12 }, { min_weight_kg: 3, max_weight_kg: 6, text: "12 mg IV twice daily", daily: 24 }, { min_weight_kg: 6, max_weight_kg: 10, text: "20 mg IV twice daily", daily: 40 }, { min_weight_kg: 10, max_weight_kg: 14, text: "30 mg IV twice daily", daily: 60 }, { min_weight_kg: 14, max_weight_kg: 20, text: "40 mg IV twice daily", daily: 80 }, { min_weight_kg: 20, max_weight_kg: 35, text: "60 mg IV twice daily", daily: 120 }],
      dose: { value: 0, unit: "mg", per: "dose" }, interval_h: 12, caps: {}, weight_basis: "actual", formulations: [{ form: "soln", strength: 0.8, unit: "mg/mL" }], renal: [],
      flags: ["Stock solution 0.8 mg/mL", "Each over 1 h; 6 days", "≥ 26 weeks' gestational age only", "1–<2 kg: 3 mg/kg twice daily"], sources: ["FDA"] },
    { drug: "tedizolid", indication_id: "tiny", label: "Infant 1–<2 kg — 3 mg/kg IV twice daily", route: "IV", population: pop(0, 24, 1, 2),
      basis: "mg_per_kg", dose: { value: 3, unit: "mg", per: "dose" }, interval_h: 12, caps: {}, weight_basis: "actual",
      formulations: [{ form: "soln", strength: 0.8, unit: "mg/mL" }], rounding: "To 0.1 mL", flags: ["≥ 26 weeks' gestational age", "Over 1 h; 6 days"], sources: ["FDA"] }
  ],
  sources: [["FDA", "SIVEXTRO (tedizolid phosphate) tablets and injection — Merck (NDA205436, NDA205435), label effective 2026-02-27", CU_DM("75672079-589f-451a-bdbf-eaebcfcc80a9")], NEML_SRC],
  dose: { tagline: "Once-daily oxazolidinone for skin infections — 200 mg × 6 days; children under 35 kg IV by weight band.",
    adult: [{ ind: "ABSSSI", text: "200 mg once daily × 6 days.", calc: ["adult"] }],
    child: [{ ind: "≥ 35 kg", text: "200 mg once daily.", calc: ["adult"] }, { ind: "2–<35 kg", text: "IV twice daily by weight band.", calc: ["child"] }, { ind: "1–<2 kg", text: "3 mg/kg IV twice daily.", calc: ["tiny"] }] }
});


FDB_M("telavancin", {
  inn: "Telavancin", atc: "J01XA03", cls: "Lipoglycopeptide antibacterial",
  linked: ["vancomycin", "daptomycin", "linezolid"],
  forms: ["Powder for injection 750 mg vial (15 mg/mL after reconstitution) [FDA]."],
  moa: "Inhibits cell-wall synthesis and disrupts the bacterial membrane (Gram-positives incl. MRSA) [FDA].",
  pk: ["Renal elimination — dose by CrCl (Cockcroft–Gault with ideal body weight; actual weight if lower) [FDA]."],
  ind: { adult: ["Complicated skin and skin-structure infections [FDA].", "HABP/VABP due to S. aureus when alternatives are unsuitable [FDA]."], paed: ["Not established; poor outcomes under 1 year [FDA]."] },
  adult: [["cSSSI", "10 mg/kg IV over 60 min every 24 h for 7–14 days [FDA]."], ["HABP/VABP", "10 mg/kg IV over 60 min every 24 h for 7–21 days [FDA]."], ["Kidney function", "CrCl > 50: 10 mg/kg every 24 h; 30–50: 7.5 mg/kg every 24 h; 10–<30: 10 mg/kg every 48 h; < 10 or dialysis: no recommendation [FDA]."]],
  paed: { tiers: ["Not established [FDA]."], transition: "Adults.", calcNote: "mg/kg actual weight; renal bands." },
  adj: { renal: "CrCl ≤ 50 lowers efficacy and raised mortality in HABP/VABP (boxed) [FDA].", pregnancy: "Verify pregnancy status before starting; contraception during and 2 days after [FDA]." },
  tox: { human: "No specific data [FDA].", animal: LD, manage: "Stop; supportive; preserve GFR and monitor renal function [FDA]." },
  contra: ["IV unfractionated heparin (telavancin falsely raises aPTT) [FDA].", "Known hypersensitivity [FDA]."],
  ae: { common: ["Taste disturbance, nausea, vomiting, foamy urine [FDA]."], serious: ["Nephrotoxicity (boxed) [FDA]", "QTc prolongation; infusion reactions (red-man type); C. difficile diarrhoea; hypersensitivity [FDA]", "False prolongation of PT/INR/aPTT for up to 18 h [FDA]"] },
  monitor: ["Creatinine at baseline, every 48–72 h and at end [UNVERIFIED-KNOWLEDGE]; draw coagulation tests just before the next dose [FDA]."],
  local: notBT("Vancomycin is the usual MRSA drug [BT-NEML]."),
  calc: [
    { drug: "telavancin", indication_id: "adult", label: "cSSSI / HABP — 10 mg/kg IV every 24 h", route: "IV", population: ADULT,
      basis: "mg_per_kg", dose: { value: 10, unit: "mg", per: "dose" }, interval_h: 24, caps: {}, weight_basis: "actual",
      formulations: [{ form: "vial", strength: 15, unit: "mg/mL" }], rounding: "To 1 mL",
      renal: [{ crcl_min: 30, crcl_max: 50, action: "reduce_dose", set_value: 7.5, interval_h: 24, note: "CrCl 30–50: 7.5 mg/kg every 24 h" }, { crcl_min: 10, crcl_max: 29.999, action: "reduce_dose", set_value: 10, interval_h: 48, note: "CrCl 10–<30: 10 mg/kg every 48 h" }, { crcl_min: 0, crcl_max: 9.999, action: "avoid", note: "CrCl under 10 or dialysis: no dose recommendation" }],
      flags: ["Over 60 min", "CrCl by Cockcroft–Gault with ideal body weight", "Pregnancy test first", "Not with IV unfractionated heparin"], sources: ["FDA"] }
  ],
  sources: [["FDA", "VIBATIV (telavancin) for injection — Cumberland (NDA022110), label effective 2025-12-19", CU_DM("5359b759-db7c-4672-9e8a-59c93869bd91")], NEML_SRC],
  dose: { tagline: "Once-daily MRSA lipoglycopeptide — 10 mg/kg (adjust for CrCl); kidney toxicity and fetal risk.",
    boxedTitle: "Mortality in HABP/VABP with renal impairment; nephrotoxicity; embryo-fetal toxicity",
    boxed: "Patients with pre-existing moderate/severe renal impairment (CrCl ≤ 50 mL/min) who were treated with VIBATIV for hospital-acquired bacterial pneumonia/ventilator-associated bacterial pneumonia (HABP/VABP) had increased mortality observed versus vancomycin. Use of VIBATIV in patients with pre-existing moderate/severe renal impairment (CrCl ≤ 50 mL/min) should be considered only when the anticipated benefit to the patient outweighs the potential risk. Nephrotoxicity: New onset or worsening renal impairment has occurred. Monitor renal function in all patients. Embryofetal Toxicity: VIBATIV may cause fetal harm. In animal reproduction studies, adverse developmental outcomes were observed in 3 animal species at clinically relevant doses. Verify pregnancy status in females of reproductive potential prior to initiating VIBATIV. Advise pregnant women of the potential risk to a fetus. Advise females of reproductive potential to use effective contraception during treatment with VIBATIV and for 2 days after the final dose. [FDA].",
    adult: [{ ind: "cSSSI / HABP / VABP", text: "10 mg/kg every 24 h (renal bands).", calc: ["adult"] }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("tecovirimat", {
  inn: "Tecovirimat", atc: "J05AX24", cls: "Orthopoxvirus VP37 inhibitor (antiviral)",
  linked: [],
  forms: ["Capsules 200 mg; injection 200 mg/20 mL (10 mg/mL) [FDA]."],
  moa: "Inhibits the orthopoxvirus VP37 envelope-wrapping protein, stopping release of virus from cells [FDA].",
  pk: ["Take capsules within 30 min after a moderate- or high-fat meal [FDA].", "Weak CYP3A inducer; with repaglinide may cause hypoglycaemia [FDA]."],
  ind: { adult: ["Smallpox (efficacy from animal studies only) [FDA]."], paed: ["Smallpox, from 3 kg [FDA]."] },
  adult: [["Oral, 40–<120 kg", "600 mg every 12 h × 14 days [FDA]."], ["Oral, ≥ 120 kg", "600 mg every 8 h × 14 days [FDA]."], ["IV (if unable to swallow)", "35–<120 kg 200 mg every 12 h; ≥ 120 kg 300 mg every 12 h; each over 6 h, up to 14 days [FDA]."]],
  paed: { tiers: ["Oral (capsule contents mixed in 30 mL liquid or soft food): 13–<25 kg 200 mg every 12 h; 25–<40 kg 400 mg every 12 h [FDA].", "IV: 3–<35 kg 6 mg/kg every 12 h over 6 h [FDA].", "Switch to capsules from 13 kg when oral tolerated [FDA]."], transition: "Adult bands from 40 kg.", calcNote: "Weight bands." },
  adj: { renal: "IV contraindicated if CrCl < 30 (cyclodextrin excipient); capsules no change [FDA].", pregnancy: "No human data [FDA]; breastfeeding not recommended in smallpox [FDA]." },
  tox: { human: "No overdose experience; not removed by haemodialysis [FDA].", animal: LD, manage: "Monitor and support [FDA]." },
  contra: ["Injection: CrCl < 30 [FDA].", "Capsules: none [FDA]."],
  ae: { common: ["Capsules: headache, nausea, abdominal pain, vomiting [FDA].", "Injection: infusion-site reactions, headache [FDA]."], serious: ["Hypoglycaemia with repaglinide [FDA]"] },
  monitor: ["Glucose if on repaglinide; creatinine before IV use [FDA]."],
  local: notBT("Strategic-stockpile drug; obtain via public-health authorities [UNVERIFIED-KNOWLEDGE]."),
  calc: [
    { drug: "tecovirimat", indication_id: "oral", label: "Oral — by weight, every 12 h × 14 days (≥ 13 kg)", route: "PO", population: pop(0, null, 13, null),
      basis: "band", bands: [{ min_weight_kg: 13, max_weight_kg: 25, text: "200 mg (1 capsule) every 12 h", daily: 400 }, { min_weight_kg: 25, max_weight_kg: 40, text: "400 mg (2 capsules) every 12 h", daily: 800 }, { min_weight_kg: 40, max_weight_kg: 120, text: "600 mg (3 capsules) every 12 h", daily: 1200 }, { min_weight_kg: 120, max_weight_kg: null, text: "600 mg (3 capsules) every 8 h", daily: 1800 }],
      dose: { value: 0, unit: "mg", per: "dose" }, interval_h: 12, caps: {}, weight_basis: "actual", formulations: [{ form: "cap", strength: 200, unit: "mg/cap" }], renal: [],
      flags: ["Within 30 min after a fatty meal", "Can open capsules into 30 mL liquid or soft food", "14 days"], sources: ["FDA"] },
    { drug: "tecovirimat", indication_id: "iv_child", label: "IV 3–<35 kg — 6 mg/kg every 12 h", route: "IV", population: pop(0, null, 3, 35),
      basis: "mg_per_kg", dose: { value: 6, unit: "mg", per: "dose" }, interval_h: 12, caps: {}, weight_basis: "actual",
      formulations: [{ form: "inj", strength: 10, unit: "mg/mL" }], rounding: "To 0.1 mL",
      renal: [{ crcl_min: 0, crcl_max: 29.999, action: "avoid", note: "CrCl under 30: IV contraindicated" }], flags: ["Over 6 h by pump", "Switch to capsules when possible (≥ 13 kg)"], sources: ["FDA"] },
    { drug: "tecovirimat", indication_id: "iv_adult", label: "IV ≥ 35 kg — 200 mg every 12 h (300 mg if ≥ 120 kg)", route: "IV", population: pop(0, null, 35, null),
      basis: "band", bands: [{ min_weight_kg: 35, max_weight_kg: 120, text: "200 mg IV every 12 h", daily: 400 }, { min_weight_kg: 120, max_weight_kg: null, text: "300 mg IV every 12 h", daily: 600 }],
      dose: { value: 0, unit: "mg", per: "dose" }, interval_h: 12, caps: {}, weight_basis: "actual", formulations: [{ form: "inj", strength: 10, unit: "mg/mL" }],
      renal: [{ crcl_min: 0, crcl_max: 29.999, action: "avoid", note: "CrCl under 30: IV contraindicated" }], flags: ["Over 6 h by pump", "Up to 14 days"], sources: ["FDA"] }
  ],
  sources: [["FDA", "TPOXX (tecovirimat) capsules and injection — SIGA (NDA208627, NDA214518), label effective 2025-12-31", CU_DM("fce826ab-4d6a-4139-a2ee-a304a913a253")], NEML_SRC],
  dose: { tagline: "Smallpox antiviral — 600 mg every 12 h × 14 days (adults 40–120 kg); weight bands for children.",
    adult: [{ ind: "Smallpox (oral)", text: "600 mg every 12 h × 14 days.", calc: ["oral"] }, { ind: "IV", text: "200 mg every 12 h over 6 h.", calc: ["iv_adult"] }],
    child: [{ ind: "≥ 13 kg oral", text: "200–600 mg every 12 h by weight.", calc: ["oral"] }, { ind: "3–<35 kg IV", text: "6 mg/kg every 12 h.", calc: ["iv_child"] }] }
});


})();
/* Brands (PharmEasy India, MedEx Bangladesh), 2026-12-09 */
(function(){ const B = {"tirofiban":{"IN":[["Aggramed","Zydus Healthcare Limited","Aggramed Infusion 100Ml"]],"BD":[["Fibanix","Beacon Pharmaceuticals PLC","12.5 mg/250 ml"]],"src":["https://pharmeasy.in/online-medicine-order/aggramed-inf-100ml-33231","https://medex.com.bd/brands/37323/fibanix-125-mg-iv-infusion"]},"tolvaptan":{"IN":[["Tolvanol","Knoll Healthcare Pvt Ltd","Tolvanol 15Mg Strip Of 4 Tablets"],["Hyponat","Zydus Healthcare Limited","Hyponat O 15Mg Strip Of 10 Tablets"],["Tvaptan","Centaur Pharmaceuticals Pvt Ltd","Tvaptan 15Mg Strip Of 10 Tablets"]],"BD":[["Vaptan","Popular Pharmaceuticals PLC","15 mg"],["Tolvan","Eskayef Pharmaceuticals Ltd","15 mg"]],"src":["https://pharmeasy.in/online-medicine-order/tolvanol-15mg-strip-of-4-tablets-4504253","https://pharmeasy.in/online-medicine-order/hyponat-o-15mg-strip-of-10-tablets-30675","https://pharmeasy.in/online-medicine-order/tvaptan-15mg-strip-of-10-tablets-4320558","https://medex.com.bd/brands/30065/vaptan-15-mg-tablet","https://medex.com.bd/brands/38531/tolvan-15-mg-tablet"]},"tigecycline":{"IN":[["Tiganex","Cipla Limited","Tiganex 50Mg Dry Vial Of 1 Powder For Injection"],["Tigefic","Gufic Biosciences Ltd","Tigefic Plus Injection 1 No's"],["Innocycline","Bdr Pharmaceuticals Internationals Pvt Ltd","Innocycline 50Mg Dry Vial Of 1 Powder For Injection"]],"BD":[["Widebac","Incepta Pharmaceuticals Ltd","50 mg/vial"],["Tygacil","Radiant Pharmaceuticals Ltd","50 mg/vial"],["Tegalon","Healthcare Pharmaceuticals Ltd","50 mg/vial"]],"src":["https://pharmeasy.in/online-medicine-order/tiganex-inj-91852","https://pharmeasy.in/online-medicine-order/tigefic-plus-injection-1-no-s-3742562","https://pharmeasy.in/online-medicine-order/innocycline-50-mg-injection-1-no-s-4113885","https://medex.com.bd/brands/8982/widebac-50-mg-iv-infusion","https://medex.com.bd/brands/30021/tygacil-50-mg-iv-infusion","https://medex.com.bd/brands/34672/tegalon-50-mg-iv-infusion"]},"tedizolid":{"IN":[["Starizo","Ranbaxy Laboratories (sun Pharma)","Starizo 200 Strip Of 6 Tablets"],["Tedioxa","Mankind Pharmaceuticals Ltd","Tedioxa 200Mg Strip Of 6 Tablets"],["Tedirex","Torrent Pharmaceuticals Ltd","Tedirex 200Mg Strip Of 6 Tablets"]],"BD":[["Tezolin","Beximco Pharmaceuticals PLC","200 mg"],["Tezolid","Incepta Pharmaceuticals Ltd","200 mg"],["Celutis","General Pharmaceuticals Ltd","200 mg"]],"src":["https://pharmeasy.in/online-medicine-order/starizo-200-tablet-6-no-s-4265095","https://pharmeasy.in/online-medicine-order/tedioxa-200mg-strip-of-6-tablets-4750524","https://pharmeasy.in/online-medicine-order/tedirex-200mg-strip-of-6-tablets-4597948","https://medex.com.bd/brands/26034/tezolin-200-mg-tablet","https://medex.com.bd/brands/26036/tezolid-200-mg-tablet","https://medex.com.bd/brands/29118/celutis-200-mg-tablet"]}};
  Object.entries(B).forEach(([id,b]) => { if (window.FDB && window.FDB[id] && !((window.FDB[id].brands||{}).IN||[]).length) window.FDB[id].brands = b; }); })();
/* Brands (PharmEasy India, MedEx Bangladesh), 2026-12-09 */
(function(){ const B = {};
  Object.entries(B).forEach(([id,b]) => { if (window.FDB && window.FDB[id] && !((window.FDB[id].brands||{}).IN||[]).length) window.FDB[id].brands = b; }); })();
