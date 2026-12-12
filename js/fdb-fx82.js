/* Clinical Disease Guide — Drug monograph database, batch FX-82 (12 Dec 2026): piritramide, prothipendyl, pridinol, distigmine, perazine.
   No US or UK labels exist. Sources: German Fachinformation (translated, tag EU-SmPC).
   Research copies in _work/research/intl2/. Same rules as js/fdb-a2.js. Uses FDB_M from js/fdb-a2.js (must load after it). */
(function () { // FX-82 scope
const NEML_SRC = ["BT-NEML", "National Essential Medicines List 2025 — Ministry of Health, Bhutan", ""];
const notBT = (alt) => ({ neml: "Not on the Bhutan NEML 2025 [BT-NEML]." + (alt ? " " + alt : ""), strengths: "Not available through the Bhutan formulary.", stg: "Not in Bhutan STG 2024 [BT-STG]." });
const LD = "Animal LD50: Not established in primary source. [NEP]";
const pop = (a, b, w1, w2) => ({ min_age_months: a, max_age_months: b, min_weight_kg: w1, max_weight_kg: w2 });
const ADULT = pop(216, null, null, null);
const EU = (t, url, rev) => ["EU-SmPC", t + " — " + rev, url];
const FI = "Fachinfo-Service (Germany)";

FDB_M("piritramide", {
  inn: "Piritramide", atc: "N02AC03", cls: "Strong opioid analgesic (parenteral)",
  linked: ["morphine", "pethidine", "naloxone"],
  forms: ["Injection 7.5 mg/mL (Dipidolor, Piritramid-hameln) [EU-SmPC]."],
  moa: "Mu-opioid agonist [UNVERIFIED-KNOWLEDGE].",
  pk: ["Mainly CYP3A4 metabolism — strong inhibitors may raise levels about four-fold [EU-SmPC].", "Prolonged half-life and reduced clearance in neonates [EU-SmPC]."],
  ind: { adult: ["Severe and very severe pain [EU-SmPC]."], paed: ["Children: weight-based; contraindicated in infants [EU-SmPC]."] },
  adult: [["IM or SC", "15 mg single dose; can repeat once within 30 min if needed [EU-SmPC]."], ["IV (when rapid onset needed)", "7.5–22.5 mg by slow injection (10 mg per minute) [EU-SmPC]."], ["Repeat", "Every 6–8 h as effect wears off; titrate carefully to avoid accumulation [EU-SmPC]."], ["Elderly > 65 y, cachectic, hepatic or renal impairment", "Reduce starting dose [EU-SmPC]."]],
  paed: { tiers: ["IM/SC: 0.05–0.2 mg/kg per dose [EU-SmPC].", "IV: 0.05–0.1 mg/kg slowly [EU-SmPC].", "Infants: contraindicated; neonates at risk of respiratory depression [EU-SmPC]."], transition: "Adult dose for adults.", calcNote: "Child calculator uses 0.05 mg/kg IV (lower end)." },
  adj: { renal: "Reduce starting dose [EU-SmPC].", hepatic: "Reduce starting dose [EU-SmPC].", preg: "Only if essential; chronic use can cause neonatal withdrawal [EU-SmPC].", other: "CYP3A4 inhibitors; other CNS depressants — reduce dose; benzodiazepines add respiratory depression [EU-SmPC]." },
  tox: { human: "Respiratory depression from bradypnoea to apnoea [EU-SmPC].", animal: LD, manage: "Opioid antagonist (naloxone) in repeated small doses — its action is shorter than piritramide's; intensive care [EU-SmPC]." },
  contra: ["Hypersensitivity; infants; coma; conditions where respiratory depression must be avoided (severe respiratory disorders); acute hepatic porphyria [EU-SmPC]."],
  ae: { common: ["Nausea, vomiting, sedation, dizziness [UNVERIFIED-KNOWLEDGE]."], serious: ["Respiratory depression and arrest [EU-SmPC]", "Hypotension, bradycardia [EU-SmPC]", "Dependence, tolerance, withdrawal [EU-SmPC]"] },
  monitor: ["Breathing, sedation, BP; keep naloxone and ventilation available at high doses [EU-SmPC].", "Caution: head injury, raised ICP, seizures, hypothyroidism, adrenal insufficiency, biliary or bowel disease, pancreatitis [EU-SmPC]."],
  local: notBT("Morphine injection is the NEML strong opioid [UNVERIFIED-KNOWLEDGE]."),
  calc: [
    { drug: "piritramide", indication_id: "im", label: "Severe pain — 15 mg IM/SC, repeat every 6–8 h (adult)", route: "IM", population: ADULT,
      basis: "fixed", dose: { value: 15, unit: "mg", per: "dose" }, interval_h: 6, caps: { max_single: 15, max_daily: 60, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "injection", strength: 7.5, unit: "mg/mL" }], rounding: "0.5 mL", renal_note: "Reduce starting dose in renal or hepatic impairment.", flags: ["Keep naloxone ready", "Elderly: lower start"], sources: ["EU-SmPC"] },
    { drug: "piritramide", indication_id: "child", label: "Child — 0.05 mg/kg slow IV (label 0.05–0.1 mg/kg; IM/SC 0.05–0.2 mg/kg)", route: "IV", population: pop(12, 216, null, null),
      basis: "mg_per_kg", dose: { value: 0.05, unit: "mg", per: "kg" }, interval_h: 6, caps: { max_single: 7.5, max_daily: 30, unit: "mg" }, weight_basis: "actual",
      formulations: [{ form: "injection", strength: 7.5, unit: "mg/mL" }], rounding: "0.1 mL after dilution", flags: ["Contraindicated in infants", "Monitor breathing"], sources: ["EU-SmPC"] }
  ],
  sources: [EU("Dipidolor 7,5 mg/ml Injektionslösung (Germany) — Fachinformation, translated from German", "https://fachinfo.de/pdf/023458", "Nov 2023 (" + FI + ")"), NEML_SRC],
  dose: { tagline: "Parenteral strong opioid widely used for postoperative pain in Germany — 15 mg IM/SC or 7.5–22.5 mg slow IV.",
    cautionTitle: "Respiratory depression",
    caution: "As with other opioids, CNS depression and/or respiratory depression including respiratory arrest can occur. An opioid antagonist should be available at all times; because of the long duration of action of Dipidolor, repeated antagonist doses may be needed [EU-SmPC, translated].",
    adult: [{ ind: "Severe pain", text: "15 mg IM/SC; IV 7.5–22.5 mg slowly; q6–8h.", calc: ["im"] }],
    child: [{ ind: "Child (not infants)", text: "IM/SC 0.05–0.2 mg/kg; IV 0.05–0.1 mg/kg.", calc: ["child"] }] }
});

FDB_M("prothipendyl", {
  inn: "Prothipendyl (hydrochloride)", atc: "N05AX07", cls: "Azaphenothiazine low-potency antipsychotic",
  linked: ["chlorpromazine", "levomepromazine", "melperone"],
  forms: ["Coated tablets 40 mg; film-coated tablets 80 mg (forte); oral drops (16 drops = 40 mg) (Dominal) [EU-SmPC]."],
  moa: "Low-potency neuroleptic with sedative and hypotensive effects [EU-SmPC].",
  pk: ["Not detailed here [NEP]."],
  ind: { adult: ["Sedation in psychomotor restlessness and agitation in psychiatric illness [EU-SmPC]."], paed: ["Only exceptionally, lower doses [EU-SmPC]."] },
  adult: [["Usual", "80 mg three to four times daily; can reduce to 40 mg four times daily [EU-SmPC]."], ["Principle", "Lowest dose for the shortest time; taper after long use [EU-SmPC]."]],
  paed: { tiers: ["Only exceptionally, lower doses; under 18 only after careful risk–benefit [EU-SmPC]."], transition: "Adults.", calcNote: "Fixed-dose calculator." },
  adj: { preg: "Not in the first trimester; later only if compelling, lowest dose [EU-SmPC].", other: "QT-prolonging and hypokalaemia-causing drugs; CNS depressants and alcohol [EU-SmPC]." },
  tox: { human: "Hypotension to circulatory collapse, sedation [EU-SmPC].", animal: LD, manage: "Supportive [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Hypersensitivity; acute alcohol, hypnotic, analgesic or psychotropic poisoning; coma; drops — peppermint oil or sulfite hypersensitivity; forte — sunset yellow hypersensitivity [EU-SmPC]."],
  ae: { common: ["Orthostatic hypotension, dizziness, palpitations, tachycardia, especially at the start [EU-SmPC].", "Dry mouth, mild weight gain [EU-SmPC]."], serious: ["Circulatory collapse at high doses [EU-SmPC]", "QT prolongation; venous thromboembolism [EU-SmPC]", "Priapism, photosensitivity [EU-SmPC]", "Higher mortality and stroke in elderly people with dementia — not licensed for dementia behaviour [EU-SmPC]"] },
  monitor: ["BP; caution in hypotension, orthostasis, heart failure [EU-SmPC].", "Lung disease (emphysema, cor pulmonale, asthma): oxygen saturation may fall [EU-SmPC].", "ECG and potassium in cardiac disease [EU-SmPC]."],
  local: notBT(),
  calc: [
    { drug: "prothipendyl", indication_id: "adult", label: "Psychiatric agitation — 80 mg three to four times daily (adult; can reduce to 40 mg four times)", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 80, unit: "mg", per: "dose" }, interval_h: 6, caps: { max_single: 80, max_daily: 320, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "tablet", strength: 40, unit: "mg" }, { form: "tablet", strength: 80, unit: "mg" }], rounding: "Whole tablet", flags: ["Orthostatic hypotension at the start", "Not for dementia-related behaviour"], sources: ["EU-SmPC"] }
  ],
  sources: [EU("Dominal 40 mg / forte 80 mg / Tropfen (Germany) — Fachinformation, translated from German", "https://fachinfo.de/pdf/002698", "May 2022 (" + FI + ")"), NEML_SRC],
  dose: { tagline: "Sedating azaphenothiazine for agitation in psychiatric illness — 40–80 mg three to four times daily.",
    cautionTitle: "Hypotension and lung disease",
    caution: "Prothipendyl has a hypotensive effect; especially at the start orthostatic circulatory disturbances can occur, after higher doses up to circulatory collapse. In patients with lung function disorders (emphysema, cor pulmonale, asthma) breathing may worsen with a fall in oxygen saturation [EU-SmPC, translated].",
    adult: [{ ind: "Agitation", text: "80 mg TDS–QDS or 40 mg QDS.", calc: ["adult"] }],
    child: [{ ind: "< 18 y", text: "Only exceptionally." }] }
});

