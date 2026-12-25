/* Clinical Disease Guide — Drug monograph database, batch FX-127 (13 Dec 2026): CFTR modulator combinations and ceftazidime-avibactam —
   elexacaftor/tezacaftor/ivacaftor (TRIKAFTA), lumacaftor/ivacaftor (ORKAMBI), tezacaftor/ivacaftor (SYMDEKO),
   vanzacaftor/tezacaftor/deutivacaftor (ALYFTREK), ceftazidime-avibactam (AVYCAZ).
   Sources: current FDA package inserts (DailyMed set IDs); research copies in _work/research/labels/; Bhutan NEML 2025. ATC groups via NLM RxClass.
   Uses FDB_M (load after js/fdb-a2.js). */
(function () { // FX-127 scope
const NEML_SRC = ["BT-NEML", "National Essential Medicines List 2025 — Ministry of Health, Bhutan", ""];
const notBT = (alt) => ({ neml: "Not on the Bhutan NEML 2025 [BT-NEML]." + (alt ? " " + alt : ""), strengths: "Not available through the Bhutan formulary.", stg: "Not in Bhutan STG 2024 [BT-STG]." });
const DM = id => "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=" + id;
const FDA = (t, setid, eff) => ["FDA", t + " — label effective " + eff + " (DailyMed)", DM(setid)];
const NOLD = "Animal LD50: Not established in primary source. [NEP]";
const CFTOX = { human: "No specific antidote [FDA].", animal: NOLD, manage: "General supportive care with vital-sign monitoring [FDA]." };
const CATARACT = "Non-congenital cataracts in children on ivacaftor-containing regimens — eye examinations at baseline and follow-up [FDA]";
const IH = "Intracranial hypertension (post-marketing) — interrupt and assess if unusual headache or visual disturbance [FDA]";
const CYP = "Strong CYP3A inducers: avoid. Strong or moderate CYP3A inhibitors: reduce the dose per label table. Avoid grapefruit [FDA].";
const LFTSCHED = "ALT, AST, alkaline phosphatase and bilirubin before starting; monthly for the first 6 months, every 3 months for the next 12 months, then at least yearly [FDA].";
const DILIBOX = "Serious, potentially fatal drug-induced liver injury and liver failure (including transplant and death) have occurred, with and without prior liver disease, from the first month up to 15 months after starting. Check liver tests before starting and on schedule; interrupt for significant rises or symptoms; do not use in severe hepatic impairment (translated from label).";

FDB_M("elexacaftor-tezacaftor-ivacaftor", {
  inn: "Elexacaftor + tezacaftor + ivacaftor (TRIKAFTA)", atc: "R07AX", cls: "CFTR modulator triple combination — two correctors + potentiator", risk: "High",
  linked: ["ivacaftor", "lumacaftor-ivacaftor", "tezacaftor-ivacaftor", "vanzacaftor-tezacaftor-deutivacaftor", "dornase-alfa-desoxyribonuclease-"],
  forms: ["Tablets 100/50/75 mg co-packaged with ivacaftor 150 mg; tablets 50/25/37.5 mg with ivacaftor 75 mg [FDA].", "Oral granules 100/50/75 mg and 80/40/60 mg with ivacaftor granules [FDA]."],
  moa: "Elexacaftor and tezacaftor help CFTR protein fold and reach the cell surface; ivacaftor increases channel opening — together they raise chloride transport [FDA].",
  pk: ["Take with fat-containing food [FDA]."],
  ind: { adult: ["Cystic fibrosis with at least one CFTR variant that is responsive (label table) or that produces CFTR protein; confirm genotype with an FDA-cleared test [FDA]."], paed: ["Children 2 years and over [FDA]."] },
  adult: [["CF (12 years and over)", "Morning: two 100/50/75 mg tablets; evening: one ivacaftor 150 mg tablet, about 12 hours apart, with fat-containing food [FDA]."]],
  paed: { tiers: ["2 to < 6 years, < 14 kg: morning one 80/40/60 mg granule packet; evening ivacaftor 59.5 mg granules [FDA].", "2 to < 6 years, ≥ 14 kg: morning one 100/50/75 mg packet; evening ivacaftor 75 mg granules [FDA].", "6 to < 12 years, < 30 kg: morning two 50/25/37.5 mg tablets; evening ivacaftor 75 mg [FDA].", "6 to < 12 years, ≥ 30 kg: adult dose [FDA]."], transition: "Adult dose from 12 years (or 30 kg at 6–11 years).", calcNote: "Fixed doses by age and weight — no calculator." },
  adj: { hepatic: "Do not use in Child-Pugh C; not recommended in Child-Pugh B unless benefit outweighs risk, then reduced dose [FDA].", preg: "Limited human data [FDA].", other: CYP },
  tox: CFTOX,
  contra: ["None in label [FDA]."],
  ae: { common: ["Headache, upper respiratory infection 16%, abdominal pain 14%, diarrhoea 13%, rash 10%, raised ALT 10%, nasal congestion 9% [FDA]."], serious: ["Drug-induced liver injury and liver failure [FDA]", "Angioedema and anaphylaxis [FDA]", IH, "Neuropsychiatric events including suicidal ideation [FDA]", CATARACT] },
  monitor: [LFTSCHED, "Eye examinations in children [FDA].", "Mood [FDA]."],
  local: notBT(),
  calc: [],
  sources: [["Harriet Lane", "The Harriet Lane Handbook, 23rd ed. (Johns Hopkins Hospital; Elsevier 2023) — Chapter 30 Formulary and Chapter 31 Drugs in Kidney Failure; children's doses checked Dec 2026", ""], FDA("TRIKAFTA (elexacaftor, tezacaftor, ivacaftor; ivacaftor) tablets and granules — Vertex", "f354423a-85c2-41c3-a9db-0f3aee135d8d", "2026-06-22"), NEML_SRC],
  dose: { tagline: "Triple CFTR modulator for CF (2 years +) — two combination tablets in the morning, ivacaftor in the evening, with fatty food; strict liver-test schedule.",
    boxedTitle: "Drug-induced liver injury and liver failure", boxed: DILIBOX,
    adult: [{ ind: "CF", text: "AM: 2 × 100/50/75 mg; PM: ivacaftor 150 mg; with fat." }],
    child: [{ ind: "2 to < 6 years", text: "Granules by weight (< 14 kg 80/40/60 mg; ≥ 14 kg 100/50/75 mg) AM, ivacaftor granules PM." }, { ind: "6 to < 12 years", text: "< 30 kg: 2 × 50/25/37.5 mg AM + ivacaftor 75 mg PM; ≥ 30 kg: adult dose." }] }
});

FDB_M("lumacaftor-ivacaftor", {
  inn: "Lumacaftor + ivacaftor (ORKAMBI)", atc: "R07AX", cls: "CFTR modulator combination — corrector + potentiator", risk: "High",
  linked: ["ivacaftor", "elexacaftor-tezacaftor-ivacaftor", "tezacaftor-ivacaftor"],
  forms: ["Tablets lumacaftor 200 mg/ivacaftor 125 mg and 100/125 mg [FDA].", "Oral granules 150/188, 100/125 and 75/94 mg [FDA]."],
  moa: "Lumacaftor improves processing of F508del-CFTR; ivacaftor potentiates the channel [FDA].",
  pk: ["Lumacaftor is a strong CYP3A inducer — lowers many co-medicines, including hormonal contraceptives [FDA]."],
  ind: { adult: ["CF in patients homozygous for F508del [FDA]."], paed: ["Children 1 year and over [FDA]."] },
  adult: [["CF (12 years and over)", "Two 200/125 mg tablets every 12 hours with fat-containing food [FDA]."], ["Starting while on strong CYP3A inhibitors", "Reduce the dose for the first week [FDA]."]],
  paed: { tiers: ["1–2 years: 7 to < 9 kg 75/94 mg packet; 9 to < 14 kg 100/125 mg; ≥ 14 kg 150/188 mg — every 12 h with fatty food [FDA].", "2–5 years: < 14 kg 100/125 mg packet; ≥ 14 kg 150/188 mg every 12 h [FDA].", "6–11 years: two 100/125 mg tablets every 12 h [FDA]."], transition: "Adult tablets from 12 years.", calcNote: "Fixed packets/tablets by age and weight — no calculator." },
  adj: { hepatic: "Reduce dose in moderate or severe impairment; liver decompensation and death reported with cirrhosis and portal hypertension [FDA].", preg: "Limited human data [FDA].", other: "Hormonal contraceptives are not reliable — use other contraception [FDA]." },
  tox: { human: "No overdose reports; repeated lumacaftor 1000 mg/ivacaftor 450 mg q12h for 7 days in volunteers [FDA].", animal: NOLD, manage: "General supportive care [FDA]." },
  contra: ["None in label [FDA]."],
  ae: { common: ["≥ 5%: dyspnoea, nasopharyngitis, nausea, diarrhoea, URTI, fatigue, abnormal respiration, raised CK, rash, flatulence, rhinorrhoea, influenza [FDA]."], serious: ["Respiratory events (chest tightness, dyspnoea) on starting — extra care if FEV1 < 40% [FDA]", "Raised transaminases with bilirubin [FDA]", "Raised blood pressure [FDA]", CATARACT] },
  monitor: ["Transaminases and bilirubin before starting, every 3 months for the first year, then yearly [FDA].", "Blood pressure periodically [FDA].", "Eye examinations in children [FDA]."],
  local: notBT(),
  calc: [],
  sources: [["Harriet Lane", "The Harriet Lane Handbook, 23rd ed. (Johns Hopkins Hospital; Elsevier 2023) — Chapter 30 Formulary and Chapter 31 Drugs in Kidney Failure; children's doses checked Dec 2026", ""], FDA("ORKAMBI (lumacaftor, ivacaftor) tablets and granules — Vertex", "3fc1c40e-cfac-47a1-9e1a-61ead3570600", "2026-03-24"), NEML_SRC],
  dose: { tagline: "CFTR modulator for F508del homozygous CF (1 year +) — twice daily with fatty food; induces CYP3A (contraceptives fail).",
    adult: [{ ind: "CF, F508del/F508del", text: "Two 200/125 mg tablets every 12 h with fat." }],
    child: [{ ind: "1–5 years", text: "Granule packet by weight every 12 h." }, { ind: "6–11 years", text: "Two 100/125 mg tablets every 12 h." }] }
});

FDB_M("tezacaftor-ivacaftor", {
  inn: "Tezacaftor + ivacaftor (SYMDEKO)", atc: "R07AX", cls: "CFTR modulator combination — corrector + potentiator", risk: "Moderate",
  linked: ["ivacaftor", "elexacaftor-tezacaftor-ivacaftor", "lumacaftor-ivacaftor", "fluconazole", "ketoconazole"],
  forms: ["Tezacaftor 100 mg/ivacaftor 150 mg tablets co-packaged with ivacaftor 150 mg; 50/75 mg with ivacaftor 75 mg [FDA]."],
  moa: "Tezacaftor improves CFTR processing and trafficking; ivacaftor potentiates channel opening [FDA].",
  pk: ["Take with fat-containing food; swallow whole [FDA]."],
  ind: { adult: ["CF in patients homozygous for F508del, or with at least one responsive CFTR mutation [FDA]."], paed: ["Children 6 years and over [FDA]."] },
  adult: [["CF (12 years and over)", "Morning one 100/150 mg tablet; evening one ivacaftor 150 mg tablet, 12 hours apart [FDA]."]],
  paed: { tiers: ["6 to < 12 years, < 30 kg: morning 50/75 mg; evening ivacaftor 75 mg [FDA].", "6 to < 12 years, ≥ 30 kg: adult dose [FDA].", "6 to under 12 years, 30 kg and over: tezacaftor 100 mg/ivacaftor 150 mg in the morning and ivacaftor 150 mg in the evening (Harriet Lane)"], transition: "Adult dose from 12 years or 30 kg.", calcNote: "Fixed tablets — no calculator." },
  adj: { hepatic: "Reduce dose in moderate and severe hepatic impairment [FDA].", preg: "Limited human data [FDA].", other: "Reduce dose with strong (e.g. ketoconazole) or moderate (e.g. fluconazole) CYP3A inhibitors; avoid grapefruit [FDA]." },
  tox: CFTOX,
  contra: ["None in label [FDA]."],
  ae: { common: ["Headache 15%, nausea 9%, sinus congestion 4%, dizziness 4% [FDA]."], serious: ["Raised transaminases — interrupt if ALT/AST > 5 × ULN, or > 3 × ULN with bilirubin > 2 × ULN [FDA]", "Anaphylaxis [FDA]", IH, CATARACT] },
  monitor: ["ALT/AST before starting, every 3 months in year one, then yearly [FDA].", "Eye examinations in children [FDA]."],
  local: notBT(),
  calc: [],
  sources: [["Harriet Lane", "The Harriet Lane Handbook, 23rd ed. (Johns Hopkins Hospital; Elsevier 2023) — Chapter 30 Formulary and Chapter 31 Drugs in Kidney Failure; children's doses checked Dec 2026", ""], FDA("SYMDEKO (tezacaftor, ivacaftor; ivacaftor) tablets — Vertex", "302ae804-37db-44fd-ac2f-3dbdeda9aa4b", "2026-08-21"), NEML_SRC],
  dose: { tagline: "CFTR modulator (6 years +) — combination tablet in the morning, ivacaftor in the evening, with fatty food.",
    adult: [{ ind: "CF", text: "AM 100/150 mg; PM ivacaftor 150 mg." }],
    child: [{ ind: "6 to < 12 years, < 30 kg", text: "AM 50/75 mg; PM ivacaftor 75 mg." }, { ind: "6–11 years, 30 kg+", text: "100/150 mg morning + ivacaftor 150 mg evening (Harriet Lane)." }] }
});

FDB_M("vanzacaftor-tezacaftor-deutivacaftor", {
  inn: "Vanzacaftor + tezacaftor + deutivacaftor (ALYFTREK)", atc: "R07AX", cls: "Once-daily CFTR modulator triple combination", risk: "High",
  linked: ["elexacaftor-tezacaftor-ivacaftor", "ivacaftor", "tezacaftor-ivacaftor"],
  forms: ["Tablets vanzacaftor 10 mg/tezacaftor 50 mg/deutivacaftor 125 mg; and 4/20/50 mg [FDA]."],
  moa: "Vanzacaftor and tezacaftor correct CFTR folding and trafficking; deutivacaftor (deuterated ivacaftor) potentiates the channel and allows once-daily dosing [UNVERIFIED-KNOWLEDGE].",
  pk: ["Once daily with fat-containing food, at the same time each day [FDA]."],
  ind: { adult: ["CF with at least one responsive CFTR variant or one that produces CFTR protein [FDA]."], paed: ["Children 6 years and over [FDA]."] },
  adult: [["CF (12 years and over)", "Two 10/50/125 mg tablets once daily with fat-containing food [FDA]."]],
  paed: { tiers: ["6 to < 12 years, < 40 kg: three 4/20/50 mg tablets once daily [FDA].", "6 to < 12 years, ≥ 40 kg: two 10/50/125 mg tablets once daily [FDA]."], transition: "Adult dose from 12 years or 40 kg.", calcNote: "Fixed tablets — no calculator." },
  adj: { hepatic: "Do not use in Child-Pugh C; not recommended in Child-Pugh B unless benefit outweighs risk (no dose change if used) [FDA].", preg: "No human data [FDA].", other: "Avoid strong or moderate CYP3A inducers; reduce dose with strong or moderate inhibitors; avoid grapefruit [FDA]." },
  tox: CFTOX,
  contra: ["None in label [FDA]."],
  ae: { common: ["≥ 5%: cough, nasopharyngitis, URTI, headache, oropharyngeal pain, influenza, fatigue, raised ALT/AST, rash, sinus congestion [FDA]."], serious: ["Drug-induced liver injury and liver failure (class effect) [FDA]", "Hypersensitivity including anaphylaxis [FDA]", CATARACT] },
  monitor: [LFTSCHED, "Eye examinations in children [FDA]."],
  local: notBT(),
  calc: [],
  sources: [FDA("ALYFTREK (vanzacaftor, tezacaftor, deutivacaftor) tablets — Vertex", "7e635909-c6fd-4f0d-ae77-cdff03653a20", "2026-08-26"), NEML_SRC],
  dose: { tagline: "Once-daily triple CFTR modulator (6 years +) — two tablets daily with fatty food; same liver-test schedule as TRIKAFTA.",
    boxedTitle: "Drug-induced liver injury and liver failure", boxed: "Raised transaminases occur with ALYFTREK, and serious, potentially fatal liver injury and failure have been reported with a product containing the same or similar ingredients. Check liver tests before starting and on schedule; interrupt for significant rises or symptoms; do not use in severe hepatic impairment (translated from label).",
    adult: [{ ind: "CF", text: "Two 10/50/125 mg tablets once daily with fat." }],
    child: [{ ind: "6 to < 12 years", text: "< 40 kg: three 4/20/50 mg tablets; ≥ 40 kg: two 10/50/125 mg tablets, once daily." }] }
});

const CZA = (id, lab, minM, maxM, mgkg, cap) => ({ drug: "ceftazidime-avibactam", indication_id: id, label: lab, route: "IV over 2 h", population: { min_age_months: minM, max_age_months: maxM, min_weight_kg: null, max_weight_kg: null }, basis: "mg_per_kg", dose: { value: mgkg, unit: "mg", per: "dose" }, interval_h: 8, divided_doses: 3, caps: cap ? { max_single: cap, unit: "mg" } : {}, weight_basis: "actual", formulations: [], rounding: "Nearest 10 mg", renal: [], flags: ["Dose is total AVYCAZ (ceftazidime + avibactam, 4:1)", "eGFR > 50 mL/min/1.73 m² only — reduce in renal impairment", "With metronidazole for cIAI"], sources: ["FDA"] });
FDB_M("ceftazidime-avibactam", {
  inn: "Ceftazidime + avibactam (AVYCAZ)", atc: "J01DD", cls: "Third-generation cephalosporin + non-β-lactam β-lactamase inhibitor", risk: "Moderate",
  linked: ["ceftazidime", "metronidazole", "meropenem-vaborbactam", "ceftolozane-tazobactam", "aztreonam-avibactam", "probenecid"],
  forms: ["Powder for injection, vial 2.5 g (ceftazidime 2 g + avibactam 0.5 g) [FDA]."],
  moa: "Ceftazidime blocks bacterial cell-wall synthesis; avibactam inactivates TEM, SHV, CTX-M, KPC, AmpC and certain OXA β-lactamases; not active against metallo-β-lactamase producers [FDA].",
  pk: ["Both components removed by haemodialysis — give after dialysis [FDA]."],
  ind: { adult: ["Complicated intra-abdominal infection (with metronidazole), complicated UTI including pyelonephritis, hospital-acquired and ventilator-associated pneumonia — susceptible Gram-negatives [FDA]."], paed: ["Children including neonates from 31 weeks' gestational age [FDA]."] },
  adult: [["CrCl > 50 mL/min", "2.5 g IV over 2 hours every 8 hours (plus metronidazole 500 mg every 8 h for cIAI) [FDA]."], ["CrCl 31–50", "1.25 g every 8 h [FDA]."], ["CrCl 16–30", "0.94 g every 12 h [FDA]."], ["CrCl 6–15", "0.94 g every 24 h [FDA]."], ["CrCl ≤ 5", "0.94 g every 48 h (after haemodialysis) [FDA]."]],
  paed: { tiers: ["2 to < 18 years (eGFR > 50): 62.5 mg/kg (max 2.5 g) every 8 h over 2 h [FDA].", "6 months to < 2 years: 62.5 mg/kg every 8 h [FDA].", "3 to < 6 months: 50 mg/kg every 8 h [FDA].", "> 28 days to < 3 months: 37.5 mg/kg every 8 h [FDA].", "≤ 28 days, GA ≥ 31 weeks: 25 mg/kg every 8 h [FDA].", "Children 2+ with eGFR ≤ 50: reduced mg/kg doses per label table [FDA]."], transition: "Adult 2.5 g dose reached at about 40 kg.", calcNote: "mg/kg doses are total AVYCAZ (ceftazidime + avibactam); for children 3 months and over with normal kidney function." },
  adj: { renal: "Adjust for CrCl ≤ 50 (adults) and eGFR ≤ 50 (children); check CrCl daily if changing; lower cure rates in adult cIAI with CrCl 30–50 [FDA].", preg: "No adequate human studies; not teratogenic in rats [FDA].", other: "Avoid probenecid (blocks avibactam excretion) [FDA]." },
  tox: { human: "Overdose: stop drug and give supportive care [FDA].", animal: NOLD, manage: "Haemodialysis removes both (55% of ceftazidime over 4 h) [FDA]." },
  contra: ["Serious hypersensitivity to ceftazidime, avibactam, avibactam-containing products or other cephalosporins [FDA]."],
  ae: { common: ["cIAI: diarrhoea, nausea, vomiting (≥ 5%) [FDA].", "Children: vomiting, diarrhoea, rash, infusion-site phlebitis [FDA]."], serious: ["Anaphylaxis and serious skin reactions; cross-reactivity with penicillin allergy [FDA]", "C. difficile diarrhoea [FDA]", "Seizures and other neurological effects, especially in renal impairment [FDA]"] },
  monitor: ["Creatinine clearance at least daily when kidney function is changing [FDA].", "Cultures and susceptibility [UNVERIFIED-KNOWLEDGE]."],
  local: notBT("Reserve antibiotic — use under antimicrobial stewardship [UNVERIFIED-KNOWLEDGE]."),
  calc: [CZA("child2", "2–18 years, eGFR > 50 — 62.5 mg/kg every 8 h (max 2.5 g)", 24, 216, 62.5, 2500), CZA("inf6", "6 months–2 years — 62.5 mg/kg every 8 h", 6, 24, 62.5, null), CZA("inf3", "3–6 months — 50 mg/kg every 8 h", 3, 6, 50, null)],
  sources: [FDA("AVYCAZ (ceftazidime and avibactam) for injection — Allergan/AbbVie", "d9c2803f-dc9c-4b19-b4a3-8303bc8c15fd", "2025-04-30"), NEML_SRC],
  dose: { tagline: "Reserve β-lactam/β-lactamase inhibitor for resistant Gram-negatives (incl. KPC) — 2.5 g IV over 2 h every 8 h; reduce below CrCl 50.",
    adult: [{ ind: "cIAI / cUTI / HAP-VAP", text: "2.5 g IV over 2 h every 8 h (renal adjustment below CrCl 50)." }],
    child: [{ ind: "2 to < 18 years", text: "62.5 mg/kg (max 2.5 g) every 8 h.", calc: ["child2"] }, { ind: "6 months to < 2 years", text: "62.5 mg/kg every 8 h.", calc: ["inf6"] }, { ind: "3 to < 6 months", text: "50 mg/kg every 8 h.", calc: ["inf3"] }, { ind: "Under 3 months", text: "37.5 mg/kg (> 28 days) or 25 mg/kg (≤ 28 days, GA ≥ 31 wk) every 8 h." }] }
});
})();
