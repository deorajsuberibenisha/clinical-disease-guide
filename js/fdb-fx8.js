/* Clinical Disease Guide — Drug monograph database, batch FX-8 (10 Dec 2026): toripalimab, tisotumab-vedotin, tovorafenib, pirtobrutinib, temsirolimus.
   Remaining index drugs with current labels. Sources: FDA labels (DailyMed set IDs) unless tagged otherwise.
   Same rules as js/fdb-a2.js. Uses FDB_M from js/fdb-a2.js (must load after it). */
(function () { // FX-8 scope
const NEML_SRC = ["BT-NEML", "National Essential Medicines List 2025 — Ministry of Health, Bhutan", ""];
const ISMP_SRC = ["ISMP", "ISMP list of high-alert medications in acute care settings — ISMP/ECRI", "https://home.ecri.org/blogs/guidance-insights-tools/high-alert-medications-in-acute-care-settings"];
const CU_DM = id => "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=" + id;
const notBT = (alt) => ({ neml: "Not on the Bhutan NEML 2025 [BT-NEML]." + (alt ? " " + alt : ""), strengths: "Not available through the Bhutan formulary.", stg: "Not in Bhutan STG 2024 [BT-STG]." });
const LD = "Animal LD50: Not established in primary source. [NEP]";
const ADULT = { min_age_months: 216, max_age_months: null, min_weight_kg: null, max_weight_kg: null };
const pop = (a, b, w1, w2) => ({ min_age_months: a, max_age_months: b, min_weight_kg: w1, max_weight_kg: w2 });
const ONC = "High-alert medication (antineoplastic agent) [ISMP]";
const IMAE = "Immune-mediated reactions in any organ (pneumonitis, colitis, hepatitis, endocrinopathies, nephritis, skin, transplant rejection) — may be severe or fatal [FDA]";

FDB_M("toripalimab", {
  inn: "Toripalimab", atc: "L01FF13", cls: "Anti-PD-1 monoclonal antibody", risk: ONC,
  linked: ["cisplatin", "gemcitabine", "tislelizumab"],
  forms: ["Concentrate 240 mg/6 mL (40 mg/mL) vial [FDA]."],
  moa: "Blocks PD-1 on T cells [UNVERIFIED-KNOWLEDGE].",
  pk: ["Half-life 10 days (first dose), 18 days at steady state [FDA]."],
  ind: { adult: ["Nasopharyngeal carcinoma: first line with cisplatin + gemcitabine; or alone after platinum chemo [FDA]."], paed: ["Not established [FDA]."] },
  adult: [["First-line NPC", "240 mg IV every 3 weeks with cisplatin/gemcitabine, up to 24 months [FDA]."], ["Recurrent NPC (single agent)", "3 mg/kg IV every 2 weeks [FDA]."], ["Infusion", "First over 60 min, then 30 min if tolerated; no dose reductions [FDA]."]],
  paed: { tiers: ["Not established [FDA]."], transition: "Adults.", calcNote: "240 mg or 3 mg/kg." },
  adj: { pregnancy: "Fetal harm (PD-1) [UNVERIFIED-KNOWLEDGE]." },
  tox: { human: "No data [NEP].", animal: LD, manage: "Supportive [UNVERIFIED-KNOWLEDGE]." },
  contra: ["None [FDA]."],
  ae: { common: ["With chemo: nausea, vomiting, poor appetite, constipation, hypothyroidism, rash, pyrexia, diarrhoea, neuropathy, cough [FDA]."], serious: [IMAE, "Infusion reactions [FDA]"] },
  monitor: ["LFTs, creatinine, thyroid [FDA]."],
  local: notBT(),
  calc: [
    { drug: "toripalimab", indication_id: "combo", label: "First-line NPC — 240 mg IV every 3 weeks", route: "IV", population: ADULT,
      basis: "fixed", dose: { value: 240, unit: "mg", per: "dose" }, interval_h: 504, divided_doses: 1, caps: { max_single: 240, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "vial", strength: 40, unit: "mg/mL" }], rounding: "6 mL", flags: ["With cisplatin + gemcitabine", "Up to 24 months"], sources: ["FDA"] },
    { drug: "toripalimab", indication_id: "mono", label: "Recurrent NPC — 3 mg/kg IV every 2 weeks", route: "IV", population: ADULT,
      basis: "mg_per_kg", dose: { value: 3, unit: "mg", per: "dose" }, interval_h: 336, divided_doses: 1, caps: {}, weight_basis: "actual",
      formulations: [{ form: "vial", strength: 40, unit: "mg/mL" }], rounding: "Nearest 0.1 mL", flags: ["Single agent"], sources: ["FDA"] }
  ],
  sources: [["FDA", "LOQTORZI (toripalimab-tpzi) injection — Coherus (BLA761240), label effective 2026-07-23", CU_DM("82e7921a-1e84-4988-9799-0ad7d19b2a75")], ISMP_SRC, NEML_SRC],
  dose: { tagline: "Anti-PD-1 for nasopharyngeal carcinoma — 240 mg every 3 weeks with chemo, or 3 mg/kg every 2 weeks alone.",
    adult: [{ ind: "First-line NPC", text: "240 mg every 3 weeks.", calc: ["combo"] }, { ind: "Recurrent NPC", text: "3 mg/kg every 2 weeks.", calc: ["mono"] }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("tisotumab-vedotin", {
  inn: "Tisotumab vedotin", atc: "L01FX23", cls: "Tissue factor-directed antibody–drug conjugate (MMAE)", risk: ONC,
  linked: ["polatuzumab-vedotin"],
  forms: ["Powder for infusion 40 mg vial [FDA]."],
  moa: "Delivers MMAE to tissue factor-expressing tumour cells [FDA].",
  pk: ["Half-life about 4 days (ADC), 2.6 days (MMAE) [FDA]."],
  ind: { adult: ["Recurrent or metastatic cervical cancer progressing on or after chemotherapy [FDA]."], paed: ["Not established [FDA]."] },
  adult: [["Cervical cancer", "2 mg/kg IV over 30 min every 3 weeks; maximum 200 mg (≥ 100 kg) [FDA]."], ["Eye care (required)", "Eye exam before each of the first 9 cycles; steroid eye drops, vasoconstrictor drops before infusion, cold eye pads during, lubricating drops until 30 days after; no contact lenses [FDA]."]],
  paed: { tiers: ["Not established [FDA]."], transition: "Adults.", calcNote: "2 mg/kg, max 200 mg." },
  adj: { pregnancy: "Fetal harm (MMAE) [UNVERIFIED-KNOWLEDGE]." },
  tox: { human: "No data [NEP].", animal: LD, manage: "Supportive [UNVERIFIED-KNOWLEDGE]." },
  contra: ["None [FDA]."],
  ae: { common: ["Low Hb, peripheral neuropathy, conjunctival reactions, nausea, fatigue, raised AST/ALT, epistaxis, alopecia, haemorrhage [FDA]."], serious: ["Ocular toxicity incl. vision loss, corneal ulcer (boxed) [FDA]", "Peripheral neuropathy [FDA]", "Haemorrhage [FDA]", "Pneumonitis, sometimes fatal [FDA]"] },
  monitor: ["Eye exams; neuropathy; bleeding; respiratory symptoms [FDA]."],
  local: notBT(),
  calc: [
    { drug: "tisotumab-vedotin", indication_id: "adult", label: "Cervical cancer — 2 mg/kg IV every 3 weeks (max 200 mg)", route: "IV", population: ADULT,
      basis: "mg_per_kg", dose: { value: 2, unit: "mg", per: "dose" }, interval_h: 504, divided_doses: 1, caps: { max_single: 200, unit: "mg" }, weight_basis: "actual",
      formulations: [{ form: "vial", strength: 40, unit: "mg/vial" }], rounding: "Nearest mg", flags: ["Required eye premedication and care", "Eye exam before each of first 9 cycles"], sources: ["FDA"] }
  ],
  sources: [["FDA", "TIVDAK (tisotumab vedotin-tftv) for injection — Seagen (BLA761208), label effective 2026-10-16", CU_DM("c9fe3f32-4219-466e-acb9-3f609b4f4df1")], ISMP_SRC, NEML_SRC],
  dose: { tagline: "Tissue-factor ADC for cervical cancer — 2 mg/kg (max 200 mg) every 3 weeks with strict eye care.",
    boxedTitle: "WARNING: OCULAR TOXICITY",
    boxed: "TIVDAK can cause severe ocular toxicities resulting in changes in vision, including severe vision loss, and corneal ulceration. Conduct an ophthalmic exam, including an assessment of ocular symptoms, visual acuity, and slit lamp exam of the anterior segment of the eye prior to initiation of TIVDAK, prior to every cycle for the first nine cycles, and as clinically indicated. Adhere to the required premedication and eye care before, during, and after infusion. Withhold TIVDAK until improvement and resume, reduce the dose, or permanently discontinue, based on severity.",
    adult: [{ ind: "Cervical cancer", text: "2 mg/kg every 3 weeks, max 200 mg.", calc: ["adult"] }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("tovorafenib", {
  inn: "Tovorafenib", atc: "L01EC04", cls: "Type II RAF kinase inhibitor", risk: ONC,
  linked: ["dabrafenib", "trametinib"],
  forms: ["Tablets 100 mg [FDA].", "Powder for oral suspension 25 mg/mL (300 mg/12 mL bottle) [FDA]."],
  moa: "Pan-RAF inhibitor active against BRAF fusions and V600 mutations [UNVERIFIED-KNOWLEDGE].",
  pk: ["Half-life about 56 h [FDA]."],
  ind: { adult: ["—"], paed: ["Relapsed/refractory paediatric low-grade glioma with BRAF fusion/rearrangement or V600 mutation, from 6 months (accelerated approval) [FDA]."] },
  adult: [["Note", "Labelled for paediatric low-grade glioma; dosing is by BSA band, once weekly [FDA]."]],
  paed: { tiers: ["Tablets (once weekly): BSA 0.90–1.12 → 400 mg; 1.13–1.39 → 500 mg; ≥ 1.40 → 600 mg [FDA].", "Suspension (once weekly) by BSA, 125 mg (0.30–0.35 m²) up to 600 mg (≥ 1.40 m²); e.g. 0.49–0.54 → 200 mg, 0.78–0.83 → 300 mg, 1.06–1.25 → 450 mg [FDA].", "Under 0.3 m²: not established [FDA]."], transition: "Maximum 600 mg weekly.", calcNote: "BSA-band table — no calculator (formula would not match the label bands)." },
  adj: { other: "Check LFTs before starting; monitor growth [FDA]." },
  tox: { human: "No data [NEP].", animal: LD, manage: "Supportive [UNVERIFIED-KNOWLEDGE]." },
  contra: ["None [FDA]."],
  ae: { common: ["Rash, hair colour change, fatigue, viral infection, vomiting, headache, haemorrhage, pyrexia, dry skin, constipation, nausea, acneiform dermatitis [FDA]."], serious: ["Haemorrhage [FDA]", "Skin toxicity and photosensitivity [FDA]", "Hepatotoxicity [FDA]", "Reduced growth velocity [FDA]"] },
  monitor: ["LFTs; growth; skin [FDA]."],
  local: notBT(),
  calc: [],
  sources: [["FDA", "OJEMDA (tovorafenib) tablets and oral suspension — Day One (NDA217700/NDA218033), label effective 2025-09-02", CU_DM("ea3a9631-3a66-6a7c-e053-2995a90ae2ad")], ISMP_SRC, NEML_SRC],
  dose: { tagline: "RAF inhibitor for BRAF-altered paediatric low-grade glioma — once weekly by BSA band (max 600 mg).",
    adult: [{ ind: "—", text: "Paediatric indication only." }],
    child: [{ ind: "pLGG ≥ 6 months", text: "Once weekly by BSA band, 125–600 mg." }] }
});

FDB_M("pirtobrutinib", {
  inn: "Pirtobrutinib", atc: "L01EL05", cls: "Non-covalent BTK inhibitor", risk: ONC,
  linked: ["ibrutinib", "acalabrutinib", "zanubrutinib"],
  forms: ["Tablets 50 mg and 100 mg [FDA]."],
  moa: "Reversible BTK inhibitor active despite C481 mutations [UNVERIFIED-KNOWLEDGE].",
  pk: ["Effective half-life about 20 h [FDA]."],
  ind: { adult: ["Relapsed/refractory mantle cell lymphoma after ≥ 2 lines incl. a BTK inhibitor (accelerated approval) [FDA].", "CLL/SLL after a covalent BTK inhibitor; untreated CLL/SLL without 17p deletion [FDA]."], paed: ["Not established [FDA]."] },
  adult: [["All indications", "200 mg once daily, swallow whole [FDA]."], ["Kidney", "eGFR 15–29: 100 mg once daily (or reduce by 50 mg; stop if already 50 mg) [FDA]."]],
  paed: { tiers: ["Not established [FDA]."], transition: "Adults.", calcNote: "200 mg daily." },
  adj: { renal: "eGFR 15–29: 100 mg [FDA].", pregnancy: "Fetal harm [UNVERIFIED-KNOWLEDGE]." },
  tox: { human: "No data [NEP].", animal: LD, manage: "Supportive [UNVERIFIED-KNOWLEDGE]." },
  contra: ["None [FDA]."],
  ae: { common: ["Fatigue, musculoskeletal pain, diarrhoea, oedema, dyspnoea, pneumonia, bruising [FDA]."], serious: ["Infections [FDA]", "Haemorrhage [FDA]", "Cytopenias [FDA]", "Atrial fibrillation/flutter [FDA]", "Second cancers incl. skin [FDA]", "Hepatotoxicity [FDA]"] },
  monitor: ["CBC; LFTs; heart rhythm symptoms; skin checks [FDA]."],
  local: notBT(),
  calc: [
    { drug: "pirtobrutinib", indication_id: "adult", label: "MCL / CLL — 200 mg once daily", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 200, unit: "mg", per: "dose" }, interval_h: 24, caps: { max_single: 200, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "tablet", strength: 100, unit: "mg", whole: true }], rounding: "Whole tablets",
      renal: [{ crcl_min: 15, crcl_max: 29.999, action: "reduce_dose", set_value: 100, note: "eGFR 15–29: 100 mg once daily" }],
      flags: ["Swallow whole"], sources: ["FDA"] }
  ],
  sources: [["FDA", "JAYPIRCA (pirtobrutinib) tablets — Eli Lilly (NDA216059), label effective 2026-10-02", CU_DM("bd551845-0878-49a4-860f-839b83f6b801")], ISMP_SRC, NEML_SRC],
  dose: { tagline: "Reversible BTK inhibitor for MCL and CLL — 200 mg daily (100 mg if eGFR 15–29).",
    adult: [{ ind: "MCL / CLL", text: "200 mg once daily.", calc: ["adult"] }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("temsirolimus", {
  inn: "Temsirolimus", atc: "L01EG01", cls: "mTOR kinase inhibitor", risk: ONC,
  linked: ["everolimus", "sirolimus"],
  forms: ["Concentrate 25 mg/mL kit with diluent [FDA]."],
  moa: "Inhibits mTOR, reducing tumour cell growth and angiogenesis [UNVERIFIED-KNOWLEDGE].",
  pk: ["Half-life 31 h (temsirolimus), 44 h (sirolimus metabolite) [FDA]."],
  ind: { adult: ["Advanced renal cell carcinoma [FDA]."], paed: ["Limited data [FDA]."] },
  adult: [["Advanced RCC", "25 mg IV over 30–60 min once weekly [FDA]."], ["Premedication", "Diphenhydramine 25–50 mg IV (or similar) about 30 min before each dose [FDA]."], ["Liver", "Mild impairment (bilirubin > 1–1.5 × ULN, or AST > ULN with normal bilirubin): 15 mg weekly; bilirubin > 1.5 × ULN: contraindicated [FDA]."], ["Interactions", "Avoid strong CYP3A4 inhibitors and grapefruit [FDA]."]],
  paed: { tiers: ["Limited data; not established [FDA]."], transition: "Adults.", calcNote: "Fixed 25 mg weekly." },
  adj: { hepatic: "Mild: 15 mg; bilirubin > 1.5 × ULN: contraindicated [FDA].", pregnancy: "Fetal harm [UNVERIFIED-KNOWLEDGE]." },
  tox: { human: "No specific data [NEP].", animal: LD, manage: "Supportive [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Bilirubin > 1.5 × ULN [FDA]."],
  ae: { common: ["Rash, asthenia, mucositis, nausea, oedema, anorexia [FDA].", "Labs: anaemia, hyperglycaemia, hyperlipidaemia, lymphopenia, raised creatinine, hypophosphataemia, thrombocytopenia [FDA]."], serious: ["Hypersensitivity / infusion reactions, rarely fatal [FDA]", "Hyperglycaemia, interstitial lung disease, bowel perforation, renal failure, infections [FDA]"] },
  monitor: ["Glucose, lipids, CBC, LFTs, creatinine [UNVERIFIED-KNOWLEDGE]."],
  local: notBT(),
  calc: [
    { drug: "temsirolimus", indication_id: "adult", label: "Advanced RCC — 25 mg IV once weekly", route: "IV", population: ADULT,
      basis: "fixed", dose: { value: 25, unit: "mg", per: "dose" }, interval_h: 168, divided_doses: 1, caps: { max_single: 25, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "vial", strength: 25, unit: "mg/mL" }], rounding: "1 mL concentrate (dilute with kit diluent)", flags: ["Antihistamine premedication", "Mild liver impairment: 15 mg", "Bilirubin > 1.5 × ULN: do not give"], sources: ["FDA"] }
  ],
  sources: [["FDA", "TORISEL (temsirolimus) injection — Wyeth/Pfizer (NDA022088), label effective 2025-12-26", CU_DM("95b7dc92-2180-42f1-8699-3c28f609e674")], ISMP_SRC, NEML_SRC],
  dose: { tagline: "mTOR inhibitor for advanced RCC — 25 mg IV weekly after antihistamine (15 mg in mild liver impairment).",
    adult: [{ ind: "Advanced RCC", text: "25 mg IV weekly.", calc: ["adult"] }],
    child: [{ ind: "—", text: "Not established." }] }
});


})();
/* Brands (PharmEasy India, MedEx Bangladesh), 2026-12-10 */
(function(){ const B = {"toripalimab":{"IN":[["Zytorvi","Dr Reddy's Laboratories Ltd","Zytorvi 240Mg Vial Of 6Ml Injection"]],"BD":[],"src":["https://pharmeasy.in/online-medicine-order/zytorvi-240mg-vial-of-6ml-injection-4819622"]}};
  Object.entries(B).forEach(([id,b]) => { if (window.FDB && window.FDB[id] && !((window.FDB[id].brands||{}).IN||[]).length) window.FDB[id].brands = b; }); })();
