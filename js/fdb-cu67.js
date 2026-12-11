/* Clinical Disease Guide — Drug monograph database, batch CU-67 (11 Dec 2026): spiramycin, tenoxicam, levocabastine, quinagolide, thioproperazine.
   Sources: UK SmPC (electronic medicines compendium) and Health Canada product monographs — no current US labels for these products.
   Same rules as js/fdb-a2.js. Uses FDB_M from js/fdb-a2.js (must load after it). */
(function () { // CU-67 scope
const NEML_SRC = ["BT-NEML", "National Essential Medicines List 2025 — Ministry of Health, Bhutan", ""];
const notBT = (alt) => ({ neml: "Not on the Bhutan NEML 2025 [BT-NEML]." + (alt ? " " + alt : ""), strengths: "Not available through the Bhutan formulary.", stg: "Not in Bhutan STG 2024 [BT-STG]." });
const LD = "Animal LD50: Not established in primary source. [NEP]";
const ADULT = { min_age_months: 216, max_age_months: null, min_weight_kg: null, max_weight_kg: null };
const pop = (a, b, w1, w2) => ({ min_age_months: a, max_age_months: b, min_weight_kg: w1, max_weight_kg: w2 });
const UK = (t, id, rev) => ["UK-SmPC", t + " — SmPC, revised " + rev + " (electronic medicines compendium)", "https://www.medicines.org.uk/emc/product/" + id + "/smpc"];
const ISMP_SRC = ["ISMP", "ISMP list of high-alert medications in acute care settings — ISMP/ECRI", "https://home.ecri.org/blogs/guidance-insights-tools/high-alert-medications-in-acute-care-settings"];
const HC = (t, pdf, rev) => ["HC-PM", t + " — Product Monograph, " + rev + " (Health Canada Drug Product Database)", pdf];

FDB_M("spiramycin", {
  inn: "Spiramycin", atc: "J01FA02", cls: "Macrolide antibiotic", risk: "Standard",
  linked: ["erythromycin", "azithromycin"],
  forms: ["Capsules 250 mg (750,000 IU) and 500 mg (1,500,000 IU) [HC-PM]."],
  moa: "Macrolide; cross-resistance with erythromycin possible, though most erythromycin-resistant S. aureus remain sensitive [HC-PM].",
  pk: ["Stable in gastric juice; absorption not affected by food [HC-PM].", "CSF levels too low to be useful [HC-PM]."],
  ind: { adult: ["Respiratory tract, buccal cavity, skin and soft-tissue infections due to susceptible organisms [HC-PM].", "Gonorrhoea in penicillin-allergic patients (exclude syphilis first) [HC-PM]."], paed: ["Children: 150,000 IU/kg/day [HC-PM]."] },
  adult: [["Usual", "6–9 million IU per 24 h (4–6 × 500 mg capsules = 2–3 g) in 2 divided doses [HC-PM]."], ["Severe", "12–15 million IU/day (8–10 × 500 mg capsules) [HC-PM]."], ["Gonorrhoea", "12–13.5 million IU (8 or 9 × 500 mg capsules) as a single dose [HC-PM]."], ["Strep (beta-haemolytic)", "Treat for 10 days [HC-PM]."]],
  paed: { tiers: ["150,000 IU/kg/day (= 50 mg/kg/day) in 2–3 doses; 15 kg: 3 × 250 mg capsules/day; 20 kg: 4; 30 kg: 6 [HC-PM].", "Severe infections: daily dose may be increased by one half [HC-PM]."], transition: "Adult dosing at adult weights.", calcNote: "mg shown; 250 mg = 750,000 IU, 500 mg = 1.5 million IU." },
  adj: { preg: "Safety not established [HC-PM].", other: "Lowers levodopa levels (inhibits carbidopa absorption) — monitor [HC-PM]." },
  tox: { human: "No overdose reported; > 4 g/day may cause abdominal discomfort, nausea, diarrhoea [HC-PM].", animal: LD, manage: "Symptomatic [HC-PM]." },
  contra: ["Hypersensitivity [HC-PM].", "Meningitis (inadequate CSF levels) [HC-PM]."],
  ae: { common: ["Nausea, vomiting, diarrhoea [HC-PM].", "Rash, urticaria, pruritus [HC-PM]."], serious: ["Pseudomembranous colitis (very rare) [HC-PM]", "Anaphylaxis, angioedema; vasculitis incl. Henoch–Schönlein purpura [HC-PM]", "Acute haemolysis (very rare) [HC-PM]"] },
  monitor: ["Clinical response; levodopa effect [HC-PM]."],
  local: notBT("Erythromycin and azithromycin are the NEML macrolides [UNVERIFIED-KNOWLEDGE]."),
  calc: [
    { drug: "spiramycin", indication_id: "adult", label: "Infections, adults — 1–1.5 g (3–4.5 million IU) twice daily", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 1000, value_max: 1500, unit: "mg", per: "dose" }, interval_h: 12, divided_doses: 2, caps: { max_single: 2500, max_daily: 5000, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "capsule", strength: 500, unit: "mg", whole: true }], rounding: "Whole 500 mg capsules",
      flags: ["500 mg = 1.5 million IU", "Severe: up to 4–5 g/day", "Gonorrhoea: 4–4.5 g single dose"], sources: ["HC-PM"] },
    { drug: "spiramycin", indication_id: "child", label: "Children ≥ 15 kg — 50 mg/kg/day (150,000 IU/kg/day) in 2 doses", route: "PO", population: pop(null, 215, 15, null),
      basis: "mg_per_kg", dose: { value: 50, unit: "mg", per: "day" }, interval_h: 12, divided_doses: 2, caps: { max_single: 1500, max_daily: 3000, unit: "mg" }, weight_basis: "actual",
      formulations: [{ form: "capsule", strength: 250, unit: "mg", whole: true }], rounding: "Whole 250 mg capsules",
      flags: ["Or 3 doses a day", "Severe: increase by one half", "Not above the usual adult dose"], sources: ["HC-PM"] }
  ],
  sources: [HC("ROVAMYCINE (spiramycin capsules 250/500 mg), Odan Laboratories", "https://pdf.hres.ca/dpd_pm/00044997.PDF", "revised 27 Apr 2018"), NEML_SRC],
  dose: { tagline: "Macrolide — adults 6–9 million IU/day (2–3 g) in 2 doses; children 150,000 IU/kg/day; not for meningitis.",
    adult: [{ ind: "Respiratory, oral, skin infections", text: "2–3 g/day (6–9 MIU) in 2 doses; severe 4–5 g/day.", calc: ["adult"] }, { ind: "Gonorrhoea (penicillin allergy)", text: "4–4.5 g (12–13.5 MIU) once." }],
    child: [{ ind: "Infections", text: "50 mg/kg/day (150,000 IU/kg/day) in 2–3 doses.", calc: ["child"] }] }
});

