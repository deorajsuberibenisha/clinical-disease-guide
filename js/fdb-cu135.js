/* Clinical Disease Guide — Drug monograph database, batch CU-135 (13 Dec 2026): see FDB_M records below — ear, eye and bladder irrigant products.
   Sources: current FDA labels (DailyMed set IDs) and WHO guidance where no FDA label exists; shown in the A–Z via fdbExtra.
   Same rules as js/fdb-a2.js. Uses FDB_M from js/fdb-a2.js (must load after it). */
(function () { // CU-135 scope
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

const WHO_MAL = ["WHO-GL", "WHO guidelines for malaria — WHO, 2025 (MAGICapp; incl. Annex: dosing of ACTs by body weight)", "https://www.who.int/publications/i/item/guidelines-for-malaria"];
const WHO_HIV = ["WHO-GL", "Consolidated guidelines on HIV prevention, testing, treatment, service delivery and monitoring — WHO, 2021 (with 2025 updates)", "https://www.who.int/publications/i/item/9789240031593"];
const OTC = "OTC monograph product — label 'Drug Facts'; many brands.";

FDB_M("hydrocortisone-acetic-acid-ear", {
  inn: "Hydrocortisone 1% + acetic acid 2% ear drops (VoSol HC-type)", atc: "S02CA03", cls: "Otic corticosteroid + acidifying antiseptic", risk: "Standard",
  linked: ["acetic-acid", "hydrocortisone", "ciprofloxacin-hydrocortisone-ear"],
  forms: ["Otic solution: hydrocortisone 1% + glacial acetic acid 2% in propylene glycol, 10 mL [FDA]."],
  moa: "Acetic acid acidifies the canal (antibacterial/antifungal); hydrocortisone reduces inflammation and itch [UNVERIFIED-KNOWLEDGE].",
  pk: ["Topical in the ear canal [FDA]."],
  ind: { adult: ["Superficial infection of the external auditory canal complicated by inflammation (otitis externa) [FDA]."], paed: ["From 3 years [FDA]."] },
  adult: [["Otitis externa", "Clean out cerumen and debris. Insert a cotton wick saturated with the solution; keep it moist with 3–5 drops every 4–6 h for at least 24 h. Then remove the wick and instil 5 drops 3–4 times daily as long as needed [FDA]."]],
  paed: { tiers: ["≥ 3 years: 3–4 drops may be enough (smaller canal) [FDA].", "< 3 years: not established [FDA]."], transition: "Adult dose in older children.", calcNote: "Drops; no calculator." },
  adj: { other: "Do not use with a perforated eardrum [FDA]." },
  tox: { human: "Local irritation only [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "Stop; rinse [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Hypersensitivity to any ingredient [FDA].", "Herpes simplex, vaccinia, varicella [FDA].", "Perforated tympanic membrane [FDA]."],
  ae: { common: ["Occasional stinging or burning [FDA]."], serious: ["Sensitisation (stop at once) [FDA]"] },
  monitor: ["Response in 1 week; check drum integrity first [UNVERIFIED-KNOWLEDGE]."],
  local: notBT(),
  calc: [],
  sources: [FDA("Hydrocortisone 1% and acetic acid 2% otic solution — Rx", "6383c722-84e2-4719-a13d-19c54e3eefff", "2025-07-07"), NEML_SRC],
  dose: { tagline: "Hydrocortisone/acetic acid ear drops — wick for 24 h (3–5 drops every 4–6 h), then 5 drops 3–4 times daily.",
    adult: [{ ind: "Otitis externa", text: "Wick 24 h, then 5 drops 3–4 times daily." }],
    child: [{ ind: "≥ 3 years", text: "3–4 drops 3–4 times daily." }] }
});

FDB_M("cyclopentolate-phenylephrine", {
  inn: "Cyclopentolate 0.2% + phenylephrine 1% eye drops (Cyclomydril)", atc: "S01FA56", cls: "Mydriatic (antimuscarinic + α-agonist)", risk: "Moderate",
  linked: ["cyclopentolate", "phenylephrine", "tropicamide"],
  forms: ["Ophthalmic solution: cyclopentolate hydrochloride 0.2% + phenylephrine hydrochloride 1% (2 mL, 5 mL) [FDA]."],
  moa: "Cyclopentolate blocks the sphincter pupillae and ciliary muscle; phenylephrine stimulates the dilator pupillae [UNVERIFIED-KNOWLEDGE].",
  pk: ["Maximal dilation in about 30–60 min [UNVERIFIED-KNOWLEDGE]."],
  ind: { adult: ["Production of mydriasis [FDA]. Low strength suited to infants (e.g. retinopathy-of-prematurity screening) [UNVERIFIED-KNOWLEDGE]."], paed: ["Used in infants and children with close observation [FDA]."] },
  adult: [["Mydriasis", "1 drop in each eye every 5–10 min (usually up to 3 doses) [FDA]. Press on the lacrimal sac for 2–3 min after each drop [FDA]."]],
  paed: { tiers: ["Infants: 1 drop every 5–10 min; observe for at least 30 min after [FDA]. Feeding may be withheld for 4 h after the exam [UNVERIFIED-KNOWLEDGE]."], transition: "Same.", calcNote: "Drops; no calculator." },
  adj: { other: "Cardiovascular disease: higher phenylephrine strengths have caused arrhythmias and MI [FDA]." },
  tox: { human: "Systemic anticholinergic toxicity (psychosis, ataxia, tachycardia, hyperthermia) — infants and children more susceptible; necrotising enterocolitis in preterm infants [FDA].", animal: LD, manage: "Supportive; physostigmine only with specialist advice [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Hypersensitivity to any component [FDA]."],
  ae: { common: ["Stinging, blurred vision, photophobia [UNVERIFIED-KNOWLEDGE]."], serious: ["Psychotic reactions and behaviour disturbance in children [FDA]", "Tachycardia, hypertension, apnoea, bradycardia, feeding intolerance in infants [FDA]", "Angle-closure glaucoma in predisposed eyes [UNVERIFIED-KNOWLEDGE]"] },
  monitor: ["Infants: heart rate, breathing and feeding for at least 30 min [FDA]."],
  local: notBT("The NEML lists cyclopentolate 0.5% and 1% eye drops [BT-NEML]."),
  calc: [],
  sources: [FDA("CYCLOMYDRIL (cyclopentolate hydrochloride 0.2% and phenylephrine hydrochloride 1%) ophthalmic solution — Rx", "8268b70f-3f10-48dd-bb24-baaeb27a1325", "2025-05-15"), NEML_SRC],
  dose: { tagline: "Cyclomydril — 1 drop every 5–10 min; press on lacrimal sac; watch infants ≥ 30 min.",
    adult: [{ ind: "Mydriasis", text: "1 drop every 5–10 min." }],
    child: [{ ind: "Infants", text: "1 drop every 5–10 min; observe 30 min." }] }
});

FDB_M("peg400-propylene-glycol-eye", {
  inn: "Polyethylene glycol 400 0.4% + propylene glycol 0.3% lubricant eye drops (Systane-type)", atc: "S01XA20", cls: "Ocular lubricant (artificial tears)", risk: "Standard",
  linked: ["carboxymethylcellulose", "hypromellose"],
  forms: ["Eye drops: polyethylene glycol 400 0.4% + propylene glycol 0.3% (multi-dose bottles and single-use vials) [FDA]."],
  moa: "Demulcents that coat and lubricate the ocular surface [UNVERIFIED-KNOWLEDGE].",
  pk: ["Topical [FDA]."],
  ind: { adult: ["Temporary relief of burning and irritation due to dry eye [FDA]."], paed: ["Label does not restrict age [UNVERIFIED-KNOWLEDGE]."] },
  adult: [["Dry eye", "1–2 drops in the affected eye(s) as needed [FDA]."]],
  paed: { tiers: ["As adults [UNVERIFIED-KNOWLEDGE]."], transition: "Same.", calcNote: "Drops; no calculator." },
  adj: { other: "Do not touch the tip to any surface; discard single-use vials after opening [FDA]." },
  tox: { human: "None expected [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "—" },
  contra: ["Solution that has changed colour or become cloudy [FDA].", "Sensitivity to any ingredient [FDA]."],
  ae: { common: ["Transient blurring [UNVERIFIED-KNOWLEDGE]."], serious: [] },
  monitor: ["Stop and see a doctor if eye pain, vision change, or redness/irritation persist > 72 h [FDA]."],
  local: notBT("The NEML lists carboxymethylcellulose 1% eye drops [BT-NEML]."),
  calc: [],
  sources: [FDA("Lubricant eye drops (polyethylene glycol 400 0.4%, propylene glycol 0.3%) — OTC", "8df69f2c-40c4-245c-e053-2a95a90a5406", "2026-08-05"), NEML_SRC],
  dose: { tagline: "PEG 400 / propylene glycol lubricant drops — 1–2 drops as needed for dry eye.",
    adult: [{ ind: "Dry eye", text: "1–2 drops as needed." }],
    child: [{ ind: "Dry eye", text: "1–2 drops as needed." }] }
});

FDB_M("balanced-salt-solution", {
  inn: "Balanced salt solution (BSS) sterile ophthalmic irrigating solution", atc: "S01XA20", cls: "Ophthalmic irrigating solution", risk: "Standard",
  linked: ["sodium-chloride", "compound-sodium-lactate"],
  forms: ["Per mL: sodium chloride 0.64%, potassium chloride 0.075%, calcium chloride dihydrate 0.048%, magnesium chloride hexahydrate 0.03%, sodium acetate trihydrate 0.39%, sodium citrate dihydrate 0.17%; pH ≈ 7.5, ≈ 300 mOsm/kg; 15 mL and 30 mL bottles (also larger bags) [FDA]."],
  moa: "Isotonic, physiologically balanced fluid that protects corneal endothelium during irrigation [UNVERIFIED-KNOWLEDGE].",
  pk: ["Not systemically used [FDA]."],
  ind: { adult: ["Extraocular and intraocular irrigation during eye surgery with expected perfusion < 60 min [FDA]."], paed: ["Same surgical use [UNVERIFIED-KNOWLEDGE]."] },
  adult: [["Ocular surgery irrigation", "Irrigate as needed via sterile irrigating needle (or without needle externally); single patient use; discard unused solution [FDA]."]],
  paed: { tiers: ["As adults [UNVERIFIED-KNOWLEDGE]."], transition: "Same.", calcNote: "Volume as needed; no calculator." },
  adj: { other: "Not for injection or IV infusion [FDA]. No preservative [FDA]." },
  tox: { human: "Corneal oedema/endothelial damage with traumatic irrigation [FDA].", animal: LD, manage: "Ophthalmology care [UNVERIFIED-KNOWLEDGE]." },
  contra: ["None listed [FDA]."],
  ae: { common: [], serious: ["Corneal swelling, bullous keratopathy, corneal decompensation; post-operative inflammation [FDA]"] },
  monitor: ["Use only clear solution with intact seal [FDA]."],
  local: notBT(),
  calc: [],
  sources: [FDA("BSS sterile irrigating solution (balanced salt solution) — Rx", "4bd4d59c-eb3b-4a5e-9eb7-ae95b0a92bea", "2024-01-25"), NEML_SRC],
  dose: { tagline: "BSS — intra/extraocular irrigation during eye surgery (< 60 min perfusion); single-patient use; never IV.",
    adult: [{ ind: "Eye surgery", text: "Irrigate as needed." }],
    child: [{ ind: "Eye surgery", text: "Irrigate as needed." }] }
});

FDB_M("neomycin-polymyxin-irrigant", {
  inn: "Neomycin + polymyxin B solution for bladder irrigation (Neosporin G.U. Irrigant-type)", atc: "G04BA", cls: "Aminoglycoside + polymyxin (urological irrigant)", risk: "Moderate",
  linked: ["neomycin", "polymyxin-b"],
  forms: ["Concentrate per mL: neomycin 40 mg (base) + polymyxin B 200,000 units; 1 mL ampoules and 20 mL multi-dose vials [FDA]."],
  moa: "Bactericidal: neomycin blocks the 30S ribosome; polymyxin B disrupts Gram-negative membranes [UNVERIFIED-KNOWLEDGE].",
  pk: ["Minimal absorption from intact bladder; absorbed from ulcerated/denuded mucosa [FDA]."],
  ind: { adult: ["Short-term (≤ 10 days) continuous bladder irrigation in abacteriuric patients with indwelling (three-way) catheters to help prevent bacteriuria and Gram-negative septicaemia [FDA]."], paed: ["Not established [FDA]."] },
  adult: [["Continuous bladder rinse", "Add 1 mL to 1000 mL normal saline; run continuously via a three-way catheter at about 1000 mL/24 h (2000 mL/24 h if urine output > 2 L/day); 1 mL/day for up to 10 days [FDA]."]],
  paed: { tiers: ["Not established [FDA]."], transition: "Adults.", calcNote: "Fixed dilution; no calculator." },
  adj: { renal: "Renal impairment: risk of accumulation if absorbed (nephro-/ototoxicity) [FDA].", other: "Not where systemic absorption is possible; bladder only [FDA]." },
  tox: { human: "If absorbed: nephrotoxicity, ototoxicity, neuromuscular blockade/respiratory paralysis [FDA].", animal: LD, manage: "Stop; supportive; haemodialysis may help [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Hypersensitivity to neomycin, polymyxins or any ingredient; prior serious aminoglycoside reaction [FDA]."],
  ae: { common: ["Bladder mucosal irritation [FDA]."], serious: ["Nephrotoxicity, ototoxicity, neuromuscular blockade if absorbed (label warning) [FDA]"] },
  monitor: ["Renal function, hearing in long or high-risk use [FDA]."],
  local: notBT(),
  calc: [],
  sources: [FDA("Neomycin and polymyxin B sulfates solution for irrigation USP — Rx", "a2f47d77-efd3-4c84-a364-08fb6d9978eb", "2026-03-18"), NEML_SRC],
  dose: { tagline: "Neomycin/polymyxin irrigant — 1 mL in 1 L saline continuously via three-way catheter per 24 h, ≤ 10 days.",
    adult: [{ ind: "Catheter bladder rinse", text: "1 mL in 1000 mL saline / 24 h (2 L if urine > 2 L/day); ≤ 10 days." }],
    child: [{ ind: "Children", text: "Not established." }] }
});

/*NEXT*/
})();
