/* Clinical Disease Guide — Drug monograph database, batch FX-49 (10 Dec 2026): pyrithione-zinc, castor-oil, magnesium-citrate, sodium-hypochlorite, hexylresorcinol.
   Remaining index drugs with current labels. Sources: FDA labels (DailyMed set IDs) unless tagged otherwise.
   Same rules as js/fdb-a2.js. Uses FDB_M from js/fdb-a2.js (must load after it). */
(function () { // FX-49 scope
const NEML_SRC = ["BT-NEML", "National Essential Medicines List 2025 — Ministry of Health, Bhutan", ""];
const ISMP_SRC = ["ISMP", "ISMP list of high-alert medications in acute care settings — ISMP/ECRI", "https://home.ecri.org/blogs/guidance-insights-tools/high-alert-medications-in-acute-care-settings"];
const CU_DM = id => "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=" + id;
const notBT = (alt) => ({ neml: "Not on the Bhutan NEML 2025 [BT-NEML]." + (alt ? " " + alt : ""), strengths: "Not available through the Bhutan formulary.", stg: "Not in Bhutan STG 2024 [BT-STG]." });
const LD = "Animal LD50: Not established in primary source. [NEP]";
const ADULT = { min_age_months: 216, max_age_months: null, min_weight_kg: null, max_weight_kg: null };
const pop = (a, b, w1, w2) => ({ min_age_months: a, max_age_months: b, min_weight_kg: w1, max_weight_kg: w2 });
const DM = (t, org, d, set) => ["FDA", t + " — " + org + ", DailyMed label " + d, "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=" + set];

FDB_M("pyrithione-zinc", {
  inn: "Pyrithione zinc", atc: "D11AX12", cls: "Antifungal/antiseborrhoeic (shampoo 1–2%)",
  linked: ["ketoconazole", "selenium-sulfide"],
  forms: ["Shampoo 1–2% (OTC) [FDA]."],
  moa: "Antifungal against Malassezia; reduces scaling [UNVERIFIED-KNOWLEDGE].",
  pk: ["Topical [FDA]."],
  ind: { adult: ["Prevent recurrence of dandruff flaking and itching; seborrhoeic dermatitis [FDA]."], paed: ["Same [UNVERIFIED-KNOWLEDGE]."] },
  adult: [["Dandruff", "Wet hair, massage into scalp, rinse; repeat if wished; at least twice weekly [FDA]."]],
  paed: { tiers: ["As adults [UNVERIFIED-KNOWLEDGE]."], transition: "Same.", calcNote: "Topical — no calculator." },
  adj: {},
  tox: { human: "—", animal: LD, manage: "Poison centre if swallowed [FDA]." },
  contra: ["—"],
  ae: { common: ["Scalp irritation [UNVERIFIED-KNOWLEDGE]."], serious: ["—"] },
  monitor: ["See doctor if worse [FDA]."],
  local: notBT(),
  calc: [],
  sources: [DM("Anti-dandruff shampoo (pyrithione zinc 1%) — OTC Drug Facts", "Walgreen Co.", "2024-04", "930d92a9-d0bc-42e1-873e-5c27e93a39b5"), NEML_SRC],
  dose: { tagline: "Anti-dandruff shampoo — massage into wet scalp, rinse; at least twice a week.",
    adult: [{ ind: "Dandruff", text: "≥ twice weekly." }],
    child: [{ ind: "Dandruff", text: "As adults." }] }
});

FDB_M("castor-oil", {
  inn: "Castor oil", atc: "A06AB05", cls: "Stimulant laxative (ricinoleic acid)",
  linked: ["senna", "bisacodyl", "lactulose"],
  forms: ["Oral liquid (OTC) [FDA]."],
  moa: "Ricinoleic acid stimulates intestinal secretion and motility [UNVERIFIED-KNOWLEDGE].",
  pk: ["Acts in 6–12 h [FDA]."],
  ind: { adult: ["Occasional constipation [FDA]."], paed: ["≥ 2 y [FDA]."] },
  adult: [["Constipation (≥ 12 y)", "15–60 mL once daily, preferably on an empty stomach; ≤ 1 week [FDA]."]],
  paed: { tiers: ["2–11 y: 5–15 mL once daily [FDA].", "< 2 y: ask a doctor [FDA]."], transition: "Adult dose from 12 y.", calcNote: "Volume dosing — no calculator." },
  adj: {},
  tox: { human: "Severe cramps, diarrhoea, dehydration [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "Fluids [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Abdominal pain, nausea or vomiting (unless doctor advises) [FDA]."],
  ae: { common: ["Cramps, diarrhoea [UNVERIFIED-KNOWLEDGE]."], serious: ["Laxative dependence with prolonged use [FDA]", "May stimulate uterine contractions — avoid in pregnancy [UNVERIFIED-KNOWLEDGE]"] },
  monitor: ["Stop if rectal bleeding or no bowel movement [FDA]."],
  local: notBT(),
  calc: [],
  sources: [DM("Castor oil USP (stimulant laxative) — OTC Drug Facts", "Strategic Sourcing Services (Foster & Thrive)", "2026-04", "4db6736f-416a-f142-e063-6394a90ab08f"), NEML_SRC],
  dose: { tagline: "Strong stimulant laxative — adults 15–60 mL once, children 2–11 y 5–15 mL; works in 6–12 h.",
    adult: [{ ind: "Constipation", text: "15–60 mL once daily." }],
    child: [{ ind: "2–11 y", text: "5–15 mL once daily." }] }
});

FDB_M("magnesium-citrate", {
  inn: "Magnesium citrate", atc: "A06AD19", cls: "Saline osmotic laxative",
  linked: ["magnesium-sulfate", "sodium-picosulfate", "macrogol"],
  forms: ["Oral solution 1.745 g per fl oz (≈ 300 mL bottles) (OTC) [FDA]."],
  moa: "Osmotically retains water in the bowel [UNVERIFIED-KNOWLEDGE].",
  pk: ["Acts in ½–6 h; Mg renally excreted [FDA]."],
  ind: { adult: ["Occasional constipation; bowel preparation (off-label regimens) [FDA]."], paed: ["≥ 2 y [FDA]."] },
  adult: [["Constipation (≥ 12 y)", "6.5–10 fl oz (≈ 190–300 mL) once or divided, max 10 fl oz/24 h, with a full glass of water [FDA]."]],
  paed: { tiers: ["6–11 y: 3–7 fl oz (max 7 fl oz/24 h) [FDA].", "2–5 y: 2–3 fl oz (max 3 fl oz/24 h) [FDA].", "< 2 y: ask a doctor [FDA].", "Constipation: 2 to under 6 years 2–4 mL/kg/day (or 60–90 mL/day); 6–12 years 100–150 mL/day, in 1–2 doses (Harriet Lane)", "Bowel preparation, over 6 years: 4–6 mL/kg (maximum 300 mL) as one or divided doses (Harriet Lane)"], transition: "Adult dose from 12 y.", calcNote: "Volume dosing — no calculator." },
  adj: { renal: "Ask a doctor in kidney disease (hypermagnesaemia) [FDA]." },
  tox: { human: "Hypermagnesaemia in renal failure [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "Calcium gluconate; dialysis [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Ask a doctor: kidney disease, magnesium-restricted diet, abdominal pain/nausea/vomiting [FDA]."],
  ae: { common: ["Cramps, diarrhoea [UNVERIFIED-KNOWLEDGE]."], serious: ["Dehydration, electrolyte imbalance [UNVERIFIED-KNOWLEDGE]"] },
  monitor: ["Separate other drugs by 2 h [FDA]."],
  local: notBT(),
  calc: [],
  sources: [["Harriet Lane", "The Harriet Lane Handbook, 23rd ed. (Johns Hopkins Hospital; Elsevier 2023) — Chapter 30 Formulary and Chapter 31 Drugs in Kidney Failure; children's doses checked Dec 2026", ""], DM("Magnesium citrate oral solution (saline laxative) — OTC Drug Facts", "Old East Main Co. (citroma)", "2026-11", "9b3b6cea-ab83-4b7c-a425-fd0ac7df426c"), NEML_SRC],
  dose: { tagline: "Saline laxative drink — adults 6.5–10 fl oz once (max 10 fl oz/day); works in ½–6 h.",
    adult: [{ ind: "Constipation", text: "6.5–10 fl oz." }],
    child: [{ ind: "2–11 y", text: "2–7 fl oz by age." }, { ind: "Constipation by age (Harriet Lane)", text: "2–5 y 2–4 mL/kg/day; 6–12 y 100–150 mL/day (Harriet Lane)." }, { ind: "Bowel prep, over 6 years", text: "4–6 mL/kg, max 300 mL (Harriet Lane)." }] }
});

FDB_M("sodium-hypochlorite", {
  inn: "Sodium hypochlorite (Dakin's solution)", atc: "D08AX07", cls: "Chlorine-releasing antiseptic",
  linked: ["povidone-iodine", "hydrogen-peroxide", "chlorhexidine"],
  forms: ["Dakin's solution 0.5% (full), 0.25% (half), 0.125% (quarter) [FDA]."],
  moa: "Hypochlorous acid oxidises microbial proteins [UNVERIFIED-KNOWLEDGE].",
  pk: ["Topical [FDA]."],
  ind: { adult: ["Prevent and treat skin and wound infection: cuts, abrasions, ulcers, pre/post-surgery [FDA]."], paed: ["Same [UNVERIFIED-KNOWLEDGE]."] },
  adult: [["Wounds", "Irrigant, cleanser or wet-to-moist dressing; once daily (light–moderate exudate) or twice daily (heavy/contaminated); protect intact skin [FDA]."]],
  paed: { tiers: ["Lower strengths commonly used [UNVERIFIED-KNOWLEDGE]."], transition: "Same.", calcNote: "Topical — no calculator." },
  adj: {},
  tox: { human: "Ingestion: mucosal irritation; injection into tissue causes necrosis [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "Poison centre [FDA]." },
  contra: ["Sensitivity to chlorine compounds [FDA]."],
  ae: { common: ["Skin irritation [FDA]."], serious: ["Delayed healing with prolonged strong solutions [UNVERIFIED-KNOWLEDGE]"] },
  monitor: ["Stop if redness, swelling or pain increase [FDA]."],
  local: notBT(),
  calc: [],
  sources: [DM("DAKIN'S Full Strength (sodium hypochlorite 0.5%) — Drug Facts", "Century Pharmaceuticals", "2026-02", "3d72b72c-2949-4eb6-b64c-6c4aef0eddd9"), NEML_SRC],
  dose: { tagline: "Dakin's wound antiseptic (0.125–0.5%) — irrigate or wet-to-moist dressing once or twice daily.",
    adult: [{ ind: "Wounds", text: "OD–BD dressing." }],
    child: [{ ind: "Wounds", text: "As adults." }] }
});

FDB_M("hexylresorcinol", {
  inn: "Hexylresorcinol", atc: "R02AA12", cls: "Local anaesthetic/antiseptic (throat lozenge)",
  linked: ["benzocaine", "cetylpyridinium"],
  forms: ["Lozenges 2–2.4 mg (OTC) [FDA]."],
  moa: "Local anaesthetic and antiseptic phenol [UNVERIFIED-KNOWLEDGE].",
  pk: ["Dissolve slowly in the mouth [FDA]."],
  ind: { adult: ["Sore throat, sore mouth, canker sores [FDA]."], paed: ["≥ 6 y [FDA]."] },
  adult: [["Sore throat (≥ 12 y)", "2 lozenges (one after the other), dissolve slowly; repeat every 2 h as needed [FDA]."]],
  paed: { tiers: ["6–11 y: 1 lozenge every 2 h as needed [FDA].", "< 6 y: do not use [FDA]."], transition: "Adult dose from 12 y.", calcNote: "OTC lozenge — no calculator." },
  adj: {},
  tox: { human: "—", animal: LD, manage: "Poison centre [FDA]." },
  contra: ["Children under 6 [FDA]."],
  ae: { common: ["Mouth numbness [UNVERIFIED-KNOWLEDGE]."], serious: ["Severe sore throat > 2 days with fever — see doctor [FDA]"] },
  monitor: ["—"],
  local: notBT(),
  calc: [],
  sources: [DM("MUCINEX INSTASOOTHE (hexylresorcinol 2 mg) lozenges — OTC Drug Facts", "Reckitt Benckiser", "2026-08", "4c150222-06ea-4fcf-967f-84e19846bd66"), NEML_SRC],
  dose: { tagline: "Throat lozenge (2 mg) — 2 lozenges every 2 h as needed (6–11 y: 1); not under 6.",
    adult: [{ ind: "Sore throat", text: "2 lozenges q2h PRN." }],
    child: [{ ind: "6–11 y", text: "1 lozenge q2h PRN." }] }
});


})();
/* Brands (PharmEasy India, MedEx Bangladesh), 2026-12-10 */
(function(){ const B = {};
  Object.entries(B).forEach(([id,b]) => { if (window.FDB && window.FDB[id] && !((window.FDB[id].brands||{}).IN||[]).length) window.FDB[id].brands = b; }); })();
