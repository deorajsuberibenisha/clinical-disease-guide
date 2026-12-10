/* Clinical Disease Guide — Drug monograph database, batch FX-40 (10 Dec 2026): ambenonium, doxacurium-chloride, trimethadione, aminoglutethimide, halofantrine.
   Remaining index drugs with current labels. Sources: FDA labels (DailyMed set IDs) unless tagged otherwise.
   Same rules as js/fdb-a2.js. Uses FDB_M from js/fdb-a2.js (must load after it). */
(function () { // FX-40 scope
const NEML_SRC = ["BT-NEML", "National Essential Medicines List 2025 — Ministry of Health, Bhutan", ""];
const ISMP_SRC = ["ISMP", "ISMP list of high-alert medications in acute care settings — ISMP/ECRI", "https://home.ecri.org/blogs/guidance-insights-tools/high-alert-medications-in-acute-care-settings"];
const CU_DM = id => "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=" + id;
const notBT = (alt) => ({ neml: "Not on the Bhutan NEML 2025 [BT-NEML]." + (alt ? " " + alt : ""), strengths: "Not available through the Bhutan formulary.", stg: "Not in Bhutan STG 2024 [BT-STG]." });
const LD = "Animal LD50: Not established in primary source. [NEP]";
const ADULT = { min_age_months: 216, max_age_months: null, min_weight_kg: null, max_weight_kg: null };
const pop = (a, b, w1, w2) => ({ min_age_months: a, max_age_months: b, min_weight_kg: w1, max_weight_kg: w2 });
const DISC = "Discontinued in the US — last FDA label shown; check local availability.";
const NMB = "High-alert medication (neuromuscular blocking agent) [ISMP]";

FDB_M("ambenonium", {
  inn: "Ambenonium", atc: "N07AA30", cls: "Long-acting oral cholinesterase inhibitor",
  linked: ["pyridostigmine", "neostigmine", "edrophonium"],
  forms: ["Tablets 10 mg (scored) [FDA].", DISC],
  moa: "Inhibits acetylcholinesterase at the neuromuscular junction [UNVERIFIED-KNOWLEDGE].",
  pk: ["Longer-acting: every 3–4 h [FDA]."],
  ind: { adult: ["Myasthenia gravis [FDA]."], paed: ["Not established [FDA]."] },
  adult: [["Myasthenia", "Start 5 mg; usual 5–25 mg three or four times daily (some need 50–75 mg per dose); adjust every 1–2 days [FDA]."]],
  paed: { tiers: ["Not established [FDA]."], transition: "Adults.", calcNote: "Individual titration — no calculator." },
  adj: {},
  tox: { human: "Cholinergic crisis: fasciculation, weakness, paralysis [FDA].", animal: LD, manage: "Stop; atropine; ventilate [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Routine atropine co-administration (masks overdose) [FDA].", "With mecamylamine or other ganglion blockers [FDA].", "Hypersensitivity [FDA]."],
  ae: { common: ["Salivation, sweating, abdominal cramps, diarrhoea, nausea [UNVERIFIED-KNOWLEDGE]."], serious: ["Cholinergic crisis mimicking myasthenic weakness [FDA]", "Bradycardia, bronchospasm [UNVERIFIED-KNOWLEDGE]"] },
  monitor: ["Strength and GI symptoms after each change [FDA]."],
  local: notBT(),
  calc: [],
  sources: [["FDA", "MYTELASE (ambenonium chloride) tablets — NDA010155, label revised 2014-11 (Drugs@FDA)", "https://www.accessdata.fda.gov/drugsatfda_docs/label/2014/010155s024lbl.pdf"], NEML_SRC],
  dose: { tagline: "Long-acting anticholinesterase for myasthenia — start 5 mg, usually 5–25 mg 3–4 times daily.",
    adult: [{ ind: "Myasthenia", text: "5–25 mg TDS–QDS." }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("doxacurium-chloride", {
  inn: "Doxacurium", atc: "M03AC07", cls: "Long-acting non-depolarising neuromuscular blocker", risk: NMB,
  linked: ["pancuronium", "vecuronium", "cisatracurium", "neostigmine"],
  forms: ["Injection 1 mg/mL, 5 mL multi-dose vial (benzyl alcohol) [FDA].", DISC],
  moa: "Competitive nicotinic antagonist at the motor end-plate [UNVERIFIED-KNOWLEDGE].",
  pk: ["Renal excretion; prolonged in renal failure [FDA]."],
  ind: { adult: ["Muscle relaxation with general anaesthesia, intubation, mechanical ventilation [FDA]."], paed: ["Children 2–12 y (higher mg/kg needed) [FDA]."] },
  adult: [["Intubation / long surgery", "0.05 mg/kg IV (2 × ED95); 0.08 mg/kg for faster conditions [FDA]."], ["Maintenance", "0.005–0.01 mg/kg at 25% T1 recovery (≈ 30–45 min extra) [FDA]."], ["Obesity", "Dose by ideal body weight if > 30% above IBW [UNVERIFIED-KNOWLEDGE]."]],
  paed: { tiers: ["2–12 y: ED95 ~0.03 mg/kg; 0.03–0.05 mg/kg under halothane [FDA]."], transition: "Adult mg/kg.", calcNote: "One-off bolus mg/kg; use a nerve stimulator." },
  adj: { renal: "Prolonged block in renal failure [FDA].", hepatic: "Variable onset/duration [FDA]." },
  tox: { human: "Prolonged paralysis [FDA].", animal: LD, manage: "Ventilate; neostigmine with atropine/glycopyrrolate [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Hypersensitivity [FDA].", "Premature infants (benzyl alcohol) [FDA]."],
  ae: { common: ["Prolonged block [FDA]."], serious: ["Fatal anaphylaxis [FDA]", "Respiratory insufficiency/apnoea [FDA]", "Awareness without sedation [UNVERIFIED-KNOWLEDGE]"] },
  monitor: ["Train-of-four nerve stimulator [FDA]."],
  local: notBT(),
  calc: [
    { drug: "doxacurium-chloride", indication_id: "intub", label: "Intubation — 0.05 mg/kg IV (once)", route: "IV", population: ADULT,
      basis: "mg_per_kg", dose: { value: 0.05, unit: "mg", per: "dose" }, interval_h: null, divided_doses: 1, caps: {}, weight_basis: "actual",
      formulations: [{ form: "vial", strength: 1, unit: "mg/mL" }], rounding: "0.1 mL", flags: ["Use IBW if obese", "Ventilation must be available"], sources: ["FDA"] },
    { drug: "doxacurium-chloride", indication_id: "maint", label: "Maintenance — 0.005–0.01 mg/kg IV at 25% recovery", route: "IV", population: ADULT,
      basis: "mg_per_kg", dose: { value: 0.005, value_max: 0.01, unit: "mg", per: "dose" }, interval_h: null, divided_doses: 1, caps: {}, weight_basis: "actual",
      formulations: [{ form: "vial", strength: 1, unit: "mg/mL" }], rounding: "0.05 mL", flags: ["Repeat by nerve stimulator"], sources: ["FDA"] }
  ],
  sources: [["FDA", "NUROMAX (doxacurium chloride) injection — NDA019946, label revised 2010-11 (Drugs@FDA)", "https://www.accessdata.fda.gov/drugsatfda_docs/label/2010/019946s007lbl.pdf"], ISMP_SRC, NEML_SRC],
  dose: { tagline: "Long-acting non-depolarising relaxant — 0.05 mg/kg IV, maintenance 0.005–0.01 mg/kg; nerve-stimulator guided.",
    adult: [{ ind: "Intubation", text: "0.05 mg/kg IV.", calc: ["intub", "maint"] }],
    child: [{ ind: "2–12 y", text: "0.03–0.05 mg/kg." }] }
});

FDB_M("trimethadione", {
  inn: "Trimethadione", atc: "N03AC02", cls: "Oxazolidinedione antiepileptic",
  linked: ["ethosuximide", "valproic-acid"],
  forms: ["Chewable tablets 150 mg (refrigerate) [FDA].", DISC],
  moa: "Reduces T-type calcium currents in thalamic neurons [UNVERIFIED-KNOWLEDGE].",
  pk: ["—"],
  ind: { adult: ["Absence (petit mal) seizures refractory to other drugs [FDA]."], paed: ["Same [FDA]."] },
  adult: [["Absence", "Start 0.9 g/day in 3–4 doses; +300 mg weekly; usual 0.9–2.4 g/day (300–600 mg three or four times daily) [FDA]."]],
  paed: { tiers: ["Usually 0.3–0.9 g/day in 3–4 doses [FDA]."], transition: "Adult range in adults.", calcNote: "Adult start 300 mg TDS." },
  adj: {},
  tox: { human: "Sedation, ataxia, visual changes [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "Supportive [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Hypersensitivity [FDA].", "Pregnancy — fetal malformations (boxed) [FDA]."],
  ae: { common: ["Nausea, sleepiness, tiredness, glare (hemeralopia), behaviour change [FDA]."], serious: ["Fetal malformations (boxed) [FDA]", "Exfoliative dermatitis, erythema multiforme [FDA]", "Blood dyscrasias incl. aplastic anaemia [FDA]", "Nephrosis, hepatitis, myasthenic syndrome, lupus [UNVERIFIED-KNOWLEDGE]", "May precipitate tonic–clonic seizures [FDA]"] },
  monitor: ["FBC before and monthly; urinalysis; LFTs [FDA]."],
  local: notBT(),
  calc: [
    { drug: "trimethadione", indication_id: "abs", label: "Absence (adult) — start 300 mg three times daily (0.9 g/day)", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 300, unit: "mg", per: "dose" }, interval_h: 8, caps: { max_daily: 2400, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "chewable tablet", strength: 150, unit: "mg", whole: true }], rounding: "Whole tablets", flags: ["+300 mg/day weekly; max 2.4 g/day", "Never in pregnancy"], sources: ["FDA"] }
  ],
  sources: [["FDA", "TRIDIONE (trimethadione) tablets — NDA005856, label 2012 (Drugs@FDA)", "https://www.accessdata.fda.gov/drugsatfda_docs/label/2012/005856s021lbl.pdf"], NEML_SRC],
  dose: { tagline: "Old absence-seizure drug (teratogenic) for refractory cases — 0.9 g/day in 3–4 doses, up to 2.4 g; children 0.3–0.9 g/day.",
    boxedTitle: "WARNING",
    boxed: "BECAUSE OF ITS POTENTIAL TO PRODUCE FETAL MALFORMATIONS AND SERIOUS SIDE EFFECTS, TRIDIONE (trimethadione) SHOULD ONLY BE UTILIZED WHEN OTHER LESS TOXIC DRUGS HAVE BEEN FOUND INEFFECTIVE IN CONTROLLING PETIT MAL SEIZURES.",
    adult: [{ ind: "Absence", text: "300 mg TDS, titrate.", calc: ["abs"] }],
    child: [{ ind: "Absence", text: "0.3–0.9 g/day in 3–4 doses." }] }
});

FDB_M("aminoglutethimide", {
  inn: "Aminoglutethimide", atc: "L02BG01", cls: "Adrenal steroidogenesis (and aromatase) inhibitor",
  linked: ["metyrapone", "ketoconazole", "osilodrostat"],
  forms: ["Tablets 250 mg (scored in quarters) [FDA].", DISC],
  moa: "Blocks conversion of cholesterol to pregnenolone and aromatase [UNVERIFIED-KNOWLEDGE].",
  pk: ["—"],
  ind: { adult: ["Suppression of adrenal function in selected Cushing's syndrome [FDA]."], paed: ["Not established [FDA]."] },
  adult: [["Cushing's", "Start in hospital: 250 mg four times daily (6-hourly); increase by 250 mg/day every 1–2 weeks to max 2 g/day by cortisol [FDA]."], ["Replacement", "Hydrocortisone 20–30 mg mane if needed (not dexamethasone); fludrocortisone may be needed [FDA]."]],
  paed: { tiers: ["Not established [FDA]."], transition: "Adults.", calcNote: "250 mg 6-hourly." },
  adj: {},
  tox: { human: "Drowsiness, ataxia, adrenal insufficiency [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "Supportive; steroids [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Severe hypersensitivity to glutethimide or aminoglutethimide [FDA]."],
  ae: { common: ["Drowsiness (~1 in 3), morbilliform rash (1 in 6), nausea, anorexia, dizziness [FDA]."], serious: ["Adrenal insufficiency under stress [FDA]", "Hypothyroidism [UNVERIFIED-KNOWLEDGE]", "Agranulocytosis, pancytopenia [UNVERIFIED-KNOWLEDGE]"] },
  monitor: ["Plasma cortisol; BP; TFTs; FBC [FDA]."],
  local: notBT(),
  calc: [
    { drug: "aminoglutethimide", indication_id: "cush", label: "Cushing's — 250 mg every 6 h (max 2 g/day)", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 250, unit: "mg", per: "dose" }, interval_h: 6, caps: { max_daily: 2000, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "tablet", strength: 250, unit: "mg", whole: true }], rounding: "Whole tablets", flags: ["Start in hospital", "Steroid cover for stress"], sources: ["FDA"] }
  ],
  sources: [["FDA", "CYTADREN (aminoglutethimide) tablets — NDA018202, label 2003 (Drugs@FDA)", "https://www.accessdata.fda.gov/drugsatfda_docs/label/2003/018202s021lbl.pdf"], NEML_SRC],
  dose: { tagline: "Adrenal enzyme blocker for Cushing's (discontinued) — 250 mg QDS, up to 2 g/day by cortisol.",
    adult: [{ ind: "Cushing's", text: "250 mg q6h.", calc: ["cush"] }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("halofantrine", {
  inn: "Halofantrine", atc: "P01BX01", cls: "Phenanthrene-methanol antimalarial",
  linked: ["mefloquine", "quinine", "artemether"],
  forms: ["Tablets 250 mg (hydrochloride) [FDA].", DISC],
  moa: "Blood schizonticide [UNVERIFIED-KNOWLEDGE].",
  pk: ["Empty stomach — food raises absorption and QT risk [FDA]."],
  ind: { adult: ["Mild–moderate P. falciparum or P. vivax malaria in adults able to take tablets [FDA]."], paed: ["Not established [FDA]."] },
  adult: [["Non-immune", "500 mg every 6 h × 3 doses (1,500 mg), repeated after 7 days [FDA]."], ["Semi-immune", "One course may suffice [FDA]."]],
  paed: { tiers: ["Not established [FDA]."], transition: "Adults.", calcNote: "500 mg 6-hourly × 3." },
  adj: { renal: "No data [FDA].", hepatic: "No data [FDA]." },
  tox: { human: "QT prolongation, ventricular arrhythmia [FDA].", animal: LD, manage: "ECG monitoring [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Family history of congenital QTc prolongation [FDA].", "Hypersensitivity [FDA]."],
  ae: { common: ["Abdominal pain, diarrhoea, dizziness, vomiting, nausea, cough, headache, itch [FDA]."], serious: ["QTc prolongation, fatal ventricular dysrhythmias (boxed) [FDA]", "Not for severe or cerebral malaria [FDA]"] },
  monitor: ["ECG before and during [UNVERIFIED-KNOWLEDGE]."],
  local: notBT(),
  calc: [
    { drug: "halofantrine", indication_id: "mal", label: "Malaria — 500 mg every 6 h × 3 doses (empty stomach)", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 500, unit: "mg", per: "dose" }, interval_h: 6, caps: { max_single: 500, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "tablet", strength: 250, unit: "mg", whole: true }], rounding: "Whole tablets", flags: ["Only 3 doses per course", "Repeat course day 7 (non-immune)", "Not after mefloquine"], sources: ["FDA"] }
  ],
  sources: [["FDA", "HALFAN (halofantrine hydrochloride) tablets — NDA020250, label 2002 (Drugs@FDA)", "https://www.accessdata.fda.gov/drugsatfda_docs/label/2002/20250s7s8lbl.pdf"], NEML_SRC],
  dose: { tagline: "Antimalarial with serious QT risk (discontinued) — 500 mg every 6 h × 3 doses, repeat at day 7.",
    boxedTitle: "WARNING",
    boxed: "HALFAN HAS BEEN SHOWN TO PROLONG QTc INTERVAL AT THE RECOMMENDED THERAPEUTIC DOSE. THERE HAVE BEEN RARE REPORTS OF SERIOUS VENTRICULAR DYSRHYTHMIAS SOMETIMES ASSOCIATED WITH DEATH, WHICH MAY BE SUDDEN. HALFAN IS THEREFORE NOT RECOMMENDED FOR USE IN COMBINATION WITH DRUGS OR CLINICAL CONDITIONS KNOWN TO PROLONG QTc INTERVAL, OR IN PATIENTS WHO HAVE PREVIOUSLY RECEIVED MEFLOQUINE, OR IN PATIENTS WITH KNOWN OR SUSPECTED VENTRICULAR DYSRHYTHMIAS, A-V CONDUCTION DISORDERS OR UNEXPLAINED SYNCOPAL ATTACKS. HALFAN SHOULD BE PRESCRIBED ONLY BY PHYSICIANS WHO HAVE SPECIAL COMPETENCE IN THE DIAGNOSIS AND TREATMENT OF MALARIA, AND WHO ARE EXPERIENCED IN THE USE OF ANTIMALARIAL DRUGS. PHYSICIANS SHOULD THOROUGHLY FAMILIARIZE THEMSELVES WITH THE COMPLETE CONTENTS OF THIS LEAFLET BEFORE PRESCRIBING HALFAN.",
    adult: [{ ind: "Malaria", text: "500 mg q6h × 3.", calc: ["mal"] }],
    child: [{ ind: "—", text: "Not established." }] }
});


})();
/* Brands (PharmEasy India, MedEx Bangladesh), 2026-12-10 */
(function(){ const B = {};
  Object.entries(B).forEach(([id,b]) => { if (window.FDB && window.FDB[id] && !((window.FDB[id].brands||{}).IN||[]).length) window.FDB[id].brands = b; }); })();
