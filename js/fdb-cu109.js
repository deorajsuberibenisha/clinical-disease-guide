/* Clinical Disease Guide — Drug monograph database, batch CU-109 (13 Dec 2026): see FDB_M records below — current FDA labels (DailyMed set IDs).
   Sources: current FDA labels (DailyMed set IDs) — fixed-dose combination products; shown in the A–Z via fdbExtra.
   Same rules as js/fdb-a2.js. Uses FDB_M from js/fdb-a2.js (must load after it). */
(function () { // CU-109 scope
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

FDB_M("lamivudine-tenofovir-disoproxil", {
  inn: "Lamivudine + tenofovir disoproxil fumarate", atc: "J05AR12", cls: "Two-NRTI backbone (fixed-dose combination)", risk: "Standard",
  linked: ["lamivudine", "tenofovir-disoproxil", "efavirenz-lamivudine-tenofovir-disoproxil", "dolutegravir"],
  forms: ["Tablets 300 mg lamivudine / 300 mg TDF [FDA]."],
  moa: "Two nucleos(t)ide RT inhibitors; both active against HBV [FDA].",
  pk: ["Once daily with or without food [FDA]."],
  ind: { adult: ["HIV-1 with other antiretrovirals, adults and children ≥ 35 kg [FDA]."], paed: ["≥ 35 kg [FDA]."] },
  adult: [["HIV-1", "1 tablet once daily with other antiretrovirals (e.g. dolutegravir) [FDA]."]],
  paed: { tiers: ["≥ 35 kg: adult dose [FDA]."], transition: "Same from 35 kg.", calcNote: "Fixed tablet; no calculator." },
  adj: { renal: "Not recommended if CrCl < 50 or ESRD on haemodialysis [FDA]." },
  tox: { human: "Not described [NEP].", animal: LD, manage: "Haemodialysis removes tenofovir [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Previous hypersensitivity to any component [FDA]."],
  ae: { common: ["Headache, nausea, diarrhoea, rash, fatigue [UNVERIFIED-KNOWLEDGE]."], serious: ["Post-treatment hepatitis B flares [FDA]", "New-onset or worsening renal impairment; bone loss [FDA]", "Lactic acidosis/hepatomegaly with steatosis [FDA]"] },
  monitor: ["HIV RNA, creatinine, phosphate, urine glucose/protein, HBV status [UNVERIFIED-KNOWLEDGE]."],
  local: notBT(),
  calc: [],
  sources: [FDA("CIMDUO (lamivudine and tenofovir disoproxil fumarate) tablets — Viatris", "a300f04d-118f-4136-aaf3-ddfd00197f86", "2021-02-15"), NEML_SRC],
  dose: { tagline: "3TC 300 + TDF 300 mg backbone — 1 tablet daily with a third agent; ≥ 35 kg; not if CrCl < 50.",
    boxedTitle: "Post-treatment acute exacerbations of hepatitis B", boxed: "Severe acute exacerbations of hepatitis B have been reported in patients who are co-infected with hepatitis B virus (HBV) and human immunodeficiency virus (HIV-1) and have discontinued lamivudine or tenofovir disoproxil fumarate, components of CIMDUO. Monitor hepatic function closely in these patients and, if appropriate, initiate anti-hepatitis B treatment. [FDA]",
    adult: [{ ind: "HIV-1 (with other ARVs)", text: "1 tablet once daily." }],
    child: [{ ind: "≥ 35 kg", text: "As adults." }] }
});

FDB_M("abacavir-lamivudine-zidovudine", {
  inn: "Abacavir + lamivudine + zidovudine", atc: "J05AR04", cls: "Three-NRTI combination", risk: "Standard",
  linked: ["abacavir", "lamivudine", "zidovudine", "abacavir-lamivudine", "lamivudine-zidovudine"],
  forms: ["Tablets 300 mg abacavir / 150 mg lamivudine / 300 mg zidovudine [FDA]."],
  moa: "Three nucleoside RT inhibitors [FDA].",
  pk: ["Twice daily [FDA]."],
  ind: { adult: ["HIV-1, alone or with other antiretrovirals (triple-NRTI regimens are less potent than standard regimens) [FDA]."], paed: ["≥ 40 kg [FDA]."] },
  adult: [["HIV-1", "1 tablet twice daily with or without food [FDA]."], ["Before starting", "Screen for HLA-B*5701 [FDA]."]],
  paed: { tiers: ["≥ 40 kg: adult dose; < 40 kg not recommended [FDA]."], transition: "Same from 40 kg.", calcNote: "Fixed tablet; no calculator." },
  adj: { renal: "Not recommended if CrCl < 50 [FDA].", hepatic: "Not recommended in mild; contraindicated in moderate–severe impairment [FDA]." },
  tox: { human: "Not described [NEP].", animal: LD, manage: "Supportive [UNVERIFIED-KNOWLEDGE]." },
  contra: ["HLA-B*5701 positive [FDA].", "Prior hypersensitivity to abacavir, lamivudine or zidovudine [FDA].", "Moderate or severe hepatic impairment [FDA]."],
  ae: { common: ["Nausea, headache, malaise/fatigue, vomiting, diarrhoea [UNVERIFIED-KNOWLEDGE]."], serious: ["Abacavir hypersensitivity (can be fatal) [FDA]", "Anaemia/neutropenia; myopathy (zidovudine) [FDA]", "Lactic acidosis, hepatomegaly; hepatitis B flares [FDA]"] },
  monitor: ["CBC, liver tests, HIV RNA; HBV status [FDA]."],
  local: notBT(),
  calc: [],
  sources: [FDA("Abacavir, lamivudine and zidovudine tablets (generic of TRIZIVIR) — Lupin", "f5f7c0d9-a247-4308-8269-32accc490ea6", "2023-10-31"), NEML_SRC],
  dose: { tagline: "Triple-NRTI tablet (ABC 300 + 3TC 150 + ZDV 300) — 1 tablet twice daily; HLA-B*5701 negative only.",
    boxedTitle: "Hypersensitivity reactions, haematologic toxicity, myopathy, lactic acidosis/hepatomegaly and exacerbations of hepatitis B", boxed: "Hypersensitivity Reactions Serious and sometimes fatal hypersensitivity reactions have occurred with abacavir-containing products. Hypersensitivity to abacavir is a multi-organ clinical syndrome. Patients who carry the HLA-B*5701 allele are at a higher risk of experiencing a hypersensitivity reaction to abacavir. Abacavir, lamivudine and zidovudine tablets are contraindicated in patients with a prior hypersensitivity reaction to abacavir and in HLA-B*5701-positive patients. Discontinue abacavir, lamivudine and zidovudine tablets as soon as a hypersensitivity reaction is suspected. Regardless of HLA-B*5701 status, permanently discontinue abacavir, lamivudine and zidovudine tablets if hypersensitivity cannot be ruled out, even when other diagnoses are possible. Following a hypersensitivity reaction to abacavir, lamivudine and zidovudine tablets NEVER restart abacavir, lamivudine and zidovudine tablets or any other abacavir-containing product. Hematologic Toxicity Hematologic toxicity, including neutropenia and anemia, has been associated with the use of zidovudine, a component of abacavir, lamivudine and zidovudine tablets. Myopathy Symptomatic myopathy associated with prolonged use of zidovudine. Lactic Acidosis and Severe Hepatomegaly with Steatosis Lactic acidosis and severe hepatomegaly with steatosis, including fatal cases, have been reported with the use of nucleoside analogues, including abacavir, lamivudine, and zidovudine (components of abacavir, lamivudine and zidovudine tablets). Suspend treatment if clinical or laboratory findings suggestive of lactic acidosis or pronounced hepatotoxicity occur. Exacerbations of Hepatitis B Severe acute exacerbations of hepatitis B have been reported in patients who are co-infected with hepatitis B virus (HBV) and human immunodeficiency virus (HIV-1) and have discontinued lamivudine, a component of abacavir, lamivudine and zidovudine tablets. Monitor hepatic function closely in these patients and, if appropriate, initiate anti-hepatitis B treatment. Hypersensitivity Reactions Serious and sometimes fatal hypersensitivity reactions, with multiple organ involvement, have occurred with abacavir, a component of abacavir, lamivudine and zidovudine tablets. Patients who carry the HLA-B*5701 allele are at a higher risk of a hypersensitivity reaction to abacavir; although, hypersensitivity reactions have occurred in patients who do not carry the HLA-B*5701 allele. Abacavir, lamivudine and zidovudine tablets are contraindicated in patients with a prior hypersensitivity reaction to abacavir and in HLA-B*5701-positive patients. All patients should be screened for the HLA-B*5701 allele prior to initiating therapy with abacavir, lamivudine and zidovudine tablets or reinitiation of therapy with abacavir, lamivudine and zidovudine tablets, unless patients have a previously documented HLA-B*5701 allele assessment. Discontinue abacavir, lamivudine and zidovudine tablets immediately if a hypersensitivity reaction is suspected, regardless of HLA-B*5701 status and even when other diagnoses are possible. Following a hypersensitivity reaction to abacavir, lamivudine and zidovudine tablets, NEVER restart abacavir, lamivudine and zidovudine tablets or any other abacavir-containing product because more severe symptoms, including death, can occur within hours. Similar severe reactions have also occurred rarely following the reintroduction of abacavir-containing products in patients who have no history of abacavir hypersensitivity. Hematologic Toxicity Zidovudine, a component of abacavir, lamivudine and zidovudine tablets, has been associated with hematologic toxicity, including neutropenia and severe anemia, particularly in patients with advanced Human Immunodeficiency Virus (HIV-1) disease. Myopathy Prolonged use of zidovudine has been associated with symptomatic myopathy. Lactic Acidosis and Severe Hepatomegaly with Steatosis Lactic acidosis and severe hepatomegaly with steatosis, including fatal cases, have been reported with the use of nucleoside analogues, including abacavir, lamivudine, and zidovudine (components of abacavir, lamivudine and zidovudine tablets). Discontinue abacavir, lamivudine and zidovudine tablets if clinical or laboratory findings suggestive of lactic acidosis or pronounced hepatotoxicity occur. Exacerbations of Hepatitis B Severe acute exacerbations of hepatitis B have been reported in patients who are co-infected with hepatitis B virus (HBV) and HIV-1 and have discontinued lamivudine, a component of abacavir, lamivudine and zidovudine tablets. Hepatic function should be monitored closely with both clinical and laboratory follow-up for at least several months in patients who discontinue abacavir, lamivudine and zidovudine tablets and are co-infected with HIV-1 and HBV. If appropriate, initiation of anti-hepatitis B therapy may be warranted. [FDA]",
    adult: [{ ind: "HIV-1", text: "1 tablet BD." }],
    child: [{ ind: "≥ 40 kg", text: "As adults." }] }
});

FDB_M("bismuth-metronidazole-tetracycline", {
  inn: "Bismuth subcitrate potassium + metronidazole + tetracycline", atc: "A02BD08", cls: "H. pylori bismuth quadruple therapy (with a PPI)", risk: "Standard",
  linked: ["metronidazole", "tetracycline", "omeprazole", "omeprazole-amoxicillin-rifabutin", "vonoprazan-amoxicillin"],
  forms: ["Capsules: bismuth subcitrate potassium 140 mg + metronidazole 125 mg + tetracycline 125 mg [FDA]."],
  moa: "Bismuth plus two antibiotics; omeprazole added for acid suppression [FDA].",
  pk: ["Four times daily after meals and at bedtime [FDA]."],
  ind: { adult: ["H. pylori with duodenal ulcer disease (active or within 5 years), with omeprazole [FDA]."], paed: ["Not established; tetracycline < 8 years causes tooth discoloration [UNVERIFIED-KNOWLEDGE]."] },
  adult: [["H. pylori eradication", "3 capsules four times daily (after meals and at bedtime) for 10 days, plus omeprazole 20 mg twice daily (after morning and evening meals) [FDA]."], ["Administration", "Swallow whole with a full glass of water; bedtime dose with plenty of fluid [FDA]."]],
  paed: { tiers: ["Not established [UNVERIFIED-KNOWLEDGE]."], transition: "Adults.", calcNote: "Fixed capsules; no calculator." },
  adj: { renal: "Contraindicated in severe renal impairment [FDA].", preg: "Contraindicated in pregnancy [FDA]." },
  tox: { human: "Neurotoxicity (metronidazole), bismuth encephalopathy with prolonged high doses [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "Supportive [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Disulfiram within 2 weeks [FDA].", "Alcohol during and for 3 days after [FDA].", "Cockayne syndrome [FDA].", "Severe renal impairment; pregnancy; hypersensitivity [FDA]."],
  ae: { common: ["Abnormal (dark) stools, diarrhoea, dyspepsia, abdominal pain, nausea, headache, dysgeusia [UNVERIFIED-KNOWLEDGE]."], serious: ["Severe hepatotoxicity in Cockayne syndrome [FDA]", "Encephalopathy, neuropathy, seizures (metronidazole) [FDA]", "Photosensitivity; C. difficile [FDA]"] },
  monitor: ["Test of cure ≥ 4 weeks after [UNVERIFIED-KNOWLEDGE]."],
  local: notBT(),
  calc: [],
  sources: [FDA("PYLERA (bismuth subcitrate potassium, metronidazole, tetracycline HCl) capsules", "5cdacbf5-67be-42eb-bd54-8acc32ea1abc", "2026-06-29"), NEML_SRC],
  dose: { tagline: "Bismuth quadruple therapy — 3 capsules QDS + omeprazole 20 mg BD for 10 days; no alcohol.",
    boxedTitle: "Potential for carcinogenicity", boxed: "Metronidazole has been shown to be carcinogenic in mice and rats. It is unknown whether metronidazole is associated with carcinogenicity in humans. [FDA]",
    adult: [{ ind: "H. pylori with duodenal ulcer", text: "3 capsules QDS + omeprazole 20 mg BD × 10 days." }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("omeprazole-amoxicillin-rifabutin", {
  inn: "Omeprazole + amoxicillin + rifabutin (low-dose)", atc: "A02BD", cls: "H. pylori triple therapy (rifabutin-based)", risk: "Standard",
  linked: ["omeprazole", "amoxicillin", "rifabutin", "bismuth-metronidazole-tetracycline", "vonoprazan-amoxicillin"],
  forms: ["Delayed-release capsules: omeprazole 10 mg + amoxicillin 250 mg + rifabutin 12.5 mg [FDA]."],
  moa: "Acid suppression with two antibiotics [FDA].",
  pk: ["Three times daily with food, ≥ 4 h apart [FDA]."],
  ind: { adult: ["H. pylori infection in adults [FDA]."], paed: ["Not established [UNVERIFIED-KNOWLEDGE]."] },
  adult: [["H. pylori", "4 capsules three times daily with food (each dose = rifabutin 50 mg, amoxicillin 1,000 mg, omeprazole 40 mg) for 14 days; no alcohol [FDA]."]],
  paed: { tiers: ["Not established [UNVERIFIED-KNOWLEDGE]."], transition: "Adults.", calcNote: "Fixed capsules; no calculator." },
  adj: { renal: "Avoid in severe renal impairment [FDA].", hepatic: "Avoid [FDA].", preg: "May cause fetal harm [FDA]." },
  tox: { human: "Not described [NEP].", animal: LD, manage: "Supportive [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Hypersensitivity to omeprazole, amoxicillin/β-lactams, rifabutin/rifamycins [FDA].", "Rilpivirine products, delavirdine, voriconazole [FDA]."],
  ae: { common: ["Diarrhoea, headache, nausea, abdominal pain, rash, dyspepsia, discoloured (orange) urine [UNVERIFIED-KNOWLEDGE]."], serious: ["Anaphylaxis; severe skin reactions [FDA]", "C. difficile; reduced hormonal contraceptive efficacy [FDA]"] },
  monitor: ["Test of cure [UNVERIFIED-KNOWLEDGE]."],
  local: notBT(),
  calc: [],
  sources: [FDA("TALICIA (omeprazole magnesium, amoxicillin, rifabutin) DR capsules — RedHill", "68c4e9dc-dbcf-4151-b6f7-5e4b9922b76f", "2025-12-23"), NEML_SRC],
  dose: { tagline: "Rifabutin-based H. pylori triple therapy — 4 capsules TDS with food for 14 days.",
    adult: [{ ind: "H. pylori", text: "4 capsules TDS × 14 days." }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("vonoprazan-amoxicillin", {
  inn: "Vonoprazan + amoxicillin (± clarithromycin), co-packaged", atc: "A02BD", cls: "H. pylori regimen with a potassium-competitive acid blocker", risk: "Standard",
  linked: ["vonoprazan", "amoxicillin", "clarithromycin", "omeprazole-amoxicillin-rifabutin"],
  forms: ["Dual pak: vonoprazan 20 mg tablets + amoxicillin 500 mg capsules [FDA].", "Triple pak: adds clarithromycin 500 mg tablets [FDA]."],
  moa: "Potassium-competitive acid blockade with antibiotics [FDA].",
  pk: ["14-day course [FDA]."],
  ind: { adult: ["H. pylori infection in adults (dual or triple pak) [FDA]."], paed: ["Not established [UNVERIFIED-KNOWLEDGE]."] },
  adult: [["Dual pak", "Vonoprazan 20 mg twice daily + amoxicillin 1,000 mg three times daily (morning, mid-day, evening) for 14 days [FDA]."], ["Triple pak", "Vonoprazan 20 mg + amoxicillin 1,000 mg + clarithromycin 500 mg, each twice daily (12 h apart) for 14 days [FDA]."]],
  paed: { tiers: ["Not established [UNVERIFIED-KNOWLEDGE]."], transition: "Adults.", calcNote: "Fixed pack; no calculator." },
  adj: { renal: "Not recommended in severe renal impairment [FDA].", hepatic: "Not recommended in moderate–severe impairment [FDA]." },
  tox: { human: "Not described [NEP].", animal: LD, manage: "Supportive [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Hypersensitivity to vonoprazan, amoxicillin/β-lactams, or clarithromycin/macrolides (triple) [FDA].", "Rilpivirine products [FDA].", "Triple pak: drugs contraindicated with clarithromycin (e.g. pimozide, ergots, lomitapide, some statins) [UNVERIFIED-KNOWLEDGE]."],
  ae: { common: ["Dysgeusia, diarrhoea, headache, abdominal pain, vulvovaginal infection [UNVERIFIED-KNOWLEDGE]."], serious: ["Anaphylaxis; severe skin reactions [FDA]", "C. difficile; QT effects with clarithromycin [FDA]"] },
  monitor: ["Test of cure [UNVERIFIED-KNOWLEDGE]."],
  local: notBT(),
  calc: [],
  sources: [FDA("VOQUEZNA DUAL PAK / TRIPLE PAK (vonoprazan, amoxicillin ± clarithromycin) — Phathom", "0cb2ee04-8581-46c8-a781-7be170ab5c86", "2026-07-16"), NEML_SRC],
  dose: { tagline: "Vonoprazan-based H. pylori therapy — dual (V 20 mg BD + amoxicillin 1 g TDS) or triple (+ clarithromycin 500 mg BD), 14 days.",
    adult: [{ ind: "H. pylori", text: "Dual or triple pak × 14 days." }],
    child: [{ ind: "—", text: "Not established." }] }
});

/*NEXT*/
})();
