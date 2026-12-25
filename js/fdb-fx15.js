/* Clinical Disease Guide — Drug monograph database, batch FX-15 (10 Dec 2026): rezafungin-acetate, cefditoren, zinc-acetate, secobarbital, edrophonium.
   Remaining index drugs with current labels. Sources: FDA labels (DailyMed set IDs) unless tagged otherwise.
   Same rules as js/fdb-a2.js. Uses FDB_M from js/fdb-a2.js (must load after it). */
(function () { // FX-15 scope
const NEML_SRC = ["BT-NEML", "National Essential Medicines List 2025 — Ministry of Health, Bhutan", ""];
const ISMP_SRC = ["ISMP", "ISMP list of high-alert medications in acute care settings — ISMP/ECRI", "https://home.ecri.org/blogs/guidance-insights-tools/high-alert-medications-in-acute-care-settings"];
const CU_DM = id => "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=" + id;
const notBT = (alt) => ({ neml: "Not on the Bhutan NEML 2025 [BT-NEML]." + (alt ? " " + alt : ""), strengths: "Not available through the Bhutan formulary.", stg: "Not in Bhutan STG 2024 [BT-STG]." });
const LD = "Animal LD50: Not established in primary source. [NEP]";
const ADULT = { min_age_months: 216, max_age_months: null, min_weight_kg: null, max_weight_kg: null };
const pop = (a, b, w1, w2) => ({ min_age_months: a, max_age_months: b, min_weight_kg: w1, max_weight_kg: w2 });
FDB_M("rezafungin-acetate", {
  inn: "Rezafungin acetate", atc: "J02AX08", cls: "Once-weekly echinocandin antifungal",
  linked: ["caspofungin", "micafungin", "anidulafungin"],
  forms: ["Powder for infusion 200 mg vial [FDA]."],
  moa: "Inhibits fungal 1,3-β-D-glucan synthase, damaging the cell wall [UNVERIFIED-KNOWLEDGE].",
  pk: ["Terminal half-life about 152 h — allows weekly dosing; no hepatic metabolism seen [FDA]."],
  ind: { adult: ["Candidaemia and invasive candidiasis when there are limited or no alternatives [FDA]."], paed: ["Same, from 12 years [FDA]."] },
  adult: [["Candidaemia / invasive candidiasis", "400 mg IV loading dose, then 200 mg IV once weekly; safety beyond 4 weekly doses not established [FDA]."], ["Missed dose", "Give as soon as possible; see label for rescheduling [FDA]."]],
  paed: { tiers: ["≥ 12 years: same as adults [FDA]."], transition: "Same.", calcNote: "Fixed 400 then 200 mg weekly." },
  adj: { other: "Sun protection — photosensitivity [FDA]." },
  tox: { human: "No data [NEP].", animal: LD, manage: "Supportive [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Hypersensitivity to rezafungin or other echinocandins [FDA]."],
  ae: { common: ["Hypokalaemia, pyrexia, diarrhoea, anaemia, vomiting, nausea, hypomagnesaemia, abdominal pain, constipation, hypophosphataemia [FDA]."], serious: ["Hypersensitivity incl. anaphylaxis [FDA]", "Infusion reactions [FDA]", "Photosensitivity [FDA]", "Liver test abnormalities [FDA]"] },
  monitor: ["LFTs; electrolytes [UNVERIFIED-KNOWLEDGE]."],
  local: notBT(),
  calc: [
    { drug: "rezafungin-acetate", indication_id: "load", label: "Week 1 — 400 mg IV loading dose", route: "IV", population: pop(144, null, null, null),
      basis: "fixed", dose: { value: 400, unit: "mg", per: "dose" }, interval_h: null, caps: { max_single: 400, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "vial", strength: 200, unit: "mg/vial" }], rounding: "2 vials", flags: ["Single loading dose"], sources: ["FDA"] },
    { drug: "rezafungin-acetate", indication_id: "maint", label: "Then 200 mg IV once weekly", route: "IV", population: pop(144, null, null, null),
      basis: "fixed", dose: { value: 200, unit: "mg", per: "dose" }, interval_h: 168, caps: { max_single: 200, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "vial", strength: 200, unit: "mg/vial" }], rounding: "1 vial", flags: ["Safety beyond 4 weekly doses not established"], sources: ["FDA"] }
  ],
  sources: [["FDA", "REZZAYO (rezafungin) for injection — Melinta (NDA217417), label effective 2026-07-01", CU_DM("90073508-6dca-4d27-aa5a-ed837737c35b")], NEML_SRC],
  dose: { tagline: "Weekly echinocandin for candidaemia (≥ 12 y, limited options) — 400 mg then 200 mg IV weekly.",
    adult: [{ ind: "Candidaemia", text: "400 mg once, then 200 mg weekly.", calc: ["load", "maint"] }],
    child: [{ ind: "≥ 12 years", text: "400 mg once, then 200 mg weekly.", calc: ["load", "maint"] }] }
});

