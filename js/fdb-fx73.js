/* Clinical Disease Guide — Drug monograph database, batch FX-73 (11 Dec 2026): cinitapride, clebopride, citicoline, glucosamine, chondroitin sulfate.
   No US labels exist (glucosamine and chondroitin are US supplements only). Sources: Spanish AEMPS technical sheets (translated, tag EU-SmPC) and Irish HPRA SmPCs.
   Research copies in _work/research/intl2/. Same rules as js/fdb-a2.js. Uses FDB_M from js/fdb-a2.js (must load after it). */
(function () { // FX-73 scope
const NEML_SRC = ["BT-NEML", "National Essential Medicines List 2025 — Ministry of Health, Bhutan", ""];
const notBT = (alt) => ({ neml: "Not on the Bhutan NEML 2025 [BT-NEML]." + (alt ? " " + alt : ""), strengths: "Not available through the Bhutan formulary.", stg: "Not in Bhutan STG 2024 [BT-STG]." });
const LD = "Animal LD50: Not established in primary source. [NEP]";
const pop = (a, b, w1, w2) => ({ min_age_months: a, max_age_months: b, min_weight_kg: w1, max_weight_kg: w2 });
const ADULT = pop(216, null, null, null);
const EU = (t, url, rev) => ["EU-SmPC", t + " — " + rev, url];

FDB_M("cinitapride", {
  inn: "Cinitapride (hydrogen tartrate)", atc: "A03FA08", cls: "Benzamide prokinetic (5-HT4 agonist / 5-HT2 antagonist, weak D2 antagonist)",
  linked: ["metoclopramide", "domperidone", "clebopride", "omeprazole"],
  forms: ["Tablets 1 mg [EU-SmPC].", "Granules/sachets in some countries [UNVERIFIED-KNOWLEDGE]."],
  moa: "Orthopramide with marked procholinergic action; blocking presynaptic serotonin receptors raises serotonergic activity; discreet antidopaminergic effect adds to the prokinetic action from oesophageal sphincter to colon [EU-SmPC].",
  pk: ["Peak ~2 h after oral dose; half-life 3–5 h (residual > 15 h at very low levels); no accumulation [EU-SmPC].", "Metabolised mainly by CYP3A4 (less CYP2C8); ketoconazole roughly doubles exposure [EU-SmPC]."],
  ind: { adult: ["Mild–moderate dysmotility-type dyspepsia [EU-SmPC].", "Adjunct in gastro-oesophageal reflux when proton-pump inhibitors are insufficient [EU-SmPC]."], paed: ["Not established — not advised in children and adolescents [EU-SmPC]."] },
  adult: [["Adults over 20 years", "1 mg three times daily, 15 minutes before each meal; higher doses are not more effective [EU-SmPC]."]],
  paed: { tiers: ["Not advised under 20 years (no experience) [EU-SmPC]."], transition: "Adults over 20.", calcNote: "Fixed-dose calculator (adult)." },
  adj: { preg: "No data; preferably avoid in pregnancy and breast-feeding [EU-SmPC].", other: "Strong CYP3A4 inhibitors (azoles, macrolides, HIV protease inhibitors, nefazodone) may raise levels. Lowers digoxin absorption; potentiates phenothiazines and other antidopaminergics; anticholinergics and opioids oppose it; additive sedation with alcohol and hypnotics [EU-SmPC]." },
  tox: { human: "Somnolence, disorientation, extrapyramidal reactions — usually resolve on stopping [EU-SmPC].", animal: LD, manage: "Gastric lavage and symptomatic care if persistent; antiparkinsonian or anticholinergic drugs for extrapyramidal reactions [EU-SmPC]." },
  contra: ["Hypersensitivity; GI haemorrhage, obstruction or perforation; proven neuroleptic-induced tardive dyskinesia [EU-SmPC]."],
  ae: { common: ["Uncommon somnolence [EU-SmPC]."], serious: ["Extrapyramidal reactions (face, neck, tongue spasm) [EU-SmPC]", "Tardive dyskinesia in elderly on long treatment [EU-SmPC]", "Gynaecomastia, galactorrhoea; rash, angioedema [EU-SmPC]"] },
  monitor: ["Abnormal movements, especially in the elderly on prolonged use [EU-SmPC].", "Avoid driving if drowsy [EU-SmPC]."],
  local: notBT("Domperidone or metoclopramide are the usual alternatives [UNVERIFIED-KNOWLEDGE]."),
  calc: [
    { drug: "cinitapride", indication_id: "dyspepsia", label: "Dyspepsia / adjunct in reflux — 1 mg three times daily before meals (adult > 20 y)", route: "PO", population: pop(240, null, null, null),
      basis: "fixed", dose: { value: 1, unit: "mg", per: "dose" }, interval_h: 8, caps: { max_single: 1, max_daily: 3, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "tablet", strength: 1, unit: "mg" }], rounding: "Whole tablet", flags: ["15 minutes before each meal", "Higher doses are not more effective", "Watch for extrapyramidal reactions"], sources: ["EU-SmPC"] }
  ],
  sources: [EU("Cinitaprida Cinfa 1 mg comprimidos (Spain, AEMPS ficha técnica 76576) — translated from Spanish", "https://cima.aemps.es/cima/pdfs/ft/76576/FT_76576.pdf", "Spanish Agency of Medicines (CIMA)"), NEML_SRC],
  dose: { tagline: "Benzamide prokinetic for functional dyspepsia and reflux — 1 mg three times daily before meals.",
    cautionTitle: "Extrapyramidal effects",
    caution: "In elderly patients on prolonged treatment, tardive dyskinesia may occur. Extrapyramidal reactions with spasms of the muscles of the face, neck and tongue can occur and disappear on stopping treatment [EU-SmPC, translated].",
    adult: [{ ind: "Dyspepsia / reflux adjunct", text: "1 mg TDS, 15 min before meals.", calc: ["dyspepsia"] }],
    child: [{ ind: "—", text: "Not advised." }] }
});

FDB_M("clebopride", {
  inn: "Clebopride (malate)", atc: "A03FA06", cls: "Benzamide prokinetic and antiemetic (D2 antagonist)",
  linked: ["metoclopramide", "domperidone", "cinitapride"],
  forms: ["Tablets 500 micrograms; oral solution 100 micrograms/mL (Cleboril) [EU-SmPC].", "The Spanish Cleboril authorisation is now cancelled [EU-SmPC]."],
  moa: "Orthopramide dopamine antagonist with prokinetic and antiemetic action [UNVERIFIED-KNOWLEDGE].",
  pk: ["Levels may rise or be prolonged in severe hepatic or renal impairment [EU-SmPC]."],
  ind: { adult: ["Functional GI motility disorders in adults and adolescents [EU-SmPC].", "Post-operative or chemotherapy-induced nausea and vomiting [EU-SmPC]."], paed: ["Adolescents 12 years and over; not under 12 [EU-SmPC]."] },
  adult: [["Adults", "500 micrograms (1 tablet or 5 mL) three times daily before meals [EU-SmPC]."]],
  paed: { tiers: ["12 years and over: 250 micrograms (half tablet or 2.5 mL) three times daily before meals [EU-SmPC].", "Under 12: must not be used (methaemoglobinaemia with benzamides in newborns) [EU-SmPC]."], transition: "Adult dose from 18.", calcNote: "Fixed-dose calculators." },
  adj: { renal: "Severe renal impairment: caution [EU-SmPC].", hepatic: "Severe hepatic impairment: caution [EU-SmPC].", preg: "Limited data; preferably avoid, especially in the first trimester, and during breast-feeding [EU-SmPC].", other: "Potentiates phenothiazines, butyrophenones; lowers digoxin and cimetidine effect; opposed by anticholinergics and opioids; caution with MAOIs [EU-SmPC]." },
  tox: { human: "Somnolence, disorientation, extrapyramidal reactions [EU-SmPC].", animal: LD, manage: "Gastric lavage and symptomatic care; antiparkinsonian or anticholinergic drugs for extrapyramidal effects [EU-SmPC]." },
  contra: ["Hypersensitivity; GI bleeding, obstruction or perforation; neuroleptic tardive dyskinesia; epilepsy; Parkinson's disease or other extrapyramidal disorders [EU-SmPC]."],
  ae: { common: ["Rare sedation, somnolence, tremor [EU-SmPC]."], serious: ["Extrapyramidal disorders, dystonia, tardive dyskinesia (rare) [EU-SmPC]", "Hyperprolactinaemia, galactorrhoea, gynaecomastia, amenorrhoea (very rare) [EU-SmPC]"] },
  monitor: ["Prolactin effects, especially with breast tumours or prolactinoma [EU-SmPC]."],
  local: notBT(),
  calc: [
    { drug: "clebopride", indication_id: "adult", label: "Dysmotility / nausea — 500 micrograms three times daily (adult)", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 0.5, unit: "mg", per: "dose" }, interval_h: 8, caps: { max_single: 0.5, max_daily: 1.5, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "tablet", strength: 0.5, unit: "mg" }, { form: "oral solution", strength: 0.1, unit: "mg/mL" }], rounding: "Whole tablet or 5 mL", flags: ["Before meals", "Higher doses raise extrapyramidal risk"], sources: ["EU-SmPC"] },
    { drug: "clebopride", indication_id: "adolescent", label: "Adolescent 12–17 y — 250 micrograms three times daily", route: "PO", population: pop(144, 216, null, null),
      basis: "fixed", dose: { value: 0.25, unit: "mg", per: "dose" }, interval_h: 8, caps: { max_single: 0.25, max_daily: 0.75, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "oral solution", strength: 0.1, unit: "mg/mL" }], rounding: "2.5 mL", flags: ["Never under 12 years"], sources: ["EU-SmPC"] }
  ],
  sources: [EU("Cleboril 500 microgramos comprimidos / 100 microgramos/ml solución oral (Spain, AEMPS ficha técnica 54570; authorisation cancelled) — translated from Spanish", "https://cima.aemps.es/cima/pdfs/ft/54570/FT_54570.pdf", "Spanish Agency of Medicines (CIMA)"), NEML_SRC],
  dose: { tagline: "Benzamide antiemetic–prokinetic — 500 micrograms three times daily; never in children under 12.",
    cautionTitle: "Extrapyramidal reactions",
    caution: "Doses above those recommended may increase the possibility of extrapyramidal reactions, especially in children, adolescents and the elderly ... These medicines must not be used in children under 12 years. Cases of acquired methaemoglobinaemia due to orthopramides (benzamides) have been described in newborns [EU-SmPC, translated].",
    adult: [{ ind: "Dysmotility / nausea", text: "500 mcg TDS before meals.", calc: ["adult"] }],
    child: [{ ind: "12–17 years", text: "250 mcg TDS before meals.", calc: ["adolescent"] }, { ind: "< 12 years", text: "Contraindicated." }] }
});

