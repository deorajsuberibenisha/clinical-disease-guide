/* Clinical Disease Guide — Drug monograph database, batch CU-115 (13 Dec 2026): see FDB_M records below — current FDA labels (DailyMed set IDs).
   Sources: current FDA labels (DailyMed set IDs) — fixed-dose combination products; shown in the A–Z via fdbExtra.
   Same rules as js/fdb-a2.js. Uses FDB_M from js/fdb-a2.js (must load after it). */
(function () { // CU-115 scope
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

FDB_M("dorzolamide-timolol-eye", {
  inn: "Dorzolamide + timolol (ophthalmic)", atc: "S01ED51", cls: "Carbonic anhydrase inhibitor + β-blocker eye drops", risk: "Standard",
  linked: ["dorzolamide", "timolol-eye", "brimonidine-timolol-eye", "brinzolamide-brimonidine-eye"],
  forms: ["Eye drops dorzolamide 2% / timolol 0.5% (multi-dose and preservative-free single units) [FDA]."],
  moa: "Reduces aqueous humour production by two mechanisms [UNVERIFIED-KNOWLEDGE].",
  pk: ["Twice daily [FDA]."],
  ind: { adult: ["Raised IOP in open-angle glaucoma or ocular hypertension insufficiently responsive to β-blockers [FDA]."], paed: ["Components studied individually from 2 years [FDA]."] },
  adult: [["Glaucoma / OHT", "1 drop in affected eye(s) twice daily; space other eye drops ≥ 5 min [FDA]."]],
  paed: { tiers: ["≥ 2 years: specialist use [UNVERIFIED-KNOWLEDGE]."], transition: "—", calcNote: "Drops; no calculator." },
  adj: { renal: "Not recommended if CrCl < 30 (dorzolamide) [UNVERIFIED-KNOWLEDGE]." },
  tox: { human: "Systemic β-blockade (bradycardia, bronchospasm) [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "Supportive; atropine [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Asthma or history; severe COPD [FDA].", "Sinus bradycardia, 2nd/3rd-degree AV block, overt cardiac failure, cardiogenic shock [FDA].", "Hypersensitivity [FDA]."],
  ae: { common: ["Taste perversion (bitter), ocular burning/stinging, conjunctival hyperaemia, blurred vision [UNVERIFIED-KNOWLEDGE]."], serious: ["Bronchospasm; bradycardia; heart failure [FDA]", "Sulfonamide reactions; corneal oedema [FDA]"] },
  monitor: ["IOP; pulse; breathing [UNVERIFIED-KNOWLEDGE]."],
  local: notBT(),
  calc: [],
  sources: [FDA("COSOPT PF (dorzolamide HCl and timolol maleate) ophthalmic solution — Thea", "535fc801-8c3f-4974-a120-3eff1d5a5062", "2026-05-13"), NEML_SRC],
  dose: { tagline: "Dorzolamide-timolol eye drops — 1 drop twice daily; avoid in asthma, COPD, bradycardia.",
    adult: [{ ind: "Open-angle glaucoma / OHT", text: "1 drop BD." }],
    child: [{ ind: "≥ 2 years", text: "Specialist use." }] }
});

FDB_M("brimonidine-timolol-eye", {
  inn: "Brimonidine + timolol (ophthalmic)", atc: "S01ED51", cls: "α2-agonist + β-blocker eye drops", risk: "Standard",
  linked: ["brimonidine", "timolol-eye", "dorzolamide-timolol-eye", "brinzolamide-brimonidine-eye"],
  forms: ["Eye drops brimonidine tartrate 0.2% / timolol 0.5% [FDA]."],
  moa: "Reduces aqueous production and increases uveoscleral outflow [UNVERIFIED-KNOWLEDGE].",
  pk: ["Twice daily, ~12 h apart [FDA]."],
  ind: { adult: ["Raised IOP in glaucoma or ocular hypertension needing adjunctive or replacement therapy [FDA]."], paed: ["Contraindicated < 2 years [FDA]."] },
  adult: [["Glaucoma / OHT", "1 drop in affected eye(s) twice daily, about 12 h apart [FDA]."]],
  paed: { tiers: ["< 2 years: contraindicated (apnoea, bradycardia, coma reported) [FDA]."], transition: "—", calcNote: "Drops; no calculator." },
  adj: { other: "Caution in depression, cerebral/coronary insufficiency [UNVERIFIED-KNOWLEDGE]." },
  tox: { human: "Bradycardia, hypotension, CNS depression (esp. infants) [FDA].", animal: LD, manage: "Supportive [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Asthma or history; severe COPD [FDA].", "Sinus bradycardia, AV block, overt cardiac failure, cardiogenic shock [FDA].", "Neonates and infants < 2 years [FDA].", "Hypersensitivity [FDA]."],
  ae: { common: ["Allergic conjunctivitis, conjunctival folliculosis, hyperaemia, burning/stinging, dry mouth [UNVERIFIED-KNOWLEDGE]."], serious: ["Bronchospasm; bradycardia [FDA]", "CNS depression in infants [FDA]"] },
  monitor: ["IOP; pulse [UNVERIFIED-KNOWLEDGE]."],
  local: notBT(),
  calc: [],
  sources: [FDA("COMBIGAN (brimonidine tartrate/timolol maleate) ophthalmic solution — Allergan", "feaf1480-a4b8-4486-992a-96be3a596243", "2026-03-17"), NEML_SRC],
  dose: { tagline: "Brimonidine-timolol eye drops — 1 drop twice daily (12 h apart); contraindicated under 2 years.",
    adult: [{ ind: "Glaucoma / OHT", text: "1 drop BD." }],
    child: [{ ind: "< 2 years", text: "Contraindicated." }] }
});

FDB_M("netarsudil-latanoprost-eye", {
  inn: "Netarsudil + latanoprost (ophthalmic)", atc: "S01EE51", cls: "Rho-kinase inhibitor + prostaglandin F2α analogue eye drops", risk: "Standard",
  linked: ["netarsudil", "latanoprost"],
  forms: ["Eye drops netarsudil 0.02% / latanoprost 0.005% [FDA]."],
  moa: "Increases trabecular and uveoscleral outflow [UNVERIFIED-KNOWLEDGE].",
  pk: ["Once daily in the evening [FDA]."],
  ind: { adult: ["Raised IOP in open-angle glaucoma or ocular hypertension [FDA]."], paed: ["Not established [FDA]."] },
  adult: [["Glaucoma / OHT", "1 drop in affected eye(s) once daily in the evening; not more often [FDA]."], ["Other drops", "Space ≥ 5 min apart [FDA]."]],
  paed: { tiers: ["Not established [FDA]."], transition: "Adults.", calcNote: "Drops; no calculator." },
  adj: { other: "Remove contact lenses; reinsert after 15 min [UNVERIFIED-KNOWLEDGE]." },
  tox: { human: "Not described [NEP].", animal: LD, manage: "Flush eye [UNVERIFIED-KNOWLEDGE]." },
  contra: ["None [FDA]."],
  ae: { common: ["Conjunctival hyperaemia, instillation-site pain, corneal verticillata, conjunctival haemorrhage [UNVERIFIED-KNOWLEDGE]."], serious: ["Increased iris/eyelash pigmentation; macular oedema; intraocular inflammation [FDA]"] },
  monitor: ["IOP; iris colour changes [UNVERIFIED-KNOWLEDGE]."],
  local: notBT(),
  calc: [],
  sources: [FDA("ROCKLATAN (netarsudil and latanoprost) ophthalmic solution — Alcon", "b1d71f41-be06-4a08-94d4-e352198f09c2", "2026-08-27"), NEML_SRC],
  dose: { tagline: "Netarsudil-latanoprost eye drops — 1 drop each evening (not more than once daily).",
    adult: [{ ind: "Open-angle glaucoma / OHT", text: "1 drop nightly." }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("brinzolamide-brimonidine-eye", {
  inn: "Brinzolamide + brimonidine (ophthalmic)", atc: "S01EC54", cls: "Carbonic anhydrase inhibitor + α2-agonist eye drops (β-blocker-free)", risk: "Standard",
  linked: ["brinzolamide", "brimonidine", "dorzolamide-timolol-eye", "brimonidine-timolol-eye"],
  forms: ["Eye suspension brinzolamide 1% / brimonidine tartrate 0.2% [FDA]."],
  moa: "Reduces aqueous production by two non-β mechanisms [UNVERIFIED-KNOWLEDGE].",
  pk: ["Three times daily [FDA]."],
  ind: { adult: ["Raised IOP in open-angle glaucoma or ocular hypertension [FDA]."], paed: ["Contraindicated < 2 years [FDA]."] },
  adult: [["Glaucoma / OHT", "Shake well; 1 drop in affected eye(s) three times daily [FDA]."]],
  paed: { tiers: ["< 2 years: contraindicated [FDA]."], transition: "—", calcNote: "Drops; no calculator." },
  adj: { renal: "Not recommended if CrCl < 30 (brinzolamide) [UNVERIFIED-KNOWLEDGE]." },
  tox: { human: "CNS depression in infants [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "Supportive [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Hypersensitivity to any component [FDA].", "Neonates and infants < 2 years [FDA]."],
  ae: { common: ["Blurred vision, eye irritation, dysgeusia, dry mouth, allergic conjunctivitis [UNVERIFIED-KNOWLEDGE]."], serious: ["Sulfonamide reactions; corneal endothelial effects [FDA]", "Somnolence, fatigue [FDA]"] },
  monitor: ["IOP [UNVERIFIED-KNOWLEDGE]."],
  local: notBT(),
  calc: [],
  sources: [FDA("SIMBRINZA (brinzolamide/brimonidine tartrate) ophthalmic suspension 1%/0.2% — Alcon", "a49c157e-6310-0011-7b7f-e26fc1820d59", "2025-03-11"), NEML_SRC],
  dose: { tagline: "Brinzolamide-brimonidine eye drops — 1 drop three times daily; β-blocker-free; not under 2 years.",
    adult: [{ ind: "Open-angle glaucoma / OHT", text: "1 drop TDS." }],
    child: [{ ind: "< 2 years", text: "Contraindicated." }] }
});

FDB_M("phenylephrine-ketorolac-eye", {
  inn: "Phenylephrine + ketorolac (intraocular irrigation additive)", atc: "S01FB51", cls: "α1-agonist mydriatic + NSAID (intra-operative)", risk: "Standard",
  linked: ["phenylephrine", "ketorolac"],
  forms: ["Intraocular solution phenylephrine 1% / ketorolac 0.3%, 4 mL vial for dilution [FDA]."],
  moa: "Maintains mydriasis and blocks prostaglandin-mediated miosis and pain [UNVERIFIED-KNOWLEDGE].",
  pk: ["Added to irrigating solution during surgery [FDA]."],
  ind: { adult: ["Cataract surgery or IOL replacement: maintain pupil size (prevent intra-operative miosis) and reduce postoperative pain [FDA]."], paed: ["Birth to < 17 years [FDA]."] },
  adult: [["Cataract / IOL surgery", "Dilute 4 mL in 500 mL ocular irrigating solution; irrigate as needed for one patient; use within 4 h at room temperature [FDA]."]],
  paed: { tiers: ["Neonates to adolescents: same dilution [FDA]."], transition: "Same.", calcNote: "Irrigation additive; no calculator." },
  adj: { other: "Systemic phenylephrine absorption may raise BP [UNVERIFIED-KNOWLEDGE]." },
  tox: { human: "Hypertension, tachycardia [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "Supportive [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Hypersensitivity to any ingredient [FDA]."],
  ae: { common: ["Eye pain, anterior chamber inflammation, IOP rise, headache [UNVERIFIED-KNOWLEDGE]."], serious: ["Toxic anterior segment syndrome (rare) [UNVERIFIED-KNOWLEDGE]"] },
  monitor: ["BP in hypertensive patients [UNVERIFIED-KNOWLEDGE]."],
  local: notBT(),
  calc: [],
  sources: [FDA("OMIDRIA (phenylephrine and ketorolac intraocular solution) 1%/0.3% — Omeros", "21470688-4e81-4ea5-ac38-f72e10552e7e", "2026-04-08"), NEML_SRC],
  dose: { tagline: "Cataract-surgery irrigation additive — 4 mL in 500 mL irrigating solution to keep the pupil dilated.",
    adult: [{ ind: "Cataract / IOL surgery", text: "4 mL in 500 mL irrigation." }],
    child: [{ ind: "Birth to 17 years", text: "Same." }] }
});

/*NEXT*/
})();
