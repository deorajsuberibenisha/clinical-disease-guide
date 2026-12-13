/* Clinical Disease Guide — Drug monograph database, batch CU-125 (13 Dec 2026): see FDB_M records below — current FDA labels (DailyMed set IDs).
   Sources: current FDA labels (DailyMed set IDs) — fixed-dose combination products; shown in the A–Z via fdbExtra.
   Same rules as js/fdb-a2.js. Uses FDB_M from js/fdb-a2.js (must load after it). */
(function () { // CU-125 scope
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

FDB_M("loperamide-simethicone", {
  inn: "Loperamide + simeticone (simethicone) (OTC)", atc: "A07DA53", cls: "Antidiarrhoeal + antiflatulent", risk: "Standard",
  linked: ["loperamide"],
  forms: ["Caplets loperamide 2 mg / simethicone 125 mg [FDA]."],
  moa: "μ-opioid gut motility slowing plus gas-bubble dispersal [UNVERIFIED-KNOWLEDGE].",
  pk: ["Empty stomach, with water [FDA]."],
  ind: { adult: ["Diarrhoea with bloating, pressure and cramps (gas) [FDA]."], paed: ["From 6 years (weight/age bands) [FDA]."] },
  adult: [["Acute diarrhoea with gas", "2 caplets after the first loose stool, then 1 after each further loose stool; max 4 in 24 h; drink plenty of clear fluids [FDA]."]],
  paed: { tiers: ["9–11 years (27–43 kg): 1 caplet after first loose stool, ½ after each further; max 3/24 h [FDA].", "6–8 years (22–27 kg): 1 then ½; max 2/24 h [FDA].", "2–5 years: ask a doctor; < 2 years: do not use [FDA]."], transition: "Adult dose from 12 years.", calcNote: "Age/weight bands; no calculator." },
  adj: { hepatic: "Caution (loperamide metabolism) [UNVERIFIED-KNOWLEDGE]." },
  tox: { human: "Ileus, CNS depression; cardiac arrhythmia (QT, torsades) with high doses [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "Naloxone; ECG monitoring [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Bloody or black stool [FDA].", "Difficulty swallowing [FDA].", "Fever or mucus in stool (dysentery) — ask a doctor [UNVERIFIED-KNOWLEDGE]."],
  ae: { common: ["Constipation, abdominal cramps, nausea [UNVERIFIED-KNOWLEDGE]."], serious: ["Cardiac arrhythmias with doses above label [UNVERIFIED-KNOWLEDGE]"] },
  monitor: ["Stop if diarrhoea > 2 days; hydration [UNVERIFIED-KNOWLEDGE]."],
  local: notBT(),
  calc: [],
  sources: [FDA("Loperamide HCl 2 mg / simethicone 125 mg caplets (IMODIUM MULTI-SYMPTOM generic, OTC)", "065699b5-217e-432f-a253-cea2d3f62233", "2026-08-26"), NEML_SRC],
  dose: { tagline: "Loperamide + simethicone (OTC) — 2 caplets then 1 after each loose stool, max 4/day; children by age band from 6 years.",
    adult: [{ ind: "Diarrhoea with gas", text: "2 then 1 per loose stool; max 4/day." }],
    child: [{ ind: "6–11 years", text: "1 then ½ per loose stool; max 2–3/day." }] }
});

FDB_M("famotidine-calcium-carbonate-magnesium-hydroxide", {
  inn: "Famotidine + calcium carbonate + magnesium hydroxide (chewable, OTC)", atc: "A02BA53", cls: "H2 blocker + antacids", risk: "Standard",
  linked: ["famotidine", "calcium-carbonate", "magnesium-hydroxide", "aluminium-magnesium-hydroxide-simethicone"],
  forms: ["Chewable tablets famotidine 10 mg / calcium carbonate 800 mg / magnesium hydroxide 165 mg [FDA]."],
  moa: "Immediate neutralisation plus longer H2-mediated acid reduction [UNVERIFIED-KNOWLEDGE].",
  pk: ["Chew completely [FDA]."],
  ind: { adult: ["Heartburn with acid indigestion and sour stomach [FDA]."], paed: ["≥ 12 years [FDA]."] },
  adult: [["Heartburn", "Chew 1 tablet; max 2 in 24 h [FDA]."]],
  paed: { tiers: ["≥ 12 years: adult dose [FDA].", "< 12 years: ask a doctor [FDA]."], transition: "Same.", calcNote: "Fixed dose; no calculator." },
  adj: { renal: "Kidney disease: ask a doctor (magnesium, famotidine) [UNVERIFIED-KNOWLEDGE]." },
  tox: { human: "Hypercalcaemia/hypermagnesaemia with excess [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "Supportive [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Painful swallowing, vomiting blood, bloody/black stools — see a doctor [FDA].", "With other acid reducers [FDA]."],
  ae: { common: ["Constipation or diarrhoea, headache [UNVERIFIED-KNOWLEDGE]."], serious: ["Masking of serious upper-GI disease [UNVERIFIED-KNOWLEDGE]"] },
  monitor: ["Heartburn > 14 days: see a doctor [UNVERIFIED-KNOWLEDGE]."],
  local: notBT(),
  calc: [],
  sources: [FDA("PEPCID COMPLETE (famotidine, calcium carbonate, magnesium hydroxide) chewable tablets (OTC)", "f0e08608-e9b0-3203-e053-2995a90adfbd", "2026-12-02"), NEML_SRC],
  dose: { tagline: "Famotidine + antacids chewable (OTC) — chew 1 tablet, max 2/day, from 12 years.",
    adult: [{ ind: "Heartburn", text: "Chew 1; max 2/day." }],
    child: [{ ind: "≥ 12 years", text: "As adults." }] }
});

FDB_M("aluminium-magnesium-hydroxide-simethicone", {
  inn: "Aluminium hydroxide + magnesium hydroxide + simeticone (oral suspension, OTC)", atc: "A02AF02", cls: "Antacid + antiflatulent", risk: "Standard",
  linked: ["aluminium-hydroxide", "magnesium-hydroxide", "famotidine-calcium-carbonate-magnesium-hydroxide"],
  forms: ["Suspension per 5 mL: aluminium hydroxide 200 mg, magnesium hydroxide 200 mg, simethicone 20 mg (stronger versions marketed) [FDA]."],
  moa: "Acid neutralisation; aluminium constipating and magnesium laxative effects balance [UNVERIFIED-KNOWLEDGE].",
  pk: ["Four times daily [FDA]."],
  ind: { adult: ["Acid indigestion, heartburn, sour or upset stomach, and gas bloating [FDA]."], paed: ["≥ 12 years [FDA]."] },
  adult: [["Dyspepsia / gas", "Shake; 10–20 mL four times daily; max 80 mL in 24 h; maximum dose not > 2 weeks [FDA]."]],
  paed: { tiers: ["≥ 12 years: adult dose [FDA].", "< 12 years: consult a physician [FDA]."], transition: "Same.", calcNote: "Fixed volumes; no calculator." },
  adj: { renal: "Kidney disease: ask a doctor (aluminium and magnesium accumulate) [UNVERIFIED-KNOWLEDGE].", other: "Separate from tetracyclines, quinolones, iron, levothyroxine by ≥ 2 h [UNVERIFIED-KNOWLEDGE]." },
  tox: { human: "Hypermagnesaemia in renal failure [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "Supportive [UNVERIFIED-KNOWLEDGE]." },
  contra: ["None stated beyond kidney-disease caution [UNVERIFIED-KNOWLEDGE]."],
  ae: { common: ["Diarrhoea or constipation [UNVERIFIED-KNOWLEDGE]."], serious: ["Hypophosphataemia with prolonged aluminium use [UNVERIFIED-KNOWLEDGE]"] },
  monitor: ["Persistent symptoms > 2 weeks: see a doctor [UNVERIFIED-KNOWLEDGE]."],
  local: notBT(),
  calc: [],
  sources: [FDA("Aluminum hydroxide / magnesium hydroxide / simethicone oral suspension (MYLANTA/MAALOX type; OTC monograph M001)", "08df7403-9ee3-4a43-a151-c1a6ef7a7549", "2026-06-10"), NEML_SRC],
  dose: { tagline: "Antacid + simethicone suspension (OTC) — 10–20 mL four times daily, max 80 mL/day, ≤ 2 weeks.",
    adult: [{ ind: "Heartburn / indigestion / gas", text: "10–20 mL QDS; max 80 mL/day." }],
    child: [{ ind: "≥ 12 years", text: "As adults." }] }
});

FDB_M("docusate-sennosides", {
  inn: "Docusate sodium + sennosides (OTC)", atc: "A06AB56", cls: "Stool softener + stimulant laxative", risk: "Standard",
  linked: ["docusate-sodium", "senna", "macrogol"],
  forms: ["Tablets docusate sodium 50 mg / sennosides 8.6 mg [FDA]."],
  moa: "Surfactant stool softening plus colonic stimulation [UNVERIFIED-KNOWLEDGE].",
  pk: ["Bowel movement in 6–12 h; preferably at bedtime [FDA]."],
  ind: { adult: ["Occasional constipation [FDA]."], paed: ["From 2 years (age bands) [FDA]."] },
  adult: [["Constipation", "Start 2 tablets once daily; max 4 tablets twice daily; ≤ 1 week unless advised [FDA]."]],
  paed: { tiers: ["6 to < 12 years: start 1 tablet once daily; max 2 twice daily [FDA].", "2 to < 6 years: start ½ tablet once daily; max 1 twice daily [FDA].", "< 2 years: ask a doctor [FDA]."], transition: "Adult dose from 12 years.", calcNote: "Age bands; no calculator." },
  adj: { other: "Opioid-induced constipation commonly treated with senna-based regimens [UNVERIFIED-KNOWLEDGE]." },
  tox: { human: "Diarrhoea, electrolyte loss [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "Fluids [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Concurrent mineral oil unless directed [FDA].", "Use > 1 week without advice [FDA].", "Abdominal pain, nausea, vomiting or sudden bowel change > 2 weeks — ask a doctor [UNVERIFIED-KNOWLEDGE]."],
  ae: { common: ["Cramping, diarrhoea [UNVERIFIED-KNOWLEDGE]."], serious: ["Rectal bleeding or no movement after use — stop and see a doctor [UNVERIFIED-KNOWLEDGE]"] },
  monitor: ["Response [UNVERIFIED-KNOWLEDGE]."],
  local: notBT(),
  calc: [],
  sources: [FDA("Docusate sodium 50 mg / sennosides 8.6 mg tablets (SENOKOT-S type; OTC monograph M007)", "0a4d3265-080c-d2ed-e063-6394a90adbee", "2026-11-04"), NEML_SRC],
  dose: { tagline: "Docusate + senna (OTC) — 2 tablets at bedtime, up to 4 twice daily; children by age from 2 years.",
    adult: [{ ind: "Occasional constipation", text: "2 at bedtime → max 4 BD." }],
    child: [{ ind: "2–11 years", text: "½–1 tablet daily start; max 1–2 BD by age." }] }
});

FDB_M("peg-3350-electrolytes", {
  inn: "Macrogol 3350 + electrolytes (4-litre bowel preparation)", atc: "A06AD65", cls: "Osmotic bowel-preparation (high-volume PEG)", risk: "Standard",
  linked: ["macrogol", "peg-3350-electrolytes-ascorbate", "sodium-sulfate-potassium-magnesium"],
  forms: ["Powder for 4 L: PEG 3350 236 g, sodium sulfate 22.74 g, sodium bicarbonate 6.74 g, NaCl 5.86 g, KCl 2.97 g [FDA]."],
  moa: "Iso-osmotic lavage with negligible net fluid/electrolyte shift [UNVERIFIED-KNOWLEDGE].",
  pk: ["Bowel movement in about 1 h [FDA]."],
  ind: { adult: ["Bowel cleansing before colonoscopy and barium enema in adults [FDA]."], paed: ["Not in this label [UNVERIFIED-KNOWLEDGE]."] },
  adult: [["Colonoscopy prep", "Reconstitute to 4 L; drink 240 mL every 10 min until finished or effluent clear, starting the evening before [FDA]."]],
  paed: { tiers: ["Not in this label [UNVERIFIED-KNOWLEDGE]."], transition: "Adults.", calcNote: "Fixed volume; no calculator." },
  adj: { other: "Aspiration risk if impaired gag reflex; NG administration possible [UNVERIFIED-KNOWLEDGE]." },
  tox: { human: "Fluid/electrolyte disturbance [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "Supportive [UNVERIFIED-KNOWLEDGE]." },
  contra: ["GI obstruction; bowel perforation; toxic colitis/megacolon; gastric retention; ileus [FDA].", "Hypersensitivity [FDA]."],
  ae: { common: ["Nausea, abdominal fullness, bloating, cramps, vomiting [UNVERIFIED-KNOWLEDGE]."], serious: ["Electrolyte abnormalities, arrhythmia, seizures [FDA]", "Aspiration [UNVERIFIED-KNOWLEDGE]"] },
  monitor: ["Electrolytes in at-risk patients [UNVERIFIED-KNOWLEDGE]."],
  local: notBT(),
  calc: [],
  sources: [FDA("GOLYTELY (PEG 3350 and electrolytes for oral solution) — Braintree", "57d22b0b-1ae0-4203-babc-f3bac17bd1c9", "2026-10-08"), NEML_SRC],
  dose: { tagline: "4-litre PEG-electrolyte bowel prep — 240 mL every 10 min until clear.",
    adult: [{ ind: "Colonoscopy / barium enema prep", text: "4 L: 240 mL every 10 min." }],
    child: [{ ind: "—", text: "Not in this label." }] }
});

/*NEXT*/
})();
