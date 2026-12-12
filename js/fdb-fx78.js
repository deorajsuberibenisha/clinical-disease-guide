/* Clinical Disease Guide — Drug monograph database, batch FX-78 (12 Dec 2026): hydrotalcite, etilefrine, etofenamate, sobrerol, benfotiamine.
   No US or UK labels exist. Sources: German Fachinformation and Spanish AEMPS technical sheet (translated, tag EU-SmPC).
   Research copies in _work/research/intl2/. Same rules as js/fdb-a2.js. Uses FDB_M from js/fdb-a2.js (must load after it). */
(function () { // FX-78 scope
const NEML_SRC = ["BT-NEML", "National Essential Medicines List 2025 — Ministry of Health, Bhutan", ""];
const notBT = (alt) => ({ neml: "Not on the Bhutan NEML 2025 [BT-NEML]." + (alt ? " " + alt : ""), strengths: "Not available through the Bhutan formulary.", stg: "Not in Bhutan STG 2024 [BT-STG]." });
const LD = "Animal LD50: Not established in primary source. [NEP]";
const pop = (a, b, w1, w2) => ({ min_age_months: a, max_age_months: b, min_weight_kg: w1, max_weight_kg: w2 });
const ADULT = pop(216, null, null, null);
const EU = (t, url, rev) => ["EU-SmPC", t + " — " + rev, url];
const FI = "Fachinfo-Service (Germany)";

FDB_M("hydrotalcite", {
  inn: "Hydrotalcite", atc: "A02AD04", cls: "Antacid (aluminium–magnesium layered hydroxycarbonate)",
  linked: ["omeprazole", "ranitidine", "ciprofloxacin", "digoxin"],
  forms: ["Chewable tablets 500 mg (Talcid) [EU-SmPC]."],
  moa: "Binds gastric acid [EU-SmPC].",
  pk: ["About 1% of the aluminium is absorbed, briefly raising serum aluminium [EU-SmPC]."],
  ind: { adult: ["Gastric or duodenal ulcer; heartburn and acid-related stomach complaints — adults and adolescents over 12 [EU-SmPC]."], paed: ["Not under 12 years [EU-SmPC]."] },
  adult: [["Adults and adolescents > 12 y", "500–1000 mg (1–2 tablets) several times a day as needed, between meals and at bedtime, chewed well; max 6000 mg (12 tablets) a day [EU-SmPC]."], ["Review", "If symptoms persist after 14 days or new symptoms appear, investigate [EU-SmPC]."]],
  paed: { tiers: ["Not under 12 years (no experience) [EU-SmPC]."], transition: "Adult dose from 12.", calcNote: "Fixed-dose calculator." },
  adj: { renal: "Severe renal impairment: contraindicated; impaired function — risk of hypermagnesaemia and aluminium toxicity (osteomalacia, encephalopathy) with chronic high doses; monitor Mg and Al (Al ≤ 40 µg/L) [EU-SmPC].", preg: "Short courses only in pregnancy and breast-feeding (aluminium exposure) [EU-SmPC].", other: "Separate other drugs by 1–2 h — reduces absorption of cardiac glycosides, tetracyclines, quinolones, H2 blockers, coumarins, fluoride, chenodeoxycholate; acidic drinks raise aluminium absorption; urine alkalinisation lowers salicylate and raises quinidine levels [EU-SmPC]." },
  tox: { human: "Not detailed here [NEP].", animal: LD, manage: "Supportive [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Hypersensitivity; severe renal impairment; hypophosphataemia; myasthenia gravis [EU-SmPC]."],
  ae: { common: ["At high doses: soft stools, diarrhoea, vomiting, constipation [EU-SmPC]."], serious: ["Renal failure or long high-dose use: hypermagnesaemia, aluminium deposition in nerve and bone, phosphate depletion [EU-SmPC]", "Allergic reactions [EU-SmPC]"] },
  monitor: ["Avoid long or high-dose use in renal impairment, dementia or low-phosphate diet [EU-SmPC].", "Peptic ulcer: test and treat H. pylori [EU-SmPC]."],
  local: notBT("Aluminium hydroxide–magnesium hydroxide antacid or omeprazole are the usual alternatives [UNVERIFIED-KNOWLEDGE]."),
  calc: [
    { drug: "hydrotalcite", indication_id: "acid", label: "Heartburn / dyspepsia — 500–1000 mg as needed (> 12 y; max 6 g/day)", route: "PO", population: pop(144, null, null, null),
      basis: "fixed", dose: { value: 1000, unit: "mg", per: "dose" }, interval_h: 4, caps: { max_single: 1000, max_daily: 6000, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "chewable tablet", strength: 500, unit: "mg" }], rounding: "Whole tablets (1–2)", renal_note: "Severe renal impairment: contraindicated.", flags: ["Chew well; between meals and at bedtime", "Separate other drugs by 1–2 h", "Review after 14 days"], sources: ["EU-SmPC"] }
  ],
  sources: [EU("Talcid Kautabletten 500 mg Hydrotalcit (Germany) — Fachinformation, translated from German", "https://www.fachinfo.de/pdf/003027", "Oct 2024 (" + FI + ")"), NEML_SRC],
  dose: { tagline: "Layered aluminium–magnesium antacid — 1–2 chewable tablets as needed, max 12 a day.",
    cautionTitle: "Renal impairment",
    caution: "Patients with severe renal impairment must not take Talcid. In impaired renal function, chronic high doses risk magnesium (hypermagnesaemia) and aluminium intoxication; aluminium intoxication can cause osteomalacia and encephalopathy [EU-SmPC, translated].",
    adult: [{ ind: "Heartburn / ulcer", text: "1–2 tablets as needed, max 12/day.", calc: ["acid"] }],
    child: [{ ind: "< 12 y", text: "Not used." }] }
});

FDB_M("etilefrine", {
  inn: "Etilefrine (hydrochloride)", atc: "C01CA01", cls: "Sympathomimetic antihypotensive",
  linked: ["midodrine", "fludrocortisone"],
  forms: ["Tablets 5 mg; oral drops 7.5 mg/mL (Effortil) [EU-SmPC]."],
  moa: "Direct sympathomimetic raising blood pressure [UNVERIFIED-KNOWLEDGE].",
  pk: ["Oral bioavailability ~12% (first-pass in gut wall) [EU-SmPC]."],
  ind: { adult: ["Orthostatic hypotension with symptoms (dizziness, weakness, pallor, sweating, visual blackout) and a clear BP fall without heart-rate rise on standing [EU-SmPC]."], paed: ["Children 2 years and over (tablets); drops for under 2 [EU-SmPC]."] },
  adult: [["Adults and children > 6 y", "5–10 mg three times daily (15–30 mg/day), before meals with plenty of fluid; not late afternoon or evening [EU-SmPC]."], ["Review", "Check the need for treatment regularly [EU-SmPC]."]],
  paed: { tiers: ["2–6 years: 2.5–5 mg three times daily [EU-SmPC].", "Under 2 years (drops): 1–2.5 mg (2–5 drops) three times daily [EU-SmPC]."], transition: "Adult dose from 6 years.", calcNote: "Fixed-dose calculators." },
  adj: { renal: "Severe renal impairment: caution [EU-SmPC].", preg: "Contraindicated in the first trimester and breast-feeding; from month 4 only if the doctor supports it [EU-SmPC].", other: "Reserpine, tricyclics, MAOIs, other sympathomimetics, thyroid hormones potentiate; may lower antidiabetic effect [EU-SmPC]." },
  tox: { human: "Tachycardia, arrhythmia, excessive BP rise, sweating, agitation, nausea, vomiting; infants: central respiratory depression and coma [EU-SmPC].", animal: LD, manage: "Gastric lavage, activated charcoal, saline laxative; symptomatic care [EU-SmPC]." },
  contra: ["Hypersensitivity (incl. sodium disulfite); hypotension with hypertensive response on standing; hypertension; thyrotoxicosis; phaeochromocytoma; angle-closure glaucoma; urinary retention (prostate adenoma); vascular sclerosis; coronary disease; decompensated heart failure; tachyarrhythmias; valve or great-artery stenosis; HOCM; first trimester; breast-feeding; children under 2 (tablets) [EU-SmPC]."],
  ae: { common: ["Headache [EU-SmPC]."], serious: ["Palpitations, tachycardia, arrhythmias incl. ventricular [EU-SmPC]", "Angina, BP rise [EU-SmPC]", "Restlessness, insomnia, tremor [EU-SmPC]"] },
  monitor: ["BP lying and standing; heart rate [UNVERIFIED-KNOWLEDGE].", "Caution in diabetes, hyperthyroidism, hypercalcaemia, hypokalaemia, cor pulmonale [EU-SmPC].", "May give positive doping tests [EU-SmPC]."],
  local: notBT(),
  calc: [
    { drug: "etilefrine", indication_id: "adult", label: "Orthostatic hypotension — 5–10 mg three times daily (> 6 y; shown 5 mg)", route: "PO", population: pop(72, null, null, null),
      basis: "fixed", dose: { value: 5, unit: "mg", per: "dose" }, interval_h: 8, caps: { max_single: 10, max_daily: 30, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "tablet", strength: 5, unit: "mg" }, { form: "oral drops", strength: 7.5, unit: "mg/mL" }], rounding: "Whole tablet (1–2)", flags: ["Before meals; not in the evening", "Not in hypertension or coronary disease"], sources: ["EU-SmPC"] },
    { drug: "etilefrine", indication_id: "2to6", label: "Child 2–6 y — 2.5–5 mg three times daily", route: "PO", population: pop(24, 72, null, null),
      basis: "fixed", dose: { value: 2.5, unit: "mg", per: "dose" }, interval_h: 8, caps: { max_single: 5, max_daily: 15, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "tablet", strength: 5, unit: "mg" }], rounding: "Half tablet", flags: ["Overdose in young children: respiratory depression"], sources: ["EU-SmPC"] }
  ],
  sources: [EU("Effortil 5 mg Tabletten (Germany) — Fachinformation, translated from German", "https://www.fachinfo.de/fi/pdf/000701", "Feb 2021 (" + FI + ")"), EU("Effortil Tropfen 7,5 mg/ml (Germany) — Fachinformation, translated from German", "https://fachinfo.de/pdf/002675", "Feb 2021 (" + FI + ")"), NEML_SRC],
  dose: { tagline: "Oral sympathomimetic for symptomatic orthostatic hypotension — 5–10 mg three times daily.",
    cautionTitle: "Cardiac contraindications",
    caution: "Contraindicated in hypertension, thyrotoxicosis, phaeochromocytoma, angle-closure glaucoma, coronary heart disease, decompensated heart failure, tachycardic arrhythmias, valvular stenosis and hypertrophic obstructive cardiomyopathy, and in the first trimester of pregnancy and breast-feeding [EU-SmPC, translated].",
    adult: [{ ind: "Orthostatic hypotension", text: "5–10 mg TDS.", calc: ["adult"] }],
    child: [{ ind: "2–6 y", text: "2.5–5 mg TDS.", calc: ["2to6"] }, { ind: "< 2 y", text: "Drops 1–2.5 mg TDS." }] }
});

