/* Clinical Disease Guide — Drug monograph database, batch CU-58 (11 Dec 2026): nicotinamide, cetrimide, peppermint oil, tripelennamine, benzethonium.
   Sources: UK SmPCs (emc) and US OTC drug facts labels (DailyMed set IDs).
   Same rules as js/fdb-a2.js. Uses FDB_M from js/fdb-a2.js (must load after it). */
(function () { // CU-58 scope
const NEML_SRC = ["BT-NEML", "National Essential Medicines List 2025 — Ministry of Health, Bhutan", ""];
const CU_DM = id => "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=" + id;
const notBT = (alt) => ({ neml: "Not on the Bhutan NEML 2025 [BT-NEML]." + (alt ? " " + alt : ""), strengths: "Not available through the Bhutan formulary.", stg: "Not in Bhutan STG 2024 [BT-STG]." });
const LD = "Animal LD50: Not established in primary source. [NEP]";
const ADULT = { min_age_months: 216, max_age_months: null, min_weight_kg: null, max_weight_kg: null };
const pop = (a, b, w1, w2) => ({ min_age_months: a, max_age_months: b, min_weight_kg: w1, max_weight_kg: w2 });
const UK = (t, id, rev) => ["UK-SmPC", t + " — SmPC, revised " + rev + " (electronic medicines compendium)", "https://www.medicines.org.uk/emc/product/" + id + "/smpc"];

FDB_M("nicotinamide", {
  inn: "Nicotinamide (topical gel)", atc: "A11HA01", cls: "Topical anti-inflammatory for acne (vitamin B3 amide)", risk: "Standard",
  linked: ["benzoyl-peroxide", "adapalene", "clindamycin"],
  forms: ["Gel 4% w/w (Freederm Treatment) [UK-SmPC]."],
  moa: "Anti-inflammatory action on inflammatory acne lesions [UNVERIFIED-KNOWLEDGE].",
  pk: ["Topical only; keep away from eyes, nose and mouth [UK-SmPC]."],
  ind: { adult: ["Mild to moderate inflammatory acne vulgaris [UK-SmPC]."], paed: ["Same as adults [UK-SmPC]."] },
  adult: [["Acne", "Apply enough to cover the area twice daily after washing with warm water and soap [UK-SmPC]."], ["Irritation", "If dryness, irritation or peeling: reduce to once daily or alternate days [UK-SmPC]."]],
  paed: { tiers: ["No difference in dose for children [UK-SmPC]."], transition: "Same.", calcNote: "Topical." },
  adj: { other: "External use only [UK-SmPC]." },
  tox: { human: "Overdose not applicable [UK-SmPC].", animal: LD, manage: "Not applicable [UK-SmPC]." },
  contra: ["Hypersensitivity to any component [UK-SmPC]."],
  ae: { common: ["Skin dryness [UK-SmPC]."], serious: ["Pruritus, erythema, burning, irritation (less frequent) [UK-SmPC]"] },
  monitor: ["Skin tolerance [UK-SmPC]."],
  local: notBT("Benzoyl peroxide per NEML if listed."),
  calc: [],
  sources: [UK("Freederm Treatment 4% w/w gel (nicotinamide)", 6464, "Nov 2024"), NEML_SRC],
  dose: { tagline: "Topical 4% nicotinamide gel for inflammatory acne — twice daily; cut back if skin dries.",
    adult: [{ ind: "Acne", text: "Apply twice daily." }],
    child: [{ ind: "Acne", text: "Apply twice daily (same as adults)." }] }
});

FDB_M("cetrimide", {
  inn: "Cetrimide", atc: "D08AJ04", cls: "Quaternary ammonium antiseptic", risk: "Standard",
  linked: ["chlorhexidine", "povidone-iodine", "benzethonium"],
  forms: ["Cutaneous spray solution 0.5% w/v (antiseptic wound wash) [UK-SmPC].", "Often combined with chlorhexidine in creams and irrigation solutions [UK-SmPC]."],
  moa: "Cationic surfactant disrupting microbial membranes [UNVERIFIED-KNOWLEDGE].",
  pk: ["Topical [UK-SmPC]."],
  ind: { adult: ["Cuts, grazes, insect bites, minor wounds, spots, minor burns and scalds [UK-SmPC]."], paed: ["Same use in children [UK-SmPC]."] },
  adult: [["Minor wounds", "Spray from 2–4 inches onto the area two or three times a day [UK-SmPC]."]],
  paed: { tiers: ["As adults [UK-SmPC]."], transition: "Same.", calcNote: "Topical." },
  adj: { other: "Not on weeping or badly inflamed skin; avoid eyes [UK-SmPC]." },
  tox: { human: "Ingestion unlikely to cause systemic toxicity; GI irritation possible [UK-SmPC].", animal: LD, manage: "Symptomatic [UK-SmPC]." },
  contra: ["Hypersensitivity to any ingredient [UK-SmPC]."],
  ae: { common: ["Occasional skin irritation [UK-SmPC]."], serious: ["Hypersensitivity with prolonged, repeated use [UK-SmPC]"] },
  monitor: ["Skin reaction [UK-SmPC]."],
  local: notBT("Chlorhexidine or povidone-iodine per NEML."),
  calc: [],
  sources: [UK("Boots Antiseptic Wound Wash (cetrimide 0.5% w/v cutaneous spray)", 6734, "Nov 2018"), NEML_SRC],
  dose: { tagline: "Quaternary ammonium antiseptic spray for minor wounds — 2–3 times a day.",
    adult: [{ ind: "Minor wounds", text: "Spray 2–3 times daily." }],
    child: [{ ind: "Minor wounds", text: "As adults." }] }
});

FDB_M("menthae-piperitae-aetheroleum", {
  inn: "Peppermint oil", atc: "A03AX15", cls: "Antispasmodic (herbal volatile oil, enteric-coated)", risk: "Standard",
  linked: ["mebeverine", "alverine"],
  forms: ["Gastro-resistant sustained-release capsules 0.2 mL; contain arachis (peanut) oil (Colpermin) [UK-SmPC]."],
  moa: "Relaxes intestinal smooth muscle [UNVERIFIED-KNOWLEDGE].",
  pk: ["Swallow whole — do not chew or break [UK-SmPC]."],
  ind: { adult: ["Relief of irritable bowel syndrome symptoms [UK-SmPC]."], paed: ["No experience < 15 y [UK-SmPC]."] },
  adult: [["IBS", "1 capsule three times daily; up to 2 capsules three times daily if severe; usually 1–2 weeks, up to 2–3 months if persistent [UK-SmPC]."], ["See a doctor first", "New symptoms, ≥ 40 y with changed symptoms, rectal bleeding, weight loss, fever, pregnancy, or no improvement in 2 weeks [UK-SmPC]."]],
  paed: { tiers: ["< 15 y: no experience [UK-SmPC]."], transition: "Adult dose.", calcNote: "Fixed capsules." },
  adj: { other: "Stop if heartburn worsens [UK-SmPC]." },
  tox: { human: "Severe nausea, vomiting, abdominal pain, vertigo, ataxia, drowsiness, coma [UK-SmPC].", animal: LD, manage: "Gastric lavage; observe; symptomatic [UK-SmPC]." },
  contra: ["Hypersensitivity [UK-SmPC].", "Peanut allergy (and soya allergy — avoid) [UK-SmPC]."],
  ae: { common: ["Heartburn/reflux, dyspepsia, nausea, anorectal discomfort, mucosal burning [UK-SmPC]."], serious: ["Hypersensitivity: rash, headache, bradycardia, tremor, ataxia (with alcohol) [UK-SmPC]"] },
  monitor: ["Symptom response by 2 weeks [UK-SmPC]."],
  local: notBT("Hyoscine or mebeverine per NEML if listed."),
  calc: [
    { drug: "menthae-piperitae-aetheroleum", indication_id: "adult", label: "IBS — 0.2 mL capsule three times daily (up to 2 capsules)", route: "PO", population: pop(180, null, null, null),
      basis: "fixed", dose: { value: 0.2, value_max: 0.4, unit: "mL", per: "dose" }, interval_h: 8, caps: { max_single: 0.4, max_daily: 1.2, unit: "mL" }, weight_basis: "NEP",
      formulations: [{ form: "capsule", strength: 0.2, unit: "mL", whole: true }], rounding: "Whole capsules",
      flags: ["Swallow whole", "Contains peanut oil", "No experience under 15 years"], sources: ["UK-SmPC"] }
  ],
  sources: [UK("Colpermin IBS Relief Capsules (peppermint oil 0.2 mL)", 1076, "Mar 2026"), NEML_SRC],
  dose: { tagline: "Enteric-coated peppermint oil for IBS — 1 capsule (0.2 mL) three times daily, up to 2 if severe.",
    adult: [{ ind: "IBS", text: "1–2 capsules TDS.", calc: ["adult"] }],
    child: [{ ind: "—", text: "No experience under 15 years." }] }
});

FDB_M("tripelennamine", {
  inn: "Tripelennamine (topical)", atc: "D04AA04", cls: "First-generation antihistamine — topical antipruritic", risk: "Standard",
  linked: ["diphenhydramine", "calamine", "hydrocortisone"],
  forms: ["Cream 1% tripelennamine HCl (PBZ OTC) [FDA-OTC]."],
  moa: "H1-receptor blocker with local anaesthetic effect on skin [UNVERIFIED-KNOWLEDGE].",
  pk: ["External use only [FDA-OTC]."],
  ind: { adult: ["Temporary relief of pain and itch from insect bites, minor burns, cuts, skin irritation, scrapes, sunburn, poison ivy/oak/sumac rashes [FDA-OTC]."], paed: ["From 2 y [FDA-OTC]."] },
  adult: [["Itch / minor skin pain", "Apply to the area not more than 3–4 times daily [FDA-OTC]."], ["Stop", "If worse, or symptoms persist > 7 days or recur within a few days [FDA-OTC]."]],
  paed: { tiers: ["≥ 2 y: as adults; < 2 y: do not use, ask a doctor [FDA-OTC]."], transition: "Same.", calcNote: "Topical." },
  adj: { preg: "Ask a health professional in pregnancy or breastfeeding [FDA-OTC]." },
  tox: { human: "If swallowed get medical help [FDA-OTC].", animal: LD, manage: "Poison centre [FDA-OTC]." },
  contra: ["Children < 2 y [FDA-OTC].", "Eyes [FDA-OTC]."],
  ae: { common: ["Local irritation [UNVERIFIED-KNOWLEDGE]."], serious: ["Contact sensitisation [UNVERIFIED-KNOWLEDGE]"] },
  monitor: ["Response within 7 days [FDA-OTC]."],
  local: notBT("Calamine lotion per NEML."),
  calc: [],
  sources: [["FDA-OTC", "PBZ OTC (tripelennamine HCl 1%) cream — US OTC drug facts label, 2025-08-29", CU_DM("12f72d74-018f-4bc6-acd4-175ca3af4c6d")], NEML_SRC],
  dose: { tagline: "Topical antihistamine cream for bites, itch and minor burns — up to 3–4 times daily, from 2 years.",
    adult: [{ ind: "Itch / minor skin pain", text: "Apply ≤ 3–4 times daily." }],
    child: [{ ind: "≥ 2 y", text: "As adults." }] }
});

FDB_M("benzethonium", {
  inn: "Benzethonium chloride", atc: "R02AA09", cls: "Quaternary ammonium antiseptic (first-aid)", risk: "Standard",
  linked: ["cetrimide", "chlorhexidine", "povidone-iodine"],
  forms: ["Antiseptic wound-cleanser spray 0.13% (OTC first-aid antiseptic) [FDA-OTC]."],
  moa: "Cationic surfactant antiseptic [UNVERIFIED-KNOWLEDGE].",
  pk: ["Topical [FDA-OTC]."],
  ind: { adult: ["First aid to help prevent infection in minor cuts, scrapes or burns [FDA-OTC]."], paed: ["Label gives no age limit [FDA-OTC]."] },
  adult: [["Minor wounds", "Clean the area, spray a small amount 1–3 times daily; may cover with a sterile bandage once dry [FDA-OTC]."]],
  paed: { tiers: ["As adults [FDA-OTC]."], transition: "Same.", calcNote: "Topical." },
  adj: { other: "Not in eyes or over large areas; not longer than 1 week unless directed [FDA-OTC]." },
  tox: { human: "Accidental ingestion: contact a physician or poison centre [FDA-OTC].", animal: LD, manage: "Poison centre [FDA-OTC]." },
  contra: ["Eyes; large body areas [FDA-OTC]."],
  ae: { common: ["Local irritation [UNVERIFIED-KNOWLEDGE]."], serious: ["Contact allergy [UNVERIFIED-KNOWLEDGE]"] },
  monitor: ["See a doctor for deep or puncture wounds, animal bites, serious burns, or if not improving [FDA-OTC]."],
  local: notBT("Chlorhexidine or povidone-iodine per NEML."),
  calc: [],
  sources: [["FDA-OTC", "ProCure Antiseptic Wound Cleanser (benzethonium chloride 0.13%) — US OTC drug facts label, 2026-01-08", CU_DM("47e63ead-fdcc-15e9-e063-6394a90af8fa")], NEML_SRC],
  dose: { tagline: "First-aid antiseptic spray (0.13%) for minor cuts, scrapes and burns — 1–3 times daily, up to 1 week.",
    adult: [{ ind: "Minor wounds", text: "Spray 1–3 times daily." }],
    child: [{ ind: "Minor wounds", text: "As adults." }] }
});

})();
