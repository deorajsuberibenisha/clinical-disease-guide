/* Clinical Disease Guide — Drug monograph database, batch FX-89 (12 Dec 2026): valpromide, yohimbine, hymecromone, pipobroman, tixocortol.
   No US or UK labels exist. Sources: German Fachinformation (translated, tag EU-SmPC).
   Research copies in _work/research/intl2/. Same rules as js/fdb-a2.js. Uses FDB_M from js/fdb-a2.js (must load after it). */
(function () { // FX-89 scope
const NEML_SRC = ["BT-NEML", "National Essential Medicines List 2025 — Ministry of Health, Bhutan", ""];
const notBT = (alt) => ({ neml: "Not on the Bhutan NEML 2025 [BT-NEML]." + (alt ? " " + alt : ""), strengths: "Not available through the Bhutan formulary.", stg: "Not in Bhutan STG 2024 [BT-STG]." });
const LD = "Animal LD50: Not established in primary source. [NEP]";
const pop = (a, b, w1, w2) => ({ min_age_months: a, max_age_months: b, min_weight_kg: w1, max_weight_kg: w2 });
const ADULT = pop(216, null, null, null);
const EU = (t, url, rev) => ["EU-SmPC", t + " — " + rev, url];
const FI = "Fachinfo-Service (Germany)";
const BD = "BDPM (France), RCP updated 30/11/2026", BU = id => "https://base-donnees-publique.medicaments.gouv.fr/medicament/" + id + "/extrait";

FDB_M("valpromide", {
  inn: "Valpromide", atc: "N03AG02", cls: "Valproate prodrug (mood stabiliser)",
  linked: ["valproic-acid", "lithium", "carbamazepine", "olanzapine"],
  forms: ["Gastro-resistant film-coated tablets 300 mg (Depamide) [EU-SmPC]."],
  moa: "Converted to valproic acid [EU-SmPC].",
  pk: ["Main metabolite valproic acid; 300 mg valpromide ≈ 250 mg valproate [EU-SmPC]."],
  ind: { adult: ["Manic episodes of bipolar disorder when lithium is contraindicated or not tolerated; continuation in responders [EU-SmPC]."], paed: ["Not recommended under 18 [EU-SmPC]."] },
  adult: [["Start", "900 mg a day of valpromide (= 750 mg valproate); a 24 mg/kg start was also tolerated in trials [EU-SmPC]."], ["Titrate", "Increase as fast as possible to the lowest effective dose; usual 1200–2400 mg a day valpromide [EU-SmPC]."], ["> 45 mg/kg/day", "Monitor closely [EU-SmPC]."], ["Girls and women of childbearing potential", "Only if other treatments fail, under the valproate Pregnancy Prevention Programme, specialist-initiated [EU-SmPC]."]],
  paed: { tiers: ["Not recommended [EU-SmPC]."], transition: "Adults.", calcNote: "Daily-dose division not stated in the RCP — no calculator block." },
  adj: { hepatic: "Acute/chronic hepatitis contraindicated [EU-SmPC].", preg: "CONTRAINDICATED in pregnancy and in women of childbearing potential unless all Pregnancy Prevention Programme conditions are met — malformations and neurodevelopmental disorders [EU-SmPC].", other: "Do not combine with other valproate products; St John's wort contraindicated [EU-SmPC]." },
  tox: { human: "Calm coma, hypotonia, miosis, respiratory depression, metabolic acidosis, hypotension, shock; cerebral oedema reported [EU-SmPC].", animal: LD, manage: "Hospital: gastric emptying if indicated, supportive care [EU-SmPC]." },
  contra: ["Pregnancy; women of childbearing potential outside the PPP; hypersensitivity to valproate/divalproate/valpromide; acute or chronic hepatitis; personal/family history of severe (drug) hepatitis; hepatic porphyria; urea-cycle disorders; uncorrected primary carnitine deficiency; POLG mitochondrial disease; with St John's wort [EU-SmPC]."],
  ae: { common: ["Anaemia, thrombocytopenia [EU-SmPC].", "Tremor, GI upset, weight gain [UNVERIFIED-KNOWLEDGE]."], serious: ["Congenital malformations and neurodevelopmental disorders after in-utero exposure [EU-SmPC]", "Hepatotoxicity, pancreatitis, hyperammonaemia [UNVERIFIED-KNOWLEDGE]"] },
  monitor: ["Pregnancy test and effective contraception per the PPP; annual specialist review [EU-SmPC; annual review UNVERIFIED-KNOWLEDGE].", "LFTs and blood count [UNVERIFIED-KNOWLEDGE]."],
  local: notBT("Sodium valproate (valproic acid) from the NEML — same pregnancy rules [UNVERIFIED-KNOWLEDGE]."),
  calc: [],
  sources: [EU("Depamide 300 mg, comprimé pelliculé gastro-résistant (France) — RCP, translated from French", BU("63737879"), BD), NEML_SRC],
  dose: { tagline: "Valproate prodrug for mania — 900 mg/day start, usual 1200–2400 mg/day; valproate pregnancy rules apply in full.",
    cautionTitle: "Valproate Pregnancy Prevention Programme",
    caution: "Valproate is contraindicated during pregnancy and in women of childbearing potential unless all conditions of the pregnancy prevention programme are met; it must not be used in women of childbearing potential unless other treatments are ineffective or not tolerated, and must be started and supervised by a specialist [EU-SmPC, translated].",
    adult: [{ ind: "Mania", text: "Start 900 mg/day; usual 1200–2400 mg/day." }],
    child: [{ ind: "—", text: "Not recommended." }] }
});

FDB_M("yohimbine", {
  inn: "Yohimbine (hydrochloride)", atc: "G04BE04", cls: "Alpha-2 adrenergic antagonist",
  linked: ["sildenafil", "tadalafil"],
  forms: ["Tablets 5 mg (Yocoral) [EU-SmPC]."],
  moa: "Central and peripheral alpha-2 blockade [UNVERIFIED-KNOWLEDGE].",
  pk: ["Active metabolite 11-OH-yohimbine; highly variable levels [EU-SmPC]."],
  ind: { adult: ["Adjunct treatment of erectile insufficiency (men) [EU-SmPC]."], paed: ["Not indicated under 18 [EU-SmPC]."] },
  adult: [["Usual", "3–4 tablets (15–20 mg) a day in 3 doses; max 20 mg/day [EU-SmPC]."], ["Onset", "2–3 weeks [EU-SmPC]."], ["How", "Away from meals [EU-SmPC]."]],
  paed: { tiers: ["Not indicated [EU-SmPC]."], transition: "Adults.", calcNote: "Fixed-dose calculator." },
  adj: { renal: "Severe contraindicated; mild–moderate caution [EU-SmPC].", hepatic: "Severe contraindicated; mild–moderate caution [EU-SmPC].", preg: "Not indicated in women [EU-SmPC].", other: "Contraindicated with CNS-acting drugs (psychiatric/neurological drugs, some antihypertensives, alcohol) [EU-SmPC]." },
  tox: { human: "0.2–5 g: GI upset, paraesthesia, flushing, anxiety, confusion, seizures, hyper/hypotension, tachycardia, chest pain, AF [EU-SmPC].", animal: LD, manage: "Supportive [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Hypersensitivity; severe hepatic/renal failure; heart disease (coronary disease, tachyarrhythmia); hypertension or hypotension; psychiatric disorders (esp. mood and panic disorder); peptic ulcer; glaucoma; CNS-acting drugs [EU-SmPC]."],
  ae: { common: ["Insomnia, anxiety, agitation, irritability [EU-SmPC]."], serious: ["Agranulocytosis [EU-SmPC]", "Seizure aggravation in epilepsy [EU-SmPC]"] },
  monitor: ["BP and heart rate [UNVERIFIED-KNOWLEDGE]."],
  local: notBT("Sildenafil is the usual option [UNVERIFIED-KNOWLEDGE]."),
  calc: [
    { drug: "yohimbine", indication_id: "adult", label: "Erectile insufficiency — 5 mg three times daily (adult man; max 20 mg/day)", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 5, unit: "mg", per: "dose" }, interval_h: 8, caps: { max_single: 10, max_daily: 20, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "tablet", strength: 5, unit: "mg" }], rounding: "Whole tablet", flags: ["Not in heart disease, hypertension or psychiatric illness"], sources: ["EU-SmPC"] }
  ],
  sources: [EU("Yocoral 5 mg, comprimé (France) — RCP, translated from French", BU("69816276"), BD), NEML_SRC],
  dose: { tagline: "Alpha-2 blocker as an adjunct for erectile insufficiency — 5 mg three to four times daily.",
    cautionTitle: "Contraindications", caution: "Contraindicated in heart disease (notably coronary disease, tachyarrhythmia), hypertension or hypotension, psychiatric disorders (especially mood and panic disorders), peptic ulcer, glaucoma, severe hepatic or renal failure, and with CNS-acting drugs including alcohol [EU-SmPC, translated].",
    adult: [{ ind: "Erectile insufficiency", text: "5 mg TDS (max 20 mg/day).", calc: ["adult"] }],
    child: [{ ind: "—", text: "Not indicated." }] }
});

