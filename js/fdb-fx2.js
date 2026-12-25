/* Clinical Disease Guide — Drug monograph database, batch FX-2 (10 Dec 2026): procarbazine, riboflavin, potassium-acetate, sodium-phosphate, sorbitol.
   Remaining index drugs with current labels. Sources: FDA labels (DailyMed set IDs) unless tagged otherwise.
   Same rules as js/fdb-a2.js. Uses FDB_M from js/fdb-a2.js (must load after it). */
(function () { // FX-2 scope
const NEML_SRC = ["BT-NEML", "National Essential Medicines List 2025 — Ministry of Health, Bhutan", ""];
const ISMP_SRC = ["ISMP", "ISMP list of high-alert medications in acute care settings — ISMP/ECRI", "https://home.ecri.org/blogs/guidance-insights-tools/high-alert-medications-in-acute-care-settings"];
const CU_DM = id => "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=" + id;
const notBT = (alt) => ({ neml: "Not on the Bhutan NEML 2025 [BT-NEML]." + (alt ? " " + alt : ""), strengths: "Not available through the Bhutan formulary.", stg: "Not in Bhutan STG 2024 [BT-STG]." });
const LD = "Animal LD50: Not established in primary source. [NEP]";
const ADULT = { min_age_months: 216, max_age_months: null, min_weight_kg: null, max_weight_kg: null };
const pop = (a, b, w1, w2) => ({ min_age_months: a, max_age_months: b, min_weight_kg: w1, max_weight_kg: w2 });
FDB_M("procarbazine", {
  inn: "Procarbazine", atc: "L01XB01", cls: "Alkylating antineoplastic (methylhydrazine)", risk: "High-alert medication (antineoplastic agent) [ISMP]",
  linked: ["vincristine", "prednisolone", "lomustine"],
  forms: ["Capsules 50 mg (procarbazine hydrochloride) [FDA]."],
  moa: "Alkylating agent; also a weak MAO inhibitor [UNVERIFIED-KNOWLEDGE].",
  pk: ["Plasma half-life about 10 min after IV; metabolised mainly in the liver [FDA]."],
  ind: { adult: ["Stage III–IV Hodgkin lymphoma, with other anticancer drugs [FDA]."], paed: ["Same; adult and paediatric dose given [FDA]."] },
  adult: [["Hodgkin lymphoma", "100 mg/m² orally once daily; individualise to the regimen (e.g. MOPP/BEACOPP) [FDA]."], ["Weight", "Use actual weight; use lean body mass if obese or oedematous [FDA]."], ["Stop", "Permanently for anaphylaxis; hold or stop for grade 4 neutropenia, febrile neutropenia, infection [FDA]."]],
  paed: { tiers: ["100 mg/m² once daily, as adults [FDA].", "Tremor, coma and convulsions reported in children — monitor closely [FDA]."], transition: "Same mg/m².", calcNote: "100 mg/m² — needs height." },
  adj: { renal: "Evaluate kidney function; monitor closely for toxicity [FDA].", hepatic: "Evaluate liver function; monitor closely [FDA].", pregnancy: "Can cause fetal harm; effective contraception for women and for men with female partners [FDA].", other: "No alcohol (disulfiram-like reaction); no MAO inhibitors within 2 weeks before or during; CNS depressants potentiated [FDA]." },
  tox: { human: "Overdose: nausea, vomiting, diarrhoea, hypotension, tremor, convulsions, coma [FDA].", animal: LD, manage: "Gastric emptying if early; supportive; blood counts [FDA]." },
  contra: ["Known hypersensitivity or anaphylaxis to procarbazine [FDA]."],
  ae: { common: ["Neutropenia, anaemia, thrombocytopenia, nausea, vomiting [FDA]."], serious: ["Severe myelosuppression [FDA]", "Secondary cancers: lung cancer, MDS, AML, NHL [FDA]", "Infertility [FDA]", "Disulfiram-like reaction with alcohol [FDA]"] },
  monitor: ["CBC before and during; kidney and liver function [FDA]."],
  local: notBT("Specialist oncology regimen (referral) [UNVERIFIED-KNOWLEDGE]."),
  calc: [
    { drug: "procarbazine", indication_id: "adult", label: "Hodgkin — 100 mg/m² once daily", route: "PO", population: ADULT,
      basis: "mg_per_m2", dose: { value: 100, unit: "mg", per: "dose" }, interval_h: 24, caps: {}, weight_basis: "actual",
      formulations: [{ form: "capsule", strength: 50, unit: "mg", whole: true }], rounding: "Nearest whole 50 mg capsule", flags: ["Give in whole 50 mg capsules (round to nearest 50 mg)", "Within a combination regimen", "No alcohol; no MAOIs", "CBC before each cycle"], sources: ["FDA"] },
    { drug: "procarbazine", indication_id: "child", label: "Child — 100 mg/m² once daily", route: "PO", population: pop(0, 216, null, null),
      basis: "mg_per_m2", dose: { value: 100, unit: "mg", per: "dose" }, interval_h: 24, caps: {}, weight_basis: "actual",
      formulations: [{ form: "capsule", strength: 50, unit: "mg", whole: true }], rounding: "Nearest whole 50 mg capsule", flags: ["Specialist protocol", "Watch for tremor, convulsions"], sources: ["FDA"] }
  ],
  sources: [["FDA", "MATULANE (procarbazine) capsules — Leadiant (NDA016785), label effective 2026-10-09", CU_DM("1aa75a3a-18c9-49e1-91a6-293d0b7da756")], ISMP_SRC, NEML_SRC],
  dose: { tagline: "Oral alkylator for Hodgkin lymphoma — 100 mg/m² daily in regimen; no alcohol, no MAOIs.",
    adult: [{ ind: "Hodgkin lymphoma", text: "100 mg/m² once daily.", calc: ["adult"] }],
    child: [{ ind: "Hodgkin lymphoma", text: "100 mg/m² once daily.", calc: ["child"] }] }
});

FDB_M("riboflavin", {
  inn: "Riboflavin (riboflavin 5'-phosphate, eye)", atc: "S01XA26", cls: "Photoenhancer for corneal cross-linking",
  linked: [],
  forms: ["Photrexa Viscous: 1.56 mg/mL in 20% dextran, 3 mL syringe [FDA].", "Photrexa: 1.46 mg/mL, 3 mL syringe [FDA].", "Oral vitamin B2 is in multivitamin products [UNVERIFIED-KNOWLEDGE]."],
  moa: "Absorbs UVA light and generates reactive oxygen species that cross-link corneal collagen, stiffening the cornea [UNVERIFIED-KNOWLEDGE].",
  pk: ["Topical eye use [FDA]."],
  ind: { adult: ["Progressive keratoconus and corneal ectasia after refractive surgery — corneal cross-linking with the KXL system [FDA]."], paed: ["Not established under 14 years [FDA]."] },
  adult: [["Cross-linking", "After epithelial debridement (~9 mm): 1 drop Photrexa Viscous every 2 min for 30 min, confirm yellow flare in anterior chamber, then UVA with drops continuing per protocol [FDA]."]],
  paed: { tiers: ["Deficiency: 2.5–10 mg/day in 1–2 doses (Harriet Lane)", "Migraine prevention, 8 years and over (limited data): 200–400 mg once daily (Harriet Lane)"], transition: "14 years and over.", calcNote: "Procedure — no calculator." },
  adj: { other: "Specialist ophthalmic procedure only [FDA]." },
  tox: { human: "Not applicable [NEP].", animal: LD, manage: "—" },
  contra: ["None [FDA]."],
  ae: { common: ["Corneal haze, punctate keratitis, striae, epithelial defect, eye pain, blurred or reduced vision, dry eye [FDA]."], serious: ["Ulcerative keratitis [FDA]"] },
  monitor: ["Follow until the epithelial defect heals [FDA]."],
  local: notBT("Corneal cross-linking needs a referral eye centre [UNVERIFIED-KNOWLEDGE]."),
  calc: [],
  sources: [["Harriet Lane", "The Harriet Lane Handbook, 23rd ed. (Johns Hopkins Hospital; Elsevier 2023) — Chapter 30 Formulary and Chapter 31 Drugs in Kidney Failure; children's doses checked Dec 2026", ""], ["FDA", "PHOTREXA VISCOUS / PHOTREXA (riboflavin 5'-phosphate ophthalmic) — Glaukos (NDA203324), label effective 2026-07-24", CU_DM("f82cfe92-1a24-11e3-8ffd-0800200c9a66")], NEML_SRC],
  dose: { tagline: "Eye riboflavin for corneal cross-linking in keratoconus — 1 drop every 2 min, specialist procedure.",
    adult: [{ ind: "Keratoconus / ectasia", text: "1 drop every 2 min ×30 min, then UVA." }],
    child: [{ ind: "Deficiency", text: "2.5–10 mg/day in 1–2 doses (Harriet Lane)." }, { ind: "Migraine prevention, 8 years+", text: "200–400 mg once daily (limited data) (Harriet Lane)." }] }
});

FDB_M("potassium-acetate", {
  inn: "Potassium acetate", atc: "B05XA17", cls: "Electrolyte (potassium + acetate base)",
  linked: ["potassium-chloride", "sodium-bicarbonate"],
  forms: ["Injection concentrate 2 mEq/mL (2 mEq K⁺ + 2 mEq acetate per mL); must be diluted [FDA]."],
  moa: "Supplies potassium; acetate is metabolised to bicarbonate [UNVERIFIED-KNOWLEDGE].",
  pk: ["IV after dilution [FDA]."],
  ind: { adult: ["Prevent or correct hypokalaemia in patients with little or no oral intake; additive to IV fluids and PN [FDA]."], paed: ["Same; newborn and child requirements given [FDA]."] },
  adult: [["Requirement", "Usual 40–80 mEq per 24 h, guided by serum K⁺ and ECG [FDA]."], ["Rate", "Never more than 1 mEq/kg/h; always diluted [FDA]."]],
  paed: { tiers: ["Newborn: 2–6 mEq/kg/24 h [FDA].", "Children: 2–3 mEq/kg/24 h [FDA]."], transition: "Adult 40–80 mEq/day.", calcNote: "Daily requirement only — rate ≤ 1 mEq/kg/h." },
  adj: { renal: "Contraindicated in severe renal insufficiency; potassium retention [FDA].", other: "Care in metabolic or respiratory alkalosis (acetate) [FDA]." },
  tox: { human: "Hyperkalaemia: arrhythmia, cardiac arrest [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "Stop infusion; treat hyperkalaemia [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Severe renal insufficiency; adrenal insufficiency; hyperkalaemia-prone states [FDA]."],
  ae: { common: ["Infusion-site pain, phlebitis [UNVERIFIED-KNOWLEDGE]."], serious: ["Hyperkalaemia and potassium intoxication if given fast [FDA]"] },
  monitor: ["Serum K⁺, ECG during replacement [FDA]."],
  local: notBT("Potassium chloride 15% injection is the NEML IV potassium [BT-NEML]."),
  calc: [
    { drug: "potassium-acetate", indication_id: "adult", label: "Maintenance — 40–80 mEq per 24 h (diluted)", route: "IV", population: ADULT,
      basis: "fixed", dose: { value: 40, value_max: 80, unit: "mEq", per: "day" }, interval_h: null, divided_doses: 1, caps: { max_daily: 80, unit: "mEq" }, weight_basis: "NEP",
      formulations: [{ form: "concentrate", strength: 2, unit: "mEq/mL" }], rounding: "Add to IV fluid", flags: ["Total over 24 h, added to IV fluids", "Must be diluted", "Max rate 1 mEq/kg/h", "Serum K⁺ and ECG"], sources: ["FDA"] },
    { drug: "potassium-acetate", indication_id: "child", label: "Child — 2–3 mEq/kg per 24 h", route: "IV", population: pop(1, 216, null, null),
      basis: "mg_per_kg", dose: { value: 2, value_max: 3, unit: "mEq", per: "day" }, interval_h: null, divided_doses: 1, caps: { max_daily: 80, unit: "mEq" }, weight_basis: "actual",
      formulations: [{ form: "concentrate", strength: 2, unit: "mEq/mL" }], rounding: "Add to IV fluid", flags: ["Total over 24 h, added to IV fluids", "Must be diluted", "Max rate 1 mEq/kg/h"], sources: ["FDA"] },
    { drug: "potassium-acetate", indication_id: "newborn", label: "Newborn — 2–6 mEq/kg per 24 h", route: "IV", population: pop(0, 1, null, null),
      basis: "mg_per_kg", dose: { value: 2, value_max: 6, unit: "mEq", per: "day" }, interval_h: null, divided_doses: 1, caps: {}, weight_basis: "actual",
      formulations: [{ form: "concentrate", strength: 2, unit: "mEq/mL" }], rounding: "Add to IV fluid", flags: ["Total over 24 h, added to IV fluids", "Must be diluted", "Max rate 1 mEq/kg/h"], sources: ["FDA"] }
  ],
  sources: [["FDA", "Potassium acetate injection 2 mEq/mL pharmacy bulk package (NDA018896), label effective 2026-04-27", CU_DM("c58f8112-d587-493a-91b7-2b48c80bb7bf")], NEML_SRC],
  dose: { tagline: "IV potassium with acetate (base) — adult 40–80 mEq/day diluted; never over 1 mEq/kg/h.",
    adult: [{ ind: "Maintenance", text: "40–80 mEq/24 h.", calc: ["adult"] }],
    child: [{ ind: "Newborn", text: "2–6 mEq/kg/24 h.", calc: ["newborn"] }, { ind: "Child", text: "2–3 mEq/kg/24 h.", calc: ["child"] }] }
});

FDB_M("sodium-phosphate", {
  inn: "Sodium phosphate", atc: "B05XA09", cls: "Electrolyte (phosphate replacement)",
  linked: ["potassium-acetate", "calcium-gluconate"],
  forms: ["Injection concentrate 3 mmol phosphorus + 4 mEq sodium per mL; must be diluted; contains aluminium [FDA].", "Oral solution and enemas (bowel cleansing) exist [UNVERIFIED-KNOWLEDGE]."],
  moa: "Replaces phosphate [UNVERIFIED-KNOWLEDGE].",
  pk: ["IV after dilution [FDA]."],
  ind: { adult: ["Prevent or correct hypophosphataemia in patients with little or no oral intake; additive to IV fluids and PN [FDA]."], paed: ["Infants on PN [FDA]."] },
  adult: [["Parenteral nutrition", "About 12–15 mmol phosphorus per litre of PN with 250 g dextrose; more in hypermetabolic states [FDA]."], ["Rate", "Infuse slowly; dose guided by serum phosphorus, calcium and sodium [FDA]."]],
  paed: { tiers: ["Infants on PN: 1.5–2 mmol/kg/day [FDA].", "Phosphate enema, single dose: 2–4 years 33 mL (half a paediatric enema); 5–11 years 66 mL; 12 years and over 133 mL. Do not repeat or retain — risk of high phosphate and low calcium (Harriet Lane)"], transition: "Adult per-litre PN dosing.", calcNote: "Infant PN 1.5–2 mmol/kg/day." },
  adj: { renal: "Sodium retention and aluminium accumulation in kidney impairment [FDA].", other: "Care in heart failure and oedema (sodium load) [FDA]." },
  tox: { human: "Phosphorus intoxication: low calcium, tetany [FDA].", animal: LD, manage: "Stop infusion; correct calcium and sodium [FDA]." },
  contra: ["High phosphorus or low calcium states; hypernatraemia [FDA]."],
  ae: { common: ["—"], serious: ["Hypocalcaemic tetany from phosphorus excess [FDA]", "Aluminium toxicity with prolonged use in kidney impairment and premature neonates [FDA]"] },
  monitor: ["Serum phosphorus, calcium, sodium [FDA]."],
  local: notBT(),
  calc: [
    { drug: "sodium-phosphate", indication_id: "infant", label: "Infant PN — 1.5–2 mmol/kg/day", route: "IV", population: pop(0, 12, null, null),
      basis: "mg_per_kg", dose: { value: 1.5, value_max: 2, unit: "mmol", per: "day" }, interval_h: null, divided_doses: 1, caps: {}, weight_basis: "actual",
      formulations: [{ form: "concentrate", strength: 3, unit: "mmol/mL" }], rounding: "Add to PN", flags: ["Total over 24 h, added to IV fluids", "Must be diluted", "Monitor calcium (precipitation, tetany)"], sources: ["FDA"] }
  ],
  sources: [["Harriet Lane", "The Harriet Lane Handbook, 23rd ed. (Johns Hopkins Hospital; Elsevier 2023) — Chapter 30 Formulary and Chapter 31 Drugs in Kidney Failure; children's doses checked Dec 2026", ""], ["FDA", "Sodium phosphates injection 3 mmol P/mL — Glenmark (ANDA220683), label effective 2026-03-12", CU_DM("c968f70b-a670-4aef-a7e0-89468ad62d9c")], NEML_SRC],
  dose: { tagline: "IV phosphate (with sodium) — 12–15 mmol per litre of PN; infants 1.5–2 mmol/kg/day.",
    adult: [{ ind: "PN", text: "12–15 mmol P per litre." }],
    child: [{ ind: "Infant PN", text: "1.5–2 mmol/kg/day.", calc: ["infant"] }, { ind: "Enema (Harriet Lane)", text: "2–4 years 33 mL; 5–11 years 66 mL; 12 years+ 133 mL, once. Not under 2 years." }] }
});

FDB_M("sorbitol", {
  inn: "Sorbitol", atc: "B05CX02", cls: "Urological irrigating fluid; osmotic laxative",
  linked: ["lactulose"],
  forms: ["3% urologic irrigating solution [FDA].", "Oral 70% solution (laxative, vehicle) [UNVERIFIED-KNOWLEDGE]."],
  moa: "Non-conductive, near-isotonic irrigant; orally an osmotic laxative [UNVERIFIED-KNOWLEDGE].",
  pk: ["Absorbed irrigant is metabolised to fructose [UNVERIFIED-KNOWLEDGE]."],
  ind: { adult: ["Irrigation during transurethral procedures; catheter lavage [FDA]."], paed: ["Not established [FDA]."] },
  adult: [["Irrigation", "Volume as the procedure needs; warm to ≤ 45 °C if desired [FDA]."]],
  paed: { tiers: ["Not established [FDA]."], transition: "Adults.", calcNote: "Irrigant — no calculator." },
  adj: { other: "Life-threatening reactions with IV sorbitol in hereditary fructose intolerance [FDA]. Absorption can cause fluid overload and hyponatraemia [UNVERIFIED-KNOWLEDGE]." },
  tox: { human: "Absorption: fluid overload, dilutional hyponatraemia [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "Stop; diuretic; correct sodium [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Anuria [FDA]."],
  ae: { common: ["—"], serious: ["Fructose intolerance reactions [FDA]", "Fluid and electrolyte shifts if absorbed [UNVERIFIED-KNOWLEDGE]"] },
  monitor: ["Fluid balance and sodium in long procedures [UNVERIFIED-KNOWLEDGE]."],
  local: notBT("Lactulose is the NEML osmotic laxative [BT-NEML]."),
  calc: [],
  sources: [["FDA", "3% Sorbitol urologic irrigating solution — Baxter (NDA017863), label effective 2019-12-31", CU_DM("aea0b5a1-444b-4330-a3ce-26485dbbfe75")], NEML_SRC],
  dose: { tagline: "3% irrigant for transurethral surgery — volume as needed; avoid in fructose intolerance and anuria.",
    adult: [{ ind: "Urological irrigation", text: "As needed for the procedure." }],
    child: [{ ind: "—", text: "Not established." }] }
});


})();
/* Brands (PharmEasy India, MedEx Bangladesh), 2026-12-10 */
(function(){ const B = {"procarbazine":{"IN":[["P Carzine","Alkem Laboratories Ltd","P Carzine 50Mg Strip Of 10 Capsules"]],"BD":[],"src":["https://pharmeasy.in/online-medicine-order/p-carzine-50mg-capsule-73709"]},"riboflavin":{"IN":[],"BD":[["Riboflavin","Desh Pharmaceuticals Ltd","5 mg"],["Riboflavine","Bristol Pharmaceuticals Ltd","5 mg"],["Ribomin","Ad-din Pharmaceuticals Ltd","5 mg"]],"src":["https://medex.com.bd/brands/34783/riboflavin-5-mg-tablet","https://medex.com.bd/brands/13610/riboflavine-5-mg-tablet","https://medex.com.bd/brands/13612/ribomin-5-mg-tablet"]}};
  Object.entries(B).forEach(([id,b]) => { if (window.FDB && window.FDB[id] && !((window.FDB[id].brands||{}).IN||[]).length) window.FDB[id].brands = b; }); })();
