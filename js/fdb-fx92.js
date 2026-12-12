/* Clinical Disease Guide — Drug monograph database, batch FX-92 (12 Dec 2026): xipamide, metildigoxin, cafedrine (with theodrenaline), obidoxime, levomethadone.
   No US or UK labels exist. Sources: German Fachinformation (translated, tag EU-SmPC).
   Research copies in _work/research/intl3/. Same rules as js/fdb-a2.js. Uses FDB_M from js/fdb-a2.js (must load after it). */
(function () { // FX-92 scope
const NEML_SRC = ["BT-NEML", "National Essential Medicines List 2025 — Ministry of Health, Bhutan", ""];
const notBT = (alt) => ({ neml: "Not on the Bhutan NEML 2025 [BT-NEML]." + (alt ? " " + alt : ""), strengths: "Not available through the Bhutan formulary.", stg: "Not in Bhutan STG 2024 [BT-STG]." });
const LD = "Animal LD50: Not established in primary source. [NEP]";
const pop = (a, b, w1, w2) => ({ min_age_months: a, max_age_months: b, min_weight_kg: w1, max_weight_kg: w2 });
const ADULT = pop(216, null, null, null);
const EU = (t, url, rev) => ["EU-SmPC", t + " — " + rev, url];
const FI = "Fachinfo-Service (Germany)";

FDB_M("xipamide", {
  inn: "Xipamide", atc: "C03BA10", cls: "Thiazide-like (sulfonamide) diuretic",
  linked: ["indapamide", "chlortalidone", "furosemide"],
  forms: ["Tablets 10 mg, 20 mg, 40 mg (Xipamid-ratiopharm, Aquaphor) [EU-SmPC]."],
  moa: "Sulfonamide diuretic related to thiazides, acting mainly on the distal tubule; effective even with reduced renal function [UNVERIFIED-KNOWLEDGE].",
  pk: ["Absorption can be markedly reduced in severe cardiac decompensation [EU-SmPC]."],
  ind: { adult: ["Arterial hypertension [EU-SmPC].", "Cardiac, renal and hepatic oedema [EU-SmPC]."], paed: ["Not to be used in children — safety and efficacy not shown [EU-SmPC]."] },
  adult: [["Hypertension or oedema", "10–20 mg once daily, in the morning after breakfast [EU-SmPC]."], ["Oedema", "Up to 40 mg daily; after oedema clears, 10–20 mg to prevent relapse [EU-SmPC]."], ["Marked renal impairment", "Up to 80 mg daily; more than 80 mg is not recommended [EU-SmPC]."], ["Stopping", "Taper after long-term use [EU-SmPC]."]],
  paed: { tiers: ["Not to be used in children [EU-SmPC]."], transition: "Adults.", calcNote: "No child calculator." },
  adj: { renal: "Higher doses (up to 80 mg) may be needed in marked impairment [EU-SmPC].", hepatic: "Dose according to impairment; stop at once if hepatic encephalopathy develops; contraindicated in precoma or coma [EU-SmPC].", preg: "Contraindicated in pregnancy and breastfeeding [EU-SmPC].", other: "Lithium, digitalis (hypokalaemia), NSAIDs, other antihypertensives, corticosteroids [UNVERIFIED-KNOWLEDGE]." },
  tox: { human: "Fluid and electrolyte loss: hypotension, hypovolaemia, hypokalaemia, confusion [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "Replace fluid and electrolytes; supportive [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Hypersensitivity to xipamide, other sulfonamides or thiazides; severe hepatic impairment (precoma, coma); refractory hypokalaemia; severe hyponatraemia; hypercalcaemia; hypovolaemia; gout; pregnancy; breastfeeding [EU-SmPC]."],
  ae: { common: ["Hypokalaemia (very common), hyponatraemia, hyperuricaemia, hyperglycaemia [EU-SmPC]."], serious: ["Severe electrolyte disturbance [EU-SmPC]", "Thrombocytopenia, leucopenia, agranulocytosis, aplastic anaemia (very rare) [EU-SmPC]", "Pancreatitis, acute cholecystitis, vasculitis [EU-SmPC]", "Anaphylactoid reactions (rare) [EU-SmPC]"] },
  monitor: ["Electrolytes (especially potassium, sodium, calcium), bicarbonate, creatinine, urea, uric acid and glucose regularly [EU-SmPC].", "Stop for refractory electrolyte imbalance, orthostatic problems, pancreatitis, blood count changes, worsening myopia [EU-SmPC]."],
  local: notBT("Hydrochlorothiazide and furosemide are NEML diuretics [UNVERIFIED-KNOWLEDGE]."),
  calc: [
    { drug: "xipamide", indication_id: "adult", label: "Hypertension / oedema — 10–20 mg once daily (adult; oedema up to 40 mg; renal failure up to 80 mg)", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 20, unit: "mg", per: "dose" }, interval_h: 24, caps: { max_single: 80, max_daily: 80, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "tablet", strength: 20, unit: "mg" }, { form: "tablet", strength: 10, unit: "mg" }, { form: "tablet", strength: 40, unit: "mg" }], rounding: "Half tablet", renal_note: "Marked renal impairment may need up to 80 mg/day; above 80 mg not recommended.", flags: ["Check potassium", "Morning dose"], sources: ["EU-SmPC"] }
  ],
  sources: [EU("Xipamid-ratiopharm 10/20/40 mg Tabletten (Germany) — Fachinformation, translated from German", "https://fachinfo.de/pdf/009345", "Jul 2020 (" + FI + ")"), NEML_SRC],
  dose: { tagline: "Thiazide-like diuretic that still works in renal failure — 10–20 mg each morning, up to 40 mg for oedema.",
    cautionTitle: "Electrolytes",
    caution: "Serum electrolytes (especially potassium, sodium, calcium), bicarbonate, creatinine, urea and uric acid as well as blood glucose should be checked regularly. In liver disease, thiazide diuretics and related substances can cause hepatic encephalopathy; in that case stop immediately [EU-SmPC, translated].",
    adult: [{ ind: "Hypertension, oedema", text: "10–20 mg OD (oedema ≤ 40 mg; renal ≤ 80 mg).", calc: ["adult"] }],
    child: [{ ind: "—", text: "Not to be used." }] }
});

FDB_M("metildigoxin", {
  inn: "Metildigoxin (beta-methyldigoxin)", atc: "C01AA08", cls: "Cardiac glycoside",
  linked: ["digoxin", "digitoxin"],
  forms: ["Tablets 0.1 mg (Lanitop) [EU-SmPC]."],
  moa: "Digitalis glycoside: positive inotropic effect and slowed AV conduction [UNVERIFIED-KNOWLEDGE].",
  pk: ["Daily loss of effect (decay rate) about 20%; body store for full effect 0.8–1.2 mg [EU-SmPC].", "Renal clearance — dose to creatinine clearance [EU-SmPC]."],
  ind: { adult: ["Manifest chronic heart failure from systolic dysfunction [EU-SmPC].", "Atrial fibrillation or flutter with fast ventricular rate; paroxysmal AF/flutter [EU-SmPC]."], paed: ["Not detailed in this label [NEP]."] },
  adult: [["Slow loading (about 10 days)", "0.05–0.1 mg once daily (lower need) or 0.2–0.3 mg once daily (higher need) [EU-SmPC]."], ["Medium loading (3 days)", "0.2 mg twice daily [EU-SmPC]."], ["Rapid loading (2–4 days)", "0.2 mg three times daily [EU-SmPC]."], ["Maintenance (< 65 y, normal kidneys)", "0.05–0.1 mg once daily (lower need) or 0.2–0.3 mg once daily (higher need); usual 0.15–0.2 mg/day [EU-SmPC]."], ["Target level", "Serum metildigoxin usually 0.8–2.0 ng/mL [EU-SmPC]."]],
  paed: { tiers: ["Not established in this label [NEP]."], transition: "Adults.", calcNote: "No child calculator." },
  adj: { renal: "Over 65 y or renal impairment: CrCl 50–100 → ½ maintenance; 20–50 → ½–⅓; < 20 → ⅓ [EU-SmPC].", hepatic: "Usual dose [EU-SmPC].", preg: "Monitor closely and dose individually; no evidence of harm with therapeutic digitalis doses [EU-SmPC].", other: "Hypokalaemia, hypercalcaemia and hypomagnesaemia raise toxicity; hypothyroidism needs lower doses, hyperthyroidism higher [EU-SmPC]." },
  tox: { human: "Cardiac (any arrhythmia; ectopics, bigeminy, atrial tachycardia with AV block), gastrointestinal and CNS effects [EU-SmPC].", animal: LD, manage: "Stop drug; correct potassium; digoxin-specific antibody fragments for life-threatening toxicity [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Hypersensitivity to cardiac glycosides; suspected digitalis toxicity; ventricular tachycardia or fibrillation; 2nd/3rd-degree AV block or sick sinus without pacemaker; accessory pathways (e.g. WPW); hypokalaemia; hypercalcaemia; hypomagnesaemia; obstructive hypertrophic cardiomyopathy; thoracic aortic aneurysm [EU-SmPC]."],
  ae: { common: ["Nausea, anorexia, visual disturbance [UNVERIFIED-KNOWLEDGE]."], serious: ["Any arrhythmia, typically premature ventricular beats, bigeminy, atrial tachycardia with AV block [EU-SmPC]", "Glycoside toxicity in elderly or renal impairment [EU-SmPC]"] },
  monitor: ["Clinical response plus serum levels; potassium, magnesium, calcium, creatinine [EU-SmPC].", "Close supervision in bradycardia, 1st-degree AV block, hyperkalaemia, elderly, thyroid disease, malabsorption [EU-SmPC]."],
  local: notBT("Digoxin is the NEML cardiac glycoside [UNVERIFIED-KNOWLEDGE]."),
  calc: [
    { drug: "metildigoxin", indication_id: "maint", label: "Maintenance — 0.1 mg once daily (adult < 65 y, normal kidneys; range 0.05–0.3 mg)", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 0.1, unit: "mg", per: "dose" }, interval_h: 24, caps: { max_single: 0.3, max_daily: 0.3, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "tablet", strength: 0.1, unit: "mg" }], rounding: "Half tablet", renal_note: "CrCl 50–100: ½ dose; 20–50: ½–⅓; < 20: ⅓ (also > 65 y).", flags: ["Check potassium", "Narrow therapeutic range"], sources: ["EU-SmPC"] },
    { drug: "metildigoxin", indication_id: "load", label: "Rapid loading — 0.2 mg three times daily for 2–4 days (adult)", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 0.2, unit: "mg", per: "dose" }, interval_h: 8, caps: { max_single: 0.2, max_daily: 0.6, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "tablet", strength: 0.1, unit: "mg" }], rounding: "Whole tablet", renal_note: "Use slow loading in elderly or renal impairment.", flags: ["2–4 days only", "ECG and potassium"], sources: ["EU-SmPC"] }
  ],
  sources: [EU("Lanitop 0,1 mg Tabletten (Germany) — Fachinformation, translated from German", "https://fachinfo.de/pdf/001225", "Feb 2023 (" + FI + ")"), NEML_SRC],
  dose: { tagline: "Well-absorbed digoxin derivative — load over 2–10 days, then 0.05–0.3 mg once daily adjusted to kidney function.",
    cautionTitle: "Narrow therapeutic range",
    caution: "Because of the narrow therapeutic range of metildigoxin, carefully monitored adjustment to the individual therapeutic dose is necessary. Therapeutic serum metildigoxin concentrations are usually between 0.8 and 2.0 ng/mL. Regular checking of the clinical picture together with monitoring of serum concentrations is recommended [EU-SmPC, translated].",
    adult: [{ ind: "Loading", text: "Rapid 0.2 mg TDS × 2–4 d; medium 0.2 mg BD × 3 d; slow 0.05–0.3 mg OD × 10 d.", calc: ["load"] }, { ind: "Maintenance", text: "0.05–0.3 mg OD; reduce to CrCl.", calc: ["maint"] }],
    child: [{ ind: "—", text: "Not established in this label." }] }
});

