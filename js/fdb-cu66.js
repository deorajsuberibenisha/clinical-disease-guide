/* Clinical Disease Guide — Drug monograph database, batch CU-66 (11 Dec 2026): mazindol, asunaprevir, alefacept, amsacrine, gonadorelin.
   Sources: UK SmPC (electronic medicines compendium) and Health Canada product monographs — no current US labels for these products.
   Same rules as js/fdb-a2.js. Uses FDB_M from js/fdb-a2.js (must load after it). */
(function () { // CU-66 scope
const NEML_SRC = ["BT-NEML", "National Essential Medicines List 2025 — Ministry of Health, Bhutan", ""];
const notBT = (alt) => ({ neml: "Not on the Bhutan NEML 2025 [BT-NEML]." + (alt ? " " + alt : ""), strengths: "Not available through the Bhutan formulary.", stg: "Not in Bhutan STG 2024 [BT-STG]." });
const LD = "Animal LD50: Not established in primary source. [NEP]";
const ADULT = { min_age_months: 216, max_age_months: null, min_weight_kg: null, max_weight_kg: null };
const pop = (a, b, w1, w2) => ({ min_age_months: a, max_age_months: b, min_weight_kg: w1, max_weight_kg: w2 });
const UK = (t, id, rev) => ["UK-SmPC", t + " — SmPC, revised " + rev + " (electronic medicines compendium)", "https://www.medicines.org.uk/emc/product/" + id + "/smpc"];
const ISMP_SRC = ["ISMP", "ISMP list of high-alert medications in acute care settings — ISMP/ECRI", "https://home.ecri.org/blogs/guidance-insights-tools/high-alert-medications-in-acute-care-settings"];
const HC = (t, pdf, rev) => ["HC-PM", t + " — Product Monograph, " + rev + " (Health Canada Drug Product Database)", pdf];

FDB_M("mazindol", {
  inn: "Mazindol", atc: "A08AA05", cls: "Centrally acting anorectic (imidazo-isoindole; noradrenaline/serotonin reuptake inhibitor)", risk: "Standard",
  linked: ["phentermine", "orlistat"],
  forms: ["Tablets 1 mg; 2 mg (scored) [HC-PM]."],
  moa: "Amphetamine-like CNS stimulant and appetite suppressant; serotonin and noradrenaline reuptake inhibitor [HC-PM].",
  pk: ["Peak at ~3.6 h; protein binding 77%; elimination half-life ~10 h; 40–50% excreted in urine [HC-PM]."],
  ind: { adult: ["Short-term (a few weeks) adjunct to diet in obesity: BMI ≥ 30, or ≥ 27 with risk factors (controlled hypertension, diabetes, hyperlipidaemia), after diet alone has failed [HC-PM]."], paed: ["Contraindicated under 12 years [HC-PM]."] },
  adult: [["Obesity", "1 mg three times daily 1 h before meals, or 1–2 mg once daily 1 h before the first main meal; start 1 mg once daily and use the lowest effective dose [HC-PM]."], ["Duration", "No more than a few weeks; > 3 months raises the risk of pulmonary artery hypertension [HC-PM]."], ["GI upset", "May take with meals [HC-PM]."]],
  paed: { tiers: ["Contraindicated under 12 years [HC-PM]."], transition: "Adults.", calcNote: "Fixed adult dose." },
  adj: { renal: "Contraindicated in severe renal insufficiency [HC-PM].", hepatic: "Contraindicated in severe hepatic insufficiency [HC-PM].", preg: "Contraindicated in pregnancy and lactation [HC-PM].", other: "Not with MAOIs (14-day gap), antidepressants, antipsychotics, St John's wort (14 days; fluoxetine 5 weeks) or other anorectics [HC-PM]." },
  tox: { human: "Bradycardia, confusion and memory loss after 117–234 mg; deaths reported with ethanol co-ingestion [HC-PM].", animal: LD, manage: "Supportive [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Coronary, cerebrovascular or cardiovascular disease incl. arrhythmias; heart failure [HC-PM].", "Uncontrolled (> 145/90) or unstable hypertension; pulmonary hypertension [HC-PM].", "Eating disorders; psychiatric disorders (depression, schizophrenia, agitation) [HC-PM].", "Narrow-angle glaucoma; severe renal or hepatic insufficiency; drug-abuse history; alcoholism [HC-PM].", "Children < 12 y; pregnancy; lactation [HC-PM]."],
  ae: { common: ["Nervousness, agitation, dizziness, insomnia, drowsiness [HC-PM].", "Tachycardia, palpitations, hypertension [HC-PM]."], serious: ["Pulmonary artery hypertension [HC-PM]", "Psychosis, depression, convulsions [HC-PM]", "Stroke, MI, arrhythmia; cardiac valve abnormalities [HC-PM]", "Tolerance and dependence [HC-PM]"] },
  monitor: ["BP and heart rate every 2 weeks for 3 months, then every 1–3 months; stop if SBP/DBP or resting HR rise ≥ 10 at two visits, or BP > 145/90 in treated hypertension [HC-PM]."],
  local: notBT(),
  calc: [
    { drug: "mazindol", indication_id: "adult", label: "Obesity, adults — 1 mg three times daily", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 1, unit: "mg", per: "dose" }, interval_h: 8, divided_doses: 3, caps: { max_single: 2, max_daily: 3, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "tablet", strength: 1, unit: "mg", whole: true }], rounding: "Whole 1 mg tablets",
      flags: ["Or 1–2 mg once daily", "1 h before meals", "A few weeks only"], sources: ["HC-PM"] }
  ],
  sources: [HC("SANOREX (mazindol 1 mg, 2 mg tablets), HEXIM Pharmaceuticals", "https://pdf.hres.ca/dpd_pm/00031211.PDF", "prepared 7 Jul 2015"), NEML_SRC],
  dose: { tagline: "Short-term anorectic for BMI ≥ 30 (≥ 27 with risk factors) — 1 mg TDS or 1–2 mg once daily for a few weeks; watch BP and heart rate.",
    adult: [{ ind: "Obesity (adjunct)", text: "1 mg TDS before meals, or 1–2 mg once daily.", calc: ["adult"] }],
    child: [{ ind: "—", text: "Contraindicated under 12 years." }] }
});

