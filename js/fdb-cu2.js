/* Clinical Disease Guide — Drug monograph database, batch CU-2 (9 Dec 2026).
   Commonly used medicines in South Asia that were missing from the A–Z.
   US labels where one exists (chlorphenamine OTC, prochlorperazine, bisacodyl OTC); otherwise the UK SmPC from the
   electronic medicines compendium (saved in _work/research/smpc/, read with _work/tools/smpc.js):
   chlorphenamine (Piriton — child doses), hyoscine butylbromide (Buscopan), domperidone (Epzit), mebeverine (Colofac),
   ispaghula (Fybogel), etoricoxib (Arcoxia), aceclofenac (Preservex).
   Same rules as js/fdb-a2.js. Uses FDB_M from js/fdb-a2.js (must load after it).
   Boxed text "@LABEL" is filled from the saved FDA label by _work/tools/fdb-boxed-fill.js. */
(function () { // CU-2 scope
const NEML_SRC = ["BT-NEML", "National Essential Medicines List 2025 — Ministry of Health, Bhutan", ""];
const notBT = { neml: "Not on the Bhutan NEML 2025 [BT-NEML].", strengths: "Not available through the Bhutan formulary.", stg: "Not in Bhutan STG 2024 [BT-STG]." };
const LD = "Animal LD50: Not established in primary source. [NEP]";
const ADULT = { min_age_months: 216, max_age_months: null, min_weight_kg: null, max_weight_kg: null };
const pop = (a, b, w1, w2) => ({ min_age_months: a, max_age_months: b, min_weight_kg: w1, max_weight_kg: w2 });

FDB_M("chlorphenamine", {
  inn: "Chlorphenamine (chlorpheniramine)", atc: "R06AB04", cls: "First-generation (sedating) antihistamine",
  linked: [],
  forms: ["Tablets 4 mg [FDA] [UK-SmPC]; syrup 2 mg/5 mL [UK-SmPC]; injection 10 mg/mL [UNVERIFIED-KNOWLEDGE]."],
  moa: "H1-receptor antagonist with anticholinergic effects [UNVERIFIED-KNOWLEDGE].",
  pk: ["Doses at least 4 hours apart [UK-SmPC]."],
  ind: { adult: ["Allergic rhinitis, urticaria, angioedema, food and drug reactions, insect bites; itch of chickenpox [UK-SmPC] [FDA]."], paed: ["From 1 year (syrup); tablets from 6 years [UK-SmPC]."] },
  adult: [["Allergy", "4 mg every 4–6 h; maximum 24 mg in 24 h [FDA] [UK-SmPC]."], ["Elderly", "Consider a maximum of 12 mg in 24 h (more anticholinergic effects) [UK-SmPC]."]],
  paed: { tiers: ["1–2 years: 1 mg (2.5 mL syrup) twice daily; max 2 mg/day [UK-SmPC].", "2–6 years: 1 mg every 4–6 h; max 6 mg/day [UK-SmPC].", "6–12 years: 2 mg every 4–6 h; max 12 mg/day [UK-SmPC].", "Under 1 year: not recommended [UK-SmPC].", "Under 12 years: 0.35 mg/kg/day in 4–6 doses. Harriet Lane gives no dose under 2 years (Harriet Lane)"], transition: "12 years: adult dose.", calcNote: "Use the 2 mg/5 mL syrup in small children." },
  adj: { renal: "Seek advice before use; no dose given [UK-SmPC].", hepatic: "Seek advice before use; no dose given [UK-SmPC].", pregnancy: "Avoid unless needed; third-trimester use may affect the newborn [UNVERIFIED-KNOWLEDGE].", other: "Causes drowsiness — no driving; avoid alcohol [UK-SmPC] [UNVERIFIED-KNOWLEDGE]." },
  tox: { human: "Anticholinergic toxicity: sedation, CNS excitation, seizures, dilated pupils, urinary retention, tachycardia; children can have hallucinations and convulsions [BT-STG] [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "Supportive; treat as anticholinergic poisoning [BT-STG]." },
  contra: ["Hypersensitivity to antihistamines [UK-SmPC].", "MAOI treatment within the last 14 days [UK-SmPC]."],
  ae: { common: ["Sedation and somnolence (very common); poor attention, dizziness, headache, blurred vision, nausea, dry mouth [UK-SmPC]."], serious: ["Anaphylaxis and angioedema [UK-SmPC]", "Paradoxical excitation in children; confusion in the elderly [UK-SmPC]", "Urinary retention [UK-SmPC]", "Haemolytic anaemia, blood dyscrasias [UK-SmPC]"] },
  monitor: ["Sedation; urinary retention in older men [UNVERIFIED-KNOWLEDGE]."],
  local: { neml: "Not on the Bhutan NEML 2025 (cetirizine, hydroxyzine and promethazine are) [BT-NEML].", strengths: "Not available through the Bhutan formulary.", stg: "Bhutan STG 2024 lists it as a cause of anticholinergic poisoning [BT-STG]." },
  calc: [
    { drug: "chlorphenamine", indication_id: "adult", label: "Allergy — 12 years and older", route: "PO", population: pop(144, null, null, null),
      basis: "fixed", dose: { value: 4, unit: "mg", per: "dose" }, interval_h: 6, caps: { max_single: 4, max_daily: 24, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "tab", strength: 4, unit: "mg/tab" }, { form: "syrup", strength: 2, unit: "mg/5mL" }], rounding: "Whole tablets or 10 mL", flags: ["Every 4–6 h (at least 4 h apart); max 24 mg/day", "Elderly: consider max 12 mg/day"], sources: ["FDA", "UK-SmPC"] },
    { drug: "chlorphenamine", indication_id: "c6_12", label: "Allergy — 6 to 12 years", route: "PO", population: pop(72, 144, null, null),
      basis: "fixed", dose: { value: 2, unit: "mg", per: "dose" }, interval_h: 6, caps: { max_single: 2, max_daily: 12, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "syrup", strength: 2, unit: "mg/5mL" }, { form: "tab", strength: 4, unit: "mg/tab" }], rounding: "5 mL or half a tablet", flags: ["Every 4–6 h; max 12 mg/day"], sources: ["UK-SmPC"] },
    { drug: "chlorphenamine", indication_id: "c2_6", label: "Allergy — 2 to 6 years", route: "PO", population: pop(24, 72, null, null),
      basis: "fixed", dose: { value: 1, unit: "mg", per: "dose" }, interval_h: 6, caps: { max_single: 1, max_daily: 6, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "syrup", strength: 2, unit: "mg/5mL" }], rounding: "0.5 mL", flags: ["Every 4–6 h; max 6 mg/day", "Syrup only"], sources: ["UK-SmPC"] },
    { drug: "chlorphenamine", indication_id: "c1_2", label: "Allergy — 1 to 2 years", route: "PO", population: pop(12, 24, null, null),
      basis: "fixed", dose: { value: 1, unit: "mg", per: "dose" }, interval_h: 12, caps: { max_single: 1, max_daily: 2, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "syrup", strength: 2, unit: "mg/5mL" }], rounding: "0.5 mL", flags: ["Twice daily only; max 2 mg/day", "Not under 1 year"], sources: ["UK-SmPC"] }
  ],
  sources: [["Harriet Lane", "The Harriet Lane Handbook, 23rd ed. (Johns Hopkins Hospital; Elsevier 2023) — Chapter 30 Formulary and Chapter 31 Drugs in Kidney Failure; children's doses checked Dec 2026", ""], ["FDA", "Chlorpheniramine maleate 4 mg tablets (OTC, monograph M012) — SPRINSOL, Fortune Pharmacal, label effective 2026-09-17", "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=01a1a91e-04ba-4526-8946-10483932b30c"],
    ["UK-SmPC", "Piriton Syrup — SmPC, Haleon, revised 14 Apr 2023 (electronic medicines compendium)", "https://www.medicines.org.uk/emc/product/3928/smpc"],
    ["UK-SmPC", "Piriton Allergy Tablets 4 mg — SmPC, Haleon, revised 14 Apr 2023 (electronic medicines compendium)", "https://www.medicines.org.uk/emc/product/3927/smpc"],
    ["BT-STG", "Standard Treatment Guidelines 2024 — Ministry of Health, Bhutan (anticholinergic poisoning)", ""], NEML_SRC],
  dose: { tagline: "Sedating antihistamine for allergy and itch; from 1 year as syrup.", adult: [{ ind: "Allergy, itch", text: "4 mg every 4–6 h (max 24 mg/day).", calc: ["adult"] }],
    child: [{ ind: "6–12 years", text: "2 mg every 4–6 h (max 12 mg/day).", calc: ["c6_12"] }, { ind: "2–6 years", text: "1 mg every 4–6 h (max 6 mg/day).", calc: ["c2_6"] }, { ind: "1–2 years", text: "1 mg twice daily.", calc: ["c1_2"] }, { ind: "Weight-based (Harriet Lane)", text: "0.35 mg/kg/day in 4–6 doses; no HL dose under 2 years (Harriet Lane)." }] }
});

