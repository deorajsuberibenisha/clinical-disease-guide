/* Clinical Disease Guide — Drug monograph database, batch CU-137 (13 Dec 2026): see FDB_M records below — parenteral nutrition additives and urographic contrast.
   Sources: current FDA labels (DailyMed set IDs) and WHO guidance where no FDA label exists; shown in the A–Z via fdbExtra.
   Same rules as js/fdb-a2.js. Uses FDB_M from js/fdb-a2.js (must load after it). */
(function () { // CU-137 scope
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

FDB_M("potassium-phosphates", {
  inn: "Potassium phosphates injection (phosphorus 3 mmol/mL + potassium 4.4 mEq/mL)", atc: "B05XA06", cls: "Electrolyte replacement (phosphate)", risk: "High",
  linked: ["sodium-phosphate", "sodium-glycerophosphate", "potassium-chloride"],
  forms: ["Concentrate for IV use after dilution: phosphorus 15 mmol + potassium 22 mEq per 5 mL; 45 mmol + 66 mEq per 15 mL; larger pharmacy bulk vials [FDA]."],
  moa: "Replaces phosphate (ATP, 2,3-DPG, bone, buffering) [UNVERIFIED-KNOWLEDGE].",
  pk: ["Renally excreted [FDA]."],
  ind: { adult: ["Hypophosphataemia when oral/enteral replacement is not possible or enough [FDA].", "Phosphorus source in parenteral nutrition [FDA]."], paed: ["Same, all ages [FDA]."] },
  adult: [["Hypophosphataemia (only if serum K < 4 mEq/L)", "Initial/single dose by serum phosphorus: 1.8 mg/dL to lower normal → 0.16–0.31 mmol/kg; 1–1.7 mg/dL → 0.32–0.43 mmol/kg; < 1 mg/dL → 0.44–0.64 mmol/kg. Max single dose 45 mmol (K 66 mEq) [FDA]."],
    ["Infusion rate (≥ 12 years)", "Dilute in NS or D5W (100–250 mL). Max peripheral 6.8 mmol P/h (K 10 mEq/h); central 15 mmol P/h (K 22 mEq/h); ECG monitoring for faster rates [FDA]."],
    ["Parenteral nutrition", "20–40 mmol phosphorus/day [FDA]."]],
  paed: { tiers: ["Hypophosphataemia: same mmol/kg table as adults (infants < 12 months judged against a lower normal of 4 mg/dL) [FDA].", "PN < 12 months: 2 mmol/kg/day [FDA].", "PN 1–11 years: 1 mmol/kg/day, up to 40 mmol/day [FDA].", "Low phosphate: acute IV 0.16–0.32 mmol/kg over 6 h; IV maintenance 0.5–1.5 mmol/kg over 24 h; oral 1–3 mmol/kg/day in 3–4 doses (Harriet Lane)"], transition: "Adult PN dose from 12 years.", calcNote: "mmol/kg by serum phosphorus band; check potassium load (1.47 mEq K per mmol P)." },
  adj: { renal: "eGFR 30–60: start at the low end. eGFR < 30 or ESRD: contraindicated [FDA].", other: "Use sodium phosphates if serum potassium ≥ 4 mEq/L [FDA]. Calcium–phosphate precipitation in PN [FDA]." },
  tox: { human: "Hyperkalaemia (arrhythmia, arrest), hyperphosphataemia, hypocalcaemia/tetany, metastatic calcification [FDA].", animal: LD, manage: "Stop; treat hyperkalaemia and hypocalcaemia; dialysis if needed [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Hyperkalaemia [FDA].", "Severe renal impairment (eGFR < 30) or ESRD [FDA].", "Hyperphosphataemia [FDA].", "Hypercalcaemia or significant hypocalcaemia [FDA]."],
  ae: { common: ["Infusion-site pain, phlebitis [UNVERIFIED-KNOWLEDGE]."], serious: ["Cardiac arrest with undiluted, bolus or rapid infusion [FDA]", "Pulmonary embolism from precipitates [FDA]", "Hyperkalaemia, hypocalcaemia, hypomagnesaemia [FDA]", "Aluminium toxicity [FDA]"] },
  monitor: ["Phosphorus, potassium, calcium, magnesium, creatinine; ECG at higher rates [FDA]."],
  local: notBT(),
  calc: [],
  sources: [["Harriet Lane", "The Harriet Lane Handbook, 23rd ed. (Johns Hopkins Hospital; Elsevier 2023) — Chapter 30 Formulary and Chapter 31 Drugs in Kidney Failure; children's doses checked Dec 2026", ""], FDA("Potassium phosphates injection USP (phosphorus 3 mmol/mL, potassium 4.4 mEq/mL) — Rx", "fbbd8380-9848-4862-8c73-2f53fcdf7120", "2026-09-17"), ISMP_SRC, NEML_SRC],
  dose: { tagline: "Potassium phosphates IV — 0.16–0.64 mmol/kg by serum phosphate (max 45 mmol), diluted; max 6.8 mmol/h peripheral; only if K < 4.",
    adult: [{ ind: "Hypophosphataemia", text: "0.16–0.64 mmol/kg by level; max 45 mmol." }, { ind: "PN", text: "20–40 mmol/day." }],
    child: [{ ind: "PN < 12 months", text: "2 mmol/kg/day." }, { ind: "PN 1–11 years", text: "1 mmol/kg/day (max 40 mmol)." }, { ind: "Low phosphate (Harriet Lane)", text: "IV 0.16–0.32 mmol/kg over 6 h; oral 1–3 mmol/kg/day in 3–4 doses." }] }
});

FDB_M("trace-elements", {
  inn: "Trace elements injection 4 (zinc + copper + manganese + selenium; Tralement)", atc: "B05XA31", cls: "Parenteral nutrition additive", risk: "Moderate",
  linked: ["zinc-sulfate", "cupric-chloride", "selenious-acid", "multivitamin-infusion", "amino-acids"],
  forms: ["Injection 1 mL vial: zinc 3 mg + copper 0.3 mg + manganese 55 µg + selenium 60 µg per mL [FDA]."],
  moa: "Supplies essential trace elements for enzymes and antioxidant systems [UNVERIFIED-KNOWLEDGE].",
  pk: ["Added to PN only [FDA]."],
  ind: { adult: ["Source of zinc, copper, manganese and selenium in PN when oral/enteral nutrition is not possible, insufficient or contraindicated — patients ≥ 10 kg [FDA]."], paed: ["Children ≥ 10 kg [FDA]."] },
  adult: [["PN (≥ 50 kg)", "1 mL/day added to PN [FDA]. Not suitable if a lower dose of any single element is needed [FDA]."]],
  paed: { tiers: ["10–19 kg: 0.2 mL/day [FDA].", "20–29 kg: 0.4 mL/day [FDA].", "30–39 kg: 0.6 mL/day [FDA].", "40–49 kg: 0.8 mL/day [FDA].", "< 10 kg: not for use [FDA]."], transition: "1 mL/day from 50 kg.", calcNote: "Weight bands from label; extra zinc may be needed [FDA]." },
  adj: { hepatic: "Cholestasis: copper and manganese accumulate — monitor levels [UNVERIFIED-KNOWLEDGE].", other: "Long-term PN: monitor manganese (neurotoxicity) [FDA]." },
  tox: { human: "Manganese neurotoxicity (parkinsonism, MRI basal ganglia changes); copper hepatotoxicity [FDA].", animal: LD, manage: "Stop or reduce product [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Hypersensitivity to zinc or copper [FDA]."],
  ae: { common: [], serious: ["Pulmonary embolism from PN precipitates [FDA]", "Vein damage/thrombosis with hyperosmolar PN [FDA]", "Manganese neurotoxicity; hepatic accumulation [FDA]"] },
  monitor: ["Zinc, copper, selenium, manganese levels in long-term PN; LFTs [FDA]."],
  local: notBT(),
  calc: [],
  sources: [FDA("TRALEMENT (trace elements injection 4) — Rx", "a49ffb90-f307-433e-a86e-aaea6d6a9982", "2024-07-01"), NEML_SRC],
  dose: { tagline: "Tralement — 1 mL/day in PN (≥ 50 kg); children 10–49 kg 0.2–0.8 mL/day by weight band.",
    adult: [{ ind: "PN ≥ 50 kg", text: "1 mL/day." }],
    child: [{ ind: "10–49 kg", text: "0.2 / 0.4 / 0.6 / 0.8 mL/day by 10-kg band." }] }
});

FDB_M("cysteine", {
  inn: "Cysteine hydrochloride injection (PN additive; Elcys)", atc: "B05XB", cls: "Amino acid additive for parenteral nutrition", risk: "Moderate",
  linked: ["amino-acids", "amino-acids-paediatric", "trace-elements"],
  forms: ["Pharmacy bulk package 50 mg/mL (2500 mg/50 mL) [FDA]."],
  moa: "Conditionally essential sulfur amino acid in neonates (immature trans-sulfuration); lowers PN pH, improving calcium/phosphate solubility [UNVERIFIED-KNOWLEDGE].",
  pk: ["Added to amino acid PN solutions [FDA]."],
  ind: { adult: ["Additive to amino acid solutions for neonates on TPN, and for adults/children with severe liver disease on TPN [FDA]."], paed: ["Birth to 17 years [FDA]."] },
  adult: [["Adults and ≥ 12 years", "7 mg cysteine per gram of amino acids (0.14 mL/g AA) [FDA]."]],
  paed: { tiers: ["Birth to < 12 years: 22 mg per g amino acids (0.44 mL/g AA) [FDA]."], transition: "7 mg/g AA from 12 years.", calcNote: "Dose scales with amino acid g/day (e.g. infant 3–4 g AA/kg/day) [FDA]." },
  adj: { renal: "Renal impairment: monitor electrolytes, fluid and renal tests closely [FDA]." },
  tox: { human: "Metabolic acidosis, raised BUN [FDA].", animal: LD, manage: "Reduce dose; adjust acetate [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Hypersensitivity to amino acids [FDA].", "Inborn errors of amino acid metabolism [FDA].", "Pulmonary oedema or acidosis from low cardiac output [FDA]."],
  ae: { common: ["Infusion-site warmth, erythema, phlebitis; flushing, fever, nausea [FDA]."], serious: ["Pulmonary embolism from precipitates [FDA]", "Metabolic acidosis; raised BUN [FDA]"] },
  monitor: ["Acid–base, BUN, ammonia, electrolytes [FDA]."],
  local: notBT(),
  calc: [],
  sources: [FDA("ELCYS (cysteine hydrochloride) injection 50 mg/mL — Rx", "52317b38-b2e6-4a1c-b5b0-43cada0d205e", "2026-04-09"), NEML_SRC],
  dose: { tagline: "Cysteine PN additive — 22 mg/g amino acids (< 12 years) or 7 mg/g (≥ 12 years and adults).",
    adult: [{ ind: "PN", text: "7 mg per g amino acids." }],
    child: [{ ind: "< 12 years", text: "22 mg per g amino acids." }] }
});

FDB_M("amino-acids-paediatric", {
  inn: "Paediatric amino acid injection 10% (TrophAmine-type; with taurine, tyrosine, cysteine source)", atc: "B05BA01", cls: "Parenteral nutrition — amino acids (infant formula)", risk: "Moderate",
  linked: ["amino-acids", "cysteine", "lipid-emulsion", "trace-elements", "multivitamin-infusion"],
  forms: ["10% amino acid injection (pharmacy bulk 500 mL) [FDA]."],
  moa: "Amino acid profile matched to infants (more histidine, tyrosine, taurine; less glycine, methionine, phenylalanine) [UNVERIFIED-KNOWLEDGE].",
  pk: ["Central or peripheral PN [FDA]."],
  ind: { adult: ["Not for adults (infant product) [UNVERIFIED-KNOWLEDGE]."], paed: ["TPN in infants (incl. low birth weight) and young children to prevent nitrogen and weight loss [FDA]."] },
  adult: [["Adults", "Use adult amino acid formulations [UNVERIFIED-KNOWLEDGE]."]],
  paed: { tiers: ["Infants up to 10 kg: 2–2.5 g amino acids/kg/day [FDA].", "> 10 kg: 20–25 g/day for the first 10 kg + 1–1.25 g/day for each kg above 10 kg [FDA]."], transition: "Adult products in older children.", calcNote: "g/kg/day; 10% = 0.1 g/mL." },
  adj: { renal: "Untreated anuria: contraindicated [FDA].", hepatic: "Hepatic coma: contraindicated [FDA].", other: "Add cysteine; give with enough non-protein calories [UNVERIFIED-KNOWLEDGE]." },
  tox: { human: "Raised BUN, hyperammonaemia, metabolic acidosis [FDA].", animal: LD, manage: "Reduce rate/dose [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Untreated anuria [FDA].", "Hepatic coma [FDA].", "Inborn errors of amino acid metabolism (e.g. maple syrup urine disease, isovaleric acidaemia) [FDA].", "Hypersensitivity to any amino acid in the solution [FDA]."],
  ae: { common: ["Water weight gain, oedema, raised BUN, mild acidosis [FDA]."], serious: ["Catheter sepsis, thrombosis (central PN) [FDA]", "PN-associated liver disease [UNVERIFIED-KNOWLEDGE]"] },
  monitor: ["Daily weight, fluid balance; glucose, BUN, ammonia, electrolytes, acid–base, LFTs [FDA]."],
  local: notBT(),
  calc: [],
  sources: [FDA("TrophAmine 10% (amino acid injection) — Rx", "cb6d23ff-3ec5-445a-acbe-f88fd57949bf", "2026-08-19"), NEML_SRC],
  dose: { tagline: "Paediatric amino acids 10% — 2–2.5 g/kg/day (≤ 10 kg); > 10 kg: 20–25 g + 1–1.25 g/kg above 10 kg per day.",
    adult: [{ ind: "Adults", text: "Use adult amino acid solutions." }],
    child: [{ ind: "≤ 10 kg", text: "2–2.5 g/kg/day." }, { ind: "> 10 kg", text: "20–25 g/day + 1–1.25 g/kg above 10 kg." }] }
});

FDB_M("iothalamate-meglumine", {
  inn: "Iotalamate (iothalamate) meglumine 17.2% for retrograde urography (Cysto-Conray II)", atc: "V08AA04", cls: "Iodinated ionic contrast medium (non-vascular)", risk: "Moderate",
  linked: ["diatrizoic-acid", "iohexol", "iopamidol"],
  forms: ["Solution 17.2% w/v, 250 mL bottles (Conray 43 at 43% also used) [FDA]."],
  moa: "Iodine attenuates X-rays to outline the bladder and urethra [UNVERIFIED-KNOWLEDGE].",
  pk: ["Instilled into the bladder; little absorption unless mucosa damaged [UNVERIFIED-KNOWLEDGE]."],
  ind: { adult: ["Retrograde cystography and cystourethrography [FDA]."], paed: ["Same; concentration and volume by size/age [FDA]."] },
  adult: [["Cystography / cystourethrography", "By sterile catheter (gravity or syringe, no excessive pressure), enough volume to fill the bladder; volume varies with patient [FDA]."]],
  paed: { tiers: ["Volume to fill the bladder; varies with age and size [FDA]."], transition: "Same.", calcNote: "Volume to bladder capacity; no calculator." },
  adj: { other: "Laxative the night before unless contraindicated [FDA]." },
  tox: { human: "If given intrathecally: death, convulsions, cerebral haemorrhage, coma, paralysis, arachnoiditis, rhabdomyolysis [FDA].", animal: LD, manage: "Emergency supportive care [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Not for intravascular or intrathecal use (boxed warning) [FDA]."],
  ae: { common: ["Bladder or ureter irritation [FDA]."], serious: ["Hypersensitivity if intravasated [FDA]"] },
  monitor: ["Allergic reactions [UNVERIFIED-KNOWLEDGE]."],
  local: notBT(),
  calc: [],
  sources: [FDA("Cysto-Conray II (iothalamate meglumine injection USP 17.2%) — Rx", "8841ab4d-674d-4beb-88a5-13e35f6005cc", "2020-12-31"), NEML_SRC],
  boxed: "NOT FOR INTRAVASCULAR ADMINISTRATION NOT FOR INTRATHECAL USE [FDA]",
  dose: { tagline: "Cysto-Conray II — instil by catheter to fill the bladder for retrograde cystography; never IV or intrathecal.",
    adult: [{ ind: "Cystography", text: "Volume to fill bladder." }],
    child: [{ ind: "Cystography", text: "Volume to fill bladder (by size)." }] }
});

/*NEXT*/
})();
