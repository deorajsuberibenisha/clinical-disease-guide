/* Clinical Disease Guide — Drug monograph database, batch FX-79 (12 Dec 2026): metamizole sodium, molsidomine, nitrendipine, nitroxoline, nicergoline.
   No US or UK labels exist. Sources: German Fachinformation; EMA referral for nicergoline (translated, tag EU-SmPC).
   Research copies in _work/research/intl2/. Same rules as js/fdb-a2.js. Uses FDB_M from js/fdb-a2.js (must load after it). */
(function () { // FX-79 scope
const NEML_SRC = ["BT-NEML", "National Essential Medicines List 2025 — Ministry of Health, Bhutan", ""];
const notBT = (alt) => ({ neml: "Not on the Bhutan NEML 2025 [BT-NEML]." + (alt ? " " + alt : ""), strengths: "Not available through the Bhutan formulary.", stg: "Not in Bhutan STG 2024 [BT-STG]." });
const LD = "Animal LD50: Not established in primary source. [NEP]";
const pop = (a, b, w1, w2) => ({ min_age_months: a, max_age_months: b, min_weight_kg: w1, max_weight_kg: w2 });
const ADULT = pop(216, null, null, null);
const EU = (t, url, rev) => ["EU-SmPC", t + " — " + rev, url];
const FI = "Fachinfo-Service (Germany)";

FDB_M("metamizole-sodium", {
  inn: "Metamizole sodium (dipyrone)", atc: "N02BB02", cls: "Pyrazolone non-opioid analgesic and antipyretic",
  linked: ["paracetamol", "ibuprofen", "tramadol", "morphine"],
  forms: ["Film-coated tablets 500 mg; oral drops 500 mg/mL (20 drops = 1 mL; 1 drop = 25 mg); injection 500 mg/mL (2 mL, 5 mL); suppositories (Novalgin) [EU-SmPC]."],
  moa: "Pyrazolone analgesic, antipyretic and spasmolytic; active metabolites 4-methylaminoantipyrine (MAA) and 4-aminoantipyrine (AA) [EU-SmPC].",
  pk: ["Hydrolysed to MAA; metabolite half-lives about 2.7 h (MAA), 3.7 h (AA), 9.5 h (AAA), 11.2 h (FAA); about 96% of an IV dose excreted in urine [EU-SmPC].", "Clear effect 30–60 min after oral dosing [EU-SmPC]."],
  ind: { adult: ["Severe acute pain after injury or surgery; colic; tumour pain; other severe acute or chronic pain where other treatment is not indicated; high fever not responding to other measures [EU-SmPC]."], paed: ["Children: drops or suppositories, weight-based [EU-SmPC]."] },
  adult: [["Adults and adolescents ≥ 15 y (> 53 kg), oral", "500–1000 mg per dose, up to 4 times a day at 6–8 h intervals; max 4000 mg a day [EU-SmPC]."], ["IV/IM (adults ≥ 15 y)", "1000 mg per dose up to 4 times a day; if needed single dose up to 2500 mg and 5000 mg a day. Inject IV very slowly (risk of hypotension) [EU-SmPC]."], ["Elderly, poor general condition, reduced creatinine clearance; renal or hepatic impairment", "Lower doses; avoid repeated high doses [EU-SmPC]."]],
  paed: { tiers: ["Children and adolescents up to 14 y: 8–16 mg/kg per dose, up to 4 times a day; for fever 10 mg/kg is usually enough (drops) [EU-SmPC].", "Injection not recommended under 3 months [EU-SmPC].", "500 mg tablets not recommended under 15 years [EU-SmPC]."], transition: "Adult dosing from 15 years and > 53 kg.", calcNote: "Weight-based child calculator uses 10 mg/kg (fever dose); this calculator starts at 3 months — label table runs from under 12 months/under 9 kg without a stated lower age for drops [EU-SmPC]." },
  adj: { renal: "Reduced elimination — avoid repeated high doses; short use needs no reduction [EU-SmPC].", hepatic: "As renal; stop and check liver tests if drug-induced liver injury is suspected; do not re-use [EU-SmPC].", preg: "1st and 2nd trimester only single doses if no alternative; contraindicated in the third trimester. Metabolites pass into breast milk in considerable amounts — avoid repeated use while breast-feeding [EU-SmPC].", other: "Methotrexate (more haematotoxicity), ciclosporin (lower levels), bupropion, efavirenz, methadone, valproate, tacrolimus, sertraline (CYP2B6/3A4 induction lowers levels); low-dose aspirin antiplatelet effect reduced [EU-SmPC]." },
  tox: { human: "Nausea, vomiting, abdominal pain, renal impairment up to acute renal failure; rarely CNS effects (dizziness, somnolence, coma, convulsions), hypotension, tachycardia [EU-SmPC].", animal: LD, manage: "No specific antidote; reduce absorption early (charcoal); metabolite MAA is dialysable [EU-SmPC]." },
  contra: ["Previous agranulocytosis from metamizole or other pyrazolones/pyrazolidines; impaired bone-marrow function or haematopoietic disease; hypersensitivity to pyrazolones/pyrazolidines (including previous agranulocytosis or severe skin reaction); analgesic-asthma syndrome or analgesic intolerance of urticaria–angioedema type; G6PD deficiency (haemolysis); acute intermittent hepatic porphyria; third trimester of pregnancy [EU-SmPC]."],
  ae: { common: ["Hypotensive reactions (especially IV) [EU-SmPC]."], serious: ["Agranulocytosis (can be fatal, also after previous uneventful use), thrombocytopenia, pancytopenia [EU-SmPC]", "Anaphylactic shock — higher risk with parenteral use [EU-SmPC]", "SJS, TEN, DRESS [EU-SmPC]", "Drug-induced liver injury (acute hepatitis) [EU-SmPC]", "Acute renal failure, interstitial nephritis [EU-SmPC]"] },
  monitor: ["Stop at once and check full blood count if neutrophils fall < 1,500/mm³, or with fever, sore throat, mouth ulcers or bleeding [EU-SmPC].", "Tell patients to seek help immediately with signs of agranulocytosis or liver injury [EU-SmPC].", "BP and haemodynamics with IV use, high fever, hypovolaemia or unstable circulation [EU-SmPC]."],
  local: notBT("Paracetamol or ibuprofen are the NEML alternatives; metamizole is not used in the US or UK because of agranulocytosis risk [UNVERIFIED-KNOWLEDGE]."),
  calc: [
    { drug: "metamizole-sodium", indication_id: "adult", label: "Severe pain / refractory fever — 1000 mg every 6 h (≥ 15 y and > 53 kg)", route: "PO", population: pop(180, null, 53, null),
      basis: "fixed", dose: { value: 1000, unit: "mg", per: "dose" }, interval_h: 6, caps: { max_single: 1000, max_daily: 4000, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "tablet", strength: 500, unit: "mg" }, { form: "oral drops", strength: 500, unit: "mg/mL" }], rounding: "1–2 tablets", renal_note: "Renal or hepatic impairment: avoid repeated high doses.", flags: ["Agranulocytosis risk — stop if fever, sore throat or mouth ulcers", "Contraindicated in 3rd trimester"], sources: ["EU-SmPC"] },
    { drug: "metamizole-sodium", indication_id: "child", label: "Child fever / pain — 10 mg/kg per dose up to 4 times a day (drops; label range 8–16 mg/kg)", route: "PO", population: pop(3, 180, 5, 53),
      basis: "mg_per_kg", dose: { value: 10, unit: "mg", per: "kg" }, interval_h: 6, caps: { max_single: 1000, max_daily: 4000, unit: "mg" }, weight_basis: "actual",
      formulations: [{ form: "oral drops", strength: 500, unit: "mg/mL" }], rounding: "Whole drops (1 drop = 25 mg)", flags: ["Agranulocytosis risk", "Label range 8–16 mg/kg per dose for pain"], sources: ["EU-SmPC"] }
  ],
  sources: [EU("Novalgin Filmtabletten 500 mg (Germany) — Fachinformation, translated from German", "https://fachinfo.de/pdf/014708", "Oct 2023 (" + FI + ")"), EU("Novalgin Tropfen 500 mg/ml (Germany) — Fachinformation, translated from German", "https://fachinfo.de/pdf/014710", FI), EU("Novalgin Injektionslösung (Germany) — Fachinformation, translated from German", "https://fachinfo.de/pdf/014709", FI), NEML_SRC],
  dose: { tagline: "Strong non-opioid analgesic/antipyretic used across Europe and Latin America — 500–1000 mg up to 4 times a day; agranulocytosis is the key risk.",
    cautionTitle: "Agranulocytosis",
    caution: "Treatment with metamizole can cause agranulocytosis, which can be fatal. It can occur even if metamizole was previously used without complications. If neutropenia (< 1,500 neutrophils/mm³) occurs, treatment must be stopped immediately and the full blood count monitored until it normalises [EU-SmPC, translated].",
    adult: [{ ind: "Severe pain / fever", text: "500–1000 mg up to QDS, max 4 g/day.", calc: ["adult"] }],
    child: [{ ind: "Fever / pain", text: "8–16 mg/kg per dose (fever 10 mg/kg), up to QDS.", calc: ["child"] }] }
});

FDB_M("molsidomine", {
  inn: "Molsidomine", atc: "C01DX12", cls: "Nitric-oxide donor (sydnonimine) antianginal",
  linked: ["isosorbide-mononitrate", "sildenafil", "riociguat"],
  forms: ["Tablets 2 mg, 4 mg (forte); prolonged-release tablets 8 mg (retard); injection 2 mg IV (Corvaton) [EU-SmPC]."],
  moa: "Prodrug releasing nitric oxide; venodilator reducing preload, like nitrates [UNVERIFIED-KNOWLEDGE].",
  pk: ["Delayed onset — not for acute angina attacks [EU-SmPC].", "No tolerance development reported by the label [EU-SmPC]."],
  ind: { adult: ["Prophylaxis and long-term treatment of angina pectoris when other drugs are not indicated, not tolerated or not effective enough, and in elderly patients [EU-SmPC]."], paed: ["Not established [NEP]."] },
  adult: [["2 mg tablets", "Usually 2 mg twice daily (some patients 1 mg twice daily); if needed 2–4 mg three times daily, up to 4 mg four times daily (16 mg/day) [EU-SmPC]."], ["8 mg retard", "8 mg once or twice daily; up to 8 mg three times daily (24 mg/day); mild cases 4 mg twice daily [EU-SmPC]."], ["Liver/kidney disease, decompensated heart failure, other vasoactive drugs", "A lower starting dose may be sufficient [EU-SmPC]."]],
  paed: { tiers: ["Not established [NEP]."], transition: "Adults.", calcNote: "Fixed-dose calculators." },
  adj: { renal: "Lower starting dose may suffice [EU-SmPC].", hepatic: "Lower starting dose may suffice [EU-SmPC].", preg: "Do not use in pregnancy (no human safety data); contraindicated in breast-feeding [EU-SmPC].", other: "Contraindicated with PDE-5 inhibitors (sildenafil, vardenafil, tadalafil), other NO donors and soluble guanylate cyclase stimulators (riociguat); additive hypotension with other vasodilators and alcohol [EU-SmPC]." },
  tox: { human: "Hypotension, headache [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "Lie flat, raise legs, volume; vasopressors if needed [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Hypersensitivity; acute circulatory failure (shock, collapse); severe hypotension (systolic < 100 mmHg); breast-feeding; concomitant PDE-5 inhibitors; other NO donors or soluble guanylate-cyclase stimulators such as riociguat [EU-SmPC]."],
  ae: { common: ["Headache, especially at the start, usually settling [EU-SmPC]."], serious: ["Hypotension, orthostatic dysregulation [EU-SmPC]"] },
  monitor: ["BP — caution in HOCM, constrictive pericarditis, tamponade, low filling pressures (acute MI, LV failure), aortic or mitral stenosis [EU-SmPC].", "Fresh MI: only after circulatory stabilisation with close monitoring [EU-SmPC]."],
  local: notBT("Isosorbide mononitrate/dinitrate are the usual long-acting antianginal nitrates [UNVERIFIED-KNOWLEDGE]."),
  calc: [
    { drug: "molsidomine", indication_id: "ir", label: "Angina prophylaxis — 2 mg twice daily (IR tablets; up to 16 mg/day)", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 2, unit: "mg", per: "dose" }, interval_h: 12, caps: { max_single: 4, max_daily: 16, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "tablet", strength: 2, unit: "mg" }, { form: "tablet", strength: 4, unit: "mg" }], rounding: "Half or whole tablets", flags: ["Not for an acute attack", "Never with sildenafil/tadalafil/vardenafil or riociguat"], sources: ["EU-SmPC"] },
    { drug: "molsidomine", indication_id: "retard", label: "Angina prophylaxis — 8 mg retard once or twice daily (max 24 mg/day)", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 8, unit: "mg", per: "dose" }, interval_h: 12, caps: { max_single: 8, max_daily: 24, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "prolonged-release tablet", strength: 8, unit: "mg" }], rounding: "Whole or half tablet (do not crush)", flags: ["Not for an acute attack"], sources: ["EU-SmPC"] }
  ],
  sources: [EU("Corvaton 2 mg / forte 4 mg / retard 8 mg Tabletten (Germany) — Fachinformation, translated from German", "https://fachinfo.de/pdf/000470", "Oct 2023 (" + FI + ")"), NEML_SRC],
  dose: { tagline: "Oral NO donor for chronic stable angina — 2 mg twice daily or 8 mg retard once or twice daily.",
    cautionTitle: "PDE-5 inhibitors",
    caution: "Corvaton and medicines for erectile dysfunction containing phosphodiesterase-5 inhibitors such as sildenafil, vardenafil or tadalafil must not be used together. Concomitant use of nitric-oxide donors in any form and soluble guanylate-cyclase stimulators (e.g. riociguat) is contraindicated because of increased risk of hypotension [EU-SmPC, translated].",
    adult: [{ ind: "Angina prophylaxis", text: "2 mg BD → up to 16 mg/day; or 8 mg retard OD–TDS.", calc: ["ir", "retard"] }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("nitrendipine", {
  inn: "Nitrendipine", atc: "C08CA08", cls: "Dihydropyridine calcium-channel blocker",
  linked: ["nifedipine", "amlodipine", "rifampicin"],
  forms: ["Tablets 10 mg and 20 mg [EU-SmPC]."],
  moa: "Dihydropyridine calcium-channel blocker causing arterial vasodilatation [UNVERIFIED-KNOWLEDGE].",
  pk: ["Almost completely metabolised in the liver (CYP3A4) with marked first-pass effect; higher levels in chronic liver disease; no renal adjustment needed [EU-SmPC]."],
  ind: { adult: ["Essential hypertension [EU-SmPC]."], paed: ["Safety and efficacy under 18 not established [EU-SmPC]."] },
  adult: [["Hypertension", "20 mg once daily in the morning, or 10 mg twice daily; if needed increase stepwise to 20 mg twice daily (max 40 mg/day). Take after a meal, not with grapefruit juice [EU-SmPC]."], ["Hepatic impairment", "Start with 10 mg with frequent BP checks [EU-SmPC]."]],
  paed: { tiers: ["Not established under 18 [EU-SmPC]."], transition: "Adults.", calcNote: "Fixed-dose calculator." },
  adj: { renal: "No dose adjustment [EU-SmPC].", hepatic: "Start 10 mg; effect may be stronger and longer in severe impairment [EU-SmPC].", preg: "Contraindicated in pregnancy and breast-feeding [EU-SmPC].", other: "CYP3A4 inhibitors (azoles, macrolides, HIV protease inhibitors, grapefruit) raise levels; inducers lower; rifampicin contraindicated [EU-SmPC]." },
  tox: { human: "Flushing, headache, hypotension with collapse, tachycardia or bradycardia [EU-SmPC].", animal: LD, manage: "Gastric lavage and charcoal; dopamine or noradrenaline for severe hypotension; IV calcium gluconate/chloride 10% (10 mL repeated, then infusion; watch for hypercalcaemia); dialysis not useful [EU-SmPC]." },
  contra: ["Hypersensitivity; unstable angina; acute MI within 4 weeks; pregnancy and breast-feeding; concomitant rifampicin [EU-SmPC]."],
  ae: { common: ["Headache, flushing, oedema, palpitations [EU-SmPC]."], serious: ["Hypotension; angina aggravation [UNVERIFIED-KNOWLEDGE]", "Gingival hyperplasia; raised liver enzymes [EU-SmPC]"] },
  monitor: ["BP; caution in heart failure and aortic stenosis [UNVERIFIED-KNOWLEDGE]."],
  local: notBT("Amlodipine or nifedipine are NEML-type dihydropyridine alternatives [UNVERIFIED-KNOWLEDGE]."),
  calc: [
    { drug: "nitrendipine", indication_id: "htn", label: "Essential hypertension — 20 mg once daily (max 40 mg/day)", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 20, unit: "mg", per: "dose" }, interval_h: 24, caps: { max_single: 20, max_daily: 40, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "tablet", strength: 10, unit: "mg" }, { form: "tablet", strength: 20, unit: "mg" }], rounding: "Whole tablet", flags: ["Hepatic impairment: start 10 mg", "No grapefruit juice; no rifampicin"], sources: ["EU-SmPC"] }
  ],
  sources: [EU("Nitrendipin-ratiopharm 10 mg / 20 mg Tabletten (Germany) — Fachinformation, translated from German", "https://fachinfo.de/pdf/001903", "Oct 2020 (" + FI + ")"), NEML_SRC],
  dose: { tagline: "Dihydropyridine for essential hypertension — 20 mg each morning, up to 20 mg twice daily.",
    cautionTitle: "Rifampicin",
    caution: "Based on experience with the structurally similar calcium antagonist nifedipine, rifampicin is expected to accelerate the metabolism of nitrendipine through enzyme induction so that effective plasma levels are not reached. Concomitant use of rifampicin is therefore contraindicated [EU-SmPC, translated].",
    adult: [{ ind: "Hypertension", text: "20 mg OD (or 10 mg BD) → max 40 mg/day.", calc: ["htn"] }],
    child: [{ ind: "< 18 y", text: "Not established." }] }
});

FDB_M("nitroxoline", {
  inn: "Nitroxoline", atc: "J01XX07", cls: "Urinary antibacterial (8-hydroxyquinoline)",
  linked: ["nitrofurantoin", "fosfomycin"],
  forms: ["Soft capsules 250 mg (Nitroxolin forte); 150 mg (Nilox midi) [EU-SmPC]."],
  moa: "Chelates divalent metal ions needed by bacteria and yeasts [UNVERIFIED-KNOWLEDGE].",
  pk: ["Mainly renal excretion as glucuronide and sulfate conjugates; urinary half-life about 2 h [EU-SmPC]."],
  ind: { adult: ["Acute and chronic lower urinary tract infections (cystitis, urethritis, ureteritis) with susceptible bacteria and yeasts; prophylaxis of recurrence [EU-SmPC]."], paed: ["Not covered by this label [NEP]."] },
  adult: [["Acute UTI", "250 mg three times daily, preferably before main meals (or 1–2 h after if stomach is sensitive) [EU-SmPC]."], ["Chronic UTI / recurrence prophylaxis", "250–500 mg (1–2 capsules) a day [EU-SmPC]."]],
  paed: { tiers: ["Not covered by this label [NEP]."], transition: "Adults.", calcNote: "Fixed-dose calculator." },
  adj: { renal: "Severe renal impairment: contraindicated [EU-SmPC].", hepatic: "Severe hepatic impairment: contraindicated; check liver tests during long-term use [EU-SmPC].", preg: "No human data — not recommended in pregnancy; do not use while breast-feeding [EU-SmPC]." },
  tox: { human: "Not detailed here [NEP].", animal: LD, manage: "Supportive [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Hypersensitivity to nitroxoline, soya oil, Ponceau 4R (E124) or other excipients; severe renal or hepatic impairment [EU-SmPC]."],
  ae: { common: ["GI upset (nausea, vomiting, diarrhoea), usually settling [EU-SmPC].", "Harmless yellow colouring of urine [EU-SmPC]."], serious: ["Severe allergic reactions (soya oil, Ponceau 4R) [EU-SmPC]", "Very rarely dizziness and unsteady gait [EU-SmPC]"] },
  monitor: ["Liver tests during long-term use [EU-SmPC]."],
  local: notBT("Nitrofurantoin is the usual NEML-type alternative for cystitis [UNVERIFIED-KNOWLEDGE]."),
  calc: [
    { drug: "nitroxoline", indication_id: "acute", label: "Acute cystitis — 250 mg three times daily (adult)", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 250, unit: "mg", per: "dose" }, interval_h: 8, caps: { max_single: 250, max_daily: 750, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "capsule", strength: 250, unit: "mg" }], rounding: "Whole capsule", renal_note: "Severe renal impairment: contraindicated.", flags: ["Urine turns yellow (harmless)", "Contains soya oil"], sources: ["EU-SmPC"] }
  ],
  sources: [EU("Nitroxolin forte 250 mg Weichkapseln (Germany) — Fachinformation, translated from German", "https://fachinfo.de/pdf/009370", "Jun 2021 (" + FI + ")"), NEML_SRC],
  dose: { tagline: "Old urinary antiseptic still used in Germany for cystitis and recurrence prevention — 250 mg three times daily.",
    cautionTitle: "Excipient allergy",
    caution: "Do not use in hypersensitivity to nitroxoline, soybean oil, Ponceau 4R (E124) or any other ingredient, or in severe kidney or liver dysfunction. Soya oil and Ponceau 4R can rarely cause severe allergic reactions [EU-SmPC, translated].",
    adult: [{ ind: "Acute UTI", text: "250 mg TDS.", calc: ["acute"] }, { ind: "Prophylaxis", text: "250–500 mg daily." }],
    child: [{ ind: "—", text: "Not covered." }] }
});

