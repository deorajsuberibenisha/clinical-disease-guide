/* Clinical Disease Guide — Drug monograph database, batch FX-125 (13 Dec 2026): HIV fixed-dose combinations 3 —
   doravirine/lamivudine/tenofovir DF (DELSTRIGO), abacavir/lamivudine, lamivudine/zidovudine, darunavir/cobicistat (PREZCOBIX, PREZCOBIX PED),
   emtricitabine/rilpivirine/tenofovir alafenamide (ODEFSEY).
   Sources: current FDA package inserts (DailyMed set IDs); research copies in _work/research/labels/; Bhutan NEML 2025. ATC groups via NLM RxClass.
   Uses FDB_M (load after js/fdb-a2.js). */
(function () { // FX-125 scope
const NEML_SRC = ["BT-NEML", "National Essential Medicines List 2025 — Ministry of Health, Bhutan", ""];
const notBT = (alt) => ({ neml: "Not on the Bhutan NEML 2025 [BT-NEML]." + (alt ? " " + alt : ""), strengths: "Not available through the Bhutan formulary.", stg: "Not in Bhutan STG 2024 [BT-STG]." });
const DM = id => "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=" + id;
const FDA = (t, setid, eff) => ["FDA", t + " — label effective " + eff + " (DailyMed)", DM(setid)];
const NOLD = "Animal LD50: Not established in primary source. [NEP]";
const LACTIC = "Lactic acidosis and severe hepatomegaly with steatosis (nucleoside analogues), including fatal cases [FDA]";
const IRIS = "Immune reconstitution syndrome [FDA]";
const HBVTEST = "Test for hepatitis B before starting [FDA].";
const RENALMON = "Serum creatinine, creatinine clearance, urine glucose and urine protein at start and during treatment; phosphate if chronic kidney disease [FDA].";
const HBVBOX = "Severe acute hepatitis B flares can follow stopping lamivudine, emtricitabine or tenofovir in patients with HIV and HBV — monitor liver function clinically and with tests for at least several months; anti-HBV treatment may be needed (translated from label).";
const ABCBOX = "Serious, sometimes fatal multi-organ hypersensitivity can occur with abacavir (usually in the first 6 weeks) — screen for HLA-B*5701 and do not use if positive; stop at once if a reaction is suspected and never restart any abacavir product. Severe HBV flares can follow stopping lamivudine (translated from label).";
const NOBF = "People with HIV should not breastfeed (transmission risk) [FDA].";

FDB_M("doravirine-lamivudine-tenofovir-disoproxil", {
  inn: "Doravirine + lamivudine + tenofovir disoproxil fumarate (DELSTRIGO)", atc: "J05AR", cls: "Antiretroviral fixed-dose combination — NNRTI + two NRTIs", risk: "Moderate",
  linked: ["doravirine", "lamivudine", "tenofovir-disoproxil", "rifabutin", "rifampicin", "carbamazepine"],
  forms: ["Tablet doravirine 100 mg / lamivudine 300 mg / tenofovir disoproxil fumarate 300 mg [FDA]."],
  moa: "Doravirine is a non-nucleoside reverse-transcriptase inhibitor; lamivudine and tenofovir are nucleoside/nucleotide analogues [FDA].",
  pk: ["Once daily, with or without food [FDA]."],
  ind: { adult: ["Complete regimen for HIV-1 in treatment-naive patients, or to replace a regimen in suppressed patients with no treatment failure or known resistance [FDA]."], paed: ["Children weighing at least 35 kg [FDA]."] },
  adult: [["HIV-1", "One tablet once daily [FDA]."], ["With rifabutin", "One DELSTRIGO tablet daily plus doravirine 100 mg about 12 hours later [FDA]."]],
  paed: { tiers: ["35 kg and over: one tablet daily [FDA].", "Under 35 kg: not recommended [FDA]."], transition: "Adult dose from 35 kg.", calcNote: "Fixed-dose tablet — no calculator." },
  adj: { renal: "Not recommended with CrCl < 50 mL/min [FDA].", preg: "Antiretroviral Pregnancy Registry [FDA].", other: "Avoid with current or recent nephrotoxic drugs [FDA]." },
  tox: { human: "No overdose data [FDA].", animal: NOLD, manage: "Monitor and give standard supportive care [FDA]." },
  contra: ["Strong CYP3A inducers: carbamazepine, oxcarbazepine, phenobarbital, phenytoin, enzalutamide, rifampicin, rifapentine, mitotane, St John's wort [FDA].", "Previous hypersensitivity to lamivudine [FDA]."],
  ae: { common: ["Dizziness, nausea, abnormal dreams (≥ 5%) [FDA]."], serious: ["HBV flare after stopping [FDA]", "Severe skin reactions — SJS/TEN, DRESS [FDA]", "New or worse kidney injury [FDA]", "Bone loss and mineralisation defects [FDA]", IRIS] },
  monitor: [HBVTEST, RENALMON, "Bone density if fracture history or osteoporosis risk [FDA]."],
  local: notBT(),
  calc: [],
  sources: [FDA("DELSTRIGO (doravirine, lamivudine, tenofovir disoproxil fumarate) tablets — Merck Sharp & Dohme", "cd1e9f84-607a-46d3-b01e-2736018d67b6", "2026-07-08"), NEML_SRC],
  dose: { tagline: "Single-tablet doravirine regimen — one tablet daily from 35 kg; extra doravirine 100 mg with rifabutin; not below CrCl 50.",
    boxedTitle: "Hepatitis B flare after stopping", boxed: HBVBOX,
    adult: [{ ind: "HIV-1", text: "One tablet once daily." }],
    child: [{ ind: "35 kg and over", text: "One tablet once daily." }] }
});

FDB_M("abacavir-lamivudine", {
  inn: "Abacavir + lamivudine", atc: "J05AR", cls: "Two-NRTI fixed-dose combination", risk: "High",
  linked: ["abacavir", "lamivudine", "abacavir-dolutegravir-lamivudine", "dolutegravir", "methadone"],
  forms: ["Tablet abacavir 600 mg / lamivudine 300 mg [FDA]."],
  moa: "Both are nucleoside analogue reverse-transcriptase inhibitors [FDA].",
  pk: ["Negligible lamivudine removal by haemodialysis; abacavir removal unknown [FDA]."],
  ind: { adult: ["HIV-1, with other antiretrovirals [FDA]."], paed: ["Children weighing at least 25 kg [FDA]."] },
  adult: [["HIV-1", "One tablet once daily with or without food, with other antiretrovirals [FDA]."]],
  paed: { tiers: ["25 kg and over: one tablet once daily [FDA].", "Under 25 kg: use the separate components [UNVERIFIED-KNOWLEDGE]."], transition: "Adult tablet from 25 kg.", calcNote: "Fixed-dose tablet — no calculator." },
  adj: { renal: "Not recommended with CrCl < 30 mL/min (fixed dose) [FDA].", hepatic: "Contraindicated in moderate or severe hepatic impairment; not recommended in any hepatic impairment [FDA].", preg: "Antiretroviral Pregnancy Registry: no increase in overall birth defects vs background [FDA]. " + NOBF, other: "Methadone dose may need increase; avoid chronic sorbitol; riociguat may need lower dose [FDA]." },
  tox: { human: "No specific treatment [FDA].", animal: NOLD, manage: "Monitor and give standard supportive care [FDA]." },
  contra: ["HLA-B*5701 positive [FDA].", "Previous hypersensitivity to abacavir or lamivudine [FDA].", "Moderate or severe hepatic impairment [FDA]."],
  ae: { common: ["Moderate or worse (> 5%): drug hypersensitivity, insomnia, depression, headache, fatigue, dizziness, nausea, diarrhoea [FDA]."], serious: ["Abacavir hypersensitivity, multi-organ, sometimes fatal (median onset 9 days) [FDA]", "HBV flare after stopping [FDA]", LACTIC, IRIS] },
  monitor: ["HLA-B*5701 before starting [FDA].", HBVTEST, "Watch for fever, rash, GI or respiratory symptoms in the first 6 weeks [FDA]."],
  local: notBT("Abacavir 300 mg and lamivudine are listed separately, and pALD for children [BT-NEML]."),
  calc: [],
  sources: [FDA("Abacavir and lamivudine tablets USP — Aurobindo Pharma", "deda1a24-2f51-4601-9881-347f47270940", "2026-09-21"), NEML_SRC],
  dose: { tagline: "NRTI backbone tablet — one 600/300 mg tablet daily from 25 kg with a third agent; HLA-B*5701 screen first.",
    boxedTitle: "Abacavir hypersensitivity; hepatitis B flares", boxed: ABCBOX,
    adult: [{ ind: "HIV-1", text: "One tablet once daily with other antiretrovirals." }],
    child: [{ ind: "25 kg and over", text: "One tablet once daily." }] }
});

FDB_M("lamivudine-zidovudine", {
  inn: "Lamivudine + zidovudine", atc: "J05AR", cls: "Two-NRTI fixed-dose combination", risk: "High",
  linked: ["lamivudine", "zidovudine", "abacavir-lamivudine", "nevirapine", "ribavirin"],
  forms: ["Scored tablet lamivudine 150 mg / zidovudine 300 mg [FDA]."],
  moa: "Both are nucleoside analogue reverse-transcriptase inhibitors [FDA].",
  pk: ["Twice daily [FDA]."],
  ind: { adult: ["HIV-1, with other antiretrovirals [FDA]."], paed: ["Children weighing at least 30 kg who can take a tablet [FDA]."] },
  adult: [["HIV-1 (≥ 30 kg)", "One tablet twice daily [FDA]."]],
  paed: { tiers: ["30 kg and over: one tablet twice daily [FDA].", "Under 30 kg: use the separate components [UNVERIFIED-KNOWLEDGE]."], transition: "Adult tablet from 30 kg.", calcNote: "Fixed-dose tablet — no calculator." },
  adj: { renal: "Not recommended when dose adjustment is needed (fixed dose) [FDA].", hepatic: "Not recommended in hepatic impairment [FDA].", preg: "Antiretroviral Pregnancy Registry: no increase in overall birth defects vs background [FDA]. " + NOBF, other: "Avoid ribavirin (anaemia) and agents antagonistic with zidovudine; marrow-suppressive drugs add haematological toxicity [FDA]." },
  tox: { human: "No specific treatment [FDA].", animal: NOLD, manage: "Monitor and give standard supportive care; negligible lamivudine removal by dialysis [FDA]." },
  contra: ["Previous hypersensitivity to lamivudine or zidovudine [FDA]."],
  ae: { common: ["≥ 15%: headache, nausea, malaise and fatigue, nasal symptoms, diarrhoea, cough [FDA]."], serious: ["Neutropenia and severe anaemia [FDA]", "Symptomatic myopathy with prolonged use [FDA]", LACTIC, "HBV flare after stopping [FDA]", "Hepatic decompensation with interferon ± ribavirin in HCV co-infection [FDA]", "Pancreatitis [FDA]", "Lipoatrophy [FDA]", IRIS] },
  monitor: ["Full blood count regularly, especially with advanced HIV [FDA].", HBVTEST],
  local: notBT("Zidovudine and lamivudine are listed separately [BT-NEML]."),
  calc: [],
  sources: [FDA("Lamivudine and zidovudine tablets USP — Aurobindo Pharma", "d40292ff-046c-4a04-b801-10768667951a", "2026-11-27"), NEML_SRC],
  dose: { tagline: "Older NRTI backbone — one 150/300 mg tablet twice daily from 30 kg; watch blood count (zidovudine).",
    boxedTitle: "Blood toxicity, myopathy, lactic acidosis, HBV flare", boxed: "Zidovudine causes neutropenia and severe anaemia, especially in advanced HIV, and symptomatic myopathy with prolonged use. Lactic acidosis with severe hepatomegaly and steatosis, including fatal cases, occurs with nucleoside analogues. Severe HBV flares can follow stopping lamivudine (translated from label).",
    adult: [{ ind: "HIV-1", text: "One tablet twice daily." }],
    child: [{ ind: "30 kg and over", text: "One tablet twice daily." }] }
});

FDB_M("darunavir-cobicistat", {
  inn: "Darunavir + cobicistat (PREZCOBIX, PREZCOBIX PED)", atc: "J05AR", cls: "Boosted protease inhibitor fixed-dose combination", risk: "High",
  linked: ["darunavir", "cobicistat", "ritonavir", "darunavir-cobicistat-emtricitabine-tenofovir-alafenamide", "emtricitabine-tenofovir-alafenamide", "rifampicin"],
  forms: ["Tablet darunavir 800 mg / cobicistat 150 mg [FDA].", "Tablet 675 mg / 150 mg [FDA].", "Tablet for oral suspension 600 mg / 90 mg (PREZCOBIX PED) [FDA]."],
  moa: "Darunavir inhibits HIV protease; cobicistat inhibits CYP3A to raise darunavir levels [FDA].",
  pk: ["Take with food [FDA]."],
  ind: { adult: ["HIV-1 with other antiretrovirals, in treatment-naive and experienced patients without darunavir resistance mutations [FDA]."], paed: ["Children 3 years and over weighing at least 15 kg [FDA]."] },
  adult: [["HIV-1 (≥ 40 kg)", "One 800/150 mg tablet once daily with food [FDA]."]],
  paed: { tiers: ["15 to < 25 kg (3 years and over): one PED 600/90 mg tablet dispersed in water, once daily with food [FDA].", "25 to < 40 kg: one 675/150 mg tablet once daily with food [FDA].", "40 kg and over: one 800/150 mg tablet [FDA].", "Under 3 years or < 15 kg: not recommended [FDA]."], transition: "Adult tablet from 40 kg.", calcNote: "Fixed tablets by weight band — no calculator." },
  adj: { renal: "Check CrCl before starting; with tenofovir DF monitor creatinine clearance, urine glucose and protein [FDA].", preg: "Not recommended in pregnancy — much lower darunavir and cobicistat exposure; breastfeeding not recommended [FDA].", other: "Genotype testing advised in treatment-experienced patients [FDA]." },
  tox: { human: "Limited human overdose experience [FDA].", animal: NOLD, manage: "No antidote; supportive care with vital signs [FDA]." },
  contra: ["CYP3A-dependent drugs with serious toxicity and strong CYP3A inducers (see full list in label) [FDA]."],
  ae: { common: ["Moderate or worse (≥ 5%): diarrhoea, nausea, rash, headache, abdominal pain, vomiting [FDA]."], serious: ["Drug-induced hepatitis, some fatal [FDA]", "Severe skin reactions — SJS/TEN, DRESS, AGEP [FDA]", "Acute renal failure and Fanconi syndrome with tenofovir DF regimens [FDA]"] },
  monitor: ["Liver tests before and during, especially chronic hepatitis or cirrhosis [FDA].", "Creatinine clearance; urine glucose/protein and phosphate with tenofovir DF [FDA]."],
  local: notBT("The only protease inhibitor on the Bhutan list is lopinavir/ritonavir [BT-NEML]."),
  calc: [],
  sources: [FDA("PREZCOBIX / PREZCOBIX PED (darunavir, cobicistat) — Janssen", "9c38fdb6-d0ba-4f16-a0e3-85d9ec334d9f", "2026-02-01"), NEML_SRC],
  dose: { tagline: "Cobicistat-boosted darunavir — one tablet daily with food (800/150 adults; 675/150 25–40 kg; PED 600/90 15–25 kg).",
    adult: [{ ind: "HIV-1", text: "800/150 mg once daily with food." }],
    child: [{ ind: "15 to < 25 kg", text: "PED 600/90 mg once daily, dispersed." }, { ind: "25 to < 40 kg", text: "675/150 mg once daily." }, { ind: "40 kg and over", text: "800/150 mg once daily." }] }
});

FDB_M("emtricitabine-rilpivirine-tenofovir-alafenamide", {
  inn: "Emtricitabine + rilpivirine + tenofovir alafenamide (ODEFSEY)", atc: "J05AR", cls: "Antiretroviral fixed-dose combination — NNRTI + two NRTIs", risk: "Moderate",
  linked: ["emtricitabine", "rilpivirine", "tenofovir-alafenamide", "dolutegravir-rilpivirine", "omeprazole", "rifampicin"],
  forms: ["Tablet emtricitabine 200 mg / rilpivirine 25 mg / tenofovir alafenamide 25 mg [FDA]."],
  moa: "Rilpivirine is a non-nucleoside reverse-transcriptase inhibitor; emtricitabine and tenofovir are nucleoside/nucleotide analogues [FDA].",
  pk: ["Take with a meal [FDA]."],
  ind: { adult: ["Initial therapy if HIV-1 RNA ≤ 100,000 copies/mL, or to replace a regimen in patients suppressed for at least 6 months with no failure or resistance [FDA]."], paed: ["Children weighing at least 25 kg [FDA]."] },
  adult: [["HIV-1", "One tablet once daily with a meal [FDA]."], ["Pregnancy", "May continue if already suppressed on it; rilpivirine levels fall — monitor viral load closely [FDA]."]],
  paed: { tiers: ["25 kg and over: one tablet daily with a meal [FDA].", "Under 25 kg: not recommended [FDA]."], transition: "Adult dose from 25 kg.", calcNote: "Fixed-dose tablet — no calculator." },
  adj: { renal: "Not recommended with CrCl 15 to < 30 mL/min, or < 15 mL/min unless on chronic haemodialysis [FDA].", preg: "Lower rilpivirine exposure in pregnancy [FDA].", other: "Proton pump inhibitors contraindicated (rilpivirine needs gastric acid) [FDA]." },
  tox: { human: "Limited data [FDA].", animal: NOLD, manage: "Supportive care with vital signs and ECG (QT) monitoring [FDA]." },
  contra: ["Carbamazepine, oxcarbazepine, phenobarbital, phenytoin, rifampicin, rifapentine, systemic dexamethasone (more than one dose), St John's wort, proton pump inhibitors [FDA]."],
  ae: { common: ["Headache, sleep disturbances (≥ 2%) [FDA]."], serious: ["HBV flare after stopping [FDA]", "Severe skin and hypersensitivity reactions including DRESS [FDA]", "Hepatotoxicity [FDA]", "Severe depressive disorders [FDA]", "Kidney injury [FDA]", LACTIC, IRIS] },
  monitor: [HBVTEST, RENALMON, "Liver tests with liver disease, and consider in others [FDA].", "Mood [FDA]."],
  local: notBT(),
  calc: [],
  sources: [FDA("ODEFSEY (emtricitabine, rilpivirine, tenofovir alafenamide) tablets — Gilead Sciences", "ea3b9ec8-e04a-412c-8b3f-e5cbc7e641d5", "2025-12-02"), NEML_SRC],
  dose: { tagline: "Single-tablet rilpivirine regimen — one tablet daily with a meal from 25 kg; only if starting viral load ≤ 100,000; no PPIs.",
    boxedTitle: "Hepatitis B flare after stopping", boxed: HBVBOX,
    adult: [{ ind: "HIV-1", text: "One tablet once daily with a meal." }],
    child: [{ ind: "25 kg and over", text: "One tablet once daily with a meal." }] }
});
})();
