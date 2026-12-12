/* Clinical Disease Guide — Drug monograph database, batch FX-106 (12 Dec 2026): thiethylperazine, tribenoside, pefloxacin, bemiparin, propyphenazone (with paracetamol and caffeine).
   No US or UK labels exist. Sources: Czech SÚKL SmPCs (translated, tag EU-SmPC).
   Research copies in _work/research/intl4/. Same rules as js/fdb-a2.js. Uses FDB_M from js/fdb-a2.js (must load after it). */
(function () { // FX-106 scope
const NEML_SRC = ["BT-NEML", "National Essential Medicines List 2025 — Ministry of Health, Bhutan", ""];
const notBT = (alt) => ({ neml: "Not on the Bhutan NEML 2025 [BT-NEML]." + (alt ? " " + alt : ""), strengths: "Not available through the Bhutan formulary.", stg: "Not in Bhutan STG 2024 [BT-STG]." });
const LD = "Animal LD50: Not established in primary source. [NEP]";
const pop = (a, b, w1, w2) => ({ min_age_months: a, max_age_months: b, min_weight_kg: w1, max_weight_kg: w2 });
const ADULT = pop(216, null, null, null);
const EU = (t, url, rev) => ["EU-SmPC", t + " — " + rev, url];
const FI = "Fachinfo-Service (Germany)";
const CZ = "SÚKL (Czech Republic)", SU = id => "https://prehledy.sukl.cz/prehledy/v1/dokumenty/" + id;

FDB_M("thiethylperazine", {
  inn: "Thiethylperazine (maleate)", atc: "R06AD03", cls: "Phenothiazine antiemetic",
  linked: ["prochlorperazine", "metoclopramide", "domperidone"],
  forms: ["Coated tablets 6.5 mg; injection 6.5 mg/mL (Torecan) [EU-SmPC]."],
  moa: "Phenothiazine dopamine-receptor blocker in the chemoreceptor trigger zone and vomiting centre [EU-SmPC].",
  pk: ["Hepatic metabolism [UNVERIFIED-KNOWLEDGE]."],
  ind: { adult: ["Nausea and vomiting after cytotoxic chemotherapy, radiotherapy, toxic medicines or surgery [EU-SmPC]."], paed: ["Contraindicated under 15 years (extrapyramidal risk) [EU-SmPC]."] },
  adult: [["Oral", "6.5 mg one to three times daily [EU-SmPC]."], ["Elderly ≥ 75", "Do not treat longer than 2 months (tardive dyskinesia) [EU-SmPC]."]],
  paed: { tiers: ["Under 15 y: contraindicated [EU-SmPC]."], transition: "Adult dose from 15 years.", calcNote: "Adult calculator (from 15 y)." },
  adj: { renal: "Not studied [EU-SmPC].", hepatic: "Monitor liver function with high doses or long use [EU-SmPC].", preg: "Contraindicated in pregnancy and breastfeeding [EU-SmPC].", other: "Marked effect on driving [EU-SmPC]." },
  tox: { human: "Dry mouth, dizziness, confusion, orthostatic hypotension, collapse; coma, areflexia, tachycardia, respiratory depression; dystonia, seizures, agitation [EU-SmPC].", animal: LD, manage: "No antidote; antiparkinson drugs for dystonia, benzodiazepines for seizures, plasma expanders and vasoconstrictors (noradrenaline, not adrenaline) [EU-SmPC]." },
  contra: ["Hypersensitivity to thiethylperazine or phenothiazines; marked CNS depression or coma; clinically significant hypotension; children under 15; Reye's syndrome symptoms; pregnancy; breastfeeding [EU-SmPC]."],
  ae: { common: ["Headache, dizziness, somnolence, restlessness (uncommon) [EU-SmPC]."], serious: ["Extrapyramidal reactions (torticollis, opisthotonus, oculogyric crisis) — mainly young people [EU-SmPC]", "Tardive dyskinesia in elderly [EU-SmPC]", "Hypotension [EU-SmPC]", "Cholestatic jaundice [EU-SmPC]"] },
  monitor: ["Movement disorders; blood pressure [EU-SmPC]."],
  local: notBT("Metoclopramide or ondansetron are usual antiemetics [UNVERIFIED-KNOWLEDGE]."),
  calc: [
    { drug: "thiethylperazine", indication_id: "adult", label: "Nausea/vomiting — 6.5 mg one to three times daily (15 y and over)", route: "PO", population: pop(180, null, null, null),
      basis: "fixed", dose: { value: 6.5, unit: "mg", per: "dose" }, interval_h: 8, caps: { max_single: 6.5, max_daily: 19.5, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "coated tablet", strength: 6.5, unit: "mg", whole: true }], rounding: "Whole tablet", flags: ["Not under 15 y", "Not in pregnancy"], sources: ["EU-SmPC"] }
  ],
  sources: [EU("Torecan 6,5 mg obalené tablety (Czech Republic) — SPC, translated from Czech", SU(13637), "23 Dec 2015 (" + CZ + ")"), NEML_SRC],
  dose: { tagline: "Phenothiazine antiemetic — 6.5 mg one to three times daily; not under 15 years or in pregnancy.",
    cautionTitle: "Extrapyramidal effects",
    caution: "Must not be given to children and adolescents under 15 years (risk of extrapyramidal adverse effects) or with symptoms of Reye's syndrome. In patients aged 75 and over, treatment should not exceed two months because of the risk of involuntary movements. Contraindicated in pregnancy and breastfeeding [EU-SmPC, translated].",
    adult: [{ ind: "N/V", text: "6.5 mg OD–TDS.", calc: ["adult"] }],
    child: [{ ind: "< 15 y", text: "Contraindicated." }] }
});

FDB_M("tribenoside", {
  inn: "Tribenoside", atc: "C05AX05 C05CX01", cls: "Venoactive agent (capillary stabiliser)",
  linked: ["diosmin", "troxerutin"],
  forms: ["Soft capsules 400 mg (Glyvenol); rectal cream/suppository with lidocaine in some countries [EU-SmPC]."],
  moa: "Reduces capillary permeability and oedema; antagonises inflammatory mediators; helps restore basement membrane in haemorrhoid healing [EU-SmPC].",
  pk: ["Rapid oral absorption [EU-SmPC]."],
  ind: { adult: ["Venous circulatory disorders (tired, heavy, swollen legs); varicose syndrome; haemorrhoids; adjunct in phlebitis, periphlebitis, post-thrombotic syndrome and around sclerotherapy [EU-SmPC]."], paed: ["From 12 years [EU-SmPC]."] },
  adult: [["Usual", "400 mg twice daily for several weeks; do not exceed 800 mg/day [EU-SmPC]."]],
  paed: { tiers: ["12–18 y: usually 400 mg in the evening [EU-SmPC].", "Under 12: not indicated [EU-SmPC]."], transition: "Adult dose for adults.", calcNote: "Adult calculator." },
  adj: { renal: "No data [EU-SmPC].", hepatic: "No data [EU-SmPC].", preg: "Avoid unless serious reasons; first-trimester use may be linked to congenital hydrocephalus [EU-SmPC].", other: "Contains ethanol [EU-SmPC]." },
  tox: { human: "No overdose reported; theoretically nausea, vomiting, stomach pain [EU-SmPC].", animal: LD, manage: "Prevent absorption; symptomatic [EU-SmPC]." },
  contra: ["Hypersensitivity [EU-SmPC]."],
  ae: { common: ["GI upset, headache [EU-SmPC]."], serious: ["Anaphylaxis [EU-SmPC]", "Erythema multiforme, Stevens-Johnson syndrome [EU-SmPC]"] },
  monitor: ["Symptoms; stop if rash [UNVERIFIED-KNOWLEDGE]."],
  local: notBT("Diosmin-based venotonics are alternatives [UNVERIFIED-KNOWLEDGE]."),
  calc: [
    { drug: "tribenoside", indication_id: "adult", label: "Venous insufficiency / haemorrhoids — 400 mg twice daily (max 800 mg/day)", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 400, unit: "mg", per: "dose" }, interval_h: 12, caps: { max_single: 400, max_daily: 800, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "soft capsule", strength: 400, unit: "mg", whole: true }], rounding: "Whole capsule", flags: ["Avoid in early pregnancy"], sources: ["EU-SmPC"] }
  ],
  sources: [EU("Glyvenol 400 mg měkké tobolky (Czech Republic) — SPC, translated from Czech", SU(16565), "17 May 2021 (" + CZ + ")"), NEML_SRC],
  dose: { tagline: "Venotonic for heavy legs, varicose veins and haemorrhoids — 400 mg twice daily for weeks; max 800 mg/day.",
    cautionTitle: "Early pregnancy",
    caution: "Glyvenol should not be given to pregnant women unless there are particularly serious reasons; use with caution especially in the first trimester, as treatment in the first to third month of pregnancy may be associated with a higher risk of congenital hydrocephalus in the newborn. Doses above 800 mg/day give no further benefit [EU-SmPC, translated].",
    adult: [{ ind: "Venous disorders", text: "400 mg BD.", calc: ["adult"] }],
    child: [{ ind: "12–18 y", text: "400 mg nightly." }] }
});

