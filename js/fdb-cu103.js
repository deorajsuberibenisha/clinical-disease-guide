/* Clinical Disease Guide — Drug monograph database, batch CU-103 (13 Dec 2026): see FDB_M records below — current FDA labels (DailyMed set IDs).
   Sources: current FDA labels (DailyMed set IDs) — fixed-dose combination products; shown in the A–Z via fdbExtra.
   Same rules as js/fdb-a2.js. Uses FDB_M from js/fdb-a2.js (must load after it). */
(function () { // CU-103 scope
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

FDB_M("naproxen-esomeprazole", {
  inn: "Naproxen + esomeprazole (delayed-release)", atc: "M01AE52", cls: "NSAID + proton-pump inhibitor (fixed-dose combination)", risk: "Standard",
  linked: ["naproxen", "esomeprazole", "ibuprofen-famotidine", "diclofenac-misoprostol"],
  forms: ["Delayed-release tablets (naproxen/esomeprazole) 375/20, 500/20 mg [FDA]."],
  moa: "Enteric-coated naproxen (COX inhibition) with immediate-release esomeprazole to lower gastric ulcer risk [FDA].",
  pk: ["Twice daily, ≥ 30 min before meals; swallow whole [UNVERIFIED-KNOWLEDGE].", COMBO],
  ind: { adult: ["Arthritis (OA, RA, ankylosing spondylitis) in patients needing naproxen with ulcer-risk reduction; not for acute pain (slow onset) [FDA]."], paed: ["Juvenile idiopathic arthritis from 12 years and ≥ 38 kg [FDA]."] },
  adult: [["OA, RA, AS", "1 tablet (375/20 or 500/20 mg) twice daily [FDA]."]],
  paed: { tiers: ["JIA, 38 to < 50 kg: 375/20 mg twice daily [FDA].", "JIA, > 50 kg: 375/20 or 500/20 mg twice daily [UNVERIFIED-KNOWLEDGE]."], transition: "Adult dosing > 50 kg.", calcNote: "Weight bands with fixed tablets; no calculator." },
  adj: { renal: "Avoid in moderate–severe renal impairment [UNVERIFIED-KNOWLEDGE].", hepatic: "Avoid in severe hepatic impairment [UNVERIFIED-KNOWLEDGE].", preg: "Limit use at 20–30 weeks; avoid from 30 weeks [FDA]." },
  tox: { human: "GI upset, drowsiness, renal injury [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "Supportive [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Hypersensitivity to naproxen, esomeprazole or substituted benzimidazoles [FDA].", "Aspirin/NSAID-induced asthma or urticaria [FDA].", "CABG peri-operative pain; late pregnancy [FDA].", "Rilpivirine-containing products [FDA]."],
  ae: { common: ["Gastritis, diarrhoea (> 5%) [FDA]."], serious: ["CV thrombotic events; GI bleeding [FDA]", "Renal toxicity; hyperkalaemia; heart failure [FDA]", "C. difficile diarrhoea; bone fracture; hypomagnesaemia (PPI) [FDA]"] },
  monitor: ["BP, renal function, Hb, GI bleeding [UNVERIFIED-KNOWLEDGE]."],
  local: notBT(),
  calc: [],
  sources: [FDA("Naproxen and esomeprazole magnesium DR tablets (generic of VIMOVO)", "5fd008ef-8388-48e9-8d38-76e0106bd5b6", "2026-04-01"), NEML_SRC],
  dose: { tagline: "Naproxen + esomeprazole — 375/20 or 500/20 mg twice daily for arthritis; JIA from 12 years ≥ 38 kg.",
    boxedTitle: "Risk of serious cardiovascular and gastrointestinal events", boxed: "Cardiovascular Thrombotic Events • Non-Steroidal Anti-inflammatory Drugs (NSAIDs), a component of naproxen and esomeprazole magnesium delayed-release tablets, cause an increased risk of serious cardiovascular thrombotic events, including myocardial infarction and stroke, which can be fatal. This risk may occur early in treatment and may increase with duration of use. • Naproxen and esomeprazole magnesium delayed-release tablets are contraindicated in the setting of coronary artery bypass graft (CABG) surgery. Gastrointestinal Bleeding, Ulceration, and Perforation • NSAIDs, a component of naproxen and esomeprazole magnesium delayed-release tablets cause an increased risk of serious gastrointestinal (GI) adverse events including bleeding, ulceration, and perforation of the stomach or intestines, which can be fatal. These events can occur at any time during use and without warning symptoms. Elderly patients and patients with a prior history of peptic ulcer disease and/or GI bleeding are at greater risk for serious GI events. [FDA]",
    adult: [{ ind: "OA / RA / AS", text: "375/20 or 500/20 mg BD." }],
    child: [{ ind: "JIA ≥ 12 years, 38–50 kg", text: "375/20 mg BD." }] }
});

FDB_M("ibuprofen-famotidine", {
  inn: "Ibuprofen + famotidine", atc: "M01AE51", cls: "NSAID + H2-receptor antagonist (fixed-dose combination)", risk: "Standard",
  linked: ["ibuprofen", "famotidine", "naproxen-esomeprazole"],
  forms: ["Tablets 800 mg ibuprofen / 26.6 mg famotidine [FDA]."],
  moa: "COX inhibition plus H2 blockade to reduce upper GI ulcer risk [FDA].",
  pk: ["Three times daily; swallow whole [FDA].", COMBO],
  ind: { adult: ["RA and OA signs/symptoms and reduction of upper GI ulcer risk in patients taking ibuprofen for them [FDA]."], paed: ["Not established [UNVERIFIED-KNOWLEDGE]."] },
  adult: [["RA / OA", "1 tablet (800/26.6 mg) three times daily; do not cut, chew or crush [FDA]."]],
  paed: { tiers: ["Not established [UNVERIFIED-KNOWLEDGE]."], transition: "Adults.", calcNote: "Fixed tablet; no calculator." },
  adj: { renal: "Avoid in advanced renal disease; famotidine accumulates if CrCl < 50 [UNVERIFIED-KNOWLEDGE].", preg: "Limit use at 20–30 weeks; avoid from 30 weeks [FDA]." },
  tox: { human: "GI upset, renal injury, metabolic acidosis in massive overdose [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "Supportive [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Hypersensitivity to ibuprofen or famotidine, or other H2-receptor antagonists (cross-sensitivity) [FDA].", "Aspirin/NSAID-induced asthma, urticaria or allergic reactions [FDA].", "CABG peri-operative pain [FDA]."],
  ae: { common: ["Nausea, diarrhoea, constipation, upper abdominal pain, headache (≥ 1%) [FDA]."], serious: ["CV thrombotic events; GI bleeding [FDA]", "Renal toxicity; heart failure; serious skin reactions [FDA]"] },
  monitor: ["BP, renal function, Hb [UNVERIFIED-KNOWLEDGE]."],
  local: notBT(),
  calc: [],
  sources: [FDA("Ibuprofen and famotidine tablets 800/26.6 mg (generic of DUEXIS) — Ascend", "4493d4cd-ca8e-4b0a-9b65-b75e55bf8b9e", "2026-10-23"), NEML_SRC],
  dose: { tagline: "Ibuprofen 800 mg + famotidine 26.6 mg — 1 tablet three times daily for RA/OA.",
    boxedTitle: "Risk of serious cardiovascular and gastrointestinal events", boxed: "Cardiovascular Thrombotic Events Nonsteroidal anti-inflammatory drugs (NSAIDs) cause an increased risk of serious cardiovascular thrombotic events, including myocardial infarction and stroke, which can be fatal. This risk may occur early in treatment and may increase with duration of use. Ibuprofen and famotidine tablet is contraindicated in the setting of coronary artery bypass graft (CABG) surgery [ s ee Contraindications and Warnings and Precautions ]. Gastrointestinal Bleeding, Ulceration, and Perforation NSAIDs cause an increased risk of serious gastrointestinal (GI) adverse events including bleeding, ulceration, and perforation of the stomach or intestines, which can be fatal. These events can occur at any time during use and without warning symptoms. Elderly patients and patients with a prior history of peptic ulcer disease and/or GI bleeding are at greater risk for serious GI events. [FDA]",
    adult: [{ ind: "RA / OA", text: "1 tablet TDS." }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("diclofenac-misoprostol", {
  inn: "Diclofenac sodium + misoprostol", atc: "M01AB55", cls: "NSAID + prostaglandin E1 analogue (fixed-dose combination)", risk: "Standard",
  linked: ["diclofenac", "misoprostol", "naproxen-esomeprazole"],
  forms: ["Delayed-release tablets 50 mg/200 mcg and 75 mg/200 mcg (diclofenac/misoprostol) [FDA]."],
  moa: "COX inhibition plus mucosal-protective misoprostol [FDA].",
  pk: ["Two to four times daily; swallow whole [UNVERIFIED-KNOWLEDGE].", COMBO],
  ind: { adult: ["OA or RA in adults at high risk of NSAID-induced gastric/duodenal ulcers [FDA]."], paed: ["Not established [UNVERIFIED-KNOWLEDGE]."] },
  adult: [["Osteoarthritis", "Arthrotec 50 three times daily (best ulcer protection); if not tolerated 75 twice daily or 50 twice daily [FDA]."], ["Rheumatoid arthritis", "Arthrotec 50 three or four times daily; alternatives 75 or 50 twice daily [UNVERIFIED-KNOWLEDGE]."], ["Maximum", "Diclofenac > 150 mg/day not recommended [FDA]."]],
  paed: { tiers: ["Not established [UNVERIFIED-KNOWLEDGE]."], transition: "Adults.", calcNote: "Fixed tablets; no calculator." },
  adj: { renal: "Avoid in advanced renal disease [FDA].", preg: "Contraindicated in pregnancy [FDA]." },
  tox: { human: "Diarrhoea, abdominal pain, hypotension; NSAID toxicity [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "Supportive [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Pregnancy [FDA].", "CABG peri-operative setting [FDA].", "Active GI bleeding [FDA].", "Aspirin/NSAID-induced asthma or allergy; hypersensitivity [FDA]."],
  ae: { common: ["Abdominal pain, diarrhoea, dyspepsia, nausea, flatulence, gastritis, vomiting, constipation, headache, dizziness (> 2%) [FDA]."], serious: ["Uterine rupture, abortion, birth defects [FDA]", "CV thrombotic events; GI bleeding; hepatotoxicity [FDA]"] },
  monitor: ["Pregnancy test before starting in women of child-bearing potential; liver tests; BP; renal function [UNVERIFIED-KNOWLEDGE]."],
  local: notBT(),
  calc: [],
  sources: [FDA("ARTHROTEC (diclofenac sodium and misoprostol) DR tablets — Pfizer", "600fe842-45d9-4d68-9ef2-456dbbebaa11", "2025-08-14"), NEML_SRC],
  dose: { tagline: "Diclofenac + misoprostol for arthritis at high ulcer risk — 50/200 three times daily; contraindicated in pregnancy.",
    boxedTitle: "Uterine rupture, abortion, premature birth, birth defects; serious cardiovascular and GI events", boxed: "Administration of misoprostol, a component of ARTHROTEC, to pregnant women can cause uterine rupture, abortion, premature birth, or birth defects. Uterine rupture has occurred when misoprostol was administered in pregnant women to induce labor or an abortion. • ARTHROTEC is contraindicated in pregnancy and is not recommended in women of childbearing potential. Patients must be advised of the abortifacient property and warned not to give the drug to others. • Increased risk of serious cardiovascular thrombotic events, including myocardial infarction and stroke, which can be fatal. • ARTHROTEC is contraindicated in the setting of coronary artery bypass graft (CABG) surgery. • Increased risk of serious gastrointestinal (GI) adverse events including bleeding, ulceration, and perforation of the stomach or intestines, which can be fatal and can occur at any time and without warning symptoms. Elderly patients and patients with a prior history of peptic ulcer disease and/or GI bleeding are at greater risk. Uterine Rupture, Abortion, Premature Birth, and Birth Defects • Administration of misoprostol, a component of ARTHROTEC, to pregnant women can cause uterine rupture, abortion, premature birth, or birth defects. Uterine rupture has occurred when misoprostol was administered in pregnant women to induce labor or an abortion. • ARTHROTEC is contraindicated in pregnancy and not recommended in women of childbearing potential. Patients must be advised of the abortifacient property and warned not to give the drug to others. • If ARTHROTEC is prescribed, verify the pregnancy status of females of reproductive potential prior to initiation of treatment and advise them to use effective contraception during treatment. Cardiovascular Thrombotic Events • NSAIDs cause an increased risk of serious cardiovascular thrombotic events, including myocardial infarction and stroke, which can be fatal. This risk may occur early in treatment and may increase with duration of use. • ARTHROTEC is contraindicated in the setting of coronary artery bypass graft (CABG) surgery. Gastrointestinal Bleeding, Ulceration, and Perforation • NSAIDs cause an increased risk of serious gastrointestinal (GI) adverse events including bleeding, ulceration, and perforation of the stomach or intestines, which can be fatal. These events can occur at any time during use and without warning symptoms. Elderly patients and patients with a prior history of peptic ulcer disease and/or GI bleeding are at greater risk for serious GI events. [FDA]",
    adult: [{ ind: "OA / RA", text: "50/200 mcg TDS (alternatives 75 or 50 BD); diclofenac ≤ 150 mg/day." }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("sumatriptan-naproxen", {
  inn: "Sumatriptan + naproxen sodium", atc: "N02CC51", cls: "Triptan + NSAID (fixed-dose combination)", risk: "Standard",
  linked: ["sumatriptan", "naproxen"],
  forms: ["Tablets (sumatriptan/naproxen sodium) 85/500, 10/60 mg [FDA]."],
  moa: "5-HT1B/1D agonism plus COX inhibition [FDA].",
  pk: ["Single dose at migraine onset [UNVERIFIED-KNOWLEDGE].", COMBO],
  ind: { adult: ["Acute treatment of migraine with or without aura [FDA]."], paed: ["Acute migraine from 12 years [FDA]."] },
  adult: [["Migraine attack", "1 tablet 85/500 mg; max 2 tablets in 24 h, ≥ 2 h apart [FDA]."], ["Mild–moderate hepatic impairment", "1 tablet 10/60 mg [FDA]."]],
  paed: { tiers: ["12–17 years: 1 tablet 10/60 mg; max 85/500 mg in 24 h [FDA]."], transition: "Adult dose from 18 years.", calcNote: "Fixed tablets; no calculator." },
  adj: { hepatic: "Mild–moderate: 10/60 mg; severe: contraindicated [FDA].", renal: "Avoid if CrCl < 30 [UNVERIFIED-KNOWLEDGE].", preg: "Avoid from 30 weeks [FDA]." },
  tox: { human: "Coronary vasospasm, seizures; NSAID toxicity [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "Supportive [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Ischaemic coronary disease or coronary vasospasm [FDA].", "CABG setting; WPW or accessory-pathway arrhythmias [FDA].", "Stroke/TIA, hemiplegic or basilar migraine, peripheral vascular disease, uncontrolled hypertension [FDA].", "MAO-A inhibitor within 2 weeks; ergotamine or other triptan within 24 h [FDA].", "Hypersensitivity to sumatriptan or naproxen; aspirin/NSAID-induced asthma or urticaria [FDA]."],
  ae: { common: ["Dizziness, somnolence, nausea, chest discomfort, neck/throat/jaw tightness, paraesthesia, dyspepsia, dry mouth (≥ 2%) [FDA]."], serious: ["MI, arrhythmia, stroke [FDA]", "GI bleeding [FDA]", "Serotonin syndrome; medication-overuse headache [FDA]"] },
  monitor: ["CV risk assessment before first dose [UNVERIFIED-KNOWLEDGE]."],
  local: notBT(),
  calc: [],
  sources: [FDA("TREXIMET (sumatriptan and naproxen sodium) tablets — Currax", "42ddf376-8dc0-4236-be2a-0c6ae92ece04", "2024-12-23"), NEML_SRC],
  dose: { tagline: "Triptan + NSAID for acute migraine — 85/500 mg once, max 2 per 24 h; 10/60 mg at 12–17 years.",
    boxedTitle: "Risk of serious cardiovascular and gastrointestinal events", boxed: "Nonsteroidal anti-inflammatory drugs (NSAIDs) cause an increased risk of serious cardiovascular thrombotic events, including myocardial infarction and stroke, which can be fatal. This risk may occur early in treatment and may increase with duration of use. TREXIMET is contraindicated in the setting of coronary artery bypass graft (CABG) surgery NSAIDs cause an increased risk of serious gastrointestinal (GI) adverse events including bleeding, ulceration, and perforation of the stomach or intestines, which can be fatal. These events can occur at any time during use and without warning symptoms. Elderly patients and patients with a prior history of peptic ulcer disease and/or GI bleeding are at greater risk for serious GI events. Cardiovascular Thrombotic Events Nonsteroidal anti-inflammatory drugs (NSAIDs) cause an increased risk of serious cardiovascular thrombotic events, including myocardial infarction and stroke, which can be fatal. This risk may occur early in treatment and may increase with duration of use. TREXIMET is contraindicated in the setting of coronary artery bypass graft (CABG) surgery. Gastrointestinal Bleeding, Ulceration, and Perforation NSAIDs cause an increased risk of serious gastrointestinal (GI) adverse events including bleeding, ulceration, and perforation of the stomach or intestines, which can be fatal. These events can occur at any time during use and without warning symptoms. Elderly patients and patients with a prior history of peptic ulcer disease and/or GI bleeding are at greater risk for serious GI events. [FDA]",
    adult: [{ ind: "Acute migraine", text: "1 tablet 85/500 mg; max 2/24 h." }],
    child: [{ ind: "12–17 years", text: "1 tablet 10/60 mg." }] }
});

FDB_M("levodopa-carbidopa", {
  inn: "Levodopa + carbidopa", atc: "N04BA02", cls: "Dopamine precursor + peripheral decarboxylase inhibitor", risk: "Standard",
  linked: ["levodopa", "carbidopa", "levodopa-carbidopa-entacapone", "foscarbidopa-foslevodopa", "pramipexole", "ropinirole"],
  forms: ["Tablets (carbidopa/levodopa) 10/100, 25/100, 25/250 mg; ER and orally disintegrating forms also marketed [FDA]."],
  moa: "Levodopa replaces brain dopamine; carbidopa blocks peripheral conversion, lowering nausea and dose [FDA].",
  pk: ["Short levodopa half-life — dosed three or more times a day [UNVERIFIED-KNOWLEDGE]."],
  ind: { adult: ["Parkinson's disease, post-encephalitic parkinsonism, and parkinsonism after CO or manganese poisoning [FDA]."], paed: ["Not established [UNVERIFIED-KNOWLEDGE]."] },
  adult: [["Starting", "25/100 mg tablet three times daily; increase by 1 tablet every day or every other day to 8 tablets/day as needed [FDA]."], ["10/100 tablets", "1 tablet 3–4 times daily (may give too little carbidopa) [FDA]."], ["Switching from levodopa alone", "Stop levodopa ≥ 12 h before starting [FDA]."], ["Carbidopa", "About 70–100 mg/day saturates peripheral decarboxylase [UNVERIFIED-KNOWLEDGE]."]],
  paed: { tiers: ["Not established [UNVERIFIED-KNOWLEDGE]."], transition: "Adults.", calcNote: "Titrated tablets; no calculator." },
  adj: { other: "Avoid abrupt stopping (hyperpyrexia/confusion syndrome resembling NMS) [UNVERIFIED-KNOWLEDGE]." },
  tox: { human: "Agitation, dyskinesia, arrhythmia [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "Supportive; ECG monitoring [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Non-selective MAO inhibitors (stop ≥ 2 weeks before) [FDA].", "Narrow-angle glaucoma [UNVERIFIED-KNOWLEDGE]."],
  ae: { common: ["Dyskinesias, nausea [FDA]."], serious: ["Hallucinations, psychosis; impulse-control disorders [FDA]", "Falling asleep during daily activities; orthostatic hypotension [FDA]", "Withdrawal-emergent hyperpyrexia [FDA]"] },
  monitor: ["Motor response, dyskinesia, BP, mood/impulse control [UNVERIFIED-KNOWLEDGE]."],
  local: notBT(),
  calc: [],
  sources: [FDA("SINEMET (carbidopa-levodopa) tablets — Organon", "9b17b028-964a-473c-823d-81423535bd66", "2026-08-01"), NEML_SRC],
  dose: { tagline: "Carbidopa/levodopa for Parkinson's — start 25/100 mg TDS, increase by 1 tablet every 1–2 days (to 8/day); no non-selective MAOIs.",
    adult: [{ ind: "Parkinson's disease", text: "25/100 mg TDS, titrate to effect." }],
    child: [{ ind: "—", text: "Not established." }] }
});

/*NEXT*/
})();