FDB_M("butylscopolamine", {
  inn: "Hyoscine butylbromide (butylscopolamine)", atc: "A03BB01", cls: "Peripheral antimuscarinic antispasmodic",
  linked: [],
  forms: ["Tablets 10 mg [UK-SmPC]; injection 20 mg/mL [UK-SmPC]."],
  moa: "Quaternary antimuscarinic: relaxes gut and urinary smooth muscle; does not enter the brain [UNVERIFIED-KNOWLEDGE].",
  pk: ["Poor oral absorption; acts mainly locally [UNVERIFIED-KNOWLEDGE]."],
  ind: { adult: ["Spasm of the gut or urinary tract; irritable bowel syndrome (tablets) [UK-SmPC].", "Acute spasm such as renal or biliary colic; to reduce spasm in radiology and endoscopy (injection) [UK-SmPC]."], paed: ["Tablets from 6 years; injection not recommended in children [UK-SmPC]."] },
  adult: [["Spasm (tablets)", "20 mg four times daily [UK-SmPC]."], ["Irritable bowel syndrome", "Start 10 mg three times daily; up to 20 mg four times daily [UK-SmPC]."], ["Acute colic (injection)", "20 mg IM or slow IV; repeat after 30 minutes if needed; max 100 mg/day [UK-SmPC]."]],
  paed: { tiers: ["6–12 years: 10 mg three times daily (tablets) [UK-SmPC].", "Injection: not recommended in children [UK-SmPC]."], transition: "12 years: adult tablets.", calcNote: "Fixed doses." },
  adj: { renal: "No dose adjustment given [UK-SmPC].", other: "IV: slow — marked hypotension and shock can occur; have emergency equipment ready; caution in heart disease [UK-SmPC]. Not for continuous use without finding the cause of the pain [UK-SmPC]." },
  tox: { human: "Anticholinergic signs: urinary retention, dry mouth, flushing, tachycardia, visual blurring [UK-SmPC].", animal: LD, manage: "Parasympathomimetics; catheterise for retention; supportive care [UK-SmPC]." },
  contra: ["Hypersensitivity; myasthenia gravis; mechanical GI stenosis; paralytic or obstructive ileus; megacolon; narrow-angle glaucoma [UK-SmPC].", "Injection also: prostatic hypertrophy with urinary retention, tachycardia; no IM injection in patients on anticoagulants [UK-SmPC]."],
  ae: { common: ["Dry mouth, constipation, tachycardia, dizziness, blurred accommodation (injection) [UK-SmPC]."], serious: ["Anaphylactic shock, sometimes fatal [UK-SmPC]", "Hypotension and shock after IV injection [UK-SmPC]", "Raised intraocular pressure [UK-SmPC]"] },
  monitor: ["Heart rate and BP after injection [UK-SmPC]."],
  local: notBT,
  calc: [
    { drug: "butylscopolamine", indication_id: "tab", label: "Spasm — adult tablets", route: "PO", population: pop(144, null, null, null),
      basis: "fixed", dose: { value: 20, unit: "mg", per: "dose" }, interval_h: 6, caps: { max_single: 20, max_daily: 80, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "tab", strength: 10, unit: "mg/tab", whole: true }], rounding: "Whole tablets", flags: ["IBS: start 10 mg three times daily", "Swallow whole"], sources: ["UK-SmPC"] },
    { drug: "butylscopolamine", indication_id: "child", label: "Spasm — 6 to 12 years, tablets", route: "PO", population: pop(72, 144, null, null),
      basis: "fixed", dose: { value: 10, unit: "mg", per: "dose" }, interval_h: 8, caps: { max_single: 10, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "tab", strength: 10, unit: "mg/tab", whole: true }], rounding: "Whole tablets", flags: [], sources: ["UK-SmPC"] },
    { drug: "butylscopolamine", indication_id: "inj", label: "Acute colic — adult injection", route: "IM/IV", population: ADULT,
      basis: "fixed", dose: { value: 20, unit: "mg", per: "dose" }, interval_h: null, divided_doses: 1, caps: { max_single: 20, max_daily: 100, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "inj", strength: 20, unit: "mg/mL" }], rounding: "0.1 mL", flags: ["May repeat after 30 minutes; max 100 mg/day", "IV slowly — risk of hypotension and shock"], sources: ["UK-SmPC"] }
  ],
  sources: [["UK-SmPC", "Buscopan 10 mg Tablets — SmPC, Opella Healthcare, revised 22 Sep 2025 (electronic medicines compendium)", "https://www.medicines.org.uk/emc/product/1775/smpc"],
    ["UK-SmPC", "Buscopan Ampoules 20 mg/mL — SmPC, Opella Healthcare, revised 11 Dec 2025 (electronic medicines compendium)", "https://www.medicines.org.uk/emc/product/890/smpc"], NEML_SRC],
  dose: { tagline: "Antispasmodic for colic and IBS (Buscopan) — not the travel-sickness hyoscine.", adult: [{ ind: "Gut or urinary spasm", text: "20 mg four times daily (IBS: start 10 mg three times daily).", calc: ["tab"] }, { ind: "Renal or biliary colic", text: "20 mg IM/slow IV; repeat after 30 min; max 100 mg/day.", calc: ["inj"] }],
    child: [{ ind: "6–12 years", text: "10 mg three times daily (tablets).", calc: ["child"] }] }
});

