/* Clinical Disease Guide — Drug monograph database, batch FX-77 (11 Dec 2026): noscapine, pentoxyverine, barnidipine, ademetionine, silymarin.
   No US or UK labels exist. Sources: Dutch CBG, Swedish MPA, Spanish AEMPS, Italian (ANSM-hosted French translation) and German Fachinformation (translated, tag EU-SmPC).
   Research copies in _work/research/intl2/. Same rules as js/fdb-a2.js. Uses FDB_M from js/fdb-a2.js (must load after it). */
(function () { // FX-77 scope
const NEML_SRC = ["BT-NEML", "National Essential Medicines List 2025 — Ministry of Health, Bhutan", ""];
const notBT = (alt) => ({ neml: "Not on the Bhutan NEML 2025 [BT-NEML]." + (alt ? " " + alt : ""), strengths: "Not available through the Bhutan formulary.", stg: "Not in Bhutan STG 2024 [BT-STG]." });
const LD = "Animal LD50: Not established in primary source. [NEP]";
const pop = (a, b, w1, w2) => ({ min_age_months: a, max_age_months: b, min_weight_kg: w1, max_weight_kg: w2 });
const ADULT = pop(216, null, null, null);
const EU = (t, url, rev) => ["EU-SmPC", t + " — " + rev, url];

FDB_M("noscapine", {
  inn: "Noscapine (hydrochloride)", atc: "R05DA07", cls: "Centrally acting non-analgesic antitussive (opium alkaloid, non-narcotic)",
  linked: ["dextromethorphan", "codeine", "butamirate", "warfarin"],
  forms: ["Coated tablets 15 mg [EU-SmPC].", "Syrup 1 mg/mL in some countries [EU-SmPC]."],
  moa: "Centrally acting cough suppressant with no analgesic effect [EU-SmPC].",
  pk: ["Elimination half-life ~4.5 h [EU-SmPC].", "Inhibits CYP3A4 and CYP2C9 [EU-SmPC]."],
  ind: { adult: ["Irritating or dry cough [EU-SmPC]."], paed: ["6–15 years; under 6 only on a doctor's prescription [EU-SmPC]."] },
  adult: [["Adults and adolescents ≥ 15 y", "15–30 mg (1–2 tablets) 3–4 times a day, at least 4 h apart; swallow whole (bitter) [EU-SmPC]."]],
  paed: { tiers: ["6–15 years: 15 mg 3–4 times a day [EU-SmPC].", "Under 6 years: only on prescription [EU-SmPC]."], transition: "Adult dose from 15 years.", calcNote: "Fixed-dose calculators." },
  adj: { preg: "Pregnancy: only on strict indication; not advised while breast-feeding [EU-SmPC].", other: "Inhibits CYP3A4/CYP2C9 — watch warfarin, phenprocoumon, acenocoumarol (INR), phenytoin, tacrolimus, ciclosporin; additive CNS depression with alcohol and sedatives [EU-SmPC]." },
  tox: { human: "Excitation, anxiety, rash, nausea, vomiting, dizziness, drowsiness, histamine effects (bronchospasm, flushing, tachycardia, hypotension); very high doses: convulsions, coma, respiratory depression [EU-SmPC].", animal: LD, manage: "Activated charcoal; naloxone for respiratory depression; adrenaline/H1 antihistamine for histamine effects; treat convulsions; supportive [EU-SmPC]." },
  contra: ["Hypersensitivity [EU-SmPC]."],
  ae: { common: ["Frequency unknown: mild drowsiness, dizziness, nausea [EU-SmPC]."], serious: ["Hypersensitivity incl. angioedema [EU-SmPC]", "Very rare abdominal pain, chest pain and headache within hours of dosing (resolve in 1–3 h) [EU-SmPC]"] },
  monitor: ["INR in patients on coumarins [EU-SmPC].", "Porphyria — only if no safer alternative [EU-SmPC]."],
  local: notBT(),
  calc: [
    { drug: "noscapine", indication_id: "adult", label: "Dry cough — 15–30 mg 3–4 times daily (≥ 15 y; shown 15 mg)", route: "PO", population: pop(180, null, null, null),
      basis: "fixed", dose: { value: 15, unit: "mg", per: "dose" }, interval_h: 6, caps: { max_single: 30, max_daily: 120, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "tablet", strength: 15, unit: "mg" }], rounding: "Whole tablet (1–2)", flags: ["At least 4 h between doses", "Check INR if on warfarin"], sources: ["EU-SmPC"] },
    { drug: "noscapine", indication_id: "child", label: "Child 6–15 y — 15 mg 3–4 times daily", route: "PO", population: pop(72, 180, null, null),
      basis: "fixed", dose: { value: 15, unit: "mg", per: "dose" }, interval_h: 6, caps: { max_single: 15, max_daily: 60, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "tablet", strength: 15, unit: "mg" }], rounding: "1 tablet", flags: ["Under 6 only on prescription"], sources: ["EU-SmPC"] }
  ],
  sources: [EU("Vemedia Noscapine HCl 15 mg, omhulde tabletten (Netherlands, RVG 108701) — SmPC, translated from Dutch", "https://www.geneesmiddeleninformatiebank.nl/smpc/h108701_smpc.pdf", "Feb 2025 (Medicines Evaluation Board, NL)"), NEML_SRC],
  dose: { tagline: "Non-narcotic opium-alkaloid cough suppressant — 15–30 mg 3–4 times a day; raises INR on coumarins.",
    cautionTitle: "Anticoagulant interaction",
    caution: "Data show that CYP3A4 and CYP2C9 are inhibited by noscapine. This may affect drugs with a narrow therapeutic index such as anticoagulants (e.g. warfarin, phenprocoumon and acenocoumarol), the anti-epileptic phenytoin and anti-rejection drugs (e.g. tacrolimus and ciclosporin) [EU-SmPC, translated].",
    adult: [{ ind: "Dry cough", text: "15–30 mg 3–4 × daily.", calc: ["adult"] }],
    child: [{ ind: "6–15 y", text: "15 mg 3–4 × daily.", calc: ["child"] }, { ind: "< 6 y", text: "Prescription only." }] }
});

