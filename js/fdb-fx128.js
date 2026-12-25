/* Clinical Disease Guide — Drug monograph database, batch FX-128 (13 Dec 2026): reserve β-lactam/β-lactamase-inhibitor antibiotics —
   ceftolozane-tazobactam (ZERBAXA), imipenem-cilastatin-relebactam (RECARBRIO), meropenem-vaborbactam (VABOMERE),
   sulbactam-durlobactam (XACDURO), aztreonam-avibactam (EMBLAVEO).
   Sources: current FDA package inserts (DailyMed set IDs); research copies in _work/research/labels/; Bhutan NEML 2025. ATC groups via NLM RxClass.
   Uses FDB_M (load after js/fdb-a2.js). */
(function () { // FX-128 scope
const NEML_SRC = ["BT-NEML", "National Essential Medicines List 2025 — Ministry of Health, Bhutan", ""];
const RESERVE = { neml: "Not on the Bhutan NEML 2025 [BT-NEML]. Reserve antibiotic — use only for proven or strongly suspected resistant infection [FDA].", strengths: "Not available through the Bhutan formulary.", stg: "Not in Bhutan STG 2024 [BT-STG]." };
const DM = id => "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=" + id;
const FDA = (t, setid, eff) => ["FDA", t + " — label effective " + eff + " (DailyMed)", DM(setid)];
const NOLD = "Animal LD50: Not established in primary source. [NEP]";
const ANAPH = "Serious, occasionally fatal anaphylaxis (β-lactam class) [FDA]";
const CDAD = "C. difficile-associated diarrhoea [FDA]";
const VALP = "Carbapenems lower valproate levels — breakthrough seizures; avoid together or use a non-carbapenem [FDA]";
const PED = (drug, id, lab, minM, maxM, mgkg, ih, cap, flags) => ({ drug, indication_id: id, label: lab, route: "IV infusion", population: { min_age_months: minM, max_age_months: maxM, min_weight_kg: null, max_weight_kg: null }, basis: "mg_per_kg", dose: { value: mgkg, unit: "mg", per: "dose" }, interval_h: ih, divided_doses: Math.round(24 / ih), caps: cap ? { max_single: cap, unit: "mg" } : {}, weight_basis: "actual", formulations: [], rounding: "Nearest 10 mg", renal: [], flags, sources: ["FDA"] });

FDB_M("ceftolozane-tazobactam", {
  inn: "Ceftolozane + tazobactam (ZERBAXA)", atc: "J01DI", cls: "Cephalosporin + β-lactamase inhibitor (anti-pseudomonal)", risk: "Moderate",
  linked: ["piperacillin-tazobactam", "tazobactam", "ceftazidime-avibactam", "metronidazole", "meropenem"],
  forms: ["Powder for injection, vial 1.5 g (ceftolozane 1 g + tazobactam 0.5 g) [FDA]."],
  moa: "Ceftolozane binds penicillin-binding proteins of P. aeruginosa (PBP1b, 1c, 3) and E. coli, blocking cell-wall synthesis; tazobactam irreversibly inhibits some β-lactamases [FDA].",
  pk: ["Removed by intermittent haemodialysis — about 66% ceftolozane and 56% tazobactam [FDA]."],
  ind: { adult: ["Complicated intra-abdominal infection (with metronidazole), complicated UTI including pyelonephritis, HAP/VAP — susceptible organisms [FDA]."], paed: ["Children from 32 weeks' gestational age [FDA]."] },
  adult: [["cIAI (4–14 days, with metronidazole) / cUTI (7 days)", "1.5 g IV over 1 hour every 8 hours [FDA]."], ["HAP/VAP (8–14 days)", "3 g IV over 1 hour every 8 hours [FDA]."], ["CrCl 30–50", "cIAI/cUTI 750 mg; HAP/VAP 1.5 g — every 8 h [FDA]."], ["CrCl 15–29", "cIAI/cUTI 375 mg; HAP/VAP 750 mg — every 8 h [FDA]."], ["Intermittent haemodialysis", "cIAI/cUTI: 750 mg load then 150 mg every 8 h; HAP/VAP: 2.25 g load then maintenance per label — after dialysis [FDA]."]],
  paed: { tiers: ["cIAI or cUTI: 30 mg/kg (max 1.5 g) every 8 h over 1 h [FDA].", "HAP/VAP, GA ≥ 32 weeks to < 2 years: 60 mg/kg (max 3 g) every 8 h over 2 h [FDA].", "HAP/VAP, 2 years and over: 75 mg/kg (max 3 g) every 8 h over 2 h [FDA].", "Renal impairment under 2 years: not recommended [FDA].", "Harriet Lane gives doses as ceftolozane: 20 mg/kg every 8 h (the same as 30 mg/kg of the combination); severe infection 40 mg/kg (max 2 g) — check which way the vial is labelled (Harriet Lane)"], transition: "Adult doses reached at 50 kg (cIAI/cUTI) or 40 kg (HAP/VAP).", calcNote: "mg/kg are total ZERBAXA (ceftolozane + tazobactam, 2:1); normal kidney function only." },
  adj: { renal: "Reduce for CrCl ≤ 50; lower cure rates in cIAI with CrCl 30–50 — check CrCl daily if changing; not established for CrCl < 15 without dialysis [FDA].", preg: "No adequate human data [UNVERIFIED-KNOWLEDGE]." },
  tox: { human: "Overdose: stop and give supportive care [FDA].", animal: NOLD, manage: "Haemodialysis removes most of the drug [FDA]." },
  contra: ["Serious hypersensitivity to ceftolozane/tazobactam, piperacillin/tazobactam or other β-lactams [FDA]."],
  ae: { common: ["cIAI/cUTI (≥ 5%): nausea, diarrhoea, headache, fever [FDA].", "HAP/VAP: raised transaminases, renal impairment, diarrhoea [FDA]."], serious: [ANAPH, CDAD] },
  monitor: ["Creatinine clearance daily when changing [FDA].", "Cultures and susceptibility [UNVERIFIED-KNOWLEDGE]."],
  local: RESERVE,
  calc: [PED("ceftolozane-tazobactam", "ciai", "cIAI/cUTI — 30 mg/kg every 8 h (max 1.5 g)", 0, 216, 30, 8, 1500, ["Total ZERBAXA dose (2:1)", "GA ≥ 32 weeks", "Normal renal function"]), PED("ceftolozane-tazobactam", "hap2", "HAP/VAP 2–18 years — 75 mg/kg every 8 h (max 3 g)", 24, 216, 75, 8, 3000, ["Total ZERBAXA dose (2:1)", "Infuse over 2 h"])],
  sources: [["Harriet Lane", "The Harriet Lane Handbook, 23rd ed. (Johns Hopkins Hospital; Elsevier 2023) — Chapter 30 Formulary and Chapter 31 Drugs in Kidney Failure; children's doses checked Dec 2026", ""], FDA("ZERBAXA (ceftolozane and tazobactam) for injection — Merck Sharp & Dohme", "70ac1d90-eff3-4f0b-9f46-5846c571b32f", "2026-05-12"), NEML_SRC],
  dose: { tagline: "Reserve anti-pseudomonal cephalosporin/β-lactamase inhibitor — 1.5 g every 8 h (3 g for pneumonia); reduce below CrCl 50.",
    adult: [{ ind: "cIAI / cUTI", text: "1.5 g IV over 1 h every 8 h." }, { ind: "HAP / VAP", text: "3 g IV over 1 h every 8 h." }],
    child: [{ ind: "cIAI / cUTI", text: "30 mg/kg (max 1.5 g) every 8 h.", calc: ["ciai"] }, { ind: "HAP/VAP 2 years and over", text: "75 mg/kg (max 3 g) every 8 h over 2 h.", calc: ["hap2"] }, { ind: "HAP/VAP under 2 years", text: "60 mg/kg (max 3 g) every 8 h over 2 h." }, { ind: "Dose units (Harriet Lane)", text: "HL doses as ceftolozane: 20 mg/kg = 30 mg/kg combined (Harriet Lane)." }] }
});

FDB_M("imipenem-cilastatin-relebactam", {
  inn: "Imipenem + cilastatin + relebactam (RECARBRIO)", atc: "J01DH", cls: "Carbapenem + dehydropeptidase inhibitor + β-lactamase inhibitor", risk: "Moderate",
  linked: ["imipenem-cilastatin", "meropenem-vaborbactam", "ceftazidime-avibactam", "valproic-acid", "ganciclovir"],
  forms: ["Powder for injection, vial 1.25 g (imipenem 500 mg + cilastatin 500 mg + relebactam 250 mg) [FDA]."],
  moa: "Imipenem inhibits cell-wall synthesis; cilastatin blocks its renal breakdown; relebactam inhibits class A and C β-lactamases including KPC [UNVERIFIED-KNOWLEDGE].",
  pk: ["All three components removed by haemodialysis [FDA]."],
  ind: { adult: ["HAP/VAP; complicated UTI and complicated intra-abdominal infection where there are limited or no alternatives — susceptible Gram-negatives [FDA]."], paed: ["Children weighing at least 2 kg [FDA]."] },
  adult: [["CrCl ≥ 90", "1.25 g IV over 30 min every 6 hours [FDA]."], ["CrCl 60–89", "1 g every 6 h [FDA]."], ["CrCl 30–59", "0.75 g every 6 h [FDA]."], ["CrCl 15–29", "0.5 g every 6 h [FDA]."], ["Haemodialysis", "Time doses after dialysis per label [FDA]."]],
  paed: { tiers: ["Birth (≥ 37 weeks PMA) to < 3 months, ≥ 2 kg: 37.5 mg/kg every 8 h over 60 min [FDA].", "3 months to < 18 years, < 30 kg: 37.5 mg/kg every 6 h over 60 min [FDA].", "3 months to < 18 years, ≥ 30 kg: 1.25 g every 6 h [FDA].", "Under 30 kg with renal impairment: not established [FDA]."], transition: "Adult dose from 30 kg.", calcNote: "mg/kg is total RECARBRIO (imipenem 15 + cilastatin 15 + relebactam 7.5 mg/kg)." },
  adj: { renal: "Reduce dose by CrCl in adults and children ≥ 30 kg [FDA].", preg: "No adequate human data [UNVERIFIED-KNOWLEDGE].", other: "Avoid with ganciclovir (seizures) and with valproate [FDA]." },
  tox: { human: "Overdose: stop, treat symptoms [FDA].", animal: NOLD, manage: "Supportive care; all components dialysable [FDA]." },
  contra: ["Severe hypersensitivity (e.g. anaphylaxis) to any component [FDA]."],
  ae: { common: ["HAP/VAP: anaemia 10.5%, diarrhoea 7.9%, constipation 4.1%, fever 4.1% [FDA]."], serious: [ANAPH, "Seizures and CNS effects (imipenem) [FDA]", VALP, CDAD] },
  monitor: ["Creatinine clearance [FDA].", "Neurological status (tremor, myoclonus) [FDA]."],
  local: RESERVE,
  calc: [PED("imipenem-cilastatin-relebactam", "ch3m", "3 months–18 years, < 30 kg — 37.5 mg/kg every 6 h", 3, 216, 37.5, 6, 1250, ["Total RECARBRIO dose", "Under 30 kg only", "Normal renal function"])],
  sources: [FDA("RECARBRIO (imipenem, cilastatin, relebactam) for injection — Merck Sharp & Dohme", "be32f468-738b-40df-a425-591e12f65159", "2025-12-09"), NEML_SRC],
  dose: { tagline: "Reserve carbapenem + relebactam — 1.25 g IV every 6 h (adjust for CrCl); no valproate or ganciclovir.",
    adult: [{ ind: "HAP/VAP, cUTI, cIAI", text: "1.25 g IV over 30 min every 6 h (CrCl ≥ 90)." }],
    child: [{ ind: "3 months+, < 30 kg", text: "37.5 mg/kg every 6 h.", calc: ["ch3m"] }, { ind: "Under 3 months, ≥ 2 kg", text: "37.5 mg/kg every 8 h." }, { ind: "30 kg and over", text: "1.25 g every 6 h." }] }
});

FDB_M("meropenem-vaborbactam", {
  inn: "Meropenem + vaborbactam (VABOMERE)", atc: "J01DH", cls: "Carbapenem + boronic-acid β-lactamase inhibitor", risk: "Moderate",
  linked: ["meropenem", "imipenem-cilastatin-relebactam", "ceftazidime-avibactam", "valproic-acid"],
  forms: ["Powder for injection, vial 2 g (meropenem 1 g + vaborbactam 1 g) [FDA]."],
  moa: "Meropenem inhibits cell-wall synthesis; vaborbactam (no antibacterial activity itself) protects it from serine β-lactamases such as KPC [FDA].",
  pk: ["Both removed by haemodialysis; give renally adjusted doses after dialysis [FDA]."],
  ind: { adult: ["Complicated UTI including pyelonephritis in adults 18 and over [FDA]."], paed: ["Under 18 years: not established [FDA]."] },
  adult: [["eGFR ≥ 50", "4 g (2 g + 2 g) IV over 3 hours every 8 hours, up to 14 days [FDA]."], ["eGFR 30–49", "2 g every 8 h [FDA]."], ["eGFR 15–29", "2 g every 12 h [FDA]."], ["eGFR < 15", "1 g every 12 h [FDA]."]],
  paed: { tiers: ["Not established [FDA]."], transition: "Adults only.", calcNote: "Adults only — no calculator." },
  adj: { renal: "Reduce for eGFR < 50 as above [FDA].", preg: "No adequate human data [UNVERIFIED-KNOWLEDGE].", other: "May reduce hormonal contraceptive effect — use non-hormonal or extra method; avoid valproate [FDA]." },
  tox: { human: "Overdose: stop and give supportive care [FDA].", animal: NOLD, manage: "Haemodialysis removes both [FDA]." },
  contra: ["Hypersensitivity to meropenem, vaborbactam or other carbapenems; anaphylaxis to any β-lactam [FDA]."],
  ae: { common: ["Headache, phlebitis/infusion-site reactions, diarrhoea (≥ 3%) [FDA]."], serious: [ANAPH, "Seizures and CNS effects [FDA]", "Rhabdomyolysis [FDA]", VALP, CDAD] },
  monitor: ["eGFR [FDA].", "Cultures and susceptibility [UNVERIFIED-KNOWLEDGE]."],
  local: RESERVE,
  calc: [],
  sources: [FDA("VABOMERE (meropenem and vaborbactam) for injection — Melinta Therapeutics", "e237fd0f-3050-42a3-b43e-b6fb4824e93d", "2026-02-27"), NEML_SRC],
  dose: { tagline: "Reserve carbapenem + vaborbactam for complicated UTI — 4 g IV over 3 h every 8 h; reduce for eGFR < 50.",
    adult: [{ ind: "Complicated UTI", text: "4 g IV over 3 h every 8 h (up to 14 days)." }],
    child: [{ ind: "Children", text: "Not established." }] }
});

FDB_M("sulbactam-durlobactam", {
  inn: "Sulbactam + durlobactam (XACDURO)", atc: "J01CG", cls: "β-lactam/β-lactamase-inhibitor co-pack targeted at Acinetobacter baumannii", risk: "Moderate",
  linked: ["sulbactam", "imipenem-cilastatin", "colistin", "probenecid"],
  forms: ["Co-pack: sulbactam 1 g vial + two durlobactam 0.5 g vials [FDA]."],
  moa: "Sulbactam inhibits A. baumannii PBP1 and PBP3; durlobactam, a non-β-lactam inhibitor with no activity alone, protects sulbactam from serine β-lactamases [FDA].",
  pk: ["Both removed by haemodialysis — dose after dialysis [FDA]."],
  ind: { adult: ["HAP/VAP caused by susceptible Acinetobacter baumannii-calcoaceticus complex, adults 18 and over [FDA].", "Not for other pathogens [FDA]."], paed: ["Not established [FDA]."] },
  adult: [["CrCl 45–129", "Sulbactam 1 g + durlobactam 1 g IV over 3 hours every 6 hours, 7–14 days [FDA]."], ["CrCl ≥ 130", "Every 4 h [FDA]."], ["CrCl 30–44", "Every 8 h [FDA]."], ["CrCl 15–29", "Every 12 h [FDA]."], ["CrCl < 15", "Every 12 h for the first 3 doses, then every 24 h; after dialysis [FDA]."]],
  paed: { tiers: ["Not established [FDA]."], transition: "Adults only.", calcNote: "Adults only — no calculator." },
  adj: { renal: "Interval set by CrCl as above (augmented clearance needs every 4 h) [FDA].", other: "OAT1 inhibitors such as probenecid not recommended [FDA]." },
  tox: { human: "No overdose data; high CSF β-lactam levels can cause convulsions [FDA].", animal: NOLD, manage: "Supportive care; dialysable [FDA]." },
  contra: ["Severe hypersensitivity to sulbactam, durlobactam or other β-lactams [FDA]."],
  ae: { common: ["> 10%: liver test abnormalities, diarrhoea, anaemia, hypokalaemia [FDA]."], serious: [ANAPH, CDAD] },
  monitor: ["Creatinine clearance (dose interval) [FDA].", "Liver tests, potassium, haemoglobin [UNVERIFIED-KNOWLEDGE]."],
  local: RESERVE,
  calc: [],
  sources: [FDA("XACDURO (sulbactam for injection; durlobactam for injection) co-packaged — La Jolla/Innoviva", "c0167aec-a89d-4e96-afe5-2ccf3e89fe72", "2025-11-26"), NEML_SRC],
  dose: { tagline: "Reserve antibiotic for Acinetobacter baumannii pneumonia — 1 g + 1 g IV over 3 h every 6 h; interval by CrCl.",
    adult: [{ ind: "A. baumannii HAP/VAP", text: "1 g + 1 g IV over 3 h every 6 h (CrCl 45–129)." }],
    child: [{ ind: "Children", text: "Not established." }] }
});

FDB_M("aztreonam-avibactam", {
  inn: "Aztreonam + avibactam (EMBLAVEO)", atc: "J01DF", cls: "Monobactam + diazabicyclooctane β-lactamase inhibitor", risk: "Moderate",
  linked: ["aztreonam", "ceftazidime-avibactam", "metronidazole", "probenecid"],
  forms: ["Powder for injection, vial 2 g (aztreonam 1.5 g + avibactam 0.5 g) [FDA]."],
  moa: "Aztreonam resists metallo-β-lactamases; avibactam protects it from serine β-lactamases that would otherwise destroy it [UNVERIFIED-KNOWLEDGE].",
  pk: ["Partially removed by haemodialysis [FDA]."],
  ind: { adult: ["Complicated intra-abdominal infection with metronidazole, adults 18 and over with limited or no alternatives [FDA]."], paed: ["Not established [FDA]."] },
  adult: [["CrCl > 50", "Load 2.67 g, then 2 g IV over 3 h every 6 h [FDA]."], ["CrCl > 30–50", "Load 2.67 g, then 1 g every 6 h [FDA]."], ["CrCl > 15–30", "Load 1.8 g, then 0.9 g every 8 h [FDA]."], ["CrCl ≤ 15 or haemodialysis", "Load 1.33 g, then 0.9 g every 12 h [FDA]."]],
  paed: { tiers: ["Not established [FDA]."], transition: "Adults only.", calcNote: "Adults only — no calculator." },
  adj: { renal: "Load then maintenance by CrCl as above [FDA].", other: "OAT1/3 inhibitors such as probenecid not recommended [FDA]." },
  tox: { human: "No overdose data [FDA].", animal: NOLD, manage: "Supportive care; partially dialysable [FDA]." },
  contra: ["Hypersensitivity to aztreonam or avibactam [FDA]."],
  ae: { common: ["> 5%: hepatic reactions, anaemia, diarrhoea, hypokalaemia, fever [FDA]."], serious: ["Hypersensitivity — rash, flushing, bronchospasm [FDA]", "Toxic epidermal necrolysis (aztreonam, bone-marrow transplant patients) [FDA]", "Raised transaminases [FDA]", CDAD] },
  monitor: ["Liver tests [FDA].", "Creatinine clearance [FDA]."],
  local: RESERVE,
  calc: [],
  sources: [FDA("EMBLAVEO (aztreonam and avibactam) for injection — AbbVie", "be1a6c99-d4b3-46d7-9e99-6e5f9fab556a", "2026-06-24"), NEML_SRC],
  dose: { tagline: "Reserve monobactam/avibactam for resistant cIAI (incl. metallo-β-lactamase producers) — loading dose then 2 g every 6 h over 3 h.",
    adult: [{ ind: "cIAI (with metronidazole)", text: "2.67 g load, then 2 g IV over 3 h every 6 h (CrCl > 50)." }],
    child: [{ ind: "Children", text: "Not established." }] }
});
})();
