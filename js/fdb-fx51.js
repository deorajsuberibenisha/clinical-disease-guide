/* Clinical Disease Guide — Drug monograph database, batch FX-51 (10 Dec 2026): chlorcyclizine, dexbrompheniramine, ferrous-gluconate, sodium-citrate, pyrethrum.
   Remaining index drugs with current labels. Sources: FDA labels (DailyMed set IDs) unless tagged otherwise.
   Same rules as js/fdb-a2.js. Uses FDB_M from js/fdb-a2.js (must load after it). */
(function () { // FX-51 scope
const NEML_SRC = ["BT-NEML", "National Essential Medicines List 2025 — Ministry of Health, Bhutan", ""];
const ISMP_SRC = ["ISMP", "ISMP list of high-alert medications in acute care settings — ISMP/ECRI", "https://home.ecri.org/blogs/guidance-insights-tools/high-alert-medications-in-acute-care-settings"];
const CU_DM = id => "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=" + id;
const notBT = (alt) => ({ neml: "Not on the Bhutan NEML 2025 [BT-NEML]." + (alt ? " " + alt : ""), strengths: "Not available through the Bhutan formulary.", stg: "Not in Bhutan STG 2024 [BT-STG]." });
const LD = "Animal LD50: Not established in primary source. [NEP]";
const ADULT = { min_age_months: 216, max_age_months: null, min_weight_kg: null, max_weight_kg: null };
const pop = (a, b, w1, w2) => ({ min_age_months: a, max_age_months: b, min_weight_kg: w1, max_weight_kg: w2 });
const DM = (t, org, d, set) => ["FDA", t + " — " + org + ", DailyMed label " + d, "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=" + set];
const AH_CONTRA = ["Ask a doctor first: emphysema/chronic bronchitis, glaucoma, urinary difficulty from enlarged prostate [FDA].", "With sedatives or tranquillisers — ask first [FDA]."];

FDB_M("chlorcyclizine", {
  inn: "Chlorcyclizine", atc: "R06AE04", cls: "Piperazine first-generation H1 antihistamine",
  linked: ["cyclizine", "chlorphenamine", "loratadine"],
  forms: ["Tablets 25 mg (OTC; also in cough/decongestant combinations) [FDA]."],
  moa: "H1 antagonist with anticholinergic and sedative effects [UNVERIFIED-KNOWLEDGE].",
  pk: ["Every 6–8 h [FDA]."],
  ind: { adult: ["Hay fever / upper-respiratory allergy: runny nose, sneezing, itchy nose/throat/eyes [FDA]."], paed: ["≥ 6 y [FDA]."] },
  adult: [["Allergy (≥ 12 y)", "25 mg every 6–8 h, max 75 mg/24 h [FDA]."]],
  paed: { tiers: ["6–11 y: 12.5 mg every 6–8 h, max 37.5 mg/24 h [FDA].", "< 6 y: ask a doctor [FDA]."], transition: "Adult dose from 12 y.", calcNote: "Fixed doses by age." },
  adj: {},
  tox: { human: "Sedation or excitation (children), anticholinergic toxicity [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "Poison centre; supportive [FDA]." },
  contra: AH_CONTRA,
  ae: { common: ["Drowsiness; excitability in children [FDA]."], serious: ["Additive sedation with alcohol/sedatives [FDA]"] },
  monitor: ["Avoid driving if drowsy [FDA]."],
  local: notBT(),
  calc: [
    { drug: "chlorcyclizine", indication_id: "adult", label: "Allergy (≥ 12 y) — 25 mg every 8 h (max 75 mg/day)", route: "PO", population: pop(144, null, null, null),
      basis: "fixed", dose: { value: 25, unit: "mg", per: "dose" }, interval_h: 8, caps: { max_daily: 75, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "tablet", strength: 25, unit: "mg", whole: true }], rounding: "Whole tablets", flags: ["Every 6–8 h; max 3 tablets/day"], sources: ["FDA"] },
    { drug: "chlorcyclizine", indication_id: "child", label: "Child 6–11 y — 12.5 mg every 8 h (max 37.5 mg/day)", route: "PO", population: pop(72, 144, null, null),
      basis: "fixed", dose: { value: 12.5, unit: "mg", per: "dose" }, interval_h: 8, caps: { max_daily: 37.5, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "tablet", strength: 25, unit: "mg" }], rounding: "Half tablets", flags: ["Max 1½ tablets/day"], sources: ["FDA"] }
  ],
  sources: [DM("AHIST (chlorcyclizine HCl 25 mg) tablets — OTC Drug Facts", "Magna Pharmaceuticals", "2022-08", "d50b5154-20a3-4c5b-ad7b-08c081340b12"), NEML_SRC],
  dose: { tagline: "Sedating antihistamine for hay fever — 25 mg every 6–8 h (max 75 mg/day); 6–11 y half dose.",
    adult: [{ ind: "Allergy", text: "25 mg q6–8h.", calc: ["adult"] }],
    child: [{ ind: "6–11 y", text: "12.5 mg q6–8h.", calc: ["child"] }] }
});

FDB_M("dexbrompheniramine", {
  inn: "Dexbrompheniramine", atc: "R06AB06", cls: "Alkylamine first-generation H1 antihistamine",
  linked: ["chlorphenamine", "loratadine", "promethazine"],
  forms: ["Tablets 2 mg (maleate; OTC); combinations with decongestants/antitussives [FDA]."],
  moa: "H1 antagonist (active isomer of brompheniramine) [UNVERIFIED-KNOWLEDGE].",
  pk: ["Every 4–6 h [FDA]."],
  ind: { adult: ["Hay fever / upper-respiratory allergy symptoms [FDA]."], paed: ["≥ 6 y [FDA]."] },
  adult: [["Allergy (≥ 12 y)", "2 mg every 4–6 h, max 12 mg/24 h [FDA]."]],
  paed: { tiers: ["6–11 y: 1 mg every 4–6 h, max 6 mg/24 h [FDA].", "< 6 y: ask a doctor [FDA]."], transition: "Adult dose from 12 y.", calcNote: "Fixed doses by age." },
  adj: {},
  tox: { human: "Sedation, excitation in children, anticholinergic effects [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "Poison centre [FDA]." },
  contra: AH_CONTRA,
  ae: { common: ["Drowsiness; excitability in children [FDA]."], serious: ["Tartrazine (FD&C Yellow 5) in some tablets [FDA]"] },
  monitor: ["Avoid alcohol; caution driving [FDA]."],
  local: notBT(),
  calc: [
    { drug: "dexbrompheniramine", indication_id: "adult", label: "Allergy (≥ 12 y) — 2 mg every 6 h (max 12 mg/day)", route: "PO", population: pop(144, null, null, null),
      basis: "fixed", dose: { value: 2, unit: "mg", per: "dose" }, interval_h: 6, caps: { max_daily: 12, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "tablet", strength: 2, unit: "mg", whole: true }], rounding: "Whole tablets", flags: ["Every 4–6 h; max 6 tablets/day"], sources: ["FDA"] },
    { drug: "dexbrompheniramine", indication_id: "child", label: "Child 6–11 y — 1 mg every 6 h (max 6 mg/day)", route: "PO", population: pop(72, 144, null, null),
      basis: "fixed", dose: { value: 1, unit: "mg", per: "dose" }, interval_h: 6, caps: { max_daily: 6, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "tablet", strength: 2, unit: "mg" }], rounding: "Half tablets", flags: ["Max 3 tablets/day"], sources: ["FDA"] }
  ],
  sources: [DM("ALA-HIST IR (dexbrompheniramine maleate 2 mg) tablets — OTC Drug Facts", "Poly Pharmaceuticals", "2026-11", "0d203b5c-8b10-428b-8703-17be6b4ce6eb"), NEML_SRC],
  dose: { tagline: "Sedating antihistamine — 2 mg every 4–6 h (max 12 mg/day); 6–11 y 1 mg.",
    adult: [{ ind: "Allergy", text: "2 mg q4–6h.", calc: ["adult"] }],
    child: [{ ind: "6–11 y", text: "1 mg q4–6h.", calc: ["child"] }] }
});