FDB_M("pridinol", {
  inn: "Pridinol (mesilate)", atc: "M03BX03", cls: "Centrally acting anticholinergic muscle relaxant",
  linked: ["tizanidine", "baclofen", "orphenadrine"],
  forms: ["Tablets 3 mg (as 4 mg mesilate; Myopridin, Myditin); injection 1.5 mg [EU-SmPC]."],
  moa: "Anticholinergic muscle relaxant [EU-SmPC].",
  pk: ["Higher, longer levels in elderly and severe renal or hepatic impairment [EU-SmPC]."],
  ind: { adult: ["Central and peripheral muscle spasm, low back pain, torticollis, general muscle pain in adults [EU-SmPC]."], paed: ["No data [EU-SmPC]."] },
  adult: [["Usual", "1.5–3 mg three times daily [EU-SmPC]."], ["Night leg cramps", "3–6 mg at bedtime [EU-SmPC]."], ["How", "Before meals for faster effect; after meals if circulation is labile; care on the first day [EU-SmPC]."]],
  paed: { tiers: ["No data [EU-SmPC]."], transition: "Adults.", calcNote: "Fixed-dose calculator." },
  adj: { renal: "Severe impairment: caution [EU-SmPC].", hepatic: "Severe impairment: caution [EU-SmPC].", preg: "Contraindicated in the first trimester; later only if essential; avoid in breast-feeding [EU-SmPC].", other: "Potentiates other anticholinergics (e.g. atropine) [EU-SmPC]." },
  tox: { human: "Anticholinergic syndrome [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "Supportive [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Hypersensitivity; glaucoma; prostatic hypertrophy; urinary retention; GI obstruction; cardiac arrhythmias; first trimester [EU-SmPC]."],
  ae: { common: ["Uncommon: restlessness, dizziness, headache, speech disturbance, tachycardia [EU-SmPC]."], serious: ["Hypotensive reaction in circulatory lability [EU-SmPC]", "With other anticholinergics: dry mouth, visual disturbance, raised eye pressure, urinary problems [EU-SmPC]"] },
  monitor: ["Care when driving (visual effects) [EU-SmPC]."],
  local: notBT(),
  calc: [
    { drug: "pridinol", indication_id: "adult", label: "Muscle spasm / back pain — 3 mg three times daily (adult; 1.5–3 mg)", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 3, unit: "mg", per: "dose" }, interval_h: 8, caps: { max_single: 6, max_daily: 9, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "tablet", strength: 3, unit: "mg" }], rounding: "Half or whole tablet", flags: ["Not in glaucoma, prostatic hypertrophy or arrhythmia", "Night cramps: 3–6 mg at bedtime"], sources: ["EU-SmPC"] }
  ],
  sources: [EU("Myopridin 3 mg Tabletten (Germany) — Fachinformation, translated from German", "https://fachinfo.de/fi/pdf/021917/myopridin-r-3-mg-tabletten", "Sep 2021 (" + FI + ")"), NEML_SRC],
  dose: { tagline: "Anticholinergic muscle relaxant for back pain, torticollis and night cramps — 1.5–3 mg three times daily.",
    cautionTitle: "Anticholinergic contraindications",
    caution: "Do not use in glaucoma, prostatic hypertrophy, syndromes with urinary retention, obstruction of the gastrointestinal tract, cardiac arrhythmias or the first trimester of pregnancy [EU-SmPC, translated].",
    adult: [{ ind: "Muscle spasm", text: "1.5–3 mg TDS; cramps 3–6 mg nocte.", calc: ["adult"] }],
    child: [{ ind: "—", text: "No data." }] }
});

