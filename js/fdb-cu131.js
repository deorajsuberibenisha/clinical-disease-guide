/* Clinical Disease Guide — Drug monograph database, batch CU-131 (13 Dec 2026): see FDB_M records below — opioid, antimuscarinic and antidote combinations; enalaprilat.
   Sources: current FDA labels (DailyMed set IDs) and WHO guidance where no FDA label exists; shown in the A–Z via fdbExtra.
   Same rules as js/fdb-a2.js. Uses FDB_M from js/fdb-a2.js (must load after it). */
(function () { // CU-131 scope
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

const WHO_MAL = ["WHO-GL", "WHO guidelines for malaria — WHO, 2025 (MAGICapp; incl. Annex: dosing of ACTs by body weight)", "https://www.who.int/publications/i/item/guidelines-for-malaria"];
const WHO_HIV = ["WHO-GL", "Consolidated guidelines on HIV prevention, testing, treatment, service delivery and monitoring — WHO, 2021 (with 2025 updates)", "https://www.who.int/publications/i/item/9789240031593"];
const OTC = "OTC monograph product — label 'Drug Facts'; many brands.";

FDB_M("oxycodone-aspirin", {
  inn: "Oxycodone + aspirin 4.8355/325 mg (Percodan-type)", atc: "N02AJ18", cls: "Opioid + salicylate (Schedule II)", risk: "High",
  linked: ["oxycodone", "aspirin", "oxycodone-paracetamol"],
  forms: ["Tablets oxycodone hydrochloride 4.8355 mg (= 4.3346 mg base) / aspirin 325 mg [FDA]."],
  moa: "Full µ-opioid agonist plus aspirin (irreversible COX inhibition) [FDA].",
  pk: ["Immediate release; dose every 6 h [FDA]."],
  ind: { adult: ["Pain severe enough to need an opioid and for which alternatives are inadequate [FDA]."], paed: ["Should not be given to children (Reye syndrome; opioid) [FDA]."] },
  adult: [["Acute pain", "Start 1 tablet every 6 h as needed; titrate to response. Max aspirin 4 g/day = 12 tablets [FDA]."]],
  paed: { tiers: ["Children and teenagers: do not use [FDA]."], transition: "Adults only.", calcNote: "Fixed dose; no calculator." },
  adj: { renal: "Avoid in severe renal impairment (aspirin) [UNVERIFIED-KNOWLEDGE].", hepatic: "Start low in hepatic impairment (oxycodone) [UNVERIFIED-KNOWLEDGE].", other: "Avoid with anticoagulants; benzodiazepines or other CNS depressants only if no alternative [FDA]." },
  tox: { human: "Opioid overdose (respiratory depression, pinpoint pupils, coma) plus salicylism [FDA].", animal: LD, manage: "Naloxone and ventilation; salicylate level, alkalinisation or haemodialysis as needed [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Significant respiratory depression; acute or severe asthma unmonitored [FDA].", "Known or suspected GI obstruction incl. paralytic ileus [FDA].", "Hypersensitivity to oxycodone, aspirin or NSAIDs; bleeding disorders [FDA]."],
  ae: { common: ["Light-headedness, dizziness, drowsiness/sedation, nausea, vomiting [FDA].", "Constipation [UNVERIFIED-KNOWLEDGE]."], serious: ["Addiction, abuse, misuse (boxed warning) [FDA]", "Life-threatening respiratory depression [FDA]", "Neonatal opioid withdrawal syndrome [FDA]", "GI bleeding [FDA]"] },
  monitor: ["Respiration in first 24–72 h; misuse; bowel function [FDA]."],
  local: notBT(),
  calc: [],
  sources: [FDA("Oxycodone and aspirin tablets 4.8355/325 mg — Rx", "3292a7c6-5ba3-4563-bc62-e43040634123", "2025-12-17"), ISMP_SRC, NEML_SRC],
  boxed: "Addiction, Abuse, and Misuse Because the use of oxycodone and aspirin tablets exposes patients and other users to the risks of opioid addiction, abuse, and misuse, which can lead to overdose and death, assess each patient’s risk prior to prescribing and reassess all patients regularly for the development of these behaviors and conditions. Life-Threatening Respiratory Depression Serious, life-threatening, or fatal respiratory depression may occur with use of oxycodone and aspirin tablets, especially during initiation or following a dosage increase. To reduce the risk of respiratory depression, proper dosing and titration of oxycodone and aspirin tablets are essential. Accidental Ingestion Accidental ingestion of even one dose of oxycodone and aspirin tablets, especially by children, can result in a fatal overdose of oxycodone. Risks From Concomitant Use With Benzodiazepines Or Other CNS Depressants Concomitant use of opioids with benzodiazepines or central nervous system (CNS) depressants, including alcohol, may result in profound sedation, respiratory depression, coma, and death. Reserve concomitant prescribing of oxycodone and aspirin tablets and benzodiazepines or other CNS depressants for use in patients for whom alternative treatment options are inadequate. Neonatal Opioid Withdrawal Syndrome (NOWS) If opioid use is required for an extended period of time in a pregnant woman, advise the patient of the risk of NOWS, which may be life-threatening if not recognized and treated. Ensure that management by neonatology experts will be available at delivery. Opioid Analgesic Risk Evaluation and Mitigation Strategy (REMS): Healthcare providers are strongly encouraged to complete a REMS-compliant education program and to counsel patients and caregivers on serious risks, safe use, and the importance of reading the Medication Guide with each prescription. Cytochrome P450 3A4 Interaction The concomitant use of oxycodone and aspirin tablets with all cytochrome P450 3A4 inhibitors may result in an increase in oxycodone plasma concentrations, which could increase or prolong adverse reactions and may cause potentially fatal respiratory depression. In addition, discontinuation of a concomitantly used cytochrome P450 3A4 inducer may result in an increase in oxycodone plasma concentration. Regularly evaluate patients receiving oxycodone and aspirin tablets and any CYP3A4 inhibitor or inducer frequently. [FDA]",
  dose: { tagline: "Oxycodone/aspirin 4.8355/325 mg — 1 tablet every 6 h as needed; max 12 tablets/day.",
    adult: [{ ind: "Pain", text: "1 tablet every 6 h as needed; max 12/day (aspirin 4 g)." }],
    child: [{ ind: "Children/teenagers", text: "Do not use." }] }
});

FDB_M("phenobarbital-belladonna-alkaloids", {
  inn: "Phenobarbital + hyoscyamine + atropine + hyoscine (scopolamine) — Donnatal elixir", atc: "A03CA30", cls: "Antispasmodic (antimuscarinic) + barbiturate", risk: "Moderate",
  linked: ["phenobarbital", "hyoscyamine", "atropine"],
  forms: ["Elixir per 5 mL: phenobarbital 16.2 mg / hyoscyamine sulfate 0.1037 mg / atropine sulfate 0.0194 mg / scopolamine hydrobromide 0.0065 mg; alcohol up to 23.8% [FDA]."],
  moa: "Belladonna alkaloids block muscarinic receptors (reduce GI motility and secretion); phenobarbital sedates [FDA].",
  pk: ["Adults 3–4 times daily; children every 4–6 h [FDA]."],
  ind: { adult: ["'Possibly effective' (DESI) adjunct in irritable bowel syndrome and acute enterocolitis; possibly duodenal ulcer adjunct [FDA]. Not an FDA-approved (NDA) product."], paed: ["Weight-based dosing table on label [FDA]."] },
  adult: [["IBS adjunct", "5–10 mL (1–2 teaspoons) 3–4 times daily according to symptoms [FDA]."]],
  paed: { tiers: ["4.5 kg: 0.5 mL every 4 h or 0.75 mL every 6 h [FDA].", "9.1 kg: 1 mL q4h or 1.5 mL q6h [FDA].", "13.6 kg: 1.5 mL q4h or 2 mL q6h [FDA].", "22.7 kg: 2.5 mL q4h or 3.75 mL q6h [FDA].", "34 kg: 3.75 mL q4h or 5 mL q6h [FDA].", "45.4 kg: 5 mL q4h or 7.5 mL q6h [FDA]."], transition: "Adult dose at about 45 kg.", calcNote: "Label weight table; use an oral syringe." },
  adj: { other: "Elderly: confusion, urinary retention (Beers list) [UNVERIFIED-KNOWLEDGE]. Heat: risk of heat prostration (reduced sweating) [FDA]." },
  tox: { human: "Anticholinergic syndrome (hot dry skin, dilated pupils, tachycardia, delirium) plus barbiturate CNS depression [FDA].", animal: LD, manage: "Supportive; physostigmine only with specialist advice [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Glaucoma [FDA].", "Obstructive uropathy (e.g. prostatic obstruction) [FDA].", "Obstructive GI disease, paralytic ileus, intestinal atony [FDA].", "Unstable cardiovascular state in acute haemorrhage; severe ulcerative colitis/toxic megacolon [FDA].", "Myasthenia gravis; acute intermittent porphyria; hypersensitivity to components [FDA]."],
  ae: { common: ["Dry mouth, urinary hesitancy/retention, blurred vision, tachycardia, palpitations, mydriasis, drowsiness, dizziness, constipation [FDA]."], serious: ["Fetal harm in pregnancy [FDA]", "Dependence (phenobarbital) [FDA]"] },
  monitor: ["Anticholinergic effects; sedation [UNVERIFIED-KNOWLEDGE]."],
  local: notBT(),
  calc: [],
  sources: [FDA("Donnatal Elixir (phenobarbital, hyoscyamine sulfate, atropine sulfate, scopolamine hydrobromide; unapproved DESI drug) — Rx", "4dba30db-7979-455f-a225-24f0a04d744e", "2024-12-05"), NEML_SRC],
  dose: { tagline: "Donnatal elixir — adults 5–10 mL 3–4 times daily; children by weight table every 4–6 h.",
    adult: [{ ind: "IBS adjunct", text: "5–10 mL 3–4 times daily." }],
    child: [{ ind: "By weight", text: "e.g. 22.7 kg: 2.5 mL every 4 h or 3.75 mL every 6 h (label table)." }] }
});

FDB_M("belladonna-opium", {
  inn: "Belladonna + opium suppositories (B&O) 16.2/30 mg and 16.2/60 mg", atc: "N02AA02", cls: "Opioid + antimuscarinic (Schedule II)", risk: "High",
  linked: ["opium", "morphine", "atropine", "oxybutynin"],
  forms: ["Rectal suppositories belladonna extract 16.2 mg + opium 30 mg, or 16.2 mg + 60 mg [FDA]."],
  moa: "Opium alkaloids (mainly morphine) provide analgesia; belladonna alkaloids relax ureteral and bladder smooth muscle [FDA].",
  pk: ["Rectal absorption depends on hydration, not temperature — moisten before insertion [FDA]."],
  ind: { adult: ["Ureteral spasm pain severe enough to need an opioid when alternatives are inadequate [FDA]."], paed: ["Not recommended ≤ 12 years [FDA]."] },
  adult: [["Ureteral/bladder spasm pain", "1 suppository rectally once or twice daily as needed; not more than 4 doses/day [FDA]."]],
  paed: { tiers: ["≤ 12 years: not recommended [FDA]."], transition: "Adults.", calcNote: "Fixed dose; no calculator." },
  adj: { other: "Elderly, cachectic or chronic lung disease: close respiratory monitoring [FDA]. Do not stop abruptly in dependent patients [FDA]." },
  tox: { human: "Opioid overdose plus anticholinergic effects [FDA].", animal: LD, manage: "Naloxone; ventilation; supportive [FDA]." },
  contra: ["Significant respiratory depression; acute or severe asthma unmonitored [FDA].", "MAOI within 14 days [FDA].", "GI obstruction incl. paralytic ileus [FDA].", "Glaucoma; severe renal or hepatic disease; bronchial asthma; convulsive disorders; acute alcoholism; premature labour [UNVERIFIED-KNOWLEDGE]."],
  ae: { common: ["Drowsiness, dry mouth, urinary retention, photophobia, rapid pulse, dizziness, blurred vision, constipation, nausea, vomiting [FDA]."], serious: ["Addiction, abuse, misuse (boxed warning) [FDA]", "Life-threatening respiratory depression [FDA]", "Adrenal insufficiency [FDA]"] },
  monitor: ["Respiration in first 24–72 h; urinary retention [FDA]."],
  local: notBT(),
  calc: [],
  sources: [FDA("Belladonna and opium suppositories 16.2/30 mg and 16.2/60 mg — Rx", "088b9cd1-da68-4c34-8f09-62c2cde19e1f", "2024-01-11"), ISMP_SRC, NEML_SRC],
  boxed: "Addiction, Abuse, and Misuse Belladonna and opium suppositories expose patients and other users to the risks of opioid addiction, abuse, and misuse, which can lead to overdose and death. Assess each patient’s risk prior to prescribing belladonna and opium suppositories, and monitor all patients regularly for the development of these behaviors or conditions. Life-Threatening Respiratory Depression Serious, life-threatening, or fatal respiratory depression may occur with use of belladonna and opium suppositories. Monitor for respiratory depression, especially during initiation of belladonna and opium suppositories or following a dose increase. Accidental Exposure Accidental exposure of even one dose of belladonna and opium suppositories, especially by children, can result in a fatal overdose of opium. Neonatal Opioid Withdrawal Syndrome Prolonged use of belladonna and opium suppositories during pregnancy can result in neonatal opioid withdrawal syndrome, which may be life-threatening if not recognized and treated, and requires management according to protocols developed by neonatology experts. If opioid use is required for a prolonged period in a pregnant woman, advise the patient of the risk of neonatal opioid withdrawal syndrome and ensure that appropriate treatment will be available. Risks From Concomitant Use With Alcohol, Benzodiazepines Or Other CNS Depressants Concomitant use of opioids with benzodiazepines or other central nervous system (CNS) depressants, including alcohol, may result in profound sedation, respiratory depression, coma, and death. • Reserve concomitant prescribing of belladonna and opium suppositories and benzodiazepines or other CNS depressants for use in patients for whom alternative treatment options are inadequate. • Limit dosages and durations to the minimum required. • Follow patients for signs and symptoms of respiratory depression and sedation [FDA]",
  dose: { tagline: "B&O suppository — 1 rectally once or twice daily as needed; max 4/day; not ≤ 12 years.",
    adult: [{ ind: "Ureteral spasm pain", text: "1 suppository once or twice daily; max 4/day." }],
    child: [{ ind: "≤ 12 years", text: "Not recommended." }] }
});

FDB_M("atropine-pralidoxime", {
  inn: "Atropine + pralidoxime chloride auto-injector (ATNAA / DuoDote-type) 2.1 mg + 600 mg", atc: "V03AB54", cls: "Antimuscarinic + cholinesterase reactivator (antidote)", risk: "High",
  linked: ["atropine", "pralidoxime", "diazepam"],
  forms: ["Dual-chamber IM auto-injector: atropine 2.1 mg/0.7 mL + pralidoxime chloride 600 mg/2 mL [FDA]."],
  moa: "Atropine blocks muscarinic effects of acetylcholine excess; pralidoxime reactivates organophosphate-inhibited acetylcholinesterase (before 'ageing') [FDA].",
  pk: ["IM into lateral thigh or buttock; effect in 10–15 min [FDA]."],
  ind: { adult: ["Poisoning by susceptible organophosphorus nerve agents in adults (military/first-responder use) [FDA]. Organophosphate pesticides: same mechanism [UNVERIFIED-KNOWLEDGE]."], paed: ["Not established [FDA]."] },
  adult: [["Mild symptoms", "1 injection IM; if not relieved after 10–15 min and severe symptoms develop, 2 more in rapid succession (total 3) [FDA]."],
    ["Severe symptoms", "3 injections IM in rapid succession immediately; then definitive care (further atropine titrated to secretions; benzodiazepine for seizures) [FDA]."]],
  paed: { tiers: ["Under 40 kg: pralidoxime 15 mg/kg IM from a vial (the fixed autoinjector gives 600 mg), repeat every 15 min as needed to a total of 45 mg/kg. 40 kg and over: one autoinjector (600 mg), up to 3 (1,800 mg). IV pralidoxime: 20–50 mg/kg, maximum 2 g (Harriet Lane)"], transition: "Adults.", calcNote: "Fixed auto-injector; see atropine and pralidoxime monographs for weight-based dosing." },
  adj: { renal: "Severe renal impairment: less frequent doses after the first (pralidoxime) [FDA].", hepatic: "Severe hepatic impairment: less frequent doses may be needed [FDA]." },
  tox: { human: "Atropinism (tachycardia, hyperthermia, delirium); pralidoxime: blurred vision, diplopia, dizziness, hypertension, neuromuscular weakness [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "Supportive; stop further doses [UNVERIFIED-KNOWLEDGE]." },
  contra: ["None in the life-threatening setting [FDA]."],
  ae: { common: ["Dry mouth, blurred vision, tachycardia, flushing, urinary retention, injection-site pain [FDA]."], serious: ["Tachyarrhythmias [FDA]", "Heat injury (reduced sweating) [FDA]", "Acute angle-closure glaucoma [FDA]", "Urinary retention; worsening chronic lung disease [FDA]"] },
  monitor: ["Secretions, heart rate, pupils, breathing; seizures [UNVERIFIED-KNOWLEDGE]."],
  local: notBT("The NEML lists pralidoxime 25 mg/mL injection and atropine injection separately [BT-NEML]."),
  calc: [],
  sources: [["Harriet Lane", "The Harriet Lane Handbook, 23rd ed. (Johns Hopkins Hospital; Elsevier 2023) — Chapter 30 Formulary and Chapter 31 Drugs in Kidney Failure; children's doses checked Dec 2026", ""], FDA("ATNAA (atropine and pralidoxime chloride injection) auto-injector — Rx", "596c7a8f-27cd-4de2-9491-476f43570b8b", "2026-11-09"), NEML_SRC],
  dose: { tagline: "Atropine/pralidoxime auto-injector — 1 IM for mild nerve-agent symptoms; 3 in rapid succession if severe.",
    adult: [{ ind: "Mild", text: "1 IM; if not better in 10–15 min, 2 more." }, { ind: "Severe", text: "3 IM in rapid succession." }],
    child: [{ ind: "Organophosphate poisoning (Harriet Lane)", text: "Under 40 kg: pralidoxime 15 mg/kg IM from a vial, repeat every 15 min to a total of 45 mg/kg — the 600 mg autoinjector is for 40 kg+ (max 3). Atropine by weight alongside." }] }
});

FDB_M("enalaprilat", {
  inn: "Enalaprilat (IV)", atc: "C09AA02", cls: "ACE inhibitor (active metabolite of enalapril)", risk: "Moderate",
  linked: ["enalapril", "labetalol", "hydralazine"],
  forms: ["Injection 1.25 mg/mL (1 mL and 2 mL vials) [FDA]."],
  moa: "Inhibits angiotensin-converting enzyme → less angiotensin II and aldosterone [FDA].",
  pk: ["IV over 5 min; response within 15 min, peak up to 4 h; renally cleared [FDA]."],
  ind: { adult: ["Hypertension when oral therapy is not practical [FDA]."], paed: ["Not established [FDA]."] },
  adult: [["Hypertension", "1.25 mg IV over 5 min every 6 h. Doses up to 5 mg every 6 h tolerated for up to 36 h; little experience > 20 mg/day [FDA]."],
    ["On diuretics / risk of hypotension", "0.625 mg IV over 5 min; may repeat after 1 h; then 1.25 mg every 6 h [FDA]."],
    ["IV → oral", "Enalapril 5 mg once daily (2.5 mg if CrCl ≤ 30 or on diuretics) [FDA]."]],
  paed: { tiers: ["Not established [FDA]."], transition: "Adults.", calcNote: "Fixed dose; no calculator." },
  adj: { renal: "CrCl > 30 mL/min: 1.25 mg every 6 h. CrCl ≤ 30: start 0.625 mg, may repeat after 1 h, then 1.25 mg every 6 h [FDA]. Dialysis: start 0.625 mg [FDA].", other: "Volume/salt depleted: risk of excessive hypotension [FDA]." },
  tox: { human: "Hypotension [FDA].", animal: LD, manage: "IV normal saline; dialysable [FDA]." },
  contra: ["Hypersensitivity [FDA].", "Previous ACE-inhibitor angioedema; hereditary or idiopathic angioedema [FDA]."],
  ae: { common: ["Hypotension, headache, nausea [FDA]."], serious: ["Angioedema [FDA]", "Hyperkalaemia; renal impairment [FDA]", "Fetal toxicity in 2nd/3rd trimester (boxed warning) [FDA]"] },
  monitor: ["BP, potassium, creatinine [FDA]."],
  local: notBT("The NEML lists IV labetalol and hydralazine for severe hypertension [BT-NEML]."),
  calc: [],
  sources: [FDA("Enalaprilat injection 1.25 mg/mL — Rx", "5d398da1-020c-ccb1-a775-ce8e0b29d621", "2024-06-07"), NEML_SRC],
  boxed: "USE IN PREGNANCY When used in pregnancy during the second and third trimesters, ACE inhibitors can cause injury and even death to the developing fetus. When pregnancy is detected, enalaprilat injection should be discontinued as soon as possible. See WARNINGS, Fetal/Neonatal Morbidity and Mortality. [FDA]",
  dose: { tagline: "Enalaprilat — 1.25 mg IV over 5 min every 6 h (0.625 mg start if on diuretics or CrCl ≤ 30).",
    adult: [{ ind: "Hypertension", text: "1.25 mg IV every 6 h." }, { ind: "Diuretic / CrCl ≤ 30", text: "0.625 mg IV; repeat after 1 h if needed; then 1.25 mg 6-hourly." }],
    child: [{ ind: "Children", text: "Not established." }] }
});

/*NEXT*/
})();
