/* Clinical Disease Guide — Drug monograph database, batch FX-83 (12 Dec 2026): phloroglucinol, rilmenidine, piribedil, cyamemazine, tiapride.
   No US or UK labels exist. Sources: German Fachinformation (translated, tag EU-SmPC).
   Research copies in _work/research/intl2/. Same rules as js/fdb-a2.js. Uses FDB_M from js/fdb-a2.js (must load after it). */
(function () { // FX-83 scope
const NEML_SRC = ["BT-NEML", "National Essential Medicines List 2025 — Ministry of Health, Bhutan", ""];
const notBT = (alt) => ({ neml: "Not on the Bhutan NEML 2025 [BT-NEML]." + (alt ? " " + alt : ""), strengths: "Not available through the Bhutan formulary.", stg: "Not in Bhutan STG 2024 [BT-STG]." });
const LD = "Animal LD50: Not established in primary source. [NEP]";
const pop = (a, b, w1, w2) => ({ min_age_months: a, max_age_months: b, min_weight_kg: w1, max_weight_kg: w2 });
const ADULT = pop(216, null, null, null);
const EU = (t, url, rev) => ["EU-SmPC", t + " — " + rev, url];
const FI = "Fachinfo-Service (Germany)";
const BD = "BDPM (France), RCP updated 30/11/2026", BU = id => "https://base-donnees-publique.medicaments.gouv.fr/medicament/" + id + "/extrait";

FDB_M("phloroglucinol", {
  inn: "Phloroglucinol (with trimethylphloroglucinol in Spasfon tablets)", atc: "A03AX12", cls: "Musculotropic antispasmodic",
  linked: ["drotaverine", "butylscopolamine"],
  forms: ["Coated tablet: phloroglucinol hydrate 80 mg + trimethylphloroglucinol 80 mg (Spasfon); orodispersible lyophilisate 80 and 160 mg (Spasfon Lyoc); suppository; injection [EU-SmPC]."],
  moa: "Non-anticholinergic smooth-muscle antispasmodic [UNVERIFIED-KNOWLEDGE].",
  pk: ["Peak 40–60 min; hepatic glucuronidation [EU-SmPC]."],
  ind: { adult: ["Pain of functional GI and biliary disorders; acute urinary spasm (renal colic); painful gynaecological spasm; adjunct for uterine contractions in pregnancy with rest [EU-SmPC]."], paed: ["Children over 6 (tablets) [EU-SmPC]."] },
  adult: [["Tablets", "2 tablets per dose, three times daily, at least 2 h apart; max 6 tablets in 24 h [EU-SmPC]."], ["Suppository (adults only)", "1 suppository up to three times daily, at least 2 h apart; max 3 in 24 h [EU-SmPC]."], ["Note", "Symptomatic only — reassess if symptoms persist [EU-SmPC]."]],
  paed: { tiers: ["Over 6 years (tablets): 1 tablet twice daily, at least 2 h apart; max 2 tablets in 24 h [EU-SmPC].", "Under 6: tablet not suitable; use Lyoc forms [EU-SmPC]."], transition: "Adult dose for adults.", calcNote: "Fixed-dose calculators (tablet count)." },
  adj: { preg: "Use only if necessary (no malformative signal so far); avoid in breast-feeding [EU-SmPC].", other: "Avoid with morphine and derivatives (spasmogenic) [EU-SmPC]." },
  tox: { human: "Overdose reported without specific symptoms [EU-SmPC].", animal: LD, manage: "Supportive [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Hypersensitivity; tablets — wheat allergy (not coeliac disease) [EU-SmPC]."],
  ae: { common: ["None listed as common [EU-SmPC]."], serious: ["Rash, urticaria, pruritus; rarely angioedema, anaphylactic shock; AGEP [EU-SmPC]"] },
  monitor: ["Reassess persistent pain — exclude surgical causes [UNVERIFIED-KNOWLEDGE]."],
  local: notBT("Hyoscine butylbromide (butylscopolamine) is the usual antispasmodic alternative [UNVERIFIED-KNOWLEDGE]."),
  calc: [
    { drug: "phloroglucinol", indication_id: "adult", label: "Spasmodic pain — 2 tablets (160 mg phloroglucinol hydrate) three times daily (adult)", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 160, unit: "mg", per: "dose" }, interval_h: 8, caps: { max_single: 160, max_daily: 480, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "tablet", strength: 80, unit: "mg" }], rounding: "Whole tablet", flags: ["At least 2 h between doses", "Wheat allergy: contraindicated"], sources: ["EU-SmPC"] },
    { drug: "phloroglucinol", indication_id: "child", label: "Child > 6 y — 1 tablet (80 mg) twice daily, max 2/day", route: "PO", population: pop(72, 216, null, null),
      basis: "fixed", dose: { value: 80, unit: "mg", per: "dose" }, interval_h: 12, caps: { max_single: 80, max_daily: 160, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "tablet", strength: 80, unit: "mg" }], rounding: "Whole tablet", flags: ["Must be able to swallow tablets"], sources: ["EU-SmPC"] }
  ],
  sources: [EU("Spasfon, comprimé enrobé (France) — RCP, translated from French", BU("68081368"), BD), EU("Spasfon suppositoire (France) — RCP, translated", BU("65923640"), BD), NEML_SRC],
  dose: { tagline: "France's most-used antispasmodic for colic and cramping pain — 2 tablets up to three times a day.",
    cautionTitle: "Avoid with morphine",
    caution: "The combination of phloroglucinol with major analgesics such as morphine or its derivatives should be avoided because of their spasmogenic effect [EU-SmPC, translated].",
    adult: [{ ind: "Spasmodic pain", text: "2 tablets TDS, ≥ 2 h apart, max 6/day.", calc: ["adult"] }],
    child: [{ ind: "> 6 years", text: "1 tablet BD, max 2/day.", calc: ["child"] }] }
});