FDB_M("asunaprevir", {
  inn: "Asunaprevir", atc: "J05AP06", cls: "HCV NS3/4A protease inhibitor", risk: "Standard",
  linked: ["daclatasvir", "peginterferon-alfa-2a", "ribavirin"],
  forms: ["Capsules 100 mg [HC-PM]."],
  moa: "Inhibits the HCV NS3/4A protease [UNVERIFIED-KNOWLEDGE].",
  pk: ["Exposure markedly higher in moderate–severe hepatic impairment [HC-PM].", "With or without food [HC-PM]."],
  ind: { adult: ["Chronic hepatitis C genotype 1 or 4 with compensated liver disease (incl. cirrhosis), in combination — never monotherapy [HC-PM]."], paed: ["Not studied under 18 years [HC-PM]."] },
  adult: [["Chronic HCV", "100 mg twice daily for 24 weeks [HC-PM]."], ["Genotype 1b", "With daclatasvir (DUAL), 24 weeks [HC-PM]."], ["Genotype 1 or 4", "With daclatasvir + peginterferon alfa + ribavirin (QUAD), 24 weeks [HC-PM]."], ["Severe renal impairment", "CrCl < 30 mL/min not on haemodialysis: 100 mg once daily; no change on haemodialysis or CrCl ≥ 30 [HC-PM]."]],
  paed: { tiers: ["Not studied [HC-PM]."], transition: "Adults.", calcNote: "Fixed adult dose." },
  adj: { renal: "CrCl < 30 (not on HD): 100 mg once daily [HC-PM].", hepatic: "Contraindicated in Child-Pugh B/C or decompensated disease; monitor closely in Child-Pugh A [HC-PM].", preg: "QUAD regimen contraindicated in pregnancy and in male partners of pregnant women (ribavirin) [HC-PM].", other: "Contraindicated with CYP2D6-dependent drugs linked to serious arrhythmia, moderate/strong CYP3A inducers or inhibitors, strong OATP1B1/2B1 inhibitors [HC-PM]." },
  tox: { human: "Not described [NEP].", animal: LD, manage: "Supportive [NEP]." },
  contra: ["Hypersensitivity [HC-PM].", "Moderate or severe hepatic impairment (Child-Pugh ≥ 7); decompensated liver disease [HC-PM].", "Interacting drugs listed above [HC-PM].", "Contraindications of the partner drugs [HC-PM]."],
  ae: { common: ["Hepatic enzyme rise (median onset 13 weeks) [HC-PM]."], serious: ["Hepatotoxicity: ALT/AST rise with bilirubin [HC-PM]", "HBV reactivation (fulminant hepatitis, death) [HC-PM]"] },
  monitor: ["HBsAg and anti-HBc before starting [HC-PM].", "Liver tests during therapy [HC-PM]."],
  local: notBT("Bhutan uses pangenotypic DAA regimens [UNVERIFIED-KNOWLEDGE]."),
  calc: [
    { drug: "asunaprevir", indication_id: "adult", label: "Chronic HCV (GT1/4), adults — 100 mg twice daily", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 100, unit: "mg", per: "dose" }, interval_h: 12, divided_doses: 2, caps: { max_single: 100, max_daily: 200, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "capsule", strength: 100, unit: "mg", whole: true }], rounding: "Whole capsules",
      renal: [{ crcl_min: 0, crcl_max: 29.999, action: "extend_interval", factor: 24, note: "CrCl under 30 (not on haemodialysis): 100 mg once daily" }],
      flags: ["Never alone — with daclatasvir ± peginterferon/ribavirin", "24 weeks", "On haemodialysis: usual dose"], sources: ["HC-PM"] }
  ],
  sources: [HC("SUNVEPRA (asunaprevir 100 mg capsules), Bristol-Myers Squibb Canada", "https://pdf.hres.ca/dpd_pm/00037935.PDF", "revised 26 Jan 2017"), NEML_SRC],
  dose: { tagline: "HCV protease inhibitor (GT1/4) — 100 mg twice daily with daclatasvir for 24 weeks; screen for HBV; not in Child-Pugh B/C.",
    boxedTitle: "Hepatotoxicity and hepatitis B reactivation",
    boxed: "Hepatotoxicity: Alanine aminotransferase (ALT) and Aspartate aminotransferase (AST) elevations accompanied by increases in total bilirubin, with or without pyrexia or eosinophilia may occur. Potential for Hepatitis B Virus (HBV) Reactivation: Screen all patients for evidence of current or prior HBV infection before initiating SUNVEPRA treatment. Cases of HBV reactivation, including those resulting in fulminant hepatitis, hepatic failure, and death, have been reported during HCV treatment and/or post-treatment with regimens containing direct-acting antivirals (DAAs) in patients co-infected with HBV. [HC-PM]",
    adult: [{ ind: "Chronic hepatitis C (GT1b DUAL; GT1/4 QUAD)", text: "100 mg BD × 24 weeks; CrCl < 30 not on HD: once daily.", calc: ["adult"] }],
    child: [{ ind: "—", text: "Not studied." }] }
});