FDB_M("etofenamate", {
  inn: "Etofenamate", atc: "M02AA06", cls: "Topical NSAID (fenamate)",
  linked: ["diclofenac", "ibuprofen"],
  forms: ["Gel 5% (50 mg/g) and 10% (100 mg/g); spray [EU-SmPC]."],
  moa: "Topical NSAID; main metabolite flufenamic acid [EU-SmPC].",
  pk: ["Systemic effects possible with large areas or long use [EU-SmPC]."],
  ind: { adult: ["Supportive treatment of pain from acute strains, sprains or bruises of the limbs after blunt trauma (e.g. sports injury) [EU-SmPC]."], paed: ["Contraindicated in children and adolescents [EU-SmPC]."] },
  adult: [["Blunt trauma", "5% gel: about a 10 cm strip (3 g = 150 mg) three times daily; max 9 g gel (450 mg) a day; usually 1 week [EU-SmPC]."], ["Review", "See a doctor if complaints last > 3 days [EU-SmPC]."]],
  paed: { tiers: ["Contraindicated [EU-SmPC]."], transition: "Adults.", calcNote: "Topical — no calculator." },
  adj: { preg: "Contraindicated in the third trimester; earlier only with caution; avoid long use while breast-feeding and never on the breast [EU-SmPC].", other: "No interactions known with correct use [EU-SmPC]." },
  tox: { human: "Not relevant with topical use [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "Wash off; supportive [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Hypersensitivity to etofenamate or flufenamic acid; aspirin/NSAID-induced asthma, bronchospasm, rhinitis, angioedema or urticaria; open wounds, inflamed or infected skin, eczema; eyes, lips, mucosa; third trimester; children and adolescents [EU-SmPC]."],
  ae: { common: ["Local skin redness, itching, burning [UNVERIFIED-KNOWLEDGE]."], serious: ["Analgesic asthma, angioedema, urticaria in predisposed patients [EU-SmPC]", "Photosensitivity [EU-SmPC]"] },
  monitor: ["Avoid direct sun and sunbeds during and 2 weeks after use [EU-SmPC].", "No occlusive dressings [EU-SmPC]."],
  local: notBT("Topical diclofenac is the usual alternative [UNVERIFIED-KNOWLEDGE]."),
  calc: [],
  sources: [EU("Traumon Gel 5% (Germany) — Fachinformation, translated from German", "https://fachinfo.de/pdf/005109", "Dec 2025 (" + FI + ")"), NEML_SRC],
  dose: { tagline: "Topical NSAID gel for sprains and bruises — 10 cm strip three times daily, about a week.",
    cautionTitle: "Analgesic asthma and sun",
    caution: "Use only with precautions and direct medical control in patients with asthma, hay fever, nasal polyps or chronic obstructive airway disease — they are more at risk of asthma attacks, angioedema or urticaria. Avoid direct sunlight and sunbeds during treatment and for 2 weeks afterwards [EU-SmPC, translated].",
    adult: [{ ind: "Sprain / bruise", text: "3 g gel TDS, max 9 g/day." }],
    child: [{ ind: "—", text: "Contraindicated." }] }
});

FDB_M("sobrerol", {
  inn: "Sobrerol", atc: "R05CB07", cls: "Terpene mucolytic",
  linked: ["ambroxol", "bromhexine", "carbocisteine", "acetylcysteine"],
  forms: ["Syrup 8 mg/mL (Sobrepin; 5% ethanol, 6 g sucrose per 10 mL) [EU-SmPC]."],
  moa: "Pinol-derived terpene that appears to irritate bronchial mucosa, increasing mucus production and fluidity and improving clearance [EU-SmPC].",
  pk: ["Rapid distribution with concentration in bronchial mucosa [EU-SmPC]."],
  ind: { adult: ["Reduces viscosity of mucus to aid expectoration in colds and flu [EU-SmPC]."], paed: ["From 30 months [EU-SmPC]."] },
  adult: [["Adults", "160 mg (20 mL syrup) every 12 h; maximum 3 days in total [EU-SmPC]."]],
  paed: { tiers: ["30 months and over and adolescents: 80 mg (10 mL) every 8 h, max 3 days [EU-SmPC].", "Under 30 months, or epilepsy/febrile convulsions: contraindicated [EU-SmPC]."], transition: "Adult dose 18+.", calcNote: "Fixed-dose calculators." },
  adj: { preg: "Not recommended in pregnancy or breast-feeding [EU-SmPC].", other: "Do not combine with antitussives or secretion-drying drugs; no other terpene products by any route [EU-SmPC]." },
  tox: { human: "Neurological disorders (convulsions) in infants and children after accidental ingestion or dosing errors [EU-SmPC].", animal: LD, manage: "Symptomatic care in a specialised unit [EU-SmPC]." },
  contra: ["Hypersensitivity; children under 30 months; children with epilepsy or febrile convulsions [EU-SmPC]."],
  ae: { common: ["Very common gastralgia; GI effects [EU-SmPC]."], serious: ["Convulsions in infants and children if doses exceeded [EU-SmPC]"] },
  monitor: ["Asthma or severe respiratory failure: thinner mucus can obstruct airways if not cleared [EU-SmPC].", "Re-assess if not better after 3 days; drink plenty of water [EU-SmPC]."],
  local: notBT("Ambroxol or simple steam/fluids are usual alternatives [UNVERIFIED-KNOWLEDGE]."),
  calc: [
    { drug: "sobrerol", indication_id: "adult", label: "Productive cough with thick mucus — 160 mg (20 mL) every 12 h (adult; max 3 days)", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 160, unit: "mg", per: "dose" }, interval_h: 12, caps: { max_single: 160, max_daily: 320, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "syrup", strength: 8, unit: "mg/mL" }], rounding: "20 mL", flags: ["Maximum 3 days", "No antitussives or other terpene products"], sources: ["EU-SmPC"] },
    { drug: "sobrerol", indication_id: "child", label: "Child ≥ 30 months and adolescent — 80 mg (10 mL) every 8 h (max 3 days)", route: "PO", population: pop(30, 216, null, null),
      basis: "fixed", dose: { value: 80, unit: "mg", per: "dose" }, interval_h: 8, caps: { max_single: 80, max_daily: 240, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "syrup", strength: 8, unit: "mg/mL" }], rounding: "10 mL", flags: ["Never under 30 months or with epilepsy/febrile convulsions", "Terpene — convulsion risk if overdosed"], sources: ["EU-SmPC"] }
  ],
  sources: [EU("Sobrepin 8 mg/ml jarabe (Spain, AEMPS ficha técnica 53311; cancelled) — translated from Spanish", "https://cima.aemps.es/cima/pdfs/ft/53311/FT_53311.pdf", "Spanish Agency of Medicines (CIMA)"), NEML_SRC],
  dose: { tagline: "Terpene mucolytic syrup for colds and flu — 20 mL twice daily (adults), max 3 days.",
    cautionTitle: "Convulsions in children",
    caution: "This medicine contains terpene derivatives which, in excessive doses, can cause neurological disorders such as convulsions in babies and children. Do not prolong treatment beyond 3 days because of accumulation of terpene derivatives in tissues and brain [EU-SmPC, translated].",
    adult: [{ ind: "Thick mucus", text: "160 mg q12h ≤ 3 days.", calc: ["adult"] }],
    child: [{ ind: "≥ 30 months", text: "80 mg q8h ≤ 3 days.", calc: ["child"] }, { ind: "< 30 months", text: "Contraindicated." }] }
});