FDB_M("ferrous-gluconate", {
  inn: "Ferrous gluconate", atc: "B03AA03", cls: "Oral iron salt (≈ 12% elemental iron)",
  linked: ["ferrous-sulfate", "folic-acid"],
  forms: ["Tablets 324 mg (38 mg elemental iron) [FDA].", "240–300 mg tablets in other markets [UNVERIFIED-KNOWLEDGE]."],
  moa: "Replaces iron for haemoglobin synthesis [UNVERIFIED-KNOWLEDGE].",
  pk: ["Absorbed in duodenum; better on empty stomach, less GI upset with food [UNVERIFIED-KNOWLEDGE]."],
  ind: { adult: ["Iron deficiency / supplementation [FDA]."], paed: ["Doctor-directed [FDA]."] },
  adult: [["Iron supplement", "1 tablet (324 mg) three to four times daily; swallow whole [FDA]."], ["Interactions", "2 h apart from tetracyclines [FDA]."]],
  paed: { tiers: ["Consult a physician — dose by elemental iron mg/kg [FDA]."], transition: "Adults.", calcNote: "Adult tablet dosing only." },
  adj: {},
  tox: { human: "Iron overdose is a leading cause of fatal poisoning in children under 6 [FDA].", animal: LD, manage: "Serum iron; desferrioxamine [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Iron overload, haemochromatosis [UNVERIFIED-KNOWLEDGE]."],
  ae: { common: ["GI discomfort, nausea, constipation, diarrhoea, dark stools [FDA]."], serious: ["Fatal accidental overdose in young children [FDA]"] },
  monitor: ["Hb, ferritin [UNVERIFIED-KNOWLEDGE]."],
  local: notBT(),
  calc: [
    { drug: "ferrous-gluconate", indication_id: "adult", label: "Iron — 324 mg (38 mg iron) three times daily", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 324, unit: "mg", per: "dose" }, interval_h: 8, caps: { max_daily: 1296, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "tablet", strength: 324, unit: "mg", whole: true }], rounding: "Whole tablets", flags: ["Up to 4 times daily", "Doses are salt mg (38 mg iron each)"], sources: ["FDA"] }
  ],
  sources: [DM("Ferrous Gluconate 324 mg tablets (supplement label)", "A-S Medication Solutions", "2026-09", "1ddf5be9-c2ca-47ac-9533-6c73e1c5c96a"), NEML_SRC],
  dose: { tagline: "Gentler iron salt — 324 mg (38 mg iron) three or four times daily; keep away from children.",
    boxedTitle: "WARNING",
    boxed: "Accidental overdose of iron-containing products is a leading cause of fatal poisoning in children under 6. Keep this product out of reach of children. In case of accidental overdose, call a doctor or poison control center immediately.",
    adult: [{ ind: "Iron", text: "324 mg TDS–QDS.", calc: ["adult"] }],
    child: [{ ind: "—", text: "Physician-directed." }] }
});