FDB_M("tenoxicam", {
  inn: "Tenoxicam", atc: "M01AC02", cls: "NSAID (oxicam)", risk: "Standard",
  linked: ["piroxicam", "meloxicam", "naproxen", "diclofenac"],
  forms: ["Tablets 20 mg [HC-PM]."],
  moa: "Non-selective COX inhibitor [UNVERIFIED-KNOWLEDGE].",
  pk: ["Long half-life: 72 ± 28 h (32–110 h) [HC-PM]."],
  ind: { adult: ["Rheumatoid arthritis, osteoarthritis, ankylosing spondylitis; tendinitis, bursitis, periarthritis of shoulder or hip [HC-PM]."], paed: ["Not authorised under 16 years [HC-PM]."] },
  adult: [["All indications", "20 mg once daily at the same time each day; some patients need only 10 mg; higher doses add risk, not benefit [HC-PM]."], ["Elderly", "Special caution [HC-PM]."]],
  paed: { tiers: ["Not established (< 16 years) [HC-PM]."], transition: "Adults.", calcNote: "Fixed adult dose." },
  adj: { preg: "Caution in 1st–2nd trimester; contraindicated in the 3rd trimester [HC-PM].", other: "Do not give before anaesthesia/surgery to the elderly or those at risk of renal failure or bleeding [HC-PM]." },
  tox: { human: "No overdose reported [HC-PM].", animal: LD, manage: "Supportive and symptomatic [HC-PM]." },
  contra: ["Third trimester [HC-PM].", "Active peptic ulcer or active GI inflammatory disease [HC-PM].", "Hypersensitivity; asthma, urticaria or rhinitis triggered by ASA/NSAIDs [HC-PM].", "Peri-operatively in the elderly or those at risk of renal failure or bleeding [HC-PM]."],
  ae: { common: ["GI upset [UNVERIFIED-KNOWLEDGE]."], serious: ["Peptic ulceration, perforation, GI bleeding [HC-PM]", "Acute renal failure [HC-PM]"] },
  monitor: ["GI symptoms; renal function in the elderly [HC-PM] [UNVERIFIED-KNOWLEDGE]."],
  local: notBT("Ibuprofen and diclofenac are the NEML NSAIDs [UNVERIFIED-KNOWLEDGE]."),
  calc: [
    { drug: "tenoxicam", indication_id: "adult", label: "Arthritis / soft-tissue inflammation, adults — 20 mg once daily", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 20, unit: "mg", per: "dose" }, interval_h: 24, divided_doses: 1, caps: { max_single: 20, max_daily: 20, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "tablet", strength: 20, unit: "mg" }], rounding: "Whole or half tablet",
      flags: ["10 mg (½ tablet) may be enough", "Do not exceed 20 mg"], sources: ["HC-PM"] }
  ],
  sources: [HC("TENOXICAM tablets 20 mg, Apotex", "https://pdf.hres.ca/dpd_pm/00062930.PDF", "revised 14 Sep 2021"), NEML_SRC],
  dose: { tagline: "Once-daily oxicam NSAID — 20 mg daily (10 mg may suffice); half-life ~3 days.",
    boxedTitle: "GI bleeding and pregnancy risks",
    boxed: "Peptic ulcerations, perforation and gastrointestinal bleeding, sometimes severe and occasionally fatal have been reported during therapy with nonsteroidal anti-inflammatory drugs (NSAIDs) including tenoxicam. Patients taking any NSAID including this drug should be instructed to contact a physician immediately if they experience symptoms or signs suggestive of peptic ulceration or gastrointestinal bleeding. These reactions can occur without warning symptoms or signs and at any time during the treatment. Risk in Pregnancy: Caution should be exercised in prescribing TENOXICAM during the first and second trimesters of pregnancy. Use of NSAIDS at approximately 20 weeks of gestation or later may cause fetal renal dysfunction leading to oligohydramnios and neonatal renal impairment or failure. TENOXICAM is contraindicated for use during the third trimester because of risk of premature closure of the ductus arteriosus and uterine inertia (prolonged parturition). [HC-PM]",
    adult: [{ ind: "RA, OA, AS, tendinitis, bursitis", text: "20 mg once daily (10 mg may suffice).", calc: ["adult"] }],
    child: [{ ind: "—", text: "Not authorised under 16 years." }] }
});

