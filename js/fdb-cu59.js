/* Clinical Disease Guide — Drug monograph database, batch CU-59 (11 Dec 2026): inosine pranobex, carbamide (urea, topical).
   Short batch: these were the last unbuilt index entries with a current UK SmPC or US label (see HANDOFF).
   Same rules as js/fdb-a2.js. Uses FDB_M from js/fdb-a2.js (must load after it). */
(function () { // CU-59 scope
const NEML_SRC = ["BT-NEML", "National Essential Medicines List 2025 — Ministry of Health, Bhutan", ""];
const CU_DM = id => "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=" + id;
const notBT = (alt) => ({ neml: "Not on the Bhutan NEML 2025 [BT-NEML]." + (alt ? " " + alt : ""), strengths: "Not available through the Bhutan formulary.", stg: "Not in Bhutan STG 2024 [BT-STG]." });
const LD = "Animal LD50: Not established in primary source. [NEP]";
const ADULT = { min_age_months: 216, max_age_months: null, min_weight_kg: null, max_weight_kg: null };
const UK = (t, id, rev) => ["UK-SmPC", t + " — SmPC, revised " + rev + " (electronic medicines compendium)", "https://www.medicines.org.uk/emc/product/" + id + "/smpc"];

FDB_M("inosine-pranobex", {
  inn: "Inosine pranobex (inosine acedoben dimepranol)", atc: "J05AX05", cls: "Immunomodulator with antiviral use", risk: "Standard",
  linked: ["aciclovir", "valaciclovir", "podophyllotoxin"],
  forms: ["Tablets 500 mg (Imunovir); contain wheat starch [UK-SmPC]."],
  moa: "Immunomodulator; the inosine part is metabolised to uric acid [UK-SmPC].",
  pk: ["Oral; tablets may be crushed into flavoured liquid [UK-SmPC]."],
  ind: { adult: ["Mucocutaneous herpes simplex (type I/II) [UK-SmPC].", "Genital warts, adjunct to podophyllin or CO2 laser [UK-SmPC].", "Subacute sclerosing panencephalitis (SSPE) [UK-SmPC]."], paed: ["No information in children [UK-SmPC]."] },
  adult: [["General", "50–100 mg/kg/day, usually 3 g/day, max 4 g/day, in 3–4 equal doses during waking hours [UK-SmPC]."], ["Herpes simplex", "1 g four times daily for 7–14 days [UK-SmPC]."], ["Genital warts", "1 g three times daily for 14–28 days with podophyllin or CO2 laser [UK-SmPC]."], ["SSPE", "50–100 mg/kg/day, max 3–4 g, in divided doses every 4 h, with regular review [UK-SmPC]."]],
  paed: { tiers: ["No information [UK-SmPC]."], transition: "Adults.", calcNote: "mg/kg/day in 4 doses, 4 g cap." },
  adj: { renal: "Caution in renal impairment; monitor uric acid [UK-SmPC].", other: "Caution in gout, hyperuricaemia, urolithiasis [UK-SmPC]." },
  tox: { human: "No overdose experience; serious effects other than raised uric acid unlikely [UK-SmPC].", animal: "Low toxicity in animal studies [UK-SmPC].", manage: "Symptomatic and supportive [UK-SmPC]." },
  contra: ["Hypersensitivity [UK-SmPC].", "Wheat allergy (not coeliac disease) [UK-SmPC]."],
  ae: { common: ["Raised serum and urine uric acid (very common, transient); nausea, vomiting, epigastric discomfort, headache, vertigo, rash, pruritus, arthralgia, fatigue [UK-SmPC]."], serious: ["Urticaria, angioedema, anaphylaxis — stop [UK-SmPC]", "Ureteric and biliary stones with long-term use [UK-SmPC]"] },
  monitor: ["Long-term: uric acid, liver tests, blood count, renal function [UK-SmPC]."],
  local: notBT("Aciclovir per NEML for herpes simplex."),
  calc: [
    { drug: "inosine-pranobex", indication_id: "wt", label: "Adults — 50–100 mg/kg/day in 4 doses (max 4 g/day)", route: "PO", population: ADULT,
      basis: "mg_per_kg", dose: { value: 50, value_max: 100, unit: "mg", per: "day" }, interval_h: 6, divided_doses: 4, caps: { max_single: 1000, max_daily: 4000, unit: "mg" }, weight_basis: "actual",
      formulations: [{ form: "tablet", strength: 500, unit: "mg" }], rounding: "Nearest 500 mg tablet",
      flags: ["Usually 3 g/day", "During waking hours", "Herpes 1 g QDS; warts 1 g TDS"], sources: ["UK-SmPC"] },
    { drug: "inosine-pranobex", indication_id: "hsv", label: "Mucocutaneous herpes simplex — 1 g four times daily × 7–14 days", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 1000, unit: "mg", per: "dose" }, interval_h: 6, caps: { max_single: 1000, max_daily: 4000, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "tablet", strength: 500, unit: "mg", whole: true }], rounding: "2 tablets", flags: ["7–14 days"], sources: ["UK-SmPC"] }
  ],
  sources: [UK("Imunovir 500 mg tablets", 2824, "May 2022"), NEML_SRC],
  dose: { tagline: "Immunomodulator for herpes simplex, genital warts and SSPE — 50–100 mg/kg/day (usually 1 g 3–4 times daily), max 4 g.",
    adult: [{ ind: "Herpes simplex", text: "1 g QDS × 7–14 days.", calc: ["hsv"] }, { ind: "Weight-based / SSPE", text: "50–100 mg/kg/day, max 4 g.", calc: ["wt"] }, { ind: "Genital warts", text: "1 g TDS × 14–28 days." }],
    child: [{ ind: "—", text: "No information." }] }
});