FDB_M("benfotiamine", {
  inn: "Benfotiamine", atc: "A11DA03", cls: "Lipid-soluble vitamin B1 (thiamine) prodrug",
  linked: ["thiamine", "pyridoxine", "cyanocobalamin"],
  forms: ["Film-coated tablets 300 mg (milgamma protekt); 50–150 mg products also exist [EU-SmPC]."],
  moa: "Converted to thiamine; thiamine diphosphate (cocarboxylase) is a coenzyme of pyruvate dehydrogenase, transketolase and alpha-ketoglutarate dehydrogenase [EU-SmPC].",
  pk: ["About 5-fold higher bioavailability than an equimolar dose of thiamine mononitrate [EU-SmPC]."],
  ind: { adult: ["Treatment or prevention of clinical vitamin B1 deficiency not correctable by diet [EU-SmPC].", "Beriberi, Wernicke encephalopathy, Korsakoff syndrome, alcoholic cardiomyopathy; neuropathies and cardiovascular disorders from B1 deficiency [EU-SmPC]."], paed: ["Not established [NEP]."] },
  adult: [["B1 deficiency / neuropathy", "300 mg once daily, swallowed whole [EU-SmPC]."], ["Neuropathy", "At least 3 weeks initially; review if little or no effect after 4 weeks [EU-SmPC]."], ["Wernicke encephalopathy", "Acute Wernicke needs parenteral thiamine, not oral benfotiamine [UNVERIFIED-KNOWLEDGE]."]],
  paed: { tiers: ["Not established [NEP]."], transition: "Adults.", calcNote: "Fixed-dose calculator." },
  adj: { preg: "Above the recommended daily intake (1.2–1.3 mg) only with proven B1 deficiency; passes into breast milk [EU-SmPC].", other: "5-fluorouracil inhibits thiamine activation [EU-SmPC]." },
  tox: { human: "Not detailed here [NEP].", animal: LD, manage: "Supportive [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Hypersensitivity [EU-SmPC]."],
  ae: { common: ["Frequency unknown: nausea, GI discomfort [EU-SmPC]."], serious: ["Hypersensitivity (urticaria, rash) [EU-SmPC]"] },
  monitor: ["Response at 4 weeks in neuropathy [EU-SmPC]."],
  local: notBT("Thiamine tablets/injection are the usual NEML-type alternatives [UNVERIFIED-KNOWLEDGE]."),
  calc: [
    { drug: "benfotiamine", indication_id: "adult", label: "Vitamin B1 deficiency / neuropathy — 300 mg once daily (adult)", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 300, unit: "mg", per: "dose" }, interval_h: 24, caps: { max_single: 300, max_daily: 300, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "tablet", strength: 300, unit: "mg" }], rounding: "Whole tablet", flags: ["At least 3 weeks; review at 4 weeks", "Acute Wernicke: give IV thiamine instead"], sources: ["EU-SmPC"] }
  ],
  sources: [EU("milgamma protekt 300 mg Filmtabletten (Germany) — Fachinformation, translated from German", "https://www.fachinfo.de/fi/pdf/010227/milgamma-protekt", "May 2026 (" + FI + ")"), NEML_SRC],
  dose: { tagline: "Well-absorbed oral vitamin B1 for deficiency and B1-related neuropathy — 300 mg once daily.",
    cautionTitle: "Pregnancy dosing",
    caution: "In pregnancy the recommended daily intake of vitamin B1 is 1.2 mg (2nd trimester) and 1.3 mg (3rd trimester); this may only be exceeded when vitamin B1 deficiency is proven, as safety of higher doses has not been shown [EU-SmPC, translated].",
    adult: [{ ind: "B1 deficiency / neuropathy", text: "300 mg once daily.", calc: ["adult"] }],
    child: [{ ind: "—", text: "Not established." }] }
});

})();
/* Brands (PharmEasy India, MedEx Bangladesh), 2026-12-12 — not yet checked for this batch; left empty */
(function(){ const B = {};
  Object.entries(B).forEach(([id,b]) => { if (window.FDB && window.FDB[id] && !((window.FDB[id].brands||{}).IN||[]).length) window.FDB[id].brands = b; }); })();