FDB_M("rilmenidine", {
  inn: "Rilmenidine", atc: "C02AC06", cls: "Central imidazoline-receptor antihypertensive",
  linked: ["moxonidine", "clonidine", "methyldopa"],
  forms: ["Tablets 1 mg (as dihydrogen phosphate; Hyperium) [EU-SmPC]."],
  moa: "Imidazoline I1-receptor agonist lowering central sympathetic tone [UNVERIFIED-KNOWLEDGE].",
  pk: ["Renal excretion — avoid if CrCl < 15 mL/min [EU-SmPC]."],
  ind: { adult: ["Arterial hypertension [EU-SmPC]."], paed: ["Not recommended (no data) [EU-SmPC]."] },
  adult: [["Start", "1 mg once daily in the morning [EU-SmPC]."], ["If inadequate after 1 month", "1 mg twice daily (morning and evening) at the start of meals [EU-SmPC]."], ["Stopping", "Never stop abruptly — taper [EU-SmPC]."]],
  paed: { tiers: ["Not recommended [EU-SmPC]."], transition: "Adults.", calcNote: "Fixed-dose calculator." },
  adj: { renal: "CrCl > 15 mL/min: no adjustment; < 15: contraindicated [EU-SmPC].", preg: "Preferably avoid; do not use in breast-feeding [EU-SmPC].", other: "Not advised: alcohol, beta-blockers for heart failure, sodium oxybate. Beta-blockers: rebound hypertension if rilmenidine stopped abruptly. Other sedatives, nitrates, alpha-blockers add effects [EU-SmPC]." },
  tox: { human: "Hypotension, sedation [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "Supportive [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Hypersensitivity; severe depression; severe renal failure (CrCl < 15 mL/min) [EU-SmPC]."],
  ae: { common: ["Anxiety, depression, insomnia, somnolence, headache, dizziness, palpitations, cold extremities [EU-SmPC]."], serious: ["Bradycardia [EU-SmPC]", "Orthostatic hypotension — falls in elderly [EU-SmPC]"] },
  monitor: ["Heart rate in the first 4 weeks if bradycardia risk (elderly, sinus disease, AV block, heart failure) [EU-SmPC].", "Regular review after recent stroke or MI [EU-SmPC]."],
  local: notBT("Use a first-line antihypertensive from the NEML (amlodipine, enalapril, thiazide) [UNVERIFIED-KNOWLEDGE]."),
  calc: [
    { drug: "rilmenidine", indication_id: "adult", label: "Hypertension — 1 mg once daily in the morning (adult; max 1 mg twice daily)", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 1, unit: "mg", per: "dose" }, interval_h: 24, caps: { max_single: 1, max_daily: 2, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "tablet", strength: 1, unit: "mg" }], rounding: "Whole tablet", renal_note: "Contraindicated if CrCl < 15 mL/min.", flags: ["Never stop abruptly", "Watch heart rate first 4 weeks"], sources: ["EU-SmPC"] }
  ],
  sources: [EU("Hyperium 1 mg, comprimé (France) — RCP, translated from French", BU("67541600"), BD), NEML_SRC],
  dose: { tagline: "Central imidazoline antihypertensive — 1 mg each morning, up to 1 mg twice daily.",
    cautionTitle: "Do not stop abruptly",
    caution: "Never stop treatment abruptly but reduce the dose gradually. Because of the risk of slower heart rate and bradycardia, starting treatment should be assessed carefully in patients with bradycardia or risk factors; heart-rate monitoring, particularly in the first 4 weeks, is recommended [EU-SmPC, translated].",
    adult: [{ ind: "Hypertension", text: "1 mg OD → 1 mg BD after 1 month.", calc: ["adult"] }],
    child: [{ ind: "—", text: "Not recommended." }] }
});

