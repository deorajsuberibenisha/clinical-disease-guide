/* Clinical Disease Guide — Drug monograph database, batch FX-76 (11 Dec 2026): levodropropizine, lornoxicam, manidipine, ornidazole, zofenopril.
   No US labels exist. Sources: Spanish AEMPS technical sheets, Belgian FAMHP SmPC (translated, tag EU-SmPC) and Irish HPRA SmPC (English).
   Research copies in _work/research/intl2/. Same rules as js/fdb-a2.js. Uses FDB_M from js/fdb-a2.js (must load after it). */
(function () { // FX-76 scope
const NEML_SRC = ["BT-NEML", "National Essential Medicines List 2025 — Ministry of Health, Bhutan", ""];
const notBT = (alt) => ({ neml: "Not on the Bhutan NEML 2025 [BT-NEML]." + (alt ? " " + alt : ""), strengths: "Not available through the Bhutan formulary.", stg: "Not in Bhutan STG 2024 [BT-STG]." });
const LD = "Animal LD50: Not established in primary source. [NEP]";
const pop = (a, b, w1, w2) => ({ min_age_months: a, max_age_months: b, min_weight_kg: w1, max_weight_kg: w2 });
const ADULT = pop(216, null, null, null);
const EU = (t, url, rev) => ["EU-SmPC", t + " — " + rev, url];
const CIMA = "Spanish Agency of Medicines (CIMA)";

FDB_M("levodropropizine", {
  inn: "Levodropropizine", atc: "R05DB27", cls: "Peripherally acting non-opioid antitussive",
  linked: ["cloperastine", "butamirate", "dextromethorphan"],
  forms: ["Syrup 6 mg/mL [EU-SmPC].", "Oral drops 60 mg/mL (3 mg per drop) [EU-SmPC]."],
  moa: "Antitussive acting mainly peripherally on airway sensory nerves [UNVERIFIED-KNOWLEDGE].",
  pk: ["Onset ~1 h; effect lasts several hours [EU-SmPC].", "Pharmacokinetics not significantly changed in the elderly [EU-SmPC]."],
  ind: { adult: ["Unproductive cough — irritative or nervous cough [EU-SmPC]."], paed: ["Children from 2 years (2–6 years only under medical supervision) [EU-SmPC]."] },
  adult: [["Adults", "10 mL syrup (60 mg) every 6–8 h; no more than 3 times a day; on an empty stomach [EU-SmPC]."], ["Duration", "Stop and re-assess if worse or not better after 4 days; not more than 7 days [EU-SmPC]."]],
  paed: { tiers: ["2 years and over: 1 mg/kg per dose every 6–8 h, maximum 3 doses a day [EU-SmPC].", "Syrup by weight, three times daily: 10–15 kg 2.5 mL; 16–20 kg 3 mL; 21–30 kg 5 mL; 31–45 kg 7.5 mL; > 45 kg 10 mL [EU-SmPC].", "Under 2 years: contraindicated [EU-SmPC]."], transition: "Never more than 10 mL three times daily.", calcNote: "Weight-based 1 mg/kg per dose (child); fixed 60 mg (adult)." },
  adj: { renal: "Severe renal impairment (CrCl < 35 mL/min) or dialysis: caution and benefit–risk assessment [EU-SmPC].", hepatic: "Severe hepatic impairment: contraindicated [EU-SmPC].", preg: "Not recommended in pregnancy (crosses rat placenta); contraindicated in breast-feeding [EU-SmPC].", other: "Avoid other sedatives (especially elderly) and expectorants [EU-SmPC]." },
  tox: { human: "Not detailed in the source [NEP].", animal: LD, manage: "Supportive [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Hypersensitivity; excess bronchial secretion; impaired mucociliary function (Kartagener syndrome, ciliary dyskinesia); severe hepatic impairment; breast-feeding; children under 2 years [EU-SmPC]."],
  ae: { common: ["Frequency unknown: nausea, vomiting, diarrhoea, abdominal pain, headache, dizziness, somnolence, fatigue, rash [EU-SmPC]."], serious: ["Palpitations, tachycardia, hypotension, syncope [EU-SmPC]", "Generalised seizures, loss of consciousness [EU-SmPC]", "Anaphylaxis, angioedema; cholestatic hepatitis [EU-SmPC]"] },
  monitor: ["Diabetes — 4 g sucrose per 10 mL [EU-SmPC].", "Symptom review at 4 days [EU-SmPC]."],
  local: notBT(),
  calc: [
    { drug: "levodropropizine", indication_id: "adult", label: "Dry cough — 60 mg (10 mL syrup) up to three times daily (adult)", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 60, unit: "mg", per: "dose" }, interval_h: 8, caps: { max_single: 60, max_daily: 180, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "syrup", strength: 6, unit: "mg/mL" }], rounding: "10 mL", flags: ["At least 6 h apart, max 3 doses/day", "Review at 4 days; max 7 days", "Not with expectorants"], sources: ["EU-SmPC"] },
    { drug: "levodropropizine", indication_id: "child", label: "Child ≥ 2 y — 1 mg/kg per dose up to three times daily", route: "PO", population: pop(24, 216, 10, null),
      basis: "mg_per_kg", dose: { value: 1, unit: "mg", per: "dose" }, interval_h: 8, caps: { max_single: 60, max_daily: 180, unit: "mg" }, weight_basis: "actual",
      formulations: [{ form: "syrup", strength: 6, unit: "mg/mL" }], rounding: "Weight-band volumes (2.5 / 3 / 5 / 7.5 / 10 mL)", flags: ["Never under 2 years", "2–6 years only under medical supervision"], sources: ["EU-SmPC"] }
  ],
  sources: [EU("Angituss 6 mg/ml jarabe (Spain, AEMPS ficha técnica 61382) — translated from Spanish", "https://cima.aemps.es/cima/pdfs/ft/61382/FT_61382.pdf", CIMA), EU("Levotuss 6 mg/ml jarabe / 60 mg/ml gotas (AEMPS 60116; cancelled) — drops dosing, translated", "https://cima.aemps.es/cima/pdfs/ft/60116/FT_60116.pdf", CIMA), NEML_SRC],
  dose: { tagline: "Peripheral non-opioid cough suppressant — 60 mg up to three times daily; 1 mg/kg per dose in children from 2.",
    cautionTitle: "Mucus retention",
    caution: "In patients with increased bronchial secretion, antitussives must not be used, since suppressing the cough reflex can hinder mucus clearance ... concomitant expectorants should be avoided, as mucus retention may increase the risk of bronchospasm and respiratory infection [EU-SmPC, translated].",
    adult: [{ ind: "Dry cough", text: "60 mg (10 mL) up to TDS.", calc: ["adult"] }],
    child: [{ ind: "≥ 2 years", text: "1 mg/kg up to TDS.", calc: ["child"] }, { ind: "< 2 years", text: "Contraindicated." }] }
});