FDB_M("cafedrine", {
  inn: "Cafedrine with theodrenaline", atc: "C01CA21", cls: "Sympathomimetic vasopressor combination",
  linked: ["ephedrine", "phenylephrine", "etilefrine"],
  forms: ["Injection 2 mL ampoule: cafedrine HCl 200 mg + theodrenaline HCl 10 mg (Akrinor) — contains sodium metabisulfite [EU-SmPC]."],
  moa: "Cafedrine (theophylline-norephedrine) and theodrenaline (theophylline-noradrenaline) raise blood pressure mainly by increasing cardiac output [UNVERIFIED-KNOWLEDGE].",
  pk: ["Not detailed here [NEP]."],
  ind: { adult: ["Clinically relevant blood-pressure falls caused by anaesthesia in adults [EU-SmPC].", "Clinically relevant hypotension in emergency medicine in adults [EU-SmPC]."], paed: ["Adults only [EU-SmPC]."] },
  adult: [["IV, fractionated", "Dilute 1 ampoule with sodium chloride 0.9% to 10 mL; give 1 mL portions (20 mg cafedrine + 1 mg theodrenaline) according to effect [EU-SmPC]."], ["IM", "Also licensed IM [EU-SmPC]."], ["Maximum", "3 ampoules per day [EU-SmPC]."]],
  paed: { tiers: ["Licensed for adults only [EU-SmPC]."], transition: "Adults.", calcNote: "Titrated to effect — no calculator." },
  adj: { preg: "Very limited data (117 caesarean patients; newborn mean Apgar 9.6 at 5 min) [EU-SmPC].", other: "Beta-blockers lower heart rate; enhances other pressors (norephedrine, ephedrine); weakens guanethidine-type antihypertensives [EU-SmPC]." },
  tox: { human: "Tachycardia, severe hypertension, cold sweat, nausea, vomiting, tachypnoea up to cyanosis and seizures [EU-SmPC].", animal: LD, manage: "Stop the drug immediately; symptomatic treatment [EU-SmPC]." },
  contra: ["Hypersensitivity to cafedrine, theodrenaline or sodium metabisulfite; hypertension; mitral stenosis; angle-closure glaucoma; hyperthyroidism; phaeochromocytoma; prostate adenoma with residual urine; asthma with sulfite sensitivity [EU-SmPC]."],
  ae: { common: ["Palpitations [EU-SmPC]."], serious: ["Angina and ventricular arrhythmias in severe coronary disease [EU-SmPC]", "Tachycardia, hypertension [EU-SmPC]", "Sulfite hypersensitivity, bronchospasm [EU-SmPC]"] },
  monitor: ["BP and heart rate after each dose [UNVERIFIED-KNOWLEDGE]."],
  local: notBT("Ephedrine and phenylephrine are the usual anaesthetic vasopressors [UNVERIFIED-KNOWLEDGE]."),
  calc: [],
  sources: [EU("Akrinor 200 mg/2 ml + 10 mg/2 ml Injektionslösung (Germany) — Fachinformation, translated from German", "https://fachinfo.de/pdf/014341", "May 2025 (" + FI + ")"), NEML_SRC],
  dose: { tagline: "German standard pressor for spinal or anaesthetic hypotension — 1 ampoule diluted to 10 mL, given 1 mL at a time; max 3 ampoules a day.",
    cautionTitle: "Fractionated dosing",
    caution: "Intravenous Akrinor should be given in fractions according to clinical effect, e.g. after dilution with 0.9% NaCl to 10 mL in single doses of 1 mL of this diluted solution. The maximum daily dose is 3 ampoules. Must not be used in asthmatics with sulfite hypersensitivity [EU-SmPC, translated].",
    adult: [{ ind: "Anaesthetic / emergency hypotension", text: "1 amp → 10 mL; 1 mL IV boluses to effect; max 3 amp/day." }],
    child: [{ ind: "—", text: "Adults only." }] }
});