FDB_M("piribedil", {
  inn: "Piribedil", atc: "N04BC08", cls: "Non-ergot dopamine agonist",
  linked: ["ropinirole", "pramipexole", "levodopa"],
  forms: ["Prolonged-release tablets 50 mg (Trivastal LP) [EU-SmPC]."],
  moa: "Dopamine-receptor agonist [EU-SmPC].",
  pk: ["Not studied in renal or hepatic impairment [EU-SmPC]."],
  ind: { adult: ["Parkinson's disease — alone or with levodopa [EU-SmPC]."], paed: ["No justified use under 18 [EU-SmPC]."] },
  adult: [["Monotherapy", "150–250 mg a day (3–5 tablets) in 3–5 doses [EU-SmPC]."], ["With levodopa", "100–150 mg a day (2–3 tablets) in 2–3 doses [EU-SmPC]."], ["Titration", "Add one tablet at a time, every 3 days to 2 weeks (never less than 3 days) [EU-SmPC]."], ["How", "Swallow whole at the end of a meal [EU-SmPC]."], ["Stopping", "Taper — abrupt stop risks neuroleptic malignant syndrome [EU-SmPC]."]],
  paed: { tiers: ["Not for children [EU-SmPC]."], transition: "Adults.", calcNote: "Fixed-dose calculator." },
  adj: { renal: "Not studied — caution [EU-SmPC].", hepatic: "Not studied — caution [EU-SmPC].", preg: "Not advised in pregnancy, in women without contraception, or breast-feeding [EU-SmPC].", other: "Contraindicated with antiemetic neuroleptics [EU-SmPC]." },
  tox: { human: "BP instability, nausea, vomiting [EU-SmPC].", animal: LD, manage: "Stop and treat symptoms [EU-SmPC]." },
  contra: ["Hypersensitivity; cardiovascular collapse; acute MI; with antiemetic neuroleptics [EU-SmPC]."],
  ae: { common: ["Nausea, vomiting, flatulence [EU-SmPC].", "Confusion, agitation, hallucinations [EU-SmPC]."], serious: ["Sudden sleep onset, somnolence [EU-SmPC]", "Impulse-control disorders [EU-SmPC]", "Orthostatic hypotension; dyskinesia with levodopa [EU-SmPC]", "Psychosis; peripheral oedema [EU-SmPC]"] },
  monitor: ["BP, especially at the start [EU-SmPC].", "Ask about sleep attacks (no driving if they occur) and impulse-control symptoms [EU-SmPC]."],
  local: notBT("Levodopa–carbidopa is the NEML Parkinson treatment [UNVERIFIED-KNOWLEDGE]."),
  calc: [
    { drug: "piribedil", indication_id: "adult", label: "Parkinson's — 50 mg two to five times daily (adult; titrate one tablet at a time)", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 50, unit: "mg", per: "dose" }, interval_h: 8, caps: { max_single: 50, max_daily: 250, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "tablet", strength: 50, unit: "mg" }], rounding: "Whole PR tablet — do not crush", flags: ["With levodopa: max 150 mg/day", "Taper to stop"], sources: ["EU-SmPC"] }
  ],
  sources: [EU("Trivastal 50 mg LP (France) — RCP, translated from French", BU("61598530"), BD), NEML_SRC],
  dose: { tagline: "Dopamine agonist for Parkinson's — 150–250 mg/day alone or 100–150 mg/day with levodopa, titrated slowly.",
    cautionTitle: "Sleep attacks and impulse control",
    caution: "Somnolence and episodes of sudden sleep onset have been reported, very rarely without warning; patients who have had them must not drive or operate machines. Impulse-control disorders (pathological gambling, hypersexuality, compulsive spending or eating) must be monitored regularly [EU-SmPC, translated].",
    adult: [{ ind: "Parkinson's", text: "Mono 150–250 mg/day; with levodopa 100–150 mg/day.", calc: ["adult"] }],
    child: [{ ind: "—", text: "Not used." }] }
});

