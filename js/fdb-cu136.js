/* Clinical Disease Guide — Drug monograph database, batch CU-136 (13 Dec 2026): see FDB_M records below — antihistamine–decongestant liquids and urological/peritoneal solutions.
   Sources: current FDA labels (DailyMed set IDs) and WHO guidance where no FDA label exists; shown in the A–Z via fdbExtra.
   Same rules as js/fdb-a2.js. Uses FDB_M from js/fdb-a2.js (must load after it). */
(function () { // CU-136 scope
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

const WHO_MAL = ["WHO-GL", "WHO guidelines for malaria — WHO, 2025 (MAGICapp; incl. Annex: dosing of ACTs by body weight)", "https://www.who.int/publications/i/item/guidelines-for-malaria"];
const WHO_HIV = ["WHO-GL", "Consolidated guidelines on HIV prevention, testing, treatment, service delivery and monitoring — WHO, 2021 (with 2025 updates)", "https://www.who.int/publications/i/item/9789240031593"];
const OTC = "OTC monograph product — label 'Drug Facts'; many brands.";

FDB_M("chlorphenamine-pseudoephedrine", {
  inn: "Chlorphenamine 2 mg + pseudoephedrine 30 mg per 5 mL (oral liquid)", atc: "R01BA52", cls: "Sedating antihistamine + decongestant", risk: "Standard",
  linked: ["chlorphenamine", "pseudoephedrine", "brompheniramine-pseudoephedrine", "triprolidine-pseudoephedrine"],
  forms: ["Oral liquid per 5 mL: chlorphenamine maleate 2 mg + pseudoephedrine hydrochloride 30 mg [FDA]."],
  moa: "H1 blockade plus α-adrenergic nasal decongestion [UNVERIFIED-KNOWLEDGE].",
  pk: ["Every 4–6 h [FDA]."],
  ind: { adult: ["Hay fever symptoms (runny nose, sneezing, itchy nose/throat/eyes) and nasal congestion from colds or allergy [FDA]."], paed: ["From 6 years; < 6 years ask a doctor [FDA]."] },
  adult: [["Allergic rhinitis / cold congestion (> 12 years)", "10 mL every 4–6 h; max 4 doses in 24 h [FDA]."]],
  paed: { tiers: ["6 to < 12 years: 5 mL every 4–6 h; max 4 doses/24 h [FDA].", "< 6 years: ask a doctor [FDA]."], transition: "Adult dose over 12 years.", calcNote: "Fixed volumes; no calculator." },
  adj: { other: "Heart disease, hypertension, thyroid disease, diabetes, prostate enlargement, glaucoma: ask a doctor first [UNVERIFIED-KNOWLEDGE]. Do not use to sedate a child [FDA]." },
  tox: { human: "Sympathomimetic (agitation, hypertension, tachycardia) and anticholinergic toxicity; paradoxical excitation in children [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "Supportive; benzodiazepines for agitation [UNVERIFIED-KNOWLEDGE]." },
  contra: ["MAOI now or within 2 weeks [FDA]."],
  ae: { common: ["Drowsiness, dry mouth, nervousness, insomnia, dizziness [UNVERIFIED-KNOWLEDGE]."], serious: ["Hypertension, arrhythmia [UNVERIFIED-KNOWLEDGE]"] },
  monitor: ["Sedation; BP in hypertensives [UNVERIFIED-KNOWLEDGE]."],
  local: notBT(),
  calc: [],
  sources: [FDA("LoHist-D (chlorpheniramine maleate 2 mg / pseudoephedrine HCl 30 mg per 5 mL) — OTC", "efaa354e-c25c-405b-9d30-001c2796978c", "2026-11-03"), NEML_SRC],
  dose: { tagline: "Chlorphenamine/pseudoephedrine 2/30 mg per 5 mL — 10 mL every 4–6 h (6–11 y: 5 mL); max 4 doses/day.",
    adult: [{ ind: "> 12 years", text: "10 mL every 4–6 h; max 4 doses/24 h." }],
    child: [{ ind: "6–11 years", text: "5 mL every 4–6 h; max 4 doses/24 h." }, { ind: "< 6 years", text: "Ask a doctor." }] }
});

FDB_M("brompheniramine-pseudoephedrine", {
  inn: "Brompheniramine 1 mg + pseudoephedrine 15 mg per 5 mL (oral liquid)", atc: "R01BA52", cls: "Sedating antihistamine + decongestant", risk: "Standard",
  linked: ["brompheniramine", "pseudoephedrine", "chlorphenamine-pseudoephedrine", "brompheniramine-pseudoephedrine-dextromethorphan"],
  forms: ["Oral liquid per 5 mL: brompheniramine maleate 1 mg + pseudoephedrine hydrochloride 15 mg [FDA]."],
  moa: "H1 blockade plus nasal decongestion [UNVERIFIED-KNOWLEDGE].",
  pk: ["Every 4–6 h [FDA]."],
  ind: { adult: ["Runny nose, sneezing, itchy nose/throat/eyes and nasal congestion from colds, hay fever or respiratory allergies [FDA]."], paed: ["From 6 years; < 6 years consult a doctor [FDA]."] },
  adult: [["Cold / allergy (≥ 12 years)", "20 mL every 4–6 h; max 80 mL (16 teaspoons) in 24 h [FDA]."]],
  paed: { tiers: ["6 to < 12 years: 10 mL every 4–6 h; max 40 mL in 24 h [FDA].", "< 6 years: consult a doctor [FDA]."], transition: "Adult dose from 12 years.", calcNote: "Fixed volumes; no calculator." },
  adj: { other: "Heart disease, hypertension, thyroid disease, diabetes, prostate enlargement, glaucoma: ask a doctor [UNVERIFIED-KNOWLEDGE]." },
  tox: { human: "Sympathomimetic and anticholinergic toxicity [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "Supportive [UNVERIFIED-KNOWLEDGE]." },
  contra: ["MAOI now or within 2 weeks [FDA]."],
  ae: { common: ["Drowsiness, excitability in children, nervousness, insomnia [UNVERIFIED-KNOWLEDGE]."], serious: ["Hypertension, arrhythmia [UNVERIFIED-KNOWLEDGE]"] },
  monitor: ["Sedation [UNVERIFIED-KNOWLEDGE]."],
  local: notBT(),
  calc: [],
  sources: [FDA("RYNEX PSE (brompheniramine maleate 1 mg / pseudoephedrine HCl 15 mg per 5 mL) — OTC", "2f2d9b5a-f66b-4928-8d43-402ef9efcfdf", "2026-03-05"), NEML_SRC],
  dose: { tagline: "Brompheniramine/pseudoephedrine 1/15 mg per 5 mL — 20 mL every 4–6 h (6–11 y: 10 mL).",
    adult: [{ ind: "≥ 12 years", text: "20 mL every 4–6 h; max 80 mL/24 h." }],
    child: [{ ind: "6–11 years", text: "10 mL every 4–6 h; max 40 mL/24 h." }] }
});

FDB_M("methenamine-methylthioninium-hyoscyamine", {
  inn: "Methenamine + methylthioninium chloride + phenyl salicylate + benzoic acid + hyoscyamine (Uribel/Urelle-type)", atc: "G04BX", cls: "Urinary antiseptic + analgesic + antispasmodic", risk: "Moderate",
  linked: ["methenamine", "methylthioninium-chloride", "hyoscyamine", "phenazopyridine", "flavoxate"],
  forms: ["Tablet: methenamine 81.6 mg, benzoic acid 9 mg, phenyl salicylate 36.2 mg, methylene blue 10.8 mg, hyoscyamine sulfate 0.12 mg [FDA]."],
  moa: "Methenamine releases formaldehyde in acid urine; methylene blue mild antiseptic; phenyl salicylate analgesic; hyoscyamine relaxes bladder smooth muscle [UNVERIFIED-KNOWLEDGE].",
  pk: ["Four times daily with plenty of fluid [FDA]."],
  ind: { adult: ["Symptoms of irritative voiding; relief of pain, inflammation and hypermotility with lower UTI or after urological procedures [FDA]. Not a treatment for the infection itself [UNVERIFIED-KNOWLEDGE]."], paed: ["Not recommended ≤ 6 years [FDA]."] },
  adult: [["Irritative voiding symptoms", "1 tablet orally 4 times daily followed by liberal fluid intake [FDA]."]],
  paed: { tiers: ["Older children: individualise [FDA].", "≤ 6 years: not recommended [FDA]."], transition: "Adults.", calcNote: "Fixed dose; no calculator." },
  adj: { other: "Methylene blue with SSRIs/SNRIs/MAOIs: serotonin syndrome risk [UNVERIFIED-KNOWLEDGE]. G6PD deficiency: haemolysis risk (methylene blue) [UNVERIFIED-KNOWLEDGE]." },
  tox: { human: "Anticholinergic toxicity (rapid pulse, dizziness, blurred vision) [FDA].", animal: LD, manage: "Stop; supportive [FDA]." },
  contra: ["Hypersensitivity to ingredients [FDA].", "Weigh risk: cardiac disease (arrhythmia, heart failure, coronary disease, mitral stenosis), GI obstruction, glaucoma, myasthenia gravis, urinary retention [FDA]."],
  ae: { common: ["Blue or blue-green urine and stools (harmless) [FDA].", "Dry mouth, flushing, blurred vision, rapid pulse, dizziness [FDA]."], serious: ["Acute urinary retention [FDA]"] },
  monitor: ["Stop if rapid pulse, dizziness or blurred vision [FDA]."],
  local: notBT(),
  calc: [],
  sources: [FDA("URIBEL TABS (methenamine, benzoic acid, phenyl salicylate, methylene blue, hyoscyamine sulfate; unapproved drug) — Rx", "09821e01-1135-e75c-e063-6294a90a3451", "2026-12-03"), NEML_SRC],
  dose: { tagline: "Uribel-type urinary analgesic/antiseptic — 1 tablet 4 times daily with plenty of fluid; turns urine blue.",
    adult: [{ ind: "Irritative voiding", text: "1 tablet 4 times daily." }],
    child: [{ ind: "≤ 6 years", text: "Not recommended." }] }
});

FDB_M("citric-acid-gluconolactone-magnesium-carbonate", {
  inn: "Citric acid + glucono-δ-lactone + magnesium carbonate irrigation (Renacidin)", atc: "G04BX", cls: "Urinary calculus-dissolving irrigant", risk: "Moderate",
  linked: ["potassium-citrate", "acetohydroxamic-acid"],
  forms: ["Irrigation 30 mL single-use container: citric acid 1980.6 mg + glucono-δ-lactone 59.4 mg + magnesium carbonate 980.4 mg [FDA]."],
  moa: "Acidic citrate solution chelates and dissolves magnesium ammonium phosphate (struvite) and apatite stones [UNVERIFIED-KNOWLEDGE].",
  pk: ["Local bladder irrigation [FDA]."],
  ind: { adult: ["Dissolution of struvite or apatite bladder calculi by intermittent irrigation (alternative or adjunct to surgery) [FDA].", "Prevention of encrustation of indwelling urethral catheters and cystostomy tubes [FDA]."], paed: ["Not stated on label [UNVERIFIED-KNOWLEDGE]."] },
  adult: [["Bladder calculi", "Instil 30 mL via catheter/cystostomy; clamp 30–60 min; drain; repeat 4–6 times daily; monitor dissolution [FDA]."],
    ["Catheter encrustation prevention", "Instil 30 mL; clamp 10 min; drain; 3 times daily [FDA]."]],
  paed: { tiers: ["Not stated [UNVERIFIED-KNOWLEDGE]."], transition: "Adults.", calcNote: "Fixed volume; no calculator." },
  adj: { renal: "Stop if serum creatinine rises [FDA].", other: "Stop at once for fever, UTI signs or persistent flank pain [FDA]. Do not combine containers for continuous irrigation [FDA]." },
  tox: { human: "Hypermagnesaemia (if absorbed, e.g. with extravasation or renal failure) [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "Stop; check magnesium and creatinine [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Urinary tract extravasation [FDA]."],
  ae: { common: ["Bladder irritability; chemical cystitis (≈ 3%) [FDA]."], serious: ["Urosepsis if used with infection [UNVERIFIED-KNOWLEDGE]"] },
  monitor: ["Creatinine, magnesium, urine culture; signs of infection [UNVERIFIED-KNOWLEDGE]."],
  local: notBT(),
  calc: [],
  sources: [FDA("RENACIDIN (citric acid, glucono-delta-lactone and magnesium carbonate) irrigation — Rx", "13a9bbba-db21-4cba-991c-5d8afaf2ed74", "2019-12-17"), NEML_SRC],
  dose: { tagline: "Renacidin — 30 mL bladder instillation, clamp 30–60 min, 4–6 times daily for struvite stones (10 min, 3×/day for catheter encrustation).",
    adult: [{ ind: "Bladder stones", text: "30 mL, clamp 30–60 min, 4–6×/day." }, { ind: "Catheter encrustation", text: "30 mL, clamp 10 min, 3×/day." }],
    child: [{ ind: "Children", text: "Not stated." }] }
});

FDB_M("icodextrin", {
  inn: "Icodextrin 7.5% peritoneal dialysis solution (Extraneal)", atc: "B05DA", cls: "Peritoneal dialysis solution (glucose polymer osmotic agent)", risk: "High",
  linked: ["compound-sodium-lactate"],
  forms: ["PD solution: icodextrin 7.5 g/100 mL in electrolyte solution with lactate 40 mEq/L (1.5 L, 2 L, 2.5 L bags) [FDA]."],
  moa: "Large glucose polymer that stays in the peritoneal cavity and draws fluid by colloid osmosis over long dwells [UNVERIFIED-KNOWLEDGE].",
  pk: ["Absorbed via lymphatics; metabolised to maltose and oligosaccharides [UNVERIFIED-KNOWLEDGE]."],
  ind: { adult: ["Single daily exchange for the long (8–16 h) dwell in CAPD or APD for kidney failure [FDA].", "Better long-dwell ultrafiltration and creatinine/urea clearance than 4.25% dextrose in high/high-average transporters [FDA]."], paed: ["Not established [FDA]."] },
  adult: [["Long dwell (CAPD/APD)", "One exchange per day, intraperitoneal only, run in over 10–20 min; dwell 8–16 h. Volume and regimen set by the nephrologist [FDA]."]],
  paed: { tiers: ["Not established [FDA]."], transition: "Adults.", calcNote: "Volume individualised; no calculator." },
  adj: { other: "Never IV or intra-arterial [FDA]. Blood glucose: use glucose-specific meters — GDH-PQQ and some other strips give falsely high readings (maltose), which can hide true hypoglycaemia [FDA]." },
  tox: { human: "Raised maltose; fluid overload or dehydration with wrong regimen [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "Drain; adjust regimen [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Hypersensitivity to icodextrin [FDA].", "Maltose or isomaltose intolerance [FDA].", "Glycogen storage disease [FDA].", "Severe lactic acidosis [FDA]."],
  ae: { common: ["Rash [FDA]."], serious: ["Serious hypersensitivity reactions [FDA]", "Encapsulating peritoneal sclerosis [FDA]", "Peritonitis [FDA]", "Falsely raised glucose readings → missed hypoglycaemia [FDA]"] },
  monitor: ["Fluid balance, weight, electrolytes; glucose with glucose-specific method; peritonitis signs [FDA]."],
  local: notBT(),
  calc: [],
  sources: [FDA("EXTRANEAL (icodextrin) peritoneal dialysis solution — Rx", "d5b85158-b0d6-4855-9d07-8d1b3ad9ab71", "2025-06-30"), NEML_SRC],
  dose: { tagline: "Icodextrin 7.5% PD solution — one long-dwell (8–16 h) exchange daily; use glucose-specific meters.",
    adult: [{ ind: "CAPD/APD long dwell", text: "1 exchange/day; dwell 8–16 h." }],
    child: [{ ind: "Children", text: "Not established." }] }
});

/*NEXT*/
})();