FDB_M("lornoxicam", {
  inn: "Lornoxicam", atc: "M01AC05", cls: "NSAID (oxicam), short half-life",
  linked: ["meloxicam", "piroxicam", "diclofenac", "ibuprofen"],
  forms: ["Film-coated tablets 4 mg and 8 mg [EU-SmPC].", "Rapid-release 8 mg tablets and 8 mg injection in some countries [UNVERIFIED-KNOWLEDGE]."],
  moa: "Non-selective COX inhibition reducing prostaglandin synthesis [UNVERIFIED-KNOWLEDGE].",
  pk: ["Bioavailability 90–100%, no first-pass effect [EU-SmPC].", "Half-life 3–4 h (5-hydroxy metabolite ~9 h) — rapid elimination [EU-SmPC]."],
  ind: { adult: ["Short-term relief of mild to moderate acute pain [EU-SmPC].", "Pain and inflammation of osteoarthritis and rheumatoid arthritis [EU-SmPC]."], paed: ["Not recommended under 18 years [EU-SmPC]."] },
  adult: [["Acute pain", "8–16 mg a day in 2–3 doses; maximum 16 mg a day [EU-SmPC]."], ["OA / RA", "Start 12 mg a day in 2–3 doses; maintenance ≤ 16 mg a day [EU-SmPC]."]],
  paed: { tiers: ["Not recommended under 18 years [EU-SmPC]."], transition: "Adults.", calcNote: "Fixed-dose calculator." },
  adj: { renal: "Mild–moderate impairment: max 12 mg/day; severe: contraindicated [EU-SmPC].", hepatic: "Moderate impairment: max 12 mg/day; severe: contraindicated [EU-SmPC].", preg: "Contraindicated in the third trimester [EU-SmPC].", other: "Usual NSAID interactions — anticoagulants, antiplatelets, diuretics, ACE inhibitors, nephrotoxins [EU-SmPC]." },
  tox: { human: "Not detailed here [NEP].", animal: LD, manage: "Supportive [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Hypersensitivity incl. NSAID/aspirin asthma, rhinitis, angioedema or urticaria; thrombocytopenia; acute heart failure; GI, cerebrovascular or other bleeding; past NSAID GI bleed/perforation; recurrent peptic ulcer; acute hepatic or renal failure; third trimester [EU-SmPC]."],
  ae: { common: ["GI upset, headache, dizziness [UNVERIFIED-KNOWLEDGE]."], serious: ["GI bleeding, ulceration, perforation [EU-SmPC]", "Prolonged bleeding time (reduces platelet aggregation) [EU-SmPC]", "Renal impairment [EU-SmPC]"] },
  monitor: ["Renal, hepatic and blood counts on courses > 3 months and in the elderly [EU-SmPC].", "Coagulation disorders: clinical and lab follow-up (aPTT) [EU-SmPC]."],
  local: notBT("Ibuprofen or diclofenac are the NEML-type alternatives [UNVERIFIED-KNOWLEDGE]."),
  calc: [
    { drug: "lornoxicam", indication_id: "pain", label: "Acute pain — 8 mg twice daily (adult; max 16 mg/day)", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 8, unit: "mg", per: "dose" }, interval_h: 12, caps: { max_single: 8, max_daily: 16, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "tablet", strength: 8, unit: "mg" }, { form: "tablet", strength: 4, unit: "mg" }], rounding: "Whole tablet", renal_note: "Mild–moderate renal or moderate hepatic impairment: max 12 mg/day; severe: contraindicated.", flags: ["Lowest dose, shortest time", "OA/RA: start 12 mg/day in 2–3 doses"], sources: ["EU-SmPC"] }
  ],
  sources: [EU("Acabel 4 mg / 8 mg comprimidos recubiertos con película (Spain, AEMPS ficha técnica 61836; cancelled) — translated from Spanish", "https://cima.aemps.es/cima/pdfs/ft/61836/FT_61836.pdf", CIMA), NEML_SRC],
  dose: { tagline: "Short-acting oxicam NSAID for pain and arthritis — 8–16 mg a day in 2–3 doses.",
    cautionTitle: "Bleeding",
    caution: "Lornoxicam reduces platelet aggregation and prolongs bleeding time. It should therefore be used with caution in patients with an increased bleeding tendency [EU-SmPC, translated].",
    adult: [{ ind: "Acute pain / arthritis", text: "8–16 mg/day in 2–3 doses.", calc: ["pain"] }],
    child: [{ ind: "—", text: "Not recommended." }] }
});

