/* Clinical Disease Guide — Drug monograph database, batch FX-58 (11 Dec 2026): lindane, tolazamide, suprofen, rose-bengal-sodium, trolamine.
   Remaining index drugs with current labels. Sources: FDA labels (DailyMed set IDs) unless tagged otherwise.
   Same rules as js/fdb-a2.js. Uses FDB_M from js/fdb-a2.js (must load after it). */
(function () { // FX-58 scope
const NEML_SRC = ["BT-NEML", "National Essential Medicines List 2025 — Ministry of Health, Bhutan", ""];
const ISMP_SRC = ["ISMP", "ISMP list of high-alert medications in acute care settings — ISMP/ECRI", "https://home.ecri.org/blogs/guidance-insights-tools/high-alert-medications-in-acute-care-settings"];
const CU_DM = id => "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=" + id;
const notBT = (alt) => ({ neml: "Not on the Bhutan NEML 2025 [BT-NEML]." + (alt ? " " + alt : ""), strengths: "Not available through the Bhutan formulary.", stg: "Not in Bhutan STG 2024 [BT-STG]." });
const LD = "Animal LD50: Not established in primary source. [NEP]";
const ADULT = { min_age_months: 216, max_age_months: null, min_weight_kg: null, max_weight_kg: null };
const pop = (a, b, w1, w2) => ({ min_age_months: a, max_age_months: b, min_weight_kg: w1, max_weight_kg: w2 });
const DM = (t, org, d, set) => ["FDA", t + " — " + org + ", DailyMed label " + d, "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=" + set];

FDB_M("lindane", {
  inn: "Lindane (gamma-benzene hexachloride)", atc: "P03AB02", cls: "Organochlorine scabicide (second line)",
  linked: ["permethrin", "ivermectin"],
  forms: ["Lotion 1% in 30 mL and 60 mL bottles (US; shampoo 1% for lice) — withdrawn from many countries [FDA]."],
  moa: "Neurotoxic to mites and lice: blocks GABA-A chloride channels causing paralysis [UNVERIFIED-KNOWLEDGE].",
  pk: ["Absorbed through skin, more so in infants, damaged or diseased skin; lipophilic and present in breast milk [FDA]."],
  ind: { adult: ["Scabies only in patients who cannot tolerate or have failed other approved therapies, as part of a full programme (scrapings, contacts treated, clothing washed) [FDA]."], paed: ["Use with caution; contraindicated in premature infants [FDA]."] },
  adult: [["Scabies (second line)", "Thin layer from neck down once — 1 oz (30 mL) for an average adult, max 2 oz; wash off after 8–12 h; do not retreat [FDA]."]],
  paed: { tiers: ["Caution in infants and children and anyone < 50 kg — higher neurotoxicity risk [FDA].", "Premature infants: contraindicated [FDA].", "Do not use in infants and young children under 2 years, or in pregnancy — use permethrin; shampoo no more than 30 mL (60 mL maximum) (Harriet Lane)"], transition: "As adults with caution.", calcNote: "Single topical application — no calculator." },
  adj: { preg: "Category C [FDA].", other: "Breastfeeding: avoid skin-to-skin contact of treated skin with the infant; consider expressing and discarding milk for 24 h [FDA]." },
  tox: { human: "Seizures and deaths after repeat, prolonged or even single correct applications [FDA].", animal: LD, manage: "Wash skin; benzodiazepines for seizures; supportive [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Premature infants [FDA].", "Uncontrolled seizure disorder [FDA].", "Crusted (Norwegian) scabies, atopic dermatitis, psoriasis or other skin conditions increasing absorption [FDA].", "Hypersensitivity [FDA]."],
  ae: { common: ["Itching, burning, dry skin, rash [FDA]."], serious: ["Seizures, death [FDA]"] },
  monitor: ["Itching after successful treatment is expected — not a reason to retreat [FDA]."],
  local: notBT("Permethrin and benzyl benzoate are the usual alternatives."),
  calc: [],
  sources: [["Harriet Lane", "The Harriet Lane Handbook, 23rd ed. (Johns Hopkins Hospital; Elsevier 2023) — Chapter 30 Formulary and Chapter 31 Drugs in Kidney Failure; children's doses checked Dec 2026", ""], DM("Lindane lotion USP 1%", "Olta Pharmaceuticals", "2009-03", "54b9526e-29ab-46b0-ab82-d765fbee5c6f"), NEML_SRC],
  dose: { tagline: "Old second-line scabicide with seizure risk — one thin application neck down, wash off at 8–12 h, never repeat.",
    boxedTitle: "Neurologic toxicity — second line only", boxed: "Lindane Lotion should only be used in patients who cannot tolerate or have failed first-line treatment with safer medications for the treatment of scabies. Seizures and deaths have been reported following Lindane Lotion use with repeat or prolonged application, but also in rare cases following a single application used according to directions. Lindane Lotion should be used with caution for infants, children, the elderly, and individuals with other skin conditions (e.g., atopic dermatitis, psoriasis) and in those who weigh < 110 lbs (50 kg) as they may be at risk of serious neurotoxicity. Lindane Lotion is contraindicated in premature infants and individuals with known uncontrolled seizure disorders [FDA].",
    adult: [{ ind: "Scabies", text: "30 mL (max 60 mL) once; wash off 8–12 h." }],
    child: [{ ind: "Scabies", text: "Caution; not in premature infants." }, { ind: "Safety (Harriet Lane)", text: "Not under 2 years or in pregnancy — use permethrin (Harriet Lane)." }] }
});

FDB_M("tolazamide", {
  inn: "Tolazamide", atc: "A10BB05", cls: "First-generation sulfonylurea",
  linked: ["glibenclamide", "gliclazide", "glipizide", "metformin"],
  forms: ["Tablets 100 mg, 250 mg (scored) [FDA]."],
  moa: "Stimulates insulin release from pancreatic beta cells [FDA].",
  pk: ["Peak 3–4 h [FDA]."],
  ind: { adult: ["Type 2 diabetes with diet when diet alone fails [FDA]."], paed: ["Not established [FDA]."] },
  adult: [["Start (FBG < 200 mg/dL, or elderly/malnourished)", "100 mg once daily with breakfast [FDA]."], ["Start (FBG > 200 mg/dL)", "250 mg once daily [FDA]."], ["Maintenance", "100–1,000 mg/day (average 250–500); adjust by 100–250 mg weekly; > 500 mg/day in 2 doses [FDA]."]],
  paed: { tiers: ["Not established [FDA]."], transition: "Adults.", calcNote: "Starting-dose calculator." },
  adj: { renal: "Renal or hepatic insufficiency raises levels and hypoglycaemia risk [FDA].", hepatic: "As renal [FDA].", other: "Elderly, debilitated or malnourished: start 100 mg [FDA]." },
  tox: { human: "Hypoglycaemia, possibly prolonged [FDA].", animal: LD, manage: "Oral or IV glucose; observe 24–48 h [FDA]." },
  contra: ["Hypersensitivity [FDA].", "Diabetic ketoacidosis [FDA].", "Type 1 diabetes as sole therapy [FDA]."],
  ae: { common: ["GI upset (nausea, epigastric fullness), allergic skin reactions [FDA]."], serious: ["Hypoglycaemia [FDA]", "Blood dyscrasias, cholestatic jaundice (class) [FDA]"] },
  monitor: ["Blood glucose and HbA1c [FDA]."],
  local: notBT("Use NEML glibenclamide or gliclazide."),
  calc: [
    { drug: "tolazamide", indication_id: "start100", label: "Start 100 mg once daily (FBG < 200 mg/dL or elderly)", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 100, unit: "mg", per: "dose" }, interval_h: 24, caps: { max_daily: 1000, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "tablet", strength: 100, unit: "mg", whole: true }], rounding: "Whole tablets", renal_note: "Renal or hepatic insufficiency: higher levels — serious hypoglycaemia risk", flags: ["With breakfast", "Titrate weekly by 100–250 mg"], sources: ["FDA"] },
    { drug: "tolazamide", indication_id: "start250", label: "Start 250 mg once daily (FBG > 200 mg/dL)", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 250, unit: "mg", per: "dose" }, interval_h: 24, caps: { max_daily: 1000, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "tablet", strength: 250, unit: "mg", whole: true }], rounding: "Whole tablets", renal_note: "Renal or hepatic insufficiency: higher levels — serious hypoglycaemia risk", flags: ["With breakfast", "Max 1,000 mg/day"], sources: ["FDA"] }
  ],
  sources: [DM("Tolazamide tablets", "Mutual Pharmaceutical", "2006-12", "f82dcff5-4afa-45d8-bc8c-f0f7c0c96272"), NEML_SRC],
  dose: { tagline: "Old sulfonylurea for type 2 diabetes — 100–250 mg once daily, up to 1 g/day.",
    boxedTitle: "Increased risk of cardiovascular mortality", boxed: "The administration of oral hypoglycemic drugs has been reported to be associated with increased cardiovascular mortality as compared to treatment with diet alone or diet plus insulin (UGDP study) [FDA].",
    adult: [{ ind: "Type 2 diabetes", text: "Start 100 mg (or 250 mg if FBG > 200).", calc: ["start100", "start250"] }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("suprofen", {
  inn: "Suprofen", atc: "S01BC07", cls: "Ophthalmic NSAID",
  linked: ["flurbiprofen", "ketorolac", "diclofenac"],
  forms: ["Ophthalmic solution 1%, 2.5 mL (Profenal) — US product discontinued [FDA]."],
  moa: "Inhibits prostaglandin synthesis, reducing surgical miosis [FDA].",
  pk: ["Some systemic absorption [FDA]."],
  ind: { adult: ["Inhibition of intraoperative miosis [FDA]."], paed: ["Not stated in label [NEP]."] },
  adult: [["Cataract surgery", "2 drops into the conjunctival sac at 3, 2 and 1 h before surgery; 2 drops every 4 h while awake the day before [FDA]."]],
  paed: { tiers: ["Not established [NEP]."], transition: "Adults.", calcNote: "Eye drops — no calculator." },
  adj: {},
  tox: { human: "Not established in primary source. [NEP]", animal: LD, manage: "Rinse eye [NEP]." },
  contra: ["Epithelial herpes simplex (dendritic) keratitis [FDA].", "Hypersensitivity [FDA]."],
  ae: { common: ["Brief burning and stinging; discomfort, itching, redness [FDA]."], serious: ["Increased ocular bleeding with surgery [FDA]"] },
  monitor: ["Bleeding tendency [FDA]."],
  local: notBT(),
  calc: [],
  sources: [DM("PROFENAL (suprofen) 1% ophthalmic solution", "Alcon", "2006-02", "8de2c303-5d99-46b6-ad6d-a4caadea3604"), NEML_SRC],
  dose: { tagline: "NSAID eye drop to keep the pupil dilated during cataract surgery — 2 drops at 3, 2 and 1 h before.",
    cautionTitle: "NSAID cross-sensitivity and bleeding", caution: "The potential exists for cross sensitivity to acetylsalicylic acid and other nonsteroidal anti-inflammatory drugs. With nonsteroidal anti-inflammatory drugs, the potential exists for increased bleeding time due to interference with thrombocyte aggregation [FDA].",
    adult: [{ ind: "Intraoperative miosis", text: "2 drops at 3, 2, 1 h pre-op." }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("rose-bengal-sodium", {
  inn: "Rose bengal sodium", atc: "S01JA02", cls: "Ophthalmic diagnostic vital stain",
  linked: ["fluorescein"],
  forms: ["Sterile ophthalmic strips impregnated with 1.3 mg rose bengal (GloStrips) [FDA]."],
  moa: "Stains dead or degenerated corneal and conjunctival epithelial cells and tear-film mucus [FDA].",
  pk: ["Local use only [FDA]."],
  ind: { adult: ["Diagnosis of keratoconjunctivitis sicca, keratitis, abrasions, corrosions, foreign bodies; routine ocular examination [FDA]."], paed: ["As adults [NEP]."] },
  adult: [["Ocular surface staining", "Moisten tip with 1–2 drops sterile saline, shake off, touch conjunctiva or fornix; ask the patient to blink [FDA]."]],
  paed: { tiers: ["As adults [NEP]."], transition: "Same.", calcNote: "Diagnostic strip — no calculator." },
  adj: {},
  tox: { human: "Not established in primary source. [NEP]", animal: LD, manage: "Irrigate [NEP]." },
  contra: ["Hypersensitivity to rose bengal [FDA]."],
  ae: { common: ["Stinging on instillation [UNVERIFIED-KNOWLEDGE]."], serious: ["—"] },
  monitor: ["Avoid staining clothing [FDA]."],
  local: notBT(),
  calc: [],
  sources: [DM("GloStrips rose bengal ophthalmic strips", "Nomax", "2019-12", "4d5107c6-5077-4006-994f-1cd351775b80"), NEML_SRC],
  dose: { tagline: "Eye stain strip for dry eye and damaged surface cells — moisten and touch the conjunctiva.",
    adult: [{ ind: "Diagnosis", text: "One moistened strip." }],
    child: [{ ind: "Diagnosis", text: "As adults." }] }
});

FDB_M("trolamine", {
  inn: "Trolamine salicylate (triethanolamine salicylate)", atc: "M02AC", cls: "Topical salicylate analgesic",
  linked: ["methyl-salicylate", "diclofenac"],
  forms: ["Patch 10% (Salicor) [FDA].", "Creams 10% elsewhere [UNVERIFIED-KNOWLEDGE]."],
  moa: "Salicylate inhibits cyclo-oxygenase locally [FDA].",
  pk: ["Odourless; some systemic salicylate absorption [UNVERIFIED-KNOWLEDGE]."],
  ind: { adult: ["Temporary relief of minor pain from arthritis, backache, strains, sprains and bruises [FDA]."], paed: ["Adults 18 y and over only (patch) [FDA]."] },
  adult: [["Minor pain", "One patch to the painful area for 8–12 h; may replace once for another 8–12 h; one at a time [FDA]."]],
  paed: { tiers: ["< 18 y: not labelled [FDA]."], transition: "Adults.", calcNote: "Topical — no calculator." },
  adj: {},
  tox: { human: "Salicylate toxicity possible with ingestion or misuse [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "Remove; poison centre [NEP]." },
  contra: ["Aspirin/salicylate allergy [UNVERIFIED-KNOWLEDGE]."],
  ae: { common: ["Skin irritation [UNVERIFIED-KNOWLEDGE]."], serious: ["—"] },
  monitor: ["Avoid eyes; keep away from children and pets [FDA]."],
  local: notBT(),
  calc: [],
  sources: [DM("SALICOR (triethanolamine salicylate) 10% patch", "Clinic Pharma", "2026-09", "78b5235b-ed77-49ae-960b-e1c0145237db"), NEML_SRC],
  dose: { tagline: "Odourless salicylate rub/patch for minor muscle and joint pain — one patch for 8–12 h.",
    adult: [{ ind: "Minor pain", text: "1 patch 8–12 h." }],
    child: [{ ind: "< 18 y", text: "Not labelled." }] }
});

})();
/* Brands (PharmEasy India, MedEx Bangladesh), 2026-12-11 */
(function(){ const B = {"lindane":{"IN":[["Gamascab","Nulife Pharmaceuticals","Gamascab 1% Bottle Of 100Ml Lotion"],["Scaboma","Glenmark Pharmaceuticals","Scaboma Bottle Of 50Ml Lotion"],["Scabex","Indoco Remedies Ltd","Scabex Bottle Of 50Ml Lotion"]],"BD":[],"src":["https://pharmeasy.in/online-medicine-order/gamascab-1-lotion-100ml-48252","https://pharmeasy.in/online-medicine-order/scaboma-lotion-50ml-11633","https://pharmeasy.in/online-medicine-order/scabex-bottle-of-50ml-lotion-60371"]}};
  Object.entries(B).forEach(([id,b]) => { if (window.FDB && window.FDB[id] && !((window.FDB[id].brands||{}).IN||[]).length) window.FDB[id].brands = b; }); })();
