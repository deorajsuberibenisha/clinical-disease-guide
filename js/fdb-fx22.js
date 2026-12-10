/* Clinical Disease Guide — Drug monograph database, batch FX-22 (10 Dec 2026): conivaptan, fenoldopam, enfuvirtide, ibrexafungerp, brexanolone.
   Remaining index drugs with current labels. Sources: FDA labels (DailyMed set IDs) unless tagged otherwise.
   Same rules as js/fdb-a2.js. Uses FDB_M from js/fdb-a2.js (must load after it). */
(function () { // FX-22 scope
const NEML_SRC = ["BT-NEML", "National Essential Medicines List 2025 — Ministry of Health, Bhutan", ""];
const ISMP_SRC = ["ISMP", "ISMP list of high-alert medications in acute care settings — ISMP/ECRI", "https://home.ecri.org/blogs/guidance-insights-tools/high-alert-medications-in-acute-care-settings"];
const CU_DM = id => "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=" + id;
const notBT = (alt) => ({ neml: "Not on the Bhutan NEML 2025 [BT-NEML]." + (alt ? " " + alt : ""), strengths: "Not available through the Bhutan formulary.", stg: "Not in Bhutan STG 2024 [BT-STG]." });
const LD = "Animal LD50: Not established in primary source. [NEP]";
const ADULT = { min_age_months: 216, max_age_months: null, min_weight_kg: null, max_weight_kg: null };
const pop = (a, b, w1, w2) => ({ min_age_months: a, max_age_months: b, min_weight_kg: w1, max_weight_kg: w2 });
const DISC = "Discontinued in the US — last FDA label shown; check local availability.";

FDB_M("conivaptan", {
  inn: "Conivaptan", atc: "C03XA02", cls: "IV vasopressin V1A/V2 receptor antagonist (vaptan)",
  linked: ["tolvaptan"],
  forms: ["Premixed infusion 20 mg/100 mL in 5% dextrose [FDA].", DISC],
  moa: "Blocks vasopressin V2 receptors in the kidney, causing free-water excretion (aquaresis) [UNVERIFIED-KNOWLEDGE].",
  pk: ["Half-life about 5 h; CYP3A4 substrate and inhibitor [FDA]."],
  ind: { adult: ["Raise serum sodium in hospitalised patients with euvolaemic or hypervolaemic hyponatraemia [FDA].", "Not for heart-failure symptoms; symptomatic benefit not shown [FDA]."], paed: ["Not established [FDA]."] },
  adult: [["Hyponatraemia", "20 mg IV loading dose over 30 min, then 20 mg/24 h continuous infusion for 1–3 more days; may raise to 40 mg/day; total ≤ 4 days after the load [FDA]."], ["Moderate–severe liver impairment", "10 mg load, then 10 mg/day for 2–4 days; max 20 mg/day [FDA]."], ["Access", "Large vein; change site every 24 h [FDA]."]],
  paed: { tiers: ["Not established [FDA]."], transition: "Adults.", calcNote: "Fixed load then 24-h infusion." },
  adj: { renal: "CrCl < 30: not recommended [FDA].", hepatic: "Child-Pugh B/C: halve (10 mg load, 10–20 mg/day) [FDA].", other: "Correct sodium ≤ 12 mEq/L in 24 h — osmotic demyelination risk [FDA]." },
  tox: { human: "No overdose data [FDA].", animal: LD, manage: "Stop infusion; monitor sodium and volume [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Hypovolaemic hyponatraemia [FDA].", "Potent CYP3A inhibitors (ketoconazole, itraconazole, clarithromycin, ritonavir, indinavir) [FDA].", "Anuria [FDA]."],
  ae: { common: ["Infusion-site reactions incl. phlebitis, pyrexia, hypokalaemia, headache, orthostatic hypotension [FDA]."], serious: ["Osmotic demyelination from over-rapid sodium rise [FDA]", "Hypovolaemia, hypotension [FDA]"] },
  monitor: ["Serum sodium often (≤ 12 mEq/L rise per 24 h); volume status; neurology [FDA]."],
  local: notBT(),
  calc: [
    { drug: "conivaptan", indication_id: "load", label: "Loading dose — 20 mg IV over 30 min", route: "IV", population: ADULT,
      basis: "fixed", dose: { value: 20, unit: "mg", per: "dose" }, interval_h: null, caps: { max_single: 20, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "premixed bag", strength: 0.2, unit: "mg/mL" }], rounding: "100 mL", flags: ["Then 20 mg over 24 h for 1–3 days (max 40 mg/day)", "Liver impairment (Child-Pugh B/C): 10 mg load"], sources: ["FDA"],
      renal: [{ crcl_min: 0, crcl_max: 29.999, action: "avoid", note: "CrCl < 30: not recommended" }] }
  ],
  sources: [["FDA", "VAPRISOL (conivaptan) premixed injection — NDA021697, label revised 2016-10 (Drugs@FDA)", "https://www.accessdata.fda.gov/drugsatfda_docs/label/2016/021697s005lbl.pdf"], NEML_SRC],
  dose: { tagline: "IV vaptan for euvolaemic/hypervolaemic hyponatraemia — 20 mg load, then 20–40 mg/day ≤ 4 days; watch sodium rise.",
    adult: [{ ind: "Hyponatraemia", text: "20 mg load, then 20 mg/24 h.", calc: ["load"] }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("fenoldopam", {
  inn: "Fenoldopam", atc: "C01CA19", cls: "IV dopamine D1-receptor agonist (vasodilator)",
  linked: ["clevidipine", "nicardipine", "labetalol", "sodium-nitroprusside"],
  forms: ["Concentrate 10 mg/mL (vial or ampoule) — dilute before infusion; contains sodium metabisulfite [FDA].", DISC],
  moa: "Stimulates D1 receptors, dilating renal, mesenteric and other arteries [UNVERIFIED-KNOWLEDGE].",
  pk: ["Elimination half-life about 5 min [FDA]."],
  ind: { adult: ["In-hospital short-term (≤ 48 h) management of severe hypertension, incl. malignant hypertension with end-organ damage [FDA]."], paed: ["In-hospital short-term (≤ 4 h) BP reduction, from term neonates (≥ 2 kg) to 12 years [FDA]."] },
  adult: [["Severe hypertension", "Start 0.01–0.3 mcg/kg/min IV infusion; increase by 0.05–0.1 mcg/kg/min every ≥ 15 min to target; max studied 1.6 mcg/kg/min; up to 48 h [FDA]."], ["Note", "Lower starting doses and slow titration cause less reflex tachycardia [FDA]."]],
  paed: { tiers: ["Start 0.2 mcg/kg/min; increase by 0.3–0.5 mcg/kg/min every 20–30 min; max 0.8 mcg/kg/min; ≤ 4 h [FDA]."], transition: "Adult rates.", calcNote: "Infusion rate — no dose calculator." },
  adj: { other: "Avoid beta-blockers (unopposed reflex effects) [FDA]." },
  tox: { human: "Excess hypotension [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "Stop infusion; supportive [UNVERIFIED-KNOWLEDGE]." },
  contra: ["None [FDA]."],
  ae: { common: ["Headache, flushing, nausea, hypotension [FDA]."], serious: ["Dose-related tachycardia [FDA]", "Hypokalaemia within 6 h [FDA]", "Raised intraocular pressure [FDA]", "Sulfite allergic reactions [FDA]"] },
  monitor: ["BP and heart rate continuously; potassium [FDA]."],
  local: notBT(),
  calc: [],
  sources: [["FDA", "CORLOPAM (fenoldopam) injection — NDA019922, label revised 2020-09 (Drugs@FDA)", "https://www.accessdata.fda.gov/drugsatfda_docs/label/2020/019922s019lbl.pdf"], NEML_SRC],
  dose: { tagline: "Short-term IV infusion for hypertensive emergency — start 0.01–0.3 mcg/kg/min (child 0.2), titrate.",
    adult: [{ ind: "Severe hypertension", text: "0.01–0.3 mcg/kg/min, titrate; max 1.6." }],
    child: [{ ind: "Neonate–12 y", text: "0.2 mcg/kg/min, titrate; max 0.8." }] }
});

FDB_M("enfuvirtide", {
  inn: "Enfuvirtide", atc: "J05AX07", cls: "HIV-1 fusion inhibitor (gp41)",
  linked: ["maraviroc", "ibalizumab", "fostemsavir"],
  forms: ["Powder 108 mg vial; reconstitute with 1 mL water → 90 mg/mL [FDA].", DISC],
  moa: "Binds HIV-1 gp41, blocking fusion of the virus with the CD4 cell membrane [UNVERIFIED-KNOWLEDGE].",
  pk: ["Half-life about 3.8 h [FDA]."],
  ind: { adult: ["HIV-1 in treatment-experienced patients with ongoing replication, with other antiretrovirals [FDA]."], paed: ["Same, ≥ 6 years and ≥ 11 kg [FDA]."] },
  adult: [["HIV-1", "90 mg (1 mL) SC twice daily into upper arm, thigh or abdomen [FDA]."], ["Prepare", "Use within 24 h of reconstitution (refrigerated) [FDA]."]],
  paed: { tiers: ["≥ 6 y and ≥ 11 kg: 2 mg/kg SC twice daily, max 90 mg [FDA]."], transition: "90 mg BD.", calcNote: "2 mg/kg BD, capped 90 mg." },
  adj: { renal: "No adjustment [FDA].", hepatic: "No adjustment [FDA]." },
  tox: { human: "No overdose reports [FDA].", animal: LD, manage: "Supportive [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Hypersensitivity to enfuvirtide [FDA]."],
  ae: { common: ["Injection-site reactions in 98% (pain, induration, erythema, nodules), diarrhoea, nausea, fatigue [FDA]."], serious: ["Systemic hypersensitivity — stop [FDA]", "Bacterial pneumonia (higher rate) [FDA]", "Post-injection bleeding with anticoagulants or haemophilia [FDA]", "Nerve pain with needle-free device [FDA]", "Immune reconstitution syndrome [FDA]"] },
  monitor: ["Injection sites; signs of pneumonia; weight in children [FDA]."],
  local: notBT(),
  calc: [
    { drug: "enfuvirtide", indication_id: "adult", label: "HIV-1 — 90 mg SC twice daily", route: "SC", population: ADULT,
      basis: "fixed", dose: { value: 90, unit: "mg", per: "dose" }, interval_h: 12, caps: { max_single: 90, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "vial (reconstituted)", strength: 90, unit: "mg/mL" }], rounding: "1 mL", flags: ["Rotate sites"], sources: ["FDA"] },
    { drug: "enfuvirtide", indication_id: "child", label: "Child ≥ 6 y, ≥ 11 kg — 2 mg/kg SC twice daily (max 90 mg)", route: "SC", population: pop(72, 216, 11, null),
      basis: "mg_per_kg", dose: { value: 2, unit: "mg", per: "dose" }, interval_h: 12, caps: { max_single: 90, unit: "mg" }, weight_basis: "actual",
      formulations: [{ form: "vial (reconstituted)", strength: 90, unit: "mg/mL" }], rounding: "Nearest 0.05 mL", flags: ["Re-weigh periodically"], sources: ["FDA"] }
  ],
  sources: [["FDA", "FUZEON (enfuvirtide) for injection — NDA021481, label revised 2019-08 (Drugs@FDA)", "https://www.accessdata.fda.gov/drugsatfda_docs/label/2019/021481s033lbl.pdf"], NEML_SRC],
  dose: { tagline: "Injectable HIV fusion inhibitor for treatment-experienced HIV-1 — 90 mg SC twice daily (child 2 mg/kg).",
    adult: [{ ind: "HIV-1", text: "90 mg SC BD.", calc: ["adult"] }],
    child: [{ ind: "≥ 6 y, ≥ 11 kg", text: "2 mg/kg BD, max 90 mg.", calc: ["child"] }] }
});

FDB_M("ibrexafungerp", {
  inn: "Ibrexafungerp", atc: "J02AX07", cls: "Oral triterpenoid antifungal (glucan synthase inhibitor)",
  linked: ["fluconazole", "oteseconazole"],
  forms: ["Tablets 150 mg [FDA]."],
  moa: "Inhibits fungal 1,3-β-D-glucan synthase, damaging the cell wall [UNVERIFIED-KNOWLEDGE].",
  pk: ["Half-life about 20 h; CYP3A4 metabolism [FDA]."],
  ind: { adult: ["Vulvovaginal candidiasis (VVC) [FDA].", "Reduction of recurrent VVC [FDA]."], paed: ["Post-menarchal girls: same [FDA]."] },
  adult: [["VVC", "300 mg (2 tablets) twice, 12 h apart, for 1 day [FDA]."], ["Recurrent VVC", "300 mg twice, 12 h apart, for 1 day each month for 6 months [FDA]."], ["Strong CYP3A inhibitor", "150 mg twice, 12 h apart, for 1 day [FDA]."]],
  paed: { tiers: ["Post-menarchal: adult dose [FDA]."], transition: "Same.", calcNote: "Fixed 300 mg × 2." },
  adj: { hepatic: "No change in mild–moderate impairment [FDA].", other: "Avoid strong/moderate CYP3A inducers [FDA]." },
  tox: { human: "—", animal: LD, manage: "Supportive [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Pregnancy [FDA].", "Hypersensitivity to ibrexafungerp [FDA]."],
  ae: { common: ["VVC: diarrhoea, nausea, abdominal pain, dizziness, vomiting [FDA].", "Recurrent VVC: headache, abdominal pain, diarrhoea, nausea, UTI, fatigue [FDA]."], serious: ["Embryo-fetal toxicity (boxed) [FDA]"] },
  monitor: ["Pregnancy test before each course [FDA]."],
  local: notBT(),
  calc: [
    { drug: "ibrexafungerp", indication_id: "vvc", label: "VVC — 300 mg twice, 12 h apart, 1 day", route: "PO", population: pop(144, null, null, null),
      basis: "fixed", dose: { value: 300, unit: "mg", per: "dose" }, interval_h: 12, caps: { max_single: 300, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "tablet", strength: 150, unit: "mg", whole: true }], rounding: "2 tablets", flags: ["2 doses only", "Post-menarchal females; not in pregnancy", "Recurrent VVC: repeat monthly × 6"], sources: ["FDA"] }
  ],
  sources: [["FDA", "BREXAFEMME (ibrexafungerp) tablets — GSK, NDA214900, label revised 2026-07 (Drugs@FDA)", "https://www.accessdata.fda.gov/drugsatfda_docs/label/2026/214900s004lbl.pdf"], NEML_SRC],
  dose: { tagline: "Oral antifungal for vaginal thrush — 300 mg twice in one day (monthly × 6 for recurrence); never in pregnancy.",
    boxedTitle: "WARNING: RISK OF EMBRYO-FETAL TOXICITY",
    boxed: "BREXAFEMME is contraindicated in pregnancy because it may cause fetal harm based on findings from animal reproductive studies. For females of reproductive potential, verify that the patient is not pregnant prior to initiating treatment with BREXAFEMME. Reassessing pregnancy status prior to each dose is recommended when BREXAFEMME is used monthly for 6 months for reduction in the incidence of recurrent vulvovaginal candidiasis (RVVC). Advise females of reproductive potential to use effective contraception during treatment of vulvovaginal candidiasis (VVC) and throughout the 6-month treatment period for reduction in the incidence of RVVC with BREXAFEMME and for 4 days after the last dose.",
    adult: [{ ind: "VVC / recurrent VVC", text: "300 mg × 2 in 1 day.", calc: ["vvc"] }],
    child: [{ ind: "Post-menarchal", text: "Adult dose.", calc: ["vvc"] }] }
});

FDB_M("brexanolone", {
  inn: "Brexanolone", atc: "N06AX29", cls: "IV neuroactive steroid GABA-A modulator (Schedule IV)",
  linked: ["zuranolone", "sertraline"],
  forms: ["Injection 100 mg/20 mL (5 mg/mL) — dilute before use [FDA].", DISC],
  moa: "Positive allosteric modulator of GABA-A receptors (allopregnanolone analogue) [FDA].",
  pk: ["Terminal half-life about 9 h [FDA]."],
  ind: { adult: ["Postpartum depression [FDA]."], paed: ["Postpartum depression from 15 years [FDA]."] },
  adult: [["60-h infusion", "0–4 h 30 mcg/kg/h → 4–24 h 60 → 24–52 h 90 (or 60 if not tolerated) → 52–56 h 60 → 56–60 h 30 mcg/kg/h [FDA]."], ["Sedation", "Stop if excessive sedation; resume at same or lower dose [FDA]."], ["Setting", "REMS-certified facility; continuous pulse oximetry; staff on site [FDA]."]],
  paed: { tiers: ["15–17 years: same [FDA]."], transition: "Same.", calcNote: "Stepped infusion — no dose calculator." },
  adj: { renal: "Avoid if eGFR < 15 (excipient accumulation) [FDA]." },
  tox: { human: "Sedation, loss of consciousness [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "Stop infusion; supportive [UNVERIFIED-KNOWLEDGE]." },
  contra: ["None [FDA]."],
  ae: { common: ["Sedation/somnolence, dry mouth, loss of consciousness, flushing [FDA]."], serious: ["Excessive sedation and sudden loss of consciousness (boxed) [FDA]", "Suicidal thoughts and behaviour [FDA]", "Fetal harm [FDA]"] },
  monitor: ["Continuous pulse oximetry; sedation checks every 2 h [UNVERIFIED-KNOWLEDGE]."],
  local: notBT(),
  calc: [],
  sources: [["FDA", "ZULRESSO (brexanolone) injection — NDA211371, label revised 2022-06 (Drugs@FDA)", "https://www.accessdata.fda.gov/drugsatfda_docs/label/2022/211371s007lbl.pdf"], NEML_SRC],
  dose: { tagline: "60-hour IV infusion for postpartum depression (≥ 15 y) — 30→60→90→60→30 mcg/kg/h under REMS monitoring.",
    boxedTitle: "WARNING: EXCESSIVE SEDATION AND SUDDEN LOSS OF CONSCIOUSNESS",
    boxed: "Patients treated with ZULRESSO are at risk of excessive sedation or sudden loss of consciousness during administration. Because of the risk of serious harm, patients must be monitored for excessive sedation and sudden loss of consciousness and have continuous pulse oximetry monitoring. Patients must be accompanied during interactions with their child(ren). Because of these risks, ZULRESSO is available only through a restricted program under a Risk Evaluation and Mitigation Strategy (REMS) called the ZULRESSO REMS.",
    adult: [{ ind: "Postpartum depression", text: "Stepped infusion over 60 h." }],
    child: [{ ind: "15–17 y", text: "Same." }] }
});


})();
/* Brands (PharmEasy India, MedEx Bangladesh), 2026-12-10 */
(function(){ const B = {};
  Object.entries(B).forEach(([id,b]) => { if (window.FDB && window.FDB[id] && !((window.FDB[id].brands||{}).IN||[]).length) window.FDB[id].brands = b; }); })();
