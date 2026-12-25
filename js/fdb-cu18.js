/* Clinical Disease Guide — Drug monograph database, batch CU-18 (10 Dec 2026): nitrazepam, procyclidine, levomepromazine, flupentixol, sodium picosulfate, docusate.
   Common drugs, priority list. Sources: UK SmPCs (eMC).
   Same rules as js/fdb-a2.js. Uses FDB_M from js/fdb-a2.js (must load after it). */
(function () { // CU-18 scope
const NEML_SRC = ["BT-NEML", "National Essential Medicines List 2025 — Ministry of Health, Bhutan", ""];
const ISMP_SRC = ["ISMP", "ISMP list of high-alert medications in acute care settings — ISMP/ECRI", "https://home.ecri.org/blogs/guidance-insights-tools/high-alert-medications-in-acute-care-settings"];
const CU_DM = id => "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=" + id;
const notBT = (alt) => ({ neml: "Not on the Bhutan NEML 2025 [BT-NEML]." + (alt ? " " + alt : ""), strengths: "Not available through the Bhutan formulary.", stg: "Not in Bhutan STG 2024 [BT-STG]." });
const LD = "Animal LD50: Not established in primary source. [NEP]";
const ADULT = { min_age_months: 216, max_age_months: null, min_weight_kg: null, max_weight_kg: null };
const pop = (a, b, w1, w2) => ({ min_age_months: a, max_age_months: b, min_weight_kg: w1, max_weight_kg: w2 });
FDB_M("nitrazepam", {
  inn: "Nitrazepam", atc: "N05CD02", cls: "Long-acting benzodiazepine hypnotic",
  linked: ["temazepam", "diazepam", "zolpidem", "flumazenil"],
  forms: ["Tablets 5 mg (Mogadon) [UK-SmPC]."],
  moa: "Benzodiazepine: enhances GABA-A inhibition, causing sedation and sleep [UNVERIFIED-KNOWLEDGE].",
  pk: ["Bioavailability about 80%; peak within 2 h [UK-SmPC].", "Plasma half-life about 30 h (about 40 h in the elderly) — hangover sedation [UK-SmPC]."],
  ind: { adult: ["Short-term treatment of severe, disabling insomnia where daytime sedation is acceptable [UK-SmPC]."], paed: ["Contraindicated in children [UK-SmPC]."] },
  adult: [["Insomnia", "5 mg at bedtime; increase to 10 mg if needed [UK-SmPC]."], ["Elderly or debilitated; kidney or liver impairment", "No more than half the usual dose; max 5 mg if organic brain changes [UK-SmPC]."], ["Duration", "As short as possible — a few days to 2 weeks, preferably intermittent; agree an end plan before starting [UK-SmPC]."]],
  paed: { tiers: ["Contraindicated [UK-SmPC]."], transition: "Adults only.", calcNote: "Fixed bedtime dose." },
  adj: { renal: "Reduce dose (half dose in renal impairment) [UK-SmPC].", hepatic: "Half dose; contraindicated in severe hepatic insufficiency [UK-SmPC].", pregnancy: "Crosses the placenta (fetal:maternal ratio 0.6–0.9) [UK-SmPC].", lactation: "Present in breast milk [UK-SmPC].", other: "With opioids: sedation, respiratory depression, coma and death — only if no alternative [UK-SmPC]." },
  tox: { human: "Drowsiness, confusion, dysarthria; severe: ataxia, hypotonia, hypotension, respiratory depression, rarely coma; life-threatening mainly with other CNS depressants or alcohol [UK-SmPC].", animal: LD, manage: "Activated charcoal within 1 h if airway safe; supportive; flumazenil only with caution [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Severe respiratory insufficiency; sleep apnoea; myasthenia gravis; severe hepatic insufficiency [UK-SmPC].", "Phobic or obsessional states, chronic psychosis [UK-SmPC].", "Children [UK-SmPC].", "Benzodiazepine hypersensitivity [UK-SmPC]."],
  ae: { common: ["Drowsiness, reduced alertness, headache, dizziness, diplopia, numbed emotions, confusion [UK-SmPC]."], serious: ["Dependence and withdrawal/rebound insomnia [UK-SmPC]", "Respiratory depression [UK-SmPC]", "Amnesia; falls in the elderly [UK-SmPC]"] },
  monitor: ["Next-day sedation, falls, dependence; taper on stopping [UK-SmPC]."],
  local: notBT("Diazepam and lorazepam tablets are the NEML benzodiazepines [BT-NEML]."),
  calc: [
    { drug: "nitrazepam", indication_id: "adult", label: "Insomnia — 5 mg at bedtime (max 10 mg)", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 5, unit: "mg", per: "dose" }, interval_h: 24, caps: { max_single: 10, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "tablet", strength: 5, unit: "mg" }], rounding: "1 tablet",
      flags: ["Elderly / kidney / liver: half dose", "Max 2 weeks; plan to stop", "Avoid with opioids"], sources: ["UK-SmPC"] }
  ],
  sources: [["UK-SmPC", "Mogadon 5 mg tablets (nitrazepam) — SmPC, revised Nov 2025 (electronic medicines compendium)", "https://www.medicines.org.uk/emc/product/3901/smpc"], NEML_SRC],
  dose: { tagline: "Long-acting benzodiazepine hypnotic — 5 mg at bedtime (10 mg max), short courses only.",
    adult: [{ ind: "Insomnia", text: "5–10 mg at bedtime.", calc: ["adult"] }],
    child: [{ ind: "—", text: "Contraindicated." }] }
});