FDB_M("carbamide", {
  inn: "Urea (carbamide) 40% topical", atc: "D02AE01", cls: "Keratolytic emollient", risk: "Standard",
  linked: ["white-soft-paraffin", "salicylic-acid"],
  forms: ["Cream 40% urea (US prescription keratolytic; marketed without FDA approval) [FDA-SPL]."],
  moa: "Dissolves the intercellular matrix, loosening the horny layer and softening hyperkeratotic skin [FDA-SPL].",
  pk: ["Topical; mechanism of absorption not known [FDA-SPL]."],
  ind: { adult: ["Hyperkeratotic conditions: dry rough skin, xerosis, ichthyosis, cracks and fissures, dermatitis, eczema, psoriasis, keratoses, calluses [FDA-SPL]."], paed: ["Not stated [FDA-SPL]."] },
  adult: [["Hyperkeratosis", "Apply as directed by a physician (consumer 40% products: twice daily, rubbed in) [FDA-SPL]."]],
  paed: { tiers: ["Not stated [FDA-SPL].", "Ear wax: under 12 years 1–5 drops by size, twice daily; 12 years and over 5–10 drops twice daily (Harriet Lane)"], transition: "—", calcNote: "Topical." },
  adj: { preg: "Only if clearly needed (no data) [FDA-SPL]." },
  tox: { human: "Not described [NEP].", animal: LD, manage: "Not applicable [NEP]." },
  contra: ["Hypersensitivity to any ingredient [FDA-SPL]."],
  ae: { common: ["Transient stinging, burning, itching or irritation [FDA-SPL]."], serious: ["Rash — stop [FDA-SPL]"] },
  monitor: ["Skin response; stop if worse [FDA-SPL]."],
  local: notBT("Emollients (white soft paraffin) per NEML."),
  calc: [],
  sources: [["Harriet Lane", "The Harriet Lane Handbook, 23rd ed. (Johns Hopkins Hospital; Elsevier 2023) — Chapter 30 Formulary and Chapter 31 Drugs in Kidney Failure; children's doses checked Dec 2026", ""], ["FDA-SPL", "Urea 40 Percent Cream (Bryant Ranch Prepack) — US prescription drug listing (DailyMed), 2026-04-24", CU_DM("6701225c-2c2e-41e8-8d43-ef77c00a9946")], NEML_SRC],
  dose: { tagline: "40% urea cream to soften thick, scaly skin, calluses and nails — apply as directed, usually twice daily.",
    adult: [{ ind: "Hyperkeratosis", text: "Apply as directed (usually twice daily)." }],
    child: [{ ind: "—", text: "Not stated." }, { ind: "Ear wax", text: "Under 12 y 1–5 drops, 12 y+ 5–10 drops, twice daily (Harriet Lane)." }] }
});

})();
