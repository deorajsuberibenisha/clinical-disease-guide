/* Clinical Disease Guide — Drug monograph database, batch CU-69 (11 Dec 2026): insulin (pork), iotrolan, mangafodipir, adipiodone (iodipamide), fidanacogene elaparvovec.
   Sources: UK SmPC (electronic medicines compendium) and Health Canada product monographs — no current US labels for these products.
   Same rules as js/fdb-a2.js. Uses FDB_M from js/fdb-a2.js (must load after it). */
(function () { // CU-69 scope
const NEML_SRC = ["BT-NEML", "National Essential Medicines List 2025 — Ministry of Health, Bhutan", ""];
const notBT = (alt) => ({ neml: "Not on the Bhutan NEML 2025 [BT-NEML]." + (alt ? " " + alt : ""), strengths: "Not available through the Bhutan formulary.", stg: "Not in Bhutan STG 2024 [BT-STG]." });
const LD = "Animal LD50: Not established in primary source. [NEP]";
const ADULT = { min_age_months: 216, max_age_months: null, min_weight_kg: null, max_weight_kg: null };
const pop = (a, b, w1, w2) => ({ min_age_months: a, max_age_months: b, min_weight_kg: w1, max_weight_kg: w2 });
const UK = (t, id, rev) => ["UK-SmPC", t + " — SmPC, revised " + rev + " (electronic medicines compendium)", "https://www.medicines.org.uk/emc/product/" + id + "/smpc"];
const ISMP_SRC = ["ISMP", "ISMP list of high-alert medications in acute care settings — ISMP/ECRI", "https://home.ecri.org/blogs/guidance-insights-tools/high-alert-medications-in-acute-care-settings"];
const HC = (t, pdf, rev) => ["HC-PM", t + " — Product Monograph, " + rev + " (Health Canada Drug Product Database)", pdf];

FDB_M("insulin-pork", {
  inn: "Insulin (pork) — porcine insulin", atc: "A10AB03 A10AD03 A10AC03 A10AE03", cls: "Animal (porcine) insulin: neutral (soluble), isophane, 30/70 mix", risk: "High-alert — insulin (all forms) is on the ISMP list of high-alert medications [ISMP]",
  linked: ["insulin-human", "insulin-glargine", "glucagon"],
  forms: ["Hypurin Porcine Neutral (soluble) vials and cartridges; Isophane; 30/70 Mix — 100 units/mL [UK-SmPC]."],
  moa: "Replaces endogenous insulin [UNVERIFIED-KNOWLEDGE].",
  pk: ["Neutral SC: onset 30–60 min, duration 6–8 h, peak mid-range [UK-SmPC]."],
  ind: { adult: ["Insulin-dependent diabetes mellitus; neutral insulin when prompt onset and short duration are needed — intermittent, short-term or emergency therapy, initial stabilisation, labile diabetes; can be mixed with longer-acting insulins [UK-SmPC]."], paed: ["Dose individualised by the physician [UK-SmPC]."] },
  adult: [["Dose", "To be determined by the physician according to the patient's needs [UK-SmPC]."], ["Route", "Usually SC; IM or IV when necessary (neutral) [UK-SmPC]."], ["Switching", "Patients moved from other insulins may need dose changes [UK-SmPC]."], ["Sites", "Rotate within a region (lipodystrophy, cutaneous amyloidosis) [UK-SmPC]."]],
  paed: { tiers: ["Individualised dosing [UK-SmPC]."], transition: "Individualised.", calcNote: "Insulin is titrated to glucose — no calculator." },
  adj: { other: "Requirements rise with illness, surgery, puberty and stress; insulin resistance may need > 200 units/day [UK-SmPC]. With pioglitazone watch for heart failure [UK-SmPC]." },
  tox: { human: "Hypoglycaemia (sweating, tremor, confusion, seizures, coma); hypokalaemia [UK-SmPC].", animal: LD, manage: "Oral glucose if mild; glucagon IM/IV/SC if moderately severe; IV strong dextrose if comatose or no response [UK-SmPC]." },
  contra: ["Hypoglycaemia [UK-SmPC].", "Hypersensitivity to insulin or excipients [UK-SmPC]."],
  ae: { common: ["Hypoglycaemia (most common); weight gain [UK-SmPC].", "Injection-site reactions; lipodystrophy [UK-SmPC]."], serious: ["Severe hypoglycaemia [UK-SmPC]", "Generalised hypersensitivity, anaphylaxis, angioedema (rare) [UK-SmPC]", "Hypokalaemia [UK-SmPC]"] },
  monitor: ["Blood glucose; urine ketones [UK-SmPC].", "Hypoglycaemia awareness may be reduced (elderly, beta-blockers, long diabetes) [UK-SmPC]."],
  local: notBT("Human insulins are the NEML insulins [UNVERIFIED-KNOWLEDGE]."),
  calc: [],
  sources: [UK("Hypurin Porcine Neutral Vials (PL 29831/0126)", 1673, "20 Aug 2020"), ISMP_SRC, NEML_SRC],
  dose: { tagline: "Porcine insulin (neutral, isophane, 30/70) — dose individualised to glucose; neutral SC onset 30–60 min, lasts 6–8 h.",
    adult: [{ ind: "Insulin-dependent diabetes", text: "Individualised SC (neutral also IM/IV) dosing by glucose monitoring." }],
    child: [{ ind: "Diabetes", text: "Individualised." }] }
});

FDB_M("iotrolan", {
  inn: "Iotrolan", atc: "V08AB06", cls: "Non-ionic dimeric iodinated contrast medium (intrathecal)", risk: "Standard",
  linked: ["iohexol", "iopamidol"],
  forms: ["Injection 240 mg I/mL and 300 mg I/mL — intrathecal use only [HC-PM]."],
  moa: "Radiopaque iodinated contrast [HC-PM].",
  pk: ["Intrathecal [HC-PM]."],
  ind: { adult: ["Adults: lumbar, cervical and total columnar myelography; CT of spinal and subarachnoid spaces [HC-PM]."], paed: ["Myelography in children not established [HC-PM]."] },
  adult: [["Volumes (240 / 300 mg I/mL)", "Lumbar 7–10 mL; lumbar with thoracic transition 7–12 mL; thoracic 10–15 / 8–12 mL; total columnar 10–15 mL; cervical (lumbar instillation) 8–12 / 7–10 mL [HC-PM]."], ["Principle", "Lowest concentration and volume that give adequate visualisation [HC-PM]."]],
  paed: { tiers: ["Not established [HC-PM]."], transition: "Adults.", calcNote: "Procedure volumes — no calculator." },
  adj: { preg: "Avoid unless benefit outweighs risk; stop breastfeeding for 48 h [HC-PM].", other: "Elderly at special risk (renal/cardiac disease, beta-blockers) [HC-PM]." },
  tox: { human: "Not described [NEP].", animal: LD, manage: "Supportive [NEP]." },
  contra: ["Hypersensitivity; manifest hyperthyroidism [HC-PM].", "Intrathecal corticosteroids together with iotrolan [HC-PM].", "Lumbar/cervical puncture with significant local or systemic infection [HC-PM]."],
  ae: { common: ["Headache, nausea after myelography [UNVERIFIED-KNOWLEDGE]."], serious: ["Serious or fatal reactions to iodinated contrast [HC-PM]"] },
  monitor: ["Observe after the procedure; emergency facilities ready [HC-PM]."],
  local: notBT(),
  calc: [],
  sources: [HC("OSMOVIST 240/300 (iotrolan injection), Bayer", "https://pdf.hres.ca/dpd_pm/00003745.PDF", "prepared 11 Apr 2007"), NEML_SRC],
  dose: { tagline: "Intrathecal non-ionic dimer for myelography and spinal CT — typically 7–15 mL depending on the region and strength.",
    adult: [{ ind: "Myelography / spinal CT", text: "7–15 mL of 240 or 300 mg I/mL according to the region." }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("mangafodipir", {
  inn: "Mangafodipir (trisodium)", atc: "V08CA05", cls: "Manganese-based MRI contrast agent (hepatobiliary)", risk: "Standard",
  linked: [],
  forms: ["Injection 37.9 mg/mL (50 µmol/mL) [HC-PM]."],
  moa: "Paramagnetic manganese taken up by hepatocytes, brightening T1 images [UNVERIFIED-KNOWLEDGE].",
  pk: ["IV; imaging can start within minutes [HC-PM]."],
  ind: { adult: ["Adjunct to MRI to enhance T1-weighted images for detecting, localising, characterising and evaluating liver lesions [HC-PM]."], paed: ["Not in the monograph [NEP]."] },
  adult: [["Liver MRI", "5 µmol/kg (0.1 mL/kg) IV over about 1 minute; maximum 15 mL [HC-PM]."]],
  paed: { tiers: ["Not established [NEP]."], transition: "Adults.", calcNote: "0.1 mL/kg, max 15 mL." },
  adj: { other: "Caution in patients who cannot tolerate nausea/vomiting, reflux oesophagitis, or cannot roll over [HC-PM]." },
  tox: { human: "Not described [NEP].", animal: LD, manage: "Supportive [NEP]." },
  contra: ["Hypersensitivity to manganese, fodipir or excipients [HC-PM]."],
  ae: { common: ["Nausea, vomiting; flushing [HC-PM] [UNVERIFIED-KNOWLEDGE]."], serious: ["Anaphylactic reactions [HC-PM]"] },
  monitor: ["Observe for several hours if prior contrast or other allergies [HC-PM]."],
  local: notBT(),
  calc: [
    { drug: "mangafodipir", indication_id: "mri", label: "Liver MRI, adults — 0.1 mL/kg (5 µmol/kg) IV, max 15 mL", route: "IV", population: ADULT,
      basis: "mg_per_kg", dose: { value: 0.1, unit: "mL", per: "dose" }, interval_h: null, divided_doses: 1, caps: { max_single: 15, unit: "mL" }, weight_basis: "actual",
      formulations: [], rounding: "Nearest 0.5 mL", flags: ["Inject over about 1 minute", "= 5 µmol/kg"], sources: ["HC-PM"] }
  ],
  sources: [HC("TESLASCAN (mangafodipir trisodium injection 50 µmol/mL), GE Healthcare Canada", "https://pdf.hres.ca/dpd_pm/00003273.PDF", "prepared 23 Nov 2006"), NEML_SRC],
  dose: { tagline: "Manganese liver MRI contrast — 0.1 mL/kg (5 µmol/kg) IV over 1 min, max 15 mL.",
    adult: [{ ind: "Liver lesion MRI", text: "0.1 mL/kg IV over ~1 min; max 15 mL.", calc: ["mri"] }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("adipiodone", {
  inn: "Adipiodone (iodipamide meglumine)", atc: "V08AC04", cls: "Ionic iodinated contrast for IV cholangiography", risk: "Standard",
  linked: ["iohexol"],
  forms: ["Iodipamide meglumine injection 52% for slow IV use [HC-PM]."],
  moa: "Hepatobiliary-excreted radiopaque contrast [UNVERIFIED-KNOWLEDGE].",
  pk: ["IV; dose not repeated within 24 h [HC-PM]."],
  ind: { adult: ["Intravenous cholangiography and cholecystography [HC-PM]."], paed: ["Infants and children: weight-based dose [HC-PM]."] },
  adult: [["Cholangiography", "20 mL by slow IV injection over 10 minutes, warmed to body temperature; do not repeat within 24 h [HC-PM]."], ["Preparation", "Low-residue diet the day before; laxative the night before; fasting morning examination [HC-PM]."]],
  paed: { tiers: ["0.3–0.6 mL/kg, not exceeding 20 mL [HC-PM]."], transition: "Adult 20 mL.", calcNote: "mL/kg for children; 20 mL adult." },
  adj: { other: "Contrast can promote sickling in homozygous sickle-cell disease [HC-PM]." },
  tox: { human: "Not described [NEP].", animal: LD, manage: "Supportive [NEP]." },
  contra: ["Hypersensitivity to iodipamide salts [HC-PM].", "Severe combined renal and hepatic impairment; advanced uraemia or anuria [HC-PM].", "Hyperthyroidism [HC-PM].", "IV use in multiple myeloma [HC-PM]."],
  ae: { common: ["Warmth, flushing, nausea (inject more slowly) [HC-PM]."], serious: ["Acute renal failure [HC-PM]", "Severe contrast reactions [UNVERIFIED-KNOWLEDGE]"] },
  monitor: ["Watch during the injection [HC-PM]."],
  local: notBT(),
  calc: [
    { drug: "adipiodone", indication_id: "adult", label: "IV cholangiography, adults — 20 mL over 10 min", route: "IV", population: ADULT,
      basis: "fixed", dose: { value: 20, unit: "mL", per: "dose" }, interval_h: null, divided_doses: 1, caps: { max_single: 20, unit: "mL" }, weight_basis: "NEP",
      formulations: [], rounding: "Whole mL", flags: ["Inject slowly over 10 min", "Not repeated within 24 h"], sources: ["HC-PM"] },
    { drug: "adipiodone", indication_id: "child", label: "Infants and children — 0.3–0.6 mL/kg (max 20 mL)", route: "IV", population: pop(null, 215, null, null),
      basis: "mg_per_kg", dose: { value: 0.3, value_max: 0.6, unit: "mL", per: "dose" }, interval_h: null, divided_doses: 1, caps: { max_single: 20, unit: "mL" }, weight_basis: "actual",
      formulations: [], rounding: "Nearest 0.5 mL", flags: ["Slow IV injection", "Not repeated within 24 h"], sources: ["HC-PM"] }
  ],
  sources: [HC("CHOLOGRAFIN (iodipamide meglumine injection 52%), Bracco Imaging Canada", "https://pdf.hres.ca/dpd_pm/00040313.PDF", "revised 24 Jul 2017"), NEML_SRC],
  dose: { tagline: "IV cholangiography contrast — adults 20 mL slowly over 10 min; children 0.3–0.6 mL/kg (max 20 mL).",
    adult: [{ ind: "IV cholangiography", text: "20 mL slow IV over 10 min.", calc: ["adult"] }],
    child: [{ ind: "IV cholangiography", text: "0.3–0.6 mL/kg; max 20 mL.", calc: ["child"] }] }
});

FDB_M("fidanacogene-elaparvovec", {
  inn: "Fidanacogene elaparvovec", atc: "B02BD17", cls: "AAV (Rh74var) gene therapy — factor IX (Padua variant)", risk: "Standard",
  linked: ["coagulation-factor-ix", "etranacogene-dezaparvovec"],
  forms: ["Concentrate for infusion 1 × 10¹³ vector genomes/mL; packs of 3–7 vials by dose weight [HC-PM]."],
  moa: "AAV vector delivers a functional factor IX gene to hepatocytes [HC-PM].",
  pk: ["Single IV infusion [HC-PM]."],
  ind: { adult: ["Adults with moderately severe to severe haemophilia B (factor IX deficiency) negative for neutralising antibodies to AAVRh74var [HC-PM]."], paed: ["Not studied under 18 years [HC-PM]."] },
  adult: [["Haemophilia B", "5 × 10¹¹ vg/kg as a single IV infusion [HC-PM]."], ["Dose weight", "BMI ≤ 30: actual weight; BMI > 30: 30 × height (m)² [HC-PM]."], ["Volume", "Dose weight (kg) ÷ 20 = mL (e.g. 80 kg → 4 mL) [HC-PM]."], ["Before treatment", "Negative AAVRh74var antibodies (≈ 8 weeks before); no factor IX inhibitor; liver enzymes and ultrasound/fibrosis check; HIV: CD4 > 200 and viral load ≤ 20 copies/mL [HC-PM]."]],
  paed: { tiers: ["Not studied [HC-PM]."], transition: "Adults.", calcNote: "BMI-capped dose weight — calculate by hand (text)." },
  adj: { hepatic: "Significant or unstable liver disease excluded from trials; consider hepatology review [HC-PM]." },
  tox: { human: "Not described [NEP].", animal: LD, manage: "Supportive [NEP]." },
  contra: ["Hypersensitivity to the product or excipients [HC-PM]."],
  ae: { common: ["Transaminases increased (46.6% in trials) [HC-PM]."], serious: ["Anaemia and duodenal ulcer haemorrhage reported in one patient [HC-PM]", "Hepatotoxicity [HC-PM]"] },
  monitor: ["Liver enzymes and factor IX activity after infusion per monograph [HC-PM] [UNVERIFIED-KNOWLEDGE]."],
  local: notBT(),
  calc: [],
  sources: [HC("BEQVEZ (fidanacogene elaparvovec), Pfizer Canada", "https://pdf.hres.ca/dpd_pm/00073965.PDF", "authorised 27 Dec 2023"), NEML_SRC],
  dose: { tagline: "One-time AAV gene therapy for haemophilia B — 5 × 10¹¹ vg/kg (BMI-capped dose weight); volume = dose weight ÷ 20 mL.",
    adult: [{ ind: "Haemophilia B (AAVRh74var antibody-negative)", text: "5 × 10¹¹ vg/kg once; mL = dose weight ÷ 20." }],
    child: [{ ind: "—", text: "Not studied." }] }
});

/*NEXT*/
})();