FDB_M("cyamemazine", {
  inn: "Cyamemazine", atc: "N05AA06", cls: "Sedating phenothiazine antipsychotic",
  linked: ["chlorpromazine", "levomepromazine", "haloperidol"],
  forms: ["Tablets 25 and 100 mg; oral drops 40 mg/mL; injection 50 mg/5 mL (Tercian) [EU-SmPC]."],
  moa: "Phenothiazine neuroleptic with strong sedative and anxiolytic effects [UNVERIFIED-KNOWLEDGE].",
  pk: ["Not detailed here [NEP]."],
  ind: { adult: ["Acute and chronic psychoses; short-term anxiety after failure of usual treatment; with an antidepressant for 4–6 weeks in severe depression [EU-SmPC]."], paed: ["Over 6 years: severe behaviour disorder with agitation and aggression [EU-SmPC]."] },
  adult: [["Psychosis / adjunct in severe depression", "50–300 mg a day in 2–3 doses; exceptionally up to 600 mg a day [EU-SmPC]."], ["Anxiety", "25–100 mg a day, max 4 weeks [EU-SmPC]."], ["Elderly", "Preferably not over 100 mg a day [EU-SmPC]."]],
  paed: { tiers: ["Over 6 years: 1–4 mg/kg/day; oral solution better suited [EU-SmPC]."], transition: "Adult dosing for adults.", calcNote: "Child calculator 1 mg/kg/day in 2 doses (lower end)." },
  adj: { preg: "Keep mother psychiatrically stable; neonatal EPS/withdrawal after third-trimester exposure [EU-SmPC].", other: "Contraindicated with cabergoline, quinagolide, citalopram, escitalopram, hydroxyzine, domperidone; QT drugs [EU-SmPC]." },
  tox: { human: "Severe parkinsonism, coma, tachycardia including VT [EU-SmPC].", animal: LD, manage: "Symptomatic; continuous respiratory and cardiac (QT) monitoring until recovery [EU-SmPC]." },
  contra: ["Hypersensitivity; angle-closure glaucoma risk; urinary retention from urethroprostatic disorders; history of agranulocytosis; with the drugs listed; wheat allergy (not coeliac) [EU-SmPC]."],
  ae: { common: ["Sedation, orthostatic hypotension, anticholinergic effects [UNVERIFIED-KNOWLEDGE]."], serious: ["Agranulocytosis, leucopenia [EU-SmPC]", "Dose-dependent QT prolongation, torsades [EU-SmPC]", "Neuroleptic malignant syndrome [EU-SmPC]", "Angioedema, DRESS [EU-SmPC]"] },
  monitor: ["Fever or sore throat → urgent blood count [EU-SmPC].", "Baseline ECG except emergencies; check heart rate ≥ 55 and potassium [EU-SmPC]."],
  local: notBT("Chlorpromazine is the closest NEML option [UNVERIFIED-KNOWLEDGE]."),
  calc: [
    { drug: "cyamemazine", indication_id: "adult", label: "Psychosis — 50–300 mg/day in 2–3 doses (shown 50 mg three times; anxiety 25–100 mg/day)", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 50, unit: "mg", per: "dose" }, interval_h: 8, caps: { max_single: 200, max_daily: 600, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "tablet", strength: 25, unit: "mg" }, { form: "tablet", strength: 100, unit: "mg" }], rounding: "Whole or half tablet", flags: ["Elderly: ≤ 100 mg/day", "ECG at baseline"], sources: ["EU-SmPC"] },
    { drug: "cyamemazine", indication_id: "child", label: "Child > 6 y, severe agitation — 1 mg/kg/day in 2 doses (label 1–4 mg/kg/day)", route: "PO", population: pop(72, 216, null, null),
      basis: "mg_per_kg", dose: { value: 0.5, unit: "mg", per: "kg" }, interval_h: 12, caps: { max_single: 100, max_daily: 200, unit: "mg" }, weight_basis: "actual",
      formulations: [{ form: "oral drops", strength: 40, unit: "mg/mL" }], rounding: "1 drop = 1 mg (40 mg/mL drops) [UNVERIFIED-KNOWLEDGE]", flags: ["Lowest effective dose"], sources: ["EU-SmPC"] }
  ],
  sources: [EU("Tercian 25 mg, comprimé (France) — RCP, translated from French", BU("63400513"), BD), NEML_SRC],
  dose: { tagline: "Sedating phenothiazine used in France for agitation, psychosis and short-term anxiety — 25–300 mg/day.",
    cautionTitle: "QT prolongation and agranulocytosis",
    caution: "Cyamemazine prolongs the QT interval in a dose-dependent way, raising the risk of serious ventricular arrhythmia including torsades de pointes. Any fever, sore throat or other infection requires immediate notice to the doctor and an urgent blood count [EU-SmPC, translated].",
    adult: [{ ind: "Psychosis", text: "50–300 mg/day (max 600); anxiety 25–100 mg/day ≤ 4 weeks.", calc: ["adult"] }],
    child: [{ ind: "> 6 years", text: "1–4 mg/kg/day.", calc: ["child"] }] }
});

