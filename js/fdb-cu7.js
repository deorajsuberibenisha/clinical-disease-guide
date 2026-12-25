/* Clinical Disease Guide — Drug monograph database, batch CU-7 (9 Dec 2026): anaesthesia, hepatitis C, Gram-positive and topical antibiotics, nicorandil.
   Sources: FDA labels (rocuronium, ropivacaine, sofosbuvir); UK SmPCs from the eMC (teicoplanin = Targocid, nicorandil, fusidic acid = Fucidin cream).
   Same rules as js/fdb-a2.js. Uses FDB_M from js/fdb-a2.js (must load after it). */
(function () { // CU-7 scope
const NEML_SRC = ["BT-NEML", "National Essential Medicines List 2025 — Ministry of Health, Bhutan", ""];
const ISMP_SRC = ["ISMP", "ISMP list of high-alert medications in acute care settings — ISMP/ECRI", "https://home.ecri.org/blogs/guidance-insights-tools/high-alert-medications-in-acute-care-settings"];
const CU_DM = id => "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=" + id;
const notBT = (alt) => ({ neml: "Not on the Bhutan NEML 2025 [BT-NEML]." + (alt ? " " + alt : ""), strengths: "Not available through the Bhutan formulary.", stg: "Not in Bhutan STG 2024 [BT-STG]." });
const LD = "Animal LD50: Not established in primary source. [NEP]";
const ADULT = { min_age_months: 216, max_age_months: null, min_weight_kg: null, max_weight_kg: null };
const pop = (a, b, w1, w2) => ({ min_age_months: a, max_age_months: b, min_weight_kg: w1, max_weight_kg: w2 });

FDB_M("rocuronium", {
  inn: "Rocuronium", atc: "M03AC09", cls: "Non-depolarising neuromuscular blocker (aminosteroid)",
  risk: "High-alert — neuromuscular blocking agents are on the ISMP list of high-alert medications [ISMP]",
  linked: ["vecuronium", "suxamethonium", "neostigmine"],
  forms: ["Injection 10 mg/mL (5 mL, 10 mL vials) [FDA]."],
  moa: "Competes with acetylcholine at nicotinic receptors of the motor end-plate [FDA].",
  pk: ["Hepatic and biliary elimination; longer action in the elderly and in liver disease; reversed by sugammadex or neostigmine [UNVERIFIED-KNOWLEDGE]."],
  ind: { adult: ["Adjunct to general anaesthesia for rapid-sequence and routine tracheal intubation and muscle relaxation during surgery or mechanical ventilation [FDA]."], paed: ["From birth (routine intubation) [FDA]."] },
  adult: [["Tracheal intubation", "0.6 mg/kg IV [FDA]."], ["Rapid-sequence intubation", "0.6–1.2 mg/kg IV [FDA]."], ["Maintenance", "0.1, 0.15 or 0.2 mg/kg at 25% recovery of T1 (3 twitches of train-of-four) [FDA]."], ["Infusion", "Start 10–12 mcg/kg/min only after early spontaneous recovery from the intubating dose [FDA]."]],
  paed: { tiers: ["Intubation 0.6 mg/kg; 0.45 mg/kg may be used depending on technique and age [FDA]."], transition: "—", calcNote: "mg/kg; give only with airway control and ventilation." },
  adj: { hepatic: "Longer duration in liver disease [FDA].", other: "Only by clinicians experienced with neuromuscular blockers, with ventilation equipment; use a nerve stimulator [FDA]. Store so it cannot be mistaken for another drug [FDA]. No analgesia or sedation — keep the patient anaesthetised [FDA]." },
  tox: { human: "Prolonged paralysis and apnoea [FDA].", animal: LD, manage: "Ventilate until recovery; reversal agent when appropriate [FDA]." },
  contra: ["Hypersensitivity (including anaphylaxis) to rocuronium or other neuromuscular blockers [FDA]."],
  ae: { common: ["Transient hypotension or hypertension; injection-site pain [UNVERIFIED-KNOWLEDGE]."], serious: ["Anaphylaxis [FDA]", "Residual paralysis; prolonged weakness with long ICU use (myopathy) [FDA]", "Malignant hyperthermia triggers are not excluded [UNVERIFIED-KNOWLEDGE]"] },
  monitor: ["Train-of-four with a peripheral nerve stimulator; ventilation [FDA]."],
  local: notBT("Vecuronium 4 mg is the non-depolarising blocker on the NEML [BT-NEML]."),
  calc: [
    { drug: "rocuronium", indication_id: "intub", label: "Tracheal intubation — 0.6 mg/kg", route: "IV", population: pop(0, null, null, null),
      basis: "mg_per_kg", dose: { value: 0.6, unit: "mg", per: "dose" }, interval_h: null, divided_doses: 1, weight_basis: "Actual body weight",
      formulations: [{ form: "inj", strength: 10, unit: "mg/mL" }], rounding: "0.1 mL", flags: ["Only with airway control and ventilation", "Child: 0.45 mg/kg may be used"], sources: ["FDA"] },
    { drug: "rocuronium", indication_id: "rsi", label: "Rapid-sequence intubation — 0.6–1.2 mg/kg", route: "IV", population: pop(0, null, null, null),
      basis: "mg_per_kg", dose: { value: 0.6, value_max: 1.2, unit: "mg", per: "dose" }, interval_h: null, divided_doses: 1, weight_basis: "Actual body weight",
      formulations: [{ form: "inj", strength: 10, unit: "mg/mL" }], rounding: "0.1 mL", flags: ["Only with airway control and ventilation"], sources: ["FDA"] },
    { drug: "rocuronium", indication_id: "maint", label: "Maintenance bolus — 0.1–0.2 mg/kg", route: "IV", population: pop(0, null, null, null),
      basis: "mg_per_kg", dose: { value: 0.1, value_max: 0.2, unit: "mg", per: "dose" }, interval_h: null, divided_doses: 1, weight_basis: "Actual body weight",
      formulations: [{ form: "inj", strength: 10, unit: "mg/mL" }], rounding: "0.1 mL", flags: ["At 25% recovery (3 twitches of TOF); repeat by response"], sources: ["FDA"] }
  ],
  sources: [["Harriet Lane", "The Harriet Lane Handbook, 23rd ed. (Johns Hopkins Hospital; Elsevier 2023) — Chapter 30 Formulary and Chapter 31 Drugs in Kidney Failure; children's doses checked Dec 2026", ""], ["FDA", "Rocuronium bromide injection — Sagent, label effective 2026-09-22", CU_DM("01825411-be08-4402-b101-cb546291c972")], ISMP_SRC, NEML_SRC],
  dose: { tagline: "Intubating paralytic 0.6 mg/kg (RSI up to 1.2 mg/kg) — airway control essential.", adult: [{ ind: "Intubation", text: "0.6 mg/kg IV.", calc: ["intub"] }, { ind: "RSI", text: "0.6–1.2 mg/kg IV.", calc: ["rsi"] }, { ind: "Maintenance", text: "0.1–0.2 mg/kg.", calc: ["maint"] }], child: [{ ind: "Intubation", text: "0.6 mg/kg (or 0.45 mg/kg).", calc: ["intub"] }] }
});

FDB_M("ropivacaine", {
  inn: "Ropivacaine", atc: "N01BB09", cls: "Amide local anaesthetic (long-acting)",
  risk: "High-alert when given epidurally — epidural/intrathecal medications are on the ISMP list [ISMP]",
  linked: ["bupivacaine", "lidocaine"],
  forms: ["Injection 2 mg/mL (0.2%), 5 mg/mL (0.5%), 7.5 mg/mL, 10 mg/mL; infusion bags 2 mg/mL [FDA]."],
  moa: "Blocks sodium channels in nerve fibres; less motor block and cardiotoxicity than bupivacaine [FDA] [UNVERIFIED-KNOWLEDGE].",
  pk: ["Hepatic CYP1A2 metabolism — fluvoxamine raises levels [FDA]."],
  ind: { adult: ["Surgical anaesthesia: epidural block (including caesarean section), major nerve block, local infiltration [FDA].", "Acute pain: epidural infusion or intermittent bolus (postoperative, labour), local infiltration [FDA]."], paed: ["Not established in the US label [UNVERIFIED-KNOWLEDGE]."] },
  adult: [["Dose", "Varies with the block — follow the label dose table; use incremental doses and the lowest effective dose and concentration [FDA]."], ["Upper limits studied", "Cumulative doses up to 770 mg over 24 hours (block plus postoperative infusion); epidural infusion up to 28 mg/hour for 72 hours was tolerated [FDA]."], ["Test dose", "3–5 mL of a short-acting local anaesthetic with adrenaline before a full epidural block [FDA]."]],
  paed: { tiers: ["Not covered by the US label [UNVERIFIED-KNOWLEDGE]."], transition: "—", calcNote: "No calculator — dose depends on the block (label table)." },
  adj: { hepatic: "Caution in advanced liver disease [FDA].", renal: "Caution in severe kidney disease [FDA].", other: "Not for intra-articular infusion (chondrolysis) [FDA]. Aspirate before and during injection; resuscitation equipment and lipid emulsion ready [FDA] [UNVERIFIED-KNOWLEDGE]." },
  tox: { human: "Systemic toxicity: perioral numbness, tinnitus, seizures, then cardiovascular collapse and arrhythmias [FDA].", animal: LD, manage: "Airway, oxygen, seizure control; lipid emulsion for cardiotoxicity [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Hypersensitivity to ropivacaine or any amide local anaesthetic [FDA]."],
  ae: { common: ["Hypotension, nausea, vomiting, bradycardia, back pain, fever, paraesthesia [FDA]."], serious: ["Local anaesthetic systemic toxicity — seizures, cardiac arrest [FDA]", "Chondrolysis with intra-articular infusion; methaemoglobinaemia [FDA]"] },
  monitor: ["Blood pressure, heart rate, consciousness after each dose [FDA]."],
  local: notBT("Bupivacaine 0.5% (plain and heavy) is the long-acting local anaesthetic on the NEML [BT-NEML]."),
  calc: [],
  sources: [["FDA", "NAROPIN (ropivacaine hydrochloride) injection — Fresenius Kabi (distributor listing), label effective 2026-07-22", CU_DM("6a2f1f6d-026f-4f39-aee0-5b75b8eb5c02")], ISMP_SRC, NEML_SRC],
  dose: { tagline: "Long-acting amide local anaesthetic — dose by block; studied up to 770 mg/24 h.", adult: [{ ind: "Regional anaesthesia/analgesia", text: "Per block — label table; incremental doses." }], child: [{ ind: "—", text: "Not in US label." }] }
});

FDB_M("sofosbuvir", {
  inn: "Sofosbuvir", atc: "J05AP08", cls: "HCV NS5B polymerase inhibitor (nucleotide)",
  linked: ["ribavirin", "daclatasvir", "sofosbuvir-velpatasvir"],
  forms: ["Tablets 200, 400 mg; oral pellets 150, 200 mg [FDA]."],
  moa: "Its active triphosphate terminates HCV RNA chain synthesis by NS5B polymerase [FDA].",
  pk: ["Main metabolite cleared by the kidneys — no dose advice for eGFR < 30 [FDA]."],
  ind: { adult: ["Chronic hepatitis C genotypes 1–4 in combination (with ribavirin ± peginterferon) — per label regimens [FDA]."], paed: ["From 3 years, genotype 2 or 3, with ribavirin [FDA]."] },
  adult: [["Dose", "400 mg once daily with or without food — always in combination, never alone [FDA]."], ["Genotype 2", "With ribavirin for 12 weeks [FDA]."], ["Genotype 3", "With ribavirin for 24 weeks [FDA]."], ["Genotype 1 or 4", "With peginterferon alfa + ribavirin for 12 weeks [FDA]."]],
  paed: { tiers: ["From 3 years: ≥ 35 kg 400 mg; 17 to < 35 kg 200 mg; < 17 kg 150 mg pellets — once daily [FDA]."], transition: "35 kg: adult dose.", calcNote: "Weight bands from the label." },
  adj: { renal: "eGFR under 30 or end-stage kidney disease: no dose recommendation [FDA].", other: "Serious slow heart rate with amiodarone — not recommended together [FDA]. Avoid with P-gp inducers (rifampicin, carbamazepine, phenytoin, St John's wort) [FDA]." },
  tox: { human: "No specific data [FDA].", animal: LD, manage: "Supportive; haemodialysis removes the main metabolite [FDA]." },
  contra: ["Contraindications of the partner drugs (ribavirin, peginterferon) apply — e.g. pregnancy with ribavirin [FDA]."],
  ae: { common: ["Fatigue, headache, nausea, insomnia, anaemia (with ribavirin) [FDA]."], serious: ["HBV reactivation in co-infected patients [FDA]", "Symptomatic bradycardia with amiodarone [FDA]"] },
  monitor: ["HBsAg and anti-HBc before treatment; HCV RNA; blood count with ribavirin [FDA]."],
  local: notBT(),
  calc: [
    { drug: "sofosbuvir", indication_id: "adult", label: "Hepatitis C — adult (in combination)", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 400, unit: "mg", per: "dose" }, interval_h: 24, caps: { max_single: 400, max_daily: 400, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "tab", strength: 400, unit: "mg/tab", whole: true }], rounding: "Whole tablets",
      renal: [{ crcl_min: 0, crcl_max: 29.999, action: "avoid", note: "eGFR under 30 or ESKD: no dose recommendation in the label" }],
      flags: ["Never alone — with ribavirin ± peginterferon per genotype", "Not with amiodarone", "Test for hepatitis B first"], sources: ["FDA"] },
    { drug: "sofosbuvir", indication_id: "child", label: "Hepatitis C genotype 2/3 — child 3 years and older", route: "PO", population: pop(36, 216, null, null),
      basis: "band", bands: [{ min_weight_kg: 0, max_weight_kg: 17, text: "150 mg pellets once daily", daily: 150 }, { min_weight_kg: 17, max_weight_kg: 35, text: "200 mg once daily", daily: 200 }, { min_weight_kg: 35, max_weight_kg: null, text: "400 mg once daily", daily: 400 }],
      weight_basis: "Actual body weight", rounding: "Tablets or pellets", flags: ["With weight-based ribavirin", "Genotype 2: 12 weeks; genotype 3: 24 weeks"], sources: ["FDA"] }
  ],
  sources: [["FDA", "SOVALDI (sofosbuvir) tablets and oral pellets — Gilead, label effective 2024-12-26", CU_DM("80beab2c-396e-4a37-a4dc-40fdb62859cf")], NEML_SRC],
  dose: { tagline: "HCV backbone 400 mg daily — always combined; test for hepatitis B; no amiodarone.", boxedTitle: "Risk of hepatitis B virus reactivation in patients coinfected with HCV and HBV", boxed: "Test all patients for evidence of current or prior hepatitis B virus (HBV) infection before initiating treatment with SOVALDI. HBV reactivation has been reported in HCV/HBV coinfected patients who were undergoing or had completed treatment with HCV direct acting antivirals and were not receiving HBV antiviral therapy. Some cases have resulted in fulminant hepatitis, hepatic failure, and death. Monitor HCV/HBV coinfected patients for hepatitis flare or HBV reactivation during HCV treatment and post-treatment follow-up. Initiate appropriate patient management for HBV infection as clinically indicated [FDA].",
    adult: [{ ind: "Chronic hepatitis C", text: "400 mg daily with ribavirin ± peginterferon.", calc: ["adult"] }], child: [{ ind: "≥ 3 y, genotype 2/3", text: "150–400 mg daily by weight.", calc: ["child"] }] }
});