FDB_M("manidipine", {
  inn: "Manidipine (hydrochloride)", atc: "C08CA11", cls: "Dihydropyridine calcium-channel blocker",
  linked: ["amlodipine", "lercanidipine", "enalapril"],
  forms: ["Tablets 10 mg and 20 mg [EU-SmPC]."],
  moa: "Dihydropyridine calcium-channel blocker causing arterial vasodilation [UNVERIFIED-KNOWLEDGE].",
  pk: ["Extensive hepatic metabolism via CYP3A4 [EU-SmPC]."],
  ind: { adult: ["Mild to moderate essential hypertension [EU-SmPC]."], paed: ["Contraindicated in children [EU-SmPC]."] },
  adult: [["Hypertension", "10 mg once daily in the morning after breakfast, swallowed whole; if needed after 2–4 weeks, 20 mg once daily [EU-SmPC]."], ["Elderly", "10 mg once daily is enough for most [EU-SmPC]."]],
  paed: { tiers: ["Contraindicated [EU-SmPC]."], transition: "Adults.", calcNote: "Fixed-dose calculator." },
  adj: { renal: "Mild–moderate: increase from 10 to 20 mg with caution; CrCl < 10 mL/min contraindicated [EU-SmPC].", hepatic: "Mild: caution; moderate–severe: contraindicated (moderate: max 10 mg in posology) [EU-SmPC].", preg: "Do not use in pregnancy; avoid in breast-feeding [EU-SmPC].", other: "Avoid strong CYP3A4 inhibitors (protease inhibitors, ketoconazole, itraconazole, erythromycin, clarithromycin, cimetidine) and inducers (phenytoin, carbamazepine, phenobarbital, rifampicin); avoid grapefruit juice [EU-SmPC]." },
  tox: { human: "Not detailed here [NEP].", animal: LD, manage: "Supportive; treat hypotension [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Hypersensitivity to dihydropyridines; children; unstable angina or within 4 weeks of MI; untreated heart failure; CrCl < 10 mL/min; moderate–severe hepatic impairment [EU-SmPC]."],
  ae: { common: ["Palpitations, flushing, oedema, headache, vertigo, dizziness (dose-related) [EU-SmPC]."], serious: ["Possible coronary risk in coronary disease [EU-SmPC]"] },
  monitor: ["Blood pressure; caution in LV failure, LV outflow obstruction, isolated right heart failure, sick sinus syndrome [EU-SmPC].", "Peritoneal dialysis: cloudy (triglyceride-rich) effluent can mimic peritonitis [EU-SmPC]."],
  local: notBT("Amlodipine is the NEML calcium-channel blocker [UNVERIFIED-KNOWLEDGE]."),
  calc: [
    { drug: "manidipine", indication_id: "htn", label: "Hypertension — 10 mg once daily, up to 20 mg (adult)", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 10, unit: "mg", per: "dose" }, interval_h: 24, caps: { max_single: 20, max_daily: 20, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "tablet", strength: 10, unit: "mg" }, { form: "tablet", strength: 20, unit: "mg" }], rounding: "Whole tablet", renal_note: "CrCl < 10 mL/min: contraindicated.", flags: ["Morning, after breakfast", "Increase to 20 mg after 2–4 weeks if needed", "No grapefruit juice"], sources: ["EU-SmPC"] }
  ],
  sources: [EU("Manidipino Teva 10 mg / 20 mg comprimidos EFG (Spain, AEMPS ficha técnica 73510) — translated from Spanish", "https://cima.aemps.es/cima/pdfs/ft/73510/FT_73510.pdf", CIMA), NEML_SRC],
  dose: { tagline: "Once-daily dihydropyridine for hypertension — 10 mg, up to 20 mg.",
    cautionTitle: "Peritoneal dialysis effluent",
    caution: "Manidipine has been associated with cloudy peritoneal effluent in peritoneal dialysis patients, due to raised triglycerides; it tends to clear on stopping. This can be mistaken for infectious peritonitis, leading to unnecessary admission and empirical antibiotics [EU-SmPC, translated].",
    adult: [{ ind: "Hypertension", text: "10–20 mg once daily.", calc: ["htn"] }],
    child: [{ ind: "—", text: "Contraindicated." }] }
});