FDB_M("hymecromone", {
  inn: "Hymecromone", atc: "A05AX02", cls: "Biliary antispasmodic (choleretic)",
  linked: ["drotaverine", "ursodeoxycholic-acid"],
  forms: ["Tablets 400 mg (Cantabiline) [EU-SmPC]."],
  moa: "Spasmolytic on extrahepatic bile ducts [EU-SmPC].",
  pk: ["Not detailed here [NEP]."],
  ind: { adult: ["Symptomatic treatment of dyspeptic pain [EU-SmPC]."], paed: ["Not stated [NEP]."] },
  adult: [["Usual", "400 mg at the start of each main meal [EU-SmPC]."]],
  paed: { tiers: ["Not stated [NEP]."], transition: "Adults.", calcNote: "Fixed-dose calculator (3 main meals assumed as the maximum)." },
  adj: { hepatic: "Severe hepatocellular failure — do not use [EU-SmPC].", preg: "Preferably not prescribed [EU-SmPC]." },
  tox: { human: "None reported [EU-SmPC].", animal: LD, manage: "Supportive [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Hypersensitivity; do not use in biliary obstruction or severe hepatocellular failure; wheat allergy [EU-SmPC]."],
  ae: { common: ["Diarrhoea [EU-SmPC]."], serious: ["Anaphylaxis, angioedema [EU-SmPC]"] },
  monitor: ["Exclude biliary obstruction [EU-SmPC]."],
  local: notBT(),
  calc: [
    { drug: "hymecromone", indication_id: "adult", label: "Dyspeptic pain — 400 mg at the start of each main meal (adult)", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 400, unit: "mg", per: "dose" }, interval_h: 8, caps: { max_single: 400, max_daily: 1200, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "tablet", strength: 400, unit: "mg" }], rounding: "Whole tablet", flags: ["Not in biliary obstruction"], sources: ["EU-SmPC"] }
  ],
  sources: [EU("Cantabiline 400 mg, comprimé (France) — RCP, translated from French", BU("61974317"), BD), NEML_SRC],
  dose: { tagline: "Biliary antispasmodic for dyspeptic pain — 400 mg with main meals.",
    cautionTitle: "Biliary obstruction", caution: "Do not use in biliary obstruction or severe hepatocellular insufficiency [EU-SmPC, translated].",
    adult: [{ ind: "Dyspeptic pain", text: "400 mg with main meals.", calc: ["adult"] }],
    child: [{ ind: "—", text: "Not stated." }] }
});