FDB_M("nicergoline", {
  inn: "Nicergoline", atc: "C04AE02", cls: "Ergot derivative (alpha-1 blocker)",
  linked: ["donepezil", "ergotamine"],
  forms: ["Film-coated tablets 10 mg and 30 mg [EU-SmPC]."],
  moa: "Ergoline derivative with alpha-1 adrenoceptor blocking action [EU-SmPC].",
  pk: ["Metabolised by CYP2D6 [EU-SmPC]."],
  ind: { adult: ["German label: supportive treatment of age-related cognitive impairment (organic brain syndrome) with reduced concentration, memory, orientation and sleep disturbance [EU-SmPC].", "EMA 2013 referral: benefits of ergot derivatives including nicergoline no longer outweigh risks for circulatory and memory/sensory indications because of fibrosis and ergotism risk [EMA referral, UNVERIFIED-KNOWLEDGE wording]."], paed: ["Not used [NEP]."] },
  adult: [["Usual", "20–30 mg a day in one or more doses (e.g. 10 mg two or three times daily, or 30 mg once daily); up to 60 mg a day if needed [EU-SmPC]."], ["Before starting", "Exclude a specifically treatable underlying disease [EU-SmPC]."]],
  paed: { tiers: ["Not used [NEP]."], transition: "Adults.", calcNote: "Fixed-dose calculator." },
  adj: { preg: "Use in pregnancy only if clearly necessary; indication makes use unlikely [EU-SmPC].", other: "Antihypertensives (additive), antiplatelets/anticoagulants (longer bleeding time), CYP2D6 substrates, drugs affecting uric acid [EU-SmPC]." },
  tox: { human: "Hypotension [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "Supportive [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Hypersensitivity; recent myocardial infarction; acute bleeding; severe bradycardia (< 50/min); tendency to collapse; orthostatic dysregulation; concomitant alpha- or beta-receptor stimulating sympathomimetics [EU-SmPC]."],
  ae: { common: ["Dizziness, GI upset, flushing [UNVERIFIED-KNOWLEDGE]."], serious: ["Fibrosis (pulmonary, cardiac, valvular, retroperitoneal) with ergot alkaloids [EU-SmPC]", "Ergotism (nausea, vomiting, diarrhoea, abdominal pain, peripheral vasoconstriction) [EU-SmPC]"] },
  monitor: ["BP in hypertensive patients (gradual fall) [EU-SmPC].", "Uric acid in gout or hyperuricaemia [EU-SmPC].", "Signs of fibrosis or ergotism [EU-SmPC]."],
  local: notBT("Not recommended — cognitive impairment should be assessed for treatable causes; cholinesterase inhibitors are evidence-based for Alzheimer disease [UNVERIFIED-KNOWLEDGE]."),
  calc: [
    { drug: "nicergoline", indication_id: "adult", label: "Age-related cognitive impairment (German label) — 30 mg once daily (max 60 mg/day)", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 30, unit: "mg", per: "dose" }, interval_h: 24, caps: { max_single: 30, max_daily: 60, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "tablet", strength: 10, unit: "mg" }, { form: "tablet", strength: 30, unit: "mg" }], rounding: "Whole or half tablet", flags: ["EMA 2013: benefit no longer outweighs risk for these uses", "Fibrosis / ergotism risk"], sources: ["EU-SmPC"] }
  ],
  sources: [EU("Nicergolin-neuraxpharm 10 mg / 30 mg Filmtabletten (Germany) — Fachinformation, translated from German", "https://fachinfo.de/pdf/023711", "Jan 2021 (" + FI + ")"), ["EMA", "Ergot derivatives Article 31 referral — nicergoline assessment report (2013)", "https://www.ema.europa.eu/documents/referral/assessment-report-ergot-derivatives-containing-medicinal-products-nicergoline_en.pdf"], NEML_SRC],
  dose: { tagline: "Ergot derivative once used for age-related cognitive decline — EMA 2013 judged its benefits no longer outweigh the risks.",
    cautionTitle: "Fibrosis and ergotism",
    caution: "Fibrosis (e.g. pulmonary, cardiac, valvular and retroperitoneal) has been associated with some ergot alkaloids with agonist activity at the 5-HT2B serotonin receptor. Symptoms of ergotism (including nausea, vomiting, diarrhoea, abdominal pain and peripheral vasoconstriction) have been reported with some ergot alkaloids and their derivatives [EU-SmPC, translated].",
    adult: [{ ind: "Cognitive impairment (label)", text: "20–30 mg/day, max 60 mg.", calc: ["adult"] }],
    child: [{ ind: "—", text: "Not used." }] }
});

})();
/* Brands — not yet checked for this batch; left empty */
(function(){ const B = {};
  Object.entries(B).forEach(([id,b]) => { if (window.FDB && window.FDB[id] && !((window.FDB[id].brands||{}).IN||[]).length) window.FDB[id].brands = b; }); })();
