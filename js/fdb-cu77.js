/* Clinical Disease Guide — Drug monograph database, batch CU-77 (12 Dec 2026): isosulfan blue, brilliant blue G, perfluorohexyloctane, cantharidin, selenious acid.
   Sources: current FDA labels (DailyMed set IDs) — drugs missing from the WHO/NLM index; shown in the A–Z via fdbExtra.
   Same rules as js/fdb-a2.js. Uses FDB_M from js/fdb-a2.js (must load after it). */
(function () { // CU-77 scope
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
const HC = (t, pdf, rev) => ["HC-PM", t + " — Product Monograph, " + rev + " (Health Canada Drug Product Database)", pdf];

FDB_M("isosulfan-blue", {
  inn: "Isosulfan blue", atc: "V04CX", cls: "Triphenylmethane dye — lymphatic mapping agent", risk: "Standard",
  linked: ["methylthioninium-chloride", "indocyanine-green", "technetium-99mtc-tilmanocept"],
  forms: ["Injection 1% (10 mg/mL) for subcutaneous use [FDA]."],
  moa: "Taken up by lymphatics, staining vessels blue [FDA].",
  pk: ["Up to 10% excreted unchanged in urine in 24 h [FDA]."],
  ind: { adult: ["Adjunct to lymphography: lymphoedema, chyluria/chylous ascites/chylothorax, nodal involvement by neoplasm, nodal response to therapy [FDA]."], paed: ["Not established [FDA]."] },
  adult: [["Lymphatic delineation", "0.5 mL SC into 3 interdigital spaces of each extremity per study; maximum 3 mL (30 mg) [FDA]."], ["Mixing", "Do not mix with local anaesthetics in the same syringe (precipitates) [FDA]."]],
  paed: { tiers: ["Not established [FDA]."], transition: "Adults.", calcNote: "Fixed volumes — no calculator." },
  adj: { other: "Interferes with pulse oximetry — arterial blood gases may be needed [FDA]." },
  tox: { human: "Overdose levels not identified [FDA].", animal: LD, manage: "Do not exceed the recommended dose [FDA]." },
  contra: ["Hypersensitivity to triphenylmethane or related compounds [FDA]."],
  ae: { common: ["Blue discoloration of skin and urine [UNVERIFIED-KNOWLEDGE]."], serious: ["Life-threatening anaphylaxis (~2% hypersensitivity) — observe ≥ 60 min [FDA]"] },
  monitor: ["Observe ≥ 60 min after injection [FDA]."],
  local: notBT(),
  calc: [],
  sources: [FDA("Isosulfan blue injection 1% (Lymphazurin generic)", "4b7e84ee-f3ba-4b80-86d3-f4debe6a2eca", "2026-04-29"), NEML_SRC],
  dose: { tagline: "Lymphatic dye — 0.5 mL SC into 3 web spaces per limb (max 3 mL); anaphylaxis risk, observe 60 min.",
    adult: [{ ind: "Lymphography adjunct", text: "0.5 mL × 3 interdigital spaces per extremity; max 3 mL." }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("brilliant-blue-g", {
  inn: "Brilliant blue G (ophthalmic)", atc: "S01KX", cls: "Surgical disclosing dye (internal limiting membrane)", risk: "Standard",
  linked: [],
  forms: ["Ophthalmic solution 0.025%, 0.5 mL in a pre-filled syringe [FDA]."],
  moa: "Selectively stains the internal limiting membrane [FDA].",
  pk: ["Negligible systemic absorption after intravitreal use and removal [FDA]."],
  ind: { adult: ["Selective staining of the internal limiting membrane during vitreoretinal surgery [FDA]."], paed: ["Not established [FDA]."] },
  adult: [["ILM staining", "Inject carefully into the BSS-filled vitreous cavity with a blunt cannula (avoid retinal contact/subretinal entry); staining in seconds; remove all excess dye [FDA]."]],
  paed: { tiers: ["Not established [FDA]."], transition: "Adults.", calcNote: "Surgical use — no calculator." },
  adj: { other: "Check the plunger moves smoothly before use [FDA]." },
  tox: { human: "Excessive staining if not removed [FDA].", animal: LD, manage: "Remove excess dye immediately [FDA]." },
  contra: ["None [FDA]."],
  ae: { common: ["Mostly procedure-related [FDA]."], serious: ["Retinal break, tear, haemorrhage, detachment; cataract [FDA]"] },
  monitor: ["Intraoperative visualisation [FDA]."],
  local: notBT(),
  calc: [],
  sources: [FDA("TISSUEBLUE (brilliant blue G ophthalmic solution 0.025%) — DORC", "9d4b28b4-c582-4e2c-abd9-f7e203378e2d", "2026-04-17"), NEML_SRC],
  dose: { tagline: "0.025% intravitreal dye for ILM peeling — inject into BSS-filled vitreous, then remove excess.",
    adult: [{ ind: "ILM staining (vitrectomy)", text: "Single intravitreal application; remove excess." }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("perfluorohexyloctane", {
  inn: "Perfluorohexyloctane", atc: "S01XA", cls: "Semifluorinated alkane eye drop (anti-evaporative)", risk: "Standard",
  linked: ["ciclosporin", "lifitegrast"],
  forms: ["Ophthalmic solution 100% perfluorohexyloctane [FDA]."],
  moa: "Forms a layer at the tear film surface reducing evaporation [UNVERIFIED-KNOWLEDGE].",
  pk: ["Low systemic exposure; not metabolised by liver microsomes [FDA]."],
  ind: { adult: ["Signs and symptoms of dry eye disease [FDA]."], paed: ["Not established < 18 years [FDA]."] },
  adult: [["Dry eye disease", "1 drop in each affected eye four times daily [FDA]."], ["Contact lenses", "Remove before and for ≥ 30 min after use [FDA]."]],
  paed: { tiers: ["Not established [FDA]."], transition: "Adults.", calcNote: "Eye drops — no calculator." },
  adj: { preg: "No adequate human data [FDA]." },
  tox: { human: "Not described [NEP].", animal: LD, manage: "Not applicable [NEP]." },
  contra: ["History of hypersensitivity to perfluorohexyloctane [FDA]."],
  ae: { common: ["Blurred vision (< 4%) [FDA]."], serious: [] },
  monitor: ["Symptom response [UNVERIFIED-KNOWLEDGE]."],
  local: notBT(),
  calc: [],
  sources: [FDA("MIEBO (perfluorohexyloctane ophthalmic solution) — Bausch & Lomb", "6b283c02-7df4-4c00-951b-555cddffe77c", "2026-03-10"), NEML_SRC],
  dose: { tagline: "Water-free dry-eye drop — 1 drop four times daily; remove contact lenses for 30 min.",
    adult: [{ ind: "Dry eye disease", text: "1 drop QDS each affected eye." }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("cantharidin", {
  inn: "Cantharidin", atc: "D11AF", cls: "Vesicant (topical) for molluscum contagiosum", risk: "Standard",
  linked: ["podophyllotoxin", "imiquimod"],
  forms: ["Topical solution 0.7% (7 mg/mL) in single-use applicators [FDA]."],
  moa: "Causes intraepidermal blistering that sheds the lesion [UNVERIFIED-KNOWLEDGE].",
  pk: ["Systemic exposure low/undetectable after dermal use [FDA]."],
  ind: { adult: ["Molluscum contagiosum in patients ≥ 2 years [FDA]."], paed: ["From 2 years [FDA]."] },
  adult: [["Molluscum", "Healthcare professional applies a single application to each lesion every 3 weeks as needed; ≤ 2 applicators per session; wash off with soap and water after 24 h [FDA]."]],
  paed: { tiers: ["≥ 2 years: same regimen [FDA]."], transition: "Same.", calcNote: "Topical — no calculator." },
  adj: { other: "Trained professionals only; keep away from eyes, mouth, mucosa; remove from unintended skin at once [FDA]." },
  tox: { human: "Oral ingestion: renal failure, GI blistering/damage, coagulopathy, seizures, flaccid paralysis [FDA].", animal: LD, manage: "Urgent medical care and poison centre [FDA]." },
  contra: ["None [FDA]."],
  ae: { common: ["Vesiculation, pain, pruritus, scabbing, erythema, discoloration, dryness, oedema, erosion [FDA]."], serious: ["Life-threatening toxicity if swallowed; ocular toxicity [FDA]"] },
  monitor: ["Local skin reactions [FDA]."],
  local: notBT(),
  calc: [],
  sources: [FDA("YCANTH (cantharidin topical solution 0.7%) — Verrica", "7c9bdeaa-9822-4c69-a719-ea4a8643f59c", "2024-11-13"), NEML_SRC],
  dose: { tagline: "Clinic-applied 0.7% blistering solution for molluscum (≥ 2 y) — each lesion every 3 weeks; wash off at 24 h.",
    adult: [{ ind: "Molluscum contagiosum", text: "Single application per lesion every 3 weeks; wash off at 24 h." }],
    child: [{ ind: "Molluscum (≥ 2 years)", text: "Same." }] }
});

FDB_M("selenious-acid", {
  inn: "Selenious acid (selenium for parenteral nutrition)", atc: "B05XA", cls: "Trace element additive for PN", risk: "Standard",
  linked: ["sodium-selenite", "zinc-sulfate"],
  forms: ["Injection 60 mcg selenium/mL (10 mL pharmacy bulk package); 6 mcg/mL (2 mL single-dose vial, preferred in small children) [FDA]."],
  moa: "Selenium cofactor for antioxidant enzymes [UNVERIFIED-KNOWLEDGE].",
  pk: ["Protein-bound; eliminated mainly in urine [FDA]."],
  ind: { adult: ["Selenium source in parenteral nutrition when oral/enteral nutrition is not possible or insufficient [FDA]."], paed: ["Children incl. neonates [FDA]."] },
  adult: [["Adults", "60 mcg/day added to PN [FDA]."], ["Individualise", "Higher doses may be needed; never direct IV — admix into PN only [FDA]."]],
  paed: { tiers: ["≥ 7 kg: 2 mcg/kg/day (up to 60 mcg/day) [FDA].", "< 7 kg: 2–4 mcg/kg/day; use the 6 mcg/mL product [FDA]."], transition: "Adult 60 mcg/day.", calcNote: "mcg/kg/day for children." },
  adj: { renal: "Aluminium accumulation risk in renal impairment and preterm infants [FDA]." },
  tox: { human: "No IV overdose cases; oral selenium overdose reported [FDA].", animal: LD, manage: "Stop selenium; supportive [UNVERIFIED-KNOWLEDGE]." },
  contra: ["None [FDA]."],
  ae: { common: ["None selenium-related at recommended doses [FDA]."], serious: ["PN-related: pulmonary vascular precipitates, vein damage, aluminium toxicity [FDA]"] },
  monitor: ["Selenium concentrations, fluids, electrolytes, glucose, liver and kidney function, blood counts [FDA]."],
  local: notBT(),
  calc: [
    { drug: "selenious-acid", indication_id: "adult", label: "PN, adults — 60 mcg/day", route: "IV (in PN)", population: ADULT,
      basis: "fixed", dose: { value: 60, unit: "mcg", per: "day" }, interval_h: 24, divided_doses: 1, caps: { max_single: 60, max_daily: 60, unit: "mcg" }, weight_basis: "NEP",
      formulations: [{ form: "vial", strength: 60, unit: "mcg/mL" }], rounding: "Nearest 0.1 mL", flags: ["Admix into PN — never direct IV"], sources: ["FDA"] },
    { drug: "selenious-acid", indication_id: "ped_ge7", label: "PN, children ≥ 7 kg — 2 mcg/kg/day (max 60 mcg)", route: "IV (in PN)", population: pop(null, 215, 7, null),
      basis: "mg_per_kg", dose: { value: 2, unit: "mcg", per: "day" }, interval_h: 24, divided_doses: 1, caps: { max_single: 60, max_daily: 60, unit: "mcg" }, weight_basis: "actual",
      formulations: [{ form: "vial", strength: 6, unit: "mcg/mL" }], rounding: "Nearest 0.1 mL", flags: ["Admix into PN"], sources: ["FDA"] },
    { drug: "selenious-acid", indication_id: "ped_lt7", label: "PN, infants < 7 kg — 2–4 mcg/kg/day", route: "IV (in PN)", population: pop(null, 215, null, 6.999),
      basis: "mg_per_kg", dose: { value: 2, value_max: 4, unit: "mcg", per: "day" }, interval_h: 24, divided_doses: 1, caps: {}, weight_basis: "actual",
      formulations: [{ form: "vial", strength: 6, unit: "mcg/mL" }], rounding: "Nearest 0.05 mL", flags: ["Use the 6 mcg/mL vial", "Admix into PN"], sources: ["FDA"] }
  ],
  sources: [FDA("Selenious Acid Injection — American Regent (NDA209379)", "49324999-50e3-43ed-a8dd-156d6dbedd9f", "2021-08-01"), NEML_SRC],
  dose: { tagline: "PN selenium — adults 60 mcg/day; children ≥ 7 kg 2 mcg/kg/day (max 60); < 7 kg 2–4 mcg/kg/day.",
    adult: [{ ind: "Parenteral nutrition", text: "60 mcg/day.", calc: ["adult"] }],
    child: [{ ind: "≥ 7 kg", text: "2 mcg/kg/day, max 60 mcg.", calc: ["ped_ge7"] }, { ind: "< 7 kg", text: "2–4 mcg/kg/day.", calc: ["ped_lt7"] }] }
});

/*NEXT*/
})();