FDB_M("obidoxime", {
  inn: "Obidoxime chloride", atc: "V03AB13", cls: "Oxime cholinesterase reactivator (antidote)",
  linked: ["atropine", "pralidoxime"],
  forms: ["Injection 250 mg/mL, 1 mL ampoule (Toxogonin) [EU-SmPC]."],
  moa: "Reactivates acetylcholinesterase inhibited by organophosphates, before 'ageing' of the enzyme [EU-SmPC].",
  pk: ["Eliminated only by the kidneys [EU-SmPC]."],
  ind: { adult: ["Poisoning with organophosphate insecticides (e.g. parathion), after atropine [EU-SmPC]."], paed: ["Children: weight-based dosing [EU-SmPC]."] },
  adult: [["First", "Emergency measures and atropine first (2–5 mg IV every 5–15 min to full atropinisation) [EU-SmPC]."], ["Initial", "250 mg (1 ampoule) slowly IV; IM possible [EU-SmPC]."], ["Continue", "Infusion 750 mg per 24 h while acetylcholinesterase can still be reactivated [EU-SmPC]."], ["Timing", "As early as possible; reactivation can still occur within the first week [EU-SmPC]."]],
  paed: { tiers: ["Initial 4–8 mg/kg slowly IV, then 10 mg/kg per day by infusion [EU-SmPC].", "Atropine single doses in children 1–3 mg [EU-SmPC]."], transition: "Adult dose for adults.", calcNote: "Child calculator uses 4 mg/kg (lower end) for the initial dose." },
  adj: { renal: "Renal elimination only — interactions with renally cleared drugs possible [EU-SmPC].", preg: "Little experience; one case of 1250 mg in 24 h in month 5 without harm [EU-SmPC].", other: "Ineffective or harmful in carbamate poisoning [EU-SmPC]." },
  tox: { human: "Liver dysfunction above 2000 mg; cholestatic jaundice after 3000–10,000 mg within 1–3 days [EU-SmPC].", animal: LD, manage: "Avoid overdose; supportive [EU-SmPC]." },
  contra: ["Hypersensitivity to obidoxime; carbamate insecticide poisoning (e.g. aldicarb) — ineffective or may worsen it; use atropine only [EU-SmPC]."],
  ae: { common: ["Menthol taste, numbness, dry mouth, hot or cold sensation, muscle weakness [EU-SmPC]."], serious: ["Arrhythmias, ECG changes, raised pulse and BP [EU-SmPC]", "Liver dysfunction; cholestatic jaundice at high doses [EU-SmPC]"] },
  monitor: ["If no clear improvement soon after injection, further doses should not be given (not oxime-responsive, or enzyme already aged) [EU-SmPC].", "Give strictly IV — intra-arterial injection irritates [EU-SmPC]."],
  local: notBT("Atropine and pralidoxime are the usual organophosphate antidotes [UNVERIFIED-KNOWLEDGE]."),
  calc: [
    { drug: "obidoxime", indication_id: "adult", label: "Organophosphate poisoning — 250 mg slow IV after atropine, then 750 mg/24 h infusion (adult)", route: "IV", population: ADULT,
      basis: "fixed", dose: { value: 250, unit: "mg", per: "dose" }, interval_h: 24, caps: { max_single: 250, max_daily: 1000, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "injection", strength: 250, unit: "mg/mL" }], rounding: "0.1 mL", flags: ["Atropine first — never instead of atropine", "Not for carbamates"], sources: ["EU-SmPC"] },
    { drug: "obidoxime", indication_id: "child", label: "Child — 4 mg/kg slow IV initial (label 4–8 mg/kg), then 10 mg/kg/day infusion", route: "IV", population: pop(1, 216, null, null),
      basis: "mg_per_kg", dose: { value: 4, unit: "mg", per: "kg" }, interval_h: 24, caps: { max_single: 250, max_daily: 1000, unit: "mg" }, weight_basis: "actual",
      formulations: [{ form: "injection", strength: 250, unit: "mg/mL" }], rounding: "0.01 mL", flags: ["Atropine first", "Not for carbamates"], sources: ["EU-SmPC"] }
  ],
  sources: [EU("Toxogonin 250 mg/ml Injektionslösung (Germany) — combined patient and prescriber information, translated from German", "https://fachinfo.de/pdf/022235", "Aug 2021 (" + FI + ")"), NEML_SRC],
  dose: { tagline: "Organophosphate antidote given after atropine — 250 mg IV, then 750 mg per 24 h; child 4–8 mg/kg then 10 mg/kg/day.",
    cautionTitle: "Atropine still needed",
    caution: "Toxogonin in no way makes atropine unnecessary. Specific antidote treatment with Toxogonin begins after the first atropine doses. If no clear improvement follows the injection shortly, an obidoxime-responsive organophosphate poisoning is very likely not present, and further injections should not be given [EU-SmPC, translated].",
    adult: [{ ind: "Organophosphate poisoning", text: "Atropine → 250 mg slow IV → 750 mg/24 h.", calc: ["adult"] }],
    child: [{ ind: "Organophosphate poisoning", text: "4–8 mg/kg slow IV → 10 mg/kg/day.", calc: ["child"] }] }
});

