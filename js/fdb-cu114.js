/* Clinical Disease Guide — Drug monograph database, batch CU-114 (13 Dec 2026): see FDB_M records below — current FDA labels (DailyMed set IDs).
   Sources: current FDA labels (DailyMed set IDs) — fixed-dose combination products; shown in the A–Z via fdbExtra.
   Same rules as js/fdb-a2.js. Uses FDB_M from js/fdb-a2.js (must load after it). */
(function () { // CU-114 scope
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

FDB_M("lidocaine-epinephrine", {
  inn: "Lidocaine (lignocaine) + adrenaline (epinephrine)", atc: "N01BB52", cls: "Amide local anaesthetic + vasoconstrictor", risk: "Standard",
  linked: ["lidocaine", "epinephrine", "bupivacaine-epinephrine", "articaine-epinephrine"],
  forms: ["Injection lidocaine 0.5%, 1%, 1.5%, 2% with epinephrine 1:200,000 or 1:100,000; dental cartridges 2% with 1:100,000 [UNVERIFIED-KNOWLEDGE]."],
  moa: "Sodium-channel blockade; epinephrine prolongs block and reduces systemic absorption [UNVERIFIED-KNOWLEDGE].",
  pk: ["Onset rapid; duration extended by epinephrine [UNVERIFIED-KNOWLEDGE]."],
  ind: { adult: ["Local or regional anaesthesia by infiltration, peripheral nerve block and central neural (epidural/caudal) techniques [FDA]."], paed: ["Children: reduce dose by age, weight and condition [UNVERIFIED-KNOWLEDGE]."] },
  adult: [["Maximum (healthy adults)", "Lidocaine with epinephrine ≤ 7 mg/kg, and generally ≤ 500 mg total [FDA]."], ["Dose", "Smallest volume/concentration giving the block (procedure table in label) [FDA]."], ["Not for", "IV regional anaesthesia (Bier block) with epinephrine; end-arteries (digits, penis) traditionally avoided [UNVERIFIED-KNOWLEDGE]."]],
  paed: { tiers: ["Reduce dose; do not exceed 7 mg/kg [UNVERIFIED-KNOWLEDGE]."], transition: "Adult limits.", calcNote: "Maximum-dose limits; no calculator." },
  adj: { hepatic: "Reduce in hepatic disease [UNVERIFIED-KNOWLEDGE].", other: "Caution with MAOIs, TCAs, uncontrolled hypertension, heart disease [UNVERIFIED-KNOWLEDGE]." },
  tox: { human: "LAST: perioral numbness, seizures, arrhythmia, cardiovascular collapse [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "Stop injection; airway; benzodiazepines; 20% lipid emulsion; ACLS [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Hypersensitivity to amide-type local anaesthetics [FDA]."],
  ae: { common: ["Dizziness, tinnitus, palpitations (epinephrine) [UNVERIFIED-KNOWLEDGE]."], serious: ["Local anaesthetic systemic toxicity [FDA]", "Chondrolysis with intra-articular infusions [FDA]", "Methaemoglobinaemia [FDA]"] },
  monitor: ["ECG, BP, neurological status during large doses [UNVERIFIED-KNOWLEDGE]."],
  local: notBT(),
  calc: [],
  sources: [["Harriet Lane", "The Harriet Lane Handbook, 23rd ed. (Johns Hopkins Hospital; Elsevier 2023) — Chapter 30 Formulary and Chapter 31 Drugs in Kidney Failure; children's doses checked Dec 2026", ""], FDA("XYLOCAINE (lidocaine HCl and epinephrine) injection", "27c2e78d-d037-470d-b4fa-44c33d78f788", "2026-11-13"), NEML_SRC],
  dose: { tagline: "Lidocaine with adrenaline — max 7 mg/kg (≤ 500 mg) in healthy adults; aspirate before injecting.",
    adult: [{ ind: "Local / regional anaesthesia", text: "Smallest effective dose; max 7 mg/kg, ≤ 500 mg." }],
    child: [{ ind: "Children", text: "Reduced dose; ≤ 7 mg/kg." }] }
});

FDB_M("bupivacaine-epinephrine", {
  inn: "Bupivacaine + adrenaline (epinephrine)", atc: "N01BB51", cls: "Long-acting amide local anaesthetic (± vasoconstrictor)", risk: "Standard",
  linked: ["bupivacaine", "epinephrine", "lidocaine-epinephrine", "bupivacaine-meloxicam"],
  forms: ["Injection 0.25%, 0.5%, 0.75% with or without epinephrine 1:200,000 (2.5, 5, 7.5 mg/mL) [FDA]."],
  moa: "Sodium-channel blockade with long duration [UNVERIFIED-KNOWLEDGE].",
  pk: ["Long-acting; epinephrine prolongs block [UNVERIFIED-KNOWLEDGE]."],
  ind: { adult: ["Local or regional anaesthesia/analgesia for surgery, dental/oral surgery, diagnostic/therapeutic and obstetric procedures (concentration by block) [FDA]."], paed: ["Not recommended < 12 years [FDA]."] },
  adult: [["Dose", "Smallest dose and concentration for the block (label table); incremental injection with aspiration [FDA]."], ["Daily maximum", "Do not exceed 400 mg in 24 h [FDA]."], ["Dental", "0.5% with epinephrine; total per sitting ≤ 90 mg in a healthy adult [FDA]."], ["Obstetric epidural", "0.75% not recommended [FDA]."]],
  paed: { tiers: ["< 12 years: not recommended [FDA]."], transition: "Adult dosing from 12 years.", calcNote: "Procedure-based; no calculator." },
  adj: { hepatic: "Reduce in hepatic disease [UNVERIFIED-KNOWLEDGE].", other: "Cardiotoxic — avoid inadvertent IV injection [FDA]." },
  tox: { human: "Cardiac arrest with difficult resuscitation; seizures [FDA].", animal: LD, manage: "Airway; benzodiazepines; lipid emulsion 20%; prolonged CPR [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Obstetric paracervical block [FDA].", "IV regional anaesthesia (Bier block) [FDA].", "Hypersensitivity to bupivacaine or amide anaesthetics [FDA]."],
  ae: { common: ["Hypotension, nausea, vomiting, bradycardia (neuraxial) [UNVERIFIED-KNOWLEDGE]."], serious: ["Cardiac arrest in obstetric epidural use (0.75%) [FDA]", "LAST; chondrolysis; methaemoglobinaemia [FDA]"] },
  monitor: ["ECG, BP, neurological status; test dose for epidural [FDA]."],
  local: notBT(),
  calc: [],
  sources: [FDA("MARCAINE / MARCAINE WITH EPINEPHRINE (bupivacaine HCl ± epinephrine) — Hospira", "67578b56-7540-487e-1fba-481255620e78", "2026-10-23"), NEML_SRC],
  dose: { tagline: "Bupivacaine ± adrenaline — smallest effective dose, ≤ 400 mg/24 h; 0.75% not for obstetric epidural; not < 12 years.",
    boxedTitle: "Risk of cardiac arrest with use in obstetrical anaesthesia", boxed: "There have been reports of cardiac arrest with difficult resuscitation or death during use of MARCAINE for epidural anesthesia in obstetrical patients. In most cases, this has followed use of the 0.75% (7.5 mg/mL) concentration. Resuscitation has been difficult or impossible despite apparently adequate preparation and appropriate management. Cardiac arrest has occurred after convulsions resulting from systemic toxicity, presumably following unintentional intravascular injection. The 0.75% (7.5 mg/mL) concentration of MARCAINE is not recommended for obstetrical anesthesia and should be reserved for surgical procedures where a high degree of muscle relaxation and prolonged effect are necessary. [FDA]",
    adult: [{ ind: "Local / regional anaesthesia", text: "Per block table; ≤ 400 mg/24 h." }],
    child: [{ ind: "< 12 years", text: "Not recommended." }] }
});

FDB_M("articaine-epinephrine", {
  inn: "Articaine + adrenaline (epinephrine) (dental)", atc: "N01BB58", cls: "Amide local anaesthetic + vasoconstrictor (dental)", risk: "Standard",
  linked: ["epinephrine", "lidocaine-epinephrine", "prilocaine-epinephrine"],
  forms: ["Dental cartridges articaine 4% (68 mg/1.7 mL) with epinephrine 1:100,000 or 1:200,000 [FDA]."],
  moa: "Sodium-channel blockade; thiophene ring improves bone penetration [UNVERIFIED-KNOWLEDGE].",
  pk: ["Rapid onset; ester side chain hydrolysed in plasma [UNVERIFIED-KNOWLEDGE]."],
  ind: { adult: ["Local, infiltrative or conductive anaesthesia for simple and complex dental procedures [FDA]."], paed: ["From 4 years [FDA]."] },
  adult: [["Maximum", "Articaine 7 mg/kg (0.175 mL/kg) [FDA]."], ["Typical", "Infiltration 0.5–2.5 mL; nerve block 0.5–3.4 mL [UNVERIFIED-KNOWLEDGE]."]],
  paed: { tiers: ["4–16 years: maximum 7 mg/kg [FDA].", "< 4 years: not established [FDA]."], transition: "Same limit.", calcNote: "Maximum-dose limit; no calculator." },
  adj: { hepatic: "Caution in severe liver disease [FDA]." },
  tox: { human: "LAST; paraesthesia after blocks [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "Airway; benzodiazepines; lipid emulsion [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Sulfite hypersensitivity [FDA].", "Hypersensitivity to amide anaesthetics [UNVERIFIED-KNOWLEDGE]."],
  ae: { common: ["Pain at injection site, headache [UNVERIFIED-KNOWLEDGE]."], serious: ["Persistent paraesthesia (lip/tongue) [UNVERIFIED-KNOWLEDGE]", "Methaemoglobinaemia; LAST [FDA]"] },
  monitor: ["Observe after injection [UNVERIFIED-KNOWLEDGE]."],
  local: notBT(),
  calc: [],
  sources: [FDA("SEPTOCAINE (articaine HCl and epinephrine) injection — Septodont", "0eba0bd2-ccb6-4f7e-8d0c-e4b4e6cdce03", "2024-10-23"), NEML_SRC],
  dose: { tagline: "Dental articaine 4% with adrenaline — max 7 mg/kg (adults and children ≥ 4 years).",
    adult: [{ ind: "Dental anaesthesia", text: "Max 7 mg/kg." }],
    child: [{ ind: "4–16 years", text: "Max 7 mg/kg." }] }
});

FDB_M("prilocaine-epinephrine", {
  inn: "Prilocaine + adrenaline (epinephrine) (dental)", atc: "N01BB54", cls: "Amide local anaesthetic + vasoconstrictor (dental)", risk: "Standard",
  linked: ["epinephrine", "articaine-epinephrine", "lidocaine-prilocaine"],
  forms: ["Dental cartridges prilocaine 4% with epinephrine 1:200,000, 1.8 mL [FDA]."],
  moa: "Sodium-channel blockade [UNVERIFIED-KNOWLEDGE].",
  pk: ["Metabolite o-toluidine can cause methaemoglobinaemia [UNVERIFIED-KNOWLEDGE]."],
  ind: { adult: ["Local anaesthesia in dentistry by nerve block or infiltration [FDA]."], paed: ["Reduced doses by age and weight [FDA]."] },
  adult: [["Maximum", "< 70 kg: 8 mg/kg; ≥ 70 kg: 600 mg (8 cartridges) per single injection [FDA]."], ["Dose", "Least volume giving effective anaesthesia [FDA]."]],
  paed: { tiers: ["Reduce dose for age, weight and condition (e.g. 5-year-old, 23 kg: 150–200 mg max) [FDA]."], transition: "Adult limits.", calcNote: "Maximum-dose limits; no calculator." },
  adj: { other: "Avoid with other methaemoglobin-inducing drugs [UNVERIFIED-KNOWLEDGE]." },
  tox: { human: "Methaemoglobinaemia; LAST [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "Methylene blue for methaemoglobinaemia; lipid emulsion [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Hypersensitivity to amide local anaesthetics [FDA].", "Congenital or idiopathic methaemoglobinaemia [FDA]."],
  ae: { common: ["Injection-site pain, palpitations [UNVERIFIED-KNOWLEDGE]."], serious: ["Methaemoglobinaemia [FDA]", "LAST [FDA]"] },
  monitor: ["Cyanosis after large doses [UNVERIFIED-KNOWLEDGE]."],
  local: notBT(),
  calc: [],
  sources: [FDA("CITANEST FORTE DENTAL (prilocaine HCl 4% and epinephrine 1:200,000) — Dentsply", "60c8710b-ae55-4fdf-e053-2991aa0adc75", "2024-02-29"), NEML_SRC],
  dose: { tagline: "Dental prilocaine 4% with adrenaline — max 8 mg/kg (< 70 kg) or 600 mg; methaemoglobinaemia risk.",
    adult: [{ ind: "Dental anaesthesia", text: "Max 8 mg/kg or 600 mg." }],
    child: [{ ind: "Children", text: "Reduced dose by weight." }] }
});

FDB_M("lidocaine-tetracaine", {
  inn: "Lidocaine + tetracaine (topical cream)", atc: "N01BB52", cls: "Topical amide + ester local anaesthetic", risk: "Standard",
  linked: ["lidocaine", "tetracaine", "lidocaine-prilocaine"],
  forms: ["Cream lidocaine 7% / tetracaine 7% (self-occluding; 30 g, 60 g) [FDA]."],
  moa: "Dermal sodium-channel blockade [UNVERIFIED-KNOWLEDGE].",
  pk: ["Onset 20–60 min [FDA]."],
  ind: { adult: ["Topical analgesia on intact skin for superficial dermatological procedures (dermal fillers, laser therapy, tattoo removal) in adults [FDA]."], paed: ["Not established [FDA]."] },
  adult: [["Filler, laser resurfacing, pulsed-dye laser", "Apply to intact skin 20–30 min before; amount by area per label table [FDA]."], ["Tattoo removal", "Apply 60 min before [FDA]."], ["Removal", "Peel off the dried film [UNVERIFIED-KNOWLEDGE]."]],
  paed: { tiers: ["Not established; accidental exposure in children may be serious [FDA]."], transition: "Adults.", calcNote: "Area-based; no calculator." },
  adj: { other: "Avoid eyes and broken skin [UNVERIFIED-KNOWLEDGE]." },
  tox: { human: "Systemic LAST if applied too widely or too long [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "Remove cream; supportive [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Sensitivity to lidocaine, tetracaine, amide or ester anaesthetics [FDA].", "PABA hypersensitivity [FDA]."],
  ae: { common: ["Erythema, skin discoloration, oedema at site [UNVERIFIED-KNOWLEDGE]."], serious: ["Methaemoglobinaemia; systemic toxicity with overuse [FDA]"] },
  monitor: ["Skin; application time [UNVERIFIED-KNOWLEDGE]."],
  local: notBT(),
  calc: [],
  sources: [FDA("PLIAGLIS (lidocaine and tetracaine) cream 7%/7% — IPG", "d854faa5-0af8-4684-b5cd-a0b8a91fb7cd", "2026-03-09"), NEML_SRC],
  dose: { tagline: "Lidocaine/tetracaine 7%/7% peel cream — apply 20–60 min before skin procedures (adults).",
    adult: [{ ind: "Superficial skin procedures", text: "20–30 min (60 min for tattoo removal)." }],
    child: [{ ind: "—", text: "Not established." }] }
});

/*NEXT*/
})();
