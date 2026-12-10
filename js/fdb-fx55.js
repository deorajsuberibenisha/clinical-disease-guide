/* Clinical Disease Guide — Drug monograph database, batch FX-55 (10 Dec 2026): aluminium-chlorohydrate, cineole, phenyl-salicylate, potassium-hydrogencarbonate, dexpanthenol.
   Remaining index drugs with current labels. Sources: FDA labels (DailyMed set IDs) unless tagged otherwise.
   Same rules as js/fdb-a2.js. Uses FDB_M from js/fdb-a2.js (must load after it). */
(function () { // FX-55 scope
const NEML_SRC = ["BT-NEML", "National Essential Medicines List 2025 — Ministry of Health, Bhutan", ""];
const ISMP_SRC = ["ISMP", "ISMP list of high-alert medications in acute care settings — ISMP/ECRI", "https://home.ecri.org/blogs/guidance-insights-tools/high-alert-medications-in-acute-care-settings"];
const CU_DM = id => "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=" + id;
const notBT = (alt) => ({ neml: "Not on the Bhutan NEML 2025 [BT-NEML]." + (alt ? " " + alt : ""), strengths: "Not available through the Bhutan formulary.", stg: "Not in Bhutan STG 2024 [BT-STG]." });
const LD = "Animal LD50: Not established in primary source. [NEP]";
const ADULT = { min_age_months: 216, max_age_months: null, min_weight_kg: null, max_weight_kg: null };
const pop = (a, b, w1, w2) => ({ min_age_months: a, max_age_months: b, min_weight_kg: w1, max_weight_kg: w2 });
const DM = (t, org, d, set) => ["FDA", t + " — " + org + ", DailyMed label " + d, "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=" + set];

FDB_M("aluminium-chlorohydrate", {
  inn: "Aluminium chlorohydrate", atc: "D11AA", cls: "Antiperspirant (aluminium salt)",
  linked: ["aluminium-hydroxide"],
  forms: ["Aerosol/stick antiperspirants up to 25% (anhydrous) (OTC) [FDA]."],
  moa: "Forms plugs in sweat-duct openings [UNVERIFIED-KNOWLEDGE].",
  pk: ["Minimal absorption through intact skin [UNVERIFIED-KNOWLEDGE]."],
  ind: { adult: ["Reduce underarm wetness [FDA].", "Hyperhidrosis (stronger aluminium chloride preferred) [UNVERIFIED-KNOWLEDGE]."], paed: ["Adolescents [UNVERIFIED-KNOWLEDGE]."] },
  adult: [["Underarm", "Apply to underarms only [FDA]."]],
  paed: { tiers: ["As adults [UNVERIFIED-KNOWLEDGE]."], transition: "Same.", calcNote: "Topical — no calculator." },
  adj: { renal: "Ask a doctor before use in kidney disease [FDA]." },
  tox: { human: "Deliberate inhalation of aerosol can be fatal [FDA].", animal: LD, manage: "Poison centre [FDA]." },
  contra: ["Broken skin [FDA]."],
  ae: { common: ["Rash, irritation [FDA]."], serious: ["Flammable, pressurised aerosol [FDA]"] },
  monitor: ["—"],
  local: notBT(),
  calc: [],
  sources: [DM("Secret aerosol antiperspirant (aluminium chlorohydrate 24.5%) — OTC Drug Facts", "Procter & Gamble", "2026-06", "535c0e9d-9780-deb0-e063-6394a90a089a"), NEML_SRC],
  dose: { tagline: "Common antiperspirant salt — apply to underarms; ask a doctor first in kidney disease.",
    adult: [{ ind: "Sweating", text: "Underarms." }],
    child: [{ ind: "Adolescents", text: "As adults." }] }
});

FDB_M("cineole", {
  inn: "Cineole (eucalyptol)", atc: "R05CA13", cls: "Essential-oil antiseptic (mouthwash; inhalant)",
  linked: ["methyl-salicylate", "cetylpyridinium", "chlorhexidine"],
  forms: ["Mouthwash: eucalyptol 0.092% + menthol 0.042% + methyl salicylate 0.060% + thymol 0.064% (Listerine) [FDA].", "Capsules 100–200 mg (sinusitis/bronchitis, Europe) [UNVERIFIED-KNOWLEDGE]."],
  moa: "Essential oils disrupt plaque bacteria [UNVERIFIED-KNOWLEDGE].",
  pk: ["Do not swallow mouthwash [FDA]."],
  ind: { adult: ["Help prevent and reduce plaque and gingivitis [FDA]."], paed: ["Not under 12 years [FDA]."] },
  adult: [["Mouthwash", "Rinse 20 mL full strength for 30 s morning and night; do not swallow [FDA]."]],
  paed: { tiers: ["< 12 y: do not use [FDA]."], transition: "Adult use from 12 y.", calcNote: "Topical — no calculator." },
  adj: {},
  tox: { human: "Swallowed eucalyptus oil: CNS depression, seizures in children; alcohol content [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "Poison centre [FDA]." },
  contra: ["Children under 12 [FDA]."],
  ae: { common: ["Burning, taste change [UNVERIFIED-KNOWLEDGE]."], serious: ["—"] },
  monitor: ["Not a replacement for brushing [FDA]."],
  local: notBT(),
  calc: [],
  sources: [DM("LISTERINE Cool Mint antiseptic mouthwash (eucalyptol, menthol, methyl salicylate, thymol) — OTC Drug Facts", "Kenvue", "2025-12", "44f2b66a-26ae-1044-e063-6394a90a9ab6"), NEML_SRC],
  dose: { tagline: "Eucalyptus-oil antiseptic in plaque/gingivitis mouthwash — 20 mL rinse twice daily (not under 12).",
    adult: [{ ind: "Gingivitis", text: "20 mL BD 30 s." }],
    child: [{ ind: "< 12 y", text: "Do not use." }] }
});

FDB_M("phenyl-salicylate", {
  inn: "Phenyl salicylate (salol)", atc: "G04BX", cls: "Urinary analgesic/antiseptic component",
  linked: ["methenamine", "hyoscyamine", "methylthioninium-chloride", "phenazopyridine"],
  forms: ["Tablets/capsules with methenamine, methylene blue, hyoscyamine ± benzoic acid/sodium phosphate (e.g. Uribel 36.2 mg) — Rx [FDA].", "Marketed without FDA approval of efficacy [UNVERIFIED-KNOWLEDGE]."],
  moa: "Releases salicylate (mild analgesia) and phenol (antiseptic) [UNVERIFIED-KNOWLEDGE].",
  pk: ["Hydrolysed in the gut [UNVERIFIED-KNOWLEDGE]."],
  ind: { adult: ["Irritative voiding symptoms; pain, inflammation and hypermotility with lower UTI or diagnostic procedures (combination) [FDA]."], paed: ["Older children individualised; not ≤ 6 y [FDA]."] },
  adult: [["Urinary symptoms", "1 tablet four times daily with liberal fluids [FDA]."]],
  paed: { tiers: ["> 6 y: physician-individualised; ≤ 6 y: not recommended [FDA]."], transition: "Adults.", calcNote: "Combination — no calculator." },
  adj: {},
  tox: { human: "Salicylate and antimuscarinic toxicity [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "Poison centre [FDA]." },
  contra: ["Urinary tract obstructive disease, glaucoma, myasthenia gravis; retention with bladder-neck obstruction [FDA].", "Hypersensitivity to components [FDA]."],
  ae: { common: ["Blue-green urine and stools (methylene blue), dry mouth, flushing [UNVERIFIED-KNOWLEDGE]."], serious: ["Stop if rapid pulse, dizziness, blurred vision [FDA]", "Serotonin syndrome with serotonergic drugs (methylene blue) [UNVERIFIED-KNOWLEDGE]"] },
  monitor: ["Salicylate or belladonna intolerance may cross-react [FDA]."],
  local: notBT(),
  calc: [],
  sources: [DM("URIBEL Tabs (methenamine/benzoic acid/phenyl salicylate/methylene blue/hyoscyamine)", "Mission Pharmacal", "2026-12", "09821e01-1135-e75c-e063-6294a90a3451"), NEML_SRC],
  dose: { tagline: "Salicylate part of urinary-symptom combination tablets — 1 tablet four times daily with fluids.",
    adult: [{ ind: "Urinary symptoms", text: "1 tab QDS." }],
    child: [{ ind: "> 6 y", text: "Individualised." }] }
});

FDB_M("potassium-hydrogencarbonate", {
  inn: "Potassium bicarbonate (hydrogen carbonate)", atc: "A12BA04", cls: "Oral potassium supplement (alkalinising)",
  linked: ["potassium-chloride", "potassium-citrate", "sodium-bicarbonate"],
  forms: ["Effervescent tablets: potassium bicarbonate 2.5 g + citric acid 2.1 g = 25 mEq K⁺ (Klor-Con/EF) [FDA]."],
  moa: "Replaces potassium; bicarbonate/citrate alkalinise [UNVERIFIED-KNOWLEDGE].",
  pk: ["Renal excretion of potassium [UNVERIFIED-KNOWLEDGE]."],
  ind: { adult: ["Hypokalaemia with or without metabolic alkalosis; digitalis intoxication; hypokalaemic periodic paralysis; prevention in high-risk patients [FDA]."], paed: ["Not established in label [UNVERIFIED-KNOWLEDGE]."] },
  adult: [["Prevention", "25 mEq daily [FDA]."], ["Treatment", "50–100 mEq/day or more, ≤ 25 mEq per dose; dissolve fully in water [FDA]."]],
  paed: { tiers: ["Specialist dosing [UNVERIFIED-KNOWLEDGE]."], transition: "Adults.", calcNote: "Calculator in mmol (1 mEq K⁺ = 1 mmol)." },
  adj: { renal: "Hyperkalaemia risk in chronic renal failure — avoid or monitor closely [FDA]." },
  tox: { human: "Hyperkalaemia: weakness, arrhythmia, cardiac arrest [FDA].", animal: LD, manage: "Stop; calcium, insulin/glucose, binders, dialysis [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Hyperkalaemia [FDA].", "Conditions causing hyperkalaemia: renal failure, acidosis, dehydration, burns, adrenal insufficiency, K-sparing diuretics [FDA]."],
  ae: { common: ["Nausea, vomiting, flatulence, abdominal pain, diarrhoea [FDA]."], serious: ["Hyperkalaemia [FDA]"] },
  monitor: ["Serum potassium, ECG, renal function [UNVERIFIED-KNOWLEDGE]."],
  local: notBT(),
  calc: [
    { drug: "potassium-hydrogencarbonate", indication_id: "prev", label: "Prevention — 25 mmol (mEq) K⁺ once daily", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 25, unit: "mmol", per: "dose" }, interval_h: 24, caps: { max_daily: 25, unit: "mmol" }, weight_basis: "NEP",
      formulations: [{ form: "effervescent tablet", strength: 25, unit: "mmol", whole: true }], rounding: "Whole tablets",
      renal: [{ crcl_min: 0, crcl_max: 29.999, action: "avoid", note: "Severe kidney disease: hyperkalaemia risk — specialist dosing with potassium checks" }],
      flags: ["Dissolve completely in water", "Check potassium"], sources: ["FDA"] },
    { drug: "potassium-hydrogencarbonate", indication_id: "treat", label: "Treatment — 25 mmol (mEq) twice daily (up to 100/day)", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 25, unit: "mmol", per: "dose" }, interval_h: 12, caps: { max_daily: 100, unit: "mmol" }, weight_basis: "NEP",
      formulations: [{ form: "effervescent tablet", strength: 25, unit: "mmol", whole: true }], rounding: "Whole tablets",
      renal: [{ crcl_min: 0, crcl_max: 29.999, action: "avoid", note: "Severe kidney disease: hyperkalaemia risk — specialist dosing with potassium checks" }],
      flags: ["No more than 25 mmol per dose", "Titrate to serum potassium"], sources: ["FDA"] }
  ],
  sources: [DM("KLOR-CON/EF (potassium bicarbonate) effervescent tablets", "Upsher-Smith", "2025-07", "f9d85c4f-aa46-40b2-ad76-89dbf6ec8e4d"), NEML_SRC],
  dose: { tagline: "Effervescent potassium (25 mEq) — 25 mEq daily to prevent, 50–100 mEq/day in divided doses to treat.",
    adult: [{ ind: "Prevention", text: "25 mEq daily.", calc: ["prev"] }, { ind: "Treatment", text: "50–100 mEq/day ÷.", calc: ["treat"] }],
    child: [{ ind: "—", text: "Specialist." }] }
});

FDB_M("dexpanthenol", {
  inn: "Dexpanthenol", atc: "D03AX03", cls: "Provitamin B5 skin protectant / healing agent",
  linked: ["calamine", "retinol"],
  forms: ["Ointment/cream 5% (nappy rash; OTC) [FDA].", "Injection 250 mg/mL for postoperative ileus [UNVERIFIED-KNOWLEDGE]."],
  moa: "Converted to pantothenic acid; supports epithelial repair [UNVERIFIED-KNOWLEDGE].",
  pk: ["Topical [FDA]."],
  ind: { adult: ["Chafed skin [FDA]."], paed: ["Treat and prevent diaper rash [FDA]."] },
  adult: [["Chafed skin", "Apply as often as needed [FDA]."]],
  paed: { tiers: ["Nappy rash: cleanse, dry, apply liberally at each change, especially bedtime [FDA]."], transition: "Same.", calcNote: "Topical — no calculator." },
  adj: {},
  tox: { human: "—", animal: LD, manage: "Poison centre if swallowed [FDA]." },
  contra: ["Eyes [FDA]."],
  ae: { common: ["Contact dermatitis (rare) [UNVERIFIED-KNOWLEDGE]."], serious: ["—"] },
  monitor: ["See doctor if worse or > 7 days [FDA]."],
  local: notBT(),
  calc: [],
  sources: [DM("Dexpanthenol 5% diaper-rash ointment — OTC Drug Facts", "Laboratorios Química Son's", "2024-10", "8a4782fc-5917-4f63-b9bf-6597be2afc6c"), NEML_SRC],
  dose: { tagline: "Provitamin-B5 barrier ointment (5%) for nappy rash and chafed skin — apply at every nappy change.",
    adult: [{ ind: "Chafed skin", text: "As needed." }],
    child: [{ ind: "Nappy rash", text: "Each change." }] }
});


})();
/* Brands (PharmEasy India, MedEx Bangladesh), 2026-12-10 */
(function(){ const B = {"dexpanthenol":{"IN":[["Panthobic","Sunways (india) Pvt Ltd","Panthobic Tube Of 5Gm Gel"]],"BD":[["Rashcure","Eskayef Pharmaceuticals Ltd","5%"],["Norash","Incepta Pharmaceuticals Ltd","5%"]],"src":["https://pharmeasy.in/online-medicine-order/panthobic-gel-5gm-213412","https://medex.com.bd/brands/28420/rashcure-5-ointment","https://medex.com.bd/brands/30212/norash-5-ointment"]}};
  Object.entries(B).forEach(([id,b]) => { if (window.FDB && window.FDB[id] && !((window.FDB[id].brands||{}).IN||[]).length) window.FDB[id].brands = b; }); })();
