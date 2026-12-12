/* Clinical Disease Guide — Drug monograph database, batch FX-80 (12 Dec 2026): melperone, mesterolone, naftidrofuryl, mizolastine, isoconazole.
   No US or UK labels exist. Sources: German, Spanish, Romanian, Irish and EU labels (translated where marked, tag EU-SmPC).
   Research copies in _work/research/intl2/. Same rules as js/fdb-a2.js. Uses FDB_M from js/fdb-a2.js (must load after it). */
(function () { // FX-80 scope
const NEML_SRC = ["BT-NEML", "National Essential Medicines List 2025 — Ministry of Health, Bhutan", ""];
const notBT = (alt) => ({ neml: "Not on the Bhutan NEML 2025 [BT-NEML]." + (alt ? " " + alt : ""), strengths: "Not available through the Bhutan formulary.", stg: "Not in Bhutan STG 2024 [BT-STG]." });
const LD = "Animal LD50: Not established in primary source. [NEP]";
const pop = (a, b, w1, w2) => ({ min_age_months: a, max_age_months: b, min_weight_kg: w1, max_weight_kg: w2 });
const ADULT = pop(216, null, null, null);
const EU = (t, url, rev) => ["EU-SmPC", t + " — " + rev, url];
const FI = "Fachinfo-Service (Germany)";

FDB_M("melperone", {
  inn: "Melperone (hydrochloride)", atc: "N05AD03", cls: "Low-potency butyrophenone antipsychotic",
  linked: ["haloperidol", "quetiapine"],
  forms: ["Film-coated tablets 25, 50, 100 mg; oral solution 25 mg/5 mL [EU-SmPC]."],
  moa: "Butyrophenone dopamine antagonist with mainly sedative, low-potency antipsychotic action [UNVERIFIED-KNOWLEDGE].",
  pk: ["Antipsychotic effects sometimes only after 2–3 weeks [EU-SmPC]."],
  ind: { adult: ["Sleep disturbance, confusion, psychomotor restlessness and agitation — especially in geriatric and psychiatric patients, psychoses, oligophrenia, organic dementia, psychoneuroses (when tranquillisers cannot be used) and alcohol disease [EU-SmPC]."], paed: ["Contraindicated under 12 years [EU-SmPC]."] },
  adult: [["Mild sedation / anxiolysis", "25–75 mg a day in divided doses [EU-SmPC]."], ["Restless, confused patients", "50–100 mg a day initially; up to 200 mg a day over several days [EU-SmPC]."], ["Severe agitation, aggression, delusions, hallucinations", "Up to 400 mg a day [EU-SmPC]."], ["How", "Divide the daily dose, after meals and at bedtime (larger evening dose for sedation); not with coffee, tea or milk. Elderly: often a low dose suffices [EU-SmPC]."]],
  paed: { tiers: ["Under 12 years: contraindicated [EU-SmPC]."], transition: "Adult dosing from 12 [UNVERIFIED-KNOWLEDGE].", calcNote: "Fixed-dose calculator (elderly starting dose)." },
  adj: { renal: "Dose cautiously; check function regularly [EU-SmPC].", hepatic: "Severe hepatic insufficiency: contraindicated; otherwise dose cautiously [EU-SmPC].", other: "Lithium: keep both doses as low as possible; QT-prolonging or hypokalaemia-causing drugs; CNS depressants and alcohol add sedation [EU-SmPC]." },
  tox: { human: "Sedation, hypotension, arrhythmia, extrapyramidal effects [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "Supportive; ECG monitoring [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Hypersensitivity to melperone or other butyrophenones (solution: parabens); acute intoxication or coma from alcohol, opiates, hypnotics or CNS depressants; severe hepatic insufficiency; history of neuroleptic malignant syndrome; children under 12 [EU-SmPC]."],
  ae: { common: ["Sedation, orthostatic hypotension [UNVERIFIED-KNOWLEDGE]."], serious: ["QT prolongation, arrhythmia [EU-SmPC]", "Neuroleptic malignant syndrome [EU-SmPC]", "Tardive dyskinesia (isolated reports) [EU-SmPC]", "Leukopenia, thrombocytopenia [EU-SmPC]", "Higher mortality and stroke risk in elderly people with dementia [EU-SmPC]"] },
  monitor: ["ECG, potassium; caution with cardiac disease, bradycardia, congenital long QT [EU-SmPC].", "Blood count; BP (orthostasis) [EU-SmPC].", "Continue antiepileptics in epilepsy [EU-SmPC]."],
  local: notBT("Haloperidol (low dose) or quetiapine are usual alternatives for delirium/agitation [UNVERIFIED-KNOWLEDGE]."),
  calc: [
    { drug: "melperone", indication_id: "adult", label: "Agitation / confusion (incl. elderly) — 25 mg up to three times daily to start (adult)", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 25, unit: "mg", per: "dose" }, interval_h: 8, caps: { max_single: 200, max_daily: 400, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "tablet", strength: 25, unit: "mg" }, { form: "oral solution", strength: 5, unit: "mg/mL" }], rounding: "Whole tablet", flags: ["Elderly with dementia: higher mortality and stroke risk", "QT prolongation — check ECG and potassium"], sources: ["EU-SmPC"] }
  ],
  sources: [EU("Melperon-ratiopharm Filmtabletten / Lösung (Germany) — Fachinformation, translated from German", "https://fachinfo.de/pdf/003931", "Oct 2020 (" + FI + ")"), NEML_SRC],
  dose: { tagline: "Sedating butyrophenone used in Germany for elderly confusion, agitation and sleep disturbance — 25–100 mg a day, up to 400 mg.",
    cautionTitle: "Elderly with dementia",
    caution: "Data from two large observational studies showed that elderly people with dementia treated with conventional (typical) antipsychotics have a slightly increased risk of death compared with those not treated with antipsychotics. In patients with dementia treated with some atypical antipsychotics an approximately three-fold increased risk of cerebrovascular adverse events was observed [EU-SmPC, translated].",
    adult: [{ ind: "Agitation / confusion", text: "25–75 mg/day mild; 50–200 mg/day; max 400 mg.", calc: ["adult"] }],
    child: [{ ind: "< 12 y", text: "Contraindicated." }] }
});

FDB_M("mesterolone", {
  inn: "Mesterolone", atc: "G03BB01", cls: "Oral androgen (5α-dihydrotestosterone derivative)",
  linked: ["testosterone"],
  forms: ["Tablets 25 mg (Proviron) [EU-SmPC]."],
  moa: "Oral androgen [EU-SmPC].",
  pk: ["Not detailed here [NEP]."],
  ind: { adult: ["Replacement therapy in adult men with androgen deficiency or male infertility associated with hypogonadism [EU-SmPC]."], paed: ["Not indicated under 18 [EU-SmPC]."] },
  adult: [["Before starting", "Confirm androgen deficiency clinically and with 2 separate testosterone measurements; exclude other causes [EU-SmPC]."], ["Start", "75–100 mg a day in 3–4 doses for several months [EU-SmPC]."], ["Maintenance", "50–75 mg a day in 2–3 doses; check serum testosterone regularly [EU-SmPC]."]],
  paed: { tiers: ["Not indicated under 18 [EU-SmPC]."], transition: "Adult men only.", calcNote: "Fixed-dose calculator." },
  adj: { hepatic: "Not studied; contraindicated with current or past liver tumours [EU-SmPC].", renal: "Not studied [EU-SmPC].", preg: "Contraindicated in women [EU-SmPC]." },
  tox: { human: "Not detailed here [NEP].", animal: LD, manage: "Supportive [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Hypersensitivity; androgen-dependent prostate cancer or PSA > 4 ng/mL; benign prostatic hyperplasia; past or present liver tumours; male breast cancer; women [EU-SmPC]."],
  ae: { common: ["Frequency unknown: abdominal pain, acne, alopecia, headache, increased erections [EU-SmPC]."], serious: ["Benign and malignant liver tumours with intra-abdominal bleeding [EU-SmPC]", "Priapism [EU-SmPC]", "Abuse with serious cardiovascular, hepatic and psychiatric harm [EU-SmPC]"] },
  monitor: ["Regular prostate examination [EU-SmPC].", "Serum testosterone; liver (upper abdominal pain, hepatomegaly) [EU-SmPC].", "Positive doping tests [EU-SmPC]."],
  local: notBT("Testosterone injection is the usual androgen replacement [UNVERIFIED-KNOWLEDGE]."),
  calc: [
    { drug: "mesterolone", indication_id: "start", label: "Male hypogonadism — 25 mg three to four times daily to start (adult men)", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 25, unit: "mg", per: "dose" }, interval_h: 8, caps: { max_single: 25, max_daily: 100, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "tablet", strength: 25, unit: "mg" }], rounding: "Whole tablet", flags: ["Men only — contraindicated in women", "Prostate checks; no liver tumours"], sources: ["EU-SmPC"] }
  ],
  sources: [EU("Proviron 25 mg comprimidos (Spain, AEMPS ficha técnica 48881) — translated from Spanish", "https://cima.aemps.es/cima/pdfs/ft/48881/FT_48881.pdf", "Spanish Agency of Medicines (CIMA)"), NEML_SRC],
  dose: { tagline: "Oral androgen for confirmed male hypogonadism — 75–100 mg a day to start, then 50–75 mg.",
    cautionTitle: "Abuse and liver tumours",
    caution: "Mesterolone has been abused, usually together with other anabolic androgenic steroids; this carries serious health risks (e.g. cardiovascular events, sometimes fatal, hepatic and/or psychiatric events and dependence) and should be discouraged. Rarely benign, and very rarely malignant, liver tumours have been seen after hormonal substances like this one, in isolated cases causing life-threatening intra-abdominal bleeding [EU-SmPC, translated].",
    adult: [{ ind: "Hypogonadism (men)", text: "75–100 mg/day in 3–4 doses → 50–75 mg/day.", calc: ["start"] }],
    child: [{ ind: "< 18 y", text: "Not indicated." }] }
});

