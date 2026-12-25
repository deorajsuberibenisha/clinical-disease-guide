/* Clinical Disease Guide — Drug monograph database, batch CU-116 (13 Dec 2026): see FDB_M records below — current FDA labels (DailyMed set IDs).
   Sources: current FDA labels (DailyMed set IDs) — fixed-dose combination products; shown in the A–Z via fdbExtra.
   Same rules as js/fdb-a2.js. Uses FDB_M from js/fdb-a2.js (must load after it). */
(function () { // CU-116 scope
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

FDB_M("omeprazole-sodium-bicarbonate", {
  inn: "Omeprazole + sodium bicarbonate (immediate-release)", atc: "A02BC51", cls: "Proton-pump inhibitor with antacid buffer", risk: "Standard",
  linked: ["omeprazole", "sodium-bicarbonate"],
  forms: ["Capsules omeprazole 20 mg / sodium bicarbonate 1,100 mg (OTC); 40 mg/1,100 mg capsules and oral powder 20 or 40 mg/1,680 mg (Rx) [UNVERIFIED-KNOWLEDGE]."],
  moa: "Bicarbonate protects uncoated omeprazole from gastric acid, giving fast absorption [UNVERIFIED-KNOWLEDGE].",
  pk: ["Take on an empty stomach ≥ 1 h before a meal [FDA]."],
  ind: { adult: ["OTC: frequent heartburn (≥ 2 days a week) [FDA].", "Rx: duodenal/gastric ulcer, GERD, erosive oesophagitis; reduction of upper GI bleeding in critically ill (powder) [UNVERIFIED-KNOWLEDGE]."], paed: ["Not established [UNVERIFIED-KNOWLEDGE]."] },
  adult: [["Frequent heartburn (OTC)", "1 capsule (20/1100 mg) with water ≥ 1 h before breakfast once daily for 14 days; max 1 per day; ≤ 3 courses a year [FDA]."], ["Rx GERD", "20 mg omeprazole once daily for 4–8 weeks [UNVERIFIED-KNOWLEDGE]."]],
  paed: { tiers: ["Not established [UNVERIFIED-KNOWLEDGE]."], transition: "Adults.", calcNote: "Fixed capsule; no calculator." },
  adj: { other: "Sodium load (~300 mg per capsule) — caution in sodium-restricted diets or metabolic alkalosis [UNVERIFIED-KNOWLEDGE]." },
  tox: { human: "Not described [NEP].", animal: LD, manage: "Supportive [UNVERIFIED-KNOWLEDGE]." },
  contra: ["See a doctor first for dysphagia, GI bleeding, chest pain or heartburn with sweating/dizziness [FDA].", "Rilpivirine-containing products [FDA].", "Prescription capsules: hypersensitivity to substituted benzimidazoles or any component [FDA]."],
  ae: { common: ["Headache, diarrhoea, abdominal pain, nausea [UNVERIFIED-KNOWLEDGE]."], serious: ["C. difficile; hypomagnesaemia; fractures with long use [UNVERIFIED-KNOWLEDGE]", "Metabolic alkalosis; sodium overload [UNVERIFIED-KNOWLEDGE]"] },
  monitor: ["Magnesium with long-term use [UNVERIFIED-KNOWLEDGE]."],
  local: notBT(),
  calc: [],
  sources: [FDA("ZEGERID OTC (omeprazole 20 mg and sodium bicarbonate 1,100 mg) capsules", "8d00c19a-d86b-4a2f-8791-b320ad3ca781", "2026-10-26"), NEML_SRC],
  dose: { tagline: "Omeprazole + sodium bicarbonate — OTC 20/1100 mg once daily before breakfast for 14 days.",
    adult: [{ ind: "Frequent heartburn", text: "1 capsule daily × 14 days." }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("dutasteride-tamsulosin", {
  inn: "Dutasteride + tamsulosin", atc: "G04CA52", cls: "5α-reductase inhibitor + α1-blocker", risk: "Standard",
  linked: ["dutasteride", "tamsulosin"],
  forms: ["Capsules dutasteride 0.5 mg / tamsulosin 0.4 mg [FDA]."],
  moa: "Shrinks the prostate (5α-reductase) and relaxes prostatic smooth muscle (α1A) [UNVERIFIED-KNOWLEDGE].",
  pk: ["Once daily ~30 min after the same meal [FDA]."],
  ind: { adult: ["Symptomatic BPH in men with an enlarged prostate; not for prostate cancer prevention [FDA]."], paed: ["Not indicated [FDA]."] },
  adult: [["BPH", "1 capsule once daily about 30 min after the same meal; swallow whole [FDA]."]],
  paed: { tiers: ["Not indicated [FDA]."], transition: "—", calcNote: "One capsule daily; no calculator." },
  adj: { other: "Women who are or may be pregnant must not handle leaking capsules [UNVERIFIED-KNOWLEDGE]. PSA falls ~50% — double the value for screening [UNVERIFIED-KNOWLEDGE]." },
  tox: { human: "Hypotension (tamsulosin) [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "Supportive [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Pregnancy (women) [FDA].", "Previous significant hypersensitivity to dutasteride, other 5α-reductase inhibitors, or tamsulosin [FDA]."],
  ae: { common: ["Ejaculation disorders, erectile dysfunction, reduced libido, breast disorders, dizziness [UNVERIFIED-KNOWLEDGE]."], serious: ["Orthostatic hypotension, syncope [FDA]", "Intraoperative floppy iris syndrome (cataract surgery) [FDA]", "Possible higher-grade prostate cancer [FDA]"] },
  monitor: ["PSA (adjusted), BP [UNVERIFIED-KNOWLEDGE]."],
  local: notBT(),
  calc: [],
  sources: [FDA("JALYN (dutasteride and tamsulosin HCl) capsules — Waylis", "aab9a2d4-5328-40f3-986f-e7753a928bc0", "2026-03-09"), NEML_SRC],
  dose: { tagline: "Dutasteride 0.5 mg + tamsulosin 0.4 mg — 1 capsule daily after the same meal for BPH.",
    adult: [{ ind: "BPH with enlarged prostate", text: "1 capsule daily." }],
    child: [{ ind: "—", text: "Not indicated." }] }
});

FDB_M("probenecid-colchicine", {
  inn: "Probenecid + colchicine", atc: "M04AC51", cls: "Uricosuric + anti-inflammatory (gout prophylaxis)", risk: "Standard",
  linked: ["probenecid", "colchicine", "allopurinol"],
  forms: ["Tablets probenecid 500 mg / colchicine 0.5 mg [FDA]."],
  moa: "Increases urate excretion; colchicine reduces flares during urate lowering [UNVERIFIED-KNOWLEDGE].",
  pk: ["Twice daily [FDA]."],
  ind: { adult: ["Chronic gouty arthritis with frequent recurrent acute attacks [FDA]."], paed: ["Contraindicated < 2 years [FDA]."] },
  adult: [["Start (after the attack has settled)", "1 tablet daily for 1 week, then 1 tablet twice daily [FDA]."], ["Increase", "By 1 tablet/day every 4 weeks if needed, usually ≤ 4 tablets/day [FDA]."], ["Acute attack on treatment", "Continue; add extra colchicine or other therapy [FDA]."]],
  paed: { tiers: ["< 2 years: contraindicated [FDA]."], transition: "Adult use.", calcNote: "Tablets; no calculator." },
  adj: { renal: "Probenecid may fail if GFR ≤ 30; 2 tablets/day may suffice with mild impairment [FDA]." },
  tox: { human: "Colchicine toxicity: GI, marrow suppression, multi-organ failure [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "Supportive [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Hypersensitivity [FDA].", "Children < 2 years [FDA].", "Blood dyscrasias; uric acid kidney stones (not recommended) [FDA].", "During an acute attack (do not start) [FDA]."],
  ae: { common: ["Headache, GI upset, urinary frequency [UNVERIFIED-KNOWLEDGE]."], serious: ["Uric acid stones (keep fluids up, alkalinise urine) [UNVERIFIED-KNOWLEDGE]", "Colchicine myopathy/neuropathy; marrow suppression [UNVERIFIED-KNOWLEDGE]"] },
  monitor: ["Serum urate, renal function, CBC [UNVERIFIED-KNOWLEDGE]."],
  local: notBT(),
  calc: [],
  sources: [FDA("Probenecid and colchicine tablets USP 500 mg/0.5 mg", "573e61e5-f5e1-4119-9d8e-d9a961a1baa9", "2026-04-28"), NEML_SRC],
  dose: { tagline: "Probenecid 500 mg + colchicine 0.5 mg — 1 daily for a week, then 1 twice daily (max ~4/day); start after the attack.",
    adult: [{ ind: "Chronic gout with frequent attacks", text: "1 tab daily × 1 week, then BD." }],
    child: [{ ind: "< 2 years", text: "Contraindicated." }] }
});

FDB_M("sodium-sulfate-potassium-magnesium", {
  inn: "Sodium sulfate + potassium sulfate + magnesium sulfate (oral solution)", atc: "A06AD10", cls: "Osmotic bowel-preparation laxative", risk: "Standard",
  linked: ["macrogol", "peg-3350-electrolytes-ascorbate", "sodium-sulfate-magnesium-potassium-chloride-tablets", "sodium-picosulfate"],
  forms: ["Adult kit: 2 bottles of 6 oz (17.5 g Na sulfate, 3.13 g K sulfate, 1.6 g Mg sulfate each); paediatric kit: 2 × 4.5 oz [FDA]."],
  moa: "Osmotic retention of water in the bowel [FDA].",
  pk: ["Split dose (evening + morning) [UNVERIFIED-KNOWLEDGE]."],
  ind: { adult: ["Colon cleansing before colonoscopy [FDA]."], paed: ["From 12 years (4.5-oz doses) [FDA]."] },
  adult: [["Adults", "Two 6-oz doses, each diluted to 16 oz with water, followed by extra water (e.g. 2 × 16 oz); usually evening before and morning of procedure [FDA]."]],
  paed: { tiers: ["12–17 years: two 4.5-oz doses [FDA]."], transition: "Adult kit from 18 years.", calcNote: "Fixed kit; no calculator." },
  adj: { renal: "Caution in renal impairment; ensure hydration [UNVERIFIED-KNOWLEDGE].", other: "Correct electrolytes first; caution with arrhythmia risk [UNVERIFIED-KNOWLEDGE]." },
  tox: { human: "Dehydration, electrolyte disturbance [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "Fluids, electrolyte correction [UNVERIFIED-KNOWLEDGE]." },
  contra: ["GI obstruction or ileus; bowel perforation; toxic colitis/megacolon; gastric retention [FDA].", "Hypersensitivity [FDA]."],
  ae: { common: ["Abdominal fullness, nausea, vomiting, cramping [UNVERIFIED-KNOWLEDGE]."], serious: ["Fluid/electrolyte abnormalities, arrhythmia, seizures [FDA]", "Ischaemic colitis; mucosal ulceration [FDA]"] },
  monitor: ["Electrolytes in at-risk patients [UNVERIFIED-KNOWLEDGE]."],
  local: notBT(),
  calc: [],
  sources: [FDA("SUPREP BOWEL PREP KIT (sodium, potassium and magnesium sulfates) — Braintree", "2f5f06de-ee98-44c0-be7e-9a998d1e5c16", "2026-10-08"), NEML_SRC],
  dose: { tagline: "Sulfate bowel prep — two 6-oz doses diluted, each followed by extra water (4.5-oz doses at 12–17 years).",
    adult: [{ ind: "Colonoscopy preparation", text: "Two 6-oz doses + water." }],
    child: [{ ind: "12–17 years", text: "Two 4.5-oz doses + water." }] }
});

FDB_M("peg-3350-electrolytes-ascorbate", {
  inn: "Macrogol 3350 + electrolytes + ascorbate (bowel preparation)", atc: "A06AD65", cls: "Osmotic bowel-preparation (low-volume PEG)", risk: "Standard",
  linked: ["macrogol", "ascorbic-acid", "sodium-sulfate-potassium-magnesium"],
  forms: ["Powder: Pouch A (PEG 3350 100 g, sodium sulfate 7.5 g, NaCl, KCl) + Pouch B (ascorbic acid 4.7 g, sodium ascorbate 5.9 g), × 2 [FDA]."],
  moa: "Osmotic catharsis; ascorbate adds osmotic effect [UNVERIFIED-KNOWLEDGE].",
  pk: ["Two 1-L doses [FDA]."],
  ind: { adult: ["Colon cleansing before colonoscopy in adults [FDA]."], paed: ["Not established [FDA]."] },
  adult: [["Two-day (preferred) or one-day split", "Each dose = 1 pouch A + 1 pouch B in water to 1 L, drunk over ~1 h, then 500 mL clear liquid; second dose next morning (or later same evening) [FDA]."]],
  paed: { tiers: ["Not established [FDA]."], transition: "Adults.", calcNote: "Fixed kit; no calculator." },
  adj: { other: "Avoid in G6PD deficiency (ascorbate haemolysis) and phenylketonuria (aspartame) [UNVERIFIED-KNOWLEDGE]." },
  tox: { human: "Fluid/electrolyte disturbance [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "Supportive [UNVERIFIED-KNOWLEDGE]." },
  contra: ["GI obstruction; bowel perforation; gastric retention; ileus; toxic colitis/megacolon [FDA].", "Hypersensitivity [FDA]."],
  ae: { common: ["Abdominal distension, anal discomfort, thirst, nausea, abdominal pain [UNVERIFIED-KNOWLEDGE]."], serious: ["Electrolyte abnormalities, arrhythmia, seizures [FDA]", "Haemolysis in G6PD deficiency [UNVERIFIED-KNOWLEDGE]"] },
  monitor: ["Electrolytes in at-risk patients [UNVERIFIED-KNOWLEDGE]."],
  local: notBT(),
  calc: [],
  sources: [FDA("MOVIPREP (PEG 3350, sodium sulfate, NaCl, KCl, sodium ascorbate, ascorbic acid) — Salix", "8ff46193-2a3b-4de0-9572-775dda8cd8b2", "2025-10-31"), NEML_SRC],
  dose: { tagline: "Low-volume PEG-ascorbate bowel prep — two 1-L doses (split), each followed by 500 mL clear liquid.",
    adult: [{ ind: "Colonoscopy preparation", text: "2 × 1 L + clear fluids." }],
    child: [{ ind: "—", text: "Not established." }] }
});

/*NEXT*/
})();