FDB_M("pentoxyverine", {
  inn: "Pentoxyverine (carbetapentane) citrate", atc: "R05DB05", cls: "Centrally acting non-opioid antitussive with anticholinergic effects",
  linked: ["dextromethorphan", "butamirate", "cloperastine"],
  forms: ["Oral solution 2.13 mg/mL pentoxyverine citrate (= 1.35 mg/mL pentoxyverine) [EU-SmPC].", "Tablets 50 mg citrate (31.7 mg base) in Finland [EU-SmPC]."],
  moa: "Central cough suppressant with anticholinergic properties [UNVERIFIED-KNOWLEDGE].",
  pk: ["Half-life in adults ~2 h after oral dosing; metabolised by CYP2D6 and CYP3A4 [EU-SmPC]."],
  ind: { adult: ["Symptomatic treatment of non-productive irritating cough [EU-SmPC]."], paed: ["Children 6 years and over [EU-SmPC]."] },
  adult: [["Adults and adolescents > 15 y (> 60 kg)", "15 mL oral solution (20 mg pentoxyverine) 3–4 times daily; may increase to 90 mL/day (120 mg) in even doses [EU-SmPC]."], ["Duration", "Not longer than 2 weeks; last dose at bedtime if cough disturbs sleep [EU-SmPC]."]],
  paed: { tiers: ["6–15 years by weight, 3–4 times daily: 20–26 kg 5 mL; 27–45 kg 7.5 mL; 46–60 kg 15 mL [EU-SmPC].", "Under 6 years: contraindicated [EU-SmPC].", "Children at risk of seizures must be monitored [EU-SmPC]."], transition: "Adult dosing from 15 y or > 60 kg.", calcNote: "Weight-band fixed calculators in mg pentoxyverine base (1.35 mg/mL)." },
  adj: { renal: "Caution, including elderly with reduced renal function (propylene glycol) [EU-SmPC].", hepatic: "Not recommended in hepatic insufficiency [EU-SmPC].", preg: "Contraindicated in pregnancy and breast-feeding (respiratory depression in the infant) [EU-SmPC].", other: "Adds to CNS depressants; caution with potent CYP2D6/CYP3A4 inhibitors and narrow-therapeutic-index drugs [EU-SmPC]." },
  tox: { human: "Somnolence, nausea, anticholinergic toxicity (retention, mydriasis, tachycardia, fever, agitation, seizures, hallucinations); CNS and respiratory depression, especially in children [EU-SmPC].", animal: LD, manage: "Symptomatic; monitor breathing and heart; no antidote [EU-SmPC]." },
  contra: ["Hypersensitivity; respiratory insufficiency; CNS depression; pregnancy; breast-feeding; children under 6 years [EU-SmPC]."],
  ae: { common: ["Upper abdominal pain, diarrhoea, dry mouth, nausea, vomiting [EU-SmPC].", "Uncommon somnolence, fatigue [EU-SmPC]."], serious: ["Very rare apnoea and respiratory depression, seizures (especially young children) [EU-SmPC]", "Very rare anaphylaxis, angioedema, leucopenia [EU-SmPC]"] },
  monitor: ["Anticholinergic risks: raised eye pressure, prostatic hypertrophy, urinary obstruction, arrhythmia, myasthenia [EU-SmPC].", "Chronic cough (asthma, emphysema, smoking) — suppression not appropriate [EU-SmPC]."],
  local: notBT(),
  calc: [
    { drug: "pentoxyverine", indication_id: "adult", label: "Dry cough — 15 mL (20 mg) 3–4 times daily (> 15 y or > 60 kg)", route: "PO", population: pop(180, null, null, null),
      basis: "fixed", dose: { value: 20, unit: "mg", per: "dose" }, interval_h: 6, caps: { max_single: 20, max_daily: 120, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "oral solution (as base)", strength: 1.35, unit: "mg/mL" }], rounding: "15 mL", flags: ["Max 2 weeks", "Not in pregnancy or breast-feeding"], sources: ["EU-SmPC"] },
    { drug: "pentoxyverine", indication_id: "27to45kg", label: "Child 6–15 y, 27–45 kg — 7.5 mL (10 mg) 3–4 times daily", route: "PO", population: pop(72, 180, 27, 45),
      basis: "fixed", dose: { value: 10, unit: "mg", per: "dose" }, interval_h: 6, caps: { max_single: 10, max_daily: 40, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "oral solution (as base)", strength: 1.35, unit: "mg/mL" }], rounding: "7.5 mL", flags: ["Monitor children at risk of seizures"], sources: ["EU-SmPC"] },
    { drug: "pentoxyverine", indication_id: "20to26kg", label: "Child 6–15 y, 20–26 kg — 5 mL (6.75 mg) 3–4 times daily", route: "PO", population: pop(72, 180, 20, 27),
      basis: "fixed", dose: { value: 6.75, unit: "mg", per: "dose" }, interval_h: 6, caps: { max_single: 6.75, max_daily: 27, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "oral solution (as base)", strength: 1.35, unit: "mg/mL" }], rounding: "5 mL", flags: ["Never under 6 years"], sources: ["EU-SmPC"] }
  ],
  sources: [EU("Biseltoc oral solution (Sweden, MPA) — SmPC, translated from Swedish", "https://docetp.mpa.se/LMF/Biseltoc%20oral%20solution%20SmPC_09001bee811a0294.pdf", "Swedish Medical Products Agency"), NEML_SRC],
  dose: { tagline: "Central antitussive with anticholinergic effects — 15 mL (20 mg) 3–4 times daily; from 6 years by weight.",
    cautionTitle: "Respiratory depression in children",
    caution: "Contraindicated in children under 6 years ... Very rare: apnoea, dyspnoea, respiratory depression (especially in young children); convulsions (especially in young children). Children with a known risk of seizures should be monitored during treatment [EU-SmPC, translated].",
    adult: [{ ind: "Dry cough", text: "15 mL 3–4 × daily.", calc: ["adult"] }],
    child: [{ ind: "27–45 kg", text: "7.5 mL 3–4 × daily.", calc: ["27to45kg"] }, { ind: "20–26 kg", text: "5 mL 3–4 × daily.", calc: ["20to26kg"] }, { ind: "< 6 y", text: "Contraindicated." }] }
});

