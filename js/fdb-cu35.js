/* Clinical Disease Guide — Drug monograph database, batch CU-35 (10 Dec 2026): tibolone, nefopam, dosulepin, dihydrocodeine, benzydamine.
   Common non-US drugs: UK SmPCs (electronic medicines compendium, eMC).
   Same rules as js/fdb-a2.js. Uses FDB_M from js/fdb-a2.js (must load after it). */
(function () { // CU-35 scope
const NEML_SRC = ["BT-NEML", "National Essential Medicines List 2025 — Ministry of Health, Bhutan", ""];
const ISMP_SRC = ["ISMP", "ISMP list of high-alert medications in acute care settings — ISMP/ECRI", "https://home.ecri.org/blogs/guidance-insights-tools/high-alert-medications-in-acute-care-settings"];
const EMC = id => "https://www.medicines.org.uk/emc/product/" + id + "/smpc";
const notBT = (alt) => ({ neml: "Not on the Bhutan NEML 2025 [BT-NEML]." + (alt ? " " + alt : ""), strengths: "Not available through the Bhutan formulary.", stg: "Not in Bhutan STG 2024 [BT-STG]." });
const LD = "Animal LD50: Not established in primary source. [NEP]";
const ADULT = { min_age_months: 216, max_age_months: null, min_weight_kg: null, max_weight_kg: null };
const pop = (a, b, w1, w2) => ({ min_age_months: a, max_age_months: b, min_weight_kg: w1, max_weight_kg: w2 });

FDB_M("tibolone", {
  inn: "Tibolone", atc: "G03CX01", cls: "Synthetic steroid with oestrogenic, progestogenic and androgenic activity (HRT)", risk: "Standard",
  linked: ["estradiol", "raloxifene"],
  forms: ["Tablets 2.5 mg [UK-SmPC]."],
  moa: "Metabolites act on oestrogen, progesterone and androgen receptors in a tissue-specific way [UNVERIFIED-KNOWLEDGE].",
  pk: ["Same time each day; missed dose skipped if > 12 h late [UK-SmPC]."],
  ind: { adult: ["Oestrogen-deficiency symptoms in women more than 1 year after the menopause [UK-SmPC]."], paed: ["Not applicable."] },
  adult: [["Post-menopausal symptoms", "2.5 mg once daily; lowest effective dose for the shortest time [UK-SmPC]."], ["Starting", "Natural menopause: ≥ 12 months after last bleed; surgical menopause: at once [UK-SmPC]."], ["Switching HRT", "From sequential: the day after finishing; from continuous combined: any time [UK-SmPC]."], ["Progestogen", "Do not add a separate progestogen [UK-SmPC]."]],
  paed: { tiers: ["Not applicable."], transition: "—", calcNote: "Fixed." },
  adj: { hepatic: "Contraindicated in acute liver disease or abnormal liver tests [UK-SmPC].", other: "Over 60: weigh stroke risk [UK-SmPC]. Investigate unexplained bleeding before starting [UK-SmPC]." },
  tox: { human: "Low toxicity; nausea, vomiting, vaginal bleeding [UK-SmPC].", animal: "Acute toxicity in animals is very low [UK-SmPC].", manage: "Symptomatic; no antidote [UK-SmPC]." },
  contra: ["Pregnancy and breastfeeding [UK-SmPC].", "Known, past or suspected breast cancer; oestrogen-dependent tumours [UK-SmPC].", "Undiagnosed genital bleeding; untreated endometrial hyperplasia [UK-SmPC].", "Past or current VTE; thrombophilia; active or recent arterial thrombosis (angina, MI, stroke, TIA) [UK-SmPC].", "Acute or unresolved liver disease; porphyria; hypersensitivity [UK-SmPC]."],
  ae: { common: ["Lower abdominal pain, vaginal bleeding/spotting, breast tenderness, weight gain, abnormal hair growth, oedema [UNVERIFIED-KNOWLEDGE]."], serious: ["Stroke risk increased [UK-SmPC]", "Breast cancer recurrence [UK-SmPC]", "Endometrial cancer [UNVERIFIED-KNOWLEDGE]"] },
  monitor: ["Annual review; breast screening; investigate bleeding [UNVERIFIED-KNOWLEDGE]."],
  local: notBT("Specialist / private supply."),
  calc: [
    { drug: "tibolone", indication_id: "adult", label: "Post-menopausal symptoms — 2.5 mg once daily", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 2.5, unit: "mg", per: "dose" }, interval_h: 24, caps: { max_single: 2.5, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "tablet", strength: 2.5, unit: "mg", whole: true }], rounding: "1 tablet", flags: ["≥ 12 months after last natural period", "No added progestogen"], sources: ["UK-SmPC"] }
  ],
  sources: [["UK-SmPC", "Tibolone 2.5 mg tablets — SmPC, eMC product 11250, revised 13 Dec 2022", EMC(11250)], NEML_SRC],
  dose: { tagline: "Post-menopausal HRT alternative — 2.5 mg daily, at least a year after the last period; weigh stroke and breast-cancer risk.",
    adult: [{ ind: "Menopausal symptoms", text: "2.5 mg once daily.", calc: ["adult"] }],
    child: [{ ind: "—", text: "Not applicable." }] }
});