FDB_M("ornidazole", {
  inn: "Ornidazole", atc: "G01AF06 J01XD03 P01AB03", cls: "5-Nitroimidazole antiprotozoal / anti-anaerobic",
  linked: ["metronidazole", "tinidazole", "secnidazole"],
  forms: ["Film-coated tablets 500 mg [EU-SmPC].", "Concentrate for infusion 1 g/6 mL (contains ethanol 1800 mg and propylene glycol) [EU-SmPC]."],
  moa: "5-nitroimidazole active against protozoa and anaerobes [UNVERIFIED-KNOWLEDGE].",
  pk: ["Elimination half-life ~14.7 h; mainly hepatic biotransformation, so unchanged in renal failure [EU-SmPC].", "Removed by haemodialysis [EU-SmPC]."],
  ind: { adult: ["Urogenital trichomoniasis (treat partner) [EU-SmPC].", "Intestinal and extra-intestinal amoebiasis; giardiasis [EU-SmPC].", "IV: anaerobic infections and surgical prophylaxis; severe amoebiasis [EU-SmPC]."], paed: ["Tablets over 12 years; IV for severe amoebiasis in children [EU-SmPC]."] },
  adult: [["Trichomoniasis", "1.5 g (3 tablets) as a single dose with/after the evening meal, for both partners [EU-SmPC]."], ["Amoebiasis / giardiasis", "500 mg morning and evening with meals for 5–10 days [EU-SmPC]."], ["Anaerobic infection (IV)", "1 g every 24 h for 5–10 days; switch to 500 mg every 12 h orally when possible [EU-SmPC]."], ["Surgical prophylaxis", "1 g IV at induction, repeat after 24 h if needed; never beyond 48 h [EU-SmPC]."], ["Amoebic liver abscess / dysentery (IV)", "1 g every 24 h for 3–6 days [EU-SmPC]."]],
  paed: { tiers: ["Over 12 years — amoebiasis/giardiasis: 500 mg twice daily for 5–10 days [EU-SmPC].", "Severe amoebiasis (IV): 20–30 mg/kg/day in 2 doses [EU-SmPC]."], transition: "Adult doses from 12 (tablets).", calcNote: "Fixed oral doses; IV child mg/kg calculator." },
  adj: { renal: "No adjustment; haemodialysis: extra 500 mg (2 g/day regimen) or 250 mg (1 g/day) before dialysis; IV propylene glycol — watch renal function [EU-SmPC].", hepatic: "Severe impairment: double the dosing interval [EU-SmPC].", preg: "Prefer to avoid in the first trimester; do not use while breast-feeding [EU-SmPC].", other: "Avoid alcohol (disulfiram-like reaction); potentiates vecuronium [EU-SmPC]." },
  tox: { human: "Not detailed here [NEP].", animal: LD, manage: "Supportive [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Hypersensitivity to nitroimidazoles or excipients [EU-SmPC]."],
  ae: { common: ["Dizziness, somnolence, headache, GI upset, taste disturbance (frequency not known) [EU-SmPC]."], serious: ["Leucopenia, agranulocytosis, aplastic anaemia, thrombocytopenia (very rare) [EU-SmPC]", "Peripheral neuropathy, seizures, ataxia, confusion [EU-SmPC]", "Anaphylaxis, angioedema; hepatitis [EU-SmPC]"] },
  monitor: ["High doses or > 10 days: liver tests and white cell count [EU-SmPC].", "Avoid driving if dizzy or drowsy [EU-SmPC]."],
  local: notBT("Metronidazole is the NEML nitroimidazole [UNVERIFIED-KNOWLEDGE]."),
  calc: [
    { drug: "ornidazole", indication_id: "tv", label: "Trichomoniasis — 1.5 g single dose (adult)", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 1500, unit: "mg", per: "dose" }, interval_h: 24, caps: { max_single: 1500, max_daily: 1500, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "tablet", strength: 500, unit: "mg" }], rounding: "3 tablets once", flags: ["Treat the partner", "No alcohol"], sources: ["EU-SmPC"] },
    { drug: "ornidazole", indication_id: "amoeba", label: "Amoebiasis / giardiasis — 500 mg twice daily 5–10 days (> 12 y)", route: "PO", population: pop(144, null, null, null),
      basis: "fixed", dose: { value: 500, unit: "mg", per: "dose" }, interval_h: 12, caps: { max_single: 500, max_daily: 1000, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "tablet", strength: 500, unit: "mg" }], rounding: "Whole tablet", flags: ["With or after meals", "No alcohol"], sources: ["EU-SmPC"] },
    { drug: "ornidazole", indication_id: "anaerobe", label: "Anaerobic infection — 1 g IV once daily (adult)", route: "IV", population: ADULT,
      basis: "fixed", dose: { value: 1000, unit: "mg", per: "dose" }, interval_h: 24, caps: { max_single: 1000, max_daily: 1000, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "concentrate for infusion", strength: 166.7, unit: "mg/mL" }], rounding: "1 ampoule (6 mL), always diluted", flags: ["Infuse over 15–30 min after dilution", "Switch to oral 500 mg q12h when possible", "Contains ethanol 1.8 g per ampoule"], sources: ["EU-SmPC"] },
    { drug: "ornidazole", indication_id: "child-amoeba-iv", label: "Child severe amoebiasis — 20–30 mg/kg/day IV in 2 doses (shown 12.5 mg/kg per dose)", route: "IV", population: pop(1, 216, null, null),
      basis: "mg_per_kg", dose: { value: 12.5, unit: "mg", per: "dose" }, interval_h: 12, caps: { max_single: 500, max_daily: 1000, unit: "mg" }, weight_basis: "actual",
      formulations: [{ form: "concentrate for infusion", strength: 166.7, unit: "mg/mL" }], rounding: "Nearest 0.1 mL before dilution", flags: ["Range 10–15 mg/kg per dose", "Ethanol and propylene glycol load in young children"], sources: ["EU-SmPC"] }
  ],
  sources: [EU("Tiberal 500 mg comprimés pelliculés / 1 g/6 ml solution à diluer pour perfusion (Belgium, FAMHP SmPC, 12/2025) — translated from French", "https://app.fagg-afmps.be/pharma-status/api/files/62bc76541e5c015ab3f9aba4", "Federal Agency for Medicines and Health Products, Belgium"), NEML_SRC],
  dose: { tagline: "Long-acting nitroimidazole for trichomonas, amoeba, giardia and anaerobes — 1.5 g single dose or 500 mg twice daily.",
    cautionTitle: "Blood and liver monitoring",
    caution: "With high-dose and/or prolonged treatment (> 10 days), regular clinical and laboratory tests, particularly liver function tests, are recommended. With a history of blood disorders, high doses or long treatment, regular blood tests, particularly the white cell count, are recommended. Avoid alcohol because of the risk of a disulfiram-like reaction [EU-SmPC, translated].",
    adult: [{ ind: "Trichomoniasis", text: "1.5 g once.", calc: ["tv"] }, { ind: "Amoebiasis / giardiasis", text: "500 mg BD 5–10 days.", calc: ["amoeba"] }, { ind: "Anaerobes (IV)", text: "1 g daily.", calc: ["anaerobe"] }],
    child: [{ ind: "> 12 y", text: "500 mg BD.", calc: ["amoeba"] }, { ind: "Severe amoebiasis (IV)", text: "20–30 mg/kg/day in 2 doses.", calc: ["child-amoeba-iv"] }] }
});