FDB_M("domperidone", {
  inn: "Domperidone", atc: "A03FA03", cls: "Peripheral dopamine D2 antagonist (antiemetic, prokinetic)",
  linked: [],
  forms: ["Tablets and orodispersible tablets 10 mg [UK-SmPC]; oral suspension 1 mg/mL [UNVERIFIED-KNOWLEDGE]."],
  moa: "Blocks dopamine receptors in the chemoreceptor trigger zone and gut; hardly crosses the blood–brain barrier [UNVERIFIED-KNOWLEDGE].",
  pk: ["Take before meals; metabolised by CYP3A4 [UK-SmPC]."],
  ind: { adult: ["Relief of nausea and vomiting [UK-SmPC]."], paed: ["12 years and older weighing 35 kg or more [UK-SmPC]."] },
  adult: [["Nausea and vomiting", "10 mg up to three times daily; maximum 30 mg/day; usually no longer than 1 week [UK-SmPC]."], ["Severe kidney impairment", "Creatinine over 0.6 mmol/L: give once or twice daily and consider a lower dose [UK-SmPC]."]],
  paed: { tiers: ["12 years and older and ≥ 35 kg: adult dose [UK-SmPC].", "Under 12 years or under 35 kg: efficacy not established for these tablets [UK-SmPC]."], transition: "Adult dose from 12 years and 35 kg.", calcNote: "Fixed dose." },
  adj: { renal: "Severe impairment: reduce frequency to once or twice daily [UK-SmPC].", hepatic: "Contraindicated in moderate or severe impairment [UK-SmPC].", pregnancy: "Only if justified [UK-SmPC].", other: "Heart risk (QT, ventricular arrhythmia, sudden death) is higher over 60 years, above 30 mg/day, and with QT-prolonging drugs or CYP3A4 inhibitors [UK-SmPC]." },
  tox: { human: "Agitation, drowsiness, extrapyramidal reactions, especially in children [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "Supportive; ECG for QT; anticholinergic for dystonia [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Hypersensitivity; phaeochromocytoma; prolactinoma; GI bleeding, obstruction or perforation [UK-SmPC].", "Moderate or severe liver impairment [UK-SmPC].", "Known QTc prolongation, significant electrolyte disturbance or heart disease such as heart failure [UK-SmPC].", "With QT-prolonging drugs (except apomorphine) or potent CYP3A4 inhibitors [UK-SmPC]."],
  ae: { common: ["Dry mouth [UNVERIFIED-KNOWLEDGE]."], serious: ["QT prolongation, torsades de pointes, ventricular arrhythmia, sudden cardiac death [UK-SmPC]", "Extrapyramidal disorder, oculogyric crisis, convulsion [UK-SmPC]", "Anaphylaxis [UK-SmPC]", "Raised prolactin: galactorrhoea, gynaecomastia [UNVERIFIED-KNOWLEDGE]"] },
  monitor: ["ECG if heart risk factors; stop if palpitations or syncope [UNVERIFIED-KNOWLEDGE]."],
  local: notBT,
  calc: [
    { drug: "domperidone", indication_id: "nv", label: "Nausea and vomiting — 12 years and older, 35 kg and over", route: "PO", population: pop(144, null, 35, null),
      basis: "fixed", dose: { value: 10, unit: "mg", per: "dose" }, interval_h: 8, caps: { max_single: 10, max_daily: 30, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "tab", strength: 10, unit: "mg/tab" }], rounding: "Whole tablets",
      renal_note: "Severe kidney impairment (creatinine over 0.6 mmol/L): once or twice daily only [UK-SmPC]", flags: ["Max 30 mg/day; usually no more than 1 week", "Before meals", "Not with QT-prolonging drugs or strong CYP3A4 inhibitors (e.g. clarithromycin, ketoconazole)"], sources: ["UK-SmPC"] }
  ],
  sources: [["UK-SmPC", "Epzit 10 mg orodispersible tablet (domperidone) — SmPC, revised 31 Mar 2026 (electronic medicines compendium)", "https://www.medicines.org.uk/emc/product/101741/smpc"], NEML_SRC],
  dose: { tagline: "Antiemetic — lowest dose, shortest time; heart-rhythm risk.", adult: [{ ind: "Nausea and vomiting", text: "10 mg up to 3 times daily; max 30 mg/day, usually ≤ 1 week.", calc: ["nv"] }],
    child: [{ ind: "12 years+ and ≥ 35 kg", text: "Adult dose.", calc: ["nv"] }, { ind: "Younger or lighter", text: "Not established for tablets." }] }
});

FDB_M("prochlorperazine", {
  inn: "Prochlorperazine", atc: "N05AB04", cls: "Phenothiazine antiemetic and antipsychotic",
  linked: [],
  forms: ["Tablets 5, 10 mg (maleate) [FDA]; injection 5 mg/mL (edisylate) [FDA]."],
  moa: "Dopamine D2 antagonist (chemoreceptor trigger zone) [UNVERIFIED-KNOWLEDGE].",
  pk: ["IM effect may last up to 12 hours [FDA]."],
  ind: { adult: ["Severe nausea and vomiting; schizophrenia; short-term non-psychotic anxiety (max 20 mg/day, 12 weeks) [FDA]."], paed: ["Severe nausea and vomiting from 2 years and 9 kg (20 lb) [FDA]."] },
  adult: [
    ["Nausea and vomiting — oral", "5–10 mg three or four times daily; above 40 mg/day only in resistant cases [FDA]."],
    ["Nausea and vomiting — IM", "5–10 mg deep IM; repeat every 3–4 h if needed; max 40 mg/day [FDA]."],
    ["Nausea and vomiting — IV", "2.5–10 mg by slow injection or infusion (not over 5 mg/min, no bolus); max 10 mg per dose, 40 mg/day [FDA]."],
    ["Schizophrenia", "5–10 mg three or four times daily; severe illness 100–150 mg/day [FDA]."]
  ],
  paed: { tiers: ["Oral, by weight: 9–13 kg 2.5 mg once or twice daily (max 7.5 mg/day); 14–17 kg 2.5 mg 2–3 times daily (max 10 mg/day); 18–38 kg 2.5 mg three times or 5 mg twice daily (max 15 mg/day) [FDA].", "Under 2 years or 9 kg: do not use [FDA].", "0.4 mg/kg/day in 3–4 doses as needed, maximum 10 mg per dose (Harriet Lane)"], transition: "Adult dosing above 38 kg.", calcNote: "Weight bands from the label (20–29, 30–39, 40–85 lb)." },
  adj: { renal: "No dose given [NEP].", hepatic: "Cholestatic jaundice reported — stop if liver tests become abnormal [FDA].", other: "Elderly: lower doses, watch for hypotension and movement reactions [FDA]. Children are prone to dystonia, especially when ill or dehydrated [FDA]." },
  tox: { human: "Extrapyramidal reactions, CNS depression, hypotension, seizures, arrhythmia [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "Supportive; diphenhydramine or benztropine for dystonia [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Hypersensitivity to phenothiazines [FDA].", "Coma or large amounts of CNS depressants [FDA].", "Paediatric surgery; children under 2 years or 9 kg [FDA]."],
  ae: { common: ["Drowsiness, dizziness, amenorrhoea, blurred vision, skin reactions, hypotension [FDA]."], serious: ["Neuroleptic malignant syndrome [FDA]", "Tardive dyskinesia [FDA]", "Acute dystonia, akathisia [FDA]", "Cholestatic jaundice [FDA]"] },
  monitor: ["Movement disorders, BP, temperature [UNVERIFIED-KNOWLEDGE]."],
  local: notBT,
  calc: [
    { drug: "prochlorperazine", indication_id: "po", label: "Nausea and vomiting — adult oral", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 5, unit: "mg", per: "dose", value_max: 10 }, interval_h: 8, caps: { max_daily: 40, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "tab", strength: 5, unit: "mg/tab" }, { form: "tab", strength: 10, unit: "mg/tab" }], rounding: "Whole tablets", flags: ["3–4 times daily", "Above 40 mg/day only in resistant cases"], sources: ["FDA"] },
    { drug: "prochlorperazine", indication_id: "im", label: "Nausea and vomiting — adult IM", route: "IM", population: ADULT,
      basis: "fixed", dose: { value: 5, unit: "mg", per: "dose", value_max: 10 }, interval_h: null, divided_doses: 1, caps: { max_single: 10, max_daily: 40, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "inj", strength: 5, unit: "mg/mL" }], rounding: "0.1 mL", flags: ["Deep IM, upper outer buttock", "May repeat every 3–4 h; max 40 mg/day", "IV: 2.5–10 mg slowly (≤ 5 mg/min), no bolus"], sources: ["FDA"] },
    { drug: "prochlorperazine", indication_id: "child", label: "Severe nausea and vomiting — child 2 years+, by weight", route: "PO", population: pop(24, 216, 9.07, 38.6),
      basis: "band", bands: [{ min_weight_kg: 9.07, max_weight_kg: 13.61, text: "2.5 mg once or twice a day (max 7.5 mg/day)", daily: 7.5 }, { min_weight_kg: 13.61, max_weight_kg: 18.14, text: "2.5 mg 2 or 3 times a day (max 10 mg/day)", daily: 10 }, { min_weight_kg: 18.14, max_weight_kg: 38.6, text: "2.5 mg 3 times a day or 5 mg twice a day (max 15 mg/day)", daily: 15 }],
      dose: { value: 0, unit: "mg", per: "dose" }, interval_h: null, caps: {}, weight_basis: "actual", formulations: [{ form: "tab", strength: 5, unit: "mg/tab" }], renal: [], flags: ["More than 1 day is seldom needed", "Children are prone to dystonia"], sources: ["FDA"] }
  ],
  sources: [["Harriet Lane", "The Harriet Lane Handbook, 23rd ed. (Johns Hopkins Hospital; Elsevier 2023) — Chapter 30 Formulary and Chapter 31 Drugs in Kidney Failure; children's doses checked Dec 2026", ""], ["FDA", "Prochlorperazine maleate tablets — Direct_Rx (ANDA040268), label effective 2025-01-22", "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=02069e43-5245-20dc-e063-6294a90a9dcd"],
    ["FDA", "Prochlorperazine edisylate injection — Avet (ANDA204147), label effective 2024-12-06", "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=0338b221-db43-45c9-a829-d970fe6643ab"], NEML_SRC],
  dose: { tagline: "Phenothiazine antiemetic (tablet or IM); watch for dystonia.", boxedTitle: "Increased mortality in elderly patients with dementia-related psychosis", boxed: "Elderly patients with dementia-related psychosis treated with antipsychotic drugs are at an increased risk of death. Analyses of seventeen placebo-controlled trials (modal duration of 10 weeks), largely in patients taking atypical antipsychotic drugs, revealed a risk of death in drug-treated patients of between 1.6 to 1.7 times the risk of death in placebo-treated patients. Over the course of a typical 10-week controlled trial, the rate of death in drug-treated patients was about 4.5%, compared to a rate of about 2.6% in the placebo group. Although the causes of death were varied, most of the deaths appeared to be either cardiovascular (e.g., heart failure, sudden death) or infectious (e.g., pneumonia) in nature. Observational studies suggest that, similar to atypical antipsychotic drugs, treatment with conventional antipsychotic drugs may increase mortality. The extent to which the findings of increased mortality in observational studies may be attributed to the antipsychotic drug as opposed to some characteristic(s) of the patients is not clear. Prochlorperazine Edisylate Injection, USP is not approved for the treatment of patients with dementia-related psychosis. [FDA].",
    adult: [{ ind: "Nausea and vomiting — oral", text: "5–10 mg 3–4 times daily (max 40 mg/day).", calc: ["po"] }, { ind: "Nausea and vomiting — IM", text: "5–10 mg; repeat every 3–4 h (max 40 mg/day).", calc: ["im"] }],
    child: [{ ind: "Severe vomiting, 2 years+ and ≥ 9 kg", text: "2.5–5 mg by weight band.", calc: ["child"] }, { ind: "Weight-based (Harriet Lane)", text: "0.4 mg/kg/day in 3–4 doses; max 10 mg per dose (Harriet Lane)." }] }
});