FDB_M("pefloxacin", {
  inn: "Pefloxacin (mesilate)", atc: "J01MA03", cls: "Fluoroquinolone antibacterial",
  linked: ["ciprofloxacin", "ofloxacin", "norfloxacin"],
  forms: ["Film-coated tablets 400 mg (Abaktal) [EU-SmPC]."],
  moa: "Inhibits bacterial DNA gyrase and topoisomerase; active mainly against Gram-negative aerobes and staphylococci [EU-SmPC].",
  pk: ["Mainly hepatobiliary elimination — no renal adjustment; not removed by haemodialysis; 75% of serum level in breast milk [EU-SmPC]."],
  ind: { adult: ["Acute uncomplicated cystitis and acute COPD exacerbation — only when usual agents are unsuitable [EU-SmPC].", "Hepatobiliary infections; complicated intra-abdominal infections; gonococcal urethritis/cervicitis; others per label [EU-SmPC]."], paed: ["Contraindicated in growing children and adolescents [EU-SmPC]."] },
  adult: [["Usual", "400 mg every 12 h with food (800 mg/day); max 1200 mg/day [EU-SmPC]."], ["Uncomplicated cystitis", "400 mg once daily [EU-SmPC]."], ["Gonorrhoea", "800 mg single dose [EU-SmPC]."], ["Elderly", "Reduce dose [EU-SmPC]."]],
  paed: { tiers: ["Contraindicated during growth (arthropathy) [EU-SmPC]."], transition: "Adults.", calcNote: "No child calculator." },
  adj: { renal: "No adjustment (hepatobiliary elimination) [EU-SmPC].", hepatic: "Reduce in hepatic impairment [UNVERIFIED-KNOWLEDGE].", preg: "Avoid in pregnancy; stop breastfeeding [EU-SmPC].", other: "Photosensitivity — avoid sun [EU-SmPC]." },
  tox: { human: "Not specified [EU-SmPC].", animal: LD, manage: "Close monitoring and supportive care; haemodialysis ineffective [EU-SmPC]." },
  contra: ["Hypersensitivity to pefloxacin or other quinolones; children and adolescents during growth; history of quinolone tendon damage [EU-SmPC]."],
  ae: { common: ["Insomnia, gastralgia, nausea, vomiting, urticaria, arthralgia, myalgia [EU-SmPC]."], serious: ["Tendon rupture [EU-SmPC]", "Long-lasting disabling irreversible reactions (musculoskeletal, nervous, psychiatric, sensory) [EU-SmPC]", "Pancytopenia, anaphylaxis, seizures, SJS/TEN, myasthenia worsening, acute renal failure [EU-SmPC]", "Pseudomembranous colitis [EU-SmPC]"] },
  monitor: ["Stop at first sign of tendon pain or neuropathy [EU-SmPC]."],
  local: notBT("Ciprofloxacin is the NEML fluoroquinolone [UNVERIFIED-KNOWLEDGE]."),
  calc: [
    { drug: "pefloxacin", indication_id: "adult", label: "Infection — 400 mg every 12 h with food (cystitis 400 mg once daily; max 1200 mg/day)", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 400, unit: "mg", per: "dose" }, interval_h: 12, caps: { max_single: 800, max_daily: 1200, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "film-coated tablet", strength: 400, unit: "mg" }], rounding: "Whole tablet", flags: ["Reserve when usual agents unsuitable", "Tendon rupture risk"], sources: ["EU-SmPC"] }
  ],
  sources: [EU("Abaktal 400 mg potahované tablety (Czech Republic) — SPC, translated from Czech", SU(80188), "7 Mar 2025 (" + CZ + ")"), NEML_SRC],
  dose: { tagline: "Fluoroquinolone — 400 mg every 12 h with food; cystitis 400 mg once daily; reserve when usual agents unsuitable.",
    cautionTitle: "Disabling fluoroquinolone reactions",
    caution: "Very rare long-lasting (months or years), disabling and potentially irreversible serious adverse reactions affecting several body systems (musculoskeletal, nervous, psychiatric and sensory) have been reported with quinolones and fluoroquinolones regardless of age and risk factors. Stop pefloxacin immediately at the first signs or symptoms. Do not use in patients with previous serious quinolone reactions unless no other option. Contraindicated in growing children and after quinolone tendon damage [EU-SmPC, translated].",
    adult: [{ ind: "Infection", text: "400 mg q12h (cystitis 400 mg OD).", calc: ["adult"] }],
    child: [{ ind: "—", text: "Contraindicated." }] }
});