FDB_M("procyclidine", {
  inn: "Procyclidine", atc: "N04AA04", cls: "Antimuscarinic antiparkinsonian",
  linked: ["benztropine", "trihexyphenidyl", "levodopa"],
  forms: ["Tablets 5 mg (can be halved) [UK-SmPC]."],
  moa: "Central antimuscarinic: restores dopamine–acetylcholine balance in the striatum [UNVERIFIED-KNOWLEDGE].",
  pk: ["Bioavailability 75%; half-life about 12 h (twice-daily dosing possible) [UK-SmPC]."],
  ind: { adult: ["Parkinson's disease [UK-SmPC].", "Drug-induced extrapyramidal symptoms: parkinsonism, acute dystonia, akathisia [UK-SmPC]."], paed: ["Not recommended [UK-SmPC]."] },
  adult: [["Parkinson's disease", "2.5 mg three times daily; increase by 2.5–5 mg/day every 2–3 days; usual 15–30 mg/day (up to 60 mg tolerated) [UK-SmPC]."], ["Drug-induced EPS", "2.5 mg three times daily, increasing by 2.5 mg daily; usual 10–30 mg/day; try stopping after 3–4 months [UK-SmPC]."], ["How to take", "With food if better tolerated [UK-SmPC]."]],
  paed: { tiers: ["Not recommended [UK-SmPC]."], transition: "Adults.", calcNote: "Fixed start dose." },
  adj: { other: "Elderly: more anticholinergic effects — lower doses [UK-SmPC]." },
  tox: { human: "Agitation, confusion, sleeplessness up to 24 h, hallucinations, euphoria, fixed dilated pupils, tachycardia; very large doses: CNS depression or coma [UK-SmPC].", animal: LD, manage: "Activated charcoal within 1–2 h; supportive; diazepam for convulsions [UK-SmPC]." },
  contra: ["Untreated urinary retention; closed-angle glaucoma; gastrointestinal obstruction [UK-SmPC].", "Hypersensitivity [UK-SmPC]."],
  ae: { common: ["Dry mouth, constipation, blurred vision, urinary retention [UK-SmPC]."], serious: ["Confusion, hallucinations, psychosis; memory impairment [UK-SmPC]"] },
  monitor: ["Anticholinergic burden in the elderly; periodic trial off treatment [UK-SmPC]."],
  local: notBT("Trihexyphenidyl is the NEML antimuscarinic [BT-NEML]."),
  calc: [
    { drug: "procyclidine", indication_id: "adult", label: "Parkinsonism / drug-induced EPS — start 2.5 mg three times daily", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 2.5, unit: "mg", per: "dose" }, interval_h: 8, caps: { max_daily: 60, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "tablet", strength: 5, unit: "mg" }], rounding: "Half tablet",
      flags: ["Titrate every 2–3 days", "Usual 10–30 mg/day"], sources: ["UK-SmPC"] }
  ],
  sources: [["UK-SmPC", "Kemadrin 5 mg tablets (procyclidine) — SmPC, revised Feb 2016 (electronic medicines compendium)", "https://www.medicines.org.uk/emc/product/5460/smpc"], NEML_SRC],
  dose: { tagline: "Antimuscarinic for parkinsonism and drug-induced EPS — start 2.5 mg TDS, usual 10–30 mg/day.",
    adult: [{ ind: "Parkinsonism / EPS", text: "2.5 mg TDS, titrate.", calc: ["adult"] }],
    child: [{ ind: "—", text: "Not recommended." }] }
});

