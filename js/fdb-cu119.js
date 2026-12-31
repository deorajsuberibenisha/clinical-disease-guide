/* Clinical Disease Guide — Drug monograph database, batch CU-119 (13 Dec 2026): see FDB_M records below — current FDA labels (DailyMed set IDs).
   Sources: current FDA labels (DailyMed set IDs) — fixed-dose combination products; shown in the A–Z via fdbExtra.
   Same rules as js/fdb-a2.js. Uses FDB_M from js/fdb-a2.js (must load after it). */
(function () { // CU-119 scope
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

FDB_M("neostigmine-glycopyrronium", {
  inn: "Neostigmine methylsulfate + glycopyrronium (glycopyrrolate) injection", atc: "N07AA51", cls: "Cholinesterase inhibitor + antimuscarinic (neuromuscular-block reversal)", risk: "Standard",
  linked: ["neostigmine", "glycopyrronium", "sugammadex"],
  forms: ["Prefilled syringe 3 mL: neostigmine 1 mg/mL + glycopyrrolate 0.2 mg/mL [FDA]."],
  moa: "Raises acetylcholine at the neuromuscular junction; glycopyrrolate blocks muscarinic bradycardia/secretions [FDA].",
  pk: ["Onset of reversal 10–20 min to TOF 0.9 [FDA]."],
  ind: { adult: ["Reversal of non-depolarising neuromuscular blockade after surgery, limiting muscarinic effects [FDA]."], paed: ["From 2 years [FDA]."] },
  adult: [["Reversal", "Neostigmine 0.03–0.07 mg/kg (with glycopyrrolate 0.006–0.014 mg/kg) IV over ≥ 1 min, chosen by degree of spontaneous recovery; max 0.07 mg/kg or 5 mg neostigmine, whichever is less [FDA]."], ["Timing", "Give only when there is some spontaneous recovery (TOF count ≥ 2) [UNVERIFIED-KNOWLEDGE]."]],
  paed: { tiers: ["≥ 2 years: adult mg/kg guidelines [FDA].", "< 2 years: not recommended [FDA]."], transition: "Same mg/kg.", calcNote: "Calculator gives neostigmine dose; glycopyrrolate = 0.2 × neostigmine." },
  adj: { renal: "Neostigmine clearance falls in renal impairment — monitor longer [UNVERIFIED-KNOWLEDGE]." },
  tox: { human: "Cholinergic crisis (bradycardia, bronchospasm, weakness) [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "Atropine; ventilatory support [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Hypersensitivity to neostigmine, glycopyrrolate or any inactive ingredient [FDA].", "Peritonitis or mechanical obstruction of the intestinal or urinary tract [FDA].", "Glaucoma; obstructive uropathy (such as prostatic bladder-neck obstruction); obstructive GI disease (achalasia, pyloroduodenal stenosis); paralytic ileus or intestinal atony in the elderly or debilitated; unstable cardiovascular status in acute haemorrhage; severe ulcerative colitis or toxic megacolon; myasthenia gravis [FDA]."],
  ae: { common: ["Bradycardia, tachycardia, nausea, vomiting, dry mouth [UNVERIFIED-KNOWLEDGE]."], serious: ["Arrhythmias; bronchospasm [FDA]", "Residual or recurrent neuromuscular block [FDA]"] },
  monitor: ["Quantitative TOF monitoring until recovery; ECG [FDA]."],
  local: notBT(),
  calc: [
    { drug: "neostigmine-glycopyrronium", indication_id: "nmb", label: "NMB reversal — neostigmine 0.03–0.07 mg/kg IV (with glycopyrrolate 0.2 mg per mg)", route: "IV", population: pop(24, null, null, null),
      basis: "mg_per_kg", dose: { value: 0.03, value_max: 0.07, unit: "mg", per: "dose" }, interval_h: null, divided_doses: 1, caps: { max_single: 5, unit: "mg" }, weight_basis: "actual",
      formulations: [{ form: "prefilled syringe", strength: 1, unit: "mg/mL" }], rounding: "Nearest 0.1 mL", flags: ["Dose shown = neostigmine; glycopyrrolate = 0.2 × that", "Max 0.07 mg/kg or 5 mg", "Not < 2 years"], sources: ["FDA"] }
  ],
  sources: [["Harriet Lane", "The Harriet Lane Handbook, 23rd ed. (Johns Hopkins Hospital; Elsevier 2023) — Chapter 30 Formulary and Chapter 31 Drugs in Kidney Failure; children's doses checked Dec 2026", ""], FDA("PREVDUO (neostigmine methylsulfate and glycopyrrolate) injection — Endo", "dd8ad38f-247b-4948-a13c-8f3a4921b4f1", "2024-04-10"), NEML_SRC],
  dose: { tagline: "Neostigmine + glycopyrrolate syringe for NMB reversal — 0.03–0.07 mg/kg neostigmine (max 5 mg), ≥ 2 years.",
    adult: [{ ind: "Reversal of neuromuscular block", text: "0.03–0.07 mg/kg neostigmine IV.", calc: ["nmb"] }],
    child: [{ ind: "≥ 2 years", text: "Same mg/kg.", calc: ["nmb"] }] }
});

FDB_M("hydrocodone-homatropine", {
  inn: "Hydrocodone bitartrate + homatropine methylbromide", atc: "R05DA03", cls: "Opioid antitussive (homatropine deters overdose)", risk: OPI,
  linked: ["hydrocodone", "hydrocodone-chlorphenamine", "guaifenesin-codeine"],
  forms: ["Tablets 5 mg / 1.5 mg; oral solution 5 mg / 1.5 mg per 5 mL [FDA]."],
  moa: "Central cough suppression; subtherapeutic homatropine discourages abuse [UNVERIFIED-KNOWLEDGE].",
  pk: ["Every 4–6 h [FDA]."],
  ind: { adult: ["Symptomatic relief of cough in adults ≥ 18 years [FDA]."], paed: ["Not indicated < 18; contraindicated < 6 years [FDA]."] },
  adult: [["Cough", "1 tablet or 5 mL every 4–6 h as needed; max 6 tablets or 30 mL in 24 h [FDA]."]],
  paed: { tiers: ["< 6 years: contraindicated [FDA].", "6–17 years: not indicated [FDA]."], transition: "Adults only.", calcNote: "Fixed dose; no calculator." },
  adj: { other: "Avoid with benzodiazepines, alcohol, CYP3A4 inhibitors [FDA]." },
  tox: { human: "Respiratory depression [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "Naloxone [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Children < 6 years [FDA].", "Significant respiratory depression; acute severe asthma without monitoring; GI obstruction [FDA].", "Hypersensitivity [FDA]."],
  ae: { common: ["Sedation, dizziness, nausea, constipation [UNVERIFIED-KNOWLEDGE]."], serious: ["Addiction; respiratory depression; accidental ingestion [FDA]", "Dosing errors with household spoons [FDA]"] },
  monitor: ["Sedation, breathing [FDA]."],
  local: notBT(),
  calc: [],
  sources: [FDA("Hydrocodone bitartrate and homatropine methylbromide tablets/solution (generic of HYCODAN) — KVK", "26d7c90c-5e6b-4bdb-b06f-c76173a01c21", "2026-08-25"), ISMP_SRC, NEML_SRC],
  dose: { tagline: "Hydrocodone antitussive — 5 mg every 4–6 h (max 30 mg/day), adults only.",
    boxedTitle: "Addiction, respiratory depression, accidental ingestion, medication errors, CYP3A4 and CNS-depressant interactions, neonatal withdrawal", boxed: "Addiction, Abuse, and Misuse Hydrocodone bitartrate and homatropine methylbromide exposes patients and other users to the risks of opioid addiction, abuse, and misuse, which can l ead to overdose and death. Reserve hydrocodone bitartrate and homatropine methylbromide for use in adult patients for whom the benefits of cough suppression are expected to outweigh the risks, and in whom an adequate assessment of the etiology of the cough has been made. Assess each patient’s risk prior to prescribing hydrocodone bitartrate and homatropine methylbromide, prescribe hydrocodone bitartrate and homatropine methylbromide for the shortest duration that is consistent with individual patient treatment goals, monitor all patients regularly for the development of addition or abuse, and refill only after reevaluation of the need for continued treatment. Life-Threatening Respiratory Depression Serious, life-threatening, or fatal respiratory depression may occur with use of hydrocodone bitartrate and homatropine methylbromide. Monitor for respiratory depression, especially during initiation of hydrocodone bitartrate and homatropine methylbromide therapy or when used in patients at higher risk. Accidental Ingestion Accidental ingestion of even one dose of hydrocodone bitartrate and homatropine methylbromide, especially by children, can result in a fatal overdose of hydrocodone. Risk of Medication Errors Ensure accuracy when prescribing, dispensing, and administering hydrocodone bitartrate and homatropine methylbromide. Dosing errors can result in accidental overdose and death. Always use an accurate milliliter measuring device when measuring and administering hydrocodone bitartrate and homatropine methylbromide. Cytochrome P450 3A4 Interaction The concomitant use of hydrocodone bitartrate and homatropine methylbromide with all cytochrome P450 3A4 inhibitors may result in an increase in hydrocodone plasma concentrations, which could increase or prolong adverse drug effects and may cause potentially fatal respiratory depression. In addition, discontinuation of a concomitantly used cytochrome P450 3A4 inducer may result in an increase in hydrocodone plasma concentration. Avoid the use of hydrocodone bitartrate and homatropine methylbromide in patients taking a CYP3A4 inhibitor or inducer. Risks From Concomitant Use With Benzodiazepines or Other CNS Depressants Concomitant use of opioids with benzodiazepines or other central nervous system (CNS) depressants, including alcohol, may result in profound sedation, respiratory depression, coma, and death. Avoid the use of hydrocodone bitartrate and homatropine methylbromide in patients taking benzodiazepines, other CNS depressants, or alcohol Interaction with Alcohol Instruct patients not to consume alcoholic beverages or use prescription or non-prescription products that contain alcohol while taking hydrocodone bitartrate and homatropine methylbromide. The co-ingestion of alcohol with hydrocodone bitartrate and homatropine methylbromide may result in increased plasma levels and a potentially fatal overdose of hydrocodone. Neonatal Opioid Withdrawal Syndrome Hydrocodone bitartrate and homatropine methylbromide is not recommended for use in pregnant women. Advise pregnant women using opioids for an extended period of time of the risk of Neonatal Opioid Withdrawal Syndrome, which may be life-threatening if not recognized and treated. Ensure that management by neonatology experts will be available at delivery. [FDA]",
    adult: [{ ind: "Cough", text: "1 tablet or 5 mL every 4–6 h; max 6/day." }],
    child: [{ ind: "< 18 years", text: "Not indicated (< 6 contraindicated)." }] }
});

FDB_M("fosinopril-hydrochlorothiazide", {
  inn: "Fosinopril + hydrochlorothiazide", atc: "C09BA09", cls: "ACE inhibitor + thiazide (fixed-dose combination)", risk: "Standard",
  linked: ["fosinopril", "hydrochlorothiazide"],
  forms: ["Tablets (fosinopril/HCTZ) 10/12.5, 20/12.5 mg [FDA]."],
  moa: "ACE inhibition plus thiazide diuresis [FDA].",
  pk: ["Once daily [FDA].", COMBO],
  ind: { adult: ["Hypertension — not for initial therapy [FDA]."], paed: ["Not established [UNVERIFIED-KNOWLEDGE]."] },
  adult: [["Switch from monotherapy", "10/12.5 or 20/12.5 mg once daily, guided by response [FDA]."]],
  paed: { tiers: ["Not established [UNVERIFIED-KNOWLEDGE]."], transition: "Adults.", calcNote: "Tablet strengths; no calculator." },
  adj: { renal: "Not recommended if CrCl < 30 [UNVERIFIED-KNOWLEDGE].", preg: "Stop as soon as pregnancy is detected [FDA]." },
  tox: { human: "Hypotension [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "Supportive [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Anuria [FDA].", "Hypersensitivity to fosinopril, any ACE inhibitor, HCTZ or sulfonamides [FDA].", "Angioedema history; aliskiren in diabetes; sacubitril/valsartan within 36 h [UNVERIFIED-KNOWLEDGE]."],
  ae: { common: ["Headache, cough, fatigue, dizziness [UNVERIFIED-KNOWLEDGE]."], serious: ["Angioedema [FDA]", "Hypotension, hyperkalaemia, neutropenia [FDA]"] },
  monitor: ["BP, potassium, creatinine [UNVERIFIED-KNOWLEDGE]."],
  local: notBT(),
  calc: [],
  sources: [FDA("Fosinopril sodium and hydrochlorothiazide tablets (generic of MONOPRIL HCT) — Aurobindo", "35019655-9a30-4305-a262-936ad0e73071", "2024-04-28"), NEML_SRC],
  dose: { tagline: "ACE inhibitor + thiazide — 10/12.5 or 20/12.5 mg once daily after failure of one agent.",
    boxedTitle: "Fetal toxicity", boxed: "When pregnancy is detected, discontinue fosinopril and hydrochlorothiazide as soon as possible. Drugs that act directly on the renin-angiotensin system can cause injury and death to the developing fetus. [FDA]",
    adult: [{ ind: "Hypertension", text: "10/12.5 or 20/12.5 mg once daily." }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("captopril-hydrochlorothiazide", {
  inn: "Captopril + hydrochlorothiazide", atc: "C09BA01", cls: "ACE inhibitor + thiazide (fixed-dose combination)", risk: "Standard",
  linked: ["captopril", "hydrochlorothiazide"],
  forms: ["Tablets (captopril/HCTZ) 25/15, 25/25, 50/15, 50/25 mg [FDA]."],
  moa: "ACE inhibition plus thiazide diuresis [FDA].",
  pk: ["Take 1 h before meals [UNVERIFIED-KNOWLEDGE].", COMBO],
  ind: { adult: ["Hypertension; may be initial therapy or replace titrated components [FDA]."], paed: ["Not established [FDA]."] },
  adult: [["Initial", "25/15 mg once daily; adjust at 6-week intervals [FDA]."], ["Maximum", "Captopril 150 mg and HCTZ 50 mg daily [FDA]."]],
  paed: { tiers: ["Not established [FDA]."], transition: "Adults.", calcNote: "Tablet strengths; no calculator." },
  adj: { renal: "Reduce dose / prefer loop diuretic in severe impairment [UNVERIFIED-KNOWLEDGE].", preg: "Stop as soon as pregnancy is detected [FDA]." },
  tox: { human: "Hypotension [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "Supportive; haemodialysis removes captopril [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Hypersensitivity to captopril or any ACE inhibitor (incl. angioedema) [FDA].", "Anuria; sulfonamide hypersensitivity [FDA].", "Aliskiren in diabetes [UNVERIFIED-KNOWLEDGE]."],
  ae: { common: ["Cough, rash, taste disturbance, dizziness [UNVERIFIED-KNOWLEDGE]."], serious: ["Neutropenia/agranulocytosis, proteinuria (captopril) [FDA]", "Angioedema; hypotension; hyperkalaemia [FDA]"] },
  monitor: ["WBC (esp. renal/collagen disease), urine protein, potassium [FDA]."],
  local: notBT(),
  calc: [],
  sources: [FDA("Captopril and hydrochlorothiazide tablets (generic of CAPOZIDE) — Rising", "0ea90fd4-0da6-4ad2-ab83-6cfbe0ae515e", "2023-02-21"), NEML_SRC],
  dose: { tagline: "Captopril + HCTZ — start 25/15 mg once daily; ACE inhibitor fetal-toxicity warning.",
    boxedTitle: "Use in pregnancy", boxed: "When used in pregnancy during the second and third trimesters, ACE Inhibitors can cause injury and even death to the developing fetus. When pregnancy is detected, captopril and hydrochlorothiazide should be discontinued as soon as possible. [FDA]",
    adult: [{ ind: "Hypertension", text: "25/15 mg once daily, adjust." }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("orphenadrine-aspirin-caffeine", {
  inn: "Orphenadrine citrate + aspirin + caffeine", atc: "M03BC51", cls: "Muscle relaxant + analgesic combination", risk: "Standard",
  linked: ["orphenadrine", "aspirin", "caffeine"],
  forms: ["Tablets orphenadrine 25 mg / aspirin 385 mg / caffeine 30 mg (Forte: 50/770/60 mg) [FDA]."],
  moa: "Central anticholinergic muscle relaxation plus analgesia [FDA].",
  pk: ["Three to four times daily [FDA]."],
  ind: { adult: ["Mild–moderate pain of acute musculoskeletal disorders, as adjunct to rest and physical therapy [FDA]."], paed: ["Not recommended (aspirin — Reye syndrome) [UNVERIFIED-KNOWLEDGE]."] },
  adult: [["Musculoskeletal pain", "1–2 tablets (25/385/30 mg) three to four times daily [FDA]."]],
  paed: { tiers: ["Not recommended [UNVERIFIED-KNOWLEDGE]."], transition: "Adults.", calcNote: "Tablets; no calculator." },
  adj: { renal: "Avoid in significant renal impairment (aspirin) [UNVERIFIED-KNOWLEDGE]." },
  tox: { human: "Anticholinergic toxicity, arrhythmia, salicylism [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "Supportive; manage salicylate toxicity [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Glaucoma; pyloric/duodenal obstruction; achalasia; prostatic hypertrophy/bladder-neck obstruction [FDA].", "Myasthenia gravis [FDA].", "Aspirin or caffeine sensitivity [FDA]."],
  ae: { common: ["Dry mouth, dizziness, GI upset, blurred vision [UNVERIFIED-KNOWLEDGE]."], serious: ["GI bleeding (aspirin) [UNVERIFIED-KNOWLEDGE]", "Tachycardia, urinary retention, confusion in elderly [UNVERIFIED-KNOWLEDGE]"] },
  monitor: ["Bleeding, anticholinergic effects [UNVERIFIED-KNOWLEDGE]."],
  local: notBT(),
  calc: [],
  sources: [FDA("NORGESIC (orphenadrine citrate, aspirin and caffeine) tablets — Galt", "be2761bc-e537-4039-846a-2ffa3d8b2afc", "2026-01-08"), NEML_SRC],
  dose: { tagline: "Orphenadrine/aspirin/caffeine for acute musculoskeletal pain — 1–2 tablets three to four times daily.",
    adult: [{ ind: "Acute musculoskeletal pain", text: "1–2 tablets TDS–QDS." }],
    child: [{ ind: "—", text: "Not recommended." }] }
});

/*NEXT*/
})();
