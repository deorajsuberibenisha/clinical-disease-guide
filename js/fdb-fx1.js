/* Clinical Disease Guide — Drug monograph database, batch FX-1 (10 Dec 2026): cortisone, sodium-thiosulfate, sulfacetamide, polidocanol, pramocaine.
   Remaining index drugs with current labels. Sources: FDA labels (DailyMed set IDs) unless tagged otherwise.
   Same rules as js/fdb-a2.js. Uses FDB_M from js/fdb-a2.js (must load after it). */
(function () { // FX-1 scope
const NEML_SRC = ["BT-NEML", "National Essential Medicines List 2025 — Ministry of Health, Bhutan", ""];
const ISMP_SRC = ["ISMP", "ISMP list of high-alert medications in acute care settings — ISMP/ECRI", "https://home.ecri.org/blogs/guidance-insights-tools/high-alert-medications-in-acute-care-settings"];
const CU_DM = id => "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=" + id;
const notBT = (alt) => ({ neml: "Not on the Bhutan NEML 2025 [BT-NEML]." + (alt ? " " + alt : ""), strengths: "Not available through the Bhutan formulary.", stg: "Not in Bhutan STG 2024 [BT-STG]." });
const LD = "Animal LD50: Not established in primary source. [NEP]";
const ADULT = { min_age_months: 216, max_age_months: null, min_weight_kg: null, max_weight_kg: null };
const pop = (a, b, w1, w2) => ({ min_age_months: a, max_age_months: b, min_weight_kg: w1, max_weight_kg: w2 });
FDB_M("cortisone", {
  inn: "Cortisone", atc: "H02AB10", cls: "Glucocorticoid (prodrug of hydrocortisone)",
  linked: ["hydrocortisone", "fludrocortisone", "prednisolone"],
  forms: ["Tablets 25 mg (cortisone acetate) [FDA]."],
  moa: "Converted in the liver to hydrocortisone (cortisol); glucocorticoid with some mineralocorticoid effect [UNVERIFIED-KNOWLEDGE].",
  pk: ["Needs hepatic activation to hydrocortisone [UNVERIFIED-KNOWLEDGE]."],
  ind: { adult: ["Primary or secondary adrenal insufficiency (hydrocortisone or cortisone first choice; add mineralocorticoid where needed) [FDA].", "Congenital adrenal hyperplasia and other steroid-responsive endocrine, rheumatic, allergic, skin, eye, respiratory, blood and GI disorders [FDA]."], paed: ["Adrenal insufficiency in infancy needs mineralocorticoid supplement [FDA]."] },
  adult: [["Dosing", "Individualised: initial 25–300 mg/day depending on the disease (lower in mild disease, higher in severe); then lowest dose that controls it [FDA]."], ["Stress", "Temporary increase during surgery, infection or trauma [FDA]."], ["Stopping", "After more than a few days, withdraw gradually [FDA]."]],
  paed: { tiers: ["Individualised by disease and response [FDA].", "Anti-inflammatory dose: 2.5–10 mg/kg/day in 3–4 doses (Harriet Lane)"], transition: "Same principles.", calcNote: "No calculator — dose individualised." },
  adj: { pregnancy: "Weigh benefit against risk; watch the newborn for hypoadrenalism after high maternal doses [UNVERIFIED-KNOWLEDGE].", other: "No live vaccines on immunosuppressive doses [FDA]." },
  tox: { human: "Chronic excess: Cushingoid features, hyperglycaemia, hypertension, hypokalaemia [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "Supportive; taper rather than stop abruptly [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Systemic fungal infections [FDA].", "Hypersensitivity [FDA]."],
  ae: { common: ["Sodium and fluid retention, hypertension, potassium loss, muscle weakness [FDA]."], serious: ["Heart failure in susceptible patients; hypokalaemic alkalosis [FDA]", "Steroid myopathy, osteoporosis, vertebral fractures [FDA]", "Infection risk; adrenal suppression on withdrawal [UNVERIFIED-KNOWLEDGE]"] },
  monitor: ["Blood pressure, glucose, potassium, weight; bone health on long courses [UNVERIFIED-KNOWLEDGE]."],
  local: notBT("Hydrocortisone and prednisolone are the NEML steroids [BT-NEML]."),
  calc: [],
  sources: [["Harriet Lane", "The Harriet Lane Handbook, 23rd ed. (Johns Hopkins Hospital; Elsevier 2023) — Chapter 30 Formulary and Chapter 31 Drugs in Kidney Failure; children's doses checked Dec 2026", ""], ["FDA", "Cortisone acetate tablets 25 mg — Chartwell (ANDA080694), label effective 2026-12-02", CU_DM("cc158d11-f356-4696-8b73-5d2681dcbcf2")], NEML_SRC],
  dose: { tagline: "Oral glucocorticoid (becomes hydrocortisone) — 25–300 mg/day individualised; adrenal replacement.",
    adult: [{ ind: "Steroid-responsive disease", text: "25–300 mg/day, individualised." }],
    child: [{ ind: "Adrenal insufficiency", text: "Individualised; add mineralocorticoid in infants." }, { ind: "Anti-inflammatory", text: "2.5–10 mg/kg/day in 3–4 doses (Harriet Lane)." }] }
});

FDB_M("thiosulfate", {
  inn: "Sodium thiosulfate", atc: "V03AB06", cls: "Cyanide antidote (sulfur donor)",
  linked: ["sodium-nitrite", "hydroxocobalamin"],
  forms: ["Injection 12.5 g/50 mL (250 mg/mL) — one vial is one adult dose [FDA]."],
  moa: "Sulfur donor for rhodanese, converting cyanide to less toxic thiocyanate, excreted in urine [UNVERIFIED-KNOWLEDGE].",
  pk: ["Serum half-life about 20 min after 1 g IV [FDA]."],
  ind: { adult: ["Serious or life-threatening acute cyanide poisoning, given after sodium nitrite [FDA]."], paed: ["Same, weight-based [FDA]."] },
  adult: [["Cyanide poisoning", "Sodium nitrite 300 mg (10 mL) IV at 2.5–5 mL/min, then immediately sodium thiosulfate 12.5 g (50 mL) IV [FDA]."], ["Redosing", "If signs return: half the original doses of both drugs [FDA]."], ["Line", "Do not give through the same line as hydroxocobalamin (incompatible) [FDA]."]],
  paed: { tiers: ["Children: sodium nitrite 0.2 mL/kg (6 mg/kg, max 10 mL), then sodium thiosulfate 1 mL/kg (250 mg/kg), max 50 mL [FDA]."], transition: "Adult dose at 50 kg.", calcNote: "250 mg/kg, max 12.5 g." },
  adj: { renal: "Thiocyanate accumulates in kidney impairment [UNVERIFIED-KNOWLEDGE].", other: "Monitor blood pressure throughout [FDA]. Trace sulfite — still give in emergencies even if sulfite-sensitive [FDA]." },
  tox: { human: "Large or rapid doses: nausea, vomiting, hypotension; oral 3 g/day lowered oxygen saturation [FDA].", animal: LD, manage: "Supportive [UNVERIFIED-KNOWLEDGE]." },
  contra: ["None [FDA]."],
  ae: { common: ["Nausea, vomiting, salty taste, warm sensation [FDA]."], serious: ["Hypotension [FDA]", "Prolonged bleeding time [FDA]"] },
  monitor: ["Blood pressure, lactate, oxygenation [FDA]."],
  local: notBT("Cyanide antidote kit availability — check with the poison centre / referral hospital [UNVERIFIED-KNOWLEDGE]."),
  calc: [
    { drug: "thiosulfate", indication_id: "adult", label: "Cyanide — 12.5 g IV (after sodium nitrite)", route: "IV", population: ADULT,
      basis: "fixed", dose: { value: 12500, unit: "mg", per: "dose" }, interval_h: null, divided_doses: 1, caps: { max_single: 12500, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "vial", strength: 250, unit: "mg/mL" }], rounding: "50 mL (one vial)", flags: ["Give immediately after sodium nitrite", "Redose at half if signs recur", "Separate line from hydroxocobalamin"], sources: ["FDA"] },
    { drug: "thiosulfate", indication_id: "child", label: "Child — 250 mg/kg IV (1 mL/kg), max 12.5 g", route: "IV", population: pop(0, 216, null, null),
      basis: "mg_per_kg", dose: { value: 250, unit: "mg", per: "dose" }, interval_h: null, divided_doses: 1, caps: { max_single: 12500, unit: "mg" }, weight_basis: "actual",
      formulations: [{ form: "vial", strength: 250, unit: "mg/mL" }], rounding: "Nearest 0.5 mL", flags: ["After sodium nitrite 0.2 mL/kg (max 10 mL)", "Redose at half if signs recur"], sources: ["FDA"] }
  ],
  sources: [["FDA", "Sodium thiosulfate injection 12.5 g/50 mL — Hope Pharmaceuticals (NDA203923), label effective 2026-05-26", CU_DM("82f55408-2de9-463d-85e8-b39c3b259f0b")], NEML_SRC],
  dose: { tagline: "Cyanide antidote after sodium nitrite — 12.5 g IV (child 250 mg/kg, max 12.5 g).",
    adult: [{ ind: "Cyanide poisoning", text: "12.5 g (50 mL) IV.", calc: ["adult"] }],
    child: [{ ind: "Cyanide poisoning", text: "250 mg/kg (1 mL/kg), max 50 mL.", calc: ["child"] }] }
});

FDB_M("sulfacetamide", {
  inn: "Sulfacetamide", atc: "S01AB04", cls: "Sulfonamide antibacterial (eye drops)",
  linked: ["chloramphenicol", "tetracycline"],
  forms: ["Eye drops 10% (sulfacetamide sodium) [FDA]."],
  moa: "Sulfonamide: blocks bacterial folate synthesis (bacteriostatic) [UNVERIFIED-KNOWLEDGE].",
  pk: ["Topical eye use [FDA]."],
  ind: { adult: ["Bacterial conjunctivitis and superficial eye infections [FDA].", "Adjunct to systemic sulfonamide for trachoma [FDA]."], paed: ["Not established under 2 months [FDA]."] },
  adult: [["Conjunctivitis", "1–2 drops every 2–3 hours, then spread out as it improves; usually 7–10 days [FDA]."], ["Trachoma", "2 drops every 2 hours, with systemic treatment [FDA]."]],
  paed: { tiers: ["2 months and over: as adults [FDA].", "Under 2 months: not established [FDA]."], transition: "Same.", calcNote: "Drops — no calculator." },
  adj: { pregnancy: "Systemic sulfonamides at term can cause kernicterus [FDA].", other: "Incompatible with silver preparations [FDA]." },
  tox: { human: "Not expected topically [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "Stop; supportive [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Sulfonamide hypersensitivity [FDA]."],
  ae: { common: ["Local irritation, stinging, burning [FDA]."], serious: ["Rare fatal sulfonamide reactions: SJS/TEN, hepatic necrosis, agranulocytosis, aplastic anaemia [FDA]", "Bacterial or fungal corneal ulcers [FDA]"] },
  monitor: ["Stop at the first rash or sign of hypersensitivity [UNVERIFIED-KNOWLEDGE]."],
  local: notBT("Tetracycline 1% eye ointment is the NEML eye antibiotic [BT-NEML]."),
  calc: [],
  sources: [["Harriet Lane", "The Harriet Lane Handbook, 23rd ed. (Johns Hopkins Hospital; Elsevier 2023) — Chapter 30 Formulary and Chapter 31 Drugs in Kidney Failure; children's doses checked Dec 2026", ""], ["FDA", "Sulfacetamide sodium ophthalmic solution 10% (ANDA040066), label effective 2024-06-20", CU_DM("9910ec80-e37c-6a83-e053-2995a90a8237")], NEML_SRC],
  dose: { tagline: "Sulfonamide eye drops — 1–2 drops every 2–3 h, then less often, for 7–10 days.",
    adult: [{ ind: "Conjunctivitis", text: "1–2 drops every 2–3 h." }],
    child: [{ ind: "≥ 2 months", text: "As adults." }] }
});

FDB_M("polidocanol", {
  inn: "Polidocanol", atc: "C05BB02", cls: "Sclerosant",
  linked: ["sodium-tetradecyl-sulfate"],
  forms: ["Injectable foam 1% (Varithena; 180 mg/18 mL canister) [FDA].", "Liquid 0.5% and 1% for spider and reticular veins (Asclera) [UNVERIFIED-KNOWLEDGE]."],
  moa: "Detergent that damages vein endothelium, causing closure and fibrosis [UNVERIFIED-KNOWLEDGE].",
  pk: ["Terminal half-life 102–153 min [FDA]."],
  ind: { adult: ["Incompetent great and accessory saphenous veins and visible varicosities of the GSV system (Varithena foam) [FDA]."], paed: ["Not established [FDA]."] },
  adult: [["Ultrasound-guided foam", "Up to 5 mL per injection and no more than 15 mL per session, by trained operators; inject within 75 s of preparing [FDA]."], ["After", "Observe at least 10 min for anaphylaxis; compression as per protocol [FDA]."]],
  paed: { tiers: ["Not established [FDA]."], transition: "Adults.", calcNote: "Procedure — no calculator." },
  adj: { other: "Never inject into an artery — tissue ischaemia and necrosis [FDA]." },
  tox: { human: "No overdose cases; up to 60 mL per session given in trials [FDA].", animal: LD, manage: "Supportive [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Polidocanol allergy [FDA].", "Acute thromboembolic disease [FDA]."],
  ae: { common: ["Limb pain, retained coagulum, injection-site haematoma or pain [FDA]."], serious: ["Anaphylaxis (some fatal with liquid polidocanol) [FDA]", "Arterial injection: ischaemia, necrosis [FDA]", "Venous thrombosis [FDA]"] },
  monitor: ["10-minute observation; ultrasound follow-up for thrombosis [FDA]."],
  local: notBT("Specialist vascular procedure [UNVERIFIED-KNOWLEDGE]."),
  calc: [],
  sources: [["FDA", "VARITHENA (polidocanol injectable foam) — Boston Scientific (NDA205098), label effective 2026-10-07", CU_DM("dfd6b4a0-b0dc-11e2-9e96-0800200c9a66")], NEML_SRC],
  dose: { tagline: "Foam sclerotherapy for saphenous varicose veins — ≤ 5 mL per injection, ≤ 15 mL per session.",
    adult: [{ ind: "Saphenous varicose veins", text: "≤ 5 mL/injection; ≤ 15 mL/session." }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("pramocaine", {
  inn: "Pramocaine (pramoxine)", atc: "D04AB07", cls: "Topical anaesthetic (anti-itch)",
  linked: ["calamine", "lidocaine", "hydrocortisone"],
  forms: ["Cream or lotion 1% (OTC anti-itch) [FDA]."],
  moa: "Surface anaesthetic that blocks itch and pain nerve signals [UNVERIFIED-KNOWLEDGE].",
  pk: ["Topical [FDA]."],
  ind: { adult: ["Temporary relief of itching from minor skin irritation [FDA]."], paed: ["2 years and over [FDA]."] },
  adult: [["Itch", "Apply to the affected area no more than 3–4 times daily [FDA]."]],
  paed: { tiers: ["2 years and over: as adults [FDA].", "Under 2 years: ask a doctor [FDA]."], transition: "Same.", calcNote: "Topical — no calculator." },
  adj: { other: "External use only; keep out of eyes [FDA]." },
  tox: { human: "Not expected topically [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "Wash off [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Deep or puncture wounds, animal bites, serious burns [FDA]."],
  ae: { common: ["Local irritation [UNVERIFIED-KNOWLEDGE]."], serious: [] },
  monitor: ["See a doctor if worse, or lasting over 7 days, or recurring within a few days [FDA]."],
  local: notBT("Calamine is the NEML anti-itch application [BT-NEML]."),
  calc: [],
  sources: [["FDA", "Pramoxine HCl 1% itch-relief lotion — OTC monograph M017 (CeraVe Itch Relief), label effective 2026-05-12", CU_DM("13ce57d0-b1c5-4685-ad7d-a562d9d8fc86")], NEML_SRC],
  dose: { tagline: "OTC anti-itch anaesthetic — 1% up to 3–4 times daily, from 2 years.",
    adult: [{ ind: "Itch", text: "Apply up to 3–4 times daily." }],
    child: [{ ind: "≥ 2 years", text: "As adults." }] }
});


})();
/* Brands (PharmEasy India, MedEx Bangladesh), 2026-12-10 */
(function(){ const B = {"sulfacetamide":{"IN":[["Locula","East India Pharma Works Ltd","Locula 10% Bottle Of 10Ml Eye Drops"],["Optacid","Remington Life Sciences","Optacid 10 % Eye Drop 10 Ml"]],"BD":[["Optacid","Reman Drug Laboratories Ltd","20%"],["Optimide","Jayson Pharmaceutical Ltd","20%"],["Icid","Nipa Pharmaceuticals Ltd","20%"]],"src":["https://pharmeasy.in/online-medicine-order/locula-10-eye-drops-10ml-8735","https://pharmeasy.in/online-medicine-order/optacid-10-eye-drop-10-ml-3740368","https://medex.com.bd/brands/1272/optacid-20-eye-drop","https://medex.com.bd/brands/30497/optimide-20-eye-drop","https://medex.com.bd/brands/30498/icid-20-eye-drop"]},"polidocanol":{"IN":[["Asklerol","Samarth Life Sciences Pvt Ltd","Asklerol 3% Ampoule Of 2Ml Injection"],["Sclerol","Inizia Healthcare Private Limited","Sclerol 3% Injection 2Ml"]],"BD":[],"src":["https://pharmeasy.in/online-medicine-order/asklerol-3-injection-35567","https://pharmeasy.in/online-medicine-order/sclerol-3-inj-2ml-60421"]}};
  Object.entries(B).forEach(([id,b]) => { if (window.FDB && window.FDB[id] && !((window.FDB[id].brands||{}).IN||[]).length) window.FDB[id].brands = b; }); })();