FDB_M("sodium-citrate", {
  inn: "Sodium citrate (with citric acid)", atc: "B05CB02", cls: "Systemic and urinary alkaliniser; antacid buffer",
  linked: ["potassium-citrate", "sodium-bicarbonate"],
  forms: ["Oral solution: sodium citrate 500 mg + citric acid 334 mg per 5 mL (1 mEq Na and 1 mEq bicarbonate per mL) [FDA]."],
  moa: "Citrate is metabolised to bicarbonate [UNVERIFIED-KNOWLEDGE].",
  pk: ["Metabolised; excreted in urine [FDA]."],
  ind: { adult: ["Chronic metabolic acidosis (CKD, RTA) when potassium salts are unwanted; urinary alkalinisation; pre-anaesthetic gastric buffer [FDA]."], paed: ["Same [FDA]."] },
  adult: [["Alkalinisation", "10–30 mL diluted in water after meals and at bedtime [FDA]."], ["Gastric buffer", "15 mL with 15 mL water as a single dose [FDA]."]],
  paed: { tiers: ["5–15 mL diluted after meals and at bedtime; < 2 y on physician advice [FDA].", "2–3 mEq/kg/day in 3–4 doses (or 5–15 mL every 6–8 h), after meals (Harriet Lane)"], transition: "Adult dose in adults.", calcNote: "mL dosing (1 mEq/mL) — no calculator." },
  adj: { renal: "Contraindicated in severe renal impairment [FDA]." },
  tox: { human: "Alkalosis, hypernatraemia, tetany, convulsions [FDA].", animal: LD, manage: "Stop; correct electrolytes [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Sodium-restricted diet [FDA].", "Severe renal impairment [FDA]."],
  ae: { common: ["Laxative effect, GI upset [UNVERIFIED-KNOWLEDGE]."], serious: ["Metabolic alkalosis; hypocalcaemic tetany [FDA]"] },
  monitor: ["Serum bicarbonate, sodium; urine pH [UNVERIFIED-KNOWLEDGE]."],
  local: notBT(),
  calc: [],
  sources: [["Harriet Lane", "The Harriet Lane Handbook, 23rd ed. (Johns Hopkins Hospital; Elsevier 2023) — Chapter 30 Formulary and Chapter 31 Drugs in Kidney Failure; children's doses checked Dec 2026", ""], DM("Sodium Citrate and Citric Acid Oral Solution USP", "PAI Pharma", "2026-10", "63201a61-6ac5-41ae-8b2d-ff0d3a8ddfd5"), NEML_SRC],
  dose: { tagline: "Citrate alkaliniser (1 mEq/mL) for metabolic acidosis, urine alkalinisation and pre-op antacid — 10–30 mL after meals.",
    adult: [{ ind: "Alkalinisation", text: "10–30 mL QDS." }],
    child: [{ ind: "Alkalinisation", text: "5–15 mL QDS." }, { ind: "Weight-based (Harriet Lane)", text: "2–3 mEq/kg/day in 3–4 doses, after meals (Harriet Lane)." }] }
});

