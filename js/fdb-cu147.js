/* Clinical Disease Guide — Drug monograph database, batch CU-147 (13 Dec 2026): see FDB_M records below — batch CU-147.
   Sources: current FDA labels (DailyMed set IDs) and WHO guidance where no FDA label exists; shown in the A–Z via fdbExtra.
   Same rules as js/fdb-a2.js. Uses FDB_M from js/fdb-a2.js (must load after it). */
(function () { // CU-147 scope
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

FDB_M("cefepime-zidebactam", {
  inn: "Cefepime + zidebactam (ZAYNICH)", atc: "J01DE51", cls: "Cephalosporin + β-lactam enhancer/β-lactamase inhibitor", risk: "Moderate",
  linked: ["cefepime", "ceftazidime-avibactam", "meropenem-vaborbactam"],
  forms: ["Powder vial: cefepime 2 g + zidebactam 1 g (3 g) for IV infusion [FDA]."],
  moa: "Cefepime inhibits cell-wall synthesis; zidebactam binds PBP2 and inhibits β-lactamases, restoring activity against resistant Gram-negatives [FDA].",
  pk: ["IV over 1 hour every 8 hours; renally cleared [FDA]."],
  ind: { adult: ["Complicated UTI including pyelonephritis due to susceptible organisms, in adults [FDA]."], paed: ["Not established [FDA]."] },
  adult: [["cUTI (eGFR ≥ 60)", "3 g (2 g cefepime + 1 g zidebactam) IV over 1 h every 8 h for 7–10 days [FDA]."]],
  paed: { tiers: ["Not established [FDA]."], transition: "Adults only.", calcNote: "Renal bands; no calculator." },
  adj: { renal: "eGFR (MDRD) 30–59: 1.5 g every 8 h; 15–29: 1.5 g every 12 h; 8–14 (± intermittent haemodialysis): 1.5 g every 24 h, after dialysis on dialysis days [FDA]." },
  tox: { human: "Cefepime neurotoxicity (encephalopathy, myoclonus, seizures), especially with renal impairment [FDA].", animal: LD, manage: "Haemodialysis removes cefepime; supportive [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Serious hypersensitivity to cefepime, zidebactam or other β-lactams [FDA]."],
  ae: { common: ["Headache, diarrhoea, nausea, raised transaminases [UNVERIFIED-KNOWLEDGE]."], serious: ["Hypersensitivity including anaphylaxis [FDA]", "Neurotoxicity [FDA]", "C. difficile–associated diarrhoea [FDA]"] },
  monitor: ["Renal function (adjust dose); mental status [FDA]."],
  local: notBT(),
  calc: [],
  sources: [FDA("ZAYNICH (cefepime and zidebactam) for injection — Wockhardt", "c84e652e-5e76-4568-8812-bd5fa34803b6", "2026-10-16"), NEML_SRC],
  dose: { tagline: "Cefepime-zidebactam 3 g IV over 1 h every 8 h × 7–10 days for cUTI; reduce if eGFR < 60.",
    adult: [{ ind: "cUTI", text: "3 g IV q8h (eGFR ≥ 60)." }],
    child: [{ ind: "Children", text: "Not established." }] }
});

FDB_M("carbachol-brimonidine", {
  inn: "Carbachol 2.75% + brimonidine tartrate 0.1% eye drops (YUVEZZI)", atc: "S01EB52", cls: "Miotic + α2-agonist for presbyopia", risk: "Standard",
  linked: ["carbachol", "brimonidine", "pilocarpine"],
  forms: ["Single-dose vials: carbachol 2.75% (27.5 mg/mL) + brimonidine tartrate 0.1% (1 mg/mL) [FDA]."],
  moa: "Carbachol constricts the pupil (pinhole effect improves near vision); brimonidine limits pupil dilation and redness [UNVERIFIED-KNOWLEDGE].",
  pk: ["Once daily [FDA]."],
  ind: { adult: ["Presbyopia in adults [FDA]."], paed: ["Not indicated [FDA]."] },
  adult: [["Presbyopia", "1 drop in each eye once daily; one vial does both eyes [FDA]."], ["Administration", "Remove contact lenses, wait 10 min before reinserting; space other eye drops ≥ 5 min [FDA]."]],
  paed: { tiers: ["Not indicated [FDA]."], transition: "Adults only.", calcNote: "Topical; no calculator." },
  adj: { other: "Avoid driving if vision is blurred; caution at night or in poor light [FDA]." },
  tox: { human: "Systemic cholinergic effects if swallowed (children) [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "Supportive; atropine for cholinergic toxicity [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Hypersensitivity to the ingredients [FDA]."],
  ae: { common: ["Eye pain on instillation, visual impairment, eye irritation, headache [FDA]."], serious: ["Retinal tear or detachment (miotics, rare) [FDA]"] },
  monitor: ["Sudden vision loss, flashes or floaters — urgent eye review [FDA]."],
  local: notBT("Brimonidine 0.2% eye drops are on the NEML [BT-NEML]."),
  calc: [],
  sources: [FDA("YUVEZZI (carbachol and brimonidine tartrate ophthalmic solution) — Visus Therapeutics", "68198098-0f33-458f-83b8-eb2a5ec69012", "2026-11-30"), NEML_SRC],
  dose: { tagline: "Carbachol/brimonidine — 1 drop each eye once daily for presbyopia.",
    adult: [{ ind: "Presbyopia", text: "1 drop each eye daily." }],
    child: [{ ind: "Children", text: "Not indicated." }] }
});

FDB_M("neomycin-polymyxin-bacitracin-hydrocortisone-eye", {
  inn: "Neomycin + polymyxin B + bacitracin zinc + hydrocortisone 1% eye ointment", atc: "S01CA03", cls: "Antibiotic + corticosteroid eye ointment", risk: "Moderate",
  linked: ["neomycin-polymyxin-bacitracin-eye", "neomycin-polymyxin-dexamethasone-eye", "hydrocortisone", "neomycin"],
  forms: ["Ophthalmic ointment (per g): neomycin 3.5 mg, polymyxin B 10,000 units, bacitracin zinc 400 units, hydrocortisone 10 mg (1%) [FDA]."],
  moa: "Three antibiotics cover common Gram-positive and Gram-negative eye pathogens; hydrocortisone reduces inflammation [FDA].",
  pk: ["Topical every 3–4 hours [FDA]."],
  ind: { adult: ["Steroid-responsive inflammatory eye conditions where bacterial infection or its risk exists (e.g. blepharitis, conjunctivitis, keratitis, after surgery or injury) [FDA]."], paed: ["Use as directed by a specialist [UNVERIFIED-KNOWLEDGE]."] },
  adult: [["Inflammatory eye conditions", "Apply to the affected eye every 3–4 hours depending on severity [FDA]."], ["Prescribing", "Not more than 8 g initially; do not refill without re-examination [FDA]."]],
  paed: { tiers: ["As adults under specialist guidance [UNVERIFIED-KNOWLEDGE]."], transition: "Same.", calcNote: "Topical; no calculator." },
  adj: { other: "Prolonged steroid use: raised intraocular pressure/glaucoma, cataract, secondary infection [FDA]." },
  tox: { human: "Ocular steroid adverse effects with long use [FDA].", animal: LD, manage: "Stop; ophthalmology review [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Viral disease of cornea/conjunctiva — herpes simplex keratitis, vaccinia, varicella [FDA].", "Mycobacterial and fungal eye infections [FDA].", "Hypersensitivity to any component [FDA]."],
  ae: { common: ["Neomycin sensitisation (itching, swelling, conjunctival erythema) [FDA]."], serious: ["Raised intraocular pressure, glaucoma, posterior subcapsular cataract [FDA]", "Secondary fungal or viral infection; corneal perforation in thin cornea [FDA]"] },
  monitor: ["Intraocular pressure if used ≥ 10 days [UNVERIFIED-KNOWLEDGE]."],
  local: notBT("NEML lists neomycin 3400 IU + polymyxin 5000 IU + bacitracin 400 IU eye ointment (without steroid) [BT-NEML]."),
  calc: [],
  sources: [FDA("Neomycin and polymyxin B sulfates, bacitracin zinc and hydrocortisone ophthalmic ointment — Bausch & Lomb", "3b00eb5c-dd98-467e-a883-04c37a8ecc42", "2025-01-02"), NEML_SRC],
  dose: { tagline: "Neomycin/polymyxin/bacitracin/hydrocortisone eye ointment — apply every 3–4 h; ≤ 8 g before re-examination.",
    adult: [{ ind: "Inflamed infected eye", text: "Every 3–4 hours." }],
    child: [{ ind: "Children", text: "Specialist use." }] }
});

FDB_M("atoltivimab-maftivimab-odesivimab", {
  inn: "Atoltivimab + maftivimab + odesivimab (INMAZEB)", atc: "J06BD04", cls: "Anti-Ebola (Zaire) glycoprotein monoclonal antibody cocktail", risk: "Moderate",
  linked: ["ansuvimab"],
  forms: ["Single-dose vials: 241.7 mg each antibody per 14.5 mL, or 483.3 mg each per 14.5 mL (16.67 or 33.33 mg/mL of each) [FDA]."],
  moa: "Three human antibodies bind different epitopes of Zaire ebolavirus glycoprotein, neutralising virus [FDA].",
  pk: ["Single IV infusion [FDA]."],
  ind: { adult: ["Orthoebolavirus zairense (Ebola Zaire) infection [FDA]."], paed: ["All ages, including neonates of RT-PCR-positive mothers [FDA]."] },
  adult: [["Ebola Zaire", "50 mg/kg of each antibody (atoltivimab, maftivimab, odesivimab) diluted, as a single IV infusion [FDA]."]],
  paed: { tiers: ["Same 50 mg/kg of each antibody single IV infusion, including neonates [FDA]."], transition: "Weight-based at all ages.", calcNote: "50 mg/kg of each antibody (150 mg/kg total protein)." },
  adj: {},
  tox: { human: "No overdose experience [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "Supportive care [UNVERIFIED-KNOWLEDGE]." },
  contra: ["None [FDA]."],
  ae: { common: ["Fever, chills, tachycardia, tachypnoea, vomiting [FDA]."], serious: ["Hypersensitivity including infusion-associated events, may be life-threatening [FDA]"] },
  monitor: ["Monitor during and after the infusion [FDA].", "Live vaccines may be less effective after treatment [UNVERIFIED-KNOWLEDGE]."],
  local: notBT(),
  calc: [],
  sources: [FDA("INMAZEB (atoltivimab, maftivimab, and odesivimab-ebgn) injection — Regeneron", "0536b6fe-6fe5-4fd6-8cc6-1b481945c1fa", "2025-12-15"), NEML_SRC],
  dose: { tagline: "Inmazeb — single IV infusion of 50 mg/kg of each of the three antibodies (all ages, including neonates).",
    adult: [{ ind: "Ebola Zaire", text: "50 mg/kg each antibody, single IV infusion." }],
    child: [{ ind: "All ages", text: "50 mg/kg each antibody, single IV infusion." }] }
});

FDB_M("fibrin-sealant-patch", {
  inn: "Human fibrinogen + human thrombin on collagen patch (TachoSil fibrin sealant patch)", atc: "B02BC30", cls: "Topical haemostatic (fibrin sealant)", risk: "Moderate",
  linked: ["fibrinogen-human", "thrombin", "tranexamic-acid"],
  forms: ["Patches: 9.5 × 4.8 cm (fibrinogen 337.4 mg, thrombin 123.1 units) and 4.8 × 4.8 cm (fibrinogen 170.5 mg, thrombin 62.2 units) on equine collagen [FDA]."],
  moa: "Fibrinogen and thrombin form a fibrin clot on contact with blood, sealing the bleeding surface [FDA].",
  pk: ["Absorbed over weeks [UNVERIFIED-KNOWLEDGE]."],
  ind: { adult: ["Adjunct to haemostasis with manual compression in cardiovascular and hepatic surgery when standard techniques fail or are impractical [FDA]."], paed: ["Children — same indication [FDA]."] },
  adult: [["Surgical bleeding", "Choose number of patches by bleeding area; apply the yellow active side to the bleeding surface with compression [FDA]."], ["Maximum", "Up to 10 large (9.5 × 4.8 cm) or 14 small (4.8 × 4.8 cm) patches [FDA]."]],
  paed: { tiers: ["As adults, same maximums [FDA]."], transition: "Same.", calcNote: "Topical; no calculator." },
  adj: { other: "Contains human plasma proteins — infection transmission risk; equine collagen — hypersensitivity [UNVERIFIED-KNOWLEDGE]." },
  tox: { human: "Thrombosis if placed intravascularly [FDA].", animal: LD, manage: "Supportive [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Intravascular use [FDA].", "Large defects of visible arteries or veins needing repair, or persistent blood-flow exposure [FDA].", "Hypersensitivity to human blood products or equine proteins [UNVERIFIED-KNOWLEDGE]."],
  ae: { common: ["Anaemia, nausea, vomiting, fever, abdominal pain [FDA]."], serious: ["Thrombosis (intravascular placement) [FDA]", "Hypersensitivity/anaphylactoid reactions [FDA]", "Adhesions; bowel obstruction if over-used [UNVERIFIED-KNOWLEDGE]"] },
  monitor: ["Haemostasis; allergic signs [UNVERIFIED-KNOWLEDGE]."],
  local: notBT(),
  calc: [],
  sources: [FDA("TachoSil (fibrin sealant patch) — Corza Medical", "0c324332-290f-413f-820c-8c9a971a2766", "2025-10-08"), NEML_SRC],
  dose: { tagline: "TachoSil — apply active side to bleeding cardiovascular/hepatic surface with compression; max 10 large or 14 small patches.",
    adult: [{ ind: "Surgical bleeding", text: "Patches by area; max 10 large / 14 small." }],
    child: [{ ind: "Children", text: "As adults." }] }
});

/*NEXT*/
})();