FDB_M("nefopam", {
  inn: "Nefopam", atc: "N02BG06", cls: "Non-opioid, non-NSAID centrally acting analgesic", risk: "Standard",
  linked: ["paracetamol", "tramadol"],
  forms: ["Tablets 30 mg (as hydrochloride) [UK-SmPC].", "Injection in some countries [UNVERIFIED-KNOWLEDGE]."],
  moa: "Inhibits serotonin, noradrenaline and dopamine reuptake centrally [UNVERIFIED-KNOWLEDGE].",
  pk: ["Higher peak levels in end-stage kidney disease [UK-SmPC]."],
  ind: { adult: ["Acute and chronic pain: post-operative, dental, musculoskeletal, trauma, cancer pain [UK-SmPC]."], paed: ["Not established under 12 [UK-SmPC]."] },
  adult: [["Pain", "Start 30–60 mg three times daily; range 30–90 mg three times daily [UK-SmPC]."], ["Elderly", "Start no more than 30 mg three times daily — confusion and hallucinations [UK-SmPC]."], ["End-stage kidney disease", "Reduce the daily dose [UK-SmPC]."]],
  paed: { tiers: ["Under 12: not established [UK-SmPC]."], transition: "Adult dosing from 12 (label silent on 12–17) [UNVERIFIED-KNOWLEDGE].", calcNote: "Fixed." },
  adj: { renal: "ESRD: reduce daily dose [UK-SmPC].", other: "May colour urine pink [UNVERIFIED-KNOWLEDGE]." },
  tox: { human: "Coma, convulsions, hallucinations, agitation; tachycardia with hyperdynamic circulation [UK-SmPC].", animal: LD, manage: "Supportive; activated charcoal; diazepam for seizures/hallucinations; beta-blockers for cardiovascular effects [UK-SmPC]." },
  contra: ["History of convulsive disorders [UK-SmPC].", "Taking MAO inhibitors [UK-SmPC].", "Hypersensitivity [UK-SmPC]."],
  ae: { common: ["Nausea, nervousness, dry mouth, light-headedness, dizziness, sweating [UK-SmPC]."], serious: ["Convulsions, confusion, hallucinations [UK-SmPC]", "Urinary retention, tachycardia, syncope [UK-SmPC]", "Anaphylaxis, angioedema [UK-SmPC]", "Drug dependence (rare) [UK-SmPC]"] },
  monitor: ["Confusion in older people; urinary retention [UNVERIFIED-KNOWLEDGE]."],
  local: notBT("Paracetamol/NSAIDs per NEML."),
  calc: [
    { drug: "nefopam", indication_id: "adult", label: "Pain — 30–60 mg three times daily (max 90 mg TDS)", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 30, value_max: 60, unit: "mg", per: "dose" }, interval_h: 8, caps: { max_single: 90, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "tablet", strength: 30, unit: "mg", whole: true }], rounding: "1–2 tablets",
      renal: [{ crcl_min: 0, crcl_max: 14.999, action: "reduce_dose", set_value: 30, note: "End-stage kidney disease: reduce daily dose (start 30 mg)" }],
      flags: ["Elderly: start 30 mg TDS", "Range 30–90 mg TDS", "Not with MAOIs or epilepsy"], sources: ["UK-SmPC"] }
  ],
  sources: [["UK-SmPC", "Nefopam hydrochloride 30 mg film-coated tablets — SmPC, eMC product 11667, revised 5 Mar 2026", EMC(11667)], NEML_SRC],
  dose: { tagline: "Non-opioid central analgesic — 30–60 mg three times daily (elderly 30 mg); never with epilepsy or MAOIs.",
    adult: [{ ind: "Pain", text: "30–60 mg TDS; max 90 mg TDS.", calc: ["adult"] }],
    child: [{ ind: "—", text: "Not under 12." }] }
});

