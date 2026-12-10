/* Clinical Disease Guide — Drug monograph database, batch FX-37 (10 Dec 2026): mecasermin-rinfabate, urofollitropin, gadofosveset, gadoversetamide, technetium-99mtc-sulfur-colloid.
   Remaining index drugs with current labels. Sources: FDA labels (DailyMed set IDs) unless tagged otherwise.
   Same rules as js/fdb-a2.js. Uses FDB_M from js/fdb-a2.js (must load after it). */
(function () { // FX-37 scope
const NEML_SRC = ["BT-NEML", "National Essential Medicines List 2025 — Ministry of Health, Bhutan", ""];
const ISMP_SRC = ["ISMP", "ISMP list of high-alert medications in acute care settings — ISMP/ECRI", "https://home.ecri.org/blogs/guidance-insights-tools/high-alert-medications-in-acute-care-settings"];
const CU_DM = id => "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=" + id;
const notBT = (alt) => ({ neml: "Not on the Bhutan NEML 2025 [BT-NEML]." + (alt ? " " + alt : ""), strengths: "Not available through the Bhutan formulary.", stg: "Not in Bhutan STG 2024 [BT-STG]." });
const LD = "Animal LD50: Not established in primary source. [NEP]";
const ADULT = { min_age_months: 216, max_age_months: null, min_weight_kg: null, max_weight_kg: null };
const pop = (a, b, w1, w2) => ({ min_age_months: a, max_age_months: b, min_weight_kg: w1, max_weight_kg: w2 });
const DISC = "Discontinued in the US — last FDA label shown; check local availability.";
const NSF_SRC_NOTE = "Gadolinium-based contrast agent";

FDB_M("mecasermin-rinfabate", {
  inn: "Mecasermin rinfabate", atc: "H01AC05", cls: "Recombinant IGF-1/IGFBP-3 complex",
  linked: ["mecasermin", "somatropin"],
  forms: ["Injection 36 mg/0.6 mL (60 mg/mL) single-use vial [FDA].", DISC],
  moa: "Supplies IGF-1 bound to its binding protein to drive linear growth [UNVERIFIED-KNOWLEDGE].",
  pk: ["SC once daily with a meal schedule [FDA]."],
  ind: { adult: ["Not studied in adults [FDA]."], paed: ["Growth failure in severe primary IGF-1 deficiency, or GH gene deletion with neutralising GH antibodies [FDA]."] },
  adult: [["—", "Paediatric indication [FDA]."]],
  paed: { tiers: ["Start 0.5 mg/kg SC once daily; titrate to 1–2 mg/kg daily by IGF-1 (target 0 to +2 SD) [FDA].", "Withhold if the child cannot eat or is hypoglycaemic; not studied < 3 y [FDA]."], transition: "Stop when epiphyses close.", calcNote: "mg/kg once daily." },
  adj: {},
  tox: { human: "Hypoglycaemia [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "Glucose [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Closed epiphyses (growth promotion) [FDA].", "Active or suspected neoplasia [FDA].", "Allergy to the product [FDA].", "IV administration [FDA]."],
  ae: { common: ["Iron-deficiency anaemia, lymphadenopathy, thyromegaly, injection-site reactions, raised transaminases, hyper- and hypoglycaemia, arthralgia, headache [FDA]."], serious: ["Hypoglycaemia [FDA]", "Papilloedema / intracranial hypertension [FDA]", "Slipped capital femoral epiphysis [UNVERIFIED-KNOWLEDGE]"] },
  monitor: ["Glucose at start and dose changes; IGF-1 8–18 h post-dose; fundoscopy [FDA]."],
  local: notBT(),
  calc: [
    { drug: "mecasermin-rinfabate", indication_id: "start", label: "Primary IGFD — start 0.5 mg/kg SC once daily", route: "SC", population: pop(36, 216, null, null),
      basis: "mg_per_kg", dose: { value: 0.5, unit: "mg", per: "dose" }, interval_h: 24, caps: {}, weight_basis: "actual",
      formulations: [{ form: "vial", strength: 60, unit: "mg/mL" }], rounding: "0.01 mL", flags: ["Give with food"], sources: ["FDA"] },
    { drug: "mecasermin-rinfabate", indication_id: "maint", label: "Primary IGFD — 1–2 mg/kg SC once daily (max 2)", route: "SC", population: pop(36, 216, null, null),
      basis: "mg_per_kg", dose: { value: 1, value_max: 2, unit: "mg", per: "dose" }, interval_h: 24, caps: {}, weight_basis: "actual",
      formulations: [{ form: "vial", strength: 60, unit: "mg/mL" }], rounding: "0.01 mL", flags: ["Titrate by IGF-1"], sources: ["FDA"] }
  ],
  sources: [["FDA", "IPLEX (mecasermin rinfabate) injection — NDA021884, label 2007 (Drugs@FDA)", "https://www.accessdata.fda.gov/drugsatfda_docs/label/2007/021884s001lbl.pdf"], NEML_SRC],
  dose: { tagline: "IGF-1 complex for severe primary IGF-1 deficiency — 0.5 mg/kg daily, titrate to 1–2 mg/kg; give with food.",
    adult: [{ ind: "—", text: "Children only." }],
    child: [{ ind: "Primary IGFD", text: "0.5 → 1–2 mg/kg daily.", calc: ["start", "maint"] }] }
});

FDB_M("urofollitropin", {
  inn: "Urofollitropin", atc: "G03GA04", cls: "Purified urinary FSH",
  linked: ["follitropin-alfa", "chorionic-gonadotrophin"],
  forms: ["Powder for injection 75 IU FSH per vial [FDA].", DISC],
  moa: "FSH stimulates ovarian follicle growth [UNVERIFIED-KNOWLEDGE].",
  pk: ["SC or IM [FDA]."],
  ind: { adult: ["Ovulation induction and multifollicular development for ART after pituitary suppression, with hCG [FDA]."], paed: ["Not established [FDA]."] },
  adult: [["Start", "150 IU daily SC/IM for the first 5 days [FDA]."], ["Adjust", "By 75–150 IU no more often than every 2 days; max 450 IU/day; usually ≤ 12 days [FDA]."], ["Trigger", "hCG 5,000–10,000 units the day after the last dose; withhold if E2 > 2,000 pg/mL or ovaries enlarged [FDA]."]],
  paed: { tiers: ["Not established [FDA]."], transition: "Adults.", calcNote: "IU titrated by monitoring — no calculator." },
  adj: {},
  tox: { human: "Ovarian hyperstimulation [FDA].", animal: LD, manage: "Withhold hCG; manage OHSS [FDA]." },
  contra: ["High FSH (primary ovarian failure) [FDA].", "Uncontrolled thyroid or adrenal disease [FDA].", "Intracranial lesion such as pituitary tumour [FDA].", "Infertility not due to anovulation [FDA].", "Unexplained bleeding; non-PCOS ovarian cysts [FDA].", "Hypersensitivity; pregnancy [FDA]."],
  ae: { common: ["Injection-site reactions, headache, abdominal pain [UNVERIFIED-KNOWLEDGE]."], serious: ["Ovarian hyperstimulation syndrome [FDA]", "Multiple pregnancy [FDA]", "Thromboembolism [UNVERIFIED-KNOWLEDGE]"] },
  monitor: ["Estradiol and ultrasound; follow ≥ 2 weeks after hCG [FDA]."],
  local: notBT(),
  calc: [],
  sources: [["FDA", "BRAVELLE (urofollitropin for injection, purified) — BLA021484, label 2002 (Drugs@FDA)", "https://www.accessdata.fda.gov/drugsatfda_docs/label/2002/21484_Bravelle_lbl.pdf"], NEML_SRC],
  dose: { tagline: "Urinary FSH for ovulation induction/ART — 150 IU daily × 5 days, then adjust (max 450 IU/day), then hCG.",
    adult: [{ ind: "Ovulation / ART", text: "150 IU daily, adjust." }],
    child: [{ ind: "—", text: "Not applicable." }] }
});

FDB_M("gadofosveset", {
  inn: "Gadofosveset", atc: "V08CA11", cls: "Albumin-binding gadolinium-based MRA contrast agent (0.25 mmol/mL)",
  linked: ["gadobutrol", "gadoversetamide"],
  forms: ["Injection 244 mg/mL (0.25 mmol/mL) vials [FDA].", DISC],
  moa: "Binds albumin, prolonging intravascular T1 shortening for angiography [UNVERIFIED-KNOWLEDGE].",
  pk: ["Renal elimination [UNVERIFIED-KNOWLEDGE]."],
  ind: { adult: ["MR angiography of aortoiliac occlusive disease in adults with known or suspected PVD [FDA]."], paed: ["Not established [UNVERIFIED-KNOWLEDGE]."] },
  adult: [["MRA", "0.12 mL/kg (0.03 mmol/kg) IV bolus over ≤ 30 s, then 25–30 mL saline flush; dynamic then steady-state imaging [FDA]."]],
  paed: { tiers: ["Not established [UNVERIFIED-KNOWLEDGE]."], transition: "Adults.", calcNote: "0.03 mmol/kg = 0.12 mL/kg." },
  adj: { renal: "NSF risk if GFR < 30 or AKI — avoid unless essential (boxed) [FDA]." },
  tox: { human: "—", animal: LD, manage: "Dialysis removes gadolinium [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Prior allergic reaction to a gadolinium agent [FDA]."],
  ae: { common: ["Itch, headache, nausea, vasodilatation, paraesthesia (> 2%) [FDA]."], serious: ["Nephrogenic systemic fibrosis (boxed) [FDA]", "Anaphylaxis [FDA]", "QT prolongation [UNVERIFIED-KNOWLEDGE]"] },
  monitor: ["eGFR in at-risk patients before use [FDA]."],
  local: notBT(),
  calc: [
    { drug: "gadofosveset", indication_id: "mra", label: "MRA — 0.03 mmol/kg IV (0.12 mL/kg)", route: "IV", population: ADULT,
      basis: "mg_per_kg", dose: { value: 0.03, unit: "mmol", per: "dose" }, interval_h: null, divided_doses: 1, caps: {}, weight_basis: "actual",
      formulations: [{ form: "vial", strength: 0.25, unit: "mmol/mL" }], rounding: "Nearest 0.1 mL", flags: ["Single diagnostic dose", "Avoid if GFR < 30 or AKI"], sources: ["FDA"] }
  ],
  sources: [["FDA", "ABLAVAR (gadofosveset trisodium) injection — NDA021711, label revised 2013-08 (Drugs@FDA)", "https://www.accessdata.fda.gov/drugsatfda_docs/label/2013/021711s004lbl.pdf"], NEML_SRC],
  dose: { tagline: "Blood-pool gadolinium for aortoiliac MRA (discontinued) — 0.12 mL/kg (0.03 mmol/kg) IV once.",
    boxedTitle: "WARNING: NEPHROGENIC SYSTEMIC FIBROSIS (NSF)",
    boxed: "Gadolinium-based contrast agents (GBCAs) increase the risk for NSF among patients with impaired elimination of the drugs. Avoid use of GBCAs in these patients unless the diagnostic information is essential and not available with non-contrasted MRI or other modalities. NSF may result in fatal or debilitating fibrosis affecting the skin, muscle and internal organs. The risk for NSF appears highest among patients with: chronic, severe kidney disease (GFR < 30 mL/min/1.73m2), or acute kidney injury. Screen patients for acute kidney injury and other conditions that may reduce renal function. For patients at risk for chronically reduced renal function (e.g. age > 60 years, hypertension or diabetes), estimate the glomerular filtration rate (GFR) through laboratory testing. For patients at highest risk for NSF, do not exceed the recommended ABLAVAR dose and allow a sufficient period of time for elimination of the drug from the body prior to re-administration.",
    adult: [{ ind: "MRA", text: "0.12 mL/kg IV.", calc: ["mra"] }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("gadoversetamide", {
  inn: "Gadoversetamide", atc: "V08CA06", cls: "Linear gadolinium-based MRI contrast agent (0.5 mmol/mL)",
  linked: ["gadobutrol", "gadofosveset"],
  forms: ["Injection 330.9 mg/mL (0.5 mmol/mL) vials, syringes, plastic containers [FDA].", DISC],
  moa: "Paramagnetic gadolinium shortens T1 relaxation [UNVERIFIED-KNOWLEDGE].",
  pk: ["Renal elimination; retained in brain and bone [FDA]."],
  ind: { adult: ["MRI of brain, spine and associated tissues with abnormal BBB or vascularity; liver lesions suspected on CT [FDA]."], paed: ["Not established [FDA]."] },
  adult: [["MRI", "0.2 mL/kg (0.1 mmol/kg) IV, then 5 mL saline flush; image within 1 h [FDA]."]],
  paed: { tiers: ["Not established [FDA]."], transition: "Adults.", calcNote: "0.1 mmol/kg = 0.2 mL/kg." },
  adj: { renal: "Contraindicated if GFR < 30 or AKI [FDA]." },
  tox: { human: "—", animal: LD, manage: "Dialysis removes gadolinium [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Chronic severe kidney disease (GFR < 30) or acute kidney injury [FDA].", "Prior hypersensitivity to gadolinium, versetamide or ingredients [FDA]."],
  ae: { common: ["Headache, vasodilatation, taste change, dizziness, nausea, paraesthesia (> 2%) [FDA]."], serious: ["Nephrogenic systemic fibrosis (boxed) [FDA]", "Fatal hypersensitivity [FDA]", "Gadolinium retention; AKI [FDA]", "False low serum calcium (OCP method) [FDA]"] },
  monitor: ["eGFR before use in at-risk patients [FDA]."],
  local: notBT(),
  calc: [
    { drug: "gadoversetamide", indication_id: "mri", label: "MRI — 0.1 mmol/kg IV (0.2 mL/kg)", route: "IV", population: ADULT,
      basis: "mg_per_kg", dose: { value: 0.1, unit: "mmol", per: "dose" }, interval_h: null, divided_doses: 1, caps: {}, weight_basis: "actual",
      formulations: [{ form: "vial/syringe", strength: 0.5, unit: "mmol/mL" }], rounding: "Nearest 0.1 mL",
      renal: [{ crcl_min: 0, crcl_max: 29.999, action: "avoid", note: "Contraindicated: GFR < 30 or acute kidney injury (NSF)" }],
      flags: ["Single diagnostic dose"], sources: ["FDA"] }
  ],
  sources: [["FDA", "OPTIMARK (gadoversetamide) injection — NDA020937/020975/020976, label revised 2018 (Drugs@FDA)", "https://www.accessdata.fda.gov/drugsatfda_docs/label/2018/020937s028,020975s029,020976s030lbl.pdf"], NEML_SRC],
  dose: { tagline: "Linear gadolinium MRI agent (discontinued) — 0.2 mL/kg (0.1 mmol/kg) IV; never if GFR < 30 or AKI.",
    boxedTitle: "WARNING: NEPHROGENIC SYSTEMIC FIBROSIS",
    boxed: "Gadolinium-based contrast agents (GBCAs) increase the risk for NSF among patients with impaired elimination of the drugs. Avoid use of GBCAs in these patients unless the diagnostic information is essential and not available with non-contrasted MRI or other modalities. NSF may result in fatal or debilitating fibrosis affecting the skin, muscle and internal organs. Do not administer Optimark to patients with: chronic, severe kidney disease (GFR <30 mL/min/1.73m2), or acute kidney injury. Screen patients for acute kidney injury and other conditions that may reduce renal function. For patients at risk for chronically reduced renal function (e.g. age >60 years, hypertension or diabetes), estimate the glomerular filtration rate (GFR) through laboratory testing. Do not exceed the recommended Optimark dose and allow a sufficient period of time for elimination of the drug from the body prior to any re-administration.",
    adult: [{ ind: "MRI", text: "0.2 mL/kg IV.", calc: ["mri"] }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("technetium-99mtc-sulfur-colloid", {
  inn: "Technetium (99mTc) sulfur colloid", atc: "V09DB01", cls: "Radioactive diagnostic agent (colloid)",
  linked: ["technetium-99mtc-tilmanocept"],
  forms: ["Kit (reaction vial + solutions A and B) labelled with Tc-99m pertechnetate [FDA]."],
  moa: "Colloid particles taken up by reticuloendothelial cells and lymphatics [UNVERIFIED-KNOWLEDGE].",
  pk: ["—"],
  ind: { adult: ["Lymph node localisation in breast cancer or melanoma; LeVeen shunt patency; liver/spleen/marrow imaging; oesophageal transit, reflux and aspiration studies [FDA]."], paed: ["Liver/spleen/marrow imaging; reflux and aspiration studies [FDA]."] },
  adult: [["Lymphatic mapping", "3.7–37 MBq (0.1–1 mCi) SC in 0.1–1 mL [FDA]."], ["Liver/spleen", "37–296 MBq (1–8 mCi) IV [FDA]."], ["Bone marrow", "111–444 MBq (3–12 mCi) IV [FDA]."], ["Shunt patency", "37–111 MBq intraperitoneal, or 12–37 MBq transtubal [FDA]."], ["Oral studies", "Oesophageal 5.55–11.1 MBq; aspiration 11.1–18.5 MBq [FDA]."]],
  paed: { tiers: ["Newborn liver/spleen: 7.4–18.5 MBq [FDA].", "Children liver/spleen: 0.56–2.78 MBq/kg; marrow: 1.11–5.55 MBq/kg [FDA].", "Oral studies: 3.7–11.1 MBq [FDA]."], transition: "Adult activities.", calcNote: "Radiopharmaceutical — no calculator." },
  adj: {},
  tox: { human: "—", animal: LD, manage: "—" },
  contra: ["None [UNVERIFIED-KNOWLEDGE]."],
  ae: { common: ["Injection-site pain [UNVERIFIED-KNOWLEDGE]."], serious: ["Hypersensitivity incl. anaphylaxis [UNVERIFIED-KNOWLEDGE]", "Radiation exposure [FDA]"] },
  monitor: ["—"],
  local: notBT(),
  calc: [],
  sources: [["FDA", "Kit for Technetium Tc 99m Sulfur Colloid Injection (AN-Sulfur Colloid) — NDA017858, label revised 2019-12 (Drugs@FDA)", "https://www.accessdata.fda.gov/drugsatfda_docs/label/2019/017858s049lbl.pdf"], NEML_SRC],
  dose: { tagline: "Tc-99m colloid for sentinel nodes, liver/spleen/marrow scans and reflux studies — activity by study (e.g. 37–296 MBq liver).",
    adult: [{ ind: "Imaging", text: "By study (MBq)." }],
    child: [{ ind: "Imaging", text: "By study (MBq/kg)." }] }
});


})();
/* Brands (PharmEasy India, MedEx Bangladesh), 2026-12-10 */
(function(){ const B = {"urofollitropin":{"IN":[["Lupi Fsh","Lupin","Lupi Fsh 75Iu Dry Vial Of 1 Powder For Injection"],["Folisurge","Intas Pharmaceuticals Ltd","Folisurge 150Iu Pre Filled Syringe Of 0.24Ml Injection"],["Sitrodin","Serum Institute Of India Private Limited","Sitrodin 150 Iu Injection 1 Ml"]],"BD":[],"src":["https://pharmeasy.in/online-medicine-order/lupi-fsh-75mg-inj-16661","https://pharmeasy.in/online-medicine-order/folisurge-150iu-inj-1-s-193856","https://pharmeasy.in/online-medicine-order/sitrodin-150-iu-injection-1-ml-3045152"]}};
  Object.entries(B).forEach(([id,b]) => { if (window.FDB && window.FDB[id] && !((window.FDB[id].brands||{}).IN||[]).length) window.FDB[id].brands = b; }); })();
