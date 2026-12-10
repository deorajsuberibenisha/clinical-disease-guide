/* Clinical Disease Guide — Drug monograph database, batch FX-3 (10 Dec 2026): teduglutide, tesamorelin, tezepelumab, teprotumumab, teplizumab.
   Remaining index drugs with current labels. Sources: FDA labels (DailyMed set IDs) unless tagged otherwise.
   Same rules as js/fdb-a2.js. Uses FDB_M from js/fdb-a2.js (must load after it). */
(function () { // FX-3 scope
const NEML_SRC = ["BT-NEML", "National Essential Medicines List 2025 — Ministry of Health, Bhutan", ""];
const ISMP_SRC = ["ISMP", "ISMP list of high-alert medications in acute care settings — ISMP/ECRI", "https://home.ecri.org/blogs/guidance-insights-tools/high-alert-medications-in-acute-care-settings"];
const CU_DM = id => "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=" + id;
const notBT = (alt) => ({ neml: "Not on the Bhutan NEML 2025 [BT-NEML]." + (alt ? " " + alt : ""), strengths: "Not available through the Bhutan formulary.", stg: "Not in Bhutan STG 2024 [BT-STG]." });
const LD = "Animal LD50: Not established in primary source. [NEP]";
const ADULT = { min_age_months: 216, max_age_months: null, min_weight_kg: null, max_weight_kg: null };
const pop = (a, b, w1, w2) => ({ min_age_months: a, max_age_months: b, min_weight_kg: w1, max_weight_kg: w2 });
FDB_M("teduglutide", {
  inn: "Teduglutide", atc: "A16AX08", cls: "GLP-2 analogue (intestinotrophic)",
  linked: [],
  forms: ["Injection 5 mg powder vial + 0.5 mL diluent syringe (SC) [FDA]."],
  moa: "GLP-2 analogue that increases intestinal villus height and absorption [UNVERIFIED-KNOWLEDGE].",
  pk: ["Half-life about 2 h (1.3 h in SBS); renal clearance [FDA]."],
  ind: { adult: ["Short bowel syndrome dependent on parenteral support [FDA]."], paed: ["Same, from 1 year [FDA]."] },
  adult: [["SBS", "0.05 mg/kg SC once daily; rotate abdomen, thighs, arms [FDA]."], ["Before starting", "Within 6 months: colonoscopy and upper endoscopy with polyp removal; baseline bilirubin, ALP, lipase, amylase [FDA]."], ["Renal", "eGFR < 60: 0.025 mg/kg once daily [FDA]."]],
  paed: { tiers: ["1 year and over: 0.05 mg/kg SC once daily [FDA].", "5 mg kit not recommended under 10 kg [FDA].", "Children: faecal occult blood test before starting; endoscopy if blood [FDA]."], transition: "Same mg/kg.", calcNote: "0.05 mg/kg daily; halve if eGFR < 60." },
  adj: { renal: "eGFR < 60 (moderate, severe, ESRD): 0.025 mg/kg daily [FDA].", other: "May increase absorption of oral drugs (e.g. benzodiazepines) — watch for toxicity [FDA]. Fluid overload / heart failure: adjust parenteral support [FDA]." },
  tox: { human: "No specific overdose data in this extract [NEP].", animal: LD, manage: "Supportive [UNVERIFIED-KNOWLEDGE]." },
  contra: ["None [FDA]."],
  ae: { common: ["Abdominal pain, nausea, URTI, abdominal distension, injection-site reaction, vomiting, fluid overload, hypersensitivity [FDA]."], serious: ["Acceleration of neoplastic growth (stop if intestinal cancer) [FDA]", "Intestinal or stomal obstruction [FDA]", "Biliary and pancreatic disease [FDA]", "Fluid overload including heart failure [FDA]"] },
  monitor: ["Bilirubin, ALP, lipase, amylase every 6 months [FDA].", "Adults: colonoscopy after 1 year, then at least every 5 years [FDA]."],
  local: notBT("Specialist intestinal-failure care abroad [UNVERIFIED-KNOWLEDGE]."),
  calc: [
    { drug: "teduglutide", indication_id: "sbs", label: "SBS — 0.05 mg/kg SC once daily", route: "SC", population: pop(12, null, 10, null),
      basis: "mg_per_kg", dose: { value: 0.05, unit: "mg", per: "dose" }, interval_h: 24, divided_doses: 1, caps: {}, weight_basis: "actual",
      formulations: [{ form: "vial", strength: 10, unit: "mg/mL" }], rounding: "Nearest 0.01 mL",
      renal: [{ crcl_min: 0, crcl_max: 59.999, action: "reduce_dose", set_value: 0.025, note: "eGFR < 60: 0.025 mg/kg once daily" }],
      flags: ["5 mg vial in 0.5 mL = 10 mg/mL", "Endoscopy / FOBT before starting"], sources: ["FDA"] }
  ],
  sources: [["FDA", "GATTEX (teduglutide) for injection — Takeda (NDA203441), label effective 2026-12-01", CU_DM("66b69c1e-b25c-44d3-b5ff-1c1de9a516fa")], NEML_SRC],
  dose: { tagline: "GLP-2 analogue for short bowel syndrome — 0.05 mg/kg SC daily (0.025 if eGFR < 60).",
    adult: [{ ind: "Short bowel syndrome", text: "0.05 mg/kg SC daily.", calc: ["sbs"] }],
    child: [{ ind: "≥ 1 year, ≥ 10 kg", text: "0.05 mg/kg SC daily.", calc: ["sbs"] }] }
});

FDB_M("tesamorelin", {
  inn: "Tesamorelin", atc: "H01AC06", cls: "Growth hormone-releasing factor analogue",
  linked: ["somatropin"],
  forms: ["Injection 2 mg powder vial (Egrifta SV) [FDA]."],
  moa: "GHRH analogue that stimulates pituitary growth hormone release, raising IGF-1 and reducing visceral fat [UNVERIFIED-KNOWLEDGE].",
  pk: ["Half-life about 8 min after SC dose [FDA]."],
  ind: { adult: ["Reduce excess abdominal fat in adults with HIV-associated lipodystrophy [FDA]."], paed: ["Not established [FDA]."] },
  adult: [["HIV lipodystrophy", "1.4 mg (0.35 mL of reconstituted Egrifta SV 2 mg vial) SC once daily into the abdomen [FDA]."], ["Not for", "Weight loss; long-term CV safety unknown; stop if no fall in visceral fat [FDA]."]],
  paed: { tiers: ["Not established; may affect open epiphyses [FDA]."], transition: "Adults.", calcNote: "Fixed 1.4 mg daily." },
  adj: { pregnancy: "Contraindicated in pregnancy [FDA].", other: "Monitor IGF-1; glucose before and during [FDA]." },
  tox: { human: "No data [NEP].", animal: LD, manage: "Supportive [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Disrupted hypothalamic-pituitary axis [FDA].", "Active malignancy [FDA].", "Hypersensitivity [FDA].", "Pregnancy [FDA]."],
  ae: { common: ["Arthralgia, injection-site erythema and itch, limb pain, peripheral oedema, myalgia [FDA]."], serious: ["Neoplasm risk — stop if malignancy recurs [FDA]", "Raised IGF-1 [FDA]", "Fluid retention, carpal tunnel [FDA]", "Glucose intolerance or diabetes [FDA]", "Hypersensitivity [FDA]", "Increased mortality in acute critical illness [FDA]"] },
  monitor: ["IGF-1, glucose; visceral fat response [FDA]."],
  local: notBT(),
  calc: [
    { drug: "tesamorelin", indication_id: "adult", label: "HIV lipodystrophy — 1.4 mg SC once daily", route: "SC", population: ADULT,
      basis: "fixed", dose: { value: 1.4, unit: "mg", per: "dose" }, interval_h: 24, caps: { max_single: 1.4, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "vial (reconstituted)", strength: 4, unit: "mg/mL" }], rounding: "0.35 mL", flags: ["Egrifta SV 2 mg vial in 0.5 mL", "Contraindicated in pregnancy"], sources: ["FDA"] }
  ],
  sources: [["FDA", "EGRIFTA SV (tesamorelin) for injection — Theratechnologies (BLA022505), label effective 2026-07-29", CU_DM("3d783378-b02d-4f19-99dd-0fc91a042224")], NEML_SRC],
  dose: { tagline: "GHRH analogue for HIV abdominal fat — 1.4 mg SC daily (Egrifta SV); not in pregnancy.",
    adult: [{ ind: "HIV lipodystrophy", text: "1.4 mg SC daily.", calc: ["adult"] }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("tezepelumab", {
  inn: "Tezepelumab", atc: "R03DX11", cls: "Anti-TSLP monoclonal antibody",
  linked: ["omalizumab", "mepolizumab", "benralizumab", "dupilumab"],
  forms: ["Injection 210 mg/1.91 mL (110 mg/mL) vial, prefilled syringe and pen [FDA]."],
  moa: "Blocks thymic stromal lymphopoietin, an epithelial cytokine upstream of airway inflammation [FDA].",
  pk: ["Half-life about 26 days [FDA]."],
  ind: { adult: ["Add-on maintenance for severe asthma [FDA].", "Add-on for inadequately controlled chronic rhinosinusitis with nasal polyps [FDA]."], paed: ["Severe asthma from 12 years [FDA]."] },
  adult: [["Severe asthma / CRSwNP", "210 mg SC every 4 weeks [FDA]."], ["Not for", "Acute bronchospasm or status asthmaticus [FDA]."]],
  paed: { tiers: ["12 years and over: 210 mg every 4 weeks (asthma) [FDA]."], transition: "Same dose.", calcNote: "Fixed 210 mg." },
  adj: { other: "Do not stop steroids abruptly when starting [FDA]. Treat helminth infection first [FDA]. Avoid live vaccines [FDA]." },
  tox: { human: "No data [NEP].", animal: LD, manage: "Supportive [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Hypersensitivity to tezepelumab [FDA]."],
  ae: { common: ["Asthma: pharyngitis, arthralgia, back pain [FDA].", "CRSwNP: nasopharyngitis, URTI, epistaxis, influenza, injection-site reaction [FDA]."], serious: ["Hypersensitivity including anaphylaxis [FDA]", "Helminth infection [FDA]"] },
  monitor: ["Asthma control; steroid taper under supervision [UNVERIFIED-KNOWLEDGE]."],
  local: notBT(),
  calc: [
    { drug: "tezepelumab", indication_id: "adult", label: "Severe asthma / CRSwNP — 210 mg every 4 weeks", route: "SC", population: pop(144, null, null, null),
      basis: "fixed", dose: { value: 210, unit: "mg", per: "dose" }, interval_h: 672, caps: { max_single: 210, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "prefilled syringe/pen", strength: 210, unit: "mg", whole: true }], rounding: "One device", flags: ["Every 4 weeks", "CRSwNP: adults only"], sources: ["FDA"] }
  ],
  sources: [["FDA", "TEZSPIRE (tezepelumab-ekko) injection — Amgen (BLA761224), label effective 2025-10-17", CU_DM("60f0aa03-ad25-4d48-80ce-7fcfa76f325f")], NEML_SRC],
  dose: { tagline: "Anti-TSLP biologic for severe asthma (≥ 12 y) and nasal polyps — 210 mg SC every 4 weeks.",
    adult: [{ ind: "Severe asthma / CRSwNP", text: "210 mg SC every 4 weeks.", calc: ["adult"] }],
    child: [{ ind: "≥ 12 years (asthma)", text: "210 mg SC every 4 weeks.", calc: ["adult"] }] }
});

FDB_M("teprotumumab", {
  inn: "Teprotumumab", atc: "L04AG13", cls: "IGF-1 receptor inhibitor (monoclonal antibody)",
  linked: ["methylprednisolone"],
  forms: ["Powder for infusion 500 mg vial [FDA]."],
  moa: "Blocks the IGF-1 receptor on orbital fibroblasts, reducing orbital inflammation and expansion [UNVERIFIED-KNOWLEDGE].",
  pk: ["Half-life about 20 days [FDA]."],
  ind: { adult: ["Thyroid eye disease, regardless of activity or duration [FDA]."], paed: ["Not established [FDA]."] },
  adult: [["Thyroid eye disease", "10 mg/kg IV for the first infusion, then 20 mg/kg every 3 weeks for 7 more infusions (8 total); infuse over 60–90 min [FDA]."]],
  paed: { tiers: ["Not established [FDA]."], transition: "Adults.", calcNote: "Weight-based." },
  adj: { pregnancy: "Fetal harm likely (IGF-1R) — contraception during and after [UNVERIFIED-KNOWLEDGE].", other: "Control diabetes before and during [FDA]. Check hearing before, during and after [FDA]." },
  tox: { human: "No data [FDA].", animal: LD, manage: "Supportive [UNVERIFIED-KNOWLEDGE]." },
  contra: ["None [FDA]."],
  ae: { common: ["Muscle spasm, nausea, alopecia, diarrhoea, fatigue, hyperglycaemia, hearing impairment, dry skin, dysgeusia, headache, weight loss, nail disorder [FDA]."], serious: ["Infusion reactions [FDA]", "IBD flare [FDA]", "Hyperglycaemia [FDA]", "Hearing loss, sometimes permanent [FDA]", "Encephalopathy [FDA]"] },
  monitor: ["Glucose; audiology; bowel symptoms [FDA]."],
  local: notBT("Intravenous methylprednisolone is the usual first treatment of active TED [UNVERIFIED-KNOWLEDGE]."),
  calc: [
    { drug: "teprotumumab", indication_id: "first", label: "First infusion — 10 mg/kg IV", route: "IV", population: ADULT,
      basis: "mg_per_kg", dose: { value: 10, unit: "mg", per: "dose" }, interval_h: null, divided_doses: 1, caps: {}, weight_basis: "actual",
      formulations: [{ form: "vial", strength: 500, unit: "mg/vial" }], rounding: "Nearest mg", flags: ["Then 20 mg/kg every 3 weeks × 7", "Over 60–90 min"], sources: ["FDA"] },
    { drug: "teprotumumab", indication_id: "maint", label: "Infusions 2–8 — 20 mg/kg IV every 3 weeks", route: "IV", population: ADULT,
      basis: "mg_per_kg", dose: { value: 20, unit: "mg", per: "dose" }, interval_h: 504, divided_doses: 1, caps: {}, weight_basis: "actual",
      formulations: [{ form: "vial", strength: 500, unit: "mg/vial" }], rounding: "Nearest mg", flags: ["7 infusions", "Glucose and hearing checks"], sources: ["FDA"] }
  ],
  sources: [["FDA", "TEPEZZA (teprotumumab-trbw) for injection — Horizon (BLA761143), label effective 2026-09-28", CU_DM("3e6c54a1-cefd-4a5b-a855-ab9f268b6cce")], NEML_SRC],
  dose: { tagline: "IGF-1R antibody for thyroid eye disease — 10 mg/kg IV, then 20 mg/kg every 3 weeks × 7.",
    adult: [{ ind: "First infusion", text: "10 mg/kg IV.", calc: ["first"] }, { ind: "Infusions 2–8", text: "20 mg/kg every 3 weeks.", calc: ["maint"] }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("teplizumab", {
  inn: "Teplizumab", atc: "A10XX01", cls: "Anti-CD3 monoclonal antibody (delays type 1 diabetes)",
  linked: ["insulin-glargine", "insulin-aspart"],
  forms: ["Injection 2 mg/2 mL (1 mg/mL) vial; dilute in 0.9% saline [FDA]."],
  moa: "Binds CD3 on T cells, partially depleting and modulating autoreactive T cells that destroy beta cells [UNVERIFIED-KNOWLEDGE].",
  pk: ["Dosed by BSA (Mosteller) [FDA]."],
  ind: { adult: ["Delay Stage 3 type 1 diabetes in Stage 2 T1D (≥ 2 islet autoantibodies + dysglycaemia), from 1 year [FDA]."], paed: ["Stage 2 T1D from 1 year [FDA].", "Recently diagnosed Stage 3 T1D, 8–17 years (accelerated approval), within 8 weeks of diagnosis [FDA]."] },
  adult: [["Stage 2 T1D (14 days)", "Day 1 65, day 2 125, day 3 250, day 4 500, days 5–14 1,030 mcg/m² IV daily; ≥ 30 min (≥ 2 h if 1 to < 8 years) [FDA]."], ["Stage 3 T1D, 8–17 y (12 days × 2 courses)", "Day 1 106, day 2 425, days 3–12 850 mcg/m² IV daily; second course 6 months later (window 6–12 months) [FDA]."], ["Premedicate", "NSAID or paracetamol + antihistamine (± antiemetic) for at least the first 5 days [FDA]."]],
  paed: { tiers: ["Stage 2: from 1 year, as adults [FDA].", "Stage 3: 8–17 years only [FDA]."], transition: "Same mcg/m².", calcNote: "mcg/m² — needs height; calculator gives the full-dose days." },
  adj: { hepatic: "Stop if ALT/AST > 5 × ULN or bilirubin > 3 × ULN [FDA].", other: "Not recommended with active serious or chronic infection [FDA]." },
  tox: { human: "No data [NEP].", animal: LD, manage: "Supportive [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Immunocompromised, or active viral infection (e.g. EBV, CMV) [FDA]."],
  ae: { common: ["Lymphopenia, rash, leukopenia, headache [UNVERIFIED-KNOWLEDGE]."], serious: ["EBV/CMV reactivation (boxed) [FDA]", "Cytokine release syndrome [FDA]", "Serious infections [FDA]", "Lymphopenia — stop if < 500/mcL for ≥ 1 week [FDA]", "Hypersensitivity [FDA]"] },
  monitor: ["Lymphocytes every 2–3 days during infusions; LFTs and bilirubin; viral signs for ≥ 2 months after [FDA]."],
  local: notBT("Specialist paediatric endocrine centre abroad [UNVERIFIED-KNOWLEDGE]."),
  calc: [
    { drug: "teplizumab", indication_id: "stage2", label: "Stage 2 T1D — days 5–14: 1,030 mcg/m² IV daily", route: "IV", population: pop(12, null, null, null),
      basis: "mg_per_m2", dose: { value: 1030, unit: "mcg", per: "dose" }, interval_h: 24, divided_doses: 1, caps: {}, weight_basis: "actual",
      formulations: [{ form: "vial", strength: 1000, unit: "mcg/mL" }], rounding: "Nearest mcg", flags: ["Micrograms — not mg", "Days 1–4: 65, 125, 250, 500 mcg/m²", "Premedicate"], sources: ["FDA"] },
    { drug: "teplizumab", indication_id: "stage3", label: "Stage 3 T1D (8–17 y) — days 3–12: 850 mcg/m² IV daily", route: "IV", population: pop(96, 216, null, null),
      basis: "mg_per_m2", dose: { value: 850, unit: "mcg", per: "dose" }, interval_h: 24, divided_doses: 1, caps: {}, weight_basis: "actual",
      formulations: [{ form: "vial", strength: 1000, unit: "mcg/mL" }], rounding: "Nearest mcg", flags: ["Micrograms — not mg", "Day 1: 106, day 2: 425 mcg/m²", "Second course 6 months later"], sources: ["FDA"] }
  ],
  sources: [["FDA", "TZIELD (teplizumab-mzwv) injection — Sanofi (BLA761183), label effective 2026-11-06", CU_DM("e8a39a5f-139c-4510-9777-71cbb00138fa")], NEML_SRC],
  dose: { tagline: "Anti-CD3 infusion that delays type 1 diabetes — 14-day (Stage 2) or 12-day ×2 (Stage 3) mcg/m² schedules.",
    boxedTitle: "WARNING: Viral Reactivation",
    boxed: "Serious, life-threatening cases of viral reactivation, including Epstein-Barr virus (EBV) and cytomegalovirus (CMV) reactivation have been reported with TZIELD. Patients who are immunocompromised are at increased risk. Serious cases have also been reported in adults with higher body surface area or comorbid conditions, such as adrenal insufficiency or cardiovascular disease. The majority of serious cases occurred in patients who continued TZIELD treatment despite persistent, severe lymphopenia. Severe lymphopenia may be prolonged in adults. Test patients for active EBV and CMV infection prior to starting treatment. TZIELD is contraindicated in patients who are immunocompromised or have active viral infection (such as EBV or CMV infection). Adhere to lymphocyte count monitoring requirements and discontinuation recommendations. Monitor patients for signs and symptoms of viral reactivation following TZIELD treatment and for at least 2 months following the last infusion. If viral reactivation is suspected, discontinue TZIELD.",
    adult: [{ ind: "Stage 2 T1D", text: "14-day escalating schedule to 1,030 mcg/m².", calc: ["stage2"] }],
    child: [{ ind: "Stage 2 (≥ 1 y)", text: "As adults.", calc: ["stage2"] }, { ind: "Stage 3 (8–17 y)", text: "12 days to 850 mcg/m², ×2 courses.", calc: ["stage3"] }] }
});


})();
/* Brands (PharmEasy India, MedEx Bangladesh), 2026-12-10 */
(function(){ const B = {};
  Object.entries(B).forEach(([id,b]) => { if (window.FDB && window.FDB[id] && !((window.FDB[id].brands||{}).IN||[]).length) window.FDB[id].brands = b; }); })();
