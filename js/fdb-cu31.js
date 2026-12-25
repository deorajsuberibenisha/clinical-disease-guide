/* Clinical Disease Guide — Drug monograph database, batch CU-31 (9 Dec 2026): spectinomycin, sulfadiazine, hyoscyamine, phenazopyridine, molnupiravir.
   Common drugs, priority list. Sources: FDA labels (DailyMed set IDs).
   Same rules as js/fdb-a2.js. Uses FDB_M from js/fdb-a2.js (must load after it). */
(function () { // CU-31 scope
const NEML_SRC = ["BT-NEML", "National Essential Medicines List 2025 — Ministry of Health, Bhutan", ""];
const CU_DM = id => "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=" + id;
const notBT = (alt) => ({ neml: "Not on the Bhutan NEML 2025 [BT-NEML]." + (alt ? " " + alt : ""), strengths: "Not available through the Bhutan formulary.", stg: "Not in Bhutan STG 2024 [BT-STG]." });
const LD = "Animal LD50: Not established in primary source. [NEP]";
const ADULT = { min_age_months: 216, max_age_months: null, min_weight_kg: null, max_weight_kg: null };
const pop = (a, b, w1, w2) => ({ min_age_months: a, max_age_months: b, min_weight_kg: w1, max_weight_kg: w2 });

FDB_M("spectinomycin", {
  inn: "Spectinomycin", atc: "J01XX04", cls: "Aminocyclitol antibiotic", risk: "Standard",
  linked: ["ceftriaxone"],
  forms: ["Powder for IM suspension 2 g vial; reconstituted with 3.2 mL water gives 400 mg/mL (Trobicin) [FDA]."],
  moa: "Binds the 30S ribosomal subunit, blocking protein synthesis [UNVERIFIED-KNOWLEDGE].",
  pk: ["Haemodialysis removes IV-given drug [FDA]."],
  ind: { adult: ["Acute gonococcal urethritis, cervicitis and proctitis; also known recent exposure [FDA]."], paed: ["Not established [FDA]."] },
  adult: [["Gonorrhoea", "2 g (5 mL) deep IM into upper outer gluteal muscle, single dose; also for failure of previous therapy [FDA]."], ["High-resistance areas", "4 g (10 mL) IM, may split between two gluteal sites [FDA]."]],
  paed: { tiers: ["Safety and effectiveness not established [FDA]."], transition: "Adults.", calcNote: "Fixed single dose." },
  adj: { other: "Not effective for syphilis; may mask incubating syphilis — test for syphilis and follow up [FDA]. Not reliable for pharyngeal gonorrhoea [UNVERIFIED-KNOWLEDGE]." },
  tox: { human: "No human overdose data [FDA].", animal: LD, manage: "Haemodialysis can remove the drug [FDA]." },
  contra: ["Previous hypersensitivity [FDA]."],
  ae: { common: ["Injection-site soreness, urticaria, dizziness, nausea, chills, fever, insomnia [FDA]."], serious: ["Anaphylaxis [UNVERIFIED-KNOWLEDGE]"] },
  monitor: ["Syphilis serology at diagnosis and follow-up [FDA]."],
  local: notBT("Ceftriaxone is the NEML gonorrhoea drug."),
  calc: [
    { drug: "spectinomycin", indication_id: "adult", label: "Gonorrhoea — 2 g IM single dose (4 g where resistance is common)", route: "IM", population: ADULT,
      basis: "fixed", dose: { value: 2, value_max: 4, unit: "g", per: "dose" }, interval_h: null, caps: { max_single: 4, unit: "g" }, weight_basis: "NEP",
      formulations: [{ form: "vial", strength: 400, unit: "mg/mL" }], rounding: "5 mL = 2 g; 10 mL = 4 g (two sites)", flags: ["Deep gluteal IM", "Check syphilis serology"], sources: ["FDA"] }
  ],
  sources: [["FDA", "TROBICIN (spectinomycin) sterile powder — Pfizer, label effective 2025-08-19", CU_DM("becf7b7a-508c-44ff-add0-558a60fd0067")], NEML_SRC],
  dose: { tagline: "Single-dose IM gonorrhoea treatment — 2 g (4 g in high-resistance areas); does not treat syphilis.",
    adult: [{ ind: "Gonorrhoea", text: "2 g IM once (4 g if resistance common).", calc: ["adult"] }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("sulfadiazine", {
  inn: "Sulfadiazine", atc: "J01EC02", cls: "Sulfonamide antibacterial", risk: "Standard",
  linked: ["pyrimethamine", "silver-sulfadiazine"],
  forms: ["Tablets 500 mg [FDA]."],
  moa: "Blocks bacterial folate synthesis (competes with PABA) [UNVERIFIED-KNOWLEDGE].",
  pk: ["Keep fluid intake high to prevent crystalluria and stones [FDA]."],
  ind: { adult: ["Toxoplasmosis encephalitis with pyrimethamine [FDA].", "Chancroid, trachoma, inclusion conjunctivitis, nocardiosis, UTI, adjunct in chloroquine-resistant falciparum malaria and others [FDA].", "Rheumatic fever prophylaxis (penicillin allergy) [FDA]."], paed: ["Same; congenital toxoplasmosis with pyrimethamine even under 2 months [FDA]."] },
  adult: [["General", "Initially 2–4 g, then 2–4 g/day in 3–6 divided doses [FDA]."]],
  paed: { tiers: ["Over 2 months: start with half the 24-hour dose, then 150 mg/kg/day (or 4 g/m²) in 4–6 doses, max 6 g/day [FDA].", "Rheumatic fever prophylaxis: < 30 kg 500 mg daily; > 30 kg 1 g daily [FDA].", "Under 2 months: contraindicated except congenital toxoplasmosis [FDA]."], transition: "Adult dose for adults.", calcNote: "150 mg/kg/day in 4 doses, max 6 g/day." },
  adj: { renal: "Caution in impaired kidney function [UNVERIFIED-KNOWLEDGE].", hepatic: "Caution [UNVERIFIED-KNOWLEDGE].", other: "Haemolysis in G6PD deficiency (dose related) [FDA]. Not for group A strep infections [FDA]." },
  tox: { human: "Nausea, vomiting, dizziness, crystalluria, haematuria, blood dyscrasias [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "Stop; fluids; alkalinise urine; blood counts [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Sulfonamide hypersensitivity [FDA].", "Infants under 2 months (except congenital toxoplasmosis) [FDA].", "Pregnancy at term and breastfeeding — kernicterus [FDA]."],
  ae: { common: ["Rash, nausea, crystalluria [UNVERIFIED-KNOWLEDGE]."], serious: ["Agranulocytosis, aplastic anaemia, haemolytic anaemia [FDA]", "Stevens-Johnson syndrome, epidermal necrolysis [FDA]", "Deaths from hypersensitivity and blood dyscrasias [FDA]"] },
  monitor: ["Blood counts, urinalysis, kidney function on long courses [UNVERIFIED-KNOWLEDGE]."],
  local: notBT("Specialist (toxoplasmosis)."),
  calc: [
    { drug: "sulfadiazine", indication_id: "adult", label: "Adult — 2–4 g/day in divided doses", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 2000, value_max: 4000, unit: "mg", per: "day" }, divided_doses: 4, interval_h: 6, caps: { max_daily: 4000, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "tablet", strength: 500, unit: "mg" }], rounding: "Whole 500 mg tablets", flags: ["Label: 3–6 doses per day", "Drink plenty of fluid"], sources: ["FDA"] },
    { drug: "sulfadiazine", indication_id: "child", label: "Child > 2 months — 150 mg/kg/day in 4 doses (max 6 g/day)", route: "PO", population: pop(2, 215, null, null),
      basis: "mg_per_kg", dose: { value: 150, unit: "mg", per: "day" }, divided_doses: 4, interval_h: 6, caps: { max_daily: 6000, unit: "mg" }, weight_basis: "actual",
      formulations: [{ form: "tablet", strength: 500, unit: "mg" }], rounding: "Nearest 125 mg (quarter tablet)", flags: ["First dose: half the daily total", "Label allows 4–6 doses/day", "Fluids"], sources: ["FDA"] }
  ],
  sources: [["Harriet Lane", "The Harriet Lane Handbook, 23rd ed. (Johns Hopkins Hospital; Elsevier 2023) — Chapter 30 Formulary and Chapter 31 Drugs in Kidney Failure; children's doses checked Dec 2026", ""], ["FDA", "Sulfadiazine tablets USP 500 mg — Sandoz/Eon, label 2020-06-30", CU_DM("10549cba-9c15-4d2e-a68c-5afbc178591d")], NEML_SRC],
  dose: { tagline: "Sulfonamide used mainly with pyrimethamine for toxoplasmosis — adults 2–4 g/day, children 150 mg/kg/day (max 6 g).",
    adult: [{ ind: "General / toxoplasmosis", text: "2–4 g/day in 3–6 doses.", calc: ["adult"] }],
    child: [{ ind: "> 2 months", text: "150 mg/kg/day in 4–6 doses, max 6 g/day.", calc: ["child"] }] }
});

FDB_M("hyoscyamine", {
  inn: "Hyoscyamine", atc: "A03BA03", cls: "Antimuscarinic (belladonna alkaloid)", risk: "Standard",
  linked: ["butylscopolamine", "scopolamine", "physostigmine"],
  forms: ["Tablets 0.125 mg (as sulfate; Levsin) [FDA].", "Sublingual, extended-release, drops and injection exist [UNVERIFIED-KNOWLEDGE]."],
  moa: "Blocks muscarinic receptors, reducing gut and bladder spasm and secretions [UNVERIFIED-KNOWLEDGE].",
  pk: ["Half-life 2–3.5 h [FDA]."],
  ind: { adult: ["Adjunct in peptic ulcer; visceral spasm and hypermotility (IBS, spastic colitis, spastic bladder, cystitis, pylorospasm), abdominal cramps [FDA]."], paed: ["From 2 years [FDA]."] },
  adult: [["Adults and ≥ 12 y", "0.125–0.25 mg (1–2 tablets) every 4 h as needed; max 12 tablets (1.5 mg) per 24 h [FDA]."]],
  paed: { tiers: ["2 to < 12 y: 0.0625–0.125 mg (½–1 tablet) every 4 h as needed; max 6 tablets (0.75 mg) per 24 h [FDA]."], transition: "Adult dose from 12 y.", calcNote: "Fixed by age." },
  adj: { other: "Heat prostration in hot weather (less sweating) [FDA]. Diarrhoea may signal incomplete obstruction [FDA]." },
  tox: { human: "Headache, nausea, vomiting, blurred vision, dilated pupils, hot dry skin, dizziness, dry mouth, dysphagia, CNS stimulation [FDA].", animal: LD, manage: "Gastric lavage; physostigmine 0.5–2 mg IV, repeated up to 5 mg total; treat fever [FDA]." },
  contra: ["Glaucoma [FDA].", "Obstructive uropathy (e.g. prostate) or GI obstruction (achalasia, pyloric stenosis), paralytic ileus [FDA].", "Unstable cardiovascular status in acute haemorrhage; severe ulcerative colitis, toxic megacolon [FDA].", "Myasthenia gravis [UNVERIFIED-KNOWLEDGE]."],
  ae: { common: ["Dry mouth, urinary hesitancy, blurred vision, tachycardia, constipation, drowsiness [FDA]."], serious: ["Urinary retention [FDA]", "Raised eye pressure [FDA]", "Confusion in elderly [UNVERIFIED-KNOWLEDGE]"] },
  monitor: ["Anticholinergic effects; urine output in older men [UNVERIFIED-KNOWLEDGE]."],
  local: notBT("Hyoscine butylbromide is the usual antispasmodic."),
  calc: [
    { drug: "hyoscyamine", indication_id: "adult", label: "Adult / ≥ 12 y — 0.125–0.25 mg every 4 h as needed", route: "PO", population: pop(144, null, null, null),
      basis: "fixed", dose: { value: 0.125, value_max: 0.25, unit: "mg", per: "dose" }, interval_h: 4, caps: { max_single: 0.25, max_daily: 1.5, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "tablet", strength: 0.125, unit: "mg", whole: true }], rounding: "1–2 tablets", flags: ["Max 12 tablets (1.5 mg) per 24 h", "As needed"], sources: ["FDA"] },
    { drug: "hyoscyamine", indication_id: "child", label: "Child 2–11 y — 0.0625–0.125 mg every 4 h as needed", route: "PO", population: pop(24, 143, null, null),
      basis: "fixed", dose: { value: 0.0625, value_max: 0.125, unit: "mg", per: "dose" }, interval_h: 4, caps: { max_single: 0.125, max_daily: 0.75, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "tablet", strength: 0.125, unit: "mg" }], rounding: "½–1 tablet", flags: ["Max 6 tablets (0.75 mg) per 24 h"], sources: ["FDA"] }
  ],
  sources: [["FDA", "LEVSIN (hyoscyamine sulfate) tablets 0.125 mg — label effective 2025-07-15", CU_DM("32388e18-08de-455c-aad4-9c2264435f0f")], NEML_SRC],
  dose: { tagline: "Antispasmodic for gut and bladder spasm — 0.125–0.25 mg every 4 h (max 1.5 mg/day); child 2–11 y half that.",
    adult: [{ ind: "Spasm (≥ 12 y)", text: "0.125–0.25 mg every 4 h; max 1.5 mg/day.", calc: ["adult"] }],
    child: [{ ind: "2–11 y", text: "0.0625–0.125 mg every 4 h; max 0.75 mg/day.", calc: ["child"] }] }
});

FDB_M("phenazopyridine", {
  inn: "Phenazopyridine", atc: "G04BX06", cls: "Urinary tract analgesic (azo dye)", risk: "Standard",
  linked: ["nitrofurantoin"],
  forms: ["Tablets 100 mg, 200 mg (Pyridium) [FDA]."],
  moa: "Local analgesic action on urinary tract mucosa [UNVERIFIED-KNOWLEDGE].",
  pk: ["Turns urine reddish-orange; stains fabric and contact lenses [FDA]."],
  ind: { adult: ["Symptom relief of pain, burning, urgency, frequency from lower urinary tract irritation (infection, trauma, surgery, procedures, catheters) [FDA]."], paed: ["Not established [UNVERIFIED-KNOWLEDGE]."] },
  adult: [["Dysuria", "200 mg three times a day after meals (100 mg tablets: 2 tablets) [FDA]."], ["With an antibiotic for UTI", "Not more than 2 days [FDA]."]],
  paed: { tiers: ["Painful urination with UTI (with an antibiotic), 6 to under 12 years: 12 mg/kg/day in 3 doses for up to 2 days; maximum 200 mg per dose (Harriet Lane)"], transition: "Adults.", calcNote: "Fixed." },
  adj: { renal: "Contraindicated in renal insufficiency (common in elderly) [FDA].", other: "Does not treat infection — do not delay diagnosis [FDA]. Interferes with urine dipstick colour tests [FDA]." },
  tox: { human: "Methaemoglobinaemia after massive overdose; haemolytic anaemia, kidney and liver toxicity [FDA].", animal: LD, manage: "Methylene blue 1–2 mg/kg IV or ascorbic acid 100–200 mg orally [FDA]." },
  contra: ["Hypersensitivity [FDA].", "Renal insufficiency [FDA]."],
  ae: { common: ["Headache, rash, pruritus, GI upset [FDA]."], serious: ["Anaphylactoid reaction [FDA]", "Methaemoglobinaemia, haemolytic anaemia (esp. G6PD deficiency or overdose) [FDA]"] },
  monitor: ["Stop if skin or sclera turn yellow (accumulation) [UNVERIFIED-KNOWLEDGE]."],
  local: notBT("Treat the cause; paracetamol for pain."),
  calc: [
    { drug: "phenazopyridine", indication_id: "adult", label: "Dysuria — 200 mg three times daily after meals (≤ 2 days with antibiotic)", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 200, unit: "mg", per: "dose" }, interval_h: 8, caps: { max_single: 200, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "tablet", strength: 200, unit: "mg", whole: true }], rounding: "1 × 200 mg or 2 × 100 mg",
      renal: [{ crcl_min: 0, crcl_max: 59.999, action: "avoid", note: "Contraindicated in renal insufficiency" }],
      flags: ["Max 2 days with an antibiotic", "Urine turns orange"], sources: ["FDA"] }
  ],
  sources: [["Harriet Lane", "The Harriet Lane Handbook, 23rd ed. (Johns Hopkins Hospital; Elsevier 2023) — Chapter 30 Formulary and Chapter 31 Drugs in Kidney Failure; children's doses checked Dec 2026", ""], ["FDA", "PYRIDIUM (phenazopyridine HCl) tablets — label effective 2023-12-16", CU_DM("165d01d4-a9f7-2293-e054-00144ff8d46c")], NEML_SRC],
  dose: { tagline: "Urinary pain reliever — 200 mg three times daily for up to 2 days; urine turns orange; avoid in kidney impairment.",
    adult: [{ ind: "Dysuria", text: "200 mg TDS after meals, ≤ 2 days.", calc: ["adult"] }],
    child: [{ ind: "UTI pain, 6–11 years", text: "12 mg/kg/day in 3 doses, up to 2 days; max 200 mg per dose (Harriet Lane)." }] }
});

FDB_M("molnupiravir", {
  inn: "Molnupiravir", atc: "J05AB18", cls: "Oral nucleoside antiviral (SARS-CoV-2)", risk: "Standard",
  linked: ["ritonavir", "remdesivir"],
  forms: ["Capsules 200 mg (Lagevrio; US emergency use authorisation) [FDA]."],
  moa: "Prodrug of NHC, which causes lethal copying errors in viral RNA [UNVERIFIED-KNOWLEDGE].",
  pk: ["Haemodialysis not expected to remove NHC [FDA]."],
  ind: { adult: ["Mild–moderate COVID-19 in adults at high risk of progression for whom other authorised options are not accessible or suitable (EUA) [FDA]."], paed: ["Not authorised under 18 — may affect bone and cartilage growth [FDA]."] },
  adult: [["COVID-19", "800 mg (4 × 200 mg) every 12 h for 5 days, within 5 days of symptom onset [FDA]."], ["Missed dose", "Take if within 10 h; otherwise skip — never double [FDA]."], ["Limit", "Not authorised for more than 5 days [FDA]."]],
  paed: { tiers: ["Not authorised under 18 years [FDA]."], transition: "Adults only.", calcNote: "Fixed." },
  adj: { renal: "No adjustment [UNVERIFIED-KNOWLEDGE].", hepatic: "No adjustment [UNVERIFIED-KNOWLEDGE].", other: "Not recommended in pregnancy; contraception during and 4 days after; no breastfeeding during treatment [FDA]." },
  tox: { human: "No human overdose experience [FDA].", animal: LD, manage: "Supportive [FDA]." },
  contra: ["None identified (limited data) [FDA]."],
  ae: { common: ["Diarrhoea, nausea, dizziness [FDA]."], serious: ["Hypersensitivity including anaphylaxis — stop [FDA]", "Embryo-fetal toxicity (animal data) [FDA]"] },
  monitor: ["Clinical course; pregnancy test if relevant [UNVERIFIED-KNOWLEDGE]."],
  local: notBT("Per national COVID-19 guidance."),
  calc: [
    { drug: "molnupiravir", indication_id: "adult", label: "COVID-19 — 800 mg every 12 h for 5 days", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 800, unit: "mg", per: "dose" }, interval_h: 12, caps: { max_single: 800, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "capsule", strength: 200, unit: "mg", whole: true }], rounding: "4 capsules", flags: ["Start within 5 days of symptoms", "5 days only", "Not in pregnancy"], sources: ["FDA"] }
  ],
  sources: [["FDA", "LAGEVRIO (molnupiravir) capsules — Merck, EUA fact sheet 2025-07-11", CU_DM("1b0da643-ab23-4a0b-a9ec-a434522446d0")], NEML_SRC],
  dose: { tagline: "Oral COVID-19 antiviral (US emergency use) — 800 mg twice daily for 5 days; adults only, not in pregnancy.",
    cautionTitle: "Emergency use authorisation",
    caution: "Use of LAGEVRIO under this EUA is limited to the following (all requirements must be met): Treatment of adults with mild-to-moderate COVID-19 who are at high risk for progression to severe COVID-19, including hospitalization or death and for whom alternative COVID-19 treatment options approved or authorized by FDA are not accessible or clinically appropriate [FDA].",
    adult: [{ ind: "COVID-19", text: "800 mg every 12 h × 5 days.", calc: ["adult"] }],
    child: [{ ind: "—", text: "Not authorised under 18." }] }
});

})();
/* Brands (PharmEasy India, MedEx Bangladesh), 2026-12-09 */
(function(){ const B = {"spectinomycin":{"IN":[],"BD":[["Tinobac","Incepta Pharmaceuticals Ltd","2 gm/vial"]],"src":["https://medex.com.bd/brands/30202/tinobac-2-gm-im-injection"]},"hyoscyamine":{"IN":[["Hyocimax","Zydus Healthcare Limited","Hyocimax S Strip Of 10 Orally Disintegrating Tablets"],["Hyocimax S","Zydus Healthcare Limited","Hyocimax S 0.5Mg Ampoule Of 1Ml Injection"]],"BD":[],"src":["https://pharmeasy.in/online-medicine-order/hyocimax-s-orally-disintegrating-strip-of-10-tablets-170363","https://pharmeasy.in/online-medicine-order/hyocimax-s-0-5mg-inj-1-s-191019"]},"phenazopyridine":{"IN":[["Pyridium","A.menarini India","Pyridium 200Mg Strip Of 10 Tablets"]],"BD":[],"src":["https://pharmeasy.in/online-medicine-order/pyridium-200mg-tablet-19190"]},"molnupiravir":{"IN":[["Molunamax","J B Chemicals And Pharmaceuticals","Molunamax 200Mg Strip Of 10 Capsules"]],"BD":[["Monuvir","Eskayef Pharmaceuticals Ltd","200 mg"],["Molenzavir","Incepta Pharmaceuticals Ltd","200 mg"],["Molvir","Square Pharmaceuticals PLC","200 mg"]],"src":["https://pharmeasy.in/online-medicine-order/molunamax-200mg-strip-of-10-capsules-3611258","https://medex.com.bd/brands/31402/monuvir-200-mg-capsule","https://medex.com.bd/brands/31403/molenzavir-200-mg-capsule","https://medex.com.bd/brands/31404/molvir-200-mg-capsule"]}};
  Object.entries(B).forEach(([id,b]) => { if (window.FDB && window.FDB[id] && !((window.FDB[id].brands||{}).IN||[]).length) window.FDB[id].brands = b; }); })();
