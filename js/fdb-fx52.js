/* Clinical Disease Guide — Drug monograph database, batch FX-52 (10 Dec 2026): bacitracin, benzalkonium, stannous-fluoride, sodium-monofluorophosphate, octinoxate.
   Remaining index drugs with current labels. Sources: FDA labels (DailyMed set IDs) unless tagged otherwise.
   Same rules as js/fdb-a2.js. Uses FDB_M from js/fdb-a2.js (must load after it). */
(function () { // FX-52 scope
const NEML_SRC = ["BT-NEML", "National Essential Medicines List 2025 — Ministry of Health, Bhutan", ""];
const ISMP_SRC = ["ISMP", "ISMP list of high-alert medications in acute care settings — ISMP/ECRI", "https://home.ecri.org/blogs/guidance-insights-tools/high-alert-medications-in-acute-care-settings"];
const CU_DM = id => "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=" + id;
const notBT = (alt) => ({ neml: "Not on the Bhutan NEML 2025 [BT-NEML]." + (alt ? " " + alt : ""), strengths: "Not available through the Bhutan formulary.", stg: "Not in Bhutan STG 2024 [BT-STG]." });
const LD = "Animal LD50: Not established in primary source. [NEP]";
const ADULT = { min_age_months: 216, max_age_months: null, min_weight_kg: null, max_weight_kg: null };
const pop = (a, b, w1, w2) => ({ min_age_months: a, max_age_months: b, min_weight_kg: w1, max_weight_kg: w2 });
const DM = (t, org, d, set) => ["FDA", t + " — " + org + ", DailyMed label " + d, "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=" + set];

FDB_M("bacitracin", {
  inn: "Bacitracin", atc: "D06AX05", cls: "Polypeptide antibiotic (topical; injection discontinued)",
  linked: ["neomycin", "mupirocin", "colistin"],
  forms: ["Ointment (zinc) 500 units/g (OTC) [FDA].", "Ophthalmic ointment 500 units/g (Rx) [UNVERIFIED-KNOWLEDGE].", "IM injection — FDA requested removal 2020 (nephrotoxicity) [UNVERIFIED-KNOWLEDGE]."],
  moa: "Inhibits bacterial cell-wall synthesis (Gram-positive) [UNVERIFIED-KNOWLEDGE].",
  pk: ["Negligible absorption from intact skin [UNVERIFIED-KNOWLEDGE]."],
  ind: { adult: ["First aid to help prevent infection in minor cuts, scrapes and burns [FDA]."], paed: ["Same [FDA]."] },
  adult: [["Minor wounds", "Clean; apply a fingertip amount 1–3 times daily; may cover; ≤ 1 week unless a doctor directs [FDA]."]],
  paed: { tiers: ["As adults [FDA]."], transition: "Same.", calcNote: "Topical — no calculator." },
  adj: {},
  tox: { human: "Systemic/parenteral: nephrotoxicity [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "Poison centre if swallowed [FDA]." },
  contra: ["Eyes (skin ointment) [FDA].", "Large body areas [FDA].", "Allergy to ingredients [FDA]."],
  ae: { common: ["Contact dermatitis [UNVERIFIED-KNOWLEDGE]."], serious: ["Anaphylaxis (rare, topical) [UNVERIFIED-KNOWLEDGE]"] },
  monitor: ["Stop if rash or no improvement [FDA]."],
  local: notBT(),
  calc: [],
  sources: [DM("Bacitracin Zinc Ointment USP 500 units/g — OTC Drug Facts", "Preferred Pharmaceuticals", "2026-07", "e094566b-3b80-45ac-be73-54c798bbb763"), NEML_SRC],
  dose: { tagline: "First-aid antibiotic ointment (500 units/g) — thin layer 1–3 times daily for up to a week.",
    adult: [{ ind: "Minor wounds", text: "1–3 times daily ≤ 7 d." }],
    child: [{ ind: "Minor wounds", text: "As adults." }] }
});

FDB_M("benzalkonium", {
  inn: "Benzalkonium chloride", atc: "D08AJ01", cls: "Quaternary ammonium antiseptic / preservative",
  linked: ["benzethonium-chloride", "chlorhexidine", "cetylpyridinium"],
  forms: ["Alcohol-free hand sanitiser 0.1–0.13%; antiseptic wipes/sprays (OTC) [FDA].", "Preservative in many eye drops [UNVERIFIED-KNOWLEDGE]."],
  moa: "Cationic surfactant that disrupts membranes [UNVERIFIED-KNOWLEDGE].",
  pk: ["Topical [FDA]."],
  ind: { adult: ["Decrease bacteria on skin [FDA]."], paed: ["Supervise children [FDA]."] },
  adult: [["Hand antisepsis (0.13%)", "Massage liberally into skin until absorbed [FDA]."]],
  paed: { tiers: ["Supervised use [FDA]."], transition: "Same.", calcNote: "Topical — no calculator." },
  adj: {},
  tox: { human: "Concentrated solutions corrosive if swallowed [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "Poison centre [FDA]." },
  contra: ["Eyes (skin product) [FDA]."],
  ae: { common: ["Skin irritation [FDA]."], serious: ["Corneal toxicity with chronic preserved eye drops [UNVERIFIED-KNOWLEDGE]", "Bronchospasm with preserved nebuliser solutions [UNVERIFIED-KNOWLEDGE]"] },
  monitor: ["—"],
  local: notBT(),
  calc: [],
  sources: [DM("safeHands Hand Sanitizer (benzalkonium chloride 0.13%) — OTC Drug Facts", "safeHands Distribution NE", "2026-12", "0e7af9f7-80a1-4347-89c4-7d9c8b55d65d"), NEML_SRC],
  dose: { tagline: "Alcohol-free skin antiseptic and common eye-drop preservative — rub in until absorbed.",
    adult: [{ ind: "Skin", text: "Rub in." }],
    child: [{ ind: "Skin", text: "Supervised." }] }
});

FDB_M("stannous-fluoride", {
  inn: "Stannous fluoride", atc: "A01AA04", cls: "Fluoride (anticaries, antigingivitis, antisensitivity)",
  linked: ["sodium-fluoride", "sodium-monofluorophosphate"],
  forms: ["Toothpaste 0.454% (0.15% fluoride ion) (OTC) [FDA].", "Gel 0.4% (Rx/OTC) [UNVERIFIED-KNOWLEDGE]."],
  moa: "Fluoride remineralises enamel; tin is antibacterial and occludes dentine tubules [UNVERIFIED-KNOWLEDGE].",
  pk: ["Do not swallow [FDA]."],
  ind: { adult: ["Prevent cavities and gingivitis; reduce tooth sensitivity [FDA]."], paed: ["≥ 12 y; under 12 ask a dentist [FDA]."] },
  adult: [["Toothpaste", "Brush ≥ 1 min twice daily with a 1-inch strip; do not swallow [FDA]."]],
  paed: { tiers: ["≥ 12 y: as adults; < 12 y: ask a dentist [FDA]."], transition: "Same.", calcNote: "Dental — no calculator." },
  adj: {},
  tox: { human: "Swallowed fluoride: nausea, vomiting; large amounts hypocalcaemia [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "Poison centre; milk/calcium [UNVERIFIED-KNOWLEDGE]." },
  contra: ["—"],
  ae: { common: ["Tooth staining (tin) [UNVERIFIED-KNOWLEDGE]."], serious: ["See a dentist: pain persisting 4 weeks; bleeding gums > 2 weeks; loose teeth [FDA]"] },
  monitor: ["—"],
  local: notBT(),
  calc: [],
  sources: [DM("Crest Sensitivity Relief (stannous fluoride 0.454%) toothpaste — OTC Drug Facts", "Procter & Gamble", "2026-09", "5ed296e8-cf92-2a1e-e063-6394a90a578e"), NEML_SRC],
  dose: { tagline: "Fluoride toothpaste for cavities, gingivitis and sensitivity — brush twice daily, do not swallow (≥ 12 y).",
    adult: [{ ind: "Teeth", text: "Brush BD." }],
    child: [{ ind: "≥ 12 y", text: "As adults." }] }
});

FDB_M("sodium-monofluorophosphate", {
  inn: "Sodium monofluorophosphate", atc: "A01AA02", cls: "Fluoride (anticaries toothpaste)",
  linked: ["sodium-fluoride", "stannous-fluoride"],
  forms: ["Toothpaste 0.76% (0.12–0.15% fluoride ion) (OTC) [FDA]."],
  moa: "Releases fluoride that strengthens enamel [UNVERIFIED-KNOWLEDGE].",
  pk: ["Do not swallow [FDA]."],
  ind: { adult: ["Help protect against cavities [FDA]."], paed: ["≥ 2 y [FDA]."] },
  adult: [["Toothpaste", "Brush after each meal or at least twice daily [FDA]."]],
  paed: { tiers: ["2–6 y: pea-sized amount, supervised [FDA].", "< 2 y: ask a dentist or doctor [FDA]."], transition: "Same.", calcNote: "Dental — no calculator." },
  adj: {},
  tox: { human: "Swallowed fluoride: GI upset; dental fluorosis with chronic swallowing in children [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "Poison centre [FDA]." },
  contra: ["—"],
  ae: { common: ["—"], serious: ["—"] },
  monitor: ["—"],
  local: notBT(),
  calc: [],
  sources: [DM("Colgate Optic White (sodium monofluorophosphate 0.76%) toothpaste — OTC Drug Facts", "Colgate-Palmolive", "2026-10", "468621fe-8ab5-4c55-b771-39b64c04962a"), NEML_SRC],
  dose: { tagline: "Fluoride toothpaste — brush at least twice daily; pea-sized amount for 2–6 y.",
    adult: [{ ind: "Teeth", text: "Brush ≥ BD." }],
    child: [{ ind: "2–6 y", text: "Pea-sized, supervised." }] }
});

FDB_M("octinoxate", {
  inn: "Octinoxate (octyl methoxycinnamate)", atc: "D02BA02", cls: "UVB sunscreen filter",
  linked: ["sulfur"],
  forms: ["In sunscreens and lip balms, typically 2.5–7.5% (with zinc oxide or other filters) (OTC) [FDA]."],
  moa: "Absorbs UVB [UNVERIFIED-KNOWLEDGE].",
  pk: ["Systemic absorption measurable after heavy use [UNVERIFIED-KNOWLEDGE]."],
  ind: { adult: ["Help prevent sunburn [FDA]."], paed: ["≥ 6 months; under 6 months ask a doctor [FDA]."] },
  adult: [["Sunburn prevention", "Apply liberally 15 min before sun; reapply at least every 2 h; water-resistant product if swimming/sweating [FDA]."]],
  paed: { tiers: ["≥ 6 months as adults [FDA]."], transition: "Same.", calcNote: "Topical — no calculator." },
  adj: {},
  tox: { human: "—", animal: LD, manage: "Poison centre if swallowed [FDA]." },
  contra: ["Damaged or broken skin [FDA]."],
  ae: { common: ["Rash [FDA]."], serious: ["—"] },
  monitor: ["—"],
  local: notBT(),
  calc: [],
  sources: [DM("Lip balm SPF (octinoxate 2.5% + zinc oxide 3.92%) — OTC Drug Facts", "Bel Star S.A.", "2026-11", "618166ff-3e76-5a7d-e063-6294a90a855d"), NEML_SRC],
  dose: { tagline: "UVB sunscreen filter — apply 15 min before sun and reapply every 2 h; prevents sunburn only.",
    adult: [{ ind: "Sun", text: "Reapply q2h." }],
    child: [{ ind: "≥ 6 mo", text: "As adults." }] }
});


})();
/* Brands (PharmEasy India, MedEx Bangladesh), 2026-12-10 */
(function(){ const B = {"benzalkonium":{"IN":[],"BD":[["Kovlon","Kemiko Pharmaceuticals Ltd","1%"]],"src":["https://medex.com.bd/brands/28955/kovlon-1-hand-rub"]}};
  Object.entries(B).forEach(([id,b]) => { if (window.FDB && window.FDB[id] && !((window.FDB[id].brands||{}).IN||[]).length) window.FDB[id].brands = b; }); })();
