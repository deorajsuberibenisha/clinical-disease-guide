/* Clinical Disease Guide — Drug monograph database, batch CU-19 (10 Dec 2026): moclobemide, pizotifen, alverine, carbocisteine, mianserin.
   Common drugs, priority list. Sources: UK SmPCs (eMC).
   Same rules as js/fdb-a2.js. Uses FDB_M from js/fdb-a2.js (must load after it). */
(function () { // CU-19 scope
const NEML_SRC = ["BT-NEML", "National Essential Medicines List 2025 — Ministry of Health, Bhutan", ""];
const ISMP_SRC = ["ISMP", "ISMP list of high-alert medications in acute care settings — ISMP/ECRI", "https://home.ecri.org/blogs/guidance-insights-tools/high-alert-medications-in-acute-care-settings"];
const CU_DM = id => "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=" + id;
const notBT = (alt) => ({ neml: "Not on the Bhutan NEML 2025 [BT-NEML]." + (alt ? " " + alt : ""), strengths: "Not available through the Bhutan formulary.", stg: "Not in Bhutan STG 2024 [BT-STG]." });
const LD = "Animal LD50: Not established in primary source. [NEP]";
const ADULT = { min_age_months: 216, max_age_months: null, min_weight_kg: null, max_weight_kg: null };
const pop = (a, b, w1, w2) => ({ min_age_months: a, max_age_months: b, min_weight_kg: w1, max_weight_kg: w2 });
FDB_M("moclobemide", {
  inn: "Moclobemide", atc: "N06AG02", cls: "Reversible MAO-A inhibitor (RIMA) antidepressant",
  linked: ["fluoxetine", "mirtazapine", "amitriptyline"],
  forms: ["Tablets 150 mg (Manerix) [UK-SmPC]."],
  moa: "Reversible inhibitor of monoamine oxidase type A, raising noradrenaline, serotonin and dopamine; weaker tyramine effect than older MAOIs [UK-SmPC].",
  pk: ["Peak within 1 h; bioavailability 60% (single) to 80% (repeated) [UK-SmPC].", "Half-life about 3 h (2–4 h); kidney function does not change elimination [UK-SmPC]."],
  ind: { adult: ["Major depression [UK-SmPC].", "Social phobia [UK-SmPC]."], paed: ["Not recommended [UK-SmPC]."] },
  adult: [["Depression", "300 mg/day in 2–3 divided doses after meals; may increase to 600 mg/day after the first week; some manage on 150 mg/day [UK-SmPC]."], ["Social phobia", "300 mg/day for 3 days, then 600 mg/day in 2 doses; assess at 8–12 weeks [UK-SmPC]."], ["Liver impairment or cimetidine", "Reduce the daily dose to one-half or one-third [UK-SmPC]."]],
  paed: { tiers: ["Not recommended [UK-SmPC]."], transition: "Adults.", calcNote: "Fixed divided dose." },
  adj: { renal: "No adjustment [UK-SmPC].", hepatic: "Severe impairment: half to one-third dose [UK-SmPC].", pregnancy: "Safety not established [UK-SmPC].", lactation: "About 1/30 of the dose passes into milk [UK-SmPC].", other: "Avoid large amounts of tyramine-rich food (mature cheese, yeast extracts, fermented soya) and sympathomimetics [UK-SmPC]." },
  tox: { human: "Alone: mild, reversible CNS and GI irritation; mixed overdoses with other CNS drugs can be life-threatening [UK-SmPC].", animal: LD, manage: "Admit and monitor; support vital functions [UK-SmPC]." },
  contra: ["Acute confusional states; phaeochromocytoma; hypersensitivity [UK-SmPC].", "With selegiline, bupropion, triptans, pethidine, tramadol, dextromethorphan, linezolid, SSRIs or serotonergic tricyclics [UK-SmPC].", "Wait 4–5 half-lives after stopping an SSRI before starting [UK-SmPC]."],
  ae: { common: ["Sleep disorder, dizziness, headache, dry mouth, nausea (very common); agitation, anxiety, hypotension, GI upset (common) [UK-SmPC]."], serious: ["Suicidal thoughts, especially early in treatment [UK-SmPC]", "Serotonin syndrome with serotonergic drugs (including buprenorphine) [UK-SmPC]", "Hyponatraemia; confusion [UK-SmPC]"] },
  monitor: ["Mood and suicidality in the first weeks; interacting drugs [UK-SmPC]."],
  local: notBT("Fluoxetine and amitriptyline are the NEML antidepressants [BT-NEML]."),
  calc: [
    { drug: "moclobemide", indication_id: "adult", label: "Depression — 150 mg twice daily after meals (max 600 mg/day)", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 150, unit: "mg", per: "dose" }, interval_h: 12, caps: { max_single: 300, max_daily: 600, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "tablet", strength: 150, unit: "mg" }], rounding: "Whole tablets",
      flags: ["After meals", "Raise only after week 1", "Severe liver disease: half to one-third dose", "Avoid triptans, tramadol, SSRIs, pethidine"], sources: ["UK-SmPC"] }
  ],
  sources: [["UK-SmPC", "Manerix 150 mg film-coated tablets (moclobemide) — SmPC, Viatris, revised Feb 2026 (electronic medicines compendium)", "https://www.medicines.org.uk/emc/product/10614/smpc"], NEML_SRC],
  dose: { tagline: "Reversible MAO-A inhibitor — 300 mg/day in divided doses after meals, up to 600 mg/day.",
    adult: [{ ind: "Depression", text: "150 mg BD → up to 300 mg BD.", calc: ["adult"] }],
    child: [{ ind: "—", text: "Not recommended." }] }
});

