/* Clinical Disease Guide — Drug monograph database, batch CU-37 (10 Dec 2026): parecoxib, capsaicin, hydrogen peroxide, tolnaftate, pholcodine.
   Common non-US drugs: UK SmPCs (eMC); pholcodine market withdrawal from MHRA Drug Safety Update.
   Same rules as js/fdb-a2.js. Uses FDB_M from js/fdb-a2.js (must load after it). */
(function () { // CU-37 scope
const NEML_SRC = ["BT-NEML", "National Essential Medicines List 2025 — Ministry of Health, Bhutan", ""];
const EMC = id => "https://www.medicines.org.uk/emc/product/" + id + "/smpc";
const notBT = (alt) => ({ neml: "Not on the Bhutan NEML 2025 [BT-NEML]." + (alt ? " " + alt : ""), strengths: "Not available through the Bhutan formulary.", stg: "Not in Bhutan STG 2024 [BT-STG]." });
const LD = "Animal LD50: Not established in primary source. [NEP]";
const ADULT = { min_age_months: 216, max_age_months: null, min_weight_kg: null, max_weight_kg: null };
const pop = (a, b, w1, w2) => ({ min_age_months: a, max_age_months: b, min_weight_kg: w1, max_weight_kg: w2 });

FDB_M("parecoxib", {
  inn: "Parecoxib", atc: "M01AH04", cls: "Injectable COX-2 selective NSAID (prodrug of valdecoxib)", risk: "Standard",
  linked: ["celecoxib", "ketorolac", "diclofenac", "ibuprofen"],
  forms: ["Powder for injection 40 mg (Dynastat) [UK-SmPC]."],
  moa: "Converted to valdecoxib, a selective COX-2 inhibitor [UK-SmPC].",
  pk: ["Valdecoxib is not removed by haemodialysis [UK-SmPC].", "Limited experience beyond 3 days [UK-SmPC]."],
  ind: { adult: ["Short-term treatment of postoperative pain [UK-SmPC]."], paed: ["Adults only [UK-SmPC]."] },
  adult: [["Postoperative pain", "40 mg IV or IM, then 20–40 mg every 6–12 h as needed; max 80 mg/day [UK-SmPC]."], ["Elderly < 50 kg", "Start half dose; max 40 mg/day [UK-SmPC]."], ["Moderate hepatic impairment", "Half dose; max 40 mg/day [UK-SmPC]."], ["Severe renal impairment (CrCl < 30)", "Start at 20 mg; monitor kidney function [UK-SmPC]."]],
  paed: { tiers: ["Not for children [UK-SmPC]."], transition: "Adults.", calcNote: "Fixed." },
  adj: { renal: "CrCl < 30 or fluid retention: start 20 mg; monitor [UK-SmPC].", hepatic: "Child-Pugh 7–9: half dose, max 40 mg/day; ≥ 10: contraindicated [UK-SmPC].", other: "Shortest time, lowest dose — CV risk rises with dose and duration [UK-SmPC]." },
  tox: { human: "As adverse effects at usual doses [UK-SmPC].", animal: LD, manage: "Supportive; no antidote; dialysis not useful [UK-SmPC]." },
  contra: ["Hypersensitivity; serious drug allergy history (SJS, DRESS, TEN, erythema multiforme); sulfonamide allergy [UK-SmPC].", "Active peptic ulcer or GI bleeding; inflammatory bowel disease [UK-SmPC].", "Asthma, polyps, angioedema or urticaria after aspirin/NSAIDs [UK-SmPC].", "Third trimester and breastfeeding [UK-SmPC].", "Severe hepatic impairment [UK-SmPC].", "Heart failure NYHA II–IV; pain after CABG; established ischaemic heart, peripheral arterial or cerebrovascular disease [UK-SmPC]."],
  ae: { common: ["Nausea (most common) [UK-SmPC]."], serious: ["Myocardial infarction, severe hypotension [UK-SmPC]", "Anaphylaxis, angioedema, severe skin reactions [UK-SmPC]", "After CABG: thrombosis, wound infection [UK-SmPC]"] },
  monitor: ["Renal function in at-risk patients; blood pressure [UK-SmPC]."],
  local: notBT("Ketorolac/diclofenac injection per local formulary."),
  calc: [
    { drug: "parecoxib", indication_id: "adult", label: "Postoperative pain — 40 mg IV/IM, then 20–40 mg 6–12-hourly (max 80 mg/day)", route: "IV", population: ADULT,
      basis: "fixed", dose: { value: 40, unit: "mg", per: "dose" }, interval_h: 12, caps: { max_single: 40, max_daily: 80, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "vial", strength: 40, unit: "mg" }], rounding: "Whole vial (40 mg) or half (20 mg)",
      renal: [{ crcl_min: 0, crcl_max: 29.999, action: "reduce_dose", set_value: 20, note: "CrCl < 30: start at 20 mg; monitor kidney function" }],
      flags: ["Repeat 20–40 mg every 6–12 h", "Elderly < 50 kg or moderate liver disease: half dose, max 40 mg/day", "IV or IM"], sources: ["UK-SmPC"] }
  ],
  sources: [["UK-SmPC", "Dynastat (parecoxib) 40 mg powder and solvent for injection — SmPC, eMC product 8118, revised Dec 2025", EMC(8118)], NEML_SRC],
  dose: { tagline: "Injectable COX-2 inhibitor for postoperative pain — 40 mg, then 20–40 mg 6–12-hourly, max 80 mg/day.",
    adult: [{ ind: "Postoperative pain", text: "40 mg IV/IM; then 20–40 mg; max 80 mg/day.", calc: ["adult"] }],
    child: [{ ind: "—", text: "Not for children." }] }
});

FDB_M("capsaicin", {
  inn: "Capsaicin", atc: "M02AB01", cls: "TRPV1 agonist (topical)", risk: "Standard",
  linked: ["lidocaine", "pregabalin", "gabapentin", "amitriptyline"],
  forms: ["Cutaneous patch 8% (179 mg, 14 × 20 cm; Qutenza) [UK-SmPC].", "Cream 0.025–0.075% in many countries [UNVERIFIED-KNOWLEDGE]."],
  moa: "Activates TRPV1, then de-functions nociceptive skin nerve fibres [UNVERIFIED-KNOWLEDGE].",
  pk: ["Effect lasts weeks; repeat no sooner than 60 days [UK-SmPC]."],
  ind: { adult: ["Peripheral neuropathic pain, alone or with other analgesics (8% patch) [UK-SmPC]."], paed: ["Adults only (8% patch) [UK-SmPC]."] },
  adult: [["8% patch", "Up to 4 patches on the most painful marked area of intact, dry skin; 30 min on the feet, 60 min elsewhere [UK-SmPC]."], ["Who applies", "Physician or supervised health professional; gloves; pre-treat with topical anaesthetic or oral analgesic [UK-SmPC]."], ["Repeat", "Every 90 days if pain returns; minimum 60 days apart; reassess after 3 treatments [UK-SmPC]."]],
  paed: { tiers: ["Not for children (8% patch) [UK-SmPC]."], transition: "Adults.", calcNote: "Topical — no calculator." },
  adj: { other: "Blood pressure rises ~8 mmHg during treatment — monitor; care in unstable cardiovascular disease [UK-SmPC]." },
  tox: { human: "Severe application-site pain, redness, itch [UK-SmPC].", animal: LD, manage: "Remove patch; cleansing gel 1 min; wipe; wash with soap and water; no antidote [UK-SmPC]." },
  contra: ["Hypersensitivity [UK-SmPC]."],
  ae: { common: ["Application-site burning, pain, redness, itch [UNVERIFIED-KNOWLEDGE]."], serious: ["Transient hypertension during application [UK-SmPC]", "Burns or severe pain (rare) [UNVERIFIED-KNOWLEDGE]"] },
  monitor: ["Blood pressure during the procedure [UK-SmPC]."],
  local: notBT("Amitriptyline / gabapentin for neuropathic pain per NEML."),
  calc: [],
  sources: [["UK-SmPC", "Qutenza (capsaicin) 179 mg cutaneous patch — SmPC, eMC product 573, revised 17 Mar 2026", EMC(573)], NEML_SRC],
  dose: { tagline: "High-strength capsaicin patch for neuropathic pain — up to 4 patches for 30–60 min, clinic-applied, every 90 days.",
    adult: [{ ind: "Neuropathic pain", text: "≤ 4 patches; 30 min feet, 60 min elsewhere." }],
    child: [{ ind: "—", text: "Not for children." }] }
});

FDB_M("hydrogen-peroxide", {
  inn: "Hydrogen peroxide", atc: "D08AX01", cls: "Oxidising antiseptic", risk: "Standard",
  linked: ["povidone-iodine", "mupirocin", "fusidic-acid", "chlorhexidine"],
  forms: ["Cream 1% (Crystacide) [UK-SmPC].", "Solution 3% (10 volume) and 6% [UNVERIFIED-KNOWLEDGE]."],
  moa: "Releases oxygen, which kills bacteria [UNVERIFIED-KNOWLEDGE].",
  pk: ["Leaves a dry film on the skin that washes off [UK-SmPC]."],
  ind: { adult: ["Superficial primary and secondary skin infections caused by sensitive organisms (1% cream) [UK-SmPC]."], paed: ["As adults [UK-SmPC]."] },
  adult: [["1% cream", "Apply 2–3 times daily to infected skin; max 3 weeks [UK-SmPC]."]],
  paed: { tiers: ["As adults [UK-SmPC]."], transition: "As adults.", calcNote: "Topical — no calculator." },
  adj: { other: "Never irrigate closed body cavities or deep wounds under pressure — gas embolism [UNVERIFIED-KNOWLEDGE]." },
  tox: { human: "Topical overdose not applicable [UK-SmPC]. Swallowed concentrated solutions: mouth and gut burns, gas embolism [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "Supportive; urgent advice for concentrated ingestion [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Hypersensitivity [UK-SmPC]."],
  ae: { common: ["Local stinging, skin whitening [UNVERIFIED-KNOWLEDGE]."], serious: ["Gas embolism with cavity or deep-wound irrigation [UNVERIFIED-KNOWLEDGE]"] },
  monitor: ["Review if not better [UNVERIFIED-KNOWLEDGE]."],
  local: notBT("Povidone-iodine / chlorhexidine for wound cleaning."),
  calc: [],
  sources: [["UK-SmPC", "Crystacide 1% w/w cream — SmPC, eMC product 100189, revised 24 Jan 2025", EMC(100189)], NEML_SRC],
  dose: { tagline: "Antiseptic — 1% cream 2–3 times daily on superficial skin infection, up to 3 weeks.",
    adult: [{ ind: "Skin infection", text: "1% cream 2–3 times daily; ≤ 3 weeks." }],
    child: [{ ind: "All ages", text: "As adults." }] }
});

FDB_M("tolnaftate", {
  inn: "Tolnaftate", atc: "D01AE18", cls: "Topical thiocarbamate antifungal", risk: "Standard",
  linked: ["clotrimazole", "miconazole", "terbinafine"],
  forms: ["Cream 1% (UK product also contains benzalkonium 0.2%) [UK-SmPC].", "Powder and spray 1% [UNVERIFIED-KNOWLEDGE]."],
  moa: "Inhibits fungal squalene epoxidase [UNVERIFIED-KNOWLEDGE].",
  pk: ["Minimal absorption [UNVERIFIED-KNOWLEDGE]."],
  ind: { adult: ["Treatment and prevention of athlete's foot; tinea cruris [UK-SmPC]."], paed: ["Children as adults [UK-SmPC]."] },
  adult: [["Tinea pedis / cruris", "Apply morning and night; continue ≥ 1 week after clearing [UK-SmPC]."]],
  paed: { tiers: ["As adults [UK-SmPC].", "Age: from 2 years (Harriet Lane)"], transition: "As adults.", calcNote: "Topical — no calculator." },
  adj: { other: "Not effective for nail or scalp infection [UNVERIFIED-KNOWLEDGE]." },
  tox: { human: "Not applicable [UK-SmPC].", animal: LD, manage: "—" },
  contra: ["Hypersensitivity to any ingredient [UK-SmPC]."],
  ae: { common: ["Occasional skin irritation [UK-SmPC]."], serious: ["Hypersensitivity, contact dermatitis [UK-SmPC]"] },
  monitor: ["See a doctor if not better in 2–4 weeks [UNVERIFIED-KNOWLEDGE]."],
  local: notBT("Clotrimazole / miconazole cream per NEML."),
  calc: [],
  sources: [["Harriet Lane", "The Harriet Lane Handbook, 23rd ed. (Johns Hopkins Hospital; Elsevier 2023) — Chapter 30 Formulary and Chapter 31 Drugs in Kidney Failure; children's doses checked Dec 2026", ""], ["UK-SmPC", "Athlete's foot cream (tolnaftate 1% + benzalkonium) — SmPC, eMC product 12002, revised 30 Sep 2022", EMC(12002)], NEML_SRC],
  dose: { tagline: "Antifungal cream for athlete's foot — twice daily until 1 week after clearing.",
    adult: [{ ind: "Tinea pedis/cruris", text: "Twice daily." }],
    child: [{ ind: "All ages", text: "As adults." }, { ind: "Age limit", text: "From 2 years (Harriet Lane)." }] }
});

FDB_M("pholcodine", {
  inn: "Pholcodine", atc: "R05DA08", cls: "Opioid cough suppressant", risk: "Standard",
  linked: ["dextromethorphan", "codeine"],
  forms: ["Oral solution 5 mg/5 mL [UK-SmPC].", "Withdrawn from the UK market March 2023 [MHRA]."],
  moa: "Central cough suppression [UNVERIFIED-KNOWLEDGE].",
  pk: ["Exposure linked to anaphylaxis to neuromuscular blockers, especially in the past 12 months [MHRA]."],
  ind: { adult: ["Acute dry cough with upper respiratory infection (historic label) [UK-SmPC]."], paed: ["Over 12 years only [UK-SmPC]."] },
  adult: [["Dry cough (where still sold)", "5–10 mg (5–10 mL) three or four times daily; max 4 doses in 24 h [UK-SmPC]."], ["UK status", "Withdrawn 2023: benefits do not outweigh anaphylaxis risk with anaesthetic NMBAs — use alternatives [MHRA]."], ["Before anaesthesia", "Ask about pholcodine use in the past 12 months [MHRA]."]],
  paed: { tiers: ["Under 12: do not give [UK-SmPC]."], transition: "Adult dose from 12.", calcNote: "Fixed." },
  adj: { hepatic: "Contraindicated in liver failure [UK-SmPC].", other: "Not with MAOIs or within 2 weeks [UK-SmPC]." },
  tox: { human: "Respiratory depression, nausea, drowsiness, restlessness, excitement, ataxia; worse with alcohol [UK-SmPC].", animal: LD, manage: "Supportive; naloxone (child 0.01 mg/kg) in severe cases; activated charcoal 1 g/kg if > 4 mg/kg within 1 h [UK-SmPC]." },
  contra: ["Liver failure [UK-SmPC].", "Respiratory failure or risk; asthma attack; chronic bronchitis, COPD, bronchiolitis, bronchiectasis [UK-SmPC].", "MAOIs within 2 weeks [UK-SmPC].", "Children under 12 [UK-SmPC]."],
  ae: { common: ["Drowsiness, dizziness, constipation, nausea [UK-SmPC]."], serious: ["Anaphylaxis [UK-SmPC]", "Perioperative anaphylaxis to NMBAs [MHRA]", "Sputum retention [UK-SmPC]"] },
  monitor: ["Record use before general anaesthesia [MHRA]."],
  local: notBT("Prefer honey/simple linctus; dextromethorphan where available."),
  calc: [
    { drug: "pholcodine", indication_id: "adult", label: "Dry cough (≥ 12 y) — 5–10 mg 3–4 times daily (max 4 doses/24 h)", route: "PO", population: pop(144, null, null, null),
      basis: "fixed", dose: { value: 5, value_max: 10, unit: "mg", per: "dose" }, interval_h: 6, caps: { max_single: 10, max_daily: 40, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "oral solution", strength: 1, unit: "mg/mL" }], rounding: "5–10 mL",
      flags: ["Withdrawn in UK 2023 (NMBA anaphylaxis)", "Not under 12", "Not with MAOIs"], sources: ["UK-SmPC", "MHRA"] }
  ],
  sources: [["UK-SmPC", "Pholcodine 5 mg/5 mL oral solution (Covonia Dry Cough) — SmPC, eMC product 3025, revised 5 May 2021", EMC(3025)], ["MHRA", "Pholcodine-containing cough and cold medicines: withdrawal from UK market — MHRA Drug Safety Update, 23 Mar 2023", "https://www.gov.uk/drug-safety-update/pholcodine-containing-cough-and-cold-medicines-withdrawal-from-uk-market-as-a-precautionary-measure"], NEML_SRC],
  dose: { tagline: "Opioid cough suppressant, withdrawn in the UK (2023) for anaesthetic anaphylaxis risk — 5–10 mg up to 4 times daily where still sold.",
    cautionTitle: "Withdrawn in the UK",
    caution: "Pholcodine-containing cough and cold medicines are being withdrawn from the UK market as a precaution following a review which found that their benefits do not outweigh the increased risk of the very rare event of anaphylaxis to neuromuscular blocking agents (NMBAs) used in general anaesthesia [MHRA].",
    adult: [{ ind: "Dry cough", text: "5–10 mg 3–4 times daily.", calc: ["adult"] }],
    child: [{ ind: "≥ 12 y", text: "As adults.", calc: ["adult"] }, { ind: "< 12 y", text: "Do not give." }] }
});

})();
/* Brands (PharmEasy India, MedEx Bangladesh), 2026-12-09 */
(function(){ const B = {"parecoxib":{"IN":[],"BD":[["Parix","Eskayef Pharmaceuticals Ltd","40 mg/vial"],["Coxpar","Incepta Pharmaceuticals Ltd","40 mg/vial"],["Paroxib","The IBN SINA Pharmaceutical PLC","40 mg/vial"]],"src":["https://medex.com.bd/brands/29456/parix-40-mg-imiv-injection","https://medex.com.bd/brands/29457/coxpar-40-mg-imiv-injection","https://medex.com.bd/brands/38395/paroxib-40-mg-imiv-injection"]},"capsaicin":{"IN":[],"BD":[["Ostocin","General Pharmaceuticals Ltd","0.025% w/w"],["Topicacin","Incepta Pharmaceuticals Ltd","0.025% w/w"]],"src":["https://medex.com.bd/brands/10852/ostocin-0025-w-cream","https://medex.com.bd/brands/30699/topicacin-0025-w-cream"]},"tolnaftate":{"IN":[],"BD":[["Tinafate","Pharmadesh Laboratories Ltd","1%"]],"src":["https://medex.com.bd/brands/12470/tinafate-1-cream"]}};
  Object.entries(B).forEach(([id,b]) => { if (window.FDB && window.FDB[id] && !((window.FDB[id].brands||{}).IN||[]).length) window.FDB[id].brands = b; }); })();
