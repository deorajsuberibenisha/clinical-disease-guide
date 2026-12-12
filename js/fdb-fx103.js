/* Clinical Disease Guide — Drug monograph database, batch FX-103 (12 Dec 2026): miocamycin (midecamycin acetate), nifuratel (with nystatin), tropisetron, pheneticillin, hydroquinine.
   No US or UK labels exist. Sources: Slovenian, Romanian and Dutch SmPCs (translated, tag EU-SmPC).
   Research copies in _work/research/intl4/. Same rules as js/fdb-a2.js. Uses FDB_M from js/fdb-a2.js (must load after it). */
(function () { // FX-103 scope
const NEML_SRC = ["BT-NEML", "National Essential Medicines List 2025 — Ministry of Health, Bhutan", ""];
const notBT = (alt) => ({ neml: "Not on the Bhutan NEML 2025 [BT-NEML]." + (alt ? " " + alt : ""), strengths: "Not available through the Bhutan formulary.", stg: "Not in Bhutan STG 2024 [BT-STG]." });
const LD = "Animal LD50: Not established in primary source. [NEP]";
const pop = (a, b, w1, w2) => ({ min_age_months: a, max_age_months: b, min_weight_kg: w1, max_weight_kg: w2 });
const ADULT = pop(216, null, null, null);
const EU = (t, url, rev) => ["EU-SmPC", t + " — " + rev, url];
const FI = "Fachinfo-Service (Germany)";
const NL = "CBG (Netherlands)", NU = h => "https://www.geneesmiddeleninformatiebank.nl/smpc/h" + h + "_smpc.pdf";
const AN = "ANM (Romania)", AU = f => "https://www.anm.ro/_/_RCP/" + f + ".pdf";

FDB_M("miocamycin", {
  inn: "Miocamycin (midecamycin acetate)", atc: "J01FA11", cls: "16-membered macrolide antibiotic",
  linked: ["erythromycin", "clarithromycin", "azithromycin"],
  forms: ["Granules for oral suspension 175 mg/5 mL (35 mg/mL) (Macropen, Krka) [EU-SmPC]."],
  moa: "Macrolide: binds the 50S ribosomal subunit and inhibits bacterial protein synthesis [UNVERIFIED-KNOWLEDGE].",
  pk: ["Hepatic metabolism; no dose change in renal impairment [EU-SmPC]."],
  ind: { adult: ["The suspension label covers children under 30 kg only; adult dosing is not given in this source [NEP]."], paed: ["Respiratory, ENT, skin and soft-tissue infections and chlamydial infections caused by susceptible organisms, in children under 30 kg [EU-SmPC]."] },
  adult: [["Adults", "Not given in this source (paediatric suspension label) [NEP]."]],
  paed: { tiers: ["Under 30 kg: 20–40 mg/kg/day in 3 doses, or 50 mg/kg/day in 2 doses (3 doses in severe infection) [EU-SmPC].", "Usually 7–14 days; chlamydia 14 days [EU-SmPC]."], transition: "Above 30 kg not covered by this label [NEP].", calcNote: "Child calculator 25 mg/kg every 12 h (50 mg/kg/day), under 30 kg." },
  adj: { renal: "No dose change [EU-SmPC].", hepatic: "No change in mild–moderate; contraindicated in severe impairment [EU-SmPC].", preg: "Only if clearly needed; do not breastfeed during treatment [EU-SmPC].", other: "Take before meals [EU-SmPC]." },
  tox: { human: "Nausea and vomiting [EU-SmPC].", animal: LD, manage: "Symptomatic [EU-SmPC]." },
  contra: ["Hypersensitivity to midecamycin, excipients or other macrolides; severe hepatic impairment [EU-SmPC]."],
  ae: { common: ["Nausea, reduced appetite, vomiting, diarrhoea, stomatitis (uncommon) [EU-SmPC]."], serious: ["Pseudomembranous colitis, raised transaminases and jaundice, eosinophilia (very rare) [EU-SmPC]"] },
  monitor: ["Liver tests on long courses [EU-SmPC].", "Diarrhoea — consider C. difficile [EU-SmPC]."],
  local: notBT("Erythromycin or azithromycin are the usual macrolides [UNVERIFIED-KNOWLEDGE]."),
  calc: [
    { drug: "miocamycin", indication_id: "child", label: "Child under 30 kg — 25 mg/kg every 12 h (50 mg/kg/day; 7–14 days)", route: "PO", population: pop(1, 216, null, 30),
      basis: "mg_per_kg", dose: { value: 25, unit: "mg", per: "kg" }, interval_h: 12, caps: { max_single: 787.5, max_daily: 1575, unit: "mg" }, weight_basis: "actual",
      formulations: [{ form: "oral suspension", strength: 35, unit: "mg/mL" }], rounding: "Nearest 0.5 mL", flags: ["Before meals", "Not in severe liver disease"], sources: ["EU-SmPC"] }
  ],
  sources: [EU("Macropen 175 mg/5 ml zrnca za peroralno suspenzijo (Slovenia, Krka) — SmPC, translated from Slovenian", "https://www.krka.si/_assets/Macropen-PI_Text036817_2-SI-SmPC.pdf", "10 Aug 2022 (JAZMP Slovenia)"), NEML_SRC],
  dose: { tagline: "Macrolide suspension for children under 30 kg — 50 mg/kg/day in 2 doses (or 20–40 mg/kg/day in 3), 7–14 days.",
    cautionTitle: "Liver and colitis",
    caution: "Contraindicated in severe hepatic impairment and in hypersensitivity to other macrolides. Pseudomembranous colitis, raised transaminases and jaundice have been reported; stop treatment if severe adverse effects occur [EU-SmPC, translated].",
    adult: [{ ind: "—", text: "Not covered by this label." }],
    child: [{ ind: "< 30 kg", text: "50 mg/kg/day in 2 doses.", calc: ["child"] }] }
});

FDB_M("nifuratel", {
  inn: "Nifuratel with nystatin — vaginal", atc: "G01AX05", cls: "Nitrofuran antibacterial/antiprotozoal + polyene antifungal (vaginal)",
  linked: ["nystatin", "metronidazole", "clotrimazole"],
  forms: ["Soft vaginal capsule: nifuratel 500 mg + nystatin 200,000 IU (Macmiror Complex) [EU-SmPC]."],
  moa: "Nifuratel is antibacterial, fungistatic and active against Trichomonas; nystatin is antifungal [EU-SmPC].",
  pk: ["Local vaginal action [EU-SmPC]."],
  ind: { adult: ["Local treatment of vulvovaginal infections caused by bacteria, Trichomonas, Candida, or mixed infections [EU-SmPC]."], paed: ["Not stated [NEP]."] },
  adult: [["Vaginal", "One capsule deep into the vagina every evening; usually not longer than 10 days [EU-SmPC]."]],
  paed: { tiers: ["Not stated [NEP]."], transition: "Adults.", calcNote: "Vaginal — no calculator." },
  adj: { preg: "Only when absolutely necessary under medical supervision; breastfeeding — only if needed [EU-SmPC].", other: "Avoid intercourse during treatment; contains parabens (allergy) [EU-SmPC]." },
  tox: { human: "No overdose reported [EU-SmPC].", animal: LD, manage: "Not applicable [EU-SmPC]." },
  contra: ["Hypersensitivity to the active substances or excipients [EU-SmPC]."],
  ae: { common: ["Vaginal burning (rare) [EU-SmPC]."], serious: ["Sensitisation, allergic dermatitis — stop [EU-SmPC]"] },
  monitor: ["Treat the partner if indicated [UNVERIFIED-KNOWLEDGE]."],
  local: notBT("Oral metronidazole plus clotrimazole pessary per STG [UNVERIFIED-KNOWLEDGE]."),
  calc: [],
  sources: [EU("Macmiror Complex 500 mg/200 000 UI capsule moi vaginale (Romania) — RCP, translated from Romanian", AU("RCP_12576_24.10.19"), "Jul 2022 (" + AN + ")"), NEML_SRC],
  dose: { tagline: "Vaginal capsule for mixed bacterial, trichomonal and candidal vaginitis — one each evening, up to 10 days.",
    cautionTitle: "Sensitisation",
    caution: "Use of the product, especially prolonged use, may cause sensitisation; in that case stop treatment. Sexual intercourse should be avoided during treatment. Contains parabens, which may cause (even delayed) allergic reactions [EU-SmPC, translated].",
    adult: [{ ind: "Vulvovaginitis", text: "1 capsule PV nightly ≤ 10 days." }],
    child: [{ ind: "—", text: "Not stated." }] }
});

FDB_M("tropisetron", {
  inn: "Tropisetron (hydrochloride)", atc: "A04AA03", cls: "5-HT3 antagonist antiemetic",
  linked: ["ondansetron", "granisetron", "dexamethasone"],
  forms: ["Capsules 5 mg; injection 5 mg/5 mL and 2 mg/2 mL (Novaban) [EU-SmPC]."],
  moa: "Potent selective competitive 5-HT3 receptor antagonist at peripheral vagal neurones and centrally [EU-SmPC].",
  pk: ["CYP2D6 metabolism (sparteine/debrisoquine); poor metabolisers need no dose change for the 6-day course [EU-SmPC]."],
  ind: { adult: ["Prevention of chemotherapy-induced nausea and vomiting [EU-SmPC].", "Treatment of postoperative nausea and vomiting; prevention in intra-abdominal gynaecological surgery [EU-SmPC]."], paed: ["CINV prevention over 2 years [EU-SmPC]."] },
  adult: [["CINV", "5 mg daily for 6 days: day 1 IV infusion or slow injection (≥ 1 min) just before chemotherapy, then 5 mg capsule each morning 1 h before breakfast days 2–6 [EU-SmPC]."], ["Add-on", "Add dexamethasone if not effective enough [EU-SmPC]."]],
  paed: { tiers: ["Over 2 years: 0.2 mg/kg daily, max 5 mg/day; day 1 IV, then oral days 2–6 (ampoule contents in orange juice or cola) [EU-SmPC]."], transition: "Adult 5 mg/day.", calcNote: "Child 0.2 mg/kg once daily (max 5 mg)." },
  adj: { renal: "No reduction for the 6-day course [EU-SmPC].", hepatic: "No reduction for the 6-day course [EU-SmPC].", preg: "Insufficient data; avoid when breastfeeding [EU-SmPC].", other: "Uncontrolled hypertension: avoid daily doses above 10 mg [EU-SmPC]." },
  tox: { human: "Repeated very high doses: hallucinations; rise in blood pressure in hypertensives [EU-SmPC].", animal: LD, manage: "Symptomatic with vital-sign monitoring [EU-SmPC]." },
  contra: ["Hypersensitivity [EU-SmPC]."],
  ae: { common: ["Headache, constipation, dizziness, fatigue, abdominal pain, diarrhoea [EU-SmPC]."], serious: ["QT prolongation reported with 5-HT3 antagonists [EU-SmPC]", "Cross-hypersensitivity with other 5-HT3 antagonists [EU-SmPC]"] },
  monitor: ["Caution with arrhythmia, conduction disorders, antiarrhythmics or QT-prolonging drugs [EU-SmPC].", "Blood pressure in hypertension [EU-SmPC]."],
  local: notBT("Ondansetron is the usual 5-HT3 antagonist [UNVERIFIED-KNOWLEDGE]."),
  calc: [
    { drug: "tropisetron", indication_id: "adult", label: "CINV prevention — 5 mg once daily for 6 days (day 1 IV, days 2–6 oral)", route: "IV", population: ADULT,
      basis: "fixed", dose: { value: 5, unit: "mg", per: "dose" }, interval_h: 24, caps: { max_single: 5, max_daily: 5, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "ampoule", strength: 1, unit: "mg/mL" }, { form: "capsule", strength: 5, unit: "mg" }], rounding: "One ampoule / one capsule", flags: ["Capsule 1 h before breakfast", "Caution QT"], sources: ["EU-SmPC"] },
    { drug: "tropisetron", indication_id: "child", label: "Child > 2 y CINV — 0.2 mg/kg once daily (max 5 mg) for 6 days", route: "IV", population: pop(24, 216, null, null),
      basis: "mg_per_kg", dose: { value: 0.2, unit: "mg", per: "kg" }, interval_h: 24, caps: { max_single: 5, max_daily: 5, unit: "mg" }, weight_basis: "actual",
      formulations: [{ form: "ampoule", strength: 1, unit: "mg/mL" }], rounding: "Nearest 0.1 mL", flags: ["Days 2–6 orally in juice", "Max 5 mg/day"], sources: ["EU-SmPC"] }
  ],
  sources: [EU("Novaban 5 mg capsules / 5 mg/5 ml oplossing voor injectie en infusie (Netherlands) — SmPC, translated from Dutch", NU("15202"), "21 Dec 2011 (" + NL + ")"), NEML_SRC],
  dose: { tagline: "5-HT3 antiemetic — 5 mg daily for 6 days (IV day 1, oral days 2–6); child over 2 y 0.2 mg/kg, max 5 mg.",
    cautionTitle: "QT and hypertension",
    caution: "ECG changes including QT prolongation have been reported with other 5-HT3 antagonists; caution in rhythm or conduction disorders and with antiarrhythmics or QT-prolonging drugs. In uncontrolled hypertension daily doses above 10 mg should be avoided as they may raise blood pressure further [EU-SmPC, translated].",
    adult: [{ ind: "CINV", text: "5 mg/day × 6 days.", calc: ["adult"] }],
    child: [{ ind: "CINV > 2 y", text: "0.2 mg/kg/day (max 5 mg).", calc: ["child"] }] }
});

FDB_M("pheneticillin", {
  inn: "Pheneticillin (potassium)", atc: "J01CE05", cls: "Acid-stable oral penicillin",
  linked: ["phenoxymethylpenicillin", "amoxicillin"],
  forms: ["Capsules 250 mg and 500 mg; powder for oral suspension 125 mg/5 mL (Broxil) [EU-SmPC]."],
  moa: "Narrow-spectrum bactericidal penicillin inhibiting penicillin-binding proteins; not stable to penicillinase [EU-SmPC].",
  pk: ["Acid-stable oral absorption [EU-SmPC]."],
  ind: { adult: ["Mild to moderate infections by susceptible organisms, especially streptococcal: pharyngitis, pneumonia, impetigo, abscesses [EU-SmPC]."], paed: ["As adults, age-banded doses [EU-SmPC]."] },
  adult: [["Mild infection", "250 mg three times daily (every 8 h) [EU-SmPC]."], ["Moderate", "Double each dose and increase to up to 6 doses/day; high dose 500 mg 3–6 times daily [EU-SmPC]."], ["Strep throat", "10 days [EU-SmPC]."], ["Rheumatic fever prophylaxis", "250 mg twice daily long term [EU-SmPC]."]],
  paed: { tiers: ["0–2 y: 2.5 mL suspension (62.5 mg) three times daily [EU-SmPC].", "2–10 y: 5 mL (125 mg) three times daily [EU-SmPC].", "≥ 10 y: adult dose [EU-SmPC].", "Rheumatic fever prophylaxis: 125 mg twice daily [EU-SmPC]."], transition: "Adult dose from 10 years.", calcNote: "Adult calculator only (child doses by age band)." },
  adj: { renal: "Caution with very high doses (neurotoxicity) [EU-SmPC].", preg: "Can be used in pregnancy and breastfeeding [EU-SmPC].", other: "Suspension: aspartame (PKU) and sorbitol (fructose intolerance) [EU-SmPC]." },
  tox: { human: "GI upset, fluid and electrolyte disturbance [EU-SmPC].", animal: LD, manage: "Emesis, activated charcoal, osmotic laxative; supportive [EU-SmPC]." },
  contra: ["Hypersensitivity to any penicillin; history of cross-hypersensitivity with cephalosporins [EU-SmPC]."],
  ae: { common: ["Diarrhoea, nausea, rash [UNVERIFIED-KNOWLEDGE]."], serious: ["Anaphylaxis [EU-SmPC]", "Neutropenia (fever, rash, eosinophilia) [EU-SmPC]", "Hyperkalaemia [EU-SmPC]"] },
  monitor: ["Renal, hepatic and blood counts on long high-dose courses [EU-SmPC]."],
  local: notBT("Phenoxymethylpenicillin is the equivalent on the NEML [UNVERIFIED-KNOWLEDGE]."),
  calc: [
    { drug: "pheneticillin", indication_id: "adult", label: "Mild streptococcal infection — 250 mg every 8 h (adult and ≥ 10 y)", route: "PO", population: pop(120, null, null, null),
      basis: "fixed", dose: { value: 250, unit: "mg", per: "dose" }, interval_h: 8, caps: { max_single: 500, max_daily: 3000, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "capsule", strength: 250, unit: "mg" }, { form: "oral suspension", strength: 25, unit: "mg/mL" }], rounding: "Whole capsule", flags: ["Strep throat 10 days", "Penicillin allergy"], sources: ["EU-SmPC"] }
  ],
  sources: [EU("Broxil 250 mg / 500 mg harde capsules, 125 mg/5 ml orale suspensie (Netherlands) — SmPC, translated from Dutch", NU("09101"), "Nov 2022 (" + NL + ")"), NEML_SRC],
  dose: { tagline: "Oral penicillin for streptococcal infection — 250 mg every 8 h; children by age band; 10 days for strep throat.",
    cautionTitle: "Penicillin allergy",
    caution: "Cross-hypersensitivity exists with other penicillins, cephalosporins and other beta-lactams; caution in patients with a history of allergy, especially to drugs. Neutropenia has been reported; monitor leucocytes during prolonged high-dose treatment. Caution with very high doses, especially in poor renal function (neurotoxicity) [EU-SmPC, translated].",
    adult: [{ ind: "Mild infection", text: "250 mg q8h.", calc: ["adult"] }],
    child: [{ ind: "0–2 y / 2–10 y", text: "62.5 mg / 125 mg TDS." }] }
});