FDB_M("distigmine", {
  inn: "Distigmine bromide", atc: "N07AA03", cls: "Long-acting cholinesterase inhibitor",
  linked: ["pyridostigmine", "neostigmine", "bethanechol"],
  forms: ["Tablets 5 mg; injection 0.5 mg (Ubretid) [EU-SmPC]."],
  moa: "Reversible acetylcholinesterase inhibitor with slow onset and long action [EU-SmPC].",
  pk: ["Low oral bioavailability, long duration; take fasting [EU-SmPC]."],
  ind: { adult: ["Neurogenic bladder emptying disorder with hypotonic detrusor (within an overall plan); myasthenia gravis [EU-SmPC]."], paed: ["Not to be used in children and adolescents [EU-SmPC]."] },
  adult: [["General", "Start 5 mg a day; adjust to 10 mg a day or 5 mg every 2nd–3rd day; max 10 mg a day [EU-SmPC]."], ["Hypotonic bladder", "5 mg daily until improvement, then 5–10 mg every 2nd or 3rd day; can start with 0.5 mg IM (up to 0.01 mg/kg) every 3–4 days [EU-SmPC]."], ["Myasthenia gravis", "5 mg daily week 1; 7.5 mg daily week 2; 10 mg daily from week 3 [EU-SmPC]."], ["How", "Morning, fasting, 30 min before breakfast; elderly > 65 y — lower dose [EU-SmPC]."]],
  paed: { tiers: ["Not to be used [EU-SmPC]."], transition: "Adults.", calcNote: "Fixed-dose calculator." },
  adj: { renal: "No data for a dose recommendation [EU-SmPC].", hepatic: "No adjustment [EU-SmPC].", other: "Anticholinergics (atropine, tricyclics, neuroleptics, antihistamines) reduce muscarinic effects; other cholinergics add; depolarising relaxants (suxamethonium) prolonged [EU-SmPC; suxamethonium UNVERIFIED-KNOWLEDGE]." },
  tox: { human: "Cholinergic crisis — sweating, salivation, bradycardia, cramps, weakness [EU-SmPC].", animal: LD, manage: "Atropine; supportive [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Hypersensitivity to bromide or distigmine; mechanical obstruction or spasm of gut, biliary or urinary tract; bronchial asthma; iritis; myotonia; parkinsonism; thyrotoxicosis; postoperative shock; circulatory crises; recent MI [EU-SmPC]."],
  ae: { common: ["Excess cholinergic effects: sweating, salivation, muscle cramps, bradycardia, diarrhoea [EU-SmPC]."], serious: ["Cholinergic crisis [EU-SmPC]"] },
  monitor: ["Caution: arrhythmia, bradycardia, ischaemia, hypotension, peptic ulcer, epilepsy, recent bowel or bladder surgery [EU-SmPC]."],
  local: notBT("Pyridostigmine is the NEML alternative for myasthenia [UNVERIFIED-KNOWLEDGE]."),
  calc: [
    { drug: "distigmine", indication_id: "adult", label: "Hypotonic bladder / myasthenia — 5 mg once daily, fasting (max 10 mg/day)", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 5, unit: "mg", per: "dose" }, interval_h: 24, caps: { max_single: 10, max_daily: 10, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "tablet", strength: 5, unit: "mg" }], rounding: "Whole tablet", flags: ["Long-acting — often every 2nd–3rd day for bladder", "Not in asthma or bowel/urinary obstruction"], sources: ["EU-SmPC"] }
  ],
  sources: [EU("Ubretid Tabletten 5,0 mg (Germany) — Fachinformation, translated from German", "https://www.fachinfo.de/fi/pdf/021029", "Jul 2021 (" + FI + ")"), NEML_SRC],
  dose: { tagline: "Very long-acting cholinesterase inhibitor for atonic bladder and myasthenia — 5 mg daily or every 2nd–3rd day.",
    cautionTitle: "Slow onset, long action",
    caution: "Take into account the slow onset and long duration of action and the patient's individual response; dose individually considering body weight, clinical status and response. The dose must not exceed 10 mg (2 tablets) daily [EU-SmPC, translated].",
    adult: [{ ind: "Bladder / myasthenia", text: "5 mg OD fasting → up to 10 mg/day.", calc: ["adult"] }],
    child: [{ ind: "—", text: "Not to be used." }] }
});