FDB_M("citicoline", {
  inn: "Citicoline (CDP-choline) sodium", atc: "N06BX06", cls: "Nootropic / neuroprotective (choline–cytidine donor)",
  linked: ["piracetam", "nimodipine", "levodopa"],
  forms: ["Oral solution 100 mg/mL (1000 mg sachets) [EU-SmPC].", "Tablets 500 mg and injection 250–1000 mg in many countries [UNVERIFIED-KNOWLEDGE]."],
  moa: "Stimulates synthesis of neuronal membrane phospholipids, inhibits phospholipase activation and free-radical formation, preserves energy reserve and stimulates acetylcholine synthesis [EU-SmPC].",
  pk: ["Oral absorption almost complete, bioavailability similar to IV [EU-SmPC].", "Metabolised in gut wall and liver to choline and cytidine; < 3% in urine and faeces, ~12% exhaled as CO2 [EU-SmPC]."],
  ind: { adult: ["Neurological and cognitive disorders after stroke [EU-SmPC].", "Neurological and cognitive disorders after head injury [EU-SmPC]."], paed: ["Not relevant; only if benefit outweighs risk [EU-SmPC]."] },
  adult: [["Stroke or head-injury sequelae", "500–2000 mg a day depending on severity; drink from the sachet or in half a glass of water [EU-SmPC]."], ["Evidence note", "The large ICTUS trial in acute ischaemic stroke found no benefit [UNVERIFIED-KNOWLEDGE]."]],
  paed: { tiers: ["Not relevant in children [EU-SmPC]."], transition: "—", calcNote: "Fixed-dose calculator (adult)." },
  adj: { preg: "Insufficient data; avoid unless clearly needed [EU-SmPC].", other: "Potentiates levodopa; do not combine with meclofenoxate [EU-SmPC]." },
  tox: { human: "No overdose reported [EU-SmPC].", animal: LD, manage: "Supportive [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Hypersensitivity; parasympathetic hypertonia [EU-SmPC]."],
  ae: { common: ["Very rare: headache, vertigo, nausea, vomiting, diarrhoea, flushing, rash [EU-SmPC]."], serious: ["Very rare hallucinations, hypertension or hypotension, dyspnoea [EU-SmPC]", "May provoke asthma, especially in aspirin-allergic patients [EU-SmPC]"] },
  monitor: ["Asthma symptoms in aspirin-sensitive patients [EU-SmPC]."],
  local: notBT("Widely prescribed after stroke in India [UNVERIFIED-KNOWLEDGE]."),
  calc: [
    { drug: "citicoline", indication_id: "adult", label: "Post-stroke / head injury — 1000 mg once daily (range 500–2000 mg/day)", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 1000, unit: "mg", per: "dose" }, interval_h: 24, caps: { max_single: 1000, max_daily: 2000, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "sachet (oral solution)", strength: 1000, unit: "mg" }, { form: "tablet", strength: 500, unit: "mg" }], rounding: "Whole sachets", flags: ["Daily range 500–2000 mg by severity", "Potentiates levodopa"], sources: ["EU-SmPC"] }
  ],
  sources: [EU("Citicolina Pharmacare 1.000 mg solución oral (Spain, AEMPS ficha técnica 91004) — translated from Spanish", "https://cima.aemps.es/cima/pdfs/ft/91004/FT_91004.pdf", "Spanish Agency of Medicines (CIMA)"), NEML_SRC],
  dose: { tagline: "Neuro-protective nootropic used after stroke and head injury — 500–2000 mg a day.",
    cautionTitle: "Asthma",
    caution: "This medicine may provoke asthma, especially in patients allergic to acetylsalicylic acid [EU-SmPC, translated].",
    adult: [{ ind: "Stroke / head injury sequelae", text: "500–2000 mg daily.", calc: ["adult"] }],
    child: [{ ind: "—", text: "Not relevant." }] }
});

