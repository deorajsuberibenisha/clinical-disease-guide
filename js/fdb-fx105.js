/* Clinical Disease Guide — Drug monograph database, batch FX-105 (12 Dec 2026): chloropyramine, tofisopam, gliquidone, indobufen, prajmaline.
   No US or UK labels exist. Sources: Croatian HALMED and Czech SÚKL SmPCs (translated, tag EU-SmPC).
   Research copies in _work/research/intl4/. Same rules as js/fdb-a2.js. Uses FDB_M from js/fdb-a2.js (must load after it). */
(function () { // FX-105 scope
const NEML_SRC = ["BT-NEML", "National Essential Medicines List 2025 — Ministry of Health, Bhutan", ""];
const notBT = (alt) => ({ neml: "Not on the Bhutan NEML 2025 [BT-NEML]." + (alt ? " " + alt : ""), strengths: "Not available through the Bhutan formulary.", stg: "Not in Bhutan STG 2024 [BT-STG]." });
const LD = "Animal LD50: Not established in primary source. [NEP]";
const pop = (a, b, w1, w2) => ({ min_age_months: a, max_age_months: b, min_weight_kg: w1, max_weight_kg: w2 });
const ADULT = pop(216, null, null, null);
const EU = (t, url, rev) => ["EU-SmPC", t + " — " + rev, url];
const FI = "Fachinfo-Service (Germany)";
const CZ = "SÚKL (Czech Republic)", SU = id => "https://prehledy.sukl.cz/prehledy/v1/dokumenty/" + id;

FDB_M("chloropyramine", {
  inn: "Chloropyramine (hydrochloride)", atc: "D04AA09 R06AC03", cls: "First-generation H1 antihistamine (ethylenediamine)",
  linked: ["chlorphenamine", "promethazine", "epinephrine"],
  forms: ["Injection 20 mg/2 mL ampoule (Synopen); ointment 10 mg/g; tablets 25 mg in some countries [EU-SmPC]."],
  moa: "Competitive H1-receptor antagonist; also antipruritic, local anaesthetic, vasoconstrictive and centrally sedative [EU-SmPC].",
  pk: ["IV or deep IM; hepatic metabolism [UNVERIFIED-KNOWLEDGE]."],
  ind: { adult: ["Acute allergic reactions with large histamine release: urticaria, angioedema, drug hypersensitivity, insect stings, serum sickness, hay fever [EU-SmPC].", "Adjunct in anaphylactic shock (after adrenaline) [EU-SmPC]."], paed: ["Not recommended except for life-threatening allergic reactions; contraindicated in neonates and premature infants [EU-SmPC]."] },
  adult: [["Acute allergy", "20 mg (1 ampoule) slow IV or deep IM, up to three times daily [EU-SmPC]."]],
  paed: { tiers: ["Children (life-threatening allergy only): 0.2 mg/kg slow IV or IM (¼–1 ampoule) [EU-SmPC].", "Neonates and premature infants: contraindicated [EU-SmPC]."], transition: "Adult dose for adults.", calcNote: "Child 0.2 mg/kg per dose; adult 20 mg." },
  adj: { hepatic: "Caution in liver impairment [EU-SmPC].", preg: "Only if essential; contraindicated in breastfeeding [EU-SmPC].", other: "Caution in epilepsy, angle-closure glaucoma, urinary retention, prostatic hyperplasia, hypertension, asthma, thyrotoxicosis, pyloroduodenal obstruction, severe heart disease; may give false-negative skin tests [EU-SmPC]." },
  tox: { human: "Adults: CNS depression — drowsiness, coma, seizures, apnoea, cardiovascular collapse. Children: CNS stimulation — excitement, ataxia, tremor, seizures, psychosis, hallucinations, hyperpyrexia [EU-SmPC].", animal: LD, manage: "Symptomatic and supportive; diazepam for seizures; vasopressors for hypotension; oxygen and IV fluids [EU-SmPC]." },
  contra: ["Hypersensitivity; neonates and premature infants; breastfeeding; MAO inhibitor treatment within the past 14 days [EU-SmPC]."],
  ae: { common: ["Drowsiness to deep sleep, fatigue, dizziness, incoordination; paradoxical excitation in children; blurred vision; hypotension [EU-SmPC]."], serious: ["Agranulocytosis, leucopenia, haemolytic anaemia, thrombocytopenia [EU-SmPC]", "Photosensitivity [EU-SmPC]"] },
  monitor: ["Sedation, especially elderly [EU-SmPC].", "Blood pressure after IV dose [UNVERIFIED-KNOWLEDGE]."],
  local: notBT("Chlorphenamine or promethazine injection are the usual alternatives [UNVERIFIED-KNOWLEDGE]."),
  calc: [
    { drug: "chloropyramine", indication_id: "adult", label: "Acute allergic reaction — 20 mg slow IV or deep IM, up to 3 times daily (adult)", route: "IV", population: ADULT,
      basis: "fixed", dose: { value: 20, unit: "mg", per: "dose" }, interval_h: 8, caps: { max_single: 20, max_daily: 60, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "ampoule", strength: 10, unit: "mg/mL" }], rounding: "Whole ampoule (2 mL)", flags: ["Never delay adrenaline in anaphylaxis", "Sedating"], sources: ["EU-SmPC"] },
    { drug: "chloropyramine", indication_id: "child", label: "Child, life-threatening allergy only — 0.2 mg/kg slow IV or IM (max 20 mg)", route: "IV", population: pop(1, 216, null, null),
      basis: "mg_per_kg", dose: { value: 0.2, unit: "mg", per: "kg" }, interval_h: 8, caps: { max_single: 20, max_daily: 60, unit: "mg" }, weight_basis: "actual",
      formulations: [{ form: "ampoule", strength: 10, unit: "mg/mL" }], rounding: "Nearest 0.05 mL", flags: ["Not in neonates", "Paradoxical excitation in children"], sources: ["EU-SmPC"] }
  ],
  sources: [EU("Synopen 20 mg/2 ml otopina za injekciju (Croatia) — SmPC, translated from Croatian", "https://halmed.hr/upl/lijekovi/SPC/SPC_UP-I-530-09-17-02-197.pdf", "Feb 2018 (HALMED Croatia)"), NEML_SRC],
  dose: { tagline: "Injectable antihistamine for acute allergy — adult 20 mg slow IV/IM up to 3 times daily; child 0.2 mg/kg (life-threatening only).",
    cautionTitle: "Adrenaline first",
    caution: "In anaphylactic shock, Synopen must not delay the administration of adrenaline. Watch for sedation, especially in the elderly; children and the elderly are more sensitive. Caution in severe heart disease. Contraindicated in neonates and premature infants, in breastfeeding women and within 14 days of MAO inhibitors [EU-SmPC, translated].",
    adult: [{ ind: "Acute allergy", text: "20 mg IV/IM up to TDS.", calc: ["adult"] }],
    child: [{ ind: "Life-threatening allergy", text: "0.2 mg/kg IV/IM.", calc: ["child"] }] }
});

FDB_M("tofisopam", {
  inn: "Tofisopam", atc: "N05BA23", cls: "2,3-benzodiazepine anxiolytic (non-sedating)",
  linked: ["diazepam", "alprazolam", "buspirone"],
  forms: ["Tablets 50 mg (Grandaxin, Egis) [EU-SmPC]."],
  moa: "Atypical 2,3-benzodiazepine anxiolytic without marked sedative, muscle-relaxant or anticonvulsant effect [UNVERIFIED-KNOWLEDGE].",
  pk: ["Not dialysable [EU-SmPC]."],
  ind: { adult: ["Neurotic and somatic disorders with tension, anxiety, autonomic symptoms, lack of energy, apathy, fatigue and low mood [EU-SmPC].", "Alcohol withdrawal; autonomic excitation in pre-delirium and delirium [EU-SmPC]."], paed: ["Not established under 18 [EU-SmPC]."] },
  adult: [["Usual", "50–100 mg (1–2 tablets) once to three times daily (50–300 mg/day), or occasionally 1–2 tablets; no titration needed [EU-SmPC]."]],
  paed: { tiers: ["Not established under 18 [EU-SmPC]."], transition: "Adults.", calcNote: "No child calculator." },
  adj: { renal: "Caution — more adverse effects [EU-SmPC].", hepatic: "Caution — more adverse effects [EU-SmPC].", preg: "Avoid in first trimester and breastfeeding; later pregnancy only after careful assessment [EU-SmPC].", other: "Contraindicated with tacrolimus, sirolimus and ciclosporin; potentiates CNS depressants [EU-SmPC]." },
  tox: { human: "CNS depression only with extreme doses (50–120 mg/kg): vomiting, confusion, coma, respiratory depression, seizures [EU-SmPC].", animal: LD, manage: "Lavage may help (do not induce vomiting); charcoal and laxatives; supportive, ventilation if needed; fluids, dopamine or noradrenaline for hypotension; not dialysable; flumazenil not tested [EU-SmPC]." },
  contra: ["Hypersensitivity to tofisopam or other benzodiazepines; decompensated respiratory failure; history of sleep apnoea; history of coma; co-administration with tacrolimus, sirolimus or ciclosporin [EU-SmPC]."],
  ae: { common: ["Loss of appetite, restlessness, irritability, headache, insomnia, nausea, constipation, dry mouth, rash [EU-SmPC]."], serious: ["Respiratory depression [EU-SmPC]", "Seizures in epileptic patients (very rare) [EU-SmPC]", "Cholestatic jaundice (very rare) [EU-SmPC]"] },
  monitor: ["Mood and suicidality if depressed [EU-SmPC].", "Respiratory status in chronic respiratory disease [EU-SmPC]."],
  local: notBT("Diazepam is the usual anxiolytic on the NEML [UNVERIFIED-KNOWLEDGE]."),
  calc: [
    { drug: "tofisopam", indication_id: "adult", label: "Anxiety/tension — 50–100 mg one to three times daily (max 300 mg/day)", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 50, value_max: 100, unit: "mg", per: "dose" }, interval_h: 8, caps: { max_single: 100, max_daily: 300, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "tablet", strength: 50, unit: "mg" }], rounding: "Whole tablets", flags: ["Not with tacrolimus/sirolimus/ciclosporin", "Not as monotherapy for depression"], sources: ["EU-SmPC"] }
  ],
  sources: [EU("Grandaxin 50 mg tablety (Czech Republic) — SPC, translated from Czech", SU(68720), "10 Apr 2024 (" + CZ + ")"), NEML_SRC],
  dose: { tagline: "Non-sedating benzodiazepine anxiolytic — 50–100 mg one to three times daily (50–300 mg/day), no titration needed.",
    cautionTitle: "Disinhibition and respiration",
    caution: "Tofisopam reduces inhibitions and may increase the risk of suicidal or aggressive behaviour; monotherapy is not recommended for depression or depression with anxiety. Not recommended in chronic psychosis, phobic and obsessive-compulsive disorders. Special caution in compensated chronic respiratory failure; contraindicated in decompensated respiratory failure and sleep apnoea [EU-SmPC, translated].",
    adult: [{ ind: "Anxiety", text: "50–100 mg OD–TDS (max 300 mg).", calc: ["adult"] }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("gliquidone", {
  inn: "Gliquidone", atc: "A10BB08", cls: "Second-generation sulfonylurea",
  linked: ["gliclazide", "glibenclamide", "metformin"],
  forms: ["Tablets 30 mg, scored (Glurenorm) [EU-SmPC]."],
  moa: "Stimulates insulin secretion from pancreatic beta cells; later improves peripheral insulin sensitivity [EU-SmPC].",
  pk: ["About 60% absorbed; peak 2–3 h; only 5% excreted by the kidney (mainly biliary) [EU-SmPC]."],
  ind: { adult: ["Type 2 diabetes in adults and elderly (including reduced renal function) not controlled by diet, without ketoacidosis; also with biguanides [EU-SmPC]."], paed: ["Not indicated [EU-SmPC]."] },
  adult: [["Start", "15 mg (½ tablet) with breakfast; increase by 15 mg at weekly intervals [EU-SmPC]."], ["Maintenance", "15–120 mg/day, usually in 2 or more doses (largest with breakfast); up to 60 mg can be once daily [EU-SmPC]."], ["Maximum", "Single 60 mg; daily 180 mg [EU-SmPC]."]],
  paed: { tiers: ["Not indicated [EU-SmPC]."], transition: "Adults.", calcNote: "No child calculator." },
  adj: { renal: "Well tolerated in renal disease (5% renal excretion) but contraindicated in severe renal insufficiency; close monitoring [EU-SmPC].", hepatic: "Contraindicated in hepatic impairment [EU-SmPC].", preg: "Absolutely contraindicated in pregnancy and breastfeeding; stop at start of pregnancy [EU-SmPC].", other: "No alcohol (disulfiram-like); avoid sunbathing; false-positive alkaline phosphatase and urine protein [EU-SmPC]." },
  tox: { human: "Hypoglycaemia: nausea, sweating, headache, hunger, nervousness, tremor, pallor, tachycardia, impaired consciousness, seizures [EU-SmPC].", animal: LD, manage: "Oral sugar; IV glucose if persistent [EU-SmPC]." },
  contra: ["Hypersensitivity to gliquidone or sulfonamides; type 1 diabetes; diabetic coma or precoma; pregnancy and breastfeeding; circulatory or respiratory failure; adrenal or hepatic impairment; severe renal insufficiency; severe intercurrent illness, major infection or surgery, gangrene and other states needing insulin [EU-SmPC]."],
  ae: { common: ["Headache, nausea, vomiting, skin allergy (rare) [EU-SmPC]."], serious: ["Hypoglycaemia [EU-SmPC]", "Alcohol intolerance (disulfiram reaction) [EU-SmPC]", "Blood dyscrasias (very rare) [EU-SmPC]"] },
  monitor: ["Blood glucose; regular medical review [EU-SmPC]."],
  local: notBT("Gliclazide or glibenclamide are the NEML sulfonylureas [UNVERIFIED-KNOWLEDGE]."),
  calc: [
    { drug: "gliquidone", indication_id: "adult", label: "Type 2 diabetes — start 15 mg with breakfast; titrate 15 mg weekly (usual 15–120 mg/day; max 60 mg per dose)", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 15, value_max: 60, unit: "mg", per: "dose" }, interval_h: 12, caps: { max_single: 60, max_daily: 180, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "tablet", strength: 30, unit: "mg" }], rounding: "Half tablet", flags: ["Hypoglycaemia risk", "No alcohol"], sources: ["EU-SmPC"] }
  ],
  sources: [EU("Glurenorm 30 mg tablety (Czech Republic) — SPC, translated from Czech", SU(14978), "20 Oct 2020 (" + CZ + ")"), NEML_SRC],
  dose: { tagline: "Sulfonylurea with mainly biliary excretion — start 15 mg with breakfast, usual 15–120 mg/day; max 60 mg per dose.",
    cautionTitle: "Hypoglycaemia; cardiovascular mortality",
    caution: "Oral antidiabetic use has been associated with increased cardiovascular mortality compared with diet alone or diet plus insulin. Hypoglycaemic reactions occur especially with low-carbohydrate diet, irregular meals, exertion or inappropriate dose. Alcohol is forbidden during treatment. Stop immediately at the start of pregnancy [EU-SmPC, translated].",
    adult: [{ ind: "Type 2 diabetes", text: "15 mg → titrate; 15–120 mg/day.", calc: ["adult"] }],
    child: [{ ind: "—", text: "Not indicated." }] }
});

FDB_M("indobufen", {
  inn: "Indobufen", atc: "B01AC10", cls: "Reversible platelet cyclo-oxygenase inhibitor (antiplatelet)",
  linked: ["aspirin", "clopidogrel"],
  forms: ["Tablets 200 mg (Ibustrin) [EU-SmPC]."],
  moa: "Reversibly blocks platelet cyclo-oxygenase, inhibiting thromboxane A2; does not affect plasma coagulation factors [EU-SmPC].",
  pk: ["Mainly renal excretion — reduce dose in renal impairment; not removed by haemodialysis [EU-SmPC]."],
  ind: { adult: ["Antiplatelet treatment where platelet activation drives thrombosis: ischaemic cerebrovascular and heart disease, atherosclerotic peripheral vascular disease, venous thrombosis, dyslipidaemia and diabetes [EU-SmPC].", "Prevention of thrombosis in extracorporeal circulation including haemodialysis [EU-SmPC]."], paed: ["Adults only [EU-SmPC]."] },
  adult: [["Usual", "200 mg twice daily (every 12 h), after breakfast and after dinner [EU-SmPC]."], ["Renal", "CrCl 30–80 mL/min: 100 mg twice daily; < 30: 100 mg once daily [EU-SmPC]."]],
  paed: { tiers: ["Adults only [EU-SmPC]."], transition: "Adults.", calcNote: "No child calculator." },
  adj: { renal: "CrCl 30–80: 100 mg BD; < 30: 100 mg OD; severe renal impairment contraindicated [EU-SmPC].", hepatic: "Contraindicated in severe liver impairment [EU-SmPC].", preg: "Not recommended in pregnancy or breastfeeding [EU-SmPC].", other: "Cross-sensitivity with aspirin and NSAIDs; caution with other antiplatelets and NSAIDs [EU-SmPC]." },
  tox: { human: "No overdose reported [EU-SmPC].", animal: LD, manage: "Symptomatic; forced diuresis; not dialysable; antacids, H2 blockers or PPIs for GI lesions [EU-SmPC]." },
  contra: ["Hypersensitivity; gastroduodenal ulcer; haemorrhagic gastritis; severe hepatic or renal impairment; haemorrhagic diathesis; asthma, rhinitis or urticaria from aspirin/NSAIDs [EU-SmPC]."],
  ae: { common: ["Dyspepsia, epigastric pain, nausea, constipation, diarrhoea, headache, itch [EU-SmPC]."], serious: ["GI bleeding, haematemesis, melaena, peptic ulcer [EU-SmPC]", "Cerebral haemorrhage [EU-SmPC]", "Thrombocytopenic purpura [EU-SmPC]"] },
  monitor: ["Renal function to set dose [EU-SmPC].", "GI symptoms — reduce or pause [EU-SmPC]."],
  local: notBT("Aspirin is the NEML antiplatelet [UNVERIFIED-KNOWLEDGE]."),
  calc: [
    { drug: "indobufen", indication_id: "adult", label: "Antiplatelet — 200 mg every 12 h after meals (CrCl 30–80: 100 mg; < 30: 100 mg once daily)", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 200, unit: "mg", per: "dose" }, interval_h: 12, caps: { max_single: 200, max_daily: 400, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "tablet", strength: 200, unit: "mg" }], rounding: "Whole tablet (100 mg doses need another strength)", flags: ["Reduce in renal impairment", "Bleeding risk"], sources: ["EU-SmPC"] }
  ],
  sources: [EU("Ibustrin 200 mg tablety (Czech Republic) — SPC, translated from Czech", SU(40113), "24 Feb 2023 (" + CZ + ")"), NEML_SRC],
  dose: { tagline: "Reversible antiplatelet — 200 mg twice daily after meals; halve in renal impairment.",
    cautionTitle: "Bleeding and kidneys",
    caution: "Give with particular caution to patients with pre-existing GI lesions and those taking other antiplatelet drugs or NSAIDs; reduce dose or pause if dyspepsia occurs. In renal failure the dose must be reduced according to renal function. Stop if allergic reactions such as urticaria occur [EU-SmPC, translated].",
    adult: [{ ind: "Antiplatelet", text: "200 mg BD (renal: 100 mg BD/OD).", calc: ["adult"] }],
    child: [{ ind: "—", text: "Adults only." }] }
});