FDB_M("naftidrofuryl", {
  inn: "Naftidrofuryl (oxalate)", atc: "C04AX21", cls: "Peripheral vasodilator (5-HT2 antagonist)",
  linked: ["cilostazol", "pentoxifylline"],
  forms: ["Capsules 100 mg naftidrofuryl hydrogen oxalate (81 mg base; Praxilene — withdrawn in Ireland 2026, discontinued on UK eMC) [EU-SmPC]."],
  moa: "Blocks 5-HT2 receptors, countering serotonin vasoconstriction and platelet aggregation [EU-SmPC].",
  pk: ["Not detailed here [NEP]."],
  ind: { adult: ["Peripheral vascular disease with intermittent claudication and cold extremities; not for advanced disease such as rest pain [EU-SmPC]."], paed: ["Not indicated in children [EU-SmPC]."] },
  adult: [["Claudication", "100–200 mg three times daily, swallowed whole during meals with at least a glass of water [EU-SmPC]."]],
  paed: { tiers: ["Not indicated [EU-SmPC]."], transition: "Adults.", calcNote: "Fixed-dose calculator." },
  adj: { renal: "Caution [EU-SmPC].", hepatic: "Caution; stop if liver damage suspected [EU-SmPC].", preg: "Not advisable in pregnancy; not while breast-feeding [EU-SmPC].", other: "Antihypertensive doses may need adjusting [EU-SmPC]." },
  tox: { human: "Depressed cardiac conduction, convulsions, confusion [EU-SmPC].", animal: LD, manage: "Gastric lavage, charcoal; monitor heart and breathing; pacing or isoprenaline in severe cases; diazepam for convulsions [EU-SmPC]." },
  contra: ["Hypersensitivity; history of hyperoxaluria or recurrent calcium-containing kidney stones [EU-SmPC]."],
  ae: { common: ["Uncommon: diarrhoea, nausea, vomiting, epigastric pain, rash [EU-SmPC]."], serious: ["Oesophagitis if taken without water at bedtime [EU-SmPC]", "Rare liver damage [EU-SmPC]", "Very rare calcium oxalate kidney stones [EU-SmPC]"] },
  monitor: ["Fluid intake (oxalate stones); liver symptoms [EU-SmPC].", "Review benefit after 3–6 months [UNVERIFIED-KNOWLEDGE]."],
  local: notBT("Cilostazol or supervised exercise are usual options for claudication [UNVERIFIED-KNOWLEDGE]."),
  calc: [
    { drug: "naftidrofuryl", indication_id: "adult", label: "Intermittent claudication — 200 mg three times daily (adult)", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 200, unit: "mg", per: "dose" }, interval_h: 8, caps: { max_single: 200, max_daily: 600, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "capsule", strength: 100, unit: "mg" }], rounding: "Whole capsules (1–2)", flags: ["With meals and a full glass of water — never dry at bedtime", "Not with kidney-stone or hyperoxaluria history"], sources: ["EU-SmPC"] }
  ],
  sources: [EU("Praxilene 100 mg Capsules (Ireland) — SmPC", "https://assets.hpra.ie/products/Human/30645/Licence_PA2286-003-001_16062021102839.pdf", "16 Jun 2021 (HPRA)"), NEML_SRC],
  dose: { tagline: "5-HT2-blocking vasodilator for intermittent claudication — 100–200 mg three times daily with meals.",
    cautionTitle: "Oesophagitis and stones",
    caution: "The administration of Praxilene without liquid before going to bed may cause local oesophagitis. Therefore, it is essential to always take the capsule with a sufficient amount of water. In view of the oxalate content of each capsule, a sufficient amount of liquid should be taken during treatment to maintain an adequate level of diuresis and avoid the development of calcium oxalate kidney stones [EU-SmPC].",
    adult: [{ ind: "Claudication", text: "100–200 mg TDS.", calc: ["adult"] }],
    child: [{ ind: "—", text: "Not indicated." }] }
});

