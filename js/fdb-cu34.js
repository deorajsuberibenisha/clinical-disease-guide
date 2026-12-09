/* Clinical Disease Guide — Drug monograph database, batch CU-34 (9 Dec 2026): lercanidipine, lacidipine, moxonidine, alfacalcidol, levobupivacaine.
   Common non-US drugs: UK SmPCs (electronic medicines compendium, eMC).
   Same rules as js/fdb-a2.js. Uses FDB_M from js/fdb-a2.js (must load after it). */
(function () { // CU-34 scope
const NEML_SRC = ["BT-NEML", "National Essential Medicines List 2025 — Ministry of Health, Bhutan", ""];
const EMC = id => "https://www.medicines.org.uk/emc/product/" + id + "/smpc";
const notBT = (alt) => ({ neml: "Not on the Bhutan NEML 2025 [BT-NEML]." + (alt ? " " + alt : ""), strengths: "Not available through the Bhutan formulary.", stg: "Not in Bhutan STG 2024 [BT-STG]." });
const LD = "Animal LD50: Not established in primary source. [NEP]";
const ADULT = { min_age_months: 216, max_age_months: null, min_weight_kg: null, max_weight_kg: null };
const pop = (a, b, w1, w2) => ({ min_age_months: a, max_age_months: b, min_weight_kg: w1, max_weight_kg: w2 });

FDB_M("lercanidipine", {
  inn: "Lercanidipine", atc: "C08CA13", cls: "Dihydropyridine calcium-channel blocker", risk: "Standard",
  linked: ["amlodipine", "felodipine", "nifedipine", "lacidipine"],
  forms: ["Tablets 10 mg, 20 mg (as hydrochloride) [UK-SmPC]."],
  moa: "Blocks L-type calcium channels in arterial smooth muscle [UNVERIFIED-KNOWLEDGE].",
  pk: ["Take at least 15 min before a meal [UK-SmPC].", "Full effect takes about 2 weeks [UK-SmPC]."],
  ind: { adult: ["Mild to moderate essential hypertension [UNVERIFIED-KNOWLEDGE]."], paed: ["Not established under 18 [UK-SmPC]."] },
  adult: [["Hypertension", "10 mg once daily ≥ 15 min before meals; may increase to 20 mg [UK-SmPC]."], ["Above 20 mg", "Plateau at 20–30 mg — no more benefit, more side effects [UK-SmPC]."], ["Elderly; mild–moderate kidney or liver impairment", "Start with care; increase to 20 mg cautiously [UK-SmPC]."]],
  paed: { tiers: ["Not established under 18 [UK-SmPC]."], transition: "Adults.", calcNote: "Fixed." },
  adj: { renal: "Contraindicated if GFR < 30 mL/min or dialysis [UK-SmPC].", hepatic: "Contraindicated in severe impairment; moderate — consider lower dose [UK-SmPC].", other: "No grapefruit; not with strong CYP3A4 inhibitors or ciclosporin [UK-SmPC]." },
  tox: { human: "Marked hypotension and reflex tachycardia; very high doses bradycardia and negative inotropy; reported overdoses 30 mg to 800 mg [UK-SmPC].", animal: LD, manage: "Cardiovascular support, elevate legs, fluids; monitor ≥ 24 h; dialysis not useful [UK-SmPC]." },
  contra: ["Hypersensitivity [UK-SmPC].", "Left ventricular outflow obstruction; untreated heart failure; unstable angina or MI within 1 month [UK-SmPC].", "Severe liver impairment; GFR < 30 mL/min incl. dialysis [UK-SmPC].", "Strong CYP3A4 inhibitors, ciclosporin, grapefruit [UK-SmPC]."],
  ae: { common: ["Peripheral oedema, headache, flushing, tachycardia, palpitations [UK-SmPC]."], serious: ["Angina worsening, rarely MI [UK-SmPC]", "Hypotension, syncope [UK-SmPC]"] },
  monitor: ["BP, heart rate, ankle oedema [UNVERIFIED-KNOWLEDGE]."],
  local: notBT("Amlodipine is the NEML calcium-channel blocker."),
  calc: [
    { drug: "lercanidipine", indication_id: "adult", label: "Hypertension — 10 mg once daily (max 20 mg)", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 10, unit: "mg", per: "dose" }, interval_h: 24, caps: { max_single: 20, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "tablet", strength: 10, unit: "mg", whole: true }], rounding: "1 tablet",
      renal: [{ crcl_min: 0, crcl_max: 29.999, action: "avoid", note: "GFR < 30 mL/min or dialysis: contraindicated" }],
      flags: ["≥ 15 min before food", "No grapefruit", "Titrate after ~2 weeks"], sources: ["UK-SmPC"] }
  ],
  sources: [["UK-SmPC", "Lercanidipine HCl 10 mg film-coated tablets — SmPC, eMC product 5732, revised 24 Jun 2021", EMC(5732)], NEML_SRC],
  dose: { tagline: "Once-daily dihydropyridine for hypertension — 10 mg before food, up to 20 mg; avoid if GFR < 30.",
    adult: [{ ind: "Hypertension", text: "10 mg daily; max 20 mg.", calc: ["adult"] }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("lacidipine", {
  inn: "Lacidipine", atc: "C08CA09", cls: "Dihydropyridine calcium-channel blocker", risk: "Standard",
  linked: ["amlodipine", "lercanidipine", "felodipine"],
  forms: ["Tablets 2 mg, 4 mg [UK-SmPC]."],
  moa: "Arterial vasodilator via L-type calcium-channel block [UNVERIFIED-KNOWLEDGE].",
  pk: ["Liver metabolism; not cleared by the kidneys [UK-SmPC]."],
  ind: { adult: ["Hypertension [UK-SmPC]."], paed: ["Not established under 18 [UK-SmPC]."] },
  adult: [["Hypertension", "Start 2 mg once daily (morning); after 3–4 weeks may increase to 4 mg, then 6 mg [UK-SmPC]."], ["Above 6 mg", "Not significantly more effective [UK-SmPC]."]],
  paed: { tiers: ["Not established under 18 [UK-SmPC]."], transition: "Adults.", calcNote: "Fixed." },
  adj: { renal: "No change [UK-SmPC].", hepatic: "Effect enhanced; monitor, reduce in severe cases [UK-SmPC]." },
  tox: { human: "No recorded overdoses; expected hypotension, tachycardia, possibly bradycardia/AV delay [UK-SmPC].", animal: LD, manage: "No antidote; cardiac monitoring and support [UK-SmPC]." },
  contra: ["Hypersensitivity [UK-SmPC].", "Aortic stenosis [UK-SmPC].", "During or within 1 month of myocardial infarction [UK-SmPC].", "Stop in cardiogenic shock or unstable angina [UK-SmPC]."],
  ae: { common: ["Dizziness, headache, palpitations, flushing, oedema, nausea, polyuria [UK-SmPC]."], serious: ["Angina aggravation at start [UK-SmPC]", "Syncope, angioedema [UK-SmPC]", "Gingival hyperplasia [UK-SmPC]"] },
  monitor: ["BP; liver-disease patients closely [UK-SmPC]."],
  local: notBT("Amlodipine is the NEML calcium-channel blocker."),
  calc: [
    { drug: "lacidipine", indication_id: "adult", label: "Hypertension — 2 mg once daily (max 6 mg)", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 2, unit: "mg", per: "dose" }, interval_h: 24, caps: { max_single: 6, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "tablet", strength: 2, unit: "mg", whole: true }], rounding: "1 tablet", flags: ["Morning", "Step to 4 mg then 6 mg after 3–4 weeks each"], sources: ["UK-SmPC"] }
  ],
  sources: [["UK-SmPC", "Lacidipine 4 mg film-coated tablets — SmPC, eMC product 10363, revised Sep 2021", EMC(10363)], NEML_SRC],
  dose: { tagline: "Dihydropyridine for hypertension — 2 mg each morning, up to 4–6 mg after 3–4 weeks.",
    adult: [{ ind: "Hypertension", text: "2 mg daily; max 6 mg.", calc: ["adult"] }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("moxonidine", {
  inn: "Moxonidine", atc: "C02AC05", cls: "Centrally acting imidazoline-receptor agonist (antihypertensive)", risk: "Standard",
  linked: ["clonidine", "methyldopa"],
  forms: ["Tablets 200, 300, 400 micrograms [UNVERIFIED-KNOWLEDGE]."],
  moa: "Stimulates central imidazoline I1 receptors, lowering sympathetic tone [UNVERIFIED-KNOWLEDGE].",
  pk: ["Little liver metabolism; renal clearance — AUC up 85% with GFR 30–60 [UK-SmPC]."],
  ind: { adult: ["Mild to moderate essential hypertension [UNVERIFIED-KNOWLEDGE]."], paed: ["Not under 16 years [UK-SmPC]."] },
  adult: [["Start", "0.2 mg in the morning [UK-SmPC]."], ["After 3 weeks", "0.4 mg once or divided morning/evening [UK-SmPC]."], ["After another 3 weeks", "Max 0.6 mg/day divided; single dose max 0.4 mg [UK-SmPC]."], ["Kidney impairment", "GFR 30–60: single ≤ 0.2 mg, daily ≤ 0.4 mg; GFR < 30: max 0.3 mg/day [UK-SmPC]."]],
  paed: { tiers: ["Not under 16 years [UK-SmPC]."], transition: "Adult dose from 16.", calcNote: "Fixed." },
  adj: { renal: "GFR 30–60: max 0.4 mg/day; GFR < 30: max 0.3 mg/day [UK-SmPC].", hepatic: "No major effect expected [UK-SmPC].", other: "Caution with first-degree AV block [UK-SmPC]. Stop gradually [UNVERIFIED-KNOWLEDGE]." },
  tox: { human: "19.6 mg taken without death; headache, sedation, hypotension, bradycardia, dry mouth, vomiting; animals: transient hypertension, tachycardia, hyperglycaemia [UK-SmPC].", animal: LD, manage: "No antidote; fluids and dopamine for hypotension; atropine for bradycardia; alpha-blocker for paradoxical hypertension [UK-SmPC]." },
  contra: ["Hypersensitivity [UK-SmPC].", "Sick sinus syndrome; resting heart rate < 50; second/third-degree AV block [UK-SmPC].", "Cardiac insufficiency (heart failure) [UK-SmPC]."],
  ae: { common: ["Dry mouth, dizziness, somnolence, asthenia, headache, nausea, insomnia [UK-SmPC]."], serious: ["Bradycardia, AV block [UK-SmPC]", "Syncope, angioedema [UK-SmPC]"] },
  monitor: ["BP, heart rate, kidney function [UNVERIFIED-KNOWLEDGE]."],
  local: notBT("Methyldopa/amlodipine per NEML."),
  calc: [
    { drug: "moxonidine", indication_id: "adult", label: "Hypertension — start 0.2 mg each morning (max 0.6 mg/day)", route: "PO", population: pop(192, null, null, null),
      basis: "fixed", dose: { value: 0.2, unit: "mg", per: "dose" }, interval_h: 24, caps: { max_single: 0.4, max_daily: 0.6, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "tablet", strength: 0.2, unit: "mg", whole: true }], rounding: "1 × 200 microgram tablet",
      renal: [{ crcl_min: 30, crcl_max: 59.999, action: "cap_daily", max_daily: 0.4, note: "GFR 30–60: single ≤ 0.2 mg, max 0.4 mg/day" }, { crcl_min: 0, crcl_max: 29.999, action: "cap_daily", max_daily: 0.3, note: "GFR < 30: max 0.3 mg/day" }],
      flags: ["Increase every 3 weeks", "Max single 0.4 mg, daily 0.6 mg"], sources: ["UK-SmPC"] }
  ],
  sources: [["UK-SmPC", "Moxonidine 200 microgram film-coated tablets — SmPC, eMC product 4140, revised 29 Oct 2020", EMC(4140)], NEML_SRC],
  dose: { tagline: "Central antihypertensive — 0.2 mg each morning, up to 0.6 mg/day; lower ceilings in kidney impairment.",
    adult: [{ ind: "Hypertension", text: "0.2 mg daily → max 0.6 mg/day.", calc: ["adult"] }],
    child: [{ ind: "—", text: "Not under 16." }] }
});

FDB_M("alfacalcidol", {
  inn: "Alfacalcidol", atc: "A11CC03", cls: "Vitamin D analogue (1-alpha-hydroxycholecalciferol)", risk: "Standard",
  linked: ["calcitriol"],
  forms: ["Capsules 0.25, 0.5, 1 microgram [UNVERIFIED-KNOWLEDGE].", "Oral drops and injection exist [UNVERIFIED-KNOWLEDGE]."],
  moa: "Converted in the liver to calcitriol — needs no kidney activation [UNVERIFIED-KNOWLEDGE].",
  pk: ["Contains arachis (peanut) oil in some capsules [UK-SmPC]."],
  ind: { adult: ["Renal bone disease, hyperparathyroidism, hypoparathyroidism, nutritional/malabsorptive and vitamin-D-resistant rickets and osteomalacia [UNVERIFIED-KNOWLEDGE]."], paed: ["Same; from 6 years in this product [UK-SmPC]."] },
  adult: [["Start (adults, adolescents, children > 20 kg)", "1 microgram/day [UK-SmPC]."], ["Elderly", "0.5 microgram/day [UK-SmPC]."], ["Titration", "Raise by 0.25–0.5 microgram; most adults respond to 1–3 micrograms/day; maintenance 0.25–1 microgram/day [UK-SmPC]."], ["Hypercalcaemia", "Stop until calcium normal (about 1 week), restart at half dose [UK-SmPC]."]],
  paed: { tiers: ["≥ 6 y and < 20 kg: 0.05 microgram/kg/day [UK-SmPC].", "> 20 kg: 1 microgram/day [UK-SmPC]."], transition: "Adult dose above 20 kg.", calcNote: "0.05 microgram/kg/day under 20 kg." },
  adj: { renal: "Frequent calcium checks in chronic renal failure; consider phosphate binders [UK-SmPC].", other: "Check calcium and phosphate weekly at first, then every 2–4 weeks [UK-SmPC]." },
  tox: { human: "Hypercalcaemia: anorexia, nausea, vomiting, polyuria, thirst, headache; reverses quickly after stopping [UK-SmPC].", animal: LD, manage: "IV saline, steroids, loop diuretics, bisphosphonates, calcitonin, low-calcium dialysis as needed [UK-SmPC]." },
  contra: ["Hypersensitivity, including peanut (arachis) or soya [UK-SmPC].", "Hypercalcaemia; metastatic calcification [UK-SmPC]."],
  ae: { common: ["Hypercalcaemia, hyperphosphataemia, hypercalciuria, rash, pruritus, abdominal pain [UK-SmPC]."], serious: ["Nephrocalcinosis, kidney stones, renal impairment [UK-SmPC]"] },
  monitor: ["Calcium, phosphate, creatinine; PTH and ALP [UK-SmPC]."],
  local: notBT("Calcitriol if available."),
  calc: [
    { drug: "alfacalcidol", indication_id: "adult", label: "Start 1 microgram daily (elderly 0.5)", route: "PO", population: pop(216, null, null, null),
      basis: "fixed", dose: { value: 1, unit: "microgram", per: "dose" }, interval_h: 24, caps: { max_single: 1, unit: "microgram" }, weight_basis: "NEP",
      formulations: [{ form: "capsule", strength: 0.25, unit: "microgram" }], rounding: "Whole capsules", flags: ["Elderly start 0.5 microgram", "Titrate by calcium", "Usual 1–3 micrograms/day"], sources: ["UK-SmPC"] },
    { drug: "alfacalcidol", indication_id: "child", label: "Child ≥ 6 y under 20 kg — 0.05 microgram/kg/day", route: "PO", population: pop(72, 215, null, 20),
      basis: "mg_per_kg", dose: { value: 0.05, unit: "microgram", per: "dose" }, interval_h: 24, caps: { max_single: 1, unit: "microgram" }, weight_basis: "actual",
      formulations: [{ form: "capsule", strength: 0.25, unit: "microgram" }], rounding: "Nearest 0.25 microgram (or drops)", flags: ["> 20 kg: 1 microgram/day", "Calcium weekly at first"], sources: ["UK-SmPC"] },
    { drug: "alfacalcidol", indication_id: "child20", label: "Child > 20 kg — 1 microgram daily", route: "PO", population: pop(72, 215, 20, null),
      basis: "fixed", dose: { value: 1, unit: "microgram", per: "dose" }, interval_h: 24, caps: { max_single: 1, unit: "microgram" }, weight_basis: "NEP",
      formulations: [{ form: "capsule", strength: 0.25, unit: "microgram" }], rounding: "Whole capsules", flags: ["Titrate by calcium"], sources: ["UK-SmPC"] }
  ],
  sources: [["UK-SmPC", "Alfacalcidol 0.25 microgram soft capsules — SmPC, eMC product 14383, revised 8 Nov 2023", EMC(14383)], NEML_SRC],
  dose: { tagline: "Active vitamin D analogue — start 1 microgram/day (elderly 0.5; small children 0.05 microgram/kg), titrate to calcium.",
    adult: [{ ind: "Start", text: "1 microgram/day.", calc: ["adult"] }],
    child: [{ ind: "≥ 6 y, < 20 kg", text: "0.05 microgram/kg/day.", calc: ["child"] }, { ind: "> 20 kg", text: "1 microgram/day.", calc: ["child20"] }] }
});

FDB_M("levobupivacaine", {
  inn: "Levobupivacaine", atc: "N01BB10", cls: "Long-acting amide local anaesthetic (S-enantiomer of bupivacaine)", risk: "Standard",
  linked: ["bupivacaine", "ropivacaine", "lidocaine"],
  forms: ["Injection 2.5 mg/mL (also 5 and 7.5 mg/mL); infusion 0.625 and 1.25 mg/mL [UK-SmPC]."],
  moa: "Blocks sodium channels in nerve fibres [UNVERIFIED-KNOWLEDGE].",
  pk: ["Epidural block in 10–15 min, regression 6–9 h [UK-SmPC].", "Peak plasma level may be delayed up to 2 h — toxicity may be delayed [UK-SmPC]."],
  ind: { adult: ["Surgical anaesthesia (epidural, intrathecal, peripheral nerve block, infiltration) and pain management (epidural infusion, labour) [UNVERIFIED-KNOWLEDGE]."], paed: ["Ilioinguinal/iliohypogastric block only [UK-SmPC]."] },
  adult: [["Maximum single dose", "150 mg [UK-SmPC]."], ["Maximum 24 h", "400 mg [UK-SmPC]."], ["Post-op infusion", "≤ 18.75 mg/h [UK-SmPC]."], ["Labour epidural infusion", "≤ 12.5 mg/h; caesarean max 150 mg, ≤ 5 mg/mL [UK-SmPC]."], ["Bolus", "Inject slowly 7.5–30 mg/min with repeated aspiration [UK-SmPC]."]],
  paed: { tiers: ["Ilioinguinal/iliohypogastric block: max 1.25 mg/kg each side [UK-SmPC].", "Other uses not established [UK-SmPC]."], transition: "Adult limits for adults.", calcNote: "Max 1.25 mg/kg per side." },
  adj: { hepatic: "Caution in liver disease [UNVERIFIED-KNOWLEDGE].", other: "Only by trained staff with resuscitation equipment [UK-SmPC]. Limited experience beyond 24 h [UK-SmPC]." },
  tox: { human: "CNS (convulsions) and cardiovascular toxicity (hypotension, arrhythmia, VF, arrest) after intravascular injection or overdose [UK-SmPC].", animal: LD, manage: "Thiopentone/diazepam for seizures; fluids and ephedrine 5–10 mg for hypotension; atropine 0.3–1 mg for bradycardia; cardioversion for VF; lipid emulsion per local protocol [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Hypersensitivity to amide local anaesthetics [UK-SmPC].", "IV regional anaesthesia (Bier's block) [UK-SmPC].", "Severe hypotension (cardiogenic or hypovolaemic shock) [UK-SmPC].", "Paracervical block in obstetrics [UK-SmPC]."],
  ae: { common: ["Hypotension, nausea, vomiting, anaemia, fever, headache, dizziness, back pain [UNVERIFIED-KNOWLEDGE]."], serious: ["Local anaesthetic systemic toxicity [UK-SmPC]", "Neurological injury with neuraxial use [UK-SmPC]"] },
  monitor: ["Vital signs and verbal contact during injection [UK-SmPC]."],
  local: notBT("Bupivacaine is the NEML long-acting local anaesthetic."),
  calc: [
    { drug: "levobupivacaine", indication_id: "child", label: "Child ilioinguinal/iliohypogastric block — max 1.25 mg/kg per side", route: "SC", population: pop(0, 215, null, null),
      basis: "mg_per_kg", dose: { value: 1.25, unit: "mg", per: "dose" }, interval_h: null, caps: { max_single: 150, unit: "mg" }, weight_basis: "actual",
      formulations: [{ form: "ampoule", strength: 2.5, unit: "mg/mL" }], rounding: "0.1 mL", flags: ["This is the MAXIMUM per side", "Aspirate before injecting"], sources: ["UK-SmPC"] },
    { drug: "levobupivacaine", indication_id: "adultmax", label: "Adult — maximum single dose 150 mg (400 mg/24 h)", route: "SC", population: ADULT,
      basis: "fixed", dose: { value: 150, unit: "mg", per: "dose" }, interval_h: null, caps: { max_single: 150, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "ampoule", strength: 2.5, unit: "mg/mL" }], rounding: "Per block", flags: ["This is the CEILING, not a target", "Max 400 mg in 24 h", "Use lowest effective dose"], sources: ["UK-SmPC"] }
  ],
  sources: [["UK-SmPC", "Levobupivacaine 2.5 mg/mL solution for injection/infusion — SmPC, eMC product 13642, revised Jun 2026", EMC(13642)], NEML_SRC],
  dose: { tagline: "Long-acting local anaesthetic — max 150 mg single dose, 400 mg in 24 h; children 1.25 mg/kg per side for groin blocks.",
    adult: [{ ind: "Maximum", text: "150 mg single; 400 mg/24 h.", calc: ["adultmax"] }],
    child: [{ ind: "Groin block", text: "Max 1.25 mg/kg each side.", calc: ["child"] }] }
});

})();
/* Brands (PharmEasy India, MedEx Bangladesh), 2026-12-09 */
(function(){ const B = {"lercanidipine":{"IN":[["Lotensyl","Sun Pharma","Lotensyl 10Mg Strip Of 10 Tablets"]],"BD":[["Larcadip","Incepta Pharmaceuticals Ltd","10 mg"],["Canider","Advanced Chemical Industries PLC","10 mg"],["Lotensyl","Sun Pharmaceutical (Bangladesh) Ltd","10 mg"]],"src":["https://pharmeasy.in/online-medicine-order/lotensyl-10mg-tablet-25033","https://medex.com.bd/brands/21442/larcadip-10-mg-tablet","https://medex.com.bd/brands/32228/canider-10-mg-tablet","https://medex.com.bd/brands/32229/lotensyl-10-mg-tablet"]},"lacidipine":{"IN":[],"BD":[["Lacicard","Aristopharma Ltd","2 mg"],["Lacitab","ACME Laboratories Ltd","2 mg"]],"src":["https://medex.com.bd/brands/3101/lacicard-2-mg-tablet","https://medex.com.bd/brands/3103/lacitab-2-mg-tablet"]},"moxonidine":{"IN":[["Moxonol","Knoll Healthcare Pvt Ltd","Moxonol 0.3Mg Strip Of 10 Tablets"],["Moxilong","Micro Labs","Moxilong 0.2Mg Strip Of 15 Tablets"],["Moxon","Entero Healthcare Solutions Private Limited","Moxon 0.3Mg Strip Of 10 Tablets"]],"BD":[["Sympres","Eskayef Pharmaceuticals Ltd","0.2 mg"]],"src":["https://pharmeasy.in/online-medicine-order/moxonol-0-3mg-strip-of-10-tablets-2954156","https://pharmeasy.in/online-medicine-order/moxilong-0-2mg-strip-of-15-tablets-3648902","https://pharmeasy.in/online-medicine-order/moxon-0-3mg-tab-10-s-192734","https://medex.com.bd/brands/36584/sympres-02-mg-tablet"]},"alfacalcidol":{"IN":[["Alphadol","Mankind Pharmaceuticals Ltd","Alphadol 0.25Mcg Strip Of 10 Capsules"],["Alfacal","Macleods Pharmaceuticals","Alfacal 0.25Mcg Strip Of 10 Capsules"],["Calcit","Cadila Healthcare Limited","Calcit Sg 0.25Mcg Strip Of 10 Capsules"]],"BD":[["Viva-D","Incepta Pharmaceuticals Ltd","2 mcg/ml"]],"src":["https://pharmeasy.in/online-medicine-order/alphadol-0-25mcg-capsule-33866","https://pharmeasy.in/online-medicine-order/alfacal-0-25mcg-strip-of-10-capsules-33580","https://pharmeasy.in/online-medicine-order/calcit-sg-0-25mcg-capsule-38731","https://medex.com.bd/brands/38402/viva-d-2-mcg-pediatric-drop"]},"levobupivacaine":{"IN":[["Levo Anawin","Neon Laboratories Limited","Levo Anawin 0.5 % Ampoule Of 4Ml Solution For Injection"]],"BD":[],"src":["https://pharmeasy.in/online-medicine-order/levo-anawin-0-5-ampoule-of-4ml-solution-for-injection-205295"]}};
  Object.entries(B).forEach(([id,b]) => { if (window.FDB && window.FDB[id] && !((window.FDB[id].brands||{}).IN||[]).length) window.FDB[id].brands = b; }); })();
