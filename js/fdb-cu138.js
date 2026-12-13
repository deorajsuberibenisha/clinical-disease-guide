/* Clinical Disease Guide — Drug monograph database, batch CU-138 (13 Dec 2026): see FDB_M records below — radiodiagnostics, surgical skin antiseptic and skin protectant.
   Sources: current FDA labels (DailyMed set IDs) and WHO guidance where no FDA label exists; shown in the A–Z via fdbExtra.
   Same rules as js/fdb-a2.js. Uses FDB_M from js/fdb-a2.js (must load after it). */
(function () { // CU-138 scope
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

FDB_M("iothalamate-sodium-125i", {
  inn: "Sodium iotalamate I-125 injection (Glofil-125)", atc: "V09CX", cls: "Radiopharmaceutical — GFR measurement", risk: "Moderate",
  linked: ["iohexol", "sodium-iodide-131i"],
  forms: ["4 mL vial: sodium iothalamate about 1 mg/mL (0.5–2 mg/mL) labelled with I-125 [FDA]."],
  moa: "Filtered freely by the glomerulus and not secreted or reabsorbed — its clearance equals GFR [UNVERIFIED-KNOWLEDGE].",
  pk: ["Renal clearance; I-125 half-life about 60 days [UNVERIFIED-KNOWLEDGE]."],
  ind: { adult: ["Measurement of glomerular filtration rate in diagnosis or monitoring of renal disease [FDA]."], paed: ["Not specified on label [UNVERIFIED-KNOWLEDGE]."] },
  adult: [["GFR — continuous IV infusion (Sigman method)", "20–100 µCi (0.74–3.7 MBq) for a 70 kg adult, after an oral water load of 1500 mL 2 h before to give urine flow > 3 mL/min [FDA]."],
    ["GFR — single IV injection (Cohen method)", "10–30 µCi (0.37–1.11 MBq) [FDA]."]],
  paed: { tiers: ["Not specified [UNVERIFIED-KNOWLEDGE]."], transition: "Adults.", calcNote: "Measure dose in a calibrator before giving [FDA]." },
  adj: { other: "Thyroid blockade with iodide may be considered (free I-125) [UNVERIFIED-KNOWLEDGE]." },
  tox: { human: "Radiation dose small at diagnostic activity [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "Hydration, frequent voiding [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Do not give via a central venous line [FDA]."],
  ae: { common: ["None reported [FDA]."], serious: [] },
  monitor: ["Timed blood/urine sampling per method [FDA]."],
  local: notBT(),
  calc: [],
  sources: [FDA("GLOFIL-125 (sodium iothalamate I-125 injection) — Rx", "7f250086-2837-484b-9674-e09856b34cb0", "2019-12-09"), NEML_SRC],
  dose: { tagline: "Glofil-125 — GFR study: 10–30 µCi single IV injection or 20–100 µCi continuous infusion (70 kg adult).",
    adult: [{ ind: "Single injection", text: "10–30 µCi (0.37–1.11 MBq) IV." }, { ind: "Continuous infusion", text: "20–100 µCi (0.74–3.7 MBq)." }],
    child: [{ ind: "Children", text: "Not specified." }] }
});

FDB_M("iodinated-131i-albumin", {
  inn: "Iodinated I-131 albumin injection (Megatope)", atc: "V09XB03", cls: "Radiopharmaceutical — blood/plasma volume", risk: "Moderate",
  linked: ["potassium-iodide", "sodium-iodide-131i", "albumin-human"],
  forms: ["Multiple-dose vials of radio-iodinated human albumin (activity on vial label) [FDA]."],
  moa: "Labelled albumin distributes in plasma; dilution of known activity gives plasma volume, and with haematocrit total blood volume [UNVERIFIED-KNOWLEDGE].",
  pk: ["I-131 half-life about 8 days [UNVERIFIED-KNOWLEDGE]."],
  ind: { adult: ["Determination of total blood and plasma volume in adults [FDA]."], paed: ["Not established [FDA]."] },
  adult: [["Blood / plasma volume", "0.185–1.85 MBq (5–50 µCi) IV; for repeat studies do not exceed 7.4 MBq (200 µCi) in any 1 week [FDA]."],
    ["Thyroid blockade", "Strong iodine (Lugol's) solution 10 drops 3 times daily from ≥ 24 h before, continued 1–2 weeks after [FDA]."]],
  paed: { tiers: ["Not established [FDA]."], transition: "Adults.", calcNote: "Measure in a dose calibrator; shielded syringe [FDA]." },
  adj: { other: "Human albumin — theoretical risk of viral/CJD transmission [UNVERIFIED-KNOWLEDGE]." },
  tox: { human: "Radiation exposure; thyroid uptake of free I-131 if not blocked [FDA].", animal: LD, manage: "Thyroid blockade; hydration [UNVERIFIED-KNOWLEDGE]." },
  contra: ["None known [FDA]."],
  ae: { common: ["Rare hypersensitivity, fever, chills [UNVERIFIED-KNOWLEDGE]."], serious: ["Aseptic meningitis and pyrogenic reactions after (unapproved) cisternography [FDA]"] },
  monitor: ["Radiation safety; thyroid block adherence [FDA]."],
  local: notBT(),
  calc: [],
  sources: [FDA("MEGATOPE (iodinated I-131 albumin) injection — Rx", "62ca4278-8cc9-46b7-8f3c-303ce6a9c155", "2023-09-01"), NEML_SRC],
  dose: { tagline: "Megatope — 5–50 µCi (0.185–1.85 MBq) IV for blood/plasma volume; Lugol's thyroid block; ≤ 200 µCi/week.",
    adult: [{ ind: "Blood volume", text: "0.185–1.85 MBq IV." }],
    child: [{ ind: "Children", text: "Not established." }] }
});

FDB_M("sodium-fluoride-18f", {
  inn: "Sodium fluoride F-18 injection (PET bone imaging)", atc: "V09IX06", cls: "Radiopharmaceutical — PET bone agent", risk: "Moderate",
  linked: ["fludeoxyglucose-18f"],
  forms: ["Multiple-dose vial 370–7400 MBq/mL (10–200 mCi/mL) at end of synthesis, in 0.9% sodium chloride [FDA]."],
  moa: "Fluoride ion exchanges with hydroxyl in hydroxyapatite; uptake reflects bone blood flow and osteoblastic activity [UNVERIFIED-KNOWLEDGE].",
  pk: ["F-18 half-life about 110 min; renal excretion [UNVERIFIED-KNOWLEDGE]."],
  ind: { adult: ["PET imaging of bone to define areas of altered osteogenic activity (e.g. metastases) [FDA]."], paed: ["Reported in about 100 children [FDA]."] },
  adult: [["Bone PET", "300–450 MBq (8–12 mCi) IV; image from about 1 h [FDA]."]],
  paed: { tiers: ["2.1 MBq/kg (range 19–148 MBq / 0.5–4 mCi) used in reported experience [FDA]."], transition: "Adult dose in adults.", calcNote: "2.1 MBq/kg in children [FDA]." },
  adj: { other: "Hydrate and void often to reduce bladder dose [UNVERIFIED-KNOWLEDGE]." },
  tox: { human: "Radiation exposure; small cancer risk [FDA].", animal: LD, manage: "Hydration, frequent voiding [UNVERIFIED-KNOWLEDGE]." },
  contra: ["None [FDA]."],
  ae: { common: ["None reported [FDA]."], serious: ["Allergic reactions/anaphylaxis possible with any injectable [FDA]"] },
  monitor: ["Radiation safety [FDA]."],
  local: notBT(),
  calc: [],
  sources: [FDA("Sodium Fluoride F 18 Injection USP — Rx", "2bbd8f48-fdf9-45cb-8305-124a03f7a52c", "2026-10-23"), NEML_SRC],
  dose: { tagline: "NaF-18 PET — 300–450 MBq (8–12 mCi) IV adults; children about 2.1 MBq/kg (19–148 MBq).",
    adult: [{ ind: "Bone PET", text: "300–450 MBq IV." }],
    child: [{ ind: "Bone PET", text: "2.1 MBq/kg (19–148 MBq)." }] }
});

FDB_M("chlorhexidine-isopropyl-alcohol", {
  inn: "Chlorhexidine gluconate 2% + isopropyl alcohol 70% skin antiseptic (ChloraPrep-type)", atc: "D08AC52", cls: "Antiseptic (biguanide + alcohol)", risk: "Standard",
  linked: ["chlorhexidine", "povidone-iodine", "ethanol"],
  forms: ["Single-use applicators (various volumes): chlorhexidine gluconate 2% w/v + isopropyl alcohol 70% v/v [FDA]."],
  moa: "Alcohol gives rapid kill; chlorhexidine binds to skin for persistent antimicrobial activity [UNVERIFIED-KNOWLEDGE].",
  pk: ["Topical [FDA]."],
  ind: { adult: ["Preparation of the patient's skin before surgery (and vascular access) to reduce bacteria [FDA]."], paed: ["Use with care in premature infants and infants < 2 months (irritation, chemical burns) [FDA]."] },
  adult: [["Dry sites (e.g. abdomen, arm)", "Wet the area completely; back-and-forth strokes for 30 s; air dry about 30 s; do not blot or wipe [FDA]."],
    ["Moist sites (e.g. inguinal fold)", "Back-and-forth strokes for 2 min; air dry about 1 min [FDA]."]],
  paed: { tiers: ["Premature / < 2 months: use with care — chemical burns reported [FDA]."], transition: "Same technique.", calcNote: "Topical; no calculator." },
  adj: { other: "Flammable — let it dry fully and keep drapes off until dry; take care with electrocautery [FDA]." },
  tox: { human: "Alcohol intoxication if swallowed; chemical burns in neonates [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "Supportive [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Allergy to chlorhexidine or any ingredient [FDA].", "Lumbar puncture or contact with meninges [FDA].", "Open skin wounds; general skin cleansing [FDA]."],
  ae: { common: ["Skin irritation [UNVERIFIED-KNOWLEDGE]."], serious: ["Severe allergic reactions/anaphylaxis (wheeze, shock, facial swelling, hives) [FDA]", "Surgical fires if not dry [FDA]", "Chemical burns in preterm infants [FDA]"] },
  monitor: ["Allergy signs; skin in neonates [FDA]."],
  local: notBT(),
  calc: [],
  sources: [FDA("ChloraPrep One-Step (chlorhexidine gluconate 2% w/v, isopropyl alcohol 70% v/v) — OTC", "8528a4f5-5ff4-45f3-e053-2991aa0a804c", "2026-10-23"), NEML_SRC],
  dose: { tagline: "CHG 2% / IPA 70% — scrub 30 s (dry sites) or 2 min (moist sites), let air-dry fully; flammable.",
    adult: [{ ind: "Dry site", text: "30 s scrub, 30 s dry." }, { ind: "Moist site", text: "2 min scrub, 1 min dry." }],
    child: [{ ind: "Preterm / < 2 months", text: "Use with care (burns)." }] }
});

FDB_M("colloidal-oatmeal", {
  inn: "Colloidal oatmeal (skin protectant, 0.007%–100%)", atc: "D02AX", cls: "Skin protectant (OTC)", risk: "Standard",
  linked: ["calamine", "white-soft-paraffin", "zinc-oxide"],
  forms: ["Creams, lotions 1–2% and bath powders (higher %) [FDA]."],
  moa: "Forms a protective film; anti-itch and moisturising (avenanthramides, beta-glucans) [UNVERIFIED-KNOWLEDGE].",
  pk: ["Topical [FDA]."],
  ind: { adult: ["Temporary protection and relief of minor skin irritation and itching from rashes, eczema, poison ivy/oak/sumac, insect bites [FDA]."], paed: ["Used in children [UNVERIFIED-KNOWLEDGE]."] },
  adult: [["Itch / eczema / rashes", "Apply as needed [FDA]. Bath products: soak 15–30 min once or twice daily [UNVERIFIED-KNOWLEDGE]."]],
  paed: { tiers: ["As adults [UNVERIFIED-KNOWLEDGE]."], transition: "Same.", calcNote: "Topical; no calculator." },
  adj: { other: "Oat allergy (rare) [UNVERIFIED-KNOWLEDGE]." },
  tox: { human: "Non-toxic [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "If swallowed, get medical help (label) [FDA]." },
  contra: ["Avoid eyes [FDA]."],
  ae: { common: ["Rare irritation [UNVERIFIED-KNOWLEDGE]."], serious: [] },
  monitor: ["Stop and see a doctor if worse, or lasting > 7 days, or recurring [FDA]."],
  local: notBT("The NEML lists calamine lotion and white soft paraffin as alternatives [BT-NEML]."),
  calc: [],
  sources: [FDA("Everyday Eczema cream (colloidal oatmeal 2%) — OTC", "1dd79ecf-5c5f-4888-e063-6394a90aff0f", "2026-10-14"), NEML_SRC],
  dose: { tagline: "Colloidal oatmeal — apply as needed for itch, eczema, rashes, bites; see doctor if > 7 days.",
    adult: [{ ind: "Itch / eczema", text: "Apply as needed." }],
    child: [{ ind: "Itch / eczema", text: "Apply as needed." }] }
});

/*NEXT*/
})();