FDB_M("mizolastine", {
  inn: "Mizolastine", atc: "R06AX25", cls: "Second-generation H1 antihistamine",
  linked: ["cetirizine", "loratadine", "fexofenadine"],
  forms: ["Modified-release tablets 10 mg (Mizollen; now discontinued in several countries) [EU-SmPC]."],
  moa: "Long-acting H1 antagonist [EU-SmPC].",
  pk: ["High bioavailability; mainly glucuronidated, partly CYP3A4 [EU-SmPC]."],
  ind: { adult: ["Seasonal and perennial allergic rhinoconjunctivitis; urticaria [EU-SmPC]."], paed: ["From 12 years [EU-SmPC]."] },
  adult: [["Adults, elderly and children ≥ 12 y", "10 mg once daily [EU-SmPC]."]],
  paed: { tiers: ["≥ 12 years: 10 mg once daily [EU-SmPC].", "< 12 years: not established [NEP]."], transition: "Same dose from 12.", calcNote: "Fixed-dose calculator." },
  adj: { hepatic: "Severe hepatic impairment: contraindicated [EU-SmPC].", preg: "Avoid in pregnancy, especially first trimester; not recommended while breast-feeding [EU-SmPC].", other: "Contraindicated with macrolides and systemic imidazole antifungals and with QT-prolonging drugs (class I and III antiarrhythmics); caution with cimetidine, ciclosporin, nifedipine [EU-SmPC]." },
  tox: { human: "Not detailed here [NEP].", animal: LD, manage: "Supportive with ECG monitoring [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Hypersensitivity; with macrolide antibiotics or systemic imidazole antifungals; severe hepatic impairment; clinically significant heart disease or symptomatic arrhythmia history; known or suspected QT prolongation or electrolyte disturbance (especially hypokalaemia); clinically relevant bradycardia; QT-prolonging drugs [EU-SmPC]."],
  ae: { common: ["Drowsiness/fatigue, increased appetite and weight gain, dry mouth, diarrhoea, dyspepsia, headache [EU-SmPC]."], serious: ["QT prolongation (moderate) [EU-SmPC]", "Rarely hypotension, anxiety, depression, low white count, raised liver enzymes [EU-SmPC]"] },
  monitor: ["Elderly: more sensitive to sedation and repolarisation effects [EU-SmPC]."],
  local: notBT("Cetirizine or loratadine are NEML-type alternatives [UNVERIFIED-KNOWLEDGE]."),
  calc: [
    { drug: "mizolastine", indication_id: "adult", label: "Allergic rhinitis / urticaria — 10 mg once daily (≥ 12 y)", route: "PO", population: pop(144, null, null, null),
      basis: "fixed", dose: { value: 10, unit: "mg", per: "dose" }, interval_h: 24, caps: { max_single: 10, max_daily: 10, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "modified-release tablet", strength: 10, unit: "mg" }], rounding: "Whole tablet", flags: ["Not with macrolides, azole antifungals or QT-prolonging drugs", "Not with heart disease or hypokalaemia"], sources: ["EU-SmPC"] }
  ],
  sources: [EU("Mizollen 10 mg (EU community register, SmPC annex 1997) — translated from German", "https://ec.europa.eu/health/documents/community-register/1997/199704013096/anx_3096_de.pdf", "European Commission, 1997 (old text)"), NEML_SRC],
  dose: { tagline: "Once-daily non-sedating antihistamine with QT restrictions — 10 mg a day from 12 years.",
    cautionTitle: "QT prolongation",
    caution: "Contraindicated with macrolide antibiotics and systemic imidazole antifungals, in clinically manifest heart disease or symptomatic arrhythmias, in known or suspected QT prolongation or electrolyte disturbance (especially hypokalaemia), clinically relevant bradycardia, and with drugs known to prolong the QT interval such as class I and class III antiarrhythmics [EU-SmPC, translated].",
    adult: [{ ind: "Rhinitis / urticaria", text: "10 mg OD.", calc: ["adult"] }],
    child: [{ ind: "≥ 12 y", text: "10 mg OD." }] }
});