FDB_M("bemiparin", {
  inn: "Bemiparin (sodium)", atc: "B01AB12", cls: "Low-molecular-weight heparin",
  linked: ["enoxaparin", "dalteparin", "heparin"],
  forms: ["Prefilled syringes 2,500 IU/0.2 mL and 3,500 IU/0.2 mL anti-Xa; higher strengths for treatment (Zibor) [EU-SmPC]."],
  moa: "LMWH: anti-factor Xa activity via antithrombin [EU-SmPC].",
  pk: ["SC; consider anti-Xa peak about 4 h after dose if CrCl < 30 [EU-SmPC]."],
  ind: { adult: ["Thromboprophylaxis in general surgery [EU-SmPC].", "Prevention of clotting in the extracorporeal circuit during haemodialysis [EU-SmPC]."], paed: ["Not established [EU-SmPC]."] },
  adult: [["Surgery (moderate risk)", "2,500 IU SC 2 h before or 6 h after surgery, then 2,500 IU every 24 h for at least 7–10 days or while at risk [EU-SmPC]."], ["Haemodialysis (≤ 4 h)", "Single bolus into arterial line at start: < 60 kg 2,500 IU; > 60 kg 3,500 IU [EU-SmPC]."]],
  paed: { tiers: ["Not established [EU-SmPC]."], transition: "Adults.", calcNote: "No child calculator." },
  adj: { renal: "CrCl < 80: no change but monitor; < 30: consider anti-Xa level [EU-SmPC].", hepatic: "Insufficient data; contraindicated in severe hepatic/pancreatic impairment [EU-SmPC].", preg: "Caution in pregnancy; do not breastfeed [EU-SmPC].", other: "LMWHs are not interchangeable — follow product-specific dosing [EU-SmPC]." },
  tox: { human: "Bleeding [EU-SmPC].", animal: LD, manage: "Stop; protamine sulfate for major bleeding (partial anti-Xa reversal) [EU-SmPC]." },
  contra: ["Hypersensitivity incl. heparin, other LMWHs or pork products; history or suspicion of HIT; active bleeding or coagulopathy; severe hepatic or pancreatic impairment; CNS, eye or ear injury or surgery within 2 months [EU-SmPC]."],
  ae: { common: ["Injection-site haematoma/ecchymosis (about 15%); bleeding complications [EU-SmPC]."], serious: ["Heparin-induced thrombocytopenia [EU-SmPC]", "Major bleeding [EU-SmPC]", "Osteoporosis with long use [EU-SmPC]"] },
  monitor: ["Platelet count; bleeding; anti-Xa in severe renal impairment [EU-SmPC]."],
  local: notBT("Enoxaparin or unfractionated heparin are used [UNVERIFIED-KNOWLEDGE]."),
  calc: [
    { drug: "bemiparin", indication_id: "adult", label: "Surgical thromboprophylaxis — 2,500 IU SC once daily (start 2 h pre- or 6 h post-op)", route: "SC", population: ADULT,
      basis: "fixed", dose: { value: 2500, unit: "units", per: "dose" }, interval_h: 24, caps: { max_single: 2500, max_daily: 2500, unit: "units" }, weight_basis: "NEP",
      formulations: [{ form: "prefilled syringe", strength: 12500, unit: "units/mL" }], rounding: "Whole syringe (0.2 mL)", flags: ["Do not expel air bubble", "Not interchangeable with other LMWH"], sources: ["EU-SmPC"] }
  ],
  sources: [EU("Zibor 2500 IU/0,2 ml injekční roztok v předplněné stříkačce (Czech Republic) — SPC, translated from Czech", SU(79418), "1 Apr 2025 (" + CZ + ")"), NEML_SRC],
  dose: { tagline: "LMWH — 2,500 IU SC daily for surgical prophylaxis; single 2,500/3,500 IU bolus for dialysis.",
    cautionTitle: "Not interchangeable; bleeding",
    caution: "Different low-molecular-weight heparins may not be equivalent; the dosing regimen and method of use specific to each product must be followed. Contraindicated with history or suspicion of heparin-induced thrombocytopenia, active bleeding, severe hepatic or pancreatic impairment, and CNS, eye or ear injury or surgery in the last 2 months [EU-SmPC, translated].",
    adult: [{ ind: "Surgical prophylaxis", text: "2,500 IU SC daily ≥ 7–10 d.", calc: ["adult"] }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("propyphenazone", {
  inn: "Propyphenazone (with paracetamol and caffeine)", atc: "N02BB04", cls: "Pyrazolone analgesic (combination)",
  linked: ["paracetamol", "caffeine", "metamizole-sodium"],
  forms: ["Tablet: paracetamol 250 mg + propyphenazone 150 mg + caffeine 50 mg (Saridon) [EU-SmPC]."],
  moa: "Pyrazolone analgesic-antipyretic, combined with paracetamol and caffeine [UNVERIFIED-KNOWLEDGE].",
  pk: ["Paracetamol component drives overdose risk [EU-SmPC]."],
  ind: { adult: ["Headache, toothache, period pain, postoperative pain; pain and fever with upper respiratory infection and flu [EU-SmPC]."], paed: ["12–18 years; not under 12 [EU-SmPC]."] },
  adult: [["Adults", "1–2 tablets per dose, repeat after 4–6 h, up to 3 doses in 24 h; OTC use max 1 week [EU-SmPC]."]],
  paed: { tiers: ["12–18 y: 1 tablet per dose, up to 3 times in 24 h [EU-SmPC].", "Under 12: contraindicated [EU-SmPC]."], transition: "Adult dose for adults.", calcNote: "Calculator counts tablets; max paracetamol 4 g/day." },
  adj: { renal: "Caution; contraindicated in severe renal insufficiency [EU-SmPC].", hepatic: "Caution; contraindicated in severe hepatic impairment (Child-Pugh > 9) and acute hepatitis [EU-SmPC].", preg: "Propyphenazone only when clearly needed [EU-SmPC].", other: "Caution in asthma, chronic rhinitis or urticaria; Gilbert's syndrome [EU-SmPC]." },
  tox: { human: "Paracetamol hepatotoxicity appears 24–48 h or later; hypokalaemia, metabolic acidosis, renal failure [EU-SmPC].", animal: LD, manage: "Lavage within 6 h; N-acetylcysteine within 8 h [EU-SmPC]." },
  contra: ["Hypersensitivity to the actives; pyrazolone derivatives (phenazone, aminophenazone, metamizole) or phenylbutazone; aspirin/NSAID hypersensitivity; G6PD deficiency; acute hepatic porphyria; severe hepatic insufficiency; acute hepatitis; severe renal insufficiency; children under 12 [EU-SmPC]."],
  ae: { common: ["Dizziness, somnolence, GI upset [EU-SmPC]."], serious: ["Blood dyscrasias incl. thrombocytopenia, leucopenia, pancytopenia [EU-SmPC]", "Anaphylaxis [EU-SmPC]", "Bronchospasm/analgesic asthma [EU-SmPC]", "High anion gap metabolic acidosis [EU-SmPC]"] },
  monitor: ["Do not combine with other paracetamol products [EU-SmPC]."],
  local: notBT("Plain paracetamol is the NEML analgesic [UNVERIFIED-KNOWLEDGE]."),
  calc: [
    { drug: "propyphenazone", indication_id: "adult", label: "Pain/fever — 1–2 tablets (each: paracetamol 250 + propyphenazone 150 + caffeine 50 mg), up to 3 doses in 24 h", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 150, value_max: 300, unit: "mg", per: "dose" }, interval_h: 6, caps: { max_single: 300, max_daily: 900, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "tablet (propyphenazone content)", strength: 150, unit: "mg" }], rounding: "Whole tablets", flags: ["Max 3 doses/24 h", "No other paracetamol"], sources: ["EU-SmPC"] }
  ],
  sources: [EU("Saridon tablety (Czech Republic) — SPC, translated from Czech", SU(86209), "14 Oct 2025 (" + CZ + ")"), NEML_SRC],
  dose: { tagline: "Paracetamol + propyphenazone + caffeine — 1–2 tablets per dose, up to 3 times a day; not under 12 years.",
    cautionTitle: "Pyrazolone allergy and liver",
    caution: "Contraindicated in hypersensitivity to pyrazolone derivatives (phenazone, aminophenazone, metamizole), phenylbutazone, aspirin or other NSAIDs, in G6PD deficiency, acute hepatic porphyria, severe hepatic or renal insufficiency, and in children under 12. Because of paracetamol hepatotoxicity, do not exceed the recommended dose or take other paracetamol-containing products; the maximum daily paracetamol dose of 4 g must not be exceeded [EU-SmPC, translated].",
    adult: [{ ind: "Pain/fever", text: "1–2 tab q4–6h, ≤ 3 doses/day.", calc: ["adult"] }],
    child: [{ ind: "12–18 y", text: "1 tab per dose." }] }
});

})();
/* Brands — not yet checked for this batch; left empty */
(function(){ const B = {};
  Object.entries(B).forEach(([id,b]) => { if (window.FDB && window.FDB[id] && !((window.FDB[id].brands||{}).IN||[]).length) window.FDB[id].brands = b; }); })();