FDB_M("prajmaline", {
  inn: "Prajmaline (bitartrate)", atc: "C01BA08", cls: "Class IA antiarrhythmic (ajmaline derivative)",
  linked: ["flecainide", "propafenone", "amiodarone"],
  forms: ["Film-coated tablets 20 mg, scored (Neo-Gilurytmal) [EU-SmPC]."],
  moa: "Sodium-channel blocking class I antiarrhythmic; slows depolarisation; negative inotrope [EU-SmPC].",
  pk: ["Hepatic handling — reduce dose in liver impairment or reduced hepatic blood flow [EU-SmPC]."],
  ind: { adult: ["Symptomatic supraventricular tachyarrhythmias needing treatment: AV junctional tachycardia, SVT in WPW, paroxysmal atrial fibrillation [EU-SmPC].", "Severe life-threatening ventricular tachycardia [EU-SmPC]."], paed: ["Safety not established [EU-SmPC]."] },
  adult: [["Initial (2–3 days)", "20 mg 3–4 times daily every 6–8 h (60–80 mg/day) [EU-SmPC]."], ["Maintenance", "10 mg 2–4 times daily (20–40 mg/day) [EU-SmPC]."], ["Maximum", "100 mg/day outpatients; 120 mg/day in hospital [EU-SmPC]."]],
  paed: { tiers: ["Not established [EU-SmPC]."], transition: "Adults.", calcNote: "No child calculator." },
  adj: { renal: "Dose reduction may be needed [UNVERIFIED-KNOWLEDGE].", hepatic: "Reduce in liver impairment or low hepatic perfusion (heart failure, MI, hypotension) [EU-SmPC].", preg: "Not unless essential; no breastfeeding data [EU-SmPC].", other: "Markedly raises pacemaker threshold [EU-SmPC]." },
  tox: { human: "Latency 50–90 min; mild from 2 mg/kg, severe from 3 mg/kg, life-threatening from 5 mg/kg: hypotension, cardiogenic shock, pulmonary oedema, oliguria, bradycardia, QRS widening, AV block, asystole, VF, torsades [EU-SmPC].", animal: LD, manage: "Tachyarrhythmia: 1 molar NaCl 20–80 mL IV over 2–3 min; bradyarrhythmia: slow IV orciprenaline; supportive cardiac care [EU-SmPC]." },
  contra: ["Hypersensitivity; AV block [EU-SmPC].", "Relative: sick sinus, first-degree AV block, incomplete bundle-branch block, hypotension (SBP < 90), pregnancy and breastfeeding [EU-SmPC]."],
  ae: { common: ["Nausea, dizziness [UNVERIFIED-KNOWLEDGE]."], serious: ["Worsening heart failure [EU-SmPC]", "Proarrhythmia: VT, VF, torsades, cardiac arrest [EU-SmPC]", "Bradycardia, SA and AV block, asystole [EU-SmPC]", "Intrahepatic cholestasis — stop [EU-SmPC]"] },
  monitor: ["ECG monthly, Holter at 3 months; reassess if QRS or QT widen > 25%, PQ > 50%, QT > 500 ms [EU-SmPC]."],
  local: notBT("Specialist antiarrhythmics only [UNVERIFIED-KNOWLEDGE]."),
  calc: [
    { drug: "prajmaline", indication_id: "adult", label: "Arrhythmia — initial 20 mg every 6–8 h for 2–3 days, then 10 mg 2–4 times daily (max 100 mg/day outpatient)", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 20, unit: "mg", per: "dose" }, interval_h: 6, caps: { max_single: 20, max_daily: 100, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "film-coated tablet", strength: 20, unit: "mg" }], rounding: "Half tablet", flags: ["Cardiologist start with ECG monitoring", "Not in AV block"], sources: ["EU-SmPC"] }
  ],
  sources: [EU("Neo-Gilurytmal 20 mg potahované tablety (Czech Republic) — SPC, translated from Czech", SU(12925), "25 Feb 2015 (" + CZ + ")"), NEML_SRC],
  dose: { tagline: "Class I antiarrhythmic — 20 mg 3–4 times daily for 2–3 days, then 10 mg 2–4 times daily; ECG monitoring.",
    cautionTitle: "Proarrhythmia",
    caution: "Use in ventricular arrhythmias requires careful cardiological supervision with resuscitation equipment available. Prajmaline can provoke or worsen arrhythmias (including VT, VF, torsades de pointes and cardiac arrest) and heart failure; no class I antiarrhythmic has been shown to prolong life. Reassess if QRS or QT lengthen by more than 25%, PQ by more than 50%, or QT exceeds 500 ms [EU-SmPC, translated].",
    adult: [{ ind: "Arrhythmia", text: "20 mg q6–8h × 2–3 d → 10 mg BD–QDS.", calc: ["adult"] }],
    child: [{ ind: "—", text: "Not established." }] }
});

})();
/* Brands — not yet checked for this batch; left empty */
(function(){ const B = {};
  Object.entries(B).forEach(([id,b]) => { if (window.FDB && window.FDB[id] && !((window.FDB[id].brands||{}).IN||[]).length) window.FDB[id].brands = b; }); })();