FDB_M("barnidipine", {
  inn: "Barnidipine (hydrochloride)", atc: "C08CA12", cls: "Dihydropyridine calcium-channel blocker (modified release)",
  linked: ["amlodipine", "lercanidipine", "manidipine"],
  forms: ["Modified-release capsules 10 mg and 20 mg [EU-SmPC]."],
  moa: "Dihydropyridine calcium-channel blocker [UNVERIFIED-KNOWLEDGE].",
  pk: ["Terminal half-life ~20 h; metabolised by CYP3A4 [EU-SmPC]."],
  ind: { adult: ["Mild to moderate essential hypertension [EU-SmPC]."], paed: ["No data — not for under 18 years [EU-SmPC]."] },
  adult: [["Hypertension", "10 mg once daily in the morning; increase to 20 mg only after full steady effect (usually 3–6 weeks) [EU-SmPC]."]],
  paed: { tiers: ["Not to be given under 18 years [EU-SmPC]."], transition: "Adults.", calcNote: "Fixed-dose calculator." },
  adj: { renal: "CrCl 10–80 mL/min: caution increasing to 20 mg; < 10 mL/min: contraindicated [EU-SmPC].", hepatic: "Contraindicated in hepatic insufficiency [EU-SmPC].", preg: "Only if benefit justifies risk; breast-feeding not advised [EU-SmPC].", other: "Do not combine with potent CYP3A4 inhibitors (protease inhibitors, ketoconazole, itraconazole, erythromycin, clarithromycin); caution with cimetidine and negative inotropes [EU-SmPC]." },
  tox: { human: "Not detailed here [NEP].", animal: LD, manage: "Supportive; treat hypotension [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Hypersensitivity to dihydropyridines; hepatic insufficiency; CrCl < 10 mL/min; unstable angina or within 4 weeks of MI; untreated heart failure; potent CYP3A4 inhibitors [EU-SmPC]."],
  ae: { common: ["Dizziness/vertigo, palpitations, tachycardia, flushing, peripheral oedema (more at 20 mg) [EU-SmPC]."], serious: ["Cardiac decompensation or MI with negative inotropes in high-risk patients [EU-SmPC]"] },
  monitor: ["Caution in LV dysfunction, LV outflow obstruction, cor pulmonale, sick sinus syndrome; not studied in NYHA III–IV [EU-SmPC]."],
  local: notBT("Amlodipine is the NEML calcium-channel blocker [UNVERIFIED-KNOWLEDGE]."),
  calc: [
    { drug: "barnidipine", indication_id: "htn", label: "Hypertension — 10 mg once daily, up to 20 mg (adult)", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 10, unit: "mg", per: "dose" }, interval_h: 24, caps: { max_single: 20, max_daily: 20, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "modified-release capsule", strength: 10, unit: "mg" }, { form: "modified-release capsule", strength: 20, unit: "mg" }], rounding: "Whole capsule", renal_note: "CrCl < 10 mL/min: contraindicated.", flags: ["Morning dose", "Step to 20 mg only after 3–6 weeks"], sources: ["EU-SmPC"] }
  ],
  sources: [EU("Barnix 10 mg cápsulas de liberación modificada (Spain, AEMPS ficha técnica 65300) — translated from Spanish", "https://cima.aemps.es/cima/pdfs/ft/65300/FT_65300.pdf", "Spanish Agency of Medicines (CIMA)"), NEML_SRC],
  dose: { tagline: "Once-daily modified-release dihydropyridine for hypertension — 10 mg, up to 20 mg.",
    cautionTitle: "CYP3A4 inhibitors",
    caution: "Barnidipine blood levels could be increased by combined use with potent CYP3A4 inhibitors. It must therefore not be used with protease inhibitors, ketoconazole, itraconazole, erythromycin or clarithromycin [EU-SmPC, translated].",
    adult: [{ ind: "Hypertension", text: "10–20 mg once daily.", calc: ["htn"] }],
    child: [{ ind: "—", text: "Not for use." }] }
});

