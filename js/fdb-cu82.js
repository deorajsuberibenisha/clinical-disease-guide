/* Clinical Disease Guide — Drug monograph database, batch CU-82 (12 Dec 2026): see FDB_M records below — current FDA labels (DailyMed set IDs).
   Sources: current FDA labels (DailyMed set IDs) — drugs missing from the WHO/NLM index; shown in the A–Z via fdbExtra.
   Same rules as js/fdb-a2.js. Uses FDB_M from js/fdb-a2.js (must load after it). */
(function () { // CU-82 scope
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

FDB_M("suzetrigine", {
  inn: "Suzetrigine", atc: "N02BG", cls: "Selective NaV1.8 sodium channel blocker (non-opioid analgesic)", risk: "Standard",
  linked: ["ibuprofen", "oxycodone"],
  forms: ["Tablets 50 mg [FDA]."],
  moa: "Blocks NaV1.8 channels in peripheral pain-sensing neurons [UNVERIFIED-KNOWLEDGE].",
  pk: ["Half-life ~23 h; first dose fasting to avoid delayed onset [FDA]."],
  ind: { adult: ["Moderate to severe acute pain, including postoperative pain, in adults [FDA]."], paed: ["Not established [FDA]."] },
  adult: [["Acute pain", "100 mg first dose on an empty stomach (1 h before or 2 h after food); from 12 h later 50 mg every 12 h with or without food; shortest duration — not studied beyond 14 days [FDA]."], ["Moderate hepatic impairment (Child-Pugh B) or moderate CYP3A inhibitors", "100 mg, then 50 mg every 12 h for doses 2–4, then 50 mg every 24 h [FDA]."], ["Avoid", "Grapefruit; severe hepatic impairment [FDA]."], ["Missed doses", "Take as soon as possible; if ≥ 2 missed, take 100 mg then resume [FDA]."]],
  paed: { tiers: ["Not established [FDA]."], transition: "Adults.", calcNote: "Fixed regimen; maintenance block 50 mg q12h." },
  adj: { hepatic: "Child-Pugh B: reduced schedule; Child-Pugh C: avoid [FDA].", other: "Strong CYP3A inhibitors contraindicated; moderate inhibitors need the reduced schedule [FDA]." },
  tox: { human: "No antidote; supportive care [FDA].", animal: LD, manage: "Monitor vital signs [FDA]." },
  contra: ["Concomitant strong CYP3A inhibitors [FDA]."],
  ae: { common: ["Pruritus, muscle spasms, raised CK, rash [FDA]."], serious: [] },
  monitor: ["Pain control; liver status [UNVERIFIED-KNOWLEDGE]."],
  local: notBT(),
  calc: [
    { drug: "suzetrigine", indication_id: "maint", label: "Acute pain — 50 mg every 12 h (after a 100 mg first dose)", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 50, unit: "mg", per: "dose" }, interval_h: 12, divided_doses: 2, caps: { max_single: 100, max_daily: 150, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "tablet", strength: 50, unit: "mg", whole: true }], rounding: "Whole tablets", flags: ["First dose 100 mg fasting", "Avoid grapefruit", "≤ 14 days studied"], sources: ["FDA"] }
  ],
  sources: [FDA("JOURNAVX (suzetrigine) tablets — Vertex", "f0976da4-1d20-4517-945c-b60ed2f41c12", "2026-10-02"), NEML_SRC],
  dose: { tagline: "Non-opioid NaV1.8 blocker for acute pain — 100 mg fasting, then 50 mg every 12 h; no strong CYP3A inhibitors.",
    adult: [{ ind: "Moderate–severe acute pain", text: "100 mg once, then 50 mg q12h from 12 h.", calc: ["maint"] }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("zoliflodacin", {
  inn: "Zoliflodacin", atc: "J01XX", cls: "Spiropyrimidinetrione bacterial topoisomerase II inhibitor", risk: "Standard",
  linked: ["ceftriaxone", "gentamicin"],
  forms: ["Granules for oral suspension 3 g per unit-dose packet [FDA]."],
  moa: "Inhibits bacterial DNA gyrase (type II topoisomerase) [FDA].",
  pk: ["Single oral dose [FDA]."],
  ind: { adult: ["Uncomplicated urogenital gonorrhoea due to Neisseria gonorrhoeae in adults and adolescents ≥ 12 years weighing ≥ 35 kg [FDA]."], paed: ["≥ 12 years and ≥ 35 kg [FDA]."] },
  adult: [["Uncomplicated urogenital gonorrhoea", "3 g (one packet) mixed in water, as a single oral dose; give the whole dose within 15 min of mixing [FDA]."], ["Food", "35–< 50 kg: empty stomach (1 h before or 2 h after food); ≥ 50 kg: with food [FDA]."], ["Before treatment", "Pregnancy test in females of reproductive potential [FDA]."]],
  paed: { tiers: ["≥ 12 years and ≥ 35 kg: same single 3 g dose [FDA]."], transition: "Same.", calcNote: "Fixed 3 g once." },
  adj: { preg: "Avoid in pregnancy (animal fetal harm); males with partners of reproductive potential need advice [FDA]." },
  tox: { human: "Not described [NEP].", animal: LD, manage: "Supportive [NEP]." },
  contra: ["Hypersensitivity to zoliflodacin [FDA].", "Concomitant moderate or strong CYP3A4 inducers [FDA]."],
  ae: { common: ["Neutropenia, headache, leukopenia, dizziness, nausea, diarrhoea (≥ 2%) [FDA]."], serious: ["Embryo-fetal toxicity [FDA]"] },
  monitor: ["Test of cure per guidelines [UNVERIFIED-KNOWLEDGE]."],
  local: notBT("Ceftriaxone remains the usual first-line gonorrhoea treatment [UNVERIFIED-KNOWLEDGE]."),
  calc: [
    { drug: "zoliflodacin", indication_id: "gc", label: "Uncomplicated gonorrhoea (≥ 12 y, ≥ 35 kg) — 3 g orally once", route: "PO", population: pop(144, null, 35, null),
      basis: "fixed", dose: { value: 3, unit: "g", per: "dose" }, interval_h: null, divided_doses: 1, caps: { max_single: 3, unit: "g" }, weight_basis: "actual",
      formulations: [], rounding: "1 packet", flags: ["Mix in water; take within 15 min", "35–< 50 kg fasting; ≥ 50 kg with food"], sources: ["FDA"] }
  ],
  sources: [FDA("NUZOLVENCE (zoliflodacin) for oral suspension — Entasis/La Jolla", "4beda35a-21b0-4b34-84ea-be6ea8cae50f", "2026-10-13"), NEML_SRC],
  dose: { tagline: "New oral single-dose gonorrhoea antibiotic — 3 g once (≥ 12 y, ≥ 35 kg); avoid in pregnancy.",
    adult: [{ ind: "Uncomplicated urogenital gonorrhoea", text: "3 g orally once.", calc: ["gc"] }],
    child: [{ ind: "≥ 12 y, ≥ 35 kg", text: "3 g orally once.", calc: ["gc"] }] }
});

FDB_M("pemivibart", {
  inn: "Pemivibart", atc: "J06BD", cls: "Anti-SARS-CoV-2 spike monoclonal antibody (pre-exposure prophylaxis)", risk: "Standard",
  linked: ["sotrovimab"],
  forms: ["Injection 500 mg/4 mL (125 mg/mL) vials [FDA]."],
  moa: "Neutralises SARS-CoV-2 [UNVERIFIED-KNOWLEDGE].",
  pk: ["Not renally eliminated [FDA]."],
  ind: { adult: ["Emergency Use Authorization: COVID-19 pre-exposure prophylaxis in people ≥ 12 years and ≥ 40 kg, not infected or recently exposed, with moderate–severe immune compromise unlikely to respond to vaccination [FDA]."], paed: ["≥ 12 years and ≥ 40 kg [FDA]."] },
  adult: [["Pre-exposure prophylaxis", "4,500 mg as a single IV infusion; repeat 4,500 mg every 3 months [FDA]."], ["Adjustments", "None for pregnancy, lactation, elderly, renal or hepatic impairment [FDA]."]],
  paed: { tiers: ["≥ 12 years and ≥ 40 kg: same dose [FDA]."], transition: "Same.", calcNote: "Fixed 4,500 mg." },
  adj: { other: "EUA product — not FDA-approved [FDA]." },
  tox: { human: "Doses > 4,500 mg not studied; no specific treatment [FDA].", animal: LD, manage: "Supportive [FDA]." },
  contra: ["Previous severe hypersensitivity, including anaphylaxis, to any component [FDA]."],
  ae: { common: ["Infusion reactions; viral and upper respiratory infections reported [FDA]."], serious: ["Anaphylaxis (0.6%) [FDA]"] },
  monitor: ["Observe during and ≥ 2 h after infusion [FDA]."],
  local: notBT(),
  calc: [
    { drug: "pemivibart", indication_id: "prep", label: "COVID-19 PrEP (≥ 12 y, ≥ 40 kg) — 4,500 mg IV every 3 months", route: "IV", population: pop(144, null, 40, null),
      basis: "fixed", dose: { value: 4500, unit: "mg", per: "dose" }, interval_h: null, divided_doses: 1, caps: { max_single: 4500, unit: "mg" }, weight_basis: "actual",
      formulations: [{ form: "vial", strength: 125, unit: "mg/mL" }], rounding: "9 vials (36 mL)", flags: ["Every 3 months", "Observe 2 h"], sources: ["FDA"] }
  ],
  sources: [FDA("PEMGARDA (pemivibart) injection — Invivyd (EUA fact sheet)", "0bdc20a9-791f-9a06-e063-6394a90a84cc", "2025-09-12"), NEML_SRC],
  dose: { tagline: "COVID-19 pre-exposure antibody (EUA) for immunocompromised ≥ 12 y — 4,500 mg IV every 3 months; anaphylaxis risk.",
    boxedTitle: "Anaphylaxis",
    boxed: "Anaphylaxis has been observed with PEMGARDA in 0.6% (4/623) of participants in a clinical trial. Anaphylaxis was reported during the first and second infusion of PEMGARDA. Anaphylaxis can be life-threatening. Prior to administering PEMGARDA, consider the potential benefit of COVID-19 prevention along with the risk of anaphylaxis. Administer PEMGARDA only in settings in which healthcare providers have immediate access to medications to treat anaphylaxis and the ability to activate the emergency medical system (EMS), as necessary. Clinically monitor individuals during the infusion and for at least two hours after completion of the infusion. Discontinue PEMGARDA use permanently if signs or symptoms of anaphylaxis or any severe systemic reaction are observed and initiate appropriate medications and/or supportive therapy. [FDA]",
    adult: [{ ind: "COVID-19 PrEP (immunocompromised)", text: "4,500 mg IV every 3 months.", calc: ["prep"] }],
    child: [{ ind: "≥ 12 y, ≥ 40 kg", text: "4,500 mg IV every 3 months.", calc: ["prep"] }] }
});

FDB_M("ibritumomab-tiuxetan", {
  inn: "Ibritumomab tiuxetan (yttrium-90)", atc: "V10XX02", cls: "CD20-directed radioimmunotherapy", risk: RADIO,
  linked: ["rituximab"],
  forms: ["Kit: 3.2 mg ibritumomab tiuxetan/2 mL vial for Y-90 labelling [FDA]."],
  moa: "Anti-CD20 antibody delivering yttrium-90 beta radiation [UNVERIFIED-KNOWLEDGE].",
  pk: ["Y-90 blood half-life ~30 h [FDA]."],
  ind: { adult: ["Relapsed/refractory low-grade or follicular B-cell NHL [FDA].", "Previously untreated follicular NHL with PR/CR to first-line chemotherapy [FDA]."], paed: ["Not established [FDA]."] },
  adult: [["Regimen", "Day 1: rituximab 250 mg/m² IV; day 7–9: rituximab 250 mg/m², then within 4 h Y-90 Zevalin [FDA]."], ["Y-90 dose", "Platelets ≥ 150,000/mm³: 0.4 mCi/kg (14.8 MBq/kg); 100,000–149,000: 0.3 mCi/kg (11.1 MBq/kg); never > 32 mCi (1,184 MBq) [FDA]."], ["Timing after chemo", "6–12 weeks after last first-line chemotherapy once platelets ≥ 150,000 [FDA]."]],
  paed: { tiers: ["Not established [FDA]."], transition: "Adults.", calcNote: "MBq/kg with 1,184 MBq cap." },
  adj: { other: "Do not give with ≥ 25% marrow involvement or impaired marrow reserve [FDA]." },
  tox: { human: "Severe cytopenias above 32 mCi, may need stem-cell support [FDA].", animal: LD, manage: "Supportive; transfusion/growth factors [UNVERIFIED-KNOWLEDGE]." },
  contra: ["None [FDA]."],
  ae: { common: ["Cytopenias, fatigue, nasopharyngitis, nausea, abdominal pain, asthenia, cough, diarrhoea, fever [FDA]."], serious: ["Prolonged severe cytopenias; serious infusion reactions (rituximab); severe mucocutaneous reactions; MDS/AML [FDA]"] },
  monitor: ["Blood counts weekly until recovery [UNVERIFIED-KNOWLEDGE]."],
  local: notBT(),
  calc: [
    { drug: "ibritumomab-tiuxetan", indication_id: "plt150", label: "Y-90 dose, platelets ≥ 150,000 — 14.8 MBq/kg (max 1,184 MBq)", route: "IV", population: ADULT,
      basis: "mg_per_kg", dose: { value: 14.8, unit: "MBq", per: "dose" }, interval_h: null, divided_doses: 1, caps: { max_single: 1184, unit: "MBq" }, weight_basis: "actual",
      formulations: [], rounding: "Nearest 1 MBq", flags: ["= 0.4 mCi/kg", "Within 4 h after rituximab 250 mg/m²"], sources: ["FDA"] },
    { drug: "ibritumomab-tiuxetan", indication_id: "plt100", label: "Y-90 dose, platelets 100,000–149,000 — 11.1 MBq/kg (max 1,184 MBq)", route: "IV", population: ADULT,
      basis: "mg_per_kg", dose: { value: 11.1, unit: "MBq", per: "dose" }, interval_h: null, divided_doses: 1, caps: { max_single: 1184, unit: "MBq" }, weight_basis: "actual",
      formulations: [], rounding: "Nearest 1 MBq", flags: ["= 0.3 mCi/kg"], sources: ["FDA"] }
  ],
  sources: [FDA("ZEVALIN (ibritumomab tiuxetan) — Acrotech", "25d367dc-da65-44c9-a844-1bf15339c285", "2023-04-25"), NEML_SRC],
  dose: { tagline: "Y-90 anti-CD20 radioimmunotherapy for follicular/low-grade NHL — 14.8 MBq/kg (11.1 if platelets 100–149k), max 1,184 MBq, after rituximab.",
    boxedTitle: "Serious infusion reactions, prolonged severe cytopenias, severe mucocutaneous reactions",
    boxed: "Serious Infusion Reactions: Deaths have occurred within 24 hours of rituximab infusion, an essential component of the Zevalin therapeutic regimen. These fatalities were associated with hypoxia, pulmonary infiltrates, acute respiratory distress syndrome, myocardial infarction, ventricular fibrillation, or cardiogenic shock. Most (80%) fatalities occurred with the first rituximab infusion. Discontinue rituximab and Y-90 Zevalin infusions in patients who develop severe infusion reactions. Prolonged and Severe Cytopenias: Y-90 Zevalin administration results in severe and prolonged cytopenias in most patients. Do not administer Y-90 Zevalin to patients with ≥ 25% lymphoma marrow involvement and/or impaired bone marrow reserve. Severe Cutaneous and Mucocutaneous Reactions: Severe cutaneous and mucocutaneous reactions, some fatal, can occur with the Zevalin therapeutic regimen. Discontinue rituximab and Y-90 Zevalin infusions in patients experiencing severe cutaneous or mucocutaneous reactions. Dosing: The dose of Y-90 Zevalin should not exceed 32 mCi (1184 MBq). [FDA]",
    adult: [{ ind: "Platelets ≥ 150,000", text: "14.8 MBq/kg, max 1,184 MBq.", calc: ["plt150"] }, { ind: "Platelets 100,000–149,000", text: "11.1 MBq/kg, max 1,184 MBq.", calc: ["plt100"] }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("technetium-99mtc-mertiatide", {
  inn: "Technetium (99mTc) mertiatide (MAG3)", atc: "V09CA03", cls: "Renal tubular radiopharmaceutical", risk: RADIO,
  linked: ["furosemide"],
  forms: ["Kit (1 mg betiatide) for preparation with Tc-99m pertechnetate [FDA]."],
  moa: "Tubular secretion allows renal function and drainage imaging [UNVERIFIED-KNOWLEDGE].",
  pk: ["Renally excreted; hydrate and void frequently [FDA]."],
  ind: { adult: ["Diagnosis of congenital and acquired renal abnormalities, renal failure, urinary obstruction and calculi; split function, renal angiography [FDA]."], paed: ["From 30 days of age [FDA]."] },
  adult: [["Adults", "185–370 MBq (5–10 mCi) IV bolus [FDA]."], ["Hydration", "Drink water before; continue drinking and voiding afterwards [FDA]."]],
  paed: { tiers: ["≥ 30 days: 2.6–5.2 MBq/kg (0.07–0.14 mCi/kg), minimum 37 MBq [FDA]."], transition: "Adult activity in adults.", calcNote: "MBq/kg for children." },
  adj: { other: "Lactation: temporarily stop breastfeeding [FDA]." },
  tox: { human: "Radiation dose [FDA].", animal: LD, manage: "Hydration, frequent voiding, consider diuretic [FDA]." },
  contra: ["None [FDA]."],
  ae: { common: ["Rare reactions reported [FDA]."], serious: [] },
  monitor: ["Radiation safety [FDA]."],
  local: notBT(),
  calc: [
    { drug: "technetium-99mtc-mertiatide", indication_id: "child", label: "Renal imaging, children ≥ 30 days — 2.6–5.2 MBq/kg (min 37 MBq)", route: "IV", population: pop(1, 215, null, null),
      basis: "mg_per_kg", dose: { value: 2.6, value_max: 5.2, unit: "MBq", per: "dose" }, interval_h: null, divided_doses: 1, caps: { max_single: 370, unit: "MBq" }, weight_basis: "actual",
      formulations: [], rounding: "Nearest 1 MBq", flags: ["Minimum 37 MBq", "Not above the adult 370 MBq"], sources: ["FDA"] }
  ],
  sources: [FDA("Kit for Tc-99m mertiatide injection — Jubilant DraxImage (NDA216820)", "d497f2a2-8e8d-4372-ba09-f8e6b22d2cf8", "2023-01-22"), NEML_SRC],
  dose: { tagline: "MAG3 renogram agent — adults 185–370 MBq IV; children 2.6–5.2 MBq/kg (min 37 MBq).",
    adult: [{ ind: "Renal imaging", text: "185–370 MBq IV bolus." }],
    child: [{ ind: "≥ 30 days", text: "2.6–5.2 MBq/kg, min 37 MBq.", calc: ["child"] }] }
});

/*NEXT*/
})();
