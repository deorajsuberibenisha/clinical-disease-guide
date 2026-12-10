/* Clinical Disease Guide — Drug monograph database, batch FX-48 (10 Dec 2026): tetryzoline, cetylpyridinium, benzethonium-chloride, chloroxylenol, undecylenic-acid.
   Remaining index drugs with current labels. Sources: FDA labels (DailyMed set IDs) unless tagged otherwise.
   Same rules as js/fdb-a2.js. Uses FDB_M from js/fdb-a2.js (must load after it). */
(function () { // FX-48 scope
const NEML_SRC = ["BT-NEML", "National Essential Medicines List 2025 — Ministry of Health, Bhutan", ""];
const ISMP_SRC = ["ISMP", "ISMP list of high-alert medications in acute care settings — ISMP/ECRI", "https://home.ecri.org/blogs/guidance-insights-tools/high-alert-medications-in-acute-care-settings"];
const CU_DM = id => "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=" + id;
const notBT = (alt) => ({ neml: "Not on the Bhutan NEML 2025 [BT-NEML]." + (alt ? " " + alt : ""), strengths: "Not available through the Bhutan formulary.", stg: "Not in Bhutan STG 2024 [BT-STG]." });
const LD = "Animal LD50: Not established in primary source. [NEP]";
const ADULT = { min_age_months: 216, max_age_months: null, min_weight_kg: null, max_weight_kg: null };
const pop = (a, b, w1, w2) => ({ min_age_months: a, max_age_months: b, min_weight_kg: w1, max_weight_kg: w2 });
const DM = (t, org, d, set) => ["FDA", t + " — " + org + ", DailyMed label " + d, "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=" + set];

FDB_M("tetryzoline", {
  inn: "Tetryzoline (tetrahydrozoline)", atc: "S01GA02", cls: "Imidazoline α-agonist decongestant (eye 0.05%)",
  linked: ["naphazoline", "oxymetazoline"],
  forms: ["Eye drops 0.05% (OTC) [FDA].", "Nasal drops 0.05–0.1% (some countries) [UNVERIFIED-KNOWLEDGE]."],
  moa: "Constricts conjunctival vessels via α-adrenoceptors [UNVERIFIED-KNOWLEDGE].",
  pk: ["Topical [FDA]."],
  ind: { adult: ["Redness from minor eye irritation [FDA]."], paed: ["Label gives no age limit; avoid in young children (CNS depression if swallowed) [UNVERIFIED-KNOWLEDGE]."] },
  adult: [["Red eye", "1–2 drops up to 4 times daily; stop after 72 h if not better [FDA]."]],
  paed: { tiers: ["Use with care; never by mouth [UNVERIFIED-KNOWLEDGE]."], transition: "Same.", calcNote: "Eye drops — no calculator." },
  adj: {},
  tox: { human: "Ingestion: bradycardia, hypotension, drowsiness, hypothermia, apnoea in children [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "Poison centre; supportive [FDA]." },
  contra: ["Ask a doctor if narrow-angle glaucoma [FDA]."],
  ae: { common: ["Temporary pupil dilation, stinging [FDA]."], serious: ["Rebound redness with overuse [FDA]", "Eye pain or vision change — stop [FDA]"] },
  monitor: ["Stop after 72 h if persisting [FDA]."],
  local: notBT(),
  calc: [],
  sources: [DM("Tetrahydrozoline HCl 0.05% redness-reliever eye drops (OTC Drug Facts)", "KC Pharmaceuticals", "2025-12", "e42cb1bf-b985-4a1b-9a9b-ac27c2a5d7be"), NEML_SRC],
  dose: { tagline: "OTC red-eye drop — 1–2 drops up to four times daily for ≤ 72 h; dangerous if swallowed by children.",
    adult: [{ ind: "Red eye", text: "1–2 drops ≤ QDS." }],
    child: [{ ind: "—", text: "Use with care." }] }
});

FDB_M("cetylpyridinium", {
  inn: "Cetylpyridinium chloride", atc: "R02AA06", cls: "Quaternary ammonium antiseptic (oral rinse, lozenges)",
  linked: ["chlorhexidine", "povidone-iodine"],
  forms: ["Oral rinse 0.05–0.07% (OTC) [FDA].", "Lozenges (with or without local anaesthetic) [UNVERIFIED-KNOWLEDGE]."],
  moa: "Cationic surfactant that disrupts microbial membranes [UNVERIFIED-KNOWLEDGE].",
  pk: ["Not swallowed [FDA]."],
  ind: { adult: ["Reduce infection risk in minor oral irritation; plaque/gingivitis rinses [FDA]."], paed: ["≥ 3 y [FDA]."] },
  adult: [["Oral rinse", "Rinse with ½ tablespoon for about 1 minute, spit out; up to 4 times daily [FDA]."]],
  paed: { tiers: ["≥ 3 y: as adults (spit out); < 3 y: ask a dentist or doctor [FDA]."], transition: "Same.", calcNote: "Topical — no calculator." },
  adj: {},
  tox: { human: "Large ingestion: nausea, vomiting [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "Poison centre [FDA]." },
  contra: ["—"],
  ae: { common: ["Tooth/tongue staining, taste change [UNVERIFIED-KNOWLEDGE]."], serious: ["See doctor if sore mouth persists 7 days, swelling, rash, fever [FDA]"] },
  monitor: ["—"],
  local: notBT(),
  calc: [],
  sources: [DM("CORINZ (cetylpyridinium chloride 0.05%) oral rinse (OTC Drug Facts)", "Sage Products", "2026-11", "685b6023-89c4-417e-af2d-52e831855da1"), NEML_SRC],
  dose: { tagline: "Antiseptic mouthwash — rinse with ½ tablespoon for 1 min, spit, up to 4 times daily (≥ 3 y).",
    adult: [{ ind: "Mouth rinse", text: "Rinse 1 min ≤ QDS." }],
    child: [{ ind: "≥ 3 y", text: "As adults." }] }
});

FDB_M("benzethonium-chloride", {
  inn: "Benzethonium chloride", atc: "D08AJ08", cls: "Quaternary ammonium antiseptic",
  linked: ["chlorhexidine", "benzalkonium"],
  forms: ["Hand-sanitising wipes/foams 0.1–0.2%; first-aid sprays and liquid bandages (OTC) [FDA]."],
  moa: "Cationic surfactant antimicrobial [UNVERIFIED-KNOWLEDGE].",
  pk: ["Topical [FDA]."],
  ind: { adult: ["Hand sanitising; minor cuts (first-aid products) [FDA]."], paed: ["Adult supervision [UNVERIFIED-KNOWLEDGE]."] },
  adult: [["Hand wipe (0.13%)", "Rub thoroughly over all hand surfaces; allow to dry [FDA]."]],
  paed: { tiers: ["Supervise; keep from mouth and eyes [FDA]."], transition: "Same.", calcNote: "Topical — no calculator." },
  adj: {},
  tox: { human: "Ingestion: GI irritation; concentrated quats are corrosive [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "Poison centre [FDA]." },
  contra: ["Eyes [FDA]."],
  ae: { common: ["Skin irritation or redness [FDA]."], serious: ["—"] },
  monitor: ["—"],
  local: notBT(),
  calc: [],
  sources: [DM("Antibacterial hand wipes (benzethonium chloride 0.13%) — OTC Drug Facts", "Global Import Sales", "2026-06", "325a5a06-83ce-4649-86be-36f5c9735ca5"), NEML_SRC],
  dose: { tagline: "Quaternary ammonium skin antiseptic in hand wipes and first-aid products — rub over hands until dry.",
    adult: [{ ind: "Hands", text: "Rub in, air dry." }],
    child: [{ ind: "—", text: "Supervise." }] }
});

FDB_M("chloroxylenol", {
  inn: "Chloroxylenol (PCMX)", atc: "D08AE05", cls: "Phenolic skin antiseptic",
  linked: ["chlorhexidine", "povidone-iodine"],
  forms: ["Skin cleanser 3% (OTC/health-care); antiseptic liquids (e.g. 4.8%) [FDA]."],
  moa: "Disrupts bacterial cell walls (phenolic) [UNVERIFIED-KNOWLEDGE].",
  pk: ["Topical [FDA]."],
  ind: { adult: ["Decrease bacteria on the skin (wash, pre-op scrub) [FDA]."], paed: ["Supervised use [UNVERIFIED-KNOWLEDGE]."] },
  adult: [["Skin antisepsis (3%)", "Do not dilute; scrub 30 seconds; wipe; repeat [FDA]."]],
  paed: { tiers: ["Supervised; avoid mucosa [FDA]."], transition: "Same.", calcNote: "Topical — no calculator." },
  adj: {},
  tox: { human: "Ingestion of concentrated solution: CNS depression, mucosal burns [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "Poison centre [FDA]." },
  contra: ["Allergy to ingredients [FDA].", "Eyes, mouth [FDA]."],
  ae: { common: ["Irritation, rash, contact allergy [FDA]."], serious: ["—"] },
  monitor: ["—"],
  local: notBT(),
  calc: [],
  sources: [DM("PURKLENZ (chloroxylenol 3%) antiseptic skin cleanser — OTC Drug Facts", "PurKlenz Formulations", "2026-11", "9f1223a8-a256-46f0-b01d-01b32ca09d48"), NEML_SRC],
  dose: { tagline: "Phenolic skin antiseptic (3%) — undiluted 30-second scrub.",
    adult: [{ ind: "Skin", text: "30-s scrub." }],
    child: [{ ind: "—", text: "Supervised." }] }
});

FDB_M("undecylenic-acid", {
  inn: "Undecylenic acid", atc: "D01AE04", cls: "Fatty-acid topical antifungal",
  linked: ["terbinafine", "clotrimazole", "ciclopirox"],
  forms: ["Nail liquid/pen 25%; creams, powders (often with zinc undecylenate) [FDA]."],
  moa: "Fungistatic fatty acid [UNVERIFIED-KNOWLEDGE].",
  pk: ["Topical [FDA]."],
  ind: { adult: ["Athlete's foot, ringworm; appearance of fungal nails [FDA]."], paed: ["Adult supervision [UNVERIFIED-KNOWLEDGE]."] },
  adult: [["Nail (25% pen)", "Thin layer to clean dry nail twice (let dry), cover with patch 6–8 h; nightly for 3–6 months [FDA]."], ["Skin", "Apply twice daily for 4 weeks (tinea pedis) [UNVERIFIED-KNOWLEDGE]."]],
  paed: { tiers: ["Supervised [UNVERIFIED-KNOWLEDGE]."], transition: "Same.", calcNote: "Topical — no calculator." },
  adj: {},
  tox: { human: "—", animal: LD, manage: "—" },
  contra: ["Damaged skin (cuts, eczema, sunburn) [FDA].", "Allergy to ingredients [FDA]."],
  ae: { common: ["Local irritation [UNVERIFIED-KNOWLEDGE]."], serious: ["—"] },
  monitor: ["Prescription antifungal if no response [FDA]."],
  local: notBT(),
  calc: [],
  sources: [DM("Undecylenic acid 25% nail antifungal pen — OTC Drug Facts", "Heartland Cloud", "2026-11", "4f4166e2-ac27-4ba9-935b-79bddc94653d"), NEML_SRC],
  dose: { tagline: "OTC fatty-acid antifungal for skin and nail fungus — nail pen 25% nightly for 3–6 months.",
    adult: [{ ind: "Nail/skin fungus", text: "Nightly 3–6 mo (nail)." }],
    child: [{ ind: "—", text: "Supervised." }] }
});


})();
/* Brands (PharmEasy India, MedEx Bangladesh), 2026-12-10 */
(function(){ const B = {"tetryzoline":{"IN":[["Vasozine","Sunways (india) Pvt Ltd","Vasozine Eye Drops 10Ml"]],"BD":[],"src":["https://pharmeasy.in/online-medicine-order/vasozine-eye-drops-10ml-66095"]},"chloroxylenol":{"IN":[],"BD":[["Dettol","Reckitt & Benckiser Ltd","4.8% w/v"],["Dextol","Pharmik Laboratories Ltd","4.8% w/v"]],"src":["https://medex.com.bd/brands/13112/dettol-03-03-cream","https://medex.com.bd/brands/37720/dextol-48-w-liquid"]}};
  Object.entries(B).forEach(([id,b]) => { if (window.FDB && window.FDB[id] && !((window.FDB[id].brands||{}).IN||[]).length) window.FDB[id].brands = b; }); })();
