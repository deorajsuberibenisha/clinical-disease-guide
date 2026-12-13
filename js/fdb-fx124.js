/* Clinical Disease Guide — Drug monograph database, batch FX-124 (13 Dec 2026): HIV fixed-dose combinations 2 —
   cabotegravir + rilpivirine long-acting injection (CABENUVA), dolutegravir/rilpivirine (JULUCA), darunavir/cobicistat/emtricitabine/TAF (SYMTUZA),
   elvitegravir/cobicistat/emtricitabine/TAF (GENVOYA), efavirenz/emtricitabine/tenofovir DF (generic of ATRIPLA).
   Sources: current FDA package inserts (DailyMed set IDs); research copies in _work/research/labels/; Bhutan NEML 2025. ATC groups via NLM RxClass.
   Uses FDB_M (load after js/fdb-a2.js). */
(function () { // FX-124 scope
const NEML_SRC = ["BT-NEML", "National Essential Medicines List 2025 — Ministry of Health, Bhutan", ""];
const notBT = (alt) => ({ neml: "Not on the Bhutan NEML 2025 [BT-NEML]." + (alt ? " " + alt : ""), strengths: "Not available through the Bhutan formulary.", stg: "Not in Bhutan STG 2024 [BT-STG]." });
const DM = id => "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=" + id;
const FDA = (t, setid, eff) => ["FDA", t + " — label effective " + eff + " (DailyMed)", DM(setid)];
const NOLD = "Animal LD50: Not established in primary source. [NEP]";
const LACTIC = "Lactic acidosis and severe hepatomegaly with steatosis (nucleoside analogues) [FDA]";
const IRIS = "Immune reconstitution syndrome [FDA]";
const HBVTEST = "Test for hepatitis B before starting [FDA].";
const RENALMON = "Serum creatinine, creatinine clearance, urine glucose and urine protein at start and during treatment; phosphate if chronic kidney disease [FDA].";
const RPVINDUCERS = "carbamazepine, oxcarbazepine, phenobarbital, phenytoin, rifampicin, rifapentine, systemic dexamethasone (more than a single dose), St John's wort";
const BOOSTCI = "Contraindicated with CYP3A-dependent drugs with serious toxicity and with strong inducers, e.g. alfuzosin, lurasidone, pimozide, ergot derivatives, lovastatin, simvastatin, lomitapide, sildenafil for pulmonary hypertension, oral midazolam, triazolam, rifampicin, carbamazepine, phenobarbital, phenytoin, St John's wort [FDA].";
const HBVBOX = "Severe acute hepatitis B flares can follow stopping emtricitabine/tenofovir-containing products in patients with HIV and HBV — monitor liver function clinically and with tests for at least several months; anti-HBV treatment may be needed (translated from label).";

FDB_M("cabotegravir-rilpivirine", {
  inn: "Cabotegravir + rilpivirine long-acting injection (CABENUVA)", atc: "J05AJ + J05AG (co-pack)", cls: "Long-acting injectable antiretroviral co-pack — INSTI + NNRTI", risk: "High",
  linked: ["cabotegravir", "rilpivirine", "dolutegravir-rilpivirine", "rifampicin", "carbamazepine", "dexamethasone"],
  forms: ["Co-pack of extended-release injectable suspensions: cabotegravir 400 mg/2 mL + rilpivirine 600 mg/2 mL, or cabotegravir 600 mg/3 mL + rilpivirine 900 mg/3 mL [FDA]."],
  moa: "Cabotegravir inhibits HIV integrase strand transfer; rilpivirine is a non-nucleoside reverse-transcriptase inhibitor; both are slowly released from gluteal muscle depots [FDA].",
  pk: ["Gluteal intramuscular only, two separate injections at the same visit [FDA].", "Residual cabotegravir and rilpivirine may remain in the circulation for 12 months or longer after the last injection [FDA]."],
  ind: { adult: ["Complete regimen to replace current therapy in virologically suppressed patients (RNA < 50 copies/mL) on a stable regimen, with no treatment failure and no known or suspected resistance to cabotegravir or rilpivirine [FDA]."], paed: ["Adolescents 12 years and over weighing at least 35 kg [FDA]."] },
  adult: [["Optional oral lead-in", "Oral cabotegravir + rilpivirine for about 1 month to check tolerability [FDA]."], ["Monthly schedule", "Start 600 mg cabotegravir + 900 mg rilpivirine IM on the last day of current therapy (or lead-in), then 400 mg + 600 mg every month [FDA]."], ["Every-2-month schedule", "600 mg + 900 mg IM monthly for 2 consecutive months, then 600 mg + 900 mg every 2 months [FDA]."], ["Missed injections", "Reassess the patient and follow the label table for re-initiation [FDA]."]],
  paed: { tiers: ["12 years and over, ≥ 35 kg: adult schedules [FDA].", "Younger or lighter: not established [FDA]."], transition: "Adult regimen from 12 years and 35 kg.", calcNote: "Fixed injection doses — no calculator." },
  adj: { preg: "Rilpivirine exposures lower in pregnancy; Antiretroviral Pregnancy Registry; long persistence after stopping [FDA].", other: "Contraindicated with UGT1A1/CYP3A inducers: " + RPVINDUCERS + " [FDA]. Not with other antiretrovirals." },
  tox: { human: "No specific antidote [FDA].", animal: NOLD, manage: "Supportive care with vital signs and ECG (QT) monitoring; long half-lives — prolonged observation may be needed [FDA]." },
  contra: ["Previous hypersensitivity to cabotegravir or rilpivirine [FDA].", "Co-administration with " + RPVINDUCERS + " [FDA]."],
  ae: { common: ["Injection-site reactions, fever, fatigue, headache, musculoskeletal pain, nausea, sleep disorders, dizziness, rash (≥ 2%) [FDA]."], serious: ["Hypersensitivity including SJS/TEN (cabotegravir) and DRESS (rilpivirine) [FDA]", "Post-injection reactions with rilpivirine (minutes after injection) [FDA]", "Hepatotoxicity [FDA]", "Depressive disorders [FDA]", "Resistance risk from long low-level tail after stopping — start a fully suppressive regimen within 1 month of the final injections [FDA]"] },
  monitor: ["Observe briefly (about 10 minutes) after injection for post-injection reaction [FDA].", "Liver chemistries [FDA].", "Mood [FDA].", "If injections stop, start a fully suppressive regimen no later than 1 month after the final injections; for planned missed visits oral cabotegravir 30 mg + rilpivirine 25 mg daily can bridge [FDA]."],
  local: notBT(),
  calc: [],
  sources: [FDA("CABENUVA (cabotegravir; rilpivirine) extended-release injectable suspensions — ViiV Healthcare", "1698baf3-f895-4c42-a1b1-e9ee3f20da36", "2026-11-16"), NEML_SRC],
  dose: { tagline: "Long-acting injectable HIV maintenance for suppressed patients — gluteal IM monthly or every 2 months after two starting doses.",
    adult: [{ ind: "Monthly", text: "600 mg + 900 mg IM to start, then 400 mg + 600 mg every month." }, { ind: "Every 2 months", text: "600 mg + 900 mg IM monthly × 2, then every 2 months." }],
    child: [{ ind: "12 years and over, ≥ 35 kg", text: "As adults." }] }
});

FDB_M("dolutegravir-rilpivirine", {
  inn: "Dolutegravir + rilpivirine (JULUCA)", atc: "J05AR", cls: "Antiretroviral two-drug fixed-dose combination — INSTI + NNRTI", risk: "Moderate",
  linked: ["dolutegravir", "rilpivirine", "cabotegravir-rilpivirine", "dolutegravir-lamivudine", "omeprazole", "rifabutin", "dofetilide"],
  forms: ["Tablet 50 mg dolutegravir / 25 mg rilpivirine [FDA]."],
  moa: "Dolutegravir inhibits HIV integrase strand transfer; rilpivirine is a non-nucleoside reverse-transcriptase inhibitor [FDA].",
  pk: ["Take with a meal — rilpivirine absorption needs food and gastric acid [FDA]."],
  ind: { adult: ["Complete regimen to replace current therapy in adults virologically suppressed (< 50 copies/mL) for at least 6 months, with no treatment failure and no resistance to either component [FDA]."], paed: ["Not established [FDA]."] },
  adult: [["HIV-1 maintenance", "One tablet once daily with a meal [FDA]."], ["With rifabutin", "Add one rilpivirine 25 mg tablet daily with a meal for the duration of rifabutin [FDA]."]],
  paed: { tiers: ["Not established [FDA]."], transition: "Adults only.", calcNote: "Fixed-dose tablet — no calculator." },
  adj: { preg: "Rilpivirine exposures lower in pregnancy; Antiretroviral Pregnancy Registry [FDA].", other: "Take 4 h before or 6 h after antacids; proton pump inhibitors contraindicated [FDA]." },
  tox: { human: "No specific treatment [FDA].", animal: NOLD, manage: "Supportive care with vital signs and ECG (QT) monitoring; dialysis unlikely to help (protein bound) [FDA]." },
  contra: ["Previous hypersensitivity to dolutegravir or rilpivirine [FDA].", "Dofetilide [FDA].", "Carbamazepine, oxcarbazepine, phenobarbital, phenytoin, rifampicin, rifapentine, systemic dexamethasone (more than a single dose), St John's wort, proton pump inhibitors [FDA]."],
  ae: { common: ["Diarrhoea, headache, nausea (≥ 2%) [FDA]."], serious: ["Severe skin and hypersensitivity reactions with organ (including liver) involvement [FDA]", "Hepatotoxicity [FDA]", "Depressive disorders [FDA]", IRIS] },
  monitor: ["Liver tests [FDA].", "Mood [FDA].", "ECG if overdose (QT) [FDA]."],
  local: notBT(),
  calc: [],
  sources: [FDA("JULUCA (dolutegravir, rilpivirine) tablets — ViiV Healthcare", "806653d1-bf35-4924-b999-ad5d21821cc1", "2025-10-29"), NEML_SRC],
  dose: { tagline: "Two-drug oral HIV maintenance for suppressed adults — one tablet daily with a meal; no proton pump inhibitors.",
    adult: [{ ind: "HIV-1 maintenance", text: "One tablet once daily with a meal." }],
    child: [{ ind: "Children", text: "Not established." }] }
});

FDB_M("darunavir-cobicistat-emtricitabine-tenofovir-alafenamide", {
  inn: "Darunavir + cobicistat + emtricitabine + tenofovir alafenamide (SYMTUZA)", atc: "J05AR", cls: "Antiretroviral fixed-dose combination — boosted protease inhibitor + two NRTIs", risk: "High",
  linked: ["darunavir", "cobicistat", "emtricitabine", "tenofovir-alafenamide", "emtricitabine-tenofovir-alafenamide", "rifampicin", "simvastatin", "colchicine"],
  forms: ["Tablet darunavir 800 mg / cobicistat 150 mg / emtricitabine 200 mg / tenofovir alafenamide 10 mg [FDA]."],
  moa: "Darunavir inhibits HIV protease; cobicistat is a CYP3A inhibitor that boosts darunavir; emtricitabine and tenofovir inhibit reverse transcriptase [FDA].",
  pk: ["Take with food [FDA]."],
  ind: { adult: ["Complete regimen for HIV-1 in treatment-naive patients, or in those suppressed (< 50 copies/mL) for at least 6 months with no resistance to darunavir or tenofovir [FDA]."], paed: ["Children weighing at least 40 kg [FDA]."] },
  adult: [["HIV-1", "One tablet once daily with food [FDA]."]],
  paed: { tiers: ["40 kg and over: one tablet daily with food [FDA].", "Under 40 kg: not recommended [FDA]."], transition: "Adult dose from 40 kg.", calcNote: "Fixed-dose tablet — no calculator." },
  adj: { renal: "Not recommended with CrCl < 30 mL/min [FDA].", hepatic: "Not recommended in severe hepatic impairment [FDA].", preg: "Not recommended in pregnancy — darunavir and cobicistat exposures much lower; breastfeeding not recommended [FDA].", other: "Monitor in sulfonamide allergy [FDA]." },
  tox: { human: "No specific data in primary source [NEP].", animal: NOLD, manage: "Supportive care [UNVERIFIED-KNOWLEDGE]." },
  contra: [BOOSTCI, "Also contraindicated: ranolazine, dronedarone, ivabradine, naloxegol, elbasvir/grazoprevir, and colchicine in renal or hepatic impairment [FDA]."],
  ae: { common: ["Diarrhoea, rash, nausea, fatigue, headache, abdominal discomfort, flatulence (≥ 2%) [FDA]."], serious: ["HBV flare after stopping [FDA]", "Drug-induced hepatitis, some fatal [FDA]", "Severe skin reactions — SJS/TEN, DRESS, AGEP [FDA]", "Kidney injury [FDA]", LACTIC, IRIS] },
  monitor: [HBVTEST, RENALMON, "Liver tests before and during, especially with chronic hepatitis or cirrhosis [FDA]."],
  local: notBT(),
  calc: [],
  sources: [FDA("SYMTUZA (darunavir, cobicistat, emtricitabine, tenofovir alafenamide) tablets — Janssen", "85a17d00-6b7c-41ea-a6b3-5ad924820dab", "2026-12-03"), NEML_SRC],
  dose: { tagline: "Single-tablet boosted darunavir regimen — one tablet daily with food from 40 kg; many CYP3A interactions; avoid in pregnancy.",
    boxedTitle: "Hepatitis B flare after stopping", boxed: HBVBOX,
    adult: [{ ind: "HIV-1", text: "One tablet once daily with food." }],
    child: [{ ind: "40 kg and over", text: "One tablet once daily with food." }] }
});

FDB_M("elvitegravir-cobicistat-emtricitabine-tenofovir-alafenamide", {
  inn: "Elvitegravir + cobicistat + emtricitabine + tenofovir alafenamide (GENVOYA)", atc: "J05AR", cls: "Antiretroviral fixed-dose combination — boosted INSTI + two NRTIs", risk: "High",
  linked: ["elvitegravir", "cobicistat", "emtricitabine", "tenofovir-alafenamide", "bictegravir-emtricitabine-tenofovir-alafenamide", "rifampicin"],
  forms: ["Tablet elvitegravir 150 mg / cobicistat 150 mg / emtricitabine 200 mg / tenofovir alafenamide 10 mg [FDA]."],
  moa: "Elvitegravir inhibits HIV integrase; cobicistat boosts it by inhibiting CYP3A; emtricitabine and tenofovir inhibit reverse transcriptase [FDA].",
  pk: ["Take with food [FDA]."],
  ind: { adult: ["Complete regimen for HIV-1 in treatment-naive patients or those suppressed for at least 6 months with no resistance to its components [FDA]."], paed: ["Children weighing at least 25 kg [FDA]."] },
  adult: [["HIV-1", "One tablet once daily with food (≥ 25 kg and CrCl ≥ 30 mL/min) [FDA]."], ["Haemodialysis", "Adults with CrCl < 15 mL/min on chronic haemodialysis: one tablet daily, after dialysis on dialysis days [FDA]."]],
  paed: { tiers: ["25 kg and over: one tablet daily with food [FDA].", "Under 25 kg: not recommended [FDA]."], transition: "Adult dose from 25 kg.", calcNote: "Fixed-dose tablet — no calculator." },
  adj: { renal: "Not recommended with CrCl 15 to < 30 mL/min, or < 15 mL/min unless on chronic haemodialysis [FDA].", hepatic: "Not recommended in severe hepatic impairment [FDA].", preg: "Not recommended and should not be started in pregnancy — much lower elvitegravir and cobicistat levels; breastfeeding not recommended [FDA].", other: "Changes levels of CYP3A and CYP2D6 substrates; CYP3A inducers lower its levels [FDA]." },
  tox: { human: "No overdose data [FDA].", animal: NOLD, manage: "Supportive care; haemodialysis removes about 30% of emtricitabine [FDA]." },
  contra: [BOOSTCI],
  ae: { common: ["Nausea (≥ 10%) [FDA]."], serious: ["HBV flare after stopping [FDA]", "Serious interactions or loss of effect from co-medicines [FDA]", "Kidney injury [FDA]", LACTIC, IRIS] },
  monitor: [HBVTEST, RENALMON, "Review every new medicine for interactions [FDA]."],
  local: notBT(),
  calc: [],
  sources: [FDA("GENVOYA (elvitegravir, cobicistat, emtricitabine, tenofovir alafenamide) tablets — Gilead Sciences", "34784acf-15ed-4715-b504-eb30430518e9", "2026-12-04"), NEML_SRC],
  dose: { tagline: "Single-tablet boosted elvitegravir regimen — one tablet daily with food from 25 kg; not for pregnancy.",
    boxedTitle: "Hepatitis B flare after stopping", boxed: HBVBOX,
    adult: [{ ind: "HIV-1", text: "One tablet once daily with food." }],
    child: [{ ind: "25 kg and over", text: "One tablet once daily with food." }] }
});

FDB_M("efavirenz-emtricitabine-tenofovir-disoproxil", {
  inn: "Efavirenz + emtricitabine + tenofovir disoproxil fumarate", atc: "J05AR", cls: "Antiretroviral fixed-dose combination — NNRTI + two NRTIs", risk: "High",
  linked: ["efavirenz", "emtricitabine", "tenofovir-disoproxil", "emtricitabine-tenofovir-disoproxil", "rifampicin", "voriconazole"],
  forms: ["Tablet efavirenz 600 mg / emtricitabine 200 mg / tenofovir disoproxil fumarate 300 mg [FDA]."],
  moa: "Efavirenz is a non-nucleoside reverse-transcriptase inhibitor; emtricitabine and tenofovir are nucleoside/nucleotide analogues [FDA].",
  pk: ["Empty stomach, preferably at bedtime, to reduce nervous-system effects [FDA]."],
  ind: { adult: ["HIV-1 infection, as a complete regimen or with other antiretrovirals [FDA]."], paed: ["Children weighing at least 40 kg [FDA]."] },
  adult: [["HIV-1", "One tablet once daily on an empty stomach, preferably at bedtime [FDA]."], ["With rifampicin (≥ 50 kg)", "Add efavirenz 200 mg/day [FDA]."]],
  paed: { tiers: ["40 kg and over: one tablet daily [FDA].", "Under 40 kg: not for this fixed combination [FDA]."], transition: "Adult dose from 40 kg.", calcNote: "Fixed-dose tablet — no calculator." },
  adj: { renal: "Not recommended with CrCl < 50 mL/min [FDA].", hepatic: "Not recommended in moderate or severe hepatic impairment [FDA].", preg: "Avoid pregnancy during and for 12 weeks after; neural tube defects reported after first-trimester efavirenz exposure; pregnancy test and contraception advised [FDA].", other: "Contraindicated with voriconazole and elbasvir/grazoprevir; consider alternatives with QT-prolonging drugs [FDA]." },
  tox: { human: "Monitor for toxicity [FDA].", animal: NOLD, manage: "Supportive care; activated charcoal for unabsorbed efavirenz; haemodialysis removes emtricitabine and tenofovir but unlikely efavirenz [FDA]." },
  contra: ["Previous severe skin reaction to efavirenz (SJS, erythema multiforme, toxic skin eruption) [FDA].", "Voriconazole [FDA].", "Elbasvir/grazoprevir [FDA]."],
  ae: { common: ["Diarrhoea, nausea, fatigue, headache, dizziness, depression, insomnia, abnormal dreams, rash (≥ 10%) [FDA]."], serious: ["HBV flare after stopping [FDA]", "Serious psychiatric symptoms [FDA]", "Nervous-system symptoms (frequent, usually early) [FDA]", "Severe rash — more common in children [FDA]", "Hepatotoxicity, including liver failure [FDA]", "QTc prolongation (CYP2B6 slow metabolisers) [FDA]", "Kidney injury, bone loss [FDA]"] },
  monitor: [HBVTEST, RENALMON, "Liver tests in hepatitis B/C or other liver risk [FDA].", "Pregnancy test before starting [FDA]."],
  local: notBT("Bhutan has moved away from efavirenz-based regimens to TLD [BT-NEML]."),
  calc: [],
  sources: [FDA("Efavirenz, emtricitabine and tenofovir disoproxil fumarate tablets — Aurobindo Pharma", "1b71df95-b1ce-4e40-908a-67fb336457f4", "2026-10-07"), NEML_SRC],
  dose: { tagline: "Older single-tablet NNRTI regimen — one tablet at bedtime on an empty stomach from 40 kg; psychiatric and rash risks.",
    boxedTitle: "Hepatitis B flare after stopping", boxed: HBVBOX,
    adult: [{ ind: "HIV-1", text: "One tablet once daily at bedtime, empty stomach." }],
    child: [{ ind: "40 kg and over", text: "One tablet once daily." }] }
});
})();