FDB_M("levocabastine", {
  inn: "Levocabastine", atc: "R01AC02 S01GX02", cls: "Topical H1-antihistamine (nasal)", risk: "Standard",
  linked: ["azelastine", "cetirizine", "fluticasone"],
  forms: ["Nasal spray microsuspension 0.5 mg/mL — 50 mcg per spray [HC-PM]."],
  moa: "Selective H1-receptor antagonist [HC-PM].",
  pk: ["Limited data in renal impairment [HC-PM]."],
  ind: { adult: ["Symptomatic treatment of allergic rhinitis (sneezing, itch, rhinorrhoea) in patients ≥ 12 years [HC-PM]."], paed: ["≥ 12 years only [HC-PM]."] },
  adult: [["Allergic rhinitis (12–65 y)", "2 sprays (50 mcg each) per nostril twice daily; may increase to 2 sprays 3–4 times daily [HC-PM]."], ["Review", "Stop if no improvement in 3 days; no data beyond 10 weeks of continuous use [HC-PM]."], ["Technique", "Shake; clear the nose; inhale while spraying; prime before first use [HC-PM]."]],
  paed: { tiers: ["≥ 12 years: adult dose [HC-PM].", "< 12 years: not indicated [HC-PM]."], transition: "Adult dose from 12 years.", calcNote: "Nasal sprays — no calculator." },
  adj: { renal: "Caution in renal impairment [HC-PM].", preg: "Avoid unless benefit justifies risk; caution in breastfeeding (excreted in milk) [HC-PM].", other: "Efficacy/safety not established > 65 years [HC-PM]." },
  tox: { human: "Not described [NEP].", animal: LD, manage: "Supportive [NEP]." },
  contra: ["Hypersensitivity to any ingredient [HC-PM]."],
  ae: { common: ["Nasal irritation (most frequent); somnolence 3.8%; headache 3.1% [HC-PM]."], serious: ["Anaphylaxis, bronchospasm (very rare) [HC-PM]"] },
  monitor: ["Symptom response by day 3 [HC-PM]."],
  local: notBT("Cetirizine/chlorphenamine and steroid nasal sprays are the usual options [UNVERIFIED-KNOWLEDGE]."),
  calc: [],
  sources: [HC("LIVOSTIN (levocabastine nasal spray 0.5 mg/mL), Janssen", "https://pdf.hres.ca/dpd_pm/00021276.PDF", "revised 15 Jul 2013"), NEML_SRC],
  dose: { tagline: "Antihistamine nasal spray for allergic rhinitis (≥ 12 y) — 2 sprays each nostril twice daily, up to 3–4 times daily.",
    adult: [{ ind: "Allergic rhinitis", text: "2 sprays/nostril BD; up to 2 sprays 3–4 times daily." }],
    child: [{ ind: "≥ 12 years", text: "Adult dose." }] }
});

