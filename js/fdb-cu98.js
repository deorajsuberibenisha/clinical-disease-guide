/* Clinical Disease Guide — Drug monograph database, batch CU-98 (13 Dec 2026): see FDB_M records below — current FDA labels (DailyMed set IDs).
   Sources: current FDA labels (DailyMed set IDs) — fixed-dose combination products; shown in the A–Z via fdbExtra.
   Same rules as js/fdb-a2.js. Uses FDB_M from js/fdb-a2.js (must load after it). */
(function () { // CU-98 scope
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

FDB_M("alogliptin-pioglitazone", {
  inn: "Alogliptin + pioglitazone", atc: "A10BD09", cls: "DPP-4 inhibitor + thiazolidinedione (fixed-dose combination)", risk: "Standard",
  linked: ["alogliptin", "pioglitazone", "alogliptin-metformin", "pioglitazone-metformin"],
  forms: ["Tablets (alogliptin/pioglitazone) 12.5/15, 12.5/30, 12.5/45, 25/15, 25/30, 25/45 mg [FDA]."],
  moa: "DPP-4 inhibition plus PPAR-γ insulin sensitisation [FDA].",
  pk: ["Once daily [FDA].", COMBO],
  ind: { adult: ["Type 2 diabetes, with diet and exercise [FDA]."], paed: ["Not established [FDA]."] },
  adult: [["Not on either agent / on alogliptin", "25/15 or 25/30 mg once daily [FDA]."], ["On pioglitazone", "25/15, 25/30 or 25/45 mg once daily [FDA]."], ["Heart failure NYHA I–II", "Start with pioglitazone 15 mg strength [FDA]."], ["Maximum", "Alogliptin 25 mg / pioglitazone 45 mg daily [FDA]."]],
  paed: { tiers: ["Not established [FDA]."], transition: "Adults.", calcNote: "Tablet strengths; no calculator." },
  adj: { renal: "eGFR 30–59: alogliptin 12.5 mg strengths; eGFR < 30: not recommended [UNVERIFIED-KNOWLEDGE].", hepatic: "Check liver tests first; stop if ALT > 3× ULN with bilirubin rise [UNVERIFIED-KNOWLEDGE]." },
  tox: { human: "Not described [NEP].", animal: LD, manage: "Supportive [NEP]." },
  contra: ["Starting in NYHA III–IV heart failure [FDA].", "Serious hypersensitivity to alogliptin or pioglitazone [FDA]."],
  ae: { common: ["Nasopharyngitis, back pain, URTI (≥ 4%) [FDA]."], serious: ["Heart failure, oedema [FDA]", "Pancreatitis; hepatotoxicity [FDA]", "Fractures, macular oedema, bladder cancer [FDA]"] },
  monitor: ["Heart failure signs, weight, liver tests, eGFR [FDA]."],
  local: notBT(),
  calc: [],
  sources: [FDA("OSENI (alogliptin and pioglitazone) tablets — Takeda", "4c619ed9-fe3e-4158-9938-80c6c3493d55", "2026-11-30"), NEML_SRC],
  dose: { tagline: "DPP-4 inhibitor + pioglitazone — 25/15 or 25/30 mg once daily, max 25/45 mg; avoid starting in NYHA III–IV.",
    boxedTitle: "Congestive heart failure", boxed: "Thiazolidinediones, including pioglitazone, which is a component of OSENI ®, cause or exacerbate congestive heart failure in some patients. After initiation of OSENI and after dose increases, monitor patients carefully for signs and symptoms of heart failure (e.g., excessive, rapid weight gain, dyspnea and/or edema). If congestive heart failure develops while taking OSENI, consider discontinuation of OSENI or dosage reduction of pioglitazone in OSENI. OSENI is not recommended in patients with symptomatic heart failure. Initiation of OSENI in patients with established New York Heart Association (NYHA) Class III or IV heart failure is contraindicated. [FDA]",
    adult: [{ ind: "Type 2 diabetes", text: "25/15–25/45 mg once daily." }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("empagliflozin-linagliptin", {
  inn: "Empagliflozin + linagliptin", atc: "A10BD19", cls: "SGLT2 inhibitor + DPP-4 inhibitor (fixed-dose combination)", risk: "Standard",
  linked: ["empagliflozin", "linagliptin", "empagliflozin-linagliptin-metformin", "empagliflozin-metformin"],
  forms: ["Tablets (empagliflozin/linagliptin) 10/5, 25/5 mg [FDA]."],
  moa: "Renal glucose excretion (SGLT2) plus incretin enhancement (DPP-4) [FDA].",
  pk: ["Once daily in the morning [FDA].", COMBO],
  ind: { adult: ["Type 2 diabetes, with diet and exercise; empagliflozin component also lowers CV death risk in T2D with CV disease [FDA]."], paed: ["Not established for the combination [UNVERIFIED-KNOWLEDGE]."] },
  adult: [["Type 2 diabetes", "10/5 mg once daily in the morning; may increase to 25/5 mg [FDA]."], ["Surgery", "Withhold ≥ 3 days before surgery or prolonged fasting [FDA]."]],
  paed: { tiers: ["Not established [UNVERIFIED-KNOWLEDGE]."], transition: "Adults.", calcNote: "Tablet strengths; no calculator." },
  adj: { renal: "Not recommended if eGFR < 30 [FDA].", preg: "Not recommended in 2nd and 3rd trimesters [FDA]." },
  tox: { human: "Not described [NEP].", animal: LD, manage: "Supportive [NEP]." },
  contra: ["Hypersensitivity to empagliflozin, linagliptin or excipients [FDA]."],
  ae: { common: ["UTI, nasopharyngitis, URTI (≥ 5%) [FDA]."], serious: ["Ketoacidosis (euglycaemic) [FDA]", "Volume depletion; urosepsis, pyelonephritis; Fournier's gangrene [FDA]", "Pancreatitis; bullous pemphigoid; heart failure [FDA]"] },
  monitor: ["eGFR, volume status, ketones if unwell [FDA]."],
  local: notBT(),
  calc: [],
  sources: [FDA("GLYXAMBI (empagliflozin and linagliptin) tablets — Boehringer Ingelheim", "ddbab689-f76c-488c-9613-4168d41dd730", "2026-01-20"), NEML_SRC],
  dose: { tagline: "SGLT2 + DPP-4 inhibitor — 10/5 mg each morning, up to 25/5 mg; stop 3 days before surgery.",
    adult: [{ ind: "Type 2 diabetes", text: "10/5 mg once daily → 25/5 mg." }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("empagliflozin-linagliptin-metformin", {
  inn: "Empagliflozin + linagliptin + metformin (extended-release)", atc: "A10BD27", cls: "SGLT2 inhibitor + DPP-4 inhibitor + biguanide (fixed-dose combination)", risk: "Standard",
  linked: ["empagliflozin", "linagliptin", "metformin", "empagliflozin-linagliptin", "linagliptin-metformin"],
  forms: ["ER tablets (empagliflozin/linagliptin/metformin ER) 5/2.5/1000, 10/5/1000, 12.5/2.5/1000, 25/5/1000 mg [FDA]."],
  moa: "SGLT2 inhibition + DPP-4 inhibition + metformin [FDA].",
  pk: ["Once daily with a meal in the morning; swallow whole [UNVERIFIED-KNOWLEDGE].", COMBO],
  ind: { adult: ["Type 2 diabetes, with diet and exercise [FDA]."], paed: ["Not established [FDA]."] },
  adult: [["On metformin ± linagliptin", "Switch to a similar metformin dose with empagliflozin 10 mg and linagliptin 5 mg daily [FDA]."], ["On metformin + empagliflozin", "Same metformin and empagliflozin doses with linagliptin 5 mg [FDA]."], ["Maximum", "Empagliflozin 25 mg, linagliptin 5 mg, metformin 2,000 mg daily [FDA]."]],
  paed: { tiers: ["Not established [FDA]."], transition: "Adults.", calcNote: "Tablet strengths; no calculator." },
  adj: { renal: "Contraindicated if eGFR < 30 [FDA].", hepatic: "Avoid in hepatic impairment [FDA].", preg: "Not recommended in 2nd and 3rd trimesters [FDA]." },
  tox: { human: "Lactic acidosis [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "Haemodialysis for lactic acidosis [UNVERIFIED-KNOWLEDGE]." },
  contra: ["eGFR < 30 [FDA].", "Metabolic acidosis incl. DKA [FDA].", "Hypersensitivity to any component [FDA]."],
  ae: { common: ["URTI, UTI, nasopharyngitis, diarrhoea, constipation, headache, gastroenteritis (≥ 5%) [FDA]."], serious: ["Lactic acidosis [FDA]", "Ketoacidosis; volume depletion; Fournier's gangrene [FDA]", "Pancreatitis; bullous pemphigoid [FDA]"] },
  monitor: ["eGFR, B12, ketones if unwell [FDA]."],
  local: notBT(),
  calc: [],
  sources: [FDA("TRIJARDY XR (empagliflozin, linagliptin, metformin ER) tablets — Boehringer Ingelheim", "71873567-9594-452a-bb92-34a129adecac", "2026-08-24"), NEML_SRC],
  dose: { tagline: "Triple oral diabetes tablet (SGLT2 + DPP-4 + metformin ER) — once daily; max 25/5/2000 mg.",
    boxedTitle: "Lactic acidosis", boxed: "Postmarketing cases of metformin-associated lactic acidosis have resulted in death, hypothermia, hypotension, and resistant bradyarrhythmias. The onset of metformin-associated lactic acidosis is often subtle, accompanied only by nonspecific symptoms such as malaise, myalgias, respiratory distress, somnolence, and abdominal pain. Metformin-associated lactic acidosis was characterized by elevated blood lactate levels (>5 mmol/Liter), anion gap acidosis (without evidence of ketonuria or ketonemia), an increased lactate/pyruvate ratio; and metformin plasma levels generally >5 mcg/mL. Risk factors for metformin-associated lactic acidosis include renal impairment, concomitant use of certain drugs (e.g., carbonic anhydrase inhibitors such as topiramate), age 65 years old or greater, having a radiological study with contrast, surgery and other procedures, hypoxic states (e.g., acute congestive heart failure), excessive alcohol intake, hepatic impairment, and mitochondrial diseases. Steps to reduce the risk of and manage metformin-associated lactic acidosis in these high risk groups are provided in the full prescribing information. If metformin-associated lactic acidosis is suspected, immediately discontinue TRIJARDY XR and institute general supportive measures in a hospital setting. Prompt hemodialysis is recommended. [FDA]",
    adult: [{ ind: "Type 2 diabetes", text: "Once daily, matched to current regimen; max 25/5/2000 mg." }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("dapagliflozin-metformin", {
  inn: "Dapagliflozin + metformin (extended-release)", atc: "A10BD15", cls: "SGLT2 inhibitor + biguanide (fixed-dose combination)", risk: "Standard",
  linked: ["dapagliflozin", "metformin", "dapagliflozin-saxagliptin"],
  forms: ["ER tablets (dapagliflozin/metformin ER) 2.5/1000, 5/500, 5/1000, 10/500, 10/1000 mg [FDA]."],
  moa: "SGLT2 inhibition plus metformin [FDA].",
  pk: ["Once daily in the morning with food; swallow whole [FDA].", COMBO],
  ind: { adult: ["Type 2 diabetes, with diet and exercise [FDA]."], paed: ["Type 2 diabetes from 10 years [FDA]."] },
  adult: [["Not on dapagliflozin", "Dapagliflozin 5 mg daily within the tablet; metformin ER started at a low dose and matched to prior use [FDA]."], ["Maximum", "Dapagliflozin 10 mg / metformin ER 2,000 mg daily [FDA]."], ["Switching from evening metformin ER", "Skip the last evening dose [FDA]."]],
  paed: { tiers: ["≥ 10 years: same approach as adults [FDA]."], transition: "Same.", calcNote: "Tablet strengths; no calculator." },
  adj: { renal: "Contraindicated if eGFR < 30 or ESRD [FDA].", hepatic: "Avoid [FDA].", preg: "Not recommended in 2nd and 3rd trimesters [FDA]." },
  tox: { human: "Lactic acidosis [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "Haemodialysis [UNVERIFIED-KNOWLEDGE]." },
  contra: ["eGFR < 30 or ESRD [FDA].", "Serious hypersensitivity to dapagliflozin or metformin [FDA].", "Metabolic acidosis incl. DKA [FDA]."],
  ae: { common: ["Genital mycotic infection, UTI, nasopharyngitis, diarrhoea, headache [UNVERIFIED-KNOWLEDGE]."], serious: ["Lactic acidosis [FDA]", "Ketoacidosis; volume depletion; urosepsis; Fournier's gangrene [FDA]"] },
  monitor: ["eGFR, volume status, B12 [FDA]."],
  local: notBT(),
  calc: [],
  sources: [FDA("XIGDUO XR (dapagliflozin and metformin HCl ER) tablets — AstraZeneca", "ac8a0f7b-9f69-4495-abbc-3a47cd75a859", "2026-08-11"), NEML_SRC],
  dose: { tagline: "SGLT2 inhibitor + metformin ER — once daily each morning with food; adults and children ≥ 10 years.",
    boxedTitle: "Lactic acidosis", boxed: "Postmarketing cases of metformin-associated lactic acidosis have resulted in death, hypothermia, hypotension, and resistant bradyarrhythmias. The onset of metformin-associated lactic acidosis is often subtle, accompanied only by non‑specific symptoms such as malaise, myalgias, respiratory distress, somnolence, and abdominal pain. Metformin-associated lactic acidosis was characterized by elevated blood lactate levels (>5 mmol/L), anion gap acidosis (without evidence of ketonuria or ketonemia), an increased lactate/pyruvate ratio; and metformin plasma levels generally >5 mcg/mL. • Risk factors for metformin-associated lactic acidosis include renal impairment, concomitant use of certain drugs (e.g., carbonic anhydrase inhibitors such as topiramate), age 65 years old or greater, having a radiological study with contrast, surgery and other procedures, hypoxic states (e.g., acute congestive heart failure), excessive alcohol intake, hepatic impairment and mitochondrial diseases. • Steps to reduce the risk of and manage metformin-associated lactic acidosis in these high-risk groups are provided in the full prescribing information. • If metformin-associated lactic acidosis is suspected, immediately discontinue XIGDUO XR and institute general supportive measures in a hospital setting. Prompt hemodialysis is recommended. [FDA]",
    adult: [{ ind: "Type 2 diabetes", text: "Once daily; start dapagliflozin 5 mg; max 10/2000 mg." }],
    child: [{ ind: "≥ 10 years", text: "As adults." }] }
});

FDB_M("dapagliflozin-saxagliptin", {
  inn: "Dapagliflozin + saxagliptin", atc: "A10BD21", cls: "SGLT2 inhibitor + DPP-4 inhibitor (fixed-dose combination)", risk: "Standard",
  linked: ["dapagliflozin", "saxagliptin", "dapagliflozin-metformin", "saxagliptin-metformin"],
  forms: ["Tablets (dapagliflozin/saxagliptin) 5/5, 10/5 mg [FDA]."],
  moa: "SGLT2 inhibition plus DPP-4 inhibition [FDA].",
  pk: ["Once daily in the morning; swallow whole [FDA].", COMBO],
  ind: { adult: ["Type 2 diabetes, with diet and exercise [FDA]."], paed: ["Not established [FDA]."] },
  adult: [["Not on dapagliflozin", "5/5 mg once daily in the morning [FDA]."], ["Needs more control", "10/5 mg once daily [FDA]."]],
  paed: { tiers: ["Not established [FDA]."], transition: "Adults.", calcNote: "Tablet strengths; no calculator." },
  adj: { renal: "Contraindicated if eGFR < 45, ESRD or dialysis [FDA].", preg: "Not recommended in 2nd and 3rd trimesters [FDA]." },
  tox: { human: "Not described [NEP].", animal: LD, manage: "Supportive [NEP]." },
  contra: ["Serious hypersensitivity to dapagliflozin or saxagliptin [FDA].", "eGFR < 45, ESRD or dialysis [FDA]."],
  ae: { common: ["URTI, UTI, dyslipidaemia, genital infection [UNVERIFIED-KNOWLEDGE]."], serious: ["Ketoacidosis [FDA]", "Pancreatitis; heart failure (saxagliptin) [FDA]", "Volume depletion; urosepsis [FDA]"] },
  monitor: ["eGFR; heart failure signs [FDA]."],
  local: notBT(),
  calc: [],
  sources: [FDA("Dapagliflozin and saxagliptin tablets (generic of QTERN) — Novadoz", "1cfa51fd-8406-404c-b2a8-0fc1068675fb", "2026-04-08"), NEML_SRC],
  dose: { tagline: "SGLT2 + DPP-4 inhibitor — 5/5 mg each morning, up to 10/5 mg; not if eGFR < 45.",
    adult: [{ ind: "Type 2 diabetes", text: "5/5 mg once daily → 10/5 mg." }],
    child: [{ ind: "—", text: "Not established." }] }
});

/*NEXT*/
})();