FDB_M("pizotifen", {
  inn: "Pizotifen", atc: "N02CX01", cls: "Serotonin (5-HT2) and histamine antagonist — migraine prophylaxis",
  linked: ["propranolol", "topiramate", "amitriptyline"],
  forms: ["Tablets 0.5 mg [UK-SmPC]."],
  moa: "Blocks serotonin and histamine receptors, preventing vascular headache [UNVERIFIED-KNOWLEDGE].",
  pk: ["Bioavailability 78%; peak about 4–5.5 h; mostly glucuronidated [UK-SmPC]."],
  ind: { adult: ["Prevention of recurrent vascular headache: migraine with or without aura, cluster headache [UK-SmPC]."], paed: ["From 2 years [UK-SmPC]."] },
  adult: [["Migraine prevention", "Usually 1.5 mg daily — once at night or in three doses; up to 4.5 mg/day; up to 3 mg as a single dose [UK-SmPC]."]],
  paed: { tiers: ["2 years to adolescence: up to 1.5 mg daily, usually divided; up to 1 mg as a single night dose [UK-SmPC]."], transition: "Adult doses from 18 years.", calcNote: "Fixed doses." },
  adj: { renal: "Caution; dose adjustment may be needed [UK-SmPC].", hepatic: "Caution; stop if liver dysfunction develops [UK-SmPC].", pregnancy: "Only for compelling reasons [UK-SmPC].", lactation: "Not recommended [UK-SmPC]." },
  tox: { human: "Drowsiness, dizziness, fever, hypotension, dry mouth, confusion, excitation and convulsions (children), ataxia, tachycardia, coma, respiratory paralysis [UK-SmPC].", animal: LD, manage: "Activated charcoal; correct hypotension (adrenaline may act paradoxically); benzodiazepine for convulsions [UK-SmPC]." },
  contra: ["Hypersensitivity [UK-SmPC]."],
  ae: { common: ["Increased appetite and weight gain (very common); drowsiness, dizziness (common) [UK-SmPC]."], serious: ["Hepatitis (from enzyme rise to severe) [UK-SmPC]", "Depression, hallucinations; seizures (very rare) [UK-SmPC]"] },
  monitor: ["Weight; liver symptoms; caution in angle-closure glaucoma and urinary retention [UK-SmPC]."],
  local: notBT("Propranolol and amitriptyline (NEML) are the local migraine preventers [BT-NEML]."),
  calc: [
    { drug: "pizotifen", indication_id: "adult", label: "Migraine prevention — 1.5 mg at night (or 0.5 mg three times daily)", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 1.5, unit: "mg", per: "dose" }, interval_h: 24, caps: { max_single: 3, max_daily: 4.5, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "tablet", strength: 0.5, unit: "mg" }], rounding: "Whole tablets", flags: ["Max 4.5 mg/day", "Weight gain common"], sources: ["UK-SmPC"] },
    { drug: "pizotifen", indication_id: "child", label: "Child 2 years + — 0.5 mg up to three times daily (max 1.5 mg/day)", route: "PO", population: pop(24, 216, null, null),
      basis: "fixed", dose: { value: 0.5, unit: "mg", per: "dose" }, interval_h: 8, caps: { max_single: 1, max_daily: 1.5, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "tablet", strength: 0.5, unit: "mg" }], rounding: "1 tablet", flags: ["Or up to 1 mg once at night"], sources: ["UK-SmPC"] }
  ],
  sources: [["UK-SmPC", "Pizotifen 0.5 mg tablets — SmPC, revised Jul 2024 (electronic medicines compendium)", "https://www.medicines.org.uk/emc/product/13264/smpc"], NEML_SRC],
  dose: { tagline: "Migraine and cluster-headache prevention — 1.5 mg at night, up to 4.5 mg/day; watch weight.",
    adult: [{ ind: "Migraine prevention", text: "1.5 mg daily (max 4.5 mg).", calc: ["adult"] }],
    child: [{ ind: "≥ 2 years", text: "Up to 1.5 mg/day.", calc: ["child"] }] }
});

