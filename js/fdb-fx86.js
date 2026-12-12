/* Clinical Disease Guide — Drug monograph database, batch FX-86 (12 Dec 2026): fluindione, cibenzoline, hydroquinidine, heptaminol, benzylthiouracil.
   No US or UK labels exist. Sources: German Fachinformation (translated, tag EU-SmPC).
   Research copies in _work/research/intl2/. Same rules as js/fdb-a2.js. Uses FDB_M from js/fdb-a2.js (must load after it). */
(function () { // FX-86 scope
const NEML_SRC = ["BT-NEML", "National Essential Medicines List 2025 — Ministry of Health, Bhutan", ""];
const notBT = (alt) => ({ neml: "Not on the Bhutan NEML 2025 [BT-NEML]." + (alt ? " " + alt : ""), strengths: "Not available through the Bhutan formulary.", stg: "Not in Bhutan STG 2024 [BT-STG]." });
const LD = "Animal LD50: Not established in primary source. [NEP]";
const pop = (a, b, w1, w2) => ({ min_age_months: a, max_age_months: b, min_weight_kg: w1, max_weight_kg: w2 });
const ADULT = pop(216, null, null, null);
const EU = (t, url, rev) => ["EU-SmPC", t + " — " + rev, url];
const FI = "Fachinfo-Service (Germany)";
const BD = "BDPM (France), RCP updated 30/11/2026", BU = id => "https://base-donnees-publique.medicaments.gouv.fr/medicament/" + id + "/extrait";

FDB_M("fluindione", {
  inn: "Fluindione", atc: "B01AA12", cls: "Indanedione vitamin K antagonist (oral anticoagulant)",
  linked: ["warfarin", "acenocoumarol", "phytomenadione", "heparin"],
  forms: ["Quarter-scored tablets 20 mg (Previscan) [EU-SmPC]."],
  moa: "Vitamin K antagonist [EU-SmPC].",
  pk: ["Crosses the placenta; fetal levels close to maternal [EU-SmPC]."],
  ind: { adult: ["RENEWAL ONLY of an already-stable fluindione treatment: AF/flutter/atrial tachycardia, some mitral valve disease, prosthetic valves; complicated MI; treatment and prevention of DVT/PE [EU-SmPC]."], paed: ["Specialist-supervised; avoid under 1 month [EU-SmPC]."] },
  adult: [["Dose", "Strictly individual; usual maintenance 20 mg once daily, preferably in the evening, adjusted to INR [EU-SmPC]."], ["Elderly", "Usually ½–¾ of the adult dose [EU-SmPC]."], ["Initiation", "Must NOT be used to start anticoagulation [EU-SmPC]."]],
  paed: { tiers: ["Initial mg/kg/day for INR 2–3: < 12 months 1.4; 12 months–3 years 0.65–0.70; > 3–18 years 0.37 [EU-SmPC].", "Once INR target reached, INR at least every 15 days [EU-SmPC]."], transition: "Adult INR-guided dosing.", calcNote: "INR-guided — no calculator block." },
  adj: { hepatic: "Severe impairment contraindicated [EU-SmPC].", preg: "Contraindicated (except mechanical valve with high thrombotic risk); contraception until 7 days after stopping; contraindicated in breast-feeding [EU-SmPC].", other: "Contraindicated with aspirin at anti-inflammatory doses (or analgesic doses with ulcer history), systemic/oral-gel miconazole, phenylbutazone, St John's wort; many other interactions — check INR [EU-SmPC]." },
  tox: { human: "Bleeding [EU-SmPC].", animal: LD, manage: "Graded correction by INR and bleeding risk (vitamin K; PCC if severe) — avoid over-rapid reversal with mechanical valves [EU-SmPC; PCC UNVERIFIED-KNOWLEDGE]." },
  contra: ["Hypersensitivity to fluindione or indanediones; severe hepatic failure; listed interactions; pregnancy (with the valve exception); breast-feeding; wheat allergy (not coeliac) [EU-SmPC]."],
  ae: { common: ["Minor bleeding (bruising, epistaxis, gum bleeding) [EU-SmPC]."], serious: ["Major and fatal bleeding [EU-SmPC]", "Immuno-allergic reactions, mainly in the first 6 months [EU-SmPC]"] },
  monitor: ["INR (target usually 2–3; higher for some valves) [EU-SmPC; targets UNVERIFIED-KNOWLEDGE].", "Cognition and social context [EU-SmPC]."],
  local: notBT("Warfarin is the NEML vitamin K antagonist [UNVERIFIED-KNOWLEDGE]."),
  calc: [],
  sources: [EU("Previscan 20 mg, comprimé quadrisécable (France) — RCP, translated from French", BU("68133651"), BD), NEML_SRC],
  dose: { tagline: "French indanedione anticoagulant — now only for renewing an already-stable patient; INR-guided, usually 20 mg each evening.",
    cautionTitle: "Not for new patients",
    caution: "Because of the risk of immuno-allergic reactions, occurring mainly in the first 6 months of treatment, Previscan must not be prescribed to initiate anticoagulant treatment [EU-SmPC, translated].",
    adult: [{ ind: "Renewal", text: "Usually 20 mg OD in the evening; INR-guided." }],
    child: [{ ind: "Specialist", text: "0.37–1.4 mg/kg/day start by age." }] }
});

FDB_M("cibenzoline", {
  inn: "Cibenzoline (succinate)", atc: "C01BG07", cls: "Class I antiarrhythmic",
  linked: ["flecainide", "propafenone", "disopyramide", "amiodarone"],
  forms: ["Scored film-coated tablets 130 mg; 65 mg (Exacor) [EU-SmPC]."],
  moa: "Class I sodium-channel blocker [EU-SmPC].",
  pk: ["Renally adjusted dosing [EU-SmPC]."],
  ind: { adult: ["Prevention of recurrent life-threatening VT (start in hospital with monitoring); symptomatic VT or documented SVT without LV dysfunction [EU-SmPC]."], paed: ["Not established [NEP]."] },
  adult: [["Usual", "260 mg a day (130 mg twice daily) [EU-SmPC]."], ["Max", "390 mg a day [EU-SmPC]."], ["Elderly or heart-failure risk", "130 mg a day (65 mg twice daily) [EU-SmPC]."], ["Renal (CrCl 20–40)", "3 mg/kg/day; CrCl 10–20: 2.5 mg/kg/day, in 2 doses [EU-SmPC]."]],
  paed: { tiers: ["Not established [NEP]."], transition: "Adults.", calcNote: "Fixed-dose calculator." },
  adj: { renal: "CrCl 20–40: 3 mg/kg/day; 10–20: 2.5 mg/kg/day [EU-SmPC].", preg: "Not advised [EU-SmPC].", other: "Contraindicated with beta-blockers used for heart failure (carvedilol, bisoprolol, metoprolol); avoid other class I drugs and torsadogenic drugs [EU-SmPC]." },
  tox: { human: "Marked QRS widening, cardiogenic shock; neurosensory symptoms; rarely hypoglycaemia [EU-SmPC].", animal: LD, manage: "Specialist hospital monitoring; symptomatic [EU-SmPC]." },
  contra: ["MI (acute or old) except life-threatening VT; heart failure; complete LBBB, bifascicular block, 2nd/3rd-degree AV block, sinus node disease without pacemaker; with heart-failure beta-blockers [EU-SmPC]."],
  ae: { common: ["Visual disturbance, dizziness, tremor [UNVERIFIED-KNOWLEDGE]."], serious: ["Severe heart failure, cardiogenic shock with LV dysfunction [EU-SmPC]", "AV or bundle-branch block — stop [EU-SmPC]", "Proarrhythmia [EU-SmPC]", "Hypoglycaemia [EU-SmPC]"] },
  monitor: ["ECG at start and dose changes (QRS, PR) [EU-SmPC].", "No survival benefit shown; CAST-class caution after MI [EU-SmPC]."],
  local: notBT("Amiodarone is the NEML antiarrhythmic [UNVERIFIED-KNOWLEDGE]."),
  calc: [
    { drug: "cibenzoline", indication_id: "adult", label: "Arrhythmia prevention — 130 mg twice daily (adult; max 390 mg/day)", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 130, unit: "mg", per: "dose" }, interval_h: 12, caps: { max_single: 195, max_daily: 390, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "tablet", strength: 130, unit: "mg" }, { form: "tablet", strength: 65, unit: "mg" }], rounding: "Half or whole tablet", renal_note: "CrCl 20–40: 3 mg/kg/day; 10–20: 2.5 mg/kg/day.", flags: ["Elderly: 65 mg twice daily", "ECG monitoring"], sources: ["EU-SmPC"] }
  ],
  sources: [EU("Exacor 130 mg, comprimé pelliculé sécable (France) — RCP, translated from French", BU("66576865"), BD), NEML_SRC],
  dose: { tagline: "Class I antiarrhythmic for VT/SVT without LV dysfunction — 130 mg twice daily.",
    cautionTitle: "No survival benefit; proarrhythmia",
    caution: "As with other class I antiarrhythmics, no controlled trial shows benefit on survival or sudden death; in the CAST trial other class I drugs increased mortality after myocardial infarction. Never use in heart failure or with heart-failure beta-blockers [EU-SmPC, translated].",
    adult: [{ ind: "VT / SVT", text: "130 mg BD (max 390 mg/day).", calc: ["adult"] }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("hydroquinidine", {
  inn: "Hydroquinidine (hydrochloride)", atc: "C01BA13", cls: "Class Ia antiarrhythmic",
  linked: ["quinidine", "disopyramide", "amiodarone"],
  forms: ["Prolonged-release capsules 300 mg (Serecor) [EU-SmPC]."],
  moa: "Class Ia sodium-channel blocker [UNVERIFIED-KNOWLEDGE].",
  pk: ["CYP3A4 — plasma monitoring with inhibitors/inducers; target 3–6 µmol/L by HPLC [EU-SmPC]."],
  ind: { adult: ["Symptomatic ventricular arrhythmia without LV dysfunction or coronary disease; recurrent SVT prevention; prevention of ICD shocks in some patients [EU-SmPC]."], paed: ["No data [EU-SmPC]."] },
  adult: [["Usual", "300 mg morning and evening (12 h apart) [EU-SmPC]."], ["Incomplete control", "600 mg morning and evening [EU-SmPC]."], ["How", "Swallow whole [EU-SmPC]."]],
  paed: { tiers: ["No data [EU-SmPC]."], transition: "Adults.", calcNote: "Fixed-dose calculator." },
  adj: { renal: "Intensify electrolytes; adjust by plasma levels in moderate–severe impairment [EU-SmPC].", preg: "Not advised; avoid breast-feeding [EU-SmPC].", other: "Contraindicated with torsadogenic drugs incl. other class Ia/III antiarrhythmics; CYP3A4 inhibitors raise levels [EU-SmPC]." },
  tox: { human: "≥ 4 g: GI, visual and auditory disturbance, apnoea, hypotension, wide QRS, VT, torsades [EU-SmPC].", animal: LD, manage: "Hospital monitoring; symptomatic [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Hypersensitivity to hydroquinidine or quinidine; unpaced AV block; complete bundle-branch block; unpaced sinus node disease; digitalis-toxic arrhythmias; torsades; long QT; heart failure; listed torsadogenic combinations [EU-SmPC]."],
  ae: { common: ["Diarrhoea, nausea [UNVERIFIED-KNOWLEDGE].", "Dizziness, diplopia, photophobia, tinnitus, hearing loss (cinchonism) [EU-SmPC]."], serious: ["Thrombocytopenic purpura, haemolytic anaemia [EU-SmPC]", "Proarrhythmia, torsades [EU-SmPC]"] },
  monitor: ["ECG (QT, QRS); potassium [EU-SmPC].", "Plasma level when renal impairment or interacting drugs [EU-SmPC]."],
  local: notBT("Amiodarone is the NEML option [UNVERIFIED-KNOWLEDGE]."),
  calc: [
    { drug: "hydroquinidine", indication_id: "adult", label: "Arrhythmia — 300 mg PR twice daily (adult; up to 600 mg twice daily)", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 300, unit: "mg", per: "dose" }, interval_h: 12, caps: { max_single: 600, max_daily: 1200, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "PR capsule", strength: 300, unit: "mg" }], rounding: "Whole capsule", flags: ["ECG and potassium", "Contraindicated in long QT"], sources: ["EU-SmPC"] }
  ],
  sources: [EU("Serecor 300 mg, gélule LP (France) — RCP, translated from French", BU("60518136"), BD), NEML_SRC],
  dose: { tagline: "Class Ia antiarrhythmic (used notably in Brugada and short-QT) — 300 mg PR twice daily.",
    cautionTitle: "Torsades and conduction",
    caution: "Never use in long QT, torsades de pointes, heart failure, unpaced AV block or complete bundle-branch block, or with torsadogenic drugs including other class Ia and III antiarrhythmics [EU-SmPC, translated].",
    adult: [{ ind: "Arrhythmia", text: "300 mg BD → 600 mg BD.", calc: ["adult"] }],
    child: [{ ind: "—", text: "No data." }] }
});

FDB_M("heptaminol", {
  inn: "Heptaminol (hydrochloride)", atc: "C01DX08", cls: "Cardiovascular analeptic",
  linked: ["midodrine", "etilefrine", "fludrocortisone"],
  forms: ["Tablets 187.8 mg heptaminol hydrochloride (= 150 mg heptaminol); oral drops 30.5% [EU-SmPC]."],
  moa: "Sympathomimetic-like analeptic [UNVERIFIED-KNOWLEDGE].",
  pk: ["Not stated in the RCP [EU-SmPC]."],
  ind: { adult: ["Proposed for symptomatic orthostatic hypotension, especially with psychotropic treatment [EU-SmPC]."], paed: ["Not applicable [EU-SmPC]."] },
  adult: [["Usual", "1–2 tablets three times daily [EU-SmPC]."]],
  paed: { tiers: ["Not applicable [EU-SmPC]."], transition: "Adults.", calcNote: "Dose shown as heptaminol hydrochloride (187.8 mg per tablet)." },
  adj: { preg: "Not stated in the RCP [NEP]." },
  tox: { human: "Not stated [NEP].", animal: LD, manage: "Supportive [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Hypersensitivity; severe hypertension; hyperthyroidism [EU-SmPC]."],
  ae: { common: ["None listed in the RCP [EU-SmPC]."], serious: ["None listed [EU-SmPC]"] },
  monitor: ["Positive doping test possible [EU-SmPC]."],
  local: notBT(),
  calc: [
    { drug: "heptaminol", indication_id: "adult", label: "Orthostatic hypotension — 1–2 tablets (187.8 mg HCl each) three times daily (adult)", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 187.8, unit: "mg", per: "dose" }, interval_h: 8, caps: { max_single: 375.6, max_daily: 1126.8, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "tablet", strength: 187.8, unit: "mg" }], rounding: "Whole tablet", flags: ["Not in severe hypertension or hyperthyroidism"], sources: ["EU-SmPC"] }
  ],
  sources: [EU("Chlorhydrate d'heptaminol H2 Pharma 187,8 mg, comprimé (France) — RCP, translated from French", BU("69233747"), BD), NEML_SRC],
  dose: { tagline: "Old French analeptic for orthostatic hypotension from psychotropics — 1–2 tablets three times daily.",
    cautionTitle: "Contraindications",
    caution: "Contraindicated in severe arterial hypertension and hyperthyroidism. Athletes should know it can cause a positive anti-doping test [EU-SmPC, translated].",
    adult: [{ ind: "Orthostatic hypotension", text: "1–2 tablets TDS.", calc: ["adult"] }],
    child: [{ ind: "—", text: "Not applicable." }] }
});