FDB_M("ademetionine", {
  inn: "Ademetionine (S-adenosyl-L-methionine)", atc: "A16AA02", cls: "Methyl donor (amino-acid derivative)",
  linked: ["clomipramine", "fluoxetine", "cyanocobalamin", "folic-acid"],
  forms: ["Gastro-resistant tablets 200 mg and 400 mg [EU-SmPC].", "Powder + solvent for injection 100 mg and 200 mg (500 mg vials elsewhere) [EU-SmPC]."],
  moa: "Physiological methyl donor in transmethylation reactions [UNVERIFIED-KNOWLEDGE].",
  pk: ["Pharmacokinetics similar in chronic liver disease and healthy volunteers [EU-SmPC].", "Levels fall with vitamin B12 or folate deficiency [EU-SmPC]."],
  ind: { adult: ["Depressive syndromes in adults (Italian label) [EU-SmPC].", "Intrahepatic cholestasis is also licensed in several countries [UNVERIFIED-KNOWLEDGE]."], paed: ["Not established [EU-SmPC]."] },
  adult: [["Tablets — initial", "400 mg 2–3 times a day for 15–30 days (800–1200 mg/day), whole, between meals [EU-SmPC]."], ["Tablets — maintenance", "200 mg 2–3 times a day [EU-SmPC]."], ["Injection", "100–400 mg/day IM or slow IV (IV diluted in 250 mL saline) in 15–20-day cycles [EU-SmPC]."]],
  paed: { tiers: ["Not established [EU-SmPC]."], transition: "Adults.", calcNote: "Fixed-dose calculator." },
  adj: { renal: "Limited data — caution [EU-SmPC].", hepatic: "Monitor ammonia in cirrhosis or hyperammonaemia (oral use) [EU-SmPC].", preg: "Only if absolutely necessary in the first two trimesters; breast-feeding only if benefit outweighs risk [EU-SmPC].", other: "Serotonin syndrome reported with clomipramine — caution with SSRIs, tricyclics, tryptophan and herbal serotonergics [EU-SmPC]." },
  tox: { human: "Not detailed — contact poison centre [EU-SmPC].", animal: LD, manage: "Supportive [EU-SmPC]." },
  contra: ["Hypersensitivity; genetic defects of the methionine cycle causing homocystinuria or hyperhomocysteinaemia (e.g. cystathionine beta-synthase deficiency, B12 metabolism defects) [EU-SmPC]."],
  ae: { common: ["Headache, nausea, diarrhoea, anxiety, insomnia [EU-SmPC]."], serious: ["Switch to hypomania or mania in bipolar disorder [EU-SmPC]", "Suicidal thoughts early in treatment of depression [EU-SmPC]"] },
  monitor: ["Mood and suicidality, especially early [EU-SmPC].", "Vitamin B12 and folate in those at risk (pregnancy, anaemia, liver disease, vegans) [EU-SmPC]."],
  local: notBT(),
  calc: [
    { drug: "ademetionine", indication_id: "adult", label: "Initial oral — 400 mg 2–3 times daily (adult)", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 400, unit: "mg", per: "dose" }, interval_h: 8, caps: { max_single: 400, max_daily: 1200, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "gastro-resistant tablet", strength: 400, unit: "mg" }, { form: "gastro-resistant tablet", strength: 200, unit: "mg" }], rounding: "Whole tablet; swallow whole between meals", flags: ["15–30 days, then 200 mg 2–3 × daily", "Not in bipolar disorder", "Caution with SSRIs/tricyclics"], sources: ["EU-SmPC"] }
  ],
  sources: [EU("Samyr 100 mg/5 mL, 200 mg/5 mL injection and 200 mg gastro-resistant tablet (Italian SmPC, French translation hosted by ANSM, Oct 2025) — translated from French", "https://ansm.sante.fr/uploads/2025/10/10/20251010-aac-samyr-100-200-mg-rcp-italien.pdf", "French National Agency for Medicines (ANSM)"), NEML_SRC],
  dose: { tagline: "Methyl-donor used for depression (and liver cholestasis in some countries) — 400 mg 2–3 times daily, then 200 mg.",
    cautionTitle: "Bipolar disorder and suicidality",
    caution: "Ademetionine use is not recommended in patients with bipolar disorder. Some reports describe a switch from depression to hypomania or mania during ademetionine treatment ... Depression is associated with an increased risk of suicidal thoughts, self-harm and suicide; patients should be closely monitored until improvement [EU-SmPC, translated].",
    adult: [{ ind: "Depression (oral)", text: "400 mg 2–3 × daily, then 200 mg 2–3 × daily.", calc: ["adult"] }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("silymarin", {
  inn: "Silymarin (milk thistle fruit extract)", atc: "A05BA03", cls: "Herbal liver therapy",
  linked: ["ademetionine"],
  forms: ["Hard capsules of milk thistle extract = 108 mg silymarin (HPLC) / 140 mg (DNPH), as silibinin (Legalon forte) [EU-SmPC]."],
  moa: "Herbal medicine for liver disease [EU-SmPC].",
  pk: ["Not detailed in the source [NEP]."],
  ind: { adult: ["Supportive treatment of chronic inflammatory liver disease, cirrhosis and toxic liver damage; not for acute poisoning [EU-SmPC]."], paed: ["Not under 12 years [EU-SmPC]."] },
  adult: [["Adults and adolescents ≥ 12 y", "1 capsule (140 mg DNPH) three times daily, swallowed whole; duration set by the doctor [EU-SmPC]."]],
  paed: { tiers: ["Not under 12 years (insufficient data) [EU-SmPC]."], transition: "Adult dose from 12.", calcNote: "Fixed-dose calculator (mg silymarin by DNPH)." },
  adj: { preg: "Should not be used in pregnancy or breast-feeding (insufficient data) [EU-SmPC].", other: "No interactions known [EU-SmPC]." },
  tox: { human: "No intoxication symptoms observed [EU-SmPC].", animal: LD, manage: "Symptomatic; no antidote [EU-SmPC]." },
  contra: ["Hypersensitivity to milk thistle or other Asteraceae (daisy family) [EU-SmPC]."],
  ae: { common: ["Rare GI upset, mild laxative effect [EU-SmPC]."], serious: ["Very rare hypersensitivity (rash, breathlessness) [EU-SmPC]"] },
  monitor: ["Does not replace avoiding the liver toxin (alcohol); seek a doctor if jaundiced [EU-SmPC]."],
  local: notBT(),
  calc: [
    { drug: "silymarin", indication_id: "liver", label: "Chronic liver disease (supportive) — 140 mg three times daily (≥ 12 y)", route: "PO", population: pop(144, null, null, null),
      basis: "fixed", dose: { value: 140, unit: "mg", per: "dose" }, interval_h: 8, caps: { max_single: 140, max_daily: 420, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "capsule (DNPH-assayed)", strength: 140, unit: "mg" }], rounding: "Whole capsule", flags: ["Strength labels differ: 108 mg (HPLC) = 140 mg (DNPH)", "Not for acute poisoning", "Stop alcohol"], sources: ["EU-SmPC"] }
  ],
  sources: [EU("Legalon forte Madaus Hartkapseln (Germany) — Fachinformation, translated from German", "https://www.fachinfo.de/pdf/006904", "Dec 2025 (Fachinfo-Service)"), NEML_SRC],
  dose: { tagline: "Milk-thistle extract as supportive care in chronic liver disease — 1 capsule three times daily.",
    cautionTitle: "Supportive only",
    caution: "Drug therapy does not replace avoiding the causes of liver damage (alcohol). In jaundice (light to dark yellow skin, yellow whites of the eyes) a doctor should be consulted. Not intended for treating acute poisoning [EU-SmPC, translated].",
    adult: [{ ind: "Chronic liver disease", text: "1 capsule TDS.", calc: ["liver"] }],
    child: [{ ind: "< 12 y", text: "Not used." }] }
});

})();
/* Brands (PharmEasy India, MedEx Bangladesh), 2026-12-11 — not yet checked for this batch; left empty */
(function(){ const B = {};
  Object.entries(B).forEach(([id,b]) => { if (window.FDB && window.FDB[id] && !((window.FDB[id].brands||{}).IN||[]).length) window.FDB[id].brands = b; }); })();
