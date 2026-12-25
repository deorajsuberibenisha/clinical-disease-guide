/* Clinical Disease Guide — Drug monograph database, batch FX-50 (10 Dec 2026): carbon-dioxide, nitrogen, medical-air, technetium-99mtc-bicisate, magnesium-oxide.
   Remaining index drugs with current labels. Sources: FDA labels (DailyMed set IDs) unless tagged otherwise.
   Same rules as js/fdb-a2.js. Uses FDB_M from js/fdb-a2.js (must load after it). */
(function () { // FX-50 scope
const NEML_SRC = ["BT-NEML", "National Essential Medicines List 2025 — Ministry of Health, Bhutan", ""];
const ISMP_SRC = ["ISMP", "ISMP list of high-alert medications in acute care settings — ISMP/ECRI", "https://home.ecri.org/blogs/guidance-insights-tools/high-alert-medications-in-acute-care-settings"];
const CU_DM = id => "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=" + id;
const notBT = (alt) => ({ neml: "Not on the Bhutan NEML 2025 [BT-NEML]." + (alt ? " " + alt : ""), strengths: "Not available through the Bhutan formulary.", stg: "Not in Bhutan STG 2024 [BT-STG]." });
const LD = "Animal LD50: Not established in primary source. [NEP]";
const ADULT = { min_age_months: 216, max_age_months: null, min_weight_kg: null, max_weight_kg: null };
const pop = (a, b, w1, w2) => ({ min_age_months: a, max_age_months: b, min_weight_kg: w1, max_weight_kg: w2 });
const DM = (t, org, d, set) => ["FDA", t + " — " + org + ", DailyMed label " + d, "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=" + set];
const GASBOX = (g) => "Administration of " + g + " may be hazardous or contraindicated. For use only by or under the supervision of a licensed practitioner who is experienced in the use and administration of " + g + " and is familiar with the indications, effects, dosages, methods, and frequency and duration of administration, and with the hazards, contraindications, and side effects, and the precautions to be taken.";

FDB_M("carbon-dioxide", {
  inn: "Carbon dioxide (medical)", atc: "V03AN02", cls: "Medical gas",
  linked: ["oxygen", "nitrous-oxide"],
  forms: ["Compressed gas USP in cylinders (UN1013) [FDA]."],
  moa: "Respiratory stimulant at low concentration; inert insufflation gas [UNVERIFIED-KNOWLEDGE].",
  pk: ["Exhaled; highly soluble [UNVERIFIED-KNOWLEDGE]."],
  ind: { adult: ["Prescription medical gas: laparoscopic/endoscopic insufflation, cryotherapy, CO2/O2 mixtures — specialist use [UNVERIFIED-KNOWLEDGE]."], paed: ["Specialist use [UNVERIFIED-KNOWLEDGE]."] },
  adult: [["All uses", "Only by practitioners experienced in its use; flow/pressure set by procedure [FDA]."]],
  paed: { tiers: ["Specialist use [UNVERIFIED-KNOWLEDGE]."], transition: "Same.", calcNote: "Gas — no calculator." },
  adj: {},
  tox: { human: "Hypercapnia, acidosis, tachycardia; asphyxia by oxygen displacement; frostbite [FDA].", animal: LD, manage: "Fresh air, oxygen, ventilation [FDA]." },
  contra: ["Administration may be hazardous or contraindicated — practitioner judgement [FDA]."],
  ae: { common: ["Increased breathing and heart rate [FDA]."], serious: ["Gas embolism during insufflation [UNVERIFIED-KNOWLEDGE]", "Suffocation in enclosed spaces [FDA]"] },
  monitor: ["End-tidal CO2, blood gases during insufflation [UNVERIFIED-KNOWLEDGE]."],
  local: notBT(),
  calc: [],
  sources: [DM("Carbon Dioxide USP (medical gas) label", "WSM Supplier", "2026-12", "17e17c13-df95-e175-e063-6394a90afd2e"), NEML_SRC],
  dose: { tagline: "Prescription medical gas (insufflation, cryotherapy, mixtures) — specialist use only; can suffocate in closed spaces.",
    boxedTitle: "WARNING", boxed: GASBOX("Carbon Dioxide"),
    adult: [{ ind: "Medical gas", text: "Specialist use." }],
    child: [{ ind: "—", text: "Specialist use." }] }
});

FDB_M("nitrogen", {
  inn: "Nitrogen (medical)", atc: "V03AN04", cls: "Medical gas",
  linked: ["oxygen", "medical-air"],
  forms: ["Compressed gas NF in cylinders (UN1066); liquid nitrogen for cryotherapy [FDA]."],
  moa: "Inert diluent gas; liquid form freezes tissue [UNVERIFIED-KNOWLEDGE].",
  pk: ["—"],
  ind: { adult: ["Prescription medical gas: gas mixtures, powering instruments, cryotherapy (liquid) [UNVERIFIED-KNOWLEDGE]."], paed: ["Specialist use [UNVERIFIED-KNOWLEDGE]."] },
  adult: [["All uses", "Only by practitioners experienced in its use [FDA]."]],
  paed: { tiers: ["Specialist use [UNVERIFIED-KNOWLEDGE]."], transition: "Same.", calcNote: "Gas — no calculator." },
  adj: {},
  tox: { human: "Rapid asphyxia by displacing oxygen [FDA]; cold burns from liquid [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "Fresh air; oxygen [FDA]." },
  contra: ["Never as a breathing gas without oxygen [UNVERIFIED-KNOWLEDGE]."],
  ae: { common: ["—"], serious: ["Hypoxic asphyxia — mix-ups with oxygen have killed patients [UNVERIFIED-KNOWLEDGE]"] },
  monitor: ["Check cylinder/connector identity [UNVERIFIED-KNOWLEDGE]."],
  local: notBT(),
  calc: [],
  sources: [DM("Nitrogen NF (compressed medical gas) label", "Southern Oxygen & Welding Supply", "2026-12", "0a5ef7df-9c18-56a4-e063-6394a90ab3ad"), NEML_SRC],
  dose: { tagline: "Medical-grade nitrogen (mixtures, instruments, cryotherapy) — never breathed alone; displaces oxygen.",
    boxedTitle: "WARNING", boxed: GASBOX("Nitrogen"),
    adult: [{ ind: "Medical gas", text: "Specialist use." }],
    child: [{ ind: "—", text: "Specialist use." }] }
});

FDB_M("medical-air", {
  inn: "Medical air (compressed air USP)", atc: "V03AN05", cls: "Medical gas (≈ 21% oxygen in nitrogen)",
  linked: ["oxygen", "nitrogen"],
  forms: ["Compressed air USP cylinders (UN1002); pipeline supply [FDA]."],
  moa: "Breathing gas; carrier for nebulisers and ventilators [UNVERIFIED-KNOWLEDGE].",
  pk: ["—"],
  ind: { adult: ["Breathing support by trained personnel; ventilators, blending with oxygen, nebuliser driving gas [FDA]."], paed: ["Same; preferred over oxygen for neonatal blending targets [UNVERIFIED-KNOWLEDGE]."] },
  adult: [["Breathing support", "Flow and FiO2 set by the clinician/ventilator [FDA]."]],
  paed: { tiers: ["As prescribed [UNVERIFIED-KNOWLEDGE]."], transition: "Same.", calcNote: "Gas — no calculator." },
  adj: {},
  tox: { human: "—", animal: LD, manage: "—" },
  contra: ["Practitioner judgement [FDA]."],
  ae: { common: ["—"], serious: ["Supports combustion [FDA]"] },
  monitor: ["SpO2 [UNVERIFIED-KNOWLEDGE]."],
  local: notBT(),
  calc: [],
  sources: [DM("AIR, COMPRESSED USP (Medical Air) label", "United States Welding", "2026-06", "ee69dfbc-8860-45a9-9be4-bf1257afe001"), NEML_SRC],
  dose: { tagline: "Medical-grade compressed air for ventilators, oxygen blending and nebulisers — set by the clinician.",
    boxedTitle: "WARNING", boxed: "For breathing support when used by properly trained personnel. For medical applications. Rx only. " + GASBOX("Medical Air"),
    adult: [{ ind: "Breathing gas", text: "As set." }],
    child: [{ ind: "Breathing gas", text: "As set." }] }
});

FDB_M("technetium-99mtc-bicisate", {
  inn: "Technetium (99mTc) bicisate (ECD)", atc: "V09AA02", cls: "Brain-perfusion SPECT radiopharmaceutical",
  linked: ["technetium-99mtc-exametazime"],
  forms: ["NEUROLITE kit for preparation of Tc-99m bicisate injection [FDA]."],
  moa: "Lipophilic complex crosses the blood–brain barrier and is trapped in proportion to perfusion [UNVERIFIED-KNOWLEDGE].",
  pk: ["Mainly renal excretion [FDA]."],
  ind: { adult: ["SPECT adjunct to CT/MRI to localise stroke already diagnosed; not for viability or for distinguishing stroke from other lesions [FDA]."], paed: ["Not established [FDA]."] },
  adult: [["Brain SPECT", "370–1,110 MBq (10–30 mCi) IV for a 70 kg adult; hydrate before, drink and void often after [FDA]."]],
  paed: { tiers: ["Not established [FDA]."], transition: "Adults.", calcNote: "Radioactivity dose — no calculator." },
  adj: { renal: "Use with caution [FDA].", hepatic: "Use with caution [FDA]." },
  tox: { human: "Radiation exposure [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "Hydration, frequent voiding [FDA]." },
  contra: ["None known [FDA]."],
  ae: { common: ["≤ 1%: headache, dizziness, others [FDA]."], serious: ["—"] },
  monitor: ["Measure activity and radiochemical purity before injection [FDA]."],
  local: notBT(),
  calc: [],
  sources: [DM("NEUROLITE (kit for Tc-99m bicisate)", "SHINE SPECT USA", "2026-09", "e2c9efae-4e57-4f05-ac72-5443dea03f38"), NEML_SRC],
  dose: { tagline: "Tc-99m brain-perfusion agent for stroke localisation — 370–1,110 MBq IV (adult).",
    adult: [{ ind: "Brain SPECT", text: "370–1,110 MBq IV." }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("magnesium-oxide", {
  inn: "Magnesium oxide", atc: "A02AA02", cls: "Magnesium salt (supplement, antacid, laxative)",
  linked: ["magnesium-hydroxide", "magnesium-sulfate", "magnesium-citrate"],
  forms: ["Tablets 400 mg (≈ 241 mg elemental Mg) [UNVERIFIED-KNOWLEDGE]; supplement label [FDA]."],
  moa: "Provides magnesium; neutralises acid; osmotic laxative at higher doses [UNVERIFIED-KNOWLEDGE].",
  pk: ["Poorly absorbed; renal excretion of absorbed Mg [UNVERIFIED-KNOWLEDGE]."],
  ind: { adult: ["Magnesium supplementation; antacid; laxative [UNVERIFIED-KNOWLEDGE]."], paed: ["Doctor-directed [UNVERIFIED-KNOWLEDGE]."] },
  adult: [["Supplement (label)", "2 × 400 mg tablets daily with food [FDA]."], ["Hypomagnesaemia (oral)", "Dose by serum Mg and response [UNVERIFIED-KNOWLEDGE]."]],
  paed: { tiers: ["Doses as magnesium oxide salt: supplementation 5–10 mg/kg/day in 3–4 doses; low magnesium 65–130 mg/kg/day in 4 doses. Care in kidney impairment (Harriet Lane)"], transition: "Adults.", calcNote: "400 mg tablets." },
  adj: { renal: "Consult a doctor in kidney disease — risk of hypermagnesaemia [FDA]." },
  tox: { human: "Hypermagnesaemia in renal failure: hypotension, weakness, arrhythmia [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "IV calcium; dialysis [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Severe renal impairment (relative) [UNVERIFIED-KNOWLEDGE]."],
  ae: { common: ["Laxative effect, diarrhoea [FDA]."], serious: ["Hypermagnesaemia [UNVERIFIED-KNOWLEDGE]"] },
  monitor: ["Serum Mg in renal impairment [UNVERIFIED-KNOWLEDGE].", "Separate from quinolones, tetracyclines, bisphosphonates, levothyroxine [UNVERIFIED-KNOWLEDGE]."],
  local: notBT(),
  calc: [
    { drug: "magnesium-oxide", indication_id: "supp", label: "Supplement — 800 mg (2 × 400 mg) once daily with food", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 800, unit: "mg", per: "dose" }, interval_h: 24, caps: { max_daily: 800, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "tablet", strength: 400, unit: "mg", whole: true }], rounding: "Whole tablets",
      renal: [{ crcl_min: 0, crcl_max: 29.999, action: "avoid", note: "Kidney disease: ask a doctor first (risk of high magnesium)" }],
      flags: ["May cause diarrhoea", "Separate from interacting drugs"], sources: ["FDA"] }
  ],
  sources: [["Harriet Lane", "The Harriet Lane Handbook, 23rd ed. (Johns Hopkins Hospital; Elsevier 2023) — Chapter 30 Formulary and Chapter 31 Drugs in Kidney Failure; children's doses checked Dec 2026", ""], DM("Magnesium Oxide 400 mg tablets (dietary supplement label)", "Rising Pharma", "2026-10", "7e9446e1-81d5-45da-8c1d-9087a6f5cdb9"), NEML_SRC],
  dose: { tagline: "Magnesium salt for supplementation, antacid or laxative use — 400 mg tablets; caution in kidney disease.",
    adult: [{ ind: "Supplement", text: "800 mg daily.", calc: ["supp"] }],
    child: [{ ind: "Magnesium oxide salt (Harriet Lane)", text: "Supplement 5–10 mg/kg/day in 3–4 doses; low magnesium 65–130 mg/kg/day in 4 doses. Monitor levels in kidney impairment." }] }
});


})();
/* Brands (PharmEasy India, MedEx Bangladesh), 2026-12-10 */
(function(){ const B = {};
  Object.entries(B).forEach(([id,b]) => { if (window.FDB && window.FDB[id] && !((window.FDB[id].brands||{}).IN||[]).length) window.FDB[id].brands = b; }); })();
