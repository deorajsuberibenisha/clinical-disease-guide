/* Clinical Disease Guide — Drug monograph database, batch FX-66 (11 Dec 2026): mepenzolate, tasonermin, fomivirsen, troglitazone, grepafloxacin.
   Index drugs with no current US label. Sources: the last FDA-approved labels kept in Drugs@FDA (scanned labels read page by page;
   notes in _work/research/fdaold/NOTES-FX66.md) and the EU SmPC (EMA) for tasonermin.
   Same rules as js/fdb-a2.js. Uses FDB_M from js/fdb-a2.js (must load after it). */
(function () { // FX-66 scope
const NEML_SRC = ["BT-NEML", "National Essential Medicines List 2025 — Ministry of Health, Bhutan", ""];
const notBT = (alt) => ({ neml: "Not on the Bhutan NEML 2025 [BT-NEML]." + (alt ? " " + alt : ""), strengths: "Not available through the Bhutan formulary.", stg: "Not in Bhutan STG 2024 [BT-STG]." });
const LD = "Animal LD50: Not established in primary source. [NEP]";
const ADULT = { min_age_months: 216, max_age_months: null, min_weight_kg: null, max_weight_kg: null };
const DISC = "Discontinued in the US (Drugs@FDA marketing status) — last FDA label shown; check local availability [FDA].";
const DAF = (t, url) => ["FDA", t + " (Drugs@FDA)", url];
const EMA = (t, slug, rev) => ["EMA", t + " — EU SmPC (EPAR product information), " + rev + " (European Medicines Agency)", "https://www.ema.europa.eu/en/medicines/human/EPAR/" + slug];

FDB_M("mepenzolate", {
  inn: "Mepenzolate bromide", atc: "A03AB12", cls: "Quaternary ammonium antimuscarinic (anticholinergic)",
  linked: ["propantheline", "glycopyrronium", "dicycloverine", "omeprazole"],
  forms: ["Tablets 25 mg (Cantil; contain tartrazine) [FDA].", DISC],
  moa: "Post-ganglionic parasympathetic inhibitor: diminishes gastric acid and pepsin secretion and suppresses spontaneous contractions of the colon [FDA].",
  pk: ["Low oral absorption, as with other quaternary ammonium compounds: 3–22% of a dose appears in urine over 5 days, the rest in faeces [FDA].", "Not known whether dialysable [FDA]."],
  ind: { adult: ["Adjunctive therapy in peptic ulcer. Not shown to help ulcer healing, recurrence or complications [FDA]."], paed: ["Safety and efficacy not established [FDA]."] },
  adult: [["Peptic ulcer (adjunct)", "25–50 mg (1 or 2 tablets) four times a day, preferably with meals and at bedtime; start with the lower dose when possible and adjust to response [FDA]."], ["Elderly", "Start at the low end of the dosing range [FDA]."]],
  paed: { tiers: ["Not established [FDA]."], transition: "Adults only.", calcNote: "Fixed-dose calculator (25 mg four times daily)." },
  adj: { renal: "Use with caution in renal disease [FDA].", hepatic: "Use with caution in hepatic disease [FDA].", preg: "Pregnancy Category B: use only if clearly needed [FDA]. Breast-feeding: not known if excreted; caution; may suppress lactation [FDA].", other: "Elderly: caution; contraindicated in intestinal atony of the elderly or debilitated [FDA]. Contains tartrazine — allergic-type reactions, especially with aspirin sensitivity [FDA]." },
  tox: { human: "Overdose: headache, nausea, vomiting, blurred vision, dilated pupils, hot dry skin, dizziness, dry mouth, dysphagia, CNS stimulation; curare-like neuromuscular blockade with weakness and possible paralysis. 500–750 mg in a 30-year-old adult resulted in death; 375–500 mg in a 4-year-old caused no reported effects [FDA].", animal: "Oral LD50 > 750 mg/kg (mice), > 1000 mg/kg (rats) [FDA].", manage: "Gastric lavage, emetics and activated charcoal; short-acting barbiturates or benzodiazepines for excitement; a parenteral cholinergic agent as antidote if indicated [FDA]." },
  contra: ["Glaucoma [FDA].", "Obstructive uropathy (e.g. bladder-neck obstruction from prostatic hypertrophy) [FDA].", "Obstructive GI disease (pyloroduodenal stenosis, achalasia), paralytic ileus, intestinal atony of the elderly or debilitated [FDA].", "Unstable cardiovascular status in acute GI haemorrhage; toxic megacolon in ulcerative colitis [FDA].", "Myasthenia gravis; allergy to mepenzolate or related compounds [FDA]."],
  ae: { common: ["Dry mouth, constipation, nausea, bloated feeling, loss of taste [FDA].", "Blurred vision, dilated pupils, drowsiness, dizziness, headache, nervousness [FDA].", "Urinary hesitancy or retention, decreased sweating, tachycardia, palpitations, impotence [FDA]."], serious: ["Heat prostration (fever, heat stroke) in hot environments [FDA]", "Raised intraocular pressure [FDA]", "Anticholinergic psychosis (confusion, hallucinations), resolving 12–24 h after stopping [FDA]", "Anaphylaxis, urticaria [FDA]"] },
  monitor: ["Heart rate — investigate tachycardia before starting [FDA].", "Bowel function — diarrhoea may be early incomplete obstruction, especially with ileostomy or colostomy [FDA]."],
  local: notBT("No antimuscarinic for peptic ulcer is needed in current practice; acid suppression is used instead [UNVERIFIED-KNOWLEDGE]."),
  calc: [
    { drug: "mepenzolate", indication_id: "adult", label: "Peptic ulcer (adjunct) — 25–50 mg four times a day", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 25, unit: "mg", per: "dose" }, interval_h: 6, caps: { max_daily: 200, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "tablet", strength: 25, unit: "mg" }], rounding: "Whole tablets", flags: ["May increase to 50 mg four times a day by response", "With meals and at bedtime"], sources: ["FDA"] }
  ],
  sources: [DAF("CANTIL (mepenzolate bromide) tablets — NDA 10-679/S-029, label rev. July 2003", "https://www.accessdata.fda.gov/drugsatfda_docs/label/2004/10679slr029_cantil_lbl.pdf"), NEML_SRC],
  dose: { tagline: "Old antimuscarinic once used with peptic-ulcer treatment — 25–50 mg four times a day (US-discontinued).",
    cautionTitle: "Heat stroke, drowsiness and blurred vision",
    caution: "In the presence of high environmental temperature, heat prostration (fever and heat stroke due to decreased sweating) can occur with use of CANTIL. CANTIL may produce drowsiness or blurred vision. The patient should be cautioned regarding activities requiring mental alertness such as operating a motor vehicle or other machinery or performing hazardous work while taking this drug [FDA].",
    adult: [{ ind: "Peptic ulcer (adjunct)", text: "25–50 mg four times a day, with meals and at bedtime.", calc: ["adult"] }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("tasonermin", {
  inn: "Tasonermin (TNF alfa-1a)", atc: "L03AX11", cls: "Recombinant tumour necrosis factor alfa-1a (immunostimulant), for isolated limb perfusion only", risk: "Standard",
  linked: ["melphalan", "doxorubicin"],
  forms: ["Powder for solution for infusion 1 mg per vial (3.0–6.0 × 10⁷ IU), reconstituted with 5.3 mL sodium chloride 0.9%; 4 vials per pack (Beromun) [EMA].", "Contains 20.12 mg sodium per vial; container contains latex rubber [EMA]."],
  moa: "Direct cytotoxic/cytostatic effect on tumour cells, damage to tumour vasculature (procoagulant state with microvascular thrombosis) and immune activation [EMA].",
  pk: ["Systemic half-life 15–30 min at the maximum tolerated IV dose (150 µg/m²) [EMA].", "In ILP, perfusate peaks at 3000–4000 ng/mL at 30 min; with < 2% leakage systemic levels are ~200 times lower [EMA]."],
  ind: { adult: ["Irresectable soft-tissue sarcoma of the limbs, with melphalan by mild hyperthermic isolated limb perfusion (ILP): as an adjunct to later surgical removal to prevent or delay amputation, or as palliation [EMA]."], paed: ["Not established under 18 years; no data [EMA]."] },
  adult: [["Upper limb ILP", "3 mg total dose by ILP [EMA]."], ["Lower limb ILP", "4 mg total dose by ILP [EMA]."], ["Melphalan with it", "13 mg/L perfused upper-limb volume or 10 mg/L lower-limb volume (Wieberdink method), maximum 150 mg [EMA]."], ["Procedure", "Give tasonermin only if leakage < 10%, as a bolus into the arterial line once limb tissue is 38–39 °C and perfusate pH 7.2–7.35; add melphalan after 30 min, then perfuse 60 min more (90 min total) at 39–40 °C; flow 35–40 mL/L limb volume/min; wash out to a clear pink effluent. A second ILP may be considered 6–8 weeks later [EMA]."]],
  paed: { tiers: ["Not established [EMA]."], transition: "Adults only.", calcNote: "Fixed total dose by limb; given only within an ILP circuit — no calculator." },
  adj: { renal: "Contraindicated with significant renal dysfunction (e.g. creatinine > 150 µmol/L or CrCl < 50 mL/min, nephrotic syndrome) [EMA].", hepatic: "Contraindicated if AST, ALT or ALP > 2 × ULN or bilirubin > 1.25 × ULN [EMA].", preg: "Contraindicated in pregnancy; breast-feeding contraindicated within 7 days of ILP [EMA].", other: "Sodium up to 151.27 mg per recommended dose [EMA]." },
  tox: { human: "Significant systemic leakage causes fever, arrhythmias, shock/hypotension, ARDS, renal and hepatic dysfunction, leucopenia, thrombocytopenia and clotting dysfunction [EMA].", animal: LD, manage: "Stop the ILP and wash the limb out with ≥ 2 L dextran 70 or similar; ICU care with volume expanders, vasopressors and ventilation as needed. No specific antidote; anti-TNF antibodies are not recommended [EMA]." },
  contra: ["Hypersensitivity to tasonermin or excipients [EMA].", "Significant cardiovascular disease (NYHA II–IV heart failure, severe angina, arrhythmias, MI within 3 months, venous thrombosis, occlusive arterial disease, recent PE); severe pulmonary dysfunction [EMA].", "Recent or active peptic ulcer; severe ascites; severe limb lymphoedema [EMA].", "Leucocytes < 2.5 × 10⁹/L, Hb < 9 g/dL, platelets < 60 × 10⁹/L, bleeding disorder; hypercalcaemia > 12 mg/dL (2.99 mmol/L) [EMA].", "Cannot receive vasopressors, anticoagulants, radioactive tracer monitoring or limb hyperthermia; concurrent cardiotoxic drugs (e.g. anthracyclines); pregnancy and lactation [EMA]."],
  ae: { common: ["Fever, chills, pain, fatigue, nausea, vomiting, skin reaction, arrhythmia, wound infection (very common) [EMA]."], serious: ["Shock, hypotension, cardiac failure, ARDS [EMA]", "Venous or arterial thrombosis; late peripheral arterial occlusive disease [EMA]", "Compartment syndrome; limb necrosis severe enough to need amputation [EMA]", "Hepatotoxicity; acute renal failure; leucopenia, thrombocytopenia; sepsis [EMA]"] },
  monitor: ["Continuous radioactive-tracer leakage monitoring; stop if cumulative leakage > 10% [EMA].", "CVP and arterial pressure during ILP; BP, urine output and ECG for 24–48 h after [EMA].", "Watch the limb for compartment syndrome for 3 days; renal, hepatic and blood counts [EMA]."],
  local: notBT(),
  calc: [],
  sources: [EMA("Beromun (tasonermin) 1 mg powder for solution for infusion", "beromun", "EU/1/99/097/001, first authorised 13 Apr 1999"), NEML_SRC],
  dose: { tagline: "TNF-alfa used only by isolated limb perfusion with melphalan for limb sarcoma — 3 mg (arm) or 4 mg (leg) in the circuit.",
    cautionTitle: "Isolated limb perfusion only — never systemic",
    caution: "ILP should be undertaken in specialised centres by surgical teams experienced in the management of limb sarcomas and ILP procedure, with an intensive care unit readily available and with the facilities for continuous monitoring for medicinal product leakage into the systemic circulation. Beromun must not be administered systemically [EMA].",
    adult: [{ ind: "Limb sarcoma ILP — arm", text: "3 mg total in the circuit." }, { ind: "Limb sarcoma ILP — leg", text: "4 mg total in the circuit." }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("fomivirsen", {
  inn: "Fomivirsen sodium", atc: "S01AD08", cls: "Antisense oligonucleotide antiviral (intravitreal)",
  linked: ["ganciclovir", "valganciclovir", "foscarnet", "cidofovir"],
  forms: ["Intravitreal injection 6.6 mg/mL, single-use 0.25 mL vials, preservative-free (Vitravene) [FDA].", DISC],
  moa: "21-nucleotide phosphorothioate oligonucleotide complementary to the mRNA of the major immediate-early region 2 (IE2) of CMV; binding blocks viral protein synthesis and replication [FDA].",
  pk: ["Ocular PK in patients limited; in rabbits cleared from the vitreous over 7–10 days by tissue distribution and exonuclease metabolism [FDA].", "Systemic exposure after intravitreal dosing in monkeys was below quantification [FDA]."],
  ind: { adult: ["Local treatment of CMV retinitis in patients with AIDS who are intolerant of, have a contraindication to, or did not respond to other CMV retinitis treatments [FDA]."], paed: ["Safety and effectiveness not established [FDA]."] },
  adult: [["Induction", "330 µg (0.05 mL) intravitreal, one injection every other week for two doses [FDA]."], ["Maintenance", "330 µg once every four weeks after induction [FDA]."], ["Progression on maintenance", "Re-induction at the same dose may restore control [FDA]."], ["Inflammation", "For unacceptable inflammation with controlled CMV retinitis, interrupt until inflammation settles [FDA]."]],
  paed: { tiers: ["Not established [FDA]."], transition: "Adults.", calcNote: "Fixed intravitreal dose — no calculator." },
  adj: { preg: "Pregnancy Category C; breast-feeding — decide whether to stop nursing or the drug [FDA].", other: "Equally active against ganciclovir-, foscarnet- or cidofovir-resistant CMV isolates (different target) [FDA]." },
  tox: { human: "One patient given 990 µg per eye bilaterally had anterior chamber paracentesis; vision was retained [FDA].", animal: LD, manage: "Check light perception and optic nerve head perfusion; anterior chamber paracentesis if not perfused by 7–10 minutes [FDA]." },
  contra: ["Known hypersensitivity to any component [FDA]."],
  ae: { common: ["Ocular inflammation (iritis, vitritis) in about 1 in 4, more during induction [FDA].", "Raised intraocular pressure, usually transient [FDA].", "Blurred or abnormal vision, floaters, eye pain, conjunctival haemorrhage, cataract, photophobia (5–20%) [FDA]."], serious: ["Retinal detachment, retinal oedema or haemorrhage [FDA]", "Optic neuritis, vitreous haemorrhage, hypotony (2–5%) [FDA]", "Systemic CMV disease and other infections [FDA]"] },
  monitor: ["Intraocular pressure at each visit [FDA].", "Regular ophthalmology review; watch for extraocular CMV and retinitis in the other eye [FDA]."],
  local: notBT("Ganciclovir is the usual CMV retinitis treatment [UNVERIFIED-KNOWLEDGE]."),
  calc: [],
  sources: [DAF("VITRAVENE (fomivirsen sodium intravitreal injectable) — NDA 20-961, label approved 26 Aug 1998", "https://www.accessdata.fda.gov/drugsatfda_docs/label/1998/20961lbl.pdf"), NEML_SRC],
  dose: { tagline: "Intravitreal antisense antiviral for CMV retinitis in AIDS — 330 µg every 2 weeks ×2, then every 4 weeks (US-discontinued).",
    cautionTitle: "Avoid within 2–4 weeks of cidofovir; eye only",
    caution: "Vitravene is for intravitreal injection use only. Vitravene is not recommended for use in patients who have recently (2-4 weeks) been treated with either intravenous or intravitreal cidofovir because of the risk of exaggerated ocular inflammation [FDA].",
    adult: [{ ind: "CMV retinitis — induction", text: "330 µg (0.05 mL) intravitreal every other week ×2." }, { ind: "Maintenance", text: "330 µg every 4 weeks." }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("troglitazone", {
  inn: "Troglitazone", atc: "A10BG01", cls: "Thiazolidinedione (PPAR agonist) — insulin sensitiser",
  linked: ["pioglitazone", "rosiglitazone", "metformin", "glibenclamide", "insulin-glargine"],
  forms: ["Tablets 200, 300, 400 mg (Prelay) [FDA].", DISC],
  moa: "Lowers glucose by improving target-cell response to insulin: less hepatic glucose output, more insulin-dependent glucose disposal in muscle; acts via PPAR nuclear receptors; needs insulin to work and does not stimulate insulin secretion [FDA].",
  pk: ["Tmax 2–3 h; food increases absorption by 30–85% — take with a meal; steady state in 3–5 days [FDA].", "> 99% bound to albumin; V/F 10.5–26.5 L/kg [FDA].", "Metabolised to sulfate and quinone metabolites; 85% excreted in faeces, 3% urine; half-life 16–34 h; induces CYP3A4 [FDA]."],
  ind: { adult: ["Type 2 diabetes, with diet and exercise, added to (not instead of) a sulfonylurea, a sulfonylurea plus metformin, or insulin when control is inadequate. Not for initial therapy [FDA]."], paed: ["Safety and effectiveness not established [FDA]."] },
  adult: [["With a sulfonylurea", "Start 200 mg once daily with a meal; increase after 2–4 weeks if needed; maximum 600 mg once daily [FDA]."], ["With metformin ± sulfonylurea", "400 mg daily may be added [FDA]."], ["With insulin", "Start 200 mg once daily; usual 400 mg once daily; maximum 600 mg. Reduce insulin by 10–25% when fasting glucose falls below 120 mg/dL [FDA]."]],
  paed: { tiers: ["Not established [FDA]."], transition: "Adults only.", calcNote: "Fixed-dose calculator (200 mg once daily start)." },
  adj: { renal: "No adjustment needed [FDA].", hepatic: "Do not start with active liver disease, cirrhosis, hepatitis, alcohol abuse or ALT > 1.5 × ULN [FDA].", preg: "Category B; not in pregnancy unless benefit justifies the risk (insulin preferred); do not give while breast-feeding [FDA].", other: "May restore ovulation in anovulatory insulin-resistant women — pregnancy risk. Oral contraceptive levels fall ~30%: use a higher dose or another method [FDA]." },
  tox: { human: "Not described in the label [NEP].", animal: LD, manage: "Supportive [NEP]." },
  contra: ["Hypersensitivity or allergy to troglitazone or any component [FDA].", "Do not start in history of liver disease, active liver disease, cirrhosis, hepatitis, history of alcohol abuse or ALT > 1.5 × ULN [FDA].", "Type 1 diabetes or diabetic ketoacidosis (needs insulin to act) [FDA]."],
  ae: { common: ["Infection, headache, pain, asthenia, dizziness, back pain, nausea, diarrhoea, peripheral oedema (5–18%, similar to placebo) [FDA].", "Haemoglobin falls 3–4% in the first 4–8 weeks (plasma volume expansion) [FDA]."], serious: ["Severe idiosyncratic hepatocellular injury, hepatic failure, death or liver transplant (boxed) [FDA]", "Heart failure and oedema (post-marketing); NYHA III–IV not studied [FDA]", "Hypoglycaemia with insulin or sulfonylureas [FDA]"] },
  monitor: ["ALT at start, at least monthly for the first year, then at least quarterly [FDA].", "LFTs at any symptom of liver dysfunction; HbA1c and glucose [FDA]."],
  local: notBT("Pioglitazone is the thiazolidinedione in current use [UNVERIFIED-KNOWLEDGE]."),
  calc: [
    { drug: "troglitazone", indication_id: "adult", label: "Type 2 diabetes (add-on) — start 200 mg once daily with a meal", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 200, unit: "mg", per: "dose" }, interval_h: 24, caps: { max_daily: 600, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "tablet", strength: 200, unit: "mg" }], rounding: "Whole tablets", renal_note: "No renal adjustment", flags: ["Usual 400 mg once daily with insulin; max 600 mg", "ALT monthly for the first year"], sources: ["FDA"] }
  ],
  sources: [DAF("PRELAY (troglitazone) tablets — NDA 20-719/S-012, printed labeling approved 1 Oct 1999", "https://www.accessdata.fda.gov/drugsatfda_docs/nda/99/20719S12_Prelay_prntlbl.pdf"), NEML_SRC],
  dose: { tagline: "First thiazolidinedione for type 2 diabetes, add-on only — 200 mg daily, up to 600 mg; severe liver injury (US-discontinued).",
    boxedTitle: "Hepatotoxicity — check ALT monthly for a year",
    boxed: "Severe idiosyncratic hepatocellular injury has been reported during marketed use. The hepatic injury is usually reversible, but very rare cases of hepatic failure, leading to death or liver transplant, have been reported. Serum alanine transaminase levels should be checked at the start of therapy, at least monthly for the first year of Prelay therapy, and at least quarterly thereafter. Prelay therapy should not be initiated if the patient has a history of liver disease, clinical evidence of active liver disease, alcohol abuse, or increased serum alanine transaminase levels (ALT >1.5 times the upper limit of normal). Liver function tests should also be obtained for patients at the first symptoms suggestive of hepatic dysfunction, fatigue, anorexia, nausea, vomiting, abdominal pain, dark urine or jaundice. If serum transaminase levels are moderately increased (ALT >1.5 to 2 times the upper limit of normal), liver function tests should be repeated immediately and then weekly until the levels return to normal. If at the time a patient has jaundice or ALT rises above 3 times the upper limit of normal, Prelay should be discontinued [FDA].",
    adult: [{ ind: "Type 2 diabetes (add-on)", text: "200 mg once daily with a meal; max 600 mg.", calc: ["adult"] }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("grepafloxacin", {
  inn: "Grepafloxacin", atc: "J01MA11", cls: "Fluoroquinolone antibacterial",
  linked: ["ciprofloxacin", "levofloxacin", "moxifloxacin", "sparfloxacin", "doxycycline", "azithromycin"],
  forms: ["Tablets 200, 400, 600 mg grepafloxacin base (Raxar) [FDA].", DISC],
  moa: "Fluoroquinolone (bactericidal) [FDA].",
  pk: ["Bioavailability ~70%; peak 2–3 h; steady state within 7 days; food and milk have no effect [FDA].", "Vd ~5 L/kg; ~50% protein bound; high lung and alveolar macrophage levels [FDA].", "Half-life ~16 h; mainly hepatic (CYP1A2, minor CYP3A4) with biliary excretion, < 10% unchanged in urine; clearance 35–43% faster in smokers [FDA]."],
  ind: { adult: ["Mild–moderate infections in adults: acute bacterial exacerbation of chronic bronchitis; community-acquired pneumonia (incl. Mycoplasma); uncomplicated gonorrhoea (urethral, endocervical, rectal); non-gonococcal urethritis and cervicitis due to Chlamydia trachomatis [FDA]."], paed: ["Not established under 18 years (arthropathy in juvenile animals) [FDA]."] },
  adult: [["AECB", "400 or 600 mg once daily for 10 days [FDA]."], ["Community-acquired pneumonia", "600 mg once daily for 10 days [FDA]."], ["Non-gonococcal urethritis or cervicitis", "400 mg once daily for 7 days [FDA]."], ["Uncomplicated gonorrhoea", "400 mg as a single dose [FDA]."]],
  paed: { tiers: ["Not established under 18 years [FDA]."], transition: "Adults (≥ 18 y).", calcNote: "Fixed-dose calculators by indication." },
  adj: { renal: "No adjustment needed [FDA].", hepatic: "Contraindicated in hepatic failure [FDA].", preg: "Category C; not established in pregnancy or lactation; excreted in breast milk — stop nursing or the drug [FDA].", other: "Theophylline: halve the theophylline maintenance dose for the course and monitor levels [FDA]." },
  tox: { human: "Overdose may prolong QTc and cause arrhythmias [FDA].", animal: "Significant mortality at 4500 mg/kg (mice) and 3000 mg/kg (rats) [FDA].", manage: "Empty the stomach, observe, supportive care, hydration and electrolytes; ECG monitoring; removal by dialysis unknown [FDA]." },
  contra: ["Hypersensitivity to grepafloxacin or other quinolones [FDA].", "Hepatic failure [FDA].", "Known QTc prolongation [FDA].", "Drugs that prolong QTc or cause torsade (e.g. terfenadine) unless cardiac monitoring is assured, e.g. in hospital [FDA]."],
  ae: { common: ["Nausea 11–16%, taste disturbance 9–18% (dose-related) [FDA].", "Headache, dizziness, diarrhoea, vomiting, vaginitis, abdominal pain [FDA].", "Photosensitivity 0.7–1.8% [FDA]."], serious: ["QTc prolongation, torsade de pointes [FDA]", "Anaphylaxis, even after the first dose; SJS/TEN, vasculitis, hepatitis, interstitial nephritis, blood dyscrasias [FDA]", "Seizures, toxic psychosis, raised intracranial pressure [FDA]", "Tendon rupture; C. difficile colitis; dysglycaemia with antidiabetics [FDA]"] },
  monitor: ["ECG and potassium where QT risk; theophylline levels; INR with warfarin; glucose in diabetes [FDA].", "Syphilis serology at gonorrhoea diagnosis and 3 months later [FDA]."],
  local: notBT("Ciprofloxacin and levofloxacin are the fluoroquinolones in use [UNVERIFIED-KNOWLEDGE]."),
  calc: [
    { drug: "grepafloxacin", indication_id: "cap", label: "Community-acquired pneumonia — 600 mg once daily for 10 days", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 600, unit: "mg", per: "dose" }, interval_h: 24, caps: { max_daily: 600, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "tablet", strength: 600, unit: "mg" }], rounding: "Whole tablets", renal_note: "No renal adjustment", flags: ["Chelating antacids, iron, zinc, sucralfate: 4 h apart", "Contraindicated in hepatic failure or QTc prolongation"], sources: ["FDA"] },
    { drug: "grepafloxacin", indication_id: "aecb", label: "AECB — 400 mg once daily for 10 days (or 600 mg)", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 400, unit: "mg", per: "dose" }, interval_h: 24, caps: { max_daily: 600, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "tablet", strength: 400, unit: "mg" }], rounding: "Whole tablets", renal_note: "No renal adjustment", flags: ["NGU/cervicitis: 400 mg daily for 7 days", "Gonorrhoea: 400 mg single dose"], sources: ["FDA"] }
  ],
  sources: [DAF("RAXAR (grepafloxacin hydrochloride) tablets — NDA 20-695/S-003, approved labeling 1999", "https://www.accessdata.fda.gov/drugsatfda_docs/nda/98/20-695S003_Raxar_Prntlbl.pdf"), NEML_SRC],
  dose: { tagline: "Once-daily fluoroquinolone for chest infections and STIs — 400–600 mg daily; QT prolongation (US-discontinued).",
    cautionTitle: "QTc prolongation — avoid QT-prolonging drugs",
    caution: "In healthy male and female volunteers who received RAXAR, prolongation of the QTc interval was observed. Because of a potential risk of cardiac arrhythmias, including torsade de pointes, patients receiving RAXAR should avoid concomitant treatment with medications known to prolong the QTc interval, e.g., class I antiarrhythmic agents (e.g., quinidine, procainamide), class III antiarrhythmic agents (e.g., amiodarone, sotalol), and bepridil, as well as erythromycin, terfenadine, astemizole, cisapride, pentamidine, tricyclic antidepressants, and some antipsychotics, including phenothiazines, when appropriate cardiac monitoring cannot be assured. RAXAR is not recommended for use in patients with ongoing pro-arrhythmic conditions (e.g., hypokalemia, significant bradycardia, congestive heart failure, myocardial ischemia, and atrial fibrillation) [FDA].",
    adult: [{ ind: "Community-acquired pneumonia", text: "600 mg once daily ×10 days.", calc: ["cap"] }, { ind: "AECB", text: "400–600 mg once daily ×10 days.", calc: ["aecb"] }, { ind: "Gonorrhoea", text: "400 mg once." }],
    child: [{ ind: "< 18 y", text: "Not established." }] }
});

})();
/* Brands (PharmEasy India, MedEx Bangladesh), 2026-12-11 — not yet checked for these five (all old or specialist products); left empty */
(function(){ const B = {};
  Object.entries(B).forEach(([id,b]) => { if (window.FDB && window.FDB[id] && !((window.FDB[id].brands||{}).IN||[]).length) window.FDB[id].brands = b; }); })();