FDB_M("pipobroman", {
  inn: "Pipobroman", atc: "L01AX02", cls: "Alkylating antineoplastic",
  linked: ["hydroxycarbamide", "ruxolitinib", "busulfan"],
  forms: ["Tablets 25 mg (Vercyte) [EU-SmPC]."],
  moa: "Alkylating agent; mechanism not fully known [EU-SmPC].",
  pk: ["Not detailed here [NEP]."],
  ind: { adult: ["Polycythaemia vera intolerant of or refractory to hydroxycarbamide [EU-SmPC]."], paed: ["Contraindicated under 15 [EU-SmPC]."] },
  adult: [["Induction", "1 mg/kg/day (2–3 tablets) in divided doses; if inadequate at 1 month, 1.5–3 mg/kg/day with strict haematological monitoring [EU-SmPC]."], ["Maintenance", "Once haematocrit 50–55%: 0.1–0.2 mg/kg/day [EU-SmPC]."]],
  paed: { tiers: ["Under 15: contraindicated [EU-SmPC]."], transition: "From 15 years.", calcNote: "Induction calculator 1 mg/kg/day as 2 doses." },
  adj: { preg: "Contraindicated; stop breast-feeding [EU-SmPC].", other: "Live vaccines not advised; yellow fever vaccine contraindicated; caution after radiotherapy or chemotherapy [EU-SmPC]." },
  tox: { human: "None reported [EU-SmPC].", animal: LD, manage: "Monitor vital functions; supportive [EU-SmPC]." },
  contra: ["Hypersensitivity; yellow fever vaccine; under 15; pregnancy [EU-SmPC]."],
  ae: { common: ["Nausea, vomiting, diarrhoea, cramps; rash [EU-SmPC].", "Dose-dependent anaemia [EU-SmPC]."], serious: ["Leucopenia, thrombocytopenia, pancytopenia, sometimes irreversible aplasia [EU-SmPC]", "Secondary AML, MDS, myelofibrosis, solid cancers [EU-SmPC]", "Hepatitis [EU-SmPC]"] },
  monitor: ["FBC and reticulocytes before and regularly; start only if WBC > 3000/mm³ and platelets > 150,000/mm³; pause if below [EU-SmPC]."],
  local: notBT("Hydroxycarbamide is the first-line drug [UNVERIFIED-KNOWLEDGE]."),
  calc: [
    { drug: "pipobroman", indication_id: "adult", label: "Polycythaemia vera induction — 1 mg/kg/day in 2 divided doses (from 15 y)", route: "PO", population: pop(180, null, null, null),
      basis: "mg_per_kg", dose: { value: 0.5, unit: "mg", per: "kg" }, interval_h: 12, caps: { max_single: 50, max_daily: 100, unit: "mg" }, weight_basis: "actual",
      formulations: [{ form: "tablet", strength: 25, unit: "mg" }], rounding: "Nearest whole 25 mg tablet", flags: ["Specialist only", "Stop if WBC < 3000 or platelets < 150,000"], sources: ["EU-SmPC"] }
  ],
  sources: [EU("Vercyte 25 mg, comprimé (France) — RCP, translated from French", BU("60195398"), BD), NEML_SRC],
  dose: { tagline: "Alkylating second-line drug for polycythaemia vera — 1 mg/kg/day induction, 0.1–0.2 mg/kg/day maintenance.",
    cautionTitle: "Secondary leukaemia and marrow suppression", caution: "Pipobroman is a cytotoxic alkylating agent that can cause long-term secondary cancers and leukaemias, more so with longer treatment. Start only if leucocytes > 3000/mm³ and platelets > 150,000/mm³, and suspend if counts fall below these values [EU-SmPC, translated].",
    adult: [{ ind: "Polycythaemia vera", text: "1 mg/kg/day → maintenance 0.1–0.2 mg/kg/day.", calc: ["adult"] }],
    child: [{ ind: "< 15 y", text: "Contraindicated." }] }
});