FDB_M("cefditoren", {
  inn: "Cefditoren", atc: "J01DD16", cls: "Oral third-generation cephalosporin (pivoxil prodrug)",
  linked: ["cefuroxime", "cefpodoxime"],
  forms: ["Tablets 200 mg and 400 mg (as cefditoren pivoxil) [FDA]."],
  moa: "Binds penicillin-binding proteins, blocking bacterial cell-wall synthesis [UNVERIFIED-KNOWLEDGE].",
  pk: ["Half-life about 1.6 h; renally excreted; take with meals [FDA]."],
  ind: { adult: ["Mild–moderate community-acquired pneumonia, acute exacerbation of chronic bronchitis, pharyngitis/tonsillitis, uncomplicated skin infections [FDA]."], paed: ["≥ 12 years; not recommended under 12 [FDA]."] },
  adult: [["Pneumonia", "400 mg twice daily with meals for 14 days [FDA]."], ["Bronchitis exacerbation", "400 mg twice daily for 10 days [FDA]."], ["Pharyngitis / skin", "200 mg twice daily for 10 days [FDA]."], ["Kidney", "CrCl 30–49: max 200 mg twice daily; < 30: 200 mg once daily; ESRD: not determined [FDA]."]],
  paed: { tiers: ["≥ 12 years: adult doses [FDA]."], transition: "Same.", calcNote: "Fixed doses, renal caps." },
  adj: { renal: "30–49: ≤ 200 mg BD; < 30: 200 mg daily [FDA]." },
  tox: { human: "No specific data [NEP].", animal: LD, manage: "Supportive; haemodialysis may help [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Cephalosporin allergy [FDA].", "Carnitine deficiency or inborn errors that cause it (pivalate increases carnitine loss) [FDA].", "Milk-protein (caseinate) hypersensitivity — not lactose intolerance [FDA]."],
  ae: { common: ["Diarrhoea, nausea, headache, abdominal pain, vaginal candidiasis, dyspepsia, vomiting [FDA]."], serious: ["C. difficile diarrhoea [FDA]", "Hypersensitivity incl. anaphylaxis, SJS (cephalosporin class) [FDA]", "Carnitine depletion with long use [FDA]"] },
  monitor: ["Clinical response [UNVERIFIED-KNOWLEDGE]."],
  local: notBT(),
  calc: [
    { drug: "cefditoren", indication_id: "cap", label: "Pneumonia / bronchitis — 400 mg twice daily", route: "PO", population: pop(144, null, null, null),
      basis: "fixed", dose: { value: 400, unit: "mg", per: "dose" }, interval_h: 12, caps: { max_single: 400, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "tablet", strength: 400, unit: "mg", whole: true }], rounding: "Whole tablets",
      renal: [{ crcl_min: 30, crcl_max: 49.999, action: "reduce_dose", set_value: 200, note: "CrCl 30–49: max 200 mg twice daily" }, { crcl_min: 0, crcl_max: 29.999, action: "reduce_dose", set_value: 200, interval_h: 24, note: "CrCl < 30: 200 mg once daily" }],
      flags: ["With meals", "CAP 14 days; AECB 10 days"], sources: ["FDA"] },
    { drug: "cefditoren", indication_id: "pharyn", label: "Pharyngitis / skin — 200 mg twice daily", route: "PO", population: pop(144, null, null, null),
      basis: "fixed", dose: { value: 200, unit: "mg", per: "dose" }, interval_h: 12, caps: { max_single: 200, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "tablet", strength: 200, unit: "mg", whole: true }], rounding: "Whole tablets",
      renal: [{ crcl_min: 0, crcl_max: 29.999, action: "reduce_dose", set_value: 200, interval_h: 24, note: "CrCl < 30: 200 mg once daily" }],
      flags: ["With meals", "10 days"], sources: ["FDA"] }
  ],
  sources: [["FDA", "SPECTRACEF (cefditoren pivoxil) tablets — label effective 2013-06-04", CU_DM("1c90b649-5536-417c-82cb-89663137f14f")], NEML_SRC],
  dose: { tagline: "Oral cephalosporin (≥ 12 y) — 400 mg BD for chest infections, 200 mg BD for throat and skin; lower in kidney impairment.",
    adult: [{ ind: "Pneumonia / AECB", text: "400 mg twice daily.", calc: ["cap"] }, { ind: "Pharyngitis / skin", text: "200 mg twice daily.", calc: ["pharyn"] }],
    child: [{ ind: "≥ 12 years", text: "Adult doses.", calc: ["cap", "pharyn"] }] }
});