FDB_M("mebeverine", {
  inn: "Mebeverine", atc: "A03AA04", cls: "Musculotropic antispasmodic",
  linked: [],
  forms: ["Tablets 135 mg [UK-SmPC]; modified-release capsules 200 mg [UNVERIFIED-KNOWLEDGE]."],
  moa: "Direct relaxant of gut smooth muscle [UNVERIFIED-KNOWLEDGE].",
  pk: ["Take 20 minutes before meals; swallow with water, do not chew [UK-SmPC]."],
  ind: { adult: ["Irritable bowel syndrome and related conditions: colicky pain and cramps, non-specific diarrhoea, flatulence [UK-SmPC]."], paed: ["Not recommended under 18 years [UK-SmPC]."] },
  adult: [["Irritable bowel syndrome", "135 mg three times daily, 20 minutes before meals; reduce gradually after some weeks of good effect [UK-SmPC]."]],
  paed: { tiers: ["Not recommended under 18 years [UK-SmPC]."], transition: "Adults.", calcNote: "Fixed dose." },
  adj: { renal: "No adjustment needed [UK-SmPC].", hepatic: "No adjustment needed [UK-SmPC]." },
  tox: { human: "CNS excitability possible [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "Supportive." },
  contra: ["Hypersensitivity [UK-SmPC]."],
  ae: { common: ["None listed as common [UK-SmPC]."], serious: ["Hypersensitivity: urticaria, angioedema, face oedema, rash, anaphylaxis [UK-SmPC]"] },
  monitor: ["Symptom response [UNVERIFIED-KNOWLEDGE]."],
  local: notBT,
  calc: [
    { drug: "mebeverine", indication_id: "ibs", label: "Irritable bowel syndrome — adult", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 135, unit: "mg", per: "dose" }, interval_h: 8, caps: { max_single: 135, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "tab", strength: 135, unit: "mg/tab", whole: true }], rounding: "Whole tablets", flags: ["20 minutes before meals"], sources: ["UK-SmPC"] }
  ],
  sources: [["UK-SmPC", "Colofac 135 mg Coated Tablets (mebeverine) — SmPC, Viatris, revised Jun 2025 (electronic medicines compendium)", "https://www.medicines.org.uk/emc/product/102499/smpc"], NEML_SRC],
  dose: { tagline: "IBS antispasmodic, 135 mg before meals.", adult: [{ ind: "Irritable bowel syndrome", text: "135 mg three times daily before meals.", calc: ["ibs"] }], child: [{ ind: "—", text: "Not recommended under 18." }] }
});