FDB_M("alverine", {
  inn: "Alverine", atc: "A03AX08", cls: "Smooth-muscle antispasmodic",
  linked: ["mebeverine", "butylscopolamine"],
  forms: ["Capsules 60 mg and 120 mg (alverine citrate) [UK-SmPC]."],
  moa: "Direct relaxant of intestinal and uterine smooth muscle [UNVERIFIED-KNOWLEDGE].",
  pk: ["Rapidly converted to an active metabolite; metabolites cleared by active renal secretion [UK-SmPC]."],
  ind: { adult: ["Smooth-muscle spasm: irritable bowel syndrome, painful diverticular disease, primary dysmenorrhoea [UK-SmPC]."], paed: ["Under 12 years: not recommended [UK-SmPC]."] },
  adult: [["Spasm (IBS, diverticular, dysmenorrhoea)", "120 mg capsule one to three times daily, swallowed whole [UK-SmPC]."], ["See a doctor first if", "Aged 40+ with new symptoms, rectal bleeding, vomiting, weight or appetite loss, anaemia, fever, recent travel, urinary symptoms, or abnormal vaginal bleeding [UK-SmPC]."]],
  paed: { tiers: ["Under 12: not recommended [UK-SmPC]."], transition: "Adult dose from 12 years.", calcNote: "Fixed capsule dose." },
  adj: { pregnancy: "Not recommended (insufficient data) [UK-SmPC].", lactation: "Not recommended [UK-SmPC]." },
  tox: { human: "Hypotension and atropine-like toxicity; deaths after very high doses [UK-SmPC].", animal: LD, manage: "As for atropine poisoning; support blood pressure [UK-SmPC]." },
  contra: ["Paralytic ileus; intestinal obstruction; hypersensitivity [UK-SmPC]."],
  ae: { common: ["Nausea, dizziness, headache, rash, itching [UK-SmPC]."], serious: ["Anaphylaxis [UK-SmPC]", "Hepatitis with jaundice (resolves on stopping) [UK-SmPC]", "Dyspnoea or wheeze [UK-SmPC]"] },
  monitor: ["Red-flag symptoms needing investigation [UK-SmPC]."],
  local: notBT("Butylscopolamine (hyoscine butylbromide) and mebeverine are alternatives — check stock [UNVERIFIED-KNOWLEDGE]."),
  calc: [
    { drug: "alverine", indication_id: "adult", label: "Spasm — 120 mg one to three times daily (12 y +)", route: "PO", population: pop(144, null, null, null),
      basis: "fixed", dose: { value: 120, unit: "mg", per: "dose" }, interval_h: 8, caps: { max_single: 120, max_daily: 360, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "capsule", strength: 120, unit: "mg", whole: true }], rounding: "1 capsule", flags: ["Swallow whole", "Up to three times daily"], sources: ["UK-SmPC"] }
  ],
  sources: [["UK-SmPC", "Alverine citrate 120 mg hard capsules — SmPC (electronic medicines compendium)", "https://www.medicines.org.uk/emc/product/11542/smpc"], NEML_SRC],
  dose: { tagline: "Antispasmodic for IBS, diverticular pain and period pain — 120 mg up to three times daily.",
    adult: [{ ind: "Smooth-muscle spasm", text: "120 mg 1–3 times daily.", calc: ["adult"] }],
    child: [{ ind: "≥ 12 years", text: "As adults.", calc: ["adult"] }, { ind: "< 12 years", text: "Not recommended." }] }
});

