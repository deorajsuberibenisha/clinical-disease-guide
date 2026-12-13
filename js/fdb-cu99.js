/* Clinical Disease Guide — Drug monograph database, batch CU-99 (13 Dec 2026): see FDB_M records below — current FDA labels (DailyMed set IDs).
   Sources: current FDA labels (DailyMed set IDs) — fixed-dose combination products; shown in the A–Z via fdbExtra.
   Same rules as js/fdb-a2.js. Uses FDB_M from js/fdb-a2.js (must load after it). */
(function () { // CU-99 scope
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

FDB_M("saxagliptin-metformin", {
  inn: "Saxagliptin + metformin (extended-release)", atc: "A10BD10", cls: "DPP-4 inhibitor + biguanide (fixed-dose combination)", risk: "Standard",
  linked: ["saxagliptin", "metformin", "dapagliflozin-saxagliptin"],
  forms: ["ER tablets (saxagliptin/metformin ER) 5/500, 5/1000, 2.5/1000 mg [FDA]."],
  moa: "DPP-4 inhibition plus metformin [FDA].",
  pk: ["Once daily with the evening meal; swallow whole [FDA].", COMBO],
  ind: { adult: ["Type 2 diabetes, with diet and exercise [FDA]."], paed: ["Not established [FDA]."] },
  adult: [["Dosing", "Individualise to current regimen; once daily with the evening meal, titrating metformin gradually [FDA]."], ["Maximum", "Saxagliptin 5 mg / metformin ER 2,000 mg daily [FDA]."], ["Strong CYP3A4/5 inhibitors", "Limit saxagliptin to 2.5 mg daily [UNVERIFIED-KNOWLEDGE]."]],
  paed: { tiers: ["Not established [FDA]."], transition: "Adults.", calcNote: "Tablet strengths; no calculator." },
  adj: { renal: "Contraindicated if eGFR < 30; do not start at eGFR 30–45 [UNVERIFIED-KNOWLEDGE]." },
  tox: { human: "Lactic acidosis [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "Haemodialysis [UNVERIFIED-KNOWLEDGE]." },
  contra: ["eGFR < 30 [FDA].", "Metabolic acidosis incl. DKA [FDA].", "Serious hypersensitivity to saxagliptin or metformin [FDA]."],
  ae: { common: ["Diarrhoea, nausea/vomiting (metformin); URTI, UTI, headache (saxagliptin) (≥ 5%) [FDA]."], serious: ["Lactic acidosis [FDA]", "Pancreatitis; heart failure; severe arthralgia; bullous pemphigoid [FDA]"] },
  monitor: ["eGFR, B12, heart failure signs [FDA]."],
  local: notBT(),
  calc: [],
  sources: [FDA("Saxagliptin and metformin HCl ER tablets (generic of KOMBIGLYZE XR) — Dr. Reddy's", "65884427-4dde-63bb-a23f-36a7779c0a6b", "2026-07-08"), NEML_SRC],
  dose: { tagline: "DPP-4 inhibitor + metformin ER — once daily with the evening meal; max 5/2000 mg.",
    boxedTitle: "Lactic acidosis", boxed: "Post-marketing cases of metformin-associated lactic acidosis have resulted in death, hypothermia, hypotension, and resistant bradyarrhythmias. The onset of metformin-associated lactic acidosis is often subtle, accompanied only by nonspecific symptoms such as malaise, myalgias, respiratory distress, somnolence, and abdominal pain. Metformin-associated lactic acidosis was characterized by elevated blood lactate levels (> 5 mmol/Liter), anion gap acidosis (without evidence of ketonuria or ketonemia), an increased lactate/pyruvate ratio; and metformin plasma levels generally >5 mcg/mL. • Risk factors for metformin-associated lactic acidosis include renal impairment, concomitant use of certain drugs (e.g., carbonic anhydrase inhibitors such as topiramate), age 65 years old or greater, having a radiological study with contrast, surgery and other procedures, hypoxic states (e.g., acute congestive heart failure), excessive alcohol intake, hepatic impairment, and mitochondrial diseases. • Steps to reduce the risk of and manage metformin-associated lactic acidosis in these high risk groups are provided in the full prescribing information. • If metformin-associated lactic acidosis is suspected, immediately discontinue saxagliptin and metformin hydrochloride extended-release tablets and institute general supportive measures in a hospital setting. Prompt hemodialysis is recommended. [FDA]",
    adult: [{ ind: "Type 2 diabetes", text: "Once daily with evening meal; max 5/2000 mg." }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("linagliptin-metformin", {
  inn: "Linagliptin + metformin (extended-release)", atc: "A10BD11", cls: "DPP-4 inhibitor + biguanide (fixed-dose combination)", risk: "Standard",
  linked: ["linagliptin", "metformin", "empagliflozin-linagliptin-metformin"],
  forms: ["ER tablets (linagliptin/metformin ER) 2.5/1000, 5/1000 mg [FDA]."],
  moa: "DPP-4 inhibition plus metformin [FDA].",
  pk: ["Once daily with a meal [FDA].", COMBO],
  ind: { adult: ["Type 2 diabetes, with diet and exercise [FDA]."], paed: ["Not established [FDA]."] },
  adult: [["Not on metformin", "5/1000 mg once daily with a meal [FDA]."], ["On metformin", "Linagliptin 5 mg with a similar metformin dose [UNVERIFIED-KNOWLEDGE]."], ["Maximum", "5 mg linagliptin / 2,000 mg metformin once daily [FDA]."]],
  paed: { tiers: ["Not established [FDA]."], transition: "Adults.", calcNote: "Tablet strengths; no calculator." },
  adj: { renal: "Contraindicated if eGFR < 30 [FDA]." },
  tox: { human: "Lactic acidosis [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "Haemodialysis [UNVERIFIED-KNOWLEDGE]." },
  contra: ["eGFR < 30 [FDA].", "Metabolic acidosis incl. DKA [FDA].", "Hypersensitivity to linagliptin or metformin [FDA]."],
  ae: { common: ["Nasopharyngitis, diarrhoea (≥ 5%) [FDA]."], serious: ["Lactic acidosis [FDA]", "Pancreatitis; bullous pemphigoid; severe arthralgia [FDA]"] },
  monitor: ["eGFR, B12 [FDA]."],
  local: notBT(),
  calc: [],
  sources: [FDA("JENTADUETO XR (linagliptin and metformin HCl ER) tablets — Boehringer Ingelheim", "3d02a4d4-d312-80b4-05c4-691b8f0aa7aa", "2026-08-19"), NEML_SRC],
  dose: { tagline: "DPP-4 inhibitor + metformin ER — once daily with a meal; max 5/2000 mg.",
    boxedTitle: "Lactic acidosis", boxed: "Postmarketing cases of metformin-associated lactic acidosis have resulted in death, hypothermia, hypotension, and resistant bradyarrhythmias. The onset of metformin-associated lactic acidosis is often subtle, accompanied only by nonspecific symptoms such as malaise, myalgias, respiratory distress, somnolence, and abdominal pain. Metformin-associated lactic acidosis was characterized by elevated blood lactate levels (>5 mmol/Liter), anion gap acidosis (without evidence of ketonuria or ketonemia), an increased lactate/pyruvate ratio; and metformin plasma levels generally >5 mcg/mL. Risk factors for metformin-associated lactic acidosis include renal impairment, concomitant use of certain drugs (e.g., carbonic anhydrase inhibitors such as topiramate), age 65 years old or greater, having a radiological study with contrast, surgery and other procedures, hypoxic states (e.g., acute congestive heart failure), excessive alcohol intake, hepatic impairment, and mitochondrial diseases. Steps to reduce the risk of and manage metformin-associated lactic acidosis in these high risk groups are provided in the full prescribing information. If metformin-associated lactic acidosis is suspected, immediately discontinue JENTADUETO XR and institute general supportive measures in a hospital setting. Prompt hemodialysis is recommended. [FDA]",
    adult: [{ ind: "Type 2 diabetes", text: "5/1000 mg once daily (or matched); max 5/2000 mg." }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("ertugliflozin-metformin", {
  inn: "Ertugliflozin + metformin", atc: "A10BD23", cls: "SGLT2 inhibitor + biguanide (fixed-dose combination)", risk: "Standard",
  linked: ["ertugliflozin", "metformin", "ertugliflozin-sitagliptin"],
  forms: ["Tablets (ertugliflozin/metformin) 2.5/500, 2.5/1000, 7.5/500, 7.5/1000 mg [FDA]."],
  moa: "SGLT2 inhibition plus metformin [FDA].",
  pk: ["Twice daily with meals [UNVERIFIED-KNOWLEDGE].", COMBO],
  ind: { adult: ["Type 2 diabetes, with diet and exercise [FDA]."], paed: ["Not established [FDA]."] },
  adult: [["On metformin", "Tablets with ertugliflozin 2.5 mg and similar metformin dose [FDA]."], ["On ertugliflozin", "Tablets with metformin 500 mg and similar ertugliflozin dose [FDA]."], ["Maximum", "Ertugliflozin 15 mg / metformin 2,000 mg daily [FDA]."]],
  paed: { tiers: ["Not established [FDA]."], transition: "Adults.", calcNote: "Tablet strengths; no calculator." },
  adj: { renal: "Contraindicated if eGFR < 30, ESRD or dialysis [FDA].", hepatic: "Avoid [FDA].", preg: "Not recommended in 2nd and 3rd trimesters [FDA]." },
  tox: { human: "Lactic acidosis [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "Haemodialysis [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Hypersensitivity to ertugliflozin or metformin [FDA].", "eGFR < 30, ESRD, dialysis [FDA].", "Metabolic acidosis incl. DKA [FDA]."],
  ae: { common: ["Female genital mycotic infection; diarrhoea, nausea, vomiting, flatulence (≥ 5%) [FDA]."], serious: ["Lactic acidosis [FDA]", "Ketoacidosis; volume depletion; lower-limb amputation; Fournier's gangrene [FDA]"] },
  monitor: ["eGFR, volume status, B12 [FDA]."],
  local: notBT(),
  calc: [],
  sources: [FDA("SEGLUROMET (ertugliflozin and metformin HCl) tablets — Merck", "a6aeb99a-ce49-4125-90ce-642df3f1ebad", "2026-08-11"), NEML_SRC],
  dose: { tagline: "SGLT2 inhibitor + metformin — twice daily with meals; max 15/2000 mg; avoid if eGFR < 30.",
    boxedTitle: "Lactic acidosis", boxed: "Postmarketing cases of metformin-associated lactic acidosis have resulted in death, hypothermia, hypotension, and resistant bradyarrhythmias. The onset of metformin-associated lactic acidosis is often subtle, accompanied only by nonspecific symptoms such as malaise, myalgias, respiratory distress, somnolence, and abdominal pain. Metformin-associated lactic acidosis was characterized by elevated blood lactate levels (>5 mmol/Liter), anion gap acidosis (without evidence of ketonuria or ketonemia), an increased lactate/pyruvate ratio, and metformin plasma levels generally >5 mcg/mL. Risk factors for metformin-associated lactic acidosis include renal impairment, concomitant use of certain drugs (e.g., carbonic anhydrase inhibitors such as topiramate), age 65 years old or greater, having a radiological study with contrast, surgery and other procedures, hypoxic states (e.g., acute congestive heart failure), excessive alcohol intake, hepatic impairment, and mitochondrial diseases. Steps to reduce the risk of and manage metformin-associated lactic acidosis in these high risk groups are provided in the Full Prescribing Information. If metformin-associated lactic acidosis is suspected, immediately discontinue SEGLUROMET and institute general supportive measures in a hospital setting. Prompt hemodialysis is recommended. [FDA]",
    adult: [{ ind: "Type 2 diabetes", text: "Twice daily, matched to current regimen; max 15/2000 mg/day." }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("ertugliflozin-sitagliptin", {
  inn: "Ertugliflozin + sitagliptin", atc: "A10BD24", cls: "SGLT2 inhibitor + DPP-4 inhibitor (fixed-dose combination)", risk: "Standard",
  linked: ["ertugliflozin", "sitagliptin", "ertugliflozin-metformin"],
  forms: ["Tablets (ertugliflozin/sitagliptin) 5/100, 15/100 mg [FDA]."],
  moa: "SGLT2 inhibition plus DPP-4 inhibition [FDA].",
  pk: ["Once daily in the morning [FDA].", COMBO],
  ind: { adult: ["Type 2 diabetes, with diet and exercise [FDA]."], paed: ["Not established [FDA]."] },
  adult: [["Type 2 diabetes", "5/100 mg once daily in the morning; increase to 15/100 mg if tolerated [FDA]."]],
  paed: { tiers: ["Not established [FDA]."], transition: "Adults.", calcNote: "Tablet strengths; no calculator." },
  adj: { renal: "Not recommended if eGFR < 45; contraindicated < 30, ESRD or dialysis [FDA].", preg: "Not recommended in 2nd and 3rd trimesters [FDA]." },
  tox: { human: "Not described [NEP].", animal: LD, manage: "Supportive [NEP]." },
  contra: ["eGFR < 30, ESRD or dialysis [FDA].", "Hypersensitivity to sitagliptin or ertugliflozin [FDA]."],
  ae: { common: ["Female genital mycotic infection; URTI, nasopharyngitis, headache (≥ 5%) [FDA]."], serious: ["Ketoacidosis; volume depletion; urosepsis; amputation [FDA]", "Pancreatitis; bullous pemphigoid [FDA]"] },
  monitor: ["eGFR, volume status [FDA]."],
  local: notBT(),
  calc: [],
  sources: [FDA("STEGLUJAN (ertugliflozin and sitagliptin) tablets — Merck", "c2c553d8-5a9d-4366-bf53-8bdb5a876d19", "2026-06-03"), NEML_SRC],
  dose: { tagline: "SGLT2 + DPP-4 inhibitor — 5/100 mg each morning, up to 15/100 mg; not if eGFR < 45.",
    adult: [{ ind: "Type 2 diabetes", text: "5/100 mg once daily → 15/100 mg." }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("canagliflozin-metformin", {
  inn: "Canagliflozin + metformin", atc: "A10BD16", cls: "SGLT2 inhibitor + biguanide (fixed-dose combination)", risk: "Standard",
  linked: ["canagliflozin", "metformin"],
  forms: ["Tablets (canagliflozin/metformin) 50/500, 50/1000, 150/500, 150/1000 mg; ER tablets (XR) also available [FDA]."],
  moa: "SGLT2 inhibition plus metformin [FDA].",
  pk: ["IR: twice daily with meals; XR: two tablets once daily with the morning meal [FDA].", COMBO],
  ind: { adult: ["Type 2 diabetes, with diet and exercise [FDA]."], paed: ["Not established for the combination [UNVERIFIED-KNOWLEDGE]."] },
  adult: [["Dosing", "Individualise to current regimen and eGFR; IR 1 tablet twice daily with meals [FDA]."], ["Maximum", "Canagliflozin 300 mg / metformin 2,000 mg daily [FDA]."]],
  paed: { tiers: ["Not established [UNVERIFIED-KNOWLEDGE]."], transition: "Adults.", calcNote: "Tablet strengths; no calculator." },
  adj: { renal: "Contraindicated if eGFR < 30; canagliflozin limited by eGFR per label table [FDA].", hepatic: "Avoid [FDA].", preg: "Not recommended in 2nd and 3rd trimesters [UNVERIFIED-KNOWLEDGE]." },
  tox: { human: "Lactic acidosis [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "Haemodialysis [UNVERIFIED-KNOWLEDGE]." },
  contra: ["eGFR < 30 [FDA].", "Metabolic acidosis incl. DKA [FDA].", "Serious hypersensitivity to canagliflozin or metformin [FDA]."],
  ae: { common: ["Female genital mycotic infection, UTI, increased urination; diarrhoea, nausea (≥ 5%) [FDA]."], serious: ["Lactic acidosis [FDA]", "Ketoacidosis; volume depletion; lower-limb amputation; fractures; Fournier's gangrene [FDA]"] },
  monitor: ["eGFR, volume status, feet, B12 [FDA]."],
  local: notBT(),
  calc: [],
  sources: [FDA("INVOKAMET / INVOKAMET XR (canagliflozin and metformin HCl) tablets — Janssen", "6868666b-c25e-40d1-9d1f-306bbe9390c1", "2026-08-24"), NEML_SRC],
  dose: { tagline: "SGLT2 inhibitor + metformin — IR twice daily with meals (XR once daily); max 300/2000 mg.",
    boxedTitle: "Lactic acidosis", boxed: "Post-marketing cases of metformin-associated lactic acidosis have resulted in death, hypothermia, hypotension, and resistant bradyarrhythmias. The onset of metformin-associated lactic acidosis is often subtle, accompanied only by nonspecific symptoms such as malaise, myalgias, respiratory distress, somnolence, and abdominal pain. Metformin-associated lactic acidosis was characterized by elevated blood lactate levels (> 5 mmol/Liter), anion gap acidosis (without evidence of ketonuria or ketonemia), an increased lactate/pyruvate ratio; and metformin plasma levels generally >5 mcg/mL. Risk factors for metformin-associated lactic acidosis include renal impairment, concomitant use of certain drugs (e.g., carbonic anhydrase inhibitors such as topiramate), age 65 years old or greater, having a radiological study with contrast, surgery and other procedures, hypoxic states (e.g., acute congestive heart failure), excessive alcohol intake, hepatic impairment, and mitochondrial diseases. Steps to reduce the risk of and manage metformin-associated lactic acidosis in these high risk groups are provided in the full prescribing information. If metformin-associated lactic acidosis is suspected, immediately discontinue INVOKAMET or INVOKAMET XR and institute general supportive measures in a hospital setting. Prompt hemodialysis is recommended. [FDA]",
    adult: [{ ind: "Type 2 diabetes", text: "IR 1 tablet BD with meals; max 300/2000 mg/day." }],
    child: [{ ind: "—", text: "Not established." }] }
});

/*NEXT*/
})();
