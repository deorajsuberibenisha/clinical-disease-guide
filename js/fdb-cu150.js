/* Clinical Disease Guide — Drug monograph database, batch CU-150 (13 Dec 2026): see FDB_M records below — batch CU-150.
   Sources: current FDA labels (DailyMed set IDs) and WHO guidance where no FDA label exists; shown in the A–Z via fdbExtra.
   Same rules as js/fdb-a2.js. Uses FDB_M from js/fdb-a2.js (must load after it). */
(function () { // CU-150 scope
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

const WHO_MAL = ["WHO-MAL", "WHO guidelines for malaria — World Health Organization, 10 September 2026", "https://iris.who.int/handle/10665/387504"];
const BT_HIV = ["BT-HIV", "National Guidelines on Treatment and Management of HIV & AIDS 2024 — Ministry of Health, Bhutan", ""];
const BT_TB = ["BT-TB", "Integrated National Guidelines for Management of TB in Bhutan, 8th ed. (March 2024 update) and National Guidelines for Management of Pediatric TB, 2024 update — NTCP, Ministry of Health", ""];
const NOFDA = "No current US FDA label; WHO and Bhutan sources used.";
const OTC = "OTC monograph product — label 'Drug Facts'; many brands.";

FDB_M("naphazoline-glycerin-eye", {
  inn: "Naphazoline 0.012% + glycerin 0.25% eye drops (Clear Eyes-type)", atc: "S01GA01", cls: "Ocular decongestant + lubricant (OTC)", risk: "Standard",
  linked: ["naphazoline", "naphazoline-pheniramine-eye", "tetrahydrozoline-zinc-sulfate-eye", "carboxymethylcellulose"],
  forms: ["Eye drops: glycerin 0.25% + naphazoline HCl 0.012% [FDA]."],
  moa: "Naphazoline (α-agonist) constricts conjunctival vessels; glycerin lubricates [UNVERIFIED-KNOWLEDGE].",
  pk: ["Topical; up to 4 times daily [FDA]."],
  ind: { adult: ["Redness and dryness of the eye from minor irritation [FDA]."], paed: ["Children: ask a doctor [UNVERIFIED-KNOWLEDGE]."] },
  adult: [["Red, irritated eye", "1–2 drops in the affected eye(s) up to 4 times daily [FDA]."]],
  paed: { tiers: ["Ask a doctor; avoid in infants (systemic α-agonist toxicity) [UNVERIFIED-KNOWLEDGE]."], transition: "Adult use.", calcNote: "Topical; no calculator." },
  adj: { other: "Narrow-angle glaucoma: ask a doctor first [FDA]. Overuse causes rebound redness [FDA]." },
  tox: { human: "Ingestion by children: drowsiness, bradycardia, hypotension, coma [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "Supportive; poison centre [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Narrow-angle glaucoma unless advised by a doctor [FDA]."],
  ae: { common: ["Temporary pupil dilation, stinging [FDA]."], serious: ["Rebound redness with overuse [FDA]"] },
  monitor: ["Stop and see a doctor if eye pain, vision change, or redness > 72 h [FDA]."],
  local: notBT(),
  calc: [],
  sources: [FDA("Redness Relief eye drops (glycerin 0.25%, naphazoline HCl 0.012%) — OTC", "4c113bb9-814f-d92d-e063-6294a90a8302", "2026-03-30"), NEML_SRC],
  dose: { tagline: "Naphazoline/glycerin eye drops — 1–2 drops up to 4 times daily; not > 72 h without review.",
    adult: [{ ind: "Red eye", text: "1–2 drops up to 4×/day." }],
    child: [{ ind: "Children", text: "Ask a doctor." }] }
});

FDB_M("tetrahydrozoline-zinc-sulfate-eye", {
  inn: "Tetrahydrozoline 0.05% + zinc sulfate 0.25% eye drops (Visine A.C.-type)", atc: "S01GA52", cls: "Ocular decongestant + astringent (OTC)", risk: "Standard",
  linked: ["naphazoline-glycerin-eye", "zinc-sulfate", "naphazoline"],
  forms: ["Eye drops: tetrahydrozoline HCl 0.05% + zinc sulfate 0.25% [FDA]."],
  moa: "Tetrahydrozoline (α-agonist) constricts vessels; zinc sulfate is an astringent [UNVERIFIED-KNOWLEDGE].",
  pk: ["Topical; up to 4 times daily [FDA]."],
  ind: { adult: ["Discomfort and redness from minor eye irritation [FDA]."], paed: ["Children: ask a doctor [UNVERIFIED-KNOWLEDGE]."] },
  adult: [["Red, irritated eye", "1–2 drops in the affected eye(s) up to 4 times daily [FDA]."], ["Contact lenses", "Remove before use [FDA]."]],
  paed: { tiers: ["Ask a doctor; ingestion is dangerous in small children [UNVERIFIED-KNOWLEDGE]."], transition: "Adult use.", calcNote: "Topical; no calculator." },
  adj: { other: "Narrow-angle glaucoma: ask a doctor first [FDA]. Overuse causes more redness [FDA]." },
  tox: { human: "Ingestion: CNS depression, bradycardia, hypotension, respiratory depression in children [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "Supportive; poison centre [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Narrow-angle glaucoma unless advised by a doctor [FDA]."],
  ae: { common: ["Temporary pupil dilation, stinging [FDA]."], serious: ["Rebound redness with overuse [FDA]"] },
  monitor: ["Stop if eye pain, vision change or redness persists > 72 h [UNVERIFIED-KNOWLEDGE]."],
  local: notBT(),
  calc: [],
  sources: [FDA("Eye drops irritation relief (tetrahydrozoline HCl 0.05%, zinc sulfate 0.25%) — OTC", "1f682079-6e91-e14b-e063-6394a90a3f12", "2025-12-30"), NEML_SRC],
  dose: { tagline: "Tetrahydrozoline/zinc eye drops — 1–2 drops up to 4 times daily; remove contact lenses.",
    adult: [{ ind: "Red eye", text: "1–2 drops up to 4×/day." }],
    child: [{ ind: "Children", text: "Ask a doctor." }] }
});

FDB_M("elliotts-b-solution", {
  inn: "Elliotts B solution (buffered intrathecal electrolyte/dextrose diluent)", atc: "B05XA", cls: "Intrathecal diluent (artificial CSF)", risk: "High",
  linked: ["methotrexate", "cytarabine", "hydrocortisone"],
  forms: ["10 mL ampoules; per litre Na 149, HCO₃ 22.6, K 4, Cl 132, Ca 2.7, Mg 2.4, SO₄ 2.4, PO₄ 1.5 mEq; dextrose 8 mg/10 mL; preservative-free [FDA]."],
  moa: "Isotonic solution resembling CSF used to dilute intrathecal chemotherapy [FDA].",
  pk: ["Intrathecal only [FDA]."],
  ind: { adult: ["Diluent for intrathecal methotrexate sodium and cytarabine — prevention or treatment of meningeal leukaemia or lymphocytic lymphoma [FDA]."], paed: ["Same [FDA]."] },
  adult: [["Diluent", "Volume per methotrexate/cytarabine labelling; prepare aseptically and give as soon as possible; withdraw through a sterile filter needle [FDA]."]],
  paed: { tiers: ["As per the intrathecal chemotherapy protocol [FDA]."], transition: "Protocol-based.", calcNote: "No dose of its own." },
  adj: { other: "Preservative-free — contamination of CSF can be catastrophic [FDA]. Never use diluents with preservatives (e.g. benzyl alcohol) intrathecally [UNVERIFIED-KNOWLEDGE]." },
  tox: { human: "Related to the chemotherapy given [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "As for intrathecal chemotherapy error [UNVERIFIED-KNOWLEDGE]." },
  contra: ["None known [FDA]."],
  ae: { common: ["From lumbar puncture/chemotherapy: headache, back pain [UNVERIFIED-KNOWLEDGE]."], serious: ["Chemical arachnoiditis, meningitis from contamination [UNVERIFIED-KNOWLEDGE]"] },
  monitor: ["Intrathecal administration only by staff skilled in lumbar puncture under an experienced oncologist [FDA]."],
  local: notBT(ONC),
  calc: [],
  sources: [FDA("Elliotts B Solution (buffered intrathecal electrolyte/dextrose injection) — Lukare Medical", "08036dbd-55b3-47b9-9890-000f253544f3", "2024-10-16"), ISMP_SRC, NEML_SRC],
  dose: { tagline: "Elliotts B — preservative-free diluent for intrathecal methotrexate/cytarabine; volume per chemotherapy protocol.",
    adult: [{ ind: "Intrathecal diluent", text: "Per methotrexate/cytarabine labelling." }],
    child: [{ ind: "Children", text: "Per protocol." }] }
});

FDB_M("colistin-neomycin-thonzonium-hydrocortisone-ear", {
  inn: "Colistin + neomycin + thonzonium + hydrocortisone acetate otic suspension (Cortisporin-TC)", atc: "S02CA03", cls: "Antibiotic + steroid ear drops", risk: "Moderate",
  linked: ["colistin", "neomycin", "neomycin-polymyxin-hydrocortisone-ear", "ciprofloxacin-hydrocortisone-ear", "hydrocortisone-acetic-acid-ear"],
  forms: ["Otic suspension per mL: colistin base 3 mg, neomycin base 3.3 mg, hydrocortisone acetate 10 mg (1%), thonzonium bromide 0.5 mg; thimerosal preserved [FDA]."],
  moa: "Colistin and neomycin kill Gram-negative and some Gram-positive bacteria; thonzonium aids penetration; hydrocortisone reduces inflammation [UNVERIFIED-KNOWLEDGE].",
  pk: ["Topical ear; max 10 days [FDA]."],
  ind: { adult: ["Superficial bacterial infections of the external auditory canal; infected mastoidectomy and fenestration cavities [FDA]."], paed: ["Children — 4 drops per dose [FDA]."] },
  adult: [["Otitis externa", "Clean and dry the canal; 5 drops 3–4 times daily, ear upward for 5 minutes; limit to 10 days [FDA]."], ["Wick", "Saturate a cotton wick; keep moist every 4 hours; replace at least every 24 hours [FDA]."]],
  paed: { tiers: ["4 drops 3–4 times daily (smaller canal) [FDA]."], transition: "5 drops in adults.", calcNote: "Drops; no calculator." },
  adj: { other: "Avoid if tympanic membrane perforation (ototoxicity) [UNVERIFIED-KNOWLEDGE]." },
  tox: { human: "Neomycin: permanent sensorineural hearing loss, especially with prolonged use [FDA].", animal: LD, manage: "Stop [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Hypersensitivity to any component [FDA].", "Viral ear-canal infection (herpes simplex, varicella) [FDA]."],
  ae: { common: ["Neomycin skin sensitisation (itch, redness, failure to heal) [UNVERIFIED-KNOWLEDGE]."], serious: ["Ototoxicity [FDA]", "Fungal overgrowth [UNVERIFIED-KNOWLEDGE]"] },
  monitor: ["Response by 1 week; stop at 10 days [FDA]."],
  local: notBT(),
  calc: [],
  sources: [FDA("Cortisporin-TC Otic (colistin, neomycin, thonzonium, hydrocortisone) — Endo", "9c6fc1c7-3350-42ae-b999-aca48e704bb1", "2024-08-01"), NEML_SRC],
  dose: { tagline: "Cortisporin-TC ear drops — adults 5 drops, children 4 drops, 3–4 times daily; max 10 days.",
    adult: [{ ind: "Otitis externa", text: "5 drops 3–4×/day ≤ 10 days." }],
    child: [{ ind: "Children", text: "4 drops 3–4×/day ≤ 10 days." }] }
});

FDB_M("sodium-fluoride-phosphoric-acid", {
  inn: "Acidulated phosphate fluoride (APF) 1.23% topical gel (professional)", atc: "A01AA01", cls: "Professional topical fluoride", risk: "Standard",
  linked: ["sodium-fluoride", "stannous-fluoride", "sodium-fluoride-potassium-nitrate"],
  forms: ["Gel: 1.23% fluoride ion (0.79% from sodium fluoride, 0.44% from hydrogen fluoride) in 0.1 M phosphoric acid [FDA]."],
  moa: "Acidic fluoride increases fluoride uptake into enamel to prevent caries [UNVERIFIED-KNOWLEDGE].",
  pk: ["Topical in-office application [FDA]."],
  ind: { adult: ["Prevention of dental caries (professional application) [FDA]."], paed: ["Children able to spit [UNVERIFIED-KNOWLEDGE]."] },
  adult: [["Caries prevention", "After prophylaxis, fill trays ≤ 1/3 full (or swab); bite gently 1–4 minutes; patient spits out excess; no eating, drinking or rinsing for 30 minutes [FDA]."], ["Frequency", "Usually twice a year; not more than 4 times a year [FDA]."]],
  paed: { tiers: ["Same technique; minimise swallowing [UNVERIFIED-KNOWLEDGE]."], transition: "Same.", calcNote: "Topical; no calculator." },
  adj: { other: "Acidic APF can etch porcelain and composite restorations — use neutral NaF instead [UNVERIFIED-KNOWLEDGE]." },
  tox: { human: "Swallowed gel: nausea, vomiting; large amounts toxic [FDA].", animal: LD, manage: "Milk, limewater or antacid; > ¼ oz swallowed — poison centre [FDA]." },
  contra: ["Fluoride hypersensitivity [FDA]."],
  ae: { common: ["Nausea if swallowed [UNVERIFIED-KNOWLEDGE]."], serious: [] },
  monitor: ["Suction and spitting to limit swallowing [UNVERIFIED-KNOWLEDGE]."],
  local: notBT(),
  calc: [],
  sources: [FDA("Alpha-Pro APF gel 1.23% fluoride — Dental Technologies (unapproved Rx)", "a86ec65f-f6e1-474d-aeff-412a4716a92c", "2026-11-25"), NEML_SRC],
  dose: { tagline: "APF 1.23% gel — tray 1–4 minutes after prophylaxis, 2 (max 4) times a year; nothing by mouth 30 min.",
    adult: [{ ind: "Caries prevention", text: "1–4 min tray, 2–4×/year." }],
    child: [{ ind: "Children", text: "Same; limit swallowing." }] }
});

/*NEXT*/
})();