FDB_M("dosulepin", {
  inn: "Dosulepin", atc: "N06AA16", cls: "Tricyclic antidepressant", risk: "Standard",
  linked: ["amitriptyline", "imipramine", "clomipramine"],
  forms: ["Capsules 25 mg; tablets 75 mg [UK-SmPC]."],
  moa: "Inhibits noradrenaline and serotonin reuptake [UNVERIFIED-KNOWLEDGE].",
  pk: ["Toxicity starts 4–6 h after overdose [UK-SmPC]."],
  ind: { adult: ["Depression, especially with anxiety — only if other treatments not tolerated or ineffective (toxic in overdose); new starts by specialists [UK-SmPC]."], paed: ["Not recommended [UK-SmPC]."] },
  adult: [["Depression", "Start 75 mg/day divided or at night; increase to 150 mg/day; up to 225 mg in hospital [UK-SmPC]."], ["Regimens", "25–50 mg three times daily, or 75–150 mg at night (smaller dose for the first few days) [UK-SmPC]."], ["Elderly", "Start 50–75 mg daily; half the adult dose may suffice [UK-SmPC]."]],
  paed: { tiers: ["Not recommended [UK-SmPC]."], transition: "Adults.", calcNote: "Fixed." },
  adj: { hepatic: "Contraindicated in severe liver disease [UK-SmPC].", other: "Prescribe small quantities — dangerous in overdose [UNVERIFIED-KNOWLEDGE]." },
  tox: { human: "> 5 mg/kg needs medical attention; any child ingestion needs assessment. Dry mouth, agitation, seizures, dilated pupils, arrhythmias, hypotension, coma, respiratory depression [UK-SmPC].", animal: LD, manage: "Airway, ventilation, IV sodium bicarbonate for acidosis/arrhythmia; activated charcoal within 2 h; monitor ECG ≥ 6 h; no flumazenil; specialist advice before antiarrhythmics [UK-SmPC]." },
  contra: ["Recent myocardial infarction; any heart block or arrhythmia [UK-SmPC].", "Mania [UK-SmPC].", "Severe liver disease [UK-SmPC].", "Hypersensitivity [UK-SmPC]."],
  ae: { common: ["Dry mouth, blurred vision, tachycardia, constipation, urinary hesitancy, drowsiness, sweating, postural hypotension, tremor [UK-SmPC]."], serious: ["Arrhythmias [UNVERIFIED-KNOWLEDGE]", "Hyponatraemia [UK-SmPC]", "Raised eye pressure [UK-SmPC]", "Suicidal thoughts in young adults [UNVERIFIED-KNOWLEDGE]"] },
  monitor: ["Mood and suicidality; ECG in heart disease [UNVERIFIED-KNOWLEDGE]."],
  local: notBT("Amitriptyline/fluoxetine per NEML."),
  calc: [
    { drug: "dosulepin", indication_id: "adult", label: "Depression — 75 mg/day to start (target 150 mg/day)", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 75, unit: "mg", per: "day" }, divided_doses: 1, interval_h: 24, caps: { max_daily: 225, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "capsule", strength: 25, unit: "mg", whole: true }], rounding: "3 × 25 mg at night (or 25 mg TDS)",
      flags: ["Usual 150 mg/day; 225 mg in hospital", "Elderly: start 50–75 mg", "Toxic in overdose"], sources: ["UK-SmPC"] }
  ],
  sources: [["UK-SmPC", "Dosulepin capsules 25 mg — SmPC, eMC product 101603, revised 12 Oct 2026", EMC(101603)], NEML_SRC],
  dose: { tagline: "Tricyclic antidepressant, second-line because of overdose toxicity — 75 mg/day rising to 150 mg.",
    cautionTitle: "Toxic in overdose",
    caution: "Due to its toxicity in overdose, dosulepin should only be used in patients intolerant of, or unresponsive to, alternative treatment options [UK-SmPC].",
    adult: [{ ind: "Depression", text: "75 mg/day → 150 mg/day.", calc: ["adult"] }],
    child: [{ ind: "—", text: "Not recommended." }] }
});

