/* Clinical Disease Guide — Drug monograph database, batch CU-42 (10 Dec 2026): tacalcitol, acemetacin, acipimox, aluminium chloride, bifonazole, belzutifan.
   Deferred "no current FDA label" drugs now sourced from UK SmPCs (eMC).
   Same rules as js/fdb-a2.js. Uses FDB_M from js/fdb-a2.js (must load after it). */
(function () { // CU-42 scope
const NEML_SRC = ["BT-NEML", "National Essential Medicines List 2025 — Ministry of Health, Bhutan", ""];
const EMC = id => "https://www.medicines.org.uk/emc/product/" + id + "/smpc";
const notBT = (alt) => ({ neml: "Not on the Bhutan NEML 2025 [BT-NEML]." + (alt ? " " + alt : ""), strengths: "Not available through the Bhutan formulary.", stg: "Not in Bhutan STG 2024 [BT-STG]." });
const LD = "Animal LD50: Not established in primary source. [NEP]";
const ADULT = { min_age_months: 216, max_age_months: null, min_weight_kg: null, max_weight_kg: null };
const pop = (a, b, w1, w2) => ({ min_age_months: a, max_age_months: b, min_weight_kg: w1, max_weight_kg: w2 });

FDB_M("tacalcitol", {
  inn: "Tacalcitol", atc: "D05AX04", cls: "Topical vitamin D analogue", risk: "Standard",
  linked: ["calcipotriol", "tazarotene"],
  forms: ["Ointment 4 micrograms/g (Curatoderm) [UK-SmPC]."],
  moa: "Vitamin D receptor agonist; slows keratinocyte proliferation [UNVERIFIED-KNOWLEDGE].",
  pk: ["Once daily, ideally at bedtime [UK-SmPC]."],
  ind: { adult: ["Psoriasis vulgaris [UK-SmPC]."], paed: ["Not established under 18 [UK-SmPC]."] },
  adult: [["Psoriasis", "Apply sparingly once daily to affected areas, preferably at bedtime; max 10 g ointment/day; can be used on face, scalp and flexures [UK-SmPC]."], ["Duration", "Trial experience up to 12 months, continuous or intermittent [UK-SmPC]."]],
  paed: { tiers: ["Not established under 18 [UK-SmPC]."], transition: "Adults.", calcNote: "Topical — no calculator." },
  adj: { other: "Excess use can raise serum calcium — stop with other vitamin D/calcium until normal [UK-SmPC]." },
  tox: { human: "Hypercalcaemia possible with excessive topical use [UK-SmPC].", animal: LD, manage: "Stop; check calcium [UK-SmPC]." },
  contra: ["Hypersensitivity [UK-SmPC]."],
  ae: { common: ["Local irritation, itching, redness [UNVERIFIED-KNOWLEDGE]."], serious: ["Hypercalcaemia with overuse [UK-SmPC]"] },
  monitor: ["Serum calcium if large areas treated [UNVERIFIED-KNOWLEDGE]."],
  local: notBT("Topical steroids / coal tar per local formulary."),
  calc: [],
  sources: [["UK-SmPC", "Curatoderm (tacalcitol) 4 micrograms/g ointment — SmPC, eMC product 6389, revised 28 Jul 2020", EMC(6389)], NEML_SRC],
  dose: { tagline: "Vitamin D ointment for psoriasis — once daily at bedtime, max 10 g/day; safe on face and flexures.",
    adult: [{ ind: "Psoriasis", text: "Once daily; ≤ 10 g/day." }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("acemetacin", {
  inn: "Acemetacin", atc: "M01AB11", cls: "NSAID (indometacin ester prodrug)", risk: "Standard",
  linked: ["indometacin", "diclofenac", "naproxen"],
  forms: ["Capsules 60 mg (Emflex) [UK-SmPC]."],
  moa: "Converted partly to indometacin; COX inhibition [UNVERIFIED-KNOWLEDGE].",
  pk: ["Take with or after food [UK-SmPC]."],
  ind: { adult: ["Rheumatoid arthritis, osteoarthritis, low back pain, post-operative pain and inflammation [UK-SmPC]."], paed: ["Contraindicated in children and adolescents [UK-SmPC]."] },
  adult: [["Pain / arthritis", "Start 120 mg/day in divided doses, increase to 180 mg/day as needed [UK-SmPC]."], ["Elderly", "Lowest dose, shortest time; watch for GI bleeding [UK-SmPC]."]],
  paed: { tiers: ["Contraindicated [UK-SmPC]."], transition: "Adults.", calcNote: "Fixed." },
  adj: { renal: "Contraindicated in renal failure [UK-SmPC].", hepatic: "Contraindicated in hepatic failure [UK-SmPC].", other: "Consider PPI with GI risk [UK-SmPC]." },
  tox: { human: "Headache, nausea, vomiting, GI bleeding, disorientation, drowsiness, tinnitus, convulsions; kidney and liver injury possible [UK-SmPC].", animal: LD, manage: "Activated charcoal within 1 h; watch ≥ 4 h; IV diazepam for seizures; monitor kidney and liver [UK-SmPC]." },
  contra: ["Hypersensitivity, including to indometacin; aspirin/NSAID-induced asthma, rhinitis, angioedema, urticaria [UK-SmPC].", "Active or recurrent peptic ulcer/bleeding; previous NSAID GI bleed [UK-SmPC].", "Severe heart, liver or kidney failure [UK-SmPC].", "Third trimester; nasal polyps with angioedema; unexplained blood disorders; children [UK-SmPC]."],
  ae: { common: ["Dyspepsia, nausea, headache, dizziness [UNVERIFIED-KNOWLEDGE]."], serious: ["GI bleeding and perforation [UK-SmPC]", "Cardiovascular thrombotic events [UNVERIFIED-KNOWLEDGE]"] },
  monitor: ["GI symptoms; renal function; BP [UNVERIFIED-KNOWLEDGE]."],
  local: notBT("Ibuprofen/diclofenac per NEML."),
  calc: [
    { drug: "acemetacin", indication_id: "adult", label: "Pain / arthritis — 60 mg twice daily (up to 180 mg/day)", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 120, value_max: 180, unit: "mg", per: "day" }, divided_doses: 2, interval_h: 12, caps: { max_daily: 180, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "capsule", strength: 60, unit: "mg", whole: true }], rounding: "Whole capsules (180 mg/day = 3 capsules: 1 + 2)",
      renal: [{ crcl_min: 0, crcl_max: 14.999, action: "avoid", note: "Renal failure: contraindicated" }],
      flags: ["With or after food", "Elderly: lowest dose"], sources: ["UK-SmPC"] }
  ],
  sources: [["UK-SmPC", "Emflex (acemetacin) 60 mg capsules — SmPC, eMC product 1001, revised 19 May 2016", EMC(1001)], NEML_SRC],
  dose: { tagline: "Indometacin-type NSAID — 120 mg/day divided, up to 180 mg/day with food.",
    adult: [{ ind: "Arthritis / pain", text: "120–180 mg/day divided.", calc: ["adult"] }],
    child: [{ ind: "—", text: "Contraindicated." }] }
});

FDB_M("acipimox", {
  inn: "Acipimox", atc: "C10AD06", cls: "Nicotinic acid derivative (lipid-lowering)", risk: "Standard",
  linked: ["nicotinic-acid", "fenofibrate", "atorvastatin"],
  forms: ["Capsules 250 mg (Olbetam) [UK-SmPC]."],
  moa: "Inhibits lipolysis, reducing free fatty acid flux to the liver [UNVERIFIED-KNOWLEDGE].",
  pk: ["Eliminated entirely by the kidneys [UK-SmPC]."],
  ind: { adult: ["Add-on or alternative to lower triglycerides (types IV, IIb) when statins/fibrates not enough [UK-SmPC]."], paed: ["Not established [UNVERIFIED-KNOWLEDGE]."] },
  adult: [["Hypertriglyceridaemia", "250 mg two or three times daily with or after meals (lower for type IV, higher for IIb); up to 1,200 mg/day used [UK-SmPC]."], ["CrCl 30–60", "250 mg once or twice daily [UK-SmPC]."]],
  paed: { tiers: ["Not established [UNVERIFIED-KNOWLEDGE]."], transition: "Adults.", calcNote: "Fixed." },
  adj: { renal: "CrCl 30–60: 250 mg once–twice daily; < 30: contraindicated [UK-SmPC]." },
  tox: { human: "No specific features described [UK-SmPC].", animal: LD, manage: "Supportive [UK-SmPC]." },
  contra: ["Hypersensitivity [UK-SmPC].", "Peptic ulcer [UK-SmPC].", "Severe renal impairment (CrCl < 30) [UK-SmPC]."],
  ae: { common: ["Flushing, itching, rash, GI upset [UNVERIFIED-KNOWLEDGE]."], serious: ["Angioedema (rare) [UNVERIFIED-KNOWLEDGE]"] },
  monitor: ["Lipids at 1 month; renal function [UK-SmPC]."],
  local: notBT("Atorvastatin per NEML."),
  calc: [
    { drug: "acipimox", indication_id: "adult", label: "Hypertriglyceridaemia — 250 mg two or three times daily", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 250, unit: "mg", per: "dose" }, interval_h: 8, caps: { max_single: 250, max_daily: 1200, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "capsule", strength: 250, unit: "mg", whole: true }], rounding: "1 capsule with meals",
      renal: [{ crcl_min: 30, crcl_max: 59.999, action: "cap_daily", max_daily: 500, note: "CrCl 30–60: 250 mg once or twice daily" }, { crcl_min: 0, crcl_max: 29.999, action: "avoid", note: "CrCl < 30: contraindicated" }],
      flags: ["Type IV: twice daily; type IIb: three times daily"], sources: ["UK-SmPC"] }
  ],
  sources: [["UK-SmPC", "Olbetam (acipimox) 250 mg capsules — SmPC, eMC product 1357, revised Apr 2021", EMC(1357)], NEML_SRC],
  dose: { tagline: "Niacin-like triglyceride lowerer — 250 mg 2–3 times daily; once–twice daily if CrCl 30–60; not below 30.",
    adult: [{ ind: "High triglycerides", text: "250 mg BD–TDS.", calc: ["adult"] }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("aluminium-chloride", {
  inn: "Aluminium chloride hexahydrate", atc: "D10AX01", cls: "Topical antiperspirant", risk: "Standard",
  linked: ["glycopyrronium"],
  forms: ["Cutaneous solution 20% (Anhydrol Forte) [UK-SmPC]."],
  moa: "Blocks eccrine sweat ducts [UNVERIFIED-KNOWLEDGE].",
  pk: ["Apply to dry skin [UNVERIFIED-KNOWLEDGE]."],
  ind: { adult: ["Hyperhidrosis of armpits, hands or feet [UK-SmPC]."], paed: ["Children as adults [UK-SmPC]."] },
  adult: [["Hyperhidrosis", "Apply at night to affected skin, let dry, wash off in the morning; as needed [UK-SmPC]."]],
  paed: { tiers: ["As adults [UK-SmPC]."], transition: "As adults.", calcNote: "Topical — no calculator." },
  adj: { other: "Avoid broken or recently shaved skin and eyes [UNVERIFIED-KNOWLEDGE]." },
  tox: { human: "Skin irritation [UK-SmPC].", animal: LD, manage: "Wash off [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Sensitivity to any ingredient [UK-SmPC]."],
  ae: { common: ["Stinging, irritation [UNVERIFIED-KNOWLEDGE]."], serious: ["None expected [UNVERIFIED-KNOWLEDGE]"] },
  monitor: ["Skin irritation [UNVERIFIED-KNOWLEDGE]."],
  local: notBT(""),
  calc: [],
  sources: [["UK-SmPC", "Anhydrol Forte 20% w/v cutaneous solution — SmPC, eMC product 3749, revised May 2015", EMC(3749)], NEML_SRC],
  dose: { tagline: "20% solution for heavy sweating — at night on dry skin, wash off in the morning.",
    adult: [{ ind: "Hyperhidrosis", text: "Nightly as needed." }],
    child: [{ ind: "Hyperhidrosis", text: "As adults." }] }
});

FDB_M("bifonazole", {
  inn: "Bifonazole", atc: "D01AC10", cls: "Topical imidazole antifungal", risk: "Standard",
  linked: ["clotrimazole", "miconazole", "terbinafine", "tolnaftate"],
  forms: ["Cream 1% [UK-SmPC]."],
  moa: "Inhibits fungal ergosterol synthesis [UNVERIFIED-KNOWLEDGE].",
  pk: ["Once daily — long skin retention [UNVERIFIED-KNOWLEDGE]."],
  ind: { adult: ["Athlete's foot; not for vaginal use [UK-SmPC]."], paed: ["Label silent on age [NEP]."] },
  adult: [["Athlete's foot", "Thin layer once daily at night for 2–3 weeks; wash and dry first; see a doctor if no better in 7 days [UK-SmPC]."]],
  paed: { tiers: ["Label silent on age [NEP]."], transition: "As adults.", calcNote: "Topical — no calculator." },
  adj: { other: "—" },
  tox: { human: "No acute intoxication expected [UK-SmPC].", animal: LD, manage: "If swallowed and symptomatic: supportive [UK-SmPC]." },
  contra: ["Hypersensitivity [UK-SmPC]."],
  ae: { common: ["Local redness, burning, itching [UNVERIFIED-KNOWLEDGE]."], serious: ["Contact dermatitis [UNVERIFIED-KNOWLEDGE]"] },
  monitor: ["Review at 7 days if no better [UK-SmPC]."],
  local: notBT("Clotrimazole cream per NEML."),
  calc: [],
  sources: [["UK-SmPC", "Canesten Bifonazole Once Daily 1% cream — SmPC, eMC product 13667, revised 27 Nov 2020", EMC(13667)], NEML_SRC],
  dose: { tagline: "Once-daily antifungal cream for athlete's foot — nightly for 2–3 weeks.",
    adult: [{ ind: "Tinea pedis", text: "Once nightly 2–3 weeks." }],
    child: [{ ind: "—", text: "Label silent on age." }] }
});

FDB_M("belzutifan", {
  inn: "Belzutifan", atc: "L01XX74", cls: "HIF-2α inhibitor (oral anticancer)", risk: "Standard",
  linked: ["sunitinib", "everolimus", "cabozantinib"],
  forms: ["Tablets 40 mg (Welireg) [UK-SmPC]."],
  moa: "Inhibits hypoxia-inducible factor 2α [UNVERIFIED-KNOWLEDGE].",
  pk: ["Once daily with or without food; swallow whole [UK-SmPC]."],
  ind: { adult: ["VHL disease with RCC, CNS haemangioblastoma or pNET unsuitable for local treatment [UK-SmPC].", "Advanced RCC after PD-1/PD-L1 inhibitor and VEGF-TKI [UK-SmPC].", "Advanced phaeochromocytoma/paraganglioma [UK-SmPC]."], paed: ["PPGL from 12 years; < 15 y or < 40 kg not established [UK-SmPC]."] },
  adult: [["All indications", "120 mg (3 × 40 mg) once daily until progression or toxicity; specialist only [UK-SmPC]."], ["Anaemia Hb < 8 / hypoxia", "Withhold; resume at same or 40 mg lower dose per grade [UK-SmPC]."], ["Missed dose / vomiting", "Take same day if possible; don't repeat after vomiting [UK-SmPC]."]],
  paed: { tiers: ["PPGL ≥ 12 y: 120 mg daily [UK-SmPC].", "< 15 y or < 40 kg: not established, may need reduction [UK-SmPC]."], transition: "Adult dose.", calcNote: "Fixed." },
  adj: { other: "Embryo-fetal toxicity — highly effective non-hormonal contraception [UK-SmPC]." },
  tox: { human: "320–600 mg/day: anaemia, dyspnoea, fatigue [UK-SmPC].", animal: LD, manage: "Withhold; supportive; no antidote [UK-SmPC]." },
  contra: ["Hypersensitivity [UK-SmPC]."],
  ae: { common: ["Anaemia, fatigue, dyspnoea [UK-SmPC]."], serious: ["Severe anaemia [UK-SmPC]", "Hypoxia [UK-SmPC]", "Embryo-fetal toxicity [UK-SmPC]"] },
  monitor: ["Haemoglobin and oxygen saturation before and during treatment [UNVERIFIED-KNOWLEDGE]."],
  local: notBT("Oncology referral."),
  calc: [
    { drug: "belzutifan", indication_id: "adult", label: "VHL / RCC / PPGL — 120 mg once daily", route: "PO", population: pop(144, null, null, null),
      basis: "fixed", dose: { value: 120, unit: "mg", per: "dose" }, interval_h: 24, caps: { max_single: 120, max_daily: 120, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "tablet", strength: 40, unit: "mg", whole: true }], rounding: "3 tablets",
      flags: ["Under 18: PPGL only", "< 15 y or < 40 kg: not established", "Reduce by 40 mg for toxicity"], sources: ["UK-SmPC"] }
  ],
  sources: [["UK-SmPC", "Welireg (belzutifan) 40 mg tablets — SmPC, eMC product 14126, revised 23 Sep 2026", EMC(14126)], NEML_SRC],
  dose: { tagline: "HIF-2α inhibitor for VHL tumours, advanced RCC and PPGL — 120 mg once daily; watch Hb and oxygen.",
    boxedTitle: "Embryo-fetal toxicity", boxed: "Belzutifan can harm the fetus. Check for pregnancy before starting. Patients need effective non-hormonal contraception, because belzutifan can make some hormonal contraceptives ineffective [FDA].",
    adult: [{ ind: "VHL / RCC / PPGL", text: "120 mg daily.", calc: ["adult"] }],
    child: [{ ind: "PPGL ≥ 12 y", text: "120 mg daily.", calc: ["adult"] }] }
});

})();
/* Brands (PharmEasy India, MedEx Bangladesh), 2026-12-09 */
(function(){ const B = {"tacalcitol":{"IN":[["Tacalsis","Ajanta Pharma Limited","Tacalsis 4Mcg Oint 20Gm"]],"BD":[],"src":["https://pharmeasy.in/online-medicine-order/tacalsis-4mcg-oint-20gm-1449"]},"acemetacin":{"IN":[],"BD":[["Tendonil","Orion Pharma Ltd","60 mg"]],"src":["https://medex.com.bd/brands/225/tendonil-60-mg-capsule"]},"bifonazole":{"IN":[["Mycospor","Piramal Healthcare Limited","Mycospor Tube Of 30Gm Cream"],["Zespore","Rozer Pharmaceuticals Pvt Ltd","Zespore Tube Of 50Gm Cream"]],"BD":[],"src":["https://pharmeasy.in/online-medicine-order/mycospor-tube-of-30gm-cream-505038","https://pharmeasy.in/online-medicine-order/zespore-cream-50-g-3743550"]}};
  Object.entries(B).forEach(([id,b]) => { if (window.FDB && window.FDB[id] && !((window.FDB[id].brands||{}).IN||[]).length) window.FDB[id].brands = b; }); })();