FDB_M("bisacodyl", {
  inn: "Bisacodyl", atc: "A06AB02 A06AG02", cls: "Stimulant laxative",
  linked: [],
  forms: ["Enteric-coated tablets 5 mg [FDA]; suppositories 10 mg [UNVERIFIED-KNOWLEDGE]."],
  moa: "Stimulates colonic peristalsis and secretion [UNVERIFIED-KNOWLEDGE].",
  pk: ["Tablets act in 6–12 hours [FDA]; suppositories in 15–60 minutes [UNVERIFIED-KNOWLEDGE]."],
  ind: { adult: ["Occasional constipation [FDA]."], paed: ["12 years and older; younger children — ask a doctor [FDA]."] },
  adult: [["Constipation", "5–15 mg (1–3 tablets) once daily; swallow whole [FDA]."]],
  paed: { tiers: ["12 years and older: adult dose [FDA].", "Under 12 years: on medical advice only [FDA].", "By mouth: 3–10 years 5 mg once daily; over 10 years 5–10 mg once daily (Harriet Lane)", "Suppository: 2–10 years 5 mg once daily (Harriet Lane)"], transition: "12 years: adult dose.", calcNote: "Fixed dose." },
  adj: { other: "Not within 1 hour of antacids or milk (the coating dissolves early) [FDA]. More than 1 week of use needs medical review [FDA]." },
  tox: { human: "Diarrhoea, cramps, fluid and electrolyte loss [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "Fluids and electrolytes [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Unable to swallow without chewing (tablets) [FDA].", "Bowel obstruction, acute abdomen [UNVERIFIED-KNOWLEDGE]."],
  ae: { common: ["Abdominal discomfort, cramps, faintness [FDA]."], serious: ["Rectal bleeding — stop and seek advice [FDA]", "Electrolyte depletion with overuse [UNVERIFIED-KNOWLEDGE]"] },
  monitor: ["Bowel response; potassium with prolonged use [UNVERIFIED-KNOWLEDGE]."],
  local: notBT,
  calc: [
    { drug: "bisacodyl", indication_id: "po", label: "Constipation — 12 years and older", route: "PO", population: pop(144, null, null, null),
      basis: "fixed", dose: { value: 5, unit: "mg", per: "dose", value_max: 15 }, interval_h: 24, caps: { max_single: 15, max_daily: 15, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "tab", strength: 5, unit: "mg/tab", whole: true }], rounding: "Whole tablets — do not crush or chew", flags: ["Once daily", "Not within 1 hour of antacids or milk", "See a doctor if needed for more than 1 week"], sources: ["FDA"] }
  ],
  sources: [["Harriet Lane", "The Harriet Lane Handbook, 23rd ed. (Johns Hopkins Hospital; Elsevier 2023) — Chapter 30 Formulary and Chapter 31 Drugs in Kidney Failure; children's doses checked Dec 2026", ""], ["FDA", "Bisacodyl 5 mg enteric-coated tablets (OTC) — SDA Laboratories, label effective 2025-05-16", "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=017bc27d-a951-48a4-8f65-90fcbe6dbea0"], NEML_SRC],
  dose: { tagline: "Stimulant laxative tablet; works overnight.", adult: [{ ind: "Constipation", text: "5–15 mg once daily, swallowed whole.", calc: ["po"] }], child: [{ ind: "Under 12", text: "On medical advice only." }, { ind: "By age (Harriet Lane)", text: "Oral 3–10 years 5 mg, over 10 years 5–10 mg; suppository 2–10 years 5 mg — once daily (Harriet Lane)." }] }
});

FDB_M("ispaghula", {
  inn: "Ispaghula husk (psyllium)", atc: "A06AC01", cls: "Bulk-forming laxative (fibre)",
  linked: [],
  forms: ["Granules 3.5 g per sachet [UK-SmPC]; husk powder (isabgol) [UNVERIFIED-KNOWLEDGE]."],
  moa: "Absorbs water and increases stool bulk [UNVERIFIED-KNOWLEDGE].",
  pk: ["Acts in 12–24 hours [UK-SmPC]."],
  ind: { adult: ["Constipation (including in pregnancy); bowel management with colostomy, ileostomy, haemorrhoids, anal fissure, diverticular disease, IBS, ulcerative colitis [UK-SmPC]."], paed: ["From 6 years [UK-SmPC]."] },
  adult: [["Constipation", "One sachet (3.5 g) in a full glass of water, morning and evening, preferably after meals [UK-SmPC]."]],
  paed: { tiers: ["Over 12 years: one sachet twice daily [UK-SmPC].", "6–12 years: half to one level 5 mL spoonful twice daily [UK-SmPC].", "Under 6 years: not recommended [UK-SmPC]."], transition: "12 years: adult dose.", calcNote: "Fixed doses." },
  adj: { other: "Always take with plenty of water — dry granules can obstruct the throat or bowel [UNVERIFIED-KNOWLEDGE]. See a doctor if no bowel movement after 3 days [UK-SmPC]." },
  tox: { human: "Abdominal distension; obstruction if taken without enough water [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "Supportive." },
  contra: ["Bowel obstruction, faecal impaction, colonic atony, difficulty swallowing [UNVERIFIED-KNOWLEDGE]."],
  ae: { common: ["Bloating, flatulence [UNVERIFIED-KNOWLEDGE]."], serious: ["Oesophageal or bowel obstruction [UNVERIFIED-KNOWLEDGE]", "Allergy, especially from inhaling the powder [UK-SmPC]"] },
  monitor: ["Fluid intake and bowel response [UNVERIFIED-KNOWLEDGE]."],
  local: notBT, calc: [],
  sources: [["UK-SmPC", "Fybogel Lemon Granules (ispaghula husk 3.5 g) — SmPC, Reckitt Benckiser, revised 1 Dec 2020 (electronic medicines compendium)", "https://www.medicines.org.uk/emc/product/6716/smpc"], NEML_SRC],
  dose: { tagline: "Fibre laxative (isabgol); always with a full glass of water.", adult: [{ ind: "Constipation", text: "One 3.5 g sachet in water twice daily." }], child: [{ ind: "6–12 years", text: "½–1 level 5 mL spoon twice daily." }] }
});

FDB_M("etoricoxib", {
  inn: "Etoricoxib", atc: "M01AH05", cls: "Selective COX-2 inhibitor (NSAID)",
  linked: [],
  forms: ["Tablets 30, 60, 90, 120 mg [UK-SmPC]."],
  moa: "Selective inhibition of cyclo-oxygenase-2 [UNVERIFIED-KNOWLEDGE].",
  pk: ["Once daily; faster onset when taken without food [UK-SmPC]."],
  ind: { adult: ["Osteoarthritis, rheumatoid arthritis, ankylosing spondylitis, acute gout, short-term pain after dental surgery — from 16 years [UK-SmPC]."], paed: ["Contraindicated under 16 years [UK-SmPC]."] },
  adult: [
    ["Osteoarthritis", "30 mg once daily; 60 mg if needed (maximum) [UK-SmPC]."],
    ["Rheumatoid arthritis / ankylosing spondylitis", "60 mg once daily; 90 mg if needed (maximum) [UK-SmPC]."],
    ["Acute gout", "120 mg once daily, maximum 8 days [UK-SmPC]."],
    ["Dental surgery pain", "90 mg once daily, maximum 3 days [UK-SmPC]."]
  ],
  paed: { tiers: ["Contraindicated under 16 years [UK-SmPC]."], transition: "16 years: adult dosing.", calcNote: "Fixed doses by indication." },
  adj: { renal: "CrCl 30 or more: no adjustment; under 30: contraindicated [UK-SmPC].", hepatic: "Child-Pugh 5–6: max 60 mg/day; 7–9: max 30 mg/day; ≥ 10: contraindicated [UK-SmPC].", pregnancy: "Contraindicated in pregnancy and breastfeeding [UK-SmPC].", other: "Cardiovascular risk rises with dose and duration — lowest dose, shortest time [UK-SmPC]." },
  tox: { human: "GI and renal toxicity [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "Supportive; not removed by haemodialysis [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Active peptic ulcer or GI bleeding; inflammatory bowel disease [UK-SmPC].", "Aspirin/NSAID-induced asthma, rhinitis, polyps, angioedema or urticaria [UK-SmPC].", "Heart failure NYHA II–IV; ischaemic heart, peripheral arterial or cerebrovascular disease; uncontrolled hypertension above 140/90 [UK-SmPC].", "CrCl under 30; severe liver disease; pregnancy and breastfeeding; under 16 years [UK-SmPC]."],
  ae: { common: ["Oedema, hypertension, dizziness, headache, dyspepsia, abdominal pain, raised liver enzymes [UNVERIFIED-KNOWLEDGE]."], serious: ["Myocardial infarction and stroke [UNVERIFIED-KNOWLEDGE]", "GI bleeding and perforation [UNVERIFIED-KNOWLEDGE]", "Kidney injury; severe skin reactions [UNVERIFIED-KNOWLEDGE]"] },
  monitor: ["Blood pressure within 2 weeks of starting and regularly; kidney function [UNVERIFIED-KNOWLEDGE]."],
  local: notBT,
  calc: [
    { drug: "etoricoxib", indication_id: "oa", label: "Osteoarthritis — 16 years and older", route: "PO", population: pop(192, null, null, null),
      basis: "fixed", dose: { value: 30, unit: "mg", per: "dose", value_max: 60 }, interval_h: 24, caps: { max_single: 60, max_daily: 60, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "tab", strength: 30, unit: "mg/tab", whole: true }, { form: "tab", strength: 60, unit: "mg/tab", whole: true }], rounding: "Whole tablets",
      renal: [{ crcl_min: 0, crcl_max: 29.999, action: "avoid", note: "CrCl under 30: contraindicated [UK-SmPC]" }], flags: ["Moderate liver impairment: max 30 mg/day"], sources: ["UK-SmPC"] },
    { drug: "etoricoxib", indication_id: "ra", label: "Rheumatoid arthritis or ankylosing spondylitis", route: "PO", population: pop(192, null, null, null),
      basis: "fixed", dose: { value: 60, unit: "mg", per: "dose", value_max: 90 }, interval_h: 24, caps: { max_single: 90, max_daily: 90, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "tab", strength: 60, unit: "mg/tab", whole: true }, { form: "tab", strength: 90, unit: "mg/tab", whole: true }], rounding: "Whole tablets",
      renal: [{ crcl_min: 0, crcl_max: 29.999, action: "avoid", note: "CrCl under 30: contraindicated [UK-SmPC]" }], flags: ["Mild liver impairment: max 60 mg/day; moderate: max 30 mg/day"], sources: ["UK-SmPC"] },
    { drug: "etoricoxib", indication_id: "gout", label: "Acute gout — up to 8 days", route: "PO", population: pop(192, null, null, null),
      basis: "fixed", dose: { value: 120, unit: "mg", per: "dose" }, interval_h: 24, caps: { max_single: 120, max_daily: 120, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "tab", strength: 120, unit: "mg/tab", whole: true }], rounding: "Whole tablets",
      renal: [{ crcl_min: 0, crcl_max: 29.999, action: "avoid", note: "CrCl under 30: contraindicated [UK-SmPC]" }], flags: ["Maximum 8 days", "Liver impairment: max 60 mg (mild) or 30 mg (moderate)"], sources: ["UK-SmPC"] }
  ],
  sources: [["UK-SmPC", "Arcoxia (etoricoxib) 30/60/90/120 mg tablets — SmPC, Organon, revised 19 Mar 2025 (electronic medicines compendium)", "https://www.medicines.org.uk/emc/product/10616/smpc"], NEML_SRC],
  dose: { tagline: "Once-daily COX-2 NSAID; dose depends on the condition.", adult: [{ ind: "Osteoarthritis", text: "30 mg daily (max 60 mg).", calc: ["oa"] }, { ind: "RA / ankylosing spondylitis", text: "60 mg daily (max 90 mg).", calc: ["ra"] }, { ind: "Acute gout", text: "120 mg daily, max 8 days.", calc: ["gout"] }, { ind: "Dental pain", text: "90 mg daily, max 3 days." }], child: [{ ind: "Under 16", text: "Contraindicated." }] }
});

FDB_M("aceclofenac", {
  inn: "Aceclofenac", atc: "M01AB16 M02AA25", cls: "NSAID (phenylacetic acid, diclofenac analogue)",
  linked: [],
  forms: ["Tablets 100 mg [UK-SmPC]; 200 mg controlled-release tablets [UNVERIFIED-KNOWLEDGE]."],
  moa: "Cyclo-oxygenase inhibition [UNVERIFIED-KNOWLEDGE].",
  pk: ["Food slows but does not reduce absorption [UK-SmPC]."],
  ind: { adult: ["Pain and inflammation in osteoarthritis, rheumatoid arthritis and ankylosing spondylitis [UK-SmPC]."], paed: ["Not recommended — no data [UK-SmPC]."] },
  adult: [["Arthritis pain", "100 mg twice daily (morning and evening), with or after food, swallowed whole [UK-SmPC]."], ["Liver impairment", "Start at 100 mg once daily [UK-SmPC]."]],
  paed: { tiers: ["Not recommended [UK-SmPC]."], transition: "Adults.", calcNote: "Fixed dose." },
  adj: { renal: "Mild impairment: no change but caution; renal failure: contraindicated [UK-SmPC].", hepatic: "Start 100 mg/day; hepatic failure contraindicated [UK-SmPC].", pregnancy: "Do not use in pregnancy, especially the third trimester [UK-SmPC].", other: "Elderly: lowest dose, shortest time; watch for GI bleeding [UK-SmPC]." },
  tox: { human: "GI pain, nausea, bleeding; kidney injury [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "Supportive [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Active or recurrent peptic ulcer or bleeding; past NSAID-related GI bleeding or perforation [UK-SmPC].", "Aspirin/NSAID hypersensitivity (asthma, rhinitis, angioedema, urticaria) [UK-SmPC].", "Hepatic failure and renal failure [UK-SmPC].", "Heart failure NYHA II–IV, ischaemic heart, peripheral arterial or cerebrovascular disease [UK-SmPC].", "Active bleeding or bleeding disorders; pregnancy [UK-SmPC]."],
  ae: { common: ["Dyspepsia, abdominal pain, nausea, diarrhoea, dizziness, raised liver enzymes [UK-SmPC] [UNVERIFIED-KNOWLEDGE]."], serious: ["Peptic ulcer, perforation, GI bleeding — sometimes fatal [UK-SmPC]", "Anaphylaxis, bronchospasm [UK-SmPC]", "Stevens–Johnson syndrome, TEN [UK-SmPC]", "Interstitial nephritis; agranulocytosis, aplastic anaemia [UK-SmPC]"] },
  monitor: ["GI bleeding, BP, kidney and liver function in long-term use [UK-SmPC] [UNVERIFIED-KNOWLEDGE]."],
  local: notBT,
  calc: [
    { drug: "aceclofenac", indication_id: "arth", label: "Arthritis pain — adult", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 100, unit: "mg", per: "dose" }, interval_h: 12, caps: { max_single: 100, max_daily: 200, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "tab", strength: 100, unit: "mg/tab", whole: true }], rounding: "Whole tablets",
      renal_note: "Renal failure: contraindicated; mild impairment: use with caution [UK-SmPC]", flags: ["With or after food", "Liver impairment: start 100 mg once daily"], sources: ["UK-SmPC"] }
  ],
  sources: [["UK-SmPC", "Preservex 100 mg film-coated tablets (aceclofenac) — SmPC, Almirall, revised 7 Mar 2023 (electronic medicines compendium)", "https://www.medicines.org.uk/emc/product/6578/smpc"], NEML_SRC],
  dose: { tagline: "Twice-daily NSAID for arthritis pain; widely used in South Asia.", adult: [{ ind: "Arthritis", text: "100 mg twice daily with food.", calc: ["arth"] }], child: [{ ind: "—", text: "Not recommended." }] }
});

})();

