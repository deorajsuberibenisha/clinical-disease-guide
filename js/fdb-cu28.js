/* Clinical Disease Guide — Drug monograph database, batch CU-28 (9 Dec 2026): alfentanil, pancuronium, mivacurium, physostigmine, phentolamine.
   Common drugs, priority list (anaesthesia / antidotes). Sources: FDA labels (DailyMed set IDs).
   Same rules as js/fdb-a2.js. Uses FDB_M from js/fdb-a2.js (must load after it). */
(function () { // CU-28 scope
const NEML_SRC = ["BT-NEML", "National Essential Medicines List 2025 — Ministry of Health, Bhutan", ""];
const ISMP_SRC = ["ISMP", "ISMP list of high-alert medications in acute care settings — ISMP/ECRI", "https://home.ecri.org/blogs/guidance-insights-tools/high-alert-medications-in-acute-care-settings"];
const CU_DM = id => "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=" + id;
const notBT = (alt) => ({ neml: "Not on the Bhutan NEML 2025 [BT-NEML]." + (alt ? " " + alt : ""), strengths: "Not available through the Bhutan formulary.", stg: "Not in Bhutan STG 2024 [BT-STG]." });
const LD = "Animal LD50: Not established in primary source. [NEP]";
const ADULT = { min_age_months: 216, max_age_months: null, min_weight_kg: null, max_weight_kg: null };
const pop = (a, b, w1, w2) => ({ min_age_months: a, max_age_months: b, min_weight_kg: w1, max_weight_kg: w2 });
const NMB = "High-alert medication (neuromuscular blocking agent) [ISMP]";
const OPI = "High-alert medication (opioid, IV) [ISMP]";

FDB_M("alfentanil", {
  inn: "Alfentanil", atc: "N01AH02", cls: "Short-acting opioid analgesic (anaesthetic adjunct)", risk: OPI,
  linked: ["fentanyl", "remifentanil", "sufentanil", "naloxone"],
  forms: ["Injection 500 micrograms/mL (as hydrochloride); 2, 5, 10, 20 mL ampoules [FDA]."],
  moa: "Mu-opioid receptor agonist with rapid onset and short duration [UNVERIFIED-KNOWLEDGE].",
  pk: ["Terminal elimination half-life 90–111 min; liver metabolism [FDA].", "Respiratory depression may outlast analgesia [FDA]."],
  ind: { adult: ["Analgesic adjunct (incremental or infusion) during general anaesthesia; primary induction agent with intubation and ventilation; analgesia in monitored anaesthesia care (MAC) [FDA]."], paed: ["Data inadequate under 12 years [FDA]."] },
  adult: [["Spontaneous / assisted breathing", "Induction 8–20 micrograms/kg; maintenance 3–5 micrograms/kg every 5–20 min or 0.5–1 microgram/kg/min; total 8–40 micrograms/kg [FDA]."], ["Ventilated, incremental (blunt intubation response)", "Induction 20–50 micrograms/kg; maintenance 5–15 micrograms/kg every 5–20 min; total up to 75 micrograms/kg [FDA]."], ["Ventilated, infusion", "Induction 50–75 micrograms/kg; maintenance 0.5–3 micrograms/kg/min (average 1–1.5) [FDA]."], ["Anaesthetic induction", "130–245 micrograms/kg slowly over 3 min — expect truncal rigidity, give a muscle relaxant [FDA]."], ["Dose reduction", "Elderly, debilitated, obese (use lean weight) and with other CNS depressants [FDA]."]],
  paed: { tiers: ["Under 12 years: data inadequate [FDA]."], transition: "From 12 years as adults (specialist).", calcNote: "micrograms/kg." },
  adj: { renal: "Caution — renal excretion of drug and metabolites [FDA].", hepatic: "Caution — extensive liver metabolism [FDA].", other: "Strong CYP3A4 inhibitors raise levels [UNVERIFIED-KNOWLEDGE]. Only by staff trained in airway management; naloxone, oxygen and intubation kit at hand [FDA]." },
  tox: { human: "Respiratory depression, stupor or coma, flaccidity, pinpoint pupils, bradycardia, hypotension, airway obstruction, death [FDA].", animal: LD, manage: "Airway and ventilation; naloxone [FDA]." },
  contra: ["Hypersensitivity to alfentanil [FDA]."],
  ae: { common: ["Nausea, vomiting, bradycardia, hypotension, muscle rigidity [UNVERIFIED-KNOWLEDGE]."], serious: ["Life-threatening respiratory depression [FDA]", "Chest-wall/muscle rigidity [FDA]", "Serotonin syndrome with serotonergic drugs [FDA]", "Addiction, abuse, misuse (boxed) [FDA]"] },
  monitor: ["Continuous SpO₂, breathing, BP, heart rate, including after surgery [FDA]."],
  local: notBT("Fentanyl is the NEML opioid for anaesthesia."),
  calc: [
    { drug: "alfentanil", indication_id: "spont", label: "Spontaneous breathing — induction 8–20 micrograms/kg IV", route: "IV", population: pop(144, null, null, null),
      basis: "mg_per_kg", dose: { value: 8, value_max: 20, unit: "microgram", per: "dose" }, interval_h: null, caps: {}, weight_basis: "actual",
      formulations: [{ form: "ampoule", strength: 500, unit: "microgram/mL" }], rounding: "Tuberculin syringe", flags: ["Then 3–5 micrograms/kg every 5–20 min", "Total 8–40 micrograms/kg", "Reduce in elderly, obese, debilitated"], sources: ["FDA"] },
    { drug: "alfentanil", indication_id: "vent", label: "Ventilated — induction 20–50 micrograms/kg IV", route: "IV", population: pop(144, null, null, null),
      basis: "mg_per_kg", dose: { value: 20, value_max: 50, unit: "microgram", per: "dose" }, interval_h: null, caps: {}, weight_basis: "actual",
      formulations: [{ form: "ampoule", strength: 500, unit: "microgram/mL" }], rounding: "Tuberculin syringe", flags: ["Then 5–15 micrograms/kg every 5–20 min", "Total up to 75 micrograms/kg"], sources: ["FDA"] },
    { drug: "alfentanil", indication_id: "induct", label: "Anaesthetic induction — 130–245 micrograms/kg IV over 3 min", route: "IV", population: pop(144, null, null, null),
      basis: "mg_per_kg", dose: { value: 130, value_max: 245, unit: "microgram", per: "dose" }, interval_h: null, caps: {}, weight_basis: "actual",
      formulations: [{ form: "ampoule", strength: 500, unit: "microgram/mL" }], rounding: "Per anaesthetist", flags: ["Truncal rigidity expected — give muscle relaxant", "Ventilation required"], sources: ["FDA"] }
  ],
  sources: [["FDA", "Alfentanil HCl injection USP — Akorn/ NDC 17478 (ANDA), label effective 2024-01-25", CU_DM("098af6c6-7400-4b2b-bae6-03d5913ad712")], ISMP_SRC, NEML_SRC],
  dose: { tagline: "Fast, short-acting anaesthetic opioid — 8–20 micrograms/kg (spontaneous breathing) up to 130–245 micrograms/kg for induction.",
    boxedTitle: "Addiction, abuse and misuse",
    boxed: "Alfentanil HCl injection exposes patients and other users to the risks of opioid addiction, abuse, and misuse, which can lead to overdose and death. Assess each patient's risk prior to prescribing Alfentanil HCl Injection, and monitor all patients regularly for the development of these behaviors and conditions. [FDA].",
    adult: [{ ind: "Spontaneous breathing", text: "8–20 micrograms/kg induction.", calc: ["spont"] }, { ind: "Ventilated", text: "20–50 micrograms/kg induction.", calc: ["vent"] }, { ind: "Anaesthetic induction", text: "130–245 micrograms/kg over 3 min.", calc: ["induct"] }],
    child: [{ ind: "—", text: "Under 12 years: data inadequate." }] }
});

FDB_M("pancuronium", {
  inn: "Pancuronium", atc: "M03AC01", cls: "Long-acting non-depolarising neuromuscular blocker (aminosteroid)", risk: NMB,
  linked: ["vecuronium", "rocuronium", "neostigmine", "sugammadex"],
  forms: ["Injection 1 mg/mL, 10 mL multi-dose vial (as bromide; refrigerate) [FDA]."],
  moa: "Competes with acetylcholine at the nicotinic receptor of the motor end-plate [UNVERIFIED-KNOWLEDGE].",
  pk: ["Elimination half-life 89–161 min [FDA].", "In kidney failure the half-life doubles and clearance falls by about 60% [FDA]."],
  ind: { adult: ["Adjunct to general anaesthesia to facilitate intubation and relax skeletal muscle for surgery or mechanical ventilation [FDA]."], paed: ["Same; neonates very sensitive [FDA]."] },
  adult: [["Balanced anaesthesia", "Initial 0.04–0.1 mg/kg IV; increments from 0.01 mg/kg [FDA]."], ["Intubation", "0.06–0.1 mg/kg bolus; intubation conditions in 2–3 min [FDA]."], ["After succinylcholine or with volatile agents", "Lower end of the range may be enough [FDA]."], ["Caesarean section", "Same as general surgery [FDA]."]],
  paed: { tiers: ["Children (not neonates): same mg/kg as adults [FDA].", "Neonates (first month): test dose 0.02 mg/kg first to judge response [FDA]."], transition: "Same mg/kg.", calcNote: "mg/kg; nerve stimulator advised." },
  adj: { renal: "Longer, less predictable block in kidney failure [FDA].", other: "Use a peripheral nerve stimulator [FDA]. IV only, by experienced clinicians [FDA]." },
  tox: { human: "Prolonged block: weakness, low tidal volume, apnoea [FDA].", animal: LD, manage: "Ventilate until recovery; reversal with an anticholinesterase plus atropine/glycopyrrolate when recovery begins [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Hypersensitivity to pancuronium [FDA]."],
  ae: { common: ["Tachycardia, rise in BP (vagolytic), salivation [UNVERIFIED-KNOWLEDGE]."], serious: ["Prolonged paralysis, residual block [FDA]", "Anaphylaxis (rare) [UNVERIFIED-KNOWLEDGE]"] },
  monitor: ["Train-of-four with a nerve stimulator [FDA]."],
  local: notBT("Vecuronium/atracurium are the usual NEML relaxants."),
  calc: [
    { drug: "pancuronium", indication_id: "intub", label: "Intubation — 0.06–0.1 mg/kg IV", route: "IV", population: pop(1, null, null, null),
      basis: "mg_per_kg", dose: { value: 0.06, value_max: 0.1, unit: "mg", per: "dose" }, interval_h: null, caps: {}, weight_basis: "actual",
      formulations: [{ form: "vial", strength: 1, unit: "mg/mL" }], rounding: "0.1 mL", flags: ["Ventilation required", "Nerve stimulator", "Increments from 0.01 mg/kg"], sources: ["FDA"] },
    { drug: "pancuronium", indication_id: "neonate", label: "Neonate — test dose 0.02 mg/kg IV", route: "IV", population: pop(0, 1, null, null),
      basis: "mg_per_kg", dose: { value: 0.02, unit: "mg", per: "dose" }, interval_h: null, caps: {}, weight_basis: "actual",
      formulations: [{ form: "vial", strength: 1, unit: "mg/mL" }], rounding: "0.01 mL (dilute)", flags: ["Neonates very sensitive", "Judge response before more"], sources: ["FDA"] }
  ],
  sources: [["Harriet Lane", "The Harriet Lane Handbook, 23rd ed. (Johns Hopkins Hospital; Elsevier 2023) — Chapter 30 Formulary and Chapter 31 Drugs in Kidney Failure; children's doses checked Dec 2026", ""], ["FDA", "Pancuronium bromide injection USP — Hospira (NDC 0409-4646), label effective 2024-12-19", CU_DM("aef49c26-3486-4762-bb8f-d203d5d560b7")], ISMP_SRC, NEML_SRC],
  dose: { tagline: "Long-acting muscle relaxant — 0.06–0.1 mg/kg IV to intubate; neonates need a 0.02 mg/kg test dose.",
    cautionTitle: "Paralysing agent — ventilation and airway skills required",
    caution: "This drug should be administered by or under the supervision of experienced clinicians familiar with the use of neuromuscular blocking agents. Monitoring of muscle twitch response with a peripheral nerve stimulator is advised [FDA].",
    adult: [{ ind: "Intubation / surgery", text: "0.06–0.1 mg/kg IV.", calc: ["intub"] }],
    child: [{ ind: "Children (not neonates)", text: "Same as adults.", calc: ["intub"] }, { ind: "Neonates", text: "0.02 mg/kg test dose.", calc: ["neonate"] }] }
});

FDB_M("mivacurium-chloride", {
  inn: "Mivacurium", atc: "M03AC10", cls: "Short-acting non-depolarising neuromuscular blocker (benzylisoquinolinium)", risk: NMB,
  linked: ["atracurium", "cisatracurium", "suxamethonium", "neostigmine"],
  forms: ["Injection 2 mg/mL; 5 mL and 10 mL single-dose vials (Mivacron) [FDA]."],
  moa: "Competitive nicotinic antagonist at the end-plate; broken down by plasma cholinesterase, hence short action [UNVERIFIED-KNOWLEDGE].",
  pk: ["Plasma cholinesterase deficiency (atypical gene, liver disease, pregnancy, etc.) prolongs block [FDA]."],
  ind: { adult: ["Adjunct to general anaesthesia (inpatient or day case) for intubation and muscle relaxation [FDA]."], paed: ["Children 2–12 years [FDA]."] },
  adult: [["Intubation", "0.15 mg/kg over 5–15 s, or 0.2 mg/kg over 30 s, or 0.25 mg/kg split (0.15 then 0.1 mg/kg 30 s later) [FDA]."], ["Maintenance", "0.1 mg/kg gives about 15 min more block [FDA]."], ["Higher doses", "Give slowly or split to limit hypotension from histamine release [FDA]."]],
  paed: { tiers: ["2–12 years: 0.2 mg/kg over 5–15 s; maintenance needed more often than adults [FDA]."], transition: "Adult dosing from 13.", calcNote: "mg/kg." },
  adj: { renal: "Kidney disease may need dose adjustment [FDA].", hepatic: "Liver disease (low cholinesterase) — prolonged block [FDA].", other: "Obesity (≥ 30% above ideal weight), asthma, cardiovascular disease — individualise [FDA]." },
  tox: { human: "Prolonged block beyond surgery [FDA].", animal: LD, manage: "Airway and ventilation; once recovery starts, anticholinesterase (neostigmine/edrophonium) with an anticholinergic [FDA]." },
  contra: ["Known hypersensitivity to mivacurium or components [FDA]."],
  ae: { common: ["Flushing, transient hypotension (histamine release) [UNVERIFIED-KNOWLEDGE]."], serious: ["Prolonged paralysis with cholinesterase deficiency [FDA]", "Accidental administration can be fatal — store carefully [FDA]"] },
  monitor: ["Train-of-four; BP after bolus [FDA]."],
  local: notBT("Atracurium/vecuronium are the usual NEML relaxants."),
  calc: [
    { drug: "mivacurium-chloride", indication_id: "adult", label: "Adult intubation — 0.15 mg/kg IV (to 0.25 mg/kg split)", route: "IV", population: pop(156, null, null, null),
      basis: "mg_per_kg", dose: { value: 0.15, value_max: 0.25, unit: "mg", per: "dose" }, interval_h: null, caps: {}, weight_basis: "actual",
      formulations: [{ form: "vial", strength: 2, unit: "mg/mL" }], rounding: "0.1 mL", flags: ["0.2 mg/kg over 30 s; 0.25 mg/kg as 0.15 + 0.1", "Maintenance 0.1 mg/kg ≈ 15 min", "Cholinesterase deficiency: prolonged"], sources: ["FDA"] },
    { drug: "mivacurium-chloride", indication_id: "child", label: "Child 2–12 y — 0.2 mg/kg IV", route: "IV", population: pop(24, 155, null, null),
      basis: "mg_per_kg", dose: { value: 0.2, unit: "mg", per: "dose" }, interval_h: null, caps: {}, weight_basis: "actual",
      formulations: [{ form: "vial", strength: 2, unit: "mg/mL" }], rounding: "0.1 mL", flags: ["Over 5–15 s", "More frequent top-ups than adults"], sources: ["FDA"] }
  ],
  sources: [["FDA", "MIVACRON (mivacurium chloride) injection — AbbVie (NDC 0074-4365), label effective 2018-11-02", CU_DM("916b8d1f-3f91-40fb-ab33-13069523c36d")], ISMP_SRC, NEML_SRC],
  dose: { tagline: "Short-acting relaxant broken down by plasma cholinesterase — 0.15–0.25 mg/kg adults, 0.2 mg/kg children.",
    cautionTitle: "Paralysing agent — risk of medication error",
    caution: "Accidental administration of neuromuscular blocking agents may be fatal. Store MIVACRON with the cap and ferrule intact and in a manner that minimizes the possibility of selecting the wrong product [FDA].",
    adult: [{ ind: "Intubation", text: "0.15–0.25 mg/kg IV.", calc: ["adult"] }],
    child: [{ ind: "2–12 y", text: "0.2 mg/kg IV.", calc: ["child"] }] }
});

FDB_M("physostigmine", {
  inn: "Physostigmine", atc: "V03AB19", cls: "Reversible cholinesterase inhibitor (tertiary amine, crosses the brain)", risk: "Standard",
  linked: ["neostigmine", "atropine", "glycopyrronium"],
  forms: ["Injection 1 mg/mL, 2 mL ampoules (salicylate; contains sodium bisulfite) [FDA]."],
  moa: "Blocks acetylcholinesterase in brain and periphery, reversing central anticholinergic toxicity [UNVERIFIED-KNOWLEDGE].",
  pk: ["Short action — repeat doses may be needed [UNVERIFIED-KNOWLEDGE]."],
  ind: { adult: ["Reversal of CNS effects of clinical or toxic doses of drugs causing the anticholinergic syndrome [FDA]."], paed: ["Same [FDA]."] },
  adult: [["After anaesthesia", "0.5–1 mg IM or IV, max 1 mg/min IV; repeat every 10–30 min if needed [FDA]."], ["Anticholinergic overdose", "2 mg IM or slow IV; repeat if life-threatening signs (arrhythmia, seizures, coma) [FDA]."]],
  paed: { tiers: ["0.02 mg/kg IM or slow IV (≤ 0.5 mg/min); repeat every 5–10 min if toxicity persists and no cholinergic signs; max 2 mg total [FDA]."], transition: "Adult dose from adolescence.", calcNote: "mg/kg, total max 2 mg." },
  adj: { other: "Atropine should be at hand; stop if excess salivation, vomiting, urination, defecation [FDA]. Not with atropine after anaesthesia (antagonises) [FDA]." },
  tox: { human: "Cholinergic crisis [FDA].", animal: LD, manage: "Atropine sulfate is the antidote [FDA]." },
  contra: ["Asthma, gangrene, diabetes, cardiovascular disease [FDA].", "Mechanical bowel or urinary obstruction; vagotonic state [FDA].", "With choline esters or depolarising blockers (succinylcholine) [FDA]."],
  ae: { common: ["Nausea, vomiting, salivation, sweating, bradycardia [FDA]."], serious: ["Bradycardia, bronchospasm, seizures (rapid IV) [UNVERIFIED-KNOWLEDGE]", "Sulfite allergy, incl. asthma attacks [FDA]"] },
  monitor: ["Cardiac monitor, BP, breathing during and after dosing [UNVERIFIED-KNOWLEDGE]."],
  local: notBT("Specialist toxicology use."),
  calc: [
    { drug: "physostigmine", indication_id: "adult", label: "Anticholinergic toxicity — 2 mg slow IV/IM", route: "IV", population: ADULT,
      basis: "fixed", dose: { value: 2, unit: "mg", per: "dose" }, interval_h: null, caps: { max_single: 2, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "ampoule", strength: 1, unit: "mg/mL" }], rounding: "2 mL", flags: ["IV no faster than 1 mg/min", "Atropine at hand", "Post-anaesthesia: 0.5–1 mg"], sources: ["FDA"] },
    { drug: "physostigmine", indication_id: "child", label: "Child — 0.02 mg/kg slow IV/IM (max 0.5 mg per dose; total 2 mg)", route: "IV", population: pop(0, 215, null, null),
      basis: "mg_per_kg", dose: { value: 0.02, unit: "mg", per: "dose" }, interval_h: null, caps: { max_single: 0.5, unit: "mg" }, weight_basis: "actual",
      formulations: [{ form: "ampoule", strength: 1, unit: "mg/mL" }], rounding: "0.01 mL", flags: ["IV ≤ 0.5 mg/min", "Repeat every 5–10 min if needed", "Total max 2 mg"], sources: ["FDA"] }
  ],
  sources: [["Harriet Lane", "The Harriet Lane Handbook, 23rd ed. (Johns Hopkins Hospital; Elsevier 2023) — Chapter 30 Formulary and Chapter 31 Drugs in Kidney Failure; children's doses checked Dec 2026", ""], ["FDA", "Physostigmine salicylate injection — Akorn (NDC 17478-510), label effective 2023-06-21", CU_DM("6a239474-27cd-79b0-e053-2a91aa0a4557")], NEML_SRC],
  dose: { tagline: "Antidote for central anticholinergic toxicity — 2 mg slow IV (child 0.02 mg/kg, max 2 mg); keep atropine ready.",
    adult: [{ ind: "Anticholinergic toxicity", text: "2 mg slow IV/IM.", calc: ["adult"] }],
    child: [{ ind: "Anticholinergic toxicity", text: "0.02 mg/kg slow IV/IM, max 2 mg total.", calc: ["child"] }] }
});

FDB_M("phentolamine", {
  inn: "Phentolamine", atc: "C04AB01", cls: "Non-selective alpha-adrenergic blocker", risk: "Standard",
  linked: ["phenoxybenzamine", "labetalol", "norepinephrine"],
  forms: ["Powder for injection 5 mg vial (as mesylate; Regitine) [FDA]."],
  moa: "Blocks alpha-1 and alpha-2 receptors, causing vasodilation [UNVERIFIED-KNOWLEDGE].",
  pk: ["Use reconstituted solution at once [FDA]."],
  ind: { adult: ["Prevent or control hypertensive episodes in phaeochromocytoma before and during surgery [FDA].", "Prevent or treat skin necrosis after noradrenaline extravasation [FDA].", "Diagnosis of phaeochromocytoma (phentolamine blocking test) [FDA]."], paed: ["Phaeochromocytoma surgery and test: 1 mg [FDA]."] },
  adult: [["Phaeochromocytoma, pre-op", "5 mg IV or IM 1–2 h before surgery; repeat if needed [FDA]."], ["During surgery", "5 mg IV as needed for hypertensive paroxysms [FDA]."], ["Noradrenaline extravasation", "5–10 mg in 10 mL saline infiltrated into the area within 12 h [FDA]."], ["Prevention with noradrenaline infusion", "10 mg added to each litre of noradrenaline solution [FDA]."], ["Blocking test", "5 mg rapid IV (patient supine, BP stable) [FDA]."]],
  paed: { tiers: ["Phaeochromocytoma surgery: 1 mg IV/IM [FDA].", "Blocking test: 1 mg IV [FDA]."], transition: "Adult dose in adults.", calcNote: "Fixed doses." },
  adj: { other: "MI, cerebrovascular spasm and occlusion reported, usually with marked hypotension [FDA]. Urinary/plasma catecholamine tests have largely replaced the blocking test [FDA]." },
  tox: { human: "Arrhythmia, tachycardia, hypotension, shock; headache, sweating, visual disturbance, GI upset, hypoglycaemia [FDA].", animal: "Oral LD50 1000 mg/kg (mice), 1250 mg/kg (rats) [FDA].", manage: "No specific antidote; for hypotension use noradrenaline — not adrenaline [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Myocardial infarction or history of it; coronary insufficiency; angina or other coronary artery disease [FDA].", "Hypersensitivity to phentolamine or related compounds [FDA]."],
  ae: { common: ["Hypotension, tachycardia, weakness, dizziness, flushing, nasal stuffiness, nausea, vomiting, diarrhoea [FDA]."], serious: ["Myocardial infarction, cerebrovascular spasm/occlusion [FDA]", "Prolonged hypotension, arrhythmia [FDA]"] },
  monitor: ["BP and heart rate closely [UNVERIFIED-KNOWLEDGE]."],
  local: notBT("Specialist / ICU supply."),
  calc: [
    { drug: "phentolamine", indication_id: "pheo", label: "Phaeochromocytoma — 5 mg IV/IM", route: "IV", population: ADULT,
      basis: "fixed", dose: { value: 5, unit: "mg", per: "dose" }, interval_h: null, caps: { max_single: 5, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "vial", strength: 5, unit: "mg" }], rounding: "1 vial", flags: ["1–2 h pre-op, repeat if needed", "Use at once after mixing"], sources: ["FDA"] },
    { drug: "phentolamine", indication_id: "extrav", label: "Noradrenaline extravasation — 5–10 mg in 10 mL saline, infiltrate", route: "SC", population: pop(0, null, null, null),
      basis: "fixed", dose: { value: 5, value_max: 10, unit: "mg", per: "dose" }, interval_h: null, caps: { max_single: 10, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "vial", strength: 5, unit: "mg" }], rounding: "1–2 vials", flags: ["Within 12 h", "Inject into the extravasated area"], sources: ["FDA"] },
    { drug: "phentolamine", indication_id: "child", label: "Child phaeochromocytoma — 1 mg IV/IM", route: "IV", population: pop(1, 215, null, null),
      basis: "fixed", dose: { value: 1, unit: "mg", per: "dose" }, interval_h: null, caps: { max_single: 1, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "vial", strength: 5, unit: "mg" }], rounding: "5 mg in 1 mL → 0.2 mL", flags: ["Pre-op or during surgery", "Also blocking-test dose"], sources: ["FDA"] }
  ],
  sources: [["FDA", "REGITINE (phentolamine mesylate) for injection — Novartis (NDC 0083-6830), label 2019-02-28", CU_DM("6db10859-2a3f-4782-ac33-94300463658f")], NEML_SRC],
  dose: { tagline: "Alpha-blocker for phaeochromocytoma crises (5 mg; child 1 mg) and noradrenaline extravasation (5–10 mg infiltrated).",
    adult: [{ ind: "Phaeochromocytoma", text: "5 mg IV/IM.", calc: ["pheo"] }, { ind: "Extravasation", text: "5–10 mg in 10 mL saline infiltrated.", calc: ["extrav"] }],
    child: [{ ind: "Phaeochromocytoma", text: "1 mg IV/IM.", calc: ["child"] }, { ind: "Extravasation", text: "5–10 mg in 10 mL saline infiltrated.", calc: ["extrav"] }] }
});

})();
/* Brands (PharmEasy India, MedEx Bangladesh), 2026-12-09 */
(function(){ const B = {"pancuronium":{"IN":[["Neocuron","Neon Laboratories Limited","Neocuron 4Mg Injection 2Ml"],["Pavulon","Organon India Limited","Pavulon 2Mg Injection 2Ml"],["Panconium","Khandelwal Laboratories Ltd","Panconium Injection 2Ml"]],"BD":[["Panalon","Techno Drugs Ltd","4 mg/2 ml"]],"src":["https://pharmeasy.in/online-medicine-order/neocuron-4mg-inj-2ml-54865","https://pharmeasy.in/online-medicine-order/pavulon-2mg-inj-2ml-57436","https://pharmeasy.in/online-medicine-order/panconium-inj-2ml-57211","https://medex.com.bd/brands/15467/panalon-4-mg-injection"]}};
  Object.entries(B).forEach(([id,b]) => { if (window.FDB && window.FDB[id] && !((window.FDB[id].brands||{}).IN||[]).length) window.FDB[id].brands = b; }); })();
