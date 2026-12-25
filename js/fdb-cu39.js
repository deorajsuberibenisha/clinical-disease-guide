/* Clinical Disease Guide — Drug monograph database, batch CU-39 (10 Dec 2026): salsalate, sodium fluoride, silver nitrate, thrombin (topical).
   US FDA labels (DailyMed / openFDA).
   Same rules as js/fdb-a2.js. Uses FDB_M from js/fdb-a2.js (must load after it). */
(function () { // CU-39 scope
const NEML_SRC = ["BT-NEML", "National Essential Medicines List 2025 — Ministry of Health, Bhutan", ""];
const CU_DM = id => "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=" + id;
const notBT = (alt) => ({ neml: "Not on the Bhutan NEML 2025 [BT-NEML]." + (alt ? " " + alt : ""), strengths: "Not available through the Bhutan formulary.", stg: "Not in Bhutan STG 2024 [BT-STG]." });
const LD = "Animal LD50: Not established in primary source. [NEP]";
const ADULT = { min_age_months: 216, max_age_months: null, min_weight_kg: null, max_weight_kg: null };
const pop = (a, b, w1, w2) => ({ min_age_months: a, max_age_months: b, min_weight_kg: w1, max_weight_kg: w2 });

FDB_M("salsalate", {
  inn: "Salsalate", atc: "N02BA06", cls: "Non-acetylated salicylate (NSAID)", risk: "Standard",
  linked: ["aspirin", "naproxen", "ibuprofen"],
  forms: ["Tablets 500 mg, 750 mg [FDA]."],
  moa: "Hydrolysed to salicylic acid; weak COX inhibition and little antiplatelet effect [UNVERIFIED-KNOWLEDGE].",
  pk: ["Full benefit after 3–4 days at steady state [FDA]."],
  ind: { adult: ["Rheumatoid arthritis, osteoarthritis and related rheumatic disorders [FDA]."], paed: ["Not established [UNVERIFIED-KNOWLEDGE]."] },
  adult: [["RA / OA", "Usually 3,000 mg/day: 1,500 mg twice daily or 1,000 mg three times daily [FDA]."], ["Elderly", "May need lower doses (tinnitus) [FDA]."]],
  paed: { tiers: ["Not established; salicylates linked to Reye syndrome in children [UNVERIFIED-KNOWLEDGE]."], transition: "Adults.", calcNote: "Fixed." },
  adj: { renal: "Avoid in advanced renal disease [UNVERIFIED-KNOWLEDGE].", other: "Tinnitus suggests toxic levels [FDA]." },
  tox: { human: "Salicylism: tinnitus, vertigo, headache, confusion, sweating, hyperventilation, vomiting; acid–base and electrolyte upset, hyperthermia; 10–30 g has been fatal in adults [FDA].", animal: LD, manage: "Gastric decontamination; IV fluids and electrolytes; maintain renal function; haemodialysis in severe cases [FDA]." },
  contra: ["Hypersensitivity [FDA].", "Asthma, urticaria or allergic reactions after aspirin/NSAIDs [FDA].", "Perioperative pain in CABG surgery [FDA]."],
  ae: { common: ["Tinnitus, nausea, dyspepsia [FDA]."], serious: ["MI, stroke [FDA]", "GI bleeding, ulceration, perforation [FDA]"] },
  monitor: ["Hearing (tinnitus), renal function, GI symptoms [UNVERIFIED-KNOWLEDGE]."],
  local: notBT("Aspirin/ibuprofen per NEML."),
  calc: [
    { drug: "salsalate", indication_id: "adult", label: "RA/OA — 1,500 mg twice daily (3,000 mg/day)", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 1500, unit: "mg", per: "dose" }, interval_h: 12, caps: { max_single: 1500, max_daily: 3000, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "tablet", strength: 750, unit: "mg", whole: true }], rounding: "2 × 750 mg (or 3 × 500 mg)",
      flags: ["Or 1,000 mg three times daily", "Elderly: lower dose", "Boxed CV and GI warning"], sources: ["FDA"] }
  ],
  sources: [["FDA", "Salsalate tablets 500/750 mg — US prescribing information, label 2024-10-30", CU_DM("213f0930-4a4a-4894-90b9-70c12daaa093")], NEML_SRC],
  dose: { tagline: "Non-acetylated salicylate for arthritis — 3 g/day in 2–3 doses; watch for tinnitus; boxed CV/GI warning.",
    boxedTitle: "Cardiovascular and gastrointestinal risk",
    boxed: "NSAIDs may cause an increased risk of serious cardiovascular thrombotic events, myocardial infarction, and stroke, which can be fatal. This risk may increase with duration of use. Patients with cardiovascular disease or risk factors for cardiovascular disease may be at greater risk. Salsalate tablets are contraindicated for the treatment of perioperative pain in the setting of coronary artery bypass graft (CABG) surgery. NSAIDs cause an increased risk of serious gastrointestinal adverse events including bleeding, ulceration, and perforation of the stomach or intestines, which can be fatal. These events can occur at any time during use and without warning symptoms. Elderly patients are at greater risk for serious gastrointestinal events [FDA].",
    adult: [{ ind: "RA / OA", text: "3,000 mg/day in 2–3 doses.", calc: ["adult"] }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("sodium-fluoride", {
  inn: "Sodium fluoride", atc: "A01AA01", cls: "Fluoride supplement (caries prevention)", risk: "Standard",
  linked: [],
  forms: ["Chewable tablets 0.25, 0.5, 1 mg fluoride (1.1 mg NaF = 0.5 mg F) [FDA].", "Drops, toothpaste and varnish forms exist [UNVERIFIED-KNOWLEDGE]."],
  moa: "Incorporated into developing enamel; resists acid [UNVERIFIED-KNOWLEDGE].",
  pk: ["Chew or dissolve at bedtime after brushing [FDA]."],
  ind: { adult: ["Not indicated in adults (tablets) [FDA]."], paed: ["Caries prevention in children 3–16 y where drinking water has ≤ 0.6 ppm fluoride [FDA]."] },
  adult: [["Adults", "Tablets not indicated [FDA]."]],
  paed: { tiers: ["Water < 0.3 ppm: 3–6 y 0.5 mg; > 6–16 y 1 mg daily [FDA].", "Water 0.3–0.6 ppm: 3–6 y 0.25 mg; > 6–16 y 0.5 mg daily [FDA].", "Water > 0.6 ppm: none [FDA].", "Under 3 y: chewable tablets not to be used [FDA].", "6 months to 3 years (water under 0.3 ppm): 0.25 mg daily; none under 6 months (Harriet Lane)"], transition: "Stop at 16.", calcNote: "Doses are in mg of fluoride ion; depend on water fluoride — check before using the calculator." },
  adj: { other: "Know the local water fluoride level and other fluoride sources first [FDA]." },
  tox: { human: "Long-term excess under 6 y: dental fluorosis [FDA]. Acute ingestion: nausea, vomiting, abdominal pain, hypocalcaemia [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "Calcium or milk orally; supportive [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Water fluoride > 0.6 ppm [FDA].", "1 mg tablets: water > 0.3 ppm or child under 6 [FDA].", "Any chewable tablet: under 3 y [FDA]."],
  ae: { common: ["Rare at recommended doses [UNVERIFIED-KNOWLEDGE]."], serious: ["Dental fluorosis with excess [FDA]"] },
  monitor: ["Dental review; water fluoride level [UNVERIFIED-KNOWLEDGE]."],
  local: notBT("Fluoride toothpaste is the usual measure."),
  calc: [
    { drug: "sodium-fluoride", indication_id: "low_3_6", label: "Water < 0.3 ppm, 3–6 y — 0.5 mg fluoride daily", route: "PO", population: pop(36, 72, null, null),
      basis: "fixed", dose: { value: 0.5, unit: "mg", per: "dose" }, interval_h: 24, caps: { max_single: 0.5, max_daily: 0.5, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "chewable tablet", strength: 0.5, unit: "mg", whole: true }], rounding: "1 tablet at bedtime", flags: ["Only if water fluoride < 0.3 ppm", "Water 0.3–0.6 ppm: 0.25 mg"], sources: ["FDA"] },
    { drug: "sodium-fluoride", indication_id: "low_6_16", label: "Water < 0.3 ppm, > 6–16 y — 1 mg fluoride daily", route: "PO", population: pop(72.001, 203.999, null, null),
      basis: "fixed", dose: { value: 1, unit: "mg", per: "dose" }, interval_h: 24, caps: { max_single: 1, max_daily: 1, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "chewable tablet", strength: 1, unit: "mg", whole: true }], rounding: "1 tablet at bedtime", flags: ["Only if water fluoride < 0.3 ppm", "Water 0.3–0.6 ppm: 0.5 mg"], sources: ["FDA"] }
  ],
  sources: [["Harriet Lane", "The Harriet Lane Handbook, 23rd ed. (Johns Hopkins Hospital; Elsevier 2023) — Chapter 30 Formulary and Chapter 31 Drugs in Kidney Failure; children's doses checked Dec 2026", ""], ["FDA", "Sodium fluoride chewable tablets 0.5 mg F — US prescribing information, label 2025-11-13", CU_DM("11bb5a3d-abc5-4460-99d8-09d849491446")], NEML_SRC],
  dose: { tagline: "Fluoride tablets for children in low-fluoride areas — 0.25–1 mg daily by age and water fluoride; none if water > 0.6 ppm.",
    adult: [{ ind: "—", text: "Not indicated." }],
    child: [{ ind: "3–6 y (water < 0.3 ppm)", text: "0.5 mg daily.", calc: ["low_3_6"] }, { ind: "> 6–16 y (water < 0.3 ppm)", text: "1 mg daily.", calc: ["low_6_16"] }, { ind: "Water 0.3–0.6 ppm", text: "Halve: 0.25 mg / 0.5 mg." }, { ind: "6 months–3 years", text: "0.25 mg daily if water under 0.3 ppm; none under 6 months (Harriet Lane)." }] }
});

FDB_M("silver-nitrate", {
  inn: "Silver nitrate", atc: "D08AL01", cls: "Caustic (escharotic) and antiseptic", risk: "Standard",
  linked: ["silver-sulfadiazine"],
  forms: ["Applicator sticks (silver nitrate with potassium nitrate) [FDA]."],
  moa: "Coagulates tissue protein, forming a surface eschar; germicidal [FDA].",
  pk: ["Action limited by the coagulated surface film [FDA]."],
  ind: { adult: ["Cautery of wounds and slow ulcers; removal of granulation tissue and warts [FDA].", "Small mouth ulcers, rectal fissures, cervical erosions; anterior epistaxis [FDA]."], paed: ["As adults (e.g. umbilical granuloma) [UNVERIFIED-KNOWLEDGE]."] },
  adult: [["Use", "Moisten the tip with water if the skin is dry; apply carefully to the lesion only; never to the eyes [FDA]."], ["Epistaxis", "Apply directly to the bleeding point in the nostril [FDA]."]],
  paed: { tiers: ["Umbilical granuloma: protect surrounding skin [UNVERIFIED-KNOWLEDGE]."], transition: "As adults.", calcNote: "Topical — no calculator." },
  adj: { other: "Do not cauterise both sides of the nasal septum at once [UNVERIFIED-KNOWLEDGE]." },
  tox: { human: "Poisoning from applicators is rare [FDA].", animal: LD, manage: "Wash with saline [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Eyes [FDA]."],
  ae: { common: ["Black staining of tissue that fades [FDA].", "Stinging [UNVERIFIED-KNOWLEDGE]."], serious: ["Chemical burns of healthy skin [UNVERIFIED-KNOWLEDGE]"] },
  monitor: ["Healing [UNVERIFIED-KNOWLEDGE]."],
  local: notBT("Hospital procedure stock."),
  calc: [],
  sources: [["FDA", "Silver nitrate applicators (Arzol) — US label, 2026-11-30", CU_DM("23b83457-8cbc-26f1-e054-00144ff8d46c")], NEML_SRC],
  dose: { tagline: "Caustic stick for granulation tissue, warts, small ulcers and nosebleeds — touch to the lesion only; stains black.",
    adult: [{ ind: "Cautery", text: "Apply to lesion; moisten if dry." }],
    child: [{ ind: "Cautery", text: "As adults." }] }
});

FDB_M("thrombin", {
  inn: "Thrombin (topical)", atc: "B02BC06", cls: "Topical haemostatic (recombinant human or bovine thrombin)", risk: "Standard",
  linked: ["fibrinogen-human", "tranexamic-acid"],
  forms: ["Powder 5,000 and 20,000 units; reconstitute to 1,000 units/mL (Recothrom) [FDA]."],
  moa: "Converts fibrinogen to fibrin at the bleeding surface [UNVERIFIED-KNOWLEDGE].",
  pk: ["Topical only [FDA]."],
  ind: { adult: ["Aid to haemostasis for oozing and minor capillary/venule bleeding when standard surgical methods fail or are impractical [FDA]."], paed: ["From 1 month of age; not established in neonates [FDA]."] },
  adult: [["Surgical oozing", "Reconstitute with 0.9% saline to 1,000 units/mL; apply with gelatin sponge or spray to the bleeding surface; amount depends on area [FDA]."], ["Never", "DO NOT INJECT [FDA]."]],
  paed: { tiers: ["≥ 1 month: as adults [FDA].", "Neonates: not established [FDA]."], transition: "As adults.", calcNote: "Topical — no calculator." },
  adj: { other: "Not for massive or brisk arterial bleeding [FDA]." },
  tox: { human: "Thrombosis if it enters the circulation [FDA].", animal: LD, manage: "Supportive [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Injection into the circulation [FDA].", "Massive or brisk arterial bleeding [FDA].", "Hypersensitivity to the product or hamster proteins [FDA]."],
  ae: { common: ["Local reactions [UNVERIFIED-KNOWLEDGE]."], serious: ["Thrombosis [FDA]", "Anaphylaxis [FDA]", "Antibodies with bovine thrombin [UNVERIFIED-KNOWLEDGE]"] },
  monitor: ["Haemostasis; allergic reactions [FDA]."],
  local: notBT("Theatre haemostatics per hospital."),
  calc: [],
  sources: [["FDA", "RECOTHROM (thrombin topical, recombinant) — US prescribing information, label 2025-06-09", CU_DM("54885644-e51e-4263-aadb-366abaeb56a3")], NEML_SRC],
  dose: { tagline: "Topical thrombin 1,000 units/mL on oozing surgical surfaces — never inject; not for arterial bleeding.",
    adult: [{ ind: "Surgical oozing", text: "1,000 units/mL topically." }],
    child: [{ ind: "≥ 1 month", text: "As adults." }] }
});

})();