FDB_M("tixocortol", {
  inn: "Tixocortol pivalate", atc: "R01AD07", cls: "Topical (nasal) corticosteroid",
  linked: ["mometasone", "fluticasone", "budesonide", "beclometasone"],
  forms: ["Nasal spray suspension 1% (Pivalone) [EU-SmPC]."],
  moa: "Local corticosteroid without significant systemic corticosteroid activity in humans [EU-SmPC].",
  pk: ["Negligible systemic activity [EU-SmPC]."],
  ind: { adult: ["Allergic, seasonal, acute and chronic congestive and vasomotor rhinitis [EU-SmPC]."], paed: ["Not stated [NEP]."] },
  adult: [["Usual", "1–2 sprays in each nostril 2–4 times daily; shake before use [EU-SmPC]."]],
  paed: { tiers: ["Not stated [NEP]."], transition: "Adults.", calcNote: "Spray counts — no calculator block." },
  adj: { preg: "Only after careful risk–benefit (rabbit teratogenicity) [EU-SmPC]." },
  tox: { human: "No overdose known [EU-SmPC].", animal: LD, manage: "—" },
  contra: ["Hypersensitivity; epistaxis; local viral (herpes) or fungal infection of the nasal mucosa; recent nasal surgery or trauma until healed [EU-SmPC]."],
  ae: { common: ["Nasal dryness, nasal pain, epistaxis [EU-SmPC]."], serious: ["Cataract, glaucoma, blurred vision [EU-SmPC]", "Systemic steroid effects with long high-dose use [EU-SmPC]"] },
  monitor: ["Eye examination if visual symptoms [EU-SmPC]."],
  local: notBT("Beclometasone or budesonide nasal spray [UNVERIFIED-KNOWLEDGE]."),
  calc: [],
  sources: [EU("Pivalone 1 pour cent, suspension nasale (France) — RCP, translated from French", BU("65832411"), BD), NEML_SRC],
  dose: { tagline: "Nasal corticosteroid spray for rhinitis — 1–2 sprays per nostril 2–4 times daily.",
    cautionTitle: "Visual disturbance", caution: "Visual disturbance may occur with systemic or local corticosteroids; with blurred vision or other visual symptoms an ophthalmological examination is needed (cataract, glaucoma, central serous chorioretinopathy) [EU-SmPC, translated].",
    adult: [{ ind: "Rhinitis", text: "1–2 sprays each nostril 2–4×/day." }],
    child: [{ ind: "—", text: "Not stated." }] }
});

})();
(function(){ const B = {};
  Object.entries(B).forEach(([id,b]) => { if (window.FDB && window.FDB[id] && !((window.FDB[id].brands||{}).IN||[]).length) window.FDB[id].brands = b; }); })();