FDB_M("carbocisteine", {
  inn: "Carbocisteine", atc: "R05CB03", cls: "Mucolytic",
  linked: ["salbutamol", "tiotropium"],
  forms: ["Syrup 250 mg/5 mL [UK-SmPC].", "Capsules 375 mg (studied in the SmPC pharmacokinetics) [UK-SmPC]."],
  moa: "Lowers mucus viscosity so it clears by cilia and cough [UK-SmPC].",
  pk: ["Rapid absorption; Tmax about 2 h; half-life about 1.9 h [UK-SmPC]."],
  ind: { adult: ["Add-on for respiratory disease with thick, excess mucus, including COPD [UK-SmPC]."], paed: ["From 2 years [UK-SmPC]."] },
  adult: [["Mucus hypersecretion / COPD", "2,250 mg/day in divided doses (750 mg = 15 mL syrup three times daily), reducing to 1,500 mg/day (10 mL three times daily) once better [UK-SmPC]."]],
  paed: { tiers: ["Under 2 years: contraindicated [UK-SmPC].", "2–5 years: 62.5–125 mg (1.25–2.5 mL) four times daily [UK-SmPC].", "6–12 years: 250 mg (5 mL) three times daily [UK-SmPC]."], transition: "Adult dose from 13 years.", calcNote: "Fixed age-band doses." },
  adj: { pregnancy: "Not recommended in the first trimester [UK-SmPC].", other: "Caution in asthma with bronchospasm history, severe respiratory failure, debilitated patients (secretions may obstruct airways) [UK-SmPC]." },
  tox: { human: "GI upset: stomach pain, nausea, vomiting [UK-SmPC].", animal: LD, manage: "Supportive [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Children under 2 years [UK-SmPC].", "Active peptic ulcer [UK-SmPC].", "Hypersensitivity [UK-SmPC]."],
  ae: { common: ["Nausea, vomiting, diarrhoea (uncommon) [UK-SmPC]."], serious: ["GI bleeding (very rare) [UK-SmPC]", "Bronchospasm in asthma — stop [UK-SmPC]", "Stevens-Johnson syndrome, erythema multiforme; transient hypothyroidism [UK-SmPC]"] },
  monitor: ["Sputum and breathing; thyroid if known thyroid disease [UK-SmPC]."],
  local: notBT("No oral mucolytic on NEML 2025 [BT-NEML]."),
  calc: [
    { drug: "carbocisteine", indication_id: "adult", label: "Adult — 750 mg three times daily, then 500 mg TDS", route: "PO", population: pop(156, null, null, null),
      basis: "fixed", dose: { value: 750, unit: "mg", per: "dose" }, interval_h: 8, caps: { max_daily: 2250, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "syrup", strength: 50, unit: "mg/mL" }], rounding: "15 mL syrup", flags: ["Reduce to 1,500 mg/day when better"], sources: ["UK-SmPC"] },
    { drug: "carbocisteine", indication_id: "child6", label: "Child 6–12 years — 250 mg three times daily", route: "PO", population: pop(72, 156, null, null),
      basis: "fixed", dose: { value: 250, unit: "mg", per: "dose" }, interval_h: 8, caps: { max_daily: 750, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "syrup", strength: 50, unit: "mg/mL" }], rounding: "5 mL", flags: [], sources: ["UK-SmPC"] },
    { drug: "carbocisteine", indication_id: "child2", label: "Child 2–5 years — 62.5–125 mg four times daily", route: "PO", population: pop(24, 72, null, null),
      basis: "fixed", dose: { value: 125, unit: "mg", per: "dose" }, interval_h: 6, caps: { max_daily: 500, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "syrup", strength: 50, unit: "mg/mL" }], rounding: "1.25–2.5 mL", flags: ["Range 62.5–125 mg per dose", "Contraindicated under 2 years"], sources: ["UK-SmPC"] }
  ],
  sources: [["UK-SmPC", "Carbocisteine 250 mg/5 mL syrup — SmPC, Typharm, revised Mar 2025 (electronic medicines compendium)", "https://www.medicines.org.uk/emc/product/8602/smpc"], NEML_SRC],
  dose: { tagline: "Mucolytic for COPD and thick sputum — 750 mg TDS, then 500 mg TDS; not under 2 years.",
    adult: [{ ind: "Mucus / COPD", text: "750 mg TDS → 500 mg TDS.", calc: ["adult"] }],
    child: [{ ind: "2–5 years", text: "62.5–125 mg QDS.", calc: ["child2"] }, { ind: "6–12 years", text: "250 mg TDS.", calc: ["child6"] }] }
});