FDB_M("quinagolide", {
  inn: "Quinagolide", atc: "G02CB04", cls: "Non-ergot dopamine D2 agonist — prolactin inhibitor", risk: "Standard",
  linked: ["cabergoline", "bromocriptine"],
  forms: ["Tablets 25, 50, 75 and 150 mcg (starter pack: 25 and 50 mcg) [HC-PM]."],
  moa: "Selective D2 agonist acting on pituitary lactotrophs [HC-PM].",
  pk: ["Once daily at bedtime [HC-PM]."],
  ind: { adult: ["Hyperprolactinaemia — idiopathic or from a prolactin-secreting pituitary micro- or macroadenoma [HC-PM]."], paed: ["Not in the monograph [NEP]."] },
  adult: [["Titration", "25 mcg/day for 3 days, then 50 mcg/day for 3 days, then 75 mcg/day from day 7; at bedtime with a snack [HC-PM]."], ["Maintenance", "Usually 75–150 mcg/day; increase stepwise at ≥ 1-week intervals [HC-PM]."], ["Higher doses", "≥ 300 mcg/day needed in < ⅓; raise by 75–150 mcg at ≥ 4-week intervals; max studied 900 mcg/day [HC-PM]."]],
  paed: { tiers: ["Not established [NEP]."], transition: "Adults.", calcNote: "Maintenance block only; titrate per text." },
  adj: { renal: "Contraindicated in renal impairment [HC-PM].", hepatic: "Contraindicated in hepatic impairment [HC-PM].", preg: "Stop when pregnancy is confirmed unless medically needed; watch adenoma growth; suppresses lactation [HC-PM].", other: "Fertility may return — advise contraception if pregnancy not wanted [HC-PM]." },
  tox: { human: "No data; expected nausea, vomiting, headache, dizziness, drowsiness, hallucinations, hypotension [HC-PM].", animal: LD, manage: "Symptomatic and supportive [HC-PM]." },
  contra: ["Hypersensitivity [HC-PM].", "Impaired hepatic or renal function [HC-PM]."],
  ae: { common: ["Nausea, vomiting, headache, dizziness, fatigue — mostly in the first days [HC-PM] [UNVERIFIED-KNOWLEDGE]."], serious: ["Orthostatic hypotension/syncope early on [HC-PM]", "Sudden sleep onset; somnolence [HC-PM]", "Impulse-control disorders [HC-PM]", "Acute psychosis (rare) [HC-PM]"] },
  monitor: ["Blood pressure in the first days [HC-PM].", "Prolactin; impulse-control symptoms [HC-PM]."],
  local: notBT("Bromocriptine and cabergoline are the usual options [UNVERIFIED-KNOWLEDGE]."),
  calc: [
    { drug: "quinagolide", indication_id: "maint", label: "Hyperprolactinaemia, maintenance — 75–150 mcg once daily at bedtime", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 75, value_max: 150, unit: "mcg", per: "dose" }, interval_h: 24, divided_doses: 1, caps: { max_single: 900, max_daily: 900, unit: "mcg" }, weight_basis: "NEP",
      formulations: [{ form: "tablet", strength: 75, unit: "mcg", whole: true }], rounding: "Whole tablets",
      flags: ["Start 25 mcg × 3 days → 50 mcg × 3 days → 75 mcg", "Bedtime with a snack", "Max studied 900 mcg/day"], sources: ["HC-PM"] }
  ],
  sources: [HC("NORPROLAC (quinagolide tablets), Ferring", "https://pdf.hres.ca/dpd_pm/00022550.PDF", "revised 29 Oct 2013"), NEML_SRC],
  dose: { tagline: "Non-ergot prolactin inhibitor — titrate 25 → 50 → 75 mcg at bedtime; maintenance 75–150 mcg/day.",
    adult: [{ ind: "Hyperprolactinaemia", text: "Titrate to 75 mcg by day 7; maintenance 75–150 mcg once daily.", calc: ["maint"] }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("thioproperazine", {
  inn: "Thioproperazine", atc: "N05AB08", cls: "Phenothiazine antipsychotic (piperazine group), high potency", risk: "Standard",
  linked: ["chlorpromazine", "haloperidol", "periciazine"],
  forms: ["Tablets 10 mg (as mesylate) [HC-PM]."],
  moa: "Phenothiazine neuroleptic [HC-PM].",
  pk: ["Oral [HC-PM]."],
  ind: { adult: ["All types of acute and chronic schizophrenia, including cases unresponsive to usual neuroleptics; manic syndromes [HC-PM]."], paed: ["Children over 10 years [HC-PM]."] },
  adult: [["Initial", "About 5 mg/day (single or divided), increased by the same amount every 2–3 days to the usual 30–40 mg/day; some need 90 mg/day or more [HC-PM]."], ["Maintenance", "Reduce gradually to the lowest effective dose — may be a few mg/day [HC-PM]."], ["Discontinuous regimen", "Resistant cases, in hospital only: 5–10 mg three times daily until severe extrapyramidal signs, then stop until full recovery; repeat ≥ 3 times [HC-PM]."]],
  paed: { tiers: ["Over 10 years: start 1–3 mg/day and titrate as for adults [HC-PM].", "Under 3 years: contraindicated [HC-PM]."], transition: "Adult scheme.", calcNote: "Titration — no calculator; use the text." },
  adj: { preg: "Third-trimester exposure: neonatal extrapyramidal and withdrawal symptoms [HC-PM].", other: "Caution with stroke risk factors and VTE risk; QT risk with bradycardia or low potassium [HC-PM]." },
  tox: { human: "Severe extrapyramidal syndrome with dysphagia, sialorrhoea, rising hyperthermia, shock, collapse, coma [HC-PM].", animal: LD, manage: "Stop the drug; antiparkinsonian agent; gastric lavage (emetics ineffective); norepinephrine (not epinephrine) for hypotension; oxygen/intubation [HC-PM]." },
  contra: ["Coma or depressive states, incl. from CNS depressants [HC-PM].", "Parkinson's disease; spastic diseases; elderly with parkinsonian signs [HC-PM].", "Blood dyscrasias [HC-PM].", "Children under 3 years; phenothiazine sensitivity [HC-PM]."],
  ae: { common: ["Extrapyramidal reactions (most frequent) [HC-PM].", "Constipation [HC-PM]."], serious: ["Severe neurological syndrome (hypertonia with dysphagia/autonomic disturbance) — stop [HC-PM]", "QT prolongation, torsade de pointes, sudden death [HC-PM]", "Tardive dyskinesia [HC-PM]", "Venous thromboembolism; hyperglycaemia [HC-PM]", "Increased death in elderly with dementia [HC-PM]"] },
  monitor: ["ECG/potassium where QT risk [HC-PM].", "Extrapyramidal signs; bowel habit; glucose [HC-PM]."],
  local: notBT("Haloperidol and chlorpromazine are the NEML antipsychotics [UNVERIFIED-KNOWLEDGE]."),
  calc: [],
  sources: [HC("MAJEPTIL (thioproperazine mesylate tablets 10 mg), Searchlight Pharma", "https://pdf.hres.ca/dpd_pm/00067937.PDF", "prepared 25 Oct 2022"), NEML_SRC],
  dose: { tagline: "High-potency phenothiazine for resistant schizophrenia/mania — start 5 mg/day, titrate every 2–3 days to 30–40 mg/day; marked EPS.",
    boxedTitle: "Increased mortality in elderly patients with dementia",
    boxed: "Studies with various medicines of the group to which MAJEPTIL belongs, when used in the elderly patients with dementia, have been associated with an increased rate of death. MAJEPTIL is not indicated in elderly patients with dementia. [HC-PM]",
    adult: [{ ind: "Schizophrenia / mania", text: "Start ~5 mg/day; +5 mg every 2–3 days to 30–40 mg/day (some ≥ 90 mg)." }],
    child: [{ ind: "> 10 years", text: "Start 1–3 mg/day, titrate as adults." }] }
});

/*NEXT*/
})();
/* Brands (PharmEasy India, MedEx Bangladesh), 2026-12-11 */
(function(){ const B = {"spiramycin":{"IN":[["Macromycin","Macleods Pharmaceuticals","Macromycin Strip Of 10 Tablets"]],"BD":[],"src":["https://pharmeasy.in/online-medicine-order/macromycin-tablet-17757"]},"tenoxicam":{"IN":[],"BD":[["Enocam","ACME Laboratories Ltd","20 mg"],["Inoten","Opsonin Pharma Ltd","20 mg"],["Mobicam","Beximco Pharmaceuticals PLC","20 mg"]],"src":["https://medex.com.bd/brands/11624/enocam-20-mg-tablet","https://medex.com.bd/brands/11625/inoten-20-mg-tablet","https://medex.com.bd/brands/11626/mobicam-20-mg-tablet"]}};
  Object.entries(B).forEach(([id,b]) => { if (window.FDB && window.FDB[id] && !((window.FDB[id].brands||{}).IN||[]).length) window.FDB[id].brands = b; }); })();