FDB_M("dihydrocodeine", {
  inn: "Dihydrocodeine", atc: "N02AA08", cls: "Opioid analgesic (codeine analogue)", risk: "High-alert medication (opioid, oral) [ISMP]",
  linked: ["codeine", "tramadol", "morphine", "naloxone", "paracetamol"],
  forms: ["Prolonged-release tablets 60, 90, 120 mg [UK-SmPC].", "Immediate-release 30 mg tablets and co-dydramol (10 mg with paracetamol 500 mg) [UK-SmPC]."],
  moa: "Mu-opioid agonist [UNVERIFIED-KNOWLEDGE].",
  pk: ["Prolonged-release: every 12 h [UK-SmPC]."],
  ind: { adult: ["Severe chronic pain, including cancer pain (PR tablets) [UK-SmPC].", "Mild to moderate pain (co-dydramol) [UK-SmPC]."], paed: ["Over 12 years only [UK-SmPC]."] },
  adult: [["PR tablets", "60–120 mg every 12 h [UK-SmPC]."], ["Co-dydramol 10/500", "1–2 tablets every 4–6 h; max 8 tablets/24 h [UK-SmPC]."], ["Elderly", "Reduce the dose [UK-SmPC]."], ["Before starting", "Agree a plan for stopping to limit addiction and withdrawal [UK-SmPC]."]],
  paed: { tiers: ["> 12 y: PR 60–120 mg every 12 h [UK-SmPC].", "Co-dydramol 12–15 y: 1 tablet every 4–6 h, max 4/day [UK-SmPC].", "≤ 12 y: not recommended [UK-SmPC]."], transition: "Adult dose from 16 (co-dydramol).", calcNote: "Fixed." },
  adj: { renal: "Reduce dose [UNVERIFIED-KNOWLEDGE].", hepatic: "Reduce dose [UNVERIFIED-KNOWLEDGE].", other: "Caution with head injury, raised ICP, opioid dependence history [UK-SmPC]." },
  tox: { human: "Somnolence to coma, miosis, rhabdomyolysis, pulmonary oedema, bradycardia, hypotension, respiratory depression [UK-SmPC].", animal: LD, manage: "Airway and ventilation; naloxone 0.4–2 mg IV (child 0.01 mg/kg), repeat every 2 min or infuse [UK-SmPC]." },
  contra: ["Hypersensitivity [UK-SmPC].", "Severe respiratory depression; severe COPD; severe cor pulmonale; severe asthma or during an asthma attack [UK-SmPC].", "Paralytic ileus; acute alcoholism [UK-SmPC].", "Pain after tonsillectomy or adenoidectomy in children under 18 (deaths in CYP2D6 ultra-rapid metabolisers) [FDA]."],
  ae: { common: ["Constipation, nausea, drowsiness, dizziness [UNVERIFIED-KNOWLEDGE]."], serious: ["Respiratory depression [UK-SmPC]", "Dependence and withdrawal [UK-SmPC]"] },
  monitor: ["Pain, sedation, breathing, bowel habit [UNVERIFIED-KNOWLEDGE]."],
  local: notBT("Codeine/tramadol/morphine per NEML."),
  calc: [
    { drug: "dihydrocodeine", indication_id: "pr", label: "Severe chronic pain — PR 60–120 mg every 12 h", route: "PO", population: pop(156, null, null, null),
      basis: "fixed", dose: { value: 60, value_max: 120, unit: "mg", per: "dose" }, interval_h: 12, caps: { max_single: 120, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "PR tablet", strength: 60, unit: "mg", whole: true }], rounding: "1–2 tablets, swallow whole", flags: ["Elderly: reduce", "Plan for stopping"], sources: ["UK-SmPC"] }
  ],
  sources: [["UK-SmPC", "Dihydrocodeine 60 mg prolonged-release tablets — SmPC, eMC product 15263, revised 20 Feb 2025", EMC(15263)], ["UK-SmPC-2", "Co-dydramol 10 mg/500 mg tablets — SmPC, eMC product 4180, revised 11 Jul 2025", EMC(4180)], ISMP_SRC, NEML_SRC],
  dose: { tagline: "Codeine-like opioid — PR 60–120 mg every 12 h for severe chronic pain; co-dydramol 1–2 tablets 4–6-hourly.",
    adult: [{ ind: "Severe chronic pain", text: "PR 60–120 mg 12-hourly.", calc: ["pr"] }, { ind: "Co-dydramol", text: "1–2 tablets 4–6-hourly; max 8/day." }],
    child: [{ ind: "> 12 y", text: "PR as adults; co-dydramol 12–15 y max 4/day.", calc: ["pr"] }] }
});

