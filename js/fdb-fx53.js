/* Clinical Disease Guide — Drug monograph database, batch FX-53 (10 Dec 2026): pheniramine, clofedanol, resorcinol, triprolidine, mepyramine.
   Remaining index drugs with current labels. Sources: FDA labels (DailyMed set IDs) unless tagged otherwise.
   Same rules as js/fdb-a2.js. Uses FDB_M from js/fdb-a2.js (must load after it). */
(function () { // FX-53 scope
const NEML_SRC = ["BT-NEML", "National Essential Medicines List 2025 — Ministry of Health, Bhutan", ""];
const ISMP_SRC = ["ISMP", "ISMP list of high-alert medications in acute care settings — ISMP/ECRI", "https://home.ecri.org/blogs/guidance-insights-tools/high-alert-medications-in-acute-care-settings"];
const CU_DM = id => "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=" + id;
const notBT = (alt) => ({ neml: "Not on the Bhutan NEML 2025 [BT-NEML]." + (alt ? " " + alt : ""), strengths: "Not available through the Bhutan formulary.", stg: "Not in Bhutan STG 2024 [BT-STG]." });
const LD = "Animal LD50: Not established in primary source. [NEP]";
const ADULT = { min_age_months: 216, max_age_months: null, min_weight_kg: null, max_weight_kg: null };
const pop = (a, b, w1, w2) => ({ min_age_months: a, max_age_months: b, min_weight_kg: w1, max_weight_kg: w2 });
const DM = (t, org, d, set) => ["FDA", t + " — " + org + ", DailyMed label " + d, "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=" + set];

FDB_M("pheniramine", {
  inn: "Pheniramine", atc: "R06AB05", cls: "Alkylamine H1 antihistamine (eye drops with naphazoline; oral elsewhere)",
  linked: ["naphazoline", "chlorphenamine"],
  forms: ["Eye drops: pheniramine 0.315% + naphazoline 0.02675% (OTC) [FDA].", "Oral tablets 22.75–45.5 mg and injection (Avil, India/Asia) [UNVERIFIED-KNOWLEDGE]."],
  moa: "H1 antagonist [UNVERIFIED-KNOWLEDGE].",
  pk: ["Topical eye use [FDA]."],
  ind: { adult: ["Itchy, red eyes from pollen, ragweed, grass, animal dander [FDA]."], paed: ["≥ 6 y [FDA]."] },
  adult: [["Allergic eye", "1–2 drops up to 4 times daily; stop after 72 h if no better [FDA]."]],
  paed: { tiers: ["≥ 6 y: as adults; < 6 y: ask a doctor [FDA]."], transition: "Same.", calcNote: "Eye drops (combination) — no calculator." },
  adj: {},
  tox: { human: "Swallowed by infants/children: coma, marked hypothermia [FDA].", animal: LD, manage: "Poison centre [FDA]." },
  contra: ["Ask a doctor: heart disease, high blood pressure, enlarged prostate, narrow-angle glaucoma [FDA]."],
  ae: { common: ["Tingling, temporary pupil dilation [FDA]."], serious: ["Rebound redness with overuse [FDA]"] },
  monitor: ["Stop if eye pain or vision change [FDA]."],
  local: notBT(),
  calc: [],
  sources: [DM("OPCON-A (naphazoline + pheniramine) eye drops — OTC Drug Facts", "Bausch & Lomb", "2026-03", "2d7cfae7-8af4-4fee-93e1-e5cfe455c5a5"), NEML_SRC],
  dose: { tagline: "Antihistamine in allergy eye drops (with naphazoline) — 1–2 drops up to 4 times daily (≥ 6 y).",
    adult: [{ ind: "Allergic eye", text: "1–2 drops ≤ QDS." }],
    child: [{ ind: "≥ 6 y", text: "As adults." }] }
});

FDB_M("clofedanol", {
  inn: "Clofedanol (chlophedianol)", atc: "R05DB10", cls: "Centrally acting non-opioid antitussive",
  linked: ["dextromethorphan", "dexbrompheniramine"],
  forms: ["Oral solution: chlophedianol 12.5 mg + dexbrompheniramine 1 mg per 5 mL (OTC) [FDA]."],
  moa: "Suppresses the cough centre; mild anticholinergic/antihistamine effects [UNVERIFIED-KNOWLEDGE].",
  pk: ["Every 6 h [FDA]."],
  ind: { adult: ["Cough from minor throat/bronchial irritation, with allergy symptoms [FDA]."], paed: ["≥ 6 y [FDA]."] },
  adult: [["Cough (≥ 12 y)", "10 mL (25 mg chlophedianol) every 6 h, max 4 doses/24 h [FDA]."]],
  paed: { tiers: ["6–11 y: 5 mL every 6 h, max 4 doses/24 h [FDA].", "< 6 y: consult a physician [FDA]."], transition: "Adult dose from 12 y.", calcNote: "Combination solution — no calculator." },
  adj: {},
  tox: { human: "Sedation, excitation, anticholinergic effects [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "Poison centre [FDA]." },
  contra: ["Ask a doctor: chronic cough (smoking, asthma, emphysema), productive cough, glaucoma, enlarged prostate [FDA]."],
  ae: { common: ["Marked drowsiness; excitability in children [FDA]."], serious: ["Additive CNS depression [FDA]"] },
  monitor: ["See doctor if cough > 1 week or with fever, rash, headache [FDA]."],
  local: notBT(),
  calc: [],
  sources: [DM("CHLO HIST (chlophedianol + dexbrompheniramine) oral solution — OTC Drug Facts", "R. A. McNeil", "2026-11", "d046f4ba-5753-4ed5-a924-0b66fd116781"), NEML_SRC],
  dose: { tagline: "Non-opioid cough suppressant (with antihistamine) — 10 mL every 6 h; 6–11 y 5 mL.",
    adult: [{ ind: "Cough", text: "10 mL q6h (max 4/day)." }],
    child: [{ ind: "6–11 y", text: "5 mL q6h." }] }
});

FDB_M("resorcinol", {
  inn: "Resorcinol", atc: "D10AX02", cls: "Keratolytic (acne, with sulfur)",
  linked: ["sulfur", "benzoyl-peroxide", "salicylic-acid"],
  forms: ["Lotion: resorcinol 2% + sulfur 5% (OTC) [FDA]."],
  moa: "Keratolytic and antiseptic [UNVERIFIED-KNOWLEDGE].",
  pk: ["Absorbed from broken skin or large areas [UNVERIFIED-KNOWLEDGE]."],
  ind: { adult: ["Acne — dries pimples, helps prevent new ones [FDA]."], paed: ["Adolescent acne [UNVERIFIED-KNOWLEDGE]."] },
  adult: [["Acne", "Thin layer to whole affected area once daily, increasing to 2–3 times daily; reduce if dryness/peeling [FDA]."]],
  paed: { tiers: ["Adolescents as adults [UNVERIFIED-KNOWLEDGE]."], transition: "Same.", calcNote: "Topical — no calculator." },
  adj: {},
  tox: { human: "Large-area use: methaemoglobinaemia, hypothyroidism (myxoedema) [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "Stop; poison centre [FDA]." },
  contra: ["Broken skin [FDA].", "Large areas of the body [FDA]."],
  ae: { common: ["Dryness, irritation, peeling [FDA]."], serious: ["Dark-skin discolouration [UNVERIFIED-KNOWLEDGE]"] },
  monitor: ["One topical acne product at a time if irritated [FDA]."],
  local: notBT(),
  calc: [],
  sources: [DM("REZAMID (sulfur 5% + resorcinol 2%) acne lotion — OTC Drug Facts", "Summers Laboratories", "2026-10", "d02ace0b-7244-45d4-987f-eb569303a426"), NEML_SRC],
  dose: { tagline: "Acne keratolytic (2% with sulfur 5%) — thin layer once daily, up to 3 times daily.",
    adult: [{ ind: "Acne", text: "OD → TDS." }],
    child: [{ ind: "Adolescents", text: "As adults." }] }
});

FDB_M("triprolidine", {
  inn: "Triprolidine", atc: "R06AX07", cls: "Alkylamine first-generation H1 antihistamine",
  linked: ["chlorphenamine", "pseudoephedrine", "diphenhydramine"],
  forms: ["Oral drops 1.25 mg/mL (hydrochloride; OTC) [FDA].", "Tablets 2.5 mg; combinations with pseudoephedrine (Actifed) [UNVERIFIED-KNOWLEDGE]."],
  moa: "H1 antagonist [UNVERIFIED-KNOWLEDGE].",
  pk: ["Every 4–6 h [FDA]."],
  ind: { adult: ["Hay fever / upper-respiratory allergy symptoms [FDA]."], paed: ["≥ 6 y [FDA]."] },
  adult: [["Allergy (≥ 12 y)", "2.5 mg (2 mL) every 4–6 h, max 10 mg/24 h [FDA]."]],
  paed: { tiers: ["6–11 y: 1.25 mg (1 mL) every 4–6 h, max 5 mg/24 h [FDA].", "< 6 y: consult a doctor [FDA]."], transition: "Adult dose from 12 y.", calcNote: "1.25 mg/mL drops; enclosed dropper only." },
  adj: {},
  tox: { human: "Sedation or excitation, anticholinergic toxicity [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "Poison centre [FDA]." },
  contra: ["Ask a doctor: emphysema/chronic bronchitis, glaucoma; sedatives [FDA]."],
  ae: { common: ["Drowsiness; excitability in children [FDA]."], serious: ["Additive sedation [FDA]"] },
  monitor: ["—"],
  local: notBT(),
  calc: [
    { drug: "triprolidine", indication_id: "adult", label: "Allergy (≥ 12 y) — 2.5 mg every 6 h (max 10 mg/day)", route: "PO", population: pop(144, null, null, null),
      basis: "fixed", dose: { value: 2.5, unit: "mg", per: "dose" }, interval_h: 6, caps: { max_daily: 10, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "oral drops", strength: 1.25, unit: "mg/mL" }], rounding: "0.5 mL", flags: ["Every 4–6 h", "Use only the enclosed dropper"], sources: ["FDA"] },
    { drug: "triprolidine", indication_id: "child", label: "Child 6–11 y — 1.25 mg every 6 h (max 5 mg/day)", route: "PO", population: pop(72, 144, null, null),
      basis: "fixed", dose: { value: 1.25, unit: "mg", per: "dose" }, interval_h: 6, caps: { max_daily: 5, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "oral drops", strength: 1.25, unit: "mg/mL" }], rounding: "0.5 mL", flags: ["Max 4 mL/day"], sources: ["FDA"] }
  ],
  sources: [DM("HISTEX PD (triprolidine HCl 1.25 mg/mL) oral drops — OTC Drug Facts", "Allegis Pharmaceuticals", "2026-10", "0c693f15-5d76-3dbf-e063-6294a90af9ac"), NEML_SRC],
  dose: { tagline: "Sedating antihistamine — 2.5 mg every 4–6 h (max 10 mg/day); 6–11 y 1.25 mg.",
    adult: [{ ind: "Allergy", text: "2.5 mg q4–6h.", calc: ["adult"] }],
    child: [{ ind: "6–11 y", text: "1.25 mg q4–6h.", calc: ["child"] }] }
});

FDB_M("mepyramine", {
  inn: "Mepyramine (pyrilamine)", atc: "R06AC01", cls: "Ethylenediamine first-generation H1 antihistamine",
  linked: ["paracetamol", "caffeine", "diphenhydramine"],
  forms: ["Caplets: pyrilamine 15 mg + paracetamol 500 mg + caffeine 60 mg (Midol Complete; OTC) [FDA].", "Topical creams elsewhere [UNVERIFIED-KNOWLEDGE]."],
  moa: "H1 antagonist; mild diuretic-symptom relief claim in combination [UNVERIFIED-KNOWLEDGE].",
  pk: ["Every 6 h [FDA]."],
  ind: { adult: ["Menstrual symptoms: cramps, bloating, water-weight gain, headache, backache, aches, fatigue (combination) [FDA]."], paed: ["≥ 12 y [FDA]."] },
  adult: [["Menstrual symptoms (≥ 12 y)", "2 caplets every 6 h as needed; max 6 caplets/day (paracetamol 3 g) [FDA]."]],
  paed: { tiers: ["< 12 y: consult a doctor [FDA]."], transition: "Adult dose from 12 y.", calcNote: "Combination — no calculator (dose limited by paracetamol)." },
  adj: { hepatic: "Liver disease — ask a doctor (paracetamol) [FDA]." },
  tox: { human: "Combination overdose = paracetamol hepatotoxicity [FDA].", animal: LD, manage: "Acetylcysteine per paracetamol nomogram [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Other paracetamol-containing drugs [FDA].", "Allergy to any ingredient [FDA]."],
  ae: { common: ["Drowsiness [UNVERIFIED-KNOWLEDGE]."], serious: ["Severe liver damage > 6 caplets/day or with ≥ 3 drinks/day [FDA]", "Serious skin reactions (paracetamol) [FDA]"] },
  monitor: ["Total daily paracetamol [FDA]."],
  local: notBT(),
  calc: [],
  sources: [DM("MIDOL COMPLETE (acetaminophen/caffeine/pyrilamine) caplets — OTC Drug Facts", "R J General", "2026-12", "0c09a178-1a07-4079-b4a6-d1657cb8e714"), NEML_SRC],
  dose: { tagline: "Antihistamine in menstrual-symptom combinations (with paracetamol + caffeine) — 2 caplets every 6 h, max 6/day.",
    adult: [{ ind: "Menstrual", text: "2 caplets q6h (max 6)." }],
    child: [{ ind: "< 12 y", text: "Ask a doctor." }] }
});


})();
/* Brands (PharmEasy India, MedEx Bangladesh), 2026-12-10 */
(function(){ const B = {"pheniramine":{"IN":[["Avil","Sanofi","Avil 25Mg Strip Of 15 Tablets"]],"BD":[["Alervil","Incepta Pharmaceuticals Ltd","15 mg/5 ml"],["Amarin","Opsonin Pharma Ltd","15 mg/5 ml"],["Avil","Synovia Pharma PLC","22.7 mg"]],"src":["https://pharmeasy.in/online-medicine-order/avil-25mg-strip-of-15-tablets-36004","https://medex.com.bd/brands/11900/alervil-15-mg-syrup","https://medex.com.bd/brands/11902/amarin-15-mg-syrup","https://medex.com.bd/brands/11904/avil-227-mg-tablet"]}};
  Object.entries(B).forEach(([id,b]) => { if (window.FDB && window.FDB[id] && !((window.FDB[id].brands||{}).IN||[]).length) window.FDB[id].brands = b; }); })();