FDB_M("hydroquinine", {
  inn: "Hydroquinine (hydrobromide)", atc: "M09AA01", cls: "Cinchona alkaloid (muscle cramp)",
  linked: ["quinine"],
  forms: ["Coated tablets 100 mg (Inhibin) [EU-SmPC]."],
  moa: "Quinine derivative that reduces muscle contraction response to repetitive stimulation [EU-SmPC].",
  pk: ["High protein binding (dialysis ineffective) [EU-SmPC]."],
  ind: { adult: ["Nocturnal muscle cramps when drug treatment is needed [EU-SmPC]."], paed: ["Contraindicated under 12 years [EU-SmPC]."] },
  adult: [["Night cramps", "200 mg with the evening meal plus 100 mg at bedtime for 14 days; may repeat if cramps return; do not increase the dose [EU-SmPC]."]],
  paed: { tiers: ["Under 12 y: contraindicated [EU-SmPC].", "12–18 y: caution (no experience) [EU-SmPC]."], transition: "Adults.", calcNote: "Adult calculator gives the daily total (200 + 100 mg)." },
  adj: { renal: "Caution [EU-SmPC].", hepatic: "Caution [EU-SmPC].", preg: "Contraindicated in pregnancy and lactation [EU-SmPC].", other: "Caution in atrial fibrillation, elderly; QT prolongation possible [EU-SmPC]." },
  tox: { human: "Cinchonism: tinnitus, nausea, headache, hearing and visual loss up to blindness; hypotension, tachycardia, shock, conduction disturbance; delirium, seizures, coma [EU-SmPC].", animal: LD, manage: "Emesis or lavage, repeated activated charcoal and sodium sulfate; symptomatic; dialysis of little use [EU-SmPC]." },
  contra: ["Hypersensitivity incl. to cinchona alkaloids; myasthenia gravis; tinnitus; optic neuritis; pregnancy or lactation; children under 12; other quinine derivatives; G6PD deficiency [EU-SmPC]."],
  ae: { common: ["Nausea, vomiting, bitter taste, dry mouth (very common); restlessness, tinnitus, dyspepsia, diarrhoea, rash [EU-SmPC]."], serious: ["Thrombocytopenia, haemolytic anaemia, agranulocytosis [EU-SmPC]", "Blindness [EU-SmPC]", "Conduction disorders, ventricular tachycardia [EU-SmPC]"] },
  monitor: ["Review need after 14 days [EU-SmPC].", "Stop if bleeding, bruising or visual/hearing change [UNVERIFIED-KNOWLEDGE]."],
  local: notBT("Stretching first; quinine is not recommended routinely for cramps [UNVERIFIED-KNOWLEDGE]."),
  calc: [
    { drug: "hydroquinine", indication_id: "adult", label: "Night cramps — 300 mg a day (200 mg with evening meal + 100 mg at bedtime) × 14 days", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 300, unit: "mg", per: "dose" }, interval_h: 24, caps: { max_single: 300, max_daily: 300, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "coated tablet", strength: 100, unit: "mg", whole: true }], rounding: "Whole tablets (2 + 1)", flags: ["Do not increase dose", "Not in pregnancy or G6PD deficiency"], sources: ["EU-SmPC"] }
  ],
  sources: [EU("Inhibin, omhulde tabletten 100 mg (Netherlands) — SmPC, translated from Dutch", NU("03166"), "1 Dec 2025 (" + NL + ")"), NEML_SRC],
  dose: { tagline: "Quinine derivative for night cramps — 200 mg with dinner + 100 mg at bedtime for 14 days.",
    cautionTitle: "Cinchonism, blood and heart",
    caution: "Do not increase the dose: higher doses are not more effective and increase the risk of cinchonism. Dose-dependent QT prolongation has been reported with quinine and cannot be excluded for hydroquinine. Contraindicated in pregnancy, lactation, children under 12, G6PD deficiency, myasthenia gravis, tinnitus and optic neuritis [EU-SmPC, translated].",
    adult: [{ ind: "Night cramps", text: "200 mg evening + 100 mg bedtime × 14 d.", calc: ["adult"] }],
    child: [{ ind: "< 12 y", text: "Contraindicated." }] }
});

})();
/* Brands — not yet checked for this batch; left empty */
(function(){ const B = {};
  Object.entries(B).forEach(([id,b]) => { if (window.FDB && window.FDB[id] && !((window.FDB[id].brands||{}).IN||[]).length) window.FDB[id].brands = b; }); })();
