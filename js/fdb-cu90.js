/* Clinical Disease Guide — Drug monograph database, batch CU-90 (12 Dec 2026): see FDB_M records below — current FDA labels (DailyMed set IDs).
   Sources: current FDA labels (DailyMed set IDs) — drugs missing from the WHO/NLM index; shown in the A–Z via fdbExtra.
   Same rules as js/fdb-a2.js. Uses FDB_M from js/fdb-a2.js (must load after it). */
(function () { // CU-90 scope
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

FDB_M("sunvozertinib", {
  inn: "Sunvozertinib", atc: "L01EB", cls: "EGFR exon 20 insertion kinase inhibitor", risk: ONC,
  linked: ["amivantamab", "osimertinib"],
  forms: ["Tablets 150 mg, 200 mg [FDA]."],
  moa: "Irreversible EGFR inhibitor active against exon 20 insertions [UNVERIFIED-KNOWLEDGE].",
  pk: ["Half-life ~50 h [FDA]."],
  ind: { adult: ["Advanced NSCLC with EGFR exon 20 insertion after platinum chemotherapy — accelerated approval [FDA]."], paed: ["Not established [FDA]."] },
  adult: [["NSCLC EGFR ex20ins", "200 mg orally once daily with food; swallow whole [FDA]."], ["Toxicity", "Reduce to 150 mg daily; stop if 150 mg not tolerated [FDA]."], ["Missed dose", "Take within 12 h, otherwise skip [FDA]."]],
  paed: { tiers: ["Not established [FDA]."], transition: "Adults.", calcNote: "Fixed 200 mg." },
  adj: { preg: "Fetal harm likely — contraception [UNVERIFIED-KNOWLEDGE]." },
  tox: { human: "Not described [NEP].", animal: LD, manage: "Supportive [NEP]." },
  contra: ["None [FDA]."],
  ae: { common: ["Diarrhoea, rash, poor appetite, stomatitis, fatigue, nausea, paronychia, vomiting (≥ 20%) [FDA]."], serious: ["ILD/pneumonitis [FDA]", "Severe GI reactions [FDA]"] },
  monitor: ["Pulmonary symptoms; GI losses [FDA]."],
  local: notBT(),
  calc: [
    { drug: "sunvozertinib", indication_id: "nsclc", label: "EGFR ex20ins NSCLC — 200 mg once daily with food", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 200, unit: "mg", per: "dose" }, interval_h: 24, divided_doses: 1, caps: { max_single: 200, max_daily: 200, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "tablet", strength: 200, unit: "mg", whole: true }], rounding: "1 tablet", flags: ["With food", "Reduce to 150 mg for toxicity"], sources: ["FDA"] }
  ],
  sources: [FDA("ZEGFROVY (sunvozertinib) tablets — Dizal", "349fa84e-1fdb-4976-b1bb-689b80eac8ad", "2026-09-16"), ISMP_SRC, NEML_SRC],
  dose: { tagline: "Oral EGFR exon 20 insertion inhibitor for post-platinum NSCLC — 200 mg daily with food; watch for pneumonitis.",
    adult: [{ ind: "NSCLC, EGFR exon 20 insertion", text: "200 mg once daily.", calc: ["nsclc"] }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("taletrectinib", {
  inn: "Taletrectinib", atc: "L01ED", cls: "ROS1/NTRK kinase inhibitor", risk: ONC,
  linked: ["crizotinib", "entrectinib", "repotrectinib"],
  forms: ["Capsules 200 mg [FDA]."],
  moa: "Inhibits ROS1 incl. resistance mutations [UNVERIFIED-KNOWLEDGE].",
  pk: ["Half-life ~66 h [FDA]."],
  ind: { adult: ["Advanced ROS1-positive NSCLC [FDA]."], paed: ["Not established [FDA]."] },
  adult: [["ROS1+ NSCLC", "600 mg (3 × 200 mg) orally once daily on an empty stomach (no food 2 h before and after) [FDA]."], ["Before starting", "Liver tests, electrolytes, ECG, uric acid [FDA]."], ["Advice", "Avoid grapefruit; sun protection until 5 days after stopping [FDA]."]],
  paed: { tiers: ["Not established [FDA]."], transition: "Adults.", calcNote: "Fixed 600 mg." },
  adj: { preg: "No breastfeeding [FDA]." },
  tox: { human: "Not described [NEP].", animal: LD, manage: "Supportive [NEP]." },
  contra: ["None [FDA]."],
  ae: { common: ["Diarrhoea, nausea, vomiting, dizziness, rash, constipation, fatigue (≥ 20%) [FDA]."], serious: ["Hepatotoxicity [FDA]", "ILD/pneumonitis [FDA]", "QTc prolongation; photosensitivity [UNVERIFIED-KNOWLEDGE]"] },
  monitor: ["Liver tests every 2 weeks for 2 months then monthly; ECG; electrolytes [FDA]."],
  local: notBT(),
  calc: [
    { drug: "taletrectinib", indication_id: "nsclc", label: "ROS1+ NSCLC — 600 mg once daily (empty stomach)", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 600, unit: "mg", per: "dose" }, interval_h: 24, divided_doses: 1, caps: { max_single: 600, max_daily: 600, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "capsule", strength: 200, unit: "mg", whole: true }], rounding: "3 × 200 mg capsules", flags: ["No food 2 h before/after", "Sun protection"], sources: ["FDA"] }
  ],
  sources: [FDA("IBTROZI (taletrectinib) capsules — Nuvation Bio", "51ac8e52-3269-4102-8dc8-dba22d82128c", "2026-09-21"), ISMP_SRC, NEML_SRC],
  dose: { tagline: "Next-generation ROS1 inhibitor for ROS1+ NSCLC — 600 mg daily on an empty stomach; liver test monitoring.",
    adult: [{ ind: "ROS1-positive NSCLC", text: "600 mg once daily.", calc: ["nsclc"] }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("tradipitant", {
  inn: "Tradipitant", atc: "A04AD", cls: "NK1 receptor antagonist", risk: "Standard",
  linked: ["aprepitant", "scopolamine", "promethazine"],
  forms: ["Capsules 85 mg [FDA]."],
  moa: "Blocks substance P at NK1 receptors [FDA].",
  pk: ["Half-life ~34 h [FDA]."],
  ind: { adult: ["Prevention of motion-induced vomiting in adults [FDA]."], paed: ["Not established [FDA]."] },
  adult: [["Motion sickness", "85 mg or 170 mg single dose ~60 min before travel, on an empty stomach; lowest effective dose; max one dose per 24 h [FDA]."], ["Driving", "May impair driving; worse with CNS depressants or strong CYP3A4 inhibitors [FDA]."]],
  paed: { tiers: ["Not established [FDA]."], transition: "Adults.", calcNote: "Single dose before travel." },
  adj: { renal: "Avoid if eGFR ≤ 29 [FDA].", hepatic: "Avoid in any hepatic impairment (not studied) [FDA].", preg: "Breastfed infants: watch for sleepiness [FDA]." },
  tox: { human: "Not described [NEP].", animal: LD, manage: "Supportive [NEP]." },
  contra: ["None [FDA]."],
  ae: { common: ["Somnolence, headache, fatigue (≥ 5%) [FDA]."], serious: ["Impaired driving ability [FDA]"] },
  monitor: ["Alertness [FDA]."],
  local: notBT(),
  calc: [
    { drug: "tradipitant", indication_id: "motion", label: "Motion-induced vomiting — 85 or 170 mg once, 60 min before travel", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 85, value_max: 170, unit: "mg", per: "dose" }, interval_h: 24, divided_doses: 1, caps: { max_single: 170, max_daily: 170, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "capsule", strength: 85, unit: "mg", whole: true }], rounding: "Whole capsules",
      renal: [{ crcl_min: 0, crcl_max: 29.999, action: "avoid", note: "eGFR 29 or below: avoid" }],
      flags: ["Max one dose per 24 h", "Empty stomach", "No driving if drowsy"], sources: ["FDA"] }
  ],
  sources: [FDA("NEREUS (tradipitant) capsules — Vanda", "1a021ebd-16ac-4354-b4b2-1c3950c091e5", "2026-09-01"), NEML_SRC],
  dose: { tagline: "NK1 antagonist for motion sickness vomiting — 85 or 170 mg once 1 h before travel; may impair driving.",
    adult: [{ ind: "Prevention of motion-induced vomiting", text: "85–170 mg once, 60 min before.", calc: ["motion"] }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("zilganersen", {
  inn: "Zilganersen", atc: "N07XX", cls: "GFAP-directed antisense oligonucleotide (intrathecal)", risk: "Standard",
  linked: ["nusinersen", "tofersen"],
  forms: ["Intrathecal injection 56 mg/2.8 mL (20 mg/mL) with 21 mL artificial CSF diluent [FDA]."],
  moa: "Reduces GFAP mRNA [FDA].",
  pk: ["Plasma half-life ~1 month [FDA]."],
  ind: { adult: ["Alexander disease [FDA]."], paed: ["Alexander disease in children [FDA]."] },
  adult: [["Alexander disease", "50 mg intrathecally every 3 months, diluted with supplied aCSF; volume set by age; bolus over 1–3 min by lumbar puncture [FDA]."], ["Missed dose", "Give as soon as possible, then resume every 3 months [FDA]."]],
  paed: { tiers: ["Same 50 mg dose; final volume by age per label [FDA]."], transition: "Same.", calcNote: "Fixed 50 mg intrathecal." },
  adj: { other: "Lumbar puncture risks [UNVERIFIED-KNOWLEDGE]." },
  tox: { human: "Not described [NEP].", animal: LD, manage: "Not applicable [NEP]." },
  contra: ["None [FDA]."],
  ae: { common: ["Vomiting, back pain, cough, headache, post-LP syndrome (> 25%) [FDA]."], serious: ["Aseptic (chemical) meningitis [FDA]"] },
  monitor: ["Meningitis symptoms [FDA]."],
  local: notBT(),
  calc: [],
  sources: [FDA("ZANVASTRO (zilganersen) injection — Ionis", "af6ca330-46d3-4ed6-b2af-bd6db3133fd1", "2026-09-14"), NEML_SRC],
  dose: { tagline: "First therapy for Alexander disease — 50 mg intrathecal every 3 months (adults and children).",
    adult: [{ ind: "Alexander disease", text: "50 mg intrathecal every 3 months." }],
    child: [{ ind: "Alexander disease", text: "50 mg intrathecal every 3 months; volume by age." }] }
});

FDB_M("zilurgisertib", {
  inn: "Zilurgisertib", atc: "M09AX", cls: "ALK2 (ACVR1) kinase inhibitor", risk: "Standard",
  linked: ["palovarotene", "garetosmab"],
  forms: ["Tablets 25 mg [FDA]."],
  moa: "Inhibits mutant ACVR1/ALK2 driving FOP ossification [FDA].",
  pk: ["Oral, once daily [FDA]."],
  ind: { adult: ["Reduce new heterotopic ossification volume in FOP, adults [FDA]."], paed: ["FOP from 12 years [FDA]."] },
  adult: [["FOP", "100 mg (4 × 25 mg) orally once daily; tablets may be crushed into 60 mL water, juice, apple sauce or yoghurt [FDA]."], ["Strong CYP3A4 inhibitors", "50 mg once daily [FDA]."], ["Before starting", "Verify not pregnant [FDA]."]],
  paed: { tiers: ["≥ 12 years: same 100 mg daily [FDA]."], transition: "Same from 12 years.", calcNote: "Fixed 100 mg." },
  adj: { preg: "Contraindicated in pregnancy [FDA].", other: "Avoid grapefruit/pomelo [FDA]." },
  tox: { human: "Not described [NEP].", animal: LD, manage: "Supportive [NEP]." },
  contra: ["Pregnancy [FDA]."],
  ae: { common: ["Headache, arthralgia, URTI, epistaxis, nausea (≥ 10%) [FDA]."], serious: ["Embryo-fetal toxicity [FDA]"] },
  monitor: ["Pregnancy status [FDA]."],
  local: notBT(),
  calc: [
    { drug: "zilurgisertib", indication_id: "fop", label: "FOP — 100 mg once daily (≥ 12 years)", route: "PO", population: pop(144, null, null, null),
      basis: "fixed", dose: { value: 100, unit: "mg", per: "dose" }, interval_h: 24, divided_doses: 1, caps: { max_single: 100, max_daily: 100, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "tablet", strength: 25, unit: "mg", whole: true }], rounding: "4 × 25 mg tablets", flags: ["50 mg with strong CYP3A4 inhibitor"], sources: ["FDA"] }
  ],
  sources: [FDA("ATEBRIOZ (zilurgisertib) tablets — Mirum", "f542e4b0-072a-42c6-80c9-5977054971e0", "2026-09-09"), NEML_SRC],
  dose: { tagline: "Oral ALK2 inhibitor for FOP (≥ 12 years) — 100 mg once daily; contraindicated in pregnancy.",
    adult: [{ ind: "FOP", text: "100 mg once daily.", calc: ["fop"] }],
    child: [{ ind: "FOP ≥ 12 years", text: "100 mg once daily.", calc: ["fop"] }] }
});

/*NEXT*/
})();