FDB_M("zofenopril", {
  inn: "Zofenopril calcium", atc: "C09AA15", cls: "ACE inhibitor (sulfhydryl-containing)",
  linked: ["enalapril", "ramipril", "lisinopril"],
  forms: ["Film-coated tablets 7.5 mg, 15 mg, 30 mg (and 60 mg in some markets) [EU-SmPC]."],
  moa: "Prodrug converted to zofenoprilat, which inhibits angiotensin-converting enzyme [UNVERIFIED-KNOWLEDGE].",
  pk: ["Zofenoprilat half-life ~5.5 h [EU-SmPC]."],
  ind: { adult: ["Mild to moderate essential hypertension [EU-SmPC].", "Acute MI, started within 24 h, in haemodynamically stable patients without thrombolysis [EU-SmPC]."], paed: ["Not recommended under 18 years [EU-SmPC]."] },
  adult: [["Hypertension", "Start 15 mg once daily; usual 30 mg once daily; max 60 mg/day in 1–2 doses; titrate every 4 weeks [EU-SmPC]."], ["Volume/salt depletion", "Correct first, stop diuretic 2–3 days, start 15 mg (or 7.5 mg) [EU-SmPC]."], ["Acute MI (6 weeks)", "Days 1–2: 7.5 mg q12h; days 3–4: 15 mg q12h; day 5 on: 30 mg q12h; hold increases if SBP ≤ 120; stop if SBP < 90 twice [EU-SmPC]."]],
  paed: { tiers: ["Not recommended under 18 years [EU-SmPC]."], transition: "Adults.", calcNote: "Fixed-dose calculators." },
  adj: { renal: "CrCl < 45 mL/min: half the dose; dialysis: one quarter; not for MI patients with renal impairment [EU-SmPC].", hepatic: "Mild–moderate: start at half dose; severe: contraindicated [EU-SmPC].", preg: "Contraindicated in 2nd and 3rd trimesters and in women of child-bearing potential without effective contraception [EU-SmPC].", other: "Contraindicated with sacubitril/valsartan (36 h gap) and with aliskiren in diabetes or GFR < 60 [EU-SmPC]." },
  tox: { human: "Not detailed here [NEP].", animal: LD, manage: "Supportive; IV saline for hypotension [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Hypersensitivity to any ACE inhibitor; past ACE-inhibitor, hereditary or idiopathic angioedema; with sacubitril/valsartan; severe hepatic impairment; 2nd–3rd trimester; bilateral renal artery stenosis or stenosis in a single kidney; aliskiren in diabetes or GFR < 60 [EU-SmPC]."],
  ae: { common: ["Dizziness, headache, cough, nausea, fatigue [EU-SmPC]."], serious: ["Angioedema [EU-SmPC]", "First-dose hypotension [EU-SmPC]", "Anaphylactoid reactions with high-flux dialysis or LDL apheresis [EU-SmPC]"] },
  monitor: ["BP before the next dose when titrating [EU-SmPC].", "Renal function and potassium [UNVERIFIED-KNOWLEDGE]."],
  local: notBT("Enalapril is the NEML ACE inhibitor [UNVERIFIED-KNOWLEDGE]."),
  calc: [
    { drug: "zofenopril", indication_id: "htn", label: "Hypertension — 30 mg once daily (start 15 mg) (adult)", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 30, unit: "mg", per: "dose" }, interval_h: 24, caps: { max_single: 60, max_daily: 60, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "tablet", strength: 30, unit: "mg" }, { form: "tablet", strength: 15, unit: "mg" }, { form: "tablet", strength: 7.5, unit: "mg" }], rounding: "Whole tablet", renal_note: "CrCl < 45 mL/min: half dose; dialysis: one quarter.", flags: ["Start 15 mg; 7.5 mg if volume-depleted", "Not in pregnancy"], sources: ["EU-SmPC"] },
    { drug: "zofenopril", indication_id: "mi", label: "Acute MI (day 5 onward) — 30 mg every 12 h (adult)", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 30, unit: "mg", per: "dose" }, interval_h: 12, caps: { max_single: 30, max_daily: 60, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "tablet", strength: 30, unit: "mg" }, { form: "tablet", strength: 7.5, unit: "mg" }], rounding: "Whole tablet", flags: ["Days 1–2: 7.5 mg q12h; days 3–4: 15 mg q12h", "Stop if SBP < 90 mmHg twice", "Not with renal impairment"], sources: ["EU-SmPC"] }
  ],
  sources: [EU("Bifril 7.5 mg film-coated tablets (PA0865/004/001, Ireland) — SmPC", "https://assets.hpra.ie/products/Human/22408/Licence_PA0865-004-001_25072019120326.pdf", "25 Jul 2019 (Health Products Regulatory Authority)"), NEML_SRC],
  dose: { tagline: "Once-daily ACE inhibitor for hypertension and early after myocardial infarction — usual 30 mg.",
    cautionTitle: "Pregnancy",
    caution: "Contraindicated in the second and third trimesters of pregnancy and in women of child-bearing potential unless protected by effective contraception [EU-SmPC].",
    adult: [{ ind: "Hypertension", text: "15 → 30 mg once daily.", calc: ["htn"] }, { ind: "Acute MI", text: "7.5 → 30 mg q12h over 5 days.", calc: ["mi"] }],
    child: [{ ind: "—", text: "Not recommended." }] }
});

})();
/* Brands (PharmEasy India, MedEx Bangladesh), 2026-12-11 — not yet checked for this batch; left empty */
(function(){ const B = {};
  Object.entries(B).forEach(([id,b]) => { if (window.FDB && window.FDB[id] && !((window.FDB[id].brands||{}).IN||[]).length) window.FDB[id].brands = b; }); })();
