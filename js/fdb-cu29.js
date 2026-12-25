/* Clinical Disease Guide — Drug monograph database, batch CU-29 (9 Dec 2026): treprostinil, vorapaxar, ticlopidine, urokinase, reteplase.
   Common drugs, priority list (antithrombotics / PAH). Sources: FDA labels (DailyMed set IDs).
   Same rules as js/fdb-a2.js. Uses FDB_M from js/fdb-a2.js (must load after it). */
(function () { // CU-29 scope
const NEML_SRC = ["BT-NEML", "National Essential Medicines List 2025 — Ministry of Health, Bhutan", ""];
const ISMP_SRC = ["ISMP", "ISMP list of high-alert medications in acute care settings — ISMP/ECRI", "https://home.ecri.org/blogs/guidance-insights-tools/high-alert-medications-in-acute-care-settings"];
const CU_DM = id => "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=" + id;
const notBT = (alt) => ({ neml: "Not on the Bhutan NEML 2025 [BT-NEML]." + (alt ? " " + alt : ""), strengths: "Not available through the Bhutan formulary.", stg: "Not in Bhutan STG 2024 [BT-STG]." });
const LD = "Animal LD50: Not established in primary source. [NEP]";
const ADULT = { min_age_months: 216, max_age_months: null, min_weight_kg: null, max_weight_kg: null };
const ANTITHROMB = "High-alert medication (antithrombotic agent) [ISMP]";
const THROMBOLYTIC = "High-alert medication (thrombolytic) [ISMP]";

FDB_M("treprostinil", {
  inn: "Treprostinil", atc: "B01AC21", cls: "Prostacyclin analogue (pulmonary vasodilator)", risk: "Standard",
  linked: ["epoprostenol", "iloprost", "selexipag", "sildenafil", "bosentan", "ambrisentan"],
  forms: ["Injection 1, 2.5, 5, 10 mg/mL in 20 mL vials (SC or IV infusion) [FDA].", "Inhalation and oral extended-release forms also exist [UNVERIFIED-KNOWLEDGE]."],
  moa: "Prostacyclin mimetic: dilates pulmonary and systemic arteries and inhibits platelet aggregation [UNVERIFIED-KNOWLEDGE].",
  pk: ["Terminal half-life about 4 h (SC) [FDA].", "Not removed by dialysis; no kidney adjustment [FDA]."],
  ind: { adult: ["Pulmonary arterial hypertension (WHO group 1, NYHA II–IV) to reduce exercise symptoms [FDA].", "To reduce deterioration when switching from epoprostenol [UNVERIFIED-KNOWLEDGE]."], paed: ["Not established [FDA]."] },
  adult: [["PAH, new to prostacyclin", "Continuous SC infusion (preferred) or IV: start 1.25 ng/kg/min; increase by 1.25 ng/kg/min weekly for 4 weeks, then by 2.5 ng/kg/min weekly [FDA]."], ["Not tolerated at start", "Reduce to 0.625 ng/kg/min [FDA]."], ["Mild–moderate liver impairment", "Start 0.625 ng/kg/min [FDA]."], ["From epoprostenol", "Increase treprostinil while lowering epoprostenol, with close observation [FDA]."], ["Stopping", "Avoid abrupt cessation or large sudden cuts [FDA]."]],
  paed: { tiers: ["Pulmonary hypertension (limited data, specialist): IV/SC start 2 nanograms/kg/min with careful increases; inhaled 1–9 breaths every 6 h (Harriet Lane)"], transition: "Adults.", calcNote: "Continuous infusion in ng/kg/min — pump settings by specialist team." },
  adj: { renal: "No adjustment [FDA].", hepatic: "Mild–moderate: start 0.625 ng/kg/min; severe: not studied [FDA].", other: "IV route via central line carries bloodstream infection risk [UNVERIFIED-KNOWLEDGE]." },
  tox: { human: "Flushing, headache, hypotension, nausea, vomiting, diarrhoea — usually settle with dose reduction [FDA].", animal: LD, manage: "Reduce or hold infusion; supportive [FDA]." },
  contra: ["None [FDA]."],
  ae: { common: ["Infusion-site pain and reaction (SC), headache, diarrhoea, nausea, jaw pain, flushing [UNVERIFIED-KNOWLEDGE]."], serious: ["Worsening PAH on abrupt withdrawal [FDA]", "Catheter bloodstream infection (IV) [UNVERIFIED-KNOWLEDGE]", "Bleeding with anticoagulants [UNVERIFIED-KNOWLEDGE]"] },
  monitor: ["Symptoms, exercise capacity, BP, infusion site, pump function [UNVERIFIED-KNOWLEDGE]."],
  local: notBT("Specialist PAH centre only; sildenafil is the usual PAH option."),
  calc: [],
  sources: [["Harriet Lane", "The Harriet Lane Handbook, 23rd ed. (Johns Hopkins Hospital; Elsevier 2023) — Chapter 30 Formulary and Chapter 31 Drugs in Kidney Failure; children's doses checked Dec 2026", ""], ["FDA", "Treprostinil injection — label effective 2026-11-24 (generic of Remodulin)", CU_DM("4a684b13-669d-4721-8ed4-30cc7762b0b8")], NEML_SRC],
  dose: { tagline: "Continuous SC/IV prostacyclin for PAH — start 1.25 ng/kg/min, raise weekly; never stop suddenly.",
    adult: [{ ind: "PAH", text: "Start 1.25 ng/kg/min SC/IV; +1.25 weekly × 4, then +2.5 weekly." }],
    child: [{ ind: "Pulmonary hypertension (specialist)", text: "IV/SC start 2 nanograms/kg/min; inhaled 1–9 breaths every 6 h (Harriet Lane)." }] }
});

FDB_M("vorapaxar", {
  inn: "Vorapaxar", atc: "B01AC26", cls: "Protease-activated receptor-1 (PAR-1) antagonist (antiplatelet)", risk: ANTITHROMB,
  linked: ["aspirin", "clopidogrel"],
  forms: ["Tablets 2.08 mg (Zontivity) [FDA]."],
  moa: "Blocks the thrombin receptor PAR-1 on platelets [FDA].",
  pk: ["Platelet inhibition lasts for weeks after stopping [FDA]."],
  ind: { adult: ["Reduce thrombotic CV events after myocardial infarction or in peripheral arterial disease, added to aspirin and/or clopidogrel [FDA]."], paed: ["Not established [UNVERIFIED-KNOWLEDGE]."] },
  adult: [["Post-MI or PAD", "2.08 mg once daily with aspirin and/or clopidogrel; no experience as sole antiplatelet [FDA]."]],
  paed: { tiers: ["Not established [UNVERIFIED-KNOWLEDGE]."], transition: "Adults.", calcNote: "Fixed dose." },
  adj: { other: "Stop if stroke, TIA or ICH occurs [FDA]." },
  tox: { human: "No reversal; dialysis and platelet transfusion not expected to help; effect lasts weeks [FDA].", animal: LD, manage: "Supportive; no standard test of bleeding risk [FDA]." },
  contra: ["History of stroke, TIA or intracranial haemorrhage [FDA].", "Active pathological bleeding [FDA]."],
  ae: { common: ["Bleeding (minor and major) [UNVERIFIED-KNOWLEDGE]."], serious: ["Intracranial and fatal bleeding (boxed) [FDA]"] },
  monitor: ["Bleeding signs [UNVERIFIED-KNOWLEDGE]."],
  local: notBT("Aspirin and clopidogrel are the NEML antiplatelets."),
  calc: [
    { drug: "vorapaxar", indication_id: "adult", label: "Post-MI / PAD — 2.08 mg once daily", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 2.08, unit: "mg", per: "dose" }, interval_h: 24, caps: { max_single: 2.08, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "tablet", strength: 2.08, unit: "mg", whole: true }], rounding: "1 tablet", flags: ["With aspirin and/or clopidogrel", "Never after stroke/TIA/ICH"], sources: ["FDA"] }
  ],
  sources: [["FDA", "ZONTIVITY (vorapaxar) tablets — label effective 2022-10-18", CU_DM("f2abe3ed-ed3d-4215-a489-b18341ce85bc")], ISMP_SRC, NEML_SRC],
  dose: { tagline: "PAR-1 antiplatelet add-on after MI or for PAD — 2.08 mg once daily; never after stroke.",
    boxedTitle: "Bleeding risk",
    boxed: "Do not use ZONTIVITY in patients with a history of stroke, transient ischemic attack (TIA), or intracranial hemorrhage (ICH); or active pathological bleeding. Antiplatelet agents, including ZONTIVITY, increase the risk of bleeding, including ICH and fatal bleeding. [FDA].",
    adult: [{ ind: "Post-MI / PAD", text: "2.08 mg once daily.", calc: ["adult"] }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("ticlopidine", {
  inn: "Ticlopidine", atc: "B01AC05", cls: "Thienopyridine P2Y12 antiplatelet (first generation)", risk: ANTITHROMB,
  linked: ["clopidogrel", "aspirin", "prasugrel", "ticagrelor"],
  forms: ["Tablets 250 mg (as hydrochloride) [FDA]."],
  moa: "Irreversibly blocks the platelet ADP (P2Y12) receptor [UNVERIFIED-KNOWLEDGE].",
  pk: ["Take with food [FDA]."],
  ind: { adult: ["Reduce thrombotic stroke risk after stroke precursors or completed thrombotic stroke — reserved for aspirin-intolerant/failure because of blood dyscrasias [FDA].", "With aspirin for up to 30 days after coronary stenting [FDA]."], paed: ["Not established [UNVERIFIED-KNOWLEDGE]."] },
  adult: [["Stroke prevention", "250 mg twice daily with food [FDA]."], ["Coronary stent", "250 mg twice daily with food plus aspirin, up to 30 days [FDA]."]],
  paed: { tiers: ["Not established [UNVERIFIED-KNOWLEDGE]."], transition: "Adults.", calcNote: "Fixed dose." },
  adj: { hepatic: "Contraindicated in severe liver impairment [FDA].", other: "Blood tests before starting and every 2 weeks for the first 3 months [FDA]; stop at once if neutropenia or TTP [FDA]. Clopidogrel has largely replaced it [UNVERIFIED-KNOWLEDGE]." },
  tox: { human: "One 6,000 mg overdose: only longer bleeding time and raised ALT; recovered [FDA].", animal: LD, manage: "Supportive [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Hypersensitivity [FDA].", "Neutropenia, thrombocytopenia, or past TTP or aplastic anaemia [FDA].", "Haemostatic disorder or active bleeding (e.g. peptic ulcer, intracranial) [FDA].", "Severe liver impairment [FDA]."],
  ae: { common: ["Diarrhoea, nausea, rash [UNVERIFIED-KNOWLEDGE]."], serious: ["Neutropenia/agranulocytosis, TTP, aplastic anaemia (boxed) [FDA]", "Bleeding [UNVERIFIED-KNOWLEDGE]"] },
  monitor: ["Blood counts and clinical review closely for the first 3 months [FDA]."],
  local: notBT("Use clopidogrel (NEML)."),
  calc: [
    { drug: "ticlopidine", indication_id: "adult", label: "Stroke prevention / stent — 250 mg twice daily", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 250, unit: "mg", per: "dose" }, interval_h: 12, caps: { max_single: 250, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "tablet", strength: 250, unit: "mg", whole: true }], rounding: "1 tablet", flags: ["With food", "Blood counts for 3 months", "Stent: with aspirin, ≤ 30 days"], sources: ["FDA"] }
  ],
  sources: [["FDA", "Ticlopidine hydrochloride tablets USP — label 2015-06-09 (last FDA label)", CU_DM("58a10974-70ca-35c7-cb21-406ddf0e7249")], ISMP_SRC, NEML_SRC],
  dose: { tagline: "Old P2Y12 antiplatelet — 250 mg twice daily with food; life-threatening blood dyscrasias, so clopidogrel is preferred.",
    boxedTitle: "Life-threatening haematological reactions",
    boxed: "Ticlopidine can cause life-threatening hematological adverse reactions, including neutropenia/agranulocytosis, thrombotic thrombocytopenic purpura (TTP) and aplastic anemia. Severe hematological adverse reactions may occur within a few days of the start of therapy. The incidence of TTP peaks after about 3 to 4 weeks of therapy and neutropenia peaks at approximately 4 to 6 weeks. The incidence of aplastic anemia peaks after about 4 to 8 weeks of therapy. During the first 3 months of treatment, patients receiving ticlopidine must, therefore, be hematologically and clinically monitored for evidence of neutropenia or TTP. If any such evidence is seen, ticlopidine should be immediately discontinued. [FDA].",
    adult: [{ ind: "Stroke prevention / stent", text: "250 mg twice daily.", calc: ["adult"] }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("urokinase", {
  inn: "Urokinase", atc: "B01AD04", cls: "Thrombolytic (plasminogen activator)", risk: THROMBOLYTIC,
  linked: ["alteplase", "streptokinase", "tenecteplase", "heparin"],
  forms: ["Powder for infusion 250,000 international units vial (Kinlytic; refrigerate) [FDA]."],
  moa: "Converts plasminogen directly to plasmin, which breaks down fibrin clots [UNVERIFIED-KNOWLEDGE].",
  pk: ["Start soon after PE onset — delay lowers benefit [FDA]."],
  ind: { adult: ["Lysis of acute massive pulmonary embolism, or PE with unstable haemodynamics, confirmed objectively [FDA]."], paed: ["Not established [UNVERIFIED-KNOWLEDGE]."] },
  adult: [["Massive PE", "Loading 4,400 IU/kg IV over 10 min, then 4,400 IU/kg/hour for 12 hours [FDA]."], ["Before starting", "Haematocrit, platelets, aPTT; stop heparin and wait until aPTT < 2 × control [FDA]."]],
  paed: { tiers: ["Not established [UNVERIFIED-KNOWLEDGE]."], transition: "Adults.", calcNote: "IU/kg." },
  adj: { other: "Watch all puncture and catheter sites; avoid IM injections; other thrombolytics, anticoagulants or antiplatelets raise bleeding risk [FDA]." },
  tox: { human: "Serious bleeding, including fatal intracranial and retroperitoneal haemorrhage [FDA].", animal: LD, manage: "Stop infusion; blood products and supportive care [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Hypersensitivity [FDA].", "Active internal bleeding [FDA].", "Stroke, intracranial or intraspinal surgery within about 2 months [FDA].", "Recent trauma including CPR; intracranial tumour, AVM or aneurysm; bleeding diathesis; severe uncontrolled hypertension [FDA]."],
  ae: { common: ["Bleeding — the most frequent reaction [FDA]."], serious: ["Fatal haemorrhage [FDA]", "Anaphylaxis [FDA]"] },
  monitor: ["All bleeding sites; haematocrit, platelets, aPTT [FDA]."],
  local: notBT("Streptokinase/alteplase per hospital availability."),
  calc: [
    { drug: "urokinase", indication_id: "adult", label: "Massive PE — loading 4,400 IU/kg IV over 10 min", route: "IV", population: ADULT,
      basis: "mg_per_kg", dose: { value: 4400, unit: "units", per: "dose" }, interval_h: null, caps: {}, weight_basis: "actual",
      formulations: [{ form: "vial", strength: 250000, unit: "units" }], rounding: "Per preparation chart",
      flags: ["Then 4,400 IU/kg per hour for 12 h", "Label chart covers 37–114 kg"], sources: ["FDA"] }
  ],
  sources: [["FDA", "KINLYTIC (urokinase for injection) — Microbix Biosystems, label 2007-06-08", CU_DM("BFE5CFB9-591D-4DF8-12A3-6555CDE3185D")], ISMP_SRC, NEML_SRC],
  dose: { tagline: "Thrombolytic for massive PE — 4,400 IU/kg over 10 min, then 4,400 IU/kg/hour for 12 hours.",
    adult: [{ ind: "Massive PE", text: "4,400 IU/kg load, then 4,400 IU/kg/h × 12 h.", calc: ["adult"] }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("reteplase", {
  inn: "Reteplase", atc: "B01AD07", cls: "Thrombolytic (recombinant tissue plasminogen activator variant)", risk: THROMBOLYTIC,
  linked: ["alteplase", "tenecteplase", "streptokinase", "heparin", "aspirin"],
  forms: ["Powder for injection 10 units vial with 10 mL water syringe (Retavase) [FDA]."],
  moa: "Converts plasminogen to plasmin to lyse the coronary thrombus [UNVERIFIED-KNOWLEDGE].",
  pk: ["Double-bolus dosing because of its half-life [UNVERIFIED-KNOWLEDGE]."],
  ind: { adult: ["Acute STEMI to reduce death and heart failure [FDA]."], paed: ["Not established [UNVERIFIED-KNOWLEDGE]."] },
  adult: [["STEMI", "10 units IV over 2 min, then a second 10 units 30 min later [FDA]."], ["Line", "No other drug in the same IV line [FDA]."]],
  paed: { tiers: ["Not established [UNVERIFIED-KNOWLEDGE]."], transition: "Adults.", calcNote: "Fixed double bolus." },
  adj: { other: "Low-risk STEMI: stroke risk may outweigh benefit [FDA]. Avoid IM injections, minimise venepuncture, no non-compressible punctures [FDA]." },
  tox: { human: "Significant, sometimes fatal bleeding [FDA].", animal: LD, manage: "Stop concurrent heparin/antiplatelets for serious bleeding; supportive [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Active internal bleeding; recent stroke [FDA].", "Intracranial/intraspinal surgery or serious head trauma within 3 months [FDA].", "Intracranial neoplasm, AVM or aneurysm; bleeding diathesis; severe uncontrolled hypertension [FDA]."],
  ae: { common: ["Bleeding at recent puncture sites [FDA]."], serious: ["Significant or fatal bleeding [FDA]", "Hypersensitivity [FDA]", "Cholesterol embolism [FDA]"] },
  monitor: ["Puncture sites and bleeding signs [FDA]."],
  local: notBT("Streptokinase or tenecteplase per hospital availability."),
  calc: [
    { drug: "reteplase", indication_id: "adult", label: "STEMI — 10 units IV, repeat 10 units at 30 min", route: "IV", population: ADULT,
      basis: "fixed", dose: { value: 10, unit: "units", per: "dose" }, interval_h: null, caps: { max_single: 10, unit: "units" }, weight_basis: "NEP",
      formulations: [{ form: "vial", strength: 10, unit: "units", whole: true }], rounding: "1 vial per bolus", flags: ["Each over 2 min", "Second bolus 30 min after first", "Separate IV line"], sources: ["FDA"] }
  ],
  sources: [["FDA", "RETAVASE (reteplase) for injection — Chiesi, label effective 2024-09-01", CU_DM("e7b63b16-d911-478b-a445-b690a1360b48")], ISMP_SRC, NEML_SRC],
  dose: { tagline: "Double-bolus thrombolytic for STEMI — 10 units IV, then 10 units 30 min later.",
    adult: [{ ind: "STEMI", text: "10 units + 10 units, 30 min apart.", calc: ["adult"] }],
    child: [{ ind: "—", text: "Not established." }] }
});

})();
/* Brands (PharmEasy India, MedEx Bangladesh), 2026-12-09 */
(function(){ const B = {"ticlopidine":{"IN":[["Ticlop","Zydus Healthcare Limited","Ticlop 250Mg Strip Of 10 Tablets"],["Aplaket","Elder Pharmaceuticals Ltd","Aplaket Strip Of 10 Tablets"],["Ticlopid","Cipla Limited","Ticlopid 250Mg Strip Of 10 Tablets"]],"BD":[],"src":["https://pharmeasy.in/online-medicine-order/ticlop-250mg-tablet-30468","https://pharmeasy.in/online-medicine-order/aplaket-strip-of-10-tablets-68691","https://pharmeasy.in/online-medicine-order/ticlopid-250mg-tab-62397"]},"urokinase":{"IN":[["U Frag","Bharat Serums \\u0026 Vaccines Ltd","U Frag 5000Iu Dry Vial Of 1 Powder For Injection"]],"BD":[],"src":["https://pharmeasy.in/online-medicine-order/u-frag-5000-iu-injection-1-201685"]}};
  Object.entries(B).forEach(([id,b]) => { if (window.FDB && window.FDB[id] && !((window.FDB[id].brands||{}).IN||[]).length) window.FDB[id].brands = b; }); })();