/* brands — PharmEasy (India) and MedEx (Bangladesh), fetched 9 Dec 2026; Domstal and Cadistin checked by hand on PharmEasy; generic-name entries removed */
(function(){ const B = {"chlorphenamine":{"IN":[["Cadistin","Zydus Healthcare Limited","Cadistin 4Mg Tablets"]],"BD":[],"src":["https://pharmeasy.in/online-medicine-order/cadistin-tab-126093"]},"butylscopolamine":{"IN":[["Xspas","Neon Laboratories Limited","Xspas 20Mg Injection 1Ml"],["Buscogast","Sanofi","Buscogast 20Mg Ampoule Of 1Ml Injection"]],"BD":[["Hysomide","Opsonin Pharma Ltd","20 mg/ml"],["Lopan","Navana Pharmaceuticals Ltd","10 mg"],["Sapen","Marker Pharma Ltd","10 mg"]],"src":["https://pharmeasy.in/online-medicine-order/xspas-20mg-inj-1ml-79676","https://pharmeasy.in/online-medicine-order/buscogast-20mg-ampoule-of-1ml-injection-101661","https://medex.com.bd/brands/1371/hysomide-20-mg-injection","https://medex.com.bd/brands/1372/lopan-10-mg-tablet","https://medex.com.bd/brands/1376/sapen-10-mg-tablet"]},"domperidone":{"IN":[["Domstal","Torrent Pharmaceuticals Ltd","Domstal 10Mg Strip Of 10 Tablets"]],"BD":[["Fixgut","Apex Pharma Ltd","10 mg"],["Don-A","ACME Laboratories Ltd","10 mg"],["Vave","Advanced Chemical Industries PLC","5 mg/5 ml"]],"src":["https://pharmeasy.in/online-medicine-order/domstal-10mg-tablet-44258","https://medex.com.bd/brands/15876/fixgut-10-mg-tablet","https://medex.com.bd/brands/26505/don-a-5-mg-pediatric-drop","https://medex.com.bd/brands/1650/vave-5-mg-oral-suspension"]},"prochlorperazine":{"IN":[["Vometil","Cipla Gx","Vometil Md 5Mg Strip Of 10 Tablets"],["Emikind","Mankind Pharmaceuticals Ltd","Emikind Md 5Mg Strip Of 10 Tablets"],["Vomirap Md","Leeford Healthcare Ltd","Vomirap Md Strip Of 10 Tablets"]],"BD":[["Avotil","Rephco Pharmaceuticals Ltd","5 mg"],["Emitab","Sonear Laboratories Ltd","5 mg"],["Promtil","Square Pharmaceuticals PLC","5 mg"]],"src":["https://pharmeasy.in/online-medicine-order/vometil-5mg-md-tablet-10-s-228644","https://pharmeasy.in/online-medicine-order/emikind-md-5mg-tablet-18355","https://pharmeasy.in/online-medicine-order/vomirap-md-tab-119697","https://medex.com.bd/brands/4676/avotil-5-mg-tablet","https://medex.com.bd/brands/4677/emitab-5-mg-tablet","https://medex.com.bd/brands/4680/promtil-5-mg-tablet"]},"mebeverine":{"IN":[["Colospa","Abbott India Ltd","Colospa 135Mg Strip Of 15 Tablets"],["Normaxin Mb","Systopic Laboratories","Normaxin Mb Strip Of 10 Capsules"],["Mebiz","Sun Pharma","Mebiz Sr 200Mg Strip Of 10 Capsules"]],"BD":[["Rostil SR","Beximco Pharmaceuticals PLC","200 mg"],["Mebevin","Euro Pharma Ltd","135 mg"],["Mespa","Ambee Pharmaceuticals PLC","135 mg"]],"src":["https://pharmeasy.in/online-medicine-order/colospa-135mg-tab-15-s-208112","https://pharmeasy.in/online-medicine-order/normaxin-mb-cap-10-s-26304","https://pharmeasy.in/online-medicine-order/mebiz-sr-200mg-capsule-25047","https://medex.com.bd/brands/16611/rostil-sr-200-mg-sr-capsule","https://medex.com.bd/brands/37924/mebevin-135-mg-tablet","https://medex.com.bd/brands/33915/mespa-135-mg-tablet"]},"bisacodyl":{"IN":[["Gerbisa","Zydus Healthcare Limited","Gerbisa 5Mg Strip Of 10 Tablets"],["Freelex","Leeford Healthcare Ltd","Freelex 5Mg Strip Of 10 Tablets"],["Ducodyl","Universal Life Sciences","Ducodyl Strip Of 10 Tablets"]],"BD":[["Duralax","Opsonin Pharma Ltd","5 mg"]],"src":["https://pharmeasy.in/online-medicine-order/gerbisa-5mg-tablet-30318","https://pharmeasy.in/online-medicine-order/freelex-5mg-strip-of-10-tablets-16365","https://pharmeasy.in/online-medicine-order/ducodyl-strip-of-10-tablets-236264","https://medex.com.bd/brands/2367/duralax-5-mg-tablet"]},"ispaghula":{"IN":[],"BD":[["Ispolife","Good Health Laboratories Ltd","3.5 gm/5.4 gm"],["Isabgul NE","The IBN SINA Natural Medicine Ltd","3.5 gm/5.4 gm"],["Ispagula","Pharmik Laboratories Ltd","3.5 gm/5.4 gm"]],"src":["https://medex.com.bd/brands/39721/ispolife-35-gm-eff-powder","https://medex.com.bd/brands/39624/isabgul-ne-35-gm-eff-powder","https://medex.com.bd/brands/37696/ispagula-35-gm-eff-powder"]},"etoricoxib":{"IN":[["Fitdent","Avighna Medicare Pvt Ltd","Fitdent 90Mg Strip Of 10 Tablets"],["Etozox","Cipla Gx","Etozox 90Mg Strip Of 10 Tablets"],["Etolyte","Leeford Healthcare Ltd","Etolyte 120Mg Strip Of 10 Tablets"]],"BD":[["Temcox","Team Pharmaceuticals Ltd","120 mg"],["Riox","UniMed UniHealth Pharmaceuticals Ltd","120 mg"]],"src":["https://pharmeasy.in/online-medicine-order/fitdent-90mg-strip-of-10-tablets-3553843","https://pharmeasy.in/online-medicine-order/etozox-90mg-tablet-6544","https://pharmeasy.in/online-medicine-order/etolyte-120-4140800","https://medex.com.bd/brands/20131/temcox-120-mg-tablet","https://medex.com.bd/brands/20134/riox-120-mg-tablet"]},"aceclofenac":{"IN":[["Aceclotrue","Avighna Medicare Pvt Ltd","Aceclotrue 100Mg Strip Of 10 Tablets"]],"BD":[["Technofen","Techno Drugs Ltd","100 mg"]],"src":["https://pharmeasy.in/online-medicine-order/aceclotrue-100mg-strip-of-10-tablets-3610030","https://medex.com.bd/brands/17398/technofen-100-mg-tablet"]}};
  Object.entries(B).forEach(([id,b]) => { if (window.FDB && window.FDB[id] && !((window.FDB[id].brands||{}).IN||[]).length) window.FDB[id].brands = b; }); })();