FDB_M("benzydamine", {
  inn: "Benzydamine", atc: "A01AD02", cls: "Locally acting NSAID (mouthwash, spray)", risk: "Standard",
  linked: ["chlorhexidine"],
  forms: ["Mouthwash 0.15% [UK-SmPC].", "Oromucosal spray 0.15% [UNVERIFIED-KNOWLEDGE]."],
  moa: "Local anti-inflammatory and anaesthetic action [UNVERIFIED-KNOWLEDGE].",
  pk: ["Spit out after use [UK-SmPC]."],
  ind: { adult: ["Painful mouth and throat inflammation: post-tonsillectomy, nasogastric tube, pharyngitis, aphthous and radiation ulcers, after dental surgery [UK-SmPC]."], paed: ["Mouthwash from 13 years [UK-SmPC]."] },
  adult: [["Mouthwash", "Rinse or gargle 15 mL every 1½–3 h as needed; dilute if it stings; ≤ 7 days without supervision [UK-SmPC]."]],
  paed: { tiers: ["≥ 13 y: as adults [UK-SmPC].", "≤ 12 y: mouthwash not to be used [UK-SmPC]."], transition: "As adults.", calcNote: "Topical — no calculator." },
  adj: { other: "Stinging is common — dilute [UK-SmPC]." },
  tox: { human: "Only with swallowing large amounts (> 300 mg): GI upset, dizziness, hallucinations, agitation [UK-SmPC].", animal: LD, manage: "Symptomatic and hydration [UK-SmPC]." },
  contra: ["Hypersensitivity [UK-SmPC]."],
  ae: { common: ["Oral numbness, stinging [UNVERIFIED-KNOWLEDGE]."], serious: ["Hypersensitivity, bronchospasm (rare) [UNVERIFIED-KNOWLEDGE]"] },
  monitor: ["Review if not better in 7 days [UK-SmPC]."],
  local: notBT("Chlorhexidine/saline mouthwash."),
  calc: [],
  sources: [["UK-SmPC", "Benzydamine 0.15% w/v mouthwash — SmPC, eMC product 3347, revised Oct 2025", EMC(3347)], NEML_SRC],
  dose: { tagline: "Anti-inflammatory mouthwash for sore mouth/throat — 15 mL every 1½–3 h, spat out; from 13 years.",
    adult: [{ ind: "Sore mouth/throat", text: "15 mL rinse every 1½–3 h." }],
    child: [{ ind: "≥ 13 y", text: "As adults." }, { ind: "≤ 12 y", text: "Not for use." }] }
});

})();
/* Brands (PharmEasy India, MedEx Bangladesh), 2026-12-09 */
(function(){ const B = {"tibolone":{"IN":[["Sibolone","Serum Institute Of India Private Limited","Sibolone 2.5Mg Strip Of 15 Tablets"]],"BD":[["Menorest","Renata PLC","2.5 mg"],["Renorma","Square Pharmaceuticals PLC","2.5 mg"],["Tibo","Popular Pharmaceuticals PLC","2.5 mg"]],"src":["https://pharmeasy.in/online-medicine-order/sibolone-2-5mg-strip-of-15-tablets-24311","https://medex.com.bd/brands/5928/menorest-25-mg-tablet","https://medex.com.bd/brands/5929/renorma-25-mg-tablet","https://medex.com.bd/brands/5930/tibo-25-mg-tablet"]},"nefopam":{"IN":[["Nefosar","Abbott India Ltd","Nefosar 30Mg Strip Of 10 Tablets"],["Nefobid","Adn Lifesciences","Nefobid 30Mg Strip Of 10 Tablets"]],"BD":[["Efopam","Eskayef Pharmaceuticals Ltd","30 mg"],["Neforex","Incepta Pharmaceuticals Ltd","30 mg"]],"src":["https://pharmeasy.in/online-medicine-order/nefosar-30mg-strip-of-10-tablets-212960","https://pharmeasy.in/online-medicine-order/nefobid-30mg-strip-of-10-tablets-4380346","https://medex.com.bd/brands/29940/efopam-30-mg-tablet","https://medex.com.bd/brands/33846/neforex-30-mg-tablet"]},"dosulepin":{"IN":[["Prothiaden","Abbott India Ltd","Prothiaden M Strip Of 10 Tablets"]],"BD":[],"src":["https://pharmeasy.in/online-medicine-order/prothiaden-m-tab-694"]},"benzydamine":{"IN":[["Soothex","Win-Medicare Pvt Ltd","Soothex Bottle Of 100Ml Gargle"],["Rinse Off","Indoco Remedies Ltd","Rinse Off Bottle Of 150Ml Mouth Wash"]],"BD":[["Benostar","Square Pharmaceuticals PLC","0.15%"],["Oryza","Incepta Pharmaceuticals Ltd","0.15%"],["Bester","The IBN SINA Pharmaceutical PLC","0.15%"]],"src":["https://pharmeasy.in/online-medicine-order/maxtra-gargle-120ml-229822","https://pharmeasy.in/online-medicine-order/soothex-bottle-of-100ml-gargle-4306793","https://pharmeasy.in/online-medicine-order/rinse-off-bottle-of-150ml-mouth-wash-4476523","https://medex.com.bd/brands/26169/benostar-015-mouthwash","https://medex.com.bd/brands/27633/oryza-015-mouthwash","https://medex.com.bd/brands/34905/bester-015-mouthwash"]}};
  Object.entries(B).forEach(([id,b]) => { if (window.FDB && window.FDB[id] && !((window.FDB[id].brands||{}).IN||[]).length) window.FDB[id].brands = b; }); })();