FDB_M("zinc-acetate", {
  inn: "Zinc acetate", atc: "A16AX05", cls: "Zinc salt (copper-absorption blocker)",
  linked: ["penicillamine", "trientine"],
  forms: ["Capsules 25 mg and 50 mg elemental zinc (Galzin) [FDA]."],
  moa: "Induces intestinal metallothionein, which binds dietary copper and stops its absorption [UNVERIFIED-KNOWLEDGE].",
  pk: ["—"],
  ind: { adult: ["Maintenance in Wilson's disease after initial chelation [FDA]."], paed: ["Wilson's disease from 10 years [FDA]."] },
  adult: [["Wilson's disease", "50 mg zinc three times daily on an empty stomach (1 h before or 2–3 h after meals) [FDA]."], ["Lower dose", "25 mg three times daily may suffice in children ≥ 10 y and in pregnancy; raise to 50 mg if control lessens [FDA]."]],
  paed: { tiers: ["≥ 10 years: 25 mg three times daily [FDA].", "Wilson disease (elemental zinc): 5–9 years 75 mg/day in 3 doses; 10 years and over 75–150 mg/day in 3 doses. Deficiency: 0.5–2 mg/kg/day (Harriet Lane)"], transition: "50 mg TDS in adults.", calcNote: "Doses are elemental zinc." },
  adj: { pregnancy: "25 mg three times daily may be used [FDA]." },
  tox: { human: "Gastric upset; large overdose causes vomiting [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "Supportive [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Hypersensitivity to the capsule components [FDA]."],
  ae: { common: ["Gastric irritation [FDA]."], serious: ["Raised ALP, amylase and lipase (possible pancreatitis) [FDA]"] },
  monitor: ["24-h urine copper, non-caeruloplasmin copper [UNVERIFIED-KNOWLEDGE]."],
  local: notBT(),
  calc: [
    { drug: "zinc-acetate", indication_id: "adult", label: "Wilson's — 50 mg zinc three times daily", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 50, unit: "mg", per: "dose" }, interval_h: 8, caps: { max_single: 50, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "capsule", strength: 50, unit: "mg", whole: true }], rounding: "Whole capsules", flags: ["Elemental zinc", "Empty stomach"], sources: ["FDA"] },
    { drug: "zinc-acetate", indication_id: "child", label: "Wilson's 10–17 y — 25 mg zinc three times daily", route: "PO", population: pop(120, 216, null, null),
      basis: "fixed", dose: { value: 25, unit: "mg", per: "dose" }, interval_h: 8, caps: { max_single: 50, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "capsule", strength: 25, unit: "mg", whole: true }], rounding: "Whole capsules", flags: ["Elemental zinc", "Raise to 50 mg TDS if control lessens"], sources: ["FDA"] }
  ],
  sources: [["Harriet Lane", "The Harriet Lane Handbook, 23rd ed. (Johns Hopkins Hospital; Elsevier 2023) — Chapter 30 Formulary and Chapter 31 Drugs in Kidney Failure; children's doses checked Dec 2026", ""], ["FDA", "GALZIN (zinc acetate) capsules — Eton, label effective 2026-11-30", CU_DM("2c4fb943-4b2f-273d-e063-6394a90abb47")], NEML_SRC],
  dose: { tagline: "Zinc for Wilson's disease maintenance — 50 mg elemental zinc three times daily (25 mg in children ≥ 10 y and pregnancy).",
    adult: [{ ind: "Wilson's disease", text: "50 mg TDS, empty stomach.", calc: ["adult"] }],
    child: [{ ind: "≥ 10 years", text: "25 mg TDS.", calc: ["child"] }, { ind: "Wilson disease (Harriet Lane)", text: "5–9 years 75 mg/day; 10 years+ 75–150 mg/day elemental zinc, in 3 doses. Deficiency 0.5–2 mg/kg/day." }] }
});

