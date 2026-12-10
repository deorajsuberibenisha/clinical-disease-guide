/* Clinical Disease Guide — Drug monograph database, batch FX-33 (10 Dec 2026): trimetrexate, zalcitabine, nedocromil, technetium-99mtc-tilmanocept, peginesatide.
   Remaining index drugs with current labels. Sources: FDA labels (DailyMed set IDs) unless tagged otherwise.
   Same rules as js/fdb-a2.js. Uses FDB_M from js/fdb-a2.js (must load after it). */
(function () { // FX-33 scope
const NEML_SRC = ["BT-NEML", "National Essential Medicines List 2025 — Ministry of Health, Bhutan", ""];
const ISMP_SRC = ["ISMP", "ISMP list of high-alert medications in acute care settings — ISMP/ECRI", "https://home.ecri.org/blogs/guidance-insights-tools/high-alert-medications-in-acute-care-settings"];
const CU_DM = id => "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=" + id;
const notBT = (alt) => ({ neml: "Not on the Bhutan NEML 2025 [BT-NEML]." + (alt ? " " + alt : ""), strengths: "Not available through the Bhutan formulary.", stg: "Not in Bhutan STG 2024 [BT-STG]." });
const LD = "Animal LD50: Not established in primary source. [NEP]";
const ADULT = { min_age_months: 216, max_age_months: null, min_weight_kg: null, max_weight_kg: null };
const pop = (a, b, w1, w2) => ({ min_age_months: a, max_age_months: b, min_weight_kg: w1, max_weight_kg: w2 });
const DISC = "Discontinued in the US — last FDA label shown; check local availability.";

const TMTX = (id, lab, mn, mx, v) => ({ drug: "trimetrexate", indication_id: id, label: lab, route: "IV", population: pop(216, null, mn, mx),
  basis: "mg_per_kg", dose: { value: v, unit: "mg", per: "dose" }, interval_h: 24, caps: {}, weight_basis: "actual",
  formulations: [{ form: "vial", strength: 25, unit: "mg/vial" }], rounding: "1 mg", flags: ["Leucovorin daily and for 72 h after the last dose", "21 days"], sources: ["FDA"] });

FDB_M("trimetrexate", {
  inn: "Trimetrexate", atc: "P01AX07", cls: "Lipid-soluble dihydrofolate reductase inhibitor",
  linked: ["pentamidine", "atovaquone", "sulfamethoxazole", "calcium-folinate"],
  forms: ["Powder for infusion 25 mg and 200 mg vials (as glucuronate) [FDA].", DISC],
  moa: "Inhibits DHFR in Pneumocystis; leucovorin rescues host cells [FDA].",
  pk: ["—"],
  ind: { adult: ["Moderate–severe Pneumocystis pneumonia when co-trimoxazole is not tolerated, failed or contraindicated — always with leucovorin [FDA]."], paed: ["Not established under 18 y [FDA]."] },
  adult: [["PCP", "45 mg/m² IV over 60 min once daily for 21 days, with leucovorin 20 mg/m² every 6 h for 24 days (72 h beyond) [FDA]."], ["Weight-based alternative (mg/kg/day)", "< 50 kg: 1.5; 50–80 kg: 1.2; > 80 kg: 1.0 (leucovorin 0.6 / 0.5 / 0.5 mg/kg four times daily) [FDA]."], ["Blood counts", "Grade 2: leucovorin 40 mg/m² q6h; grade 3: trimetrexate 22 mg/m²; grade 4: stop or hold per Table 5 [FDA]."]],
  paed: { tiers: ["Not established [FDA]."], transition: "Adults.", calcNote: "mg/kg bands from the label." },
  adj: { renal: "Hold or reduce for kidney dysfunction (label) [FDA].", hepatic: "Hold or reduce for raised transaminases (label) [FDA]." },
  tox: { human: "Marrow suppression, mucositis [FDA].", animal: LD, manage: "Leucovorin 40 mg/m² q6h for 72 h [FDA]." },
  contra: ["Significant sensitivity to trimetrexate, leucovorin or methotrexate [FDA]."],
  ae: { common: ["Fever, rash, nausea, raised transaminases [UNVERIFIED-KNOWLEDGE]."], serious: ["Fatal toxicity without leucovorin (boxed) [FDA]", "Neutropenia, thrombocytopenia [FDA]", "Mucosal ulceration; renal and hepatic dysfunction [FDA]", "Anaphylactoid reactions [FDA]"] },
  monitor: ["FBC, creatinine, LFTs at least twice weekly [UNVERIFIED-KNOWLEDGE]."],
  local: notBT(),
  calc: [
    TMTX("lo", "PCP (< 50 kg) — 1.5 mg/kg IV once daily", null, 49.999, 1.5),
    TMTX("mid", "PCP (50–80 kg) — 1.2 mg/kg IV once daily", 50, 80, 1.2),
    TMTX("hi", "PCP (> 80 kg) — 1.0 mg/kg IV once daily", 80.001, null, 1)
  ],
  sources: [["FDA", "NEUTREXIN (trimetrexate glucuronate) for injection — NDA020326, label 2005 (Drugs@FDA)", "https://www.accessdata.fda.gov/drugsatfda_docs/label/2005/020326s015lbl.pdf"], NEML_SRC],
  dose: { tagline: "IV second-line PCP treatment — 45 mg/m² (or 1–1.5 mg/kg) daily for 21 days, always with leucovorin.",
    boxedTitle: "WARNINGS",
    boxed: "NEUTREXIN (TRIMETREXATE GLUCURONATE FOR INJECTION) MUST BE USED WITH CONCURRENT LEUCOVORIN (LEUCOVORIN PROTECTION) TO AVOID POTENTIALLY SERIOUS OR LIFE-THREATENING TOXICITIES.",
    adult: [{ ind: "PCP", text: "45 mg/m² or mg/kg band daily.", calc: ["lo", "mid", "hi"] }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("zalcitabine", {
  inn: "Zalcitabine", atc: "J05AF03", cls: "Nucleoside reverse transcriptase inhibitor (ddC)",
  linked: ["zidovudine", "lamivudine", "didanosine", "stavudine"],
  forms: ["Tablets 0.375 mg and 0.75 mg [FDA].", DISC],
  moa: "Cytidine analogue; its triphosphate blocks HIV reverse transcriptase [FDA].",
  pk: ["Renal excretion [UNVERIFIED-KNOWLEDGE]."],
  ind: { adult: ["HIV, with other antiretrovirals [FDA]."], paed: ["Not established under 13 y [FDA]."] },
  adult: [["HIV", "0.75 mg every 8 h (2.25 mg/day) [FDA]."], ["Kidney", "CrCl 10–40: 0.75 mg every 12 h; < 10: every 24 h [FDA]."]],
  paed: { tiers: ["≥ 13 y: adult dose [FDA]."], transition: "Adult dose from 13 y.", calcNote: "Fixed; interval by CrCl." },
  adj: { renal: "Interval 12 h (CrCl 10–40) or 24 h (< 10) [FDA]." },
  tox: { human: "—", animal: LD, manage: "Supportive [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Significant hypersensitivity to zalcitabine or excipients [FDA]."],
  ae: { common: ["Peripheral neuropathy (major toxicity), oral ulcers, rash [FDA]."], serious: ["Severe peripheral neuropathy (boxed) [FDA]", "Pancreatitis (boxed) [FDA]", "Lactic acidosis, hepatomegaly with steatosis; hepatic failure with hepatitis B (boxed) [FDA]", "Oesophageal ulcers, cardiomyopathy [UNVERIFIED-KNOWLEDGE]"] },
  monitor: ["FBC and chemistry at baseline and intervals; amylase if pancreatitis risk; neuropathy checks [FDA]."],
  local: notBT(),
  calc: [
    { drug: "zalcitabine", indication_id: "hiv", label: "HIV — 0.75 mg every 8 h", route: "PO", population: pop(156, null, null, null),
      basis: "fixed", dose: { value: 0.75, unit: "mg", per: "dose" }, interval_h: 8, caps: { max_single: 0.75, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "tablet", strength: 0.75, unit: "mg", whole: true }], rounding: "Whole tablets",
      renal: [{ crcl_min: 10, crcl_max: 40, action: "reduce_dose", set_value: 0.75, interval_h: 12, note: "CrCl 10–40: 0.75 mg every 12 h" }, { crcl_min: 0, crcl_max: 9.999, action: "reduce_dose", set_value: 0.75, interval_h: 24, note: "CrCl < 10: 0.75 mg every 24 h" }],
      flags: ["Stop for neuropathy or suspected pancreatitis"], sources: ["FDA"] }
  ],
  sources: [["FDA", "HIVID (zalcitabine) tablets — NDA020199, label 2001 (Drugs@FDA)", "https://www.accessdata.fda.gov/drugsatfda_docs/label/2002/20199s16lbl.pdf"], NEML_SRC],
  dose: { tagline: "Obsolete NRTI for HIV (ddC) — 0.75 mg every 8 h; severe neuropathy and pancreatitis risk.",
    boxedTitle: "WARNING: HIVID (zalcitabine) TABLETS",
    boxed: "THE USE OF HIVID HAS BEEN ASSOCIATED WITH SIGNIFICANT CLINICAL ADVERSE REACTIONS, SOME OF WHICH ARE POTENTIALLY FATAL. HIVID CAN CAUSE SEVERE PERIPHERAL NEUROPATHY AND BECAUSE OF THIS SHOULD BE USED WITH EXTREME CAUTION IN PATIENTS WITH PREEXISTING NEUROPATHY. HIVID MAY ALSO RARELY CAUSE PANCREATITIS AND PATIENTS WHO DEVELOP ANY SYMPTOMS SUGGESTIVE OF PANCREATITIS WHILE USING HIVID SHOULD HAVE THERAPY SUSPENDED IMMEDIATELY UNTIL THIS DIAGNOSIS IS EXCLUDED. LACTIC ACIDOSIS AND SEVERE HEPATOMEGALY WITH STEATOSIS, INCLUDING FATAL CASES, HAVE BEEN REPORTED WITH THE USE OF ANTIRETROVIRAL NUCLEOSIDE ANALOGUES ALONE OR IN COMBINATION, INCLUDING HIVID. IN ADDITION, RARE CASES OF HEPATIC FAILURE AND DEATH CONSIDERED POSSIBLY RELATED TO UNDERLYING HEPATITIS B AND HIVID HAVE BEEN REPORTED.",
    adult: [{ ind: "HIV", text: "0.75 mg q8h.", calc: ["hiv"] }],
    child: [{ ind: "≥ 13 y", text: "Adult dose.", calc: ["hiv"] }] }
});

FDB_M("nedocromil", {
  inn: "Nedocromil", atc: "S01GX04", cls: "Mast-cell stabiliser (ophthalmic 2%)",
  linked: ["lodoxamide", "cromoglicic-acid", "olopatadine"],
  forms: ["Eye drops 2% (sodium), 5 mL [FDA].", "Inhaled and nasal forms existed elsewhere [UNVERIFIED-KNOWLEDGE].", DISC],
  moa: "Inhibits mast-cell mediator release [UNVERIFIED-KNOWLEDGE].",
  pk: ["—"],
  ind: { adult: ["Itching of allergic conjunctivitis [FDA]."], paed: ["From 3 y [FDA]."] },
  adult: [["Allergic conjunctivitis", "1–2 drops in each eye twice daily, regularly through the exposure season [FDA]."]],
  paed: { tiers: ["≥ 3 y: as adults [FDA]."], transition: "Same.", calcNote: "Eye drops — no calculator." },
  adj: {},
  tox: { human: "—", animal: LD, manage: "—" },
  contra: ["Hypersensitivity to nedocromil or ingredients [FDA]."],
  ae: { common: ["Headache (~40%); burning, irritation, stinging, unpleasant taste, nasal congestion (10–30%) [FDA]."], serious: ["Asthma (1–10%) [FDA]"] },
  monitor: ["—"],
  local: notBT(),
  calc: [],
  sources: [["FDA", "ALOCRIL (nedocromil sodium) ophthalmic solution 2% — NDA021009, label 2008-06 (Drugs@FDA)", "https://www.accessdata.fda.gov/drugsatfda_docs/label/2008/021009s010lbl.pdf"], NEML_SRC],
  dose: { tagline: "Mast-cell stabiliser eye drop for allergic conjunctivitis (≥ 3 y) — 1–2 drops twice daily through the season.",
    adult: [{ ind: "Allergic conjunctivitis", text: "1–2 drops BD." }],
    child: [{ ind: "≥ 3 y", text: "1–2 drops BD." }] }
});

FDB_M("technetium-99mtc-tilmanocept", {
  inn: "Technetium (99mTc) tilmanocept", atc: "V09IA09", cls: "Radioactive diagnostic agent (CD206-targeted lymphatic mapping)",
  linked: ["indocyanine-green"],
  forms: ["Kit: 5 vials of 250 mcg tilmanocept, labelled with Tc-99m to ~92.5 MBq (2.5 mCi) in 0.5–5 mL [FDA]."],
  moa: "Binds mannose receptor (CD206) on macrophages and dendritic cells in lymph nodes [UNVERIFIED-KNOWLEDGE].",
  pk: ["Use within 6 h of labelling [FDA]."],
  ind: { adult: ["Lymphatic mapping with a gamma probe for solid tumours; sentinel node biopsy in oral SCC, breast cancer, melanoma [FDA]."], paed: ["Lymphatic mapping from 1 month [FDA]."] },
  adult: [["Mapping / sentinel node", "18.5 MBq (0.5 mCi) intradermal, subcutaneous, subareolar or peritumoral, ≥ 15 min before the procedure; finish within 15 h [FDA]."]],
  paed: { tiers: ["≥ 1 month: 18.5 MBq (0.5 mCi) [FDA]."], transition: "Same.", calcNote: "Radiopharmaceutical — no calculator." },
  adj: {},
  tox: { human: "—", animal: LD, manage: "—" },
  contra: ["None [FDA]."],
  ae: { common: ["Injection-site irritation or pain (< 1%) [FDA]."], serious: ["Hypersensitivity (ask about dextran allergy) [FDA]", "Radiation exposure [UNVERIFIED-KNOWLEDGE]"] },
  monitor: ["—"],
  local: notBT(),
  calc: [],
  sources: [["FDA", "LYMPHOSEEK (technetium Tc 99m tilmanocept) kit — NDA202207, label revised 2021-05 (Drugs@FDA)", "https://www.accessdata.fda.gov/drugsatfda_docs/label/2021/202207s012lbl.pdf"], NEML_SRC],
  dose: { tagline: "Tc-99m tracer for lymphatic mapping and sentinel node biopsy — 18.5 MBq (0.5 mCi) injected ≥ 15 min before surgery.",
    adult: [{ ind: "Sentinel node", text: "18.5 MBq." }],
    child: [{ ind: "≥ 1 month", text: "18.5 MBq." }] }
});

FDB_M("peginesatide", {
  inn: "Peginesatide", atc: "B03XA04", cls: "Synthetic peptide erythropoiesis-stimulating agent",
  linked: ["epoetin-alfa", "darbepoetin-alfa", "methoxy-polyethylene-glycol-epoetin-beta"],
  forms: ["Single-use vials, prefilled syringes and multi-use vials, various strengths [FDA].", "Recalled in 2013 for fatal hypersensitivity reactions [UNVERIFIED-KNOWLEDGE].", DISC],
  moa: "Binds and activates the erythropoietin receptor [UNVERIFIED-KNOWLEDGE].",
  pk: ["Once-monthly dosing [FDA]."],
  ind: { adult: ["Anaemia of CKD in adults on dialysis [FDA].", "Not for CKD not on dialysis, cancer anaemia, or urgent correction [FDA]."], paed: ["Not established [FDA]."] },
  adult: [["Start (ESA-naive, Hb < 10 g/dL)", "0.04 mg/kg IV or SC once monthly [FDA]."], ["Target", "Lowest dose that avoids transfusion; Hb > 11 g/dL raises risks [FDA]."], ["Iron", "Check and replete before and during [FDA]."]],
  paed: { tiers: ["Not established [FDA]."], transition: "Adults.", calcNote: "mg/kg monthly." },
  adj: {},
  tox: { human: "—", animal: LD, manage: "Supportive [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Uncontrolled hypertension [FDA].", "Serious allergic reactions to peginesatide [FDA]."],
  ae: { common: ["Dyspnoea, diarrhoea, nausea, cough, fistula-site complications [FDA]."], serious: ["Death, MI, stroke, VTE, access thrombosis (boxed) [FDA]", "Hypertension [FDA]", "Anaphylaxis [FDA]"] },
  monitor: ["Hb every 2 weeks until stable; iron; BP [FDA]."],
  local: notBT(),
  calc: [
    { drug: "peginesatide", indication_id: "ckd", label: "Anaemia of CKD on dialysis — 0.04 mg/kg once monthly", route: "IV/SC", population: ADULT,
      basis: "mg_per_kg", dose: { value: 0.04, unit: "mg", per: "dose" }, interval_h: 720, caps: {}, weight_basis: "actual",
      formulations: [], rounding: "Nearest available strength", flags: ["Start only if Hb < 10 g/dL", "Avoid Hb > 11"], sources: ["FDA"] }
  ],
  sources: [["FDA", "OMONTYS (peginesatide) injection — NDA202799, label 2012 (Drugs@FDA)", "https://www.accessdata.fda.gov/drugsatfda_docs/label/2012/202799s001lbl.pdf"], NEML_SRC],
  dose: { tagline: "Monthly ESA for dialysis anaemia (recalled 2013) — 0.04 mg/kg once monthly; lowest dose to avoid transfusion.",
    boxedTitle: "WARNING: ESAs INCREASE THE RISK OF DEATH, MYOCARDIAL INFARCTION, STROKE, VENOUS THROMBOEMBOLISM, THROMBOSIS OF VASCULAR ACCESS AND TUMOR PROGRESSION OR RECURRENCE",
    boxed: "Chronic Kidney Disease: In controlled trials, patients experienced greater risks for death, serious adverse cardiovascular reactions, and stroke when administered erythropoiesis-stimulating agents (ESAs) to target a hemoglobin level of greater than 11 g/dL. No trial has identified a hemoglobin target level, ESA dose, or dosing strategy that does not increase these risks. Use the lowest OMONTYS dose sufficient to reduce the need for red blood cell (RBC) transfusions.",
    adult: [{ ind: "CKD anaemia (dialysis)", text: "0.04 mg/kg monthly.", calc: ["ckd"] }],
    child: [{ ind: "—", text: "Not established." }] }
});


})();
/* Brands (PharmEasy India, MedEx Bangladesh), 2026-12-10 */
(function(){ const B = {};
  Object.entries(B).forEach(([id,b]) => { if (window.FDB && window.FDB[id] && !((window.FDB[id].brands||{}).IN||[]).length) window.FDB[id].brands = b; }); })();