FDB_M("alefacept", {
  inn: "Alefacept", atc: "L04AA15", cls: "LFA-3/IgG1 fusion protein — T-cell immunomodulator", risk: "Standard",
  linked: ["ustekinumab", "etanercept", "methotrexate", "ciclosporin"],
  forms: ["Lyophilised powder: 15 mg (IM) and 7.5 mg (IV), each 0.5 mL after reconstitution [HC-PM]."],
  moa: "Binds CD2 on memory-effector T cells, blocking activation and reducing CD4+ and CD8+ counts [HC-PM].",
  pk: ["IM or IV bolus [HC-PM]."],
  ind: { adult: ["Moderate to severe chronic plaque psoriasis in candidates for phototherapy or systemic therapy [HC-PM]."], paed: ["Not studied in children [UNVERIFIED-KNOWLEDGE]."] },
  adult: [["Plaque psoriasis", "15 mg IM once weekly, or 7.5 mg IV bolus (≤ 5 s) once weekly; course of up to 12 weekly doses [HC-PM]."], ["Re-treatment", "After ≥ 12 weeks off, only if total lymphocyte and CD4+ counts are normal [HC-PM]."], ["CD4+ < 250/µL", "Withhold; stop permanently if < 250 for 1 month [HC-PM]."]],
  paed: { tiers: ["Not established [UNVERIFIED-KNOWLEDGE]."], transition: "Adults.", calcNote: "Fixed weekly dose." },
  adj: { other: "Do not give with HIV infection or baseline lymphocyte/CD4+ counts below normal [HC-PM]. Stop during serious infection [HC-PM]." },
  tox: { human: "Up to 0.75 mg/kg IV: chills, headache, arthralgia, sinusitis [HC-PM].", animal: LD, manage: "Monitor total lymphocyte and CD4+ counts [HC-PM]." },
  contra: ["Hypersensitivity [HC-PM].", "HIV infection [HC-PM]."],
  ae: { common: ["Injection-site reactions; chills [UNVERIFIED-KNOWLEDGE]."], serious: ["Lymphopenia (CD4+/CD8+) [HC-PM]", "Serious infections [HC-PM]", "Malignancy [HC-PM]"] },
  monitor: ["CD4+ count every 2 weeks during the 12-week course [HC-PM]."],
  local: notBT(),
  calc: [
    { drug: "alefacept", indication_id: "im", label: "Plaque psoriasis — 15 mg IM once weekly", route: "IM", population: ADULT,
      basis: "fixed", dose: { value: 15, unit: "mg", per: "dose" }, interval_h: 168, divided_doses: 1, caps: { max_single: 15, unit: "mg" }, weight_basis: "NEP",
      formulations: [], rounding: "Whole vial (0.5 mL)", flags: ["Up to 12 weekly doses", "Check CD4+ every 2 weeks", "IV alternative: 7.5 mg weekly"], sources: ["HC-PM"] }
  ],
  sources: [HC("AMEVIVE (alefacept), Astellas Pharma Canada", "https://pdf.hres.ca/dpd_pm/00002424.PDF", "revised 1 Jun 2006"), NEML_SRC],
  dose: { tagline: "T-cell modulator for plaque psoriasis — 15 mg IM or 7.5 mg IV weekly × 12; hold if CD4+ < 250/µL.",
    adult: [{ ind: "Moderate–severe plaque psoriasis", text: "15 mg IM weekly (or 7.5 mg IV weekly) × up to 12 doses.", calc: ["im"] }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("amsacrine", {
  inn: "Amsacrine", atc: "L01XX01", cls: "Cytotoxic DNA intercalator (acridine derivative)", risk: "High-alert — antineoplastic agents are on the ISMP list of high-alert medications [ISMP]",
  linked: ["cytarabine", "daunorubicin", "idarubicin"],
  forms: ["Injection 75 mg/1.5 mL ampoule with L-lactic acid diluent → stock 5 mg/mL [HC-PM]."],
  moa: "Intercalates into DNA (A-T specific) and inhibits DNA synthesis; most active on cycling cells [HC-PM].",
  pk: ["Biphasic: alpha half-life 10–15 min, beta 8–9 h [HC-PM].", "Mainly hepatic metabolism and biliary excretion; 35% renal over 72 h [HC-PM]."],
  ind: { adult: ["Induction of remission in acute adult leukaemia refractory to conventional therapy [HC-PM]."], paed: ["Not in the monograph [HC-PM]."] },
  adult: [["Induction", "375–625 mg/m² per 5-day course: 75, 100 or 125 mg/m²/day × 5 days (125 mg/m²/day preferred); repeat every 3–4 weeks; two courses may be needed [HC-PM]."], ["Adjusting", "+20% next course if no significant toxicity and no marrow hypoplasia; −20% after life-threatening infection or bleeding [HC-PM]."], ["Maintenance", "About half the induction dose every 4–8 weeks [HC-PM]."], ["Administration", "Mix with the lactic acid diluent, then 500 mL 5% dextrose (never saline — chloride incompatible); infuse over 60–90 min [HC-PM]."]],
  paed: { tiers: ["Not established [HC-PM]."], transition: "Adults.", calcNote: "BSA-based oncology protocol — no calculator; use the text." },
  adj: { renal: "Reduce dose if BUN > 20 mg/dL or creatinine > 1.2 mg/dL [HC-PM].", hepatic: "Reduce dose if bilirubin > 2 mg/dL [HC-PM].", preg: "Safety not established; avoid pregnancy; stop breastfeeding [HC-PM]." },
  tox: { human: "Marrow aplasia with bleeding and infection; mucositis, vomiting, diarrhoea [HC-PM].", animal: LD, manage: "Transfusions, antibiotics, symptomatic care [HC-PM]." },
  contra: ["Hypersensitivity to amsacrine or acridines (e.g. acriflavine) [HC-PM].", "Pre-existing drug- or radiation-induced marrow suppression [HC-PM]."],
  ae: { common: ["Leukopenia (nadir day 11–13, recovery day 17–25), anaemia, thrombocytopenia [HC-PM].", "Nausea, vomiting, stomatitis, diarrhoea; phlebitis [HC-PM]."], serious: ["Ventricular fibrillation, especially with hypokalaemia [HC-PM]", "Hepatotoxicity [HC-PM]", "Seizures; renal failure [HC-PM]"] },
  monitor: ["Blood counts frequently; liver and renal function before and during [HC-PM].", "Normal potassium before and during infusion; cardiac rhythm monitoring [HC-PM].", "Uric acid [HC-PM]."],
  local: notBT(),
  calc: [],
  sources: [HC("AMSA PD (amsacrine injection 75 mg/1.5 mL), Searchlight Pharma", "https://pdf.hres.ca/dpd_pm/00067941.PDF", "prepared 25 Oct 2022"), ISMP_SRC, NEML_SRC],
  dose: { tagline: "Cytotoxic for refractory adult acute leukaemia — 75–125 mg/m²/day × 5 days per course, in dextrose only; keep potassium normal.",
    caution: "CAUTION: AMSA PD IS A POTENT DRUG AND SHOULD BE USED ONLY BY PHYSICIANS EXPERIENCED WITH CANCER CHEMOTHERAPEUTIC DRUGS. FACILITIES SHOULD BE AVAILABLE FOR THE MANAGEMENT OF BONE MARROW SUPPRESSION. PERIODIC MONITORING OF BONE MARROW AND PERIPHERAL BLOOD SHOULD BE DONE. IN ADDITION LIVER AND RENAL FUNCTION MUST BE EVALUATED, PRIOR AND DURING AMSA PD THERAPY. [HC-PM]",
    adult: [{ ind: "Refractory acute leukaemia — induction", text: "75–125 mg/m²/day × 5 days; repeat every 3–4 weeks." }, { ind: "Maintenance", text: "About half the induction dose every 4–8 weeks." }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("gonadorelin", {
  inn: "Gonadorelin (acetate)", atc: "H01CA01 V04CM01", cls: "Gonadotropin-releasing hormone (GnRH) — pulsatile ovulation induction", risk: "Standard",
  linked: ["clomifene", "letrozole"],
  forms: ["Powder 3.2 mg/vial with 3.2 mL saline (1 mg/mL) for a SC pulsatile pump [HC-PM]."],
  moa: "Natural GnRH; pulsatile delivery restores pituitary LH/FSH release [HC-PM].",
  pk: ["SC pulses every 90 (or 120) min by pump [HC-PM]."],
  ind: { adult: ["Induction of ovulation in women with primary hypothalamic amenorrhoea (other causes excluded) [HC-PM]."], paed: ["Not applicable [NEP]."] },
  adult: [["Hypothalamic amenorrhoea", "Start 5 mcg SC every 90 minutes by pulsatile pump (5 µL of the 1 mg/mL solution); 1–20 mcg per pulse used in studies [HC-PM]."], ["Adjusting", "Keep 21 days before any change; increase cautiously stepwise if no response after three intervals [HC-PM]."], ["After ovulation", "Continue 2 more weeks at the same dose to support the corpus luteum [HC-PM]."]],
  paed: { tiers: ["Not applicable [NEP]."], transition: "Women.", calcNote: "Pump-delivered mcg per pulse — no calculator." },
  adj: { preg: "No harm seen with first-trimester exposure in 51 pregnancies [HC-PM]." },
  tox: { human: "No toxicity expected even if the whole 3.2 mg is delivered; continuous exposure may briefly blunt the pituitary [HC-PM].", animal: "Mouse LD50 > 400 mg/kg [HC-PM].", manage: "None needed [HC-PM]." },
  contra: ["Conditions worsened by pregnancy (e.g. prolactinoma) [HC-PM].", "Ovarian cysts [HC-PM].", "Hormone-dependent tumours [HC-PM].", "Hypersensitivity [HC-PM]."],
  ae: { common: ["Infusion-site reactions [UNVERIFIED-KNOWLEDGE]."], serious: ["Ovarian hyperstimulation (< 1%) [HC-PM]", "Multiple pregnancy [HC-PM]"] },
  monitor: ["Pelvic ultrasound at baseline, day 7 and day 14 [HC-PM]."],
  local: notBT(),
  calc: [],
  sources: [HC("LUTREPULSE (gonadorelin acetate 3.2 mg/vial), Ferring", "https://pdf.hres.ca/dpd_pm/00035011.PDF", "revised 17 May 2016"), NEML_SRC],
  dose: { tagline: "Pulsatile GnRH for ovulation in hypothalamic amenorrhoea — 5 mcg SC every 90 min by pump; ultrasound day 7 and 14.",
    boxedTitle: "Ovarian hyperstimulation and ovarian cancer reports",
    boxed: "Ovarian hyperstimulation syndrome (OHSS) is a known risk with ovulation induction therapies, but is rare with pulsatile GnRH therapy. While there have been few cases of hyperstimulation (<1%), this possibility must be considered. If hyperstimulation should occur, therapy should be discontinued and spontaneous resolution can be expected. Ovarian cancer has been reported in a very small number of infertile women who have been treated with fertility drugs. A causal relationship with treatments of fertility drugs has not been established. [HC-PM]",
    adult: [{ ind: "Hypothalamic amenorrhoea", text: "5 mcg SC every 90 min by pulsatile pump; adjust only after 21 days." }],
    child: [{ ind: "—", text: "Not applicable." }] }
});

/*NEXT*/
})();