FDB_M("levomepromazine", {
  inn: "Levomepromazine (methotrimeprazine)", atc: "N05AA02", cls: "Phenothiazine — sedative antiemetic (palliative care)",
  linked: ["haloperidol", "chlorpromazine", "morphine", "procyclidine"],
  forms: ["Injection 25 mg/mL [UK-SmPC].", "Tablets 25 mg [UK-SmPC]."],
  moa: "Phenothiazine with antiemetic, antihistamine and anti-adrenergic action and strong sedation; little respiratory depression [UK-SmPC].",
  pk: ["Peak 2–3 h; half-life about 30 h [UK-SmPC]."],
  ind: { adult: ["Terminal illness: pain with restlessness or distress, nausea, agitation (with opioids at adjusted doses) [UK-SmPC]."], paed: ["Limited experience; 0.35–3 mg/kg/day where indicated [UK-SmPC]."] },
  adult: [["IM or IV", "12.5–25 mg; IV after dilution with an equal volume of saline [UK-SmPC]."], ["Severe agitation", "Up to 50 mg, repeated every 6–8 h [UK-SmPC]."], ["Syringe driver", "25–200 mg per 24 h SC, diluted with saline; compatible with diamorphine [UK-SmPC]."], ["Oral", "25 mg tablets can replace the injection [UK-SmPC]."]],
  paed: { tiers: ["0.35–3 mg/kg/day (limited experience) [UK-SmPC]."], transition: "Adult dosing from 18 years.", calcNote: "Lower end of the per-kg range." },
  adj: { other: "Potentiates other CNS depressants — adjust opioid doses [UK-SmPC]." },
  tox: { human: "Drowsiness or coma, hypotension, tachycardia, QT changes, ventricular arrhythmia, hypothermia, convulsions, severe dyskinesia [UK-SmPC].", animal: LD, manage: "Raise legs or warmed IV fluids; inotrope if needed; avoid adrenaline and lidocaine; procyclidine 5–10 mg for dystonia [UK-SmPC]." },
  contra: ["With citalopram, escitalopram, hydroxyzine, piperaquine or domperidone [UK-SmPC].", "Hypersensitivity; no absolute contraindication in terminal care [UK-SmPC]."],
  ae: { common: ["Sedation; hyperprolactinaemia [UK-SmPC]."], serious: ["QT prolongation, torsades de pointes [UK-SmPC]", "Neuroleptic malignant syndrome [UK-SmPC]", "Agranulocytosis, leukopenia — check blood count if fever or sore throat [UK-SmPC]", "Thermal dysregulation [UK-SmPC]"] },
  monitor: ["Sedation, blood pressure, temperature; blood count if infection [UK-SmPC]."],
  local: notBT("Haloperidol and chlorpromazine are on NEML [BT-NEML]."),
  calc: [
    { drug: "levomepromazine", indication_id: "adult", label: "Palliative — 12.5–25 mg IM/IV (up to 50 mg every 6–8 h)", route: "IM/IV", population: ADULT,
      basis: "fixed", dose: { value: 25, unit: "mg", per: "dose" }, interval_h: 8, caps: { max_single: 50, max_daily: 200, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "ampoule", strength: 25, unit: "mg/mL" }], rounding: "1 mL", flags: ["Start 12.5 mg if frail", "IV: dilute with equal volume saline", "SC driver 25–200 mg/24 h"], sources: ["UK-SmPC"] },
    { drug: "levomepromazine", indication_id: "child", label: "Child — 0.35 mg/kg/day (range to 3 mg/kg/day)", route: "IM/IV/SC", population: pop(0, 216, null, null),
      basis: "mg_per_kg", dose: { value: 0.35, unit: "mg", per: "day" }, interval_h: 24, divided_doses: 1, caps: { max_daily: 200, unit: "mg" }, weight_basis: "actual",
      formulations: [], rounding: "Specialist palliative care", flags: ["Limited experience in children", "Range 0.35–3 mg/kg/day"], sources: ["UK-SmPC"] }
  ],
  sources: [["UK-SmPC", "Levomepromazine hydrochloride 25 mg/mL injection — SmPC, revised Feb 2023 (electronic medicines compendium)", "https://www.medicines.org.uk/emc/product/3014/smpc"], NEML_SRC],
  dose: { tagline: "Palliative sedative antiemetic — 12.5–25 mg IM/IV, or 25–200 mg/24 h by syringe driver.",
    adult: [{ ind: "Terminal care", text: "12.5–25 mg (to 50 mg) every 6–8 h.", calc: ["adult"] }],
    child: [{ ind: "Palliative", text: "0.35–3 mg/kg/day.", calc: ["child"] }] }
});