FDB_M("pyrethrum", {
  inn: "Pyrethrins (pyrethrum extract) with piperonyl butoxide", atc: "P03AC01", cls: "Natural insecticide pediculicide",
  linked: ["permethrin", "malathion", "ivermectin"],
  forms: ["Shampoo/mousse: pyrethrins 0.33% + piperonyl butoxide 4% (OTC) [FDA]."],
  moa: "Neurotoxic to lice (sodium channels); piperonyl butoxide blocks insect metabolism [UNVERIFIED-KNOWLEDGE].",
  pk: ["Topical [FDA]."],
  ind: { adult: ["Head, pubic and body lice [FDA]."], paed: ["≥ 2 y [FDA]."] },
  adult: [["Lice", "Apply to dry hair/area (behind ears, neck first); leave 10 min; lather with water, rinse; comb out nits; repeat in 7–10 days [FDA]."]],
  paed: { tiers: ["≥ 2 y: as adults; < 2 y: ask a doctor [FDA]."], transition: "Same.", calcNote: "Topical — no calculator." },
  adj: {},
  tox: { human: "—", animal: LD, manage: "Poison centre [FDA]." },
  contra: ["Near eyes; inside nose, mouth or vagina; lice in eyebrows/eyelashes [FDA].", "Previous allergy to product [FDA].", "Ragweed allergy — ask a doctor [FDA]."],
  ae: { common: ["Scalp irritation [UNVERIFIED-KNOWLEDGE]."], serious: ["Breathing difficulty or asthma in ragweed-allergic people [FDA]"] },
  monitor: ["Check daily for lice; see doctor if persisting [FDA]."],
  local: notBT(),
  calc: [],
  sources: [["Harriet Lane", "The Harriet Lane Handbook, 23rd ed. (Johns Hopkins Hospital; Elsevier 2023) — Chapter 30 Formulary and Chapter 31 Drugs in Kidney Failure; children's doses checked Dec 2026", ""], DM("Lice-killing shampoo (pyrethrum extract 0.33% pyrethrins + piperonyl butoxide 4%) — OTC Drug Facts", "Major Pharmaceuticals", "2026-11", "0bc94e0e-6772-425e-e063-6394a90a6bf1"), NEML_SRC],
  dose: { tagline: "OTC lice shampoo (≥ 2 y) — 10 minutes on dry hair, rinse, comb, repeat in 7–10 days.",
    adult: [{ ind: "Lice", text: "10 min; repeat 7–10 d." }],
    child: [{ ind: "≥ 2 y", text: "As adults." }] }
});


})();
/* Brands (PharmEasy India, MedEx Bangladesh), 2026-12-10 */
(function(){ const B = {};
  Object.entries(B).forEach(([id,b]) => { if (window.FDB && window.FDB[id] && !((window.FDB[id].brands||{}).IN||[]).length) window.FDB[id].brands = b; }); })();
