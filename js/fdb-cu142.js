/* Clinical Disease Guide — Drug monograph database, batch CU-142 (13 Dec 2026): see FDB_M records below — OTC analgesic, dental, antacid and first-aid products; sulfadoxine-pyrimethamine.
   Sources: current FDA labels (DailyMed set IDs) and WHO guidance where no FDA label exists; shown in the A–Z via fdbExtra.
   Same rules as js/fdb-a2.js. Uses FDB_M from js/fdb-a2.js (must load after it). */
(function () { // CU-142 scope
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

FDB_M("paracetamol-caffeine-mepyramine", {
  inn: "Paracetamol 500 mg + caffeine 60 mg + mepyramine (pyrilamine) 15 mg (Midol Complete-type)", atc: "N02BE51", cls: "Analgesic + methylxanthine + antihistamine (OTC)", risk: "Standard",
  linked: ["paracetamol", "caffeine", "mepyramine", "paracetamol-pamabrom-mepyramine", "paracetamol-caffeine"],
  forms: ["Caplets: paracetamol 500 mg + caffeine 60 mg + pyrilamine maleate 15 mg [FDA]."],
  moa: "Paracetamol analgesia; caffeine mild diuretic/analgesic adjuvant; mepyramine H1 blocker [UNVERIFIED-KNOWLEDGE].",
  pk: ["Every 6 h [FDA]."],
  ind: { adult: ["Menstrual symptoms: bloating, headache, water-weight gain, cramps, backache, muscle aches, fatigue [FDA]."], paed: ["From 12 years; < 12 ask a doctor [FDA]."] },
  adult: [["Menstrual symptoms (≥ 12 years)", "2 caplets with water every 6 h as needed; max 6 caplets/day [FDA]."]],
  paed: { tiers: ["< 12 years: ask a doctor [FDA]."], transition: "Adult dose from 12 years.", calcNote: "Fixed dose; no calculator." },
  adj: { hepatic: "Liver disease or ≥ 3 drinks/day: ask a doctor [FDA].", other: "Limit other caffeine (nervousness, insomnia, palpitations) [UNVERIFIED-KNOWLEDGE]." },
  tox: { human: "Paracetamol hepatotoxicity [FDA].", animal: LD, manage: "Acetylcysteine according to paracetamol level [UNVERIFIED-KNOWLEDGE]." },
  contra: ["With any other paracetamol-containing drug [FDA].", "Previous allergy to any ingredient [FDA]."],
  ae: { common: ["Drowsiness or nervousness, insomnia [UNVERIFIED-KNOWLEDGE]."], serious: ["Severe liver damage > 4 g/day paracetamol [FDA]", "Severe skin reactions [FDA]"] },
  monitor: ["Total daily paracetamol [FDA]."],
  local: notBT(),
  calc: [],
  sources: [FDA("Menstrual Complete caplets (acetaminophen 500 mg, caffeine 60 mg, pyrilamine maleate 15 mg) — OTC", "860c4e94-1d1a-4f74-a14a-35f86f4523c4", "2026-12-07"), NEML_SRC],
  dose: { tagline: "Paracetamol/caffeine/mepyramine — 2 caplets every 6 h; max 6/day (≥ 12 years).",
    adult: [{ ind: "Menstrual symptoms", text: "2 caplets every 6 h; max 6/day." }],
    child: [{ ind: "< 12 years", text: "Ask a doctor." }] }
});

FDB_M("sodium-fluoride-potassium-nitrate", {
  inn: "Potassium nitrate 5% + sodium fluoride 0.24% toothpaste (sensitivity toothpaste)", atc: "A01AA51", cls: "Dentine desensitiser + anticaries (OTC)", risk: "Standard",
  linked: ["sodium-fluoride", "stannous-fluoride", "sodium-monofluorophosphate"],
  forms: ["Toothpaste: potassium nitrate 5% w/w + sodium fluoride 0.24% w/w (≈ 1100 ppm fluoride) [FDA]."],
  moa: "Potassium ions depolarise intradental nerves, reducing sensitivity; fluoride strengthens enamel [UNVERIFIED-KNOWLEDGE].",
  pk: ["Topical, not swallowed [UNVERIFIED-KNOWLEDGE]."],
  ind: { adult: ["Prevention of dental caries and reduction of painful tooth sensitivity to cold, heat, acids, sweets or contact [FDA]."], paed: ["From 12 years; younger children consult a dentist [FDA]."] },
  adult: [["Sensitive teeth (≥ 12 years)", "At least a 1-inch strip on a soft brush; brush thoroughly ≥ 1 min twice daily, covering sensitive areas [FDA]. Do not use > 4 weeks unless advised by a dentist [FDA]."]],
  paed: { tiers: ["< 12 years: consult a dentist or doctor [FDA]."], transition: "Adult use from 12 years.", calcNote: "Topical; no calculator." },
  adj: { other: "Sensitive teeth may signal disease — see a dentist if persistent [FDA]." },
  tox: { human: "Fluoride toxicity if large amounts swallowed by a child (GI upset) [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "Milk/calcium; poison-centre advice [UNVERIFIED-KNOWLEDGE]." },
  contra: ["None listed [FDA]."],
  ae: { common: ["Rare gum irritation [UNVERIFIED-KNOWLEDGE]."], serious: [] },
  monitor: ["Dental review if sensitivity persists or worsens [FDA]."],
  local: notBT(),
  calc: [],
  sources: [FDA("Sensitivity relief toothpaste (potassium nitrate 5%, sodium fluoride 0.24%) — OTC", "5d30c3be-9c23-799e-e063-6294a90a8291", "2026-11-04"), NEML_SRC],
  dose: { tagline: "Potassium nitrate 5% / NaF toothpaste — brush ≥ 1 min twice daily; see a dentist if > 4 weeks.",
    adult: [{ ind: "Sensitive teeth", text: "Brush twice daily." }],
    child: [{ ind: "< 12 years", text: "Ask a dentist." }] }
});

FDB_M("aluminium-hydroxide-magnesium-carbonate", {
  inn: "Aluminium hydroxide 160 mg + magnesium carbonate 105 mg chewable (Gaviscon-type antacid)", atc: "A02AD01", cls: "Antacid (OTC)", risk: "Standard",
  linked: ["aluminium-hydroxide", "magnesium-carbonate", "aluminium-magnesium-hydroxide-simethicone", "calcium-carbonate"],
  forms: ["Chewable tablets: aluminium hydroxide 160 mg + magnesium carbonate 105 mg (some with alginic acid) [FDA]."],
  moa: "Neutralises gastric acid; aluminium (constipating) and magnesium (laxative) balance each other [UNVERIFIED-KNOWLEDGE].",
  pk: ["After meals and at bedtime [FDA]."],
  ind: { adult: ["Acid indigestion, heartburn, sour stomach and related upset stomach [FDA]."], paed: ["Not stated [UNVERIFIED-KNOWLEDGE]."] },
  adult: [["Heartburn / indigestion", "Chew 2–4 tablets 4 times daily (after meals and at bedtime), followed by half a glass of water; max 16 tablets/24 h; max dose not > 2 weeks [FDA]."]],
  paed: { tiers: ["Children: ask a doctor [UNVERIFIED-KNOWLEDGE]."], transition: "Adults.", calcNote: "Fixed dose; no calculator." },
  adj: { renal: "Kidney disease: avoid regular use (aluminium and magnesium accumulate) [UNVERIFIED-KNOWLEDGE].", other: "Sodium-restricted diet: ask first [FDA]. Separate from other drugs by 2 h (tetracyclines, quinolones, iron, levothyroxine) [UNVERIFIED-KNOWLEDGE]." },
  tox: { human: "Hypermagnesaemia in renal failure; aluminium accumulation [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "Stop; supportive [UNVERIFIED-KNOWLEDGE]." },
  contra: ["None listed; ask a doctor if on prescription drugs (interactions) [FDA]."],
  ae: { common: ["Constipation or diarrhoea [UNVERIFIED-KNOWLEDGE]."], serious: [] },
  monitor: ["See a doctor if symptoms need the maximum dose > 2 weeks [FDA]."],
  local: notBT("The NEML lists aluminium hydroxide and magnesium preparations separately [BT-NEML]."),
  calc: [],
  sources: [FDA("Extra strength antacid (aluminum hydroxide 160 mg, magnesium carbonate 105 mg) chewable — OTC", "448d1c72-2308-4041-8ba6-dd1e0802cc47", "2026-12-02"), NEML_SRC],
  dose: { tagline: "Aluminium hydroxide/magnesium carbonate — chew 2–4 tablets 4 times daily; max 16/day, ≤ 2 weeks at max.",
    adult: [{ ind: "Heartburn", text: "2–4 tablets 4×/day; max 16/day." }],
    child: [{ ind: "Children", text: "Ask a doctor." }] }
});

FDB_M("lidocaine-benzalkonium", {
  inn: "Lidocaine 0.5–4% + benzalkonium chloride 0.13% first-aid cream/spray", atc: "D04AB51", cls: "Topical anaesthetic + antiseptic (OTC)", risk: "Standard",
  linked: ["lidocaine", "benzalkonium", "chlorhexidine"],
  forms: ["Cream/spray: e.g. lidocaine HCl 0.5% + benzalkonium chloride 0.13% (sprays often lidocaine 2–2.5%) [FDA]."],
  moa: "Surface anaesthesia plus quaternary-ammonium antiseptic [UNVERIFIED-KNOWLEDGE].",
  pk: ["Topical [FDA]."],
  ind: { adult: ["First aid to help prevent infection and relieve pain/itch of minor cuts, scrapes and burns [FDA]."], paed: ["< 2 years: consult a doctor [FDA]."] },
  adult: [["Minor wounds", "Clean the area; apply a small amount 1–3 times daily [FDA]."]],
  paed: { tiers: ["≥ 2 years: as adults [UNVERIFIED-KNOWLEDGE].", "< 2 years: consult a doctor [FDA]."], transition: "Same.", calcNote: "Topical; no calculator." },
  adj: { other: "Not on large areas, raw or blistered skin, or in large quantities [FDA]." },
  tox: { human: "Lidocaine toxicity / methaemoglobinaemia with large raw areas [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "Supportive [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Eyes; large areas; large quantities on raw/blistered skin [FDA].", "Allergy to ingredients [FDA].", "Deep puncture wounds, animal bites, serious burns [FDA]."],
  ae: { common: ["Stinging [UNVERIFIED-KNOWLEDGE]."], serious: ["Contact allergy [UNVERIFIED-KNOWLEDGE]"] },
  monitor: ["Doctor if worse or lasting > 7 days [FDA]."],
  local: notBT(),
  calc: [],
  sources: [FDA("First aid/burn cream (benzalkonium chloride 0.13%, lidocaine HCl 0.5%) — OTC", "5cc8418f-a285-4240-e063-6394a90a7bf3", "2026-10-01"), NEML_SRC],
  dose: { tagline: "Lidocaine/benzalkonium first-aid cream — small amount 1–3 times daily on minor cuts, scrapes, burns.",
    adult: [{ ind: "Minor wounds", text: "1–3 times daily." }],
    child: [{ ind: "< 2 years", text: "Consult a doctor." }] }
});

FDB_M("sulfadoxine-pyrimethamine", {
  inn: "Sulfadoxine + pyrimethamine 500/25 mg (SP; Fansidar-type)", atc: "P01BD51", cls: "Antifolate antimalarial combination", risk: "Moderate",
  linked: ["pyrimethamine", "artesunate", "sulfadoxine-pyrimethamine-amodiaquine", "artesunate-amodiaquine"],
  forms: ["Tablets sulfadoxine 500 mg + pyrimethamine 25 mg [WHO-MAL].", NOFDA],
  moa: "Sequential block of parasite folate synthesis: sulfadoxine (dihydropteroate synthase) and pyrimethamine (dihydrofolate reductase) [UNVERIFIED-KNOWLEDGE].",
  pk: ["Long half-lives (sulfadoxine ≈ 4–9 days) — single-dose use [UNVERIFIED-KNOWLEDGE]."],
  ind: { adult: ["Intermittent preventive treatment in pregnancy (IPTp) in moderate–high transmission areas [WHO-MAL].", "Partner drug with artesunate (AS+SP) for uncomplicated falciparum malaria where SP still works [WHO-MAL]."], paed: ["Perennial malaria chemoprevention (PMC) and SMC (with amodiaquine) in African children [WHO-MAL]."] },
  adult: [["IPTp", "3 tablets (1500/75 mg) as one directly observed dose at each scheduled antenatal contact from week 13, doses ≥ 1 month apart; at least 3 doses in pregnancy [WHO-MAL]."],
    ["AS + SP treatment (≥ 50 kg)", "SP 1500/75 mg single dose on day 1 + artesunate 200 mg daily × 3 days [WHO-MAL]."]],
  paed: { tiers: ["AS + SP: < 10 kg SP 250/12.5 mg; 10–< 25 kg 500/25 mg; 25–< 50 kg 1000/50 mg — single dose on day 1 (target ≥ 25/1.25 mg/kg) [WHO-MAL]."], transition: "1500/75 mg from 50 kg.", calcNote: "Target ≥ 25 mg/kg sulfadoxine / 1.25 mg/kg pyrimethamine as a single dose [WHO-MAL]." },
  adj: { renal: "Severe renal impairment: avoid [UNVERIFIED-KNOWLEDGE].", hepatic: "Severe hepatic impairment: avoid [UNVERIFIED-KNOWLEDGE].", other: "Folic acid ≥ 5 mg/day reduces SP efficacy — give only 0.4 mg/day with IPTp [WHO-MAL]." },
  tox: { human: "Megaloblastic anaemia, pancytopenia; severe skin reactions [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "Folinic acid for marrow toxicity; supportive [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Before week 13 of pregnancy (IPTp) [WHO-MAL].", "Sulfonamide allergy [WHO-MAL].", "Receiving co-trimoxazole or another sulfa drug (e.g. HIV prophylaxis) [WHO-MAL].", "SP-containing drug in the last 30 days; severe acute illness [WHO-MAL]."],
  ae: { common: ["Nausea, rash [UNVERIFIED-KNOWLEDGE]."], serious: ["Stevens–Johnson syndrome / TEN (rare, mostly with weekly prophylaxis) [UNVERIFIED-KNOWLEDGE]", "Agranulocytosis, megaloblastic anaemia [UNVERIFIED-KNOWLEDGE]", "Hepatitis [UNVERIFIED-KNOWLEDGE]"] },
  monitor: ["Rash — stop and report; resistance markers in programmes [WHO-MAL]."],
  local: notBT("Bhutan is a low-transmission, elimination-phase country — IPTp/SMC are not used [UNVERIFIED-KNOWLEDGE]."),
  calc: [],
  sources: [WHO_MAL, NEML_SRC],
  dose: { tagline: "SP 500/25 mg — IPTp 3 tablets (single DOT dose) at each ANC visit from week 13, ≥ 1 month apart; AS+SP by weight.",
    adult: [{ ind: "IPTp", text: "3 tablets once per ANC visit from week 13 (≥ 3 doses)." }, { ind: "AS + SP", text: "1500/75 mg day 1 + artesunate 200 mg × 3 days." }],
    child: [{ ind: "AS + SP", text: "< 10 kg ½ tab; 10–24 kg 1; 25–49 kg 2 (day 1)." }] }
});

/*NEXT*/
})();