FDB_M("flupentixol", {
  inn: "Flupentixol", atc: "N05AF01", cls: "Thioxanthene (low-dose antidepressant; antipsychotic depot)",
  linked: ["haloperidol", "fluphenazine", "amitriptyline"],
  forms: ["Tablets 0.5 mg (Fluanxol) [UK-SmPC].", "1 mg tablets and decanoate depot injection (Depixol, schizophrenia) [UNVERIFIED-KNOWLEDGE]."],
  moa: "Thioxanthene dopamine antagonist; low doses have antidepressant effect [UNVERIFIED-KNOWLEDGE].",
  pk: ["Bioavailability about 55%; peak about 4 h; half-life about 35 h [UK-SmPC]."],
  ind: { adult: ["Symptomatic treatment of depression with or without anxiety (Fluanxol) [UK-SmPC]."], paed: ["Not recommended [UK-SmPC]."] },
  adult: [["Depression", "1 mg each morning; after 1 week may increase to 2 mg; above 2 mg give in divided doses; max 3 mg/day [UK-SmPC]."], ["Older patients", "0.5 mg each morning, then 1 mg; max 1.5 mg/day in divided doses [UK-SmPC]."]],
  paed: { tiers: ["Not recommended [UK-SmPC]."], transition: "Adults.", calcNote: "Fixed morning dose." },
  adj: { renal: "Not studied; increased CNS sensitivity in severe kidney impairment [UK-SmPC].", hepatic: "Not studied [UK-SmPC]." },
  tox: { human: "Somnolence to coma, EPS, convulsions, hypotension, shock, hypo- or hyperthermia; QT prolongation/torsades with cardiac drugs [UK-SmPC].", animal: LD, manage: "Supportive; anticholinergic for EPS; benzodiazepine for agitation or fits; noradrenaline for shock — never adrenaline [UK-SmPC]." },
  contra: ["Severe depression needing ECT or admission; mania or overactive, excitable or agitated states [UK-SmPC].", "Circulatory collapse, depressed consciousness, coma [UK-SmPC].", "Hypersensitivity [UK-SmPC]."],
  ae: { common: ["Extrapyramidal effects early in treatment; sleep disturbance [UK-SmPC]."], serious: ["Suicidal thoughts and behaviour (during or soon after stopping) [UK-SmPC]", "Tardive dyskinesia [UK-SmPC]"] },
  monitor: ["Mood and suicidality; EPS [UK-SmPC]."],
  local: notBT("Fluoxetine and amitriptyline are NEML antidepressants [BT-NEML]."),
  calc: [
    { drug: "flupentixol", indication_id: "adult", label: "Depression — 1 mg each morning (max 3 mg/day)", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 1, unit: "mg", per: "dose" }, interval_h: 24, caps: { max_single: 2, max_daily: 3, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "tablet", strength: 0.5, unit: "mg" }], rounding: "Whole tablets", flags: ["Older adults: start 0.5 mg, max 1.5 mg/day", "Above 2 mg/day: divided doses"], sources: ["UK-SmPC"] }
  ],
  sources: [["UK-SmPC", "Fluanxol 0.5 mg film-coated tablets (flupentixol) — SmPC, Lundbeck, revised Jan 2021 (electronic medicines compendium)", "https://www.medicines.org.uk/emc/product/998/smpc"], NEML_SRC],
  dose: { tagline: "Low-dose thioxanthene for depression — 1 mg each morning, up to 3 mg/day.",
    adult: [{ ind: "Depression", text: "1 mg mane → 2 mg (max 3 mg/day).", calc: ["adult"] }],
    child: [{ ind: "—", text: "Not recommended." }] }
});

