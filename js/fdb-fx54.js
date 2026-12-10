/* Clinical Disease Guide — Drug monograph database, batch FX-54 (10 Dec 2026): methylcellulose, polycarbophil-calcium, homatropine-methylbromide, magnesium-carbonate, sodium-sulfate.
   Remaining index drugs with current labels. Sources: FDA labels (DailyMed set IDs) unless tagged otherwise.
   Same rules as js/fdb-a2.js. Uses FDB_M from js/fdb-a2.js (must load after it). */
(function () { // FX-54 scope
const NEML_SRC = ["BT-NEML", "National Essential Medicines List 2025 — Ministry of Health, Bhutan", ""];
const ISMP_SRC = ["ISMP", "ISMP list of high-alert medications in acute care settings — ISMP/ECRI", "https://home.ecri.org/blogs/guidance-insights-tools/high-alert-medications-in-acute-care-settings"];
const CU_DM = id => "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=" + id;
const notBT = (alt) => ({ neml: "Not on the Bhutan NEML 2025 [BT-NEML]." + (alt ? " " + alt : ""), strengths: "Not available through the Bhutan formulary.", stg: "Not in Bhutan STG 2024 [BT-STG]." });
const LD = "Animal LD50: Not established in primary source. [NEP]";
const ADULT = { min_age_months: 216, max_age_months: null, min_weight_kg: null, max_weight_kg: null };
const pop = (a, b, w1, w2) => ({ min_age_months: a, max_age_months: b, min_weight_kg: w1, max_weight_kg: w2 });
const DM = (t, org, d, set) => ["FDA", t + " — " + org + ", DailyMed label " + d, "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=" + set];
const OPI = "High-alert medication (opioid, oral) [ISMP]";
const CHOKE = "Choking: take with a full glass (8 oz) of fluid; do not use with swallowing difficulty; seek care for chest pain, vomiting or trouble swallowing/breathing [FDA].";

FDB_M("methylcellulose", {
  inn: "Methylcellulose", atc: "A06AC06", cls: "Bulk-forming (non-fermentable) fibre laxative",
  linked: ["ispaghula", "lactulose", "macrogol"],
  forms: ["Powder 2 g per rounded tablespoon (Citrucel); caplets 500 mg [FDA]."],
  moa: "Absorbs water to bulk and soften stool; not fermented, so less gas [UNVERIFIED-KNOWLEDGE].",
  pk: ["Not absorbed; works in 12–72 h [FDA]."],
  ind: { adult: ["Occasional constipation [FDA]."], paed: ["≥ 6 y [FDA]."] },
  adult: [["Constipation (≥ 12 y)", "Start 1 rounded tablespoon (2 g) in ≥ 8 oz cold water; increase 1 tablespoon at a time up to 3 times daily [FDA]."]],
  paed: { tiers: ["6–11 y: start 2 level teaspoons (sugar-free) or 2.5 level teaspoons (orange); up to 3 times daily [FDA].", "< 6 y: ask a doctor [FDA]."], transition: "Adult dose from 12 y.", calcNote: "Spoon dosing — no calculator." },
  adj: {},
  tox: { human: "Oesophageal or bowel obstruction if taken without enough fluid [FDA].", animal: LD, manage: "Urgent care for choking [FDA]." },
  contra: ["Difficulty swallowing [FDA].", "Ask a doctor: abdominal pain, nausea, vomiting, bowel-habit change > 2 weeks [FDA]."],
  ae: { common: ["Bloating (less than psyllium) [UNVERIFIED-KNOWLEDGE]."], serious: [CHOKE] },
  monitor: ["Stop and see a doctor if constipation > 7 days or rectal bleeding [FDA]."],
  local: notBT(),
  calc: [],
  sources: [DM("CITRUCEL (methylcellulose) fiber powder — OTC Drug Facts", "Haleon", "2026-03", "9d5f2244-a610-4d45-b6e8-e79bb17a558f"), NEML_SRC],
  dose: { tagline: "Non-gassy fibre laxative — 2 g in a full glass of water up to 3 times daily; choking risk without fluid.",
    adult: [{ ind: "Constipation", text: "1 tbsp up to TDS." }],
    child: [{ ind: "6–11 y", text: "2–2.5 tsp up to TDS." }] }
});

FDB_M("polycarbophil-calcium", {
  inn: "Calcium polycarbophil", atc: "A06AC08", cls: "Bulk-forming synthetic fibre laxative",
  linked: ["methylcellulose", "ispaghula", "lactulose"],
  forms: ["Caplets 625 mg (= 500 mg polycarbophil; 125 mg calcium) (FiberCon) [FDA]."],
  moa: "Hydrophilic resin that bulks stool; also absorbs free water in diarrhoea [UNVERIFIED-KNOWLEDGE].",
  pk: ["Not absorbed; calcium released [UNVERIFIED-KNOWLEDGE]; 12–72 h [FDA]."],
  ind: { adult: ["Occasional constipation [FDA]."], paed: ["Under 12 ask a doctor [FDA]."] },
  adult: [["Constipation (≥ 12 y)", "2 caplets per dose with a full glass of fluid; max 8 caplets/24 h; 1–3 days for full effect; ≤ 7 days unless directed [FDA]."]],
  paed: { tiers: ["< 12 y: ask a doctor [FDA]."], transition: "Adult dose from 12 y.", calcNote: "Caplet count — no calculator." },
  adj: {},
  tox: { human: "Obstruction without enough fluid [FDA].", animal: LD, manage: "Urgent care for choking [FDA]." },
  contra: ["Difficulty swallowing [FDA].", "Ask a doctor: abdominal pain, nausea, vomiting [FDA]."],
  ae: { common: ["Bloating [UNVERIFIED-KNOWLEDGE]."], serious: [CHOKE] },
  monitor: ["Separate other drugs by 2 h (calcium binds tetracyclines, quinolones) [FDA]."],
  local: notBT(),
  calc: [],
  sources: [DM("FIBERCON (calcium polycarbophil 625 mg) caplets — OTC Drug Facts", "Medtech Products", "2026-08", "59534afd-fe38-818a-e063-6394a90a21ea"), NEML_SRC],
  dose: { tagline: "Fibre laxative caplets — 2 caplets with a full glass of water, max 8 per day.",
    adult: [{ ind: "Constipation", text: "2 caplets/dose; max 8/day." }],
    child: [{ ind: "< 12 y", text: "Ask a doctor." }] }
});

FDB_M("homatropine-methylbromide", {
  inn: "Homatropine methylbromide", atc: "A03CB", cls: "Quaternary antimuscarinic (abuse deterrent in hydrocodone cough products)", risk: OPI,
  linked: ["hydrocodone", "atropine", "glycopyrronium"],
  forms: ["Tablets/oral solution: hydrocodone 5 mg + homatropine methylbromide 1.5 mg per tablet or 5 mL (CII) [FDA]."],
  moa: "Peripheral antimuscarinic; sub-therapeutic dose added to discourage overdose; hydrocodone suppresses cough [UNVERIFIED-KNOWLEDGE].",
  pk: ["Hydrocodone via CYP3A4 [FDA]."],
  ind: { adult: ["Symptomatic relief of cough in adults ≥ 18 y (combination) [FDA]."], paed: ["Not indicated < 18 y; contraindicated < 6 y [FDA]."] },
  adult: [["Cough (≥ 18 y)", "1 tablet or 5 mL every 4–6 h as needed; max 6 tablets or 30 mL in 24 h; reassess unresponsive cough within 5 days [FDA]."]],
  paed: { tiers: ["Contraindicated < 6 y; not indicated < 18 y [FDA]."], transition: "Adults only.", calcNote: "Combination — no calculator; use an accurate mL device." },
  adj: {},
  tox: { human: "Opioid overdose: respiratory depression, coma; anticholinergic signs [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "Naloxone, ventilation [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Children under 6 years [FDA].", "Significant respiratory depression [FDA].", "Acute or severe asthma unmonitored [FDA].", "GI obstruction or paralytic ileus [FDA].", "Hypersensitivity to hydrocodone or homatropine [FDA]."],
  ae: { common: ["Sedation, dizziness, nausea, constipation, dry mouth [UNVERIFIED-KNOWLEDGE]."], serious: ["Addiction, respiratory depression, death (boxed) [FDA]"] },
  monitor: ["Breathing in the first 24–72 h [FDA].", "Avoid CYP3A4 inhibitors, benzodiazepines, alcohol [FDA]."],
  local: notBT(),
  calc: [],
  sources: [DM("Hydrocodone bitartrate and homatropine methylbromide tablets", "KVK-Tech", "2026-08", "26d7c90c-5e6b-4bdb-b06f-c76173a01c21"), ISMP_SRC, NEML_SRC],
  dose: { tagline: "Antimuscarinic partner in hydrocodone cough tablets/syrup — adults only, 1 tablet or 5 mL every 4–6 h (max 6/day).",
    boxedTitle: "WARNING: ADDICTION, ABUSE, AND MISUSE; LIFE-THREATENING RESPIRATORY DEPRESSION; ACCIDENTAL INGESTION; MEDICATION ERRORS; CYTOCHROME P450 3A4 INTERACTION; CONCOMITANT USE WITH BENZODIAZEPINES OR OTHER CNS DEPRESSANTS; INTERACTION WITH ALCOHOL; NEONATAL OPIOID WITHDRAWAL SYNDROME",
    boxed: "Addiction, Abuse, and Misuse. Hydrocodone bitartrate and homatropine methylbromide exposes patients and other users to the risks of opioid addiction, abuse, and misuse, which can lead to overdose and death. Reserve hydrocodone bitartrate and homatropine methylbromide for use in adult patients for whom the benefits of cough suppression are expected to outweigh the risks, and in whom an adequate assessment of the etiology of the cough has been made. Assess each patient’s risk prior to prescribing hydrocodone bitartrate and homatropine methylbromide, prescribe hydrocodone bitartrate and homatropine methylbromide for the shortest duration that is consistent with individual patient treatment goals, monitor all patients regularly for the development of addition or abuse, and refill only after reevaluation of the need for continued treatment Life-Threatening Respiratory Depression. Serious, life-threatening, or fatal respiratory depression may occur with use of hydrocodone bitartrate and homatropine methylbromide. Monitor for respiratory depression, especially during initiation of hydrocodone bitartrate and homatropine methylbromide therapy or when used in patients at higher risk Accidental Ingestion. Accidental ingestion of even one dose of hydrocodone bitartrate and homatropine methylbromide, especially by children, can result in a fatal overdose of hydrocodone Risk of Medication Errors. Ensure accuracy when prescribing, dispensing, and administering hydrocodone bitartrate and homatropine methylbromide. Dosing errors can result in accidental overdose and death. Always use an accurate milliliter measuring device when measuring and administering hydrocodone bitartrate and homatropine methylbromide Cytochrome P450 3A4 Interaction. The concomitant use of hydrocodone bitartrate and homatropine methylbromide with all cytochrome P450 3A4 inhibitors may result in an increase in hydrocodone plasma concentrations, which could increase or prolong adverse drug effects and may cause potentially fatal respiratory depression. In addition, discontinuation of a concomitantly used cytochrome P450 3A4 inducer may result in an increase in hydrocodone plasma concentration. Avoid the use of hydrocodone bitartrate and homatropine methylbromide in patients taking a CYP3A4 inhibitor or inducer Risks From Concomitant Use With Benzodiazepines or Other CNS Depressants. Concomitant use of opioids with benzodiazepines or other central nervous system (CNS) depressants, including alcohol, may result in profound sedation, respiratory depression, coma, and death. Avoid the use of hydrocodone bitartrate and homatropine methylbromide in patients taking benzodiazepines, other CNS depressants, or alcohol. Interaction with Alcohol. Instruct patients not to consume alcoholic beverages or use prescription or non-prescription products that contain alcohol while taking hydrocodone bitartrate and homatropine methylbromide. The co-ingestion of alcohol with hydrocodone bitartrate and homatropine methylbromide may result in increased plasma levels and a potentially fatal overdose of hydrocodone Neonatal Opioid Withdrawal Syndrome. Hydrocodone bitartrate and homatropine methylbromide is not recommended for use in pregnant women. Advise pregnant women using opioids for an extended period of time of the risk of Neonatal Opioid Withdrawal Syndrome, which may be life-threatening if not recognized and treated. Ensure that management by neonatology experts will be available at delivery.",
    adult: [{ ind: "Cough", text: "1 tab/5 mL q4–6h (max 6)." }],
    child: [{ ind: "—", text: "Not < 18 y." }] }
});

FDB_M("magnesium-carbonate", {
  inn: "Magnesium carbonate", atc: "A02AA01", cls: "Antacid (often with aluminium hydroxide and alginate)",
  linked: ["aluminium-hydroxide", "calcium-carbonate", "magnesium-oxide"],
  forms: ["Chewable tablets: aluminium hydroxide 160 mg + magnesium carbonate 105 mg (with alginic acid) [FDA]."],
  moa: "Neutralises gastric acid; alginate forms a raft [UNVERIFIED-KNOWLEDGE].",
  pk: ["Minimal Mg absorption; renal excretion [UNVERIFIED-KNOWLEDGE]."],
  ind: { adult: ["Heartburn, acid indigestion, sour stomach [FDA]."], paed: ["Adult product [UNVERIFIED-KNOWLEDGE]."] },
  adult: [["Heartburn", "Chew 2–4 tablets four times daily after meals and at bedtime; max 16 tablets/24 h; not max dose > 2 weeks [FDA]."]],
  paed: { tiers: ["Ask a doctor [UNVERIFIED-KNOWLEDGE]."], transition: "Adults.", calcNote: "Combination — no calculator." },
  adj: { renal: "Ask a doctor in kidney disease (Mg, Al accumulation) [UNVERIFIED-KNOWLEDGE]." },
  tox: { human: "Hypermagnesaemia in renal failure [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "Poison centre [FDA]." },
  contra: ["Severe renal impairment (relative) [UNVERIFIED-KNOWLEDGE]."],
  ae: { common: ["Diarrhoea (Mg) or constipation (Al) [UNVERIFIED-KNOWLEDGE]."], serious: ["—"] },
  monitor: ["Separate from tetracyclines, quinolones, iron [UNVERIFIED-KNOWLEDGE]."],
  local: notBT(),
  calc: [],
  sources: [DM("Equate Extra Strength Antacid (aluminium hydroxide/magnesium carbonate) chewable tablets — OTC Drug Facts", "Wal-Mart Stores", "2026-12", "448d1c72-2308-4041-8ba6-dd1e0802cc47"), NEML_SRC],
  dose: { tagline: "Antacid (with aluminium hydroxide/alginate) — chew 2–4 tablets after meals and at bedtime, max 16/day.",
    adult: [{ ind: "Heartburn", text: "2–4 tabs QDS (max 16)." }],
    child: [{ ind: "—", text: "Ask a doctor." }] }
});

FDB_M("sodium-sulfate", {
  inn: "Sodium sulfate (bowel preparation)", atc: "A06AD13", cls: "Osmotic sulfate bowel cleanser",
  linked: ["magnesium-sulfate", "macrogol", "sodium-picosulfate"],
  forms: ["SUPREP kit: per 6-oz bottle sodium sulfate 17.5 g + potassium sulfate 3.13 g + magnesium sulfate 1.6 g; paediatric 4.5-oz bottles [FDA]."],
  moa: "Non-absorbed sulfate retains water in the colon [UNVERIFIED-KNOWLEDGE].",
  pk: ["Mostly excreted in faeces [UNVERIFIED-KNOWLEDGE]."],
  ind: { adult: ["Colon cleansing before colonoscopy, adults and children ≥ 12 y [FDA]."], paed: ["≥ 12 y [FDA]."] },
  adult: [["Colonoscopy prep", "Split dose: one diluted 6-oz bottle the evening before and one the morning of the procedure, each followed by extra water; stop all fluids ≥ 2 h before [FDA]."]],
  paed: { tiers: ["12–17 y: two 4.5-oz doses (6-oz doses added no benefit, more GI effects) [FDA]."], transition: "Adult 6-oz doses.", calcNote: "Kit dosing — no calculator." },
  adj: { renal: "Caution — risk of renal injury; check labs [FDA]." },
  tox: { human: "Fluid/electrolyte shifts, arrhythmia, seizures [FDA].", animal: LD, manage: "Correct fluids and electrolytes [UNVERIFIED-KNOWLEDGE]." },
  contra: ["GI obstruction or ileus [FDA].", "Bowel perforation [FDA].", "Toxic colitis or toxic megacolon [FDA].", "Gastric retention [FDA].", "Hypersensitivity [FDA]."],
  ae: { common: ["Discomfort, distension, abdominal pain, nausea, vomiting [FDA]."], serious: ["Serious fluid/electrolyte abnormalities [FDA]", "Arrhythmia, seizures, renal injury, mucosal ulceration [FDA]"] },
  monitor: ["Hydration; electrolytes in high-risk patients [FDA]."],
  local: notBT(),
  calc: [],
  sources: [DM("SUPREP Bowel Prep Kit (sodium, potassium and magnesium sulfates)", "Braintree Laboratories", "2026-10", "2f5f06de-ee98-44c0-be7e-9a998d1e5c16"), NEML_SRC],
  dose: { tagline: "Sulfate bowel prep for colonoscopy — two diluted doses (6 oz adults, 4.5 oz at 12–17 y), evening + morning.",
    adult: [{ ind: "Colonoscopy", text: "2 × 6 oz split." }],
    child: [{ ind: "12–17 y", text: "2 × 4.5 oz split." }] }
});


})();
/* Brands (PharmEasy India, MedEx Bangladesh), 2026-12-10 */
(function(){ const B = {};
  Object.entries(B).forEach(([id,b]) => { if (window.FDB && window.FDB[id] && !((window.FDB[id].brands||{}).IN||[]).length) window.FDB[id].brands = b; }); })();
