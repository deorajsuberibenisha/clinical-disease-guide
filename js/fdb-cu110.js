/* Clinical Disease Guide — Drug monograph database, batch CU-110 (13 Dec 2026): see FDB_M records below — current FDA labels (DailyMed set IDs).
   Sources: current FDA labels (DailyMed set IDs) — fixed-dose combination products; shown in the A–Z via fdbExtra.
   Same rules as js/fdb-a2.js. Uses FDB_M from js/fdb-a2.js (must load after it). */
(function () { // CU-110 scope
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
const ONC = "High-alert — antineoplastic agents are on the ISMP list of high-alert medications [ISMP]";
const RADIO = "Radiopharmaceutical — trained staff and radiation safety";
const HC = (t, pdf, rev) => ["HC-PM", t + " — Product Monograph, " + rev + " (Health Canada Drug Product Database)", pdf];

const OPI = "High-alert — opioids are on the ISMP list of high-alert medications [ISMP]";
const INS = "High-alert — insulin is on the ISMP list of high-alert medications [ISMP]";
const COMBO = "Fixed-dose combination — see the single-ingredient monographs for full detail of each component.";

FDB_M("lansoprazole-amoxicillin-clarithromycin", {
  inn: "Lansoprazole + amoxicillin + clarithromycin (co-packaged)", atc: "A02BD07", cls: "H. pylori PPI triple therapy", risk: "Standard",
  linked: ["lansoprazole", "amoxicillin", "clarithromycin", "vonoprazan-amoxicillin", "bismuth-metronidazole-tetracycline"],
  forms: ["Daily card: lansoprazole 30 mg DR capsules × 2, amoxicillin 500 mg capsules × 4, clarithromycin 500 mg tablets × 2 [FDA]."],
  moa: "Acid suppression plus two antibiotics [FDA].",
  pk: ["Twice daily (morning and evening) [FDA]."],
  ind: { adult: ["H. pylori with duodenal ulcer disease (active or within 1 year) to eradicate H. pylori [FDA]."], paed: ["Not established [UNVERIFIED-KNOWLEDGE]."] },
  adult: [["H. pylori", "Lansoprazole 30 mg + amoxicillin 1 g + clarithromycin 500 mg together twice daily for 10 or 14 days [FDA]."]],
  paed: { tiers: ["Not established [UNVERIFIED-KNOWLEDGE]."], transition: "Adults.", calcNote: "Fixed pack; no calculator." },
  adj: { renal: "Not recommended if CrCl < 30 [FDA]." },
  tox: { human: "Not described [NEP].", animal: LD, manage: "Supportive [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Severe hypersensitivity to any component (incl. β-lactams, macrolides) [FDA].", "Clarithromycin interactions: pimozide, cisapride, ergots, lovastatin/simvastatin, colchicine in renal/hepatic impairment [UNVERIFIED-KNOWLEDGE].", "History of cholestatic jaundice with clarithromycin; QT prolongation [UNVERIFIED-KNOWLEDGE]."],
  ae: { common: ["Diarrhoea, headache, taste perversion [UNVERIFIED-KNOWLEDGE]."], serious: ["Anaphylaxis; severe skin reactions [FDA]", "C. difficile; QT prolongation (clarithromycin) [FDA]"] },
  monitor: ["Test of cure [UNVERIFIED-KNOWLEDGE]."],
  local: notBT(),
  calc: [],
  sources: [FDA("Lansoprazole, amoxicillin and clarithromycin (generic of PREVPAC) — Rising", "40adc1d3-7ce7-4698-aa7f-b5dbaaecec00", "2025-02-19"), NEML_SRC],
  dose: { tagline: "PPI triple therapy — lansoprazole 30 mg + amoxicillin 1 g + clarithromycin 500 mg BD for 10–14 days.",
    adult: [{ ind: "H. pylori with duodenal ulcer", text: "All three BD × 10–14 days." }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("trimethoprim-polymyxin-b-eye", {
  inn: "Polymyxin B + trimethoprim (ophthalmic)", atc: "S01AA30", cls: "Ophthalmic antibacterial combination", risk: "Standard",
  linked: ["trimethoprim", "polymyxin-b", "bacitracin-polymyxin-eye"],
  forms: ["Eye drops: trimethoprim 1 mg + polymyxin B 10,000 units per mL, 10 mL [FDA]."],
  moa: "Folate-synthesis inhibition plus membrane disruption of Gram-negatives [UNVERIFIED-KNOWLEDGE].",
  pk: ["Topical [FDA]."],
  ind: { adult: ["Surface ocular bacterial infections incl. acute bacterial conjunctivitis and blepharoconjunctivitis [FDA]."], paed: ["From 2 months [UNVERIFIED-KNOWLEDGE]."] },
  adult: [["Mild–moderate infection", "1 drop in affected eye(s) every 3 h (max 6 doses/day) for 7–10 days [FDA]."]],
  paed: { tiers: ["≥ 2 months: as adults [UNVERIFIED-KNOWLEDGE]."], transition: "Same.", calcNote: "Drops; no calculator." },
  adj: { other: "Not for injection into the eye [UNVERIFIED-KNOWLEDGE]." },
  tox: { human: "Not described [NEP].", animal: LD, manage: "Flush eye [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Hypersensitivity to any component [FDA]."],
  ae: { common: ["Local irritation, burning, redness, itching [UNVERIFIED-KNOWLEDGE]."], serious: ["Hypersensitivity (lid oedema, rash) [UNVERIFIED-KNOWLEDGE]"] },
  monitor: ["Response within a few days [UNVERIFIED-KNOWLEDGE]."],
  local: notBT(),
  calc: [],
  sources: [FDA("Polymyxin B sulfate and trimethoprim ophthalmic solution (generic of POLYTRIM)", "65293418-c6ad-43d8-948c-e1949c0afc31", "2026-08-17"), NEML_SRC],
  dose: { tagline: "Antibiotic eye drops (trimethoprim + polymyxin B) — 1 drop every 3 h (max 6/day) for 7–10 days.",
    adult: [{ ind: "Bacterial conjunctivitis / blepharoconjunctivitis", text: "1 drop every 3 h, max 6/day, 7–10 days." }],
    child: [{ ind: "≥ 2 months", text: "As adults." }] }
});

FDB_M("neomycin-polymyxin-dexamethasone-eye", {
  inn: "Neomycin + polymyxin B + dexamethasone (ophthalmic)", atc: "S01CA01", cls: "Ophthalmic antibiotic + corticosteroid", risk: "Standard",
  linked: ["neomycin", "polymyxin-b", "dexamethasone", "tobramycin-dexamethasone-eye", "loteprednol-tobramycin-eye"],
  forms: ["Eye suspension and ointment: neomycin 3.5 mg + polymyxin B 10,000 units + dexamethasone 0.1% per mL/g [UNVERIFIED-KNOWLEDGE]."],
  moa: "Two antibiotics with corticosteroid anti-inflammation [FDA].",
  pk: ["Topical [FDA]."],
  ind: { adult: ["Steroid-responsive inflammatory eye conditions where bacterial infection or its risk exists [FDA]."], paed: ["Safety not established < 2 years [UNVERIFIED-KNOWLEDGE]."] },
  adult: [["Suspension", "1–2 drops into the conjunctival sac; severe disease hourly, tapering; mild disease 4–6 times daily [FDA]."], ["Prescribing", "No more than 20 mL initially; no refill without re-examination [FDA]."]],
  paed: { tiers: ["Specialist use [UNVERIFIED-KNOWLEDGE]."], transition: "—", calcNote: "Drops; no calculator." },
  adj: { other: "Prolonged use: check intraocular pressure (glaucoma), cataract, secondary infection [FDA]." },
  tox: { human: "Not described [NEP].", animal: LD, manage: "Stop; flush eye [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Viral corneal/conjunctival disease incl. herpes simplex keratitis, vaccinia, varicella [FDA].", "Mycobacterial or fungal eye infection [FDA].", "Hypersensitivity (neomycin sensitisation common) [UNVERIFIED-KNOWLEDGE]."],
  ae: { common: ["Allergic sensitisation (neomycin), stinging [UNVERIFIED-KNOWLEDGE]."], serious: ["Raised IOP/glaucoma, posterior subcapsular cataract, delayed healing, secondary fungal/viral infection [FDA]"] },
  monitor: ["IOP if used ≥ 10 days; slit lamp [FDA]."],
  local: notBT(),
  calc: [],
  sources: [FDA("MAXITROL (neomycin and polymyxin B sulfates and dexamethasone) ophthalmic suspension — Harrow", "ecfb954f-5554-0ad2-e053-2995a90a7516", "2025-10-24"), NEML_SRC],
  dose: { tagline: "Antibiotic-steroid eye drops — 1–2 drops 4–6× daily (hourly in severe disease, then taper); check IOP if prolonged.",
    adult: [{ ind: "Inflamed eye with bacterial infection risk", text: "1–2 drops 4–6× daily; taper." }],
    child: [{ ind: "—", text: "Specialist use." }] }
});

FDB_M("tobramycin-dexamethasone-eye", {
  inn: "Tobramycin + dexamethasone (ophthalmic)", atc: "S01CA01", cls: "Ophthalmic aminoglycoside + corticosteroid", risk: "Standard",
  linked: ["tobramycin", "dexamethasone", "loteprednol-tobramycin-eye", "neomycin-polymyxin-dexamethasone-eye"],
  forms: ["Eye ointment tobramycin 0.3% / dexamethasone 0.1%, 3.5 g [FDA].", "Eye suspension 0.3%/0.1% also marketed [UNVERIFIED-KNOWLEDGE]."],
  moa: "Aminoglycoside antibacterial with corticosteroid [FDA].",
  pk: ["Topical [FDA]."],
  ind: { adult: ["Steroid-responsive inflammatory eye conditions with superficial bacterial infection or its risk [FDA]."], paed: ["From 2 years [UNVERIFIED-KNOWLEDGE]."] },
  adult: [["Ointment", "About ½-inch ribbon into the conjunctival sac up to 3–4 times daily [FDA]."], ["Suspension", "1–2 drops every 4–6 h (every 2 h for the first 24–48 h), then taper [UNVERIFIED-KNOWLEDGE]."]],
  paed: { tiers: ["≥ 2 years: as adults [UNVERIFIED-KNOWLEDGE]."], transition: "Same.", calcNote: "Topical; no calculator." },
  adj: { other: "Prolonged use: IOP, cataract, secondary infection [FDA]." },
  tox: { human: "Not described [NEP].", animal: LD, manage: "Stop [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Epithelial herpes simplex keratitis, vaccinia, varicella and other viral corneal/conjunctival diseases [FDA].", "Mycobacterial or fungal eye infection [FDA].", "Hypersensitivity [FDA]."],
  ae: { common: ["Lid itching/swelling, conjunctival redness [UNVERIFIED-KNOWLEDGE]."], serious: ["Raised IOP, cataract, secondary infection, perforation in thin cornea [FDA]"] },
  monitor: ["IOP if used ≥ 10 days [FDA]."],
  local: notBT(),
  calc: [],
  sources: [FDA("TOBRADEX (tobramycin and dexamethasone) ophthalmic ointment — Novartis", "7f310e0e-0d3b-493d-b6c4-238493a2a9b9", "2026-07-22"), NEML_SRC],
  dose: { tagline: "Tobramycin-dexamethasone eye ointment — ½-inch ribbon 3–4× daily (drops 4–6-hourly).",
    adult: [{ ind: "Inflamed eye with bacterial infection risk", text: "Ointment 3–4× daily." }],
    child: [{ ind: "≥ 2 years", text: "As adults." }] }
});

FDB_M("loteprednol-tobramycin-eye", {
  inn: "Loteprednol etabonate + tobramycin (ophthalmic)", atc: "S01CA", cls: "Ophthalmic soft corticosteroid + aminoglycoside", risk: "Standard",
  linked: ["loteprednol", "tobramycin", "tobramycin-dexamethasone-eye"],
  forms: ["Eye suspension loteprednol 0.5% / tobramycin 0.3% [FDA]."],
  moa: "Ester corticosteroid (less IOP effect) plus aminoglycoside [UNVERIFIED-KNOWLEDGE].",
  pk: ["Topical [FDA]."],
  ind: { adult: ["Steroid-responsive inflammatory eye conditions with superficial bacterial infection or its risk [FDA]."], paed: ["Not established [UNVERIFIED-KNOWLEDGE]."] },
  adult: [["Dosing", "1–2 drops every 4–6 h; may increase to every 1–2 h in the first 24–48 h; taper; shake well [FDA]."], ["Prescribing", "No more than 20 mL initially [FDA]."]],
  paed: { tiers: ["Not established [UNVERIFIED-KNOWLEDGE]."], transition: "—", calcNote: "Drops; no calculator." },
  adj: { other: "Prolonged use: IOP, cataract, secondary infection [FDA]." },
  tox: { human: "Not described [NEP].", animal: LD, manage: "Stop [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Viral corneal/conjunctival disease incl. herpes simplex keratitis, vaccinia, varicella [FDA].", "Mycobacterial or fungal eye infection [FDA]."],
  ae: { common: ["Injection (redness), superficial punctate keratitis, burning [UNVERIFIED-KNOWLEDGE]."], serious: ["Raised IOP, cataract, delayed healing, secondary infection [FDA]"] },
  monitor: ["IOP if used ≥ 10 days [FDA]."],
  local: notBT(),
  calc: [],
  sources: [FDA("ZYLET (loteprednol etabonate and tobramycin) ophthalmic suspension 0.5%/0.3% — Bausch & Lomb", "3dd9b060-5355-404d-bdf1-09ee8b52a9f5", "2022-04-30"), NEML_SRC],
  dose: { tagline: "Loteprednol-tobramycin eye drops — 1–2 drops every 4–6 h (1–2-hourly first 1–2 days), then taper.",
    adult: [{ ind: "Inflamed eye with bacterial infection risk", text: "1–2 drops every 4–6 h; taper." }],
    child: [{ ind: "—", text: "Not established." }] }
});

/*NEXT*/
})();