FDB_M("sodium-picosulfate", {
  inn: "Sodium picosulfate", atc: "A06AB08", cls: "Stimulant laxative",
  linked: ["bisacodyl", "senna", "lactulose", "macrogol"],
  forms: ["Oral liquid 5 mg/5 mL [UK-SmPC].", "Bowel-prep sachets with magnesium citrate (Picolax, CitraFleet) [UK-SmPC]."],
  moa: "Prodrug split by colonic bacteria to BHPM, which stimulates the colon and causes water secretion [UK-SmPC].",
  pk: ["Not absorbed before the colon; acts in 6–12 h [UK-SmPC]."],
  ind: { adult: ["Short-term relief of occasional constipation [UK-SmPC]."], paed: ["12 years and over (this product) [UK-SmPC]."] },
  adult: [["Constipation", "5–10 mg (5–10 mL) at night for a morning motion; start low; reduce or stop once regular [UK-SmPC]."]],
  paed: { tiers: ["12 years and over: as adults [UK-SmPC].", "Under 12: not with this product [UK-SmPC]."], transition: "Same from 12 years.", calcNote: "Fixed nightly dose." },
  adj: { other: "Bowel-prep sachets have separate dosing and fluid rules [UNVERIFIED-KNOWLEDGE]." },
  tox: { human: "Diarrhoea, cramps, fluid and potassium loss; colonic ischaemia at very high doses; chronic abuse: hypokalaemia, alkalosis, renal calculi [UK-SmPC].", animal: LD, manage: "Replace fluid and electrolytes (especially in elderly and young); antispasmodic may help [UK-SmPC]." },
  contra: ["Ileus or obstruction; acute surgical abdomen; acute inflammatory bowel disease; severe dehydration [UK-SmPC].", "Severe renal impairment (CrCl under 30 mL/min — magnesium accumulates); bowel perforation; toxic colitis or toxic megacolon; gastric retention [FDA].", "Hypersensitivity [UK-SmPC]."],
  ae: { common: ["Abdominal discomfort, diarrhoea [UNVERIFIED-KNOWLEDGE]."], serious: ["Dehydration and electrolyte loss [UK-SmPC]"] },
  monitor: ["Avoid prolonged daily use without a cause found [UNVERIFIED-KNOWLEDGE]."],
  local: notBT("Senna is the NEML stimulant laxative [BT-NEML]."),
  calc: [
    { drug: "sodium-picosulfate", indication_id: "adult", label: "Constipation — 5 mg at night (max 10 mg), 12 y +", route: "PO", population: pop(144, null, null, null),
      basis: "fixed", dose: { value: 5, unit: "mg", per: "dose" }, interval_h: 24, caps: { max_single: 10, max_daily: 10, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "liquid", strength: 1, unit: "mg/mL" }], rounding: "5–10 mL", flags: ["At night", "Short term"], sources: ["UK-SmPC"] }
  ],
  sources: [["UK-SmPC", "Dulcolax Twelve Plus Pico Liquid (sodium picosulfate 5 mg/5 mL) — SmPC, revised Nov 2021 (electronic medicines compendium)", "https://www.medicines.org.uk/emc/product/905/smpc"], NEML_SRC],
  dose: { tagline: "Stimulant laxative — 5–10 mg at night, works by morning.",
    adult: [{ ind: "Constipation", text: "5–10 mg at night.", calc: ["adult"] }],
    child: [{ ind: "≥ 12 years", text: "As adults.", calc: ["adult"] }] }
});

