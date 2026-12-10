/* Clinical Disease Guide — Drug monograph database, batch FX-30 (10 Dec 2026): lomefloxacin, mipomersen, mobocertinib, moxetumomab-pasudotox, necitumumab.
   Remaining index drugs with current labels. Sources: FDA labels (DailyMed set IDs) unless tagged otherwise.
   Same rules as js/fdb-a2.js. Uses FDB_M from js/fdb-a2.js (must load after it). */
(function () { // FX-30 scope
const NEML_SRC = ["BT-NEML", "National Essential Medicines List 2025 — Ministry of Health, Bhutan", ""];
const ISMP_SRC = ["ISMP", "ISMP list of high-alert medications in acute care settings — ISMP/ECRI", "https://home.ecri.org/blogs/guidance-insights-tools/high-alert-medications-in-acute-care-settings"];
const CU_DM = id => "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=" + id;
const notBT = (alt) => ({ neml: "Not on the Bhutan NEML 2025 [BT-NEML]." + (alt ? " " + alt : ""), strengths: "Not available through the Bhutan formulary.", stg: "Not in Bhutan STG 2024 [BT-STG]." });
const LD = "Animal LD50: Not established in primary source. [NEP]";
const ADULT = { min_age_months: 216, max_age_months: null, min_weight_kg: null, max_weight_kg: null };
const pop = (a, b, w1, w2) => ({ min_age_months: a, max_age_months: b, min_weight_kg: w1, max_weight_kg: w2 });
const DISC = "Discontinued in the US — last FDA label shown; check local availability.";
const ONC = "High-alert medication (antineoplastic agent) [ISMP]";

FDB_M("lomefloxacin", {
  inn: "Lomefloxacin", atc: "J01MA07", cls: "Fluoroquinolone antibacterial",
  linked: ["ciprofloxacin", "norfloxacin", "ofloxacin"],
  forms: ["Tablets 400 mg, scored [FDA].", DISC],
  moa: "Inhibits bacterial DNA gyrase [UNVERIFIED-KNOWLEDGE].",
  pk: ["Renal excretion; take in the evening to cut phototoxicity [FDA]."],
  ind: { adult: ["Mild–moderate AECB (H. influenzae, M. catarrhalis — not when S. pneumoniae likely), uncomplicated cystitis, complicated UTI; surgical prophylaxis (TURP) [FDA]."], paed: ["Not for children [UNVERIFIED-KNOWLEDGE]."] },
  adult: [["AECB", "400 mg once daily for 10 days [FDA]."], ["Cystitis (E. coli, women)", "400 mg once daily for 3 days [FDA]."], ["Cystitis (other organisms)", "400 mg once daily for 10 days [FDA]."], ["Complicated UTI", "400 mg once daily for 14 days [FDA]."], ["CrCl 10–39", "400 mg first dose, then 200 mg once daily [FDA]."]],
  paed: { tiers: ["Not established [UNVERIFIED-KNOWLEDGE]."], transition: "Adults.", calcNote: "Fixed; renal step." },
  adj: { renal: "CrCl > 10 to < 40: 400 mg load then 200 mg daily [FDA].", other: "Separate antacids, sucralfate, buffered didanosine (4 h before / 2 h after) [FDA]." },
  tox: { human: "—", animal: LD, manage: "Supportive [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Hypersensitivity to lomefloxacin or any quinolone [FDA]."],
  ae: { common: ["Headache 3.6%, nausea 3.5%, photosensitivity 2.3%, dizziness, diarrhoea, abdominal pain [FDA]."], serious: ["Moderate–severe phototoxicity, even through glass [FDA]", "Seizures, CNS stimulation [FDA]", "Tendon rupture, QT prolongation (class) [UNVERIFIED-KNOWLEDGE]"] },
  monitor: ["Sun avoidance during and after the course [FDA]."],
  local: notBT(),
  calc: [
    { drug: "lomefloxacin", indication_id: "adult", label: "AECB / UTI — 400 mg once daily", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 400, unit: "mg", per: "dose" }, interval_h: 24, caps: { max_single: 400, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "tablet", strength: 400, unit: "mg" }], rounding: "Half tablets",
      renal: [{ crcl_min: 10.001, crcl_max: 39.999, action: "reduce_dose", set_value: 200, note: "CrCl 10–39: 400 mg first dose, then 200 mg daily" }],
      flags: ["Avoid sunlight; dose in the evening", "3–14 days by indication"], sources: ["FDA"] }
  ],
  sources: [["FDA", "MAXAQUIN (lomefloxacin) tablets — NDA020013, label 2005 (Drugs@FDA)", "https://www.accessdata.fda.gov/drugsatfda_docs/label/2005/20013s015lbl.pdf"], NEML_SRC],
  dose: { tagline: "Older fluoroquinolone for chest and urinary infections — 400 mg once daily; marked phototoxicity.",
    adult: [{ ind: "AECB / UTI", text: "400 mg daily, 3–14 days.", calc: ["adult"] }],
    child: [{ ind: "—", text: "Not for children." }] }
});

