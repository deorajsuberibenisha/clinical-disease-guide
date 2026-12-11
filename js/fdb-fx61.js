/* Clinical Disease Guide — Drug monograph database, batch FX-61 (11 Dec 2026): dydrogesterone, erdosteine, cytisinicline, methoxyflurane, zuclopenthixol.
   Remaining index drugs with current labels. Sources: FDA labels (DailyMed set IDs) unless tagged otherwise.
   Same rules as js/fdb-a2.js. Uses FDB_M from js/fdb-a2.js (must load after it). */
(function () { // FX-61 scope
const NEML_SRC = ["BT-NEML", "National Essential Medicines List 2025 — Ministry of Health, Bhutan", ""];
const ISMP_SRC = ["ISMP", "ISMP list of high-alert medications in acute care settings — ISMP/ECRI", "https://home.ecri.org/blogs/guidance-insights-tools/high-alert-medications-in-acute-care-settings"];
const CU_DM = id => "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=" + id;
const notBT = (alt) => ({ neml: "Not on the Bhutan NEML 2025 [BT-NEML]." + (alt ? " " + alt : ""), strengths: "Not available through the Bhutan formulary.", stg: "Not in Bhutan STG 2024 [BT-STG]." });
const LD = "Animal LD50: Not established in primary source. [NEP]";
const ADULT = { min_age_months: 216, max_age_months: null, min_weight_kg: null, max_weight_kg: null };
const pop = (a, b, w1, w2) => ({ min_age_months: a, max_age_months: b, min_weight_kg: w1, max_weight_kg: w2 });
const UK = (t, id, rev) => ["UK-SmPC", t + " — SmPC, revised " + rev + " (electronic medicines compendium)", "https://www.medicines.org.uk/emc/product/" + id + "/smpc"];

FDB_M("dydrogesterone", {
  inn: "Dydrogesterone", atc: "G03DB01", cls: "Oral progestogen (retroprogesterone)",
  linked: ["progesterone", "medroxyprogesterone", "norethisterone", "estradiol"],
  forms: ["Film-coated tablets 10 mg [UK-SmPC]."],
  moa: "Progestogen acting on the endometrium; not androgenic, oestrogenic or corticoid; does not inhibit ovulation at usual doses [UNVERIFIED-KNOWLEDGE].",
  pk: ["Oral; well tolerated up to 360 mg/day reported [UK-SmPC]."],
  ind: { adult: ["Progesterone insufficiency: dysmenorrhoea, endometriosis, irregular cycles, premenstrual syndrome [UK-SmPC].", "Endometrial protection in HRT (non-hysterectomised women) [UK-SmPC].", "Dysfunctional bleeding and secondary amenorrhoea (with oestrogen) [UK-SmPC].", "Threatened/recurrent miscarriage and luteal support are licensed in some countries but not in this UK SmPC [UNVERIFIED-KNOWLEDGE]."], paed: ["Not established before menarche [NEP]."] },
  adult: [["Dysmenorrhoea", "10 mg twice daily, cycle days 5–25 [UK-SmPC]."], ["Endometriosis", "10 mg 2–3 times daily, days 5–25 or continuously [UK-SmPC]."], ["Irregular cycles", "10 mg twice daily, days 11–25 [UK-SmPC]."], ["PMS", "10 mg twice daily, days 12–26 [UK-SmPC]."], ["Dysfunctional bleeding", "Arrest: 10 mg twice daily for 5–7 days; continuous: 10 mg twice daily days 11–25 [UK-SmPC]."], ["HRT", "10 mg daily for the last 14 days of a 28-day cycle (or last 12–14 days of oestrogen); may increase to 20 mg [UK-SmPC]."]],
  paed: { tiers: ["Not established [NEP]."], transition: "Post-menarche: as adults.", calcNote: "Fixed 10 mg doses." },
  adj: { hepatic: "Contraindicated in severe acute or chronic liver disease [UK-SmPC]." },
  tox: { human: "Up to 360 mg/day tolerated; no antidote [UK-SmPC].", animal: LD, manage: "Symptomatic [UK-SmPC]." },
  contra: ["Hypersensitivity [UK-SmPC].", "Known or suspected progestogen-dependent tumours (e.g. meningioma) [UK-SmPC].", "Undiagnosed vaginal bleeding [UK-SmPC].", "Severe liver disease, Dubin–Johnson/Rotor syndrome, liver tumours [UK-SmPC].", "Thrombophlebitis and thromboembolic disease [UK-SmPC]."],
  ae: { common: ["Headache/migraine, nausea, menstrual disorders, breast pain [UK-SmPC]."], serious: ["Meningioma growth (progestogens) [UNVERIFIED-KNOWLEDGE]", "Liver dysfunction (uncommon) [UK-SmPC]"] },
  monitor: ["Investigate bleeding that starts late in treatment (endometrial biopsy) [UK-SmPC].", "Porphyria, depression [UK-SmPC]."],
  local: notBT("Medroxyprogesterone and norethisterone are the NEML progestogens."),
  calc: [
    { drug: "dydrogesterone", indication_id: "bd", label: "10 mg twice daily (most cyclical uses)", route: "PO", population: pop(144, null, null, null),
      basis: "fixed", dose: { value: 10, unit: "mg", per: "dose" }, interval_h: 12, caps: { max_daily: 30, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "tablet", strength: 10, unit: "mg", whole: true }], rounding: "Whole tablets", flags: ["Cycle days depend on indication", "Endometriosis up to 3 times daily"], sources: ["UK-SmPC"] }
  ],
  sources: [UK("Dydrogesterone Waymade 10 mg film-coated tablets", 102829, "1 May 2026"), NEML_SRC],
  dose: { tagline: "Oral progestogen widely used in South Asia — 10 mg twice daily on set cycle days (endometriosis, PMS, bleeding, HRT).",
    adult: [{ ind: "Gynaecological uses", text: "10 mg BD (days by indication).", calc: ["bd"] }, { ind: "HRT", text: "10 mg daily × 14 days/cycle." }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("erdosteine", {
  inn: "Erdosteine", atc: "R05CB15", cls: "Thiol mucolytic",
  linked: ["acetylcysteine", "carbocisteine"],
  forms: ["Capsules 300 mg (Erdotin) [UK-SmPC].", "Sachets/syrup elsewhere [UNVERIFIED-KNOWLEDGE]."],
  moa: "Prodrug whose active thiol metabolites break mucus disulfide bonds; antioxidant [UNVERIFIED-KNOWLEDGE].",
  pk: ["Swallow capsules whole with water [UK-SmPC]."],
  ind: { adult: ["Expectorant for acute exacerbations of chronic bronchitis in adults [UK-SmPC]."], paed: ["Not licensed < 18 y in UK [UK-SmPC]."] },
  adult: [["AECB", "300 mg twice daily for up to 10 days [UK-SmPC]."]],
  paed: { tiers: ["Not licensed [UK-SmPC]."], transition: "Adults.", calcNote: "Fixed 300 mg BD." },
  adj: { renal: "No data with CrCl < 25 mL/min — not recommended [UK-SmPC].", hepatic: "Mild liver failure: max 300 mg/day; severe: not recommended [UK-SmPC]." },
  tox: { human: "No experience of overdose [UK-SmPC].", animal: LD, manage: "Supportive; gastric lavage may help [UK-SmPC]." },
  contra: ["Hypersensitivity [UK-SmPC].", "CrCl < 25 mL/min or severe liver failure (not recommended) [UK-SmPC].", "Active peptic ulcer [UK-SmPC]."],
  ae: { common: ["Epigastric pain [UK-SmPC]."], serious: ["Angio-oedema, urticaria (uncommon) [UK-SmPC]"] },
  monitor: ["—"],
  local: notBT("Bhutan relies on fluids and treating the exacerbation; no mucolytic on the NEML."),
  calc: [
    { drug: "erdosteine", indication_id: "aecb", label: "AECB — 300 mg twice daily (max 10 days)", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 300, unit: "mg", per: "dose" }, interval_h: 12, caps: { max_daily: 600, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "capsule", strength: 300, unit: "mg", whole: true }], rounding: "Whole capsules",
      renal: [{ crcl_min: 0, crcl_max: 24.999, action: "avoid", note: "CrCl < 25: no data — not recommended" }], flags: ["Max 10 days", "Mild liver failure: max 300 mg/day"], sources: ["UK-SmPC"] }
  ],
  sources: [UK("Erdotin (erdosteine) 300 mg capsules", 287, "23 May 2019"), NEML_SRC],
  dose: { tagline: "Mucolytic for COPD/chronic bronchitis flare-ups — 300 mg twice daily for up to 10 days.",
    adult: [{ ind: "AECB", text: "300 mg BD ≤ 10 days.", calc: ["aecb"] }],
    child: [{ ind: "—", text: "Not licensed." }] }
});

FDB_M("cytisinicline", {
  inn: "Cytisinicline (cytisine)", atc: "N07BA04", cls: "Partial nicotinic receptor agonist (smoking cessation)",
  linked: ["varenicline", "nicotine", "bupropion"],
  forms: ["Tablets 1.5 mg; one pack of 100 tablets = full 25-day course [UK-SmPC]."],
  moa: "Plant alkaloid that partially stimulates α4β2 nicotinic receptors, easing withdrawal and blocking nicotine reward [UNVERIFIED-KNOWLEDGE].",
  pk: ["Stopping smoking slows CYP1A2 metabolism of drugs such as theophylline and clozapine [UK-SmPC]."],
  ind: { adult: ["Smoking cessation and reduction of nicotine craving in smokers willing to stop [UK-SmPC]."], paed: ["Not recommended < 18 y [UK-SmPC]."] },
  adult: [["25-day course", "Days 1–3: 1 tablet every 2 h (max 6/day); days 4–12: every 2.5 h (max 5); days 13–16: every 3 h (max 4); days 17–20: every 5 h (max 3); days 21–25: 1–2 tablets/day. Stop smoking by day 5; if it fails, stop and retry after 2–3 months [UK-SmPC]."]],
  paed: { tiers: ["Not recommended < 18 y [UK-SmPC]."], transition: "Adults.", calcNote: "Fixed tapering schedule — no calculator." },
  adj: { renal: "No clinical data in renal or hepatic impairment [UK-SmPC]." },
  tox: { human: "Nicotine-like intoxication: nausea, vomiting, tachycardia, BP swings, breathing problems, visual disturbance, convulsions [UK-SmPC].", animal: LD, manage: "Gastric lavage, fluids, anticonvulsants, cardiorespiratory monitoring [UK-SmPC]." },
  contra: ["Hypersensitivity [UK-SmPC].", "Unstable angina, recent MI, significant arrhythmia, recent stroke [UK-SmPC].", "Pregnancy and breastfeeding [UK-SmPC]."],
  ae: { common: ["GI upset, dry mouth, appetite and taste change, insomnia, headache, irritability (often early; partly nicotine withdrawal) [UK-SmPC]."], serious: ["Worse nicotine toxicity if smoking continues [UK-SmPC]"] },
  monitor: ["Caution in ischaemic heart disease, heart failure, hypertension, phaeochromocytoma, peptic ulcer, GORD, hyperthyroidism, diabetes, schizophrenia [UK-SmPC].", "Review narrow-therapeutic drugs (theophylline, clozapine) when smoking stops [UK-SmPC]."],
  local: notBT(),
  calc: [],
  sources: [UK("Cytisinicline 1.5 mg tablets", 15789, "31 Oct 2025"), NEML_SRC],
  dose: { tagline: "Low-cost plant-based stop-smoking tablet — fixed 25-day tapering course; quit by day 5.",
    adult: [{ ind: "Smoking cessation", text: "1.5 mg every 2 h (days 1–3) tapering to 1–2/day by day 21–25." }],
    child: [{ ind: "< 18 y", text: "Not recommended." }] }
});

FDB_M("methoxyflurane", {
  inn: "Methoxyflurane", atc: "N02BG09", cls: "Inhaled analgesic (fluorinated ether, low dose)",
  linked: ["fentanyl", "morphine", "ketamine"],
  forms: ["3 mL bottle (99.9%) with hand-held PENTHROX inhaler and activated-carbon chamber [UK-SmPC]."],
  moa: "Volatile anaesthetic giving analgesia at sub-anaesthetic doses [UK-SmPC].",
  pk: ["Onset after 6–10 inhalations in adults [UK-SmPC].", "Fluoride metabolite — dose-related nephrotoxicity at high doses [UK-SmPC]."],
  ind: { adult: ["Emergency relief of moderate–severe trauma pain in conscious patients [UK-SmPC]."], paed: ["Same, from 6 years [UK-SmPC]."] },
  adult: [["Trauma pain", "Self-administered under supervision: 3 mL by inhaler, inhaling intermittently; a second 3 mL only if needed; max 6 mL/day; not on consecutive days; max 15 mL/week [UK-SmPC]."]],
  paed: { tiers: ["≥ 6 y: as adults (may need more inhalations) [UK-SmPC].", "< 6 y: not indicated [UK-SmPC]."], transition: "Same from 6 years.", calcNote: "Fixed 3 mL bottles — no calculator." },
  adj: { renal: "Contraindicated in clinically significant renal impairment; caution with renal risk factors [UK-SmPC].", hepatic: "Liver injury reported; contraindicated after previous liver damage with methoxyflurane or halogenated anaesthetics [UK-SmPC]." },
  tox: { human: "Drowsiness to loss of consciousness, hypotension, respiratory depression; delayed high-output renal failure with repeated high doses [UK-SmPC].", animal: LD, manage: "Stop; cardiorespiratory support [UK-SmPC]." },
  contra: ["Use as an anaesthetic [UK-SmPC].", "Hypersensitivity to fluorinated anaesthetics; malignant hyperthermia susceptibility or family history [UK-SmPC].", "Liver damage after previous methoxyflurane/halogenated anaesthetic [UK-SmPC].", "Clinically significant renal impairment [UK-SmPC].", "Altered consciousness (incl. head injury, drugs, alcohol); cardiovascular instability; respiratory depression [UK-SmPC]."],
  ae: { common: ["Dizziness, somnolence (reversible) [UK-SmPC]."], serious: ["Nephrotoxicity if maximum dose exceeded [UK-SmPC]", "Liver injury (frequency not known) [UK-SmPC]"] },
  monitor: ["Level of consciousness, BP, breathing [UK-SmPC]."],
  local: notBT(),
  calc: [],
  sources: [UK("PENTHROX (methoxyflurane) 99.9% 3 mL inhalation vapour", 1939, "15 Jun 2026"), NEML_SRC],
  dose: { tagline: "'Green whistle' self-inhaled trauma analgesic — 3 mL, a second only if needed; max 6 mL/day and 15 mL/week.",
    cautionTitle: "Do not exceed the maximum dose (kidneys)", caution: "Methoxyflurane causes significant nephrotoxicity at high doses. Use the lowest effective dose to control pain; use with caution in the elderly or other patients with known risk factors for renal disease. The recommended maximum dose should not be exceeded [UK-SmPC].",
    adult: [{ ind: "Trauma pain", text: "3 mL inhaled; ≤ 6 mL/day." }],
    child: [{ ind: "≥ 6 y", text: "3 mL inhaled; ≤ 6 mL/day." }] }
});

FDB_M("zuclopenthixol", {
  inn: "Zuclopenthixol (acetate)", atc: "N05AF05", cls: "Thioxanthene antipsychotic (short-acting depot)",
  linked: ["haloperidol", "olanzapine", "lorazepam"],
  forms: ["Zuclopenthixol acetate injection 50 mg/mL (Clopixol Acuphase) — effect 2–3 days [UK-SmPC].", "Decanoate depot and dihydrochloride tablets also exist [UNVERIFIED-KNOWLEDGE]."],
  moa: "Dopamine D1/D2 receptor antagonist [UNVERIFIED-KNOWLEDGE].",
  pk: ["Deep IM; one dose lasts 2–3 days [UK-SmPC]."],
  ind: { adult: ["Initial treatment of acute psychosis, mania or exacerbation of chronic psychosis when 2–3 days of effect is wanted [UK-SmPC]."], paed: ["Not recommended [UK-SmPC]."] },
  adult: [["Acute psychosis", "50–150 mg (1–3 mL) deep IM, repeat after 2–3 days if needed (some need a dose at 1–2 days); max 400 mg and 4 injections per course; ≤ 2 weeks [UK-SmPC]."], ["Older people", "Max 100 mg per injection [UK-SmPC]."]],
  paed: { tiers: ["Not recommended [UK-SmPC]."], transition: "Adults.", calcNote: "Fixed-dose calculator (50–150 mg per injection)." },
  adj: { renal: "Renal failure: half the normal dose [UK-SmPC].", hepatic: "Half dose; monitor serum levels if possible [UK-SmPC].", other: "Older people: max 100 mg per injection [UK-SmPC]." },
  tox: { human: "Somnolence, coma, EPS, convulsions, hypotension, QT prolongation, torsade [UK-SmPC].", animal: LD, manage: "Supportive; do NOT give adrenaline [UK-SmPC]." },
  contra: ["Hypersensitivity [UK-SmPC].", "Circulatory collapse; depressed consciousness (alcohol, barbiturates, opioids); coma [UK-SmPC]."],
  ae: { common: ["Somnolence, EPS (akathisia, tremor, dystonia), dry mouth, weight gain [UK-SmPC]."], serious: ["Neuroleptic malignant syndrome [UK-SmPC]", "QT prolongation, sudden death [UK-SmPC]", "Increased mortality and stroke in elderly with dementia [UK-SmPC]", "Agranulocytosis (rare) [UK-SmPC]"] },
  monitor: ["Vital signs, consciousness, EPS after each injection [UNVERIFIED-KNOWLEDGE].", "ECG if cardiac risk [UK-SmPC]."],
  local: notBT("Haloperidol injection is on the NEML."),
  calc: [
    { drug: "zuclopenthixol", indication_id: "acute", label: "Acute psychosis — 50–150 mg deep IM per injection", route: "IM", population: ADULT,
      basis: "fixed", dose: { value: 50, value_max: 150, unit: "mg", per: "dose" }, interval_h: null, divided_doses: 1, caps: { max_single: 150, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "ampoule", strength: 50, unit: "mg/mL" }], rounding: "Nearest 0.5 mL", renal_note: "Renal failure: half the normal dose",
      flags: ["Repeat after 2–3 days if needed", "Max 400 mg and 4 injections per course", "Older people: max 100 mg"], sources: ["UK-SmPC"] }
  ],
  sources: [UK("Clopixol Acuphase (zuclopenthixol acetate 50 mg/mL) injection", 993, "Apr 2026"), NEML_SRC],
  dose: { tagline: "Short-acting depot antipsychotic for acute psychosis — 50–150 mg IM lasting 2–3 days; max 400 mg / 4 injections.",
    cautionTitle: "Increased mortality in older people with dementia", caution: "Data from two large observational studies showed that elderly people with dementia who are treated with antipsychotics are at a small increased risk of death compared with those who are not treated. There are insufficient data to give a firm estimate of the precise magnitude of the risk and the cause of the increased risk is not known. Clopixol-Acuphase is not licensed for the treatment of dementia-related behavioural disturbances [UK-SmPC].",
    adult: [{ ind: "Acute psychosis", text: "50–150 mg IM, repeat 2–3 days.", calc: ["acute"] }],
    child: [{ ind: "—", text: "Not recommended." }] }
});

})();
/* Brands (PharmEasy India, MedEx Bangladesh), 2026-12-11 */
(function(){ const B = {"dydrogesterone":{"IN":[["Dydrolast","Leeford Healthcare Ltd","Dydrolast 10Mg Strip Of 10 Tablets"],["Dydroboon","Mankind Pharmaceuticals Ltd","Dydroboon Strip Of 10 Tablets"],["Dydrosmart","Healing Pharma India Pvt Ltd","Dydrosmart 10Mg Strip Of 10 Tablets"]],"BD":[["Duphaston","UniMed UniHealth Pharmaceuticals Ltd","10 mg"],["D-gest","ACME Laboratories Ltd","10 mg"],["Progest","Popular Pharmaceuticals PLC","10 mg"]],"src":["https://pharmeasy.in/online-medicine-order/dydrolast-10mg-strip-of-10-tablets-4137424","https://pharmeasy.in/online-medicine-order/dydroboon-tablet-10-s-233408","https://pharmeasy.in/online-medicine-order/dydrosmart-10mg-strip-of-10-tablets-3783720","https://medex.com.bd/brands/5897/duphaston-10-mg-tablet","https://medex.com.bd/brands/35805/d-gest-10-mg-tablet","https://medex.com.bd/brands/28630/progest-10-mg-tablet"]},"erdosteine":{"IN":[["Erdostyne","Cipla Limited","Erdostyne 300Mg Strip Of 10 Capsules"],["Erdomac","Macleods Pharmaceuticals","Erdomac 300Mg Strip Of 10 Capsules"],["Erdomate","Lupin","Erdomate Strip Of 10 Capsules"]],"BD":[["Erdostin","NIPRO JMI Pharma Ltd","300 mg"],["Erdolyt","Ziska Pharmaceuticals Ltd","300 mg"],["Erdolin","UniMed UniHealth Pharmaceuticals Ltd","300 mg"]],"src":["https://pharmeasy.in/online-medicine-order/erdostyne-capsule-10-no-s-4190719","https://pharmeasy.in/online-medicine-order/erdomac-300mg-strip-of-10-capsules-4312589","https://pharmeasy.in/online-medicine-order/erdomate-capsule-10-no-s-4468215","https://medex.com.bd/brands/17185/erdostin-300-mg-capsule","https://medex.com.bd/brands/26726/erdolyt-300-mg-capsule","https://medex.com.bd/brands/30086/erdolin-300-mg-capsule"]},"zuclopenthixol":{"IN":[],"BD":[["Clopixol Acuphase","Lundbeck Pharmaceuticals Ltd","50 mg/ml"],["Clopixol","Lundbeck Pharmaceuticals Ltd","10 mg"],["Clopixol Depot","Lundbeck Pharmaceuticals Ltd","200 mg/ml"]],"src":["https://medex.com.bd/brands/4377/clopixol-acuphase-50-mg-injection","https://medex.com.bd/brands/4380/clopixol-depot-200-mg-injection"]}};
  Object.entries(B).forEach(([id,b]) => { if (window.FDB && window.FDB[id] && !((window.FDB[id].brands||{}).IN||[]).length) window.FDB[id].brands = b; }); })();