FDB_M("docusate-sodium", {
  inn: "Docusate sodium", atc: "A06AA02", cls: "Stool softener (surfactant laxative)",
  linked: ["lactulose", "macrogol", "senna"],
  forms: ["Capsules 100 mg (Dioctyl) [UK-SmPC]."],
  moa: "Surfactant that lets water into the stool, softening it [UNVERIFIED-KNOWLEDGE].",
  pk: ["Acts in the gut; some absorption and biliary excretion; may increase absorption of other drugs [UK-SmPC]."],
  ind: { adult: ["Chronic constipation, haemorrhoids or fissure (soften stools, reduce straining) [UK-SmPC].", "Adjunct in abdominal radiology [UK-SmPC]."], paed: ["Not established 0–11 years [UK-SmPC]."] },
  adult: [["Constipation", "Up to 500 mg daily in divided doses; start high and reduce as it improves [UK-SmPC]."], ["Barium meal", "400 mg with the meal [UK-SmPC]."]],
  paed: { tiers: ["By mouth: under 3 years 10–40 mg/day; 3–6 years 20–60 mg/day; 6–12 years 40–150 mg/day, in 1–4 doses (Harriet Lane)", "Enema: 2 to under 12 years one 100 mg or 283 mg mini-enema once daily (Harriet Lane)"], transition: "Adult dosing from 12 years.", calcNote: "Fixed divided doses." },
  adj: { other: "Elderly: as adults [UK-SmPC]." },
  tox: { human: "Rarely water and electrolyte loss [UK-SmPC].", animal: LD, manage: "Oral fluids; replace electrolytes [UK-SmPC]." },
  contra: ["Abdominal pain, nausea, vomiting or intestinal obstruction [UK-SmPC].", "Hypersensitivity [UK-SmPC]."],
  ae: { common: ["Rare diarrhoea, nausea, abdominal cramps; rash [UK-SmPC]."], serious: [] },
  monitor: ["Bowel response [UNVERIFIED-KNOWLEDGE]."],
  local: notBT("Lactulose, senna and glycerin suppositories are the NEML laxatives [BT-NEML]."),
  calc: [
    { drug: "docusate-sodium", indication_id: "adult", label: "Constipation — 100–200 mg up to three times daily (max 500 mg/day)", route: "PO", population: pop(144, null, null, null),
      basis: "fixed", dose: { value: 100, unit: "mg", per: "dose" }, interval_h: 8, caps: { max_daily: 500, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "capsule", strength: 100, unit: "mg", whole: true }], rounding: "Whole capsules", flags: ["Start higher, reduce as stools soften", "Max 500 mg/day"], sources: ["UK-SmPC"] }
  ],
  sources: [["Harriet Lane", "The Harriet Lane Handbook, 23rd ed. (Johns Hopkins Hospital; Elsevier 2023) — Chapter 30 Formulary and Chapter 31 Drugs in Kidney Failure; children's doses checked Dec 2026", ""], ["UK-SmPC", "Dioctyl 100 mg capsules (docusate sodium) — SmPC, revised Aug 2023 (electronic medicines compendium)", "https://www.medicines.org.uk/emc/product/6218/smpc"], NEML_SRC],
  dose: { tagline: "Stool softener — up to 500 mg/day in divided doses.",
    adult: [{ ind: "Constipation", text: "Up to 500 mg/day divided.", calc: ["adult"] }],
    child: [{ ind: "By mouth", text: "Under 3 y 10–40, 3–6 y 20–60, 6–12 y 40–150 mg/day (Harriet Lane)." }, { ind: "Mini-enema, 2–11 years", text: "One 100 or 283 mg enema once daily (Harriet Lane)." }] }
});


})();
/* Brands (PharmEasy India, MedEx Bangladesh), 2026-12-09 */
(function(){ const B = {"nitrazepam":{"IN":[["Nitrozun","Nusearch Organic","Nitrozun 10Mg Strip Of 10 Tablets"],["Nitram","Lifecare Neuro Products Ltd","Nitram 10Mg Strip Of 10 Tablets"],["Nzm","Zenith Healthcare Ltd","Nzm 10Mg Strip Of 10 Tablets"]],"BD":[["Epam","Opsonin Pharma Ltd","5 mg"],["Noctin","Ambee Pharmaceuticals PLC","5 mg"]],"src":["https://pharmeasy.in/online-medicine-order/nitrozun-10-mg-tablet-10-3108433","https://pharmeasy.in/online-medicine-order/nitram-10mg-tab-187603","https://pharmeasy.in/online-medicine-order/nzm-10-mg-tablet-10-3108163","https://medex.com.bd/brands/4194/epam-5-mg-tablet","https://medex.com.bd/brands/4195/noctin-5-mg-tablet"]},"procyclidine":{"IN":[["Tremadin","Krypton Healthcare Pvt Ltd","Tremadin 5Mg Strip Of 10 Tablets"],["Dinace","Quince Lifesciences Pvt Ltd","Dinace 2.5Mg Strip Of 10 Tablets"],["Modin","Mova Pharmaceuticals Pvt Ltd","Modin 2.5Mg Strip Of 10 Tablets"]],"BD":[["Cyclid","Incepta Pharmaceuticals Ltd","5 mg"],["Extranil","General Pharmaceuticals Ltd","5 mg"],["Kdrin","Opsonin Pharma Ltd","5 mg"]],"src":["https://pharmeasy.in/online-medicine-order/tremadin-5mg-tablet-16032","https://pharmeasy.in/online-medicine-order/dinace-2-5-strip-of-10-tablets-177257","https://pharmeasy.in/online-medicine-order/modin-2-5mg-tablet-20308","https://medex.com.bd/brands/5131/cyclid-5-mg-tablet","https://medex.com.bd/brands/5133/extranil-5-mg-tablet","https://medex.com.bd/brands/5135/kdrin-5-mg-tablet"]}};
  Object.entries(B).forEach(([id,b]) => { if (window.FDB && window.FDB[id] && !((window.FDB[id].brands||{}).IN||[]).length) window.FDB[id].brands = b; }); })();