FDB_M("teicoplanin", {
  inn: "Teicoplanin", atc: "J01XA02", cls: "Glycopeptide antibiotic",
  linked: ["vancomycin", "linezolid"],
  forms: ["Powder for injection 200 mg, 400 mg [UK-SmPC]."],
  moa: "Inhibits Gram-positive cell-wall synthesis [UK-SmPC].",
  pk: ["Very long half-life — loading doses needed; renal excretion; not removed by haemodialysis [UK-SmPC]."],
  ind: { adult: ["Complicated skin and soft-tissue, bone and joint infections, hospital and community-acquired pneumonia, complicated UTI, infective endocarditis, peritonitis with CAPD, bacteraemia — Gram-positive (incl. MRSA) [UK-SmPC].", "Oral: C. difficile diarrhoea [UK-SmPC]."], paed: ["From birth [UK-SmPC]."] },
  adult: [["Skin/soft tissue, pneumonia, UTI", "Load 6 mg/kg every 12 h for 3 doses (IV or IM), then 6 mg/kg once daily; trough > 15 mg/L (FPIA) [UK-SmPC]."], ["Bone/joint, endocarditis", "Load 12 mg/kg every 12 h for 3–5 doses (IV), then 12 mg/kg once daily; trough > 20 (bone) or 30–40 mg/L (endocarditis) [UK-SmPC]."], ["C. difficile", "100–200 mg orally twice daily for 7–14 days [UK-SmPC]."], ["Duration", "Endocarditis usually ≥ 21 days; never over 4 months [UK-SmPC]."]],
  paed: { tiers: ["Over 12 years: as adults [UK-SmPC].", "2 months–12 years: load 10 mg/kg every 12 h × 3, then 6–10 mg/kg once daily [UK-SmPC].", "Neonates and infants under 2 months: load 16 mg/kg once (infusion), then 8 mg/kg once daily [UK-SmPC]."], transition: "12 years: adult doses.", calcNote: "mg/kg on actual weight — the SmPC sets no maximum." },
  adj: { renal: "No change until day 4. Then CrCl 30–80: halve the maintenance dose; CrCl < 30 or haemodialysis: one-third [UK-SmPC].", other: "Infusion reactions (red man syndrome) are rare; check hearing, kidney function and blood count with long use [UK-SmPC]." },
  tox: { human: "Agitation reported with accidental overdose in children [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "Supportive; not dialysable [UK-SmPC]." },
  contra: ["Hypersensitivity to teicoplanin [UK-SmPC]."],
  ae: { common: ["Rash, erythema, pruritus, pain at injection site, fever [UK-SmPC]."], serious: ["Anaphylaxis; severe skin reactions (DRESS, SJS/TEN) [UK-SmPC]", "Nephrotoxicity and ototoxicity, thrombocytopenia [UK-SmPC]"] },
  monitor: ["Trough level after loading and weekly; creatinine; hearing and blood count with long courses [UK-SmPC]."],
  local: notBT("Vancomycin 500 mg injection is the glycopeptide on the NEML [BT-NEML]."),
  calc: [
    { drug: "teicoplanin", indication_id: "load6", label: "Skin/soft tissue, pneumonia, UTI — loading (3 doses)", route: "IV", population: pop(144, null, null, null),
      basis: "mg_per_kg", dose: { value: 6, unit: "mg", per: "dose" }, interval_h: 12, weight_basis: "Actual body weight",
      formulations: [{ form: "vial", strength: 400, unit: "mg/vial" }, { form: "vial", strength: 200, unit: "mg/vial" }], rounding: "Nearest 10 mg", flags: ["3 doses 12 h apart, then 6 mg/kg once daily", "No kidney change until day 4"], sources: ["UK-SmPC"] },
    { drug: "teicoplanin", indication_id: "maint6", label: "Skin/soft tissue, pneumonia, UTI — maintenance (from day 2)", route: "IV", population: pop(144, null, null, null),
      basis: "mg_per_kg", dose: { value: 6, unit: "mg", per: "dose" }, interval_h: 24, weight_basis: "Actual body weight",
      formulations: [{ form: "vial", strength: 400, unit: "mg/vial" }, { form: "vial", strength: 200, unit: "mg/vial" }], rounding: "Nearest 10 mg",
      renal: [{ crcl_min: 30, crcl_max: 80, action: "reduce_dose", set_value: 3, interval_h: 24, note: "From day 4, CrCl 30–80: half the maintenance dose" }, { crcl_min: 0, crcl_max: 29.999, action: "reduce_dose", set_value: 2, interval_h: 24, note: "From day 4, CrCl under 30 or haemodialysis: one-third of the dose" }],
      flags: ["Kidney reduction applies from day 4", "Trough > 15 mg/L (FPIA)"], sources: ["UK-SmPC"] },
    { drug: "teicoplanin", indication_id: "load12", label: "Bone/joint, endocarditis — loading (3–5 doses)", route: "IV", population: pop(144, null, null, null),
      basis: "mg_per_kg", dose: { value: 12, unit: "mg", per: "dose" }, interval_h: 12, weight_basis: "Actual body weight",
      formulations: [{ form: "vial", strength: 400, unit: "mg/vial" }], rounding: "Nearest 10 mg", flags: ["3–5 doses 12 h apart, then 12 mg/kg once daily"], sources: ["UK-SmPC"] },
    { drug: "teicoplanin", indication_id: "child", label: "Child 2 months–12 years — loading", route: "IV", population: pop(2, 144, null, null),
      basis: "mg_per_kg", dose: { value: 10, unit: "mg", per: "dose" }, interval_h: 12, weight_basis: "Actual body weight",
      formulations: [{ form: "vial", strength: 200, unit: "mg/vial" }], rounding: "Nearest 5 mg", flags: ["3 doses 12 h apart, then 6–10 mg/kg once daily"], sources: ["UK-SmPC"] },
    { drug: "teicoplanin", indication_id: "neo", label: "Neonate/infant under 2 months — loading", route: "IV", population: pop(0, 2, null, null),
      basis: "mg_per_kg", dose: { value: 16, unit: "mg", per: "dose" }, interval_h: null, divided_doses: 1, weight_basis: "Actual body weight",
      formulations: [{ form: "vial", strength: 200, unit: "mg/vial" }], rounding: "Nearest 1 mg", flags: ["Once, by infusion; then 8 mg/kg once daily"], sources: ["UK-SmPC"] }
  ],
  sources: [["UK-SmPC", "Targocid 200 mg powder for solution for injection/infusion (teicoplanin) — SmPC, Sanofi, revised Dec 2025 (electronic medicines compendium)", "https://www.medicines.org.uk/emc/product/2926/smpc"], NEML_SRC],
  dose: { tagline: "Once-daily glycopeptide after a 12-hourly load; level-guided.", adult: [{ ind: "Most infections", text: "6 mg/kg q12h × 3, then 6 mg/kg daily.", calc: ["load6", "maint6"] }, { ind: "Bone/joint, endocarditis", text: "12 mg/kg q12h × 3–5, then 12 mg/kg daily.", calc: ["load12"] }], child: [{ ind: "2 months–12 y", text: "10 mg/kg q12h × 3, then 6–10 mg/kg daily.", calc: ["child"] }, { ind: "< 2 months", text: "16 mg/kg once, then 8 mg/kg daily.", calc: ["neo"] }] }
});

FDB_M("nicorandil", {
  inn: "Nicorandil", atc: "C01DX16", cls: "Potassium-channel opener with nitrate action (anti-anginal)",
  linked: ["isosorbide-mononitrate", "trimetazidine"],
  forms: ["Tablets 10, 20 mg [UK-SmPC]."],
  moa: "Opens ATP-sensitive potassium channels and acts as a nitrate — dilates arteries and veins [UNVERIFIED-KNOWLEDGE].",
  pk: ["Twice daily; independent of food [UK-SmPC]."],
  ind: { adult: ["Stable angina in adults not controlled by, or unable to take, first-line drugs (beta-blockers, calcium antagonists) [UK-SmPC]."], paed: ["Not recommended [UK-SmPC]."] },
  adult: [["Stable angina", "Start 10 mg twice daily (5 mg twice daily if prone to headache); usual 10–20 mg twice daily; max 40 mg twice daily [UK-SmPC]."]],
  paed: { tiers: ["Not recommended [UK-SmPC]."], transition: "Adults.", calcNote: "Starting dose." },
  adj: { renal: "No change [UK-SmPC].", hepatic: "No change [UK-SmPC].", other: "Can cause ulcers of the mouth, gut, skin, eyes and anus at any time — stop the drug if they occur [UK-SmPC]." },
  tox: { human: "Vasodilatation, hypotension, reflex tachycardia [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "Raise the legs; fluids; vasopressors if needed [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Shock, severe hypotension, LV dysfunction with low filling pressure, cardiac decompensation [UK-SmPC].", "PDE-5 inhibitors (sildenafil, tadalafil) or riociguat [UK-SmPC].", "Hypovolaemia; acute pulmonary oedema [UK-SmPC].", "Hypersensitivity [UK-SmPC]."],
  ae: { common: ["Headache (especially at the start), dizziness, flushing, nausea, vomiting [UNVERIFIED-KNOWLEDGE]."], serious: ["Ulceration of mouth, GI tract (with haemorrhage, perforation, fistula), skin, eye and anus [UK-SmPC]", "Hyperkalaemia [UNVERIFIED-KNOWLEDGE]"] },
  monitor: ["Mouth, skin and bowel symptoms suggesting ulceration [UK-SmPC]."],
  local: notBT(),
  calc: [
    { drug: "nicorandil", indication_id: "angina", label: "Stable angina — adult starting dose", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 10, unit: "mg", per: "dose" }, interval_h: 12, caps: { max_single: 40, max_daily: 80, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "tab", strength: 10, unit: "mg/tab" }], rounding: "Whole or half tablets", flags: ["5 mg twice daily if prone to headache", "Usual 10–20 mg twice daily; max 40 mg twice daily", "Never with sildenafil or tadalafil"], sources: ["UK-SmPC"] }
  ],
  sources: [["UK-SmPC", "Nicorandil 10 mg tablets — SmPC, revised Jan 2026 (electronic medicines compendium)", "https://www.medicines.org.uk/emc/product/12663/smpc"], NEML_SRC],
  dose: { tagline: "Second-line anti-anginal; stop if ulcers appear; never with PDE-5 inhibitors.", adult: [{ ind: "Stable angina", text: "10 mg twice daily (5–40 mg twice daily).", calc: ["angina"] }], child: [{ ind: "—", text: "Not recommended." }] }
});

FDB_M("fusidic-acid", {
  inn: "Fusidic acid (topical)", atc: "D06AX01", cls: "Topical antibiotic (steroid antibacterial)",
  linked: ["mupirocin"],
  forms: ["Cream 20 mg/g (2%) [UK-SmPC]; ointment (sodium fusidate 2%) [UK-SmPC]."],
  moa: "Inhibits bacterial protein synthesis (elongation factor G) [UNVERIFIED-KNOWLEDGE].",
  pk: ["Penetrates intact skin [UNVERIFIED-KNOWLEDGE]."],
  ind: { adult: ["Primary and secondary skin infections caused by Staphylococcus aureus, streptococci and Corynebacterium minutissimum (e.g. impetigo, infected wounds, erythrasma), alone or with systemic treatment [UK-SmPC]."], paed: ["Children: as adults [UK-SmPC]."] },
  adult: [["Uncovered lesions", "Apply gently three or four times daily [UK-SmPC]."], ["Covered lesions", "Less frequent application may be enough [UK-SmPC]."]],
  paed: { tiers: ["As adults [UK-SmPC]."], transition: "—", calcNote: "Topical — no calculator." },
  adj: { other: "Resistance in S. aureus rises with long or repeated use — keep courses short [UK-SmPC]. Excipients can irritate eyes — care near the eyes [UK-SmPC]." },
  tox: { human: "Not expected with topical use [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "—" },
  contra: ["Hypersensitivity to fusidic acid or excipients [UK-SmPC]."],
  ae: { common: ["Itch, rash, application-site pain or irritation (< 1%) [UK-SmPC]."], serious: ["Hypersensitivity and angioedema [UK-SmPC]", "Contact sensitisation with prolonged use [UK-SmPC]"] },
  monitor: ["Response within about 7 days [UNVERIFIED-KNOWLEDGE]."],
  local: notBT("Mupirocin 2% cream is the topical anti-staphylococcal on the NEML [BT-NEML]."),
  calc: [],
  sources: [["UK-SmPC", "Fucidin 20 mg/g cream (fusidic acid) — SmPC, LEO Pharma, revised Jun 2026 (electronic medicines compendium)", "https://www.medicines.org.uk/emc/product/5510/smpc"], NEML_SRC],
  dose: { tagline: "Topical anti-staphylococcal cream for impetigo — short courses only.", adult: [{ ind: "Skin infection", text: "Apply 3–4 times daily." }], child: [{ ind: "Skin infection", text: "Apply 3–4 times daily." }] }
});

})();
/* Brands (PharmEasy India, MedEx Bangladesh), 9 Dec */
(function(){ const B = {"rocuronium":{"IN":[["Rocunium","Neon Laboratories Limited","Rocunium Injection 5Ml"],["Esmeron","Organon India Limited","Esmeron 100Mg Injection 10Ml"],["Rocsur","Gland Pharma Limited","Rocsur Injection 5Ml"]],"BD":[["Rocuron","Incepta Pharmaceuticals Ltd","50 mg/5 ml"],["Esmeron","Healthcare Pharmaceuticals Ltd","50 mg/5 ml"]],"src":["https://pharmeasy.in/online-medicine-order/rocunium-inj-5ml-75625","https://pharmeasy.in/online-medicine-order/esmeron-100mg-inj-10ml-70374","https://pharmeasy.in/online-medicine-order/rocsur-inj-5ml-77613","https://medex.com.bd/brands/29599/rocuronium-hameln-50-mg-injection","https://medex.com.bd/brands/26155/esmeron-50-mg-injection"]},"ropivacaine":{"IN":[["Ropiblock","Acurela Pharms Limited","Ropiblock 0.5% Vial Of 20Ml Injection"],["Rocaine","Gland Pharma Limited","Rocaine 5Mg Injection 20Ml"]],"BD":[["Rovanox","Incepta Pharmaceuticals Ltd","100 mg/20 ml"]],"src":["https://pharmeasy.in/online-medicine-order/ropiblock-0-5-vial-of-20ml-injection-4718167","https://pharmeasy.in/online-medicine-order/rocaine-5mg-inj-20ml-85474","https://medex.com.bd/brands/38385/rovanox-100-mg-iv-infusion"]},"sofosbuvir":{"IN":[["Novisof","Wockhardt Limited","Novisof Bottle Of 28 Tablets"],["My Hep","Mylan Pharmaceuticals Private Limited - A Viatris Company","Myhep 400Mg Bottle Of 28 Tablets"],["Sofocruz","Torrent Pharmaceuticals Ltd","Sofocruz 400Mg Strip Of 28 Tablets"]],"BD":[["HopSo","Drug International Ltd","400 mg"],["Sofomax","Advanced Chemical Industries PLC","400 mg"],["Buviren","Renata PLC","400 mg"]],"src":["https://pharmeasy.in/online-medicine-order/novisof-tablet-28-no-s-3713434","https://pharmeasy.in/online-medicine-order/my-hep-400mg-bottle-of-28-tablets-199662","https://pharmeasy.in/online-medicine-order/sofocruz-400mg-strip-of-28-tablets-199591","https://medex.com.bd/brands/24646/hopso-400-mg-tablet","https://medex.com.bd/brands/24643/sofomax-400-mg-tablet","https://medex.com.bd/brands/24648/buviren-400-mg-tablet"]},"teicoplanin":{"IN":[["Targocid","Emcure Pharmaceuticals Ltd","Targocid 400Mg Dry Vial Of 1 Powder For Injection"],["Tecowem","Wembrace Biopharma Private Limited","Tecowem 200Mg Dry Vial Of 1 Powder For Injection"],["Arcogem","Delarc Pharmaceuticals","Arcogem 200Mg Dry Vial Of 1 Powder For Injection"]],"BD":[["Targocid","Synovia Pharma PLC","200 mg/vial"],["Tergocin","Incepta Pharmaceuticals Ltd","200 mg/vial"],["Ticoplan","Healthcare Pharmaceuticals Ltd","200 mg/vial"]],"src":["https://pharmeasy.in/online-medicine-order/targocid-400mg-injection-1-s-23949","https://pharmeasy.in/online-medicine-order/tecowem-200mg-dry-vial-of-1-powder-for-injection-3999141","https://pharmeasy.in/online-medicine-order/arcogem-200mg-dry-vial-of-1-powder-for-injection-4819565","https://medex.com.bd/brands/8978/targocid-200-mg-imiv-injection","https://medex.com.bd/brands/8980/tergocin-200-mg-imiv-injection","https://medex.com.bd/brands/28640/ticoplan-200-mg-imiv-injection"]},"nicorandil":{"IN":[["Nicowin","German Remedies Ltd","Nicowin 5Mg Bottle Of 20 Tablets"],["Nikoran","Torrent Pharmaceuticals Ltd","Nikoran Od 10Mg Bottle Of 10 Tablets"],["Korandil","Sun Pharma","Korandil 10Mg Strip Of 10 Tablets"]],"BD":[["Corangi","UniMed UniHealth Pharmaceuticals Ltd","10 mg"],["Nicor","Orion Pharma Ltd","10 mg"],["Nictoris","Opsonin Pharma Ltd","10 mg"]],"src":["https://pharmeasy.in/online-medicine-order/nicowin-5mg-tablet-4713","https://pharmeasy.in/online-medicine-order/nikoran-od-10mg-tablet-26800","https://pharmeasy.in/online-medicine-order/korandil-10mg-tablet-24998","https://medex.com.bd/brands/3124/corangi-10-mg-tablet","https://medex.com.bd/brands/22848/nicor-10-mg-tablet","https://medex.com.bd/brands/30666/nictoris-10-mg-tablet"]},"fusidic-acid":{"IN":[["Fucidin","Ranbaxy Laboratories (sun Pharma)","Fucidin Tube Of 15Gm Cream"],["Fudic","Hegde And Hegde Pharmaceuticals Llp","Fudic Tube Of 10Gm Cream"],["Sofinox","Apex Laboratories Private Limited","Sofinox 2% Tube Of 10Gm Cream"]],"BD":[["Fusithal","Aristopharma Ltd","1%"],["Fucithalmic","Leo Pharmaceuticals Ltd","1%"]],"src":["https://pharmeasy.in/online-medicine-order/fucidin-cream-15gm-210077","https://pharmeasy.in/online-medicine-order/fudic-cream-10gm-48041","https://pharmeasy.in/online-medicine-order/sofinox-2-cream-10gm-3341","https://medex.com.bd/brands/20583/fusithal-1-viscous-eye-drop","https://medex.com.bd/brands/15746/fucithalmic-1-viscous-eye-drop"]}};
  Object.entries(B).forEach(([id,b]) => { if (window.FDB && window.FDB[id] && !((window.FDB[id].brands||{}).IN||[]).length) window.FDB[id].brands = b; }); })();