FDB_M("levomethadone", {
  inn: "Levomethadone (hydrochloride)", atc: "N07BC05", cls: "Strong opioid (L-enantiomer of methadone)",
  linked: ["methadone", "morphine", "buprenorphine"],
  forms: ["Oral drops 5 mg/mL (29 drops ≈ 7.5 mg) (Levomethadon-neuraxpharm, L-Polamidon) [EU-SmPC]."],
  moa: "Mu-opioid agonist; about twice as potent as racemic methadone [EU-SmPC].",
  pk: ["Long, variable half-life with accumulation — later doses must be lower [EU-SmPC]."],
  ind: { adult: ["Severe pain [EU-SmPC]."], paed: ["Children: careful dosing [EU-SmPC]."] },
  adult: [["Initial (less severe)", "About 2.3 mg (9 drops) [EU-SmPC]."], ["Single dose", "Up to about 7.5 mg (29 drops) [EU-SmPC]."], ["Repeat", "After 4–6 h when effect fades; each later dose lower than the first to avoid accumulation [EU-SmPC]."], ["Daily maximum", "Not more than 4–6 times a single dose [EU-SmPC]."], ["Elderly, renal or severe chronic liver disease", "Reduce dose [EU-SmPC]."]],
  paed: { tiers: ["2–5 years: 0.25–0.5 mg (1–2 drops) per dose [EU-SmPC].", "Older children: 0.5–1.3 mg (2–5 drops) per dose [EU-SmPC].", "Life-threatening toxicity from about 0.5 mg (≤ 5 y) or 1.5 mg (older children) in opioid-naive children [EU-SmPC]."], transition: "Adult dosing for adults.", calcNote: "Fixed-dose child calculator (2–5 years)." },
  adj: { renal: "Reduce dose [EU-SmPC].", hepatic: "Reduce in severe chronic liver disease [EU-SmPC].", preg: "Contraindicated in the first trimester; not long-term in the second and third [EU-SmPC].", other: "Contraindicated with MAO inhibitors (and 2 weeks after) and with opioid antagonists or agonist-antagonists; benzodiazepines and CNS depressants [EU-SmPC]." },
  tox: { human: "Respiratory depression, miosis, coma; toxic from about 10 mg in non-tolerant adults [EU-SmPC].", animal: LD, manage: "Naloxone, repeated or infused because levomethadone acts long; ventilation [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Hypersensitivity (incl. methyl-4-hydroxybenzoate); first trimester of pregnancy; MAO inhibitors within 2 weeks; concurrent opioid antagonists or agonist-antagonists (e.g. pentazocine) except to treat overdose [EU-SmPC]."],
  ae: { common: ["Mood change (euphoria, dysphoria), sedation, confusion, nausea, constipation, sweating [EU-SmPC]."], serious: ["Respiratory depression [EU-SmPC]", "QT prolongation [UNVERIFIED-KNOWLEDGE]", "Dependence [EU-SmPC]", "Sphincter of Oddi spasm, pancreatitis [EU-SmPC]"] },
  monitor: ["Close supervision in impaired consciousness, CNS depressants, raised ICP, hypotension with hypovolaemia, prostatic hypertrophy, biliary disease [EU-SmPC].", "Let the patient rest during the effect [EU-SmPC]."],
  local: notBT("Morphine is the NEML strong opioid [UNVERIFIED-KNOWLEDGE]."),
  calc: [
    { drug: "levomethadone", indication_id: "adult", label: "Severe pain — 2.5 mg orally, repeat after 4–6 h with lower doses (adult; single ≤ 7.5 mg)", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 2.5, unit: "mg", per: "dose" }, interval_h: 6, caps: { max_single: 7.5, max_daily: 30, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "oral drops", strength: 5, unit: "mg/mL" }], rounding: "1 drop (≈ 0.26 mg)", renal_note: "Reduce in renal disease, severe chronic liver disease and older age.", flags: ["Later doses lower than the first", "Accumulates"], sources: ["EU-SmPC"] },
    { drug: "levomethadone", indication_id: "child", label: "Child 2–5 years — 0.25 mg (1 drop) per dose (label 0.25–0.5 mg)", route: "PO", population: pop(24, 72, null, null),
      basis: "fixed", dose: { value: 0.25, unit: "mg", per: "dose" }, interval_h: 6, caps: { max_single: 0.5, max_daily: 1, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "oral drops", strength: 5, unit: "mg/mL" }], rounding: "1 drop", flags: ["Toxic from about 0.5 mg in opioid-naive young children", "Monitor breathing"], sources: ["EU-SmPC"] }
  ],
  sources: [EU("Levomethadon-neuraxpharm 5 mg/ml Tropfen zum Einnehmen (Germany) — Fachinformation, translated from German", "https://fachinfo.de/pdf/022050", "current (" + FI + ")"), NEML_SRC],
  dose: { tagline: "Long-acting strong opioid twice as potent as methadone — start about 2.3 mg, up to 7.5 mg per dose, later doses smaller.",
    cautionTitle: "Accumulation and child toxicity",
    caution: "To avoid a cumulative effect, the second and every further dose must be lower than the initial dose. Especially in non-opioid-tolerant people (above all children), even low doses can cause life-threatening poisoning: in children up to 5 years from about 0.5 mg, older children from about 1.5 mg and adults from about 10 mg levomethadone hydrochloride [EU-SmPC, translated].",
    adult: [{ ind: "Severe pain", text: "2.3–7.5 mg; repeat q4–6h with smaller doses; ≤ 4–6 × single dose/day.", calc: ["adult"] }],
    child: [{ ind: "Severe pain", text: "2–5 y 0.25–0.5 mg; older 0.5–1.3 mg per dose.", calc: ["child"] }] }
});

})();
/* Brands — not yet checked for this batch; left empty */
(function(){ const B = {};
  Object.entries(B).forEach(([id,b]) => { if (window.FDB && window.FDB[id] && !((window.FDB[id].brands||{}).IN||[]).length) window.FDB[id].brands = b; }); })();