FDB_M("isoconazole", {
  inn: "Isoconazole (nitrate)", atc: "D01AC05 G01AF07", cls: "Topical imidazole antifungal",
  linked: ["clotrimazole", "miconazole", "econazole"],
  forms: ["Cream 1% (Travogen); vaginal tablets 600 mg (Gyno-Travogen); with diflucortolone (Travocort) [EU-SmPC]."],
  moa: "Imidazole inhibiting fungal ergosterol synthesis [UNVERIFIED-KNOWLEDGE].",
  pk: ["Topical; minimal absorption [UNVERIFIED-KNOWLEDGE]."],
  ind: { adult: ["Superficial fungal skin infections: tinea pedis and manuum, tinea cruris, genital fungal infections; erythrasma [EU-SmPC]."], paed: ["No dose adjustment for infants, children and adolescents [EU-SmPC]."] },
  adult: [["Cream", "Apply once daily for 2–3 weeks (4 weeks in resistant infections, especially between the toes); continue at least 2 weeks after clinical cure [EU-SmPC]."]],
  paed: { tiers: ["Same as adults [EU-SmPC]."], transition: "—", calcNote: "Topical — no calculator." },
  adj: { preg: "No signal of teratogenic risk; breast-feeding mothers should not apply to the nipples [EU-SmPC]." },
  tox: { human: "Not relevant topically [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "—" },
  contra: ["Hypersensitivity to isoconazole nitrate or excipients [EU-SmPC]."],
  ae: { common: ["Local irritation, burning, itching [UNVERIFIED-KNOWLEDGE]."], serious: ["Allergic contact dermatitis (cetostearyl alcohol) [EU-SmPC]"] },
  monitor: ["Keep away from eyes; genital use can damage latex condoms/diaphragms [EU-SmPC]."],
  local: notBT("Clotrimazole or miconazole cream are the NEML alternatives [UNVERIFIED-KNOWLEDGE]."),
  calc: [],
  sources: [EU("Travogen 10 mg/g cremă (Romania, ANMDMR RCP 13120) — translated from Romanian", "https://www.anm.ro/_/_RCP/RCP_13120_09.04.20.pdf", "Apr 2020 (ANMDMR)"), NEML_SRC],
  dose: { tagline: "Once-daily imidazole cream for tinea and erythrasma — 2–3 weeks plus 2 weeks after cure.",
    cautionTitle: "Latex and eyes",
    caution: "When applied to the face, the cream must not come into contact with the eyes. When used in the genital area, the excipients liquid paraffin and white soft paraffin can damage latex products used at the same time as barrier methods, such as condoms and diaphragms, reducing their effectiveness [EU-SmPC, translated].",
    adult: [{ ind: "Tinea / erythrasma", text: "Once daily 2–4 weeks." }],
    child: [{ ind: "All ages", text: "Same as adults." }] }
});

})();
/* Brands — not yet checked for this batch; left empty */
(function(){ const B = {};
  Object.entries(B).forEach(([id,b]) => { if (window.FDB && window.FDB[id] && !((window.FDB[id].brands||{}).IN||[]).length) window.FDB[id].brands = b; }); })();
