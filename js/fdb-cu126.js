/* Clinical Disease Guide — Drug monograph database, batch CU-126 (13 Dec 2026): see FDB_M records below — current FDA labels (DailyMed set IDs).
   Sources: current FDA labels (DailyMed set IDs) — fixed-dose combination products; shown in the A–Z via fdbExtra.
   Same rules as js/fdb-a2.js. Uses FDB_M from js/fdb-a2.js (must load after it). */
(function () { // CU-126 scope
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

const OPI = "High-alert — opioids are on the ISMP list of high-alert medications [ISMP]";
const INS = "High-alert — insulin is on the ISMP list of high-alert medications [ISMP]";
const COMBO = "Fixed-dose combination — see the single-ingredient monographs for full detail of each component.";

FDB_M("emtricitabine-rilpivirine-tenofovir-disoproxil", {
  inn: "Emtricitabine + rilpivirine + tenofovir disoproxil fumarate", atc: "J05AR08", cls: "NNRTI + 2 NRTIs (complete HIV regimen)", risk: "Standard",
  linked: ["emtricitabine", "rilpivirine", "tenofovir-disoproxil", "emtricitabine-rilpivirine-tenofovir-alafenamide"],
  forms: ["Tablets emtricitabine 200 mg / rilpivirine 25 mg / TDF 300 mg [FDA]."],
  moa: "NNRTI plus two nucleos(t)ide RT inhibitors [FDA].",
  pk: ["Once daily with food (rilpivirine absorption) [FDA]."],
  ind: { adult: ["Complete HIV-1 regimen for ≥ 35 kg: treatment-naive with HIV RNA ≤ 100,000 copies/mL, or switch when suppressed [FDA]."], paed: ["≥ 35 kg [FDA]."] },
  adult: [["HIV-1", "1 tablet once daily with a meal [FDA]."], ["Pregnancy (already suppressed)", "Continue once daily; monitor viral load [UNVERIFIED-KNOWLEDGE]."]],
  paed: { tiers: ["≥ 35 kg: adult dose [FDA]."], transition: "Same.", calcNote: "Fixed tablet; no calculator." },
  adj: { renal: "Not recommended if CrCl < 50 or on dialysis [FDA].", other: "No PPIs; separate antacids/H2 blockers [UNVERIFIED-KNOWLEDGE]." },
  tox: { human: "Not described [NEP].", animal: LD, manage: "Supportive; ECG (rilpivirine QT) [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Carbamazepine, oxcarbazepine, phenobarbital, phenytoin [FDA].", "Rifampicin, rifapentine; > 1 dose systemic dexamethasone; PPIs; St John's wort [FDA]."],
  ae: { common: ["Insomnia, headache, depressive disorders, rash, nausea, dizziness [UNVERIFIED-KNOWLEDGE]."], serious: ["Post-treatment hepatitis B flares [FDA]", "Severe skin reactions/DRESS; depression; QT prolongation [FDA]", "Renal toxicity; bone loss [FDA]"] },
  monitor: ["HIV RNA, creatinine, phosphate, HBV status; mood [UNVERIFIED-KNOWLEDGE]."],
  local: notBT(),
  calc: [],
  sources: [FDA("COMPLERA (emtricitabine, rilpivirine, tenofovir disoproxil fumarate) tablets — Gilead", "d637cfab-f1e8-4eb3-a1b3-f85ca3bec612", "2025-07-16"), NEML_SRC],
  dose: { tagline: "FTC/RPV/TDF single tablet — 1 daily with food (≥ 35 kg); not with PPIs or rifampicin.",
    boxedTitle: "Post-treatment acute exacerbation of hepatitis B", boxed: "Severe acute exacerbations of hepatitis B virus (HBV) have been reported in patients who are coinfected with HBV and HIV-1 and have discontinued products containing emtricitabine (FTC) and/or tenofovir disoproxil fumarate (TDF), two of the components of COMPLERA. Closely monitor hepatic function with both clinical and laboratory follow-up for at least several months in patients who are coinfected with HIV-1 and HBV and discontinue COMPLERA. If appropriate, initiation of anti-hepatitis B therapy may be warranted. [FDA]",
    adult: [{ ind: "HIV-1", text: "1 tablet daily with a meal." }],
    child: [{ ind: "≥ 35 kg", text: "As adults." }] }
});

FDB_M("elvitegravir-cobicistat-emtricitabine-tenofovir-disoproxil", {
  inn: "Elvitegravir + cobicistat + emtricitabine + tenofovir disoproxil fumarate", atc: "J05AR09", cls: "Boosted integrase inhibitor + 2 NRTIs (complete HIV regimen)", risk: "Standard",
  linked: ["elvitegravir", "cobicistat", "emtricitabine", "tenofovir-disoproxil", "elvitegravir-cobicistat-emtricitabine-tenofovir-alafenamide"],
  forms: ["Tablets elvitegravir 150 mg / cobicistat 150 mg / emtricitabine 200 mg / TDF 300 mg [FDA]."],
  moa: "Integrase inhibition (cobicistat-boosted) plus two NRTIs [FDA].",
  pk: ["Once daily with food [FDA]."],
  ind: { adult: ["Complete HIV-1 regimen: treatment-naive, or switch when suppressed ≥ 6 months [FDA]."], paed: ["≥ 12 years and ≥ 35 kg [FDA]."] },
  adult: [["HIV-1", "1 tablet once daily with food; CrCl must be ≥ 70 to start [FDA]."]],
  paed: { tiers: ["≥ 12 years and ≥ 35 kg: adult dose [FDA]."], transition: "Same.", calcNote: "Fixed tablet; no calculator." },
  adj: { renal: "Do not start if CrCl < 70; stop if it falls below 50 [FDA].", preg: "Not recommended in pregnancy (low exposures) [UNVERIFIED-KNOWLEDGE]." },
  tox: { human: "Not described [NEP].", animal: LD, manage: "Supportive [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Drugs highly dependent on CYP3A (e.g. alfuzosin, simvastatin, lovastatin, ergots, pimozide, oral midazolam, sildenafil for PAH) [FDA].", "Strong inducers (rifampicin, St John's wort) [FDA]."],
  ae: { common: ["Nausea, diarrhoea, headache, fatigue, abnormal dreams [UNVERIFIED-KNOWLEDGE]."], serious: ["Post-treatment hepatitis B flares [FDA]", "New or worsening renal impairment incl. Fanconi syndrome; bone loss [FDA]"] },
  monitor: ["Creatinine, urine glucose/protein, phosphate; HBV status [FDA]."],
  local: notBT(),
  calc: [],
  sources: [FDA("STRIBILD (elvitegravir, cobicistat, emtricitabine, tenofovir disoproxil fumarate) tablets — Gilead", "74ae2a93-b267-444c-8f0f-a2a6522260ee", "2025-02-04"), NEML_SRC],
  dose: { tagline: "EVG/c/FTC/TDF single tablet — 1 daily with food; start only if CrCl ≥ 70; many CYP3A interactions.",
    boxedTitle: "Post-treatment acute exacerbation of hepatitis B", boxed: "Severe acute exacerbations of hepatitis B have been reported in patients who are coinfected with HIV-1 and HBV and have discontinued EMTRIVA or VIREAD, which are components of STRIBILD. Hepatic function should be monitored closely, with both clinical and laboratory follow-up for at least several months in patients who are coinfected with HIV-1 and HBV and discontinue STRIBILD. If appropriate, initiation of anti-hepatitis B therapy may be warranted. [FDA]",
    adult: [{ ind: "HIV-1", text: "1 tablet daily with food." }],
    child: [{ ind: "≥ 12 y and ≥ 35 kg", text: "As adults." }] }
});

FDB_M("atazanavir-cobicistat", {
  inn: "Atazanavir + cobicistat", atc: "J05AR15", cls: "Boosted HIV protease inhibitor", risk: "Standard",
  linked: ["atazanavir", "cobicistat", "darunavir-cobicistat"],
  forms: ["Tablets atazanavir 300 mg / cobicistat 150 mg [FDA]."],
  moa: "Protease inhibition boosted by CYP3A inhibition [FDA].",
  pk: ["Once daily with food [FDA]."],
  ind: { adult: ["HIV-1, with other antiretrovirals, in adults and children ≥ 35 kg [FDA]."], paed: ["≥ 35 kg [FDA]."] },
  adult: [["HIV-1", "1 tablet once daily with food, with other ARVs; separate acid reducers per label [FDA]."]],
  paed: { tiers: ["≥ 35 kg: adult dose [FDA]."], transition: "Same.", calcNote: "Fixed tablet; no calculator." },
  adj: { renal: "Not for treatment-experienced patients on haemodialysis [FDA].", hepatic: "Not recommended in any hepatic impairment [FDA]." },
  tox: { human: "Hyperbilirubinaemia, PR prolongation [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "Supportive; ECG [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Prior severe hypersensitivity (SJS, EM, toxic skin eruptions) [FDA].", "Many CYP3A substrates/inducers per label table (e.g. rifampicin, simvastatin, ergots, PPIs-high dose, St John's wort) [FDA]."],
  ae: { common: ["Jaundice/scleral icterus, rash, nausea [UNVERIFIED-KNOWLEDGE]."], serious: ["Indirect hyperbilirubinaemia; nephrolithiasis/cholelithiasis [FDA]", "PR prolongation; severe skin reactions; renal impairment (cobicistat raises creatinine) [FDA]"] },
  monitor: ["Bilirubin, creatinine, ECG in conduction disease [UNVERIFIED-KNOWLEDGE]."],
  local: notBT(),
  calc: [],
  sources: [FDA("EVOTAZ (atazanavir and cobicistat) tablets — Bristol-Myers Squibb", "83db29d7-5d85-49d6-8cb6-740473365cf8", "2026-11-19"), NEML_SRC],
  dose: { tagline: "Boosted atazanavir (ATV 300 + COBI 150) — 1 tablet daily with food, with other ARVs; ≥ 35 kg.",
    adult: [{ ind: "HIV-1 (with other ARVs)", text: "1 tablet daily with food." }],
    child: [{ ind: "≥ 35 kg", text: "As adults." }] }
});

FDB_M("miconazole-zinc-oxide", {
  inn: "Miconazole + zinc oxide + white petrolatum (ointment)", atc: "D01AC52", cls: "Topical azole antifungal in barrier ointment", risk: "Standard",
  linked: ["miconazole", "nystatin-triamcinolone"],
  forms: ["Ointment miconazole nitrate 0.25% / zinc oxide 15% / white petrolatum 81.35% [FDA]."],
  moa: "Antifungal plus protective barrier [UNVERIFIED-KNOWLEDGE].",
  pk: ["Each nappy change for 7 days [FDA]."],
  ind: { adult: ["Not applicable [NEP]."], paed: ["Adjunct for nappy dermatitis complicated by documented candidiasis, immunocompetent infants ≥ 4 weeks [FDA]."] },
  adult: [["—", "Paediatric label [FDA]."]],
  paed: { tiers: ["≥ 4 weeks: clean, pat dry, apply a thin layer at every nappy change for 7 days; do not rub in [FDA].", "Not a substitute for frequent nappy changes; not for prevention [FDA]."], transition: "—", calcNote: "Topical; no calculator." },
  adj: { other: "Avoid scented soaps; keep from eyes and mouth [FDA]." },
  tox: { human: "Not described [NEP].", animal: LD, manage: "Not applicable [NEP]." },
  contra: ["None [FDA]."],
  ae: { common: ["Application-site irritation (uncommon) [UNVERIFIED-KNOWLEDGE]."], serious: [] },
  monitor: ["Reassess if not improved after 7 days [UNVERIFIED-KNOWLEDGE]."],
  local: notBT(),
  calc: [],
  sources: [FDA("VUSION (miconazole nitrate, zinc oxide, white petrolatum) ointment — Mylan", "b44b452d-3630-4cb5-8ed1-1f8edac4690c", "2018-08-15"), NEML_SRC],
  dose: { tagline: "Miconazole barrier ointment for candidal nappy rash (≥ 4 weeks) — thin layer at each change for 7 days.",
    adult: [{ ind: "—", text: "Paediatric product." }],
    child: [{ ind: "Candidal nappy dermatitis ≥ 4 weeks", text: "Each nappy change × 7 days." }] }
});

FDB_M("ibuprofen-chlorphenamine-phenylephrine", {
  inn: "Ibuprofen + chlorphenamine + phenylephrine (OTC)", atc: "M01AE51", cls: "NSAID + sedating antihistamine + oral decongestant", risk: "Standard",
  linked: ["ibuprofen", "chlorphenamine", "phenylephrine", "ibuprofen-chlorphenamine-pseudoephedrine", "phenylephrine-ibuprofen"],
  forms: ["Tablets ibuprofen 200 mg / chlorphenamine 4 mg / phenylephrine 10 mg [FDA]."],
  moa: "Analgesia, H1 blockade and α1-agonist decongestion [UNVERIFIED-KNOWLEDGE].",
  pk: ["Every 4 h [FDA]."],
  ind: { adult: ["Hay fever, upper respiratory allergy and cold symptoms incl. congestion, sinus pressure, headache, aches, fever [FDA]."], paed: ["Not < 12 years [FDA]."] },
  adult: [["Allergy / cold", "1 tablet every 4 h; max 6 in 24 h [FDA]."]],
  paed: { tiers: ["< 12 years: do not use [FDA]."], transition: "Adults.", calcNote: "Fixed tablet; no calculator." },
  adj: { other: "Drowsiness — avoid driving and alcohol [UNVERIFIED-KNOWLEDGE]." },
  tox: { human: "Sedation or agitation; GI upset; hypertension [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "Supportive [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Children < 12 years [FDA].", "Allergy to any pain reliever/fever reducer; right before or after heart surgery [FDA].", "MAOI now or within 2 weeks [FDA]."],
  ae: { common: ["Drowsiness, dry mouth, dyspepsia [UNVERIFIED-KNOWLEDGE]."], serious: ["Stomach bleeding; heart attack/stroke risk (NSAID) [UNVERIFIED-KNOWLEDGE]"] },
  monitor: ["BP; sedation [UNVERIFIED-KNOWLEDGE]."],
  local: notBT(),
  calc: [],
  sources: [FDA("ADVIL ALLERGY AND CONGESTION RELIEF (ibuprofen, chlorpheniramine, phenylephrine) — Haleon (OTC)", "a6cc97d8-252a-4527-a470-6d9e356342fd", "2025-04-09"), NEML_SRC],
  dose: { tagline: "Ibuprofen + chlorphenamine + phenylephrine (OTC) — 1 tablet every 4 h, max 6/day; causes drowsiness.",
    adult: [{ ind: "Allergy / cold with congestion", text: "1 tablet every 4 h; max 6/day." }],
    child: [{ ind: "< 12 years", text: "Do not use." }] }
});

/*NEXT*/
})();