FDB_M("perazine", {
  inn: "Perazine", atc: "N05AB10", cls: "Phenothiazine antipsychotic (piperazine type, medium potency)",
  linked: ["chlorpromazine", "haloperidol"],
  forms: ["Film-coated tablets 25, 100, 200 mg (Perazin-neuraxpharm) [EU-SmPC]."],
  moa: "Phenothiazine dopamine antagonist; sedation immediate, full antipsychotic effect after 1–3 weeks [EU-SmPC].",
  pk: ["Crosses the placenta [EU-SmPC]."],
  ind: { adult: ["Acute psychoses with delusions, hallucinations, thought disorder; catatonia; chronic psychoses (symptom suppression, relapse prevention); manic syndromes; psychomotor agitation [EU-SmPC]."], paed: ["Excluded under 16 years [EU-SmPC]."] },
  adult: [["Acute psychosis / agitation / mania", "Start 50–150 mg per dose; up to 500 mg in the first 24 h [EU-SmPC]."], ["Maintenance (inpatient)", "200–600 mg a day; up to 1000 mg in resistant cases [EU-SmPC]."], ["Maintenance (outpatient)", "Usually up to 300 mg a day [EU-SmPC]."], ["Chronic psychoses", "75–600 mg a day [EU-SmPC]."], ["Elderly", "Usually half these doses [EU-SmPC]."], ["Hepatic impairment", "Reduce dose; no renal adjustment [EU-SmPC]."]],
  paed: { tiers: ["Under 16: excluded [EU-SmPC]."], transition: "Adult dosing from 16.", calcNote: "Fixed-dose calculator." },
  adj: { renal: "No adjustment [EU-SmPC].", hepatic: "Reduce dose; severe liver disease — special caution [EU-SmPC].", preg: "Not in first trimester; later only if compelling at lowest dose; stop in the last 10 days before birth (neonatal EPS/withdrawal) [EU-SmPC].", other: "Alcohol and CNS depressants; QT-prolonging and hypokalaemia drugs; raises clozapine levels [EU-SmPC]." },
  tox: { human: "Sedation, hypotension, EPS, arrhythmia [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "Supportive; noradrenaline-type vasopressor for hypotension (not adrenaline) [EU-SmPC wording partial; UNVERIFIED-KNOWLEDGE]." },
  contra: ["Hypersensitivity to perazine or other (phenothiazine) neuroleptics; severe blood-cell or bone-marrow damage [EU-SmPC, partly reconstructed from two-column text]."],
  ae: { common: ["Sedation, orthostatic hypotension, EPS, anticholinergic effects [UNVERIFIED-KNOWLEDGE]."], serious: ["Leukopenia, agranulocytosis [EU-SmPC]", "Neuroleptic malignant syndrome [EU-SmPC]", "Seizures; QT prolongation [EU-SmPC]", "Photosensitivity [EU-SmPC]", "Higher mortality and stroke in elderly with dementia [EU-SmPC]"] },
  monitor: ["Full blood count before; weekly for the first 4 months, then monthly; stop if leucocytes fall fast or < 3000/mm³ [EU-SmPC].", "Seek help for fever, sore throat or mouth inflammation in the first 3 months [EU-SmPC].", "ECG and potassium; avoid strong sun [EU-SmPC]."],
  local: notBT("Chlorpromazine or haloperidol are NEML antipsychotics [UNVERIFIED-KNOWLEDGE]."),
  calc: [
    { drug: "perazine", indication_id: "acute", label: "Acute psychosis / agitation — 50–150 mg per dose (shown 100 mg; max 500 mg in first 24 h)", route: "PO", population: pop(192, null, null, null),
      basis: "fixed", dose: { value: 100, unit: "mg", per: "dose" }, interval_h: 8, caps: { max_single: 150, max_daily: 500, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "tablet", strength: 25, unit: "mg" }, { form: "tablet", strength: 100, unit: "mg" }, { form: "tablet", strength: 200, unit: "mg" }], rounding: "Whole or half tablet", flags: ["Blood count weekly for 4 months", "Elderly: half dose"], sources: ["EU-SmPC"] }
  ],
  sources: [EU("Perazin-neuraxpharm 25/100/200 mg Filmtabletten (Germany) — Fachinformation, translated from German", "https://www.fachinfo.de/fi/pdf/021393", "Jul 2022 (" + FI + ")"), NEML_SRC],
  dose: { tagline: "Medium-potency phenothiazine still common in German psychiatry — 75–600 mg a day; blood counts are mandatory.",
    cautionTitle: "Blood count monitoring",
    caution: "Before treatment with perazine the blood count (including differential and platelets) must be checked; with abnormal values perazine must not be given. During treatment regular blood counts are required — weekly if possible in the first four months, then monthly. With a rapid fall in leucocytes, especially below 3000/mm³, treatment must be stopped at once [EU-SmPC, translated].",
    adult: [{ ind: "Acute psychosis", text: "50–150 mg doses, ≤ 500 mg first 24 h; maintenance 200–600 mg/day.", calc: ["acute"] }],
    child: [{ ind: "< 16 y", text: "Excluded." }] }
});

})();
/* Brands — not yet checked for this batch; left empty */
(function(){ const B = {};
  Object.entries(B).forEach(([id,b]) => { if (window.FDB && window.FDB[id] && !((window.FDB[id].brands||{}).IN||[]).length) window.FDB[id].brands = b; }); })();
