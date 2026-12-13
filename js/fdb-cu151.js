/* Clinical Disease Guide — Drug monograph database, batch CU-151 (13 Dec 2026): see FDB_M records below — batch CU-151.
   Sources: current FDA labels (DailyMed set IDs) and WHO guidance where no FDA label exists; shown in the A–Z via fdbExtra.
   Same rules as js/fdb-a2.js. Uses FDB_M from js/fdb-a2.js (must load after it). */
(function () { // CU-151 scope
const NEML_SRC = ["BT-NEML", "National Essential Medicines List 2025 — Ministry of Health, Bhutan", ""];
const notBT = (alt) => ({ neml: "Not on the Bhutan NEML 2025 [BT-NEML]." + (alt ? " " + alt : ""), strengths: "Not available through the Bhutan formulary.", stg: "Not in Bhutan STG 2024 [BT-STG]." });
const LD = "Animal LD50: Not established in primary source. [NEP]";
const ADULT = { min_age_months: 216, max_age_months: null, min_weight_kg: null, max_weight_kg: null };
const pop = (a, b, w1, w2) => ({ min_age_months: a, max_age_months: b, min_weight_kg: w1, max_weight_kg: w2 });
const UK = (t, id, rev) => ["UK-SmPC", t + " — SmPC, revised " + rev + " (electronic medicines compendium)", "https://www.medicines.org.uk/emc/product/" + id + "/smpc"];
const ISMP_SRC = ["ISMP", "ISMP list of high-alert medications in acute care settings — ISMP/ECRI", "https://home.ecri.org/blogs/guidance-insights-tools/high-alert-medications-in-acute-care-settings"];
const EMA = (t, slug, rev) => ["EMA", t + " — EU SmPC (EPAR product information), " + rev + " (European Medicines Agency)", "https://www.ema.europa.eu/en/medicines/human/EPAR/" + slug];
const TB = ["WHO-TB", "WHO consolidated operational handbook on tuberculosis, Module 4: treatment and care — WHO, April 2025", "https://iris.who.int/handle/10665/381095"];
const CU_DM = id => "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=" + id;
const FDA = (t, setid, eff) => ["FDA", t + " — label effective " + eff + " (DailyMed)", CU_DM(setid)];
const NEO = pop(0, 1, null, null);
const DISC = "Discontinued in the US — last FDA label shown; check local availability.";
const ONC = "High-alert — antineoplastic agents are on the ISMP list of high-alert medications [ISMP]";
const RADIO = "Radiopharmaceutical — trained staff and radiation safety";
const HC = (t, pdf, rev) => ["HC-PM", t + " — Product Monograph, " + rev + " (Health Canada Drug Product Database)", pdf];

const OPI = "High-alert — opioids are on the ISMP list of high-alert medications [ISMP]";
const INS = "High-alert — insulin is on the ISMP list of high-alert medications [ISMP]";
const COMBO = "Fixed-dose combination — see the single-ingredient monographs for full detail of each component.";

const WHO_MAL = ["WHO-MAL", "WHO guidelines for malaria — World Health Organization, 10 September 2026", "https://iris.who.int/handle/10665/387504"];
const BT_HIV = ["BT-HIV", "National Guidelines on Treatment and Management of HIV & AIDS 2024 — Ministry of Health, Bhutan", ""];
const BT_TB = ["BT-TB", "Integrated National Guidelines for Management of TB in Bhutan, 8th ed. (March 2024 update) and National Guidelines for Management of Pediatric TB, 2024 update — NTCP, Ministry of Health", ""];
const NOFDA = "No current US FDA label; WHO and Bhutan sources used.";
const OTC = "OTC monograph product — label 'Drug Facts'; many brands.";

FDB_M("aspirin-citric-acid-sodium-bicarbonate", {
  inn: "Aspirin 500 mg + citric acid 1000 mg + sodium bicarbonate 1985 mg effervescent tablets (Alka-Seltzer Extra Strength-type)", atc: "N02BA51", cls: "Analgesic + antacid effervescent (OTC)", risk: "Moderate",
  linked: ["aspirin", "sodium-bicarbonate", "aspirin-caffeine"],
  forms: ["Effervescent tablet: aspirin 500 mg, anhydrous citric acid 1000 mg, sodium bicarbonate 1985 mg [FDA]. Regular strength (325 mg aspirin) also exists [UNVERIFIED-KNOWLEDGE]."],
  moa: "Aspirin analgesia; dissolved bicarbonate–citrate forms sodium citrate that neutralises stomach acid [UNVERIFIED-KNOWLEDGE].",
  pk: ["Dissolve completely in 4 oz (120 mL) water before taking [FDA]."],
  ind: { adult: ["Heartburn/acid indigestion with headache or body aches; upset stomach with headache after overindulgence; headache and pain alone [FDA]."], paed: ["< 12 years: consult a doctor [FDA]."] },
  adult: [["12–59 years", "2 tablets dissolved in water every 4 h; max 8 tablets/24 h [FDA]."], ["≥ 60 years", "2 tablets every 4 h; max 4 tablets/24 h [FDA]."]],
  paed: { tiers: ["< 12 years: consult a doctor [FDA].", "Children/teenagers with chickenpox or flu-like illness: do not use (Reye's syndrome) [FDA]."], transition: "Adult dose from 12 years.", calcNote: "Fixed dose; no calculator." },
  adj: { renal: "Kidney disease: avoid [UNVERIFIED-KNOWLEDGE].", other: "High sodium load — avoid in sodium-restricted diet, heart failure, hypertension [UNVERIFIED-KNOWLEDGE]. Stomach-bleeding warning (age ≥ 60, ulcers, anticoagulants, steroids, other NSAIDs, ≥ 3 drinks/day) [FDA]." },
  tox: { human: "Salicylate toxicity: tinnitus, vomiting, hyperventilation, acidosis [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "Activated charcoal, urinary alkalinisation, haemodialysis if severe [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Aspirin/NSAID allergy [FDA].", "Children and teenagers with viral illness (Reye's) [FDA].", "Last 3 months of pregnancy unless directed [UNVERIFIED-KNOWLEDGE]."],
  ae: { common: ["Dyspepsia [UNVERIFIED-KNOWLEDGE]."], serious: ["GI bleeding [FDA]", "Reye's syndrome [FDA]", "Allergic reactions including asthma [UNVERIFIED-KNOWLEDGE]"] },
  monitor: ["Stop if bleeding signs, ringing in ears, or symptoms > 10 days [UNVERIFIED-KNOWLEDGE]."],
  local: notBT("NEML lists aspirin and sodium bicarbonate separately [BT-NEML]."),
  calc: [],
  sources: [FDA("Extra Strength Effervescent Antacid and Pain Reliever (aspirin 500 mg, citric acid 1000 mg, sodium bicarbonate 1985 mg) — OTC", "c5d7bf5f-3e59-52f2-e053-2a95a90a4a00", "2026-02-25"), NEML_SRC],
  dose: { tagline: "Effervescent aspirin/antacid — 2 tablets dissolved every 4 h; max 8/day (4/day if ≥ 60 years).",
    adult: [{ ind: "12–59 years", text: "2 tablets q4h; max 8/24 h." }, { ind: "≥ 60 years", text: "2 tablets q4h; max 4/24 h." }],
    child: [{ ind: "< 12 years", text: "Consult a doctor." }] }
});

FDB_M("methenamine-sodium-salicylate", {
  inn: "Methenamine 162 mg + sodium salicylate 162.5 mg tablets (Cystex-type)", atc: "J01XX55", cls: "Urinary antiseptic + analgesic (OTC)", risk: "Standard",
  linked: ["methenamine", "phenazopyridine", "methenamine-methylthioninium-hyoscyamine"],
  forms: ["Tablet: methenamine 162 mg + sodium salicylate 162.5 mg [FDA]."],
  moa: "Methenamine releases formaldehyde in acidic urine; salicylate relieves pain [UNVERIFIED-KNOWLEDGE].",
  pk: ["Three times daily with water [FDA]."],
  ind: { adult: ["Temporary relief of pain, burning, frequency and urgency of urination [FDA]."], paed: ["< 12 years: ask a doctor [FDA]."] },
  adult: [["Urinary discomfort (≥ 12 years)", "2 tablets with a full glass of water 3 times a day; drink plenty of fluids; not > 3 days unless directed [FDA]."]],
  paed: { tiers: ["< 12 years: ask a doctor [FDA].", "Children/teenagers with chickenpox or flu-like illness: do not use (Reye's) [FDA]."], transition: "Adult dose from 12 years.", calcNote: "Fixed dose; no calculator." },
  adj: { other: "Does not cure UTI — see a doctor, especially for first-time symptoms [FDA]. Stomach-bleeding warning (NSAID) [FDA]." },
  tox: { human: "Salicylate toxicity in overdose [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "As for salicylate poisoning [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Salicylate (including aspirin) allergy [FDA].", "Children/teenagers recovering from viral illness [FDA]."],
  ae: { common: ["Nausea, stomach upset [UNVERIFIED-KNOWLEDGE]."], serious: ["GI bleeding [FDA]", "Reye's syndrome [FDA]"] },
  monitor: ["Fever, back pain, blood in urine — see a doctor (possible pyelonephritis) [UNVERIFIED-KNOWLEDGE]."],
  local: notBT(),
  calc: [],
  sources: [FDA("Cystex urinary pain relief tablets (methenamine 162 mg, sodium salicylate 162.5 mg) — Clarion Brands", "ac0f9a8c-164a-4908-8b1d-bb714a82550d", "2026-12-03"), NEML_SRC],
  dose: { tagline: "Methenamine/sodium salicylate — 2 tablets 3 times daily with water; max 3 days (≥ 12 years).",
    adult: [{ ind: "Urinary discomfort", text: "2 tablets 3×/day ≤ 3 days." }],
    child: [{ ind: "< 12 years", text: "Ask a doctor." }] }
});

FDB_M("dextrose-fructose-phosphoric-acid", {
  inn: "Phosphorated carbohydrate solution: dextrose 1.87 g + fructose 1.87 g + phosphoric acid 21.5 mg per 5 mL (Emetrol-type)", atc: "A04AD", cls: "Antinauseant (OTC)", risk: "Standard",
  linked: ["dextrose", "fructose", "ondansetron"],
  forms: ["Oral solution per 5 mL: dextrose 1.87 g, levulose (fructose) 1.87 g, phosphoric acid 21.5 mg [FDA]."],
  moa: "Hyperosmolar sugar solution thought to reduce gastric smooth-muscle contraction [UNVERIFIED-KNOWLEDGE].",
  pk: ["Undiluted; no fluids just before or after [FDA]."],
  ind: { adult: ["Relief of upset stomach with nausea [FDA]."], paed: ["From 2 years [FDA]."] },
  adult: [["Nausea (≥ 12 years)", "15–30 mL; repeat every 15 minutes until distress subsides; not > 5 doses in 1 hour [FDA]."]],
  paed: { tiers: ["2–< 12 years: 5–10 mL; repeat every 15 min; ≤ 5 doses/hour [FDA].", "< 2 years: not labelled [UNVERIFIED-KNOWLEDGE]."], transition: "Adult dose from 12 years.", calcNote: "Fixed age doses." },
  adj: { other: "Diabetes: ask a doctor (sugar content) [FDA]." },
  tox: { human: "Hereditary fructose intolerance: hypoglycaemia, liver injury [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "Supportive [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Hereditary fructose intolerance [FDA].", "Allergy to ingredients [FDA]."],
  ae: { common: ["Abdominal pain, diarrhoea with large doses [UNVERIFIED-KNOWLEDGE]."], serious: [] },
  monitor: ["Persisting or recurring nausea, or possible pregnancy — see a doctor [UNVERIFIED-KNOWLEDGE]."],
  local: notBT(),
  calc: [],
  sources: [FDA("Anti-Nausea liquid (dextrose 1.87 g, levulose 1.87 g, phosphoric acid 21.5 mg/5 mL) — OTC", "b2f0e93f-a2e9-4970-bfb8-de30a6247813", "2026-11-11"), NEML_SRC],
  dose: { tagline: "Emetrol-type solution — 15–30 mL (adults) or 5–10 mL (2–11 y) every 15 min; max 5 doses/hour; undiluted.",
    adult: [{ ind: "Nausea", text: "15–30 mL q15min; ≤ 5 doses/h." }],
    child: [{ ind: "2–11 years", text: "5–10 mL q15min; ≤ 5 doses/h." }] }
});

FDB_M("calcium-carbonate-magnesium-hydroxide-simethicone", {
  inn: "Calcium carbonate 800 mg + magnesium hydroxide 270 mg + simethicone 80 mg per 10 mL (Mylanta Supreme/Rolaids-type)", atc: "A02AX", cls: "Antacid + antifoam (OTC)", risk: "Standard",
  linked: ["calcium-carbonate", "magnesium-hydroxide", "aluminium-magnesium-hydroxide-simethicone", "famotidine-calcium-carbonate-magnesium-hydroxide"],
  forms: ["Suspension per 10 mL: calcium carbonate 800 mg, magnesium hydroxide 270 mg, simethicone 80 mg [FDA]. Chewable tablet versions exist [UNVERIFIED-KNOWLEDGE]."],
  moa: "Neutralises gastric acid; simethicone breaks gas bubbles [UNVERIFIED-KNOWLEDGE].",
  pk: ["Shake well; between meals and at bedtime [FDA]."],
  ind: { adult: ["Heartburn, sour stomach, acid indigestion and gas [FDA]."], paed: ["< 12 years: ask a doctor [FDA]."] },
  adult: [["Heartburn / gas (≥ 12 years)", "10–20 mL between meals, at bedtime or as directed; max 60 mL/24 h; max dose not > 2 weeks [FDA]."]],
  paed: { tiers: ["< 12 years: ask a doctor [FDA]."], transition: "Adult dose from 12 years.", calcNote: "Fixed dose; no calculator." },
  adj: { renal: "Kidney disease: ask a doctor (magnesium, calcium) [FDA].", other: "Separate from tetracyclines, quinolones, iron, levothyroxine by 2 h [UNVERIFIED-KNOWLEDGE]." },
  tox: { human: "Hypercalcaemia/milk-alkali syndrome; hypermagnesaemia in renal failure [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "Stop; supportive [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Magnesium-restricted diet or kidney disease without medical advice [FDA]."],
  ae: { common: ["Constipation or diarrhoea [UNVERIFIED-KNOWLEDGE]."], serious: [] },
  monitor: ["Symptoms > 2 weeks — see a doctor [FDA]."],
  local: notBT(),
  calc: [],
  sources: [FDA("Antacid and Antigas liquid (calcium carbonate 800 mg, magnesium hydroxide 270 mg, simethicone 80 mg/10 mL) — CVS", "4db47330-7f5d-a367-e063-6394a90a3759", "2026-11-23"), NEML_SRC],
  dose: { tagline: "Calcium carbonate/Mg hydroxide/simethicone — 10–20 mL as needed; max 60 mL/day, ≤ 2 weeks at max.",
    adult: [{ ind: "Heartburn / gas", text: "10–20 mL; max 60 mL/24 h." }],
    child: [{ ind: "< 12 years", text: "Ask a doctor." }] }
});

FDB_M("essential-oil-mouthrinse", {
  inn: "Eucalyptol 0.092% + menthol 0.042% + methyl salicylate 0.060% + thymol 0.064% mouthrinse (Listerine-type)", atc: "A01AB", cls: "Antiplaque/antigingivitis mouthrinse (OTC)", risk: "Standard",
  linked: ["chlorhexidine", "cetylpyridinium", "menthol"],
  forms: ["Mouthrinse: eucalyptol 0.092%, menthol 0.042%, methyl salicylate 0.060%, thymol 0.064% (some contain alcohol) [FDA]."],
  moa: "Essential oils disrupt bacterial cell walls in dental plaque [UNVERIFIED-KNOWLEDGE].",
  pk: ["Rinse; do not swallow [FDA]."],
  ind: { adult: ["Helps prevent and reduce plaque and gingivitis [FDA]."], paed: ["Not under 12 years [FDA]."] },
  adult: [["Plaque/gingivitis", "Rinse with 20 mL full strength for 30 seconds morning and night; do not swallow [FDA]."]],
  paed: { tiers: ["< 12 years: do not use [FDA]."], transition: "From 12 years.", calcNote: "Topical; no calculator." },
  adj: { other: "Alcohol-containing versions: avoid in alcohol-dependence treatment (disulfiram, metronidazole) [UNVERIFIED-KNOWLEDGE]." },
  tox: { human: "Swallowing large amounts (children): ethanol and methyl salicylate toxicity [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "Poison centre [FDA]." },
  contra: ["Children under 12 [FDA]."],
  ae: { common: ["Burning taste, temporary tooth staining [UNVERIFIED-KNOWLEDGE]."], serious: [] },
  monitor: ["Persistent gum symptoms — see a dentist [FDA]."],
  local: notBT(),
  calc: [],
  sources: [FDA("Listerine Clinical Solutions Gum Health mouthrinse (eucalyptol, menthol, methyl salicylate, thymol) — Kenvue", "06e1122b-1100-43c0-e063-6394a90a2e78", "2025-04-22"), NEML_SRC],
  dose: { tagline: "Essential-oil mouthrinse — 20 mL for 30 seconds twice daily; do not swallow; not under 12.",
    adult: [{ ind: "Plaque/gingivitis", text: "20 mL rinse 30 s twice daily." }],
    child: [{ ind: "< 12 years", text: "Do not use." }] }
});

/*NEXT*/
})();