FDB_M("mianserin", {
  inn: "Mianserin", atc: "N06AX03", cls: "Tetracyclic antidepressant",
  linked: ["mirtazapine", "amitriptyline", "fluoxetine"],
  forms: ["Tablets 10 mg [UK-SmPC].", "30 mg tablets also marketed [UNVERIFIED-KNOWLEDGE]."],
  moa: "Tetracyclic antidepressant (α2 and 5-HT2 antagonist) with little anticholinergic effect [UNVERIFIED-KNOWLEDGE].",
  pk: ["Bioavailability about 70%; terminal half-life 6–39 h; longer in the elderly [UK-SmPC]."],
  ind: { adult: ["Symptoms of depressive illness [UK-SmPC]."], paed: ["Not under 18 years [UK-SmPC]."] },
  adult: [["Depression", "Start 30–40 mg/day, increase gradually; effective 30–90 mg/day; up to 200 mg/day in divided doses tolerated; single night dose helps sleep [UK-SmPC]."], ["Over 65", "Only if other antidepressants fail or with glaucoma or prostatic enlargement; start ≤ 30 mg/day [UK-SmPC]."]],
  paed: { tiers: ["Not under 18 years [UK-SmPC]."], transition: "Adults.", calcNote: "Fixed nightly start dose." },
  adj: { hepatic: "Contraindicated in severe liver disease [UK-SmPC].", other: "Keep the full dose for several months after improvement [UK-SmPC]." },
  tox: { human: "Nausea, vomiting, drowsiness, ataxia, convulsions, coma; tachy- or bradycardia, hypo- or hypertension, heart block, VF; serotonin toxicity [UK-SmPC].", animal: LD, manage: "Supportive; ECG monitoring [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Mania; severe liver disease; hypersensitivity [UK-SmPC]."],
  ae: { common: ["Drowsiness [UNVERIFIED-KNOWLEDGE]."], serious: ["Bone-marrow depression: agranulocytosis, aplastic anaemia [UK-SmPC]", "Suicidal thoughts and behaviour [UK-SmPC]", "Hyponatraemia; psychosis; hepatic reactions [UK-SmPC]"] },
  monitor: ["Full blood count every 4 weeks for the first 3 months; stop and check FBC if fever, sore throat, stomatitis or infection [UK-SmPC].", "Suicidality in the first 2–4 weeks [UK-SmPC]."],
  local: notBT("Fluoxetine and amitriptyline are the NEML antidepressants [BT-NEML]."),
  calc: [
    { drug: "mianserin", indication_id: "adult", label: "Depression — start 30 mg at night (usual 30–90 mg/day)", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 30, unit: "mg", per: "dose" }, interval_h: 24, caps: { max_daily: 200, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "tablet", strength: 10, unit: "mg" }], rounding: "Whole tablets",
      flags: ["FBC every 4 weeks for 3 months", "Over 65: ≤ 30 mg/day to start", "Above 90 mg: divided doses"], sources: ["UK-SmPC"] }
  ],
  sources: [["UK-SmPC", "Mianserin 10 mg film-coated tablets — SmPC, revised Jun 2026 (electronic medicines compendium)", "https://www.medicines.org.uk/emc/product/8476/smpc"], NEML_SRC],
  dose: { tagline: "Tetracyclic antidepressant — start 30 mg at night, usual 30–90 mg/day; check blood counts.",
    adult: [{ ind: "Depression", text: "30 mg nocte → 30–90 mg/day.", calc: ["adult"] }],
    child: [{ ind: "—", text: "Not under 18." }] }
});


})();
/* Brands (PharmEasy India, MedEx Bangladesh), 2026-12-09 */
(function(){ const B = {"pizotifen":{"IN":[["Zofen","Zodak Pharmaceuticals Pvt Ltd","Zofen Mr Strip Of 10 Tablets"]],"BD":[["Pizo-A","ACME Laboratories Ltd","0.5 mg"],["Avidro","Beximco Pharmaceuticals PLC","0.5 mg"],["Zeromig","Eskayef Pharmaceuticals Ltd","1.5 mg"]],"src":["https://pharmeasy.in/online-medicine-order/zofen-mr-tab-30079","https://medex.com.bd/brands/10815/pizo-a-05-mg-tablet","https://medex.com.bd/brands/31895/avidro-05-mg-tablet","https://medex.com.bd/brands/30045/zeromig-15-mg-tablet"]},"alverine":{"IN":[],"BD":[["Alve","Orion Pharma Ltd","60 mg"],["Alverin","Rangs Pharmaceuticals Ltd","60 mg"],["Dismonal","Opsonin Pharma Ltd","60 mg"]],"src":["https://medex.com.bd/brands/517/alve-60-mg-tablet","https://medex.com.bd/brands/518/alverin-60-mg-tablet","https://medex.com.bd/brands/519/dismonal-60-mg-tablet"]},"carbocisteine":{"IN":[["Mucodyne","Elder Pharmaceuticals Ltd","Mucodyne 150Mg Syrup 100Ml"]],"BD":[["Carbolin DS","Eskayef Pharmaceuticals Ltd","250 mg/5 ml"],["Carboten DS","Amico Laboratories Ltd","250 mg/5 ml"],["Mucolex","General Pharmaceuticals Ltd","125 mg/5 ml"]],"src":["https://pharmeasy.in/online-medicine-order/mucodyne-150mg-syp-9126","https://medex.com.bd/brands/4117/carbolin-ds-250-mg-syrup","https://medex.com.bd/brands/4118/carboten-ds-250-mg-syrup","https://medex.com.bd/brands/4124/mucolex-125-mg-syrup"]}};
  Object.entries(B).forEach(([id,b]) => { if (window.FDB && window.FDB[id] && !((window.FDB[id].brands||{}).IN||[]).length) window.FDB[id].brands = b; }); })();
