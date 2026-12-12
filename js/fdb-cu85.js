/* Clinical Disease Guide — Drug monograph database, batch CU-85 (12 Dec 2026): see FDB_M records below — current FDA labels (DailyMed set IDs).
   Sources: current FDA labels (DailyMed set IDs) — drugs missing from the WHO/NLM index; shown in the A–Z via fdbExtra.
   Same rules as js/fdb-a2.js. Uses FDB_M from js/fdb-a2.js (must load after it). */
(function () { // CU-85 scope
const NEML_SRC = ["BT-NEML", "National Essential Medicines List 2025 — Ministry of Health, Bhutan", ""];
const notBT = (alt) => ({ neml: "Not on the Bhutan NEML 2025 [BT-NEML]." + (alt ? " " + alt : ""), strengths: "Not available through the Bhutan formulary.", stg: "Not in Bhutan STG 2024 [BT-STG]." });
const LD = "Animal LD50: Not established in primary source. [NEP]";
const ADULT = { min_age_months: 216, max_age_months: null, min_weight_kg: null, max_weight_kg: null };
const pop = (a, b, w1, w2) => ({ min_age_months: a, max_age_months: b, min_weight_kg: w1, max_weight_kg: w2 });
const UK = (t, id, rev) => ["UK-SmPC", t + " — SmPC, revised " + rev + " (electronic medicines compendium)", "https://www.medicines.org.uk/emc/product/" + id + "/smpc"];
const ISMP_SRC = ["ISMP", "ISMP list of high-alert medications in acute care settings — ISMP/ECRI", "https://home.ecri.org/blogs/guidance-insights-tools/high-alert-medications-in-acute-care-settings"];
const EMA = (t, slug, rev) => ["EMA", t + " — EU SmPC (EPAR product information), " + rev + " (European Medicines Agency)", "https://www.ema.europa.eu/en/medicines/human/EPAR/" + slug];
const TB = ["WHO-TB", "WHO consolidated operational handbook on tuberculosis, Module 4: treatment and care — WHO, April 2025", "https://iris.who.int/handle/10665/381095"];
const CU_DM = id => "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=" + id;
const FDA = (t, setid, eff) => ["FDA", t + " — label effective " + eff + " (DailyMed)", CU_DM(setid)];
const NEO = pop(0, 1, null, null);
const DISC = "Discontinued in the US — last FDA label shown; check local availability.";
const ONC = "High-alert — antineoplastic agents are on the ISMP list of high-alert medications [ISMP]";
const RADIO = "Radiopharmaceutical — trained staff and radiation safety";
const HC = (t, pdf, rev) => ["HC-PM", t + " — Product Monograph, " + rev + " (Health Canada Drug Product Database)", pdf];

FDB_M("lunsotogene-parvec", {
  inn: "Lunsotogene parvec (-cwha)", atc: "S02X", cls: "AAV gene therapy (OTOF) for congenital deafness", risk: "Standard",
  linked: [],
  forms: ["Suspension for intracochlear infusion 3.0 × 10¹³ vg/mL; 0.63 mL extractable [FDA]."],
  moa: "Delivers functional otoferlin gene to inner hair cells [UNVERIFIED-KNOWLEDGE].",
  pk: ["Single intracochlear infusion per ear [FDA]."],
  ind: { adult: ["Severe-to-profound sensorineural hearing loss (> 90 dB HL) with biallelic OTOF variants, preserved outer hair cell function and no prior cochlear implant in that ear — accelerated approval [FDA]."], paed: ["Children and adults [FDA]."] },
  adult: [["Per ear", "7.2 × 10¹² vector genomes in 0.24 mL by single intracochlear infusion; give within 4 h of puncturing the vial [FDA]."]],
  paed: { tiers: ["Same dose per ear [FDA]."], transition: "Same.", calcNote: "Fixed surgical dose — no calculator." },
  adj: { other: "Confirm OTOF genotype before treatment [FDA]." },
  tox: { human: "Not described [NEP].", animal: LD, manage: "Not applicable [NEP]." },
  contra: ["None [FDA]."],
  ae: { common: ["Otitis media, vomiting, nausea, dizziness, procedural pain, gait disturbance, nystagmus (≥ 5%) [FDA]."], serious: ["Procedure-related: vertigo, CSF leak, facial paresis, meningitis, labyrinthitis [FDA]"] },
  monitor: ["Post-operative monitoring for procedure complications [FDA]."],
  local: notBT(),
  calc: [],
  sources: [FDA("OTARMENI (lunsotogene parvec-cwha) — Regeneron", "a7a5e936-ab4a-4609-ac10-96efedc89035", "2026-04-27"), NEML_SRC],
  dose: { tagline: "OTOF gene therapy for congenital profound deafness — 7.2 × 10¹² vg (0.24 mL) intracochlear per ear, once.",
    adult: [{ ind: "OTOF-related profound hearing loss", text: "7.2 × 10¹² vg per ear, single intracochlear infusion." }],
    child: [{ ind: "OTOF-related profound hearing loss", text: "Same per ear." }] }
});

FDB_M("pivekimab-sunirine", {
  inn: "Pivekimab sunirine (-pvzy)", atc: "L01FX", cls: "CD123-directed antibody–alkylating agent conjugate", risk: ONC,
  linked: ["tagraxofusp"],
  forms: ["Powder for infusion 2 mg vial [FDA]."],
  moa: "Delivers DNA-alkylating payload (FGN849) to CD123+ cells [FDA].",
  pk: ["Every 3 weeks IV [FDA]."],
  ind: { adult: ["Blastic plasmacytoid dendritic cell neoplasm (BPDCN) in adults [FDA]."], paed: ["Not established [FDA]."] },
  adult: [["BPDCN", "0.045 mg/kg actual body weight IV over 15–30 min every 3 weeks until progression or toxicity [FDA]."], ["Premedication", "Dexamethasone 8 mg twice the day before; dexamethasone 8 mg IV, diphenhydramine 25–50 mg IV and an antipyretic 30–60 min before [FDA]."]],
  paed: { tiers: ["Not established [FDA]."], transition: "Adults.", calcNote: "mg/kg every 3 weeks." },
  adj: { renal: "Avoid if CrCl < 60 mL/min [FDA].", hepatic: "Avoid in hepatic impairment [FDA].", preg: "Can cause embryo-fetal harm [FDA]." },
  tox: { human: "Not described [NEP].", animal: LD, manage: "Supportive [NEP]." },
  contra: ["None [FDA]."],
  ae: { common: ["Oedema, fatigue, musculoskeletal pain, haemorrhage, infusion reactions, nausea, diarrhoea (≥ 20%) [FDA]."], serious: ["Hepatic VOD [FDA]", "Life-threatening infusion reactions; fluid retention [FDA]", "Cytopenias [FDA]"] },
  monitor: ["ALT, AST, bilirubin before each dose; weight/oedema [FDA]."],
  local: notBT(),
  calc: [
    { drug: "pivekimab-sunirine", indication_id: "bpdcn", label: "BPDCN — 0.045 mg/kg IV every 3 weeks", route: "IV", population: ADULT,
      basis: "mg_per_kg", dose: { value: 0.045, unit: "mg", per: "dose" }, interval_h: 504, divided_doses: 1, caps: {}, weight_basis: "actual",
      formulations: [], rounding: "Nearest 0.01 mg", renal: [{ crcl_min: 0, crcl_max: 59.999, action: "avoid", note: "CrCl under 60: avoid" }],
      flags: ["Premedicate day before and day of", "Check liver tests before each dose"], sources: ["FDA"] }
  ],
  sources: [FDA("DECNUPAZ (pivekimab sunirine-pvzy) — AbbVie", "508b6ff8-601d-4901-a7a5-816141134054", "2026-05-27"), ISMP_SRC, NEML_SRC],
  dose: { tagline: "CD123 ADC for BPDCN — 0.045 mg/kg IV every 3 weeks with steroid premedication; VOD risk.",
    boxedTitle: "Hepatotoxicity, including hepatic veno-occlusive disease",
    boxed: "DECNUPAZ can cause hepatotoxicity, including severe or fatal hepatic VOD (also known as sinusoidal obstruction syndrome). Closely monitor patients for signs and symptoms of VOD including elevations in liver tests, hepatomegaly (which may be painful), rapid weight gain, and ascites. Monitor liver tests, including ALT, AST, and total bilirubin, prior to each dose of DECNUPAZ. Delay DECNUPAZ dosage for liver test elevation. Permanently discontinue DECNUPAZ for patients who experience VOD. [FDA]",
    adult: [{ ind: "BPDCN", text: "0.045 mg/kg IV every 3 weeks.", calc: ["bpdcn"] }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("etuvetidigene-autotemcel", {
  inn: "Etuvetidigene autotemcel", atc: "L01XL", cls: "Autologous lentiviral HSC gene therapy (WAS gene)", risk: "Standard",
  linked: ["plerixafor", "filgrastim"],
  forms: ["Cell suspension in 1–8 infusion bags (1.9–11.4 × 10⁶ CD34+ cells/mL) [FDA]."],
  moa: "Gene-corrected autologous stem cells restore WAS protein [UNVERIFIED-KNOWLEDGE].",
  pk: ["Single IV infusion after reduced-intensity conditioning [FDA]."],
  ind: { adult: ["Wiskott–Aldrich syndrome (WAS mutation) when HSCT is appropriate and no HLA-matched related donor is available, from 6 months [FDA]."], paed: ["From 6 months [FDA]."] },
  adult: [["Dose", "Minimum 7 × 10⁶ CD34+ cells/kg (weight at infusion); volume < 20% of plasma volume [FDA]."], ["Before", "G-CSF + plerixafor mobilisation, apheresis, back-up of ≥ 3 × 10⁶ CD34+ cells/kg, reduced-intensity conditioning [FDA]."]],
  paed: { tiers: ["Same minimum dose [FDA]."], transition: "Same.", calcNote: "Cell dose set by manufacturer — no calculator." },
  adj: { other: "Back-up cells for engraftment failure [FDA]." },
  tox: { human: "Not described [NEP].", animal: LD, manage: "Not applicable [NEP]." },
  contra: ["Hypersensitivity; HSCT within 6 months or residual donor cells; prior HSC gene therapy; contraindications to mobilisation/conditioning [FDA]."],
  ae: { common: ["Catheter infections, infections, diarrhoea, vomiting, stomatitis, liver injury, rash, anaemia, febrile neutropenia (≥ 20%) [FDA]."], serious: ["Engraftment failure; severe cytopenias; hypersensitivity [FDA]"] },
  monitor: ["Blood counts; engraftment; long-term malignancy follow-up [FDA] [UNVERIFIED-KNOWLEDGE]."],
  local: notBT(),
  calc: [],
  sources: [FDA("WASKYRA (etuvetidigene autotemcel) — Orphan Therapies", "106880df-7a30-4a0f-9e16-9f20fcc7d138", "2026-07-23"), NEML_SRC],
  dose: { tagline: "Gene therapy for Wiskott–Aldrich syndrome (≥ 6 months) — single infusion ≥ 7 × 10⁶ CD34+ cells/kg after conditioning.",
    adult: [{ ind: "Wiskott–Aldrich syndrome", text: "≥ 7 × 10⁶ CD34+ cells/kg once." }],
    child: [{ ind: "Wiskott–Aldrich syndrome (≥ 6 months)", text: "≥ 7 × 10⁶ CD34+ cells/kg once." }] }
});

FDB_M("atacicept", {
  inn: "Atacicept (-vymj)", atc: "L04AX", cls: "BLyS/APRIL dual inhibitor (TACI-Fc fusion protein)", risk: "Standard",
  linked: ["atrasentan", "sparsentan", "budesonide"],
  forms: ["Autoinjector 150 mg/mL [FDA]."],
  moa: "Blocks BLyS and APRIL, reducing pathogenic IgA production [UNVERIFIED-KNOWLEDGE].",
  pk: ["Half-life ~40 days in IgAN [FDA]."],
  ind: { adult: ["Reduce proteinuria in adults with primary IgA nephropathy at risk of progression — accelerated approval [FDA]."], paed: ["Not established [FDA]."] },
  adult: [["IgA nephropathy", "150 mg SC once weekly; missed dose as soon as possible, then weekly from that day [FDA]."]],
  paed: { tiers: ["Not established [FDA]."], transition: "Adults.", calcNote: "Fixed weekly dose." },
  adj: { other: "Delay start during active infection; no live vaccines within 30 days before or during treatment [FDA]." },
  tox: { human: "Not described [NEP].", animal: LD, manage: "Supportive [NEP]." },
  contra: ["Serious hypersensitivity to atacicept or excipients [FDA]."],
  ae: { common: ["Upper respiratory infection, injection-site reaction/erythema (≥ 5%) [FDA]."], serious: ["Serious infections (immunosuppression) [FDA]"] },
  monitor: ["Infections; proteinuria [FDA] [UNVERIFIED-KNOWLEDGE]."],
  local: notBT(),
  calc: [
    { drug: "atacicept", indication_id: "igan", label: "IgA nephropathy — 150 mg SC weekly", route: "SC", population: ADULT,
      basis: "fixed", dose: { value: 150, unit: "mg", per: "dose" }, interval_h: 168, divided_doses: 1, caps: { max_single: 150, unit: "mg" }, weight_basis: "NEP",
      formulations: [], rounding: "1 autoinjector", flags: ["Weekly at home"], sources: ["FDA"] }
  ],
  sources: [FDA("TRUTAKNA (atacicept-vymj) injection — Vera Therapeutics", "24aa29f6-ccff-45d3-89af-4d26e525cef8", "2026-08-05"), NEML_SRC],
  dose: { tagline: "BLyS/APRIL blocker for IgA nephropathy — 150 mg SC weekly; infection risk.",
    adult: [{ ind: "Primary IgA nephropathy", text: "150 mg SC weekly.", calc: ["igan"] }],
    child: [{ ind: "—", text: "Not established." }] }
});

const CENT = (id, lab, w1, w2, d) => ({ drug: "centanafadine", indication_id: id, label: lab, route: "PO", population: pop(72, 155, w1, w2),
  basis: "fixed", dose: { value: d, unit: "mg", per: "dose" }, interval_h: 24, divided_doses: 1, caps: { max_single: d, max_daily: d, unit: "mg" }, weight_basis: "actual",
  formulations: [], rounding: "ER capsule (140/210/280 mg)", flags: ["Morning, with or without food", "Capsules may be sprinkled"], sources: ["FDA"] });
FDB_M("centanafadine", {
  inn: "Centanafadine (hydrochloride)", atc: "N06BA", cls: "Triple monoamine reuptake inhibitor (CNS stimulant class)", risk: "Standard",
  linked: ["methylphenidate", "atomoxetine", "lisdexamfetamine"],
  forms: ["Extended-release capsules 140, 210, 280 mg [FDA]."],
  moa: "Inhibits noradrenaline, dopamine and serotonin reuptake [UNVERIFIED-KNOWLEDGE].",
  pk: ["Half-life ~5 h [FDA]."],
  ind: { adult: ["ADHD in adults [FDA]."], paed: ["ADHD in children ≥ 6 years weighing ≥ 20 kg; not < 6 years [FDA]."] },
  adult: [["Adults", "Start 210 mg once daily in the morning; may increase to max 280 mg [FDA]."], ["Before starting", "Assess abuse risk, cardiac disease, HR/BP, mania risk, tics [FDA]."]],
  paed: { tiers: ["6–12 years: 20–< 35 kg 140 mg; 35–50 kg 210 mg; > 50 kg 280 mg once daily [FDA].", "13–17 years (≥ 20 kg): 280 mg once daily [FDA]."], transition: "Adult dosing from 18 years.", calcNote: "Weight bands 6–12 y; fixed for teens and adults." },
  adj: { hepatic: "Not recommended in severe hepatic impairment [FDA].", other: "MAOIs within 14 days contraindicated [FDA]." },
  tox: { human: "Limited data [FDA].", animal: LD, manage: "Supportive [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Hypersensitivity to centanafadine [FDA].", "MAOI use within 14 days [FDA]."],
  ae: { common: ["Children: rash, decreased appetite; teens: decreased appetite, nausea, rash, headache, abdominal pain; adults: headache, decreased appetite, insomnia, nausea [FDA]."], serious: ["Suicidal ideation in children 6–12 [FDA]", "Abuse, misuse, addiction [FDA]", "Raised BP/HR; psychiatric reactions [FDA]"] },
  monitor: ["Heart rate and BP; suicidality and behaviour in children; abuse signs [FDA]."],
  local: notBT(),
  calc: [
    CENT("c20", "ADHD 6–12 y, 20–< 35 kg — 140 mg once daily", 20, 34.999, 140),
    CENT("c35", "ADHD 6–12 y, 35–50 kg — 210 mg once daily", 35, 50, 210),
    CENT("c50", "ADHD 6–12 y, > 50 kg — 280 mg once daily", 50.001, null, 280),
    { drug: "centanafadine", indication_id: "teen", label: "ADHD 13–17 y (≥ 20 kg) — 280 mg once daily", route: "PO", population: pop(156, 215, 20, null),
      basis: "fixed", dose: { value: 280, unit: "mg", per: "dose" }, interval_h: 24, divided_doses: 1, caps: { max_single: 280, max_daily: 280, unit: "mg" }, weight_basis: "actual",
      formulations: [], rounding: "280 mg capsule", flags: ["Morning"], sources: ["FDA"] },
    { drug: "centanafadine", indication_id: "adult", label: "ADHD adults — 210–280 mg once daily", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 210, value_max: 280, unit: "mg", per: "dose" }, interval_h: 24, divided_doses: 1, caps: { max_single: 280, max_daily: 280, unit: "mg" }, weight_basis: "NEP",
      formulations: [], rounding: "ER capsule", flags: ["Start 210 mg"], sources: ["FDA"] }
  ],
  sources: [FDA("SIMTRIYO (centanafadine) ER capsules — Otsuka", "ecfa41cc-c8c8-419b-8da3-ee5b819398c2", "2026-07-31"), NEML_SRC],
  dose: { tagline: "Once-daily ADHD drug — adults 210–280 mg; teens 280 mg; children 6–12 y 140–280 mg by weight; suicidality and abuse warnings.",
    boxedTitle: "Suicidal ideation in children ≥ 6 y; abuse, misuse and addiction",
    boxed: "Suicidal Ideation and Behaviors in Pediatric Patients 6 Years of Age and Older: In a short-term (6-week) clinical study, higher rates of suicidal ideation and behavior were reported in SIMTRIYO-treated pediatric patients with attention deficit/hyperactivity disorder (ADHD) aged 6 to 12 years than in pediatric patients treated with placebo. All pediatric patients 6 years of age or older treated with SIMTRIYO should be monitored closely for suicidal ideation and behaviors, clinical worsening, or unusual changes in behavior, especially during the initial months of therapy. Families and caregivers should be advised of the need for close observation and communication with the healthcare provider. Consider stopping SIMTRIYO in patients who experience emergent suicidal ideation and behavior. Abuse, Misuse, and Addiction: SIMTRIYO has a potential for abuse and misuse. Abuse of central nervous system (CNS) stimulants, including SIMTRIYO, can lead to the development of a substance use disorder, including addiction. Misuse and abuse of CNS stimulants, including SIMTRIYO, can result in overdose and death, and this risk is increased with a higher dosage or unapproved methods of administration, such as snorting or injection. Before prescribing SIMTRIYO, assess each patient's risk for abuse, misuse, and addiction. Educate patients and their families about these risks, proper storage of SIMTRIYO, and proper disposal of any unused drug. Throughout SIMTRIYO treatment, reassess each patient's risk of abuse, misuse, and addiction and frequently monitor for signs and symptoms of abuse, misuse, and addiction. [FDA]",
    adult: [{ ind: "ADHD", text: "210 mg daily, up to 280 mg.", calc: ["adult"] }],
    child: [{ ind: "6–12 y, 20–< 35 kg", text: "140 mg daily.", calc: ["c20"] }, { ind: "6–12 y, 35–50 kg", text: "210 mg daily.", calc: ["c35"] }, { ind: "6–12 y, > 50 kg", text: "280 mg daily.", calc: ["c50"] }, { ind: "13–17 y", text: "280 mg daily.", calc: ["teen"] }] }
});

/*NEXT*/
})();