FDB_M("glucosamine", {
  inn: "Glucosamine sulfate", atc: "M01AX05", cls: "Amino sugar — symptomatic slow-acting drug for osteoarthritis",
  linked: ["chondroitin-sulfate", "diacerein", "paracetamol", "warfarin"],
  forms: ["Film-coated tablets 1500 mg (as glucosamine sulfate sodium chloride 1884 mg; 151.8 mg sodium); powder sachets 1500 mg [EU-SmPC].", "US products are dietary supplements, not licensed medicines [UNVERIFIED-KNOWLEDGE]."],
  moa: "Not detailed in the source [NEP].",
  pk: ["Absolute bioavailability unknown; Vd ~5 L; half-life ~2 h after IV; ~38% of an IV dose excreted unchanged in urine [EU-SmPC]."],
  ind: { adult: ["Relief of symptoms in mild to moderate osteoarthritis of the knee [EU-SmPC]."], paed: ["Not for under 18 years [EU-SmPC]."] },
  adult: [["Knee osteoarthritis", "1500 mg once daily, with or without food; benefit may take several weeks — re-evaluate if no relief after 2–3 months [EU-SmPC]."]],
  paed: { tiers: ["Not to be used under 18 years [EU-SmPC]."], transition: "Adults.", calcNote: "Fixed-dose calculator." },
  adj: { renal: "No dose recommendation (not studied) [EU-SmPC].", hepatic: "No dose recommendation (not studied) [EU-SmPC].", preg: "Should not be used in pregnancy; not recommended while breast-feeding [EU-SmPC].", other: "Raises INR with vitamin K antagonists — monitor at start and stop; may raise tetracycline absorption [EU-SmPC]." },
  tox: { human: "Headache, dizziness, disorientation, arthralgia, GI upset; a 12-year-old taking 28 g recovered fully [EU-SmPC].", animal: LD, manage: "Stop and give supportive care [EU-SmPC]." },
  contra: ["Hypersensitivity to glucosamine or sulfates; shellfish allergy (shellfish-derived); soya or peanut allergy (soya lecithin) [EU-SmPC]."],
  ae: { common: ["Headache, tiredness, nausea, abdominal pain, indigestion, diarrhoea, constipation [EU-SmPC]."], serious: ["Angioedema, asthma aggravation; worsened diabetes control; hypercholesterolaemia; raised liver enzymes, rarely jaundice [EU-SmPC]"] },
  monitor: ["Blood glucose in impaired glucose tolerance; lipids if cardiovascular risk; INR on warfarin [EU-SmPC]."],
  local: notBT("Paracetamol and topical NSAIDs are the usual first-line options [UNVERIFIED-KNOWLEDGE]."),
  calc: [
    { drug: "glucosamine", indication_id: "oa", label: "Knee osteoarthritis — 1500 mg once daily (adult)", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 1500, unit: "mg", per: "dose" }, interval_h: 24, caps: { max_single: 1500, max_daily: 1500, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "tablet", strength: 1500, unit: "mg" }], rounding: "Whole tablet", flags: ["Stop if no benefit after 2–3 months", "Not with shellfish allergy", "Monitor INR on warfarin"], sources: ["EU-SmPC"] }
  ],
  sources: [EU("Glucosamine sulfate 1500 mg Film-coated Tablets (PA1521/003/003, Ireland) — SmPC", "https://assets.hpra.ie/products/Human/28533/Licence_PA1521-003-003_02022021174659.pdf", "2 Feb 2021 (Health Products Regulatory Authority)"), NEML_SRC],
  dose: { tagline: "Slow-acting supplement-type drug for knee osteoarthritis — 1500 mg once daily; review at 3 months.",
    cautionTitle: "Shellfish allergy and warfarin",
    caution: "Glucosamine sulfate tablets must not be used in patients who are allergic to shellfish as the active ingredient is obtained from shellfish ... increments in the INR parameter have been reported with oral vitamin K antagonists. Patients treated with oral vitamin K antagonists should therefore be closely monitored at the time of initiation or termination of glucosamine therapy [EU-SmPC].",
    adult: [{ ind: "Knee OA", text: "1500 mg once daily.", calc: ["oa"] }],
    child: [{ ind: "< 18 years", text: "Not to be used." }] }
});

