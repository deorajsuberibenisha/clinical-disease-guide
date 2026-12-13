/* Clinical Disease Guide — Drug monograph database, batch CU-143 (13 Dec 2026): see FDB_M records below — artemisinin-based combinations and SMC co-pack (WHO malaria guidelines).
   Sources: current FDA labels (DailyMed set IDs) and WHO guidance where no FDA label exists; shown in the A–Z via fdbExtra.
   Same rules as js/fdb-a2.js. Uses FDB_M from js/fdb-a2.js (must load after it). */
(function () { // CU-143 scope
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

const WHO_MAL = ["WHO-MAL", "WHO guidelines for malaria — World Health Organization, 10 September 2026", "https://iris.who.int/handle/10665/387504"];
const BT_HIV = ["BT-HIV", "National Guidelines on Treatment and Management of HIV & AIDS 2024 — Ministry of Health, Bhutan", ""];
const BT_TB = ["BT-TB", "Integrated National Guidelines for Management of TB in Bhutan, 8th ed. (March 2024 update) and National Guidelines for Management of Pediatric TB, 2024 update — NTCP, Ministry of Health", ""];
const NOFDA = "No current US FDA label; WHO and Bhutan sources used.";
const OTC = "OTC monograph product — label 'Drug Facts'; many brands.";

FDB_M("sulfadoxine-pyrimethamine-amodiaquine", {
  inn: "Sulfadoxine-pyrimethamine + amodiaquine co-blister (SPAQ) for seasonal malaria chemoprevention", atc: "P01BD51", cls: "Antimalarial chemoprevention combination", risk: "Moderate",
  linked: ["sulfadoxine-pyrimethamine", "amodiaquine", "artesunate-amodiaquine"],
  forms: ["Co-blistered dispersible tablets: SP 250/12.5 mg × 1 + amodiaquine 76.5 mg × 3 (infants), or SP 500/25 mg × 1 + amodiaquine 153 mg × 3 (children) [UNVERIFIED-KNOWLEDGE].", NOFDA],
  moa: "Two long-acting blood schizontocides with different targets (antifolate + 4-aminoquinoline) give monthly protection [UNVERIFIED-KNOWLEDGE].",
  pk: ["Monthly cycles in the transmission season [WHO-MAL]."],
  ind: { adult: ["Not for adults."], paed: ["Seasonal malaria chemoprevention (SMC) in children in areas of seasonal transmission (mainly Sahel Africa) [WHO-MAL]."] },
  adult: [["Adults", "Not used [UNVERIFIED-KNOWLEDGE]."]],
  paed: { tiers: ["3–11 months: day 1 SP 250/12.5 mg + amodiaquine 76.5 mg; days 2 and 3 amodiaquine 76.5 mg [UNVERIFIED-KNOWLEDGE].", "12–59 months: day 1 SP 500/25 mg + amodiaquine 153 mg; days 2 and 3 amodiaquine 153 mg [UNVERIFIED-KNOWLEDGE].", "Monthly cycles (usually 4–5) during the rainy season [WHO-MAL]."], transition: "Age-based packs.", calcNote: "Age-band packs; no calculator." },
  adj: { other: "Not with co-trimoxazole prophylaxis (sulfa) [WHO-MAL]. Avoid with zidovudine or efavirenz (amodiaquine — neutropenia, hepatotoxicity) [WHO-MAL]." },
  tox: { human: "Vomiting; amodiaquine extrapyramidal reactions; neutropenia [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "Supportive [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Sulfonamide allergy [WHO-MAL].", "Co-trimoxazole or other sulfa drug [WHO-MAL].", "Acute febrile illness (test and treat instead) [UNVERIFIED-KNOWLEDGE]."],
  ae: { common: ["Vomiting (repeat dose if within 30 min) [UNVERIFIED-KNOWLEDGE]."], serious: ["Severe skin reactions (SP) [UNVERIFIED-KNOWLEDGE]", "Neutropenia, hepatitis (amodiaquine) [WHO-MAL]"] },
  monitor: ["Programme pharmacovigilance [WHO-MAL]."],
  local: notBT("Not relevant to Bhutan's malaria epidemiology [UNVERIFIED-KNOWLEDGE]."),
  calc: [],
  sources: [WHO_MAL, NEML_SRC],
  dose: { tagline: "SPAQ (SMC) — SP + amodiaquine day 1, amodiaquine days 2–3, monthly in the rainy season (3–59 months).",
    adult: [{ ind: "Adults", text: "Not used." }],
    child: [{ ind: "3–11 months", text: "SP 250/12.5 + AQ 76.5 mg day 1; AQ 76.5 mg days 2–3." }, { ind: "12–59 months", text: "SP 500/25 + AQ 153 mg day 1; AQ 153 mg days 2–3." }] }
});

FDB_M("artesunate-amodiaquine", {
  inn: "Artesunate + amodiaquine fixed-dose combination (ASAQ)", atc: "P01BF03", cls: "Artemisinin-based combination therapy (ACT)", risk: "Moderate",
  linked: ["artesunate", "amodiaquine", "artemether", "dihydroartemisinin-piperaquine"],
  forms: ["FDC tablets artesunate + amodiaquine 25/67.5, 50/135, 100/270 mg [WHO-MAL].", NOFDA],
  moa: "Artesunate rapidly clears parasites; amodiaquine (via desethylamodiaquine) removes the rest [WHO-MAL].",
  pk: ["Once daily for 3 days; no dose change in 2nd/3rd trimester or by age [WHO-MAL]."],
  ind: { adult: ["Uncomplicated P. falciparum malaria [WHO-MAL].", "Blood-stage P. vivax where an ACT is used [UNVERIFIED-KNOWLEDGE]."], paed: ["All ages by weight [WHO-MAL]."] },
  adult: [["Uncomplicated falciparum", "Target artesunate 4 (2–10) mg/kg/day + amodiaquine 10 (7.5–15) mg/kg/day once daily × 3 days; ≥ 36 kg: 200 + 540 mg daily × 3 days [WHO-MAL]."]],
  paed: { tiers: ["< 9 kg: 25 + 67.5 mg daily × 3 [WHO-MAL].", "9–< 18 kg: 50 + 135 mg [WHO-MAL].", "18–< 36 kg: 100 + 270 mg [WHO-MAL].", "≥ 36 kg: 200 + 540 mg [WHO-MAL]."], transition: "Weight bands.", calcNote: "WHO weight-band table." },
  adj: { hepatic: "Avoid in hepatic impairment [UNVERIFIED-KNOWLEDGE].", other: "Avoid with zidovudine, efavirenz or co-trimoxazole unless no other ACT (neutropenia, hepatotoxicity) [WHO-MAL]. Underweight children: monitor response [WHO-MAL]." },
  tox: { human: "Neutropenia, hepatotoxicity; extrapyramidal reactions [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "Supportive [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Hypersensitivity; hepatic impairment; history of amodiaquine-induced blood or liver toxicity [UNVERIFIED-KNOWLEDGE].", "First trimester: artemether-lumefantrine preferred; other ACTs only if unavailable [UNVERIFIED-KNOWLEDGE]."],
  ae: { common: ["Nausea, vomiting, abdominal pain, anorexia, weakness, somnolence [UNVERIFIED-KNOWLEDGE]."], serious: ["Severe neutropenia (esp. HIV on zidovudine/co-trimoxazole) [WHO-MAL]", "Hepatotoxicity with efavirenz [WHO-MAL]"] },
  monitor: ["Clinical response day 3; FBC/LFT if risk factors [UNVERIFIED-KNOWLEDGE]."],
  local: notBT("The NEML lists artemether + lumefantrine as the ACT [BT-NEML]."),
  calc: [],
  sources: [WHO_MAL, NEML_SRC],
  dose: { tagline: "ASAQ — once daily × 3 days by weight: < 9 kg 25/67.5; 9–17 kg 50/135; 18–35 kg 100/270; ≥ 36 kg 200/540 mg.",
    adult: [{ ind: "Uncomplicated falciparum", text: "≥ 36 kg: 200 + 540 mg daily × 3 days." }],
    child: [{ ind: "By weight", text: "< 9 kg 25/67.5; 9–17 kg 50/135; 18–35 kg 100/270 mg daily × 3." }] }
});

FDB_M("artesunate-mefloquine", {
  inn: "Artesunate + mefloquine fixed-dose combination (ASMQ)", atc: "P01BF02", cls: "Artemisinin-based combination therapy (ACT)", risk: "Moderate",
  linked: ["artesunate", "mefloquine", "artesunate-amodiaquine", "dihydroartemisinin-piperaquine"],
  forms: ["FDC tablets: paediatric artesunate 25 mg + mefloquine HCl 55 mg (= 50 mg base); adult 100 mg + 220 mg (= 200 mg base) [WHO-MAL].", NOFDA],
  moa: "Rapid artemisinin parasite clearance plus long-acting mefloquine [WHO-MAL].",
  pk: ["Splitting mefloquine over 3 days reduces vomiting and improves absorption [WHO-MAL]."],
  ind: { adult: ["Uncomplicated P. falciparum malaria [WHO-MAL]."], paed: ["By weight [WHO-MAL]."] },
  adult: [["Uncomplicated falciparum", "Target artesunate 4 (2–10) mg/kg/day + mefloquine 8.3 (7–11) mg/kg/day once daily × 3 days; ≥ 30 kg: 200 + 440 mg daily × 3 days [WHO-MAL]."]],
  paed: { tiers: ["< 9 kg: 25 + 55 mg daily × 3 [WHO-MAL].", "9–< 18 kg: 50 + 110 mg [WHO-MAL].", "18–< 30 kg: 100 + 220 mg [WHO-MAL].", "≥ 30 kg: 200 + 440 mg [WHO-MAL]."], transition: "Weight bands.", calcNote: "WHO weight-band table." },
  adj: { other: "Rifampicin lowers mefloquine exposure — follow up for failure [WHO-MAL]. QT-prolonging drugs: caution [WHO-MAL]." },
  tox: { human: "Neuropsychiatric effects; QT prolongation [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "Supportive; ECG [UNVERIFIED-KNOWLEDGE]." },
  contra: ["History of neuropsychiatric disease or seizures (mefloquine) [UNVERIFIED-KNOWLEDGE].", "Mefloquine treatment in the previous 2 months (neuropsychiatric risk) [UNVERIFIED-KNOWLEDGE]."],
  ae: { common: ["Nausea, vomiting, dizziness, dysphoria, sleep disturbance [WHO-MAL]."], serious: ["Neuropsychiatric reactions (rare) [UNVERIFIED-KNOWLEDGE]", "QT prolongation [WHO-MAL]"] },
  monitor: ["Response; mood/sleep symptoms [UNVERIFIED-KNOWLEDGE]."],
  local: notBT("The NEML lists artemether + lumefantrine (the ACT used in Bhutan) [BT-NEML]."),
  calc: [],
  sources: [WHO_MAL, NEML_SRC],
  dose: { tagline: "ASMQ — once daily × 3 days: < 9 kg 25/55; 9–17 kg 50/110; 18–29 kg 100/220; ≥ 30 kg 200/440 mg.",
    adult: [{ ind: "Uncomplicated falciparum", text: "≥ 30 kg: 200 + 440 mg daily × 3 days." }],
    child: [{ ind: "By weight", text: "< 9 kg 25/55; 9–17 kg 50/110; 18–29 kg 100/220 mg daily × 3." }] }
});

FDB_M("dihydroartemisinin-piperaquine", {
  inn: "Dihydroartemisinin + piperaquine fixed-dose combination (DHA-PPQ)", atc: "P01BF05", cls: "Artemisinin-based combination therapy (ACT)", risk: "Moderate",
  linked: ["artesunate", "artemether", "artesunate-amodiaquine", "primaquine"],
  forms: ["FDC tablets dihydroartemisinin + piperaquine 40/320 mg and paediatric 20/160 mg [WHO-MAL].", NOFDA],
  moa: "Rapid artemisinin parasite clearance; piperaquine (bisquinoline) has a long half-life giving post-treatment prophylaxis [WHO-MAL].",
  pk: ["Avoid high-fat meals (raise piperaquine levels and QT effect); normal meals fine [WHO-MAL]."],
  ind: { adult: ["Uncomplicated P. falciparum malaria [WHO-MAL].", "Blood-stage P. vivax [UNVERIFIED-KNOWLEDGE].", "Chemoprevention options (e.g. IPTp in some settings) [WHO-MAL]."], paed: ["By weight; higher mg/kg if < 25 kg [WHO-MAL]."] },
  adult: [["Uncomplicated falciparum", "Target DHA 4 (2–10) mg/kg/day + PPQ 18 (16–27) mg/kg/day once daily × 3 days. 36–< 60 kg: 120/960 mg; 60–< 80 kg: 160/1280 mg; ≥ 80 kg: 200/1600 mg daily × 3 [WHO-MAL]."]],
  paed: { tiers: ["< 8 kg: 20/160 mg daily × 3 [WHO-MAL].", "8–< 11 kg: 30/240 mg [WHO-MAL].", "11–< 17 kg: 40/320 mg [WHO-MAL].", "17–< 25 kg: 60/480 mg [WHO-MAL].", "25–< 36 kg: 80/640 mg [WHO-MAL].", "< 25 kg: at least 2.5 mg/kg DHA + 20 mg/kg PPQ per day [WHO-MAL]."], transition: "Weight bands continue to adults.", calcNote: "WHO weight-band table." },
  adj: { other: "Avoid in congenital long QT, QT-prolonging conditions or drugs; ECG not routinely needed [WHO-MAL]. Malnourished children: monitor response [WHO-MAL]." },
  tox: { human: "QT prolongation (similar to chloroquine) [WHO-MAL].", animal: LD, manage: "ECG monitoring; supportive [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Congenital QT prolongation; clinical conditions or drugs that prolong QT [WHO-MAL]."],
  ae: { common: ["Headache, dizziness, GI upset, anorexia [UNVERIFIED-KNOWLEDGE]."], serious: ["QT prolongation (no cardiotoxicity seen in large trials) [WHO-MAL]"] },
  monitor: ["Response; ECG only if risk factors [WHO-MAL]."],
  local: notBT("The NEML lists artemether + lumefantrine as the ACT [BT-NEML]."),
  calc: [],
  sources: [WHO_MAL, NEML_SRC],
  dose: { tagline: "DHA-PPQ — once daily × 3 days by weight (e.g. 36–59 kg 120/960 mg; 60–79 kg 160/1280 mg); avoid fatty meals.",
    adult: [{ ind: "Uncomplicated falciparum", text: "36–59 kg 120/960; 60–79 kg 160/1280; ≥ 80 kg 200/1600 mg daily × 3." }],
    child: [{ ind: "By weight", text: "< 8 kg 20/160; 8–10 kg 30/240; 11–16 kg 40/320; 17–24 kg 60/480; 25–35 kg 80/640 mg daily × 3." }] }
});

FDB_M("artesunate-pyronaridine", {
  inn: "Artesunate + pyronaridine fixed-dose combination (ASPY; Pyramax)", atc: "P01BF06", cls: "Artemisinin-based combination therapy (ACT)", risk: "Moderate",
  linked: ["artesunate", "artesunate-amodiaquine", "dihydroartemisinin-piperaquine"],
  forms: ["Tablets artesunate 60 mg + pyronaridine tetraphosphate 180 mg; granules 20/60 mg per sachet [UNVERIFIED-KNOWLEDGE].", NOFDA],
  moa: "Artesunate plus pyronaridine (Mannich-base schizontocide) [UNVERIFIED-KNOWLEDGE].",
  pk: ["Once daily for 3 days, with or without food [UNVERIFIED-KNOWLEDGE]."],
  ind: { adult: ["Uncomplicated P. falciparum malaria — WHO-recommended ACT option (2022) [WHO-MAL]."], paed: ["From 5 kg (granules) [UNVERIFIED-KNOWLEDGE]."] },
  adult: [["Uncomplicated falciparum", "Tablets once daily × 3 days: 20–< 24 kg 1; 24–< 45 kg 2; 45–< 65 kg 3; ≥ 65 kg 4 tablets [UNVERIFIED-KNOWLEDGE]."]],
  paed: { tiers: ["Granules once daily × 3 days: 5–< 8 kg 1 sachet; 8–< 15 kg 2; 15–< 20 kg 3 [UNVERIFIED-KNOWLEDGE]."], transition: "Tablets from 20 kg.", calcNote: "Weight bands; confirm with the product leaflet." },
  adj: { hepatic: "Avoid in known (clinically apparent) liver disease — transaminase rises [WHO-MAL].", other: "First trimester: not recommended (no data) [WHO-MAL]." },
  tox: { human: "Raised AST/ALT [WHO-MAL].", animal: LD, manage: "Supportive [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Known liver disease [WHO-MAL].", "First trimester of pregnancy [WHO-MAL]."],
  ae: { common: ["Headache, vomiting, abdominal pain, mild transaminase rises [WHO-MAL]."], serious: ["Hepatotoxicity (rare; rises usually asymptomatic and reversible) [WHO-MAL]"] },
  monitor: ["LFTs if symptoms; strengthen pharmacovigilance [WHO-MAL]."],
  local: notBT("The NEML lists artemether + lumefantrine as the ACT [BT-NEML]."),
  calc: [],
  sources: [WHO_MAL, NEML_SRC],
  dose: { tagline: "ASPY — once daily × 3 days by weight (tablets 60/180 mg: 24–44 kg 2, 45–64 kg 3, ≥ 65 kg 4).",
    adult: [{ ind: "Uncomplicated falciparum", text: "45–64 kg 3 tablets; ≥ 65 kg 4 tablets daily × 3." }],
    child: [{ ind: "5–19 kg (granules)", text: "1–3 sachets daily × 3 by weight." }] }
});

/*NEXT*/
})();
