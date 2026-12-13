/* Clinical Disease Guide — Drug monograph database, batch FX-123 (13 Dec 2026): HIV fixed-dose combinations 1 —
   bictegravir/emtricitabine/tenofovir alafenamide (BIKTARVY), dolutegravir/lamivudine (DOVATO), abacavir/dolutegravir/lamivudine (TRIUMEQ, TRIUMEQ PD),
   emtricitabine/tenofovir disoproxil (TRUVADA), emtricitabine/tenofovir alafenamide (DESCOVY).
   Sources: current FDA package inserts (DailyMed set IDs); research copies in _work/research/labels/; Bhutan NEML 2025 and HIV guidelines 2024.
   ATC groups from WHO ATC via NLM RxClass. Uses FDB_M (load after js/fdb-a2.js). */
(function () { // FX-123 scope
const NEML_SRC = ["BT-NEML", "National Essential Medicines List 2025 — Ministry of Health, Bhutan", ""];
const BTHIV = ["BT-HIV", "National Guidelines on Treatment and Management of HIV & AIDS 2024, Bhutan (Table 7)", ""];
const notBT = (alt) => ({ neml: "Not on the Bhutan NEML 2025 [BT-NEML]." + (alt ? " " + alt : ""), strengths: "Not available through the Bhutan formulary.", stg: "Not in Bhutan STG 2024 [BT-STG]." });
const DM = id => "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=" + id;
const FDA = (t, setid, eff) => ["FDA", t + " — label effective " + eff + " (DailyMed)", DM(setid)];
const NOLD = "Animal LD50: Not established in primary source. [NEP]";
const LACTIC = "Lactic acidosis and severe hepatomegaly with steatosis (nucleoside analogues), including fatal cases [FDA]";
const IRIS = "Immune reconstitution syndrome, including autoimmune disease (e.g. Graves) [FDA]";
const HBVTEST = "Test for hepatitis B before starting [FDA].";
const RENALMON = "Serum creatinine, creatinine clearance, urine glucose and urine protein at start and during treatment; serum phosphate if chronic kidney disease [FDA].";
const VL = "HIV-1 RNA (viral load) and CD4 count per national programme [BT-HIV].";

FDB_M("bictegravir-emtricitabine-tenofovir-alafenamide", {
  inn: "Bictegravir + emtricitabine + tenofovir alafenamide (BIKTARVY)", atc: "J05AR", cls: "Antiretroviral fixed-dose combination — integrase inhibitor (INSTI) + two NRTIs", risk: "Moderate",
  linked: ["emtricitabine", "tenofovir-alafenamide", "dolutegravir", "dolutegravir-lamivudine", "emtricitabine-tenofovir-alafenamide", "rifampicin"],
  forms: ["Tablet 50 mg bictegravir / 200 mg emtricitabine / 25 mg tenofovir alafenamide [FDA].", "Low-strength tablet 30 mg / 120 mg / 15 mg for children 14 to < 25 kg [FDA]."],
  moa: "Bictegravir blocks HIV integrase strand transfer; emtricitabine and tenofovir (from TAF) are nucleoside/nucleotide analogues that terminate viral DNA chains by blocking reverse transcriptase [FDA].",
  pk: ["Once-daily complete regimen, with or without food [FDA].", "Haemodialysis removes about 30% of an emtricitabine dose over 3 hours [FDA]."],
  ind: { adult: ["Complete regimen for HIV-1: treatment-naive, or replacing a regimen in virologically suppressed patients (RNA < 50 copies/mL) with no known resistance to INSTIs, emtricitabine or tenofovir [FDA]."], paed: ["Children weighing 14 kg and over [FDA]."] },
  adult: [["HIV-1 (adults and ≥ 25 kg)", "One 50/200/25 mg tablet once daily with or without food [FDA]."], ["Pregnancy", "Virologically suppressed pregnant patients on a stable regimen: one 50/200/25 mg tablet once daily [FDA]."], ["Haemodialysis", "Virologically suppressed adults with CrCl < 15 mL/min on chronic haemodialysis: one tablet daily, given after dialysis on dialysis days [FDA]."]],
  paed: { tiers: ["14 to < 25 kg: one 30/120/15 mg tablet once daily [FDA].", "25 kg and over: one 50/200/25 mg tablet once daily [FDA].", "Under 14 kg: not recommended [FDA]."], transition: "Adult tablet from 25 kg.", calcNote: "Fixed-dose tablet chosen by weight band — no calculator." },
  adj: { renal: "Not recommended with CrCl 15 to < 30 mL/min, or < 15 mL/min unless on chronic haemodialysis [FDA].", hepatic: "Not recommended in severe hepatic impairment (Child-Pugh C) [FDA].", preg: "Can be continued in virologically suppressed pregnant patients; Antiretroviral Pregnancy Registry [FDA].", other: "Contraindicated with dofetilide and rifampicin; other inducers lower bictegravir; take at least 2 h before or 6 h after Al/Mg antacids; calcium or iron supplements only together with food [FDA]." },
  tox: { human: "No overdose data [FDA].", animal: NOLD, manage: "Supportive care and vital-sign monitoring; haemodialysis removes about 30% of emtricitabine [FDA]." },
  contra: ["Co-administration with dofetilide [FDA].", "Co-administration with rifampicin [FDA]."],
  ae: { common: ["Diarrhoea, nausea, headache (≥ 5%) [FDA]."], serious: ["Severe hepatitis B flare after stopping in HBV co-infection [FDA]", IRIS, "New or worsening kidney injury [FDA]", LACTIC] },
  monitor: [HBVTEST, RENALMON, "Liver tests for several months after stopping in HBV co-infection [FDA].", VL],
  local: notBT("Bhutan first-line is TLD (tenofovir DF + lamivudine + dolutegravir) [BT-NEML]."),
  calc: [],
  sources: [FDA("BIKTARVY (bictegravir, emtricitabine, tenofovir alafenamide) tablets — Gilead Sciences", "664cb8f0-1f65-441b-b0d9-ba3d798be309", "2026-11-20"), NEML_SRC],
  dose: { tagline: "One-tablet-a-day complete HIV regimen (INSTI + 2 NRTIs) — adult tablet from 25 kg, low-strength tablet 14–25 kg.",
    boxedTitle: "Hepatitis B flare after stopping", boxed: "Severe acute flares of hepatitis B can occur when emtricitabine/tenofovir-containing products are stopped in patients with HIV and HBV — monitor liver function clinically and with tests for at least several months after stopping; anti-HBV treatment may be needed (translated from label).",
    adult: [{ ind: "HIV-1", text: "One 50/200/25 mg tablet once daily." }],
    child: [{ ind: "14 to < 25 kg", text: "One 30/120/15 mg tablet once daily." }, { ind: "25 kg and over", text: "One 50/200/25 mg tablet once daily." }, { ind: "Under 14 kg", text: "Not recommended." }] }
});

FDB_M("dolutegravir-lamivudine", {
  inn: "Dolutegravir + lamivudine (DOVATO)", atc: "J05AR", cls: "Antiretroviral two-drug fixed-dose combination — INSTI + NRTI", risk: "Moderate",
  linked: ["dolutegravir", "lamivudine", "tenofovir-disoproxil", "abacavir-dolutegravir-lamivudine", "bictegravir-emtricitabine-tenofovir-alafenamide", "carbamazepine", "rifampicin", "dofetilide", "metformin"],
  forms: ["Tablet 50 mg dolutegravir / 300 mg lamivudine [FDA]."],
  moa: "Dolutegravir inhibits HIV integrase strand transfer; lamivudine is a nucleoside analogue reverse-transcriptase inhibitor [FDA].",
  pk: ["Dolutegravir is highly protein bound — unlikely to be removed by dialysis; negligible lamivudine removal by 4-hour haemodialysis [FDA]."],
  ind: { adult: ["Complete regimen for HIV-1 in treatment-naive patients, or to replace a regimen in virologically suppressed patients (RNA < 50 copies/mL) with no history of treatment failure and no known resistance to either component [FDA]."], paed: ["Adolescents 12 years and over weighing at least 25 kg [FDA]."] },
  adult: [["HIV-1", "One tablet orally once daily with or without food [FDA]."], ["With carbamazepine or rifampicin", "One DOVATO tablet daily plus an extra dolutegravir 50 mg tablet about 12 hours later [FDA]."]],
  paed: { tiers: ["12 years and over and ≥ 25 kg: one tablet once daily [FDA].", "Younger or lighter: not established [FDA]."], transition: "Adult dose from 12 years and 25 kg.", calcNote: "Fixed-dose tablet — no calculator." },
  adj: { renal: "Not recommended with CrCl < 30 mL/min (cannot adjust fixed dose) [FDA].", hepatic: "Not recommended in severe hepatic impairment (Child-Pugh C) [FDA].", preg: "Antiretroviral Pregnancy Registry [FDA].", other: "Contraindicated with dofetilide; dolutegravir raises metformin levels — limit metformin dose and monitor [FDA]." },
  tox: { human: "No specific treatment for overdose [FDA].", animal: NOLD, manage: "Monitor and give standard supportive care; neither component meaningfully removed by dialysis [FDA]." },
  contra: ["Previous hypersensitivity to dolutegravir or lamivudine [FDA].", "Co-administration with dofetilide [FDA]."],
  ae: { common: ["Headache, nausea, diarrhoea, insomnia, fatigue, anxiety (≥ 2%) [FDA]."], serious: ["Lamivudine-resistant HBV and HBV flares in co-infection [FDA]", "Hypersensitivity with rash, fever and organ (including liver) injury — stop at once [FDA]", "Hepatotoxicity, higher risk with hepatitis B or C [FDA]", LACTIC, IRIS] },
  monitor: [HBVTEST, "Liver tests, especially with hepatitis B or C [FDA].", VL],
  local: notBT("Bhutan lists dolutegravir 50 mg and lamivudine separately and as TLD [BT-NEML]."),
  calc: [],
  sources: [FDA("DOVATO (dolutegravir and lamivudine) tablets — ViiV Healthcare", "68e45422-43ed-4cfb-9356-fae88d14a53a", "2025-10-29"), NEML_SRC],
  dose: { tagline: "Two-drug complete HIV regimen — one tablet daily; extra dolutegravir 50 mg 12 h later with rifampicin or carbamazepine; not for HBV co-infection alone.",
    boxedTitle: "Hepatitis B co-infection", boxed: "Test all patients for HBV before starting. Lamivudine-resistant HBV can emerge; if used with HBV co-infection add HBV treatment or choose another regimen. Severe HBV flares can follow stopping lamivudine — monitor liver function (translated from label).",
    adult: [{ ind: "HIV-1", text: "One tablet once daily." }],
    child: [{ ind: "12 years and over, ≥ 25 kg", text: "One tablet once daily." }] }
});

FDB_M("abacavir-dolutegravir-lamivudine", {
  inn: "Abacavir + dolutegravir + lamivudine (TRIUMEQ, TRIUMEQ PD)", atc: "J05AR", cls: "Antiretroviral fixed-dose combination — INSTI + two NRTIs", risk: "High",
  linked: ["abacavir", "dolutegravir", "lamivudine", "dolutegravir-lamivudine", "abacavir-lamivudine", "dofetilide", "rifampicin", "carbamazepine"],
  forms: ["Tablet 600 mg abacavir / 50 mg dolutegravir / 300 mg lamivudine (TRIUMEQ) [FDA].", "Dispersible tablet for oral suspension 60 mg / 5 mg / 30 mg (TRIUMEQ PD) [FDA]."],
  moa: "Dolutegravir inhibits HIV integrase strand transfer; abacavir and lamivudine are nucleoside analogue reverse-transcriptase inhibitors [FDA].",
  pk: ["TRIUMEQ and TRIUMEQ PD are not interchangeable mg for mg — dolutegravir exposure differs [FDA]."],
  ind: { adult: ["HIV-1 infection [FDA].", "Not recommended alone with integrase resistance — dolutegravir dose is too low [FDA]."], paed: ["Children from 3 months and at least 6 kg [FDA]."] },
  adult: [["HIV-1", "One TRIUMEQ tablet once daily with or without food [FDA]."], ["With UGT1A/CYP3A inducers", "Adjust dolutegravir as the label table directs (extra dolutegravir dose) [FDA]."]],
  paed: { tiers: ["6 to < 10 kg: 3 TRIUMEQ PD tablets once daily (180/15/90 mg) [FDA].", "10 to < 14 kg: 4 tablets (240/20/120 mg) [FDA].", "14 to < 20 kg: 5 tablets (300/25/150 mg) [FDA].", "20 to < 25 kg: 6 tablets (360/30/180 mg) [FDA].", "25 kg and over: one TRIUMEQ tablet [FDA].", "Under 3 months or < 6 kg: not recommended [FDA]."], transition: "Switch to the adult tablet at 25 kg.", calcNote: "Dispersible tablets counted by weight band — no calculator." },
  adj: { renal: "Not recommended with CrCl < 30 mL/min [FDA].", hepatic: "Not recommended in hepatic impairment (abacavir dose cannot be reduced) [FDA].", preg: "Antiretroviral Pregnancy Registry [FDA].", other: "Contraindicated with dofetilide [FDA]." },
  tox: { human: "No specific treatment for overdose [FDA].", animal: NOLD, manage: "Monitor and give standard supportive care; dolutegravir is not removed by dialysis [FDA]." },
  contra: ["HLA-B*5701 positive [FDA].", "Previous hypersensitivity to abacavir, dolutegravir or lamivudine [FDA].", "Co-administration with dofetilide [FDA].", "Hepatic impairment [FDA]."],
  ae: { common: ["Adults (≥ 2%, dolutegravir + abacavir/lamivudine arm): insomnia 3%, headache 2% [FDA].", "Children: lower eGFR, raised creatinine and ALT were the most common [FDA]."], serious: ["Abacavir hypersensitivity — multi-organ, sometimes fatal; never rechallenge [FDA]", "HBV flares on stopping; lamivudine-resistant HBV [FDA]", "Hepatotoxicity [FDA]", LACTIC, IRIS] },
  monitor: ["HLA-B*5701 screen before starting [FDA].", HBVTEST, "Liver tests [FDA].", VL],
  local: { neml: "Paediatric ABC 60 mg + 3TC 30 mg + DTG 5 mg dispersible tablet (pALD) is on the Bhutan NEML 2025, till district hospital [BT-NEML].", strengths: "pALD dispersible 60/30/5 mg; adult 600/50/300 mg tablet not listed.", stg: "Bhutan HIV guidelines 2024: ABC + 3TC + DTG is the children's first-line regimen [BT-HIV]." },
  calc: [],
  sources: [FDA("TRIUMEQ / TRIUMEQ PD (abacavir, dolutegravir, lamivudine) — ViiV Healthcare", "2997739a-aa91-42aa-a206-a70e2db7b84f", "2024-07-08"), BTHIV, NEML_SRC],
  dose: { tagline: "INSTI + 2 NRTI single tablet — adults one tablet daily; children by weight with PD dispersible tablets; HLA-B*5701 screen first.",
    boxedTitle: "Abacavir hypersensitivity; hepatitis B flares", boxed: "Serious, sometimes fatal multi-organ hypersensitivity can occur with abacavir — screen for HLA-B*5701 and do not use if positive; stop at once if a reaction is suspected and never restart any abacavir product. Severe HBV flares can follow stopping lamivudine (translated from label).",
    adult: [{ ind: "HIV-1", text: "One 600/50/300 mg tablet once daily." }],
    child: [{ ind: "6 to < 25 kg (PD tablets)", text: "3 tablets (6–10 kg), 4 (10–14 kg), 5 (14–20 kg), 6 (20–25 kg), once daily, dispersed." }, { ind: "25 kg and over", text: "One TRIUMEQ tablet daily." }] }
});

FDB_M("emtricitabine-tenofovir-disoproxil", {
  inn: "Emtricitabine + tenofovir disoproxil fumarate (TRUVADA)", atc: "J05AR", cls: "Two-NRTI fixed-dose combination — HIV treatment backbone and PrEP", risk: "Moderate",
  linked: ["emtricitabine", "tenofovir-disoproxil", "emtricitabine-tenofovir-alafenamide", "dolutegravir", "lamivudine", "atazanavir", "didanosine"],
  forms: ["Tablet 200 mg emtricitabine / 300 mg tenofovir disoproxil fumarate [FDA].", "Low-strength tablets 100/150, 133/200 and 167/250 mg for children [FDA]."],
  moa: "Both are nucleoside/nucleotide analogues that inhibit HIV reverse transcriptase and terminate viral DNA chains [FDA].",
  pk: ["Haemodialysis removes about 30% of emtricitabine (3 h) and about 10% of tenofovir (4 h) [FDA]."],
  ind: { adult: ["HIV-1 treatment with other antiretrovirals [FDA].", "Pre-exposure prophylaxis (PrEP) to reduce the risk of sexually acquired HIV-1 in at-risk adults and adolescents ≥ 35 kg [FDA]."], paed: ["Treatment: children ≥ 17 kg [FDA].", "PrEP: adolescents ≥ 35 kg [FDA]."] },
  adult: [["HIV-1 treatment (≥ 35 kg)", "One 200/300 mg tablet once daily with other antiretrovirals [FDA]."], ["PrEP", "One 200/300 mg tablet once daily, after a negative HIV test [FDA]."], ["Renal (treatment)", "CrCl 30–49 mL/min: one tablet every 48 hours; CrCl < 30 or haemodialysis: not recommended [FDA]."]],
  paed: { tiers: ["17 kg and over: weight-band low-strength tablet (100/150, 133/200 or 167/250 mg) once daily [FDA].", "35 kg and over: adult tablet [FDA]."], transition: "Adult tablet from 35 kg.", calcNote: "Tablet strength chosen by weight band — no calculator." },
  adj: { renal: "Treatment: CrCl 30–49 every 48 h; < 30 not recommended. PrEP: not recommended if CrCl < 60 mL/min [FDA].", preg: "Antiretroviral Pregnancy Registry; people with HIV should not breastfeed (transmission risk) [FDA].", other: "Avoid with current or recent nephrotoxic drugs; raises didanosine; lowers atazanavir (use atazanavir with ritonavir) [FDA]." },
  tox: { human: "Monitor for toxicity [FDA].", animal: NOLD, manage: "Standard supportive treatment; haemodialysis removes about 30% of emtricitabine and 10% of tenofovir [FDA]." },
  contra: ["PrEP use in people with unknown or positive HIV-1 status [FDA]."],
  ae: { common: ["Treatment (≥ 10%): diarrhoea, nausea, fatigue, headache, dizziness, depression, insomnia, abnormal dreams, rash [FDA]."], serious: ["HBV flare after stopping [FDA]", "Resistance if used as PrEP in undiagnosed early HIV [FDA]", "New or worse kidney injury including Fanconi syndrome [FDA]", "Loss of bone mineral density [FDA]", LACTIC, IRIS] },
  monitor: [HBVTEST, "PrEP: HIV test right before starting and at least every 3 months, and at any STI diagnosis [FDA].", RENALMON, "Bone density if fracture history or osteoporosis risk [FDA]."],
  local: notBT("Bhutan lists tenofovir 300 mg + lamivudine 300 mg and TLD instead [BT-NEML]."),
  calc: [],
  sources: [FDA("TRUVADA (emtricitabine, tenofovir disoproxil fumarate) tablets — Gilead Sciences", "54e82b13-a037-49ed-b4b3-030b37c0ecdd", "2025-07-16"), NEML_SRC],
  dose: { tagline: "NRTI backbone for HIV treatment and daily oral PrEP — one tablet daily; confirm HIV-negative before PrEP; adjust for kidney function.",
    boxedTitle: "HBV flare; PrEP resistance", boxed: "Severe hepatitis B flares can follow stopping — monitor liver function for several months. Use for PrEP only in people confirmed HIV-negative right before starting and at least every 3 months; drug-resistant HIV can develop if PrEP is taken during undiagnosed infection (translated from label).",
    adult: [{ ind: "Treatment or PrEP", text: "One 200/300 mg tablet once daily." }],
    child: [{ ind: "17 to < 35 kg (treatment)", text: "Weight-band low-strength tablet once daily." }, { ind: "35 kg and over", text: "One 200/300 mg tablet daily (treatment or PrEP)." }] }
});

FDB_M("emtricitabine-tenofovir-alafenamide", {
  inn: "Emtricitabine + tenofovir alafenamide (DESCOVY)", atc: "J05AR", cls: "Two-NRTI fixed-dose combination — HIV treatment backbone and PrEP", risk: "Moderate",
  linked: ["emtricitabine", "tenofovir-alafenamide", "emtricitabine-tenofovir-disoproxil", "darunavir", "cobicistat", "rifampicin"],
  forms: ["Tablet 200 mg emtricitabine / 25 mg tenofovir alafenamide [FDA].", "Tablet 120 mg / 15 mg for children 14 to < 25 kg [FDA]."],
  moa: "Both are nucleoside/nucleotide analogues that inhibit HIV reverse transcriptase [FDA].",
  pk: ["TAF is a P-gp and BCRP substrate — strong P-gp inducers (e.g. rifampicin) can lower its absorption [FDA]."],
  ind: { adult: ["HIV-1 treatment with other antiretrovirals (adults and adolescents ≥ 35 kg) [FDA].", "PrEP to reduce the risk of sexually acquired HIV-1 (≥ 35 kg) [FDA]."], paed: ["Treatment in children 14 to < 35 kg with other antiretrovirals (with specific limits for boosted protease inhibitors) [FDA]."] },
  adult: [["HIV-1 treatment", "One 200/25 mg tablet once daily [FDA]."], ["PrEP", "One 200/25 mg tablet once daily in people ≥ 35 kg [FDA]."]],
  paed: { tiers: ["14 to < 25 kg: one 120/15 mg tablet daily [FDA].", "25 to < 35 kg: one 200/25 mg tablet daily (not with ritonavir- or cobicistat-boosted protease inhibitors other than darunavir/cobicistat) [FDA].", "Under 14 kg: not recommended [FDA]."], transition: "Adult tablet from 25 kg.", calcNote: "Fixed tablets by weight band — no calculator." },
  adj: { renal: "Not recommended with CrCl 15 to < 30 mL/min, or < 15 mL/min unless on chronic haemodialysis [FDA].", preg: "Antiretroviral Pregnancy Registry [FDA].", other: "Check interactions with P-gp/BCRP inducers [FDA]." },
  tox: { human: "No overdose data [FDA].", animal: NOLD, manage: "Supportive care; haemodialysis removes about 30% of emtricitabine [FDA]." },
  contra: ["PrEP use in people with unknown or positive HIV-1 status [FDA]."],
  ae: { common: ["PrEP trial (≥ 2%): diarrhoea 5%, nausea 4%, headache, fatigue, abdominal pain 2% [FDA]."], serious: ["HBV flare after stopping [FDA]", "Resistance if used as PrEP in undiagnosed early HIV [FDA]", "New or worse kidney injury [FDA]", LACTIC, IRIS] },
  monitor: [HBVTEST, "PrEP: HIV test right before starting and at least every 3 months, and at any STI diagnosis [FDA].", RENALMON],
  local: notBT(),
  calc: [],
  sources: [FDA("DESCOVY (emtricitabine, tenofovir alafenamide) tablets — Gilead Sciences", "06f66e98-e6ee-4538-9506-6c1282cc14c1", "2026-11-20"), NEML_SRC],
  dose: { tagline: "TAF-based NRTI backbone and daily PrEP — one 200/25 mg tablet; low-strength tablet 14–25 kg.",
    boxedTitle: "HBV flare; PrEP resistance", boxed: "Severe hepatitis B flares can follow stopping — monitor liver function. Use for PrEP only after a negative HIV test right before starting and at least every 3 months; resistance can develop if taken during undiagnosed HIV infection (translated from label).",
    adult: [{ ind: "Treatment or PrEP", text: "One 200/25 mg tablet once daily." }],
    child: [{ ind: "14 to < 25 kg (treatment)", text: "One 120/15 mg tablet once daily." }, { ind: "25 kg and over", text: "One 200/25 mg tablet once daily." }] }
});
})();