FDB_M("chondroitin-sulfate", {
  inn: "Chondroitin sulfate (sodium)", atc: "M01AX25", cls: "Glycosaminoglycan — symptomatic slow-acting drug for osteoarthritis",
  linked: ["glucosamine", "diacerein", "paracetamol"],
  forms: ["Capsules 400 mg (Chondromel; 36.5 mg sodium each) [EU-SmPC].", "800 mg tablets and sachets elsewhere [UNVERIFIED-KNOWLEDGE]."],
  moa: "Cartilage glycosaminoglycan; anti-inflammatory action on inflammatory cells, stimulates proteoglycan and hyaluronic acid synthesis and reduces chondrocyte catabolism [EU-SmPC].",
  pk: ["Not metabolised by cytochrome P450 [UNVERIFIED-KNOWLEDGE]."],
  ind: { adult: ["Symptomatic treatment of osteoarthritis [EU-SmPC]."], paed: ["Not recommended for children [EU-SmPC]."] },
  adult: [["Osteoarthritis", "800 mg once daily (2 capsules together) for at least 3 months [EU-SmPC]."], ["Marked inflammation", "1200 mg a day (3 capsules at once or 1 three times daily) for 4–6 weeks, then 800 mg up to 3 months [EU-SmPC]."], ["Courses", "Repeat courses of ≥ 3 months with 2-month breaks; effect usually by 4 weeks [EU-SmPC]."]],
  paed: { tiers: ["Not recommended [EU-SmPC]."], transition: "Adults.", calcNote: "Fixed-dose calculator." },
  adj: { renal: "Little experience — special attention; oedema very rarely in heart or kidney failure [EU-SmPC].", hepatic: "No experience — not recommended [EU-SmPC].", preg: "Avoid in pregnancy and breast-feeding [EU-SmPC].", other: "Slight antiplatelet effect at very high doses in rats — consider with antiplatelet drugs [EU-SmPC]." },
  tox: { human: "A 64 g intentional overdose caused no adverse effects [EU-SmPC].", animal: LD, manage: "Supportive [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Hypersensitivity to chondroitin sulfate or excipients [EU-SmPC]."],
  ae: { common: ["Rare epigastric pain, GI upset; very rare nausea, diarrhoea [EU-SmPC]."], serious: ["Very rare oedema; rare allergic reactions incl. angioedema [EU-SmPC]"] },
  monitor: ["Fluid retention in heart or kidney failure [EU-SmPC]."],
  local: notBT(),
  calc: [
    { drug: "chondroitin-sulfate", indication_id: "oa", label: "Osteoarthritis — 800 mg once daily (adult)", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 800, unit: "mg", per: "dose" }, interval_h: 24, caps: { max_single: 1200, max_daily: 1200, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "capsule", strength: 400, unit: "mg" }], rounding: "Whole capsules", flags: ["Severe inflammation: 1200 mg/day for 4–6 weeks first", "Courses ≥ 3 months, 2-month breaks"], sources: ["EU-SmPC"] }
  ],
  sources: [EU("Chondromel 400 mg Capsules (PA1104/003/001, Ireland) — SmPC", "https://assets.hpra.ie/products/Human/15034/Licence_PA1104-003-001_20092021153051.pdf", "20 Sep 2021 (Health Products Regulatory Authority)"), NEML_SRC],
  dose: { tagline: "Cartilage glycosaminoglycan for osteoarthritis symptoms — 800 mg once daily in 3-month courses.",
    cautionTitle: "Heart or kidney failure",
    caution: "In very rare occasions (<1/10,000) such patients have experienced cases of edema and/or water retention. This can be attributed to the osmotic effect of Chrondoitin sulfate [EU-SmPC].",
    adult: [{ ind: "Osteoarthritis", text: "800 mg once daily ≥ 3 months.", calc: ["oa"] }],
    child: [{ ind: "—", text: "Not recommended." }] }
});

})();
/* Brands (PharmEasy India, MedEx Bangladesh), 2026-12-11 — not yet checked for this batch; left empty */
(function(){ const B = {};
  Object.entries(B).forEach(([id,b]) => { if (window.FDB && window.FDB[id] && !((window.FDB[id].brands||{}).IN||[]).length) window.FDB[id].brands = b; }); })();