FDB_M("secobarbital", {
  inn: "Secobarbital", atc: "N05CA06", cls: "Short-acting barbiturate (Schedule II)",
  linked: ["phenobarbital", "pentobarbital"],
  forms: ["Capsules 100 mg (secobarbital sodium) [FDA]."],
  moa: "Enhances GABA-A receptor activity, causing sedation and hypnosis [UNVERIFIED-KNOWLEDGE].",
  pk: ["Hepatic metabolism; induces liver enzymes (e.g. shortens doxycycline half-life) [FDA]."],
  ind: { adult: ["Short-term insomnia (loses effect after about 2 weeks) [FDA].", "Preanaesthetic sedation [FDA]."], paed: ["Preoperative sedation [FDA]."] },
  adult: [["Insomnia", "100 mg at bedtime, short term only [FDA]."], ["Preoperative", "200–300 mg 1–2 h before surgery [FDA]."], ["Elderly / liver / kidney", "Reduce dose [FDA]."]],
  paed: { tiers: ["Preoperative: 2–6 mg/kg, max 100 mg [FDA]."], transition: "Adult doses.", calcNote: "Child preop range, capped at 100 mg." },
  adj: { renal: "Reduce [FDA].", hepatic: "Reduce; marked impairment contraindicated [FDA].", other: "Dependence; abrupt stop after long use can cause seizures and delirium [FDA]." },
  tox: { human: "Overdose: coma, respiratory depression, hypotension, hypothermia — can be fatal [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "Airway and ventilation; supportive care [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Barbiturate hypersensitivity [FDA].", "Manifest or latent porphyria [FDA].", "Marked liver impairment [FDA].", "Respiratory disease with dyspnoea or obstruction [FDA]."],
  ae: { common: ["Somnolence [FDA]."], serious: ["Respiratory depression, CNS depression, confusion, paradoxical agitation [FDA]", "Dependence and abuse (Schedule II) [FDA]", "Bradycardia, hypotension, syncope [FDA]"] },
  monitor: ["Sedation and breathing [UNVERIFIED-KNOWLEDGE]."],
  local: notBT(),
  calc: [
    { drug: "secobarbital", indication_id: "hyp", label: "Insomnia — 100 mg at bedtime", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 100, unit: "mg", per: "dose" }, interval_h: 24, caps: { max_single: 100, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "capsule", strength: 100, unit: "mg", whole: true }], rounding: "One capsule", flags: ["Short term (≤ 2 weeks)", "Reduce in elderly"], sources: ["FDA"] },
    { drug: "secobarbital", indication_id: "preop_child", label: "Child preoperative — 2–6 mg/kg (max 100 mg)", route: "PO", population: pop(null, 216, null, null),
      basis: "mg_per_kg", dose: { value: 2, value_max: 6, unit: "mg", per: "dose" }, interval_h: null, divided_doses: 1, caps: { max_single: 100, unit: "mg" }, weight_basis: "actual",
      formulations: [], rounding: "Nearest practical dose (100 mg capsules only)", flags: ["Single preoperative dose", "Capsule is 100 mg — smaller doses need a pharmacy preparation"], sources: ["FDA"] }
  ],
  sources: [["FDA", "SECONAL SODIUM (secobarbital sodium) capsules — label effective 2007-05-31", CU_DM("6698bc44-b971-49cc-a5de-11e569493c59")], NEML_SRC],
  dose: { tagline: "Short-acting barbiturate (Schedule II) — 100 mg for short-term insomnia; 200–300 mg preoperatively.",
    adult: [{ ind: "Insomnia", text: "100 mg at bedtime, ≤ 2 weeks.", calc: ["hyp"] }, { ind: "Preoperative", text: "200–300 mg 1–2 h before." }],
    child: [{ ind: "Preoperative", text: "2–6 mg/kg, max 100 mg.", calc: ["preop_child"] }] }
});