FDB_M("benzylthiouracil", {
  inn: "Benzylthiouracil", atc: "H03BA03", cls: "Thiouracil antithyroid drug",
  linked: ["propylthiouracil", "carbimazole", "methimazole", "levothyroxine"],
  forms: ["Tablets 25 mg (Basdene) [EU-SmPC]."],
  moa: "Blocks thyroid hormone synthesis by inhibiting iodine organification [EU-SmPC].",
  pk: ["Crosses the placenta [EU-SmPC]."],
  ind: { adult: ["Hyperthyroidism [EU-SmPC]."], paed: ["Not stated [NEP]."] },
  adult: [["Loading", "150–200 mg (6–8 tablets) a day in 3 doses with meals for a few weeks (about 1–2 months) [EU-SmPC]."], ["Maintenance", "Once euthyroid: 100 mg (4 tablets) a day for several months; usually ~18 months total [EU-SmPC]."], ["Block-replace", "Keep loading dose until biochemical hypothyroidism (~6 weeks), add levothyroxine, then taper the antithyroid drug [EU-SmPC]."]],
  paed: { tiers: ["Not stated [NEP]."], transition: "Adults.", calcNote: "Fixed-dose calculator." },
  adj: { preg: "Can be continued if needed at the lowest dose keeping mother euthyroid, to avoid fetal hypothyroidism [EU-SmPC]." },
  tox: { human: "Hypothyroidism with raised TSH and goitre [EU-SmPC].", animal: LD, manage: "Reduce or stop [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Hypersensitivity; TSH-dependent thyroid cancer; pre-existing severe blood disorders [EU-SmPC]."],
  ae: { common: ["Rash, pruritus, urticaria [EU-SmPC]."], serious: ["Agranulocytosis, aplastic anaemia, leucopenia [EU-SmPC]", "Hepatitis, jaundice [EU-SmPC]", "Vasculitis incl. pulmonary haemorrhage [EU-SmPC]"] },
  monitor: ["Fever or sore throat → immediate blood count [EU-SmPC].", "LFTs if symptoms — stop if enzymes markedly abnormal [EU-SmPC].", "Thyroid function to adjust dose [EU-SmPC]."],
  local: notBT("Carbimazole or propylthiouracil are the usual alternatives [UNVERIFIED-KNOWLEDGE]."),
  calc: [
    { drug: "benzylthiouracil", indication_id: "adult", label: "Hyperthyroidism (loading) — 50 mg three times daily (adult; 150–200 mg/day)", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 50, unit: "mg", per: "dose" }, interval_h: 8, caps: { max_single: 75, max_daily: 200, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "tablet", strength: 25, unit: "mg" }], rounding: "Whole tablet", flags: ["Maintenance 100 mg/day", "Fever/sore throat → FBC"], sources: ["EU-SmPC"] }
  ],
  sources: [EU("Basdene 25 mg, comprimé (France) — RCP, translated from French", BU("67025142"), BD), NEML_SRC],
  dose: { tagline: "French thiouracil antithyroid — 150–200 mg/day loading, then 100 mg/day.",
    cautionTitle: "Agranulocytosis and liver injury",
    caution: "Every patient must know that fever, sore throat or another infection requires an immediate blood count. Liver injury has been reported; if liver enzymes become markedly abnormal, stop treatment immediately [EU-SmPC, translated].",
    adult: [{ ind: "Hyperthyroidism", text: "150–200 mg/day in 3 doses → 100 mg/day.", calc: ["adult"] }],
    child: [{ ind: "—", text: "Not stated." }] }
});

})();
(function(){ const B = {};
  Object.entries(B).forEach(([id,b]) => { if (window.FDB && window.FDB[id] && !((window.FDB[id].brands||{}).IN||[]).length) window.FDB[id].brands = b; }); })();
