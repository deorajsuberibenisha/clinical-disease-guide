/* Clinical Disease Guide — Drug monograph database, batch FX-126 (13 Dec 2026): hepatitis C direct-acting antiviral combinations and COVID-19 antiviral —
   sofosbuvir/velpatasvir (EPCLUSA), ledipasvir/sofosbuvir (HARVONI), glecaprevir/pibrentasvir (MAVYRET), sofosbuvir/velpatasvir/voxilaprevir (VOSEVI),
   nirmatrelvir + ritonavir (PAXLOVID).
   Sources: current FDA package inserts (DailyMed set IDs); research copies in _work/research/labels/; Bhutan NEML 2025. ATC groups via NLM RxClass.
   Uses FDB_M (load after js/fdb-a2.js). */
(function () { // FX-126 scope
const NEML_SRC = ["BT-NEML", "National Essential Medicines List 2025 — Ministry of Health, Bhutan", ""];
const notBT = (alt) => ({ neml: "Not on the Bhutan NEML 2025 [BT-NEML]." + (alt ? " " + alt : ""), strengths: "Not available through the Bhutan formulary.", stg: "Not in Bhutan STG 2024 [BT-STG]." });
const DM = id => "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=" + id;
const FDA = (t, setid, eff) => ["FDA", t + " — label effective " + eff + " (DailyMed)", DM(setid)];
const NOLD = "Animal LD50: Not established in primary source. [NEP]";
const HBVR = "HBV reactivation in HCV/HBV co-infection — fulminant hepatitis, liver failure and death reported [FDA]";
const HBVBOX = "Test all patients for current or past hepatitis B (HBsAg and anti-HBc) before starting. HBV reactivation, sometimes causing fulminant hepatitis, liver failure and death, has occurred during or after HCV direct-acting antiviral treatment in patients not on HBV therapy — monitor for hepatitis flare or HBV reactivation (translated from label).";
const AMIO = "Serious symptomatic bradycardia with amiodarone (especially with beta-blockers, heart disease or advanced liver disease) — not recommended; cardiac monitoring if no alternative [FDA]";
const HCVMON = ["HBsAg and anti-HBc before starting [FDA].", "HCV RNA 12 weeks after the end of treatment to confirm cure (SVR12) [FDA].", "Glucose in diabetics and INR on warfarin — liver function and drug handling change as HCV clears [FDA]."];
const RBVPREG = "No adequate human data; with ribavirin the regimen is contraindicated in pregnancy and in men whose partners are pregnant [FDA].";

FDB_M("sofosbuvir-velpatasvir", {
  inn: "Sofosbuvir + velpatasvir (EPCLUSA)", atc: "J05AP", cls: "Pan-genotypic HCV direct-acting antiviral combination — NS5B + NS5A inhibitor", risk: "Moderate",
  linked: ["sofosbuvir", "daclatasvir", "ribavirin", "ledipasvir-sofosbuvir", "glecaprevir-pibrentasvir", "sofosbuvir-velpatasvir-voxilaprevir", "amiodarone"],
  forms: ["Tablet 400 mg sofosbuvir / 100 mg velpatasvir; tablet 200/50 mg [FDA].", "Oral pellets 150/37.5 mg and 200/50 mg per packet [FDA]."],
  moa: "Sofosbuvir is a nucleotide analogue NS5B polymerase inhibitor; velpatasvir inhibits the NS5A protein needed for HCV replication [FDA].",
  pk: ["Haemodialysis removes the main sofosbuvir metabolite GS-331007 (extraction ratio 53%) [FDA]."],
  ind: { adult: ["Chronic HCV genotypes 1–6 without cirrhosis or with compensated cirrhosis [FDA].", "With decompensated cirrhosis: with ribavirin [FDA]."], paed: ["Children 3 years and over [FDA]."] },
  adult: [["No cirrhosis or compensated cirrhosis", "One 400/100 mg tablet once daily for 12 weeks [FDA]."], ["Decompensated cirrhosis (Child-Pugh B/C)", "EPCLUSA + ribavirin for 12 weeks [FDA]."]],
  paed: { tiers: ["Under 17 kg: one 150/37.5 mg pellet packet daily [FDA].", "17 to < 30 kg: 200/50 mg daily (pellets or tablet) [FDA].", "30 kg and over: 400/100 mg daily [FDA].", "Under 6 years: give pellets with food [FDA]."], transition: "Adult dose from 30 kg.", calcNote: "Fixed doses by weight band — no calculator." },
  adj: { renal: "No dose change at any degree of renal impairment, including dialysis [FDA].", preg: RBVPREG, other: "Not recommended with P-gp inducers or moderate–strong CYP inducers (rifampicin, St John's wort, carbamazepine) [FDA]." },
  tox: { human: "No specific antidote [FDA].", animal: NOLD, manage: "Supportive care with vital-sign monitoring [FDA]." },
  contra: ["With ribavirin: all ribavirin contraindications apply [FDA]."],
  ae: { common: ["Headache, fatigue (≥ 10%) [FDA]."], serious: [HBVR, AMIO] },
  monitor: HCVMON,
  local: notBT(),
  calc: [],
  sources: [FDA("EPCLUSA (sofosbuvir, velpatasvir) tablets and oral pellets — Gilead Sciences", "7f30631a-ee3b-4cfe-866b-964df3f0a44f", "2024-06-05"), NEML_SRC],
  dose: { tagline: "Pan-genotypic HCV cure — one tablet daily for 12 weeks (add ribavirin if decompensated); test for HBV first.",
    boxedTitle: "Hepatitis B reactivation", boxed: HBVBOX,
    adult: [{ ind: "Chronic HCV", text: "400/100 mg once daily for 12 weeks." }],
    child: [{ ind: "3 years and over", text: "150/37.5 mg (< 17 kg), 200/50 mg (17–30 kg), 400/100 mg (≥ 30 kg) daily for 12 weeks." }] }
});

FDB_M("ledipasvir-sofosbuvir", {
  inn: "Ledipasvir + sofosbuvir (HARVONI)", atc: "J05AP", cls: "HCV direct-acting antiviral combination — NS5A + NS5B inhibitor", risk: "Moderate",
  linked: ["sofosbuvir", "ribavirin", "sofosbuvir-velpatasvir", "glecaprevir-pibrentasvir", "amiodarone"],
  forms: ["Tablet 90 mg ledipasvir / 400 mg sofosbuvir; tablet 45/200 mg [FDA].", "Oral pellets 45/200 mg and 33.75/150 mg per packet [FDA]."],
  moa: "Ledipasvir inhibits HCV NS5A; sofosbuvir is a nucleotide analogue NS5B polymerase inhibitor [FDA].",
  pk: ["Once daily with or without food [FDA]."],
  ind: { adult: ["HCV genotype 1, 4, 5 or 6 without cirrhosis or with compensated cirrhosis [FDA].", "Genotype 1 with decompensated cirrhosis, with ribavirin [FDA].", "Genotype 1 or 4 liver-transplant recipients, with ribavirin [FDA]."], paed: ["Children 3 years and over [FDA]."] },
  adult: [["Genotype 1, treatment-naive (± compensated cirrhosis)", "One 90/400 mg tablet daily for 12 weeks [FDA]."], ["Genotype 1, experienced with compensated cirrhosis", "24 weeks [FDA]."], ["Decompensated cirrhosis or transplant", "HARVONI + ribavirin for 12 weeks [FDA]."], ["Genotype 4, 5, 6", "12 weeks [FDA]."]],
  paed: { tiers: ["Under 17 kg: one 33.75/150 mg pellet packet daily [FDA].", "17 to < 35 kg: 45/200 mg daily [FDA].", "35 kg and over: 90/400 mg daily [FDA]."], transition: "Adult dose from 35 kg.", calcNote: "Fixed doses by weight band — no calculator." },
  adj: { renal: "Higher exposure to the inactive sofosbuvir metabolite in severe renal impairment and dialysis; no paediatric data in renal impairment [FDA].", preg: RBVPREG, other: "Not recommended with P-gp inducers (rifampicin, St John's wort) [FDA]." },
  tox: { human: "No specific antidote [FDA].", animal: NOLD, manage: "Supportive care with vital-sign monitoring [FDA]." },
  contra: ["With ribavirin: all ribavirin contraindications apply [FDA]."],
  ae: { common: ["Fatigue, headache, asthenia (≥ 10%) [FDA]."], serious: [HBVR, AMIO] },
  monitor: HCVMON,
  local: notBT(),
  calc: [],
  sources: [FDA("HARVONI (ledipasvir, sofosbuvir) tablets and oral pellets — Gilead Sciences", "f4ec77e4-bae8-4db0-b3d5-bde09c5fa075", "2026-11-06"), NEML_SRC],
  dose: { tagline: "HCV genotype 1/4/5/6 cure — one tablet daily for 12 weeks (24 weeks if experienced with cirrhosis); test for HBV first.",
    boxedTitle: "Hepatitis B reactivation", boxed: HBVBOX,
    adult: [{ ind: "HCV", text: "90/400 mg once daily for 12 weeks (24 or + ribavirin in some groups)." }],
    child: [{ ind: "3 years and over", text: "33.75/150 mg (< 17 kg), 45/200 mg (17–35 kg), 90/400 mg (≥ 35 kg) daily." }] }
});

FDB_M("glecaprevir-pibrentasvir", {
  inn: "Glecaprevir + pibrentasvir (MAVYRET)", atc: "J05AP", cls: "Pan-genotypic HCV direct-acting antiviral combination — NS3/4A protease + NS5A inhibitor", risk: "Moderate",
  linked: ["sofosbuvir-velpatasvir", "ledipasvir-sofosbuvir", "atazanavir", "rifampicin", "carbamazepine", "efavirenz"],
  forms: ["Tablet glecaprevir 100 mg / pibrentasvir 40 mg [FDA].", "Oral pellets 50 mg / 20 mg per packet [FDA]."],
  moa: "Glecaprevir inhibits the HCV NS3/4A protease; pibrentasvir inhibits NS5A [FDA].",
  pk: ["Take with food [FDA].", "Not significantly removed by haemodialysis [FDA]."],
  ind: { adult: ["Acute or chronic HCV genotypes 1–6 without cirrhosis or with compensated cirrhosis (Child-Pugh A) [FDA].", "Genotype 1 previously treated with an NS5A inhibitor or an NS3/4A protease inhibitor, but not both [FDA]."], paed: ["Children 3 years and over [FDA]."] },
  adult: [["Treatment-naive (all genotypes, ± compensated cirrhosis)", "Three tablets together once daily with food (300/120 mg) for 8 weeks [FDA]."], ["Treatment-experienced", "8, 12 or 16 weeks depending on genotype, prior regimen and cirrhosis — see label table [FDA]."]],
  paed: { tiers: ["Under 20 kg: three 50/20 mg pellet packets daily [FDA].", "20 to < 30 kg: four packets [FDA].", "30 to < 45 kg: five packets [FDA].", "45 kg and over, or 12 years and over: three tablets daily [FDA]."], transition: "Adult tablets from 45 kg or 12 years.", calcNote: "Pellet packets by weight band — no calculator." },
  adj: { renal: "No dose change in any renal impairment, including dialysis [FDA].", hepatic: "Contraindicated in Child-Pugh B or C or any past decompensation [FDA].", preg: "No adequate human data; no developmental effects in animal studies [FDA].", other: "Contraindicated with atazanavir and rifampicin; carbamazepine, efavirenz and St John's wort not recommended [FDA]." },
  tox: { human: "No specific data [FDA].", animal: NOLD, manage: "Monitor and give symptomatic treatment; not removed by haemodialysis [FDA]." },
  contra: ["Moderate or severe hepatic impairment (Child-Pugh B/C) or past hepatic decompensation [FDA].", "Atazanavir [FDA].", "Rifampicin [FDA]."],
  ae: { common: ["Headache 13%, fatigue 11%, nausea 8% [FDA]."], serious: [HBVR, "Hepatic decompensation or failure, mostly in cirrhosis with Child-Pugh B/C — stop if it develops [FDA]"] },
  monitor: HCVMON.concat(["Signs of hepatic decompensation in cirrhosis [FDA]."]),
  local: notBT(),
  calc: [],
  sources: [FDA("MAVYRET (glecaprevir, pibrentasvir) tablets and oral pellets — AbbVie", "7bf99777-0401-9095-8645-16c6e907fcc0", "2025-06-25"), NEML_SRC],
  dose: { tagline: "Pan-genotypic 8-week HCV cure for treatment-naive patients — three tablets once daily with food; not in decompensated cirrhosis.",
    boxedTitle: "Hepatitis B reactivation", boxed: HBVBOX,
    adult: [{ ind: "Treatment-naive HCV", text: "3 tablets (300/120 mg) once daily with food for 8 weeks." }],
    child: [{ ind: "3 years and over", text: "3, 4 or 5 pellet packets by weight (< 20, 20–30, 30–45 kg); tablets from 45 kg or 12 years." }] }
});

FDB_M("sofosbuvir-velpatasvir-voxilaprevir", {
  inn: "Sofosbuvir + velpatasvir + voxilaprevir (VOSEVI)", atc: "J05AP", cls: "HCV salvage combination — NS5B + NS5A + NS3/4A protease inhibitor", risk: "Moderate",
  linked: ["sofosbuvir", "sofosbuvir-velpatasvir", "glecaprevir-pibrentasvir", "rifampicin", "amiodarone"],
  forms: ["Tablet sofosbuvir 400 mg / velpatasvir 100 mg / voxilaprevir 100 mg [FDA]."],
  moa: "Adds the NS3/4A protease inhibitor voxilaprevir to sofosbuvir (NS5B) and velpatasvir (NS5A) [FDA].",
  pk: ["Take with food [FDA]."],
  ind: { adult: ["Adults with HCV (no cirrhosis or Child-Pugh A) previously treated with an NS5A inhibitor (genotypes 1–6), or with sofosbuvir without an NS5A inhibitor (genotype 1a or 3) [FDA]."], paed: ["Not established [FDA]."] },
  adult: [["Retreatment", "One tablet once daily with food for 12 weeks [FDA]."]],
  paed: { tiers: ["Not established [FDA]."], transition: "Adults only.", calcNote: "Fixed-dose tablet — no calculator." },
  adj: { renal: "Same dose in renal impairment including dialysis [FDA].", hepatic: "Not recommended in Child-Pugh B or C [FDA].", preg: "No adequate human data [FDA].", other: "Not recommended with P-gp inducers or moderate–strong CYP inducers [FDA]." },
  tox: { human: "No specific antidote [FDA].", animal: NOLD, manage: "Supportive care with vital-sign monitoring [FDA]." },
  contra: ["Rifampicin [FDA]."],
  ae: { common: ["Headache, fatigue, diarrhoea, nausea (≥ 10%) [FDA]."], serious: [HBVR, "Hepatic decompensation or failure in advanced cirrhosis [FDA]", AMIO] },
  monitor: HCVMON,
  local: notBT(),
  calc: [],
  sources: [FDA("VOSEVI (sofosbuvir, velpatasvir, voxilaprevir) tablets — Gilead Sciences", "17ffc094-8ca7-45d2-80d8-fd043bc9a221", "2025-07-14"), NEML_SRC],
  dose: { tagline: "HCV retreatment after NS5A-inhibitor failure — one tablet daily with food for 12 weeks.",
    boxedTitle: "Hepatitis B reactivation", boxed: HBVBOX,
    adult: [{ ind: "HCV retreatment", text: "One tablet once daily with food for 12 weeks." }],
    child: [{ ind: "Children", text: "Not established." }] }
});

FDB_M("nirmatrelvir-ritonavir", {
  inn: "Nirmatrelvir + ritonavir (PAXLOVID)", atc: "J05AE", cls: "SARS-CoV-2 main protease inhibitor boosted with ritonavir (co-pack)", risk: "High",
  linked: ["ritonavir", "remdesivir", "molnupiravir", "amiodarone", "simvastatin", "colchicine", "rifampicin"],
  forms: ["Co-pack: nirmatrelvir 150 mg tablets + ritonavir 100 mg tablets — 300/100 mg, 150/100 mg (renal) and dialysis packs [FDA]."],
  moa: "Nirmatrelvir inhibits the SARS-CoV-2 main protease (Mpro/3CLpro); ritonavir inhibits CYP3A to keep nirmatrelvir levels up [FDA].",
  pk: ["Start as soon as possible and within 5 days of symptom onset [FDA]."],
  ind: { adult: ["Mild-to-moderate COVID-19 in adults at high risk of progression to severe disease [FDA].", "Not approved for pre- or post-exposure prophylaxis [FDA]."], paed: ["Current US label covers adults only [FDA]."] },
  adult: [["Standard", "Nirmatrelvir 300 mg (two 150 mg) + ritonavir 100 mg, all three tablets together twice daily for 5 days [FDA]."], ["eGFR 30 to < 60", "Nirmatrelvir 150 mg + ritonavir 100 mg twice daily for 5 days [FDA]."], ["eGFR < 30 or haemodialysis", "Day 1: 300 mg + 100 mg once; days 2–5: 150 mg + 100 mg once daily (after dialysis on dialysis days) [FDA]."]],
  paed: { tiers: ["Adults only in current label [FDA]."], transition: "Adults only.", calcNote: "Fixed co-pack doses — no calculator." },
  adj: { renal: "Reduce dose for eGFR < 60 as above [FDA].", hepatic: "Not recommended in severe hepatic impairment (Child-Pugh C) [FDA].", preg: "Insufficient nirmatrelvir data; observational ritonavir data show no rise in major birth defects; untreated COVID-19 carries maternal and fetal risk [FDA].", other: "Strong CYP3A inhibitor — review every medicine (use a drug-interaction checker); risk of HIV protease-inhibitor resistance in undiagnosed or uncontrolled HIV [FDA]." },
  tox: { human: "No specific antidote [FDA].", animal: NOLD, manage: "Supportive care with vital-sign monitoring [FDA]." },
  contra: ["Severe hypersensitivity (e.g. TEN, SJS) to nirmatrelvir or ritonavir [FDA].", "CYP3A-dependent drugs with life-threatening toxicity, e.g. alfuzosin, ranolazine, amiodarone, dronedarone, flecainide, propafenone, quinidine, colchicine, lurasidone, pimozide, ergot derivatives, lovastatin, simvastatin, lomitapide, sildenafil for pulmonary hypertension, oral midazolam, triazolam, eplerenone, ivabradine, tolvaptan, finerenone, naloxegol, ubrogepant [FDA].", "Strong CYP3A inducers: rifampicin, carbamazepine, phenobarbital, phenytoin, apalutamide, enzalutamide, St John's wort [FDA]."],
  ae: { common: ["Dysgeusia, diarrhoea (≥ 1%, more than placebo) [FDA]."], serious: ["Severe or fatal interactions with co-medicines [FDA]", "Anaphylaxis, TEN, SJS [FDA]", "Hepatotoxicity (ritonavir) [FDA]", "HIV protease-inhibitor resistance in undiagnosed HIV [FDA]"] },
  monitor: ["Full medicine review before prescribing [FDA].", "eGFR to choose the dose [FDA].", "Levels or effects of interacting drugs (e.g. tacrolimus) where co-use continues [UNVERIFIED-KNOWLEDGE]."],
  local: notBT(),
  calc: [],
  sources: [FDA("PAXLOVID (nirmatrelvir tablets; ritonavir tablets) co-packaged — Pfizer", "8a99d6d6-fd9e-45bb-b1bf-48c7f761232a", "2026-02-19"), NEML_SRC],
  dose: { tagline: "Oral COVID-19 antiviral for high-risk adults — 300/100 mg twice daily for 5 days, started within 5 days; reduce for eGFR < 60; check every interaction.",
    boxedTitle: "Significant drug interactions", boxed: "PAXLOVID contains ritonavir, a strong CYP3A inhibitor, which can raise other drugs to severe, life-threatening or fatal levels. Before prescribing, review all medicines and decide whether any needs dose change, interruption or extra monitoring (translated from label).",
    adult: [{ ind: "COVID-19 (high risk)", text: "300 mg + 100 mg twice daily for 5 days." }, { ind: "eGFR 30–60", text: "150 mg + 100 mg twice daily for 5 days." }],
    child: [{ ind: "Children", text: "Adults only in current label." }] }
});
})();