FDB_M("edrophonium", {
  inn: "Edrophonium", atc: "V04CX07", cls: "Short-acting cholinesterase inhibitor (diagnostic)",
  linked: ["neostigmine", "pyridostigmine", "atropine"],
  forms: ["Injection 10 mg/mL [FDA]."],
  moa: "Briefly inhibits acetylcholinesterase, increasing acetylcholine at the neuromuscular junction [UNVERIFIED-KNOWLEDGE].",
  pk: ["Very short action [FDA]."],
  ind: { adult: ["Diagnosis of myasthenia gravis; assessing treatment needs and myasthenic crisis [FDA].", "Curare-antagonist (reversal of non-depolarising block) [FDA]."], paed: ["Myasthenia testing [FDA]."] },
  adult: [["MG test (IV)", "2 mg IV over 15–30 s; if no reaction in 45 s, give remaining 8 mg; if cholinergic reaction, stop and give atropine 0.4–0.5 mg IV [FDA]."], ["MG test (IM)", "10 mg IM if veins inaccessible [FDA]."], ["Treatment evaluation", "1–2 mg IV 1 h after the oral dose [FDA]."], ["Curare reversal", "10 mg IV over 30–45 s, repeat as needed; max 40 mg [FDA]."]],
  paed: { tiers: ["≤ 34 kg (75 lb): 1 mg IV, titrate by 1 mg to max 5 mg; IM 2 mg [FDA].", "> 34 kg: 2 mg IV, titrate to max 10 mg; IM 5 mg [FDA].", "Infants: 0.5 mg IV [FDA]."], transition: "Adult test from > 34 kg pattern.", calcNote: "Weight bands at 75 lb." },
  adj: { other: "Atropine and resuscitation equipment ready [FDA]." },
  tox: { human: "Cholinergic crisis: bradycardia, bronchospasm, weakness [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "Atropine; airway support [FDA]." },
  contra: ["Hypersensitivity to anticholinesterases [FDA].", "Mechanical intestinal or urinary obstruction [FDA]."],
  ae: { common: ["Muscarinic effects: salivation, sweating, nausea, abdominal cramps, fasciculations [UNVERIFIED-KNOWLEDGE]."], serious: ["Severe cholinergic reaction; bradycardia or cardiac arrest in myasthenic crisis [FDA]"] },
  monitor: ["Heart rate and breathing during the test [FDA]."],
  local: notBT(),
  calc: [
    { drug: "edrophonium", indication_id: "test", label: "MG test (adult) — 2 mg IV, then 8 mg if no reaction", route: "IV", population: ADULT,
      basis: "fixed", dose: { value: 2, unit: "mg", per: "dose" }, interval_h: null, caps: { max_single: 10, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "ampoule", strength: 10, unit: "mg/mL" }], rounding: "0.2 mL", flags: ["Then 8 mg (0.8 mL) after 45 s if no reaction", "Atropine 0.4–0.5 mg ready"], sources: ["FDA"] },
    { drug: "edrophonium", indication_id: "inf", label: "MG test (infant) — 0.5 mg IV", route: "IV", population: pop(0, 12, null, null),
      basis: "fixed", dose: { value: 0.5, unit: "mg", per: "dose" }, interval_h: null, caps: { max_single: 0.5, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "ampoule", strength: 10, unit: "mg/mL" }], rounding: "0.05 mL", flags: ["Atropine ready"], sources: ["FDA"] },
    { drug: "edrophonium", indication_id: "child_lo", label: "MG test (child ≤ 34 kg) — 1 mg IV, titrate to max 5 mg", route: "IV", population: pop(12, 216, null, 34),
      basis: "fixed", dose: { value: 1, unit: "mg", per: "dose" }, interval_h: null, caps: { max_single: 5, unit: "mg" }, weight_basis: "actual",
      formulations: [{ form: "ampoule", strength: 10, unit: "mg/mL" }], rounding: "0.1 mL", flags: ["1 mg steps every 30–45 s, max 5 mg", "IM alternative: 2 mg"], sources: ["FDA"] },
    { drug: "edrophonium", indication_id: "child_hi", label: "MG test (child > 34 kg) — 2 mg IV, titrate to max 10 mg", route: "IV", population: pop(12, 216, 34.001, null),
      basis: "fixed", dose: { value: 2, unit: "mg", per: "dose" }, interval_h: null, caps: { max_single: 10, unit: "mg" }, weight_basis: "actual",
      formulations: [{ form: "ampoule", strength: 10, unit: "mg/mL" }], rounding: "0.2 mL", flags: ["1 mg steps every 30–45 s, max 10 mg", "IM alternative: 5 mg"], sources: ["FDA"] }
  ],
  sources: [["FDA", "ENLON (edrophonium chloride) injection — label effective 2006-10-17", CU_DM("312042cf-df60-4dc5-90dd-4e77ebd4a781")], NEML_SRC],
  dose: { tagline: "Very short-acting anticholinesterase for the myasthenia (Tensilon) test — 2 mg then 8 mg IV, atropine at hand.",
    adult: [{ ind: "MG test", text: "2 mg IV, then 8 mg if no reaction.", calc: ["test"] }, { ind: "Curare reversal", text: "10 mg IV, repeat, max 40 mg." }],
    child: [{ ind: "Infant", text: "0.5 mg IV.", calc: ["inf"] }, { ind: "Child", text: "1 mg (≤ 34 kg) or 2 mg (> 34 kg), titrate.", calc: ["child_lo", "child_hi"] }] }
});


})();
/* Brands (PharmEasy India, MedEx Bangladesh), 2026-12-10 */
(function(){ const B = {"cefditoren":{"IN":[["Zostum","Zuventus Health Care Ltd","Zostum O 200Mg Strip Of 10 Tablets"]],"BD":[["Cefditor","Orion Pharma Ltd","200 mg"],["Ceftoren","Advanced Chemical Industries PLC","200 mg"],["Cefdiren","The IBN SINA Pharmaceutical PLC","200 mg"]],"src":["https://pharmeasy.in/online-medicine-order/zostum-o-200mg-tab-10-s-216547","https://medex.com.bd/brands/7453/cefditor-200-mg-tablet","https://medex.com.bd/brands/7455/ceftoren-200-mg-tablet","https://medex.com.bd/brands/29358/cefdiren-200-mg-tablet"]}};
  Object.entries(B).forEach(([id,b]) => { if (window.FDB && window.FDB[id] && !((window.FDB[id].brands||{}).IN||[]).length) window.FDB[id].brands = b; }); })();
