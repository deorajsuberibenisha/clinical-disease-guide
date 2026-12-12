/* Clinical Disease Guide — Drug monograph database, batch FX-94 (12 Dec 2026): fenoterol, reproterol, dropropizine, tramazoline, magaldrate.
   No US or UK labels exist. Sources: German Fachinformation (translated, tag EU-SmPC).
   Research copies in _work/research/intl3/. Same rules as js/fdb-a2.js. Uses FDB_M from js/fdb-a2.js (must load after it). */
(function () { // FX-94 scope
const NEML_SRC = ["BT-NEML", "National Essential Medicines List 2025 — Ministry of Health, Bhutan", ""];
const notBT = (alt) => ({ neml: "Not on the Bhutan NEML 2025 [BT-NEML]." + (alt ? " " + alt : ""), strengths: "Not available through the Bhutan formulary.", stg: "Not in Bhutan STG 2024 [BT-STG]." });
const LD = "Animal LD50: Not established in primary source. [NEP]";
const pop = (a, b, w1, w2) => ({ min_age_months: a, max_age_months: b, min_weight_kg: w1, max_weight_kg: w2 });
const ADULT = pop(216, null, null, null);
const EU = (t, url, rev) => ["EU-SmPC", t + " — " + rev, url];
const FI = "Fachinfo-Service (Germany)";

FDB_M("fenoterol", {
  inn: "Fenoterol (hydrobromide)", atc: "G02CA03 R03AC04 R03CC04", cls: "Short-acting beta-2 agonist",
  linked: ["salbutamol", "terbutaline", "ipratropium-bromide"],
  forms: ["Metered-dose inhaler 100 micrograms per puff (Berotec N) [EU-SmPC].", "Combination with ipratropium (Berodual) [EU-SmPC]."],
  moa: "Selective beta-2 agonist bronchodilator [UNVERIFIED-KNOWLEDGE].",
  pk: ["Rapid onset after inhalation [UNVERIFIED-KNOWLEDGE]."],
  ind: { adult: ["Acute asthma attacks; prevention of exercise-induced asthma; asthma and other reversible airway obstruction such as COPD [EU-SmPC]."], paed: ["Children from 4 years (inhaler) [EU-SmPC]."] },
  adult: [["Acute (adults and children ≥ 6 y)", "1 puff (100 mcg); a second puff after 5 min if not better; seek help if still not relieved [EU-SmPC]."], ["Regular (if needed)", "1–2 puffs three to four times daily, symptom-guided, with anti-inflammatory therapy in asthma [EU-SmPC]."], ["Exercise prevention", "1–2 puffs 10–15 min before [EU-SmPC]."], ["Limits", "At least 3 h between inhalations; max 4 puffs per dose and 8 puffs per day [EU-SmPC]."]],
  paed: { tiers: ["6 years and over: adult dosing [EU-SmPC].", "4–6 years: 1 puff for acute attacks; regular 1 puff four times daily; max 2 puffs per dose and 4 per day [EU-SmPC]."], transition: "Adult dosing from 6 years.", calcNote: "Fixed puff calculators." },
  adj: { preg: "Crosses the placenta; use in the first trimester only after careful risk–benefit; can inhibit labour near term [EU-SmPC].", other: "Beta-blockers antagonise; xanthines, steroids and diuretics worsen hypokalaemia; caution with MAOIs and tricyclics [UNVERIFIED-KNOWLEDGE]." },
  tox: { human: "Flushing, tachycardia, palpitations, arrhythmia, hypotension to shock or hypertension, restlessness, chest pain, tremor, hyperglycaemia, hypokalaemia [EU-SmPC].", animal: LD, manage: "Sedation; cardioselective beta-blocker with great care in asthma; correct potassium [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Hypersensitivity; hypertrophic obstructive cardiomyopathy; tachyarrhythmias [EU-SmPC]."],
  ae: { common: ["Tremor, nervousness, headache, dizziness, tachycardia, palpitations, cough [UNVERIFIED-KNOWLEDGE]."], serious: ["Hypokalaemia, including severe cases, especially in severe asthma with xanthines, steroids or diuretics [EU-SmPC]", "Paradoxical bronchospasm; arrhythmia; myocardial ischaemia [UNVERIFIED-KNOWLEDGE]", "Hypersensitivity incl. purpura, thrombocytopenia, face oedema [EU-SmPC]"] },
  monitor: ["Rising use means worsening asthma — review controller therapy [UNVERIFIED-KNOWLEDGE].", "Potassium in severe asthma [EU-SmPC]."],
  local: notBT("Salbutamol inhaler is the NEML short-acting beta-2 agonist [UNVERIFIED-KNOWLEDGE]."),
  calc: [
    { drug: "fenoterol", indication_id: "adult", label: "Asthma / COPD relief — 100 mcg (1 puff), second after 5 min if needed (≥ 6 y; max 8 puffs/day)", route: "Inhaled", population: pop(72, null, null, null),
      basis: "fixed", dose: { value: 100, unit: "mcg", per: "dose" }, interval_h: 3, caps: { max_single: 400, max_daily: 800, unit: "mcg" }, weight_basis: "NEP",
      formulations: [{ form: "inhaler", strength: 100, unit: "mcg/puff" }], rounding: "Whole puffs", flags: ["≥ 3 h between doses", "Max 4 puffs per dose"], sources: ["EU-SmPC"] },
    { drug: "fenoterol", indication_id: "child", label: "Child 4–6 years — 100 mcg (1 puff); max 2 puffs per dose, 4 per day", route: "Inhaled", population: pop(48, 72, null, null),
      basis: "fixed", dose: { value: 100, unit: "mcg", per: "dose" }, interval_h: 6, caps: { max_single: 200, max_daily: 400, unit: "mcg" }, weight_basis: "NEP",
      formulations: [{ form: "inhaler", strength: 100, unit: "mcg/puff" }], rounding: "Whole puffs (spacer)", flags: ["Seek help if not relieved"], sources: ["EU-SmPC"] }
  ],
  sources: [EU("Berotec N 100 µg Dosier-Aerosol (Germany) — Fachinformation, translated from German", "https://fachinfo.de/pdf/005989", "Aug 2023 (" + FI + ")"), NEML_SRC],
  dose: { tagline: "Short-acting beta-2 agonist inhaler — 1 puff (100 mcg), repeat once after 5 min; at most 8 puffs a day.",
    cautionTitle: "Dose limits",
    caution: "Intervals between inhalations should be at least 3 hours. The total daily dose should not exceed 8 puffs and the maximum single dose 4 puffs, because higher doses generally give no extra benefit but increase the likelihood of serious adverse effects. If a severe attack is not relieved by a second inhalation, patients should seek medical help immediately [EU-SmPC, translated].",
    adult: [{ ind: "Acute bronchospasm", text: "1 puff; +1 after 5 min; max 8/day.", calc: ["adult"] }],
    child: [{ ind: "4–6 years", text: "1 puff; max 2 per dose, 4/day.", calc: ["child"] }] }
});

FDB_M("reproterol", {
  inn: "Reproterol (hydrochloride)", atc: "R03AC15 R03CC14", cls: "Beta-2 agonist (parenteral) for severe asthma",
  linked: ["salbutamol", "terbutaline", "aminophylline"],
  forms: ["Injection 0.09 mg/mL — 1 mL and 10 mL ampoules (Bronchospasmin) [EU-SmPC]."],
  moa: "Beta-2 agonist (theophylline-linked catecholamine) bronchodilator [UNVERIFIED-KNOWLEDGE].",
  pk: ["Not detailed here [NEP]."],
  ind: { adult: ["Short-term treatment of severe bronchospastic attack and status asthmaticus [EU-SmPC]."], paed: ["Infants from 3 months and children [EU-SmPC]."] },
  adult: [["Bolus", "0.09 mg (1 mL) slowly IV over ½–1 min; repeat no sooner than 10–15 min [EU-SmPC]."], ["Infusion", "18–90 micrograms per hour for 3–4 days by syringe pump, titrated to heart rate, BP and lung function [EU-SmPC]."], ["Stopping", "Taper the infusion to avoid rebound [EU-SmPC]."]],
  paed: { tiers: ["Bolus 1.2 mcg/kg slowly IV (dilute 1 mL with 14 mL saline = 6 mcg/mL; 1 mL per 5 kg) [EU-SmPC].", "Short infusion 1 mcg/kg/min for 10 min, then 0.2 mcg/kg/min for 36–48 h; raise by 0.1 mcg/kg/min every 10–30 min to max 2.0 mcg/kg/min; heart rate not above 200/min [EU-SmPC].", "Taper over 6–24 h [EU-SmPC]."], transition: "Adult dosing for adults.", calcNote: "Child calculator gives the 1.2 mcg/kg bolus." },
  adj: { preg: "Only after careful risk–benefit, especially in the first trimester; can inhibit labour [EU-SmPC].", other: "Other sympathomimetics; beta-blockers; xanthines and steroids (hypokalaemia) [UNVERIFIED-KNOWLEDGE]." },
  tox: { human: "Tachycardia, palpitations, arrhythmia, hypotension to shock, restlessness, chest pain, severe tremor, potassium shifts [EU-SmPC].", animal: LD, manage: "Stop infusion; symptomatic; beta-blocker with great caution in asthma [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Hypersensitivity; severe hyperthyroidism; hypertrophic obstructive cardiomyopathy; phaeochromocytoma [EU-SmPC]."],
  ae: { common: ["Headache, restlessness, palpitations, muscle cramps, fine tremor — mainly at the start [EU-SmPC]."], serious: ["Tachycardia, arrhythmia; BP fall or rise [EU-SmPC]", "Hypokalaemia [UNVERIFIED-KNOWLEDGE]"] },
  monitor: ["Heart rate, BP and lung function throughout; children: heart rate not above 200/min [EU-SmPC].", "Potassium and glucose [UNVERIFIED-KNOWLEDGE]."],
  local: notBT("IV salbutamol or aminophylline are alternatives [UNVERIFIED-KNOWLEDGE]."),
  calc: [
    { drug: "reproterol", indication_id: "adult", label: "Status asthmaticus — 0.09 mg slow IV bolus, repeat after ≥ 10–15 min (adult)", route: "IV", population: ADULT,
      basis: "fixed", dose: { value: 90, unit: "mcg", per: "dose" }, interval_h: 0.25, caps: { max_single: 90, max_daily: 2160, unit: "mcg" }, weight_basis: "NEP",
      formulations: [{ form: "injection", strength: 90, unit: "mcg/mL" }], rounding: "Whole ampoule (1 mL)", flags: ["Then infusion 18–90 mcg/h", "Monitor heart rate"], sources: ["EU-SmPC"] },
    { drug: "reproterol", indication_id: "child", label: "Child ≥ 3 months — 1.2 mcg/kg slow IV bolus (diluted to 6 mcg/mL)", route: "IV", population: pop(3, 216, null, null),
      basis: "mg_per_kg", dose: { value: 1.2, unit: "mcg", per: "kg" }, interval_h: 0.25, caps: { max_single: 90, unit: "mcg" }, weight_basis: "actual",
      formulations: [{ form: "injection", strength: 6, unit: "mcg/mL" }], rounding: "0.1 mL of diluted solution", flags: ["Heart rate not above 200/min", "Then infusion per label"], sources: ["EU-SmPC"] }
  ],
  sources: [EU("Bronchospasmin 0,09 mg/1 ml Injektionslösung (Germany) — Fachinformation, translated from German", "https://fachinfo.de/pdf/005642", "Dec 2022 (" + FI + ")"), NEML_SRC],
  dose: { tagline: "IV beta-2 agonist for status asthmaticus — adult 0.09 mg slow bolus then 18–90 mcg/h; child 1.2 mcg/kg then weight-based infusion.",
    cautionTitle: "Close monitoring",
    caution: "Bolus injection and infusion in adults and children, and the choice of dose, must be carried out under strict medical supervision using clinical parameters (heart rate, blood pressure and lung function). In children the dose may be increased every 10–30 minutes under constant heart-rate control (not above 200/min) [EU-SmPC, translated].",
    adult: [{ ind: "Severe bronchospasm", text: "0.09 mg slow IV; repeat ≥ 10–15 min; infusion 18–90 mcg/h.", calc: ["adult"] }],
    child: [{ ind: "≥ 3 months", text: "1.2 mcg/kg IV; 1 mcg/kg/min × 10 min → 0.2 (max 2.0) mcg/kg/min.", calc: ["child"] }] }
});

FDB_M("dropropizine", {
  inn: "Dropropizine", atc: "R05DB19", cls: "Peripherally acting cough suppressant",
  linked: ["levodropropizine", "dextromethorphan", "butamirate"],
  forms: ["Syrup 38 mg per 10 mL (Larylin Husten-Stiller Saft) — contains Ponceau 4R; lozenges [EU-SmPC]."],
  moa: "Non-opioid antitussive acting mainly on peripheral cough receptors [UNVERIFIED-KNOWLEDGE].",
  pk: ["Crosses the placenta and enters breast milk in animals [EU-SmPC]."],
  ind: { adult: ["Dry, unproductive irritating or spasmodic cough; irritation of the upper airways [EU-SmPC]."], paed: ["Contraindicated under 12 years [EU-SmPC]."] },
  adult: [["Adults and adolescents", "10 mL (38 mg) up to three times daily; an evening dose is sensible [EU-SmPC]."], ["Maximum", "120 mg (about 30 mL) per day; adolescents not more than 1–2 mg/kg [EU-SmPC]."], ["Elderly", "Dose carefully [EU-SmPC]."], ["Duration", "No data beyond 2 weeks [EU-SmPC]."]],
  paed: { tiers: ["Adolescents ≥ 12 years: 38 mg up to three times daily, ≤ 1–2 mg/kg [EU-SmPC].", "Under 12 years: contraindicated [EU-SmPC]."], transition: "Adult dose from 12 years.", calcNote: "Calculator covers ≥ 12 years." },
  adj: { renal: "Contraindicated in renal impairment [EU-SmPC].", hepatic: "Contraindicated in hepatic impairment [EU-SmPC].", preg: "Contraindicated in pregnancy and breastfeeding [EU-SmPC].", other: "Sedatives may add drowsiness [UNVERIFIED-KNOWLEDGE]." },
  tox: { human: "No overdoses known; up to 600 mg probably tolerated; extreme overdose — tiredness, possibly seizures (from animal data) [EU-SmPC].", animal: LD, manage: "Symptomatic; treat seizures [EU-SmPC]." },
  contra: ["Hypersensitivity to dropropizine or Ponceau 4R; severe heart or circulatory disease; hepatic or renal impairment; children under 12; pregnancy and breastfeeding; asthma or other airway hyperreactivity [EU-SmPC]."],
  ae: { common: ["Tiredness, somnolence (uncommon) [EU-SmPC]."], serious: ["Brief BP fall and palpitations at high doses [EU-SmPC]", "Allergic reactions (rare) [EU-SmPC]"] },
  monitor: ["Stop if cough becomes productive [UNVERIFIED-KNOWLEDGE]."],
  local: notBT("Honey and simple linctus are basic options for dry cough [UNVERIFIED-KNOWLEDGE]."),
  calc: [
    { drug: "dropropizine", indication_id: "adult", label: "Dry cough — 38 mg (10 mL syrup) up to three times daily (≥ 12 y; max 120 mg/day)", route: "PO", population: pop(144, null, null, null),
      basis: "fixed", dose: { value: 38, unit: "mg", per: "dose" }, interval_h: 8, caps: { max_single: 38, max_daily: 120, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "syrup", strength: 3.8, unit: "mg/mL" }], rounding: "1 mL", renal_note: "Contraindicated in renal or hepatic impairment.", flags: ["Adolescents ≤ 1–2 mg/kg", "Max 2 weeks"], sources: ["EU-SmPC"] }
  ],
  sources: [EU("Larylin Husten-Stiller Saft (Germany) — Fachinformation, translated from German", "https://fachinfo.de/pdf/013341", "May 2024 (" + FI + ")"), NEML_SRC],
  dose: { tagline: "Non-opioid cough suppressant for dry cough — 38 mg syrup up to three times daily, from 12 years.",
    cautionTitle: "Who must not take it",
    caution: "Must not be used in patients with severe heart and circulatory problems, impaired liver or kidney function, children under 12 years, in pregnancy and breastfeeding, or in asthma or other airway diseases with marked airway hypersensitivity. The maximum daily dose of 120 mg dropropizine must not be exceeded [EU-SmPC, translated].",
    adult: [{ ind: "Dry cough", text: "38 mg (10 mL) up to TDS; max 120 mg/day.", calc: ["adult"] }],
    child: [{ ind: "≥ 12 years", text: "As adults, ≤ 1–2 mg/kg; contraindicated under 12.", calc: ["adult"] }] }
});

FDB_M("tramazoline", {
  inn: "Tramazoline (hydrochloride)", atc: "R01AA09", cls: "Imidazoline nasal decongestant",
  linked: ["xylometazoline", "oxymetazoline"],
  forms: ["Nasal spray 1 mg/mL; 90 micrograms per spray (Rhinospray bei Schnupfen) [EU-SmPC]."],
  moa: "Alpha-sympathomimetic vasoconstrictor of nasal mucosa [UNVERIFIED-KNOWLEDGE].",
  pk: ["Some systemic absorption, especially in children [UNVERIFIED-KNOWLEDGE]."],
  ind: { adult: ["Nasal congestion in colds, vasomotor and allergic rhinitis; to help sinus and Eustachian-tube drainage with rhinitis [EU-SmPC]."], paed: ["Children over 6 years [EU-SmPC]."] },
  adult: [["Usual (adults and children > 6 y)", "1 spray in each nostril up to three times daily [EU-SmPC]."], ["Duration", "Short-term only, 5–7 days; pause several days before re-use [EU-SmPC]."]],
  paed: { tiers: ["Over 6 years: as adults, after doctor's risk–benefit assessment [EU-SmPC].", "Under 6 years: contraindicated [EU-SmPC]."], transition: "Adult dose from 6 years.", calcNote: "Topical — no calculator." },
  adj: { preg: "No human data; avoid in the first trimester; later only after risk–benefit and not above recommended dose [EU-SmPC].", other: "MAO inhibitors and tricyclics may raise BP [UNVERIFIED-KNOWLEDGE]." },
  tox: { human: "Hypertension and tachycardia; in children may be followed by hypotension, shock, reflex bradycardia and hypothermia; alternating CNS stimulation and depression [EU-SmPC].", animal: LD, manage: "Supportive; monitor especially in children [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Hypersensitivity; angle-closure glaucoma; after transnasal intracranial surgery; rhinitis sicca; children under 6 years [EU-SmPC]."],
  ae: { common: ["Nasal burning or dryness, sneezing [UNVERIFIED-KNOWLEDGE]."], serious: ["Rebound congestion and rhinitis medicamentosa with prolonged use [UNVERIFIED-KNOWLEDGE]", "Restlessness, hallucinations, insomnia (rare or frequency unknown) [EU-SmPC]", "Palpitations, hypertension [UNVERIFIED-KNOWLEDGE]"] },
  monitor: ["Limit to 5–7 days [EU-SmPC]."],
  local: notBT("Saline drops or xylometazoline are alternatives [UNVERIFIED-KNOWLEDGE]."),
  calc: [],
  sources: [EU("Rhinospray bei Schnupfen 1,18 mg/ml Nasenspray (Germany) — Fachinformation, translated from German", "https://fachinfo.de/pdf/001816", "Jul 2022 (" + FI + ")"), NEML_SRC],
  dose: { tagline: "Decongestant nasal spray — 1 spray each nostril up to three times daily for 5–7 days; not under 6 years.",
    cautionTitle: "Short use only",
    caution: "Rhinospray bei Schnupfen should only be used for short-term treatment of acute rhinitis (5–7 days). In all other cases and in children, the doctor should weigh benefit and risk carefully. Re-use only after a break of several days. Must not be used in children under 6 years [EU-SmPC, translated].",
    adult: [{ ind: "Nasal congestion", text: "1 spray each nostril up to TDS; 5–7 days." }],
    child: [{ ind: "> 6 years", text: "As adults; contraindicated under 6." }] }
});

FDB_M("magaldrate", {
  inn: "Magaldrate", atc: "A02AD02", cls: "Aluminium–magnesium antacid",
  linked: ["aluminium-hydroxide", "hydrotalcite"],
  forms: ["Chewable tablets 800 mg (Magaldrat-ratiopharm) — contain sorbitol; oral gel/suspension (Riopan) [EU-SmPC]."],
  moa: "Layered aluminium–magnesium hydroxide sulfate that buffers gastric acid; insoluble above pH 5 [EU-SmPC].",
  pk: ["Small amounts of aluminium and magnesium absorbed; accumulate in renal failure [EU-SmPC]."],
  ind: { adult: ["Heartburn and acid-related stomach complaints; gastric or duodenal ulcer (symptomatic) [EU-SmPC]."], paed: ["Not under 12 years [EU-SmPC]."] },
  adult: [["Adolescents > 12 y and adults", "1–2 tablets several times daily as needed, sucked or well chewed [EU-SmPC]."], ["Maximum", "8 tablets (6400 mg) per day [EU-SmPC]."], ["Duration", "Short-term; investigate if symptoms last > 2 weeks [EU-SmPC]."]],
  paed: { tiers: ["Under 12 years: not to be used [EU-SmPC]."], transition: "Adult dose from 12 years.", calcNote: "Calculator covers ≥ 12 years." },
  adj: { renal: "CrCl < 30, dialysis: not in high doses or long term unless aluminium and magnesium levels are checked [EU-SmPC].", preg: "Insufficient data; aluminium compounds toxic in animal reproduction studies — short-term only [EU-SmPC].", other: "Separate from other drugs (e.g. tetracyclines, quinolones, iron) by 1–2 h [UNVERIFIED-KNOWLEDGE]." },
  tox: { human: "Acute poisoning not known; unlikely [EU-SmPC].", animal: LD, manage: "Supportive [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Hypersensitivity [EU-SmPC]."],
  ae: { common: ["Soft stools (very common) [EU-SmPC]."], serious: ["Aluminium and magnesium accumulation in renal failure or long high-dose use — aluminium deposits in nerve and bone, phosphate depletion, osteomalacia [EU-SmPC]"] },
  monitor: ["Serum aluminium with long-term use; keep below 40 ng/mL [EU-SmPC].", "Caution in dementia, low-phosphate diet, bone disease [EU-SmPC]."],
  local: notBT("Aluminium hydroxide / magnesium trisilicate antacids are the usual alternative [UNVERIFIED-KNOWLEDGE]."),
  calc: [
    { drug: "magaldrate", indication_id: "adult", label: "Heartburn / dyspepsia — 800–1600 mg (1–2 chewable tablets) as needed (≥ 12 y; max 6400 mg/day)", route: "PO", population: pop(144, null, null, null),
      basis: "fixed", dose: { value: 800, unit: "mg", per: "dose" }, interval_h: null, caps: { max_single: 1600, max_daily: 6400, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "chewable tablet", strength: 800, unit: "mg" }], rounding: "Whole tablet", renal_note: "CrCl < 30: avoid high doses or long use without aluminium/magnesium levels.", flags: ["Max 8 tablets/day", "See doctor if > 2 weeks"], sources: ["EU-SmPC"] }
  ],
  sources: [EU("Magaldrat-ratiopharm 800 mg Kautabletten (Germany) — Fachinformation, translated from German", "https://fachinfo.de/pdf/005621", "Sep 2021 (" + FI + ")"), NEML_SRC],
  dose: { tagline: "Antacid for heartburn — 1–2 chewable tablets as needed, at most 8 a day.",
    cautionTitle: "Renal impairment",
    caution: "With long-term use the aluminium blood level should be checked regularly and should not exceed 40 ng/mL. Magaldrate must not be given in high doses or for long periods to patients with impaired renal function (creatinine clearance < 30 mL/min), especially on dialysis, unless aluminium and magnesium levels are monitored regularly [EU-SmPC, translated].",
    adult: [{ ind: "Heartburn", text: "1–2 tabs as needed; max 8/day.", calc: ["adult"] }],
    child: [{ ind: "≥ 12 years", text: "As adults; not under 12.", calc: ["adult"] }] }
});

})();
/* Brands — not yet checked for this batch; left empty */
(function(){ const B = {};
  Object.entries(B).forEach(([id,b]) => { if (window.FDB && window.FDB[id] && !((window.FDB[id].brands||{}).IN||[]).length) window.FDB[id].brands = b; }); })();
