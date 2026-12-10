/* Clinical Disease Guide — Drug monograph database, batch FX-14 (10 Dec 2026): antithymocyte-immunoglobulin-rabbit, antilymphocyte-immunoglobulin-horse, c1-esterase-inhibitor-human, alfa1-antitrypsin, follitropin-beta.
   Remaining index drugs with current labels. Sources: FDA labels (DailyMed set IDs) unless tagged otherwise.
   Same rules as js/fdb-a2.js. Uses FDB_M from js/fdb-a2.js (must load after it). */
(function () { // FX-14 scope
const NEML_SRC = ["BT-NEML", "National Essential Medicines List 2025 — Ministry of Health, Bhutan", ""];
const ISMP_SRC = ["ISMP", "ISMP list of high-alert medications in acute care settings — ISMP/ECRI", "https://home.ecri.org/blogs/guidance-insights-tools/high-alert-medications-in-acute-care-settings"];
const CU_DM = id => "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=" + id;
const notBT = (alt) => ({ neml: "Not on the Bhutan NEML 2025 [BT-NEML]." + (alt ? " " + alt : ""), strengths: "Not available through the Bhutan formulary.", stg: "Not in Bhutan STG 2024 [BT-STG]." });
const LD = "Animal LD50: Not established in primary source. [NEP]";
const ADULT = { min_age_months: 216, max_age_months: null, min_weight_kg: null, max_weight_kg: null };
const pop = (a, b, w1, w2) => ({ min_age_months: a, max_age_months: b, min_weight_kg: w1, max_weight_kg: w2 });
FDB_M("antithymocyte-immunoglobulin-rabbit", {
  inn: "Antithymocyte immunoglobulin (rabbit)", atc: "L04AA04", cls: "Polyclonal anti-T-cell immunoglobulin (rabbit)",
  linked: ["antilymphocyte-immunoglobulin-horse", "basiliximab", "tacrolimus", "mycophenolate-mofetil"],
  forms: ["Powder for infusion 25 mg vial [FDA]."],
  moa: "Depletes T lymphocytes by complement-dependent lysis and opsonisation [UNVERIFIED-KNOWLEDGE].",
  pk: ["Half-life 2–3 days after the first dose [FDA]."],
  ind: { adult: ["Prophylaxis and treatment of acute rejection in kidney transplant, with other immunosuppression [FDA]."], paed: ["Kidney transplant rejection prophylaxis and treatment [FDA]."] },
  adult: [["Prophylaxis", "1.5 mg/kg IV daily for 4–7 days, first dose before reperfusion [FDA]."], ["Treatment of rejection", "1.5 mg/kg IV daily for 7–14 days [FDA]."], ["Infusion", "First dose over ≥ 6 h, later doses ≥ 4 h; premedicate with corticosteroid, paracetamol and/or antihistamine [FDA]."], ["Counts", "Halve dose if WBC 2,000–3,000 or platelets 50,000–75,000; consider stopping if WBC < 2,000 or platelets < 50,000 [FDA]."], ["Not interchangeable", "Doses differ from horse ATG (Atgam) [FDA]."]],
  paed: { tiers: ["Same 1.5 mg/kg daily [FDA]."], transition: "Same.", calcNote: "1.5 mg/kg daily." },
  adj: { other: "Dose by WBC and platelets [FDA]." },
  tox: { human: "No data [NEP].", animal: LD, manage: "Supportive [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Allergy or anaphylaxis to rabbit proteins [FDA].", "Active acute or chronic infection that rules out more immunosuppression [FDA]."],
  ae: { common: ["UTI, abdominal pain, hypertension, nausea, breathlessness, fever, headache, anxiety, chills, high potassium, low platelets and WBC [FDA]."], serious: ["Anaphylaxis and infusion reactions [FDA]", "Cytopenias [FDA]", "Infections, malignancy (immunosuppression) [UNVERIFIED-KNOWLEDGE]"] },
  monitor: ["WBC and platelets during treatment [FDA]."],
  local: notBT(),
  calc: [
    { drug: "antithymocyte-immunoglobulin-rabbit", indication_id: "all", label: "Kidney transplant — 1.5 mg/kg IV daily", route: "IV", population: pop(null, null, null, null),
      basis: "mg_per_kg", dose: { value: 1.5, unit: "mg", per: "dose" }, interval_h: 24, divided_doses: 1, caps: {}, weight_basis: "actual",
      formulations: [{ form: "vial (reconstituted, 25 mg in 5 mL)", strength: 5, unit: "mg/mL" }], rounding: "Nearest 0.1 mL; dilute per label", flags: ["Prophylaxis 4–7 days; treatment 7–14 days", "Halve if WBC 2,000–3,000 or platelets 50–75k"], sources: ["FDA"] }
  ],
  sources: [["FDA", "THYMOGLOBULIN (anti-thymocyte globulin [rabbit]) for injection — Genzyme (BLA103869), label effective 2026-06-24", CU_DM("bbd8ab99-552e-4b81-aca4-6b0c7af8b9ae")], NEML_SRC],
  dose: { tagline: "Rabbit ATG for kidney transplant rejection — 1.5 mg/kg IV daily (4–7 days prevention, 7–14 days treatment).",
    adult: [{ ind: "Kidney transplant", text: "1.5 mg/kg daily.", calc: ["all"] }],
    child: [{ ind: "Kidney transplant", text: "1.5 mg/kg daily.", calc: ["all"] }] }
});

FDB_M("antilymphocyte-immunoglobulin-horse", {
  inn: "Antilymphocyte immunoglobulin (horse)", atc: "L04AA03", cls: "Polyclonal anti-thymocyte immunoglobulin (equine)",
  linked: ["antithymocyte-immunoglobulin-rabbit", "ciclosporin"],
  forms: ["Concentrate 50 mg/mL for infusion [FDA]."],
  moa: "Equine antibodies that deplete and modulate T lymphocytes [UNVERIFIED-KNOWLEDGE].",
  pk: ["Equine IgG half-life about 5.7 days [FDA]."],
  ind: { adult: ["Kidney transplant rejection [FDA].", "Moderate–severe aplastic anaemia not suitable for marrow transplant [FDA]."], paed: ["Limited experience; used in children [FDA]."] },
  adult: [["Kidney rejection", "10–15 mg/kg IV daily for 14 days; then alternate days up to 21 doses total [FDA]."], ["Aplastic anaemia", "10–20 mg/kg IV daily for 8–14 days; then alternate days up to 21 doses total [FDA]."], ["Skin test", "Strongly recommended before first dose [FDA]."]],
  paed: { tiers: ["Limited experience; same mg/kg used [FDA]."], transition: "Same.", calcNote: "Ranges in mg/kg." },
  adj: { other: "Give with other immunosuppressants [FDA]." },
  tox: { human: "No data [NEP].", animal: LD, manage: "Supportive [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Anaphylaxis to Atgam or other equine gamma globulin before [FDA]."],
  ae: { common: ["Fever, chills, rash, low platelets and WBC, arthralgia [FDA]."], serious: ["Anaphylaxis (boxed) [FDA]", "Cytokine release syndrome, infusion reactions, serum sickness [FDA]", "Infection; abnormal kidney and liver tests [FDA]"] },
  monitor: ["Observe for anaphylaxis during and 24 h after infusion; blood counts [FDA]."],
  local: notBT(),
  calc: [
    { drug: "antilymphocyte-immunoglobulin-horse", indication_id: "renal", label: "Kidney rejection — 10–15 mg/kg IV daily", route: "IV", population: pop(null, null, null, null),
      basis: "mg_per_kg", dose: { value: 10, value_max: 15, unit: "mg", per: "dose" }, interval_h: 24, divided_doses: 1, caps: {}, weight_basis: "actual",
      formulations: [{ form: "concentrate", strength: 50, unit: "mg/mL" }], rounding: "Nearest mL", flags: ["14 days, then alternate days (≤ 21 doses)", "Skin test first"], sources: ["FDA"] },
    { drug: "antilymphocyte-immunoglobulin-horse", indication_id: "aa", label: "Aplastic anaemia — 10–20 mg/kg IV daily", route: "IV", population: pop(null, null, null, null),
      basis: "mg_per_kg", dose: { value: 10, value_max: 20, unit: "mg", per: "dose" }, interval_h: 24, divided_doses: 1, caps: {}, weight_basis: "actual",
      formulations: [{ form: "concentrate", strength: 50, unit: "mg/mL" }], rounding: "Nearest mL", flags: ["8–14 days, then alternate days (≤ 21 doses)", "Skin test first"], sources: ["FDA"] }
  ],
  sources: [["FDA", "ATGAM (lymphocyte immune globulin, anti-thymocyte globulin [equine]) — Pfizer (BLA103676), label effective 2024-06-18", CU_DM("bd545ba1-2366-4df1-bd67-10dfd7632b54")], NEML_SRC],
  dose: { tagline: "Horse ATG for kidney rejection and aplastic anaemia — 10–20 mg/kg IV daily after a skin test.",
    boxedTitle: "WARNING: ANAPHYLAXIS",
    boxed: "Anaphylaxis has been reported with the use of ATGAM. ATGAM can cause potentially life‑threatening anaphylaxis when injected intravenously. Monitor patients for signs and symptoms of anaphylaxis during infusion and for at least 24 hours after infusion.",
    adult: [{ ind: "Kidney rejection", text: "10–15 mg/kg daily.", calc: ["renal"] }, { ind: "Aplastic anaemia", text: "10–20 mg/kg daily.", calc: ["aa"] }],
    child: [{ ind: "Same uses (limited data)", text: "Same mg/kg.", calc: ["renal", "aa"] }] }
});

FDB_M("c1-esterase-inhibitor-human", {
  inn: "C1 esterase inhibitor (human)", atc: "B06AC01", cls: "Plasma-derived C1 esterase inhibitor",
  linked: ["icatibant", "lanadelumab", "berotralstat"],
  forms: ["Powder for IV injection 500 IU vial (Berinert), reconstitute with 10 mL [FDA]."],
  moa: "Replaces deficient C1-INH, limiting bradykinin generation in hereditary angioedema [UNVERIFIED-KNOWLEDGE].",
  pk: ["Shorter half-life and faster clearance per kg in children [FDA]."],
  ind: { adult: ["Acute abdominal, facial or laryngeal HAE attacks (Berinert) [FDA]."], paed: ["Acute HAE attacks in children (studied 10–16 years) [FDA]."] },
  adult: [["Acute HAE attack", "20 IU/kg IV at about 4 mL/min; never below 20 IU/kg [FDA]."], ["Self-administration", "Trained patients may self-inject at attack onset [FDA]."], ["Other products", "Cinryze/Haegarda (prophylaxis) have different doses [UNVERIFIED-KNOWLEDGE]."]],
  paed: { tiers: ["20 IU/kg IV per attack [FDA]."], transition: "Same.", calcNote: "20 IU/kg." },
  adj: { other: "Thrombosis risk with catheters, prior thrombosis, oestrogens [FDA]." },
  tox: { human: "No data [NEP].", animal: LD, manage: "Supportive [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Life-threatening hypersensitivity incl. anaphylaxis to C1-INH preparations [FDA]."],
  ae: { common: ["Dysgeusia [FDA]."], serious: ["Hypersensitivity — have adrenaline ready [FDA]", "Arterial and venous thromboembolism [FDA]", "Worsened HAE pain [FDA]", "Plasma-derived: infection transmission risk [FDA]"] },
  monitor: ["Symptom resolution; thrombosis signs [UNVERIFIED-KNOWLEDGE]."],
  local: notBT(),
  calc: [
    { drug: "c1-esterase-inhibitor-human", indication_id: "acute", label: "Acute HAE attack — 20 IU/kg IV (Berinert)", route: "IV", population: pop(null, null, null, null),
      basis: "mg_per_kg", dose: { value: 20, unit: "IU", per: "dose" }, interval_h: null, divided_doses: 1, caps: {}, weight_basis: "actual",
      formulations: [{ form: "vial (reconstituted)", strength: 50, unit: "IU/mL" }], rounding: "Round up to whole 500 IU vials", flags: ["Never less than 20 IU/kg", "Inject about 4 mL/min"], sources: ["FDA"] }
  ],
  sources: [["FDA", "BERINERT (C1 esterase inhibitor [human]) — CSL Behring (BLA125287), label effective 2021-09-21", CU_DM("8ea0c7fe-da9d-4218-a080-0509e09bedc6")], NEML_SRC],
  dose: { tagline: "Plasma C1-inhibitor for acute hereditary angioedema attacks — 20 IU/kg IV.",
    adult: [{ ind: "Acute HAE attack", text: "20 IU/kg IV.", calc: ["acute"] }],
    child: [{ ind: "Acute HAE attack", text: "20 IU/kg IV.", calc: ["acute"] }] }
});

FDB_M("alfa1-antitrypsin", {
  inn: "Alfa1 antitrypsin", atc: "B02AB02", cls: "Alpha1-proteinase inhibitor (human plasma)",
  linked: [],
  forms: ["Solution about 500 mg/10 mL, 1,000 mg/20 mL, 4,000 mg/80 mL vials (actual functional mg on label) [FDA]."],
  moa: "Raises serum and lung alpha1-PI, protecting lung elastin from neutrophil elastase [UNVERIFIED-KNOWLEDGE].",
  pk: ["—"],
  ind: { adult: ["Augmentation therapy for emphysema with severe alpha1-antitrypsin deficiency [FDA]."], paed: ["Not established [FDA]."] },
  adult: [["AATD emphysema", "60 mg/kg IV once weekly at 0.08 mL/kg/min as tolerated [FDA]."]],
  paed: { tiers: ["Not established [FDA]."], transition: "Adults.", calcNote: "60 mg/kg weekly." },
  adj: { other: "Plasma product — infection transmission risk [FDA]." },
  tox: { human: "No data [NEP].", animal: LD, manage: "Supportive [UNVERIFIED-KNOWLEDGE]." },
  contra: ["IgA deficiency with anti-IgA antibodies [FDA].", "History of anaphylaxis or severe reaction to alpha1-PI [FDA]."],
  ae: { common: ["Diarrhoea, fatigue [FDA]."], serious: ["Severe hypersensitivity, esp. IgA-deficient [FDA]", "Transmissible agents (plasma-derived) [FDA]"] },
  monitor: ["Lung function; hypersensitivity [UNVERIFIED-KNOWLEDGE]."],
  local: notBT(),
  calc: [
    { drug: "alfa1-antitrypsin", indication_id: "adult", label: "AATD emphysema — 60 mg/kg IV weekly", route: "IV", population: ADULT,
      basis: "mg_per_kg", dose: { value: 60, unit: "mg", per: "dose" }, interval_h: 168, divided_doses: 1, caps: {}, weight_basis: "actual",
      formulations: [{ form: "vial", strength: 50, unit: "mg/mL" }], rounding: "Pool vials; label shows actual mg", flags: ["Rate 0.08 mL/kg/min"], sources: ["FDA"] }
  ],
  sources: [["FDA", "PROLASTIN-C LIQUID (alpha1-proteinase inhibitor [human]) — Grifols (BLA103174), label effective 2026-11-01", CU_DM("2b620e6b-6a24-0957-1288-ae529c4cc3a2")], NEML_SRC],
  dose: { tagline: "Alpha1-antitrypsin augmentation for AATD emphysema — 60 mg/kg IV weekly.",
    adult: [{ ind: "AATD emphysema", text: "60 mg/kg weekly.", calc: ["adult"] }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("follitropin-beta", {
  inn: "Follitropin beta", atc: "G03GA06", cls: "Recombinant follicle-stimulating hormone",
  linked: ["follitropin-alfa", "choriogonadotropin-alfa", "clomifene"],
  forms: ["Cartridges for pen: 300 IU/0.36 mL, 600 IU/0.72 mL, 900 IU/1.08 mL [FDA]."],
  moa: "Stimulates follicle growth (women) and spermatogenesis (men) [UNVERIFIED-KNOWLEDGE].",
  pk: ["—"],
  ind: { adult: ["Ovulation induction in anovulatory women (not primary ovarian failure) [FDA].", "Controlled ovarian stimulation for IVF/ICSI [FDA].", "Spermatogenesis in men with hypogonadotropic hypogonadism [FDA]."], paed: ["Not indicated [FDA]."] },
  adult: [["Ovulation induction", "50 IU SC daily for ≥ 7 days; raise by 25–50 IU weekly to response; then hCG 5,000–10,000 IU [FDA]."], ["IVF / ICSI", "200 IU SC daily for ≥ 7 days, then adjust by ultrasound and oestradiol; hCG trigger, retrieval 34–36 h later [FDA]."], ["Men (HH)", "After hCG normalises testosterone: 450 IU/week (225 IU twice weekly or 150 IU three times weekly) with hCG [FDA]."], ["Pen", "Cartridge doses differ from vial doses — use the label's conversion table [FDA]."]],
  paed: { tiers: ["Not indicated [FDA]."], transition: "Adults.", calcNote: "IU, titrated." },
  adj: { pregnancy: "Contraindicated in pregnancy [FDA]." },
  tox: { human: "—", animal: LD, manage: "OHSS care [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Hypersensitivity to recombinant FSH; streptomycin/neomycin [FDA].", "High FSH (primary gonadal failure); uncontrolled thyroid, adrenal or pituitary disease [FDA].", "Tumours of ovary, breast, uterus, testis, hypothalamus or pituitary [FDA].", "Women: pregnancy; unexplained heavy or irregular bleeding; ovarian cysts not due to PCOS [FDA]."],
  ae: { common: ["Ovulation induction: OHSS, ovarian cyst, abdominal pain/discomfort [FDA]."], serious: ["Ovarian hyperstimulation syndrome; pulmonary and vascular complications [FDA]", "Multiple births [FDA]", "Ovarian enlargement, torsion [FDA]"] },
  monitor: ["Ultrasound follicle size and oestradiol [FDA]."],
  local: notBT(),
  calc: [
    { drug: "follitropin-beta", indication_id: "oi", label: "Ovulation induction — start 50 IU SC daily", route: "SC", population: ADULT,
      basis: "fixed", dose: { value: 50, unit: "IU", per: "dose" }, interval_h: 24, caps: {}, weight_basis: "NEP",
      formulations: [], rounding: "Pen dial (cartridge doses)", flags: ["Titrate +25–50 IU weekly", "Women only"], sources: ["FDA"] },
    { drug: "follitropin-beta", indication_id: "ivf", label: "IVF/ICSI — start 200 IU SC daily", route: "SC", population: ADULT,
      basis: "fixed", dose: { value: 200, unit: "IU", per: "dose" }, interval_h: 24, caps: {}, weight_basis: "NEP",
      formulations: [], rounding: "Pen dial (cartridge doses)", flags: ["Adjust from day 6–7 by response", "Women only"], sources: ["FDA"] },
    { drug: "follitropin-beta", indication_id: "men", label: "Men (HH) — 225 IU SC twice weekly (450 IU/week) with hCG", route: "SC", population: ADULT,
      basis: "fixed", dose: { value: 225, unit: "IU", per: "dose" }, interval_h: 84, caps: {}, weight_basis: "NEP",
      formulations: [], rounding: "Pen dial (cartridge doses)", flags: ["Or 150 IU three times weekly", "Only after testosterone normalised on hCG"], sources: ["FDA"] }
  ],
  sources: [["FDA", "FOLLISTIM AQ Cartridge (follitropin beta) injection — Organon, label effective 2026-05-26", CU_DM("48489027-e52b-4b10-ae74-4ba03839150c")], NEML_SRC],
  dose: { tagline: "Recombinant FSH for ovulation induction, IVF and male hypogonadotropic infertility — IU daily, titrated to response.",
    adult: [{ ind: "Ovulation induction", text: "50 IU daily, titrate.", calc: ["oi"] }, { ind: "IVF / ICSI", text: "200 IU daily, adjust.", calc: ["ivf"] }, { ind: "Men (HH)", text: "450 IU per week.", calc: ["men"] }],
    child: [{ ind: "—", text: "Not indicated." }] }
});


})();
/* Brands (PharmEasy India, MedEx Bangladesh), 2026-12-10 */
(function(){ const B = {};
  Object.entries(B).forEach(([id,b]) => { if (window.FDB && window.FDB[id] && !((window.FDB[id].brands||{}).IN||[]).length) window.FDB[id].brands = b; }); })();