FDB_M("mipomersen", {
  inn: "Mipomersen", atc: "C10AX11", cls: "ApoB-100 antisense oligonucleotide",
  linked: ["lomitapide", "evolocumab", "alirocumab"],
  forms: ["Prefilled syringe 200 mg/mL (1 mL) [FDA].", "REMS-restricted [FDA].", DISC],
  moa: "Blocks apoB-100 mRNA, lowering LDL production [UNVERIFIED-KNOWLEDGE].",
  pk: ["—"],
  ind: { adult: ["Homozygous familial hypercholesterolaemia, with lipid-lowering drugs and diet [FDA]."], paed: ["Not established [FDA]."] },
  adult: [["HoFH", "200 mg SC once weekly, same day each week [FDA]."], ["Liver", "Check ALT, AST, ALP, bilirubin first; hold if ALT or AST ≥ 3× ULN [FDA]."]],
  paed: { tiers: ["Not established [FDA]."], transition: "Adults.", calcNote: "Fixed 200 mg weekly." },
  adj: { hepatic: "Contraindicated in moderate–severe impairment or active liver disease [FDA]." },
  tox: { human: "—", animal: LD, manage: "Supportive [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Moderate or severe hepatic impairment, active liver disease, unexplained persistent transaminase rise [FDA].", "Sensitivity to components [FDA]."],
  ae: { common: ["Injection-site reactions (84%), flu-like symptoms (30%), nausea, headache, ALT rise [FDA]."], serious: ["Hepatotoxicity and hepatic steatosis (boxed) [FDA]"] },
  monitor: ["LFTs per label schedule; lipids [FDA]."],
  local: notBT(),
  calc: [
    { drug: "mipomersen", indication_id: "hofh", label: "HoFH — 200 mg SC once weekly", route: "SC", population: ADULT,
      basis: "fixed", dose: { value: 200, unit: "mg", per: "dose" }, interval_h: 168, caps: { max_single: 200, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "prefilled syringe", strength: 200, unit: "mg/mL" }], rounding: "Syringe", flags: ["Hold if ALT/AST ≥ 3× ULN"], sources: ["FDA"] }
  ],
  sources: [["FDA", "KYNAMRO (mipomersen sodium) injection — NDA203568, label revised 2019-03 (Drugs@FDA)", "https://www.accessdata.fda.gov/drugsatfda_docs/label/2019/203568s011lbl.pdf"], NEML_SRC],
  dose: { tagline: "Weekly SC antisense drug for homozygous FH — 200 mg weekly; liver monitoring under REMS.",
    boxedTitle: "WARNING: RISK OF HEPATOTOXICITY",
    boxed: "KYNAMRO can cause elevations in transaminases. In the KYNAMRO clinical trial in patients with HoFH, 4 (12%) of the 34 patients treated with KYNAMRO compared with 0% of the 17 patients treated with placebo had at least one elevation in alanine aminotransferase (ALT) ≥3x upper limit of normal (ULN). There were no concomitant clinically meaningful elevations of total bilirubin, international normalized ratio (INR) or partial thromboplastin time (PTT). KYNAMRO also increases hepatic fat, with or without concomitant increases in transaminases. In the trials in patients with heterozygous familial hypercholesterolemia (HeFH) and hyperlipidemia, the median absolute increase in hepatic fat was 10% after 26 weeks of treatment, from 0% at baseline, measured by magnetic resonance imaging (MRI). Hepatic steatosis is a risk factor for advanced liver disease, including steatohepatitis and cirrhosis. Measure ALT, AST, alkaline phosphatase, and total bilirubin before initiating treatment and then ALT, AST regularly as recommended. During treatment, withhold the dose of KYNAMRO if the ALT or AST are ≥3 x ULN. Discontinue KYNAMRO for clinically significant liver toxicity. Because of the risk of hepatotoxicity, KYNAMRO is available only through a restricted program under a Risk Evaluation and Mitigation Strategy (REMS) called the KYNAMRO REMS. Prescribe KYNAMRO only to patients with a clinical or laboratory diagnosis consistent with HoFH. The safety and effectiveness of KYNAMRO have not been established in patients with hypercholesterolemia who do not have HoFH.",
    adult: [{ ind: "HoFH", text: "200 mg SC weekly.", calc: ["hofh"] }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("mobocertinib", {
  inn: "Mobocertinib", atc: "L01EB10", cls: "EGFR exon 20 insertion kinase inhibitor", risk: ONC,
  linked: ["amivantamab", "osimertinib", "afatinib"],
  forms: ["Capsules 40 mg [FDA].", DISC],
  moa: "Irreversibly inhibits EGFR with exon 20 insertions [UNVERIFIED-KNOWLEDGE].",
  pk: ["CYP3A substrate — avoid strong/moderate inhibitors [FDA]."],
  ind: { adult: ["Advanced NSCLC with EGFR exon 20 insertion after platinum chemotherapy (accelerated approval) [FDA]."], paed: ["Not established [UNVERIFIED-KNOWLEDGE]."] },
  adult: [["NSCLC", "160 mg once daily with or without food [FDA]."], ["Severe kidney impairment (eGFR < 30)", "Halve the dose (160 → 80 mg) and monitor QTc more often [FDA]."]],
  paed: { tiers: ["Not established [UNVERIFIED-KNOWLEDGE]."], transition: "Adults.", calcNote: "Fixed; renal step." },
  adj: { renal: "eGFR < 30: about 50% dose [FDA]." },
  tox: { human: "QT prolongation [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "ECG monitoring; supportive [UNVERIFIED-KNOWLEDGE]." },
  contra: ["None [FDA]."],
  ae: { common: ["Diarrhoea, rash, stomatitis, vomiting, poor appetite, paronychia, nausea, musculoskeletal pain, dry skin, fatigue, cough, itch, weight loss [FDA]."], serious: ["QTc prolongation and torsades (boxed) [FDA]", "Interstitial lung disease [FDA]", "Heart failure / reduced LVEF [FDA]", "Severe diarrhoea with dehydration [FDA]", "Embryo-fetal toxicity [FDA]"] },
  monitor: ["ECG and electrolytes at baseline and periodically; LVEF [FDA]."],
  local: notBT(),
  calc: [
    { drug: "mobocertinib", indication_id: "nsclc", label: "NSCLC exon 20 — 160 mg once daily", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 160, unit: "mg", per: "dose" }, interval_h: 24, caps: { max_single: 160, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "capsule", strength: 40, unit: "mg", whole: true }], rounding: "Whole capsules",
      renal: [{ crcl_min: 0, crcl_max: 29.999, action: "reduce_dose", set_value: 80, note: "eGFR < 30: 80 mg daily; more frequent QTc checks" }],
      flags: ["Avoid QT-prolonging drugs and CYP3A inhibitors"], sources: ["FDA"] }
  ],
  sources: [["FDA", "EXKIVITY (mobocertinib) capsules — NDA215310, label revised 2023-09 (Drugs@FDA)", "https://www.accessdata.fda.gov/drugsatfda_docs/label/2023/215310s003lbl.pdf"], ISMP_SRC, NEML_SRC],
  dose: { tagline: "Oral EGFR exon 20 inhibitor for NSCLC — 160 mg once daily; QTc monitoring (boxed).",
    boxedTitle: "WARNING: QTc PROLONGATION AND TORSADES DE POINTES",
    boxed: "EXKIVITY can cause life-threatening heart rate-corrected QT (QTc) prolongation, including Torsades de Pointes, which can be fatal, and requires monitoring of QTc and electrolytes at baseline and periodically during treatment. Increase monitoring frequency in patients with risk factors for QTc prolongation. Avoid use of concomitant drugs which are known to prolong the QTc interval and use of strong or moderate CYP3A inhibitors with EXKIVITY, which may further prolong the QTc. Withhold, reduce the dose, or permanently discontinue EXKIVITY based on the severity of QTc prolongation.",
    adult: [{ ind: "NSCLC", text: "160 mg daily.", calc: ["nsclc"] }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("moxetumomab-pasudotox", {
  inn: "Moxetumomab pasudotox", atc: "L01FB02", cls: "Anti-CD22 immunotoxin", risk: ONC,
  linked: ["cladribine", "pentostatin", "rituximab"],
  forms: ["Powder for infusion 1 mg vial [FDA].", "Withdrawn from the market in 2023 [UNVERIFIED-KNOWLEDGE]."],
  moa: "Anti-CD22 Fv fused to Pseudomonas exotoxin A; kills CD22+ cells [UNVERIFIED-KNOWLEDGE].",
  pk: ["—"],
  ind: { adult: ["Relapsed/refractory hairy cell leukaemia after ≥ 2 therapies incl. a purine analogue [FDA]."], paed: ["Not established [UNVERIFIED-KNOWLEDGE]."] },
  adult: [["HCL", "0.04 mg/kg IV over 30 min on days 1, 3 and 5 of each 28-day cycle [FDA]."], ["Supportive", "Hydrate; consider low-dose aspirin days 1–8; premedicate with paracetamol, antihistamine and H2 blocker [FDA]."], ["Kidney", "Not recommended if CrCl ≤ 29 [FDA]."]],
  paed: { tiers: ["Not established [UNVERIFIED-KNOWLEDGE]."], transition: "Adults.", calcNote: "mg/kg." },
  adj: { renal: "Not recommended if CrCl ≤ 29 [FDA]." },
  tox: { human: "—", animal: LD, manage: "Supportive [UNVERIFIED-KNOWLEDGE]." },
  contra: ["None [FDA]."],
  ae: { common: ["Infusion reactions, oedema, nausea, fatigue, headache, fever, constipation, anaemia, diarrhoea [FDA]."], serious: ["Capillary leak syndrome (boxed) [FDA]", "Haemolytic uraemic syndrome (boxed) [FDA]", "Renal toxicity; electrolyte disturbance [FDA]"] },
  monitor: ["Weight, BP, Hb, platelets, creatinine, electrolytes before each dose and day 8 [FDA]."],
  local: notBT(),
  calc: [
    { drug: "moxetumomab-pasudotox", indication_id: "hcl", label: "HCL — 0.04 mg/kg IV days 1, 3, 5 of 28", route: "IV", population: ADULT,
      basis: "mg_per_kg", dose: { value: 0.04, unit: "mg", per: "dose" }, interval_h: 48, caps: {}, weight_basis: "actual",
      formulations: [{ form: "vial", strength: 1, unit: "mg/vial" }], rounding: "0.01 mg",
      renal: [{ crcl_min: 0, crcl_max: 29.999, action: "avoid", note: "CrCl ≤ 29: not recommended" }],
      flags: ["Premedicate; hydrate"], sources: ["FDA"] }
  ],
  sources: [["FDA", "LUMOXITI (moxetumomab pasudotox-tdfk) for injection — BLA761104, label revised 2020-08 (Drugs@FDA)", "https://www.accessdata.fda.gov/drugsatfda_docs/label/2020/761104s003lbl.pdf"], ISMP_SRC, NEML_SRC],
  dose: { tagline: "Anti-CD22 immunotoxin for relapsed hairy cell leukaemia — 0.04 mg/kg IV on days 1, 3, 5 every 28 days.",
    boxedTitle: "WARNING: CAPILLARY LEAK SYNDROME and HEMOLYTIC UREMIC SYNDROME",
    boxed: "Capillary Leak Syndrome (CLS), including life-threatening cases, occurred in patients receiving LUMOXITI. Monitor weight and blood pressure; check labs, including albumin, if CLS is suspected. Delay dosing or discontinue LUMOXITI as recommended. Hemolytic Uremic Syndrome (HUS), including life-threatening cases, occurred in patients receiving LUMOXITI. Monitor hemoglobin, platelet count, serum creatinine, and ensure adequate hydration. Discontinue LUMOXITI in patients with HUS.",
    adult: [{ ind: "HCL", text: "0.04 mg/kg d1/3/5.", calc: ["hcl"] }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("necitumumab", {
  inn: "Necitumumab", atc: "L01FE03", cls: "Anti-EGFR monoclonal antibody (IgG1)", risk: ONC,
  linked: ["gemcitabine", "cisplatin", "cetuximab"],
  forms: ["Injection 800 mg/50 mL (16 mg/mL) [FDA]."],
  moa: "Blocks EGFR ligand binding [UNVERIFIED-KNOWLEDGE].",
  pk: ["—"],
  ind: { adult: ["First-line metastatic squamous NSCLC, with gemcitabine and cisplatin [FDA].", "Not for non-squamous NSCLC [FDA]."], paed: ["Not established [UNVERIFIED-KNOWLEDGE]."] },
  adult: [["Squamous NSCLC", "800 mg (flat) IV over 60 min on days 1 and 8 of each 3-week cycle [FDA]."]],
  paed: { tiers: ["Not established [UNVERIFIED-KNOWLEDGE]."], transition: "Adults.", calcNote: "Fixed 800 mg." },
  adj: {},
  tox: { human: "—", animal: LD, manage: "Supportive [UNVERIFIED-KNOWLEDGE]." },
  contra: ["None [FDA]."],
  ae: { common: ["Rash and hypomagnesaemia (≥ 30%) [FDA]."], serious: ["Cardiopulmonary arrest / sudden death 3% (boxed) [FDA]", "Hypomagnesaemia 83%, severe 20% (boxed) [FDA]", "Venous and arterial thromboembolism [FDA]", "Severe skin toxicity, infusion reactions [FDA]"] },
  monitor: ["Mg, K, Ca before each dose and ≥ 8 weeks after [FDA]."],
  local: notBT(),
  calc: [
    { drug: "necitumumab", indication_id: "nsclc", label: "Squamous NSCLC — 800 mg IV days 1 and 8 every 3 weeks", route: "IV", population: ADULT,
      basis: "fixed", dose: { value: 800, unit: "mg", per: "dose" }, interval_h: 168, caps: { max_single: 800, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "vial", strength: 16, unit: "mg/mL" }], rounding: "Vial", flags: ["With gemcitabine + cisplatin", "Day 15 off"], sources: ["FDA"] }
  ],
  sources: [["FDA", "PORTRAZZA (necitumumab) injection — BLA125547, label 2015-11 (Drugs@FDA)", "https://www.accessdata.fda.gov/drugsatfda_docs/label/2015/125547s000lbl.pdf"], ISMP_SRC, NEML_SRC],
  dose: { tagline: "Anti-EGFR antibody for squamous NSCLC with gemcitabine–cisplatin — 800 mg IV days 1 and 8 every 3 weeks.",
    boxedTitle: "WARNING: CARDIOPULMONARY ARREST and HYPOMAGNESEMIA",
    boxed: "Cardiopulmonary arrest and/or sudden death occurred in 3.0% of patients treated with PORTRAZZA in combination with gemcitabine and cisplatin. Closely monitor serum electrolytes, including serum magnesium, potassium, and calcium, with aggressive replacement when warranted during and after PORTRAZZA administration. Hypomagnesemia occurred in 83% of patients receiving PORTRAZZA in combination with gemcitabine and cisplatin, and was severe in 20% of patients. Monitor patients for hypomagnesemia, hypocalcemia, and hypokalemia prior to each dose of PORTRAZZA during treatment and for at least 8 weeks following completion of PORTRAZZA. Withhold PORTRAZZA for Grade 3 or 4 electrolyte abnormalities. Replete electrolytes as medically appropriate.",
    adult: [{ ind: "Squamous NSCLC", text: "800 mg d1/8 q3w.", calc: ["nsclc"] }],
    child: [{ ind: "—", text: "Not established." }] }
});


})();
/* Brands (PharmEasy India, MedEx Bangladesh), 2026-12-10 */
(function(){ const B = {"lomefloxacin":{"IN":[],"BD":[["Meflocin","Asiatic Laboratories Ltd","0.3%"],["Optilom","Healthcare Pharmaceuticals Ltd","0.3%"],["Lomexa","Opsonin Pharma Ltd","0.3%"]],"src":["https://medex.com.bd/brands/9599/meflocin-03-eye-drop","https://medex.com.bd/brands/32727/optilom-03-eye-drop","https://medex.com.bd/brands/21788/lomexa-03-eye-drop"]}};
  Object.entries(B).forEach(([id,b]) => { if (window.FDB && window.FDB[id] && !((window.FDB[id].brands||{}).IN||[]).length) window.FDB[id].brands = b; }); })();