FDB_M("tiapride", {
  inn: "Tiapride", atc: "N05AL03", cls: "Benzamide antipsychotic (selective D2/D3 antagonist)",
  linked: ["sulpiride", "amisulpride", "tetrabenazine", "haloperidol"],
  forms: ["Scored tablets 100 mg; oral solution 138 mg/mL; injection 100 mg/2 mL (Tiapridal) [EU-SmPC]."],
  moa: "Dopamine D2/D3 antagonist [UNVERIFIED-KNOWLEDGE].",
  pk: ["Renal excretion correlated with creatinine clearance [EU-SmPC]."],
  ind: { adult: ["Short-term agitation and aggression (notably with psychotic symptoms); severe chorea in Huntington's disease; severe tics [EU-SmPC]."], paed: ["Over 6 years: severe tics when non-drug treatment is not enough [EU-SmPC]."] },
  adult: [["Start", "25 mg a day, increase very gradually [EU-SmPC]."], ["Agitation / aggression", "200–300 mg a day max, for up to 4 weeks [EU-SmPC]."], ["Huntington's chorea / severe tics", "300–800 mg a day max [EU-SmPC]."], ["Elderly", "Start 50 mg twice daily; raise by 50–100 mg every 2–3 days to max 300 mg a day; average 200 mg; ≤ 28 days [EU-SmPC]."]],
  paed: { tiers: ["Over 6 years: 3–6 mg/kg/day; usual 100–150 mg/day; max 300 mg/day; oral solution preferred [EU-SmPC]."], transition: "Adult dose for adults.", calcNote: "Child calculator 3 mg/kg/day in 2 doses." },
  adj: { renal: "CrCl 11–20: half dose; ≤ 10: quarter dose [EU-SmPC].", hepatic: "Insufficient data — caution [EU-SmPC].", preg: "Not recommended; neonatal EPS/withdrawal after third-trimester exposure [EU-SmPC].", other: "Contraindicated with citalopram, escitalopram, domperidone, hydroxyzine, piperaquine, cabergoline, quinagolide; QT drugs [EU-SmPC]." },
  tox: { human: "Somnolence, sedation, coma, hypotension, EPS; deaths mainly with other psychotropics [EU-SmPC].", animal: LD, manage: "No antidote; supportive with cardiac monitoring [EU-SmPC; monitoring UNVERIFIED-KNOWLEDGE]." },
  contra: ["Hypersensitivity; prolactin-dependent tumours (prolactinoma, breast cancer); phaeochromocytoma; with the drugs listed [EU-SmPC]."],
  ae: { common: ["Hyperprolactinaemia (galactorrhoea, amenorrhoea, gynaecomastia, sexual dysfunction) [EU-SmPC].", "Parkinsonism, tremor [EU-SmPC]."], serious: ["Neuroleptic malignant syndrome [EU-SmPC]", "Dose-dependent QT prolongation [EU-SmPC]", "Rare leucopenia, agranulocytosis; hyponatraemia/SIADH [EU-SmPC]"] },
  monitor: ["ECG risk factors before starting: heart rate ≥ 55, electrolytes, QT drugs [EU-SmPC].", "Unexplained fever → stop (NMS) [EU-SmPC]."],
  local: notBT("Haloperidol is the NEML option for agitation and chorea [UNVERIFIED-KNOWLEDGE]."),
  calc: [
    { drug: "tiapride", indication_id: "adult", label: "Agitation / aggression — 100 mg twice daily (max 300 mg/day, ≤ 4 weeks; chorea/tics up to 800 mg/day)", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 100, unit: "mg", per: "dose" }, interval_h: 12, caps: { max_single: 200, max_daily: 300, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "tablet", strength: 100, unit: "mg" }], rounding: "Half or whole tablet", renal_note: "CrCl 11–20 mL/min half dose; ≤ 10 quarter dose.", flags: ["Start low (25 mg/day) and titrate", "Elderly start 50 mg twice daily"], sources: ["EU-SmPC"] },
    { drug: "tiapride", indication_id: "child", label: "Child > 6 y, severe tics — 3 mg/kg/day in 2 doses (label 3–6 mg/kg/day, max 300 mg/day)", route: "PO", population: pop(72, 216, null, null),
      basis: "mg_per_kg", dose: { value: 1.5, unit: "mg", per: "kg" }, interval_h: 12, caps: { max_single: 150, max_daily: 300, unit: "mg" }, weight_basis: "actual",
      formulations: [{ form: "oral solution", strength: 138, unit: "mg/mL" }, { form: "tablet", strength: 100, unit: "mg" }], rounding: "Nearest measurable dose", flags: ["Oral solution preferred"], sources: ["EU-SmPC"] }
  ],
  sources: [EU("Tiapridal 100 mg, comprimé sécable (France) — RCP, translated from French", BU("67890598"), BD), NEML_SRC],
  dose: { tagline: "Benzamide for agitation in the elderly, Huntington's chorea and severe tics — start 25 mg/day and titrate.",
    cautionTitle: "QT prolongation and NMS",
    caution: "Tiapride prolongs the QT interval in a dose-dependent way, increasing the risk of serious ventricular arrhythmias, notably torsades de pointes. In unexplained hyperthermia treatment must be stopped, as it may be a sign of neuroleptic malignant syndrome [EU-SmPC, translated].",
    adult: [{ ind: "Agitation", text: "25 mg/day → 200–300 mg/day ≤ 4 wk; chorea/tics 300–800 mg/day.", calc: ["adult"] }],
    child: [{ ind: "Tics > 6 y", text: "3–6 mg/kg/day (usual 100–150 mg).", calc: ["child"] }] }
});

})();
(function(){ const B = {};
  Object.entries(B).forEach(([id,b]) => { if (window.FDB && window.FDB[id] && !((window.FDB[id].brands||{}).IN||[]).length) window.FDB[id].brands = b; }); })();
